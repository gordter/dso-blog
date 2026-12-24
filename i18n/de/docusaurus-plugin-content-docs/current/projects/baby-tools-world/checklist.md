---
toc_max_heading_level: 4
sidebar_position: 2
tags:
  - project
  - checklist
sidebar_label: Checkliste
sidebar_class_name: sidebar-icon sidebar-icon--check
description: Eine bearbeitbare, kopierbare Checkliste mit allen Aufgaben für das Projekt Baby Tools World.
---

# Baby Tools World - Checkliste

Diese Checkliste enthält die wichtigsten Projektanforderungen. Sie sind in mehrere Kategorien aufgeteilt, damit dir der Einstieg leichter fällt.

Wenn du dein Projekt abgibst, schick uns die Zugangsdaten deines Superusers, damit wir uns einloggen und uns in deiner Baby Tools World umsehen können.
Schick die Zugangsdaten als **Kommentar zu deiner Abgabe** im Campus. Speichere sie **nicht** im Repository.

Bei Code-Projekten gehst du immer so vor:

1. Forke unser Repository in deinen GitHub-Namespace.
2. Entferne die Fork-Beziehung deines Repositorys.
3. Erstelle in deinem Repository einen Feature-Branch `add-product-tags` für die Umsetzung.
4. Erledige die gesamte Entwicklung auf deinem Feature-Branch. Erstelle für den Feature-Branch einen **Pull Request**, den du uns für ein Code-Review schicken kannst. Behalte den Feature-Branch, bis die Mentoren das Projekt und den Feature-Branch für den Merge freigegeben haben.

## 1. Repository

### .gitignore

- [x] Die `.gitignore`-Datei ignoriert alle Dateimuster, die in Python-Projekten üblicherweise ignoriert werden.
- [x] Die `.gitignore`-Datei ignoriert auch die virtuelle Umgebung.
- [x] Die `.gitignore`-Datei ignoriert auch Dateien mit Umgebungsvariablen (`.env`-Dateien), egal ob sie `.env`, `local.env`, `development.env` oder ähnlich heißen.
  - [x] Die einzige Ausnahme von dieser Regel ist die Datei `example.env`.

### README.md

- [x] Die README beginnt mit einer H1-Überschrift, die den Namen des Repositorys oder Projekts enthält.
- [x] Gleich am Anfang enthält die README eine nicht zu technische Beschreibung des Repositorys. Die Beschreibung umfasst höchstens 2-5 Sätze.
- [x] Ein Abschnitt "Quickstart" ist Teil der README. Er nennt kurz die Voraussetzungen und beschreibt, wie man schnell loslegen kann.
- [x] Ein Abschnitt "Usage" beschreibt die erweiterte Nutzung und die Konfiguration der Anwendung.

### Django-Code

- [x] `products/models.py`:
  - [x] Erweitere `models.py` um ein Model namens `Tag` mit den folgenden Attributen:
    - [x] `name`
    - [x] `id` (wird von Django automatisch vergeben)
    - [x] `created_at` (wird automatisch erzeugt) - **dieses Attribut ist schreibgeschützt**
    - [x] `updated_at` (wird automatisch erzeugt) - **dieses Attribut ist schreibgeschützt**
  - [x] Erweitere das Model `Product` um ein neues Attribut `tags`. Es hat über die ID eine Many-to-Many-Beziehung zu den Tags.
    - [x] Tags können bei einem Produkt fehlen oder leer sein, Tags sind für Produkte also nicht verpflichtend.
- [x] `products/templates/product.html` (Django Template Language):
  - [x] Erweitere `product.html` so, dass die Produkt-Tags unterhalb der Bewertungsübersicht angezeigt werden.
    - [x] Zeige auf der Produktdetailseite die mit einem Produkt verknüpften Tags unten in der Produktkarte an, oberhalb des "Buy"-Buttons.
    - [x] Zeige über den Tags eine Überschrift mit der Beschriftung "Product-Tags" an.
    - [x] Hat ein Produkt **keine** Tags, zeige die Überschrift und darunter die Beschriftung "no tags available" an.
- [x] `products/admin.py`:
  - [x] Erweitere den Admin so, dass das Model `Tag` im Django-Admin sichtbar ist und neue `Tag`-Objekte im Admin-Panel erstellt und verwaltet werden können.
    - [x] Importiere die Model-Klasse `Tag`.
    - [x] Registriere das Model `Tag`.
    - [x] Erweitere `ProductAdmin` um einen Filter.
- [x] `products/views.py`:
  - [x] Erweitere `views.py` so, dass Folgendes gilt:
    - [x] Nachdem eine Bewertung erfolgreich abgeschickt wurde, werden alle Formularfelder (Bewertungssterne und Kommentartext) geleert.

### requirements.txt

- [x] Alle Paketabhängigkeiten sind in `requirements.txt` aufgeführt.
- [x] `requirements.txt` enthält nur Pakete mit fest angegebener Version.

## 2. Code-Stil

- [x] Dein Python-Code folgt PEP 8 als Code-Stil-Standard. Dafür kannst du ein Linting-Tool wie flake8 verwenden. Weitere Informationen:
  - [x] [PEP 8 Style Guide for Python](https://peps.python.org/pep-0008/)
  - [x] [Flake8-Dokumentation](https://flake8.pycqa.org/en/latest/)
- [x] Halte dich an diese Namenskonventionen:
  - [x] Klassennamen -> PascalCase
  - [x] Variablen -> snake_case
- [x] Deine Python-Funktionen verwenden Type Hints für Parameter, Rückgabewerte und Variablen.
- [x] Jede Funktion in deinem Python-Code hat einen Docstring, der beschreibt, was die Funktion tut, welche Parameter sie entgegennimmt und welcher Rückgabewert zu erwarten ist.

## 3. Dokumentation

Dieser Abschnitt beschreibt, was wir von der Dokumentation deines Projekts erwarten. Die folgenden Punkte helfen dir, nichts zu vergessen.

- [x] Die Sprache der Dokumentation (README und Code-Kommentare) ist **Englisch**.
- [x] Die Dokumentation ist in ganzen Sätzen geschrieben, zum Beispiel in der README-Datei eines Repositorys.
  - [x] Lege für umfangreichere Dokumentation einen eigenen Ordner `docs` im Repository an, der die Dokumentation enthält.

## 4. Hinweise

### Allgemeine Hinweise

- [x] Richte dein Projekt in einer virtuellen Umgebung ein und führe es dort aus.
- [x] Wenn du Fragen hast oder etwas unklar ist, wende dich über das Ticketsystem an uns.
- [x] Du kannst jederzeit die offizielle Django- und Python-Dokumentation verwenden. Wenn du Fragen zur Dokumentation hast, schick uns einen Link zur betreffenden Seite.
  - [x] [Django-Dokumentation](https://docs.djangoproject.com/en/5.2/)
  - [x] [Python-Dokumentation](https://docs.python.org/3/)
- [x] Starte deine Anwendung vor der Abgabe mindestens einmal auf deinem eigenen Rechner und teste alles.
- [x] Nimm zusätzlich zu deinem GitHub-Repository ein kurzes Loom-Video (max. 5 Minuten) auf und teile es, in dem du deine Abgabe zeigst und vorstellst, was du gemacht hast. Du musst nicht jedes Detail erwähnen, aber erkläre und zeige kurz alle relevanten Schritte.
- [x] Die Migrationen für deine Änderungen sind erstellt und angewendet.

## 5. Testen

Bevor du das Projekt abgibst, stelle sicher, dass du Folgendes getestet hast:

- [x] Baby Tools World ist unter `<YOUR_VM_IP>:8000` erreichbar.
- [x] Die Anwendung zeigt Produkte und Kategorien an.
  - [x] Auf einer Produktseite siehst du weitere Informationen zu einem Produkt und seine Tags.
- [x] Du kannst im Admin-Panel neue Produkte, Kategorien und Tags erstellen.
- [x] Das Kommentarfeld wird nach dem Abschicken geleert.
- [x] Du kannst dein Container-Image mit dem Befehl aus der README bauen.
- [x] Du kannst den Container gemäß der README starten und die Anwendung wieder im Browser erreichen.