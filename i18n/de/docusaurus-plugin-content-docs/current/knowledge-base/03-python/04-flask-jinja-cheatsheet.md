---
id: flask-jinja-cheatsheet
title: "Flask + Jinja2-Spickzettel für Einsteiger"
sidebar_label: "Flask + Jinja2-Spickzettel"
sidebar_class_name: sidebar-icon sidebar-icon--flask
sidebar_position: 4
description: Die Flask-Befehle, -Dateien und -Konzepte, die du als Einsteiger am häufigsten brauchst, von der Minimal-App über Routen, Requests, Jinja2-Templates, Formulare, Sessions, Blueprints und Datenbanken bis zu den Einstellungen für den Livebetrieb.
toc_max_heading_level: 3
tags:
  - python
  - flask
  - jinja2
  - web-framework
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="flask--jinja2-spickzettel-für-einsteiger" />

# Flask + Jinja2-Spickzettel für Einsteiger

Die Befehle, Dateien und Konzepte, die du beim Einstieg in Flask und seine Template-Engine Jinja2 am häufigsten brauchst.

:::info[Version]

Geschrieben für **Flask 3.1** und **Jinja2 3.1**, die aktuellen Versionen. Flask 3.1 setzt **Python 3.9 oder neuer** voraus.

:::

## Inhaltsverzeichnis

- [Flask + Jinja2-Spickzettel für Einsteiger](#flask--jinja2-spickzettel-für-einsteiger)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Einrichtung](#einrichtung)
  - [Die wichtigsten Befehle](#die-wichtigsten-befehle)
  - [Projektstruktur](#projektstruktur)
  - [Konzepte](#konzepte)
    - [Das App-Objekt und Routen](#das-app-objekt-und-routen)
    - [Der Request](#der-request)
    - [Templates mit Jinja2](#templates-mit-jinja2)
    - [Jinja2-Syntax](#jinja2-syntax)
    - [Formulare](#formulare)
    - [Sessions und Flash-Nachrichten](#sessions-und-flash-nachrichten)
    - [Konfiguration und sensible Daten](#konfiguration-und-sensible-daten)
    - [Application Factory und Blueprints](#application-factory-und-blueprints)
    - [Datenbank mit Flask-SQLAlchemy](#datenbank-mit-flask-sqlalchemy)
    - [Fehler-Handler](#fehler-handler)
    - [Tests](#tests)
  - [Nützliche Erweiterungen](#nützliche-erweiterungen)
  - [Vor dem Livegang](#vor-dem-livegang)
  - [Häufige Einsteigerfehler](#häufige-einsteigerfehler)
  - [Weiterführende Links](#weiterführende-links)

## Einrichtung

```bash
# 1. Virtuelle Umgebung anlegen und aktivieren
python -m venv .venv
source .venv/bin/activate.fish

# 2. Flask installieren (Jinja2 ist dabei) und Abhängigkeiten festhalten
python -m pip install flask python-dotenv
python -m pip freeze > requirements.txt

# 3. Entwicklungsserver mit Auto-Reload und Debugger starten
flask --app app run --debug        # http://127.0.0.1:5000
```

Eine komplette Flask-App passt in eine Datei:

```python title="app.py"
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html", title="Start")
```

:::tip[Flask vs. Django]

Flask ist ein **Micro-Framework**: Es kümmert sich um Routing, Requests und Templates, mehr nicht. Datenbank, Formulare und Logins kommen aus **Erweiterungen**, die du selbst auswählst. [Django](./03-django-cheatsheet.md) bringt all das von Haus aus mit.

:::

## Die wichtigsten Befehle

| Befehl | Was er macht |
| --- | --- |
| `flask --app app run` | Startet den Entwicklungsserver für `app.py` |
| `flask run --debug` | Entwicklungsserver mit Auto-Reload und interaktivem Debugger |
| `flask run --port 8000` | Nutzt einen anderen Port |
| `flask run --host 0.0.0.0` | Macht den Server für andere Geräte im Netzwerk erreichbar |
| `flask shell` | Python-Shell mit geladenem App-Kontext |
| `flask routes` | Listet alle Routen mit Methoden und Endpunkten |
| `flask --help` | Zeigt alle Befehle, auch die von Erweiterungen |
| `flask db init` / `migrate` / `upgrade` | Datenbank-Migrationen (mit Flask-Migrate) |

:::note[`--app` weglassen]

Heißt die Datei `app.py` oder `wsgi.py`, findet Flask sie auch ohne `--app`. Einstellungen wie `FLASK_APP` und `FLASK_DEBUG` können auch in eine `.flaskenv`-Datei, die Flask lädt, wenn `python-dotenv` installiert ist.

:::

## Projektstruktur

Für kleine Apps reicht eine einzelne `app.py`. Für alles Größere nutzt du eine **Application Factory** und **Blueprints**:

```text
myapp/
├── .env                    # sensible Daten, nie committen
├── .flaskenv               # FLASK_APP, FLASK_DEBUG (keine sensiblen Daten)
├── requirements.txt
├── instance/               # lokale Dateien wie die SQLite-Datenbank, nicht committen
├── tests/
│   └── test_main.py
└── app/
    ├── __init__.py         # create_app(): die Application Factory
    ├── config.py           # Konfigurationsklassen
    ├── models.py           # Datenbank-Models
    ├── main/               # ein Blueprint
    │   ├── __init__.py
    │   └── routes.py
    ├── templates/          # Jinja2-Templates
    │   ├── base.html
    │   └── index.html
    └── static/             # CSS, JavaScript, Bilder
        └── style.css
```

Flask sucht Templates in `templates/` und statische Dateien in `static/` neben der App bzw. dem Blueprint.

## Konzepte

### Das App-Objekt und Routen

`app = Flask(__name__)` erzeugt die Anwendung. Routen verbinden eine URL über einen Decorator mit einer **View-Funktion**.

```python
from flask import Flask, abort, redirect, url_for

app = Flask(__name__)


@app.route("/")
def index():
    return "Hallo, Welt!"


@app.route("/user/<username>")
def profile(username):
    return f"Profil von {username}"


@app.route("/post/<int:post_id>")
def show_post(post_id):
    if post_id > 100:
        abort(404)
    return f"Beitrag {post_id}"


@app.get("/old-page")
def old_page():
    return redirect(url_for("index"))
```

| Baustein | Beispiel |
| --- | --- |
| Route mit Methoden | `@app.route("/login", methods=["GET", "POST"])` |
| Abkürzungen | `@app.get("/")`, `@app.post("/items")`, auch `put`, `patch`, `delete` |
| URL-Konverter | `<name>` (String), `<int:id>`, `<float:x>`, `<path:p>`, `<uuid:id>` |
| URL zu einer View | `url_for("profile", username="anna")` → `/user/anna` |
| Weiterleitung | `return redirect(url_for("index"))` |
| Fehler-Antwort | `abort(404)` |
| Statuscode | `return "Created", 201` |
| JSON | `return {"name": "Anna"}` (Dicts und Listen werden zu JSON) |

:::tip

URLs nie fest eintragen. `url_for()` nutzt den **Funktionsnamen** (den Endpunkt) und funktioniert weiter, wenn du die Route änderst.

:::

### Der Request

```python
from flask import request


@app.route("/search")
def search():
    query = request.args.get("q", "")          # ?q=flask
    return f"Du hast nach {query} gesucht"
```

| Attribut | Enthält |
| --- | --- |
| `request.method` | `"GET"`, `"POST"`, … |
| `request.args` | URL-Query-Parameter (`?q=flask`) |
| `request.form` | Formularfelder aus einem `POST` |
| `request.get_json()` | Geparster JSON-Body |
| `request.files` | Hochgeladene Dateien |
| `request.cookies` | Cookies |
| `request.headers` | HTTP-Header |

Nutze `.get("key")` statt `["key"]`: Ein fehlender Schlüssel ergibt dann `None` statt einer Fehlerseite.

### Templates mit Jinja2

`render_template()` lädt eine Datei aus `templates/` und übergibt ihr Variablen.

```python
return render_template("posts.html", posts=posts, user=user)
```

```html title="templates/base.html"
<!doctype html>
<html lang="de">
<head>
  <title>{% block title %}Meine App{% endblock %}</title>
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

{% block title %}Beiträge{% endblock %}

{% block content %}
  <h1>Beiträge</h1>
  {% for post in posts %}
    <article>
      <h2><a href="{{ url_for('show_post', post_id=post.id) }}">{{ post.title }}</a></h2>
      <p>{{ post.body | truncate(100) }}</p>
    </article>
  {% else %}
    <p>Noch keine Beiträge.</p>
  {% endfor %}
{% endblock %}
```

### Jinja2-Syntax

| Syntax | Bedeutung |
| --- | --- |
| `{{ variable }}` | Gibt einen Wert aus (HTML wird in `.html`-Dateien automatisch maskiert) |
| `{{ user.name }}` / `{{ user["name"] }}` | Attribut oder Schlüssel |
| `{{ value \| filter }}` | Ändert die Ausgabe mit einem Filter |
| `{% if %}` … `{% elif %}` … `{% else %}` … `{% endif %}` | Bedingung |
| `{% for x in items %}` … `{% else %}` … `{% endfor %}` | Schleife; `else` greift bei leerer Liste |
| `{% set name = "Anna" %}` | Variable im Template |
| `{% extends "base.html" %}` | Von einem Basis-Template erben |
| `{% block content %}` … `{% endblock %}` | Bereich, den ein Kind-Template füllen kann |
| `{{ super() }}` | Inhalt des Eltern-Blocks behalten |
| `{% include "partials/nav.html" %}` | Ein anderes Template einfügen |
| `{% macro %}` … `{% endmacro %}` | Wiederverwendbare Template-Funktion |
| `{# Kommentar #}` | Kommentar, wird nicht an den Browser geschickt |
| `{%- … -%}` | Leerraum vor / nach dem Tag entfernen |

Gängige Filter: `default("–")`, `lower`, `upper`, `title`, `capitalize`, `trim`, `length`, `truncate(50)`, `join(", ")`, `replace("a", "b")`, `round(2)`, `int`, `first`, `last`, `sort`, `unique`, `tojson`, `striptags`, `safe`.

In einer Schleife liefert `loop` die Werte `loop.index` (ab 1), `loop.index0` (ab 0), `loop.first`, `loop.last` und `loop.length`.

Tests prüfen einen Wert: `{% if user is defined %}`, `is none`, `is number`, `is string`, `is even`.

```html title="templates/macros.html"
{% macro input(name, label, type="text") %}
  <label for="{{ name }}">{{ label }}</label>
  <input type="{{ type }}" id="{{ name }}" name="{{ name }}">
{% endmacro %}
```

```html
{% from "macros.html" import input %}
{{ input("email", "E-Mail", type="email") }}
```

:::warning[`| safe` schaltet das Maskieren ab]

Nutze `| safe` oder `Markup()` nur für HTML, das du selbst erzeugt hast. Bei Benutzereingaben öffnet es Cross-Site-Scripting (XSS) die Tür.

:::

### Formulare

Ein einfaches HTML-Formular, verarbeitet mit `request.form`:

```python
from flask import flash, redirect, render_template, request, url_for


@app.route("/contact", methods=["GET", "POST"])
def contact():
    if request.method == "POST":
        email = request.form.get("email", "").strip()
        if not email:
            flash("Bitte gib eine E-Mail-Adresse ein.")
        else:
            flash("Danke!")
            return redirect(url_for("index"))
    return render_template("contact.html")
```

Für echte Projekte nutzt du **Flask-WTF**: Es prüft die Felder und ergänzt **CSRF-Schutz**, den Flask nicht von Haus aus mitbringt.

```python title="app/forms.py"
from flask_wtf import FlaskForm
from wtforms import EmailField, SubmitField
from wtforms.validators import DataRequired, Email


class ContactForm(FlaskForm):
    email = EmailField("E-Mail", validators=[DataRequired(), Email()])
    submit = SubmitField("Senden")
```

```html
<form method="post">
  {{ form.hidden_tag() }}
  {{ form.email.label }} {{ form.email() }}
  {{ form.submit() }}
</form>
```

In der View: `form = ContactForm()`, dann `if form.validate_on_submit(): …`. Nach einem erfolgreichen `POST` weiterleiten, damit ein Neuladen der Seite das Formular nicht doppelt abschickt.

### Sessions und Flash-Nachrichten

- `session` speichert kleine Werte für einen Benutzer zwischen Requests, zum Beispiel `session["user_id"] = 1`. Sie ist ein signiertes Cookie: Der Benutzer kann es lesen, aber nicht verändern. Nie sensible Daten darin speichern.
- `flash("Gespeichert!")` speichert eine Nachricht für den nächsten Request; das Template zeigt sie mit `get_flashed_messages()`.
- Beides braucht einen `SECRET_KEY`.

### Konfiguration und sensible Daten

Speichere keine Passwörter, Tokens oder den `SECRET_KEY` in deinem Code oder im Git. Lies sie aus Environment-Variablen, zum Beispiel aus einer `.env`-Datei, die in der `.gitignore` steht.

```python title="app/config.py"
import os


class Config:
    SECRET_KEY = os.environ["SECRET_KEY"]
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL", "sqlite:///app.db")
```

```bash title=".env (nicht committen)"
SECRET_KEY=change-me
DATABASE_URL=sqlite:///app.db
```

Ist `python-dotenv` installiert, lädt der `flask`-Befehl `.env` und `.flaskenv` automatisch. Einen starken Schlüssel erzeugst du mit `python -c "import secrets; print(secrets.token_hex(32))"`.

### Application Factory und Blueprints

Ein **Blueprint** bündelt zusammengehörige Routen, Templates und statische Dateien. Die **Application Factory** erzeugt die App in einer Funktion, was Konfiguration und Tests einfacher macht.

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

Starten mit `flask --app "app:create_app()" run --debug`. Mit Blueprints bekommen Endpunkte ein Präfix: `url_for("main.index")`.

### Datenbank mit Flask-SQLAlchemy

Flask hat keine eigene Datenbankschicht. **Flask-SQLAlchemy** ergänzt das ORM SQLAlchemy, **Flask-Migrate** die Migrationen.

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

In `create_app()` `db.init_app(app)` aufrufen.

| Aufgabe | Code |
| --- | --- |
| Alle Zeilen | `db.session.execute(db.select(Post)).scalars().all()` |
| Filtern | `db.select(Post).filter_by(title="Hi")` |
| Eine per ID oder 404 | `db.get_or_404(Post, post_id)` |
| Anlegen | `db.session.add(Post(title="Hi", body="…"))`, dann `db.session.commit()` |
| Ändern | `post.title = "Neu"`, dann `db.session.commit()` |
| Löschen | `db.session.delete(post)`, dann `db.session.commit()` |

Migrationen: einmal `flask db init`, dann nach jeder Model-Änderung `flask db migrate -m "Nachricht"` und `flask db upgrade`.

### Fehler-Handler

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

Ausführen mit `python -m pytest`.

## Nützliche Erweiterungen

| Erweiterung | Ergänzt |
| --- | --- |
| Flask-SQLAlchemy | Datenbank-Models und Abfragen |
| Flask-Migrate | Datenbank-Migrationen (Alembic) |
| Flask-WTF | Formulare, Validierung und CSRF-Schutz |
| Flask-Login | Benutzer-Sessions, Login und Logout |
| Flask-Mail | E-Mail-Versand |
| Flask-Limiter | Rate Limiting, zum Beispiel für Login-Formulare |

## Vor dem Livegang

:::warning[Checkliste]

- `.env` nie committen; nur eine `example.env` mit Platzhaltern committen.
- Im Livebetrieb nie mit `--debug` starten: Über den Debugger kann jeder Code auf dem Server ausführen.
- Einen langen, zufälligen `SECRET_KEY` aus einer Environment-Variable nutzen.
- Die App mit Gunicorn (`gunicorn "app:create_app()"`) hinter einem Webserver wie Nginx betreiben, nicht mit `flask run`.
- HTTPS nutzen und `SESSION_COOKIE_SECURE = True` sowie `SESSION_COOKIE_HTTPONLY = True` setzen.
- Jedes Formular, das Daten ändert, mit CSRF-Schutz (Flask-WTF) versehen.

:::

## Häufige Einsteigerfehler

| Fehler | Übliche Ursache |
| --- | --- |
| `Could not locate a Flask application` | Datei heißt nicht `app.py` / `wsgi.py`; `--app` nutzen |
| `TemplateNotFound` | Template liegt nicht im Ordner `templates/` |
| `BuildError` von `url_for` | Falscher Endpunkt-Name (Blueprints brauchen das Präfix: `main.index`) oder fehlendes Argument |
| `405 Method Not Allowed` | Route nennt `methods=["POST"]` nicht |
| `400 Bad Request` | `request.form["key"]` mit fehlendem Feld; `.get()` nutzen |
| `The session is unavailable because no secret key was set` | `SECRET_KEY` fehlt |
| `Working outside of application context` | Code braucht `with app.app_context():`, zum Beispiel zum Anlegen der Datenbanktabellen |
| Änderungen erscheinen nicht | Server nicht mit `--debug` gestartet, oder Browser-Cache |

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Django-Spickzettel für Einsteiger](./03-django-cheatsheet.md)
- [Flask-Dokumentation: Quickstart](https://flask.palletsprojects.com/en/stable/quickstart/)
- [Flask-Tutorial: eine Blog-App bauen](https://flask.palletsprojects.com/en/stable/tutorial/)
- [Jinja2: Template Designer Documentation](https://jinja.palletsprojects.com/en/stable/templates/)
- [Flask-SQLAlchemy Quick Start](https://flask-sqlalchemy.readthedocs.io/en/stable/quickstart/)
- [Flask: Deploying to production](https://flask.palletsprojects.com/en/stable/deploying/)
- [The Flask Mega-Tutorial von Miguel Grinberg](https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world)
