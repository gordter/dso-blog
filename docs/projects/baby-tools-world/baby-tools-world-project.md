---
title: "Baby Tools World"
sidebar_label: "Baby Tools World"
sidebar_class_name: sidebar-icon sidebar-icon--baby-tools-world
description: "Technical documentation of my Baby Tools World project from the Developer Akademie DevSecOps course: a Django shop for baby products."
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
    - [Video](#video)
  - [AI assistance](#ai-assistance)
  - [Further reading](#further-reading)

## Requirements

The requirements from the [project checklist](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist), as my progress list:

- [x] Repository: `.gitignore` for Python files, the virtual environment and `.env` files
- [x] Repository: `README.md` with project name, short description, Quickstart and Usage
- [x] Repository: `requirements.txt` with all dependencies and pinned versions
- [x] Django: `Tag` model and an optional tag relation for products
- [x] Django: product tags on the product page, with a message when there are none
- [x] Django: tags manageable in the admin
- [x] Django: review form is cleared after a successful submission
- [x] Migrations created and applied
- [x] Code style: PEP 8, type hints, docstrings
- [x] Documentation in English
- [x] Container image builds and runs as described in the README
- [x] App reachable on port 8000 of the VM
- [x] Feature branch `add-product-tags` and pull request
- [x] Demo video, at most 5 minutes

## Description

### 1. Repository and local setup

- Forked the course repository into my GitHub namespace and removed the fork relationship.
- All work happens on the feature branch `add-product-tags`; it is submitted as a pull request against `main`.
- The project runs locally in a virtual environment, with Django 6 and SQLite:

```bash
git clone <repository-url>
cd baby-tools-world
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp example.env src/.env
cd src
python manage.py migrate
python manage.py seed_db           # sample categories and products
python manage.py createsuperuser
python manage.py runserver
```

`.env` lives next to `manage.py` in `src/` and is loaded with `python-dotenv`. It sets `ALLOWED_HOSTS` and `DEBUG`.

### 2. Product tags

New model `Tag` in `products/models.py`, and a many-to-many relation from `Product` to it:

```python
class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)  # set once, read-only
    updated_at = models.DateTimeField(auto_now=True)      # set on every save, read-only


class Product(models.Model):
    # ...
    tags = models.ManyToManyField("Tag", blank=True, related_name="products")
```

- `id` is added by Django automatically.
- `blank=True` makes tags optional: a product can have any number of tags, or none.
- `related_name="products"` allows the reverse query `tag.products.all()`.
- `"Tag"` is a string reference, because the class is defined further down in the file.
- Migrations: `0002_tag` creates the tag table, `0003_product_tags` adds the relation.

### 3. Product page

- `product_detail` loads the tags together with the product (`prefetch_related("tags")`) and passes them to the template as `tags`, newest first.
- `product.html` shows them at the bottom of the product card, below the rating summary and above the "Buy now" button:
  - heading "Product-Tags"
  - each tag as a rounded pill
  - "No tags available" if the product has no tags

### 4. Reviews

The review form is empty again after a successful submission:

- After saving, the view redirects to the same page (Post/Redirect/Get). Reloading the page doesn't submit the review again.
- On GET, the view always creates an empty `CommentForm`. Before, it filled in a logged-in user's existing rating.
- A logged-in user still has only one review per product: `get_or_create` updates the existing one. Guests create a new review each time.

### 5. Admin

`products/admin.py`:

- **Products**: new column with the product's tags, filters for category and tag, search by name.
- **Tags** (new section): columns for name, number of products and creation date; sortable by all three, filterable by date, searchable by name.

The number of products is counted in the database query rather than once per row:

```python
def get_queryset(self, request: HttpRequest) -> QuerySet[Tag]:
    return super().get_queryset(request).annotate(_product_count=Count("products"))
```

The column reads the value with `getattr(obj, "_product_count", 0)`, because the type checker doesn't know attributes added with `.annotate()`.

### 6. Container

The `Dockerfile` builds on `python:3.12-slim`, installs `requirements.txt` and starts `entrypoint.sh`. On every start, it collects the static files, applies the migrations and runs the app on port 8000.

```bash
docker build -t baby-tools-world:local .
docker run -d -p 8000:8000 --env-file src/.env baby-tools-world:local
```

On the VM, `ALLOWED_HOSTS` in `.env` has to contain the VM's IP address, otherwise Django rejects requests to `<server-ip>:8000`. Sample data and the superuser are created inside the running container:

```bash
docker ps                                  # container ID
docker exec -it <container-id> sh
python manage.py seed_db
python manage.py createsuperuser
```

:::caution[No volume]

The SQLite database lives inside the container. Products, reviews and the superuser are lost when the container is removed.

:::

### 7. Documentation

- `README.md` (English) got new sections under Usage:
  - *Using the shop*: browsing products and rating them
  - *Admin interface*: managing tags
  - *Run the container on a vserver*
- Type checking: `django-stubs` in `requirements.txt`, and a declaration of the `comments` reverse relation on `Product`, so `basedpyright` knows it.

### Testing

Before submitting, I check:

- [x] The app is reachable on port 8000.
- [x] Products and categories are displayed; product pages show their tags.
- [x] Products, categories and tags can be created in the admin.
- [x] The comment field is empty after submitting a review.
- [x] The container image builds and runs with the instructions from the README.

### Lessons learned

- **Many-to-many relations** need no extra model of my own: Django creates the link table. `related_name` decides how the relation is reached from the other side.
- **`prefetch_related`** loads many-to-many relations in one extra query instead of one per object; `select_related` only covers foreign keys and one-to-one relations.
- **Post/Redirect/Get** after a form submission prevents double submissions on reload and gives an empty form for free.
- **Type checkers don't see everything Django creates at runtime**: reverse relations need a declaration, values from `.annotate()` a `getattr`.

### Security notes

- No keys, passwords, tokens or `.env` files in the repository; `example.env` holds placeholders only.
- The superuser credentials go to the campus system as a comment, never into the repository.
- `.gitignore` excludes the virtual environment and sensitive files.

---

import VideoEmbed from '@site/src/components/VideoEmbed';

### Video

<VideoEmbed provider="youtube" id="ouRs3z-bJlw" title="Walkthrough of my submission" />

---

## AI assistance

I used Claude (Anthropic) as an assistant:

- adding type hints and docstrings
- fixing `basedpyright` errors (reverse relation, annotated values)
- extending the README
- writing the pull request description

## Further reading

- [Baby Tools World: project description](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/description)
- [Baby Tools World: FAQ](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/faq)
- [Baby Tools World: checklist](https://developer-akademie-devsecopskurs.github.io/dso-faq-site/de/docs/projects/baby-tools-world/checklist)
- [Django documentation](https://docs.djangoproject.com/)
- [Django: many-to-many relationships](https://docs.djangoproject.com/en/6.0/topics/db/examples/many_to_many/)
- [Django: the admin site](https://docs.djangoproject.com/en/6.0/ref/contrib/admin/)
- [django-stubs](https://github.com/typeddjango/django-stubs)
