---
sidebar_class_name: sidebar-icon sidebar-icon--vscode
sidebar_label: "Python + REPL in VSC"
tags:
  - python
  - vscode
  - vscodium
  - repl
  - ide
description: Python syntax checking, IntelliSense and interactive code execution with Shift+Enter in VSCodium, using BasedPyright, IPython and Nifty Python REPL.
---

import Link from '@docusaurus/Link';

<Link id="python--repl-in-vsc" />

# Python + REPL in VSC

How to get Python syntax checking, IntelliSense, and interactive code execution with **Shift+Enter**.

This guide covers two separate components:

- **BasedPyright** – Python language server, IntelliSense, type checking, and diagnostics.
- **Nifty Python REPL + IPython** – Interactive execution of Python lines and selections.

:::info

**REPL** = **R**ead–**E**val–**P**rint **L**oop: an interactive prompt that reads your code, evaluates it, prints the result, and waits for more.

:::

## Table of contents

- [Python + REPL in VSC](#python--repl-in-vsc)
  - [Table of contents](#table-of-contents)
  - [Setup](#setup)
    - [1. Install the extensions](#1-install-the-extensions)
    - [2. Configure BasedPyright](#2-configure-basedpyright)
    - [3. Install IPython](#3-install-ipython)
    - [4. Configure the Python REPL](#4-configure-the-python-repl)
    - [5. Check Shift+Enter](#5-check-shiftenter)
    - [6. Test](#6-test)
  - [Usage](#usage)
  - [Troubleshooting](#troubleshooting)
  - [Important: VSCodium vs. VS Code](#important-vscodium-vs-vs-code)
  - [Further reading](#further-reading)

## Setup

**Tested with:** Linux, VSCodium, Python 3.13.5 (`/bin/python`), IPython, BasedPyright, Nifty Python REPL.

### 1. Install the extensions

| Extension | Purpose |
|---|---|
| BasedPyright | Language server, IntelliSense, type checking |
| Nifty Python REPL: Send Code to Python & IPython | Sends code to an interactive Python/IPython session |

:::warning

BasedPyright does not provide a REPL. It only replaces the language-server functionality normally provided by Pylance.

The Microsoft Python extension (`ms-python`) provides the Native Python REPL, but is not officially supported in VSCodium. Uninstall it to avoid Shift+Enter conflicts.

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

### 3. Install IPython

```bash
sudo apt install ipython3
```

:::warning

Do **not** use the standard Python 3.13 REPL for this. Since Python 3.13, the REPL treats sent code as one pasted block and waits for an extra **Enter** before running it:

```
>>> a = 42
... print(a)
...
```

Nothing happens until you press Enter in the terminal yourself. Sending Enter automatically via a keybinding (`runCommands` + `workbench.action.terminal.sendSequence`) is unreliable, because it can arrive before the code has been pasted. IPython runs pasted blocks directly.

:::

### 4. Configure the Python REPL

1. Open Settings (`Ctrl+,`).
2. Search for `nifty`.
3. Set the REPL to **IPython**.
4. Close any old REPL terminal.

### 5. Check Shift+Enter

1. Press `Ctrl+K Ctrl+S` to open Keyboard Shortcuts.
2. Search for `shift+enter`.
3. Make sure only the Nifty command (`nifty.python-repl.send`) is bound for Python files.
4. Remove conflicting bindings (e.g. leftovers from `ms-python`).

:::tip

To edit keybindings as JSON, click the **Open Keyboard Shortcuts (JSON)** icon at the top right of the Keyboard Shortcuts editor, or open `~/.config/VSCodium/User/keybindings.json`. **Open Default Keyboard Shortcuts (JSON)** is read-only.

:::

### 6. Test

Create `test.py`:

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

Select everything and press **Shift+Enter**. Expected output:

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

## Usage

| Action | Result |
|---|---|
| Shift+Enter on a line | Executes the current line |
| Select lines + Shift+Enter | Executes the selection |
| Execute another statement | Uses the existing IPython session |
| Close the REPL terminal | Session is reset; all variables are lost |

Variables persist between executions within the same session. For example, execute:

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
| Code appears with `...` but doesn't run | The standard Python 3.13 REPL is running instead of IPython. Set Nifty to IPython (step 4) and close the old terminal. |
| IPython doesn't start | Check that it's installed: `ipython3 --version`. |
| No syntax errors or IntelliSense | Check whether BasedPyright is running. Open Output (`Ctrl+Shift+U`) and select BasedPyright. |
| BasedPyright fails to start | Set `basedpyright.importStrategy` to `useBundled` and reload the window. |
| Errors are not underlined | Check `editor.renderValidationDecorations` and BasedPyright diagnostics. |
| Shift+Enter does nothing or something else | Open Keyboard Shortcuts (`Ctrl+K Ctrl+S`), search for `shift+enter`, remove conflicting bindings. |
| Keybindings JSON is read-only | You opened the *Default* keybindings. Use the icon in the Keyboard Shortcuts editor instead (see step 5). |
| Settings seem ignored | Run `Developer: Reload Window`; check for workspace overrides in `.vscode/settings.json`. |
| Wrong Python version / virtual environment | Configure the interpreter in the Nifty settings or install IPython into the environment you want. |
| REPL works but IntelliSense does not | Check BasedPyright independently; the REPL and language server are separate components. |

## Important: VSCodium vs. VS Code

VSCodium is based on Code - OSS and does not have the same extension compatibility guarantees as Microsoft's official VS Code distribution.

In particular:

- Pylance is officially supported in Microsoft VS Code.
- BasedPyright is an alternative language server for VSCodium.
- BasedPyright does not provide Python execution or debugging.
- The Native Python REPL belongs to the Microsoft Python extension, not Pylance or BasedPyright.

Keep language-server functionality and interactive execution as separate components when configuring your Python environment.

## Further reading

- [BasedPyright on GitHub](https://github.com/DetachHead/basedpyright)
- [IPython documentation](https://ipython.readthedocs.io/en/stable/)
- [Python in VS Code](https://code.visualstudio.com/docs/languages/python)
- [VSCodium](https://vscodium.com/)
- [Open VSX Registry (extensions for VSCodium)](https://open-vsx.org/)
