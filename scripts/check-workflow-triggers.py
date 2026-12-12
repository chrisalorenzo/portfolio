#!/usr/bin/env python3
"""Reject workflow triggers that queue a pull request twice.

Forgejo runs one job for every matching event. A workflow that lists both
``push`` and ``pull_request`` runs twice for every push to a pull request
branch: once for the push and once for the pull request. This check fails
when both triggers cover the same branch.

A push trigger limited to base branches (``main``) is allowed next to
``pull_request``: pull requests are opened from other branches, so a push to
``main`` is never also a pull request event, and ``main`` stays checked after
every merge.

It also fails when a push trigger would run on a ``wip/`` branch. Agents push
those branches as they commit, and they must not start the heavy CI. The one
exception is the secret scan, ``gitleaks.yml``: it stays on for ``wip/``
pushes (owner decision 2026-12-12), and the check fails when no
``.forgejo/workflows/gitleaks.yml`` runs on a ``wip/`` push.

The workflow files are parsed with a small reader for the ``on:`` block, so
the check needs no YAML module. Only the trigger keys are inspected; the rest
of each file is not touched. A block this reader cannot understand fails the
check rather than passing silently.
"""

from __future__ import annotations

import fnmatch
import re
import sys
from pathlib import Path

WORKFLOW_DIRS = (".forgejo/workflows", ".github/workflows")
EVENTS = ("push", "pull_request")
BASE_BRANCHES = ("main",)
# The secret scan runs on wip/ pushes; heavy workflows must not.
SECRET_SCAN = "gitleaks.yml"


class TriggerError(Exception):
    pass


def strip_comment(line: str) -> str:
    """Remove a trailing comment that is not inside quotes."""
    quote = None
    for i, char in enumerate(line):
        if quote:
            if char == quote:
                quote = None
        elif char in "'\"":
            quote = char
        elif char == "#" and (i == 0 or line[i - 1].isspace()):
            return line[:i]
    return line


def split_flow_list(value: str) -> list[str]:
    value = value.strip()
    if not (value.startswith("[") and value.endswith("]")):
        raise TriggerError(f"expected a flow list, got {value!r}")
    body = value[1:-1].strip()
    if not body:
        return []
    items, current, quote = [], "", None
    for char in body:
        if quote:
            current += char
            if char == quote:
                quote = None
        elif char in "'\"":
            quote = char
            current += char
        elif char == ",":
            items.append(current.strip())
            current = ""
        else:
            current += char
    items.append(current.strip())
    return [unquote(item) for item in items]


def unquote(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "'\"":
        return value[1:-1]
    return value


def indent_of(line: str) -> int:
    return len(line) - len(line.lstrip(" "))


def meaningful(lines: list[str], start: int, end: int) -> list[tuple[int, str]]:
    rows = []
    for i in range(start, end):
        raw = lines[i]
        text = strip_comment(raw).rstrip()
        if not text.strip():
            continue
        rows.append((i, text))
    return rows


def on_block(lines: list[str]) -> tuple[int, int, list[tuple[int, str]]]:
    """Return (first line, end line, rows) for the top-level on: block."""
    starts = [
        i
        for i, line in enumerate(lines)
        if re.match(r"^[\"']?on[\"']?\s*:", line)
    ]
    if not starts:
        raise TriggerError("no top-level on: key")
    if len(starts) > 1:
        raise TriggerError("more than one top-level on: key")
    start = starts[0]
    end = len(lines)
    for i in range(start + 1, len(lines)):
        if lines[i].strip() and indent_of(lines[i]) == 0:
            end = i
            break
    return start, end, meaningful(lines, start, end)


def parse_event_value(lines: list[str], key_index: int, end: int) -> tuple[object, int]:
    """Parse one event key at indent 2.

    Returns (value, next line to visit). A value is None for an empty block,
    a string for an inline scalar, a list for a flow list, or a dict of child
    keys for an indented block.
    """
    text = strip_comment(lines[key_index]).rstrip()
    after = text.split(":", 1)[1].strip()
    child_indent = indent_of(lines[key_index]) + 2
    if after:
        if after.startswith("["):
            return split_flow_list(after), key_index + 1
        if after.startswith("{"):
            raise TriggerError("flow mapping for an event is not supported")
        return unquote(after), key_index + 1

    children = {}
    i = key_index + 1
    while i < end:
        text = strip_comment(lines[i]).rstrip()
        if not text.strip():
            i += 1
            continue
        ind = indent_of(lines[i])
        if ind <= indent_of(lines[key_index]):
            break
        if ind != child_indent:
            raise TriggerError(f"unexpected indentation on line {i + 1}")
        key, _, rest = text.strip().partition(":")
        if not rest and ":" not in text:
            raise TriggerError(f"expected key: value on line {i + 1}")
        value = rest.strip()
        if value.startswith("["):
            children[key] = split_flow_list(value)
            i += 1
        elif value:
            children[key] = unquote(value)
            i += 1
        else:
            items = []
            value_indent = None
            j = i + 1
            while j < end:
                item_text = strip_comment(lines[j]).rstrip()
                if not item_text.strip():
                    j += 1
                    continue
                item_ind = indent_of(lines[j])
                if item_ind <= child_indent:
                    break
                if value_indent is None:
                    value_indent = item_ind
                if item_ind != value_indent:
                    raise TriggerError(f"unexpected indentation on line {j + 1}")
                item = item_text.strip()
                if not item.startswith("-"):
                    raise TriggerError(f"expected a list item on line {j + 1}")
                items.append(unquote(item[1:].strip()))
                j += 1
            children[key] = items
            i = j
    return children, i


def parse_triggers(path: Path) -> dict[str, object]:
    lines = path.read_text(encoding="utf-8").splitlines()
    start, end, _rows = on_block(lines)
    text = strip_comment(lines[start]).rstrip()
    after = text.split(":", 1)[1].strip()
    if after:
        if after.startswith("["):
            values = split_flow_list(after)
            return {name: None for name in values}
        raise TriggerError(f"unsupported inline on: value {after!r}")
    triggers = {}
    i = start + 1
    while i < end:
        text = strip_comment(lines[i]).rstrip()
        if not text.strip():
            i += 1
            continue
        if indent_of(lines[i]) != 2:
            raise TriggerError(f"unexpected indentation on line {i + 1}")
        key = text.strip().split(":", 1)[0]
        if key not in EVENTS:
            # Other events (schedule, workflow_dispatch) may hold nested
            # mappings this reader does not need to understand.
            i += 1
            while i < end and (not lines[i].strip() or indent_of(lines[i]) > 2):
                i += 1
            continue
        value, i = parse_event_value(lines, i, end)
        triggers[key] = value
    return triggers


def as_list(value: object) -> list[str]:
    if value is None:
        return []
    if isinstance(value, str):
        return [value]
    if isinstance(value, list):
        return [str(item) for item in value]
    raise TriggerError(f"unexpected branch filter {value!r}")


def branch_filter(event: object) -> tuple[list[str] | None, list[str]]:
    if event is None or isinstance(event, (list, str)):
        return None, []
    if not isinstance(event, dict):
        raise TriggerError("unexpected event value")
    if "branches" in event and "branches-ignore" in event:
        raise TriggerError("both branches and branches-ignore are set")
    include = as_list(event["branches"]) if "branches" in event else None
    exclude = as_list(event["branches-ignore"]) if "branches-ignore" in event else []
    return include, exclude


def segment_globs_overlap(a: str, b: str) -> bool:
    if a == b:
        return True
    wildcards = "*?["
    return any(char in a for char in wildcards) or any(char in b for char in wildcards)


def patterns_overlap(a: str, b: str) -> bool:
    parts_a, parts_b = a.split("/"), b.split("/")
    for index, part_a in enumerate(parts_a):
        if part_a == "**":
            return True
        if index >= len(parts_b):
            return False
        part_b = parts_b[index]
        if part_b == "**":
            return True
        if not segment_globs_overlap(part_a, part_b):
            return False
    return len(parts_a) == len(parts_b)


def covered_by(pattern: str, excludes: list[str]) -> bool:
    if "**" in excludes:
        return True
    return any(
        pattern == exclude
        or fnmatch.fnmatchcase(pattern, exclude)
        for exclude in excludes
    )


def branch_sets_overlap(push_event: object, pr_event: object) -> bool:
    p_include, p_exclude = branch_filter(push_event)
    r_include, r_exclude = branch_filter(pr_event)
    if p_include is not None and all(item in BASE_BRANCHES for item in p_include):
        return False
    if p_include is None and r_include is None:
        return not ("**" in p_exclude or "**" in r_exclude)
    if p_include is None:
        return any(not covered_by(item, p_exclude) for item in r_include or [])
    if r_include is None:
        return any(not covered_by(item, r_exclude) for item in p_include)
    for item in p_include:
        for other in r_include:
            if patterns_overlap(item, other):
                return True
    return False


def push_runs_on_wip(event: object) -> bool:
    """True when a push to a wip/ branch would start this workflow."""
    sample = "wip/1-check"
    if not isinstance(event, dict):
        return True
    if "branches" in event:
        return any(fnmatch.fnmatchcase(sample, pattern) for pattern in as_list(event["branches"]))
    if "branches-ignore" in event:
        return not any(
            fnmatch.fnmatchcase(sample, pattern)
            for pattern in as_list(event["branches-ignore"])
        )
    # A tags-only filter never runs for a branch push.
    return "tags" not in event


def find_workflows(root: Path) -> list[Path]:
    files = []
    for directory in WORKFLOW_DIRS:
        base = root / directory
        if base.is_dir():
            files.extend(sorted(base.glob("*.yml")))
            files.extend(sorted(base.glob("*.yaml")))
    return files


def main(argv: list[str]) -> int:
    root = Path(argv[1]) if len(argv) > 1 else Path.cwd()
    files = find_workflows(root)
    if not files:
        print(f"workflow triggers: FAIL no workflow files under {root}")
        return 1
    failures = []
    wip_scan = False
    for path in files:
        relative = path.relative_to(root)
        try:
            triggers = parse_triggers(path)
        except TriggerError as error:
            failures.append(f"{relative}: cannot read triggers: {error}")
            continue
        push = triggers.get("push", "missing")
        pull_request = triggers.get("pull_request", "missing")
        has_push = push != "missing"
        has_pull_request = pull_request != "missing"
        if (
            has_push
            and has_pull_request
            and branch_sets_overlap(push, pull_request)
        ):
            failures.append(
                f"{relative}: push and pull_request run the same branch; "
                "each pull request would run twice"
            )
        on_wip = has_push and push_runs_on_wip(push)
        if path.name == SECRET_SCAN:
            if on_wip and relative.parts[0] == ".forgejo":
                wip_scan = True
        elif on_wip:
            failures.append(f"{relative}: push runs on wip/ branches")
    if not wip_scan:
        failures.append(
            f".forgejo/workflows/{SECRET_SCAN}: the secret scan must run on wip/ pushes"
        )
    if failures:
        for failure in failures:
            print(f"workflow triggers: FAIL {failure}")
        return 1
    print(f"workflow triggers: PASS ({len(files)} files, one event per branch)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
