# Portfolio CI image

One environment for CI, agents and the owner: Forgejo CI jobs and
[.devcontainer/devcontainer.json](../../.devcontainer/devcontainer.json)
use this image. The pattern, secrets and publish steps are shared across
the owner's repositories and documented with the shared ci-base image;
`pin.sh` here is a copy of the shared `pin.sh`.

## What is baked in

FROM the shared ci-base (Node 22, Python, gitleaks 8.30.1, shellcheck,
git, curl, gzip, tar). The validate workflow installs nothing that
ci-base lacks, so this image adds only:

- The npm cache for `package-lock.json`.

The build copies only `package.json` and `package-lock.json`. No source
enters the image.

## Registry host

This repository is public, so the registry host is not written in it.
`image.env` holds `ash/ci-portfolio`, and the Containerfile takes the host
from the `CI_REGISTRY` build argument:

- CI reads it from the `CI_REGISTRY` Actions variable (set it once at user
  level), and the workflow passes it to Kaniko.
- The devcontainer reads it from the `CI_REGISTRY` environment variable on
  the machine that builds it.

With it unset the base reference is invalid and the build stops.

## Rebuilds

`.forgejo/workflows/ci-image.yml` rebuilds on pushes to `main` that change
`package-lock.json` or `ci/image/**`, weekly, and by hand. It publishes
only on `main` and only when the `CI_IMAGE_PUSH_TOKEN` secret exists;
otherwise it is a build check. The log prints the `tag@digest`.

## Switching the jobs

After the first publish, the switch is one reviewed edit:

1. Pin the base by digest in the `CI_BASE_IMAGE` default, and publish
   again.
2. In `validate.yml`, set `container.image` to the published `tag@digest`
   and drop the "Install tools" and "Install gitleaks" steps.
3. Replace `build` with the same `image` in the devcontainer, then
   `sh ci/image/pin.sh check`.

`pin.sh` accepts references without the host, so pins here are written as
`ash/ci-portfolio:<tag>@sha256:<digest>` and `ash/ci-base:<tag>@sha256:<digest>`,
and the host stays prefixed at use: `${{ vars.CI_REGISTRY }}/` in the
workflow `container.image`, `${localEnv:CI_REGISTRY}/` in the devcontainer
`image`. `pin.sh` rewrites only the part after the prefix. Before the first
switch, prove on one job that the runner accepts an expression in
`container.image`; the Forgejo reference does not say either way. If it
does not, the jobs need a runner label for the image instead.
