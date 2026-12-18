---
id: fish-shell-parrot-os
title: Fish-Shell unter Parrot OS 7 (im CachyOS-Stil)
sidebar_label: Fish-Shell einrichten
sidebar_class_name: sidebar-icon sidebar-icon--parrot
sidebar_position: 1
description: Bash unter Parrot OS 7 durch die Fish-Shell ersetzen und wie bei CachyOS einrichten, mit Syntaxhervorhebung, Autovorschlägen, Nerd-Font-Icons, eigenem Starship-Prompt und einem übersichtlichen Konsole-Farbschema.
tags:
  - linux
  - parrot-os
  - fish
  - shell
  - starship
  - konsole
  - kde
  - nvm
---

import Link from '@docusaurus/Link';

<Link id="fish-shell-unter-parrot-os-7" />

# Fish-Shell unter Parrot OS 7

In dieser Anleitung ersetzt du die Standard-Shell **Bash** unter **Parrot OS 7** durch **Fish**, die Shell, die CachyOS standardmäßig verwendet. Danach hast du:

- Syntaxhervorhebung und Autovorschläge aus deinem Verlauf, während du tippst
- Tab-Vervollständigung, die zu jeder Option eine Beschreibung anzeigt
- `fastfetch` bei jedem neuen Terminal
- Farbige `ls`-Ausgabe mit Icons (über `eza` und eine Nerd Font)
- Ein gut lesbares, deckendes Konsole-Farbschema (**KDE-Story**) statt *Green on Black*
- Einen eigenen mehrzeiligen **Starship**-Prompt mit Git- und Node.js-Infos
- `node` und `npm` aus **nvm**, die auch in Fish funktionieren
- Fish im **VS-Code**-Terminal und Syntaxhervorhebung in **nano**

So sieht der fertige Prompt aus:

```text
┌──[15:03:54] gorden@idea:~/Projects/docusaurus
├── docusaurus on  docs-structure [✘2!1?2] via  v26.14.0
└── took 8s ❯❯❯
```

:::info Getestet mit
Parrot Security 7.5 (basiert auf Debian 13) · KDE Plasma 6.3 · Konsole 25.04 · Wayland
:::

---

## Inhaltsverzeichnis

- [Fish-Shell unter Parrot OS 7](#fish-shell-unter-parrot-os-7)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [1. Fish und Zusatztools installieren](#installieren)
  - [2. Fish als Standard-Shell festlegen](#standard-shell)
  - [3. Fish-Konfiguration anlegen](#konfiguration)
  - [4. Hack Nerd Font installieren (für die Icons)](#nerd-font)
    - [Schrift in Konsole auswählen](#schrift-in-konsole-auswählen)
  - [5. Konsole-Farbschema ändern](#farbschema)
    - [Hintergrundtransparenz ausschalten](#hintergrundtransparenz-ausschalten)
    - [Syntaxfarben in Fish](#syntaxfarben-in-fish)
  - [6. Eigener Starship-Prompt](#starship)
    - [Die Konfiguration](#die-konfiguration)
    - [Was die einzelnen Teile anzeigen](#was-die-einzelnen-teile-anzeigen)
  - [7. Node.js und npm aus nvm](#nvm)
  - [8. Fish in VS Code](#vscode)
  - [9. Syntaxhervorhebung in nano](#nano)
  - [10. Fish-Grundlagen](#grundlagen)
  - [11. Zurück zu Bash wechseln](#zurueck-zu-bash)
  - [Zusammenfassung](#zusammenfassung)
  - [Weiterführende Links](#weiterführende-links)

## 1. Fish und Zusatztools installieren {#installieren}

```bash
sudo apt update
sudo apt install fish eza bat fzf
```

| Paket  | Zweck |
|--------|-------|
| `fish` | Die Shell selbst |
| `eza`  | Moderner Ersatz für `ls` mit Farben und Icons |
| `bat`  | `cat` mit Syntaxhervorhebung (unter Debian heißt der Befehl `batcat`) |
| `fzf`  | Fuzzy-Suche im Verlauf und nach Dateien |

## 2. Fish als Standard-Shell festlegen {#standard-shell}

```bash
chsh -s /usr/bin/fish
```

Melde dich danach ab und wieder an, damit die Änderung wirksam wird.

:::warning Konsole kann das überschreiben
Öffne **Einstellungen → Aktuelles Profil bearbeiten → Allgemein → Befehl**. Steht dort `/bin/bash`, ändere es in `/usr/bin/fish`, sonst startet Konsole weiterhin Bash.
:::

:::note
Skripte, die mit `#!/bin/bash` beginnen, laufen weiterhin in Bash. Die Änderung der Login-Shell betrifft sie nicht.
:::

## 3. Fish-Konfiguration anlegen {#konfiguration}

CachyOS liefert seine Fish-Konfiguration im Paket `cachyos-fish-config` aus. Die folgende Datei übernimmt die nützlichsten Teile davon. Außerdem lädt sie Node.js aus nvm ([Abschnitt 7](#nvm)) und den Starship-Prompt ([Abschnitt 6](#starship)). Beide Teile werden automatisch übersprungen, solange diese Tools nicht installiert sind.

```fish title="~/.config/fish/config.fish"
# Begrüßung: fastfetch beim Öffnen eines Terminals anzeigen (wie bei CachyOS)
function fish_greeting
    fastfetch
end

# Besseres ls / cat
alias ls 'eza -al --color=always --group-directories-first --icons'
alias la 'eza -a --color=always --group-directories-first --icons'
alias ll 'eza -l --color=always --group-directories-first --icons'
alias lt 'eza -aT --color=always --group-directories-first --icons'
alias cat 'batcat --style=plain --paging=never'

# Praktische Kurzbefehle
alias update 'sudo apt update && sudo apt full-upgrade'
alias grep 'grep --color=auto'
alias .. 'cd ..'
alias ... 'cd ../..'

# ~/.local/bin zum PATH hinzufügen
fish_add_path ~/.local/bin

# fzf-Tastenkürzel (Strg+R = Verlauf durchsuchen, Strg+T = Dateien suchen)
if type -q fzf
    fzf --fish | source
end

# nvm: neueste installierte Node-Version aus ~/.nvm verwenden
set -gx NVM_DIR ~/.nvm
set -l nvm_bins $NVM_DIR/versions/node/*/bin
if set -q nvm_bins[1]
    fish_add_path -g (printf '%s\n' $nvm_bins | sort -V | tail -n1)
end

# Starship-Prompt (muss am Ende stehen)
if type -q starship
    starship init fish | source
end
```

Um die neue Konfiguration zu laden, führe Folgendes aus:

```fish
exec fish
```

## 4. Hack Nerd Font installieren (für die Icons) {#nerd-font}

`eza --icons` und der Starship-Prompt brauchen eine Schriftart, die Icon-Glyphen enthält. Erscheinen die Icons als **Kästchen**, fehlen sie in deiner aktuellen Schrift. Nerd Fonts sind nicht in den Parrot-Paketquellen, daher installierst du die Schrift manuell für deinen Benutzer:

```fish
mkdir -p ~/.local/share/fonts/HackNerdFont
cd ~/.local/share/fonts/HackNerdFont
curl -LO https://github.com/ryanoasis/nerd-fonts/releases/latest/download/Hack.tar.xz
tar -xf Hack.tar.xz
rm Hack.tar.xz
fc-cache -fv
cd ~
```

Zum Prüfen der Installation führe Folgendes aus:

```fish
fc-list | grep -i "hack nerd"
```

Du solltest Dateien wie `HackNerdFontMono-Regular.ttf` sehen.

:::tip
`fc-cache` kann Warnungen wie `looped directory detected` oder `not cleaning unwritable cache directory` ausgeben. Diese sind harmlos.
:::

### Schrift in Konsole auswählen

1. Öffne **Einstellungen → Aktuelles Profil bearbeiten → Erscheinungsbild → Auswählen…**
2. Suche nach `Hack Nerd`, wähle **Hack Nerd Font Mono** und stelle die Größe auf **14**.
3. Klicke auf **OK** und dann auf **Anwenden**.

Nimm die **Mono**-Variante, damit jedes Icon genau eine Zeichenzelle belegt und die Spalten von `ls` sauber ausgerichtet bleiben.

:::warning Die Schrift erscheint nicht in der Liste?
Konsole liest die Schriftenliste nur beim Start ein. Schließe **alle** Konsole-Fenster oder führe `killall konsole` über KRunner (<kbd>Alt</kbd>+<kbd>Leertaste</kbd>) aus und starte Konsole dann neu.
:::

<details>
<summary>Alternative: Schrift direkt in der Profildatei setzen</summary>

Liste deine Profile auf:

```fish
ls ~/.local/share/konsole/
```

Bearbeite die `.profile`-Datei, die du verwendest (zum Beispiel `nano ~/.local/share/konsole/Profile\ 1.profile`), und füge im Abschnitt `[Appearance]` diese Zeile ein oder ersetze sie:

```ini
[Appearance]
Font=Hack Nerd Font Mono,14,-1,5,400,0,0,0,0,0,0,0,0,0,0,1
```

Starte Konsole danach neu. Ist der Ordner leer, verwendest du das eingebaute Standardprofil von Konsole. Lege dann unter **Einstellungen → Profile verwalten → Neu** ein eigenes Profil an, setze es als Standard und bearbeite anschließend dessen Datei.

</details>

## 5. Konsole-Farbschema ändern {#farbschema}

Mit dem Standardschema **Green on Black** ist jeder normale Text grün, sodass die Syntaxhervorhebung von Fish kaum auffällt.

1. Öffne **Einstellungen → Aktuelles Profil bearbeiten → Erscheinungsbild**.
2. Klicke auf **Neue holen…**, suche nach **KDE-Story** und installiere es.
3. Wähle **KDE-Story** aus und klicke auf **Anwenden**.

:::tip Alternativen
**Breeze** ist eingebaut und neutral. **Dracula** (ebenfalls über *Neue holen…* erhältlich) passt gut zu lila und pinken Desktop-Themes.
:::

### Hintergrundtransparenz ausschalten

1. Klicke bei ausgewähltem Farbschema auf **Bearbeiten…**.
2. Stelle **Hintergrundtransparenz** auf **0 %** und deaktiviere **Hintergrund verwischen**.
3. Klicke auf **OK** und dann auf **Anwenden**.

Ist das Fenster danach immer noch durchsichtig, kommt die Transparenz von KDE selbst:

- **Systemeinstellungen → Fensterverwaltung → Arbeitsflächen-Effekte**: Deaktiviere **Durchsichtigkeit** oder stelle alle Regler auf deckend.
- **Systemeinstellungen → Fensterverwaltung → Fensterregeln**: Entferne Konsole-Regeln mit **Deckkraft (aktiv)** oder **Deckkraft (inaktiv)**, oder setze beide auf 100 %.

### Syntaxfarben in Fish

```fish
fish_config
```

Damit öffnet sich im Browser eine Seite, auf der du Farbthemen von Fish für Befehle, Argumente und Fehler ansehen und mit einem Klick übernehmen kannst. Wähle ein Thema, das zu KDE-Story passt. Im Terminal speicherst du es mit `fish_config theme save "Name des Themas"` dauerhaft.

## 6. Eigener Starship-Prompt {#starship}

[Starship](https://starship.rs) ist ein schneller, anpassbarer Prompt. Installiere ihn:

```fish
curl -sS https://starship.rs/install.sh | sh
```

Die `config.fish` aus [Abschnitt 3](#konfiguration) lädt Starship automatisch. Führe `exec fish` aus, um ihn zu aktivieren.

:::warning Prompts aus fish_config greifen nicht mehr
Sobald Starship aktiv ist, ersetzt er den Prompt, den du in `fish_config` auswählst. Dort gespeicherte Prompts haben keine Wirkung. Starship wird nur über `~/.config/starship.toml` konfiguriert. Das **Farbthema** aus `fish_config` funktioniert weiterhin.
:::

### Die Konfiguration

```toml title="~/.config/starship.toml"
# ┌──[15:03:54] gorden@idea:~/Projects/docusaurus
# ├── docusaurus on  docs-structure [✘2!1?2] via  v26.14.0
# └── took 8s ❯❯❯

add_newline = true

format = """
┌──$time$username@$hostname:$directory\
${custom.repo}$git_branch$git_commit$git_status$git_state\
$package$nodejs$python$rust$golang$docker_context
└── $cmd_duration$jobs$battery$character"""

[directory]
truncation_length = 0
truncate_to_repo = false
format = '[$path]($style)[$read_only]($read_only_style) '
style = "bold blue"

[time]
disabled = false
time_format = "%T"
format = '[\[$time\]]($style) '
style = "bold white"

[username]
show_always = true
format = '[$user]($style)'
style_user = "bold green"
style_root = "bold red"

[hostname]
ssh_only = false
format = '[$hostname]($style)'
style = "bold green"

# Name des Repositorys, beginnt die Git-Zeile
[custom.repo]
when = true
require_repo = true
shell = ["bash", "--noprofile", "--norc"]
command = 'basename "$(git rev-parse --show-toplevel)"'
format = "\n├── [$output]($style) on "
style = "bold cyan"

[git_branch]
symbol = " "
format = '[$symbol$branch]($style) '
style = "bold purple"

[git_status]
format = '([\[$all_status$ahead_behind\]]($style) )'
style = "bold red"
deleted = "✘${count}"
modified = "!${count}"
untracked = "?${count}"
staged = "+${count}"
renamed = "»${count}"
conflicted = "=${count}"
stashed = "\\$${count}"
ahead = "⇡${count}"
behind = "⇣${count}"
diverged = "⇕⇡${ahead_count}⇣${behind_count}"

[git_state]
format = '[\($state( $progress_current/$progress_total)\)]($style) '
style = "bold yellow"

[nodejs]
format = 'via [$symbol($version )]($style)'
style = "bold green"

# Feuerverlauf: hell → dunkelorange, nach einem Fehler hell → dunkelrot
[character]
success_symbol = "[❯](bold #ffb347)[❯](bold #ff8c00)[❯](bold #e65100)"
error_symbol = "[❯](bold #ff6b6b)[❯](bold #e53935)[❯](bold #b71c1c)"
```

Speichere die Datei und führe dann `exec fish` aus.

### Was die einzelnen Teile anzeigen

| Teil | Wann sichtbar | Beispiel |
|------|---------------|----------|
| Uhrzeit, Benutzer, Host, Pfad | Immer; dein Home-Ordner wird zu `~` abgekürzt | `┌──[15:03:54] gorden@idea:~/Projects/docusaurus` |
| Name des Repositorys | Nur in einem Git-Repository; beginnt die zweite Zeile | `├── docusaurus on` |
| Branch | In einem Git-Repository | ` docs-structure` |
| Git-Status | Bei Änderungen (`✘` gelöscht, `!` geändert, `?` nicht verfolgt, `+` vorgemerkt, `⇡`/`⇣` vor/hinter dem Remote) | `[✘2!1?2]` |
| Git-Zustand | Während eines Rebase, Merge oder Cherry-Pick | `(REBASING 2/5)` |
| Losgelöster Commit | Nach `git checkout <hash>` | `(a1b2c3d)` |
| Paket / Sprachen | In Projekten mit `package.json`, `Cargo.toml`, `.py`-Dateien usw. | `via  v26.14.0` |
| Befehlsdauer | Nach Befehlen, die länger als 2 Sekunden gedauert haben | `took 8s` |
| Hintergrundjobs | Wenn Jobs im Hintergrund laufen | `✦1` |
| Akku | Bei 10 % Akkustand oder weniger | `󰂃 8%` |
| `❯❯❯` | Immer: **oranger Feuerverlauf** nach Erfolg, **roter Verlauf** nach einem Fehler | `❯❯❯` |

Außerhalb eines Git-Repositorys entfällt die mittlere Zeile, und der Prompt hat nur zwei Zeilen.

:::tip Anpassen
- **Vollständigen Home-Pfad anzeigen:** Füge unter `[directory]` die Zeile `home_symbol = "/home/<benutzer>"` hinzu.
- **Weitere Sprachen:** Füge Module wie `$java` oder `$kubernetes` in die zweite Zeile von `format` ein.
- **Orange unabhängig vom Farbschema:** Setze unter `[git_status]` den Wert `style = "bold #ff8700"`. Starships Standard `bold red` erscheint in KDE-Story orange.
- **Exit-Code als Zahl:** Füge `$status` vor `$character` ein und lege einen Abschnitt `[status]` mit `disabled = false` an.
- **Verlauf ändern:** Jedes `❯` in `[character]` hat eine eigene Hex-Farbe. Für eine gelblichere Spitze setzt du die erste zum Beispiel auf `#ffd54f`. Für eine einzige Farbe verwendest du `"[❯❯❯](bold green)"`.
:::

:::warning Escapen in Format-Strings
In Starship-Format-Strings kann ein Backslash nur `[`, `]`, `(`, `)`, `$` und `\` escapen. `\{` führt zum Fehler `expected escaped_char`. Geschweifte Klammern müssen nicht escaped werden.
:::

## 7. Node.js und npm aus nvm {#nvm}

**Symptom:** `npm` funktioniert in Bash, aber Fish meldet `fish: Unknown command: npm`, und der Prompt zeigt eine ältere Node-Version (zum Beispiel `v20.19.2`).

**Ursache:** nvm wird über Zeilen in `~/.bashrc` geladen, die Fish nicht liest. In Fish wird nur Debians `/usr/bin/node` gefunden, und Debian liefert npm als separates Paket.

Zum Prüfen führe Folgendes aus:

```fish
grep -n nvm ~/.bashrc
which -a node
ls ~/.nvm/versions/node/
```

**Lösung:** Der nvm-Block in der `config.fish` aus [Abschnitt 3](#konfiguration) setzt die neueste Node-Version aus `~/.nvm` an den Anfang des PATH. Prüfe danach:

```fish
which node npm      # → ~/.nvm/versions/node/v…/bin/…
node -v && npm -v
```

Auch der Starship-Prompt zeigt jetzt die nvm-Version an.

<details>
<summary>Optional: den Befehl <code>nvm</code> in Fish nutzen</summary>

Um `nvm install`, `nvm use` usw. direkt in Fish auszuführen, installiere den Plugin-Manager Fisher und zwei Plugins:

```fish
curl -sL https://raw.githubusercontent.com/jorgebucaran/fisher/main/functions/fisher.fish | source && fisher install jorgebucaran/fisher
fisher install edc/bass FabioAntunes/fish-nvm
```

Ohne sie kannst du nvm weiterhin über Bash ausführen: `bash -ic 'nvm install 24'`.

</details>

:::note Ohne nvm
Wenn du nvm nicht nutzt, installiere stattdessen Debians npm: `sudo apt install npm`.
:::

## 8. Fish in VS Code {#vscode}

Öffne **Strg+Umschalt+P → Preferences: Open User Settings (JSON)** und füge Folgendes hinzu:

```json title="settings.json"
"terminal.integrated.profiles.linux": {
    "fish": {
        "path": "/usr/bin/fish"
    }
},
"terminal.integrated.defaultProfile.linux": "fish",
"terminal.integrated.fontFamily": "'Hack Nerd Font Mono'"
```

Schließe alle offenen Terminals in VS Code und öffne mit <kbd>Strg</kbd>+<kbd>`</kbd> ein neues. Es startet jetzt Fish mit dem Starship-Prompt, und dank der Nerd Font werden die Icons korrekt angezeigt.

<details>
<summary>VS Code als Flatpak installiert?</summary>

Ein Flatpak-VS-Code führt sein Terminal in einer Sandbox aus, die `/usr/bin/fish` nicht sieht. Verwende stattdessen dieses Profil, um Fish auf dem Hostsystem zu starten:

```json title="settings.json"
"terminal.integrated.profiles.linux": {
    "fish": {
        "path": "/usr/bin/flatpak-spawn",
        "args": ["--host", "--env=TERM=xterm-256color", "fish"]
    }
},
"terminal.integrated.defaultProfile.linux": "fish"
```

Ob VS Code ein Flatpak ist, prüfst du mit `flatpak list | grep -i code`.

</details>

## 9. Syntaxhervorhebung in nano {#nano}

nano bringt bereits Syntaxdefinitionen für viele Sprachen mit. Du musst sie nur in `~/.nanorc` einschalten:

```ini title="~/.nanorc"
# Syntaxhervorhebung für alle mitgelieferten Sprachen
include "/usr/share/nano/*.nanorc"
include "/usr/share/nano/extra/*.nanorc"

# Komfortfunktionen
set linenumbers
set mouse
set autoindent
set tabsize 4
set softwrap
set constantshow
```

| Option | Wirkung |
|--------|---------|
| `include …` | Farben für `.toml`, `.sh`, `.py`, `.md`, `.json` und mehr |
| `linenumbers` | Zeilennummern am linken Rand |
| `mouse` | Cursor per Klick setzen, mit dem Mausrad scrollen |
| `autoindent` | Neue Zeilen übernehmen die Einrückung der vorherigen Zeile |
| `tabsize 4` | Tabs sind 4 Spalten breit |
| `softwrap` | Lange Zeilen werden auf dem Bildschirm umbrochen statt abgeschnitten |
| `constantshow` | Zeigt die Cursorposition ständig in der Statusleiste an |

:::tip Hervorhebung mit sudo
`sudo nano` verwendet die Konfiguration von root. Für dieselbe Hervorhebung dort kopierst du die Datei:

```fish
sudo cp ~/.nanorc /root/.nanorc
```
:::

:::note
Meldet nano einen Fehler bei der zweiten `include`-Zeile, hat deine nano-Version keinen `extra`-Ordner. Lösche diese Zeile.
:::

## 10. Fish-Grundlagen {#grundlagen}

| Aktion | Tastenkürzel / Befehl |
|--------|-----------------------|
| Ganzen Autovorschlag übernehmen | <kbd>→</kbd> oder <kbd>Strg</kbd>+<kbd>F</kbd> |
| Ein Wort des Vorschlags übernehmen | <kbd>Alt</kbd>+<kbd>→</kbd> |
| Verlauf per Fuzzy-Suche durchsuchen | <kbd>Strg</kbd>+<kbd>R</kbd> |
| Dateien per Fuzzy-Suche finden | <kbd>Strg</kbd>+<kbd>T</kbd> |
| Vervollständigungen aus Manpages neu erzeugen | `fish_update_completions` |

:::warning Fish ist nicht Bash
Fish ist **nicht POSIX-kompatibel**. Manches funktioniert anders:

- `set -gx VAR wert` statt `export VAR=wert`
- Fish liest `~/.bashrc` nicht; deine Konfiguration gehört in `~/.config/fish/config.fish` (eine Folge davon siehst du in [Abschnitt 7](#nvm))
- Bash-Heredocs (`cat << EOF`) funktionieren nicht. Nutze `nano` oder starte für einzelne Schnipsel kurz `bash`
- `&&` und `||` funktionieren wie in Bash, zum Beispiel `npm run build && npm run serve`
:::

## 11. Zurück zu Bash wechseln {#zurueck-zu-bash}

```bash
chsh -s /bin/bash
```

Stelle auch den Befehl im Konsole-Profil wieder auf `/bin/bash` zurück.

---

## Zusammenfassung {#zusammenfassung}

| Schritt | Ergebnis |
|---------|----------|
| `apt install fish eza bat fzf` | Shell und Tools installiert |
| `chsh -s /usr/bin/fish` und Befehl im Konsole-Profil | Fish ist die Standard-Shell |
| `~/.config/fish/config.fish` | fastfetch-Begrüßung, Aliase, fzf, nvm, Starship |
| Hack Nerd Font Mono | Icons werden korrekt angezeigt |
| KDE-Story, 0 % Transparenz | Gut lesbares, deckendes Terminal |
| `fish_config` | Passende Syntaxfarben |
| Starship und `~/.config/starship.toml` | Mehrzeiliger Prompt mit Git- und Node.js-Infos |
| nvm im PATH | `node`, `npm` und `npx` funktionieren in Fish |
| VS Code `settings.json` | Fish und Nerd Font im VS-Code-Terminal |
| `~/.nanorc` | Syntaxhervorhebung und Komfortfunktionen in nano |

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [fish-Dokumentation](https://fishshell.com/docs/current/)
- [fish-Tutorial](https://fishshell.com/docs/current/tutorial.html)
- [Starship: Konfiguration](https://starship.rs/config/)
- [Nerd Fonts](https://www.nerdfonts.com/)
- [nvm: Node Version Manager](https://github.com/nvm-sh/nvm)
