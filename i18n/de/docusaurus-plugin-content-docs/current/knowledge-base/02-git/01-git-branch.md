---
sidebar_class_name: sidebar-icon sidebar-icon--branch
id: git-branch
title: Branching in Git
sidebar_label: Branching in Git
tags:
  - git
  - branching
  - version-control
  - cli
description: Die wichtigsten Git-Befehle, um Branches anzulegen, zu wechseln, aufzulisten, umzubenennen, zu löschen, zu aktualisieren und zusammenzuführen.
---

# Branching in Git

Branching ist eine mächtige Funktion von Git: Du kannst von der Hauptentwicklungslinie abzweigen und weiterarbeiten, ohne diese zu beeinflussen. Hier sind die gängigsten Befehle, um Branches zu erstellen und zu verwalten.

| Befehl                                    | Beschreibung                                                   |
|-------------------------------------------|----------------------------------------------------------------|
| `git branch <branch-name>`                | Neuen Branch mit dem angegebenen Namen erstellen               |
| `git checkout -b <branch-name>`           | Neuen Branch erstellen und mit einem Befehl dorthin wechseln   |
| `git checkout <branch-name>`              | Zu einem bestehenden Branch wechseln                           |
| `git branch`                              | Alle Branches im Repository auflisten                          |
| `git branch -m <new-branch-name>`         | Aktuellen Branch umbenennen                                    |
| `git branch -d <branch-name>`             | Branch löschen (wenn gemergt)                                  |
| `git branch -D <branch-name>`             | Branch erzwungen löschen (wenn nicht gemergt)                  |
| `git merge <branch-name>`                 | Angegebenen Branch in den aktuellen Branch mergen              |

## Einen neuen Branch erstellen

Einen neuen Branch erstellst du mit folgendem Befehl:

```bash
git branch <branch-name>
```

Alternativ kannst du einen neuen Branch mit einem Befehl erstellen und direkt dorthin wechseln:

```bash
git checkout -b <branch-name>

git switch -c <branch-name>
```

## Zu einem Branch wechseln

Zu einem bestehenden Branch wechselst du mit:

```bash
git checkout <branch-name>

git switch <branch-name>
```

## Branches auflisten

Alle Branches deines Repositorys listest du so auf:

```bash
git branch

# nur Remote-Branches
git branch -r
```

Der aktuell aktive Branch ist mit einem Sternchen (*) markiert.

## Einen Branch umbenennen

Den aktuellen Branch benennst du so um:

```bash
git branch -m <new-branch-name>
```

## Einen Branch löschen

Einen Branch, den du nicht mehr brauchst, löschst du mit:

```bash
git branch -d <branch-name>
```

Wurde der Branch noch nicht gemergt, kannst du das Löschen erzwingen:

```bash
git branch -D <branch-name>
```

## Branches vom Remote aktualisieren

```bash
git fetch

# git fetch + git merge
git pull
```

## Branches mergen

Um Änderungen aus einem Branch in den aktuellen Branch zu übernehmen, nutzt du:

```bash
git merge <branch-name>
```

Dieser Befehl mergt den angegebenen Branch in den aktuellen Branch.

## Zusammenfassung

Mit Branches in Git lassen sich flexible und leistungsfähige Workflows umsetzen. Mit den obigen Befehlen kannst du Branches erstellen, verwalten und zusammenführen und so deinen Entwicklungsprozess vereinfachen.

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Pro Git: Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- [Pro Git: Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [Git-Referenz: git branch](https://git-scm.com/docs/git-branch)
- [Git-Referenz: git switch](https://git-scm.com/docs/git-switch)
