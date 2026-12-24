---
title: "Baby Tools World"
sidebar_label: "Baby Tools World"
sidebar_class_name: sidebar-icon sidebar-icon--baby-tools-world
description: "Technische Dokumentation meines Projekts Baby Tools World aus dem DevSecOps-Kurs der Developer Akademie: ein Django-Shop für Babyprodukte."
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
    - [Video](#video)
  - [KI-Unterstützung](#ki-unterstützung)
  - [Weiterführende Links](#weiterführende-links)

## Anforderungen

Die Anforderungen aus der [Projekt-Checkliste](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist), als meine Fortschrittsliste:

- [x] Repository: `.gitignore` für Python-Dateien, die virtuelle Umgebung und `.env`-Dateien
- [x] Repository: `README.md` mit Projektname, kurzer Beschreibung, Quickstart und Usage
- [x] Repository: `requirements.txt` mit allen Abhängigkeiten und festen Versionen
- [x] Django: `Tag`-Model und eine optionale Tag-Beziehung für Produkte
- [x] Django: Produkt-Tags auf der Produktseite, mit Hinweis, wenn es keine gibt
- [x] Django: Tags im Admin verwaltbar
- [x] Django: Bewertungsformular wird nach dem erfolgreichen Absenden geleert
- [x] Migrationen erstellt und angewendet
- [x] Code-Stil: PEP 8, Type Hints, Docstrings
- [x] Dokumentation auf Englisch
- [x] Container-Image lässt sich wie in der README beschrieben bauen und starten
- [x] App über Port 8000 der VM erreichbar
- [x] Feature-Branch `add-product-tags` und Pull Request
- [x] Demo-Video, höchstens 5 Minuten

## Beschreibung

### 1. Repository und lokale Einrichtung

- Das Kurs-Repository in meinen GitHub-Namespace geforkt und die Fork-Beziehung entfernt.
- Die gesamte Arbeit läuft auf dem Feature-Branch `add-product-tags`; abgegeben wird er als Pull Request gegen `main`.
- Lokal läuft das Projekt in einer virtuellen Umgebung, mit Django 6 und SQLite:

```bash
git clone <repository-url>
cd baby-tools-world
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp example.env src/.env
cd src
python manage.py migrate
python manage.py seed_db           # Beispielkategorien und -produkte
python manage.py createsuperuser
python manage.py runserver
```

`.env` liegt neben `manage.py` in `src/` und wird mit `python-dotenv` geladen. Sie setzt `ALLOWED_HOSTS` und `DEBUG`.

### 2. Produkt-Tags

Neues Model `Tag` in `products/models.py` und eine Many-to-Many-Beziehung von `Product` dorthin:

```python
class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)  # set once, read-only
    updated_at = models.DateTimeField(auto_now=True)      # set on every save, read-only


class Product(models.Model):
    # ...
    tags = models.ManyToManyField("Tag", blank=True, related_name="products")
```

- `id` fügt Django automatisch hinzu.
- `blank=True` macht Tags optional: Ein Produkt kann beliebig viele Tags haben oder keine.
- `related_name="products"` ermöglicht die Rückwärtsabfrage `tag.products.all()`.
- `"Tag"` ist ein String-Verweis, weil die Klasse weiter unten in der Datei definiert ist.
- Migrationen: `0002_tag` legt die Tag-Tabelle an, `0003_product_tags` fügt die Beziehung hinzu.

### 3. Produktseite

- `product_detail` lädt die Tags zusammen mit dem Produkt (`prefetch_related("tags")`) und übergibt sie dem Template als `tags`, die neuesten zuerst.
- `product.html` zeigt sie unten in der Produktkarte an, unterhalb der Bewertungsübersicht und oberhalb des Buttons "Buy now":
  - Überschrift "Product-Tags"
  - jeder Tag als abgerundete Pille
  - "No tags available", wenn das Produkt keine Tags hat

### 4. Bewertungen

Das Bewertungsformular ist nach dem erfolgreichen Absenden wieder leer:

- Nach dem Speichern leitet die View auf dieselbe Seite weiter (Post/Redirect/Get). Ein Neuladen der Seite schickt die Bewertung nicht noch einmal ab.
- Bei GET erzeugt die View immer ein leeres `CommentForm`. Vorher hat sie die bestehende Bewertung eingeloggter Nutzer eingetragen.
- Eingeloggte Nutzer haben weiterhin nur eine Bewertung pro Produkt: `get_or_create` aktualisiert die bestehende. Gäste legen jedes Mal eine neue Bewertung an.

### 5. Admin

`products/admin.py`:

- **Produkte**: neue Spalte mit den Tags des Produkts, Filter nach Kategorie und Tag, Suche nach Name.
- **Tags** (neuer Bereich): Spalten für Name, Anzahl der Produkte und Erstellungsdatum; nach allen dreien sortierbar, nach Datum filterbar, nach Name durchsuchbar.

Die Anzahl der Produkte wird in der Datenbankabfrage gezählt statt einmal pro Zeile:

```python
def get_queryset(self, request: HttpRequest) -> QuerySet[Tag]:
    return super().get_queryset(request).annotate(_product_count=Count("products"))
```

Die Spalte liest den Wert mit `getattr(obj, "_product_count", 0)`, weil der Type Checker Attribute aus `.annotate()` nicht kennt.

### 6. Container

Das `Dockerfile` baut auf `python:3.12-slim` auf, installiert `requirements.txt` und startet `entrypoint.sh`. Bei jedem Start sammelt es die statischen Dateien, wendet die Migrationen an und startet die App auf Port 8000.

```bash
docker build -t baby-tools-world:local .
docker run -d -p 8000:8000 --env-file src/.env baby-tools-world:local
```

Auf der VM muss `ALLOWED_HOSTS` in `.env` die IP-Adresse der VM enthalten, sonst lehnt Django Anfragen an `<server-ip>:8000` ab. Beispieldaten und Superuser werden im laufenden Container angelegt:

```bash
docker ps                                  # Container-ID
docker exec -it <container-id> sh
python manage.py seed_db
python manage.py createsuperuser
```

:::caution[Kein Volume]

Die SQLite-Datenbank liegt im Container. Produkte, Bewertungen und der Superuser gehen verloren, wenn der Container entfernt wird.

:::

### 7. Dokumentation

- `README.md` (Englisch) hat neue Abschnitte unter Usage bekommen:
  - *Using the shop*: Produkte durchsuchen und bewerten
  - *Admin interface*: Tags verwalten
  - *Run the container on a vserver*
- Type Checking: `django-stubs` in `requirements.txt` und eine Deklaration der Rückwärtsbeziehung `comments` auf `Product`, damit `basedpyright` sie kennt.

### Tests

Vor der Abgabe prüfe ich:

- [x] Die App ist über Port 8000 erreichbar.
- [x] Produkte und Kategorien werden angezeigt; Produktseiten zeigen ihre Tags.
- [x] Produkte, Kategorien und Tags lassen sich im Admin anlegen.
- [x] Das Kommentarfeld ist nach dem Absenden einer Bewertung leer.
- [x] Das Container-Image lässt sich mit der Anleitung aus der README bauen und starten.

### Lessons learned

- **Many-to-Many-Beziehungen** brauchen kein eigenes Zwischenmodel: Django legt die Verknüpfungstabelle selbst an. `related_name` bestimmt, wie man die Beziehung von der anderen Seite erreicht.
- **`prefetch_related`** lädt Many-to-Many-Beziehungen mit einer zusätzlichen Abfrage statt einer pro Objekt; `select_related` deckt nur Fremdschlüssel und One-to-One-Beziehungen ab.
- **Post/Redirect/Get** nach dem Absenden eines Formulars verhindert doppeltes Absenden beim Neuladen und liefert ganz nebenbei ein leeres Formular.
- **Type Checker sehen nicht alles, was Django zur Laufzeit erzeugt**: Rückwärtsbeziehungen brauchen eine Deklaration, Werte aus `.annotate()` ein `getattr`.

### Sicherheitshinweise

- Keine Schlüssel, Passwörter, Tokens oder `.env`-Dateien im Repository; `example.env` enthält nur Platzhalter.
- Die Superuser-Zugangsdaten gehen als Kommentar ins Campus-System, nie ins Repository.
- Die `.gitignore` schließt die virtuelle Umgebung und sensible Dateien aus.

---

import VideoEmbed from '@site/src/components/VideoEmbed';

### Video

<VideoEmbed provider="youtube" id="ouRs3z-bJlw" title="Präsentation der Abgabe" />

---

## KI-Unterstützung

Ich habe Claude (Anthropic) als Assistenten genutzt:

- Type Hints und Docstrings ergänzen
- `basedpyright`-Fehler beheben (Rückwärtsbeziehung, annotierte Werte)
- die README erweitern
- die Pull-Request-Beschreibung schreiben

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Baby Tools World: Projektbeschreibung](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/description)
- [Baby Tools World: FAQ](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/faq)
- [Baby Tools World: Checkliste](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist)
- [Django-Dokumentation](https://docs.djangoproject.com/)
- [Django: Many-to-Many-Beziehungen](https://docs.djangoproject.com/en/6.0/topics/db/examples/many_to_many/)
- [Django: die Admin-Seite](https://docs.djangoproject.com/en/6.0/ref/contrib/admin/)
- [django-stubs](https://github.com/typeddjango/django-stubs)
