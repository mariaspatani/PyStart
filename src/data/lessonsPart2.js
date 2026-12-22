export const lessonsPart2 = {
  'les-12-1': {
    id: 'les-12-1',
    moduleId: 'mod-12',
    title: 'Functions: Parameters, Arguments & Return Values',
    duration: '30 min',
    objectives: [
      'Define and call functions with def and return',
      'Use positional, keyword, and default arguments',
      'Return multiple values from a function',
    ],
    intro:
      'Functions are reusable blocks of code that perform a specific task. They keep your programs organized, readable, and DRY (Don’t Repeat Yourself).',
    concepts: [
      {
        heading: 'Arguments & Multiple Returns',
        body: 'Define with `def name(params):`. Positional arguments match by order; keyword arguments match by name (`greet(age=20, name="Alex")`). Default arguments provide fallback values (`def greet(name="Learner"):`). Returning `a, b` returns a tuple `(a, b)` that you can unpack.',
      },
    ],
    syntax: `def add(a, b=0):\n    return a + b\n\ndef min_max(nums):\n    return min(nums), max(nums)`,
    examples: [
      {
        title: 'Default Arguments & Multiple Return Values',
        code: `def greet(name, role="Student"):\n    return f"Hello {name} ({role})"\n\nprint(greet("Maya"))\nprint(greet(role="Mentor", name="Sam"))`,
        explanation: [
          '`role` defaults to `"Student"` when omitted.',
          'The second call uses keyword arguments so order does not matter.',
        ],
        output: `Hello Maya (Student)\nHello Sam (Mentor)`,
      },
    ],
    commonMistakes: [
      'Placing a default parameter before a non-default parameter (`def f(a=1, b):`) causes a `SyntaxError`.',
      'Using `print()` instead of `return` when the caller needs the computed value.',
    ],
    notes: 'Avoid mutable default arguments like `def f(items=[]):`; use `None` instead.',
    quickCheck: {
      question: 'What does a Python function return if it has no return statement?',
      choices: ['0', 'False', 'None', 'Empty string'],
      correct: 2,
      explanation: 'Functions without an explicit `return` implicitly return `None`.',
    },
  },
  'les-12-2': {
    id: 'les-12-2',
    moduleId: 'mod-12',
    title: '*args, **kwargs, Scope, Lambda & Recursion',
    duration: '25 min',
    objectives: [
      'Accept variable-length arguments with *args and **kwargs',
      'Understand local vs global variable scope',
      'Write concise lambda functions and recursive functions',
    ],
    intro:
      'Python functions can accept any number of arguments, operate in isolated scopes, be written inline as lambdas, or call themselves recursively.',
    concepts: [
      {
        heading: '*args, **kwargs, Scope, Lambda & Recursion',
        body: '`*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict. Variables inside a function are local unless `global` is used. `lambda x: x * 2` creates an anonymous one-line function. Recursion solves problems by calling itself with a base case.',
      },
    ],
    syntax: `def total(*args):\n    return sum(args)\n\nsquare = lambda x: x * x`,
    examples: [
      {
        title: 'Variable Args, Lambda & Recursive Factorial',
        code: `def show_info(*args, **kwargs):\n    print(args, kwargs)\n\nshow_info(1, 2, lang="Python")\n\ndef fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\nprint(fact(5))`,
        explanation: [
          '`*args` captures `(1, 2)` and `**kwargs` captures `{\'lang\': \'Python\'}`.',
          '`fact(5)` recursively multiplies `5 * 4 * 3 * 2 * 1 = 120` stopping at `n <= 1`.',
        ],
        output: `(1, 2) {'lang': 'Python'}\n120`,
      },
    ],
    commonMistakes: [
      'Forgetting a base case in recursion causes `RecursionError: maximum recursion depth exceeded`.',
    ],
    notes: 'Prefer regular `def` functions over `lambda` whenever the logic spans more than one simple expression.',
    quickCheck: {
      question: 'What type does **kwargs receive inside a function?',
      choices: ['list', 'tuple', 'dict', 'set'],
      correct: 2,
      explanation: '`**kwargs` packs keyword arguments into a Python dictionary (`dict`).',
    },
  },
  'les-13-1': {
    id: 'les-13-1',
    moduleId: 'mod-13',
    title: 'Modules, Packages, pip, venv & __main__',
    duration: '35 min',
    objectives: [
      'Import built-in and custom modules using import and from ... import',
      'Understand packages, pip, and virtual environments',
      'Use if __name__ == "__main__": to structure runnable modules',
    ],
    intro:
      'As programs grow, splitting code into separate `.py` files (modules) and folders (packages) keeps projects clean and reusable.',
    concepts: [
      {
        heading: 'Imports, pip, Virtual Environments & __main__',
        body: 'Use `import math` or `from math import sqrt`. A package is a folder of modules (often with `__init__.py`). `pip install package_name` installs third-party packages from PyPI. Virtual environments (`python -m venv .venv`) isolate project dependencies. `if __name__ == "__main__":` runs code only when the file is executed directly, not when imported.',
      },
    ],
    syntax: `from math import sqrt\n\nif __name__ == "__main__":\n    print(sqrt(25))`,
    examples: [
      {
        title: 'Using Built-in Modules & Entry Guard',
        code: `import math\nfrom random import randint\n\nif __name__ == "__main__":\n    print(math.pi)\n    print("Dice:", randint(1, 6))`,
        explanation: [
          '`import math` loads the math module; `math.pi` accesses Pi.',
          '`from random import randint` imports just `randint`.',
          'The `__main__` guard prevents test prints from running if this file is imported elsewhere.',
        ],
        output: `3.141592653589793\nDice: 4`,
      },
    ],
    commonMistakes: [
      'Naming your own file `random.py` or `math.py` shadows Python’s built-in module and breaks imports.',
    ],
    notes: 'Always activate a virtual environment before installing packages for a real project.',
    quickCheck: {
      question: 'Why do we write if __name__ == "__main__": in a Python script?',
      choices: [
        'To make the script run faster',
        'To run certain code only when executed directly, not when imported',
        'To import all standard libraries',
        'To create a virtual environment',
      ],
      correct: 1,
      explanation: 'When imported, `__name__` is the module name; when run directly, `__name__` is `"__main__"`.',
    },
  },
  'les-14-1': {
    id: 'les-14-1',
    moduleId: 'mod-14',
    title: 'File Handling: Text, CSV, JSON & with Statement',
    duration: '45 min',
    objectives: [
      'Open, read, write, and append files using modes (r, w, a, r+)',
      'Use the with context manager so files close automatically',
      'Read and write CSV and JSON files safely with exception handling',
    ],
    intro:
      'Programs often need to persist data to disk. Python makes reading and writing plain text, CSV spreadsheets, and JSON data straightforward.',
    concepts: [
      {
        heading: 'File Modes, with Statement, CSV & JSON',
        body: 'Modes: `"r"` (read), `"w"` (write/overwrite), `"a"` (append). Always prefer `with open("file.txt", "r") as f:` because it closes the file automatically even if an error occurs. Use the built-in `csv` and `json` modules for structured data, wrapped in `try/except FileNotFoundError`.',
      },
    ],
    syntax: `import json\nwith open("data.json", "w") as f:\n    json.dump({"score": 100}, f)`,
    examples: [
      {
        title: 'Writing, Reading & JSON Handling',
        code: `import json\n\ndata = {"user": "Alex", "xp": 150}\ntext = json.dumps(data)\nprint("JSON:", text)\nparsed = json.loads(text)\nprint("User:", parsed["user"])`,
        explanation: [
          '`json.dumps()` serializes a Python dictionary into a JSON string.',
          '`json.loads()` parses a JSON string back into a Python dictionary.',
        ],
        output: `JSON: {"user": "Alex", "xp": 150}\nUser: Alex`,
      },
    ],
    commonMistakes: [
      'Opening an existing file in `"w"` mode erases its previous contents—use `"a"` to append.',
    ],
    notes: 'Always specify `encoding="utf-8"` when opening text files across different operating systems.',
    quickCheck: {
      question: 'Which file mode adds new content to the end of a file without erasing existing content?',
      choices: ['"r"', '"w"', '"a"', '"x"'],
      correct: 2,
      explanation: '`"a"` stands for append mode, which writes to the end of the file.',
    },
  },
  'les-15-1': {
    id: 'les-15-1',
    moduleId: 'mod-15',
    title: 'Exception Handling: try, except, else, finally & raise',
    duration: '35 min',
    objectives: [
      'Distinguish syntax errors from runtime exceptions',
      'Handle errors gracefully with try, except, else, and finally',
      'Raise built-in and custom exceptions',
    ],
    intro:
      'Syntax errors stop Python from running your code at all, while exceptions happen at runtime (like dividing by zero or opening a missing file). Exception handling keeps your app from crashing.',
    concepts: [
      {
        heading: 'try / except / else / finally & Custom Exceptions',
        body: '`try` runs risky code. `except SomeError:` catches specific errors. `else` runs if no error occurred. `finally` always runs (great for cleanup). Use `raise ValueError("msg")` to trigger an error, or subclass `Exception` for custom errors.',
      },
    ],
    syntax: `try:\n    val = int("abc")\nexcept ValueError as e:\n    print("Invalid:", e)\nfinally:\n    print("Done")`,
    examples: [
      {
        title: 'Catching Multiple Exceptions & Raising Custom Errors',
        code: `class AgeError(Exception):\n    pass\n\ntry:\n    age = -5\n    if age < 0:\n        raise AgeError("Age cannot be negative")\nexcept (ValueError, AgeError) as err:\n    print("Error:", err)\nfinally:\n    print("Validation finished")`,
        explanation: [
          '`AgeError` inherits from `Exception`.',
          '`raise AgeError(...)` triggers the `except` block.',
          '`finally` executes regardless of whether an error occurred.',
        ],
        output: `Error: Age cannot be negative\nValidation finished`,
      },
    ],
    commonMistakes: [
      'Using a bare `except:` catches everything (even keyboard interrupts); catch specific exceptions like `ValueError`.',
    ],
    notes: 'Use `else:` in a `try` block for code that should run only if the `try` succeeded.',
    quickCheck: {
      question: 'Which block in try-except-else-finally ALWAYS executes?',
      choices: ['try', 'except', 'else', 'finally'],
      correct: 3,
      explanation: 'The `finally` block always runs, whether an exception was raised or not.',
    },
  },
  'les-16-1': {
    id: 'les-16-1',
    moduleId: 'mod-16',
    title: 'OOP Part 1: Classes, Objects, __init__ & Methods',
    duration: '30 min',
    objectives: [
      'Define classes, constructors (__init__), and create objects',
      'Differentiate instance variables vs class variables',
      'Write instance, @classmethod, and @staticmethod methods',
    ],
    intro:
      'Object-Oriented Programming (OOP) models real-world entities as objects bundling data (attributes) and behavior (methods).',
    concepts: [
      {
        heading: 'Classes, __init__ & Method Types',
        body: 'A class is a blueprint; an object is an instance. `__init__(self, ...)` initializes instance attributes. Class variables are shared across all instances. `@classmethod` receives `cls`; `@staticmethod` is a utility function inside the class.',
      },
    ],
    syntax: `class Student:\n    school = "PyStart"\n    def __init__(self, name):\n        self.name = name`,
    examples: [
      {
        title: 'Student Class with Instance & Class Methods',
        code: `class Student:\n    platform = "PyStart"\n    def __init__(self, name, xp=0):\n        self.name = name\n        self.xp = xp\n    def info(self):\n        return f"{self.name} ({self.xp} XP) @ {self.platform}"\n\ns = Student("Alex", 50)\nprint(s.info())`,
        explanation: [
          '`platform` is a class variable shared by all `Student` objects.',
          '`self.name` and `self.xp` are instance variables unique to `s`.',
          '`s.info()` calls an instance method.',
        ],
        output: `Alex (50 XP) @ PyStart`,
      },
    ],
    commonMistakes: [
      'Forgetting `self` as the first parameter in instance methods raises `TypeError`.',
    ],
    notes: 'Class names in Python follow `PascalCase` (e.g., `BankAccount`), while methods use `snake_case`.',
    quickCheck: {
      question: 'Which special method initializes a newly created object in Python?',
      choices: ['__start__', '__init__', '__create__', '__new_obj__'],
      correct: 1,
      explanation: '`__init__` is Python’s constructor-like initializer called when an object is instantiated.',
    },
  },
  'les-16-2': {
    id: 'les-16-2',
    moduleId: 'mod-16',
    title: 'OOP Part 2: Encapsulation, Inheritance, Polymorphism & Dunder Methods',
    duration: '30 min',
    objectives: [
      'Protect attributes with encapsulation and @property',
      'Reuse and extend classes via single and multiple inheritance',
      'Apply polymorphism, method overriding, abstraction (ABC), and special methods',
    ],
    intro:
      'The four pillars of OOP—Encapsulation, Inheritance, Polymorphism, and Abstraction—help you build modular, extensible software.',
    concepts: [
      {
        heading: 'Four Pillars & Special Methods',
        body: 'Encapsulation hides internal state (`_balance` or `__balance`) and exposes `@property` getters/setters. Inheritance (`class Dog(Animal):`) reuses parent logic and overrides methods. Polymorphism lets different classes share the same method interface. `abc.ABC` enforces abstract methods. Special (dunder) methods like `__str__` and `__len__` customize built-in behavior.',
      },
    ],
    syntax: `class Animal:\n    def speak(self): return "..."\nclass Dog(Animal):\n    def speak(self): return "Woof!"`,
    examples: [
      {
        title: 'Inheritance, Method Overriding & __str__',
        code: `class Account:\n    def __init__(self, balance):\n        self._balance = balance\n    @property\n    def balance(self):\n        return self._balance\n    def __str__(self):\n        return f"Balance: {self._balance}"\n\na = Account(250)\nprint(a)\nprint(a.balance)`,
        explanation: [
          '`@property` lets you read `a.balance` like an attribute while keeping `_balance` protected.',
          '`__str__` controls what `print(a)` displays.',
        ],
        output: `Balance: 250\n250`,
      },
    ],
    commonMistakes: [
      'Forgetting `super().__init__(...)` in a child class when overriding `__init__`.',
    ],
    notes: 'Use `isinstance(obj, ClassName)` to check an object’s type safely.',
    quickCheck: {
      question: 'Which function calls the parent class method inside an overridden child method?',
      choices: ['parent()', 'base()', 'super()', 'upper()'],
      correct: 2,
      explanation: '`super()` returns a proxy object that delegates method calls to the parent class.',
    },
  },
  'les-17-1': {
    id: 'les-17-1',
    moduleId: 'mod-17',
    title: 'Iterators, Generators, yield & Generator Expressions',
    duration: '35 min',
    objectives: [
      'Understand iterables vs iterators with iter() and next()',
      'Create custom iterators with __iter__ and __next__',
      'Write memory-efficient generators using yield and generator expressions',
    ],
    intro:
      'Generators compute values lazily one at a time instead of storing an entire sequence in memory—essential when working with large datasets.',
    concepts: [
      {
        heading: 'iter(), next(), yield & Lazy Evaluation',
        body: 'An iterable implements `__iter__()`; calling `iter(obj)` returns an iterator, and `next(it)` fetches the next item until `StopIteration`. A function containing `yield` becomes a generator. Generator expressions look like list comprehensions with parentheses: `(x * x for x in range(5))`.',
      },
    ],
    syntax: `def count_up(n):\n    for i in range(1, n + 1):\n        yield i`,
    examples: [
      {
        title: 'Generator Function & Expression',
        code: `def squares(n):\n    for i in range(1, n + 1):\n        yield i * i\n\ngen = squares(4)\nprint(next(gen))\nprint(list(gen))\n\ntotal = sum(x * 2 for x in range(1, 5))\nprint("Sum:", total)`,
        explanation: [
          '`next(gen)` yields `1` and pauses the function.',
          '`list(gen)` consumes the remaining items: `[4, 9, 16]`.',
          '`sum(x * 2 for x in range(1, 5))` uses a memory-free generator expression.',
        ],
        output: `1\n[4, 9, 16]\nSum: 20`,
      },
    ],
    commonMistakes: [
      'Trying to iterate over an exhausted generator a second time yields nothing.',
    ],
    notes: 'Use generators when processing large files or infinite streams.',
    quickCheck: {
      question: 'Which keyword turns a Python function into a generator?',
      choices: ['return', 'yield', 'next', 'async'],
      correct: 1,
      explanation: 'A function containing `yield` returns a generator object that produces values lazily.',
    },
  },
  'les-18-1': {
    id: 'les-18-1',
    moduleId: 'mod-18',
    title: 'Closures, Decorators & Functional Tools',
    duration: '30 min',
    objectives: [
      'Understand closures and higher-order functions',
      'Write and apply decorators with @syntax',
      'Use map(), filter(), functools.reduce(), enumerate(), zip(), and unpacking',
    ],
    intro:
      'In Python, functions are first-class objects: you can pass them as arguments, return them from other functions, and wrap them with decorators.',
    concepts: [
      {
        heading: 'Decorators & Built-in Functional Helpers',
        body: 'A decorator wraps a function to add behavior (like logging or timing) without modifying its source. `enumerate()` pairs items with indices; `zip()` pairs items from multiple iterables; `map()` and `filter()` transform/filter iterables.',
      },
    ],
    syntax: `def logger(fn):\n    def wrapper(*args):\n        print("Calling", fn.__name__)\n        return fn(*args)\n    return wrapper`,
    examples: [
      {
        title: 'Decorator, enumerate & zip',
        code: `def announce(fn):\n    def wrapper():\n        print("--- Start ---")\n        fn()\n    return wrapper\n\n@announce\ndef say_hi():\n    print("Hello!")\n\nsay_hi()\nfor idx, name in enumerate(["A", "B"], start=1):\n    print(idx, name)`,
        explanation: [
          '`@announce` wraps `say_hi` inside `wrapper`.',
          '`enumerate(..., start=1)` yields `(1, "A"), (2, "B")`.',
        ],
        output: `--- Start ---\nHello!\n1 A\n2 B`,
      },
    ],
    commonMistakes: [
      'Forgetting `return fn(*args, **kwargs)` inside a decorator wrapper causes the decorated function to return `None`.',
    ],
    notes: 'Use `functools.wraps(fn)` inside decorators to preserve the original function’s name and docstring.',
    quickCheck: {
      question: 'Which built-in pairs elements from two lists position by position?',
      choices: ['enumerate()', 'zip()', 'map()', 'filter()'],
      correct: 1,
      explanation: '`zip(list1, list2)` pairs corresponding elements from each iterable.',
    },
  },
  'les-18-2': {
    id: 'les-18-2',
    moduleId: 'mod-18',
    title: 'Regex, Context Managers, Type Hints & Dataclasses',
    duration: '30 min',
    objectives: [
      'Match text patterns with the re (regular expressions) module',
      'Understand custom context managers (__enter__ / __exit__)',
      'Write clean, self-documenting code with type hints and @dataclass',
    ],
    intro:
      'Modern Python combines dynamic flexibility with optional type hints, dataclasses for boilerplate-free models, and regex for pattern matching.',
    concepts: [
      {
        heading: 'Type Hints, Dataclasses & Regex',
        body: 'Type hints (`def add(a: int, b: int) -> int:`) improve IDE autocomplete and static checking. `@dataclass` auto-generates `__init__`, `__repr__`, and `__eq__`. `re.findall()` searches strings with regular expressions.',
      },
    ],
    syntax: `from dataclasses import dataclass\n\n@dataclass\nclass Lesson:\n    title: str\n    xp: int = 25`,
    examples: [
      {
        title: 'Dataclass, Type Hints & Regex',
        code: `import re\nfrom dataclasses import dataclass\n\n@dataclass\nclass Course:\n    name: str\n    xp: int = 25\n\nc = Course("Python")\nprint(c)\nnums = re.findall(r"\\d+", "XP: 25 and 100")\nprint(nums)`,
        explanation: [
          '`@dataclass` generates `__init__` and a clean `__repr__` automatically.',
          '`re.findall(r"\\d+", ...)` extracts all digit sequences `[\'25\', \'100\']`.',
        ],
        output: `Course(name='Python', xp=25)\n['25', '100']`,
      },
    ],
    commonMistakes: [
      'Thinking type hints enforce types at runtime—Python ignores them at runtime unless a tool like `mypy` checks them.',
    ],
    notes: 'Always use raw strings `r"..."` for regular expressions so backslashes are not escaped twice.',
    quickCheck: {
      question: 'What does the @dataclass decorator automatically generate for a class?',
      choices: ['Database tables', '__init__, __repr__, and __eq__', 'Unit tests', 'HTML templates'],
      correct: 1,
      explanation: '`@dataclass` reduces boilerplate by generating `__init__`, `__repr__`, `__eq__`, and more.',
    },
  },
  'les-19-1': {
    id: 'les-19-1',
    moduleId: 'mod-19',
    title: 'Python Standard Libraries: math, random, datetime, pathlib & collections',
    duration: '45 min',
    objectives: [
      'Use math, random, and statistics for calculations and simulations',
      'Work with dates via datetime and file paths via os, sys, and pathlib',
      'Count and group data with collections (Counter, defaultdict), json, and csv',
    ],
    intro:
      'Python is famous for its "batteries included" philosophy—hundreds of built-in modules ready to import without installing anything.',
    concepts: [
      {
        heading: 'Essential Standard Library Modules',
        body: '`math` (sqrt, ceil, pi), `random` (choice, randint, shuffle), `statistics` (mean, median), `datetime` (date, timedelta), `pathlib.Path` (modern cross-platform paths), `os` & `sys` (env & CLI args), `collections.Counter` (frequency counts).',
      },
    ],
    syntax: `from collections import Counter\nfrom pathlib import Path\nprint(Counter("pystart"))`,
    examples: [
      {
        title: 'Counter, statistics & datetime',
        code: `import statistics\nfrom collections import Counter\nfrom datetime import date\n\nprint("Mean:", statistics.mean([10, 20, 30]))\nprint("Counts:", dict(Counter("banana")))\nprint("Today:", date.today())`,
        explanation: [
          '`statistics.mean()` computes the average (`20`).',
          '`Counter("banana")` counts letter frequencies.',
          '`date.today()` returns the current date.',
        ],
        output: `Mean: 20\nCounts: {'b': 1, 'a': 3, 'n': 2}\nToday: 2026-12-22`,
      },
    ],
    commonMistakes: [
      'Hardcoding Windows backslashes `C:\\folder\\file` instead of using `pathlib.Path("folder") / "file"`.',
    ],
    notes: '`pathlib.Path` is preferred over `os.path` in modern Python.',
    quickCheck: {
      question: 'Which collections class makes counting item frequencies effortless?',
      choices: ['deque', 'Counter', 'namedtuple', 'OrderedDict'],
      correct: 1,
      explanation: '`collections.Counter` tallies hashable items into a frequency dictionary.',
    },
  },
  'les-20-1': {
    id: 'les-20-1',
    moduleId: 'mod-20',
    title: 'Working with APIs, HTTP & JSON Responses',
    duration: '40 min',
    objectives: [
      'Understand what an API is and how HTTP GET/POST requests work',
      'Use the requests library to call APIs and parse JSON',
      'Handle HTTP status codes, timeouts, and network errors cleanly',
    ],
    intro:
      'APIs (Application Programming Interfaces) allow your Python scripts to fetch live weather, exchange rates, or send data to web services over HTTP.',
    concepts: [
      {
        heading: 'HTTP Methods, Status Codes & requests',
        body: '`GET` retrieves data; `POST` sends data. Status `200` means OK, `201` Created, `404` Not Found, `500` Server Error. Always pass a `timeout=` and call `response.raise_for_status()` inside `try/except requests.RequestException`.',
      },
    ],
    syntax: `import requests\nresp = requests.get("https://api.example.com/data", timeout=5)\nresp.raise_for_status()\ndata = resp.json()`,
    examples: [
      {
        title: 'Safe GET & POST API Pattern',
        code: `import requests\n\ntry:\n    r = requests.get("https://httpbin.org/get", timeout=5)\n    r.raise_for_status()\n    print("Status:", r.status_code)\n    print("URL:", r.json()["url"])\nexcept requests.RequestException as err:\n    print("API error:", err)`,
        explanation: [
          '`timeout=5` prevents the script from hanging forever.',
          '`r.raise_for_status()` raises an exception on 4xx/5xx responses.',
          '`r.json()` parses the JSON body into a Python dict.',
        ],
        output: `Status: 200\nURL: https://httpbin.org/get`,
      },
    ],
    commonMistakes: [
      'Calling `requests.get(url)` without `timeout=` can freeze a script indefinitely.',
    ],
    notes: 'Install `requests` with `pip install requests` when working locally.',
    quickCheck: {
      question: 'Which HTTP status code indicates a successful GET request?',
      choices: ['404', '500', '200', '302'],
      correct: 2,
      explanation: 'HTTP `200 OK` means the request succeeded.',
    },
  },
  'les-21-1': {
    id: 'les-21-1',
    moduleId: 'mod-21',
    title: 'Database Basics with Python & SQLite CRUD',
    duration: '45 min',
    objectives: [
      'Connect to an SQLite database using Python’s built-in sqlite3 module',
      'Create tables and perform Create, Read, Update, Delete (CRUD) operations',
      'Prevent SQL injection using parameterized queries (?)',
    ],
    intro:
      'Python includes `sqlite3` in its standard library—a lightweight, file-based SQL database perfect for local apps and prototypes.',
    concepts: [
      {
        heading: 'Connections, Cursors & Parameterized CRUD',
        body: 'Connect with `sqlite3.connect("app.db")`, get a `cursor()`, execute SQL, and `conn.commit()` changes. Always use `?` placeholders (`cursor.execute("INSERT INTO users VALUES (?, ?)", (name, xp))`) instead of f-strings to prevent SQL injection.',
      },
    ],
    syntax: `import sqlite3\nwith sqlite3.connect(":memory:") as conn:\n    cur = conn.cursor()\n    cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT)")`,
    examples: [
      {
        title: 'Complete In-Memory SQLite CRUD Example',
        code: `import sqlite3\n\nwith sqlite3.connect(":memory:") as conn:\n    cur = conn.cursor()\n    cur.execute("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, done INT)")\n    cur.execute("INSERT INTO tasks (title, done) VALUES (?, ?)", ("Learn SQLite", 0))\n    cur.execute("UPDATE tasks SET done = ? WHERE id = ?", (1, 1))\n    rows = cur.execute("SELECT id, title, done FROM tasks").fetchall()\n    print(rows)\n    cur.execute("DELETE FROM tasks WHERE id = ?", (1,))`,
        explanation: [
          '`:memory:` creates a temporary database in RAM—great for testing.',
          'All queries use `?` parameter binding safely.',
          '`fetchall()` returns a list of matching tuples.',
        ],
        output: `[(1, 'Learn SQLite', 1)]`,
      },
    ],
    commonMistakes: [
      'Forgetting `conn.commit()` after `INSERT`/`UPDATE`/`DELETE` leaves changes unsaved.',
      'Building SQL queries with f-strings exposes your app to SQL injection.',
    ],
    notes: 'Using `with sqlite3.connect(...) as conn:` automatically commits on success.',
    quickCheck: {
      question: 'Why should you use ? placeholders instead of f-strings in sqlite3 queries?',
      choices: [
        'It makes the file smaller',
        'It prevents SQL injection attacks',
        'f-strings do not work in Python 3',
        'It skips creating tables',
      ],
      correct: 1,
      explanation: 'Parameterized queries safely escape user input and prevent SQL injection.',
    },
  },
  'les-22-1': {
    id: 'les-22-1',
    moduleId: 'mod-22',
    title: 'Testing & Debugging: Tracebacks, pdb, assert & unittest',
    duration: '40 min',
    objectives: [
      'Read Python tracebacks from bottom to top to pinpoint bugs',
      'Debug with print(), breakpoint() / pdb, and assertions',
      'Write automated unit tests using Python’s unittest module',
    ],
    intro:
      'Every developer writes bugs—great developers know how to read error messages, inspect state with a debugger, and protect code with unit tests.',
    concepts: [
      {
        heading: 'Debugging & unittest',
        body: 'Read tracebacks from the bottom line (exception type & message) upward to find your file and line number. Insert `breakpoint()` to pause in `pdb` (`n` next, `c` continue, `p var` print). Write tests by subclassing `unittest.TestCase` and calling `self.assertEqual(actual, expected)`.',
      },
    ],
    syntax: `import unittest\n\nclass TestMath(unittest.TestCase):\n    def test_add(self):\n        self.assertEqual(2 + 3, 5)`,
    examples: [
      {
        title: 'Writing and Running a Unit Test',
        code: `import unittest\n\ndef is_even(n):\n    return n % 2 == 0\n\nclass TestEven(unittest.TestCase):\n    def test_even_numbers(self):\n        self.assertTrue(is_even(4))\n        self.assertFalse(is_even(7))\n\nunittest.main(exit=False)`,
        explanation: [
          '`TestEven` subclasses `unittest.TestCase`.',
          'Test methods must start with `test_` so the test runner discovers them.',
          '`assertTrue` and `assertFalse` verify expected outcomes.',
        ],
        output: `.\n----------------------------------------------------------------------\nRan 1 test in 0.001s\n\nOK`,
      },
    ],
    commonMistakes: [
      'Naming a test method `check_even` instead of `test_even`—`unittest` only runs methods starting with `test_`.',
    ],
    notes: 'Automated tests give you confidence to refactor code without breaking existing features.',
    quickCheck: {
      question: 'What prefix must test methods have to be discovered by unittest?',
      choices: ['check_', 'run_', 'test_', 'verify_'],
      correct: 2,
      explanation: '`unittest` automatically discovers methods whose names start with `test_`.',
    },
  },
};
