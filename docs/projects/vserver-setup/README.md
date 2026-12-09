# V-Server Setup

A hardened Linux V-Server for the Developer Akademie DevSecOps course: SSH login with a key only (no password, no root login), a UFW firewall, NGINX with its welcome page on port 80 and my own HTML page on port 8081, and Git connected to GitHub. The full technical documentation is in [`docs/projects/vserver-setup.md`](../vserver-setup.md).

## Table of contents

- [V-Server Setup](#v-server-setup)
  - [Table of contents](#table-of-contents)
  - [Prerequisites](#prerequisites)
  - [Quick start](#quick-start)
  - [Usage](#usage)
  - [Video](#video)
  - [Links](#links)

## Prerequisites

- A Linux V-Server (Ubuntu/Debian), its IP address and a user with `sudo` rights
- On my computer: an OpenSSH client (`ssh`, `ssh-keygen`, `ssh-copy-id`)
- A GitHub account

Placeholders: `<user>`, `<server-ip>` and `<key-name>`. No passwords or keys are in the repository.

## Quick start

```bash
ssh -i ~/.ssh/<key-name> <user>@<server-ip>    # connect with the SSH key
curl -I http://<server-ip>                      # NGINX welcome page: HTTP/1.1 200 OK
curl -I http://<server-ip>:8081                 # my own page: HTTP/1.1 200 OK
```

## Usage

Rebuild the server step by step (details in the documentation):

1. Create an SSH key pair on my computer: `ssh-keygen -t ed25519 -f ~/.ssh/<key-name>`
2. Copy the public key to the server: `ssh-copy-id -i ~/.ssh/<key-name>.pub <user>@<server-ip>`
3. Harden SSH in `/etc/ssh/sshd_config.d/00-hardening.conf`, then `sudo sshd -t && sudo systemctl reload ssh`
4. Enable UFW, SSH first: `sudo ufw allow 22/tcp && sudo ufw enable`
5. Install NGINX: `sudo apt install nginx && sudo ufw allow 80/tcp`
6. Serve my page on port 8081 (`/etc/nginx/sites-available/alternatives`): `sudo nginx -t && sudo systemctl reload nginx && sudo ufw allow 8081/tcp`
7. Set the Git identity used on GitHub: `git config --global user.name "<name>"` and `user.email "<email>"`
8. Create a key on the server, add it to GitHub and test: `ssh -T git@github.com`

Check that password login is refused:

```bash
ssh -o PubkeyAuthentication=no <user>@<server-ip>    # Permission denied (publickey).
```

## Video

[https://www.youtube.com/watch?v=26hLr-aBO5s](https://www.youtube.com/watch?v=26hLr-aBO5s)

## Links

- Default nginx welcome page: [http://116.203.185.49](http://116.203.185.49)
- My own page on the V-Server: [http://116.203.185.49:8081](http://116.203.185.49:8081)
