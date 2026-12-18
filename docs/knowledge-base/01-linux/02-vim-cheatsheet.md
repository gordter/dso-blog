---
title: "Vim Cheat Sheet"
sidebar_label: "Vim Cheat Sheet"
sidebar_class_name: sidebar-icon sidebar-icon--vim
description: "The Vim commands you need on Linux: modes, saving and quitting, moving, editing with operators and text objects, search and replace, registers, macros, windows and a minimal vimrc."
tags:
  - linux
  - vim
  - editor
  - cli
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="vim-cheat-sheet" />

# Vim Cheat Sheet

The Vim commands you need every day on Linux, from surviving your first session to operators, text objects and macros.

:::info[Version]

Written for **Vim 9**. Distributions often ship an older minor version; check yours with `vim --version`. Everything here also works in Neovim.

:::

:::tip[How Vim commands work]

Most commands follow the pattern **[count] operator motion**: `d` (delete) + `w` (word) = `dw`, and `3dw` deletes three words. Learn a few operators and motions, and you can combine them freely.

:::

## Table of contents

- [Vim Cheat Sheet](#vim-cheat-sheet)
  - [Table of contents](#table-of-contents)
  - [Install and start](#install-and-start)
  - [Modes](#modes)
  - [Save and quit](#save-and-quit)
  - [Move the cursor](#move-the-cursor)
  - [Insert text](#insert-text)
  - [Edit](#edit)
    - [Operators](#operators)
    - [Text objects](#text-objects)
    - [Quick edits](#quick-edits)
  - [Visual mode](#visual-mode)
  - [Search and replace](#search-and-replace)
  - [Registers and the clipboard](#registers-and-the-clipboard)
  - [Macros and marks](#macros-and-marks)
  - [Files, buffers, windows, tabs](#files-buffers-windows-tabs)
  - [Useful commands](#useful-commands)
  - [A minimal vimrc](#a-minimal-vimrc)
  - [Vim as the default editor](#vim-as-the-default-editor)
  - [Common beginner problems](#common-beginner-problems)
  - [Further reading](#further-reading)

## Install and start

```bash
sudo apt install vim          # Debian, Ubuntu, Parrot OS
vim file.txt                  # open a file (created on first save)
vim +42 file.txt              # open at line 42
vim -O a.txt b.txt            # open two files side by side
sudo vim /etc/hosts           # edit a system file
vimtutor                      # 30-minute interactive tutorial
```

## Modes

| Mode | Enter with | What you do there |
| --- | --- | --- |
| **Normal** | `Esc` (or `Ctrl+[`) | Move, delete, copy, paste: the default mode |
| **Insert** | `i`, `a`, `o`, … | Type text |
| **Visual** | `v`, `V`, `Ctrl+v` | Select text, then apply an operator |
| **Command-line** | `:` | Run commands such as `:w` or `:%s/a/b/g` |
| **Replace** | `R` | Overwrite text character by character |

When in doubt, press `Esc` (twice) to get back to Normal mode.

## Save and quit

| Command | Effect |
| --- | --- |
| `:w` | Save |
| `:w newname.txt` | Save as |
| `:q` | Quit (fails if there are unsaved changes) |
| `:wq` / `:x` / `ZZ` | Save and quit (`:x` and `ZZ` only write if something changed) |
| `:q!` / `ZQ` | Quit and discard changes |
| `:wa` / `:qa` / `:wqa` | Save / quit / save and quit all files |
| `:e!` | Reload the file, discard changes |

## Move the cursor

| Keys | Moves to |
| --- | --- |
| `h` `j` `k` `l` | Left, down, up, right |
| `w` / `b` / `e` | Next word start / previous word start / word end |
| `W` / `B` / `E` | Same, but words are separated by spaces only (`foo.bar` is one word) |
| `0` / `^` / `$` | Line start / first non-blank character / line end |
| `gg` / `G` / `42G` | First line / last line / line 42 (also `:42`) |
| `fx` / `tx` | Next character `x` in the line / just before it (`x` = any character); `;` repeats, `,` goes back |
| `%` | Matching bracket `( )`, `[ ]`, `{ }` |
| `{` / `}` | Previous / next paragraph (blank line) |
| `Ctrl+d` / `Ctrl+u` | Half a page down / up |
| `Ctrl+f` / `Ctrl+b` | A full page down / up |
| `H` / `M` / `L` | Top / middle / bottom of the screen |
| `zz` / `zt` / `zb` | Scroll so the cursor line is in the middle / top / bottom |
| `Ctrl+o` / `Ctrl+i` | Back / forward in the jump history |

## Insert text

| Keys | Starts inserting |
| --- | --- |
| `i` / `a` | Before / after the cursor |
| `I` / `A` | At the start / end of the line |
| `o` / `O` | In a new line below / above |
| `s` / `S` | After deleting the character / the whole line |
| `C` | After deleting to the end of the line |
| `Ctrl+w` / `Ctrl+u` | (in Insert mode) Delete the word / everything before the cursor |
| `Ctrl+n` / `Ctrl+p` | (in Insert mode) Complete the word from the open files |

## Edit

### Operators

| Operator | Action | Example |
| --- | --- | --- |
| `d` | Delete (and copy) | `dw`, `d$`, `dG` |
| `c` | Change: delete and start inserting | `cw`, `c$` |
| `y` | Yank (copy) | `yw`, `y$` |
| `>` / `<` | Indent / unindent | `>}` indents the paragraph |
| `=` | Auto-indent | `gg=G` re-indents the whole file |
| `gu` / `gU` / `g~` | Lower case / upper case / toggle case | `gUiw` |

Pressing the operator twice applies it to the whole line: `dd`, `cc`, `yy`, `>>`, `==`. A count repeats it: `3dd` deletes three lines.

### Text objects

Text objects select a block around the cursor, wherever the cursor is inside it. Use them after an operator or in Visual mode. `i` means "inner" (without the surroundings), `a` means "a" (including them).

| Object | Selects | Example |
| --- | --- | --- |
| `iw` / `aw` | Word / word plus the following space | `ciw`: replace a word |
| `is` / `ip` | Sentence / paragraph | `dap`: delete a paragraph |
| `i"` / `a"` | Inside / including double quotes (also `'` and `` ` ``) | `ci"`: replace a string |
| `i(` / `a(` | Inside / including parentheses (also `[`, `{`, `<`) | `di(`: empty the arguments |
| `it` / `at` | Inside / including an HTML or XML tag | `cit`: replace the tag content |

### Quick edits

| Keys | Effect |
| --- | --- |
| `x` / `X` | Delete the character under / before the cursor |
| `rx` | Replace the character under the cursor with `x` |
| `J` | Join the next line to this one |
| `p` / `P` | Paste after / before the cursor (lines: below / above) |
| `u` / `Ctrl+r` | Undo / redo |
| `.` | Repeat the last change |
| `~` | Toggle the case of the character |
| `Ctrl+a` / `Ctrl+x` | Increase / decrease the number under the cursor |
| `ddp` / `ddkP` | Move the line down / up |
| `xp` | Swap two characters |

## Visual mode

| Keys | Selects |
| --- | --- |
| `v` | Characters |
| `V` | Whole lines |
| `Ctrl+v` | A rectangular block (columns) |
| `gv` | The last selection again |
| `o` | Jump to the other end of the selection |

Then apply an operator: `d`, `c`, `y`, `>`, `<`, `=`, `gU`, or `:` for a command on the selected lines.

To **edit several lines at once**: select a column with `Ctrl+v`, press `I` (insert before) or `A` (append after), type the text and press `Esc`. Vim adds it to every selected line.

## Search and replace

| Command | Effect |
| --- | --- |
| `/text` / `?text` | Search forward / backward |
| `n` / `N` | Next / previous match |
| `*` / `#` | Search the word under the cursor forward / backward |
| `:noh` | Remove the search highlighting |
| `:s/old/new/` | Replace the first match in the current line |
| `:s/old/new/g` | Replace all matches in the current line |
| `:%s/old/new/g` | Replace in the whole file |
| `:%s/old/new/gc` | Replace in the whole file, confirm each match |
| `:5,20s/old/new/g` | Replace in lines 5 to 20 |
| `:%s/\<old\>/new/g` | Replace whole words only |
| `:g/pattern/d` | Delete all lines that match |
| `:v/pattern/d` | Delete all lines that don't match |

Searches are case-sensitive by default; `\c` in the pattern ignores case (`/hello\c`). The pattern is a regular expression, so escape special characters such as `.` and `/` with `\`.

## Registers and the clipboard

Every delete and yank goes into a **register**. Without a name, Vim uses the unnamed register `"`.

| Command | Effect |
| --- | --- |
| `"ayy` / `"ap` | Yank the line into register `a` / paste from it |
| `"0p` | Paste the last **yank**, even after deleting something |
| `"+y` / `"+p` | Copy to / paste from the system clipboard |
| `:reg` | Show all registers |
| `Ctrl+r a` | (in Insert mode) Insert register `a` |

The system clipboard only works if Vim was built with clipboard support: `vim --version | grep clipboard` must show `+clipboard`. On Debian-based systems, `sudo apt install vim-gtk3` provides such a build (it also runs in the terminal). Without it, select with the mouse and paste with `Ctrl+Shift+v` in the terminal.

## Macros and marks

| Command | Effect |
| --- | --- |
| `qa` … `q` | Record a macro into register `a` |
| `@a` | Play macro `a` |
| `@@` | Play the last macro again |
| `10@a` | Play macro `a` ten times |
| `ma` | Set mark `a` at the cursor |
| `` `a `` / `'a` | Jump to mark `a` / to its line |
| ``` `` ``` | Jump back to where you were before the last jump |
| `` `. `` | Jump to the last change |

A good macro starts at a predictable position (for example `0`) and ends where the next run should start (for example `j`).

## Files, buffers, windows, tabs

| Command | Effect |
| --- | --- |
| `:e file` | Open a file |
| `:ls` | List open files (buffers) |
| `:bn` / `:bp` / `:b2` | Next / previous / number 2 buffer |
| `:bd` | Close the buffer |
| `:sp file` / `:vs file` | Split horizontally / vertically |
| `Ctrl+w` `h` `j` `k` `l` | Move to the window left / below / above / right |
| `Ctrl+w w` | Next window |
| `Ctrl+w =` | Make all windows the same size |
| `Ctrl+w q` | Close the window |
| `:tabnew file` | Open a file in a new tab |
| `gt` / `gT` | Next / previous tab |
| `:Ex` | File browser in the current window |

## Useful commands

| Command | Effect |
| --- | --- |
| `:set number` / `:set relativenumber` | Line numbers / relative line numbers |
| `:set nonumber` | Turn an option off (`no` + name) |
| `:set list` | Show tabs and line ends |
| `:sort` / `:sort u` | Sort lines / sort and remove duplicates |
| `:!ls` | Run a shell command |
| `:r file` / `:r !date` | Insert a file / the output of a command |
| `:w !sudo tee %` | Save a file you opened without `sudo` |
| `:help w` | Help for a command; `Ctrl+]` follows a link, `:q` closes the help |

## A minimal vimrc

Vim reads its configuration from `~/.vimrc`. Since Vim 9.2, `~/.config/vim/vimrc` works too.

```vim title="~/.vimrc"
" Sensible defaults shipped with Vim
source $VIMRUNTIME/defaults.vim

syntax on                 " syntax highlighting
filetype plugin indent on " file type detection, plugins and indentation

set number                " line numbers
set relativenumber        " distance to the cursor line
set expandtab             " spaces instead of tabs
set tabstop=4             " a tab is shown as 4 spaces
set shiftwidth=4          " indent by 4 spaces
set ignorecase smartcase  " search ignores case unless it contains upper case
set incsearch hlsearch    " search while typing, highlight matches
set clipboard=unnamedplus " use the system clipboard (needs +clipboard)
set mouse=a               " mouse support in all modes
```

## Vim as the default editor

Many tools (`git commit`, `crontab -e`, `sudoedit`, `visudo`) open the editor set in the `EDITOR` variable.

```bash
# bash / zsh: add to ~/.bashrc or ~/.zshrc
export EDITOR=vim VISUAL=vim

# fish: set once, kept across sessions
set -Ux EDITOR vim
set -Ux VISUAL vim

# system-wide default for the "editor" command
sudo update-alternatives --config editor

# only for Git
git config --global core.editor vim
```

## Common beginner problems

| Problem | Solution |
| --- | --- |
| Typing does strange things | You're in Normal mode: press `i` to insert, `Esc` to stop |
| Can't quit | `Esc`, then `:q!` (discard) or `:wq` (save) |
| `E37: No write since last change` | Save with `:w`, or quit without saving with `:q!` |
| `E45: 'readonly' option is set` / `E212: Can't open file for writing` | No write permission: `:w !sudo tee %`, or reopen with `sudo vim` |
| `recording @q` in the status line | You pressed `q` + a letter; press `q` again to stop |
| A strange window with old commands | You opened the command history with `q:`; close it with `:q` |
| Terminal freezes | `Ctrl+s` stopped the terminal output; `Ctrl+q` resumes it |
| `Swap file ".file.swp" already exists` | Another Vim has the file open, or Vim crashed: `r` recovers, `e` edits anyway, `d` deletes the swap file |
| Pasted code gets extra indentation | Old Vim versions without bracketed paste: `:set paste` before pasting, `:set nopaste` after |

## Further reading

- [Fish Shell on Parrot OS 7](./01-fish-shell-parrot-os.md#9-syntax-highlighting-in-nano): the simpler alternative nano, with syntax highlighting
- [Vim documentation](https://www.vim.org/docs.php)
- [Vim help online](https://vimhelp.org/)
- [Vim quick reference (`:help quickref`)](https://vimhelp.org/quickref.txt.html)
- [Vim 9.2 release notes](https://www.vim.org/vim-9.2-released.php)
- [Open Vim: interactive tutorial in the browser](https://www.openvim.com/)
