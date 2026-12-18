# AGENTS.md

Instructions for AI assistants and coding agents working on this repository. Follow them for every change. If a request conflicts with a rule here, point out the conflict before you act.

## Project

- My DevSecOps learning journal (Developer Akademie course): knowledge base, project reports and a blog.
- **Docusaurus 3.10.2**, React 18, TypeScript. Node.js **26 or newer** (`engines` in `package.json`).
- Live site: <https://gordter.github.io/dso-blog/>, `baseUrl` is `/dso-blog/`.
- Two languages: **English** (default) and **German** (`i18n/de/`). Every doc exists in both.

## Commands

```bash
npm ci                    # install exact dependencies
npm start                 # dev server, English
npm run start:de          # dev server, German
npm run typecheck         # TypeScript check (CI runs it)
npm run build             # builds both locales; must pass before you finish
npm run serve             # serve the production build locally
npm run write-translations -- --locale de   # new UI strings for i18n/de/code.json
```

A change is only done when `npm run typecheck` and `npm run build` pass without errors. Fix new warnings (broken links, duplicate routes) too.

## Hard rules

These come from the course checklist and are not negotiable:

- Never store SSH keys in the repository workspace.
- Never store passwords, tokens or user names in code. Use environment variables.
- Never add IP addresses or other sensitive information to the repository.
- Never commit `.env`. `example.env` holds public placeholder values only; check it for secrets before every commit.
- Never commit to `main`. Work on a branch; changes reach `main` through a pull request (the workflows open it automatically).
- Do not change deployment settings (`docusaurus.config.ts` URLs, `.github/workflows/`) unless explicitly asked.

## Repository structure

```text
docs/                         English docs
  knowledge-base/             NN-topic/ folders, each with _category_.yaml
  projects/                   project reports
i18n/de/
  code.json                   German UI strings (translate() ids)
  docusaurus-plugin-content-docs/
    current.json              German sidebar/category labels
    current/                  German docs, same paths as docs/
blog/                         blog posts, authors.yml, tags.yml
src/components/               RoadmapTree, TechCards, GithubLinkAdmonition, VideoEmbed, …
src/css/                      base/, layout/ (sidebar, sidebar-icons), content/, components/
static/img/                   images and icons
```

## Commit messages

Short, lowercase prefix, imperative content; combine several changes with ` | `:

```text
add: django cheat sheet
fix: front matter of checklist
add: docs and icons | remove: versioning
```

Prefixes: `add:`, `fix:`, `remove:`, `docs:`, `refactor:`. Agents add their usual co-author trailer if they have one.

## Docs: files and folders

- File and folder names: **kebab-case** with a two-digit **number prefix** for ordering: `03-python/04-flask-jinja-cheatsheet.md`. Docusaurus strips the prefix from URLs.
- Use `.md` for plain pages and `.mdx` when the page defines data or uses components heavily. Both are parsed as **MDX**.
- Every folder has a `_category_.yaml`:

  ```yaml
  label: "Python"
  link:
    type: "generated-index"
  position: 3
  className: sidebar-icon sidebar-icon--python
  ```

- When you **rename, move or delete** a page, do the same in `i18n/de/…`. Leftover files cause duplicate routes, and a German file with a different name is silently ignored.
- Do not change an existing page's `id`, file name or `slug` unless asked: it changes the URL.
- Never give a page the same name as its folder (`baby-tools-world/baby-tools-world.md`), and don't name it `index.md` or `README.md` unless it is meant as the category page: Docusaurus turns such a file into the category's index page, and its URL loses the file name. Use a distinct name such as `vserver/vserver-setup.md`.

## Docs: front matter

Keys in this order; omit optional ones you don't need:

```yaml
---
id: flask-jinja-cheatsheet              # optional, only if the URL must differ from the file name
title: "Flask + Jinja2 Cheat Sheet for Beginners"
sidebar_label: "Flask + Jinja2 Cheat Sheet"
sidebar_class_name: sidebar-icon sidebar-icon--flask
sidebar_position: 4                     # optional, the number prefix usually suffices
description: "One or two sentences: what the page covers. Shown on doc cards and in search results."
toc_max_heading_level: 3                # optional
tags:
  - python
  - flask
  - cheatsheet
---
```

- **Every page has `title`, `sidebar_label`, `sidebar_class_name`, `description` and `tags`.**
- **Quote** `title` and `description` with double quotes when they contain `: `, `#`, `[`, `{`, `&`, `*` or start with a special character. When unsure, quote. An unquoted `: ` breaks the build.
- **Tags:** block list, lowercase, hyphen-separated, English in both languages. Reuse existing tags before inventing new ones:
  `linux`, `parrot-os`, `shell`, `git`, `github`, `github-actions`, `ci-cd`, `python`, `javascript`, `django`, `flask`, `jinja2`, `web-framework`, `cheatsheet`, `vim`, `editor`, `cli`, `docker`, `docker-desktop`, `containers`, `dockerfile`, `kubernetes`, `kubectl`, `security`, `devsecops`, `devops`, `docusaurus`, `project`, `overview`, `server`, `ssh`, `nginx`.
  Three to eight tags per page.
- Blog posts use the tags defined in `blog/tags.yml`; add new blog tags there.

## Docs: page structure

Every content page follows this order:

1. Imports (directly after the front matter).
2. `<Link id="…" />` anchor, then the **H1** (only one per page).
3. A short intro: one or two sentences.
4. Optional admonitions (`:::info[Version]`, `:::note[Placeholders]`, …).
5. **Table of contents**, on longer pages (more than about 150 lines or six H2 sections).
6. The content sections (H2, H3; H4 only when really needed).
7. **Further reading**: always the last section.

### Table of contents

Use the existing format (VS Code "Markdown All in One" style). It lists H1 to H3 and includes its own heading:

```mdx
import Link from '@docusaurus/Link';

<Link id="django-cheat-sheet-for-beginners" />

# Django Cheat Sheet for Beginners

The commands, files and concepts you use most when you start with Django.

## Table of contents

- [Django Cheat Sheet for Beginners](#django-cheat-sheet-for-beginners)
  - [Table of contents](#table-of-contents)
  - [Setup](#setup)
  - [Concepts](#concepts)
    - [Models and the ORM](#models-and-the-orm)
  - [Further reading](#further-reading)
```

- The `<Link id>` gives the H1 an anchor; its id is the slug of the H1.
- Anchors follow GitHub's slug rules (github-slugger, as Docusaurus uses): lowercase, remove everything except letters, digits, `-`, `_` and spaces, then spaces → `-`. Examples: `JavaScript → Python: The Fundamentals` → `javascript--python-the-fundamentals`; `` `main.yml`: the entry point `` → `mainyml-the-entry-point`. Repeated headings get `-1`, `-2`.
- A heading with a custom id (`## Install {#install}`) uses that id.
- **Regenerate the list whenever headings change.** Every link must point to an existing heading.
- German heading: `## Inhaltsverzeichnis`.

### Further reading

```md
## Further reading

- [Django tutorial: Writing your first Django app](https://docs.djangoproject.com/en/6.1/intro/tutorial01/)
- [Deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)
```

- Three to six links, official documentation first. Only links you have checked; never guess URLs.
- A closely related page of this site may come first (see [Cross-linking](#cross-linking)).
- German: `## Weiterführende Links`, followed by the line `Die Links führen überwiegend zu englischsprachigen Seiten.` when the links are in English.

### Cross-linking

Link to another doc page only when it helps the reader: the other page explains the topic in more depth, is the obvious next step, or covers the same thing from another side. A shared tag or a passing mention is not enough. Fewer, useful links beat many weak ones.

Good examples on this site:

- The Flask cheat sheet compares Flask with Django → link to the Django cheat sheet, and back in their further reading.
- The Docusaurus Blog's CI/CD section summarizes the workflows → link to *GitHub Actions Workflows*, which explains them in detail.
- *Kubernetes with Docker Desktop* needs Docker Desktop first → link to *Install Docker Desktop*.

How to link:

- **Inline**, where the topic comes up, on the words that name it. Not in headings or code, not twice to the same page in one section.
- **Further reading** may start with one or two closely related pages of this site, using the target page's title as link text.
- **Relative file paths** with the extension: `./04-flask-jinja-cheatsheet.md`, `../../projects/vserver/vserver-setup.md`. The same path works for the German copy. Never hard-code `/dso-blog/docs/…` URLs. Anchors (`./page.md#anchor`) must exist.
- German pages use the same paths with German link text.

### Exceptions

- **DevSecOps Roadmap** (`04-devops/01-devops-roadmap.mdx`) and **Cyber Security Technologies** (`05-security/01-cyber-security-technologies/`) have their own layout: no TOC, keep their structure. The Cyber Security Technologies overview and its subpages follow the pattern already in that folder.
- **Overview pages** (`knowledge-base/intro.md`, `projects/overview.mdx`) only show `<DocCardList />`: tags, no TOC, no further reading.
- Short pages (under about 150 lines) need no TOC; the right-hand TOC is enough.

## Writing style

- English pages: plain, direct, short sentences. Explain why, not only what. No marketing language.
- German pages: address the reader with **du**, same structure and content as the English page.
- Headings in sentence case for new pages (`## Common beginner errors`).
- Commands and examples must work as shown. Mark placeholders: `<user>`, `<server-ip>`.
- For versions and fast-changing facts, say which version the page targets (`:::info[Version]`) and add `*Last reviewed: <Month YYYY>.*` where the page reviews a topic.
- Check facts against current sources; prefer official documentation.
- Pages I wrote with AI help keep their AI-assistance note; don't remove it.

## MDX rules

- Outside code, never write bare `{`, `}` or `<` in text: MDX treats them as JSX. Put them in inline code or code blocks.
- In table cells, a `|` inside inline code must be escaped: `` `{{ value \| filter }}` ``.
- Code blocks always have a language. Available: Prism defaults plus `powershell`, `hcl`, `docker` (`dockerfile`) and `vim`. Django and Jinja templates use `html`; plain trees and output use `text`. Use `title="path/file.py"` for file names.
- Admonitions with a title and blank lines inside:

  ```md
  :::tip[Project vs. app]

  Text.

  :::
  ```

  Types: `note`, `tip`, `info`, `warning`, `danger`.

- Images go to `static/img/…` and are referenced with an absolute path from the site root (`/img/…`).

## German translation (i18n)

- Each English doc has a German copy at the **same path and file name**, including the number prefix: `docs/X` → `i18n/de/docusaurus-plugin-content-docs/current/X`.
- Same front matter keys and values for `id`, `sidebar_class_name`, `sidebar_position` and `tags`; translate `title`, `sidebar_label` and `description`.
- Translate text and code comments; keep code, commands, file names and anchors in code unchanged.
- Terminology: translate "secrets" (passwords, keys, tokens) as **„sensible Daten“**, never „Geheimnisse“ („Keine sensiblen Daten im Image“).
- Category labels and generated-index titles go into `i18n/de/docusaurus-plugin-content-docs/current.json` (`sidebar.tutorialSidebar.category.<label>`).
- UI strings in components use `translate({id, message})`; add the German text to `i18n/de/code.json`.
- Change both languages in the same commit.

## Sidebar icons

- Pages use `sidebar_class_name: sidebar-icon sidebar-icon--<name>`, categories `className:` with the same classes.
- **Tools, software, products and other proper names** get the brand name as icon name: `sidebar-icon--vim`, `sidebar-icon--docker`, `sidebar-icon--django`, `sidebar-icon--kubernetes`, `sidebar-icon--docusaurus`. Short kebab-case, as the brand is usually written (`docker-desktop`, `vscode`).
- **General topics** use the existing illustrative icons and keep them: `map`, `branch`, `play`, `shield`, `check`, `server`, `book`, `folder`, `document`, `layers`, `grid`, … Don't rename these.
- Check `src/css/layout/sidebar-icons.css` first and reuse an icon that already fits.
- Use a brand-name class even if the icon doesn't exist yet. **Don't create icon CSS**: I add the icons myself. Mention new icon names in your summary so I know which icons are missing.

## Components

- **`RoadmapTree`** (`src/components/RoadmapTree`): skill tree for the DevSecOps Roadmap. Data: `{label, level?, done?, course?, notes?, children?}`, `level` is `necessary`, `recommended` or `optional`. Lists sort by level; categories keep their order.
- **`TechCards`** (`TechGrid`, `TechCard`, `TechLegend`): cards for Cyber Security Technologies. List items start with `[x]` (done), `[~]` (in progress) or `[ ]` (planned).
- **`GithubLinkAdmonition`**, **`VideoEmbed`**: used in project reports.
- **`DocCardList`** (`@theme/DocCardList`): card list of a category's pages.
- **Tables:** `src/theme/MDXComponents.tsx` wraps every Markdown table in a `.table-wrapper` (full width, scrolls sideways when too wide, minimum width on mobile). Write plain Markdown tables; don't add your own wrappers or `<table>` HTML.
- Styles go into CSS modules next to the component or into the matching file in `src/css/`; use the CSS variables from `src/css/base/tokens.css` instead of hard-coded colours. Check light and dark mode. Text must reach WCAG AA contrast (4.5:1, large text 3:1), icons and borders that carry meaning 3:1; in light mode use `--ifm-color-primary` for teal text, not the bright `--cyber-accent`. Animations must stop under `prefers-reduced-motion: reduce`.

## Before you finish

- [ ] `npm run typecheck` and `npm run build` pass.
- [ ] English and German page changed together, same file names.
- [ ] Front matter complete and valid YAML (quotes where needed), tags from the list above.
- [ ] TOC regenerated if headings changed; all anchors exist.
- [ ] Further reading is the last section, links checked.
- [ ] Cross-links only where they help the reader; all relative links point to existing files.
- [ ] No secrets, keys, tokens, IP addresses or `.env` in the diff.
- [ ] No leftover files after renames or moves.
