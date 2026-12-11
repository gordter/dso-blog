---
title: Überblick
---

# Einführung: Docker im Kontext von Containern

Um Dockers Rolle im Container-Ökosystem zu verstehen, hilft es, Docker als Marke zu sehen, die zum Synonym für die von ihr populär gemachte Technologie geworden ist. So wie „Tempo“ eine bestimmte Marke ist, die oft gleichbedeutend mit „Taschentuch“ verwendet wird, ist Docker eine Plattform, die fast gleichbedeutend mit Containern geworden ist, obwohl es auch andere Container-Technologien gibt.

In dieser Analogie:

- **Docker** ist wie **Tempo** oder **Zewa**: Marken, mit denen man allgemein Taschentücher oder Küchenrollen meint, selbst wenn man eine andere Marke benutzt.
- **Container** sind wie die **Taschentücher** oder **Küchenrollen** selbst: das allgemeine Produkt, das unabhängig von der Marke seinen Zweck erfüllt.

Container als Technologie gab es schon vor Docker. Docker hat aber revolutioniert, wie Container gebaut, geteilt und bereitgestellt werden, so wie manche Marken zum Begriff werden, weil sie ein Produkt vereinfachen oder standardisieren. Docker bietet einen standardisierten Werkzeugkasten für die Arbeit mit Containern, deshalb wird der Name oft als Kurzform für Container im Allgemeinen verwendet. Docker ist aber nur eine von vielen Optionen im Container-Bereich, so wie „Tempo“ nur eine von vielen Taschentuchmarken ist.

# Was ist Docker?

Docker ist eine Plattform zum Bauen und Bereitstellen containerisierter Anwendungen. Diese Container enthalten alles,
was zum Ausführen einer Anwendung nötig ist, inklusive Bibliotheken und Konfiguration.

```Dockerfile title="Dockerfile"
# Ein offizielles Python-Image als Basis verwenden
FROM python:3.9-slim

# Arbeitsverzeichnis im Container festlegen

WORKDIR /app

# Nur die requirements-Datei kopieren und Abhängigkeiten installieren

RUN python -m pip install --no-cache-dir -r requirements.txt

# Den Code ins Arbeitsverzeichnis kopieren

COPY . ${WORKDIR}

# Ins App-Verzeichnis wechseln und Datenbankmigrationen ausführen

WORKDIR /app/babyshop_app
RUN python manage.py makemigrations
RUN python manage.py migrate

# Dieser Befehl wird beim Start des Containers ausgeführt

ENTRYPOINT ["sh", "-c", "python manage.py runserver 0.0.0.0:8025"]
```