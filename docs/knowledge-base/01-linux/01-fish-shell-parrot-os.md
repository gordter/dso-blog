---
id: fish-shell-parrot-os
title: Fish Shell on Parrot OS 7 (CachyOS Style)
sidebar_label: Fish Shell Setup
sidebar_class_name: sidebar-icon sidebar-icon--parrot
sidebar_position: 1
description: Replace bash with the fish shell on Parrot OS 7 and set it up like CachyOS, with syntax highlighting, autosuggestions, Nerd Font icons, a custom Starship prompt and a clean Konsole theme.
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

<Link id="fish-shell-on-parrot-os-7" />

# Fish Shell on Parrot OS 7

This guide replaces the default **bash** shell on **Parrot OS 7** with **fish**, the shell CachyOS uses by default. When you're done, you'll have:

- Syntax highlighting and history-based autosuggestions as you type
- Tab completion that shows a description for each option
- `fastfetch` shown each time a terminal opens
- Colored `ls` output with icons (via `eza` and a Nerd Font)
- A readable, opaque Konsole color scheme (**KDE-Story**) instead of *Green on Black*
- A custom multi-line **Starship** prompt with git and Node.js information
- `node` and `npm` from **nvm** working in fish
- Fish in the **VS Code** terminal and syntax highlighting in **nano**

The finished prompt looks like this:

```text
┌──[15:03:54] gorden@idea:~/Projects/docusaurus
├── docusaurus on  docs-structure [✘2!1?2] via  v26.14.0
└── took 8s ❯❯❯
```

:::info Tested on
Parrot Security 7.5 (Debian 13 based) · KDE Plasma 6.3 · Konsole 25.04 · Wayland
:::

---

## Table of contents

- [Fish Shell on Parrot OS 7](#fish-shell-on-parrot-os-7)
  - [Table of contents](#table-of-contents)
  - [1. Install fish and the extras](#1-install-fish-and-the-extras)
  - [2. Make fish your default shell](#2-make-fish-your-default-shell)
  - [3. Create the fish configuration](#3-create-the-fish-configuration)
  - [4. Install the Hack Nerd Font (for the icons)](#4-install-the-hack-nerd-font-for-the-icons)
    - [Select the font in Konsole](#select-the-font-in-konsole)
  - [5. Change the Konsole color scheme](#5-change-the-konsole-color-scheme)
    - [Turn off background transparency](#turn-off-background-transparency)
    - [Syntax colors in fish](#syntax-colors-in-fish)
  - [6. Custom Starship prompt](#6-custom-starship-prompt)
    - [The configuration](#the-configuration)
    - [What each part shows](#what-each-part-shows)
  - [7. Node.js and npm from nvm](#7-nodejs-and-npm-from-nvm)
  - [8. Fish in VS Code](#8-fish-in-vs-code)
  - [9. Syntax highlighting in nano](#9-syntax-highlighting-in-nano)
  - [10. Fish basics](#10-fish-basics)
  - [11. Switch back to bash](#11-switch-back-to-bash)
  - [Summary](#summary)
  - [Further reading](#further-reading)

## 1. Install fish and the extras

```bash
sudo apt update
sudo apt install fish eza bat fzf
```

| Package | Purpose |
|---------|---------|
| `fish`  | The shell itself |
| `eza`   | Modern replacement for `ls` with colors and icons |
| `bat`   | `cat` with syntax highlighting (the command on Debian is `batcat`) |
| `fzf`   | Fuzzy finder for searching history and files |

## 2. Make fish your default shell

```bash
chsh -s /usr/bin/fish
```

Log out and back in for this to take effect.

:::warning Konsole can override this
Open **Settings → Edit Current Profile → General → Command**. If it says `/bin/bash`, change it to `/usr/bin/fish`, or Konsole will keep opening bash.
:::

:::note
Scripts that start with `#!/bin/bash` still run in bash. Changing your login shell doesn't affect them.
:::

## 3. Create the fish configuration

CachyOS ships its fish configuration in a package called `cachyos-fish-config`. The file below reproduces its most useful parts. It also loads Node.js from nvm ([section 7](#7-nodejs-and-npm-from-nvm)) and the Starship prompt ([section 6](#6-custom-starship-prompt)). Both parts are skipped automatically until those tools are installed.

```fish title="~/.config/fish/config.fish"
# Greeting: show fastfetch when a new terminal opens (like CachyOS)
function fish_greeting
    fastfetch
end

# Better ls / cat
alias ls 'eza -al --color=always --group-directories-first --icons'
alias la 'eza -a --color=always --group-directories-first --icons'
alias ll 'eza -l --color=always --group-directories-first --icons'
alias lt 'eza -aT --color=always --group-directories-first --icons'
alias cat 'batcat --style=plain --paging=never'

# Handy shortcuts
alias update 'sudo apt update && sudo apt full-upgrade'
alias grep 'grep --color=auto'
alias .. 'cd ..'
alias ... 'cd ../..'

# Add ~/.local/bin to PATH
fish_add_path ~/.local/bin

# fzf keybindings (Ctrl+R = fuzzy history search, Ctrl+T = file search)
if type -q fzf
    fzf --fish | source
end

# nvm: use the newest installed Node version from ~/.nvm
set -gx NVM_DIR ~/.nvm
set -l nvm_bins $NVM_DIR/versions/node/*/bin
if set -q nvm_bins[1]
    fish_add_path -g (printf '%s\n' $nvm_bins | sort -V | tail -n1)
end

# Starship prompt (must stay at the end)
if type -q starship
    starship init fish | source
end
```

To load the new configuration, run:

```fish
exec fish
```

## 4. Install the Hack Nerd Font (for the icons)

`eza --icons` and the Starship prompt need a font that includes icon glyphs. If the icons appear as **boxes**, the font you're using doesn't have them. Nerd Fonts aren't in the Parrot repositories, so you install the font manually for your user:

```fish
mkdir -p ~/.local/share/fonts/HackNerdFont
cd ~/.local/share/fonts/HackNerdFont
curl -LO https://github.com/ryanoasis/nerd-fonts/releases/latest/download/Hack.tar.xz
tar -xf Hack.tar.xz
rm Hack.tar.xz
fc-cache -fv
cd ~
```

To check the installation, run:

```fish
fc-list | grep -i "hack nerd"
```

You should see files such as `HackNerdFontMono-Regular.ttf`.

:::tip
`fc-cache` may print warnings such as `looped directory detected` or `not cleaning unwritable cache directory`. These are harmless.
:::

### Select the font in Konsole

1. Open **Settings → Edit Current Profile → Appearance → Choose…**
2. Search for `Hack Nerd`, select **Hack Nerd Font Mono**, and set the size to **14**.
3. Click **OK**, then **Apply**.

Use the **Mono** variant so that each icon takes up exactly one character cell and `ls` columns stay aligned.

:::warning The font doesn't appear in the list?
Konsole only reads the font list when it starts. Close **all** Konsole windows, or run `killall konsole` from KRunner (<kbd>Alt</kbd>+<kbd>Space</kbd>), then start Konsole again.
:::

<details>
<summary>Fallback: set the font directly in the profile file</summary>

List your profiles:

```fish
ls ~/.local/share/konsole/
```

Edit the `.profile` file you use (for example, `nano ~/.local/share/konsole/Profile\ 1.profile`), and add or replace this line in the `[Appearance]` section:

```ini
[Appearance]
Font=Hack Nerd Font Mono,14,-1,5,400,0,0,0,0,0,0,0,0,0,0,1
```

Restart Konsole afterwards. If the folder is empty, you're using Konsole's built-in default profile. Create a new profile under **Settings → Manage Profiles → New**, set it as the default, and then edit its file.

</details>

## 5. Change the Konsole color scheme

With the default **Green on Black** scheme, all plain text is green, so fish's syntax highlighting doesn't stand out.

1. Open **Settings → Edit Current Profile → Appearance**.
2. Click **Get New…**, search for **KDE-Story**, and install it.
3. Select **KDE-Story** and click **Apply**.

:::tip Alternatives
**Breeze** is built in and neutral. **Dracula** (also available via *Get New…*) goes well with purple and pink desktop themes.
:::

### Turn off background transparency

1. With the color scheme selected, click **Edit…**.
2. Set **Background transparency** to **0%** and uncheck **Blur background**.
3. Click **OK**, then **Apply**.

If the window is still see-through, KDE itself is applying the transparency:

- **System Settings → Window Management → Desktop Effects**: uncheck **Translucency**, or set all its sliders to opaque.
- **System Settings → Window Management → Window Rules**: remove any Konsole rule that sets **Active opacity** or **Inactive opacity**, or set both to 100%.

### Syntax colors in fish

```fish
fish_config
```

This opens a page in your browser where you can preview fish's color themes for commands, arguments and errors, and apply one with a click. Pick a theme that matches KDE-Story. In the terminal, `fish_config theme save "Theme Name"` saves it permanently.

## 6. Custom Starship prompt

[Starship](https://starship.rs) is a fast, configurable prompt. Install it:

```fish
curl -sS https://starship.rs/install.sh | sh
```

The `config.fish` from [section 3](#3-create-the-fish-configuration) loads Starship automatically. Run `exec fish` to activate it.

:::warning fish_config prompts no longer apply
Once Starship is active, it replaces the prompt you choose in `fish_config`. Prompts saved there have no effect. Starship is configured only through `~/.config/starship.toml`. The fish **color theme** from `fish_config` still works.
:::

### The configuration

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

# Repository name, starts the git line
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

# Fire gradient: light → dark orange, or light → dark red after an error
[character]
success_symbol = "[❯](bold #ffb347)[❯](bold #ff8c00)[❯](bold #e65100)"
error_symbol = "[❯](bold #ff6b6b)[❯](bold #e53935)[❯](bold #b71c1c)"
```

Save the file, then run `exec fish`.

### What each part shows

| Part | Shown | Example |
|------|-------|---------|
| Time, user, host, path | Always; your home folder is abbreviated to `~` | `┌──[15:03:54] gorden@idea:~/Projects/docusaurus` |
| Repository name | Only inside a git repository; starts the second line | `├── docusaurus on` |
| Branch | Inside a git repository | ` docs-structure` |
| Git status | When there are changes (`✘` deleted, `!` modified, `?` untracked, `+` staged, `⇡`/`⇣` ahead/behind) | `[✘2!1?2]` |
| Git state | During a rebase, merge or cherry-pick | `(REBASING 2/5)` |
| Detached commit | After `git checkout <hash>` | `(a1b2c3d)` |
| Package / languages | In projects with `package.json`, `Cargo.toml`, `.py` files and so on | `via  v26.14.0` |
| Command duration | After commands that took longer than 2 seconds | `took 8s` |
| Background jobs | When jobs run in the background | `✦1` |
| Battery | When the battery is at 10% or below | `󰂃 8%` |
| `❯❯❯` | Always: an **orange fire gradient** after success, a **red gradient** after an error | `❯❯❯` |

Outside a git repository, the middle line doesn't appear and the prompt has only two lines.

:::tip Customizing
- **Show the full home path:** add `home_symbol = "/home/<user>"` under `[directory]`.
- **More languages:** add modules such as `$java` or `$kubernetes` to the second line of `format`.
- **Orange regardless of color scheme:** set `style = "bold #ff8700"` under `[git_status]`. Starship's default `bold red` appears orange in KDE-Story.
- **Exit code as a number:** add `$status` before `$character` and a `[status]` section with `disabled = false`.
- **Change the gradient:** each `❯` in `[character]` has its own hex color. For a more yellow tip, set the first one to `#ffd54f`, for example. For a single color, use `"[❯❯❯](bold green)"`.
:::

:::warning Escaping in format strings
In Starship format strings, a backslash can only escape `[`, `]`, `(`, `)`, `$` and `\`. Writing `\{` causes the error `expected escaped_char`. Curly braces don't need escaping.
:::

## 7. Node.js and npm from nvm

**Symptom:** `npm` works in bash, but fish reports `fish: Unknown command: npm`, and the prompt shows an older Node version (for example `v20.19.2`).

**Cause:** nvm is loaded by lines in `~/.bashrc`, which fish doesn't read. In fish, only Debian's `/usr/bin/node` is found, and Debian packages npm separately.

To check, run:

```fish
grep -n nvm ~/.bashrc
which -a node
ls ~/.nvm/versions/node/
```

**Fix:** the nvm block in the `config.fish` from [section 3](#3-create-the-fish-configuration) puts the newest Node version from `~/.nvm` at the front of PATH. Afterwards, check:

```fish
which node npm      # → ~/.nvm/versions/node/v…/bin/…
node -v && npm -v
```

The Starship prompt now shows the nvm version too.

<details>
<summary>Optional: use the <code>nvm</code> command in fish</summary>

To run `nvm install`, `nvm use` and so on directly in fish, install the plugin manager Fisher and two plugins:

```fish
curl -sL https://raw.githubusercontent.com/jorgebucaran/fisher/main/functions/fisher.fish | source && fisher install jorgebucaran/fisher
fisher install edc/bass FabioAntunes/fish-nvm
```

Without them, you can still run nvm via bash: `bash -ic 'nvm install 24'`.

</details>

:::note Without nvm
If you don't use nvm, install Debian's npm instead: `sudo apt install npm`.
:::

## 8. Fish in VS Code

Open **Ctrl+Shift+P → Preferences: Open User Settings (JSON)** and add:

```json title="settings.json"
"terminal.integrated.profiles.linux": {
    "fish": {
        "path": "/usr/bin/fish"
    }
},
"terminal.integrated.defaultProfile.linux": "fish",
"terminal.integrated.fontFamily": "'Hack Nerd Font Mono'"
```

Close any open terminals in VS Code and open a new one with <kbd>Ctrl</kbd>+<kbd>`</kbd>. It now starts fish with the Starship prompt, and the Nerd Font makes the icons display correctly.

<details>
<summary>VS Code installed as a Flatpak?</summary>

A Flatpak VS Code runs its terminal in a sandbox that can't see `/usr/bin/fish`. Use this profile instead to start fish on the host system:

```json title="settings.json"
"terminal.integrated.profiles.linux": {
    "fish": {
        "path": "/usr/bin/flatpak-spawn",
        "args": ["--host", "--env=TERM=xterm-256color", "fish"]
    }
},
"terminal.integrated.defaultProfile.linux": "fish"
```

To check whether VS Code is a Flatpak, run `flatpak list | grep -i code`.

</details>

## 9. Syntax highlighting in nano

nano already ships syntax definitions for many languages. You only need to turn them on in `~/.nanorc`:

```ini title="~/.nanorc"
# Syntax highlighting for all languages nano ships
include "/usr/share/nano/*.nanorc"
include "/usr/share/nano/extra/*.nanorc"

# Conveniences
set linenumbers
set mouse
set autoindent
set tabsize 4
set softwrap
set constantshow
```

| Option | Effect |
|--------|--------|
| `include …` | Colors for `.toml`, `.sh`, `.py`, `.md`, `.json` and more |
| `linenumbers` | Line numbers on the left |
| `mouse` | Click to place the cursor, scroll with the mouse wheel |
| `autoindent` | New lines keep the previous line's indentation |
| `tabsize 4` | Tabs are 4 columns wide |
| `softwrap` | Long lines wrap on screen instead of running off the edge |
| `constantshow` | Always shows the cursor position in the status bar |

:::tip Highlighting with sudo
`sudo nano` uses root's configuration. To get the same highlighting there, copy the file:

```fish
sudo cp ~/.nanorc /root/.nanorc
```
:::

:::note
If nano reports an error for the second `include` line, your nano version doesn't have the `extra` folder. Delete that line.
:::

## 10. Fish basics

| Action | How |
|--------|-----|
| Accept the whole autosuggestion | <kbd>→</kbd> or <kbd>Ctrl</kbd>+<kbd>F</kbd> |
| Accept one word of the suggestion | <kbd>Alt</kbd>+<kbd>→</kbd> |
| Fuzzy history search | <kbd>Ctrl</kbd>+<kbd>R</kbd> |
| Fuzzy file search | <kbd>Ctrl</kbd>+<kbd>T</kbd> |
| Rebuild completions from man pages | `fish_update_completions` |

:::warning Fish is not bash
Fish is **not POSIX-compatible**. Some things work differently:

- Use `set -gx VAR value` instead of `export VAR=value`
- Fish doesn't read `~/.bashrc`; your configuration goes in `~/.config/fish/config.fish` (see [section 7](#7-nodejs-and-npm-from-nvm) for one consequence)
- Bash heredocs (`cat << EOF`) don't work. Use `nano`, or run `bash` for one-off snippets
- `&&` and `||` work as in bash, for example `npm run build && npm run serve`
:::

## 11. Switch back to bash

```bash
chsh -s /bin/bash
```

Also change the Konsole profile command back to `/bin/bash`.

---

## Summary

| Step | Result |
|------|--------|
| `apt install fish eza bat fzf` | Shell and tools installed |
| `chsh -s /usr/bin/fish` and the Konsole profile command | Fish is the default shell |
| `~/.config/fish/config.fish` | fastfetch greeting, aliases, fzf, nvm, Starship |
| Hack Nerd Font Mono | Icons display correctly |
| KDE-Story, 0% transparency | Readable, opaque terminal |
| `fish_config` | Matching syntax colors |
| Starship and `~/.config/starship.toml` | Multi-line prompt with git and Node.js information |
| nvm on PATH | `node`, `npm` and `npx` work in fish |
| VS Code `settings.json` | Fish and the Nerd Font in the VS Code terminal |
| `~/.nanorc` | Syntax highlighting and conveniences in nano |

## Further reading

- [fish documentation](https://fishshell.com/docs/current/)
- [fish tutorial](https://fishshell.com/docs/current/tutorial.html)
- [Starship: configuration](https://starship.rs/config/)
- [Nerd Fonts](https://www.nerdfonts.com/)
- [nvm: Node Version Manager](https://github.com/nvm-sh/nvm)
