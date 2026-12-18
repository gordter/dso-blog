---
id: javascript-to-python-fundamentals
title: "JavaScript → Python: Die Grundlagen"
sidebar_label: "JS → Python: Grundlagen"
sidebar_class_name: sidebar-icon sidebar-icon--js
sidebar_position: 1
description: Ein Leitfaden für JavaScript-Entwickler, die Python lernen. Er zeigt, wie sich Variablen, Datentypen, Strings, Operatoren, Kontrollfluss, Collections, Funktionen, Module, Klassen und Fehlerbehandlung in beiden Sprachen unterscheiden.
toc_max_heading_level: 3
tags:
  - python
  - javascript
  - migration
  - fundamentals
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Link from '@docusaurus/Link';

<Link id="javascript--python-die-grundlagen" />

# JavaScript → Python: Die Grundlagen

Diese Seite richtet sich an Entwickler, die JavaScript bereits beherrschen und nun Python lernen. Gemeinsamkeiten der beiden Sprachen werden übersprungen. Im Mittelpunkt stehen die Stellen, an denen Ihre JavaScript-Gewohnheiten Sie in Python **in die Irre führen**.

:::info[Voraussetzungen]

Die Beispiele beziehen sich auf **Python 3.10+** und modernes JavaScript (ES2022+).

:::

:::tip[Zusammenfassung in einem Satz]

JavaScript bemüht sich, unpassende Typen irgendwie zusammenarbeiten zu lassen. Python ist ebenfalls **dynamisch typisiert**, aber **stark typisiert**: Statt zu raten, was Sie gemeint haben, löst es einen Fehler aus.

:::

---

## Inhaltsverzeichnis

- [JavaScript → Python: Die Grundlagen](#javascript--python-die-grundlagen)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Die wichtigsten Unterschiede auf einen Blick](#die-wichtigsten-unterschiede-auf-einen-blick)
  - [Variablen](#variablen)
    - [Kein Schlüsselwort zur Deklaration](#kein-schlüsselwort-zur-deklaration)
    - [Es gibt kein `const`](#es-gibt-kein-const)
    - [Namenskonventionen](#namenskonventionen)
    - [Gültigkeitsbereich: kein Block-Scope](#gültigkeitsbereich-kein-block-scope)
    - [Kein Hoisting](#kein-hoisting)
    - [Entpacken (Destructuring)](#entpacken-destructuring)
    - [Type Hints sind optional und werden nicht erzwungen](#type-hints-sind-optional-und-werden-nicht-erzwungen)
  - [Datentypen](#datentypen)
    - [Zuordnung der Typen](#zuordnung-der-typen)
    - [Zahlen: `int` und `float`](#zahlen-int-und-float)
    - [`None` ersetzt `null` und `undefined`](#none-ersetzt-null-und-undefined)
    - [Wahrheitswerte (Truthiness)](#wahrheitswerte-truthiness)
    - [Typen prüfen](#typen-prüfen)
    - [Typumwandlung ist explizit und streng](#typumwandlung-ist-explizit-und-streng)
    - [Runden](#runden)
    - [Tupel und das abschließende Komma](#tupel-und-das-abschließende-komma)
  - [Strings](#strings)
    - [Literale](#literale)
    - [f-Strings ersetzen Template-Literale](#f-strings-ersetzen-template-literale)
    - [Indizierung und Slicing](#indizierung-und-slicing)
    - [Entsprechende Methoden](#entsprechende-methoden)
    - [Strings sind Sequenzen](#strings-sind-sequenzen)
    - [Unicode-Länge](#unicode-länge)
    - [Implizite Verkettung von Literalen](#implizite-verkettung-von-literalen)
  - [Operatoren](#operatoren)
    - [Arithmetik](#arithmetik)
    - [Vergleiche](#vergleiche)
    - [Verkettete Vergleiche](#verkettete-vergleiche)
    - [Logische Operatoren sind Wörter](#logische-operatoren-sind-wörter)
    - [Mitgliedschaft: `in` und `not in`](#mitgliedschaft-in-und-not-in)
    - [Zuweisungsoperatoren](#zuweisungsoperatoren)
    - [Spread → Entpacken](#spread--entpacken)
    - [Bitweise Operatoren](#bitweise-operatoren)
    - [Weitere Schlüsselwort-Operatoren](#weitere-schlüsselwort-operatoren)
  - [Kontrollfluss](#kontrollfluss)
    - [if / elif / else](#if--elif--else)
    - [match / case](#match--case)
    - [for-Schleifen](#for-schleifen)
    - [while-Schleifen](#while-schleifen)
    - [Der Walross-Operator](#der-walross-operator)
  - [Collections](#collections)
    - [Listen](#listen)
    - [Comprehensions](#comprehensions)
    - [Tupel](#tupel)
    - [Sets](#sets)
    - [Dictionaries](#dictionaries)
  - [Funktionen](#funktionen)
    - [Funktionen definieren](#funktionen-definieren)
    - [Parameter und Standardwerte](#parameter-und-standardwerte)
    - [*args und **kwargs](#args-und-kwargs)
    - [Gültigkeitsbereiche und Closures](#gültigkeitsbereiche-und-closures)
    - [exec und eval](#exec-und-eval)
  - [Module](#module)
    - [Importieren](#importieren)
    - [Pakete](#pakete)
    - [`__name__ == "__main__"`](#__name__--__main__)
    - [Abhängigkeiten und virtuelle Umgebungen](#abhängigkeiten-und-virtuelle-umgebungen)
  - [Objektorientierte Programmierung](#objektorientierte-programmierung)
    - [Klassen](#klassen)
    - [Vererbung](#vererbung)
    - [Sichtbarkeit und Properties](#sichtbarkeit-und-properties)
    - [Statische Methoden und Klassenmethoden](#statische-methoden-und-klassenmethoden)
    - [Funktionen und Methoden](#funktionen-und-methoden)
    - [Magic Methods](#magic-methods)
    - [Dataclasses](#dataclasses)
  - [Fehlerbehandlung](#fehlerbehandlung)
    - [try / except / else / finally](#try--except--else--finally)
    - [Ausnahmen auslösen](#ausnahmen-auslösen)
    - [Kontextmanager: `with`](#kontextmanager-with)
    - [„Easier to ask forgiveness than permission“](#easier-to-ask-forgiveness-than-permission)
  - [Spickzettel](#spickzettel)
  - [Weiterführende Links](#weiterführende-links)

## Die wichtigsten Unterschiede auf einen Blick

- **Keine Deklarationen:** Variablen entstehen durch Zuweisung (`x = 1`). Es gibt kein `let`, `const` oder `var` und auch keine echten Konstanten.
- **Kein Block-Scope:** Variablen aus `if`- und `for`-Blöcken bleiben danach sichtbar. Nur Funktionen, Klassen und Module bilden einen eigenen Gültigkeitsbereich.
- **Keine stille Typumwandlung:** `"5" + 5` löst einen `TypeError` aus, und `int("42px")` einen `ValueError`.
- **Ein einziger Nullwert:** `None` ersetzt `null` und `undefined`. Fehlende Schlüssel lösen einen `KeyError` aus, statt `undefined` zu liefern.
- **Leere Collections sind falsy:** `[]` und `{}` gelten in Python als falsch.
- **`==` ist bereits strikt:** Es gibt kein `===`. `==` vergleicht Listen und Dicts nach Inhalt, `is` prüft die Identität.
- **Wörter statt Symbole:** `and`, `or` und `not` statt `&&`, `||` und `!`. Der ternäre Ausdruck lautet `a if cond else b`.
- **Kein `++` und `--`:** Schreiben Sie `x += 1`.
- **Andere Arithmetik:** `//` teilt ganzzahlig, `-7 % 3` ergibt `2`, `round(2.5)` ergibt `2`, und Division durch null löst einen Fehler aus.
- **Mächtigere Strings:** f-Strings (`f"{x:.2f}"`), negative Indizes (`s[-1]`) und Slicing (`s[1:4]`) ersetzen viele Methoden.
- **Einrückung ist Syntax:** Blöcke beginnen mit `:` und werden durch Einrückung bestimmt. Aus `else if` wird `elif`, und `match` ersetzt `switch`, ohne Durchfallen.
- **Schleifen durchlaufen Elemente:** `for x in items` liefert Werte. Gezählt wird mit `range()`, Indizes liefert `enumerate()`. Ein `do...while` gibt es nicht.
- **Listenmethoden, die die Liste ändern, liefern `None`:** `lst.sort()` sortiert direkt, und zwar numerisch, und gibt `None` zurück. Für eine neue Liste verwenden Sie `sorted(lst)`.
- **`{}` ist ein leeres Dict:** Ein leeres Set schreibt man `set()`, und Sets behalten die Einfügereihenfolge nicht bei.
- **Strenge Funktionsaufrufe:** Fehlende oder überzählige Argumente lösen einen `TypeError` aus. Jedes Argument lässt sich per Name übergeben, `*args` und `**kwargs` sammeln den Rest.
- **Standardwerte werden einmal ausgewertet:** Verwenden Sie nie `[]` oder `{}` als Standardwert. Nehmen Sie `None` und erzeugen Sie das Objekt in der Funktion.
- **Explizites `self`, gebundene Methoden:** Methoden erhalten `self` als ersten Parameter, und `obj.method` behält sein Objekt, daher gibt es kein `this`-Problem.
- **Magic Methods:** `__repr__`, `__eq__`, `__len__`, `__add__` und weitere verbinden Ihre Klassen mit Operatoren und eingebauten Funktionen.
- **`try` / `except`:** Ausnahmen werden nach Typ abgefangen, `raise` ersetzt `throw`, und `with` übernimmt das Aufräumen.
- **Kein `export`:** Jeder Name auf oberster Ebene eines Moduls ist importierbar. Virtuelle Umgebungen ersetzen `node_modules`.

---

## Variablen

### Kein Schlüsselwort zur Deklaration

Python kennt kein `let`, `const` oder `var`. Eine Variable entsteht durch Zuweisung.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js title="variables.js"
let count = 0;
const API_URL = "https://example.com";
var legacy = true; // in modernem Code vermeiden
```

</TabItem>
<TabItem value="py" label="Python" default>

```python title="variables.py"
count = 0
API_URL = "https://example.com"  # Konstante nur per Konvention
```

</TabItem>
</Tabs>

### Es gibt kein `const`

Python kann nicht verhindern, dass ein Name neu zugewiesen wird. Konstanten werden durch `UPPER_SNAKE_CASE` gekennzeichnet. Typprüfer wie mypy oder Pyright können zusätzlich `typing.Final` durchsetzen, der Interpreter ignoriert es zur Laufzeit jedoch.

```python
from typing import Final

MAX_RETRIES: Final = 3
MAX_RETRIES = 5  # läuft problemlos; nur ein Typprüfer meldet einen Fehler
```

:::note

`const` in JavaScript verhindert, dass ein Name neu zugewiesen wird, friert den Wert aber nicht ein. In Python gilt dasselbe. Für einen unveränderlichen Wert verwenden Sie einen unveränderlichen Typ: ein `tuple` statt einer `list` oder ein `frozenset` statt eines `set`.

:::

### Namenskonventionen

| Konzept | JavaScript | Python ([PEP 8](https://peps.python.org/pep-0008/)) |
| --- | --- | --- |
| Variablen und Funktionen | `camelCase` | `snake_case` |
| Klassen | `PascalCase` | `PascalCase` |
| Konstanten | `UPPER_SNAKE_CASE` | `UPPER_SNAKE_CASE` |
| „Private“ Member | `#field` (wirklich privat) | `_name` (nur Konvention) |

### Gültigkeitsbereich: kein Block-Scope

Dies ist die größte Umstellung gegenüber JavaScript. In Python erzeugen `if`-, `for`-, `while`- und `with`-Blöcke **keinen eigenen Gültigkeitsbereich**. Das tun nur Funktionen, Klassen und Module.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
if (true) {
  let message = "hi";
}
console.log(message); // ReferenceError

for (let i = 0; i < 3; i++) {}
console.log(i); // ReferenceError
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
if True:
    message = "hi"
print(message)  # "hi": die Variable überlebt den Block

for i in range(3):
    pass
print(i)  # 2: die Schleifenvariable existiert weiterhin
```

</TabItem>
</Tabs>

Um eine Variable aus einem umgebenden Gültigkeitsbereich **neu zuzuweisen**, müssen Sie das ausdrücklich angeben:

```python
counter = 0

def increment():
    global counter      # Variable auf Modulebene
    counter += 1

def make_counter():
    total = 0
    def inc():
        nonlocal total  # Variable der umgebenden Funktion
        total += 1
        return total
    return inc
```

:::warning[`UnboundLocalError`]

Weist eine Funktion einem Namen irgendwo in ihrem Rumpf einen Wert zu, behandelt Python diesen Namen **in der gesamten Funktion als lokal**. Wird er vor der Zuweisung gelesen, entsteht ein `UnboundLocalError`, selbst wenn es eine globale Variable mit demselben Namen gibt. Verwenden Sie `global` oder `nonlocal`, wenn Sie die äußere Variable meinen.

:::

### Kein Hoisting

Python wird von oben nach unten ausgeführt. Wird ein Name vor seiner Zuweisung verwendet, löst das einen `NameError` aus. Ein Gegenstück zum Hoisting von `var` oder zur Temporal Dead Zone gibt es nicht.

### Entpacken (Destructuring)

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const [a, b] = [1, 2];
[a, b] = [b, a];              // tauschen (mit let)
const [first, ...rest] = [1, 2, 3, 4];
const { name, age } = user;   // Objekt-Destructuring
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
a, b = 1, 2
a, b = b, a                   # tauschen, ohne Hilfsvariable
first, *rest = [1, 2, 3, 4]   # rest == [2, 3, 4]
*init, last = [1, 2, 3, 4]    # funktioniert an jeder Position

# Für Dicts gibt es kein Destructuring; Werte explizit auslesen:
name, age = user["name"], user["age"]
```

</TabItem>
</Tabs>

### Type Hints sind optional und werden nicht erzwungen

Pythons Type Hints sehen aus wie TypeScript, verhalten sich aber wie JSDoc-Kommentare. Der Interpreter **prüft sie nicht**.

```python
age: int = 30
age = "thirty"  # läuft problemlos; mypy oder Pyright würden es melden
```

---

## Datentypen

### Zuordnung der Typen

| JavaScript | Python | Hinweise |
| --- | --- | --- |
| `number` | `int`, `float` | Python trennt Ganzzahlen und Gleitkommazahlen |
| `bigint` | `int` | `int` hat in Python **beliebige Genauigkeit** |
| `string` | `str` | In beiden Sprachen unveränderlich |
| `boolean` (`true` / `false`) | `bool` (`True` / `False`) | Großgeschrieben. `bool` ist eine Unterklasse von `int` |
| `null`, `undefined` | `None` | Python hat nur einen „Nichts“-Wert |
| `symbol` | — | Kein direktes Gegenstück |
| `Array` | `list` | Veränderlich und geordnet |
| — | `tuple` | Unveränderlich und geordnet: `(1, 2)` |
| `Object` / `Map` | `dict` | Schlüssel können beliebige hashbare Werte sein, nicht nur Strings |
| `Set` | `set`, `frozenset` | `frozenset` ist unveränderlich |
| `Uint8Array` | `bytes`, `bytearray` | Binärdaten |

### Zahlen: `int` und `float`

```python
type(7)      # <class 'int'>
type(7.0)    # <class 'float'>

7 / 2        # 3.5   echte Division liefert immer ein float
7 // 2       # 3     ganzzahlige Division (abgerundet)
2 ** 100     # 1267650600228229401496703205376 (exakt)
```

In JavaScript ergibt `2 ** 100` die Näherung `1.2676506002282294e+30`. Python-Ganzzahlen laufen nie über, und es gibt kein `Number.MAX_SAFE_INTEGER`, auf das Sie achten müssten.

:::danger[Division durch null löst einen Fehler aus]

JavaScript liefert `Infinity` oder `NaN`. Python löst sowohl bei `1 / 0` als auch bei `1.0 / 0.0` einen `ZeroDivisionError` aus. Wenn Sie diese Sonderwerte bewusst benötigen, verwenden Sie `float("inf")` und `float("nan")` und prüfen Sie sie mit `math.isinf()` und `math.isnan()`.

:::

### `None` ersetzt `null` und `undefined`

```python
result = None

if result is None:      # die idiomatische Prüfung
    ...
```

Das Lesen eines fehlenden Dict-Schlüssels liefert **nicht** `None`, so wie JavaScript `undefined` liefert, sondern löst einen `KeyError` aus. Verwenden Sie `.get()`, wenn der Schlüssel fehlen kann:

```python
user = {"name": "Ada"}
user["email"]                  # KeyError
user.get("email")              # None
user.get("email", "n/a")       # "n/a"
```

Bei Objekten gilt dasselbe: Der Zugriff auf ein nicht vorhandenes Attribut löst einen `AttributeError` aus.

### Wahrheitswerte (Truthiness)

Die „falsy“-Werte unterscheiden sich an einer wichtigen Stelle: **Leere Collections sind in Python falsy**.

| Wert | JavaScript | Python |
| --- | --- | --- |
| `0`, `0.0` | falsy | falsy |
| `""` (leerer String) | falsy | falsy |
| `null` / `undefined` / `None` | falsy | falsy |
| `NaN` | falsy | **truthy** |
| `[]` (leere Liste) | **truthy** | falsy |
| `{}` (leeres Objekt bzw. Dict) | **truthy** | falsy |
| `"0"`, `"False"` | truthy | truthy |

```python
items = []
if not items:           # idiomatische Prüfung auf „leer“
    print("nichts zu tun")
```

### Typen prüfen

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
typeof 42;              // "number"
typeof null;            // "object" (historische Eigenheit)
Array.isArray([1, 2]);  // true
x instanceof Date;
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
type(42)                       # <class 'int'>
type(None)                     # <class 'NoneType'>
isinstance([1, 2], list)       # True
isinstance(3, (int, float))    # True: akzeptiert ein Tupel von Typen
isinstance(True, int)          # True: bool ist eine Unterklasse von int
```

</TabItem>
</Tabs>

:::tip

Bevorzugen Sie `isinstance()` gegenüber `type(x) == ...`, denn `isinstance()` berücksichtigt auch Unterklassen.

:::

### Typumwandlung ist explizit und streng

| Ziel | JavaScript | Python |
| --- | --- | --- |
| String → Ganzzahl | `parseInt("42px")` → `42` | `int("42px")` → `ValueError` |
| String → Zahl | `Number("")` → `0` | `int("")` → `ValueError` |
| String → Gleitkommazahl | `parseFloat("3.14")` | `float("3.14")` |
| Zahl → String | `String(42)`, `` `${n}` `` | `str(42)`, `f"{n}"` |
| In Boolean | `Boolean(x)`, `!!x` | `bool(x)` |
| Zahlenbasis | `parseInt("ff", 16)` | `int("ff", 16)` |

Python wandelt Typen niemals stillschweigend um:

```python
"5" + 5          # TypeError: can only concatenate str (not "int") to str
"5" + str(5)     # "55"
int("5") + 5     # 10
```

### Runden

`round()` verwendet **kaufmännisches Runden zur geraden Zahl** (Banker's Rounding), was JavaScript-Entwickler überraschen kann:

```python
round(2.5)         # 2   (JS: Math.round(2.5) → 3)
round(3.5)         # 4
round(3.14159, 2)  # 3.14
```

### Tupel und das abschließende Komma

```python
point = (3, 4)
single = (5,)    # ein einelementiges Tupel braucht das Komma
not_tuple = (5)  # nur die Ganzzahl 5 in Klammern
```

---

## Strings

### Literale

| Merkmal | JavaScript | Python |
| --- | --- | --- |
| Einfache oder doppelte Anführungszeichen | `'a'`, `"a"` | `'a'`, `"a"` (kein Unterschied) |
| Mehrzeilig | `` `Zeile 1↵Zeile 2` `` | `"""Zeile 1↵Zeile 2"""` |
| Interpolation | `` `Hallo ${name}` `` | `f"Hallo {name}"` |
| Raw (ohne Escapes) | `` String.raw`\d+` `` | `r"\d+"` |
| Bytes | `new TextEncoder().encode("hi")` | `b"hi"` |

### f-Strings ersetzen Template-Literale

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const name = "Ada";
const price = 9.5;
`Hallo ${name}, Summe: ${price.toFixed(2)}`;
`${(0.256 * 100).toFixed(1)}%`;
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
name = "Ada"
price = 9.5
f"Hallo {name}, Summe: {price:.2f}"   # 'Hallo Ada, Summe: 9.50'
f"{0.256:.1%}"                         # '25.6%'
f"{1234567:,}"                         # '1,234,567'
f"{name!r}"                            # "'Ada'" (repr des Werts)
f"{price=}"                            # 'price=9.5' (praktisch zum Debuggen)
```

</TabItem>
</Tabs>

Der Teil nach dem `:` ist die [Format Specification Mini-Language](https://docs.python.org/3/library/string.html#formatspec) (englisch). Sie ersetzt die meisten Anwendungsfälle von `toFixed()`, `padStart()` und `toLocaleString()`.

:::note

Das Format `{:,}` verwendet immer das Komma als Tausendertrennzeichen. Für deutsche Zahlenformate (`1.234.567,89`) nutzen Sie das Modul `locale` oder eine Bibliothek wie Babel.

:::

### Indizierung und Slicing

Python-Strings unterstützen negative Indizes und Slicing.

```python
s = "JavaScript"

s[0]        # 'J'
s[-1]       # 't'        (JS: s.at(-1))
s[0:4]      # 'Java'     (JS: s.slice(0, 4))
s[4:]       # 'Script'
s[::-1]     # 'tpircSavaJ'  umgekehrt (JS: [...s].reverse().join(""))
s[::2]      # 'JvSrp'    jedes zweite Zeichen
len(s)      # 10         (JS: s.length)
```

:::note

Ein Index hinter dem Ende, etwa `s[99]`, löst einen `IndexError` aus. JavaScript liefert `undefined`. Slices sind dagegen nachsichtig: `s[5:99]` gibt einfach zurück, was vorhanden ist.

:::

### Entsprechende Methoden

| JavaScript | Python | Hinweise |
| --- | --- | --- |
| `s.length` | `len(s)` | `len()` ist eine eingebaute Funktion, keine Eigenschaft |
| `s.toUpperCase()` | `s.upper()` | |
| `s.toLowerCase()` | `s.lower()` | `s.casefold()` für Vergleiche ohne Groß-/Kleinschreibung |
| `s.trim()` | `s.strip()` | `strip()` akzeptiert auch zu entfernende Zeichen |
| `s.trimStart()` / `s.trimEnd()` | `s.lstrip()` / `s.rstrip()` | |
| `s.includes("x")` | `"x" in s` | Ein Operator, keine Methode |
| `s.startsWith("x")` | `s.startswith("x")` | Akzeptiert auch ein Tupel von Präfixen |
| `s.endsWith("x")` | `s.endswith("x")` | |
| `s.indexOf("x")` | `s.find("x")` | Liefert `-1`, wenn nicht gefunden |
| — | `s.index("x")` | Löst `ValueError` aus, wenn nicht gefunden |
| `s.split(",")` | `s.split(",")` | Ohne Argument teilt `split()` an beliebigem Leerraum |
| `arr.join(", ")` | `", ".join(arr)` | Die Methode gehört zum **Trennzeichen** |
| `s.replace("a", "b")` | `s.replace("a", "b", 1)` | Python ersetzt standardmäßig **alle** Treffer |
| `s.replaceAll("a", "b")` | `s.replace("a", "b")` | |
| `s.repeat(3)` | `s * 3` | |
| `s.padStart(5, "0")` | `s.rjust(5, "0")` oder `s.zfill(5)` | |
| `s.padEnd(5)` | `s.ljust(5)` | |
| `s.charAt(i)` | `s[i]` | |
| `s.charCodeAt(0)` | `ord(s[0])` | `chr(65)` für die Gegenrichtung |
| — | `s.title()`, `s.capitalize()` | |
| — | `s.isdigit()`, `s.isalpha()`, `s.isspace()` | Praktische Prüfungen ohne JS-Gegenstück |

:::warning[`join` gehört zum Trennzeichen]

```python
words = ["a", "b", "c"]
", ".join(words)        # 'a, b, c'
words.join(", ")        # AttributeError
", ".join([1, 2, 3])    # TypeError: erst umwandeln
", ".join(map(str, [1, 2, 3]))  # '1, 2, 3'
```

:::

### Strings sind Sequenzen

Alles, was mit einer Sequenz funktioniert, funktioniert auch mit einem String:

```python
for ch in "abc":
    print(ch)

list("abc")         # ['a', 'b', 'c']
sorted("banana")    # ['a', 'a', 'a', 'b', 'n', 'n']
"a" in "banana"     # True
```

### Unicode-Länge

JavaScript zählt UTF-16-Codeeinheiten, Python zählt Unicode-Codepunkte.

```python
len("😀")   # 1   (JS: "😀".length → 2)
```

### Implizite Verkettung von Literalen

Direkt aufeinanderfolgende String-Literale werden beim Kompilieren verbunden. Das ist nützlich für lange Strings, kann aber ein fehlendes Komma in einer Liste verbergen:

```python
message = ("Dies ist eine lange Nachricht, "
           "verteilt auf zwei Zeilen.")

colors = ["red", "green" "blue"]  # Fehler: ['red', 'greenblue']
```

---

## Operatoren

### Arithmetik

| Operation | JavaScript | Python | Unterschied |
| --- | --- | --- | --- |
| Division | `7 / 2` → `3.5` | `7 / 2` → `3.5` | Gleich |
| Ganzzahlige Division | `Math.floor(7 / 2)` | `7 // 2` → `3` | Eigener Operator |
| Potenz | `2 ** 3` | `2 ** 3` | Gleich |
| Modulo mit negativem Operanden | `-7 % 3` → `-1` | `-7 % 3` → `2` | Das Ergebnis hat in Python das Vorzeichen des **Divisors** |
| Inkrement | `x++`, `++x` | `x += 1` | Kein `++` oder `--` in Python |
| Matrixmultiplikation | — | `a @ b` | Von NumPy und ähnlichen Bibliotheken genutzt |

:::danger[`++x` ist gültiges Python, bewirkt aber nichts]

`++x` wird als zwei unäre Plus-Operatoren gelesen, also `+(+x)`. Das Ergebnis ist `x`, und nichts ändert sich. `x++` ist ein `SyntaxError`. Schreiben Sie immer `x += 1`.

:::

Python überlädt `+` und `*` außerdem für Sequenzen:

```python
[1, 2] + [3]      # [1, 2, 3]   (JS: [1, 2] + [3] → "1,23")
[0] * 3           # [0, 0, 0]
"ab" * 3          # 'ababab'    (JS: "ab" * 3 → NaN)
"5" * 3           # '555'       (JS: "5" * 3 → 15)
```

### Vergleiche

Python hat **kein `===`**. Sein `==` wandelt keine Typen um und verhält sich daher bereits wie die strikte Gleichheit in JavaScript.

| Ausdruck | JavaScript `==` | JavaScript `===` | Python `==` |
| --- | --- | --- | --- |
| `1` und `"1"` | `true` | `false` | `False` |
| `0` und `""` | `true` | `false` | `False` |
| `null` und `undefined` | `true` | `false` | (nur `None`) |
| `1` und `1.0` | `true` | `true` | `True` |
| `true` und `1` | `true` | `false` | `True` (`bool` ist ein `int`) |
| `[1, 2]` und `[1, 2]` | `false` | `false` | `True` (vergleicht den Inhalt) |

Die letzte Zeile ist besonders wichtig: Pythons `==` vergleicht Listen, Dicts und Tupel **nach Wert**, und zwar rekursiv. Um zu prüfen, ob zwei Namen auf **dasselbe Objekt** zeigen, verwenden Sie `is`:

```python
a = [1, 2]
b = [1, 2]
a == b      # True:  gleicher Inhalt
a is b      # False: verschiedene Objekte
a is a      # True
```

:::warning[`is` nur für `None` und andere Singletons verwenden]

Schreiben Sie `x is None` und `x is not None`, niemals `x == None`. Verwenden Sie `is` nicht zum Vergleichen von Zahlen oder Strings. Wegen des Cachings im Interpreter scheint das bei kleinen Werten zu funktionieren, bei größeren schlägt es dann fehl.

:::

Der Vergleich unverwandter Typen löst einen Fehler aus, statt Typen umzuwandeln:

```python
1 < "2"     # TypeError   (JS: true)
```

### Verkettete Vergleiche

Python liest verkettete Vergleiche wie in der Mathematik:

```python
x = 5
0 < x < 10          # True, entspricht (0 < x) and (x < 10)
a == b == c         # alle drei sind gleich
```

In JavaScript ist `3 > 2 > 1` gleich `false`: Es wird `(3 > 2) > 1` ausgewertet, daraus wird `true > 1` und daraus `1 > 1`.

### Logische Operatoren sind Wörter

| JavaScript | Python |
| --- | --- |
| `a && b` | `a and b` |
| `a \|\| b` | `a or b` |
| `!a` | `not a` |
| `a ?? b` | `a if a is not None else b` |
| `cond ? x : y` | `x if cond else y` |
| `obj?.prop` | Kein Operator: `getattr(obj, "prop", None)` oder `d.get("key")` |

`and` und `or` werten verkürzt aus und **geben einen ihrer Operanden zurück**, genau wie `&&` und `||`:

```python
name = "" or "Anonym"        # 'Anonym'
port = 0 or 8080             # 8080; ein Fehler, falls 0 gültig ist

port = 0
port = port if port is not None else 8080   # 0: Verhalten wie ??
```

:::note[Reihenfolge beim ternären Ausdruck]

Die Reihenfolge ist gegenüber JavaScript vertauscht: Zuerst kommt der Wert, dann die Bedingung.

```python
status = "volljährig" if age >= 18 else "minderjährig"
```

:::

### Mitgliedschaft: `in` und `not in`

Pythons `in` prüft bei Sequenzen **Werte** und bei Dicts **Schlüssel**. Das `in` von JavaScript prüft Eigenschaftsnamen, was bei Arrays zu überraschenden Ergebnissen führt.

```python
3 in [1, 2, 3]           # True   (JS: 3 in [1, 2, 3] → false, da Index 3 nicht existiert)
"name" in {"name": "Ada"}  # True: prüft Schlüssel
"Ada" in {"name": "Ada"}.values()  # True
"py" in "python"         # True: Teilstring-Prüfung
5 not in {1, 2, 3}       # True
```

### Zuweisungsoperatoren

| Operator | JavaScript | Python |
| --- | --- | --- |
| `+=`, `-=`, `*=`, `/=`, `%=`, `**=` | Ja | Ja |
| `//=` | — | Ja |
| `&&=`, `\|\|=`, `??=` | Ja | Kein Gegenstück |
| Zuweisung innerhalb eines Ausdrucks | `if ((m = re.exec(s)))` | Walross-Operator `:=` |

```python
import re

if (match := re.search(r"\d+", "Bestellung 42")):
    print(match.group())  # '42'
```

### Spread → Entpacken

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const merged = [...a, ...b];
const config = { ...defaults, ...overrides };
Math.max(...nums);
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
merged = [*a, *b]
config = {**defaults, **overrides}
config = defaults | overrides   # ab Python 3.9
max(*nums)                      # oder einfach max(nums)
```

</TabItem>
</Tabs>

### Bitweise Operatoren

`&`, `|`, `^`, `~`, `<<` und `>>` funktionieren wie in JavaScript, mit zwei Unterschieden:

- Python-Ganzzahlen werden nicht auf 32 Bit gekürzt, daher ist `1 << 40` exakt.
- Es gibt keine vorzeichenlose Rechtsverschiebung (`>>>`).

### Weitere Schlüsselwort-Operatoren

| JavaScript | Python |
| --- | --- |
| `delete obj.key` | `del d["key"]` (auch für Variablen und Listenelemente) |
| `typeof x` | `type(x)` |
| `x instanceof C` | `isinstance(x, C)` |

---

## Kontrollfluss

### if / elif / else

Python verzichtet auf Klammern um die Bedingung und auf geschweifte Klammern. Jeder Block beginnt mit einem Doppelpunkt und wird durch seine **Einrückung** bestimmt. Aus `else if` wird `elif`.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else {
  grade = "C";
}
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"
```

</TabItem>
</Tabs>

Ein Block darf nicht leer sein. Verwenden Sie `pass` als Platzhalter:

```python
if user.is_admin:
    pass  # TODO: Admins behandeln
```

:::warning[Einrückung ist Syntax]

Falsche Einrückung löst einen `IndentationError` aus. Gemischte Tabs und Leerzeichen lösen einen `TabError` aus. Verwenden Sie 4 Leerzeichen pro Ebene, wie [PEP 8](https://peps.python.org/pep-0008/) empfiehlt, und überlassen Sie die Formatierung Ihrem Editor oder einem Formatter wie Black oder Ruff.

:::

Für einzeilige Entscheidungen gibt es den [bedingten Ausdruck](#logische-operatoren-sind-wörter) `a if cond else b`.

### match / case

`match` gibt es seit Python 3.10. Es sieht aus wie `switch`, beherrscht aber **strukturelles Pattern Matching**: Beim Vergleichen kann es Sequenzen, Dicts und Objekte zerlegen.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
switch (command) {
  case "start":
  case "run":
    start();
    break;
  case "stop":
    stop();
    break;
  default:
    console.log("unbekannter Befehl");
}
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
match command:
    case "start" | "run":
        start()
    case "stop":
        stop()
    case _:
        print("unbekannter Befehl")
```

</TabItem>
</Tabs>

Unterschiede zu `switch`:

- **Kein Durchfallen (Fall-through) und kein `break`.** Nur der erste passende `case` wird ausgeführt.
- `|` verbindet Alternativen, `_` fängt alles Übrige ab wie `default`.
- Ein `if` nach einem Muster fügt einen **Guard** hinzu.

Muster können Werte zerlegen und an Namen binden:

```python
match point:
    case (0, 0):
        print("Ursprung")
    case (x, 0):
        print(f"auf der x-Achse bei {x}")
    case (x, y) if x == y:
        print("auf der Diagonalen")
    case (x, y):
        print(f"bei {x}, {y}")

match event:
    case {"type": "click", "pos": (x, y)}:
        print(f"Klick bei {x}, {y}")
    case {"type": "key", "key": str(key)}:
        print(f"Taste {key}")
    case [first, *rest]:
        print(f"eine Sequenz, die mit {first} beginnt")
```

Ein Sequenzmuster wie `(x, 0)` passt auf Listen und Tupel, aber nie auf Strings. Ein Mapping-Muster passt, wenn die angegebenen Schlüssel vorhanden sind; zusätzliche Schlüssel werden ignoriert.

:::danger[Ein einfacher Name fängt ein, statt zu vergleichen]

`case RED:` prüft nicht, ob der Wert gleich `RED` ist. Es passt auf **alles** und weist den Wert einer neuen Variablen namens `RED` zu. Um mit einer Konstanten zu vergleichen, verwenden Sie einen Namen mit Punkt wie `case Color.RED:` oder ein Literal.

:::

### for-Schleifen

Pythons `for` durchläuft immer die Elemente von etwas, wie `for...of` in JavaScript. Ein `for (let i = 0; ...)` im C-Stil gibt es nicht. Zum Zählen verwenden Sie `range()`.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
for (let i = 0; i < 5; i++) {}          // 0..4
for (let i = 2; i < 10; i += 2) {}      // 2, 4, 6, 8
for (let i = 10; i > 0; i--) {}         // 10..1

for (const item of items) {}
for (const [i, item] of items.entries()) {}
for (const [key, value] of Object.entries(obj)) {}
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
for i in range(5): ...                  # 0..4
for i in range(2, 10, 2): ...           # 2, 4, 6, 8
for i in range(10, 0, -1): ...          # 10..1

for item in items: ...
for i, item in enumerate(items): ...    # enumerate(items, start=1) zählt ab 1
for key, value in d.items(): ...

for name, age in zip(names, ages):      # zwei Listen parallel durchlaufen
    print(name, age)
```

</TabItem>
</Tabs>

:::warning[Gewohnheiten aus `for...in`]

`for...in` in JavaScript liefert Schlüssel bzw. Indizes. Pythons `for x in a_list` liefert die **Werte**. Eine Schleife über ein Dict liefert dessen Schlüssel. Für Schlüssel-Wert-Paare verwenden Sie `.items()`.

:::

`break` und `continue` funktionieren wie in JavaScript. Zusätzlich kennt Python `for...else`: Der `else`-Block läuft nur, wenn die Schleife **ohne** `break` endet. Das ist praktisch für Suchen.

```python
for user in users:
    if user.name == "Ada":
        print("gefunden")
        break
else:
    print("nicht gefunden")  # läuft nur, wenn kein break stattfand
```

:::tip

Fügen Sie einer Liste keine Elemente hinzu und entfernen Sie keine, während Sie sie durchlaufen. Durchlaufen Sie eine Kopie (`for x in items[:]`) oder bauen Sie mit einer [Comprehension](#comprehensions) eine neue Liste.

:::

### while-Schleifen

`while` funktioniert wie in JavaScript, nur ohne Klammern:

```python
attempts = 0
while attempts < 3:
    attempts += 1
```

Es gibt **kein `do...while`**. Schreiben Sie `while True` und am Ende ein `break`:

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
do {
  answer = prompt("Weiter? (j/n)");
} while (answer !== "j" && answer !== "n");
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
while True:
    answer = input("Weiter? (j/n) ")
    if answer in ("j", "n"):
        break
```

</TabItem>
</Tabs>

:::note[Kein `break` mit Label]

Python kennt keine Labels wie `outer: for (...)`. Um verschachtelte Schleifen zu verlassen, lagern Sie sie in eine Funktion aus und verwenden `return`, oder Sie nutzen eine Flag-Variable. Auch `while` unterstützt einen `else`-Block, der genauso funktioniert wie bei `for...else`.

:::

### Der Walross-Operator

`:=` weist einen Wert **innerhalb eines Ausdrucks** zu (ab Python 3.8). Der Name kommt daher, dass `:=` wie ein liegendes Walross aussieht. Hauptzweck ist, eine Berechnung nicht doppelt ausführen zu müssen.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
let line;
while ((line = readLine()) !== null) {
  process(line);
}
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
while (line := file.readline()):
    process(line)
```

</TabItem>
</Tabs>

Weitere typische Anwendungen:

```python
import re

# in einer Bedingung
if (match := re.search(r"\d+", text)):
    print(match.group())

# in einer Comprehension: transform() nur einmal pro Element aufrufen
results = [y for x in data if (y := transform(x)) is not None]

# in einer Schleife, die Blöcke liest
while (chunk := stream.read(1024)):
    handle(chunk)
```

:::warning[Klammern setzen]

`:=` bindet schwächer als Vergleiche. `if n := len(items) > 10:` speichert den **booleschen Wert** `len(items) > 10` in `n`. Schreiben Sie `if (n := len(items)) > 10:`. Ein alleinstehendes `x := 5` in einer eigenen Zeile ist ein `SyntaxError`, denn für normale Zuweisungen gibt es `=`.

:::

---

## Collections

### Listen

Eine `list` ist Pythons Gegenstück zum Array: geordnet, veränderlich und mit Elementen beliebiger Typen.

```python
nums = [3, 1, 2]
empty = []
zeros = [0] * 3              # [0, 0, 0]
grid = [[0] * 3 for _ in range(3)]  # 3×3-Raster mit getrennten Zeilen
```

:::danger[`[[0] * 3] * 3` teilt sich die Zeilen]

Wer eine Liste von Listen multipliziert, kopiert nur **Referenzen**. Alle drei Zeilen sind dasselbe Objekt, und eine Änderung an einer betrifft alle. Bauen Sie verschachtelte Listen wie oben mit einer Comprehension.

:::

| JavaScript (`Array`) | Python (`list`) | Hinweise |
| --- | --- | --- |
| `arr.length` | `len(lst)` | |
| `arr.push(x)` | `lst.append(x)` | |
| `arr.push(...xs)` | `lst.extend(xs)` oder `lst += xs` | |
| `arr.pop()` | `lst.pop()` | |
| `arr.shift()` | `lst.pop(0)` | Langsam bei langen Listen; `collections.deque` verwenden |
| `arr.unshift(x)` | `lst.insert(0, x)` | |
| `arr.splice(i, 0, x)` | `lst.insert(i, x)` | |
| `arr.splice(i, 1)` | `del lst[i]` oder `lst.pop(i)` | |
| — | `lst.remove(x)` | Entfernt das erste `x`; `ValueError`, wenn nicht vorhanden |
| `arr.indexOf(x)` | `lst.index(x)` | Löst `ValueError` aus, statt `-1` zu liefern |
| `arr.includes(x)` | `x in lst` | |
| — | `lst.count(x)` | |
| `arr.slice(1, 3)` | `lst[1:3]` | |
| `arr.concat(b)` | `lst + b` | |
| `arr.reverse()` | `lst.reverse()` | Ändert die Liste; `lst[::-1]` erzeugt eine umgekehrte Kopie |
| `arr.sort()` | `lst.sort()` | Ändert die Liste; siehe unten |
| `arr.toSorted()` | `sorted(lst)` | Liefert eine neue Liste |
| `arr.map(f)` | `[f(x) for x in lst]` | Siehe [Comprehensions](#comprehensions) |
| `arr.filter(f)` | `[x for x in lst if f(x)]` | |
| `arr.reduce(f, init)` | `functools.reduce(f, lst, init)` | Besser `sum()`, `min()`, `max()` |
| `arr.some(f)` / `arr.every(f)` | `any(...)` / `all(...)` | `any(x > 0 for x in lst)` |
| `arr.find(f)` | `next((x for x in lst if f(x)), None)` | |
| `arr.flat()` | `[y for x in lst for y in x]` | |
| `arr.length = 0` | `lst.clear()` | |
| `[...arr]` | `lst.copy()`, `lst[:]` oder `list(lst)` | Flache Kopie |
| `structuredClone(arr)` | `copy.deepcopy(lst)` | Tiefe Kopie |

:::warning[Methoden, die eine Liste ändern, liefern `None`]

`append()`, `extend()`, `insert()`, `sort()`, `reverse()` und `clear()` ändern die Liste direkt und geben `None` zurück. In JavaScript liefern `sort()` und `reverse()` das Array zurück, daher stolpern viele Umsteiger über diesen klassischen Fehler:

```python
nums = nums.sort()   # nums ist jetzt None
nums.sort()          # richtig: sortiert direkt
nums = sorted(nums)  # richtig: neue sortierte Liste
```

:::

Sortiert wird **standardmäßig numerisch**, und `key=` ersetzt die Vergleichsfunktion aus JavaScript:

```python
[10, 9, 1].sort()                      # [1, 9, 10]   (JS: [1, 10, 9], als Strings sortiert)
sorted(words, key=len)                 # nach Länge
sorted(words, key=str.lower)           # ohne Groß-/Kleinschreibung
sorted(users, key=lambda u: u["age"], reverse=True)
```

Über eine Zuweisung an einen Slice lässt sich ein Teil der Liste ersetzen: `lst[1:3] = ["a", "b", "c"]`.

### Comprehensions

Comprehensions ersetzen die meisten Ketten aus `map` und `filter`. Python kennt sie für Listen, Dicts und Sets.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const doubled = nums.filter(n => n > 0).map(n => n * 2);
const lengths = Object.fromEntries(words.map(w => [w, w.length]));
const unique = new Set(words.map(w => w.toLowerCase()));
const total = nums.reduce((sum, n) => sum + n * n, 0);
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
doubled = [n * 2 for n in nums if n > 0]
lengths = {w: len(w) for w in words}
unique = {w.lower() for w in words}
total = sum(n * n for n in nums)   # Generator-Ausdruck: keine Zwischenliste
```

</TabItem>
</Tabs>

Die Reihenfolge ist immer **Ausdruck → `for` → optionales `if`**. Python hat zwar auch die Funktionen `map()` und `filter()`, sie liefern aber verzögert ausgewertete Iteratoren, und Comprehensions gelten als „pythonischer“.

### Tupel

Ein `tuple` ist eine unveränderliche Liste. Verwenden Sie Tupel für feste Gruppen von Werten: Koordinaten, Datensätze, mehrere Rückgabewerte und Dict-Schlüssel. In JavaScript gibt es kein Gegenstück.

```python
point = (3, 4)
point = 3, 4                 # die Klammern sind optional
x, y = point                 # Entpacken

def min_max(nums):
    return min(nums), max(nums)   # liefert ein Tupel

low, high = min_max([3, 1, 2])

point[0] = 10                # TypeError: Tupel sind unveränderlich
```

Tupel haben nur zwei Methoden: `t.count(x)` und `t.index(x)`. Alles andere, was eine Sequenz nicht verändert, funktioniert wie gewohnt: `len()`, `in`, Indizierung, Slicing, `+` und `*`.

Für Datensätze mit benannten Feldern verwenden Sie `typing.NamedTuple`:

```python
from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float

p = Point(3, 4)
p.x          # 3
x, y = p     # lässt sich weiterhin wie ein Tupel entpacken
```

:::note

Ein Tupel ist nur so unveränderlich wie sein Inhalt. `([1, 2], 3)` enthält eine Liste, die sich weiterhin ändern lässt, und ein solches Tupel kann weder als Dict-Schlüssel noch als Set-Element dienen.

:::

### Sets

Ein `set` enthält eindeutige, hashbare Werte. Python hat schon lange Operatoren für Mengenoperationen. JavaScript hat die entsprechenden Methoden erst mit ES2025 bekommen.

```python
tags = {"python", "js"}
empty = set()          # {} wäre ein leeres Dict
unique = set([1, 2, 2, 3])   # {1, 2, 3}
```

| JavaScript (`Set`) | Python (`set`) | Hinweise |
| --- | --- | --- |
| `new Set([1, 2])` | `{1, 2}` oder `set([1, 2])` | |
| `s.size` | `len(s)` | |
| `s.add(x)` | `s.add(x)` | |
| — | `s.update(xs)` | Fügt mehrere Elemente hinzu |
| `s.delete(x)` | `s.discard(x)` | `s.remove(x)` löst `KeyError` aus, wenn nicht vorhanden |
| `s.has(x)` | `x in s` | |
| `s.clear()` | `s.clear()` | |
| `a.union(b)` | `a \| b` oder `a.union(b)` | |
| `a.intersection(b)` | `a & b` | |
| `a.difference(b)` | `a - b` | |
| `a.symmetricDifference(b)` | `a ^ b` | |
| `a.isSubsetOf(b)` | `a <= b` | `a < b` für eine echte Teilmenge |
| `a.isSupersetOf(b)` | `a >= b` | |
| `a.isDisjointFrom(b)` | `a.isdisjoint(b)` | |

:::warning[Sets sind ungeordnet]

Ein `Set` in JavaScript behält die Einfügereihenfolge bei. Ein Python-`set` gibt **keine Garantie für die Reihenfolge**. Um Duplikate zu entfernen und die Reihenfolge zu erhalten, verwenden Sie `list(dict.fromkeys(items))`.

:::

Set-Elemente müssen hashbar sein, daher können Listen und Dicts nicht in ein Set. Verwenden Sie Tupel, oder `frozenset` für ein unveränderliches Set, das selbst in einem Set stehen oder als Dict-Schlüssel dienen kann.

### Dictionaries

Ein `dict` deckt ab, wofür JavaScript sowohl einfache Objekte als auch `Map` verwendet. Seit Python 3.7 behalten Dicts die Einfügereihenfolge bei.

```python
user = {"name": "Ada", "age": 36}
user["name"]          # 'Ada'
user.name             # AttributeError: kein Punktzugriff auf Dict-Schlüssel
user["email"] = "ada@example.com"
```

Schlüssel können beliebige hashbare Werte sein: Strings, Zahlen, Tupel. Anders als bei einfachen JavaScript-Objekten werden Schlüssel **nicht in Strings umgewandelt**: `d[1]` und `d["1"]` sind verschiedene Schlüssel. `1`, `1.0` und `True` gelten jedoch als **derselbe** Schlüssel, weil sie gleich sind.

| JavaScript (Objekt / `Map`) | Python (`dict`) | Hinweise |
| --- | --- | --- |
| `obj.key`, `obj["key"]`, `map.get(k)` | `d["key"]` | `KeyError`, wenn nicht vorhanden |
| `obj.key ?? fallback` | `d.get("key", fallback)` | |
| `"key" in obj`, `map.has(k)` | `"key" in d` | |
| `obj.key = v`, `map.set(k, v)` | `d["key"] = v` | |
| `delete obj.key`, `map.delete(k)` | `del d["key"]` | `d.pop("key", None)` schlägt nicht fehl, wenn der Schlüssel fehlt |
| `Object.keys(obj)` | `d.keys()` oder `list(d)` | |
| `Object.values(obj)` | `d.values()` | |
| `Object.entries(obj)` | `d.items()` | |
| `Object.fromEntries(pairs)` | `dict(pairs)` | |
| `{ ...a, ...b }` | `{**a, **b}` oder `a \| b` | |
| `Object.assign(a, b)` | `a.update(b)` oder `a \|= b` | |
| `map.size` | `len(d)` | |
| `map.clear()` | `d.clear()` | |
| `{ ...obj }` | `d.copy()` | Flache Kopie |
| — | `d.setdefault(k, default)` | Liefert `d[k]` und fügt vorher bei Bedarf `default` ein |
| `JSON.stringify(obj)` / `JSON.parse(s)` | `json.dumps(d)` / `json.loads(s)` | `import json` |

Mit `setdefault` und den Hilfsklassen aus `collections` werden Gruppieren und Zählen kurz:

```python
from collections import Counter, defaultdict

groups = {}
for word in words:
    groups.setdefault(word[0], []).append(word)

groups = defaultdict(list)       # legt fehlende Werte automatisch an
for word in words:
    groups[word[0]].append(word)

Counter("mississippi").most_common(2)   # [('i', 4), ('s', 4)]
```

:::warning[Die Größe eines Dicts nicht während der Schleife ändern]

Werden während einer Schleife Schlüssel hinzugefügt oder entfernt, entsteht `RuntimeError: dictionary changed size during iteration`. Durchlaufen Sie stattdessen eine Kopie der Schlüssel: `for key in list(d):`.

:::

`keys()`, `values()` und `items()` liefern lebendige **Views**, keine Listen. Sie spiegeln spätere Änderungen am Dict wider. Wickeln Sie sie in `list()`, wenn Sie einen festen Stand oder Indizierung brauchen.

---

## Funktionen

### Funktionen definieren

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
function greet(name, greeting = "Hallo") {
  return `${greeting}, ${name}!`;
}

const square = (x) => x * x;
const log = (msg) => {
  const time = new Date().toISOString();
  console.log(time, msg);
};
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
def greet(name: str, greeting: str = "Hallo") -> str:
    """Liefert eine Begrüßung. Dieser Docstring erscheint in help(greet)."""
    return f"{greeting}, {name}!"

square = lambda x: x * x   # nur ein einziger Ausdruck

def log(msg):              # alles Längere braucht def
    from datetime import datetime
    print(datetime.now().isoformat(), msg)
```

</TabItem>
</Tabs>

Die wichtigsten Unterschiede:

- **`def` statt `function`.** Arrow Functions gibt es nicht. `lambda` existiert, ist aber auf **einen einzigen Ausdruck** beschränkt. Alles andere braucht `def`.
- **Ohne Rückgabewert liefert eine Funktion `None`**, das Gegenstück zu `undefined`.
- **Aufrufe werden streng geprüft.** Ein fehlendes oder überzähliges Argument löst einen `TypeError` aus. JavaScript füllt fehlende Argumente mit `undefined` auf und ignoriert überzählige.
- **Eine Funktionsdefinition ist eine Anweisung, die ausgeführt wird.** Eine Funktion existiert erst, nachdem ihr `def` gelaufen ist. Hoisting wie bei `function`-Deklarationen in JavaScript gibt es also nicht. Eine Funktion aufzurufen, die weiter unten im Modul definiert ist, funktioniert trotzdem, solange der Aufruf selbst erst nach dem `def` ausgeführt wird.
- Funktionen sind wie in JavaScript vollwertige Objekte: Man kann sie weitergeben, zurückgeben und in Datenstrukturen speichern.

### Parameter und Standardwerte

In Python lässt sich jedes Argument **über seinen Namen** übergeben. JavaScript erreicht Ähnliches mit einem Options-Objekt.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
function connect({ host, port = 5432, timeout = 10 } = {}) {}

connect({ host: "db.local", timeout: 30 });
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
def connect(host, port=5432, timeout=10): ...

connect("db.local", timeout=30)        # Keyword-Argument
connect(host="db.local", port=5433)    # jedes Argument kann benannt werden
```

</TabItem>
</Tabs>

:::danger[Veränderliche Standardwerte werden geteilt]

Ein Standardwert wird **einmal** ausgewertet, wenn `def` läuft, nicht bei jedem Aufruf. Eine Liste oder ein Dict als Standardwert wird daher von allen Aufrufen geteilt:

```python
def add_item(item, items=[]):    # Fehler
    items.append(item)
    return items

add_item("a")   # ['a']
add_item("b")   # ['a', 'b']  wieder dieselbe Liste

def add_item(item, items=None):  # richtig
    if items is None:
        items = []
    items.append(item)
    return items
```

JavaScript wertet Standardwerte bei jedem Aufruf neu aus, dort gibt es diese Falle nicht.

:::

### *args und **kwargs

`*args` sammelt überzählige Positionsargumente in einem **Tupel**, ähnlich dem Rest-Parameter `...args` in JavaScript. `**kwargs` sammelt überzählige Keyword-Argumente in einem **Dict**; dafür gibt es in JavaScript kein Gegenstück.

```python
def report(title, *args, **kwargs):
    print(title)      # 'Umsatz'
    print(args)       # (1, 2, 3)
    print(kwargs)     # {'region': 'EU', 'year': 2026}

report("Umsatz", 1, 2, 3, region="EU", year=2026)
```

Dieselben Zeichen **entpacken** Werte beim Aufruf, wie der Spread-Operator in JavaScript:

```python
nums = [1, 2, 3]
options = {"sep": " | ", "end": "\n"}

print(*nums, **options)      # 1 | 2 | 3
```

Ein alleinstehendes `*` macht alle folgenden Parameter **nur per Keyword** übergebbar, `/` macht alle vorherigen Parameter **nur per Position** übergebbar:

```python
def move(x, y, /, *, speed=1, animate=False): ...

move(10, 20, speed=2)        # OK
move(10, 20, 2)              # TypeError: speed muss benannt werden
move(x=10, y=20)             # TypeError: x und y dürfen nicht benannt werden
```

Ein typischer Einsatz von `*args, **kwargs` ist ein Wrapper, der alles durchreicht:

```python
def logged(func):
    def wrapper(*args, **kwargs):
        print(f"Aufruf von {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@logged            # Decorator: entspricht add = logged(add)
def add(a, b):
    return a + b
```

:::note[Decorators]

Die Zeile `@name` über einem `def` ist ein **Decorator**: eine Funktion, die eine Funktion entgegennimmt und einen Ersatz zurückgibt. Eingebaute Decorators wie `@property`, `@staticmethod` und `@dataclass` begegnen Ihnen im [Abschnitt zur OOP](#objektorientierte-programmierung).

:::

### Gültigkeitsbereiche und Closures

Python sucht Namen in vier Gültigkeitsbereichen in dieser Reihenfolge, bekannt als **LEGB**:

1. **L**ocal: die aktuelle Funktion
2. **E**nclosing: umgebende Funktionen bei verschachtelten Funktionen
3. **G**lobal: das Modul
4. **B**uilt-in: Namen wie `len`, `print` und `range`

Wie unter [Variablen](#gültigkeitsbereich-kein-block-scope) beschrieben, bilden nur Funktionen, Klassen und Module Gültigkeitsbereiche, Blöcke nicht. Eine äußere Variable zu lesen, funktioniert einfach. Um sie **neu zuzuweisen**, brauchen Sie `global` oder `nonlocal`.

Closures funktionieren wie in JavaScript:

```python
def make_multiplier(factor):
    def multiply(x):
        return x * factor   # factor stammt aus dem umgebenden Gültigkeitsbereich
    return multiply

double = make_multiplier(2)
double(5)   # 10
```

:::warning[Closures in Schleifen erfassen die Variable, nicht den Wert]

Mit `let` erzeugt JavaScript für jeden Schleifendurchlauf eine neue Variable. Python hat keinen Block-Scope, daher teilen sich alle Closures **eine** Schleifenvariable:

```python
funcs = [lambda: i for i in range(3)]
[f() for f in funcs]        # [2, 2, 2]

funcs = [lambda i=i: i for i in range(3)]   # Lösung: Wert als Standardwert binden
[f() for f in funcs]        # [0, 1, 2]
```

:::

:::danger[Eingebaute Namen nicht überdecken]

Wer eine Variable `list`, `dict`, `str`, `id`, `type` oder `input` nennt, verdeckt die eingebaute Funktion im restlichen Gültigkeitsbereich. Nach `list = [1, 2]` schlägt ein Aufruf von `list("abc")` mit einem `TypeError` fehl.

:::

### exec und eval

Wie `eval()` in JavaScript kann Python Code aus einem String ausführen. Die Aufgabe ist auf zwei Funktionen verteilt:

| Funktion | Führt aus | Liefert |
| --- | --- | --- |
| `eval(source)` | Einen einzelnen **Ausdruck** | Das Ergebnis |
| `exec(source)` | Beliebige **Anweisungen**, auch `def`, Schleifen und Importe | Immer `None` |

```python
eval("2 + 3 * 4")               # 14

namespace = {}
exec("def hello(name):\n    return 'hi ' + name", namespace)
namespace["hello"]("Ada")       # 'hi Ada'
```

Übergeben Sie ein Dict als Namensraum, damit der Code die Variablen Ihres Moduls weder lesen noch ändern kann. Lokale Variablen innerhalb einer Funktion kann `exec()` nicht zuverlässig anlegen oder ändern.

:::danger[Niemals unvertrauenswürdige Eingaben ausführen]

`eval()` und `exec()` führen beliebigen Code aus, mit denselben Risiken wie `eval()` in JavaScript. Ein eingeschränkter Namensraum macht sie **nicht** sicher. Zum Einlesen von Daten verwenden Sie sichere Parser:

```python
import ast, json

ast.literal_eval("[1, 2, {'a': 3}]")   # nur Python-Literale, kein Code
json.loads('{"a": 1}')
```

:::

---

## Module

### Importieren

Jede `.py`-Datei ist ein Modul. Python hat kein Schlüsselwort `export`: **Jeder Name auf oberster Ebene ist importierbar**.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js title="utils.js"
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default class Circle {}
```

```js title="main.js"
import Circle, { area, PI as pi } from "./utils.js";
import * as utils from "./utils.js";
```

</TabItem>
<TabItem value="py" label="Python" default>

```python title="utils.py"
PI = 3.14159

def area(r):
    return PI * r * r

class Circle: ...
```

```python title="main.py"
from utils import Circle, area, PI as pi
import utils                  # Verwendung: utils.area(2)
import numpy as np            # Alias, eine verbreitete Konvention
```

</TabItem>
</Tabs>

- Es gibt **keine Default-Exporte**.
- Namen, die mit `_` beginnen, sind per Konvention privat. `from module import *` überspringt sie, explizit importieren lassen sie sich trotzdem.
- `__all__ = ["area", "Circle"]` legt fest, was `from module import *` importiert. Vermeiden Sie `import *` in eigenem Code.
- Wie bei ES-Modulen läuft der Code eines Moduls nur **einmal**, beim ersten Import. Spätere Importe verwenden das zwischengespeicherte Modul aus `sys.modules`.

### Pakete

Ein Ordner mit Modulen ist ein **Paket**. Eine Datei `__init__.py` darin kennzeichnet ihn als reguläres Paket und wird beim Import des Pakets ausgeführt.

```text
myapp/
├── pyproject.toml
└── myapp/
    ├── __init__.py
    ├── models.py
    └── services/
        ├── __init__.py
        └── billing.py
```

```python title="myapp/services/billing.py"
from myapp.models import Invoice      # absoluter Import (bevorzugt)
from ..models import Invoice          # relativer Import, nur innerhalb eines Pakets
from . import tax                     # ein Modul im selben Ordner
```

### `__name__ == "__main__"`

Jedes Modul hat einen `__name__`. Das ist sein Importname oder `"__main__"`, wenn Sie die Datei direkt ausführen. So kann eine Datei zugleich als Bibliothek und als Skript dienen, ähnlich wie `require.main === module` in Node.js:

```python
def main():
    print("läuft als Skript")

if __name__ == "__main__":
    main()      # läuft bei `python file.py`, nicht bei `import file`
```

### Abhängigkeiten und virtuelle Umgebungen

| npm-Welt | Python-Welt |
| --- | --- |
| `npm install requests` | `pip install requests` |
| `package.json` | `pyproject.toml` (ältere Projekte: `requirements.txt`) |
| `node_modules/` pro Projekt | Eine virtuelle Umgebung, meist `.venv/` |
| `npx tool` | `pipx run tool` oder `uvx tool` |
| npm-Registry | [PyPI](https://pypi.org/) |

Python installiert Pakete global, solange Sie keine **virtuelle Umgebung** aktivieren. Legen Sie für jedes Projekt eine an:

```bash
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install requests
```

Werkzeuge wie [uv](https://docs.astral.sh/uv/) oder Poetry verwalten die Umgebung und eine Lock-Datei für Sie, was näher am npm-Erlebnis liegt.

---

## Objektorientierte Programmierung

### Klassen

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
class User {
  static count = 0;

  constructor(name, email) {
    this.name = name;
    this.email = email;
    User.count++;
  }

  greet() {
    return `Hallo, ich bin ${this.name}`;
  }
}

const ada = new User("Ada", "ada@example.com");
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
class User:
    count = 0                       # Klassenattribut, geteilt

    def __init__(self, name, email):
        self.name = name            # Instanzattribute
        self.email = email
        User.count += 1

    def greet(self):
        return f"Hallo, ich bin {self.name}"

ada = User("Ada", "ada@example.com")   # kein `new`
```

</TabItem>
</Tabs>

- `__init__` ist der Konstruktor. Er initialisiert ein Objekt, das bereits existiert.
- **`self` ist explizit.** Jede Methode erhält die Instanz als ersten Parameter, und Sie müssen `self.name` schreiben: Ein einfaches `name` wäre eine lokale Variable. `self` ist nur eine Konvention, kein Schlüsselwort.
- Es gibt **kein `new`**. Ein Objekt entsteht durch Aufruf der Klasse.
- Attribute werden üblicherweise in `__init__` angelegt. Eine Klasse deklariert ihre Felder nicht wie Class Fields in JavaScript, es sei denn, Sie verwenden eine [Dataclass](#dataclasses).

:::warning[Veränderliche Klassenattribute werden geteilt]

Eine Liste oder ein Dict direkt im Klassenrumpf gehört zur **Klasse**, alle Instanzen teilen sie sich. Legen Sie Werte pro Objekt in `__init__` an.

```python
class Cart:
    items = []                 # Fehler: eine Liste für alle Warenkörbe

class Cart:
    def __init__(self):
        self.items = []        # richtig: eine Liste pro Warenkorb
```

:::

### Vererbung

```python
class Admin(User):
    def __init__(self, name, email, permissions):
        super().__init__(name, email)    # JS: super(name, email)
        self.permissions = permissions

    def greet(self):                      # überschreiben
        return super().greet() + " (Admin)"

isinstance(Admin("Bo", "bo@x.io", []), User)   # True
```

Python unterstützt **Mehrfachvererbung** (`class C(A, B):`). Die Method Resolution Order entscheidet, welche Methode welcher Elternklasse gewinnt; Sie können sie mit `C.__mro__` einsehen. In der Praxis wird Mehrfachvererbung vor allem für kleine Mixin-Klassen genutzt.

### Sichtbarkeit und Properties

Python kennt keine wirklich privaten Member wie `#field` in JavaScript. Es verlässt sich auf Namenskonventionen:

| Name | Bedeutung |
| --- | --- |
| `name` | Öffentlich |
| `_name` | Per Konvention intern; bitte nicht von außen anfassen |
| `__name` | Name Mangling: wird zu `_ClassName__name` umbenannt, um Kollisionen in Unterklassen zu vermeiden |

Statt `get`- und `set`-Accessoren verwenden Sie `@property`:

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
class Temperature {
  #celsius = 0;
  get fahrenheit() { return this.#celsius * 9 / 5 + 32; }
  set fahrenheit(f) { this.#celsius = (f - 32) * 5 / 9; }
}
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
class Temperature:
    def __init__(self):
        self._celsius = 0

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, f):
        self._celsius = (f - 32) * 5 / 9

t = Temperature()
t.fahrenheit = 212      # ruft den Setter auf
t.fahrenheit            # 212.0
```

</TabItem>
</Tabs>

Beginnen Sie mit einfachen öffentlichen Attributen. Sie können eines später in eine Property umwandeln, ohne Code zu ändern, der es verwendet.

### Statische Methoden und Klassenmethoden

```python
class Date:
    def __init__(self, year, month, day):
        self.year, self.month, self.day = year, month, day

    @staticmethod
    def is_leap(year):                 # wie `static` in JS: kein self, kein cls
        return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

    @classmethod
    def from_string(cls, text):        # erhält die Klasse als `cls`
        return cls(*map(int, text.split("-")))

d = Date.from_string("2026-12-16")     # ein alternativer Konstruktor
```

`@classmethod` hat kein direktes Gegenstück in JavaScript. Die Methode erhält die Klasse, auf der sie aufgerufen wurde, und erzeugt daher auch beim Aufruf über eine Unterklasse den richtigen Typ. So schreibt man üblicherweise alternative Konstruktoren.

### Funktionen und Methoden

In Python ist eine Methode einfach eine **Funktion, die in einer Klasse definiert ist**. Der Unterschied zeigt sich beim Zugriff:

```python
class Greeter:
    def __init__(self, name):
        self.name = name

    def hello(self):
        return f"Hallo von {self.name}"

g = Greeter("Ada")

Greeter.hello        # eine normale Funktion, die `self` erwartet
g.hello              # eine gebundene Methode: self ist bereits eingesetzt
Greeter.hello(g)     # dasselbe wie g.hello()
```

Der große Vorteil für JavaScript-Entwickler: **Eine gebundene Methode merkt sich ihr Objekt.** In JavaScript hängt `this` davon ab, wie eine Funktion aufgerufen wird, daher geht es beim Weitergeben einer Methode verloren. In Python funktioniert es einfach:

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const hello = g.hello;
hello();                         // TypeError: this ist undefined
setTimeout(g.hello, 100);        // dasselbe Problem
setTimeout(g.hello.bind(g), 100);  // Lösung
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
hello = g.hello
hello()                          # 'Hallo von Ada'
buttons.on_click(g.hello)        # self bleibt gebunden
```

</TabItem>
</Tabs>

Weitere Unterschiede zwischen Funktionen und Methoden:

- **Funktionen:** Aufruf als `len(x)` oder `sorted(x)`. Python verwendet eingebaute Funktionen, wo JavaScript oft eine Methode oder Eigenschaft nutzt, etwa `len(lst)` statt `arr.length`.
- **Methoden:** Aufruf als `obj.method()`. Sie gehören zu einem Typ, etwa `str.upper` oder `list.append`.
- Viele eingebaute Funktionen rufen im Hintergrund eine Magic Method auf: `len(x)` ruft `x.__len__()` auf, `str(x)` ruft `x.__str__()` auf.

### Magic Methods

Methoden, deren Namen mit zwei Unterstrichen beginnen und enden, sogenannte **Dunder-Methoden** („double underscore“), verbinden Ihre Klassen mit Pythons Syntax und eingebauten Funktionen. JavaScript hat einige solcher Hooks, etwa `toString()` und `Symbol.iterator`. Python nutzt sie für fast alles.

| Methode | Ausgelöst durch | Gegenstück in JavaScript |
| --- | --- | --- |
| `__init__(self, ...)` | `MyClass(...)` | `constructor` |
| `__repr__(self)` | `repr(obj)`, die Konsole, Debugger | — |
| `__str__(self)` | `str(obj)`, `print(obj)`, f-Strings | `toString()` |
| `__eq__(self, other)` | `a == b` | — (immer Identität) |
| `__lt__`, `__le__`, `__gt__`, `__ge__` | `<`, `<=`, `>`, `>=`, `sorted()` | `valueOf()` (grob) |
| `__hash__(self)` | Verwendung als Dict-Schlüssel oder Set-Element | — |
| `__len__(self)` | `len(obj)` | `length` |
| `__bool__(self)` | `if obj:`, `bool(obj)` | — |
| `__getitem__(self, key)` | `obj[key]` | `Proxy` |
| `__contains__(self, item)` | `item in obj` | — |
| `__iter__(self)` | `for x in obj` | `[Symbol.iterator]()` |
| `__add__`, `__sub__`, `__mul__`, ... | `+`, `-`, `*`, ... | — (keine Operatorüberladung) |
| `__call__(self, ...)` | `obj(...)` | — |
| `__enter__`, `__exit__` | `with obj:` | — |

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __eq__(self, other):
        return isinstance(other, Vector) and (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __len__(self):
        return 2

    def __iter__(self):
        yield self.x
        yield self.y

v = Vector(1, 2) + Vector(3, 4)
v                    # Vector(4, 6)
v == Vector(4, 6)    # True
x, y = v             # Entpacken funktioniert dank __iter__
```

:::tip[Zuerst `__repr__`]

Wenn Sie nur eine schreiben, dann `__repr__`. `str()` und `print()` greifen darauf zurück, wenn es kein `__str__` gibt. Ein gutes `__repr__` sieht aus wie der Code, der das Objekt erzeugen würde.

:::

:::warning[`__eq__` und `__hash__` gehören zusammen]

Wenn Sie `__eq__` ohne `__hash__` definieren, setzt Python `__hash__` auf `None`, und Ihre Objekte können nicht mehr in Sets stehen oder als Dict-Schlüssel dienen. Definieren Sie auch `__hash__`, auf Basis derselben Felder, aber nur für Objekte, die sich nicht ändern.

:::

### Dataclasses

Für Klassen, die vor allem Daten halten, schreibt `@dataclass` die Methoden `__init__`, `__repr__` und `__eq__` für Sie:

```python
from dataclasses import dataclass, field

@dataclass
class Product:
    name: str
    price: float
    tags: list[str] = field(default_factory=list)   # sicherer veränderlicher Standardwert

p = Product("Buch", 12.5)
p                          # Product(name='Buch', price=12.5, tags=[])
p == Product("Buch", 12.5) # True
```

`@dataclass(frozen=True)` macht Instanzen unveränderlich und hashbar, `order=True` ergänzt `<` und die übrigen Vergleichsoperatoren.

---

## Fehlerbehandlung

### try / except / else / finally

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
try {
  const data = JSON.parse(text);
  save(data);
} catch (err) {
  if (err instanceof SyntaxError) {
    console.error("ungültiges JSON:", err.message);
  } else {
    throw err;
  }
} finally {
  cleanup();
}
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
import json

try:
    data = json.loads(text)
except json.JSONDecodeError as err:
    print("ungültiges JSON:", err)
except (KeyError, TypeError):
    print("unerwartete Struktur")
else:
    save(data)       # läuft nur, wenn keine Ausnahme auftrat
finally:
    cleanup()        # läuft immer
```

</TabItem>
</Tabs>

- Aus `catch` wird `except`, und Sie **filtern direkt nach Typ**. Python prüft die `except`-Klauseln von oben nach unten, der erste Treffer gewinnt. Setzen Sie spezielle Ausnahmen daher vor allgemeine.
- Ein Tupel fängt mehrere Typen auf einmal: `except (KeyError, TypeError):`.
- `else` läuft nur, wenn der `try`-Block keine Ausnahme ausgelöst hat. Dort steht Code, der nicht von den `except`-Klauseln abgedeckt werden soll.
- `finally` läuft immer, wie in JavaScript.

:::warning[Nicht alles abfangen]

Ein einfaches `except:` fängt auch `KeyboardInterrupt` (Strg+C) und `SystemExit` ab. Wenn Sie wirklich alles abfangen müssen, verwenden Sie `except Exception as err:` und protokollieren oder werfen Sie den Fehler erneut. Unterdrücken Sie Fehler niemals mit `except: pass`.

:::

:::note[Die Fehlervariable wird gelöscht]

Nach einem Block `except ... as err:` existiert `err` nicht mehr. Python löscht die Variable, um Referenzzyklen zu vermeiden. Weisen Sie sie einer anderen Variablen zu, wenn Sie sie später brauchen.

:::

### Ausnahmen auslösen

| JavaScript | Python |
| --- | --- |
| `throw new Error("msg")` | `raise ValueError("msg")` |
| `throw err` (innerhalb von `catch`) | `raise` (wirft die aktuelle Ausnahme erneut) |
| `new Error("msg", { cause: err })` | `raise RuntimeError("msg") from err` |
| `class MyError extends Error {}` | `class MyError(Exception): ...` |
| `err.message` | `str(err)` oder `err.args` |

JavaScript kann alles werfen, sogar einen String. Python kann nur Instanzen von Unterklassen von `BaseException` auslösen. In der Praxis verwenden Sie die eingebauten Ausnahmen oder Unterklassen von `Exception`:

```python
class PaymentError(Exception):
    """Basisklasse für Zahlungsprobleme."""

class CardDeclined(PaymentError):
    def __init__(self, reason):
        super().__init__(f"Karte abgelehnt: {reason}")
        self.reason = reason

def charge(amount):
    if amount <= 0:
        raise ValueError(f"Betrag muss positiv sein, erhalten: {amount}")
    try:
        gateway.charge(amount)
    except TimeoutError as err:
        raise PaymentError("Zeitüberschreitung beim Gateway") from err   # Original bleibt als __cause__ erhalten
```

Häufige eingebaute Ausnahmen:

| Ausnahme | Typische Ursache |
| --- | --- |
| `ValueError` | Richtiger Typ, falscher Wert: `int("abc")` |
| `TypeError` | Falscher Typ: `"5" + 5`, falsche Anzahl an Argumenten |
| `KeyError` | Fehlender Dict-Schlüssel |
| `IndexError` | Listenindex außerhalb des Bereichs |
| `AttributeError` | Fehlendes Attribut oder fehlende Methode |
| `FileNotFoundError` | Fehlende Datei (Unterklasse von `OSError`) |
| `ZeroDivisionError` | Division durch null |
| `NotImplementedError` | Platzhalter für eine Methode, die Unterklassen implementieren müssen |

### Kontextmanager: `with`

Viele `try/finally`-Blöcke existieren nur, um etwas aufzuräumen. Ein `with`-Block erledigt das automatisch, auch wenn eine Ausnahme auftritt:

```python
with open("data.txt") as f:      # die Datei wird am Blockende geschlossen
    content = f.read()

import threading
lock = threading.Lock()
with lock:                       # hier erworben, danach freigegeben
    ...
```

Für eigene Kontextmanager implementieren Sie `__enter__` und `__exit__` oder verwenden `contextlib.contextmanager`:

```python
from contextlib import contextmanager
import time

@contextmanager
def timer(label):
    start = time.perf_counter()
    try:
        yield
    finally:
        print(f"{label}: {time.perf_counter() - start:.3f}s")

with timer("Abfrage"):
    run_query()
```

### „Easier to ask forgiveness than permission“

JavaScript-Code prüft meist zuerst („look before you leap“, LBYL). Idiomatisches Python versucht es oft einfach und behandelt den Fehlschlag, bekannt als **EAFP**:

```python
# LBYL: erst prüfen
if "email" in user and user["email"]:
    send(user["email"])

# EAFP: versuchen, dann den Fehlschlag behandeln
try:
    send(user["email"])
except KeyError:
    log("keine E-Mail")
```

Ausnahmen gehören in Python zum normalen Kontrollfluss: Selbst der Iterator hinter einer `for`-Schleife signalisiert ihr Ende mit `StopIteration`. Seit Python 3.11 kostet ein `try`-Block fast nichts, solange keine Ausnahme auftritt. Beide Stile sind in Ordnung. EAFP vermeidet Race Conditions, etwa zwischen der Prüfung, ob eine Datei existiert, und dem Öffnen der Datei.

---

## Spickzettel

| Thema | JavaScript | Python |
| --- | --- | --- |
| Variable deklarieren | `let x = 1` | `x = 1` |
| Konstante | `const X = 1` | `X = 1` (Konvention) |
| Nullwert | `null` / `undefined` | `None` |
| Booleans | `true` / `false` | `True` / `False` |
| Interpolation | `` `${x}` `` | `f"{x}"` |
| Länge | `s.length` | `len(s)` |
| Letztes Element | `s.at(-1)` | `s[-1]` |
| Teilstring | `s.slice(1, 4)` | `s[1:4]` |
| Enthält | `s.includes(x)` | `x in s` |
| Verbinden | `arr.join(",")` | `",".join(arr)` |
| Strikte Gleichheit | `===` | `==` |
| Identität | `Object.is(a, b)` (ungefähr) | `a is b` |
| Logik | `&&` `\|\|` `!` | `and` `or` `not` |
| Ternärer Ausdruck | `c ? a : b` | `a if c else b` |
| Ganzzahlige Division | `Math.floor(a / b)` | `a // b` |
| Inkrement | `i++` | `i += 1` |
| Bereichsprüfung | `x > 0 && x < 10` | `0 < x < 10` |
| Spread | `...arr`, `...obj` | `*lst`, `**dct` |
| Typprüfung | `typeof`, `instanceof` | `type()`, `isinstance()` |
| Else-if | `else if` | `elif` |
| Switch | `switch` / `case` | `match` / `case` |
| Zählschleife | `for (let i = 0; i < n; i++)` | `for i in range(n)` |
| Schleife mit Index | `arr.forEach((x, i) => …)` | `for i, x in enumerate(lst)` |
| Do-while | `do { … } while (c)` | `while True:` … `break` |
| Zuweisung im Ausdruck | `(x = f()) !== null` | `(x := f()) is not None` |
| Zur Liste hinzufügen | `arr.push(x)` | `lst.append(x)` |
| Map und Filter | `arr.filter(f).map(g)` | `[g(x) for x in lst if f(x)]` |
| Zahlen sortieren | `arr.sort((a, b) => a - b)` | `lst.sort()` |
| Leeres Set | `new Set()` | `set()` |
| Schlüssel-Wert-Paare | `Object.entries(obj)` | `d.items()` |
| Sicherer Schlüsselzugriff | `obj.key ?? x` | `d.get("key", x)` |
| Funktion definieren | `function f(a, b = 1) {}` | `def f(a, b=1):` |
| Arrow Function | `(x) => x * 2` | `lambda x: x * 2` |
| Rest-Parameter | `(...args)` | `(*args, **kwargs)` |
| Benannte Argumente | `f({ timeout: 30 })` | `f(timeout=30)` |
| Code aus einem String | `eval(code)` | `eval(expr)` / `exec(code)` |
| Importieren | `import { a } from "./m.js"` | `from m import a` |
| Exportieren | `export function a() {}` | Jeder Name auf oberster Ebene |
| Konstruktor | `constructor(x) { this.x = x; }` | `def __init__(self, x): self.x = x` |
| Objekt erzeugen | `new User()` | `User()` |
| Elternklasse aufrufen | `super.method()` | `super().method()` |
| In String umwandeln | `toString()` | `__str__` / `__repr__` |
| Getter | `get x() {}` | `@property` |
| Abfangen | `catch (e) {}` | `except ValueError as e:` |
| Werfen | `throw new Error("x")` | `raise ValueError("x")` |

## Weiterführende Links

Die Links führen überwiegend zu englischsprachigen Seiten.

- [Built-in Types](https://docs.python.org/3/library/stdtypes.html) in der offiziellen Python-Dokumentation
- [PEP 8: Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [Format Specification Mini-Language](https://docs.python.org/3/library/string.html#formatspec)
