---
sidebar_class_name: sidebar-icon sidebar-icon--vscode
---

# Python + REPL in VS Code (Shift+Enter)

So führst du Python-Zeilen oder -Auswahlen in VS Code mit **Shift+Enter** interaktiv aus, mit der **Native Python REPL**.

:::info

**REPL** = **R**ead–**E**val–**P**rint **L**oop (Lesen–Auswerten–Ausgeben-Schleife): eine interaktive Eingabe, die deinen Code liest, ausführt, das Ergebnis ausgibt und dann auf die nächste Eingabe wartet.

:::

## Einrichtung

**Getestet mit:** Linux, bash, Python 3.13.5 (`/bin/python`), Python-Erweiterung `ms-python` 2026.14.0.

### 1. Benutzereinstellungen

`Ctrl+Shift+P` → **Preferences: Open User Settings (JSON)**, dann Folgendes hinzufügen:

```json
"python.REPL.sendToNativeREPL": true,
"python.REPL.enableREPLSmartSend": true
```

- `sendToNativeREPL`: Shift+Enter schickt den Code an die Native REPL, ein interaktives Fenster im Editor, statt an ein Terminal.
- `enableREPLSmartSend`: schickt ganze Blöcke (`def`, `for`, `if`, …) statt nur einzelner Zeilen und setzt den Cursor auf die nächste Anweisung.

### 2. Kollidierende Tastenkombination entfernen

Zwei Python-Befehle liegen auf Shift+Enter, und der Terminal-Befehl hat gewonnen:

| Befehl | Behalten? |
|---|---|
| Python: Run Selection/Line in **Native Python REPL** | ✅ behalten |
| Python: Run Selection/Line in **Python Terminal** | ❌ entfernen |

1. `Ctrl+K Ctrl+S` drücken, um die Tastenkombinationen zu öffnen, und nach `shift+enter` suchen.
2. Rechtsklick auf **Python: Run Selection/Line in Python Terminal** → **Remove Keybinding**.
3. Alte „Python“-Terminals schließen.

### 3. Testen

`test.py`:

```python
name = "Hans"

print("Hallo Hans!")
```

Cursor in Zeile 3 setzen und **Shift+Enter** drücken. Ein Seitenfenster öffnet sich und zeigt `Hallo Hans!`.

## Verwendung

| Aktion | Ergebnis |
|---|---|
| Shift+Enter in einer Zeile | Führt diese Zeile aus (oder den ganzen Block, zu dem sie gehört) |
| Zeilen markieren + Shift+Enter | Führt die Auswahl aus |
| REPL-Tab schließen | Löscht alle Variablen; das nächste Shift+Enter startet neu |

Variablen bleiben zwischen den Ausführungen erhalten. Beispiel: erst `name = "Hans"` ausführen, dann `print(f"Hallo {name}!")`.

## Fehlerbehebung

| Problem | Ursache / Lösung |
|---|---|
| Ein `/bin/python`-Terminal öffnet sich, aber die Zeile wird nicht ausgeführt | Die Terminal-Tastenkombination gewinnt. Entfernen (Schritt 2). Der Terminal-Weg kann auch an angepassten bash-Prompts scheitern (z. B. Parrot OS) |
| Einstellungen scheinen ignoriert zu werden | `Developer: Reload Window`; prüfen, ob `<projekt>/.vscode/settings.json` sie überschreibt |
| Shift+Enter macht etwas anderes | `Ctrl+K Ctrl+S` → nach `shift+enter` suchen → auf Tastenkombinationen anderer Erweiterungen achten |
| Ohne Tastenkombination testen | `Ctrl+Shift+P` → **Python: Run Selection/Line in Native Python REPL** |
| Fehler / keine Reaktion | Ausgabe-Panel (`Ctrl+Shift+U`) → im Dropdown **Python** wählen |
| Falsche Python-Version / venv | `Ctrl+Shift+P` → **Python: Select Interpreter** |