# Project-Title

<!--INSERT YOUR BRIEF DESCRIPTION HERE -->
A simple and brief description and intro to the project.

:::tip[Live]

- Default nginx welcome page: [http://116.203.185.49](http://116.203.185.49)
- My own page on the V-Server: [http://116.203.185.49:8081](http://116.203.185.49:8081)

:::

<GithubLinkAdmonition 
    link="https://github.com/gordter/docusaurus"
    title="Github Tip" 
    type="tip"
>
Checkout this repository to see the code/implementation
</GithubLinkAdmonition>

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

## Further References
