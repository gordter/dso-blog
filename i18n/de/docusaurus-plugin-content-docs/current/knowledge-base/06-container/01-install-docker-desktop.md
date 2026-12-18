---
title: Docker Desktop auf Parrot OS 7 installieren
sidebar_label: Docker Desktop installieren
sidebar_class_name: sidebar-icon sidebar-icon--docker-desktop
description: Docker Desktop auf Parrot OS 7 (Debian 13) installieren, von der KVM-Prüfung bis zum ersten Container.
tags:
  - docker
  - docker-desktop
  - containers
  - parrot-os
  - linux
---

import Link from '@docusaurus/Link';

<Link id="docker-desktop-auf-parrot-os-7-installieren" />

# Docker Desktop auf Parrot OS 7 installieren

Docker Desktop bündelt Docker Engine, Docker CLI, Docker Compose und einen optionalen Kubernetes-Cluster in einer App mit grafischem Dashboard. Unter Linux läuft alles in einer eigenen kleinen virtuellen Maschine, deshalb braucht es KVM. Diese Notizen folgen den offiziellen Anleitungen [Docker Desktop for Linux](https://docs.docker.com/desktop/setup/install/linux/) und [Debian](https://docs.docker.com/desktop/setup/install/linux/debian/), angepasst an Parrot OS 7.

:::info[Parrot OS 7 ist Debian 13]

Parrot OS 7 „Echo“ basiert auf Debian 13 „Trixie“ und nutzt standardmäßig KDE Plasma. Dockers Debian-Pakete funktionieren darauf, mit zwei Unterschieden zu reinem Debian: Das apt-Repository braucht den Debian-Codenamen `trixie` statt des Parrot-eigenen (Schritt 3), und unter KDE wird `gnome-terminal` gebraucht (Schritt 2). Dockers Desktop-Anleitung ist für Debian 12 geschrieben; Debian 13 steht nicht auf der getesteten Liste.

:::

## Inhaltsverzeichnis

- [Docker Desktop auf Parrot OS 7 installieren](#docker-desktop-auf-parrot-os-7-installieren)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Voraussetzungen](#voraussetzungen)
  - [1. KVM-Virtualisierung prüfen](#1-kvm-virtualisierung-prüfen)
  - [2. gnome-terminal installieren](#2-gnome-terminal-installieren)
  - [3. Dockers apt-Repository einrichten](#3-dockers-apt-repository-einrichten)
  - [4. Docker-Desktop-Paket installieren](#4-docker-desktop-paket-installieren)
  - [5. Zugangsdaten-Speicher mit pass einrichten](#5-zugangsdaten-speicher-mit-pass-einrichten)
  - [6. Docker Desktop starten](#6-docker-desktop-starten)
  - [7. Installation prüfen](#7-installation-prüfen)
  - [Docker Desktop und Docker Engine nebeneinander](#docker-desktop-und-docker-engine-nebeneinander)
  - [Aktualisieren und deinstallieren](#aktualisieren-und-deinstallieren)
  - [Weiterführende Links](#weiterführende-links)

## Voraussetzungen

| Voraussetzung | Warum |
| --- | --- |
| 64-Bit-CPU und -Kernel mit Virtualisierungsunterstützung | Docker Desktop betreibt eine VM |
| KVM | der Hypervisor hinter dieser VM |
| systemd | Docker Desktop läuft als Benutzerdienst |
| mindestens 4 GB RAM | für die VM und ihre Container |
| GNOME, KDE oder MATE | unterstützte Desktops; Parrot 7 nutzt KDE |
| keine verschachtelte Virtualisierung | auf dem Host installieren, nicht in einer anderen VM |

## 1. KVM-Virtualisierung prüfen

Die `kvm`-Module laden normalerweise von selbst, wenn die CPU Virtualisierung unterstützt:

```bash
lsmod | grep kvm          # sollte kvm und kvm_intel oder kvm_amd zeigen
ls -al /dev/kvm           # das Gerät muss existieren
```

Wird nichts angezeigt, lade ich die Module von Hand (nur das passende für die eigene CPU):

```bash
sudo modprobe kvm
sudo modprobe kvm_intel   # Intel
sudo modprobe kvm_amd     # AMD
```

Schlägt das fehl, ist die Virtualisierung vermutlich im BIOS/UEFI ausgeschaltet (Intel VT-x oder AMD-V).

Docker Desktop braucht Zugriff auf `/dev/kvm`, deshalb füge ich meinen Benutzer der Gruppe `kvm` hinzu und melde mich danach ab und wieder an:

```bash
sudo usermod -aG kvm $USER
```

## 2. gnome-terminal installieren

Docker Desktop öffnet Terminals mit `gnome-terminal`. Auf anderen Desktops als GNOME, etwa Parrots KDE, muss es installiert werden:

```bash
sudo apt install gnome-terminal
```

## 3. Dockers apt-Repository einrichten

Das Docker-Desktop-Paket holt seine Abhängigkeiten aus Dockers apt-Repository, deshalb kommt es zuerst. Zuerst der Schlüssel:

```bash
sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

Dockers Anleitung liest den Release-Namen aus `VERSION_CODENAME` in `/etc/os-release`. Auf einem Debian-Derivat kann das der eigene Name des Derivats sein, den Dockers Repository nicht kennt:

```bash
grep VERSION_CODENAME /etc/os-release
```

Deshalb trage ich den Debian-13-Codenamen `trixie` selbst in die Quellendatei ein:

```bash
sudo tee /etc/apt/sources.list.d/docker.sources > /dev/null <<EOF
Types: deb
URIs: https://download.docker.com/linux/debian
Suites: trixie
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF

sudo apt update
```

## 4. Docker-Desktop-Paket installieren

Ich lade die aktuelle `.deb` von [desktop.docker.com](https://desktop.docker.com/linux/main/amd64/docker-desktop-amd64.deb) herunter (Prüfsummen stehen in den [Release Notes](https://docs.docker.com/desktop/release-notes/)) und installiere sie mit apt aus dem Download-Ordner:

```bash
cd ~/Downloads
sudo apt-get update
sudo apt-get install ./docker-desktop-amd64.deb
```

Am Ende zeigt apt eine Zeile mit `Download is performed unsandboxed as root`. Bei einer lokalen `.deb`-Datei ist das normal und kann ignoriert werden.

Docker Desktop wird nach `/opt/docker-desktop` installiert. Das Post-Install-Skript des Pakets:

- erlaubt dem Programm, privilegierte Ports zu nutzen und Ressourcenlimits zu setzen,
- trägt einen Kubernetes-Hostnamen in `/etc/hosts` ein,
- verlinkt `/usr/local/bin/com.docker.cli` auf `/usr/bin/docker`.

## 5. Zugangsdaten-Speicher mit pass einrichten

Docker Desktop speichert Registry-Logins mit `pass`, verschlüsselt mit einem GPG-Schlüssel. Ohne ihn zeigt Docker Desktop eine Warnung und kann mich nicht angemeldet halten.

```bash
gpg --generate-key                 # Name und E-Mail eingeben
gpg --list-secret-keys             # die lange ID in der Zeile unter „sec“ ist die GPG-ID
pass init <GPG-ID>
```

Danach kann ich mich mit meiner Docker ID anmelden und private Images ziehen. Docker Desktop fragt dabei eventuell nach der GPG-Passphrase.

## 6. Docker Desktop starten

Über das KDE-Menü: **Docker Desktop** öffnen und die Subscription Service Agreement akzeptieren. Ohne Zustimmung startet Docker Desktop nicht.

Im Terminal ist Docker Desktop ein systemd-**Benutzer**dienst (ohne `sudo`):

```bash
systemctl --user start docker-desktop     # starten
systemctl --user enable docker-desktop    # bei der Anmeldung starten
systemctl --user stop docker-desktop      # stoppen
```

Der Start bei der Anmeldung lässt sich auch unter **Settings › General › Start Docker Desktop when you sign in to your computer** einschalten.

## 7. Installation prüfen

```bash
docker --version
docker compose version
docker version                     # Client und Server; der Server ist die VM von Docker Desktop
docker context ls                  # desktop-linux ist mit * markiert
docker run --rm hello-world        # zieht und startet einen Testcontainer
```

`hello-world` gibt „Hello from Docker!“ aus, wenn alles funktioniert.

## Docker Desktop und Docker Engine nebeneinander

Docker Desktop und die reine Docker Engine (`docker-ce`) lassen sich gemeinsam installieren, sind aber getrennt:

- **Kontexte:** Docker Desktop legt den Kontext `desktop-linux` an und wechselt beim Start dorthin. Beim Beenden fällt die CLI auf `default` zurück, die Engine.
  ```bash
  docker context use desktop-linux   # Docker Desktop
  docker context use default         # Docker Engine
  ```
- **Getrennte Daten:** Docker Desktop läuft in einer eigenen VM, Images und Container der Engine sind in Docker Desktop also nicht sichtbar, und umgekehrt.
- **Port-Konflikte:** Beide können dieselben Ports veröffentlichen. Docker empfiehlt, die Engine zu stoppen, solange Docker Desktop genutzt wird:
  ```bash
  sudo systemctl stop docker docker.socket containerd
  sudo systemctl disable docker docker.socket containerd
  ```
- **Andere Tools:** Der Socket von Docker Desktop gehört dem jeweiligen Benutzer und liegt unter `~/.docker/desktop/docker.sock`. Tools ohne Docker-Kontexte brauchen `DOCKER_HOST` mit diesem Pfad.

## Aktualisieren und deinstallieren

Docker Desktop meldet sich, wenn eine neue Version erscheint. Zum Aktualisieren die neue `.deb` herunterladen und genauso installieren:

```bash
sudo apt-get install ./docker-desktop-amd64.deb
```

Zum Deinstallieren:

```bash
sudo apt remove docker-desktop
rm -r $HOME/.docker/desktop
sudo rm /usr/local/bin/com.docker.cli
sudo apt purge docker-desktop
```

Danach die Einträge `credsStore` und `currentContext` aus `~/.docker/config.json` entfernen, damit sie einer späteren Docker-Installation nicht im Weg stehen.

Weiter: [Kubernetes mit Docker Desktop](./02-kubernetes-with-docker-desktop.md)

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Docker Docs: Install Docker Desktop on Linux](https://docs.docker.com/desktop/setup/install/linux/)
- [Docker Docs: Install Docker Desktop on Debian](https://docs.docker.com/desktop/setup/install/linux/debian/)
- [Docker Desktop Release Notes](https://docs.docker.com/desktop/release-notes/)
- [Docker Docs: Get started](https://docs.docker.com/get-started/)
- [pass: der Standard-Passwortmanager für Unix](https://www.passwordstore.org/)
