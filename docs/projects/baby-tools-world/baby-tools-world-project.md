---
title: "Baby Tools World"
sidebar_label: "Baby Tools World"
sidebar_class_name: sidebar-icon sidebar-icon--baby-tools-world
description: "Technical documentation of my Baby Tools World project from the Developer Akademie DevSecOps course: a Django shop for baby products. Work in progress."
tags:
  - python
  - django
  - docker
  - project
  - security
---

import Link from '@docusaurus/Link';

<Link id="baby-tools-world" />

# Baby Tools World

Technical documentation of my Baby Tools World project from the Developer Akademie DevSecOps course: a Django web shop for baby products that I extend with new features and run in a container.

:::info[Work in progress]

This page is a scaffold. I fill in each section while I work on the project.

:::

:::note[Placeholders]

This page contains no secrets: no passwords, no superuser credentials and no `.env` contents. In commands, replace:

- `<repository-url>`: the URL of my project repository
- `<server-ip>`: the public IP address of the VM

:::

## Table of contents

- [Baby Tools World](#baby-tools-world)
  - [Table of contents](#table-of-contents)
  - [Requirements](#requirements)
  - [Description](#description)
    - [1. Repository and local setup](#1-repository-and-local-setup)
    - [2. Product tags](#2-product-tags)
    - [3. Product page](#3-product-page)
    - [4. Reviews](#4-reviews)
    - [5. Admin](#5-admin)
    - [6. Container](#6-container)
    - [7. Documentation](#7-documentation)
    - [Testing](#testing)
    - [Lessons learned](#lessons-learned)
    - [Security notes](#security-notes)
  - [AI assistance](#ai-assistance)
  - [Further reading](#further-reading)

## Requirements

The requirements from the [project checklist](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist), as my progress list:

- [ ] Repository: `.gitignore` for Python files, the virtual environment and `.env` files
- [ ] Repository: `README.md` with project name, short description, Quickstart and Usage
- [ ] Repository: `requirements.txt` with all dependencies and pinned versions
- [ ] Django: `Tag` model and an optional tag relation for products
- [ ] Django: product tags on the product page, with a message when there are none
- [ ] Django: tags manageable in the admin
- [ ] Django: review form is cleared after a successful submission
- [ ] Migrations created and applied
- [ ] Code style: PEP 8, type hints, docstrings
- [ ] Documentation in English
- [ ] Container image builds and runs as described in the README
- [ ] App reachable on port 8000 of the VM
- [ ] Feature branch `add-product-tags` and pull request
- [ ] Demo video, at most 5 minutes

## Description

### 1. Repository and local setup

*To do.*

### 2. Product tags

*To do.*

### 3. Product page

*To do.*

### 4. Reviews

*To do.*

### 5. Admin

*To do.*

### 6. Container

*To do.*

### 7. Documentation

*To do.*

### Testing

Before submitting, I check:

- [ ] The app is reachable on port 8000.
- [ ] Products and categories are displayed; product pages show their tags.
- [ ] Products, categories and tags can be created in the admin.
- [ ] The comment field is empty after submitting a review.
- [ ] The container image builds and runs with the instructions from the README.

### Lessons learned

*To do.*

### Security notes

- No keys, passwords, tokens or `.env` files in the repository; `example.env` holds placeholders only.
- The superuser credentials go to the campus system as a comment, never into the repository.
- `.gitignore` excludes the virtual environment and sensitive files.

## AI assistance

*To do: how I used AI tools in this project, if at all.*

## Further reading

- [Baby Tools World: project description](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/description)
- [Baby Tools World: FAQ](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/faq)
- [Baby Tools World: checklist](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist)
- [Django documentation](https://docs.djangoproject.com/)
