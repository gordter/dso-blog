---
title: Install Docker Desktop on Parrot OS 7
sidebar_label: Install Docker Desktop
sidebar_class_name: sidebar-icon sidebar-icon--docker-desktop
description: Installing Docker Desktop on Parrot OS 7 (Debian 13), from the KVM check to the first container.
tags:
  - docker
  - docker-desktop
  - containers
  - parrot-os
  - linux
---

import Link from '@docusaurus/Link';

<Link id="install-docker-desktop-on-parrot-os-7" />

# Install Docker Desktop on Parrot OS 7

Docker Desktop bundles the Docker Engine, the Docker CLI, Docker Compose and an optional Kubernetes cluster in one app with a graphical dashboard. On Linux it runs everything inside its own small virtual machine, so it needs KVM. These notes follow the official [Docker Desktop for Linux](https://docs.docker.com/desktop/setup/install/linux/) and [Debian](https://docs.docker.com/desktop/setup/install/linux/debian/) guides, adapted to Parrot OS 7.

:::info[Parrot OS 7 is Debian 13]

Parrot OS 7 "Echo" is based on Debian 13 "Trixie" and uses KDE Plasma by default. Docker's Debian packages work on it, with two differences from plain Debian: the apt repository needs the Debian codename `trixie` instead of Parrot's own (step 3), and KDE needs `gnome-terminal` (step 2). Docker's Desktop guide is written for Debian 12, so Debian 13 is not on its tested list.

:::

## Table of contents

- [Install Docker Desktop on Parrot OS 7](#install-docker-desktop-on-parrot-os-7)
  - [Table of contents](#table-of-contents)
  - [Requirements](#requirements)
  - [1. Check KVM virtualization](#1-check-kvm-virtualization)
  - [2. Install gnome-terminal](#2-install-gnome-terminal)
  - [3. Add Docker's apt repository](#3-add-dockers-apt-repository)
  - [4. Install the Docker Desktop package](#4-install-the-docker-desktop-package)
  - [5. Set up credential storage with pass](#5-set-up-credential-storage-with-pass)
  - [6. Start Docker Desktop](#6-start-docker-desktop)
  - [7. Check the installation](#7-check-the-installation)
  - [Docker Desktop and Docker Engine side by side](#docker-desktop-and-docker-engine-side-by-side)
  - [Update and uninstall](#update-and-uninstall)
  - [Further reading](#further-reading)

## Requirements

| Requirement | Why |
| --- | --- |
| 64-bit CPU and kernel with virtualization support | Docker Desktop runs a VM |
| KVM | the hypervisor behind that VM |
| systemd | Docker Desktop runs as a user service |
| at least 4 GB RAM | for the VM and its containers |
| GNOME, KDE or MATE | supported desktops; Parrot 7 uses KDE |
| no nested virtualization | install on the host, not inside another VM |

## 1. Check KVM virtualization

The `kvm` modules usually load on their own when the CPU supports virtualization:

```bash
lsmod | grep kvm          # should list kvm and kvm_intel or kvm_amd
ls -al /dev/kvm           # the device must exist
```

If nothing is listed, load the modules by hand (only the one that matches your CPU):

```bash
sudo modprobe kvm
sudo modprobe kvm_intel   # Intel
sudo modprobe kvm_amd     # AMD
```

If that fails, virtualization is probably switched off in the BIOS/UEFI (Intel VT-x or AMD-V).

Docker Desktop needs access to `/dev/kvm`, so I add my user to the `kvm` group, then sign out and back in:

```bash
sudo usermod -aG kvm $USER
```

## 2. Install gnome-terminal

Docker Desktop opens terminals with `gnome-terminal`. On desktops other than GNOME, such as Parrot's KDE, it has to be installed:

```bash
sudo apt install gnome-terminal
```

## 3. Add Docker's apt repository

The Docker Desktop package pulls its dependencies from Docker's apt repository, so it comes first. First, the key:

```bash
sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

Docker's guide reads the release name from `VERSION_CODENAME` in `/etc/os-release`. On a Debian derivative this can be the derivative's own name, which Docker's repository doesn't know:

```bash
grep VERSION_CODENAME /etc/os-release
```

So I write the Debian 13 codename `trixie` into the sources file myself:

```bash
sudo tee /etc/apt/sources.list.d/docker.sources > /dev/null <<EOF
Types: deb
URIs: https://download.docker.com/linux/debian
Suites: trixie
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF

sudo apt update
```

## 4. Install the Docker Desktop package

I download the current `.deb` from [desktop.docker.com](https://desktop.docker.com/linux/main/amd64/docker-desktop-amd64.deb) (checksums are in the [release notes](https://docs.docker.com/desktop/release-notes/)) and install it with apt, from the download folder:

```bash
cd ~/Downloads
sudo apt-get update
sudo apt-get install ./docker-desktop-amd64.deb
```

At the end, apt prints a line with `Download is performed unsandboxed as root`. This is expected for a local `.deb` file and can be ignored.

Docker Desktop is installed to `/opt/docker-desktop`. The package's post-install script also:

- gives the binary the right to use privileged ports and set resource limits,
- adds a Kubernetes host name to `/etc/hosts`,
- links `/usr/local/bin/com.docker.cli` to `/usr/bin/docker`.

## 5. Set up credential storage with pass

Docker Desktop stores registry logins with `pass`, encrypted with a GPG key. Without it, Docker Desktop shows a warning and can't keep me signed in.

```bash
gpg --generate-key                 # enter name and email
gpg --list-secret-keys             # the long ID on the line under "sec" is the GPG ID
pass init <GPG-ID>
```

After that, I can sign in with my Docker ID and pull private images. Docker Desktop may ask for the GPG passphrase.

## 6. Start Docker Desktop

From the KDE menu: open **Docker Desktop** and accept the Subscription Service Agreement. Docker Desktop doesn't start until it's accepted.

From the terminal, Docker Desktop is a systemd **user** service (no `sudo`):

```bash
systemctl --user start docker-desktop     # start
systemctl --user enable docker-desktop    # start on sign-in
systemctl --user stop docker-desktop      # stop
```

Starting on sign-in can also be set under **Settings › General › Start Docker Desktop when you sign in to your computer**.

## 7. Check the installation

```bash
docker --version
docker compose version
docker version                     # client and server; the server is Docker Desktop's VM
docker context ls                  # desktop-linux is marked with *
docker run --rm hello-world        # pulls and runs a test container
```

`hello-world` prints "Hello from Docker!" when everything works.

## Docker Desktop and Docker Engine side by side

Docker Desktop and the plain Docker Engine (`docker-ce`) can be installed together, but they are separate:

- **Contexts:** Docker Desktop creates the context `desktop-linux` and switches to it when it starts. On shutdown, the CLI falls back to `default`, the Engine.
  ```bash
  docker context use desktop-linux   # Docker Desktop
  docker context use default         # Docker Engine
  ```
- **Separate data:** Docker Desktop runs in its own VM, so images and containers of the Engine are not visible in Docker Desktop, and the other way round.
- **Port conflicts:** both can publish the same ports. Docker recommends stopping the Engine while using Docker Desktop:
  ```bash
  sudo systemctl stop docker docker.socket containerd
  sudo systemctl disable docker docker.socket containerd
  ```
- **Other tools:** Docker Desktop's socket is per user, at `~/.docker/desktop/docker.sock`. Tools that don't use Docker contexts need `DOCKER_HOST` pointing there.

## Update and uninstall

Docker Desktop shows a notification when a new version is out. To update, download the new `.deb` and install it the same way:

```bash
sudo apt-get install ./docker-desktop-amd64.deb
```

To uninstall:

```bash
sudo apt remove docker-desktop
rm -r $HOME/.docker/desktop
sudo rm /usr/local/bin/com.docker.cli
sudo apt purge docker-desktop
```

Then remove the `credsStore` and `currentContext` entries from `~/.docker/config.json`, so they don't get in the way of a later Docker setup.

Next: [Kubernetes with Docker Desktop](./02-kubernetes-with-docker-desktop.md)

## Further reading

- [Docker Docs: Install Docker Desktop on Linux](https://docs.docker.com/desktop/setup/install/linux/)
- [Docker Docs: Install Docker Desktop on Debian](https://docs.docker.com/desktop/setup/install/linux/debian/)
- [Docker Desktop release notes](https://docs.docker.com/desktop/release-notes/)
- [Docker Docs: Get started](https://docs.docker.com/get-started/)
- [pass: the standard Unix password manager](https://www.passwordstore.org/)
