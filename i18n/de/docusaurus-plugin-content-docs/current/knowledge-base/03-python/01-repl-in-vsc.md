---
sidebar_class_name: sidebar-icon sidebar-icon--vscode
sidebar_label: "Python + REPL in VSC"
tags:
  - python
  - vscode
  - vscodium
  - repl
  - ide
description: Python-Syntaxprüfung, IntelliSense und interaktive Code-Ausführung mit Shift+Enter in VSCodium, mit BasedPyright, IPython und Nifty Python REPL.
---

import Link from '@docusaurus/Link';

<Link id="python--repl-in-vsc" />

# Python + REPL in VSC

So bekommst du Python-Syntaxprüfung, IntelliSense und interaktive Codeausführung mit **Shift+Enter**.

Diese Anleitung behandelt zwei getrennte Komponenten:

- **BasedPyright** – Python-Language-Server, IntelliSense, Typprüfung und Diagnosen.
- **Nifty Python REPL + IPython** – Interaktive Ausführung von Python-Zeilen und -Auswahlen.

:::info

**REPL** = **R**ead–**E**val–**P**rint **L**oop (Lesen–Auswerten–Ausgeben-Schleife): eine interaktive Eingabe, die deinen Code liest, ausführt, das Ergebnis ausgibt und auf die nächste Eingabe wartet.

:::

## Inhaltsverzeichnis

- [Python + REPL in VSC](#python--repl-in-vsc)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Einrichtung](#einrichtung)
    - [1. Erweiterungen installieren](#1-erweiterungen-installieren)
    - [2. BasedPyright konfigurieren](#2-basedpyright-konfigurieren)
    - [3. IPython installieren](#3-ipython-installieren)
    - [4. Python-REPL konfigurieren](#4-python-repl-konfigurieren)
    - [5. Shift+Enter prüfen](#5-shiftenter-prüfen)
    - [6. Testen](#6-testen)
  - [Verwendung](#verwendung)
  - [Fehlerbehebung](#fehlerbehebung)
  - [Wichtig: VSCodium vs. VS Code](#wichtig-vscodium-vs-vs-code)
  - [Weiterführende Links](#weiterführende-links)

## Einrichtung

**Getestet mit:** Linux, VSCodium, Python 3.13.5 (`/bin/python`), IPython, BasedPyright, Nifty Python REPL.

### 1. Erweiterungen installieren

| Erweiterung | Zweck |
|---|---|
| BasedPyright | Language-Server, IntelliSense, Typprüfung |
| Nifty Python REPL: Send Code to Python & IPython | Schickt Code an eine interaktive Python-/IPython-Sitzung |

:::warning

BasedPyright bietet keine REPL. Es ersetzt nur die Language-Server-Funktionen, die sonst Pylance liefert.

Die Microsoft-Python-Erweiterung (`ms-python`) bringt die Native Python REPL mit, wird in VSCodium aber nicht offiziell unterstützt. Deinstalliere sie, um Konflikte bei Shift+Enter zu vermeiden.

:::

### 2. BasedPyright konfigurieren

Öffnen:

`Ctrl+Shift+P` → **Preferences: Open User Settings (JSON)**

Hinzufügen:

```json
{
    "basedpyright.importStrategy": "useBundled",
    "basedpyright.analysis.typeCheckingMode": "basic",
    "basedpyright.analysis.diagnosticMode": "openFilesOnly",
    "editor.renderValidationDecorations": "on"
}
```

- `importStrategy`: Verwendet den mitgelieferten Language-Server von BasedPyright, statt nach einem installierten Python-Paket zu suchen.
- `typeCheckingMode`: Aktiviert die grundlegende statische Typprüfung.
- `diagnosticMode`: Prüft die aktuell geöffneten Dateien.
- `renderValidationDecorations`: Aktiviert das Unterstreichen von Fehlern im Editor.

Nach dem Ändern der Einstellungen ausführen:

`Ctrl+Shift+P` → **Developer: Reload Window**

### 3. IPython installieren

```bash
sudo apt install ipython3
```

:::warning

Verwende dafür **nicht** die Standard-REPL von Python 3.13. Seit Python 3.13 behandelt die REPL geschickten Code als einen eingefügten Block und wartet auf ein zusätzliches **Enter**, bevor sie ihn ausführt:

```
>>> a = 42
... print(a)
...
```

Es passiert nichts, bis du selbst im Terminal Enter drückst. Enter automatisch per Tastenkombination zu senden (`runCommands` + `workbench.action.terminal.sendSequence`) ist unzuverlässig, weil es ankommen kann, bevor der Code eingefügt wurde. IPython führt eingefügte Blöcke direkt aus.

:::

### 4. Python-REPL konfigurieren

1. Einstellungen öffnen (`Ctrl+,`).
2. Nach `nifty` suchen.
3. Die REPL auf **IPython** stellen.
4. Alte REPL-Terminals schließen.

### 5. Shift+Enter prüfen

1. `Ctrl+K Ctrl+S` drücken, um die Tastenkombinationen zu öffnen.
2. Nach `shift+enter` suchen.
3. Sicherstellen, dass für Python-Dateien nur der Nifty-Befehl (`nifty.python-repl.send`) belegt ist.
4. Kollidierende Belegungen entfernen (z. B. Reste von `ms-python`).

:::tip

Um Tastenkombinationen als JSON zu bearbeiten, klicke oben rechts im Tastenkombinationen-Editor auf das Symbol **Open Keyboard Shortcuts (JSON)** oder öffne `~/.config/VSCodium/User/keybindings.json`. **Open Default Keyboard Shortcuts (JSON)** ist schreibgeschützt.

:::

### 6. Testen

`test.py` anlegen:

```python
a = 42
b = a
c = a
a = 10
b = c

print(a)
print(b)
print(c)
```

Alles markieren und **Shift+Enter** drücken. Erwartete Ausgabe:

```
In [2]: a = 42
   ...: b = a
   ...: c = a
   ...: a = 10
   ...: b = c
   ...:
   ...: print(a)
   ...: print(b)
   ...: print(c)
10
42
42
```

## Verwendung

| Aktion | Ergebnis |
|---|---|
| Shift+Enter in einer Zeile | Führt die aktuelle Zeile aus |
| Zeilen markieren + Shift+Enter | Führt die Auswahl aus |
| Weitere Anweisung ausführen | Verwendet die bestehende IPython-Sitzung |
| REPL-Terminal schließen | Sitzung wird zurückgesetzt; alle Variablen gehen verloren |

Variablen bleiben innerhalb derselben Sitzung zwischen den Ausführungen erhalten. Beispiel: zuerst

```python
name = "Hans"
```

dann:

```python
print(f"Hallo {name}!")
```

## Fehlerbehebung

| Problem | Ursache / Lösung |
|---|---|
| Code erscheint mit `...`, wird aber nicht ausgeführt | Statt IPython läuft die Standard-REPL von Python 3.13. Nifty auf IPython stellen (Schritt 4) und das alte Terminal schließen. |
| IPython startet nicht | Installation prüfen: `ipython3 --version`. |
| Keine Syntaxfehler oder kein IntelliSense | Prüfen, ob BasedPyright läuft. Ausgabe öffnen (`Ctrl+Shift+U`) und BasedPyright auswählen. |
| BasedPyright startet nicht | `basedpyright.importStrategy` auf `useBundled` setzen und das Fenster neu laden. |
| Fehler werden nicht unterstrichen | `editor.renderValidationDecorations` und die BasedPyright-Diagnosen prüfen. |
| Shift+Enter macht nichts oder etwas anderes | Tastenkombinationen öffnen (`Ctrl+K Ctrl+S`), nach `shift+enter` suchen, kollidierende Belegungen entfernen. |
| Tastenkombinationen-JSON ist schreibgeschützt | Du hast die *Default*-Tastenkombinationen geöffnet. Stattdessen das Symbol im Tastenkombinationen-Editor verwenden (siehe Schritt 5). |
| Einstellungen scheinen ignoriert zu werden | `Developer: Reload Window` ausführen; auf Überschreibungen in `.vscode/settings.json` des Arbeitsbereichs prüfen. |
| Falsche Python-Version / virtuelle Umgebung | Den Interpreter in den Nifty-Einstellungen festlegen oder IPython in der gewünschten Umgebung installieren. |
| REPL funktioniert, IntelliSense aber nicht | BasedPyright separat prüfen; REPL und Language-Server sind getrennte Komponenten. |

## Wichtig: VSCodium vs. VS Code

VSCodium basiert auf Code - OSS und bietet nicht dieselben Kompatibilitätszusagen für Erweiterungen wie Microsofts offizielle VS-Code-Distribution.

Insbesondere:

- Pylance wird offiziell in Microsoft VS Code unterstützt.
- BasedPyright ist ein alternativer Language-Server für VSCodium.
- BasedPyright bietet keine Python-Ausführung und kein Debugging.
- Die Native Python REPL gehört zur Microsoft-Python-Erweiterung, nicht zu Pylance oder BasedPyright.

Halte Language-Server-Funktionen und interaktive Ausführung bei der Einrichtung deiner Python-Umgebung als getrennte Komponenten.

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [BasedPyright auf GitHub](https://github.com/DetachHead/basedpyright)
- [IPython-Dokumentation](https://ipython.readthedocs.io/en/stable/)
- [Python in VS Code](https://code.visualstudio.com/docs/languages/python)
- [VSCodium](https://vscodium.com/)
- [Open VSX Registry (Erweiterungen für VSCodium)](https://open-vsx.org/)
