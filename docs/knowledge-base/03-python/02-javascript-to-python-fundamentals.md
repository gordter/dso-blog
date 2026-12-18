---
id: javascript-to-python-fundamentals
title: "JavaScript → Python: The Fundamentals"
sidebar_label: "JS → Python: Fundamentals"
sidebar_class_name: sidebar-icon sidebar-icon--js
sidebar_position: 2
description: A guide for JavaScript developers learning Python. Covers how variables, data types, strings, operators, control flow, collections, functions, modules, classes and error handling differ between the two languages.
tags:
  - python
  - javascript
  - migration
  - fundamentals
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Link from '@docusaurus/Link';

<Link id="javascript--python-the-fundamentals" />

# JavaScript → Python: The Fundamentals

This page is for developers who already know JavaScript and are learning Python. It skips what the two languages have in common. It focuses on the places where your JavaScript habits will **mislead you** in Python.

:::info[Prerequisites]

Examples target **Python 3.10+** and modern JavaScript (ES2022+).

:::

:::tip[The one-sentence summary]

JavaScript tries hard to make mismatched types work together. Python is also **dynamically typed**, but it is **strongly typed**: it raises an error instead of guessing what you meant.

:::

---

## Table of contents

- [JavaScript → Python: The Fundamentals](#javascript--python-the-fundamentals)
  - [Table of contents](#table-of-contents)
  - [The key differences at a glance](#the-key-differences-at-a-glance)
  - [Variables](#variables)
    - [No declaration keyword](#no-declaration-keyword)
    - [There is no `const`](#there-is-no-const)
    - [Naming conventions](#naming-conventions)
    - [Scope: no block scope](#scope-no-block-scope)
    - [No hoisting](#no-hoisting)
    - [Unpacking (destructuring)](#unpacking-destructuring)
    - [Type hints are optional and not enforced](#type-hints-are-optional-and-not-enforced)
  - [Data types](#data-types)
    - [Type mapping](#type-mapping)
    - [Numbers: `int` vs `float`](#numbers-int-vs-float)
    - [`None` replaces both `null` and `undefined`](#none-replaces-both-null-and-undefined)
    - [Truthiness](#truthiness)
    - [Checking types](#checking-types)
    - [Type conversion is explicit and strict](#type-conversion-is-explicit-and-strict)
    - [Rounding](#rounding)
    - [Tuples and the trailing comma](#tuples-and-the-trailing-comma)
  - [Strings](#strings)
    - [Literals](#literals)
    - [f-strings replace template literals](#f-strings-replace-template-literals)
    - [Indexing and slicing](#indexing-and-slicing)
    - [Method equivalents](#method-equivalents)
    - [Strings are sequences](#strings-are-sequences)
    - [Unicode length](#unicode-length)
    - [Implicit concatenation of literals](#implicit-concatenation-of-literals)
  - [Operators](#operators)
    - [Arithmetic](#arithmetic)
    - [Comparison](#comparison)
    - [Chained comparisons](#chained-comparisons)
    - [Logical operators are words](#logical-operators-are-words)
    - [Membership: `in` and `not in`](#membership-in-and-not-in)
    - [Assignment operators](#assignment-operators)
    - [Spread → unpacking](#spread--unpacking)
    - [Bitwise](#bitwise)
    - [Other keyword operators](#other-keyword-operators)
  - [Control flow](#control-flow)
    - [if / elif / else](#if--elif--else)
    - [match / case](#match--case)
    - [for loops](#for-loops)
    - [while loops](#while-loops)
    - [The walrus operator](#the-walrus-operator)
  - [Collections](#collections)
    - [Lists](#lists)
    - [Comprehensions](#comprehensions)
    - [Tuples](#tuples)
    - [Sets](#sets)
    - [Dictionaries](#dictionaries)
  - [Functions](#functions)
    - [Defining functions](#defining-functions)
    - [Parameters and default values](#parameters-and-default-values)
    - [*args and **kwargs](#args-and-kwargs)
    - [Scoping and closures](#scoping-and-closures)
    - [exec and eval](#exec-and-eval)
  - [Modules](#modules)
    - [Importing](#importing)
    - [Packages](#packages)
    - [`__name__ == "__main__"`](#__name__--__main__)
    - [Dependencies and virtual environments](#dependencies-and-virtual-environments)
  - [Object-oriented programming](#object-oriented-programming)
    - [Classes](#classes)
    - [Inheritance](#inheritance)
    - [Privacy and properties](#privacy-and-properties)
    - [Static and class methods](#static-and-class-methods)
    - [Functions vs. methods](#functions-vs-methods)
    - [Magic methods](#magic-methods)
    - [Dataclasses](#dataclasses)
  - [Error handling](#error-handling)
    - [try / except / else / finally](#try--except--else--finally)
    - [Raising exceptions](#raising-exceptions)
    - [Context managers: `with`](#context-managers-with)
    - ["Easier to ask forgiveness than permission"](#easier-to-ask-forgiveness-than-permission)
  - [Cheat sheet](#cheat-sheet)
  - [Further reading](#further-reading)

## The key differences at a glance

- **No declarations:** you create a variable by assigning to it (`x = 1`). There is no `let`, `const` or `var`, and no real constants.
- **No block scope:** variables from `if` and `for` blocks stay visible afterwards. Only functions, classes and modules create their own scope.
- **No silent type coercion:** `"5" + 5` raises a `TypeError`, and `int("42px")` raises a `ValueError`.
- **One null value:** `None` replaces `null` and `undefined`. A missing key raises a `KeyError` instead of returning `undefined`.
- **Empty collections are falsy:** `[]` and `{}` count as false in Python.
- **`==` is already strict:** there is no `===`. `==` compares lists and dicts by their contents, and `is` checks identity.
- **Words instead of symbols:** `and`, `or` and `not` replace `&&`, `||` and `!`. The ternary is `a if cond else b`.
- **No `++` or `--`:** write `x += 1`.
- **Different arithmetic:** `//` is integer division, `-7 % 3` is `2`, `round(2.5)` is `2`, and dividing by zero raises an error.
- **More powerful strings:** f-strings (`f"{x:.2f}"`), negative indices (`s[-1]`) and slicing (`s[1:4]`) replace many methods.
- **Indentation is syntax:** blocks start with `:` and are defined by indentation. `else if` is `elif`, and `match` replaces `switch`, without fall-through.
- **Loops go over items:** `for x in items` gives you values. Count with `range()` and get indices with `enumerate()`. There is no `do...while`.
- **List methods that change the list return `None`:** `lst.sort()` sorts in place, numerically, and returns `None`. Use `sorted(lst)` to get a new list.
- **`{}` is an empty dict:** an empty set is `set()`, and sets don't keep insertion order.
- **Strict function calls:** missing or extra arguments raise `TypeError`. Any argument can be passed by name, and `*args` and `**kwargs` collect the rest.
- **Default values are evaluated once:** never use `[]` or `{}` as a default value. Use `None` and create the object inside the function.
- **Explicit `self`, bound methods:** methods take `self` as their first parameter, and `obj.method` keeps its object, so there's no `this` problem.
- **Magic methods:** `__repr__`, `__eq__`, `__len__`, `__add__` and others connect your classes to operators and built-in functions.
- **`try` / `except`:** exceptions are caught by type, `raise` replaces `throw`, and `with` handles cleanup.
- **No `export`:** every top-level name in a module can be imported. Virtual environments replace `node_modules`.

---

## Variables

### No declaration keyword

Python has no `let`, `const` or `var`. You create a variable by assigning to it.

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js title="variables.js"
let count = 0;
const API_URL = "https://example.com";
var legacy = true; // avoid in modern code
```

</TabItem>
<TabItem value="py" label="Python" default>

```python title="variables.py"
count = 0
API_URL = "https://example.com"  # a constant by convention only
```

</TabItem>
</Tabs>

### There is no `const`

Python cannot stop a name from being reassigned. Programmers signal constants with `UPPER_SNAKE_CASE`. Type checkers such as mypy or Pyright can also enforce `typing.Final`, but the interpreter ignores it at runtime.

```python
from typing import Final

MAX_RETRIES: Final = 3
MAX_RETRIES = 5  # runs fine; only a type checker will complain
```

:::note

JavaScript's `const` stops a name from being reassigned, but it doesn't freeze the value. The same is true in Python. To get a value that can't change, use an immutable type: a `tuple` instead of a `list`, or a `frozenset` instead of a `set`.

:::

### Naming conventions

| Concept | JavaScript | Python ([PEP 8](https://peps.python.org/pep-0008/)) |
| --- | --- | --- |
| Variables and functions | `camelCase` | `snake_case` |
| Classes | `PascalCase` | `PascalCase` |
| Constants | `UPPER_SNAKE_CASE` | `UPPER_SNAKE_CASE` |
| "Private" members | `#field` (truly private) | `_name` (convention only) |

### Scope: no block scope

This is the biggest change from JavaScript. In Python, `if`, `for`, `while` and `with` blocks **do not create a new scope**. Only functions, classes and modules do.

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
print(message)  # "hi": the variable outlives the block

for i in range(3):
    pass
print(i)  # 2: the loop variable is still there
```

</TabItem>
</Tabs>

To **reassign** a variable from an enclosing scope, you have to say so explicitly:

```python
counter = 0

def increment():
    global counter      # module-level variable
    counter += 1

def make_counter():
    total = 0
    def inc():
        nonlocal total  # variable from the enclosing function
        total += 1
        return total
    return inc
```

:::warning[`UnboundLocalError`]

If a function assigns to a name anywhere in its body, Python treats that name as **local for the whole function**. Reading it before the assignment raises `UnboundLocalError`, even when a global variable has the same name. Use `global` or `nonlocal` when you mean the outer variable.

:::

### No hoisting

Python runs from top to bottom. Using a name before it is assigned raises `NameError`. There is no equivalent of JavaScript's `var` hoisting or the temporal dead zone.

### Unpacking (destructuring)

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const [a, b] = [1, 2];
[a, b] = [b, a];              // swap (with let)
const [first, ...rest] = [1, 2, 3, 4];
const { name, age } = user;   // object destructuring
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
a, b = 1, 2
a, b = b, a                   # swap, no temp variable
first, *rest = [1, 2, 3, 4]   # rest == [2, 3, 4]
*init, last = [1, 2, 3, 4]    # works at any position

# Python has no dict destructuring; pull values out explicitly:
name, age = user["name"], user["age"]
```

</TabItem>
</Tabs>

### Type hints are optional and not enforced

Python's type hints look like TypeScript, but they work like JSDoc comments. The interpreter **does not check them**.

```python
age: int = 30
age = "thirty"  # runs fine; mypy or Pyright would flag it
```

---

## Data types

### Type mapping

| JavaScript | Python | Notes |
| --- | --- | --- |
| `number` | `int`, `float` | Python keeps integers and floats as separate types |
| `bigint` | `int` | Python `int` has **arbitrary precision** |
| `string` | `str` | Both are immutable |
| `boolean` (`true` / `false`) | `bool` (`True` / `False`) | Capitalized. `bool` is a subclass of `int` |
| `null`, `undefined` | `None` | Python has one "nothing" value |
| `symbol` | — | No direct equivalent |
| `Array` | `list` | Mutable and ordered |
| — | `tuple` | Immutable and ordered: `(1, 2)` |
| `Object` / `Map` | `dict` | Keys can be any hashable value, not only strings |
| `Set` | `set`, `frozenset` | `frozenset` is immutable |
| `Uint8Array` | `bytes`, `bytearray` | Binary data |

### Numbers: `int` vs `float`

```python
type(7)      # <class 'int'>
type(7.0)    # <class 'float'>

7 / 2        # 3.5   true division always returns a float
7 // 2       # 3     floor division
2 ** 100     # 1267650600228229401496703205376 (exact)
```

In JavaScript, `2 ** 100` gives the approximation `1.2676506002282294e+30`. Python integers never overflow, and there is no `Number.MAX_SAFE_INTEGER` to worry about.

:::danger[Division by zero raises an error]

JavaScript returns `Infinity` or `NaN`. Python raises `ZeroDivisionError` for both `1 / 0` and `1.0 / 0.0`. To get those special values on purpose, use `float("inf")` and `float("nan")`, and check for them with `math.isinf()` and `math.isnan()`.

:::

### `None` replaces both `null` and `undefined`

```python
result = None

if result is None:      # the idiomatic check
    ...
```

Reading a missing dictionary key does **not** return `None` the way JavaScript returns `undefined`. It raises `KeyError`. Use `.get()` when the key may be missing:

```python
user = {"name": "Ada"}
user["email"]                  # KeyError
user.get("email")              # None
user.get("email", "n/a")       # "n/a"
```

The same goes for objects: reading an attribute that doesn't exist raises `AttributeError`.

### Truthiness

The falsy values differ in one important place: **empty collections are falsy in Python**.

| Value | JavaScript | Python |
| --- | --- | --- |
| `0`, `0.0` | falsy | falsy |
| `""` (empty string) | falsy | falsy |
| `null` / `undefined` / `None` | falsy | falsy |
| `NaN` | falsy | **truthy** |
| `[]` (empty list) | **truthy** | falsy |
| `{}` (empty object or dict) | **truthy** | falsy |
| `"0"`, `"False"` | truthy | truthy |

```python
items = []
if not items:           # idiomatic "is empty" check
    print("nothing to do")
```

### Checking types

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
typeof 42;              // "number"
typeof null;            // "object" (a historical quirk)
Array.isArray([1, 2]);  // true
x instanceof Date;
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
type(42)                       # <class 'int'>
type(None)                     # <class 'NoneType'>
isinstance([1, 2], list)       # True
isinstance(3, (int, float))    # True: accepts a tuple of types
isinstance(True, int)          # True: bool is a subclass of int
```

</TabItem>
</Tabs>

:::tip

Prefer `isinstance()` to `type(x) == ...`, because `isinstance()` also accepts subclasses.

:::

### Type conversion is explicit and strict

| Goal | JavaScript | Python |
| --- | --- | --- |
| String → integer | `parseInt("42px")` → `42` | `int("42px")` → `ValueError` |
| String → number | `Number("")` → `0` | `int("")` → `ValueError` |
| String → float | `parseFloat("3.14")` | `float("3.14")` |
| Number → string | `String(42)`, `` `${n}` `` | `str(42)`, `f"{n}"` |
| To boolean | `Boolean(x)`, `!!x` | `bool(x)` |
| Base conversion | `parseInt("ff", 16)` | `int("ff", 16)` |

Python never coerces types behind your back:

```python
"5" + 5          # TypeError: can only concatenate str (not "int") to str
"5" + str(5)     # "55"
int("5") + 5     # 10
```

### Rounding

`round()` uses **banker's rounding** (round half to even), so results can surprise JavaScript developers:

```python
round(2.5)       # 2   (JS Math.round(2.5) → 3)
round(3.5)       # 4
round(3.14159, 2)  # 3.14
```

### Tuples and the trailing comma

```python
point = (3, 4)
single = (5,)    # a one-element tuple needs the comma
not_tuple = (5)  # just the integer 5 in parentheses
```

---

## Strings

### Literals

| Feature | JavaScript | Python |
| --- | --- | --- |
| Single or double quotes | `'a'`, `"a"` | `'a'`, `"a"` (no difference) |
| Multi-line | `` `line 1↵line 2` `` | `"""line 1↵line 2"""` |
| Interpolation | `` `Hi ${name}` `` | `f"Hi {name}"` |
| Raw (no escapes) | `` String.raw`\d+` `` | `r"\d+"` |
| Bytes | `new TextEncoder().encode("hi")` | `b"hi"` |

### f-strings replace template literals

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const name = "Ada";
const price = 9.5;
`Hello ${name}, total: ${price.toFixed(2)}`;
`${(0.256 * 100).toFixed(1)}%`;
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
name = "Ada"
price = 9.5
f"Hello {name}, total: {price:.2f}"   # 'Hello Ada, total: 9.50'
f"{0.256:.1%}"                         # '25.6%'
f"{1234567:,}"                         # '1,234,567'
f"{name!r}"                            # "'Ada'" (repr of the value)
f"{price=}"                            # 'price=9.5' (handy for debugging)
```

</TabItem>
</Tabs>

The part after the `:` is the [format specification mini-language](https://docs.python.org/3/library/string.html#formatspec). It replaces most uses of `toFixed()`, `padStart()` and `toLocaleString()`.

### Indexing and slicing

Python strings support negative indices and slicing.

```python
s = "JavaScript"

s[0]        # 'J'
s[-1]       # 't'        (JS: s.at(-1))
s[0:4]      # 'Java'     (JS: s.slice(0, 4))
s[4:]       # 'Script'
s[::-1]     # 'tpircSavaJ'  reversed (JS: [...s].reverse().join(""))
s[::2]      # 'JvSrp'    every second character
len(s)      # 10         (JS: s.length)
```

:::note

An index past the end, such as `s[99]`, raises `IndexError`. JavaScript returns `undefined`. Slices are forgiving, though: `s[5:99]` simply returns what's available.

:::

### Method equivalents

| JavaScript | Python | Notes |
| --- | --- | --- |
| `s.length` | `len(s)` | `len()` is a built-in function, not a property |
| `s.toUpperCase()` | `s.upper()` | |
| `s.toLowerCase()` | `s.lower()` | `s.casefold()` for case-insensitive comparison |
| `s.trim()` | `s.strip()` | `strip()` also accepts characters to remove |
| `s.trimStart()` / `s.trimEnd()` | `s.lstrip()` / `s.rstrip()` | |
| `s.includes("x")` | `"x" in s` | An operator, not a method |
| `s.startsWith("x")` | `s.startswith("x")` | Also accepts a tuple of prefixes |
| `s.endsWith("x")` | `s.endswith("x")` | |
| `s.indexOf("x")` | `s.find("x")` | Returns `-1` if not found |
| — | `s.index("x")` | Raises `ValueError` if not found |
| `s.split(",")` | `s.split(",")` | With no argument, `split()` splits on any whitespace |
| `arr.join(", ")` | `", ".join(arr)` | The method belongs to the **separator** |
| `s.replace("a", "b")` | `s.replace("a", "b", 1)` | Python replaces **all** matches by default |
| `s.replaceAll("a", "b")` | `s.replace("a", "b")` | |
| `s.repeat(3)` | `s * 3` | |
| `s.padStart(5, "0")` | `s.rjust(5, "0")` or `s.zfill(5)` | |
| `s.padEnd(5)` | `s.ljust(5)` | |
| `s.charAt(i)` | `s[i]` | |
| `s.charCodeAt(0)` | `ord(s[0])` | `chr(65)` goes the other way |
| — | `s.title()`, `s.capitalize()` | |
| — | `s.isdigit()`, `s.isalpha()`, `s.isspace()` | Handy checks with no JS equivalent |

:::warning[`join` belongs to the separator]

```python
words = ["a", "b", "c"]
", ".join(words)        # 'a, b, c'
words.join(", ")        # AttributeError
", ".join([1, 2, 3])    # TypeError: convert first
", ".join(map(str, [1, 2, 3]))  # '1, 2, 3'
```

:::

### Strings are sequences

Anything that works on a sequence works on a string:

```python
for ch in "abc":
    print(ch)

list("abc")         # ['a', 'b', 'c']
sorted("banana")    # ['a', 'a', 'a', 'b', 'n', 'n']
"a" in "banana"     # True
```

### Unicode length

JavaScript counts UTF-16 code units. Python counts Unicode code points.

```python
len("😀")   # 1   (JS: "😀".length → 2)
```

### Implicit concatenation of literals

Adjacent string literals are joined at compile time. This is useful for long strings, but it can hide a missing comma in a list:

```python
message = ("This is a long message "
           "split over two lines.")

colors = ["red", "green" "blue"]  # bug: ['red', 'greenblue']
```

---

## Operators

### Arithmetic

| Operation | JavaScript | Python | Difference |
| --- | --- | --- | --- |
| Division | `7 / 2` → `3.5` | `7 / 2` → `3.5` | Same |
| Integer division | `Math.floor(7 / 2)` | `7 // 2` → `3` | Dedicated operator |
| Exponent | `2 ** 3` | `2 ** 3` | Same |
| Modulo, negative operand | `-7 % 3` → `-1` | `-7 % 3` → `2` | Python's result takes the **divisor's** sign |
| Increment | `x++`, `++x` | `x += 1` | No `++` or `--` in Python |
| Matrix multiplication | — | `a @ b` | Used by NumPy and similar libraries |

:::danger[`++x` is valid Python, but it does nothing]

`++x` parses as two unary plus operators, `+(+x)`, so it evaluates to `x` and changes nothing. `x++` is a `SyntaxError`. Always write `x += 1`.

:::

Python also overloads `+` and `*` for sequences:

```python
[1, 2] + [3]      # [1, 2, 3]   (JS: [1, 2] + [3] → "1,23")
[0] * 3           # [0, 0, 0]
"ab" * 3          # 'ababab'    (JS: "ab" * 3 → NaN)
"5" * 3           # '555'       (JS: "5" * 3 → 15)
```

### Comparison

Python has **no `===`**. Its `==` never coerces types, so it already behaves like JavaScript's strict equality.

| Expression | JavaScript `==` | JavaScript `===` | Python `==` |
| --- | --- | --- | --- |
| `1` vs `"1"` | `true` | `false` | `False` |
| `0` vs `""` | `true` | `false` | `False` |
| `null` vs `undefined` | `true` | `false` | (only `None`) |
| `1` vs `1.0` | `true` | `true` | `True` |
| `true` vs `1` | `true` | `false` | `True` (`bool` is an `int`) |
| `[1, 2]` vs `[1, 2]` | `false` | `false` | `True` (compares contents) |

The last row matters a lot: Python's `==` compares lists, dicts and tuples **by value**, deeply. To check whether two names point to the **same object**, use `is`:

```python
a = [1, 2]
b = [1, 2]
a == b      # True:  equal contents
a is b      # False: different objects
a is a      # True
```

:::warning[Use `is` only for `None` and other singletons]

Write `x is None` and `x is not None`, never `x == None`. Don't use `is` to compare numbers or strings. It can seem to work for small values because of interpreter caching, then fail for larger ones.

:::

Comparing unrelated types raises an error instead of coercing:

```python
1 < "2"     # TypeError   (JS: true)
```

### Chained comparisons

Python reads chained comparisons the way math does:

```python
x = 5
0 < x < 10          # True, same as (0 < x) and (x < 10)
a == b == c         # all three are equal
```

In JavaScript, `3 > 2 > 1` is `false`, because it evaluates `(3 > 2) > 1`, which becomes `true > 1`, which becomes `1 > 1`.

### Logical operators are words

| JavaScript | Python |
| --- | --- |
| `a && b` | `a and b` |
| `a \|\| b` | `a or b` |
| `!a` | `not a` |
| `a ?? b` | `a if a is not None else b` |
| `cond ? x : y` | `x if cond else y` |
| `obj?.prop` | No operator: use `getattr(obj, "prop", None)` or `d.get("key")` |

`and` and `or` short-circuit and **return one of their operands**, just like `&&` and `||`:

```python
name = "" or "Anonymous"     # 'Anonymous'
port = 0 or 8080             # 8080, which may be a bug if 0 is valid

port = 0
port = port if port is not None else 8080   # 0: the ?? behavior
```

:::note[Ternary order]

The order is reversed from JavaScript: the value comes first, then the condition.

```python
status = "adult" if age >= 18 else "minor"
```

:::

### Membership: `in` and `not in`

Python's `in` checks **values** in sequences and **keys** in dictionaries. JavaScript's `in` checks property names, which leads to surprising results with arrays.

```python
3 in [1, 2, 3]           # True   (JS: 3 in [1, 2, 3] → false, since index 3 doesn't exist)
"name" in {"name": "Ada"}  # True: checks keys
"Ada" in {"name": "Ada"}.values()  # True
"py" in "python"         # True: substring check
5 not in {1, 2, 3}       # True
```

### Assignment operators

| Operator | JavaScript | Python |
| --- | --- | --- |
| `+=`, `-=`, `*=`, `/=`, `%=`, `**=` | Yes | Yes |
| `//=` | — | Yes |
| `&&=`, `\|\|=`, `??=` | Yes | No equivalent |
| Assignment inside an expression | `if ((m = re.exec(s)))` | Walrus operator `:=` |

```python
import re

if (match := re.search(r"\d+", "order 42")):
    print(match.group())  # '42'
```

### Spread → unpacking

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
config = defaults | overrides   # Python 3.9+
max(*nums)                      # or simply max(nums)
```

</TabItem>
</Tabs>

### Bitwise

`&`, `|`, `^`, `~`, `<<` and `>>` work as in JavaScript, with two differences:

- Python integers are not truncated to 32 bits, so `1 << 40` is exact.
- There is no unsigned right shift (`>>>`).

### Other keyword operators

| JavaScript | Python |
| --- | --- |
| `delete obj.key` | `del d["key"]` (also `del` on variables and list items) |
| `typeof x` | `type(x)` |
| `x instanceof C` | `isinstance(x, C)` |

---

## Control flow

### if / elif / else

Python drops the parentheses and braces. Every block starts with a colon and is defined by its **indentation**. `else if` becomes `elif`.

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

A block can't be empty. Use `pass` as a placeholder:

```python
if user.is_admin:
    pass  # TODO: handle admins
```

:::warning[Indentation is syntax]

Wrong indentation raises `IndentationError`. Mixing tabs and spaces raises `TabError`. Use 4 spaces per level, as [PEP 8](https://peps.python.org/pep-0008/) recommends, and let your editor or a formatter such as Black or Ruff handle it.

:::

For one-line choices, use the [conditional expression](#logical-operators-are-words) `a if cond else b`.

### match / case

`match` arrived in Python 3.10. It looks like `switch`, but it does **structural pattern matching**: it can take apart sequences, dicts and objects while it compares.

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
    console.log("unknown command");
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
        print("unknown command")
```

</TabItem>
</Tabs>

Differences from `switch`:

- **No fall-through and no `break`.** Only the first matching `case` runs.
- `|` combines alternatives, and `_` is the catch-all, like `default`.
- `if` after a pattern adds a **guard**.

Patterns can take values apart and bind them to names:

```python
match point:
    case (0, 0):
        print("origin")
    case (x, 0):
        print(f"on the x-axis at {x}")
    case (x, y) if x == y:
        print("on the diagonal")
    case (x, y):
        print(f"at {x}, {y}")

match event:
    case {"type": "click", "pos": (x, y)}:
        print(f"click at {x}, {y}")
    case {"type": "key", "key": str(key)}:
        print(f"key {key}")
    case [first, *rest]:
        print(f"a sequence starting with {first}")
```

A sequence pattern such as `(x, 0)` matches lists and tuples, but never strings. A mapping pattern matches when the listed keys are present, and extra keys are ignored.

:::danger[A bare name captures; it doesn't compare]

`case RED:` doesn't check whether the value equals `RED`. It matches **anything** and assigns the value to a new variable called `RED`. To compare against a constant, use a dotted name such as `case Color.RED:`, or a literal.

:::

### for loops

Python's `for` always loops over the items of something, like JavaScript's `for...of`. There is no C-style `for (let i = 0; ...)`. To count, use `range()`.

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
for i, item in enumerate(items): ...    # enumerate(items, start=1) counts from 1
for key, value in d.items(): ...

for name, age in zip(names, ages):      # loop over two lists side by side
    print(name, age)
```

</TabItem>
</Tabs>

:::warning[`for...in` habits]

JavaScript's `for...in` gives you keys or indices. Python's `for x in a_list` gives you the **values**. Looping over a dict gives its keys. Use `.items()` for key-value pairs.

:::

`break` and `continue` work as in JavaScript. Python also has a `for...else`: the `else` block runs only when the loop finishes **without** `break`, which is handy for searches.

```python
for user in users:
    if user.name == "Ada":
        print("found")
        break
else:
    print("not found")  # runs only if no break happened
```

:::tip

Don't add or remove items in a list while looping over it. Loop over a copy (`for x in items[:]`) or build a new list with a [comprehension](#comprehensions).

:::

### while loops

`while` works as in JavaScript, minus the parentheses:

```python
attempts = 0
while attempts < 3:
    attempts += 1
```

There is **no `do...while`**. Write `while True` and `break` at the end:

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
do {
  answer = prompt("Continue? (y/n)");
} while (answer !== "y" && answer !== "n");
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
while True:
    answer = input("Continue? (y/n) ")
    if answer in ("y", "n"):
        break
```

</TabItem>
</Tabs>

:::note[No labeled `break`]

Python has no labels like `outer: for (...)`. To leave nested loops, move them into a function and `return`, or use a flag variable. `while` also supports an `else` block, which works the same way as `for...else`.

:::

### The walrus operator

`:=` assigns a value **inside an expression** (Python 3.8+). It's called the walrus operator because `:=` looks like a walrus on its side. Its main use is to avoid computing something twice.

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

More typical uses:

```python
import re

# in a condition
if (match := re.search(r"\d+", text)):
    print(match.group())

# in a comprehension: call transform() once per item, not twice
results = [y for x in data if (y := transform(x)) is not None]

# in a loop that reads chunks
while (chunk := stream.read(1024)):
    handle(chunk)
```

:::warning[Use parentheses]

`:=` binds more loosely than comparisons. `if n := len(items) > 10:` stores the **boolean** `len(items) > 10` in `n`. Write `if (n := len(items)) > 10:`. A bare `x := 5` on its own line is a `SyntaxError`, because plain assignment uses `=`.

:::

---

## Collections

### Lists

A `list` is Python's version of an array: ordered, mutable, and able to hold mixed types.

```python
nums = [3, 1, 2]
empty = []
zeros = [0] * 3              # [0, 0, 0]
grid = [[0] * 3 for _ in range(3)]  # 3×3 grid with separate rows
```

:::danger[`[[0] * 3] * 3` shares rows]

Multiplying a list of lists copies **references**. All three rows are the same object, so changing one changes all of them. Build nested lists with a comprehension, as above.

:::

| JavaScript (`Array`) | Python (`list`) | Notes |
| --- | --- | --- |
| `arr.length` | `len(lst)` | |
| `arr.push(x)` | `lst.append(x)` | |
| `arr.push(...xs)` | `lst.extend(xs)` or `lst += xs` | |
| `arr.pop()` | `lst.pop()` | |
| `arr.shift()` | `lst.pop(0)` | Slow on long lists; use `collections.deque` |
| `arr.unshift(x)` | `lst.insert(0, x)` | |
| `arr.splice(i, 0, x)` | `lst.insert(i, x)` | |
| `arr.splice(i, 1)` | `del lst[i]` or `lst.pop(i)` | |
| — | `lst.remove(x)` | Removes the first `x`; `ValueError` if missing |
| `arr.indexOf(x)` | `lst.index(x)` | Raises `ValueError` instead of returning `-1` |
| `arr.includes(x)` | `x in lst` | |
| — | `lst.count(x)` | |
| `arr.slice(1, 3)` | `lst[1:3]` | |
| `arr.concat(b)` | `lst + b` | |
| `arr.reverse()` | `lst.reverse()` | In place; `lst[::-1]` makes a reversed copy |
| `arr.sort()` | `lst.sort()` | In place; see below |
| `arr.toSorted()` | `sorted(lst)` | Returns a new list |
| `arr.map(f)` | `[f(x) for x in lst]` | See [comprehensions](#comprehensions) |
| `arr.filter(f)` | `[x for x in lst if f(x)]` | |
| `arr.reduce(f, init)` | `functools.reduce(f, lst, init)` | Prefer `sum()`, `min()`, `max()` |
| `arr.some(f)` / `arr.every(f)` | `any(...)` / `all(...)` | `any(x > 0 for x in lst)` |
| `arr.find(f)` | `next((x for x in lst if f(x)), None)` | |
| `arr.flat()` | `[y for x in lst for y in x]` | |
| `arr.length = 0` | `lst.clear()` | |
| `[...arr]` | `lst.copy()`, `lst[:]` or `list(lst)` | Shallow copy |
| `structuredClone(arr)` | `copy.deepcopy(lst)` | Deep copy |

:::warning[Methods that change a list return `None`]

`append()`, `extend()`, `insert()`, `sort()`, `reverse()` and `clear()` change the list in place and return `None`. JavaScript's `sort()` and `reverse()` return the array, so this classic bug catches many newcomers:

```python
nums = nums.sort()   # nums is now None
nums.sort()          # correct: sorts in place
nums = sorted(nums)  # correct: new sorted list
```

:::

Sorting is **numeric by default**, and `key=` replaces JavaScript's compare function:

```python
[10, 9, 1].sort()                      # [1, 9, 10]   (JS: [1, 10, 9], sorted as strings)
sorted(words, key=len)                 # by length
sorted(words, key=str.lower)           # case-insensitive
sorted(users, key=lambda u: u["age"], reverse=True)
```

You can also assign to a slice to replace part of a list: `lst[1:3] = ["a", "b", "c"]`.

### Comprehensions

Comprehensions replace most `map` and `filter` chains. Python has them for lists, dicts and sets.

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
total = sum(n * n for n in nums)   # generator expression: no list in between
```

</TabItem>
</Tabs>

The order is always **expression → `for` → optional `if`**. Python also has `map()` and `filter()` functions, but they return lazy iterators, and comprehensions are considered more Pythonic.

### Tuples

A `tuple` is an immutable list. Use it for fixed groups of values: coordinates, records, several return values, and dict keys. JavaScript has no equivalent.

```python
point = (3, 4)
point = 3, 4                 # the parentheses are optional
x, y = point                 # unpacking

def min_max(nums):
    return min(nums), max(nums)   # returns a tuple

low, high = min_max([3, 1, 2])

point[0] = 10                # TypeError: tuples can't be changed
```

Tuples have only two methods: `t.count(x)` and `t.index(x)`. Everything else that doesn't change a sequence works as usual: `len()`, `in`, indexing, slicing, `+` and `*`.

For records with named fields, use `typing.NamedTuple`:

```python
from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float

p = Point(3, 4)
p.x          # 3
x, y = p     # still unpacks like a tuple
```

:::note

A tuple is only as immutable as its contents. `([1, 2], 3)` holds a list that can still change, and such a tuple can't be used as a dict key or set item.

:::

### Sets

A `set` holds unique, hashable values. Python has had operators for set math for a long time. JavaScript only added the matching methods in ES2025.

```python
tags = {"python", "js"}
empty = set()          # {} would be an empty dict
unique = set([1, 2, 2, 3])   # {1, 2, 3}
```

| JavaScript (`Set`) | Python (`set`) | Notes |
| --- | --- | --- |
| `new Set([1, 2])` | `{1, 2}` or `set([1, 2])` | |
| `s.size` | `len(s)` | |
| `s.add(x)` | `s.add(x)` | |
| — | `s.update(xs)` | Adds several items |
| `s.delete(x)` | `s.discard(x)` | `s.remove(x)` raises `KeyError` if missing |
| `s.has(x)` | `x in s` | |
| `s.clear()` | `s.clear()` | |
| `a.union(b)` | `a \| b` or `a.union(b)` | |
| `a.intersection(b)` | `a & b` | |
| `a.difference(b)` | `a - b` | |
| `a.symmetricDifference(b)` | `a ^ b` | |
| `a.isSubsetOf(b)` | `a <= b` | `a < b` for a proper subset |
| `a.isSupersetOf(b)` | `a >= b` | |
| `a.isDisjointFrom(b)` | `a.isdisjoint(b)` | |

:::warning[Sets are unordered]

A JavaScript `Set` keeps insertion order. A Python `set` makes **no promise about order**. To remove duplicates and keep the order, use `list(dict.fromkeys(items))`.

:::

Set items must be hashable, so lists and dicts can't go in a set. Use tuples, or `frozenset` for an immutable set that can itself go in a set or serve as a dict key.

### Dictionaries

A `dict` covers what JavaScript does with both plain objects and `Map`. Since Python 3.7, dicts keep insertion order.

```python
user = {"name": "Ada", "age": 36}
user["name"]          # 'Ada'
user.name             # AttributeError: no dot access for dict keys
user["email"] = "ada@example.com"
```

Keys can be any hashable value: strings, numbers, tuples. Unlike plain JavaScript objects, keys are **not converted to strings**: `d[1]` and `d["1"]` are different keys. But `1`, `1.0` and `True` count as the **same** key, because they are equal.

| JavaScript (object / `Map`) | Python (`dict`) | Notes |
| --- | --- | --- |
| `obj.key`, `obj["key"]`, `map.get(k)` | `d["key"]` | `KeyError` if missing |
| `obj.key ?? fallback` | `d.get("key", fallback)` | |
| `"key" in obj`, `map.has(k)` | `"key" in d` | |
| `obj.key = v`, `map.set(k, v)` | `d["key"] = v` | |
| `delete obj.key`, `map.delete(k)` | `del d["key"]` | `d.pop("key", None)` doesn't fail if missing |
| `Object.keys(obj)` | `d.keys()` or `list(d)` | |
| `Object.values(obj)` | `d.values()` | |
| `Object.entries(obj)` | `d.items()` | |
| `Object.fromEntries(pairs)` | `dict(pairs)` | |
| `{ ...a, ...b }` | `{**a, **b}` or `a \| b` | |
| `Object.assign(a, b)` | `a.update(b)` or `a \|= b` | |
| `map.size` | `len(d)` | |
| `map.clear()` | `d.clear()` | |
| `{ ...obj }` | `d.copy()` | Shallow copy |
| — | `d.setdefault(k, default)` | Returns `d[k]`, inserting `default` first if needed |
| `JSON.stringify(obj)` / `JSON.parse(s)` | `json.dumps(d)` / `json.loads(s)` | `import json` |

`setdefault`, and the helpers in `collections`, make grouping and counting short:

```python
from collections import Counter, defaultdict

groups = {}
for word in words:
    groups.setdefault(word[0], []).append(word)

groups = defaultdict(list)       # creates missing values for you
for word in words:
    groups[word[0]].append(word)

Counter("mississippi").most_common(2)   # [('i', 4), ('s', 4)]
```

:::warning[Don't change a dict's size while looping over it]

Adding or removing keys while looping raises `RuntimeError: dictionary changed size during iteration`. Loop over a copy of the keys instead: `for key in list(d):`.

:::

`keys()`, `values()` and `items()` return live **views**, not lists. They reflect later changes to the dict. Wrap them in `list()` when you need a fixed snapshot or indexing.

---

## Functions

### Defining functions

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
function greet(name, greeting = "Hello") {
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
def greet(name: str, greeting: str = "Hello") -> str:
    """Return a greeting. This docstring shows up in help(greet)."""
    return f"{greeting}, {name}!"

square = lambda x: x * x   # one expression only

def log(msg):              # anything longer needs def
    from datetime import datetime
    print(datetime.now().isoformat(), msg)
```

</TabItem>
</Tabs>

Key differences:

- **`def` instead of `function`.** There are no arrow functions. `lambda` exists, but it's limited to **one expression**. Anything else needs `def`.
- **No return value means `None`**, the counterpart of `undefined`.
- **Calls are checked strictly.** A missing or extra argument raises `TypeError`. JavaScript fills missing arguments with `undefined` and ignores extra ones.
- **Defining a function is a statement that runs.** A function exists only after its `def` has run, so there's no hoisting as with JavaScript `function` declarations. Calling a function that is defined further down in a module works, as long as the call itself runs after the `def`.
- Functions are first-class objects, as in JavaScript: you can pass them around, return them and store them in data structures.

### Parameters and default values

Python can pass any argument **by name**. JavaScript gets something similar by passing an options object.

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

connect("db.local", timeout=30)        # keyword argument
connect(host="db.local", port=5433)    # any argument can be named
```

</TabItem>
</Tabs>

:::danger[Mutable default values are shared]

A default value is evaluated **once**, when `def` runs, not on every call. A list or dict as a default is therefore shared between all calls:

```python
def add_item(item, items=[]):    # bug
    items.append(item)
    return items

add_item("a")   # ['a']
add_item("b")   # ['a', 'b']  the same list again

def add_item(item, items=None):  # correct
    if items is None:
        items = []
    items.append(item)
    return items
```

JavaScript evaluates default values on every call, so this trap doesn't exist there.

:::

### *args and **kwargs

`*args` collects extra positional arguments into a **tuple**, like JavaScript's rest parameter `...args`. `**kwargs` collects extra keyword arguments into a **dict**, which has no JavaScript equivalent.

```python
def report(title, *args, **kwargs):
    print(title)      # 'Sales'
    print(args)       # (1, 2, 3)
    print(kwargs)     # {'region': 'EU', 'year': 2026}

report("Sales", 1, 2, 3, region="EU", year=2026)
```

The same symbols **unpack** values at the call site, like JavaScript's spread:

```python
nums = [1, 2, 3]
options = {"sep": " | ", "end": "\n"}

print(*nums, **options)      # 1 | 2 | 3
```

A bare `*` makes every parameter after it **keyword-only**, and `/` makes every parameter before it **positional-only**:

```python
def move(x, y, /, *, speed=1, animate=False): ...

move(10, 20, speed=2)        # OK
move(10, 20, 2)              # TypeError: speed must be named
move(x=10, y=20)             # TypeError: x and y can't be named
```

A common use of `*args, **kwargs` is a wrapper that passes everything through:

```python
def logged(func):
    def wrapper(*args, **kwargs):
        print(f"calling {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@logged            # decorator: same as add = logged(add)
def add(a, b):
    return a + b
```

:::note[Decorators]

The `@name` line above a `def` is a **decorator**: a function that takes a function and returns a replacement. You'll meet built-in decorators such as `@property`, `@staticmethod` and `@dataclass` in the [OOP section](#object-oriented-programming).

:::

### Scoping and closures

Python looks up names in four scopes, in this order, known as **LEGB**:

1. **L**ocal: the current function
2. **E**nclosing: outer functions, for nested functions
3. **G**lobal: the module
4. **B**uilt-in: names such as `len`, `print` and `range`

As described under [Variables](#scope-no-block-scope), only functions, classes and modules create scopes, and blocks don't. Reading an outer variable just works. To **reassign** it, you need `global` or `nonlocal`.

Closures work as in JavaScript:

```python
def make_multiplier(factor):
    def multiply(x):
        return x * factor   # factor comes from the enclosing scope
    return multiply

double = make_multiplier(2)
double(5)   # 10
```

:::warning[Closures in loops capture the variable, not the value]

With `let`, JavaScript creates a new variable for every loop iteration. Python has no block scope, so all closures share **one** loop variable:

```python
funcs = [lambda: i for i in range(3)]
[f() for f in funcs]        # [2, 2, 2]

funcs = [lambda i=i: i for i in range(3)]   # fix: bind the value as a default
[f() for f in funcs]        # [0, 1, 2]
```

:::

:::danger[Don't shadow built-ins]

Naming a variable `list`, `dict`, `str`, `id`, `type` or `input` hides the built-in for the rest of that scope. After `list = [1, 2]`, a call to `list("abc")` fails with `TypeError`.

:::

### exec and eval

Like JavaScript's `eval()`, Python can run code from a string. It splits the job into two functions:

| Function | Runs | Returns |
| --- | --- | --- |
| `eval(source)` | A single **expression** | The result |
| `exec(source)` | Any **statements**, including `def`, loops and imports | Always `None` |

```python
eval("2 + 3 * 4")               # 14

namespace = {}
exec("def hello(name):\n    return 'hi ' + name", namespace)
namespace["hello"]("Ada")       # 'hi Ada'
```

Pass a dict as the namespace to keep the code from reading or changing your module's variables. `exec()` can't reliably create or change local variables inside a function.

:::danger[Never run untrusted input]

`eval()` and `exec()` run arbitrary code, with the same risks as JavaScript's `eval()`. Passing a restricted namespace does **not** make them safe. To read data, use safe parsers instead:

```python
import ast, json

ast.literal_eval("[1, 2, {'a': 3}]")   # only Python literals, no code
json.loads('{"a": 1}')
```

:::

---

## Modules

### Importing

Every `.py` file is a module. Python has no `export` keyword: **every top-level name is importable**.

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
import utils                  # use as utils.area(2)
import numpy as np            # alias, a common convention
```

</TabItem>
</Tabs>

- There are **no default exports**.
- Names that start with `_` are private by convention. `from module import *` skips them, but they can still be imported explicitly.
- `__all__ = ["area", "Circle"]` defines what `from module import *` imports. Avoid `import *` in your own code.
- As with ES modules, a module's code runs **once**, on its first import. Later imports reuse the cached module from `sys.modules`.

### Packages

A folder of modules is a **package**. An `__init__.py` file in it marks it as a regular package and runs when the package is imported.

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
from myapp.models import Invoice      # absolute import (preferred)
from ..models import Invoice          # relative import, inside a package only
from . import tax                     # a module next to this one
```

### `__name__ == "__main__"`

Every module has a `__name__`. It's the module's import name, or `"__main__"` when you run the file directly. This lets one file work both as a library and as a script, like `require.main === module` in Node.js:

```python
def main():
    print("running as a script")

if __name__ == "__main__":
    main()      # runs for `python file.py`, not for `import file`
```

### Dependencies and virtual environments

| npm world | Python world |
| --- | --- |
| `npm install requests` | `pip install requests` |
| `package.json` | `pyproject.toml` (older projects: `requirements.txt`) |
| `node_modules/` per project | A virtual environment, usually `.venv/` |
| `npx tool` | `pipx run tool` or `uvx tool` |
| npm registry | [PyPI](https://pypi.org/) |

Python installs packages globally unless you activate a **virtual environment**. Create one for every project:

```bash
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install requests
```

Tools such as [uv](https://docs.astral.sh/uv/) or Poetry handle the environment and a lock file for you, closer to the npm experience.

---

## Object-oriented programming

### Classes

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
    return `Hi, I'm ${this.name}`;
  }
}

const ada = new User("Ada", "ada@example.com");
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
class User:
    count = 0                       # class attribute, shared

    def __init__(self, name, email):
        self.name = name            # instance attributes
        self.email = email
        User.count += 1

    def greet(self):
        return f"Hi, I'm {self.name}"

ada = User("Ada", "ada@example.com")   # no `new`
```

</TabItem>
</Tabs>

- `__init__` is the constructor. It initializes an object that already exists.
- **`self` is explicit.** Every method takes the instance as its first parameter, and you must write `self.name`: a bare `name` would be a local variable. `self` is only a convention, not a keyword.
- There's **no `new`**. You create an object by calling the class.
- Attributes are usually created in `__init__`. A class doesn't declare its fields as in JavaScript class fields, unless you use a [dataclass](#dataclasses).

:::warning[Mutable class attributes are shared]

A list or dict defined directly in the class body belongs to the **class**, so all instances share it. Create per-object values in `__init__`.

```python
class Cart:
    items = []                 # bug: one list for every cart

class Cart:
    def __init__(self):
        self.items = []        # correct: one list per cart
```

:::

### Inheritance

```python
class Admin(User):
    def __init__(self, name, email, permissions):
        super().__init__(name, email)    # JS: super(name, email)
        self.permissions = permissions

    def greet(self):                      # override
        return super().greet() + " (admin)"

isinstance(Admin("Bo", "bo@x.io", []), User)   # True
```

Python supports **multiple inheritance** (`class C(A, B):`). The method resolution order decides which parent's method wins, and you can inspect it with `C.__mro__`. In practice, it's mostly used for small mixin classes.

### Privacy and properties

Python has no truly private members like JavaScript's `#field`. It relies on naming conventions:

| Name | Meaning |
| --- | --- |
| `name` | Public |
| `_name` | Internal by convention; please don't touch from outside |
| `__name` | Name mangling: renamed to `_ClassName__name` to avoid clashes in subclasses |

Instead of `get` and `set` accessors, use `@property`:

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
t.fahrenheit = 212      # calls the setter
t.fahrenheit            # 212.0
```

</TabItem>
</Tabs>

Start with plain public attributes. You can turn one into a property later without changing any code that uses it.

### Static and class methods

```python
class Date:
    def __init__(self, year, month, day):
        self.year, self.month, self.day = year, month, day

    @staticmethod
    def is_leap(year):                 # like JS `static`: no self, no cls
        return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

    @classmethod
    def from_string(cls, text):        # gets the class as `cls`
        return cls(*map(int, text.split("-")))

d = Date.from_string("2026-12-16")     # an alternative constructor
```

`@classmethod` has no direct JavaScript equivalent. It receives the class it was called on, so it also creates the right type when a subclass calls it. It's the usual way to write alternative constructors.

### Functions vs. methods

In Python, a method is simply a **function defined inside a class**. The difference appears when you access it:

```python
class Greeter:
    def __init__(self, name):
        self.name = name

    def hello(self):
        return f"Hello from {self.name}"

g = Greeter("Ada")

Greeter.hello        # a plain function that expects `self`
g.hello              # a bound method: self is already filled in
Greeter.hello(g)     # same as g.hello()
```

The big win for JavaScript developers: **a bound method remembers its object**. JavaScript's `this` depends on how a function is called, so passing a method around loses it. In Python, it just works:

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
const hello = g.hello;
hello();                         // TypeError: this is undefined
setTimeout(g.hello, 100);        // same problem
setTimeout(g.hello.bind(g), 100);  // fix
```

</TabItem>
<TabItem value="py" label="Python" default>

```python
hello = g.hello
hello()                          # 'Hello from Ada'
buttons.on_click(g.hello)        # self stays bound
```

</TabItem>
</Tabs>

Other differences between functions and methods:

- **Functions:** called as `len(x)` and `sorted(x)`. Python uses built-in functions where JavaScript often uses a method or property, such as `len(lst)` instead of `arr.length`.
- **Methods:** called as `obj.method()`. They belong to a type, such as `str.upper` or `list.append`.
- Many built-in functions call a magic method behind the scenes: `len(x)` calls `x.__len__()`, and `str(x)` calls `x.__str__()`.

### Magic methods

Methods whose names start and end with two underscores, called **dunder methods** ("double underscore"), connect your classes to Python's syntax and built-in functions. JavaScript has a few hooks of this kind, such as `toString()` and `Symbol.iterator`. Python uses them for almost everything.

| Method | Triggered by | JavaScript counterpart |
| --- | --- | --- |
| `__init__(self, ...)` | `MyClass(...)` | `constructor` |
| `__repr__(self)` | `repr(obj)`, the console, debuggers | — |
| `__str__(self)` | `str(obj)`, `print(obj)`, f-strings | `toString()` |
| `__eq__(self, other)` | `a == b` | — (always identity) |
| `__lt__`, `__le__`, `__gt__`, `__ge__` | `<`, `<=`, `>`, `>=`, `sorted()` | `valueOf()` (roughly) |
| `__hash__(self)` | Use as a dict key or set item | — |
| `__len__(self)` | `len(obj)` | `length` |
| `__bool__(self)` | `if obj:`, `bool(obj)` | — |
| `__getitem__(self, key)` | `obj[key]` | `Proxy` |
| `__contains__(self, item)` | `item in obj` | — |
| `__iter__(self)` | `for x in obj` | `[Symbol.iterator]()` |
| `__add__`, `__sub__`, `__mul__`, ... | `+`, `-`, `*`, ... | — (no operator overloading) |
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
x, y = v             # unpacking works thanks to __iter__
```

:::tip[`__repr__` first]

If you only write one, write `__repr__`. `str()` and `print()` fall back to it when there's no `__str__`. A good `__repr__` looks like the code that would create the object.

:::

:::warning[`__eq__` and `__hash__` belong together]

If you define `__eq__` without `__hash__`, Python sets `__hash__` to `None`, and your objects can no longer go into sets or serve as dict keys. Define `__hash__` too, based on the same fields, but only for objects that don't change.

:::

### Dataclasses

For classes that mainly hold data, `@dataclass` writes `__init__`, `__repr__` and `__eq__` for you:

```python
from dataclasses import dataclass, field

@dataclass
class Product:
    name: str
    price: float
    tags: list[str] = field(default_factory=list)   # safe mutable default

p = Product("Book", 12.5)
p                          # Product(name='Book', price=12.5, tags=[])
p == Product("Book", 12.5) # True
```

`@dataclass(frozen=True)` makes instances immutable and hashable, and `order=True` adds `<` and the other comparison operators.

---

## Error handling

### try / except / else / finally

<Tabs groupId="language">
<TabItem value="js" label="JavaScript">

```js
try {
  const data = JSON.parse(text);
  save(data);
} catch (err) {
  if (err instanceof SyntaxError) {
    console.error("invalid JSON:", err.message);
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
    print("invalid JSON:", err)
except (KeyError, TypeError):
    print("unexpected structure")
else:
    save(data)       # runs only if no exception occurred
finally:
    cleanup()        # always runs
```

</TabItem>
</Tabs>

- `catch` becomes `except`, and you **filter by type** directly. Python checks the `except` clauses from top to bottom, and the first match wins, so put specific exceptions before general ones.
- A tuple catches several types at once: `except (KeyError, TypeError):`.
- `else` runs only when the `try` block raised nothing. Put code there that shouldn't be protected by the `except` clauses.
- `finally` always runs, as in JavaScript.

:::warning[Don't catch everything]

A bare `except:` also catches `KeyboardInterrupt` (Ctrl+C) and `SystemExit`. If you really need a catch-all, use `except Exception as err:` and log or re-raise the error. Never silence errors with `except: pass`.

:::

:::note[The error variable is deleted]

After an `except ... as err:` block, `err` no longer exists. Python deletes it to avoid reference cycles. Assign it to another variable if you need it later.

:::

### Raising exceptions

| JavaScript | Python |
| --- | --- |
| `throw new Error("msg")` | `raise ValueError("msg")` |
| `throw err` (inside `catch`) | `raise` (re-raises the current exception) |
| `new Error("msg", { cause: err })` | `raise RuntimeError("msg") from err` |
| `class MyError extends Error {}` | `class MyError(Exception): ...` |
| `err.message` | `str(err)` or `err.args` |

JavaScript can throw anything, even a string. Python can only raise instances of `BaseException` subclasses. In practice, use the built-in exceptions or subclasses of `Exception`:

```python
class PaymentError(Exception):
    """Base class for payment problems."""

class CardDeclined(PaymentError):
    def __init__(self, reason):
        super().__init__(f"card declined: {reason}")
        self.reason = reason

def charge(amount):
    if amount <= 0:
        raise ValueError(f"amount must be positive, got {amount}")
    try:
        gateway.charge(amount)
    except TimeoutError as err:
        raise PaymentError("gateway timed out") from err   # keeps the original as __cause__
```

Common built-in exceptions:

| Exception | Typical cause |
| --- | --- |
| `ValueError` | Right type, wrong value: `int("abc")` |
| `TypeError` | Wrong type: `"5" + 5`, wrong number of arguments |
| `KeyError` | Missing dict key |
| `IndexError` | List index out of range |
| `AttributeError` | Missing attribute or method |
| `FileNotFoundError` | Missing file (a subclass of `OSError`) |
| `ZeroDivisionError` | Division by zero |
| `NotImplementedError` | Placeholder for a method that subclasses must implement |

### Context managers: `with`

Many `try/finally` blocks only exist to clean something up. A `with` block does that automatically, even when an exception occurs:

```python
with open("data.txt") as f:      # the file closes when the block ends
    content = f.read()

import threading
lock = threading.Lock()
with lock:                       # acquired here, released afterwards
    ...
```

To write your own, implement `__enter__` and `__exit__`, or use `contextlib.contextmanager`:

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

with timer("query"):
    run_query()
```

### "Easier to ask forgiveness than permission"

JavaScript code usually checks first ("look before you leap"). Idiomatic Python often just tries and handles the failure, known as **EAFP**:

```python
# LBYL: check first
if "email" in user and user["email"]:
    send(user["email"])

# EAFP: try, then handle the failure
try:
    send(user["email"])
except KeyError:
    log("no email")
```

Exceptions are part of normal control flow in Python: even the iterator behind a `for` loop signals its end with `StopIteration`. Since Python 3.11, a `try` block costs almost nothing when no exception occurs. Both styles are fine. EAFP avoids race conditions, for example between checking whether a file exists and opening it.

---

## Cheat sheet

| Topic | JavaScript | Python |
| --- | --- | --- |
| Declare a variable | `let x = 1` | `x = 1` |
| Constant | `const X = 1` | `X = 1` (convention) |
| Null value | `null` / `undefined` | `None` |
| Booleans | `true` / `false` | `True` / `False` |
| Interpolation | `` `${x}` `` | `f"{x}"` |
| Length | `s.length` | `len(s)` |
| Last item | `s.at(-1)` | `s[-1]` |
| Substring | `s.slice(1, 4)` | `s[1:4]` |
| Contains | `s.includes(x)` | `x in s` |
| Join | `arr.join(",")` | `",".join(arr)` |
| Strict equality | `===` | `==` |
| Identity | `Object.is(a, b)` (roughly) | `a is b` |
| Logical | `&&` `\|\|` `!` | `and` `or` `not` |
| Ternary | `c ? a : b` | `a if c else b` |
| Integer division | `Math.floor(a / b)` | `a // b` |
| Increment | `i++` | `i += 1` |
| Range check | `x > 0 && x < 10` | `0 < x < 10` |
| Spread | `...arr`, `...obj` | `*lst`, `**dct` |
| Type check | `typeof`, `instanceof` | `type()`, `isinstance()` |
| Else-if | `else if` | `elif` |
| Switch | `switch` / `case` | `match` / `case` |
| Counting loop | `for (let i = 0; i < n; i++)` | `for i in range(n)` |
| Loop with index | `arr.forEach((x, i) => …)` | `for i, x in enumerate(lst)` |
| Do-while | `do { … } while (c)` | `while True:` … `break` |
| Assign in an expression | `(x = f()) !== null` | `(x := f()) is not None` |
| Add to a list | `arr.push(x)` | `lst.append(x)` |
| Map and filter | `arr.filter(f).map(g)` | `[g(x) for x in lst if f(x)]` |
| Sort numbers | `arr.sort((a, b) => a - b)` | `lst.sort()` |
| Empty set | `new Set()` | `set()` |
| Key-value pairs | `Object.entries(obj)` | `d.items()` |
| Safe key lookup | `obj.key ?? x` | `d.get("key", x)` |
| Define a function | `function f(a, b = 1) {}` | `def f(a, b=1):` |
| Arrow function | `(x) => x * 2` | `lambda x: x * 2` |
| Rest parameters | `(...args)` | `(*args, **kwargs)` |
| Named arguments | `f({ timeout: 30 })` | `f(timeout=30)` |
| Code from a string | `eval(code)` | `eval(expr)` / `exec(code)` |
| Import | `import { a } from "./m.js"` | `from m import a` |
| Export | `export function a() {}` | Every top-level name |
| Constructor | `constructor(x) { this.x = x; }` | `def __init__(self, x): self.x = x` |
| Create an object | `new User()` | `User()` |
| Call the parent class | `super.method()` | `super().method()` |
| Convert to string | `toString()` | `__str__` / `__repr__` |
| Getter | `get x() {}` | `@property` |
| Catch | `catch (e) {}` | `except ValueError as e:` |
| Throw | `throw new Error("x")` | `raise ValueError("x")` |

## Further reading

- [Built-in types](https://docs.python.org/3/library/stdtypes.html) in the official Python documentation
- [PEP 8: Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [Format specification mini-language](https://docs.python.org/3/library/string.html#formatspec)
