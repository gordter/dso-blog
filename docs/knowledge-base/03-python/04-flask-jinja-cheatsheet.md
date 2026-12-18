---
id: flask-jinja-cheatsheet
title: "Flask + Jinja2 Cheat Sheet for Beginners"
sidebar_label: "Flask + Jinja2 Cheat Sheet"
sidebar_class_name: sidebar-icon sidebar-icon--flask
sidebar_position: 4
description: The Flask commands, files and concepts you need most as a beginner, from a minimal app to routes, requests, Jinja2 templates, forms, sessions, blueprints, databases and deployment settings.
toc_max_heading_level: 3
tags:
  - python
  - flask
  - jinja2
  - web-framework
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="flask--jinja2-cheat-sheet-for-beginners" />

# Flask + Jinja2 Cheat Sheet for Beginners

The commands, files and concepts you use most when you start with Flask and its template engine Jinja2.

:::info[Version]

Written for **Flask 3.1** and **Jinja2 3.1**, the current releases. Flask 3.1 needs **Python 3.9 or newer**.

:::

## Table of contents

- [Flask + Jinja2 Cheat Sheet for Beginners](#flask--jinja2-cheat-sheet-for-beginners)
  - [Table of contents](#table-of-contents)
  - [Setup](#setup)
  - [The most used commands](#the-most-used-commands)
  - [Project structure](#project-structure)
  - [Concepts](#concepts)
    - [The app object and routes](#the-app-object-and-routes)
    - [The request](#the-request)
    - [Templates with Jinja2](#templates-with-jinja2)
    - [Jinja2 syntax](#jinja2-syntax)
    - [Forms](#forms)
    - [Sessions and flash messages](#sessions-and-flash-messages)
    - [Configuration and secrets](#configuration-and-secrets)
    - [Application factory and blueprints](#application-factory-and-blueprints)
    - [Database with Flask-SQLAlchemy](#database-with-flask-sqlalchemy)
    - [Error handlers](#error-handlers)
    - [Tests](#tests)
  - [Useful extensions](#useful-extensions)
  - [Before going live](#before-going-live)
  - [Common beginner errors](#common-beginner-errors)
  - [Further reading](#further-reading)

## Setup

```bash
# 1. Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate.fish

# 2. Install Flask (Jinja2 comes with it) and save the dependencies
python -m pip install flask python-dotenv
python -m pip freeze > requirements.txt

# 3. Start the development server with auto-reload and debugger
flask --app app run --debug        # http://127.0.0.1:5000
```

A complete Flask app fits in one file:

```python title="app.py"
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html", title="Home")
```

:::tip[Flask vs. Django]

Flask is a **micro framework**: it handles routing, requests and templates, and nothing more. Database, forms and logins come from **extensions** you choose yourself. [Django](./03-django-cheatsheet.md) brings all of that built in.

:::

## The most used commands

| Command | What it does |
| --- | --- |
| `flask --app app run` | Starts the development server for `app.py` |
| `flask run --debug` | Development server with auto-reload and interactive debugger |
| `flask run --port 8000` | Uses another port |
| `flask run --host 0.0.0.0` | Makes the server reachable from other devices in the network |
| `flask shell` | Python shell with the app context loaded |
| `flask routes` | Lists all routes with methods and endpoints |
| `flask --help` | Shows all commands, including those from extensions |
| `flask db init` / `migrate` / `upgrade` | Database migrations (with Flask-Migrate) |

:::note[Skip `--app`]

If the file is called `app.py` or `wsgi.py`, Flask finds it without `--app`. Settings like `FLASK_APP` and `FLASK_DEBUG` can also go into a `.flaskenv` file, which Flask loads when `python-dotenv` is installed.

:::

## Project structure

A single `app.py` is fine for small apps. For anything bigger, use an **application factory** and **blueprints**:

```text
myapp/
├── .env                    # secrets, never committed
├── .flaskenv               # FLASK_APP, FLASK_DEBUG (no secrets)
├── requirements.txt
├── instance/               # local files like the SQLite database, not committed
├── tests/
│   └── test_main.py
└── app/
    ├── __init__.py         # create_app(): the application factory
    ├── config.py           # configuration classes
    ├── models.py           # database models
    ├── main/               # a blueprint
    │   ├── __init__.py
    │   └── routes.py
    ├── templates/          # Jinja2 templates
    │   ├── base.html
    │   └── index.html
    └── static/             # CSS, JavaScript, images
        └── style.css
```

Flask looks for templates in `templates/` and static files in `static/` next to the app or blueprint.

## Concepts

### The app object and routes

`app = Flask(__name__)` creates the application. Routes connect a URL to a **view function** with a decorator.

```python
from flask import Flask, abort, redirect, url_for

app = Flask(__name__)


@app.route("/")
def index():
    return "Hello, World!"


@app.route("/user/<username>")
def profile(username):
    return f"Profile of {username}"


@app.route("/post/<int:post_id>")
def show_post(post_id):
    if post_id > 100:
        abort(404)
    return f"Post {post_id}"


@app.get("/old-page")
def old_page():
    return redirect(url_for("index"))
```

| Building block | Example |
| --- | --- |
| Route with methods | `@app.route("/login", methods=["GET", "POST"])` |
| Shortcuts | `@app.get("/")`, `@app.post("/items")`, also `put`, `patch`, `delete` |
| URL converters | `<name>` (string), `<int:id>`, `<float:x>`, `<path:p>`, `<uuid:id>` |
| URL for a view | `url_for("profile", username="anna")` → `/user/anna` |
| Redirect | `return redirect(url_for("index"))` |
| Error response | `abort(404)` |
| Status code | `return "Created", 201` |
| JSON | `return {"name": "Anna"}` (dicts and lists become JSON) |

:::tip

Never hard-code URLs. `url_for()` uses the **function name** (the endpoint) and keeps working when you change the route.

:::

### The request

```python
from flask import request


@app.route("/search")
def search():
    query = request.args.get("q", "")          # ?q=flask
    return f"You searched for {query}"
```

| Attribute | Contains |
| --- | --- |
| `request.method` | `"GET"`, `"POST"`, … |
| `request.args` | URL query parameters (`?q=flask`) |
| `request.form` | Form fields from a `POST` |
| `request.get_json()` | Parsed JSON body |
| `request.files` | Uploaded files |
| `request.cookies` | Cookies |
| `request.headers` | HTTP headers |

Use `.get("key")` instead of `["key"]`: a missing key then returns `None` instead of an error page.

### Templates with Jinja2

`render_template()` loads a file from `templates/` and passes variables to it.

```python
return render_template("posts.html", posts=posts, user=user)
```

```html title="templates/base.html"
<!doctype html>
<html lang="en">
<head>
  <title>{% block title %}My App{% endblock %}</title>
  <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
</head>
<body>
  {% for message in get_flashed_messages() %}
    <p class="flash">{{ message }}</p>
  {% endfor %}
  {% block content %}{% endblock %}
</body>
</html>
```

```html title="templates/posts.html"
{% extends "base.html" %}

{% block title %}Posts{% endblock %}

{% block content %}
  <h1>Posts</h1>
  {% for post in posts %}
    <article>
      <h2><a href="{{ url_for('show_post', post_id=post.id) }}">{{ post.title }}</a></h2>
      <p>{{ post.body | truncate(100) }}</p>
    </article>
  {% else %}
    <p>No posts yet.</p>
  {% endfor %}
{% endblock %}
```

### Jinja2 syntax

| Syntax | Meaning |
| --- | --- |
| `{{ variable }}` | Output a value (HTML is escaped automatically in `.html` files) |
| `{{ user.name }}` / `{{ user["name"] }}` | Attribute or key |
| `{{ value \| filter }}` | Change the output with a filter |
| `{% if %}` … `{% elif %}` … `{% else %}` … `{% endif %}` | Condition |
| `{% for x in items %}` … `{% else %}` … `{% endfor %}` | Loop; `else` runs when the list is empty |
| `{% set name = "Anna" %}` | Variable inside the template |
| `{% extends "base.html" %}` | Inherit from a base template |
| `{% block content %}` … `{% endblock %}` | Area a child template can fill |
| `{{ super() }}` | Keep the parent's block content |
| `{% include "partials/nav.html" %}` | Insert another template |
| `{% macro %}` … `{% endmacro %}` | Reusable template function |
| `{# comment #}` | Comment, not sent to the browser |
| `{%- … -%}` | Strip whitespace before / after the tag |

Common filters: `default("–")`, `lower`, `upper`, `title`, `capitalize`, `trim`, `length`, `truncate(50)`, `join(", ")`, `replace("a", "b")`, `round(2)`, `int`, `first`, `last`, `sort`, `unique`, `tojson`, `striptags`, `safe`.

Inside a loop, `loop` gives you `loop.index` (from 1), `loop.index0` (from 0), `loop.first`, `loop.last` and `loop.length`.

Tests check a value: `{% if user is defined %}`, `is none`, `is number`, `is string`, `is even`.

```html title="templates/macros.html"
{% macro input(name, label, type="text") %}
  <label for="{{ name }}">{{ label }}</label>
  <input type="{{ type }}" id="{{ name }}" name="{{ name }}">
{% endmacro %}
```

```html
{% from "macros.html" import input %}
{{ input("email", "Email", type="email") }}
```

:::warning[`| safe` turns off escaping]

Only use `| safe` or `Markup()` for HTML you created yourself. On user input it opens the door to cross-site scripting (XSS).

:::

### Forms

A plain HTML form, handled with `request.form`:

```python
from flask import flash, redirect, render_template, request, url_for


@app.route("/contact", methods=["GET", "POST"])
def contact():
    if request.method == "POST":
        email = request.form.get("email", "").strip()
        if not email:
            flash("Please enter an email address.")
        else:
            flash("Thank you!")
            return redirect(url_for("index"))
    return render_template("contact.html")
```

For real projects use **Flask-WTF**: it validates fields and adds **CSRF protection**, which Flask does not have built in.

```python title="app/forms.py"
from flask_wtf import FlaskForm
from wtforms import EmailField, SubmitField
from wtforms.validators import DataRequired, Email


class ContactForm(FlaskForm):
    email = EmailField("Email", validators=[DataRequired(), Email()])
    submit = SubmitField("Send")
```

```html
<form method="post">
  {{ form.hidden_tag() }}
  {{ form.email.label }} {{ form.email() }}
  {{ form.submit() }}
</form>
```

In the view: `form = ContactForm()`, then `if form.validate_on_submit(): …`. After a successful `POST`, redirect so a page reload does not send the form twice.

### Sessions and flash messages

- `session` stores small values for one user between requests, for example `session["user_id"] = 1`. It is a signed cookie: the user can read it but not change it. Never store secrets in it.
- `flash("Saved!")` stores a message for the next request; the template shows it with `get_flashed_messages()`.
- Both need a `SECRET_KEY`.

### Configuration and secrets

Never store passwords, tokens or the `SECRET_KEY` in your code or in Git. Read them from environment variables, for example from a `.env` file that is listed in `.gitignore`.

```python title="app/config.py"
import os


class Config:
    SECRET_KEY = os.environ["SECRET_KEY"]
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL", "sqlite:///app.db")
```

```bash title=".env (not committed)"
SECRET_KEY=change-me
DATABASE_URL=sqlite:///app.db
```

With `python-dotenv` installed, the `flask` command loads `.env` and `.flaskenv` automatically. Generate a strong key with `python -c "import secrets; print(secrets.token_hex(32))"`.

### Application factory and blueprints

A **blueprint** groups related routes, templates and static files. The **application factory** creates the app in a function, which makes configuration and testing easier.

```python title="app/main/__init__.py"
from flask import Blueprint

bp = Blueprint("main", __name__)

from app.main import routes  # noqa: E402,F401
```

```python title="app/main/routes.py"
from flask import render_template

from app.main import bp


@bp.route("/")
def index():
    return render_template("index.html")
```

```python title="app/__init__.py"
from flask import Flask

from app.config import Config


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    from app.main import bp as main_bp
    app.register_blueprint(main_bp)

    return app
```

Run it with `flask --app "app:create_app()" run --debug`. With blueprints, endpoints get a prefix: `url_for("main.index")`.

### Database with Flask-SQLAlchemy

Flask has no database layer of its own. **Flask-SQLAlchemy** adds the SQLAlchemy ORM, **Flask-Migrate** adds migrations.

```python title="app/models.py"
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

db = SQLAlchemy()


class Post(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
    body: Mapped[str]
```

Call `db.init_app(app)` in `create_app()`.

| Task | Code |
| --- | --- |
| All rows | `db.session.execute(db.select(Post)).scalars().all()` |
| Filter | `db.select(Post).filter_by(title="Hi")` |
| One by id or 404 | `db.get_or_404(Post, post_id)` |
| Create | `db.session.add(Post(title="Hi", body="…"))`, then `db.session.commit()` |
| Update | `post.title = "New"`, then `db.session.commit()` |
| Delete | `db.session.delete(post)`, then `db.session.commit()` |

Migrations: `flask db init` once, then after every model change `flask db migrate -m "message"` and `flask db upgrade`.

### Error handlers

```python
@app.errorhandler(404)
def not_found(error):
    return render_template("404.html"), 404
```

### Tests

```python title="tests/test_main.py"
import pytest

from app import create_app


@pytest.fixture
def client():
    app = create_app()
    app.config["TESTING"] = True
    return app.test_client()


def test_index(client):
    response = client.get("/")
    assert response.status_code == 200
```

Run them with `python -m pytest`.

## Useful extensions

| Extension | Adds |
| --- | --- |
| Flask-SQLAlchemy | Database models and queries |
| Flask-Migrate | Database migrations (Alembic) |
| Flask-WTF | Forms, validation and CSRF protection |
| Flask-Login | User sessions, login and logout |
| Flask-Mail | Sending email |
| Flask-Limiter | Rate limiting, for example for login forms |

## Before going live

:::warning[Checklist]

- Never commit `.env`; commit an `example.env` with placeholder values only.
- Never run with `--debug` in production: the debugger lets anyone run code on the server.
- Use a long random `SECRET_KEY` from an environment variable.
- Serve the app with Gunicorn (`gunicorn "app:create_app()"`) behind a web server such as Nginx, not with `flask run`.
- Use HTTPS and set `SESSION_COOKIE_SECURE = True` and `SESSION_COOKIE_HTTPONLY = True`.
- Add CSRF protection (Flask-WTF) to every form that changes data.

:::

## Common beginner errors

| Error | Usual cause |
| --- | --- |
| `Could not locate a Flask application` | File is not called `app.py` / `wsgi.py`; use `--app` |
| `TemplateNotFound` | Template is not in the `templates/` folder |
| `BuildError` from `url_for` | Wrong endpoint name (blueprints need the prefix: `main.index`) or missing argument |
| `405 Method Not Allowed` | Route does not list `methods=["POST"]` |
| `400 Bad Request` | `request.form["key"]` with a missing field; use `.get()` |
| `The session is unavailable because no secret key was set` | `SECRET_KEY` missing |
| `Working outside of application context` | Code needs `with app.app_context():`, for example to create database tables |
| Changes do not show up | Server not started with `--debug`, or browser cache |

## Further reading

- [Django Cheat Sheet for Beginners](./03-django-cheatsheet.md)
- [Flask documentation: Quickstart](https://flask.palletsprojects.com/en/stable/quickstart/)
- [Flask tutorial: build a blog app](https://flask.palletsprojects.com/en/stable/tutorial/)
- [Jinja2: Template Designer Documentation](https://jinja.palletsprojects.com/en/stable/templates/)
- [Flask-SQLAlchemy quick start](https://flask-sqlalchemy.readthedocs.io/en/stable/quickstart/)
- [Flask: Deploying to production](https://flask.palletsprojects.com/en/stable/deploying/)
- [The Flask Mega-Tutorial by Miguel Grinberg](https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world)
