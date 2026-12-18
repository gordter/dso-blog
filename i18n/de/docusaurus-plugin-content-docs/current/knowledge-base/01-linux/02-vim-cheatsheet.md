---
title: "Vim-Spickzettel"
sidebar_label: "Vim-Spickzettel"
sidebar_class_name: sidebar-icon sidebar-icon--vim
description: "Die Vim-Befehle, die du unter Linux brauchst: Modi, Speichern und Beenden, Bewegen, Bearbeiten mit Operatoren und Textobjekten, Suchen und Ersetzen, Register, Makros, Fenster und eine minimale vimrc."
tags:
  - linux
  - vim
  - editor
  - cli
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="vim-spickzettel" />

# Vim-Spickzettel

Die Vim-Befehle, die du unter Linux täglich brauchst, von der ersten Sitzung bis zu Operatoren, Textobjekten und Makros.

:::info[Version]

Geschrieben für **Vim 9**. Distributionen liefern oft eine ältere Unterversion aus; deine Version zeigt `vim --version`. Alles hier funktioniert auch in Neovim.

:::

:::tip[So funktionieren Vim-Befehle]

Die meisten Befehle folgen dem Muster **[Anzahl] Operator Bewegung**: `d` (löschen) + `w` (Wort) = `dw`, und `3dw` löscht drei Wörter. Lerne ein paar Operatoren und Bewegungen, dann kannst du sie frei kombinieren.

:::

## Inhaltsverzeichnis

- [Vim-Spickzettel](#vim-spickzettel)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Installieren und starten](#installieren-und-starten)
  - [Modi](#modi)
  - [Speichern und beenden](#speichern-und-beenden)
  - [Den Cursor bewegen](#den-cursor-bewegen)
  - [Text einfügen](#text-einfügen)
  - [Bearbeiten](#bearbeiten)
    - [Operatoren](#operatoren)
    - [Textobjekte](#textobjekte)
    - [Schnelle Änderungen](#schnelle-änderungen)
  - [Visual-Modus](#visual-modus)
  - [Suchen und ersetzen](#suchen-und-ersetzen)
  - [Register und Zwischenablage](#register-und-zwischenablage)
  - [Makros und Marken](#makros-und-marken)
  - [Dateien, Buffer, Fenster, Tabs](#dateien-buffer-fenster-tabs)
  - [Nützliche Befehle](#nützliche-befehle)
  - [Eine minimale vimrc](#eine-minimale-vimrc)
  - [Vim als Standard-Editor](#vim-als-standard-editor)
  - [Häufige Einsteigerprobleme](#häufige-einsteigerprobleme)
  - [Weiterführende Links](#weiterführende-links)

## Installieren und starten

```bash
sudo apt install vim          # Debian, Ubuntu, Parrot OS
vim datei.txt                 # Datei öffnen (wird beim ersten Speichern angelegt)
vim +42 datei.txt             # in Zeile 42 öffnen
vim -O a.txt b.txt            # zwei Dateien nebeneinander öffnen
sudo vim /etc/hosts           # Systemdatei bearbeiten
vimtutor                      # 30-minütiges interaktives Tutorial
```

## Modi

| Modus | Wechseln mit | Was du dort machst |
| --- | --- | --- |
| **Normal** | `Esc` (oder `Strg+[`) | Bewegen, löschen, kopieren, einfügen: der Standardmodus |
| **Insert** | `i`, `a`, `o`, … | Text tippen |
| **Visual** | `v`, `V`, `Strg+v` | Text markieren, dann einen Operator anwenden |
| **Kommandozeile** | `:` | Befehle wie `:w` oder `:%s/a/b/g` ausführen |
| **Replace** | `R` | Text Zeichen für Zeichen überschreiben |

Im Zweifel `Esc` (zweimal) drücken, um zurück in den Normal-Modus zu kommen.

## Speichern und beenden

| Befehl | Wirkung |
| --- | --- |
| `:w` | Speichern |
| `:w neuername.txt` | Speichern unter |
| `:q` | Beenden (klappt nicht bei ungespeicherten Änderungen) |
| `:wq` / `:x` / `ZZ` | Speichern und beenden (`:x` und `ZZ` schreiben nur bei Änderungen) |
| `:q!` / `ZQ` | Beenden und Änderungen verwerfen |
| `:wa` / `:qa` / `:wqa` | Alle Dateien speichern / beenden / speichern und beenden |
| `:e!` | Datei neu laden, Änderungen verwerfen |

## Den Cursor bewegen

| Tasten | Bewegt zu |
| --- | --- |
| `h` `j` `k` `l` | Links, unten, oben, rechts |
| `w` / `b` / `e` | Nächster Wortanfang / vorheriger Wortanfang / Wortende |
| `W` / `B` / `E` | Dasselbe, aber Wörter sind nur durch Leerzeichen getrennt (`foo.bar` ist ein Wort) |
| `0` / `^` / `$` | Zeilenanfang / erstes Zeichen außer Leerraum / Zeilenende |
| `gg` / `G` / `42G` | Erste Zeile / letzte Zeile / Zeile 42 (auch `:42`) |
| `fx` / `tx` | Nächstes Zeichen `x` in der Zeile / direkt davor (`x` = beliebiges Zeichen); `;` wiederholt, `,` geht zurück |
| `%` | Passende Klammer `( )`, `[ ]`, `{ }` |
| `{` / `}` | Vorheriger / nächster Absatz (Leerzeile) |
| `Strg+d` / `Strg+u` | Eine halbe Seite nach unten / oben |
| `Strg+f` / `Strg+b` | Eine ganze Seite nach unten / oben |
| `H` / `M` / `L` | Oben / Mitte / unten im Bildschirm |
| `zz` / `zt` / `zb` | Scrollen, sodass die Cursorzeile in der Mitte / oben / unten steht |
| `Strg+o` / `Strg+i` | Zurück / vor in der Sprung-Historie |

## Text einfügen

| Tasten | Beginnt das Einfügen |
| --- | --- |
| `i` / `a` | Vor / nach dem Cursor |
| `I` / `A` | Am Anfang / Ende der Zeile |
| `o` / `O` | In einer neuen Zeile darunter / darüber |
| `s` / `S` | Nach dem Löschen des Zeichens / der ganzen Zeile |
| `C` | Nach dem Löschen bis zum Zeilenende |
| `Strg+w` / `Strg+u` | (im Insert-Modus) Wort / alles vor dem Cursor löschen |
| `Strg+n` / `Strg+p` | (im Insert-Modus) Wort aus den geöffneten Dateien vervollständigen |

## Bearbeiten

### Operatoren

| Operator | Aktion | Beispiel |
| --- | --- | --- |
| `d` | Löschen (und kopieren) | `dw`, `d$`, `dG` |
| `c` | Ändern: löschen und Einfügen beginnen | `cw`, `c$` |
| `y` | Yank (kopieren) | `yw`, `y$` |
| `>` / `<` | Einrücken / ausrücken | `>}` rückt den Absatz ein |
| `=` | Automatisch einrücken | `gg=G` rückt die ganze Datei neu ein |
| `gu` / `gU` / `g~` | Klein / groß / Groß-/Kleinschreibung umkehren | `gUiw` |

Zweimal gedrückt wirkt der Operator auf die ganze Zeile: `dd`, `cc`, `yy`, `>>`, `==`. Eine Anzahl wiederholt ihn: `3dd` löscht drei Zeilen.

### Textobjekte

Textobjekte wählen einen Block um den Cursor aus, egal wo der Cursor darin steht. Du nutzt sie nach einem Operator oder im Visual-Modus. `i` steht für „inner“ (ohne Umrandung), `a` für „a“ (mit Umrandung).

| Objekt | Wählt aus | Beispiel |
| --- | --- | --- |
| `iw` / `aw` | Wort / Wort mit folgendem Leerzeichen | `ciw`: Wort ersetzen |
| `is` / `ip` | Satz / Absatz | `dap`: Absatz löschen |
| `i"` / `a"` | Innerhalb / einschließlich doppelter Anführungszeichen (auch `'` und `` ` ``) | `ci"`: String ersetzen |
| `i(` / `a(` | Innerhalb / einschließlich runder Klammern (auch `[`, `{`, `<`) | `di(`: Argumente leeren |
| `it` / `at` | Innerhalb / einschließlich eines HTML- oder XML-Tags | `cit`: Tag-Inhalt ersetzen |

### Schnelle Änderungen

| Tasten | Wirkung |
| --- | --- |
| `x` / `X` | Zeichen unter / vor dem Cursor löschen |
| `rx` | Zeichen unter dem Cursor durch `x` ersetzen |
| `J` | Nächste Zeile an diese anhängen |
| `p` / `P` | Nach / vor dem Cursor einfügen (Zeilen: darunter / darüber) |
| `u` / `Strg+r` | Rückgängig / wiederherstellen |
| `.` | Letzte Änderung wiederholen |
| `~` | Groß-/Kleinschreibung des Zeichens umkehren |
| `Strg+a` / `Strg+x` | Zahl unter dem Cursor erhöhen / verringern |
| `ddp` / `ddkP` | Zeile nach unten / oben verschieben |
| `xp` | Zwei Zeichen vertauschen |

## Visual-Modus

| Tasten | Markiert |
| --- | --- |
| `v` | Zeichen |
| `V` | Ganze Zeilen |
| `Strg+v` | Einen rechteckigen Block (Spalten) |
| `gv` | Die letzte Markierung erneut |
| `o` | Zum anderen Ende der Markierung springen |

Danach einen Operator anwenden: `d`, `c`, `y`, `>`, `<`, `=`, `gU` oder `:` für einen Befehl auf den markierten Zeilen.

**Mehrere Zeilen gleichzeitig bearbeiten**: mit `Strg+v` eine Spalte markieren, `I` (davor einfügen) oder `A` (dahinter anhängen) drücken, Text tippen und `Esc` drücken. Vim ergänzt ihn in jeder markierten Zeile.

## Suchen und ersetzen

| Befehl | Wirkung |
| --- | --- |
| `/text` / `?text` | Vorwärts / rückwärts suchen |
| `n` / `N` | Nächster / vorheriger Treffer |
| `*` / `#` | Wort unter dem Cursor vorwärts / rückwärts suchen |
| `:noh` | Suchhervorhebung entfernen |
| `:s/alt/neu/` | Ersten Treffer in der aktuellen Zeile ersetzen |
| `:s/alt/neu/g` | Alle Treffer in der aktuellen Zeile ersetzen |
| `:%s/alt/neu/g` | In der ganzen Datei ersetzen |
| `:%s/alt/neu/gc` | In der ganzen Datei ersetzen, jeden Treffer bestätigen |
| `:5,20s/alt/neu/g` | In den Zeilen 5 bis 20 ersetzen |
| `:%s/\<alt\>/neu/g` | Nur ganze Wörter ersetzen |
| `:g/muster/d` | Alle passenden Zeilen löschen |
| `:v/muster/d` | Alle nicht passenden Zeilen löschen |

Die Suche beachtet standardmäßig Groß- und Kleinschreibung; `\c` im Muster schaltet das ab (`/hallo\c`). Das Muster ist ein regulärer Ausdruck, Sonderzeichen wie `.` und `/` also mit `\` maskieren.

## Register und Zwischenablage

Jedes Löschen und Kopieren landet in einem **Register**. Ohne Namen nutzt Vim das unbenannte Register `"`.

| Befehl | Wirkung |
| --- | --- |
| `"ayy` / `"ap` | Zeile in Register `a` kopieren / daraus einfügen |
| `"0p` | Das zuletzt **Kopierte** einfügen, auch nach einem Löschen |
| `"+y` / `"+p` | In die System-Zwischenablage kopieren / daraus einfügen |
| `:reg` | Alle Register anzeigen |
| `Strg+r a` | (im Insert-Modus) Register `a` einfügen |

Die System-Zwischenablage funktioniert nur, wenn Vim mit Clipboard-Unterstützung gebaut ist: `vim --version | grep clipboard` muss `+clipboard` zeigen. Auf Debian-basierten Systemen liefert `sudo apt install vim-gtk3` so eine Version (sie läuft auch im Terminal). Ohne sie mit der Maus markieren und im Terminal mit `Strg+Umschalt+v` einfügen.

## Makros und Marken

| Befehl | Wirkung |
| --- | --- |
| `qa` … `q` | Makro in Register `a` aufnehmen |
| `@a` | Makro `a` abspielen |
| `@@` | Letztes Makro erneut abspielen |
| `10@a` | Makro `a` zehnmal abspielen |
| `ma` | Marke `a` am Cursor setzen |
| `` `a `` / `'a` | Zu Marke `a` / zu ihrer Zeile springen |
| ``` `` ``` | Zurück an die Stelle vor dem letzten Sprung |
| `` `. `` | Zur letzten Änderung springen |

Ein gutes Makro beginnt an einer festen Position (zum Beispiel `0`) und endet dort, wo der nächste Durchlauf starten soll (zum Beispiel `j`).

## Dateien, Buffer, Fenster, Tabs

| Befehl | Wirkung |
| --- | --- |
| `:e datei` | Datei öffnen |
| `:ls` | Offene Dateien (Buffer) auflisten |
| `:bn` / `:bp` / `:b2` | Nächster / vorheriger / Buffer Nummer 2 |
| `:bd` | Buffer schließen |
| `:sp datei` / `:vs datei` | Horizontal / vertikal teilen |
| `Strg+w` `h` `j` `k` `l` | Zum Fenster links / unten / oben / rechts wechseln |
| `Strg+w w` | Nächstes Fenster |
| `Strg+w =` | Alle Fenster gleich groß machen |
| `Strg+w q` | Fenster schließen |
| `:tabnew datei` | Datei in einem neuen Tab öffnen |
| `gt` / `gT` | Nächster / vorheriger Tab |
| `:Ex` | Dateibrowser im aktuellen Fenster |

## Nützliche Befehle

| Befehl | Wirkung |
| --- | --- |
| `:set number` / `:set relativenumber` | Zeilennummern / relative Zeilennummern |
| `:set nonumber` | Option ausschalten (`no` + Name) |
| `:set list` | Tabs und Zeilenenden anzeigen |
| `:sort` / `:sort u` | Zeilen sortieren / sortieren und Duplikate entfernen |
| `:!ls` | Shell-Befehl ausführen |
| `:r datei` / `:r !date` | Datei / Ausgabe eines Befehls einfügen |
| `:w !sudo tee %` | Eine ohne `sudo` geöffnete Datei trotzdem speichern |
| `:help w` | Hilfe zu einem Befehl; `Strg+]` folgt einem Link, `:q` schließt die Hilfe |

## Eine minimale vimrc

Vim liest seine Konfiguration aus `~/.vimrc`. Seit Vim 9.2 funktioniert auch `~/.config/vim/vimrc`.

```vim title="~/.vimrc"
" Sinnvolle Voreinstellungen, die Vim mitbringt
source $VIMRUNTIME/defaults.vim

syntax on                 " Syntaxhervorhebung
filetype plugin indent on " Dateityp-Erkennung, Plugins und Einrückung

set number                " Zeilennummern
set relativenumber        " Abstand zur Cursorzeile
set expandtab             " Leerzeichen statt Tabs
set tabstop=4             " ein Tab wird als 4 Leerzeichen angezeigt
set shiftwidth=4          " um 4 Leerzeichen einrücken
set ignorecase smartcase  " Suche ignoriert Groß-/Kleinschreibung, außer bei Großbuchstaben
set incsearch hlsearch    " beim Tippen suchen, Treffer hervorheben
set clipboard=unnamedplus " System-Zwischenablage nutzen (braucht +clipboard)
set mouse=a               " Mausunterstützung in allen Modi
```

## Vim als Standard-Editor

Viele Werkzeuge (`git commit`, `crontab -e`, `sudoedit`, `visudo`) öffnen den Editor aus der Variable `EDITOR`.

```bash
# bash / zsh: in ~/.bashrc oder ~/.zshrc eintragen
export EDITOR=vim VISUAL=vim

# fish: einmal setzen, bleibt über Sitzungen erhalten
set -Ux EDITOR vim
set -Ux VISUAL vim

# systemweiter Standard für den Befehl "editor"
sudo update-alternatives --config editor

# nur für Git
git config --global core.editor vim
```

## Häufige Einsteigerprobleme

| Problem | Lösung |
| --- | --- |
| Tippen bewirkt seltsame Dinge | Du bist im Normal-Modus: `i` zum Einfügen, `Esc` zum Beenden |
| Vim lässt sich nicht beenden | `Esc`, dann `:q!` (verwerfen) oder `:wq` (speichern) |
| `E37: No write since last change` | Mit `:w` speichern oder mit `:q!` ohne Speichern beenden |
| `E45: 'readonly' option is set` / `E212: Can't open file for writing` | Keine Schreibrechte: `:w !sudo tee %` oder mit `sudo vim` neu öffnen |
| `recording @q` in der Statuszeile | Du hast `q` + einen Buchstaben gedrückt; nochmal `q` beendet die Aufnahme |
| Ein seltsames Fenster mit alten Befehlen | Du hast mit `q:` die Befehlshistorie geöffnet; mit `:q` schließen |
| Terminal friert ein | `Strg+s` hat die Terminalausgabe angehalten; `Strg+q` setzt sie fort |
| `Swap file ".datei.swp" already exists` | Ein anderes Vim hat die Datei offen, oder Vim ist abgestürzt: `r` stellt wieder her, `e` bearbeitet trotzdem, `d` löscht die Swap-Datei |
| Eingefügter Code bekommt zusätzliche Einrückung | Alte Vim-Versionen ohne Bracketed Paste: vor dem Einfügen `:set paste`, danach `:set nopaste` |

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Fish-Shell unter Parrot OS 7](./01-fish-shell-parrot-os.md#nano): die einfachere Alternative nano, mit Syntaxhervorhebung
- [Vim-Dokumentation](https://www.vim.org/docs.php)
- [Vim-Hilfe online](https://vimhelp.org/)
- [Vim-Kurzreferenz (`:help quickref`)](https://vimhelp.org/quickref.txt.html)
- [Release Notes zu Vim 9.2](https://www.vim.org/vim-9.2-released.php)
- [Open Vim: interaktives Tutorial im Browser](https://www.openvim.com/)
