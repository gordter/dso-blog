---
id: django-cheatsheet
title: "Django-Spickzettel für Einsteiger"
sidebar_label: "Django-Spickzettel"
sidebar_class_name: sidebar-icon sidebar-icon--django
sidebar_position: 3
description: Die Django-Befehle, -Dateien und -Konzepte, die du als Einsteiger am häufigsten brauchst, vom neuen Projekt über Models, Views, Templates und den Admin bis zu den Einstellungen für den Livebetrieb.
toc_max_heading_level: 3
tags:
  - python
  - django
  - web-framework
  - cheatsheet
---

import Link from '@docusaurus/Link';

<Link id="django-spickzettel-für-einsteiger" />

# Django-Spickzettel für Einsteiger

Die Befehle, Dateien und Konzepte, die du beim Einstieg in Django am häufigsten brauchst.

:::info[Version]

Geschrieben für **Django 6.1** (aktuelle Version, August 2026), das **Python 3.12 oder neuer** voraussetzt. Fast alles hier funktioniert auch mit Django 5.2 LTS.

:::

## Inhaltsverzeichnis

- [Django-Spickzettel für Einsteiger](#django-spickzettel-für-einsteiger)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Einrichtung](#einrichtung)
  - [Die wichtigsten Befehle](#die-wichtigsten-befehle)
  - [Projektstruktur](#projektstruktur)
  - [Wichtige Einstellungen](#wichtige-einstellungen)
  - [Konzepte](#konzepte)
    - [MVT: Model, View, Template](#mvt-model-view-template)
    - [Der Request-Response-Zyklus](#der-request-response-zyklus)
    - [Models und das ORM](#models-und-das-orm)
    - [QuerySets: Daten lesen und schreiben](#querysets-daten-lesen-und-schreiben)
    - [Migrationen](#migrationen)
    - [Views](#views)
    - [URLs](#urls)
    - [Templates](#templates)
    - [Formulare](#formulare)
    - [Der Admin](#der-admin)
    - [Statische Dateien und Medien](#statische-dateien-und-medien)
    - [Authentifizierung](#authentifizierung)
    - [Tests](#tests)
  - [Einstellungen und sensible Daten](#einstellungen-und-sensible-daten)
  - [Häufige Einsteigerfehler](#häufige-einsteigerfehler)
  - [Weiterführende Links](#weiterführende-links)

## Einrichtung

```bash
# 1. Virtuelle Umgebung anlegen und aktivieren
python -m venv .venv
source .venv/bin/activate.fish

# 2. Django installieren und Abhängigkeiten festhalten
python -m pip install django
python -m pip freeze > requirements.txt

# 3. Projekt im aktuellen Ordner anlegen (auf den Punkt achten)
django-admin startproject config .

# 4. Eine App anlegen
python manage.py startapp blog

# 5. Datenbanktabellen anlegen und Entwicklungsserver starten
python manage.py migrate
python manage.py runserver         # http://127.0.0.1:8000
```

:::tip[Projekt vs. App]

Ein **Projekt** ist die ganze Website: Einstellungen, Root-URLs, Deployment. Eine **App** ist eine Funktion davon (Blog, Shop, Konten) mit eigenen Models, Views und Templates. Ein Projekt hat meist mehrere Apps.

:::

## Die wichtigsten Befehle

Alle Befehle laufen als `python manage.py <befehl>` im Ordner, in dem `manage.py` liegt.

| Befehl | Was er macht |
| --- | --- |
| `runserver` | Startet den Entwicklungsserver auf Port 8000 (`runserver 8080` für einen anderen Port) |
| `startapp <name>` | Legt einen neuen App-Ordner an |
| `makemigrations` | Erstellt Migrationsdateien aus deinen Model-Änderungen |
| `migrate` | Wendet Migrationen auf die Datenbank an |
| `showmigrations` | Listet alle Migrationen und ob sie angewendet sind |
| `sqlmigrate <app> <nummer>` | Zeigt das SQL, das eine Migration ausführt |
| `createsuperuser` | Legt einen Admin-Benutzer für `/admin/` an |
| `changepassword <benutzer>` | Setzt ein neues Passwort für einen Benutzer |
| `shell` | Python-Shell mit geladenem Projekt; Models und gängige Hilfsmittel sind automatisch importiert |
| `dbshell` | Öffnet den Kommandozeilen-Client der Datenbank |
| `check` | Sucht nach Problemen im Projekt |
| `check --deploy` | Prüft die Einstellungen auf Sicherheit im Livebetrieb |
| `test` | Führt die Tests aus |
| `collectstatic` | Kopiert alle statischen Dateien nach `STATIC_ROOT` für den Livebetrieb |
| `dumpdata` / `loaddata` | Exportiert / importiert Daten als JSON-Fixtures |
| `flush` | Löscht alle Daten, behält die Tabellen |
| `help <befehl>` | Zeigt alle Optionen eines Befehls |

:::note[Der Alltags-Ablauf]

Model ändern → `makemigrations` → `migrate` → `runserver`.

:::

## Projektstruktur

```text
mysite/
├── manage.py               # Kommandozeilen-Werkzeug für dieses Projekt
├── requirements.txt
├── .env                    # sensible Daten, nie committen
├── config/                 # das Projekt-Paket
│   ├── settings.py         # alle Einstellungen
│   ├── urls.py             # Root-URL-Konfiguration
│   ├── asgi.py             # Einstiegspunkt für asynchrone Server
│   └── wsgi.py             # Einstiegspunkt für WSGI-Server (Gunicorn)
└── blog/                   # eine App
    ├── migrations/         # erzeugte Datenbankänderungen, committen
    ├── templates/blog/     # Templates, nach App-Namen getrennt
    ├── static/blog/        # CSS, JS, Bilder, nach App-Namen getrennt
    ├── admin.py            # registriert Models im Admin
    ├── apps.py             # App-Konfiguration
    ├── models.py           # Datenbank-Models
    ├── views.py            # Request-Handler
    ├── urls.py             # App-URLs (selbst anlegen)
    ├── forms.py            # Formulare (selbst anlegen)
    └── tests.py            # Tests
```

## Wichtige Einstellungen

| Einstellung | Zweck |
| --- | --- |
| `INSTALLED_APPS` | Jede App muss hier stehen, auch deine eigene (`"blog"`) |
| `DATABASES` | Datenbankverbindung; standardmäßig SQLite |
| `DEBUG` | Ausführliche Fehlerseiten; `True` nur in der Entwicklung |
| `SECRET_KEY` | Signiert Sessions und Tokens; geheim halten |
| `ALLOWED_HOSTS` | Domains, unter denen die Seite laufen darf; Pflicht bei `DEBUG = False` |
| `TEMPLATES` | Wo und wie Templates gefunden werden |
| `STATIC_URL` / `STATIC_ROOT` | URL und Zielordner für statische Dateien |
| `MEDIA_URL` / `MEDIA_ROOT` | URL und Ordner für von Benutzern hochgeladene Dateien |
| `LANGUAGE_CODE` / `TIME_ZONE` | Sprache und Zeitzone, zum Beispiel `"de-de"` und `"Europe/Berlin"` |

## Konzepte

### MVT: Model, View, Template

Django folgt dem Muster **Model – View – Template**:

- **Model**: die Daten und ihre Regeln, gespeichert in der Datenbank.
- **View**: nimmt einen Request entgegen, holt Daten aus den Models und gibt eine Response zurück.
- **Template**: das HTML, das die Daten anzeigt.

### Der Request-Response-Zyklus

1. Der Browser fragt eine URL an.
2. Die **Middleware** verarbeitet den Request (Sessions, Authentifizierung, CSRF, Sicherheits-Header).
3. Die **URLconf** (`urls.py`) findet die passende View.
4. Die **View** liest oder schreibt Daten über das **ORM**.
5. Die View rendert ein **Template** und gibt eine `HttpResponse` zurück.
6. Die Middleware verarbeitet die Response, dann geht sie zurück an den Browser.

### Models und das ORM

Ein Model ist eine Python-Klasse; jedes Attribut ist eine Spalte in der Datenbank. Das **ORM** (Object-Relational Mapper) übersetzt Python-Code in SQL.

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

Gängige Feldtypen: `CharField`, `TextField`, `IntegerField`, `DecimalField`, `BooleanField`, `DateField`, `DateTimeField`, `EmailField`, `URLField`, `SlugField`, `FileField`, `ImageField`, `JSONField`.

Beziehungen: `ForeignKey` (viele zu eins), `ManyToManyField`, `OneToOneField`.

### QuerySets: Daten lesen und schreiben

| Aufgabe | Code |
| --- | --- |
| Alle Objekte | `Post.objects.all()` |
| Filtern | `Post.objects.filter(published=True)` |
| Ausschließen | `Post.objects.exclude(published=True)` |
| Ein Objekt | `Post.objects.get(pk=1)` (Fehler bei keinem oder mehreren) |
| Enthält, ohne Groß-/Kleinschreibung | `Post.objects.filter(title__icontains="django")` |
| Vergleiche | `filter(created_at__year=2026)`, `__gte`, `__lt`, `__in` |
| Über eine Beziehung | `Post.objects.filter(author__username="anna")` |
| Sortieren | `order_by("-created_at")` |
| Zählen / vorhanden | `.count()`, `.exists()` |
| Erstes / letztes | `.first()`, `.last()` |
| Anlegen | `Post.objects.create(title="Hi", slug="hi", body="…", author=user)` |
| Ändern | `post.title = "Neu"`, dann `post.save()` |
| Viele ändern | `Post.objects.filter(published=False).update(published=True)` |
| Löschen | `post.delete()` |
| Zusätzliche Abfragen vermeiden | `select_related("author")`, `prefetch_related("tags")` |

:::tip

QuerySets sind **lazy**: Django fragt die Datenbank erst ab, wenn du das Ergebnis benutzt, zum Beispiel in einer Schleife oder mit `list()`.

:::

### Migrationen

Migrationen sind Dateien, die Änderungen am Datenbankschema beschreiben. `makemigrations` erzeugt sie aus deinen Models, `migrate` wendet sie an. Migrationsdateien gehören ins Git; bereits angewendete Migrationen nicht mehr ändern.

### Views

Eine View ist eine Funktion oder Klasse, die einen Request entgegennimmt und eine Response zurückgibt.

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

Dasselbe mit **klassenbasierten Views**, die bei häufigen Fällen Code sparen:

```python
from django.views.generic import DetailView, ListView


class PostListView(ListView):
    queryset = Post.objects.filter(published=True)
    template_name = "blog/post_list.html"
    context_object_name = "posts"
```

Nützliche generische Views: `ListView`, `DetailView`, `CreateView`, `UpdateView`, `DeleteView`, `TemplateView`, `FormView`.

Nützliche Abkürzungen: `render()`, `redirect()`, `get_object_or_404()`, `reverse()`.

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

Pfad-Konverter: `<int:id>`, `<str:name>`, `<slug:slug>`, `<uuid:id>`, `<path:rest>`.

Gib jeder URL einen `name` und verweise über den Namen darauf, nie über einen fest eingetragenen Pfad: `reverse("blog:post_detail", args=[post.slug])` in Python, `{% url "blog:post_detail" post.slug %}` in Templates.

### Templates

```html title="blog/templates/blog/post_list.html"
{% extends "base.html" %}

{% block content %}
  <h1>Beiträge</h1>
  {% for post in posts %}
    <article>
      <h2><a href="{% url 'blog:post_detail' post.slug %}">{{ post.title }}</a></h2>
      <p>{{ post.body|truncatewords:30 }}</p>
      <small>{{ post.created_at|date:"d.m.Y" }}</small>
    </article>
  {% empty %}
    <p>Noch keine Beiträge.</p>
  {% endfor %}
{% endblock %}
```

| Syntax | Bedeutung |
| --- | --- |
| `{{ variable }}` | Gibt einen Wert aus (HTML wird automatisch maskiert) |
| `{{ value\|filter }}` | Ändert die Ausgabe, zum Beispiel `lower`, `date`, `default`, `length`, `truncatewords` |
| `{% tag %}` | Logik: `if`, `for`, `url`, `block`, `extends`, `include`, `csrf_token`, `static` |
| `{# Kommentar #}` | Kommentar |
| `{% load static %}` | Aktiviert `{% static "blog/style.css" %}` |
| `{% partialdef name %}` / `{% partial name %}` | Kleines Fragment im selben Template definieren und wiederverwenden (neu in Django 6.0) |

Template-Vererbung: `base.html` legt `{% block %}`-Bereiche fest, und Kind-Templates füllen sie mit `{% extends "base.html" %}`.

### Formulare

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
  <button type="submit">Speichern</button>
</form>
```

Jedes `POST`-Formular braucht `{% csrf_token %}`. Nach einem erfolgreichen `POST` weiterleiten statt rendern, damit ein Neuladen der Seite das Formular nicht doppelt abschickt.

### Der Admin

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

`createsuperuser` ausführen, dann unter `/admin/` anmelden.

### Statische Dateien und Medien

- **Statische Dateien** sind dein eigenes CSS, JavaScript und deine Bilder. Sie liegen in `<app>/static/<app>/`, werden mit `{% static %}` geladen, und für den Livebetrieb läuft `collectstatic`.
- **Mediendateien** laden Benutzer hoch; sie liegen in `MEDIA_ROOT`. Ihren Namen und Inhalten nie vertrauen.

### Authentifizierung

Django bringt Benutzer, Gruppen, Rechte, Sessions und Passwort-Hashing mit (`django.contrib.auth`).

- `@login_required` schützt eine Funktions-View, `LoginRequiredMixin` eine klassenbasierte View.
- `request.user` ist der aktuelle Benutzer; `request.user.is_authenticated` prüft die Anmeldung.
- `path("accounts/", include("django.contrib.auth.urls"))` fügt Views für Login, Logout und Passwort-Zurücksetzen hinzu.
- Neues Projekt? Ein eigenes User-Model vor dem ersten `migrate` festlegen; später ist der Wechsel schwierig.

### Tests

```python title="blog/tests.py"
from django.test import TestCase
from django.urls import reverse


class PostListTests(TestCase):
    def test_list_page_loads(self):
        response = self.client.get(reverse("blog:post_list"))
        self.assertEqual(response.status_code, 200)
```

Ausführen mit `python manage.py test`. Jeder Test läuft in einer eigenen Transaktion auf einer separaten Testdatenbank.

## Einstellungen und sensible Daten

Speichere keine Passwörter, Tokens oder den `SECRET_KEY` in deinem Code oder im Git. Lies sie aus Environment-Variablen, zum Beispiel aus einer `.env`-Datei, die in der `.gitignore` steht.

```python title="config/settings.py"
import os

SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = os.environ.get("DJANGO_DEBUG", "False") == "True"
ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "").split(",")
```

```bash title=".env (nicht committen)"
DJANGO_SECRET_KEY=change-me
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
```

:::warning[Vor dem Livegang]

- `.env` nie committen; nur eine `example.env` mit Platzhaltern committen.
- `DEBUG = False` setzen und `ALLOWED_HOSTS` ausfüllen.
- `python manage.py check --deploy` ausführen und die Warnungen beheben.
- Die App mit Gunicorn oder Uvicorn hinter einem Webserver wie Nginx betreiben, nicht mit `runserver`.
- HTTPS nutzen und `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE` und `CSRF_COOKIE_SECURE` setzen.

:::

## Häufige Einsteigerfehler

| Fehler | Übliche Ursache |
| --- | --- |
| `no such table` | `makemigrations` und `migrate` vergessen |
| Model-Änderungen wirken nicht | App fehlt in `INSTALLED_APPS`, oder keine neue Migration |
| `TemplateDoesNotExist` | Falscher Pfad; Templates gehören nach `<app>/templates/<app>/` |
| `NoReverseMatch` | Falscher URL-Name, fehlender `app_name`-Namespace oder fehlendes Argument |
| `CSRF verification failed` | `{% csrf_token %}` fehlt im Formular |
| `DoesNotExist` | `.get()` hat nichts gefunden; in Views `get_object_or_404()` nutzen |
| `DisallowedHost` | Domain fehlt in `ALLOWED_HOSTS` |
| Statische Dateien fehlen im Livebetrieb | `collectstatic` nicht ausgeführt, oder der Webserver liefert `STATIC_ROOT` nicht aus |

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Flask + Jinja2-Spickzettel für Einsteiger](./04-flask-jinja-cheatsheet.md)
- [Django-Tutorial: Writing your first Django app](https://docs.djangoproject.com/en/6.1/intro/tutorial01/)
- [Referenz zu django-admin und manage.py](https://docs.djangoproject.com/en/6.1/ref/django-admin/)
- [QuerySet-API-Referenz](https://docs.djangoproject.com/en/6.1/ref/models/querysets/)
- [Eingebaute Template-Tags und -Filter](https://docs.djangoproject.com/en/6.1/ref/templates/builtins/)
- [Deployment-Checkliste](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)
- [Django Girls Tutorial (auch auf Deutsch)](https://tutorial.djangogirls.org/de/)
