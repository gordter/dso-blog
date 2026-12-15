---
sidebar_class_name: sidebar-icon sidebar-icon--vscode
---

# Python + REPL in VSC

Anleitung zur Einrichtung von Python-Syntaxprüfung, IntelliSense und interaktiver Codeausführung mit **Shift+Enter**.

Diese Anleitung behandelt zwei separate Komponenten:

- **BasedPyright** – Python Language Server, IntelliSense, Typprüfung und Fehlerdiagnose.
- **Python REPL** – Interaktive Ausführung von Python-Zeilen und Codeauswahlen.

:::info

**REPL** = **R**ead–**E**val–**P**rint **L**oop: Eine interaktive Eingabeaufforderung, die Code einliest, ausführt, das Ergebnis ausgibt und anschließend auf weitere Eingaben wartet.

:::

## Einrichtung

**Getestet mit:** Linux, VSCodium, Python 3.13.5 (`/bin/python`).

### 1. Erweiterungen installieren

| Erweiterung | Zweck |
|---|---|
| BasedPyright | Language Server, IntelliSense, Typprüfung |
| Python REPL Extension | Interaktive Python-Ausführung |

:::warning

BasedPyright stellt keine REPL-Funktionalität bereit. Es ersetzt lediglich die Language-Server-Funktionen, die normalerweise von Pylance bereitgestellt werden.

Die Microsoft-Python-Erweiterung (`ms-python`) stellt die Native Python REPL bereit, wird aber in VSCodium nicht offiziell unterstützt.

:::

### 2. BasedPyright konfigurieren

Öffne:

`Ctrl+Shift+P` → **Preferences: Open User Settings (JSON)**

Füge Folgendes hinzu:

```json
{
    "basedpyright.importStrategy": "useBundled",
    "basedpyright.analysis.typeCheckingMode": "basic",
    "basedpyright.analysis.diagnosticMode": "openFilesOnly",
    "editor.renderValidationDecorations": "on"
}
```

- `importStrategy`: Verwendet den mitgelieferten BasedPyright Language Server, anstatt nach einem installierten Python-Paket zu suchen.
- `typeCheckingMode`: Aktiviert die grundlegende statische Typprüfung.
- `diagnosticMode`: Überprüft aktuell geöffnete Dateien.
- `renderValidationDecorations`: Aktiviert die Fehlerunterstreichungen im Editor.

Führe anschließend folgenden Befehl aus:

`Ctrl+Shift+P` → **Developer: Reload Window**

### 3. Python REPL konfigurieren

Installiere eine mit VSCodium kompatible REPL-Erweiterung.

Die REPL-Erweiterung ist verantwortlich für:

- Ausführung der aktuellen Zeile.
- Ausführung markierter Codeabschnitte.
- Aufrechterhaltung einer interaktiven Python-Sitzung.
- Bereitstellung einer Tastenkombination wie Shift+Enter.

**Wichtig:** Die konkreten Einstellungen und Tastenkombinationen hängen von der installierten REPL-Erweiterung ab.

Wenn du die Microsoft-Python-Erweiterung in einer unterstützten Umgebung verwendest, kannst du die Native REPL folgendermaßen konfigurieren:

```json
"python.REPL.sendToNativeREPL": true,
"python.REPL.enableREPLSmartSend": true
```

- `sendToNativeREPL`: Sendet Code an die Native Python REPL anstatt an das Python-Terminal.
- `enableREPLSmartSend`: Sendet vollständige Codeblöcke (`def`, `for`, `if` usw.) anstatt einzelner Zeilen.

### 4. Shift+Enter konfigurieren

Falls deine REPL-Erweiterung Shift+Enter verwendet:

1. Drücke `Ctrl+K Ctrl+S`, um die Tastenkombinationen zu öffnen.
2. Suche nach `shift+enter`.
3. Prüfe, welche Erweiterung die Tastenkombination verwendet.
4. Entferne konkurrierende Tastenkombinationen.
5. Weise Shift+Enter dem Ausführungsbefehl der REPL-Erweiterung zu.

Vermeide, dass mehrere Erweiterungen gleichzeitig dieselbe Tastenkombination verwenden.

### 5. Testen

Erstelle die Datei `test.py`:

```python
name = "Hans"

print(f"Hallo {name}!")
```

Setze den Cursor auf die print-Anweisung und drücke **Shift+Enter**.

Der Code sollte nun in der konfigurierten REPL ausgeführt werden.

## Verwendung

| Aktion | Ergebnis |
|---|---|
| Shift+Enter auf einer Zeile | Führt die aktuelle Zeile oder den zugehörigen Codeblock aus |
| Zeilen markieren + Shift+Enter | Führt die markierte Auswahl aus |
| Weitere Anweisung ausführen | Verwendet die bestehende REPL-Sitzung |
| REPL schließen | Die Sitzung kann abhängig von der Erweiterung zurückgesetzt werden |

Variablen sollten innerhalb derselben REPL-Sitzung zwischen den Ausführungen erhalten bleiben.

Beispielsweise zuerst ausführen:

```python
name = "Hans"
```

Anschließend:

```python
print(f"Hallo {name}!")
```

## Fehlerbehebung

| Problem | Ursache / Lösung |
|---|---|
| Keine Syntaxfehler oder IntelliSense | Prüfen, ob BasedPyright läuft. Ausgabe öffnen (`Ctrl+Shift+U`) und BasedPyright auswählen. |
| BasedPyright startet nicht | `basedpyright.importStrategy` auf `useBundled` setzen und das Fenster neu laden. |
| Fehler werden nicht unterstrichen | `editor.renderValidationDecorations` und die BasedPyright-Fehlerdiagnose überprüfen. |
| Shift+Enter funktioniert nicht | REPL-Erweiterung und deren Tastenkombinationen überprüfen. |
| Statt der REPL öffnet sich ein Python-Terminal | Möglicherweise verwendet eine andere Erweiterung die Tastenkombination Shift+Enter. |
| Einstellungen werden ignoriert | `Developer: Reload Window` ausführen und mögliche Überschreibungen in `.vscode/settings.json` überprüfen. |
| Shift+Enter führt eine andere Aktion aus | Tastenkombinationen öffnen (`Ctrl+K Ctrl+S`) und nach `shift+enter` suchen. |
| Falsche Python-Version / virtuelle Umgebung | Interpreter in der REPL-Erweiterung konfigurieren oder die passende Umgebung auswählen. |
| REPL funktioniert, aber IntelliSense nicht | BasedPyright separat überprüfen. REPL und Language Server sind voneinander unabhängige Komponenten. |

## Wichtig: VSCodium vs. VS Code

VSCodium basiert auf Code - OSS und bietet nicht dieselben Kompatibilitätsgarantien für Erweiterungen wie die offizielle Microsoft-Version von VS Code.

Insbesondere gilt:

- Pylance wird offiziell in Microsoft VS Code unterstützt.
- BasedPyright ist eine alternative Language-Server-Lösung für VSCodium.
- BasedPyright stellt keine Python-Ausführung oder Debugging-Funktionalität bereit.
- Die Native Python REPL gehört zur Microsoft-Python-Erweiterung, nicht zu Pylance oder BasedPyright.

Bei der Konfiguration deiner Python-Umgebung solltest du Language-Server-Funktionalität und interaktive Codeausführung als separate Komponenten betrachten.
