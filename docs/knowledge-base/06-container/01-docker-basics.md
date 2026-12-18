---
title: "Docker Basics"
sidebar_label: "Docker Basics"
sidebar_class_name: sidebar-icon sidebar-icon--docker
description: "Images, containers and the Dockerfile: which instructions go into a Dockerfile, how docker build and docker run work and the commands you need every day."
toc_max_heading_level: 4
tags:
  - docker
  - containers
  - dockerfile
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="docker-basics" />

# Docker Basics

What goes into a Dockerfile, how `docker build` turns it into an image, how `docker run` starts a container from it, and the commands you use every day.

:::info[Prerequisite]

To try the commands, Docker must be installed: see [Install Docker Desktop on Parrot OS 7](./02-install-docker-desktop.md). Everything here also works with plain Docker Engine.

:::

## Table of contents

- [Docker Basics](#docker-basics)
  - [Table of contents](#table-of-contents)
  - [Image, container, registry](#image-container-registry)
    - [What goes into a Dockerfile](#what-goes-into-a-dockerfile)
      - [The instructions](#the-instructions)
      - [Example: a Flask app](#example-a-flask-app)
      - [Layers and the build cache](#layers-and-the-build-cache)
      - [`CMD` vs. `ENTRYPOINT`](#cmd-vs-entrypoint)
      - [Keep files out with `.dockerignore`](#keep-files-out-with-dockerignore)
    - [Build an image](#build-an-image)
      - [The command, part by part](#the-command-part-by-part)
      - [Useful build options](#useful-build-options)
    - [Run a container](#run-a-container)
    - [Security](#security)
  - [Everyday commands](#everyday-commands)
  - [Common beginner errors](#common-beginner-errors)
  - [Further reading](#further-reading)

## Image, container, registry

| Term | What it is | Comparable to |
| --- | --- | --- |
| **Dockerfile** | Text file with the build instructions | A recipe |
| **Image** | Read-only package built from the Dockerfile: base system, dependencies, your code, start command | A cake baked from the recipe, frozen |
| **Container** | A running (or stopped) instance of an image, with its own writable layer | A slice of that cake on a plate |
| **Registry** | Server that stores and shares images, for example Docker Hub or GitHub Container Registry | A bakery shelf |

The path is always the same: **Dockerfile** → `docker build` → **image** → `docker run` → **container**. One image can start any number of containers. Containers are meant to be **disposable**: you stop, delete and recreate them, and keep data that must survive in volumes.

### What goes into a Dockerfile

A Dockerfile is a plain text file, usually called `Dockerfile` with no extension, in the root of your project. Docker runs its instructions from top to bottom. Each line starts with an instruction in UPPERCASE, followed by its arguments. Lines starting with `#` are comments.

#### The instructions

| Instruction | Purpose | Example |
| --- | --- | --- |
| `FROM` | Base image; must be the first instruction | `FROM python:3.10-alpine` |
| `WORKDIR` | Working directory for the following instructions and the container; created if missing | `WORKDIR /app` |
| `COPY` | Copies files from the build context into the image | `COPY . .` |
| `ADD` | Like `COPY`, but can also fetch URLs and unpack archives; prefer `COPY` | `ADD app.tar.gz /app/` |
| `RUN` | Runs a command at **build** time and saves the result as a layer | `RUN python -m pip install -r requirements.txt` |
| `ENV` | Environment variable, set at build time and in the container | `ENV PYTHONUNBUFFERED=1` |
| `ARG` | Variable only available during the build, set with `--build-arg` | `ARG APP_VERSION=1.0` |
| `EXPOSE` | Documents the port the app listens on; does not publish it | `EXPOSE 5000` |
| `USER` | User for the following instructions and the container | `USER appuser` |
| `CMD` | Default command when a container starts; can be overridden | `CMD ["python", "app.py"]` |
| `ENTRYPOINT` | Fixed executable of the container; `CMD` becomes its default arguments | `ENTRYPOINT ["python", "-m", "flask"]` |
| `HEALTHCHECK` | Command Docker runs to check whether the container is healthy | `HEALTHCHECK CMD wget -qO- http://localhost:5000/ \|\| exit 1` |
| `LABEL` | Metadata such as author or source repository | `LABEL org.opencontainers.image.source="https://github.com/…"` |
| `VOLUME` | Marks a path for persistent or shared data | `VOLUME /app/data` |

#### Example: a Flask app

A small Flask app (see the [Flask + Jinja2 Cheat Sheet](../03-python/04-flask-jinja-cheatsheet.md)) in a container:

```text title="Project"
myapp/
├── .dockerignore
├── Dockerfile
├── requirements.txt        # flask
└── src/
    └── app.py
```

```dockerfile title="Dockerfile"
# This is the base image of our application image
FROM python:3.10-alpine

# This is a special directory variable, that can be used to encapsulate
# all application/container specific files/assets into a separate folder on the system.
WORKDIR /app

# Copy relevant files and assets from the Host during the build process
COPY . $WORKDIR

# Install all dependencies for the application that lives in the container
RUN python -m pip install -r requirements.txt

EXPOSE 5000

# This is the command that will be executed on container launch
ENTRYPOINT ["/bin/sh", "-c", "python -m flask --app src/app run --host=0.0.0.0"]
```

Line by line:

| Line | What it does |
| --- | --- |
| `FROM python:3.10-alpine` | Starts from the official Python image based on Alpine Linux, which is very small |
| `WORKDIR /app` | Creates `/app` in the image and makes it the current directory for everything that follows |
| `COPY . $WORKDIR` | Copies the build context (the project folder) into the image. `WORKDIR` is an instruction, not a variable: `$WORKDIR` is empty, so the files land in the current directory `/app`. `COPY . .` does the same and is clearer. |
| `RUN python -m pip install -r requirements.txt` | Installs the dependencies while the image is built |
| `EXPOSE 5000` | Documents that Flask listens on port 5000, its default port |
| `ENTRYPOINT [...]` | Starts the Flask development server through `/bin/sh -c` when a container starts. `--host=0.0.0.0` is required: Flask's default `127.0.0.1` would only be reachable from inside the container. |

:::tip[For real projects]

The example is made for learning. For an app that others use:

- Copy `requirements.txt` first and the code afterwards, so the build cache works (see the next section).
- Use a current, supported Python version, for example `python:3.13-alpine`.
- Run a production server such as Gunicorn instead of the Flask development server.
- Create a user and switch to it with `USER`, so the app doesn't run as root.

:::

#### Layers and the build cache

Every `RUN`, `COPY` and `ADD` creates a **layer**. Docker caches layers and reuses them as long as the instruction and its input files have not changed. When one layer changes, every layer after it is rebuilt.

In the example, `COPY . $WORKDIR` copies all files before `pip install`. Every code change therefore invalidates the cache and reinstalls all packages. Copying the dependency list on its own fixes that:

```dockerfile
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt
COPY . .
```

Rules of thumb:

- Put what changes **rarely** at the top (base image, system packages, dependencies) and what changes **often** at the bottom (your code).
- Combine related commands in one `RUN` and clean up in the same step, for example `apk add --no-cache curl` on Alpine.

#### `CMD` vs. `ENTRYPOINT`

| | `CMD` | `ENTRYPOINT` |
| --- | --- | --- |
| Purpose | Default command or default arguments | The fixed program the container runs |
| Override | Arguments after the image name: `docker run container_name python -V` | Only with `docker run --entrypoint …` |
| Typical use | Most apps | Images that act like a single command-line tool |

Both have two forms:

- **Exec form**, a JSON array: `CMD ["python", "-m", "flask", "--app", "src/app", "run", "--host=0.0.0.0"]`. Docker starts the program directly; it receives stop signals such as `Ctrl+C`.
- **Shell form**, plain text: `CMD python -m flask --app src/app run --host=0.0.0.0`. Docker wraps it in `/bin/sh -c`.

The example uses the exec form to call `/bin/sh -c` explicitly, which is the same as the shell form: the shell runs first and starts Flask. That allows shell features such as variables, but the shell can delay stop signals.

#### Keep files out with `.dockerignore`

The **build context** is the folder you pass to `docker build`. A `.dockerignore` file in that folder excludes files from it, so `COPY .` can't put them into the image and they don't slow down the build. The syntax is like `.gitignore`:

```text title=".dockerignore"
.git
.venv
__pycache__/
*.pyc
.env
*.pem
Dockerfile
.dockerignore
```

### Build an image

```bash
docker build -t container_name -f Dockerfile .
```

#### The command, part by part

| Part | Meaning |
| --- | --- |
| `docker build` | Builds an image from a Dockerfile and a build context. It uses BuildKit (`docker buildx build`) by default. |
| `-t container_name` | Short for `--tag`: the **name of the image**, optionally with a tag after a colon, for example `container_name:1.0`. Without a tag, Docker uses `latest`. |
| `-f Dockerfile` | Short for `--file`: which Dockerfile to use. `Dockerfile` in the build context is the default, so you only need `-f` for other names or locations, for example `-f docker/Dockerfile.prod`. |
| `.` | The **build context**: the folder whose files `COPY` and `ADD` can use. `.` is the current folder. |

:::note[`-t` names the image, not the container]

Despite the name `container_name`, `-t` sets the **image** name. A container gets its own name with `docker run --name`; without it, Docker picks a random one. Image names must be lowercase.

:::

#### Useful build options

| Option | Effect |
| --- | --- |
| `-t container_name:1.0 -t container_name:latest` | Several tags for the same image |
| `--no-cache` | Rebuild every layer, ignore the cache |
| `--pull` | Download the newest version of the base image first |
| `--build-arg APP_VERSION=1.1` | Value for an `ARG` in the Dockerfile |
| `--target build` | Build only up to a named stage of a multi-stage Dockerfile |
| `--platform linux/arm64` | Build for another CPU architecture |
| `--progress=plain` | Show the full build output, useful for debugging |

### Run a container

```bash
docker run -it --rm -p 8000:5000 container_name
```

| Part | Meaning |
| --- | --- |
| `docker run` | Creates a new container from an image and starts it |
| `-it` | Interactive with a terminal: you see Flask's output and stop the container with `Ctrl+C` |
| `--rm` | Deletes the container automatically when it stops |
| `-p 8000:5000` | Publishes port 5000 of the container on port 8000 of your computer (`host:container`): open [http://localhost:8000](http://localhost:8000) |
| `container_name` | The **image** to start: the name you gave it with `-t` |

Other common options:

| Option | Effect |
| --- | --- |
| `-d` | Detached: runs in the background instead of `-it` |
| `--name myapp` | Name of the container, used by `docker logs`, `docker stop` and others |
| `-e KEY=value`, `--env-file .env` | Environment variables for the container |
| `-v myvolume:/app/data` | Mounts a volume for data that must outlive the container |

### Security

- **No secrets in the image.** Values set with `ENV` or `ARG` and files copied with `COPY` stay readable in the image and its history (`docker history`), even if a later step deletes them. Pass secrets at runtime (`-e`, `--env-file`) or, if the build needs them, as build secrets (`RUN --mount=type=secret`).
- **Exclude `.env`, keys and certificates** with `.dockerignore`, so `COPY . .` can't pick them up.
- **Don't run as root:** create a user and switch to it with `USER`.
- **Small, trusted base images:** official images, `-slim` or `-alpine` variants, pinned to a version (`python:3.13-alpine`, not `python:latest`).
- **Scan images** for known vulnerabilities, for example with `docker scout cves container_name` or Trivy.

## Everyday commands

| Command | What it does |
| --- | --- |
| `docker images` | Lists local images |
| `docker ps` | Lists running containers |
| `docker ps -a` | Lists all containers, including stopped ones |
| `docker logs -f <container>` | Shows and follows a container's output |
| `docker exec -it <container> sh` | Opens a shell inside a running container |
| `docker stop <container>` / `docker start <container>` | Stops / starts a container |
| `docker rm <container>` | Deletes a stopped container |
| `docker rmi <image>` | Deletes an image |
| `docker history <image>` | Shows the layers of an image |
| `docker system df` | Shows how much disk space images, containers and volumes use |
| `docker system prune` | Deletes stopped containers, unused networks and dangling images |

## Common beginner errors

| Error | Usual cause |
| --- | --- |
| `invalid reference format: repository name must be lowercase` | Upper-case letters in the `-t` name |
| `COPY failed: … not found` | File is outside the build context or excluded by `.dockerignore` |
| `failed to read dockerfile` | Wrong `-f` path, or the Dockerfile is not in the build context |
| `port is already allocated` | Another container or program uses the host port; choose another one with `-p` |
| App not reachable from the browser | App listens on `127.0.0.1` inside the container (bind to `0.0.0.0`), or the ports in `-p host:container` are swapped |
| Container exits right after starting | The start command finished or crashed; run it with `-it` or check `docker logs <container>` |
| Every build reinstalls all dependencies | Code is copied before the dependencies are installed |
| `permission denied while trying to connect to the Docker daemon` | Docker Engine without Docker Desktop: user not in the `docker` group, or the daemon isn't running |

## Further reading

- [Kubernetes with Docker Desktop](./03-kubernetes-with-docker-desktop.md): the next step, running containers in a cluster
- [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
- [Docker Docs: Building best practices](https://docs.docker.com/build/building/best-practices/)
- [Docker Docs: Build context and `.dockerignore`](https://docs.docker.com/build/concepts/context/)
- [`docker build` reference](https://docs.docker.com/reference/cli/docker/buildx/build/)
- [`docker run` reference](https://docs.docker.com/reference/cli/docker/container/run/)
