---
title: "Baby Tools World"
sidebar_label: "Baby Tools World"
sidebar_class_name: sidebar-icon sidebar-icon--baby-tools-world
description: "Technische Dokumentation meines Projekts Baby Tools World aus dem DevSecOps-Kurs der Developer Akademie: ein Django-Shop für Babyprodukte. In Arbeit."
tags:
  - python
  - django
  - docker
  - project
  - security
---

import Link from '@docusaurus/Link';

<Link id="baby-tools-world" />

# Baby Tools World

Technische Dokumentation meines Projekts Baby Tools World aus dem DevSecOps-Kurs der Developer Akademie: ein Django-Webshop für Babyprodukte, den ich um neue Funktionen erweitere und in einem Container betreibe.

:::info[In Arbeit]

Diese Seite ist ein Gerüst. Ich fülle die Abschnitte nach und nach, während ich am Projekt arbeite.

:::

:::note[Platzhalter]

Diese Seite enthält keine sensiblen Daten: keine Passwörter, keine Superuser-Zugangsdaten und keine Inhalte aus `.env`. In Befehlen ersetzen:

- `<repository-url>`: die URL meines Projekt-Repositorys
- `<server-ip>`: die öffentliche IP-Adresse der VM

:::

## Inhaltsverzeichnis

- [Baby Tools World](#baby-tools-world)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Anforderungen](#anforderungen)
  - [Beschreibung](#beschreibung)
    - [1. Repository und lokale Einrichtung](#1-repository-und-lokale-einrichtung)
    - [2. Produkt-Tags](#2-produkt-tags)
    - [3. Produktseite](#3-produktseite)
    - [4. Bewertungen](#4-bewertungen)
    - [5. Admin](#5-admin)
    - [6. Container](#6-container)
    - [7. Dokumentation](#7-dokumentation)
    - [Tests](#tests)
    - [Lessons learned](#lessons-learned)
    - [Sicherheitshinweise](#sicherheitshinweise)
  - [KI-Unterstützung](#ki-unterstützung)
  - [Weiterführende Links](#weiterführende-links)

## Anforderungen

Die Anforderungen aus der [Projekt-Checkliste](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist), als meine Fortschrittsliste:

- [ ] Repository: `.gitignore` für Python-Dateien, die virtuelle Umgebung und `.env`-Dateien
- [ ] Repository: `README.md` mit Projektname, kurzer Beschreibung, Quickstart und Usage
- [ ] Repository: `requirements.txt` mit allen Abhängigkeiten und festen Versionen
- [ ] Django: `Tag`-Model und eine optionale Tag-Beziehung für Produkte
- [ ] Django: Produkt-Tags auf der Produktseite, mit Hinweis, wenn es keine gibt
- [ ] Django: Tags im Admin verwaltbar
- [ ] Django: Bewertungsformular wird nach dem erfolgreichen Absenden geleert
- [ ] Migrationen erstellt und angewendet
- [ ] Code-Stil: PEP 8, Type Hints, Docstrings
- [ ] Dokumentation auf Englisch
- [ ] Container-Image lässt sich wie in der README beschrieben bauen und starten
- [ ] App über Port 8000 der VM erreichbar
- [ ] Feature-Branch `add-product-tags` und Pull Request
- [ ] Demo-Video, höchstens 5 Minuten

## Beschreibung

### 1. Repository und lokale Einrichtung

*Offen.*

### 2. Produkt-Tags

*Offen.*

### 3. Produktseite

*Offen.*

### 4. Bewertungen

*Offen.*

### 5. Admin

*Offen.*

### 6. Container

*Offen.*

### 7. Dokumentation

*Offen.*

### Tests

Vor der Abgabe prüfe ich:

- [ ] Die App ist über Port 8000 erreichbar.
- [ ] Produkte und Kategorien werden angezeigt; Produktseiten zeigen ihre Tags.
- [ ] Produkte, Kategorien und Tags lassen sich im Admin anlegen.
- [ ] Das Kommentarfeld ist nach dem Absenden einer Bewertung leer.
- [ ] Das Container-Image lässt sich mit der Anleitung aus der README bauen und starten.

### Lessons learned

*Offen.*

### Sicherheitshinweise

- Keine Schlüssel, Passwörter, Tokens oder `.env`-Dateien im Repository; `example.env` enthält nur Platzhalter.
- Die Superuser-Zugangsdaten gehen als Kommentar ins Campus-System, nie ins Repository.
- Die `.gitignore` schließt die virtuelle Umgebung und sensible Dateien aus.

## KI-Unterstützung

*Offen: wie ich KI-Werkzeuge in diesem Projekt genutzt habe, falls überhaupt.*

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Baby Tools World: Projektbeschreibung](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/description)
- [Baby Tools World: FAQ](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/faq)
- [Baby Tools World: Checkliste](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist)
- [Django-Dokumentation](https://docs.djangoproject.com/)
