---
title: GitHub-Actions-Workflows
sidebar_label: GitHub-Actions-Workflows
sidebar_class_name: sidebar-icon sidebar-icon--play
description: Was im Ordner .github dieser Seite passiert, Datei für Datei und Schritt für Schritt.
tags:
  - git
  - github
  - github-actions
  - ci-cd
  - security
---

import Link from '@docusaurus/Link';

<Link id="github-actions-workflows" />

# GitHub-Actions-Workflows

Diese Seite wird von **GitHub Actions** automatisch gebaut, geprüft und veröffentlicht. Konfiguriert ist das alles im Ordner `.github/` des Repositorys. Diese Notiz erklärt, was jede Datei macht, wann sie läuft und warum.

## Inhaltsverzeichnis

- [GitHub-Actions-Workflows](#github-actions-workflows)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Die Grundlagen](#die-grundlagen)
  - [Wie die Dateien zusammenspielen](#wie-die-dateien-zusammenspielen)
  - [`main.yml`: der Einstiegspunkt](#mainyml-der-einstiegspunkt)
  - [`deploy.yaml`: bauen und veröffentlichen](#deployyaml-bauen-und-veröffentlichen)
    - [Trigger](#trigger)
    - [Job 1: `build`](#job-1-build)
    - [Job 2: `deploy`](#job-2-deploy)
  - [`create-pr.yaml`: den Pull Request öffnen](#create-pryaml-den-pull-request-öffnen)
  - [`check-open-pr.yaml`: keine Arbeit außerhalb eines Pull Requests](#check-open-pryaml-keine-arbeit-außerhalb-eines-pull-requests)
  - [`dependabot.yml`: Abhängigkeiten aktuell halten](#dependabotyml-abhängigkeiten-aktuell-halten)
  - [Sicherheit in diesen Workflows](#sicherheit-in-diesen-workflows)
  - [Weiterführende Links](#weiterführende-links)

## Die Grundlagen

| Begriff | Bedeutung |
|---|---|
| **Workflow** | Eine YAML-Datei in `.github/workflows/`. Sie legt fest, *wann* etwas läuft (`on:`) und *was* läuft (`jobs:`). |
| **Event / Trigger** | Was einen Workflow startet: ein `push`, ein `pull_request`, ein manueller Start (`workflow_dispatch`) oder der Aufruf durch einen anderen Workflow (`workflow_call`). |
| **Job** | Eine Gruppe von Schritten, die auf einer eigenen, frischen Maschine läuft (dem **Runner**, hier `ubuntu-latest`). Jobs laufen parallel, außer einer `needs` einen anderen. |
| **Step** | Ein Befehl (`run:`) oder eine fertige **Action** (`uses:`), etwa `actions/checkout`. |
| **Artefakt** | Ein Dateipaket, das ein Job hochlädt und ein anderer herunterlädt, z. B. die gebaute Website. |
| **`GITHUB_TOKEN`** | Ein kurzlebiges Token, das GitHub für jeden Lauf erzeugt. `permissions:` legt fest, was es darf. |

## Wie die Dateien zusammenspielen

```text
Push auf einen Feature-Branch
 ├─ create-pr.yaml ......... öffnet einen Pull Request nach main (falls es noch keinen gibt)
 └─ check-open-pr.yaml ..... schlägt fehl, wenn der Branch keinen offenen Pull Request hat

Pull Request nach main
 └─ main.yml ──ruft auf──> deploy.yaml
                            ├─ build   Typprüfung + Build (nur eine Prüfung, nichts wird hochgeladen)
                            └─ deploy  übersprungen

Push auf main (z. B. der gemergte Pull Request)
 └─ main.yml ──ruft auf──> deploy.yaml
                            ├─ build   Typprüfung + Build + Hochladen der Seite
                            └─ deploy  Veröffentlichung auf GitHub Pages

jeden Montag, 06:00
 └─ dependabot.yml ......... Update-Pull-Requests für npm, GitHub Actions und Docker
```

## `main.yml`: der Einstiegspunkt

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

- **`on`**: läuft bei jedem Push auf `main` und bei jedem Pull Request nach `main`.
- **`permissions`**: das Maximum, das der aufgerufene Workflow nutzen darf. Ein aufgerufener Workflow kann diese Rechte nur behalten oder *einschränken*, nie neue hinzufügen.
- **`uses: ./.github/workflows/deploy.yaml`**: Der Job hat keine eigenen Schritte, sondern startet den **wiederverwendbaren Workflow** `deploy.yaml`. Der aufgerufene Workflow sieht dasselbe Event (`push` oder `pull_request`) und denselben Branch wie `main.yml`.

Diese Datei stammt aus der Kursvorlage und bleibt, wie sie ist.

## `deploy.yaml`: bauen und veröffentlichen

### Trigger

```yaml title=".github/workflows/deploy.yaml"
on:
  workflow_call:
  workflow_dispatch:

permissions:
  contents: read
```

- **`workflow_call`** macht den Workflow wiederverwendbar. Ohne ihn kann `main.yml` ihn nicht aufrufen, und jeder Lauf scheitert mit *„workflow is not reusable as it is missing a `on.workflow_call` trigger“*.
- Er hat absichtlich **keinen `push`- oder `pull_request`-Trigger**: Darauf reagiert schon `main.yml`. Würden beide Dateien auf `push` hören, würde alles doppelt gebaut.
- **`workflow_dispatch`** ergänzt im Actions-Tab einen Button *Run workflow* für einen manuellen Start.
- **`permissions: contents: read`**: Standardmäßig darf das Token nur den Code lesen. Mehr bekommt nur der Deploy-Job (siehe unten).

### Job 1: `build`

| Schritt | Was passiert |
|---|---|
| `actions/checkout@v7` mit `fetch-depth: 0` | Kopiert das Repository mit der ganzen Historie auf den Runner. |
| `actions/setup-node@v7` mit `node-version: 26`, `cache: npm` | Installiert Node.js 26. `cache: npm` hebt heruntergeladene Pakete zwischen den Läufen auf, das beschleunigt die nächste Installation. |
| `npm ci` | Installiert genau die Versionen aus `package-lock.json`, von Grund auf. Anders als `npm install` ändert es die Lock-Datei nie, die CI baut also, was lokal getestet wurde. |
| `npm run typecheck` | Startet den TypeScript-Compiler ohne Ausgabe. Ein Typfehler stoppt den Lauf, bevor etwas gebaut wird. |
| `cp example.env .env` | Die Seite liest ihre Einstellungen (`BASE_URL`, `GIT_REPOSITORY_URL`, `BLOG_ENABLED`, …) aus `.env`. `example.env` enthält die öffentlichen, nicht geheimen Werte dieses Repositorys, die CI baut also mit denselben Einstellungen wie ein lokaler Build. |
| `npm run build` | Baut die statische Seite auf Englisch und Deutsch nach `build/`. Kaputte Links lassen diesen Schritt fehlschlagen. |
| `actions/upload-pages-artifact@v5` (`if: github.event_name != 'pull_request'`) | Packt `build/` als das Artefakt, das GitHub Pages erwartet. Bei Pull Requests übersprungen: Dort ist der Build nur eine Prüfung. |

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

- **`if`**: nur bei Pushes auf `main`. Pull Requests und andere Branches veröffentlichen nie.
- **`needs: build`**: wartet auf den Build. Schlägt der Build fehl, wird nichts veröffentlicht, und die Live-Seite bleibt, wie sie war.
- **`concurrency`**: immer nur ein Deployment gleichzeitig. Ein zweites wartet, statt ein halb fertiges Deployment abzubrechen.
- **`permissions`**: Nur dieser Job darf auf Pages schreiben. `id-token: write` erlaubt ihm, ein kurzlebiges **OIDC**-Token zu holen, mit dem GitHub Pages prüft, dass der Upload wirklich aus diesem Repository kommt. Nirgends ist ein Passwort oder Secret gespeichert.
- **`environment: github-pages`**: zeigt das Deployment und seine URL auf der Repository-Seite und in der Zusammenfassung des Laufs.
- **`actions/deploy-pages`**: nimmt das hochgeladene Artefakt und veröffentlicht es.

Das funktioniert nur, wenn unter *Settings → Pages → Build and deployment → Source* **GitHub Actions** eingestellt ist.

## `create-pr.yaml`: den Pull Request öffnen

Läuft bei jedem Push auf einen anderen Branch als `main` / `master`. Er ruft mit `curl` die GitHub-API auf und lässt einen Pull Request vom Branch nach `main` öffnen.

- Gibt es schon einen Pull Request, antwortet die API mit einer Fehlermeldung, und nichts ändert sich. Der Schritt gilt trotzdem als erfolgreich, weil `curl` nur bei Netzwerkfehlern scheitert.
- Er braucht `contents: write` und `pull-requests: write`, damit sein Token Pull Requests anlegen darf.
- Das `if` am Job vergleicht den vollen Branch-Namen (`refs/heads/…`) mit dem Namen des Standard-Branches (`main`) und ist deshalb immer wahr. Das schadet nicht, weil `branches-ignore` `main` schon ausschließt.

## `check-open-pr.yaml`: keine Arbeit außerhalb eines Pull Requests

Läuft bei jedem Push auf einen anderen Branch als `main` und beim Öffnen eines Pull Requests. Er zählt mit der GitHub-CLI (`gh pr list`) die offenen Pull Requests des Branches und schlägt fehl, wenn es keinen gibt.

So geht jede Änderung durch einen Pull Request, in dem die Build-Prüfung aus `deploy.yaml` läuft.

:::note
Beim **ersten** Push eines neuen Branches kann diese Prüfung laufen, bevor `create-pr.yaml` den Pull Request geöffnet hat, und einmal fehlschlagen. Beim nächsten Push oder nach einem erneuten Start klappt sie.
:::

## `dependabot.yml`: Abhängigkeiten aktuell halten

Kein Workflow, sondern die Konfiguration für **Dependabot**, der jeden Montag um 06:00 (Berliner Zeit) nach Updates sucht und dafür Pull Requests öffnet:

| Ökosystem | Prüft | Pull Requests |
|---|---|---|
| `npm` | `package.json` | gruppiert: alle Docusaurus-/MDX-Pakete zusammen, alle anderen Minor- und Patch-Updates zusammen; max. 5 offen |
| `github-actions` | die `uses:`-Versionen in den Workflows | alle Actions in einem Pull Request |
| `docker` | das Basis-Image im `Dockerfile` | max. 3 offen |

Jeder Update-Pull-Request läuft wie jeder andere durch `main.yml`, ein Update, das den Build bricht, fällt also vor dem Mergen auf.

Läufe, die Dependabot startet, bekommen ein **nur lesendes** `GITHUB_TOKEN` und keine Repository-Secrets. Das passt hier: Bei Pull Requests baut `deploy.yaml` nur, und dafür genügt Lesezugriff.

## Sicherheit in diesen Workflows

- **Minimale Rechte**: Das Token bekommt nur die Rechte, die ein Job braucht; nur der Deploy-Job darf auf Pages schreiben.
- **Keine gespeicherten Secrets**: Die Veröffentlichung nutzt ein kurzlebiges OIDC-Token. `example.env` enthält nur öffentliche Werte.
- **Prüfungen vor der Veröffentlichung**: Typprüfung und Build müssen bestehen; ein fehlgeschlagener Build ersetzt nie die Live-Seite.
- **Festgelegte Hauptversionen** (`@v7`, `@v5`), die Dependabot aktuell hält.

## Weiterführende Links

- [Docusaurus Blog](../../projects/docusaurus/docusaurus-blog.md)
- [GitHub Docs: Reuse workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)
- [GitHub Docs: Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub Docs: Controlling permissions for `GITHUB_TOKEN`](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/controlling-permissions-for-github_token)
- [GitHub Docs: Dependabot on GitHub Actions](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-on-actions)
