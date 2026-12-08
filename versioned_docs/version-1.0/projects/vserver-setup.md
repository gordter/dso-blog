---
title: V-Server Setup
sidebar_label: V-Server Setup
sidebar_class_name: sidebar-icon sidebar-icon--server
description: Technical documentation of my first V-Server - SSH key login, no password login, NGINX with my own start page, and Git connected to GitHub.
---

# V-Server Setup

Technical documentation of my first virtual server (V-Server) from the Developer Akademie DevSecOps course: secure SSH access with a key instead of a password, the NGINX web server with my own start page, and Git connected to GitHub.

:::tip[Live]

- Default nginx welcome page: [http://116.203.185.49](http://116.203.185.49)
- My own page on the V-Server: [http://116.203.185.49:8081](http://116.203.185.49:8081)

:::

:::note[Placeholders]

This page contains no secrets: no passwords and no key contents. In commands, replace:

- `<user>`: my user name on the server
- `<server-ip>`: the public IP address of the V-Server (see the link above)
- `<key-name>`: the file name of my SSH key, e.g. `vserver_ed25519`

:::

## Table of contents

- [V-Server Setup](#v-server-setup)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
  - [Description](#description)
    - [1. Create an SSH key pair on my computer](#1-create-an-ssh-key-pair-on-my-computer)
    - [2. Add the public key to the server](#2-add-the-public-key-to-the-server)
    - [3. Harden SSH](#3-harden-ssh)
      - [Test the hardening](#test-the-hardening)
    - [4. Configure the UFW firewall](#4-configure-the-ufw-firewall)
    - [5. Install NGINX](#5-install-nginx)
    - [6. Serve my own HTML page on port 8081](#6-serve-my-own-html-page-on-port-8081)
    - [7. Configure Git on the server](#7-configure-git-on-the-server)
    - [8. Connect the server to GitHub](#8-connect-the-server-to-github)
    - [Maintenance](#maintenance)
    - [Testing](#testing)
    - [Lessons learned](#lessons-learned)
    - [Security notes](#security-notes)
    - [Video](#video)
  - [AI assistance](#ai-assistance)
  - [Further references](#further-references)

## Overview

| Step | Where | Result |
|---|---|---|
| 1. SSH key pair | my computer | private key stays on my computer |
| 2. Public key → `authorized_keys` | my computer → server | login with the key |
| 3. Harden SSH | server | only key logins, no password, no root login |
| 4. UFW firewall | server | only SSH (and later HTTP) reaches the server |
| 5. NGINX | server | welcome page on port 80 |
| 6. Own HTML page | server | my page on port 8081 |
| 7. Git identity | server | commits carry the same name and email as on GitHub |
| 8. SSH key for GitHub | server → GitHub | pull and push from the server |

## Description

### 1. Create an SSH key pair on my computer

The key pair is created **on my own computer, not on the server**. The private key never leaves my computer; only the public key goes to the server.

```bash
ssh-keygen -t ed25519 -C "<user>@vserver" -f ~/.ssh/<key-name>
```

- `-t ed25519`: modern, short and secure key type
- `-C`: a comment that helps me recognise the key later
- `-f`: file name; this creates `~/.ssh/<key-name>` (private key) and `~/.ssh/<key-name>.pub` (public key)
- I protect the private key with a passphrase when asked.

### 2. Add the public key to the server

`ssh-copy-id` copies the public key into `~/.ssh/authorized_keys` of my user on the server and sets the right file permissions. At this point the server still accepts my password, which `ssh-copy-id` asks for once.

```bash
ssh-copy-id -i ~/.ssh/<key-name>.pub <user>@<server-ip>
```

Then I log in **with the key** to check that it works:

```bash
ssh -i ~/.ssh/<key-name> <user>@<server-ip>
```

If it only asks for the key's passphrase (not the server password), key login works.

To avoid typing the options every time, I can add a shortcut to `~/.ssh/config` on my computer:

```text title="~/.ssh/config"
Host vserver
    HostName <server-ip>
    User <user>
    IdentityFile ~/.ssh/<key-name>
```

After that, `ssh vserver` is enough.

### 3. Harden SSH

:::warning

Only do this **after** a key login has worked (step 2), and keep the current SSH session open while changing the configuration, so a mistake cannot lock me out. Because root login gets disabled too, my own user must have `sudo` rights first: `sudo -v` must work without an error.

:::

Instead of editing the main file `/etc/ssh/sshd_config`, I put my settings into a dedicated file:

```bash
sudo nano /etc/ssh/sshd_config.d/00-hardening.conf
```

```text title="/etc/ssh/sshd_config.d/00-hardening.conf"
PubkeyAuthentication yes
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitEmptyPasswords no
PermitRootLogin no
```

| Setting | Effect |
|---|---|
| `PubkeyAuthentication yes` | login with an SSH key is allowed |
| `PasswordAuthentication no` | login with a password is refused |
| `KbdInteractiveAuthentication no` | no other way to ask for a password ("keyboard-interactive") |
| `PermitEmptyPasswords no` | accounts with an empty password can never log in |
| `PermitRootLogin no` | nobody can log in directly as `root`; admin work goes through `sudo` |

**Why a separate file, and why `00-`?** The main `sshd_config` includes every `*.conf` file in `sshd_config.d/`, in alphabetical order, and for each setting the **first** value it finds wins. On many cloud images, a file like `50-cloud-init.conf` sets `PasswordAuthentication yes`. Starting with `00-`, my file is read first, so my values win. A separate file also survives updates that replace the main `sshd_config`, and it shows my changes at a glance.

Validate and reload:

```bash
sudo sshd -t && sudo systemctl reload ssh
```

`sshd -t` checks the configuration; only if it is valid (`&&`) does the reload run. `reload` applies the change without closing open sessions. (On some distributions the service is called `sshd` instead of `ssh`.)

If a change does not take effect, I restart the service and check that it is running again:

```bash
sudo systemctl restart ssh
systemctl status ssh             # active (running)
```

#### Test the hardening

**Effective configuration:** `sshd -T` prints the settings that are really in effect, after all files are read:

```bash
sudo sshd -T | grep -E '^(pubkeyauthentication|passwordauthentication|kbdinteractiveauthentication|permitemptypasswords|permitrootlogin)'
```

Expected result:

```text
pubkeyauthentication yes
passwordauthentication no
kbdinteractiveauthentication no
permitemptypasswords no
permitrootlogin no
```

**Password login is refused** (run on my computer):

```bash
ssh -o PubkeyAuthentication=no \
    -o PreferredAuthentications=password \
    -o NumberOfPasswordPrompts=1 \
    <user>@<server-ip>
```

Expected result:

```text
<user>@<server-ip>: Permission denied (publickey).
```

The client offers only a password, but the server only accepts keys, so it refuses before even asking for a password. The `(publickey)` at the end lists the only method the server allows.

**Root login is refused:**

```bash
ssh -o PubkeyAuthentication=no root@<server-ip>
```

Expected result:

```text
root@<server-ip>: Permission denied (publickey).
```

### 4. Configure the UFW firewall

UFW ("Uncomplicated Firewall") controls which network connections reach the server. The rule is simple: **block everything incoming, then allow only what is needed.**

:::warning

Allow SSH **before** enabling the firewall. Enabling it with a "deny incoming" default and no SSH rule would cut off my own connection.

:::

```bash
sudo ufw allow 22/tcp              # SSH first
sudo ufw default deny incoming     # block all other incoming connections
sudo ufw default allow outgoing    # the server may still connect out (updates, GitHub)
sudo ufw enable                    # asks to confirm, because it may affect SSH connections
```

Check:

```bash
sudo ufw status verbose
```

Expected result:

```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), disabled (routed)
New profiles: skip

To                         Action      From
--                         ------      ----
22/tcp                     ALLOW IN    Anywhere
22/tcp (v6)                ALLOW IN    Anywhere (v6)
```

UFW is active, and only SSH is allowed inbound. Every additional service needs its port opened explicitly, like the web server in the next step.

### 5. Install NGINX

```bash
sudo apt update
sudo apt install nginx
systemctl status nginx           # active (running)
```

The firewall from step 4 blocks every incoming connection except SSH, so I open the HTTP port for NGINX:

```bash
sudo ufw allow 80/tcp
sudo ufw status                  # 80/tcp now shows ALLOW IN
```

Opening `http://<server-ip>` in the browser now shows the **"Welcome to nginx!"** page.

### 6. Serve my own HTML page on port 8081

The NGINX welcome page stays on port 80. In addition, NGINX should serve my own HTML page on **port 8081**. I put the page in its own folder:

```bash
sudo mkdir -p /var/www/alternatives
sudo nano /var/www/alternatives/alternate-index.html
```

```html title="/var/www/alternatives/alternate-index.html"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My V-Server</title>
  </head>
  <body>
    <h1>Hello from my V-Server!</h1>
    <p>Served by NGINX on port 8081.</p>
  </body>
</html>
```

Then I create a site configuration that listens on port 8081 and uses this folder and file:

```bash
sudo nano /etc/nginx/sites-available/alternatives
```

```nginx title="/etc/nginx/sites-available/alternatives"
server {
    listen 8081;
    listen [::]:8081;

    root /var/www/alternatives;
    index alternate-index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

- `listen 8081`: this site answers on port 8081 (IPv4 and IPv6)
- `root`: the folder NGINX serves files from
- `index`: the file shown for `/`, my alternative entry page

I enable the new site with a link in `sites-enabled/`. The default site stays enabled, so port 80 keeps showing the welcome page:

```bash
sudo ln -s /etc/nginx/sites-available/alternatives /etc/nginx/sites-enabled/
```

Before applying a configuration, I always validate it:

```bash
sudo nginx -t
# nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
# nginx: configuration file /etc/nginx/nginx.conf test is successful
```

`nginx -t` checks the main configuration `/etc/nginx/nginx.conf`, which includes all sites in `sites-enabled/`. With `-c`, `nginx -t` tests one specific, complete configuration file on its own, for example `sudo nginx -t -c /etc/nginx/nginx.conf`. (A single site file like the one above is not a complete configuration, because it has no `http` block, so it is tested through the main configuration.)

Then I apply the change:

```bash
sudo systemctl reload nginx      # if the new port is not picked up: sudo systemctl restart nginx
```

The firewall from step 4 still blocks port 8081, so I open it:

```bash
sudo ufw allow 8081/tcp
```

and check the result, on the server and in the browser:

```bash
curl -I http://localhost:8081    # HTTP/1.1 200 OK
curl http://localhost:8081       # shows my HTML
```

`http://<server-ip>:8081` now shows **my page**, and `http://<server-ip>` still shows the NGINX welcome page. (If the browser does not load them, see [Lessons learned](#lessons-learned): some browsers force HTTPS.)

### 7. Configure Git on the server

Git stores a name and email address with every commit. On the server I set the **same values as on my computer and on GitHub**, so commits from the server are linked to my GitHub account:

```bash
sudo apt install git             # if it is not installed yet
git config --global user.name "<my name as on GitHub>"
git config --global user.email "<my email as on GitHub>"
git config --global --list       # check
```

If my email address on GitHub is private, I use my GitHub "noreply" address here, the same one my computer uses.

### 8. Connect the server to GitHub

To pull from and interact with GitHub repositories from the server, the server needs **its own** key pair. This time the key is created on the server, because the server is the machine that connects to GitHub:

```bash
ssh-keygen -t ed25519 -C "<my email as on GitHub>"
cat ~/.ssh/id_ed25519.pub
```

I copy the output of `cat` (the **public** key only) into GitHub: *Settings → SSH and GPG keys → New SSH key*, with a title such as "V-Server".

Then I test the connection:

```bash
ssh -T git@github.com
# Hi <github-user>! You've successfully authenticated, but GitHub does not provide shell access.
```

and clone a repository over SSH:

```bash
git clone git@github.com:gordter/dso-blog.git
```

### Maintenance

- **Reboot cleanly**, so all services shut down properly: first check for open SSH sessions and running work, then run `sudo systemctl reboot`. After about 30–60 seconds, I reconnect with `ssh -i ~/.ssh/<key-name> <user>@<server-ip>`.
- **Editors:** I edit files with `nano` (save with `Ctrl+O`, exit with `Ctrl+X`). In `vim`: press `Esc`, then type `:wq` and press Enter to save and quit, or `:q!` to quit without saving.

### Testing

| Test | Command / action | Expected result |
|---|---|---|
| Key login works | `ssh -i ~/.ssh/<key-name> -o PubkeyAuthentication=yes -o PasswordAuthentication=no <user>@<server-ip>` | logged in without the server password |
| SSH hardening is in effect | `sudo sshd -T \| grep -E '^(pubkey…\|permitrootlogin)'` (see [step 3](#test-the-hardening)) | the five values from `00-hardening.conf` |
| Password login is refused | `ssh -o PubkeyAuthentication=no -o PreferredAuthentications=password -o NumberOfPasswordPrompts=1 <user>@<server-ip>` | `Permission denied (publickey).` |
| Root login is refused | `ssh -o PubkeyAuthentication=no root@<server-ip>` | `Permission denied (publickey).` |
| Firewall is active | `sudo ufw status verbose` | `Status: active`, default `deny (incoming)`, only `22/tcp`, `80/tcp` and `8081/tcp` allowed |
| NGINX runs | `systemctl status nginx` | `active (running)` |
| NGINX welcome page on port 80 | open `http://<server-ip>` or run `curl -I http://<server-ip>` | "Welcome to nginx!" / `HTTP/1.1 200 OK` |
| NGINX configuration is valid | `sudo nginx -t` (or `sudo nginx -t -c /etc/nginx/nginx.conf`) | `syntax is ok`, `test is successful` |
| My page on port 8081 | open `http://<server-ip>:8081` or run `curl -I http://<server-ip>:8081` | my HTML page / `HTTP/1.1 200 OK` |
| Git identity matches GitHub | `git config --global --list` | my GitHub name and email |
| Server can reach GitHub | `ssh -T git@github.com` | `You've successfully authenticated` |

### Lessons learned

- **Brave (and other browsers with "HTTPS only") cannot open the NGINX page.** Brave's setting *Always use secure connections* upgrades every `http://` address to `https://`. My server only serves plain HTTP on ports 80 and 8081 (there is no TLS certificate and port 443 is closed), so the upgraded request fails and the page does not load. To test the server, I disable the setting under *Settings → Privacy and security → Security → Always use secure connections*, or test with `curl http://<server-ip>:8081`. The real fix is HTTPS with a certificate (for example from Let's Encrypt, which needs a domain name); after that, the setting can be turned back on.
- **Port 80 needs the default site.** The welcome page on port 80 comes from the default site (`/etc/nginx/sites-enabled/default`). If that link is removed, for example while trying to put my own page on port 80, nothing answers on port 80 any more, while port 8081 still works. Fix: restore the link, then validate and reload:

  ```bash
  sudo ln -s /etc/nginx/sites-available/default /etc/nginx/sites-enabled/
  sudo nginx -t && sudo systemctl reload nginx
  ```

  `sudo ss -tlnp | grep nginx` shows the ports NGINX listens on (it should list `:80` and `:8081`), and `sudo ufw status` must allow `80/tcp`.
- **Allow SSH before enabling UFW.** With "deny incoming" as the default, enabling the firewall without an SSH rule would cut off my own connection.
- **Files in `sshd_config.d/` can override `sshd_config`.** The first value found wins, so a file like `50-cloud-init.conf` can turn password login back on; `00-hardening.conf` is read first. `sshd -T` shows what is really in effect.

### Security notes

- The **private** key for the server stays on my computer; the private key for GitHub stays on the server. Only public keys are copied anywhere.
- Passwords and key contents are **not** in this repository.
- The UFW firewall blocks every incoming connection except SSH (22) and HTTP (80 and 8081).
- Password login and direct root login are disabled, so password-guessing attacks against SSH no longer work, and an attacker would have to get both my private key and my user before reaching root.
- If a private key is ever exposed, I remove its public key from `~/.ssh/authorized_keys` on the server (or from GitHub) and create a new pair.

---

import VideoEmbed from '@site/src/components/VideoEmbed';

### Video

<VideoEmbed provider="youtube" id="26hLr-aBO5s" title="Walkthrough of my submission" />

---

## AI assistance

:::info

I involved Claude, an AI assistant by Anthropic, in writing this documentation and the example HTML page. But instead of pure "vibe coding", I fully controlled the process and the intended result: I set up and configured the server myself, decided what the documentation should cover, checked every part before taking it over, and kept the final say over what went in.

:::

## Further references

- [OpenSSH: `sshd_config` manual](https://man.openbsd.org/sshd_config)
- [NGINX: Beginner's Guide](https://nginx.org/en/docs/beginners_guide.html)
- [Git: First-Time Git Setup](https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup)
- [GitHub Docs: Connecting to GitHub with SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
