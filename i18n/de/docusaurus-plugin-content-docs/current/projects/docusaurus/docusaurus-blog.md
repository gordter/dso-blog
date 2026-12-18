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
description: Wie ich das Starter-Template der Developer Akademie in diesen Docusaurus-3-Blog mit Wissensdatenbank umgebaut habe, mit eigenem Look, deutscher Übersetzung und CI/CD.
---

import Link from '@docusaurus/Link';

<Link id="docusaurus-blog" />

# Docusaurus Blog

Diese Seite ist mein DevSecOps-Lerntagebuch: ein Docusaurus-3-Projekt auf Basis der
Starter-Vorlage der Developer Akademie, ausgebaut zu einem persönlichen Blog und einer
Wissensdatenbank mit eigenem „Cyber-Security“-Look, einer Kurs-Roadmap auf der Startseite
und einer deutschen Übersetzung.

import GithubLinkAdmonition from '@site/src/components/GithubLinkAdmonition';

<GithubLinkAdmonition 
    link="https://github.com/gordter/dso-blog"
    title="GitHub-Tipp" 
    type="tip"
>
Schau dir dieses Repository an, um den Code und die Umsetzung zu sehen.
</GithubLinkAdmonition>

## Inhaltsverzeichnis

- [Docusaurus Blog](#docusaurus-blog)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Schnellstart](#schnellstart)
  - [Beschreibung](#beschreibung)
    - [1. Einrichtung und Konfiguration](#1-einrichtung-und-konfiguration)
    - [2. Inhalte aufgeräumt](#2-inhalte-aufgeräumt)
    - [3. Look and Feel](#3-look-and-feel)
    - [4. Startseite](#4-startseite)
    - [5. Sidebar-Navigation](#5-sidebar-navigation)
    - [6. Logo und Favicon](#6-logo-und-favicon)
    - [7. Dark Mode](#7-dark-mode)
    - [8. Deutsche Übersetzung (i18n)](#8-deutsche-übersetzung-i18n)
    - [9. Seitenweite Extras](#9-seitenweite-extras)
    - [10. Komponenten für die Wissensdatenbank](#10-komponenten-für-die-wissensdatenbank)
    - [11. CI/CD mit GitHub Actions](#11-cicd-mit-github-actions)
    - [12. Versionierung der Doku](#12-versionierung-der-doku)
    - [Erkenntnisse](#erkenntnisse)
    - [Video](#video)
  - [Hinweis zum KI-Einsatz](#hinweis-zum-ki-einsatz)
  - [Weiterführende Links](#weiterführende-links)

## Schnellstart

1. Repository klonen und Abhängigkeiten installieren:

   ```bash
   git clone https://github.com/gordter/dso-blog.git
   cd dso-blog
   npm ci
   ```

2. Die `.env` aus der Vorlage anlegen und anpassen:

   ```bash
   cp example.env .env
   ```

   `example.env` enthält bereits die Werte für dieses Repository, darunter
   `GIT_REPOSITORY_URL` (GitHub- und „Diese Seite bearbeiten“-Links) und `BLOG_ENABLED=true` (blendet den Blog ein).
   Die Datei enthält keine sensiblen Daten; die eigene `.env` niemals committen.

3. Den Entwicklungsserver starten:

   ```bash
   npm start          # Englisch
   npm run start:de   # Deutsch
   ```

   Der Entwicklungsserver liefert immer nur **eine** Sprache aus. Um den Sprachumschalter
   auszuprobieren, die Seite stattdessen bauen und ausliefern:

   ```bash
   npm run build && npm run serve
   ```

## Beschreibung

### 1. Einrichtung und Konfiguration

Mit diesen Schritten habe ich die Vorlage zu meiner eigenen Seite gemacht.

**`docusaurus.config.ts`**

1. `title`: **Gorden's DSO Learning Journal / Blog**, damit klar ist, dass es mein Lerntagebuch und Portfolio ist.
2. `tagline`: *„Passionate about building secure, efficient, and reliable systems.“*
3. `url`: Standardwert auf meine GitHub-Pages-Domain `https://gordter.github.io` geändert; `baseUrl` ist standardmäßig `/dso-blog/`.
4. Repository-URL: Eine TypeScript-Variable liest sie aus der Umgebung, mit Standardwert, genauso wie die vorhandene Variable `blogEnabled`:

   ```ts
   const blogEnabled = (process.env.BLOG_ENABLED ?? 'true') === 'true'; // an, außer es ist etwas anderes gesetzt
   const gitRepoUrl = process.env.GIT_REPOSITORY_URL ?? 'https://github.com/gordter/dso-blog';
   ```

5. Die `editUrl` der Doku **und** des Blogs nutzt diese Variable: `` `${gitRepoUrl}/blob/main` ``.
6. `navbar`: Titel `Home`, eigenes Logo (`logo.svg` / `logo-dark.svg`) mit dem Alt-Text `DSO Logo`, und der GitHub-Eintrag nutzt `href: gitRepoUrl`.
7. `footer`:
   - Spalte **Docs**: Link **Projects** zu `/docs/projects/overview` ergänzt.
   - Spalte **Community** entfernt.
   - Spalte **More**: Der GitHub-Link zeigt auf mein Repository (`gitRepoUrl`), ein Link **Template** auf das Vorlagen-Repository.
   - `copyright`: *„Copyright © [aktuelles Jahr] Gorden · All rights reserved.“* gefolgt von *„(extended from the developer-akademie-starter)“*.

**`example.env`**

8. `GIT_REPOSITORY_URL=https://github.com/gordter/dso-blog` und `BLOG_ENABLED=true` ergänzt und die Platzhalter der Vorlage (`DEPLOYMENT_URL`, `BASE_URL`, `GITHUB_ORG`, `GITHUB_PROJECT`) durch die Werte dieses Repositorys ersetzt. Der CI-Workflow baut die Seite aus dieser Datei (`cp example.env .env`), diese Werte bestimmen also, was veröffentlicht wird. Die Datei enthält keine sensiblen Daten; die `.env` selbst wird von Git ignoriert.

**`README.md`**

9. Die Deployment-Doku durch einen kurzen Hinweis ersetzt: Die Seite wird von einem vorbereiteten GitHub-Actions-Workflow nach GitHub Pages veröffentlicht, sobald ein Commit auf den Hauptbranch gepusht wird. Schnellstart und Inhaltsverzeichnis verweisen nicht mehr auf die entfernten Deployment-Schritte.
10. Den Abschnitt **Contributing** entfernt.
11. Alle Dateien und Ordner des Repositorys beschrieben, auch die neuen (`i18n/`, Icons, Favicons, `.github/`, `Dockerfile`, `example.env`).

**GitHub-Einstellungen**

12. *Settings → Pages → Build and deployment*: **Source** auf **GitHub Actions** gestellt, damit der Workflow die Seite veröffentlichen kann.
13. Das alte Deployment entfernt: Vorher hat `USE_SSH=true npm run deploy` die Seite lokal gebaut und die Build-Dateien in den Branch `gh-pages` gepusht. Der Workflow lädt den Build jetzt direkt zu GitHub Pages hoch; der Branch `gh-pages`, `DEPLOYMENT_BRANCH` und `USE_SSH` werden nicht mehr gebraucht, und Build-Dateien können nie wieder in einem Quellcode-Branch landen.

**Weitere Änderungen**

- Das Docker-Image wird mit `DEPLOYMENT_URL=https://gordter.github.io` gebaut.
- `tsconfig.json`: `"ignoreDeprecations": "6.0"` entfernt, weil `npm run typecheck` damit mit *TS5103: Invalid value for '--ignoreDeprecations'* abbrach.
- **Sicherheitskorrekturen:** `npm audit` meldete nach einer frischen Installation 23 Schwachstellen, alle in vier Paketen, die Docusaurus 3.10.2 indirekt mitbringt (`serialize-javascript`, `tinypool`, `uuid`, `websocket-driver`). `npm audit fix` konnte sie nicht aktualisieren, und `npm audit fix --force` hätte Docusaurus auf 3.7.0 zurückgestuft. Stattdessen legt ein Abschnitt `overrides` in `package.json` die korrigierten Versionen fest:

  ```json title="package.json"
  "overrides": {
    "serialize-javascript": ">7.1.2",
    "tinypool": ">=2.1.2",
    "uuid": "^11.1.1",
    "websocket-driver": ">0.8.2"
  }
  ```

- **Repository umbenannt** von `docusaurus` in `dso-blog`. GitHub leitet die alte Repository-URL weiter, aber nicht die GitHub-Pages-URL; deshalb mussten `baseUrl` (`/dso-blog/`), `GITHUB_PROJECT`, `GIT_REPOSITORY_URL` und alle Links in der Doku angepasst werden. Die Seite liegt jetzt unter https://gordter.github.io/dso-blog/.
- Alle Arbeiten fanden auf dem Feature-Branch statt und werden per Pull Request in `main` gemergt.

### 2. Inhalte aufgeräumt

- Platzhalter-Blogbeiträge, Demo-Anleitungen und der Button „Docusaurus Tutorial – 5min“ aus der Vorlage entfernt.
- Eigener Autoreneintrag in `blog/authors.yml` mit Avatar (`static/img/gordter.png`), `tags.yml` verkleinert.
- Aus dem Beispielprojekt wurde diese Seite (`docs/projects/docusaurus-learning-journal.md`); `vserver-setup.md` dokumentiert meinen ersten Cloud-Server.
- Nicht mehr genutzte Bilder der Vorlage (`docusaurus.png`, `docusaurus-social-card.jpg`, die `undraw_*`-Illustrationen) entfernt.

### 3. Look and Feel

Die globalen Styles sind in kleine Module aufgeteilt. `src/css/custom.css` importiert sie nur, in dieser Reihenfolge:

| Ordner | Dateien | Inhalt |
|---|---|---|
| `base/` | `fonts.css`, `tokens.css`, `global.css` | selbst gehostete Schriften, Farben und Infima-Variablen (hell + dunkel), Seitenhintergrund, Überschriften, Buttons |
| `layout/` | `navbar.css`, `sidebar.css`, `sidebar-icons.css`, `footer.css` | Glas-Navigationsleiste, mobiles Menü, Sprachauswahl, Theme-Umschalter, Doku-Sidebar und ihre Icons, Footer |
| `content/` | `code.css`, `tables.css`, `cards.css`, `blog-avatar.css` | Codeblöcke, Tabellen, Karten, Autoren-Avatar im Blog |
| `components/` | `scroll-progress.css`, `back-to-top.css` | die Elemente aus `src/theme/Root.tsx` |

| Bereich | Was sich geändert hat |
|---|---|
| Farben | Primärfarbe Türkis `#00d4d5`, Violett `#7b5cff` als zweiter Akzent; fast schwarzer Hintergrund `#070b12` im Dark Mode |
| Schriften | Inter (Fließtext), Space Grotesk (Überschriften), JetBrains Mono (Code, Navigation, Labels), **selbst gehostet** in `src/fonts/` als variable Schriften (eine Datei für alle Stärken, aufgeteilt in „latin“ und „latin-ext“); keine Anfragen an Google |
| Hintergrund | Rastermuster mit weichem Türkis-/Violett-Schimmer auf einer fixierten Ebene (`body::before`), damit es immer das ganze Fenster füllt |
| Navigationsleiste | Halbtransparente „Glas“-Leiste; der Weichzeichner liegt auf einer Ebene hinter der Leiste (`.navbar::before`) |
| Navigationsleiste mobil | Doku und Blog bleiben neben dem Logo; Sprachauswahl, GitHub und Theme-Umschalter liegen im mobilen Menü, das den dunklen Seitenhintergrund hat |
| Sprachauswahl | Flächenfarbe, türkiser Rahmen, Monospace-Einträge, hervorgehobene aktuelle Sprache |
| Buttons | Monospace-Beschriftung, Leuchten beim Hover |
| Codeblöcke | Eigene Prism-Themes in `docusaurus.config.ts`: Token-Farben von GitHub/Dracula auf passenden Hintergründen (`#eef4f7` / `#0b111b`), gestaltete Titelleisten, rote Markierung für den Magic Comment `This will error` |
| Tabellen | Dunkle Kopfzeile mit türkisen Monospace-Überschriften, dezente Streifen, abgerundete Ecken |
| Footer | Dunklerer Verlauf, graue Verlaufslinie oben, Linkspalten nebeneinander, Copyright-Zeile unter einer Trennlinie mit „erstellt mit Docusaurus.“ in eigener Zeile, kleinere Schrift |
| Blog-Avatar | Rotierender Ring mit Türkis-Violett-Verlauf und weichem Leuchten um das Autorenfoto (nach einem [CodePen von nenadkaevik](https://codepen.io/nenadkaevik/pen/rPxNWE)) |
| Mobile Browserleisten | Meta-Tag `theme-color`, damit die Leisten des Browsers zum dunklen Hintergrund passen |

### 4. Startseite

- **Hero** (`src/pages/index.tsx`, `index.module.css`): dunkler Verlauf mit auslaufendem Raster und Scanlines; der Titel ist geteilt in ein kleines Label `DevSecOps` und eine große Überschrift mit Farbverlauf; der Slogan sieht aus wie eine Terminalzeile (`> …_` mit blinkendem Cursor); Neon-Button „Zu meinen Projekten“.
- **Notizen | Projekte** (`src/components/HomepageFeatures`): zwei Gruppen nebeneinander. Alle Karten haben ein Icon, ein Status-Badge und einen Link zu den Notizen.
  - **Notizen** (Linux, Git, Container, DevOps, Python) nehmen zwei Drittel der Breite ein und zeigen 2 × 2 Karten; der Rest gleitet über Pfeil-Buttons herein.
  - **Projekte** (Docusaurus learning journal, V-Server) nehmen ein Drittel ein und zeigen beide Karten.
  - Geplante Karten sind ausgegraut und stehen am Ende.
  - Tablet: Die Gruppen stehen untereinander; Smartphone: eine Karte nach der anderen, zum Wischen.
- **Roadmap**: die 12 Module des 5-monatigen Kurses als Karten mit Dauer und Status, dazu ein Fortschrittsbalken, der die abgeschlossenen Pflichtmodule zählt.
  - *erledigt*: normale Karte mit grünem Häkchen-Badge (ein SVG, per CSS-Maske gezeichnet)
  - *in Arbeit*: türkiser Rahmen, gefülltes Icon, pulsierendes Badge (im Light Mode eine dezente Tönung)
  - *geplant*: ausgegraut
  - Das optionale Modul 12 (Medienrecht) hat einen gestrichelten Rahmen und ein Badge „optional · Prüfung freiwillig“.
- Den Fortschritt aktualisierst du über `status` in der Liste `CourseSchedule` in `HomepageFeatures/index.tsx`.
- Die Icons sind eigene Linien-SVGs in `static/img/features/`. Farbige Logos (z. B. Python, Tux) liegen in `static/img/docs/` und werden über eine kleine Hilfsfunktion `imgIcon()` als `<img>` geladen, weil Docusaurus SVGs inline einbettet und optimiert und dabei die Verlaufs-IDs mehrerer farbiger SVGs durcheinanderbringen kann.

### 5. Sidebar-Navigation

- Dünne türkise Pfeile für das Auf- und Zuklappen, hervorgehobene aktive Seite und Hover-Zustand.
- Icons für Kategorien und Seiten. Sie werden per CSS als Maske gezeichnet und übernehmen so die Textfarbe:

  ```yaml title="_category_.yaml"
  className: sidebar-icon sidebar-icon--git
  ```

  ```md title="Front Matter einer Doku-Seite"
  ---
  sidebar_class_name: sidebar-icon sidebar-icon--docusaurus
  ---
  ```

  Jede Klasse `sidebar-icon--<name>` ist in `src/css/layout/sidebar-icons.css` mit dem Icon als SVG-Data-URI definiert.

### 6. Logo und Favicon

- Logo **„Shield Prompt“**: ein Schild mit einem Terminal-Prompt `>_`, für Sicherheit plus Kommandozeile.
- `static/img/logo.svg` (Light Mode) und `static/img/logo-dark.svg` (Dark Mode); Docusaurus wechselt sie über `srcDark` in der Navbar-Konfiguration.
- Favicon-Set in `static/img/favicon/`: eine gefüllte Version des Schilds, damit es auch mit 16 px lesbar bleibt.

### 7. Dark Mode

- Der Dark Mode ist Standard, unabhängig von der Einstellung des Betriebssystems:

  ```ts title="docusaurus.config.ts"
  colorMode: {
    defaultMode: 'dark',
    respectPrefersColorScheme: false,
  },
  ```

- Der Umschalter zeigt den Modus, **zu dem** gewechselt wird (Sonne im Dark Mode, Mond im Light Mode), umgesetzt mit einer kleinen CSS-Anpassung.

### 8. Deutsche Übersetzung (i18n)

- `de` als zweite Sprache ergänzt, mit Sprachumschalter (`localeDropdown`) in der Navigationsleiste.
- Die Übersetzungen liegen in `i18n/de/`:
  - `code.json`: Texte der Startseite (alle Texte in den React-Komponenten nutzen `translate()` / `<Translate>`)
  - `docusaurus-theme-classic/navbar.json`, `footer.json`: Navigationsleiste und Footer
  - `docusaurus-plugin-content-docs/current.json`: Beschriftungen der Sidebar
  - `docusaurus-plugin-content-docs/current/…`: übersetzte Doku (Wissensdatenbank und Projekte)
  - `docusaurus-plugin-content-blog/`, `docusaurus-plugin-content-pages/`: Blogbeitrag und Seiten
- Seiten ohne deutsche Datei fallen auf die englische Version zurück (z. B. die Docusaurus-Anleitungen).
- Eine deutsche Seite wird nur genutzt, wenn ihr Pfad **genau** der englischen Datei entspricht, inklusive Nummern-Präfix: `docs/knowledge-base/DevOps/01-devops-roadmap.mdx` → `i18n/de/docusaurus-plugin-content-docs/current/knowledge-base/DevOps/01-devops-roadmap.mdx`. Wird eine englische Datei umbenannt oder umnummeriert, muss die deutsche Kopie mit.
- `npm run build` baut beide Sprachen; Deutsch liegt unter `/dso-blog/de/`.

### 9. Seitenweite Extras

`src/theme/Root.tsx` umschließt jede Seite und ergänzt:

- **Scroll-Fortschrittsbalken**: ein 3 px hoher Balken mit Türkis-Violett-Verlauf am oberen Fensterrand. Browser mit scroll-gesteuerten Animationen zeichnen ihn rein mit CSS (`animation-timeline: scroll()`); für die anderen setzt ein kleines Skript dieselbe Transformation. Das Skript aktualisiert auch `aria-valuenow`, damit Screenreader den Fortschritt kennen.
- **Nach-oben-Button**: fixiert unten rechts, blendet sich nach etwa 400 px Scrollen ein und scrollt sanft (bei reduzierter Bewegung sofort). Er ersetzt den eigenen Button von Docusaurus auf den Doku-Seiten, damit es nie zwei gibt.

### 10. Komponenten für die Wissensdatenbank

Zwei kleine React-Komponenten (`src/components/`) machen aus Notizen der Wissensdatenbank visuelle Übersichten. Der Inhalt bleibt in der `.mdx`-Datei, damit er leicht zu bearbeiten und zu übersetzen ist.

- **`TechCards`**: ein nummeriertes Kartenraster. Die Liste jeder Karte ist normales Markdown; Text in `*(…)*` erscheint als gedämpfte Erklärung. Genutzt in [*Sicherheit → Cyber-Security-Technologien*](../../knowledge-base/05-security/01-cyber-security-technologies/index.mdx).

  ```mdx
  <TechGrid>
  <TechCard title="Netzwerksicherheit">

  - Firewalls (Next-Gen, WAF)
  - CASB *(Cloud Access Security Broker)*

  </TechCard>
  </TechGrid>
  ```

- **`RoadmapTree`**: ein Kompetenzbaum mit Verbindungslinien, genutzt in [*DevOps → DevSecOps-Roadmap*](../../knowledge-base/04-devops/01-devops-roadmap.mdx). Die Einträge sind Daten mit optionalem `level` (notwendig, empfohlen, optional; als farbige Markierung auf der Verbindungslinie) und `done` (✓, grüner Rahmen). Jede Liste unterhalb einer Kategorie ist nach Level geordnet; eine Gruppe zählt wie ihr wichtigster Eintrag.

  ```js
  {label: 'Container', children: [{label: 'Docker', done: true}, {label: 'Kubernetes'}]}
  ```

### 11. CI/CD mit GitHub Actions

Jede Workflow-Datei ist Schritt für Schritt in [GitHub-Actions-Workflows](../../knowledge-base/02-git/02-github-actions-workflows.md) erklärt.

| Datei | Läuft bei | Macht |
|---|---|---|
| `.github/workflows/main.yml` | Push / Pull Request auf `main` | Einstiegspunkt; ruft `deploy.yaml` auf |
| `.github/workflows/deploy.yaml` | Aufruf durch `main.yml` oder manuell | Typprüfung und Build; auf `main` zusätzlich Veröffentlichung auf GitHub Pages |
| `.github/workflows/create-pr.yaml` | Push auf jeden anderen Branch | öffnet einen Pull Request nach `main` |
| `.github/workflows/check-open-pr.yaml` | Push auf jeden anderen Branch | schlägt fehl, wenn der Branch keinen offenen Pull Request hat |
| `.github/dependabot.yml` | wöchentlich, montags 06:00 | Update-Pull-Requests für npm-Pakete, GitHub Actions und das Docker-Basis-Image |

Was ich in `deploy.yaml` geändert habe:

- Pull Requests **bauen** die Seite nur (als Prüfung); hochgeladen wird nichts. Nur Pushes auf `main` veröffentlichen.
- Die Pages-Rechte (`pages: write`, `id-token: write`) bekommt nur der Deploy-Job, und es läuft immer nur ein Deployment gleichzeitig (`concurrency`).
- Er bleibt ein **wiederverwendbarer Workflow** (`on: workflow_call`): `main.yml` ruft ihn auf, deshalb darf er keine eigenen `push`-/`pull_request`-Trigger haben.
- `cp example.env .env` vor dem Build: Alle Einstellungen kommen aus `example.env`, in der CI genauso wie lokal.

### 12. Versionierung der Doku

Die Doku ist mit `npm run docusaurus docs:version 1.0` versioniert:

- `versioned_docs/version-1.0/` und `versioned_sidebars/` enthalten eine eingefrorene Kopie der Doku; `versions.json` listet die Versionen.
- `/docs/` zeigt die neueste Version (1.0); `/docs/next/` zeigt den Arbeitsstand in `docs/`.
- Ein `docsVersionDropdown` in der Navigationsleiste wechselt zwischen ihnen.
- Deutsch: Jede Version hat eigene Beschriftungen und Übersetzungen. `current.json` beschriftet den Arbeitsstand („In Arbeit“), `version-1.0.json` die Version 1.0 („1.0“), und die übersetzten Seiten von 1.0 liegen in `i18n/de/docusaurus-plugin-content-docs/version-1.0/`.

### Erkenntnisse

- **„Page Not Found“ unter `/de/` in der Entwicklung** ist normal: `npm start` liefert nur eine Sprache aus. Stattdessen `npm run start:de` oder `npm run build && npm run serve` nutzen.
- **Übersetzte Doku-Seiten haben ihr eigenes Front Matter.** Einstellungen wie `sidebar_class_name` müssen auch in der deutschen Kopie stehen.
- **`translate()` braucht feste Zeichenketten**, damit `npm run write-translations` sie extrahieren kann.
- **Ein Workflow, den ein anderer Workflow aufruft, braucht `on: workflow_call`.** `main.yml` startet `deploy.yaml` mit `uses:`; als `deploy.yaml` stattdessen einen eigenen `push`-Trigger bekam, schlug jeder Lauf fehl mit *„workflow is not reusable as it is missing a `on.workflow_call` trigger“*.
- **`Boolean(…) ?? true` greift nie.** `Boolean()` liefert immer `true` oder `false`, nie `null` oder `undefined`. Ein Standardwert muss vor dem Vergleich gesetzt werden: `(process.env.BLOG_ENABLED ?? 'true') === 'true'`.
- **Übersetzte Dateien müssen die englischen Dateinamen behalten.** Nachdem `02-devops-roadmap.mdx` im Englischen zu `01-…` umnummeriert wurde, wurde die deutsche Kopie stillschweigend ignoriert und die Seite erschien auf Englisch.
- **Jede Doku-Version braucht eine eigene Übersetzungsdatei.** Beim Kopieren von `current.json` für Version 1.0 wurde auch deren Beschriftung kopiert, deshalb zeigte die deutsche Auswahl zweimal „Aktuell“.
- **Nie direkt auf `main` committen.** Jeder Push auf `main` startet das Deployment; Änderungen gehören auf den Feature-Branch und kommen per Pull Request nach `main`.
- **Ein Deployment darf Build-Dateien nie in den Branch mit dem Quellcode pushen.** `docusaurus deploy` mit `main` als Deployment-Branch hat den Quellcode überschrieben. Das Deployment über GitHub Actions lädt den Build direkt hoch und braucht gar keinen Build-Branch.
- **Beim Umbenennen eines Repositorys ändert sich die GitHub-Pages-URL ohne Weiterleitung.** `baseUrl` muss mitgeändert werden, sonst lädt die Seite ohne Styles und ihre Links sind kaputt.

---

import VideoEmbed from '@site/src/components/VideoEmbed';

### Video

<VideoEmbed provider="youtube" id="RVnKN9c084g" title="Präsentation der Abgabe" />

---

## Hinweis zum KI-Einsatz

:::info[KI-Unterstützung]

Bei den Änderungen an diesem Projekt habe ich Claude einbezogen, einen KI-Assistenten von Anthropic. Statt reinem „Vibe Coding“ habe ich den Prozess und das angestrebte Ergebnis aber vollständig selbst gesteuert: Ich habe entschieden, was gebaut wird und wie es aussehen soll, jede Änderung geprüft, bevor ich sie übernommen habe, und das letzte Wort darüber behalten, was in die Seite kommt.

:::

## Weiterführende Links

- [Checkliste](./checklist.md)
- [Docusaurus-Dokumentation](https://docusaurus.io/docs)
- [Docusaurus-i18n-Tutorial](https://docusaurus.io/docs/i18n/tutorial)
- [Styling und Layout in Docusaurus](https://docusaurus.io/docs/styling-layout)
- [Sidebar-Elemente und `className`](https://docusaurus.io/docs/sidebar/items)
- [Infima, das CSS-Framework hinter Docusaurus](https://infima.dev/)
- [Starter-Vorlage der Developer Akademie](https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template)
