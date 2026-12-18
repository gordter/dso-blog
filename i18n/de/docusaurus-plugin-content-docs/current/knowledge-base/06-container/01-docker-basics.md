---
title: "Docker-Grundlagen"
sidebar_label: "Docker-Grundlagen"
sidebar_class_name: sidebar-icon sidebar-icon--docker
description: "Images, Container und das Dockerfile: welche Anweisungen in ein Dockerfile gehören, wie docker build und docker run funktionieren und welche Befehle du täglich brauchst."
toc_max_heading_level: 4
tags:
  - docker
  - containers
  - dockerfile
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="docker-grundlagen" />

# Docker-Grundlagen

Was in ein Dockerfile gehört, wie `docker build` daraus ein Image macht, wie `docker run` daraus einen Container startet und welche Befehle du täglich brauchst.

:::info[Voraussetzung]

Zum Ausprobieren muss Docker installiert sein: siehe [Docker Desktop auf Parrot OS 7 installieren](./02-install-docker-desktop.md). Alles hier funktioniert auch mit der reinen Docker Engine.

:::

## Inhaltsverzeichnis

- [Docker-Grundlagen](#docker-grundlagen)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Image, Container, Registry](#image-container-registry)
    - [Was in ein Dockerfile gehört](#was-in-ein-dockerfile-gehört)
      - [Die Anweisungen](#die-anweisungen)
      - [Beispiel: eine Flask-App](#beispiel-eine-flask-app)
      - [Layer und der Build-Cache](#layer-und-der-build-cache)
      - [`CMD` vs. `ENTRYPOINT`](#cmd-vs-entrypoint)
      - [Dateien mit `.dockerignore` ausschließen](#dateien-mit-dockerignore-ausschließen)
    - [Ein Image bauen](#ein-image-bauen)
      - [Der Befehl, Teil für Teil](#der-befehl-teil-für-teil)
      - [Nützliche Build-Optionen](#nützliche-build-optionen)
    - [Einen Container starten](#einen-container-starten)
    - [Sicherheit](#sicherheit)
  - [Befehle für den Alltag](#befehle-für-den-alltag)
  - [Häufige Einsteigerfehler](#häufige-einsteigerfehler)
  - [Weiterführende Links](#weiterführende-links)

## Image, Container, Registry

| Begriff | Was es ist | Vergleichbar mit |
| --- | --- | --- |
| **Dockerfile** | Textdatei mit den Bauanweisungen | Einem Rezept |
| **Image** | Schreibgeschütztes Paket, gebaut aus dem Dockerfile: Basissystem, Abhängigkeiten, dein Code, Startbefehl | Einem nach Rezept gebackenen, eingefrorenen Kuchen |
| **Container** | Eine laufende (oder gestoppte) Instanz eines Images mit eigener beschreibbarer Schicht | Einem Stück dieses Kuchens auf dem Teller |
| **Registry** | Server, der Images speichert und teilt, zum Beispiel Docker Hub oder die GitHub Container Registry | Einem Regal in der Bäckerei |

Der Weg ist immer derselbe: **Dockerfile** → `docker build` → **Image** → `docker run` → **Container**. Aus einem Image lassen sich beliebig viele Container starten. Container sind **wegwerfbar** gedacht: Du stoppst, löschst und erstellst sie neu; Daten, die bleiben sollen, liegen in Volumes.

### Was in ein Dockerfile gehört

Ein Dockerfile ist eine einfache Textdatei, meist `Dockerfile` ohne Endung, im Hauptordner deines Projekts. Docker führt die Anweisungen von oben nach unten aus. Jede Zeile beginnt mit einer Anweisung in GROSSBUCHSTABEN, gefolgt von ihren Argumenten. Zeilen, die mit `#` beginnen, sind Kommentare.

#### Die Anweisungen

| Anweisung | Zweck | Beispiel |
| --- | --- | --- |
| `FROM` | Basis-Image; muss die erste Anweisung sein | `FROM python:3.10-alpine` |
| `WORKDIR` | Arbeitsverzeichnis für die folgenden Anweisungen und den Container; wird bei Bedarf angelegt | `WORKDIR /app` |
| `COPY` | Kopiert Dateien aus dem Build-Kontext ins Image | `COPY . .` |
| `ADD` | Wie `COPY`, kann aber auch URLs laden und Archive entpacken; `COPY` bevorzugen | `ADD app.tar.gz /app/` |
| `RUN` | Führt beim **Bauen** einen Befehl aus und speichert das Ergebnis als Layer | `RUN python -m pip install -r requirements.txt` |
| `ENV` | Umgebungsvariable, gesetzt beim Bauen und im Container | `ENV PYTHONUNBUFFERED=1` |
| `ARG` | Variable nur während des Builds, gesetzt mit `--build-arg` | `ARG APP_VERSION=1.0` |
| `EXPOSE` | Dokumentiert den Port, auf dem die App lauscht; veröffentlicht ihn nicht | `EXPOSE 5000` |
| `USER` | Benutzer für die folgenden Anweisungen und den Container | `USER appuser` |
| `CMD` | Standardbefehl beim Start eines Containers; lässt sich überschreiben | `CMD ["python", "app.py"]` |
| `ENTRYPOINT` | Festes Programm des Containers; `CMD` liefert dann die Standardargumente | `ENTRYPOINT ["python", "-m", "flask"]` |
| `HEALTHCHECK` | Befehl, mit dem Docker prüft, ob der Container gesund ist | `HEALTHCHECK CMD wget -qO- http://localhost:5000/ \|\| exit 1` |
| `LABEL` | Metadaten wie Autor oder Quell-Repository | `LABEL org.opencontainers.image.source="https://github.com/…"` |
| `VOLUME` | Markiert einen Pfad für dauerhafte oder geteilte Daten | `VOLUME /app/data` |

#### Beispiel: eine Flask-App

Eine kleine Flask-App (siehe [Flask + Jinja2-Spickzettel](../03-python/04-flask-jinja-cheatsheet.md)) in einem Container:

```text title="Projekt"
myapp/
├── .dockerignore
├── Dockerfile
├── requirements.txt        # flask
└── src/
    └── app.py
```

```dockerfile title="Dockerfile"
# Das Basis-Image unseres Anwendungs-Images
FROM python:3.10-alpine

# Ein spezielles Arbeitsverzeichnis, um alle anwendungs- bzw. containerspezifischen
# Dateien in einem eigenen Ordner im System zu bündeln.
WORKDIR /app

# Relevante Dateien beim Build vom Host kopieren
COPY . $WORKDIR

# Alle Abhängigkeiten der Anwendung im Container installieren
RUN python -m pip install -r requirements.txt

EXPOSE 5000

# Dieser Befehl wird beim Start des Containers ausgeführt
ENTRYPOINT ["/bin/sh", "-c", "python -m flask --app src/app run --host=0.0.0.0"]
```

Zeile für Zeile:

| Zeile | Was sie macht |
| --- | --- |
| `FROM python:3.10-alpine` | Startet mit dem offiziellen Python-Image auf Basis von Alpine Linux, das sehr klein ist |
| `WORKDIR /app` | Legt `/app` im Image an und macht es zum aktuellen Verzeichnis für alles Weitere |
| `COPY . $WORKDIR` | Kopiert den Build-Kontext (den Projektordner) ins Image. `WORKDIR` ist eine Anweisung, keine Variable: `$WORKDIR` ist leer, die Dateien landen also im aktuellen Verzeichnis `/app`. `COPY . .` bewirkt dasselbe und ist klarer. |
| `RUN python -m pip install -r requirements.txt` | Installiert die Abhängigkeiten beim Bauen des Images |
| `EXPOSE 5000` | Dokumentiert, dass Flask auf Port 5000 lauscht, seinem Standardport |
| `ENTRYPOINT [...]` | Startet beim Containerstart den Flask-Entwicklungsserver über `/bin/sh -c`. `--host=0.0.0.0` ist nötig: Flasks Standard `127.0.0.1` wäre nur innerhalb des Containers erreichbar. |

:::tip[Für echte Projekte]

Das Beispiel ist zum Lernen gedacht. Für eine App, die andere nutzen:

- Zuerst `requirements.txt` kopieren und danach den Code, damit der Build-Cache greift (siehe nächster Abschnitt).
- Eine aktuelle, unterstützte Python-Version nutzen, zum Beispiel `python:3.13-alpine`.
- Einen Produktionsserver wie Gunicorn statt des Flask-Entwicklungsservers betreiben.
- Einen Benutzer anlegen und mit `USER` zu ihm wechseln, damit die App nicht als root läuft.

:::

#### Layer und der Build-Cache

Jedes `RUN`, `COPY` und `ADD` erzeugt einen **Layer**. Docker speichert Layer im Cache und nutzt sie wieder, solange sich die Anweisung und ihre Eingabedateien nicht geändert haben. Ändert sich ein Layer, werden alle folgenden neu gebaut.

Im Beispiel kopiert `COPY . $WORKDIR` alle Dateien vor `pip install`. Jede Code-Änderung macht deshalb den Cache ungültig und installiert alle Pakete neu. Die Abhängigkeitsliste einzeln zu kopieren behebt das:

```dockerfile
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt
COPY . .
```

Faustregeln:

- Was sich **selten** ändert, nach oben (Basis-Image, Systempakete, Abhängigkeiten); was sich **oft** ändert, nach unten (dein Code).
- Zusammengehörige Befehle in einem `RUN` bündeln und im selben Schritt aufräumen, zum Beispiel `apk add --no-cache curl` unter Alpine.

#### `CMD` vs. `ENTRYPOINT`

| | `CMD` | `ENTRYPOINT` |
| --- | --- | --- |
| Zweck | Standardbefehl oder Standardargumente | Das feste Programm, das der Container ausführt |
| Überschreiben | Argumente nach dem Image-Namen: `docker run container_name python -V` | Nur mit `docker run --entrypoint …` |
| Typischer Einsatz | Die meisten Apps | Images, die wie ein einzelnes Kommandozeilen-Werkzeug funktionieren |

Beide gibt es in zwei Formen:

- **Exec-Form**, ein JSON-Array: `CMD ["python", "-m", "flask", "--app", "src/app", "run", "--host=0.0.0.0"]`. Docker startet das Programm direkt; es bekommt Stopp-Signale wie `Strg+C`.
- **Shell-Form**, einfacher Text: `CMD python -m flask --app src/app run --host=0.0.0.0`. Docker verpackt sie in `/bin/sh -c`.

Das Beispiel ruft in der Exec-Form ausdrücklich `/bin/sh -c` auf, was der Shell-Form entspricht: Zuerst läuft die Shell, die dann Flask startet. Das erlaubt Shell-Funktionen wie Variablen, aber die Shell kann Stopp-Signale verzögern.

#### Dateien mit `.dockerignore` ausschließen

Der **Build-Kontext** ist der Ordner, den du `docker build` übergibst. Eine `.dockerignore`-Datei in diesem Ordner schließt Dateien davon aus, sodass `COPY .` sie nicht ins Image bringt und sie den Build nicht bremsen. Die Syntax entspricht der `.gitignore`:

```text title=".dockerignore"
.git
.venv
__pycache__/
*.pyc
.env
*.pem
Dockerfile
.dockerignore
```

### Ein Image bauen

```bash
docker build -t container_name -f Dockerfile .
```

#### Der Befehl, Teil für Teil

| Teil | Bedeutung |
| --- | --- |
| `docker build` | Baut ein Image aus einem Dockerfile und einem Build-Kontext. Standardmäßig mit BuildKit (`docker buildx build`). |
| `-t container_name` | Kurz für `--tag`: der **Name des Images**, optional mit einem Tag nach einem Doppelpunkt, zum Beispiel `container_name:1.0`. Ohne Tag nutzt Docker `latest`. |
| `-f Dockerfile` | Kurz für `--file`: welches Dockerfile verwendet wird. `Dockerfile` im Build-Kontext ist der Standard; `-f` brauchst du nur für andere Namen oder Orte, zum Beispiel `-f docker/Dockerfile.prod`. |
| `.` | Der **Build-Kontext**: der Ordner, dessen Dateien `COPY` und `ADD` verwenden können. `.` ist der aktuelle Ordner. |

:::note[`-t` benennt das Image, nicht den Container]

Trotz des Namens `container_name` setzt `-t` den Namen des **Images**. Ein Container bekommt seinen eigenen Namen mit `docker run --name`; ohne diese Option wählt Docker einen zufälligen. Image-Namen müssen kleingeschrieben sein.

:::

#### Nützliche Build-Optionen

| Option | Wirkung |
| --- | --- |
| `-t container_name:1.0 -t container_name:latest` | Mehrere Tags für dasselbe Image |
| `--no-cache` | Alle Layer neu bauen, Cache ignorieren |
| `--pull` | Vorher die neueste Version des Basis-Images laden |
| `--build-arg APP_VERSION=1.1` | Wert für ein `ARG` im Dockerfile |
| `--target build` | Nur bis zu einer benannten Stufe eines Multi-Stage-Dockerfiles bauen |
| `--platform linux/arm64` | Für eine andere CPU-Architektur bauen |
| `--progress=plain` | Die komplette Build-Ausgabe zeigen, hilfreich bei der Fehlersuche |

### Einen Container starten

```bash
docker run -it --rm -p 8000:5000 container_name
```

| Teil | Bedeutung |
| --- | --- |
| `docker run` | Erstellt einen neuen Container aus einem Image und startet ihn |
| `-it` | Interaktiv mit Terminal: Du siehst die Ausgabe von Flask und stoppst den Container mit `Strg+C` |
| `--rm` | Löscht den Container automatisch, wenn er stoppt |
| `-p 8000:5000` | Veröffentlicht Port 5000 des Containers auf Port 8000 deines Rechners (`Host:Container`): [http://localhost:8000](http://localhost:8000) öffnen |
| `container_name` | Das zu startende **Image**: der Name, den du ihm mit `-t` gegeben hast |

Weitere gängige Optionen:

| Option | Wirkung |
| --- | --- |
| `-d` | Detached: läuft im Hintergrund statt `-it` |
| `--name myapp` | Name des Containers, genutzt von `docker logs`, `docker stop` und anderen |
| `-e KEY=value`, `--env-file .env` | Umgebungsvariablen für den Container |
| `-v myvolume:/app/data` | Bindet ein Volume ein, für Daten, die den Container überdauern sollen |

### Sicherheit

- **Keine sensiblen Daten im Image.** Werte aus `ENV` oder `ARG` und mit `COPY` kopierte Dateien bleiben im Image und in seiner Historie (`docker history`) lesbar, selbst wenn ein späterer Schritt sie löscht. Übergib sensible Daten zur Laufzeit (`-e`, `--env-file`) oder, wenn der Build sie braucht, als Build-Secrets (`RUN --mount=type=secret`).
- **`.env`, Schlüssel und Zertifikate** per `.dockerignore` ausschließen, damit `COPY . .` sie nicht erfasst.
- **Nicht als root laufen:** einen Benutzer anlegen und mit `USER` zu ihm wechseln.
- **Kleine, vertrauenswürdige Basis-Images:** offizielle Images, `-slim`- oder `-alpine`-Varianten, auf eine Version festgelegt (`python:3.13-alpine`, nicht `python:latest`).
- **Images scannen** auf bekannte Schwachstellen, zum Beispiel mit `docker scout cves container_name` oder Trivy.

## Befehle für den Alltag

| Befehl | Was er macht |
| --- | --- |
| `docker images` | Listet lokale Images |
| `docker ps` | Listet laufende Container |
| `docker ps -a` | Listet alle Container, auch gestoppte |
| `docker logs -f <container>` | Zeigt die Ausgabe eines Containers und folgt ihr |
| `docker exec -it <container> sh` | Öffnet eine Shell in einem laufenden Container |
| `docker stop <container>` / `docker start <container>` | Stoppt / startet einen Container |
| `docker rm <container>` | Löscht einen gestoppten Container |
| `docker rmi <image>` | Löscht ein Image |
| `docker history <image>` | Zeigt die Layer eines Images |
| `docker system df` | Zeigt, wie viel Speicher Images, Container und Volumes belegen |
| `docker system prune` | Löscht gestoppte Container, ungenutzte Netzwerke und verwaiste Images |

## Häufige Einsteigerfehler

| Fehler | Übliche Ursache |
| --- | --- |
| `invalid reference format: repository name must be lowercase` | Großbuchstaben im `-t`-Namen |
| `COPY failed: … not found` | Datei liegt außerhalb des Build-Kontexts oder ist per `.dockerignore` ausgeschlossen |
| `failed to read dockerfile` | Falscher `-f`-Pfad, oder das Dockerfile liegt nicht im Build-Kontext |
| `port is already allocated` | Ein anderer Container oder ein Programm nutzt den Host-Port; mit `-p` einen anderen wählen |
| App im Browser nicht erreichbar | App lauscht im Container auf `127.0.0.1` (an `0.0.0.0` binden), oder die Ports in `-p Host:Container` sind vertauscht |
| Container beendet sich direkt nach dem Start | Der Startbefehl ist fertig oder abgestürzt; mit `-it` starten oder `docker logs <container>` prüfen |
| Jeder Build installiert alle Abhängigkeiten neu | Code wird vor der Installation der Abhängigkeiten kopiert |
| `permission denied while trying to connect to the Docker daemon` | Docker Engine ohne Docker Desktop: Benutzer nicht in der Gruppe `docker`, oder der Daemon läuft nicht |

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Kubernetes mit Docker Desktop](./03-kubernetes-with-docker-desktop.md): der nächste Schritt, Container in einem Cluster betreiben
- [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
- [Docker Docs: Building best practices](https://docs.docker.com/build/building/best-practices/)
- [Docker Docs: Build context und `.dockerignore`](https://docs.docker.com/build/concepts/context/)
- [Referenz zu `docker build`](https://docs.docker.com/reference/cli/docker/buildx/build/)
- [Referenz zu `docker run`](https://docs.docker.com/reference/cli/docker/container/run/)
