---
sidebar_class_name: sidebar-icon sidebar-icon--vscode
---

# Python + REPL in VSC

How to get Python syntax checking, IntelliSense, and interactive code execution with **Shift+Enter**.

This guide covers two separate components:

- **BasedPyright** – Python language server, IntelliSense, type checking, and diagnostics.
- **Python REPL** – Interactive execution of Python lines and selections.

:::info

**REPL** = **R**ead–**E**val–**P**rint **L**oop: an interactive prompt that reads your code, evaluates it, prints the result, and waits for more.

:::

## Setup

**Tested with:** Linux, VSCodium, Python 3.13.5 (`/bin/python`).

### 1. Install the extensions

| Extension | Purpose |
|---|---|
| BasedPyright | Language server, IntelliSense, type checking |
| Python REPL extension | Interactive Python execution |

:::warning

BasedPyright does not provide a REPL. It only replaces the language-server functionality normally provided by Pylance.

The Microsoft Python extension (`ms-python`) provides the Native Python REPL, but is not officially supported in VSCodium.

:::

### 2. Configure BasedPyright

Open:

`Ctrl+Shift+P` → **Preferences: Open User Settings (JSON)**

Add:

```json
{
    "basedpyright.importStrategy": "useBundled",
    "basedpyright.analysis.typeCheckingMode": "basic",
    "basedpyright.analysis.diagnosticMode": "openFilesOnly",
    "editor.renderValidationDecorations": "on"
}
```

- `importStrategy`: Uses BasedPyright's bundled language server instead of looking for an installed Python package.
- `typeCheckingMode`: Enables basic static type checking.
- `diagnosticMode`: Checks currently open files.
- `renderValidationDecorations`: Enables error underlining in the editor.

After changing the settings, run:

`Ctrl+Shift+P` → **Developer: Reload Window**

### 3. Configure the Python REPL

Install a REPL extension compatible with VSCodium.

The REPL extension is responsible for:

- Executing the current line.
- Executing selected code.
- Maintaining an interactive Python session.
- Providing a keyboard shortcut such as Shift+Enter.

**Important:** The exact settings and keybindings depend on the REPL extension you install.

If you use the Microsoft Python extension in an environment where it is supported, the Native REPL can be configured with:

```json
"python.REPL.sendToNativeREPL": true,
"python.REPL.enableREPLSmartSend": true
```

- `sendToNativeREPL`: Sends code to the Native Python REPL instead of the Python terminal.
- `enableREPLSmartSend`: Sends complete code blocks (`def`, `for`, `if`, etc.) instead of individual lines.

### 4. Configure Shift+Enter

If your REPL extension uses Shift+Enter:

1. Press `Ctrl+K Ctrl+S` to open Keyboard Shortcuts.
2. Search for `shift+enter`.
3. Check which extension owns the shortcut.
4. Remove conflicting bindings.
5. Assign Shift+Enter to the REPL extension's execution command.

Avoid having multiple extensions competing for the same shortcut.

### 5. Test

Create `test.py`:

```python
name = "Hans"

print(f"Hallo {name}!")
```

Put the cursor on the print statement and press **Shift+Enter**.

The code should execute in the configured REPL.

## Usage

| Action | Result |
|---|---|
| Shift+Enter on a line | Executes the current line or code block |
| Select lines + Shift+Enter | Executes the selection |
| Execute another statement | Uses the existing REPL session |
| Close the REPL | Session may be reset, depending on the extension |

Variables should persist between executions within the same REPL session.

For example, execute:

```python
name = "Hans"
```

Then:

```python
print(f"Hallo {name}!")
```

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| No syntax errors or IntelliSense | Check whether BasedPyright is running. Open Output (`Ctrl+Shift+U`) and select BasedPyright. |
| BasedPyright fails to start | Set `basedpyright.importStrategy` to `useBundled` and reload the window. |
| Errors are not underlined | Check `editor.renderValidationDecorations` and BasedPyright diagnostics. |
| Shift+Enter does nothing | Check the REPL extension and its keyboard bindings. |
| A Python terminal opens instead of the REPL | Another extension may own the Shift+Enter binding. |
| Settings seem ignored | Run `Developer: Reload Window`; check for workspace overrides in `.vscode/settings.json`. |
| Shift+Enter does something else | Open Keyboard Shortcuts (`Ctrl+K Ctrl+S`) and search for `shift+enter`. |
| Wrong Python version / virtual environment | Configure the interpreter in your REPL extension or select the appropriate environment. |
| REPL works but IntelliSense does not | Check BasedPyright independently; the REPL and language server are separate components. |

## Important: VSCodium vs. VS Code

VSCodium is based on Code - OSS and does not have the same extension compatibility guarantees as Microsoft's official VS Code distribution.

In particular:

- Pylance is officially supported in Microsoft VS Code.
- BasedPyright is an alternative language server for VSCodium.
- BasedPyright does not provide Python execution or debugging.
- The Native Python REPL belongs to the Microsoft Python extension, not Pylance or BasedPyright.

Keep language-server functionality and interactive execution as separate components when configuring your Python environment.
