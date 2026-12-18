---
title: Docusaurus Blog
sidebar_label: Docusaurus Blog
sidebar_class_name: sidebar-icon sidebar-icon--docusaurus
tags:
  - docusaurus
  - project
  - react
  - i18n
  - github-actions
  - ci-cd
description: How I turned the Developer Akademie starter template into this Docusaurus 3 blog and knowledge base, with its own look, a German translation and CI/CD.
---

import Link from '@docusaurus/Link';

<Link id="docusaurus-blog" />

# Docusaurus Blog

This site is my DevSecOps learning journal: a Docusaurus 3 project based on the
Developer Akademie starter template, turned into a personal blog and knowledge base
with its own "cyber-security" look, a course roadmap on the homepage, and a German translation.

import GithubLinkAdmonition from '@site/src/components/GithubLinkAdmonition';

<GithubLinkAdmonition 
    link="https://github.com/gordter/dso-blog"
    title="Github Tip" 
    type="tip"
>
Checkout this repository to see the code/implementation
</GithubLinkAdmonition>

## Table of contents

- [Docusaurus Blog](#docusaurus-blog)
  - [Table of contents](#table-of-contents)
  - [Quickstart](#quickstart)
  - [Description](#description)
    - [1. Setup and configuration](#1-setup-and-configuration)
    - [2. Content clean-up](#2-content-clean-up)
    - [3. Look and feel](#3-look-and-feel)
    - [4. Homepage](#4-homepage)
    - [5. Sidebar navigation](#5-sidebar-navigation)
    - [6. Logo and favicon](#6-logo-and-favicon)
    - [7. Dark mode](#7-dark-mode)
    - [8. German translation (i18n)](#8-german-translation-i18n)
    - [9. Site-wide extras](#9-site-wide-extras)
    - [10. Knowledge base components](#10-knowledge-base-components)
    - [11. CI/CD with GitHub Actions](#11-cicd-with-github-actions)
    - [12. Docs versioning](#12-docs-versioning)
    - [Lessons learned](#lessons-learned)
    - [Video](#video)
  - [AI Disclosure](#ai-disclosure)
  - [Further reading](#further-reading)

## Quickstart

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/gordter/dso-blog.git
   cd dso-blog
   npm ci
   ```

2. Create your `.env` from the template and adjust it:

   ```bash
   cp example.env .env
   ```

   `example.env` already contains the values for this repository, including
   `GIT_REPOSITORY_URL` (GitHub and "edit this page" links) and `BLOG_ENABLED=true` (shows the blog).
   It holds no sensitive data; never commit your `.env`.

3. Start the dev server:

   ```bash
   npm start          # English
   npm run start:de   # German
   ```

   The dev server only serves **one** language at a time. To try the language switcher,
   build and serve the site instead:

   ```bash
   npm run build && npm run serve
   ```

## Description

### 1. Setup and configuration

These are the steps I followed to turn the template into my own site.

**`docusaurus.config.ts`**

1. `title`: **Gorden's DSO Learning Journal / Blog**, so it is clear that this is my learning journal and portfolio.
2. `tagline`: *"Passionate about building secure, efficient, and reliable systems."*
3. `url`: default changed to my GitHub Pages domain, `https://gordter.github.io`; `baseUrl` defaults to `/dso-blog/`.
4. Repository URL: a TypeScript variable reads it from the environment, with a default, in the same way as the existing `blogEnabled` variable:

   ```ts
   const blogEnabled = (process.env.BLOG_ENABLED ?? 'true') === 'true'; // on unless set to something else
   const gitRepoUrl = process.env.GIT_REPOSITORY_URL ?? 'https://github.com/gordter/dso-blog';
   ```

5. `editUrl` of the docs **and** the blog use this variable: `` `${gitRepoUrl}/blob/main` ``.
6. `navbar`: title `Home`, my own logo (`logo.svg` / `logo-dark.svg`) with the alt text `DSO Logo`, and the GitHub item uses `href: gitRepoUrl`.
7. `footer`:
   - **Docs** column: added a **Projects** link to `/docs/projects/overview`.
   - **Community** column removed.
   - **More** column: the GitHub link points to my repository (`gitRepoUrl`), and a **Template** link points to the template repository.
   - `copyright`: *"Copyright © [current year] Gorden · All rights reserved."* followed by *"(extended from the developer-akademie-starter)"*.

**`example.env`**

8. Added `GIT_REPOSITORY_URL=https://github.com/gordter/dso-blog` and `BLOG_ENABLED=true`, and replaced the template's placeholder values (`DEPLOYMENT_URL`, `BASE_URL`, `GITHUB_ORG`, `GITHUB_PROJECT`) with the values of this repository. The CI workflow builds the site from this file (`cp example.env .env`), so these values decide what gets deployed. The file holds no sensitive data; `.env` itself is ignored by Git.

**`README.md`**

9. Replaced the deployment documentation with a short note: the site is deployed to GitHub Pages by a prepared GitHub Actions workflow whenever a commit is pushed to the main branch. The quickstart and table of contents no longer point to the removed deployment steps.
10. Removed the **Contributing** section.
11. Described every file and folder of the repository, including the new ones (`i18n/`, icons, favicons, `.github/`, `Dockerfile`, `example.env`).

**GitHub settings**

12. *Settings → Pages → Build and deployment*: set **Source** to **GitHub Actions**, so the workflow can publish the site.
13. Removed the old deployment: before, `USE_SSH=true npm run deploy` built the site locally and pushed the build files to the `gh-pages` branch. The workflow now uploads the build straight to GitHub Pages, so the `gh-pages` branch, `DEPLOYMENT_BRANCH` and `USE_SSH` are no longer needed, and build files can never end up on a source branch again.

**Other changes**

- The Docker image builds with `DEPLOYMENT_URL=https://gordter.github.io`.
- `tsconfig.json`: removed `"ignoreDeprecations": "6.0"`, which broke `npm run typecheck` with *TS5103: Invalid value for '--ignoreDeprecations'*.
- **Security fixes:** `npm audit` reported 23 vulnerabilities after a clean install, all in four packages that Docusaurus 3.10.2 pulls in indirectly (`serialize-javascript`, `tinypool`, `uuid`, `websocket-driver`). `npm audit fix` could not update them, and `npm audit fix --force` would have downgraded Docusaurus to 3.7.0. Instead, an `overrides` section in `package.json` pins the patched versions:

  ```json title="package.json"
  "overrides": {
    "serialize-javascript": ">7.1.2",
    "tinypool": ">=2.1.2",
    "uuid": "^11.1.1",
    "websocket-driver": ">0.8.2"
  }
  ```

- **Repository renamed** from `docusaurus` to `dso-blog`. GitHub redirects the old repository URL, but not the GitHub Pages URL, so `baseUrl` (`/dso-blog/`), `GITHUB_PROJECT`, `GIT_REPOSITORY_URL` and all links in the docs had to change. The site now lives at https://gordter.github.io/dso-blog/.
- All work happened on the feature branch and is merged into `main` through a pull request.

### 2. Content clean-up

- Removed the template's placeholder blog posts, demo guides and the "Docusaurus Tutorial – 5min" button.
- Own author entry in `blog/authors.yml` with avatar (`static/img/gordter.png`), reduced `tags.yml`.
- The example project became this page (`docs/projects/docusaurus-learning-journal.md`); `vserver-setup.md` documents my first cloud server.
- Unused template images (`docusaurus.png`, `docusaurus-social-card.jpg`, the `undraw_*` illustrations) were removed.

### 3. Look and feel

The global styles are split into small modules. `src/css/custom.css` only imports them, in this order:

| Folder | Files | Content |
|---|---|---|
| `base/` | `fonts.css`, `tokens.css`, `global.css` | self-hosted fonts, colors and Infima variables (light + dark), page background, headings, buttons |
| `layout/` | `navbar.css`, `sidebar.css`, `sidebar-icons.css`, `footer.css` | glass navbar, mobile menu, language dropdown, theme toggle, docs sidebar and its icons, footer |
| `content/` | `code.css`, `tables.css`, `cards.css`, `blog-avatar.css` | code blocks, tables, cards, the blog author avatar |
| `components/` | `scroll-progress.css`, `back-to-top.css` | the pieces rendered in `src/theme/Root.tsx` |

| Area | What changed |
|---|---|
| Colors | Primary teal `#00d4d5` with violet `#7b5cff` as second accent; near-black background `#070b12` in dark mode |
| Fonts | Inter (text), Space Grotesk (headings), JetBrains Mono (code, navbar, labels), **self-hosted** in `src/fonts/` as variable fonts (one file covers every weight, split into "latin" and "latin-ext"); no requests to Google |
| Background | Grid pattern with soft teal/violet glows on a fixed layer (`body::before`), so it always fills the window |
| Navbar | Translucent "glass" bar; the blur sits on a layer behind the bar (`.navbar::before`) |
| Mobile navbar | Docs and Blog stay in the bar next to the logo; language switcher, GitHub and theme toggle are in the mobile menu, which has the page's dark background |
| Language dropdown | Surface color, teal border, monospace items, highlighted current language |
| Buttons | Monospace labels, glow on hover |
| Code blocks | Own Prism themes in `docusaurus.config.ts`: GitHub/Dracula token colors on matching backgrounds (`#eef4f7` / `#0b111b`), styled title bars, red highlight for the `This will error` magic comment |
| Tables | Dark header row with teal monospace headings, subtle stripes, rounded corners |
| Footer | Darker gradient, grey gradient line on top, link columns side by side, copyright row below a divider with "powered by Docusaurus." on its own line, smaller font |
| Blog avatar | Spinning teal-to-violet gradient ring with a soft glow around the author photo (based on a [CodePen by nenadkaevik](https://codepen.io/nenadkaevik/pen/rPxNWE)) |
| Mobile browser UI | `theme-color` meta tag, so the browser bars match the dark background |

### 4. Homepage

- **Hero** (`src/pages/index.tsx`, `index.module.css`): dark gradient with a fading grid and scanlines; the title is split into a small `DevSecOps` label and a large gradient headline; the tagline looks like a terminal line (`> …_` with a blinking cursor); neon outline button "To my Projects".
- **Notes | Projects** (`src/components/HomepageFeatures`): two groups side by side. All cards have an icon, a status badge and a link to the notes.
  - **Notes** (Linux, Git, Containers, DevOps, Python) take two thirds of the width and show 2 × 2 cards; the rest slides in with arrow buttons.
  - **Projects** (Docusaurus Blog, V-Server) take one third and show both cards.
  - Planned cards are greyed out and sorted to the end.
  - Tablet: the groups stack; phone: one card at a time, to swipe.
- **Roadmap**: the 12 modules of the 5-month course as cards with duration and status, plus a progress bar that counts the finished required modules.
  - *done*: normal card with a green check badge (an SVG drawn as a CSS mask)
  - *in progress*: teal border, filled icon tile, pulsing badge (a soft tint in light mode)
  - *planned*: greyed out
  - The optional module 12 (Media Law) has a dashed border and a badge "optional · exam voluntary".
- To update the progress, change `status` in the `CourseSchedule` list in `HomepageFeatures/index.tsx`.
- Icons are own line SVGs in `static/img/features/`. Coloured logos (e.g. Python, Tux) are in `static/img/docs/` and loaded as `<img>` through a small `imgIcon()` helper, because Docusaurus inlines and optimizes SVGs, which can mix up the gradient IDs of several coloured SVGs.

### 5. Sidebar navigation

- Thin teal chevrons as accordion arrows, a highlighted active page and a hover state.
- Icons for categories and pages. They are drawn by CSS as a mask, so they take the text color:

  ```yaml title="_category_.yaml"
  className: sidebar-icon sidebar-icon--git
  ```

  ```md title="Front matter of a doc"
  ---
  sidebar_class_name: sidebar-icon sidebar-icon--docusaurus
  ---
  ```

  Each `sidebar-icon--<name>` class is defined in `src/css/layout/sidebar-icons.css` with the icon as an SVG data URI.

### 6. Logo and favicon

- Logo **"Shield Prompt"**: a shield with a terminal prompt `>_`, for security plus the command line.
- `static/img/logo.svg` (light mode) and `static/img/logo-dark.svg` (dark mode); Docusaurus switches them via `srcDark` in the navbar config.
- Favicon set in `static/img/favicon/`: a filled version of the shield, so it stays readable at 16 px.

### 7. Dark mode

- Dark mode is the default, regardless of the operating system setting:

  ```ts title="docusaurus.config.ts"
  colorMode: {
    defaultMode: 'dark',
    respectPrefersColorScheme: false,
  },
  ```

- The color mode toggle shows the mode you switch **to** (sun in dark mode, moon in light mode), done with a small CSS override.

### 8. German translation (i18n)

- `de` added as a second locale, with a language switcher (`localeDropdown`) in the navbar.
- Translations live in `i18n/de/`:
  - `code.json`: homepage texts (all strings in the React components use `translate()` / `<Translate>`)
  - `docusaurus-theme-classic/navbar.json`, `footer.json`: navbar and footer
  - `docusaurus-plugin-content-docs/current.json`: sidebar labels
  - `docusaurus-plugin-content-docs/current/…`: translated docs (knowledge base and projects)
  - `docusaurus-plugin-content-blog/`, `docusaurus-plugin-content-pages/`: blog post and pages
- Docs without a German file fall back to the English version (e.g. the Docusaurus guides).
- A German doc is only used when its path matches the English file **exactly**, including the number prefix: `docs/knowledge-base/DevOps/01-devops-roadmap.mdx` → `i18n/de/docusaurus-plugin-content-docs/current/knowledge-base/DevOps/01-devops-roadmap.mdx`. After renaming or renumbering an English file, rename its German copy too.
- `npm run build` builds both languages; German is served under `/dso-blog/de/`.

### 9. Site-wide extras

`src/theme/Root.tsx` wraps every page and adds:

- **Scroll progress bar**: a 3 px teal-to-violet bar at the top of the window. Browsers with scroll-driven animations draw it in pure CSS (`animation-timeline: scroll()`); for the others, a small script sets the same transform. The script also updates `aria-valuenow`, so screen readers get the progress value.
- **Back-to-top button**: fixed at the bottom right, fades in after scrolling about 400 px, scrolls smoothly (instantly with reduced motion). It replaces Docusaurus' own button on docs pages, so there is never more than one.

### 10. Knowledge base components

Two small React components (`src/components/`) turn knowledge base notes into visual overviews. Their content stays in the `.mdx` file, so it is easy to edit and to translate.

- **`TechCards`**: a numbered card grid. Each card's list is plain Markdown; text in `*(…)*` is shown as a muted explanation. Used in [*Security → Cyber Security Technologies*](../../knowledge-base/05-security/01-cyber-security-technologies/index.mdx).

  ```mdx
  <TechGrid>
  <TechCard title="Network Security">

  - Firewalls (Next-Gen, WAF)
  - CASB *(Cloud Access Security Broker)*

  </TechCard>
  </TechGrid>
  ```

- **`RoadmapTree`**: a skill tree with connector lines, used in [*DevOps → DevSecOps Roadmap*](../../knowledge-base/04-devops/01-devops-roadmap.mdx). Items are data with an optional `level` (necessary, recommended, optional; shown as a coloured marker on the connector line) and `done` (✓, green pill). Every list below a category is ordered by level; a group ranks like its most important entry.

  ```js
  {label: 'Containers', children: [{label: 'Docker', done: true}, {label: 'Kubernetes'}]}
  ```

### 11. CI/CD with GitHub Actions

Each workflow file is explained step by step in [GitHub Actions Workflows](../../knowledge-base/02-git/02-github-actions-workflows.md).

| File | Runs on | Does |
|---|---|---|
| `.github/workflows/main.yml` | push / pull request to `main` | entry point; calls `deploy.yaml` |
| `.github/workflows/deploy.yaml` | called by `main.yml`, or manually | type check and build; on `main` also publishes to GitHub Pages |
| `.github/workflows/create-pr.yaml` | push to any other branch | opens a pull request to `main` |
| `.github/workflows/check-open-pr.yaml` | push to any other branch | fails if the branch has no open pull request |
| `.github/dependabot.yml` | weekly, Monday 06:00 | update pull requests for npm packages, GitHub Actions and the Docker base image |

What I changed in `deploy.yaml`:

- Pull requests only **build** the site (as a check); nothing is uploaded. Only pushes to `main` publish.
- The Pages permissions (`pages: write`, `id-token: write`) are given to the deploy job only, and one deployment runs at a time (`concurrency`).
- It stays a **reusable workflow** (`on: workflow_call`): `main.yml` calls it, so it must not have its own `push` / `pull_request` triggers.
- `cp example.env .env` before the build: all settings come from `example.env`, in CI as well as locally.

### 12. Docs versioning

The docs are versioned with `npm run docusaurus docs:version 1.0`:

- `versioned_docs/version-1.0/` and `versioned_sidebars/` hold a frozen copy of the docs; `versions.json` lists the versions.
- `/docs/` shows the latest version (1.0); `/docs/next/` shows the work in progress in `docs/`.
- A `docsVersionDropdown` in the navbar switches between them.
- German: each version has its own labels and translations. `current.json` labels the work in progress ("In Arbeit"), `version-1.0.json` labels version 1.0 ("1.0"), and the translated docs of 1.0 live in `i18n/de/docusaurus-plugin-content-docs/version-1.0/`.

### Lessons learned

- **"Page Not Found" on `/de/` in development** is expected: `npm start` serves only one locale. Use `npm run start:de`, or `npm run build && npm run serve`.
- **Translated docs have their own front matter.** Settings like `sidebar_class_name` must be added to the German copy too.
- **`translate()` needs literal strings** so that `npm run write-translations` can extract them.
- **A workflow that another workflow calls needs `on: workflow_call`.** `main.yml` runs `deploy.yaml` with `uses:`; giving `deploy.yaml` its own `push` trigger instead made every run fail with *"workflow is not reusable as it is missing a `on.workflow_call` trigger"*.
- **`Boolean(…) ?? true` never falls back.** `Boolean()` always returns `true` or `false`, never `null` or `undefined`. A default has to be applied before the comparison: `(process.env.BLOG_ENABLED ?? 'true') === 'true'`.
- **Translated files must keep the English file names.** After renumbering `02-devops-roadmap.mdx` to `01-…` in English, the German copy was silently ignored and the page showed in English.
- **Every docs version needs its own translation file.** Copying `current.json` for version 1.0 also copied its label, so the German dropdown showed "Aktuell" twice.
- **Never commit to `main` directly.** Every push to `main` runs the deployment; changes belong on the feature branch and reach `main` through the pull request.
- **Never let a deployment push build files to the branch with the source code.** `docusaurus deploy` with the deployment branch set to `main` overwrote the source. Deploying through GitHub Actions uploads the build directly and needs no build branch at all.
- **Renaming a repository changes the GitHub Pages URL without a redirect.** `baseUrl` has to change with it, or the site loads without styles and its links break.

---

import VideoEmbed from '@site/src/components/VideoEmbed';

### Video

<VideoEmbed provider="youtube" id="RVnKN9c084g" title="Walkthrough of my submission" />

---

## AI Disclosure

:::info[AI assistance]

I involved Claude, an AI assistant by Anthropic, in the changes to this project. But instead of pure "vibe coding", I fully controlled the process and the intended result: I decided what to build and how it should look, checked every change before taking it over, and kept the final say over what went into the site.

:::

## Further reading
- [Checklist](./checklist.md)
- [Docusaurus documentation](https://docusaurus.io/docs)
- [Docusaurus i18n tutorial](https://docusaurus.io/docs/i18n/tutorial)
- [Styling and layout in Docusaurus](https://docusaurus.io/docs/styling-layout)
- [Sidebar items and `className`](https://docusaurus.io/docs/sidebar/items)
- [Infima, the CSS framework behind Docusaurus](https://infima.dev/)
- [Developer Akademie starter template](https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template)
