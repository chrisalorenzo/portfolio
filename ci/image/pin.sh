#!/bin/sh
# Keep the devcontainer and the Forgejo workflows on one CI image.
# Shared script: every repository carries an identical copy at
# ci/image/pin.sh; see the CI image README.
#
#   sh ci/image/pin.sh image [<registry>/]<owner>/ci-<repo>:<tag>@sha256:<64 hex>
#       rewrites every pinned reference to that image in the devcontainer
#       and the Forgejo workflow files
#   sh ci/image/pin.sh base [<registry>/]<owner>/ci-base:<tag>@sha256:<64 hex>
#       rewrites the CI_BASE_IMAGE default in ci/image/Containerfile
#   sh ci/image/pin.sh check
#       fails unless every reference to IMAGE (ci/image/image.env) is the
#       same tag and digest
# The registry host is optional, for repositories that keep it out of
# committed files and supply it from CI_REGISTRY instead.
set -eu

die() { echo "$*" >&2; exit 1; }
ref_re='^([a-z0-9.-]+(:[0-9]+)?/)?[a-z0-9._-]+/[a-z0-9._/-]+:[A-Za-z0-9._-]+@sha256:[0-9a-f]{64}$'
cd "$(git rev-parse --show-toplevel)"

# ci-image.yml names the image without a tag to build it; it is not a user.
files() {
  for f in .devcontainer/devcontainer.json .forgejo/workflows/*.yml; do
    case "$f" in .forgejo/workflows/ci-image.yml) continue ;; esac
    if [ -f "$f" ]; then printf '%s\n' "$f"; fi
  done
}

# Image names hold only [a-z0-9._/:-]; "." is the one ERE metacharacter.
literal() { printf '%s' "$1" | sed 's/\./\\./g'; }

rewrite() { # file sed-expression
  tmp=$(mktemp)
  sed -E "$2" "$1" > "$tmp"
  if cmp -s "$1" "$tmp"; then
    rm -f "$tmp"
  else
    cat "$tmp" > "$1"
    rm -f "$tmp"
    echo "updated $1"
  fi
}

case "${1:-}" in
  image)
    new=${2:-}
    printf '%s\n' "$new" | grep -Eq "$ref_re" || die "expected <registry>/<owner>/<name>:<tag>@sha256:<digest>"
    repo=$(printf '%s' "$new" | sed -E 's/:[A-Za-z0-9._-]+@sha256:[0-9a-f]{64}$//')
    pattern="$(literal "$repo")(:[A-Za-z0-9._-]+)?@sha256:[0-9a-f]{64}"
    found=0
    for f in $(files); do
      grep -Eq "$pattern" "$f" || continue
      found=1
      rewrite "$f" "s#$pattern#$new#g"
    done
    [ "$found" = 1 ] || die "no pinned reference to $repo yet; the first switch is a reviewed edit (ci/image/README.md)"
    ;;
  base)
    new=${2:-}
    printf '%s\n' "$new" | grep -Eq "$ref_re" || die "expected <registry>/<owner>/ci-base:<tag>@sha256:<digest>"
    grep -q '^ARG CI_BASE_IMAGE=' ci/image/Containerfile || die "ci/image/Containerfile has no ARG CI_BASE_IMAGE= line"
    rewrite ci/image/Containerfile "s#^ARG CI_BASE_IMAGE=.*#ARG CI_BASE_IMAGE=$new#"
    ;;
  check)
    name=$(sed -n 's/^IMAGE=//p' ci/image/image.env)
    [ -n "$name" ] || die "ci/image/image.env has no IMAGE= line"
    pattern="$(literal "$name")(:[A-Za-z0-9._-]+)?(@sha256:[0-9a-f]{64})?"
    refs=$(files | while read -r f; do grep -Eo "$pattern" "$f" || true; done | sort -u)
    if [ -z "$refs" ]; then
      echo "ok    no workflow or devcontainer uses $name yet"
      exit 0
    fi
    [ "$(printf '%s\n' "$refs" | wc -l | tr -d ' ')" = 1 ] || die "references to $name disagree:
$refs"
    printf '%s\n' "$refs" | grep -Eq "$ref_re" || die "reference without a tag and digest: $refs"
    echo "ok    one pinned image: $refs"
    ;;
  *) die "usage: pin.sh image <ref@digest> | base <ref@digest> | check" ;;
esac
