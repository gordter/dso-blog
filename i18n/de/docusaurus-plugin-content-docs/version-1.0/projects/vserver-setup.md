---
title: V-Server-Einrichtung
sidebar_label: V-Server-Einrichtung
sidebar_class_name: sidebar-icon sidebar-icon--server
description: Technische Dokumentation meines ersten V-Servers - Login per SSH-Key, kein Passwort-Login, NGINX mit eigener Startseite und Git mit GitHub verbunden.
---

# V-Server-Einrichtung

Technische Dokumentation meines ersten virtuellen Servers (V-Server) aus dem DevSecOps-Kurs der Developer Akademie: sicherer SSH-Zugang mit Schlüssel statt Passwort, der Webserver NGINX mit eigener Startseite und Git mit GitHub verbunden.

:::tip[Live]

- Standard nginx Willkommenseite: [http://116.203.185.49](http://116.203.185.49)
- Meine eigene Seite auf dem V-Server: [http://116.203.185.49:8081](http://116.203.185.49:8081)

:::

:::note[Platzhalter]

Diese Seite enthält keine sensiblen Daten: keine Passwörter und keine Schlüsselinhalte. In den Befehlen ersetzen:

- `<user>`: mein Benutzername auf dem Server
- `<server-ip>`: die öffentliche IP-Adresse des V-Servers (siehe Link oben)
- `<key-name>`: der Dateiname meines SSH-Schlüssels, z. B. `vserver_ed25519`

:::

## Inhaltsverzeichnis

- [V-Server-Einrichtung](#v-server-einrichtung)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Überblick](#überblick)
  - [Beschreibung](#beschreibung)
    - [1. SSH-Schlüsselpaar auf meinem Computer erzeugen](#1-ssh-schlüsselpaar-auf-meinem-computer-erzeugen)
    - [2. Public Key auf den Server bringen](#2-public-key-auf-den-server-bringen)
    - [3. SSH härten](#3-ssh-härten)
      - [Härtung testen](#härtung-testen)
    - [4. UFW-Firewall konfigurieren](#4-ufw-firewall-konfigurieren)
    - [5. NGINX installieren](#5-nginx-installieren)
    - [6. Eigene HTML-Seite auf Port 8081 ausliefern](#6-eigene-html-seite-auf-port-8081-ausliefern)
    - [7. Git auf dem Server konfigurieren](#7-git-auf-dem-server-konfigurieren)
    - [8. Server mit GitHub verbinden](#8-server-mit-github-verbinden)
    - [Wartung](#wartung)
    - [Tests](#tests)
    - [Erkenntnisse](#erkenntnisse)
    - [Sicherheitshinweise](#sicherheitshinweise)
    - [Video](#video)
  - [KI-Unterstützung](#ki-unterstützung)
  - [Weiterführende Links](#weiterführende-links)

## Überblick

| Schritt | Wo | Ergebnis |
|---|---|---|
| 1. SSH-Schlüsselpaar | mein Computer | Private Key bleibt auf meinem Computer |
| 2. Public Key → `authorized_keys` | mein Computer → Server | Login mit dem Schlüssel |
| 3. SSH härten | Server | nur Logins per Schlüssel, kein Passwort, kein Root-Login |
| 4. UFW-Firewall | Server | nur SSH (und später HTTP) erreicht den Server |
| 5. NGINX | Server | Willkommensseite auf Port 80 |
| 6. Eigene HTML-Seite | Server | meine Seite auf Port 8081 |
| 7. Git-Identität | Server | Commits tragen denselben Namen und dieselbe E-Mail wie auf GitHub |
| 8. SSH-Schlüssel für GitHub | Server → GitHub | Pull und Push vom Server aus |

## Beschreibung

### 1. SSH-Schlüsselpaar auf meinem Computer erzeugen

Das Schlüsselpaar entsteht **auf meinem eigenen Computer, nicht auf dem Server**. Der Private Key verlässt meinen Computer nie; nur der Public Key kommt auf den Server.

```bash
ssh-keygen -t ed25519 -C "<user>@vserver" -f ~/.ssh/<key-name>
```

- `-t ed25519`: moderner, kurzer und sicherer Schlüsseltyp
- `-C`: ein Kommentar, an dem ich den Schlüssel später wiedererkenne
- `-f`: Dateiname; erzeugt `~/.ssh/<key-name>` (Private Key) und `~/.ssh/<key-name>.pub` (Public Key)
- Bei der Nachfrage schütze ich den Private Key mit einer Passphrase.

### 2. Public Key auf den Server bringen

`ssh-copy-id` kopiert den Public Key in `~/.ssh/authorized_keys` meines Benutzers auf dem Server und setzt die richtigen Dateirechte. Zu diesem Zeitpunkt akzeptiert der Server noch mein Passwort, nach dem `ssh-copy-id` einmal fragt.

```bash
ssh-copy-id -i ~/.ssh/<key-name>.pub <user>@<server-ip>
```

Dann melde ich mich **mit dem Schlüssel** an, um zu prüfen, dass es funktioniert:

```bash
ssh -i ~/.ssh/<key-name> <user>@<server-ip>
```

Fragt es nur nach der Passphrase des Schlüssels (nicht nach dem Serverpasswort), funktioniert der Login per Schlüssel.

Damit ich die Optionen nicht jedes Mal tippen muss, kann ich in `~/.ssh/config` auf meinem Computer eine Abkürzung anlegen:

```text title="~/.ssh/config"
Host vserver
    HostName <server-ip>
    User <user>
    IdentityFile ~/.ssh/<key-name>
```

Danach genügt `ssh vserver`.

### 3. SSH härten

:::warning

Erst **nachdem** ein Login per Schlüssel funktioniert hat (Schritt 2), und die aktuelle SSH-Sitzung bleibt während der Änderung offen, damit mich ein Fehler nicht aussperren kann. Weil auch der Root-Login deaktiviert wird, muss mein eigener Benutzer vorher `sudo`-Rechte haben: `sudo -v` muss ohne Fehler funktionieren.

:::

Statt die Hauptdatei `/etc/ssh/sshd_config` zu bearbeiten, lege ich meine Einstellungen in eine eigene Datei:

```bash
sudo nano /etc/ssh/sshd_config.d/00-hardening.conf
```

```text title="/etc/ssh/sshd_config.d/00-hardening.conf"
PubkeyAuthentication yes
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitEmptyPasswords no
PermitRootLogin no
```

| Einstellung | Wirkung |
|---|---|
| `PubkeyAuthentication yes` | Login mit SSH-Schlüssel ist erlaubt |
| `PasswordAuthentication no` | Login mit Passwort wird abgelehnt |
| `KbdInteractiveAuthentication no` | kein anderer Weg, nach einem Passwort zu fragen („keyboard-interactive“) |
| `PermitEmptyPasswords no` | Konten mit leerem Passwort können sich nie anmelden |
| `PermitRootLogin no` | niemand kann sich direkt als `root` anmelden; Verwaltung läuft über `sudo` |

**Warum eine eigene Datei, und warum `00-`?** Die Haupt-`sshd_config` bindet alle `*.conf`-Dateien in `sshd_config.d/` in alphabetischer Reihenfolge ein, und für jede Einstellung gilt der **erste** gefundene Wert. Auf vielen Cloud-Images setzt eine Datei wie `50-cloud-init.conf` `PasswordAuthentication yes`. Mit `00-` am Anfang wird meine Datei zuerst gelesen, meine Werte gelten also. Eine eigene Datei übersteht außerdem Updates, die die Haupt-`sshd_config` ersetzen, und zeigt meine Änderungen auf einen Blick.

Prüfen und neu laden:

```bash
sudo sshd -t && sudo systemctl reload ssh
```

`sshd -t` prüft die Konfiguration; nur wenn sie gültig ist (`&&`), wird neu geladen. `reload` übernimmt die Änderung, ohne offene Sitzungen zu schließen. (Auf manchen Distributionen heißt der Dienst `sshd` statt `ssh`.)

Greift eine Änderung nicht, starte ich den Dienst neu und prüfe, dass er wieder läuft:

```bash
sudo systemctl restart ssh
systemctl status ssh             # active (running)
```

#### Härtung testen

**Wirksame Konfiguration:** `sshd -T` gibt die Einstellungen aus, die nach dem Einlesen aller Dateien wirklich gelten:

```bash
sudo sshd -T | grep -E '^(pubkeyauthentication|passwordauthentication|kbdinteractiveauthentication|permitemptypasswords|permitrootlogin)'
```

Erwartetes Ergebnis:

```text
pubkeyauthentication yes
passwordauthentication no
kbdinteractiveauthentication no
permitemptypasswords no
permitrootlogin no
```

**Passwort-Login wird abgelehnt** (auf meinem Computer ausführen):

```bash
ssh -o PubkeyAuthentication=no \
    -o PreferredAuthentications=password \
    -o NumberOfPasswordPrompts=1 \
    <user>@<server-ip>
```

Erwartetes Ergebnis:

```text
<user>@<server-ip>: Permission denied (publickey).
```

Der Client bietet nur ein Passwort an, der Server akzeptiert aber nur Schlüssel, deshalb lehnt er ab, ohne überhaupt nach einem Passwort zu fragen. Das `(publickey)` am Ende nennt die einzige Methode, die der Server erlaubt.

**Root-Login wird abgelehnt:**

```bash
ssh -o PubkeyAuthentication=no root@<server-ip>
```

Erwartetes Ergebnis:

```text
root@<server-ip>: Permission denied (publickey).
```

### 4. UFW-Firewall konfigurieren

UFW („Uncomplicated Firewall“) legt fest, welche Netzwerkverbindungen den Server erreichen. Die Regel ist einfach: **alles Eingehende blockieren, dann nur erlauben, was gebraucht wird.**

:::warning

SSH erlauben, **bevor** die Firewall eingeschaltet wird. Mit „eingehend blockieren“ als Standard und ohne SSH-Regel würde ich meine eigene Verbindung kappen.

:::

```bash
sudo ufw allow 22/tcp              # zuerst SSH
sudo ufw default deny incoming     # alle anderen eingehenden Verbindungen blockieren
sudo ufw default allow outgoing    # der Server darf weiter nach außen verbinden (Updates, GitHub)
sudo ufw enable                    # fragt nach Bestätigung, weil SSH-Verbindungen betroffen sein können
```

Prüfen:

```bash
sudo ufw status verbose
```

Erwartetes Ergebnis:

```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), disabled (routed)
New profiles: skip

To                         Action      From
--                         ------      ----
22/tcp                     ALLOW IN    Anywhere
22/tcp (v6)                ALLOW IN    Anywhere (v6)
```

UFW ist aktiv, und eingehend ist nur SSH erlaubt. Jeder weitere Dienst braucht einen ausdrücklich geöffneten Port, wie der Webserver im nächsten Schritt.

### 5. NGINX installieren

```bash
sudo apt update
sudo apt install nginx
systemctl status nginx           # active (running)
```

Die Firewall aus Schritt 4 blockiert alle eingehenden Verbindungen außer SSH, deshalb öffne ich den HTTP-Port für NGINX:

```bash
sudo ufw allow 80/tcp
sudo ufw status                  # 80/tcp steht jetzt auf ALLOW IN
```

Im Browser zeigt `http://<server-ip>` jetzt die Seite **„Welcome to nginx!“**.

### 6. Eigene HTML-Seite auf Port 8081 ausliefern

Die NGINX-Willkommensseite bleibt auf Port 80. Zusätzlich soll NGINX meine eigene HTML-Seite auf **Port 8081** ausliefern. Die Seite kommt in einen eigenen Ordner:

```bash
sudo mkdir -p /var/www/alternatives
sudo nano /var/www/alternatives/alternate-index.html
```

```html title="/var/www/alternatives/alternate-index.html"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My V-Server</title>
  </head>
  <body>
    <h1>Hello from my V-Server!</h1>
    <p>Served by NGINX on port 8081.</p>
  </body>
</html>
```

Dann lege ich eine Site-Konfiguration an, die auf Port 8081 lauscht und diesen Ordner und diese Datei nutzt:

```bash
sudo nano /etc/nginx/sites-available/alternatives
```

```nginx title="/etc/nginx/sites-available/alternatives"
server {
    listen 8081;
    listen [::]:8081;

    root /var/www/alternatives;
    index alternate-index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

- `listen 8081`: diese Site antwortet auf Port 8081 (IPv4 und IPv6)
- `root`: der Ordner, aus dem NGINX Dateien ausliefert
- `index`: die Datei, die für `/` gezeigt wird, meine alternative Einstiegsseite

Ich aktiviere die neue Site mit einem Link in `sites-enabled/`. Die Standard-Site bleibt aktiv, Port 80 zeigt also weiter die Willkommensseite:

```bash
sudo ln -s /etc/nginx/sites-available/alternatives /etc/nginx/sites-enabled/
```

Bevor ich eine Konfiguration anwende, prüfe ich sie immer:

```bash
sudo nginx -t
# nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
# nginx: configuration file /etc/nginx/nginx.conf test is successful
```

`nginx -t` prüft die Hauptkonfiguration `/etc/nginx/nginx.conf`, die alle Sites in `sites-enabled/` einbindet. Mit `-c` testet `nginx -t` eine bestimmte, vollständige Konfigurationsdatei für sich allein, zum Beispiel `sudo nginx -t -c /etc/nginx/nginx.conf`. (Eine einzelne Site-Datei wie oben ist keine vollständige Konfiguration, weil ihr der `http`-Block fehlt; sie wird deshalb über die Hauptkonfiguration geprüft.)

Dann wende ich die Änderung an:

```bash
sudo systemctl reload nginx      # wird der neue Port nicht übernommen: sudo systemctl restart nginx
```

Die Firewall aus Schritt 4 blockiert Port 8081 noch, deshalb öffne ich ihn:

```bash
sudo ufw allow 8081/tcp
```

und prüfe das Ergebnis auf dem Server und im Browser:

```bash
curl -I http://localhost:8081    # HTTP/1.1 200 OK
curl http://localhost:8081       # zeigt mein HTML
```

`http://<server-ip>:8081` zeigt jetzt **meine Seite**, und `http://<server-ip>` zeigt weiter die NGINX-Willkommensseite. (Lädt der Browser sie nicht, siehe [Erkenntnisse](#erkenntnisse): Manche Browser erzwingen HTTPS.)

### 7. Git auf dem Server konfigurieren

Git speichert bei jedem Commit einen Namen und eine E-Mail-Adresse. Auf dem Server setze ich **dieselben Werte wie auf meinem Computer und auf GitHub**, damit Commits vom Server meinem GitHub-Konto zugeordnet werden:

```bash
sudo apt install git             # falls es noch nicht installiert ist
git config --global user.name "<mein Name wie auf GitHub>"
git config --global user.email "<meine E-Mail wie auf GitHub>"
git config --global --list       # prüfen
```

Ist meine E-Mail-Adresse auf GitHub privat, nutze ich hier meine „noreply“-Adresse von GitHub, dieselbe wie auf meinem Computer.

### 8. Server mit GitHub verbinden

Um vom Server aus Repositories von GitHub zu pullen und mit ihnen zu arbeiten, braucht der Server ein **eigenes** Schlüsselpaar. Diesmal entsteht der Schlüssel auf dem Server, weil der Server die Maschine ist, die sich mit GitHub verbindet:

```bash
ssh-keygen -t ed25519 -C "<meine E-Mail wie auf GitHub>"
cat ~/.ssh/id_ed25519.pub
```

Die Ausgabe von `cat` (nur der **Public Key**) trage ich in GitHub ein: *Settings → SSH and GPG keys → New SSH key*, mit einem Titel wie „V-Server“.

Dann teste ich die Verbindung:

```bash
ssh -T git@github.com
# Hi <github-user>! You've successfully authenticated, but GitHub does not provide shell access.
```

und klone ein Repository über SSH:

```bash
git clone git@github.com:gordter/dso-blog.git
```

### Wartung

- **Sauber neu starten**, damit alle Dienste ordentlich herunterfahren: Erst prüfe ich offene SSH-Sitzungen und laufende Arbeiten, dann führe ich `sudo systemctl reboot` aus. Nach etwa 30–60 Sekunden verbinde ich mich wieder mit `ssh -i ~/.ssh/<key-name> <user>@<server-ip>`.
- **Editoren:** Ich bearbeite Dateien mit `nano` (speichern mit `Strg+O`, beenden mit `Strg+X`). In `vim`: `Esc` drücken, dann `:wq` eingeben und Enter drücken, um zu speichern und zu beenden, oder `:q!`, um ohne Speichern zu beenden.

### Tests

| Test | Befehl / Aktion | Erwartetes Ergebnis |
|---|---|---|
| Login per Schlüssel funktioniert | `ssh -i ~/.ssh/<key-name> -o PubkeyAuthentication=yes -o PasswordAuthentication=no <user>@<server-ip>` | angemeldet ohne Serverpasswort |
| SSH-Härtung ist wirksam | `sudo sshd -T \| grep -E '^(pubkey…\|permitrootlogin)'` (siehe [Schritt 3](#härtung-testen)) | die fünf Werte aus `00-hardening.conf` |
| Login per Passwort wird abgelehnt | `ssh -o PubkeyAuthentication=no -o PreferredAuthentications=password -o NumberOfPasswordPrompts=1 <user>@<server-ip>` | `Permission denied (publickey).` |
| Root-Login wird abgelehnt | `ssh -o PubkeyAuthentication=no root@<server-ip>` | `Permission denied (publickey).` |
| Firewall ist aktiv | `sudo ufw status verbose` | `Status: active`, Standard `deny (incoming)`, nur `22/tcp`, `80/tcp` und `8081/tcp` erlaubt |
| NGINX läuft | `systemctl status nginx` | `active (running)` |
| NGINX-Willkommensseite auf Port 80 | `http://<server-ip>` öffnen oder `curl -I http://<server-ip>` ausführen | „Welcome to nginx!“ / `HTTP/1.1 200 OK` |
| NGINX-Konfiguration ist gültig | `sudo nginx -t` (oder `sudo nginx -t -c /etc/nginx/nginx.conf`) | `syntax is ok`, `test is successful` |
| Meine Seite auf Port 8081 | `http://<server-ip>:8081` öffnen oder `curl -I http://<server-ip>:8081` ausführen | meine HTML-Seite / `HTTP/1.1 200 OK` |
| Git-Identität passt zu GitHub | `git config --global --list` | mein GitHub-Name und meine GitHub-E-Mail |
| Server erreicht GitHub | `ssh -T git@github.com` | `You've successfully authenticated` |

### Erkenntnisse

- **Brave (und andere Browser mit „Nur HTTPS“) öffnet die NGINX-Seite nicht.** Die Brave-Einstellung *Always use secure connections* („Immer sichere Verbindungen verwenden“) macht aus jeder `http://`-Adresse `https://`. Mein Server liefert nur einfaches HTTP auf den Ports 80 und 8081 aus (es gibt kein TLS-Zertifikat, und Port 443 ist geschlossen), deshalb schlägt die umgeschriebene Anfrage fehl, und die Seite lädt nicht. Zum Testen des Servers deaktiviere ich die Einstellung unter *Einstellungen → Datenschutz und Sicherheit → Sicherheit → Always use secure connections* oder teste mit `curl http://<server-ip>:8081`. Die eigentliche Lösung ist HTTPS mit einem Zertifikat (zum Beispiel von Let's Encrypt, dafür braucht es einen Domainnamen); danach kann die Einstellung wieder eingeschaltet werden.
- **Port 80 braucht die Standard-Site.** Die Willkommensseite auf Port 80 kommt von der Standard-Site (`/etc/nginx/sites-enabled/default`). Wird dieser Link entfernt, zum Beispiel beim Versuch, meine eigene Seite auf Port 80 zu legen, antwortet auf Port 80 nichts mehr, während Port 8081 weiter funktioniert. Lösung: den Link wiederherstellen, dann prüfen und neu laden:

  ```bash
  sudo ln -s /etc/nginx/sites-available/default /etc/nginx/sites-enabled/
  sudo nginx -t && sudo systemctl reload nginx
  ```

  `sudo ss -tlnp | grep nginx` zeigt die Ports, auf denen NGINX lauscht (dort sollten `:80` und `:8081` stehen), und `sudo ufw status` muss `80/tcp` erlauben.
- **SSH erlauben, bevor UFW eingeschaltet wird.** Mit „eingehend blockieren“ als Standard würde das Einschalten der Firewall ohne SSH-Regel meine eigene Verbindung kappen.
- **Dateien in `sshd_config.d/` können `sshd_config` überschreiben.** Der erste gefundene Wert gilt, eine Datei wie `50-cloud-init.conf` kann den Passwort-Login also wieder einschalten; `00-hardening.conf` wird zuerst gelesen. `sshd -T` zeigt, was wirklich gilt.

### Sicherheitshinweise

- Der **Private Key** für den Server bleibt auf meinem Computer; der Private Key für GitHub bleibt auf dem Server. Kopiert werden immer nur Public Keys.
- Passwörter und Schlüsselinhalte stehen **nicht** in diesem Repository.
- Die UFW-Firewall blockiert alle eingehenden Verbindungen außer SSH (22) und HTTP (80 und 8081).
- Passwort-Login und direkter Root-Login sind deaktiviert. Angriffe durch Passwort-Raten gegen SSH funktionieren damit nicht mehr, und ein Angreifer bräuchte meinen Private Key und meinen Benutzer, bevor er an Root-Rechte käme.
- Wird ein Private Key je öffentlich, entferne ich seinen Public Key aus `~/.ssh/authorized_keys` auf dem Server (bzw. aus GitHub) und erzeuge ein neues Paar.

---

import VideoEmbed from '@site/src/components/VideoEmbed';

### Video

<VideoEmbed provider="youtube" id="8zCMEIWls_g" title="Präsentation der Abgabe" />

---

## KI-Unterstützung

:::info

Beim Schreiben dieser Dokumentation und der Beispiel-HTML-Seite habe ich Claude einbezogen, einen KI-Assistenten von Anthropic. Statt reinem „Vibe Coding“ habe ich den Prozess und das angestrebte Ergebnis aber vollständig selbst gesteuert: Den Server habe ich selbst eingerichtet und konfiguriert, ich habe entschieden, was die Dokumentation abdecken soll, jeden Teil geprüft, bevor ich ihn übernommen habe, und das letzte Wort darüber behalten, was hineinkommt.

:::

## Weiterführende Links

- [OpenSSH: Handbuch zu `sshd_config` (englisch)](https://man.openbsd.org/sshd_config)
- [NGINX: Beginner's Guide (englisch)](https://nginx.org/en/docs/beginners_guide.html)
- [Git: First-Time Git Setup (englisch)](https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup)
- [GitHub Docs: Connecting to GitHub with SSH (englisch)](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
