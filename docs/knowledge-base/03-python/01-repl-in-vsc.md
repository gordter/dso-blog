---
sidebar_class_name: sidebar-icon sidebar-icon--vscode
---

# Python + REPL in VS Code (Shift+Enter)

How to run Python lines or selections interactively in VS Code with **Shift+Enter**, using the **Native Python REPL**.

:::info

**REPL** = **R**ead–**E**val–**P**rint **L**oop: an interactive prompt that reads your code, evaluates it, prints the result, and waits for more.

:::

## Setup

**Tested with:** Linux, bash, Python 3.13.5 (`/bin/python`), Python extension `ms-python` 2026.14.0.

### 1. User settings

`Ctrl+Shift+P` → **Preferences: Open User Settings (JSON)**, then add:

```json
"python.REPL.sendToNativeREPL": true,
"python.REPL.enableREPLSmartSend": true
```

- `sendToNativeREPL`: Shift+Enter sends code to the Native REPL, an editor-style interactive window, instead of a terminal.
- `enableREPLSmartSend`: sends whole blocks (`def`, `for`, `if`, …), not just single lines, and moves the cursor to the next statement.

### 2. Remove the conflicting keybinding

Two Python commands are bound to Shift+Enter, and the Terminal one won:

| Command | Keep? |
|---|---|
| Python: Run Selection/Line in **Native Python REPL** | ✅ keep |
| Python: Run Selection/Line in **Python Terminal** | ❌ remove |

1. Press `Ctrl+K Ctrl+S` to open Keyboard Shortcuts and search for `shift+enter`.
2. Right-click **Python: Run Selection/Line in Python Terminal** → **Remove Keybinding**.
3. Close any old "Python" terminal.

### 3. Test

`test.py`:

```python
name = "Hans"

print("Hallo Hans!")
```

Put the cursor on line 3 and press **Shift+Enter**. A side window opens and shows `Hallo Hans!`.

## Usage

| Action | Result |
|---|---|
| Shift+Enter on a line | Runs that line (or the whole block it belongs to) |
| Select lines + Shift+Enter | Runs the selection |
| Close the REPL tab | Clears all variables; the next Shift+Enter starts fresh |

Variables persist between runs. For example, run `name = "Hans"`, then `print(f"Hallo {name}!")`.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| A `/bin/python` terminal opens, but the line doesn't run | The Terminal keybinding is winning. Remove it (step 2). The terminal route can also fail with custom bash prompts (e.g. Parrot OS) |
| Settings seem ignored | `Developer: Reload Window`; check for a workspace override in `<project>/.vscode/settings.json` |
| Shift+Enter does something else | `Ctrl+K Ctrl+S` → search `shift+enter` → look for other extensions' bindings |
| Test without the keybinding | `Ctrl+Shift+P` → **Python: Run Selection/Line in Native Python REPL** |
| Errors / no reaction | Output panel (`Ctrl+Shift+U`) → choose **Python** in the dropdown |
| Wrong Python version / venv | `Ctrl+Shift+P` → **Python: Select Interpreter** |