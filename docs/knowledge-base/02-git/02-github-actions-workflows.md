---
title: GitHub Actions Workflows
sidebar_label: GitHub Actions Workflows
sidebar_class_name: sidebar-icon sidebar-icon--play
description: What happens in the .github folder of this site, file by file and step by step.
tags:
  - git
  - github
  - github-actions
  - ci-cd
  - security
---

import Link from '@docusaurus/Link';

<Link id="github-actions-workflows" />

# GitHub Actions Workflows

This site is built, checked and published automatically by **GitHub Actions**. All of it is configured in the `.github/` folder of the repository. This note explains what each file does, when it runs, and why.

## Table of contents

- [GitHub Actions Workflows](#github-actions-workflows)
  - [Table of contents](#table-of-contents)
  - [The basics](#the-basics)
  - [How the files work together](#how-the-files-work-together)
  - [`main.yml`: the entry point](#mainyml-the-entry-point)
  - [`deploy.yaml`: build and publish](#deployyaml-build-and-publish)
    - [Triggers](#triggers)
    - [Job 1: `build`](#job-1-build)
    - [Job 2: `deploy`](#job-2-deploy)
  - [`create-pr.yaml`: open the pull request](#create-pryaml-open-the-pull-request)
  - [`check-open-pr.yaml`: no work outside a pull request](#check-open-pryaml-no-work-outside-a-pull-request)
  - [`dependabot.yml`: keep dependencies up to date](#dependabotyml-keep-dependencies-up-to-date)
  - [Security in these workflows](#security-in-these-workflows)
  - [Further reading](#further-reading)

## The basics

| Term | Meaning |
|---|---|
| **Workflow** | A YAML file in `.github/workflows/`. It says *when* to run (`on:`) and *what* to run (`jobs:`). |
| **Event / trigger** | What starts a workflow: a `push`, a `pull_request`, a manual run (`workflow_dispatch`), or a call from another workflow (`workflow_call`). |
| **Job** | A group of steps that runs on its own fresh machine (the **runner**, here `ubuntu-latest`). Jobs run in parallel unless one `needs` another. |
| **Step** | One command (`run:`) or one ready-made **action** (`uses:`), such as `actions/checkout`. |
| **Artifact** | A file bundle that one job uploads and another job downloads, e.g. the built website. |
| **`GITHUB_TOKEN`** | A short-lived token GitHub creates for every run. `permissions:` decides what it may do. |

## How the files work together

```text
push to a feature branch
 ├─ create-pr.yaml ......... opens a pull request to main (if there is none yet)
 └─ check-open-pr.yaml ..... fails if the branch has no open pull request

pull request to main
 └─ main.yml ──calls──> deploy.yaml
                         ├─ build   type check + build (a check only, nothing is uploaded)
                         └─ deploy  skipped

push to main (e.g. the merged pull request)
 └─ main.yml ──calls──> deploy.yaml
                         ├─ build   type check + build + upload the site
                         └─ deploy  publish the upload to GitHub Pages

every Monday, 06:00
 └─ dependabot.yml ......... update pull requests for npm, GitHub Actions and Docker
```

## `main.yml`: the entry point

```yaml title=".github/workflows/main.yml"
name: CI/CD Workflow
on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main

permissions:
  contents: write
  pull-requests: write
  pages: write
  id-token: write

jobs:
  build-and-deploy-to-pages:
    name: Build website and deploy to GitHub Pages
    uses: ./.github/workflows/deploy.yaml
```

- **`on`**: runs for every push to `main` and every pull request into `main`.
- **`permissions`**: the most the called workflow may use. A called workflow can only keep or *reduce* these rights, never add new ones.
- **`uses: ./.github/workflows/deploy.yaml`**: the job has no steps of its own; it runs the **reusable workflow** `deploy.yaml`. The called workflow sees the same event (`push` or `pull_request`) and the same branch as `main.yml`.

This file comes from the course template and stays as it is.

## `deploy.yaml`: build and publish

### Triggers

```yaml title=".github/workflows/deploy.yaml"
on:
  workflow_call:
  workflow_dispatch:

permissions:
  contents: read
```

- **`workflow_call`** makes the workflow reusable. Without it, `main.yml` cannot call it, and every run fails with *"workflow is not reusable as it is missing a `on.workflow_call` trigger"*.
- It deliberately has **no `push` or `pull_request` trigger**: `main.yml` already reacts to those. Both files listening to `push` would build everything twice.
- **`workflow_dispatch`** adds a *Run workflow* button in the Actions tab, for a manual run.
- **`permissions: contents: read`**: by default the token may only read the code. Only the deploy job gets more (see below).

### Job 1: `build`

| Step | What happens |
|---|---|
| `actions/checkout@v7` with `fetch-depth: 0` | Copies the repository onto the runner, with the full history. |
| `actions/setup-node@v7` with `node-version: 26`, `cache: npm` | Installs Node.js 26. `cache: npm` keeps downloaded packages between runs, which makes the next install faster. |
| `npm ci` | Installs exactly the versions in `package-lock.json`, from scratch. Unlike `npm install`, it never changes the lock file, so CI builds what was tested locally. |
| `npm run typecheck` | Runs the TypeScript compiler without output. A type error stops the run before anything is built. |
| `cp example.env .env` | The site reads its settings (`BASE_URL`, `GIT_REPOSITORY_URL`, `BLOG_ENABLED`, …) from `.env`. `example.env` holds the public, non-secret values of this repository, so CI builds with the same settings as a local build. |
| `npm run build` | Builds the static site, in English and German, into `build/`. Broken links make this step fail. |
| `actions/upload-pages-artifact@v5` (`if: github.event_name != 'pull_request'`) | Packs `build/` as the artifact GitHub Pages expects. Skipped for pull requests: there, the build is only a check. |

### Job 2: `deploy`

```yaml
deploy:
  if: github.event_name != 'pull_request' && github.ref == 'refs/heads/main'
  needs: build
  concurrency:
    group: pages
    cancel-in-progress: false
  permissions:
    pages: write
    id-token: write
  environment:
    name: github-pages
    url: ${{ steps.deployment.outputs.page_url }}
  steps:
    - id: deployment
      uses: actions/deploy-pages@v5
```

- **`if`**: only for pushes to `main`. Pull requests and other branches never publish.
- **`needs: build`**: waits for the build. If the build fails, nothing is published, and the live site stays as it was.
- **`concurrency`**: only one deployment at a time. A second one waits instead of cancelling a deployment that is half done.
- **`permissions`**: only this job may write to Pages. `id-token: write` lets it get a short-lived **OIDC** token, with which GitHub Pages checks that the upload really comes from this repository. No password or secret is stored anywhere.
- **`environment: github-pages`**: shows the deployment and its URL on the repository page and in the run summary.
- **`actions/deploy-pages`**: takes the uploaded artifact and publishes it.

This only works if *Settings → Pages → Build and deployment → Source* is set to **GitHub Actions**.

## `create-pr.yaml`: open the pull request

Runs on every push to a branch other than `main` / `master`. It calls the GitHub API with `curl` and asks to open a pull request from the branch into `main`.

- If a pull request already exists, the API answers with an error message, and nothing changes. The step still counts as successful, because `curl` only fails on network errors.
- It needs `contents: write` and `pull-requests: write`, so that its token may create pull requests.
- The `if` on the job compares the full branch name (`refs/heads/…`) with the default branch name (`main`), so it is always true. That is harmless, because `branches-ignore` already excludes `main`.

## `check-open-pr.yaml`: no work outside a pull request

Runs on every push to a branch other than `main`, and when a pull request is opened. It uses the GitHub CLI (`gh pr list`) to count the open pull requests for the branch, and fails if there is none.

This makes sure every change goes through a pull request, where the build check from `deploy.yaml` runs.

:::note
On the **first** push of a new branch, this check can run before `create-pr.yaml` has opened the pull request, and fail once. It passes on the next push, or after re-running it.
:::

## `dependabot.yml`: keep dependencies up to date

Not a workflow, but configuration for **Dependabot**, which checks for updates every Monday at 06:00 (Berlin time) and opens pull requests for them:

| Ecosystem | Checks | Pull requests |
|---|---|---|
| `npm` | `package.json` | grouped: all Docusaurus/MDX packages together, all other minor and patch updates together; max. 5 open |
| `github-actions` | the `uses:` versions in the workflows | all actions in one pull request |
| `docker` | the base image in the `Dockerfile` | max. 3 open |

Each update pull request runs through `main.yml` like any other, so an update that breaks the build is visible before it is merged.

Runs started by Dependabot get a **read-only** `GITHUB_TOKEN` and no repository secrets. That is fine here: for pull requests, `deploy.yaml` only builds, and building needs nothing but read access.

## Security in these workflows

- **Least privilege**: the token only gets the rights a job needs; only the deploy job may write to Pages.
- **No stored secrets**: publishing uses a short-lived OIDC token. `example.env` holds only public values.
- **Checks before publishing**: type check and build must pass; a failed build never replaces the live site.
- **Pinned major versions** (`@v7`, `@v5`), kept current by Dependabot.

## Further reading

- [Docusaurus Blog](../../projects/docusaurus/docusaurus-blog.md)
- [GitHub Docs: Reuse workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)
- [GitHub Docs: Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub Docs: Controlling permissions for `GITHUB_TOKEN`](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/controlling-permissions-for-github_token)
- [GitHub Docs: Dependabot on GitHub Actions](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-on-actions)
