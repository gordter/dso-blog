---
id: django-cheatsheet
title: "Django Cheat Sheet for Beginners"
sidebar_label: "Django Cheat Sheet"
sidebar_class_name: sidebar-icon sidebar-icon--django
sidebar_position: 3
description: The Django commands, files and concepts you need most as a beginner, from creating a project to models, views, templates, the admin and deployment settings.
toc_max_heading_level: 3
tags:
  - python
  - django
  - web-framework
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="django-cheat-sheet-for-beginners" />

# Django Cheat Sheet for Beginners

The commands, files and concepts you use most when you start with Django.

:::info[Version]

Written for **Django 6.1** (current release, August 2026), which needs **Python 3.12 or newer**. Almost everything here also works in Django 5.2 LTS.

:::

## Table of contents

- [Django Cheat Sheet for Beginners](#django-cheat-sheet-for-beginners)
  - [Table of contents](#table-of-contents)
  - [Setup](#setup)
  - [The most used commands](#the-most-used-commands)
  - [Project structure](#project-structure)
  - [Important settings](#important-settings)
  - [Concepts](#concepts)
    - [MVT: model, view, template](#mvt-model-view-template)
    - [The request–response cycle](#the-requestresponse-cycle)
    - [Models and the ORM](#models-and-the-orm)
    - [QuerySets: reading and writing data](#querysets-reading-and-writing-data)
    - [Migrations](#migrations)
    - [Views](#views)
    - [URLs](#urls)
    - [Templates](#templates)
    - [Forms](#forms)
    - [The admin](#the-admin)
    - [Static files and media](#static-files-and-media)
    - [Authentication](#authentication)
    - [Tests](#tests)
  - [Settings and secrets](#settings-and-secrets)
  - [Common beginner errors](#common-beginner-errors)
  - [Further reading](#further-reading)

## Setup

```bash
# 1. Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate.fish

# 2. Install Django and save the dependencies
python -m pip install django
python -m pip freeze > requirements.txt

# 3. Create the project in the current folder (note the dot)
django-admin startproject config .

# 4. Create an app
python manage.py startapp blog

# 5. Create the database tables and start the dev server
python manage.py migrate
python manage.py runserver         # http://127.0.0.1:8000
```

:::tip[Project vs. app]

A **project** is the whole website: settings, root URLs, deployment. An **app** is one feature of it (blog, shop, accounts) with its own models, views and templates. One project usually has several apps.

:::

## The most used commands

All commands run as `python manage.py <command>` from the folder that contains `manage.py`.

| Command | What it does |
| --- | --- |
| `runserver` | Starts the development server on port 8000 (`runserver 8080` for another port) |
| `startapp <name>` | Creates a new app folder |
| `makemigrations` | Creates migration files from your model changes |
| `migrate` | Applies migrations to the database |
| `showmigrations` | Lists all migrations and whether they are applied |
| `sqlmigrate <app> <number>` | Shows the SQL a migration will run |
| `createsuperuser` | Creates an admin user for `/admin/` |
| `changepassword <user>` | Sets a new password for a user |
| `shell` | Python shell with your project loaded; models and common helpers are imported automatically |
| `dbshell` | Opens the database's own command-line client |
| `check` | Looks for problems in the project |
| `check --deploy` | Checks the settings for production security |
| `test` | Runs the tests |
| `collectstatic` | Copies all static files into `STATIC_ROOT` for production |
| `dumpdata` / `loaddata` | Exports / imports data as JSON fixtures |
| `flush` | Deletes all data, keeps the tables |
| `help <command>` | Shows all options of a command |

:::note[The everyday loop]

Change a model → `makemigrations` → `migrate` → `runserver`.

:::

## Project structure

```text
mysite/
├── manage.py               # command-line tool for this project
├── requirements.txt
├── .env                    # secrets, never committed
├── config/                 # the project package
│   ├── settings.py         # all settings
│   ├── urls.py             # root URL configuration
│   ├── asgi.py             # entry point for async servers
│   └── wsgi.py             # entry point for WSGI servers (Gunicorn)
└── blog/                   # an app
    ├── migrations/         # generated database changes, commit them
    ├── templates/blog/     # templates, namespaced by app name
    ├── static/blog/        # CSS, JS, images, namespaced by app name
    ├── admin.py            # registers models in the admin
    ├── apps.py             # app configuration
    ├── models.py           # database models
    ├── views.py            # request handlers
    ├── urls.py             # app URLs (create this file yourself)
    ├── forms.py            # forms (create this file yourself)
    └── tests.py            # tests
```

## Important settings

| Setting | Purpose |
| --- | --- |
| `INSTALLED_APPS` | Every app must be listed here, including your own (`"blog"`) |
| `DATABASES` | Database connection; SQLite by default |
| `DEBUG` | Detailed error pages; `True` only in development |
| `SECRET_KEY` | Used for signing sessions and tokens; keep it secret |
| `ALLOWED_HOSTS` | Domains the site may be served under; required when `DEBUG = False` |
| `TEMPLATES` | Where and how templates are found |
| `STATIC_URL` / `STATIC_ROOT` | URL and target folder for static files |
| `MEDIA_URL` / `MEDIA_ROOT` | URL and folder for files uploaded by users |
| `LANGUAGE_CODE` / `TIME_ZONE` | Language and time zone, for example `"de-de"` and `"Europe/Berlin"` |

## Concepts

### MVT: model, view, template

Django follows the **model – view – template** pattern:

- **Model**: the data and its rules, stored in the database.
- **View**: receives a request, gets data from the models and returns a response.
- **Template**: the HTML that shows the data.

### The request–response cycle

1. The browser requests a URL.
2. **Middleware** processes the request (sessions, authentication, CSRF, security headers).
3. The **URLconf** (`urls.py`) finds the matching view.
4. The **view** uses the **ORM** to read or write data.
5. The view renders a **template** and returns an `HttpResponse`.
6. Middleware processes the response, and it goes back to the browser.

### Models and the ORM

A model is a Python class; each attribute is a database column. The **ORM** (object-relational mapper) turns Python code into SQL.

```python title="blog/models.py"
from django.conf import settings
from django.db import models


class Post(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    body = models.TextField()
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title
```

Common field types: `CharField`, `TextField`, `IntegerField`, `DecimalField`, `BooleanField`, `DateField`, `DateTimeField`, `EmailField`, `URLField`, `SlugField`, `FileField`, `ImageField`, `JSONField`.

Relations: `ForeignKey` (many-to-one), `ManyToManyField`, `OneToOneField`.

### QuerySets: reading and writing data

| Task | Code |
| --- | --- |
| All objects | `Post.objects.all()` |
| Filter | `Post.objects.filter(published=True)` |
| Exclude | `Post.objects.exclude(published=True)` |
| One object | `Post.objects.get(pk=1)` (error if none or several) |
| Contains, case-insensitive | `Post.objects.filter(title__icontains="django")` |
| Comparisons | `filter(created_at__year=2026)`, `__gte`, `__lt`, `__in` |
| Across a relation | `Post.objects.filter(author__username="anna")` |
| Sort | `order_by("-created_at")` |
| Count / exists | `.count()`, `.exists()` |
| First / last | `.first()`, `.last()` |
| Create | `Post.objects.create(title="Hi", slug="hi", body="…", author=user)` |
| Update | `post.title = "New"` then `post.save()` |
| Update many | `Post.objects.filter(published=False).update(published=True)` |
| Delete | `post.delete()` |
| Avoid extra queries | `select_related("author")`, `prefetch_related("tags")` |

:::tip

QuerySets are **lazy**: Django only queries the database when you use the result, for example in a loop or with `list()`.

:::

### Migrations

Migrations are files that describe changes to the database schema. `makemigrations` writes them from your models, `migrate` applies them. Commit migration files to Git; do not edit applied migrations.

### Views

A view is a function or class that takes a request and returns a response.

```python title="blog/views.py"
from django.shortcuts import get_object_or_404, render

from .models import Post


def post_list(request):
    posts = Post.objects.filter(published=True)
    return render(request, "blog/post_list.html", {"posts": posts})


def post_detail(request, slug):
    post = get_object_or_404(Post, slug=slug, published=True)
    return render(request, "blog/post_detail.html", {"post": post})
```

The same with **class-based views**, which save code for common cases:

```python
from django.views.generic import DetailView, ListView


class PostListView(ListView):
    queryset = Post.objects.filter(published=True)
    template_name = "blog/post_list.html"
    context_object_name = "posts"
```

Useful generic views: `ListView`, `DetailView`, `CreateView`, `UpdateView`, `DeleteView`, `TemplateView`, `FormView`.

Useful shortcuts: `render()`, `redirect()`, `get_object_or_404()`, `reverse()`.

### URLs

```python title="blog/urls.py"
from django.urls import path

from . import views

app_name = "blog"

urlpatterns = [
    path("", views.post_list, name="post_list"),
    path("<slug:slug>/", views.post_detail, name="post_detail"),
]
```

```python title="config/urls.py"
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("blog/", include("blog.urls")),
]
```

Path converters: `<int:id>`, `<str:name>`, `<slug:slug>`, `<uuid:id>`, `<path:rest>`.

Give every URL a `name` and refer to it by name, never by hard-coded path: `reverse("blog:post_detail", args=[post.slug])` in Python, `{% url "blog:post_detail" post.slug %}` in templates.

### Templates

```html title="blog/templates/blog/post_list.html"
{% extends "base.html" %}

{% block content %}
  <h1>Posts</h1>
  {% for post in posts %}
    <article>
      <h2><a href="{% url 'blog:post_detail' post.slug %}">{{ post.title }}</a></h2>
      <p>{{ post.body|truncatewords:30 }}</p>
      <small>{{ post.created_at|date:"d.m.Y" }}</small>
    </article>
  {% empty %}
    <p>No posts yet.</p>
  {% endfor %}
{% endblock %}
```

| Syntax | Meaning |
| --- | --- |
| `{{ variable }}` | Output a value (HTML is escaped automatically) |
| `{{ value\|filter }}` | Change the output, for example `lower`, `date`, `default`, `length`, `truncatewords` |
| `{% tag %}` | Logic: `if`, `for`, `url`, `block`, `extends`, `include`, `csrf_token`, `static` |
| `{# comment #}` | Comment |
| `{% load static %}` | Enables `{% static "blog/style.css" %}` |
| `{% partialdef name %}` / `{% partial name %}` | Define and reuse a small fragment in the same template (new in Django 6.0) |

Template inheritance: `base.html` defines `{% block %}` areas, and child templates fill them with `{% extends "base.html" %}`.

### Forms

```python title="blog/forms.py"
from django import forms

from .models import Post


class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ["title", "slug", "body"]
```

```python title="blog/views.py"
from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render

from .forms import PostForm


@login_required
def post_create(request):
    form = PostForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        post = form.save(commit=False)
        post.author = request.user
        post.save()
        return redirect("blog:post_detail", slug=post.slug)
    return render(request, "blog/post_form.html", {"form": form})
```

```html title="blog/templates/blog/post_form.html"
<form method="post">
  {% csrf_token %}
  {{ form }}
  <button type="submit">Save</button>
</form>
```

Every `POST` form needs `{% csrf_token %}`. After a successful `POST`, redirect instead of rendering, so a page reload does not send the form twice.

### The admin

```python title="blog/admin.py"
from django.contrib import admin

from .models import Post


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ["title", "author", "published", "created_at"]
    list_filter = ["published"]
    search_fields = ["title", "body"]
    prepopulated_fields = {"slug": ["title"]}
```

Run `createsuperuser`, then log in at `/admin/`.

### Static files and media

- **Static files** are your own CSS, JavaScript and images. Put them in `<app>/static/<app>/`, load them with `{% static %}`, and run `collectstatic` for production.
- **Media files** are uploaded by users and stored in `MEDIA_ROOT`. Never trust their names or contents.

### Authentication

Django ships with users, groups, permissions, sessions and password hashing (`django.contrib.auth`).

- `@login_required` protects a function view, `LoginRequiredMixin` a class-based view.
- `request.user` is the current user; `request.user.is_authenticated` checks the login.
- `path("accounts/", include("django.contrib.auth.urls"))` adds login, logout and password reset views.
- Starting a new project? Define a custom user model before the first `migrate`; changing it later is hard.

### Tests

```python title="blog/tests.py"
from django.test import TestCase
from django.urls import reverse


class PostListTests(TestCase):
    def test_list_page_loads(self):
        response = self.client.get(reverse("blog:post_list"))
        self.assertEqual(response.status_code, 200)
```

Run them with `python manage.py test`. Each test runs in its own transaction on a separate test database.

## Settings and secrets

Never store passwords, tokens or the `SECRET_KEY` in your code or in Git. Read them from environment variables, for example with a `.env` file that is listed in `.gitignore`.

```python title="config/settings.py"
import os

SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = os.environ.get("DJANGO_DEBUG", "False") == "True"
ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "").split(",")
```

```bash title=".env (not committed)"
DJANGO_SECRET_KEY=change-me
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
```

:::warning[Before going live]

- Never commit `.env`; commit an `example.env` with placeholder values only.
- Set `DEBUG = False` and fill in `ALLOWED_HOSTS`.
- Run `python manage.py check --deploy` and fix the warnings.
- Serve the app with Gunicorn or Uvicorn behind a web server such as Nginx, not with `runserver`.
- Use HTTPS and set `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE` and `CSRF_COOKIE_SECURE`.

:::

## Common beginner errors

| Error | Usual cause |
| --- | --- |
| `no such table` | Forgot `makemigrations` and `migrate` |
| Model changes have no effect | App missing from `INSTALLED_APPS`, or no new migration |
| `TemplateDoesNotExist` | Wrong path; templates belong in `<app>/templates/<app>/` |
| `NoReverseMatch` | Wrong URL name, missing `app_name` namespace or missing argument |
| `CSRF verification failed` | `{% csrf_token %}` missing in the form |
| `DoesNotExist` | `.get()` found nothing; use `get_object_or_404()` in views |
| `DisallowedHost` | Domain missing from `ALLOWED_HOSTS` |
| Static files missing in production | `collectstatic` not run, or the web server does not serve `STATIC_ROOT` |

## Further reading

- [Flask + Jinja2 Cheat Sheet for Beginners](./04-flask-jinja-cheatsheet.md)
- [Django tutorial: Writing your first Django app](https://docs.djangoproject.com/en/6.1/intro/tutorial01/)
- [django-admin and manage.py reference](https://docs.djangoproject.com/en/6.1/ref/django-admin/)
- [QuerySet API reference](https://docs.djangoproject.com/en/6.1/ref/models/querysets/)
- [Built-in template tags and filters](https://docs.djangoproject.com/en/6.1/ref/templates/builtins/)
- [Deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)
- [Django Girls Tutorial](https://tutorial.djangogirls.org/)
