# Gorden's DSO Learning Journal / Blog

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

Live site: https://gordter.github.io/dso-blog/

## Repository Description

This repository hosts my DevSecOps learning journal and portfolio, built with Docusaurus. It documents my progress through the Developer Akademie DevSecOps course: a knowledge base, project reports, a blog and a course roadmap on the homepage. The site is available in English and German and is extended from the [developer-akademie-starter](https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template) template.

## Table of Contents

- [Gorden's DSO Learning Journal / Blog](#gordens-dso-learning-journal--blog)
  - [Repository Description](#repository-description)
  - [Table of Contents](#table-of-contents)
  - [Quickstart](#quickstart)
    - [Prerequisites](#prerequisites)
  - [Configuration](#configuration)
  - [Repository Structure](#repository-structure)
  - [Deployment](#deployment)

## Quickstart

### Prerequisites

- [Node.js](https://nodejs.org/) v26 or later (see `engines` in `package.json`)

1. Installation

   ```
   $ npm install
   ```

2. Configuration

   ```
   $ cp example.env .env
   ```

   See [Configuration](#configuration) for the available variables.

3. Local Development

   ```
   $ npm start          # English
   $ npm run start:de   # German
   ```

   This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server. The development server serves one language at a time.

4. Build

   ```
   $ npm run build
   $ npm run serve      # optional: preview the build, incl. the language switcher
   ```

   This command generates static content for all languages into the `build` directory and can be served using any static contents hosting service.

## Configuration

The site reads its settings from environment variables (`.env`). `example.env` contains the values for this repository; it holds no secrets. Never commit your `.env` file.

| Variable | Description |
|---|---|
| `DEPLOYMENT_URL` | Production URL of the site, e.g. `https://gordter.github.io` |
| `BASE_URL` | Path the site is served under, e.g. `/dso-blog/` |
| `GITHUB_ORG` | GitHub user or organization that owns the repository |
| `GITHUB_PROJECT` | Name of the GitHub repository |
| `GIT_REPOSITORY_URL` | Repository URL, used for the GitHub links and the "edit this page" links |
| `BLOG_ENABLED` | `true` shows the blog in the navbar and footer |

## Repository Structure

The repository is organized as follows:

- `blog/`: Contains markdown files for blog posts, plus `authors.yml` and `tags.yml`. Blog-related metadata is automatically picked up by the Docusaurus configuration.
- `docs/`: Contains markdown files for documentation (knowledge base, projects, guides). The sidebar is generated from this folder structure; `_category_.yaml` files set labels, order and sidebar icons.
- `i18n/de/`: German translations: UI texts (`code.json`), navbar and footer, sidebar labels, and translated docs and blog posts. Pages without a German file fall back to English.
- `src/`: Contains the site's own code:
  - `components/`: custom React components (`HomepageFeatures`, `GithubLinkAdmonition`)
  - `pages/index.tsx`: the homepage
  - `theme/Root.tsx`: wraps every page; adds the scroll progress bar and the back-to-top button
  - `css/`: global styles. `custom.css` imports the modules in `base/` (fonts, design tokens), `layout/` (navbar, sidebar, footer), `content/` (code, tables, cards) and `components/`
  - `fonts/`: self-hosted fonts (Inter, JetBrains Mono, Space Grotesk), each with its licence (`OFL.txt`)
- `static/`: Stores static assets served directly without processing:
  - `img/logo.svg`, `img/logo-dark.svg`: site logo for light and dark mode
  - `img/favicon/`: favicons and web manifest
  - `img/features/`: icons of the homepage cards
  - `img/sidebar/`: icons of the docs sidebar
  - `img/gordter.png`: author avatar
- `.github/`: GitHub Actions workflows (build and deploy to GitHub Pages, pull request checks) and the Dependabot configuration.
- `Dockerfile`, `.dockerignore`: build the site and serve it with NGINX in a container (see the guide in `docs/guides/`).
- `example.env`: template for the environment variables (see [Configuration](#configuration)).
- `sidebars.ts`: Configures the structure of sidebars in the documentation section.
- `docusaurus.config.ts`: Main configuration file for customizing and managing Docusaurus behavior.
- `package.json`, `package-lock.json`: dependencies and npm scripts. The `overrides` section in `package.json` pins patched versions of vulnerable packages that Docusaurus pulls in indirectly.
- `tsconfig.json`, `babel.config.js`: TypeScript and Babel configuration.
- `LICENSE`: license of the project.
- `build/`: Generated after running the `npm run build` command (not committed). Contains the static website files ready for deployment.

New content can be added as follows:

- Add new documentation files to the `docs/` folder.
- Add new blog posts to the `blog/` folder. No additional configuration is required.
- Add German translations of a page at the same path under `i18n/de/`.

## Deployment

The website is deployed automatically to GitHub Pages by a prepared GitHub Actions workflow whenever a commit is pushed to the `main` branch. No manual deployment step is needed.
