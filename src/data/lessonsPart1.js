export const lessonsPart1 = {
  'les-1-1': {
    id: 'les-1-1',
    moduleId: 'mod-1',
    title: 'What is Python? History, Features & Setup',
    duration: '15 min',
    objectives: [
      'Understand what programming is and why Python is popular',
      'Learn Python’s history, key features, and real-world applications',
      'Know how to install Python, pick an IDE, and use the Python interpreter',
    ],
    intro:
      'Programming is the process of giving clear, step-by-step instructions to a computer so it can solve problems or automate tasks. Created by Guido van Rossum and released in 1991, Python was designed to be readable, expressive, and beginner-friendly.',
    concepts: [
      {
        heading: 'Key Features & Applications of Python',
        body: 'Python is interpreted (runs line-by-line without a separate compile step), dynamically typed, cross-platform, and backed by a huge standard library. It powers AI & Machine Learning (PyTorch, TensorFlow), Web Development (Django, FastAPI), Data Science (Pandas), and everyday Automation.',
      },
      {
        heading: 'Installing Python, IDEs & The Interpreter',
        body: 'Download Python 3 from python.org (check "Add Python to PATH" on Windows). You can run Python interactively via the REPL interpreter (`python` in terminal) or write `.py` files in editors like VS Code, PyCharm, IDLE, or online compilers like Programiz.',
      },
    ],
    syntax: `# Single-line comment\nprint("Hello, Python!")`,
    examples: [
      {
        title: 'Using the Python Interpreter & print()',
        code: `# Ask Python to display a greeting\nprint("Welcome to PyStart!")\nprint(2026)`,
        explanation: [
          'Line 1 starts with `#`, which marks a comment ignored by Python.',
          'Line 2 calls the built-in `print()` function with text inside double quotes.',
          'Line 3 prints the integer `2026` directly without quotes.',
        ],
        output: `Welcome to PyStart!\n2026`,
      },
    ],
    commonMistakes: [
      'Forgetting parentheses around print in Python 3: `print "Hi"` raises a SyntaxError.',
      'Forgetting quotes around text: `print(Hello)` looks for a variable named `Hello` instead of text.',
    ],
    notes: 'You do not need to install Python locally to practice on PyStart — use the Programiz Online Python Compiler anytime.',
    quickCheck: {
      question: 'Which statement correctly prints Welcome in Python 3?',
      choices: ['print "Welcome"', 'echo("Welcome")', 'print("Welcome")', 'printf("Welcome")'],
      correct: 2,
      explanation: 'In Python 3, `print()` is a function and requires parentheses around the string.',
    },
  },
  'les-1-2': {
    id: 'les-1-2',
    moduleId: 'mod-1',
    title: 'First Program, Syntax, Comments, Indentation & Keywords',
    duration: '20 min',
    objectives: [
      'Write and understand your first multi-line Python program',
      'Use single-line and multi-line comments effectively',
      'Understand Python indentation rules, keywords, and identifiers',
    ],
    intro:
      'Unlike languages that use curly braces `{ }` to group code blocks, Python uses indentation (spaces at the start of a line). Clean structure is built right into the language.',
    concepts: [
      {
        heading: 'Comments, Indentation, Keywords & Identifiers',
        body: 'Comments start with `#`. Indentation (typically 4 spaces) defines code blocks inside `if`, `for`, `def`, and `class`. Keywords are reserved words like `if`, `else`, `for`, `def`, `True`, `None` that cannot be used as variable names (identifiers). Identifiers are names you give to variables and functions.',
      },
    ],
    syntax: `# Comment explaining the block\nif True:\n    print("Indented by 4 spaces")`,
    examples: [
      {
        title: 'First Program with Comments & Indentation',
        code: `# First structured Python script\nname = "Future Developer"\nif name != "":\n    print("Hello,", name)\n    print("Indentation matters!")`,
        explanation: [
          'Line 1 is a comment describing the script.',
          'Line 2 stores a string in the identifier `name`.',
          'Line 3 starts an `if` block ending with a colon `:`.',
          'Lines 4–5 are indented by 4 spaces, so both belong to the `if` block.',
        ],
        output: `Hello, Future Developer\nIndentation matters!`,
      },
    ],
    commonMistakes: [
      'Mixing tabs and spaces for indentation causes `TabError` or `IndentationError`.',
      'Using a reserved keyword like `class = "10A"` or `for = 5` causes a `SyntaxError`.',
    ],
    notes: 'Use `import keyword; print(keyword.kwlist)` in Python to see all reserved keywords.',
    quickCheck: {
      question: 'How does Python define a block of code inside an if statement?',
      choices: ['Curly braces { }', 'Indentation (spaces)', 'Square brackets [ ]', 'Semicolons ;'],
      correct: 1,
      explanation: 'Python uses consistent indentation (standard is 4 spaces) to group statements in a block.',
    },
  },
  'les-2-1': {
    id: 'les-2-1',
    moduleId: 'mod-2',
    title: 'Variables, Naming Rules & Dynamic Typing',
    duration: '20 min',
    objectives: [
      'Create variables and follow Python naming rules',
      'Understand dynamic typing and multiple assignment',
      'Define constants by convention and understand None',
    ],
    intro:
      'A variable is a named label pointing to a value in memory. Python is dynamically typed, meaning you do not need to declare a variable’s type beforehand—it adapts automatically when you assign a value.',
    concepts: [
      {
        heading: 'Naming Rules, Multiple Assignment & Constants',
        body: 'Variable names can contain letters, digits, and underscores `_`, must start with a letter or `_`, and are case-sensitive (`age` != `Age`). You can assign multiple variables in one line (`x, y = 10, 20`). Constants are written in `UPPER_SNAKE_CASE` by convention (`PI = 3.14159`). `None` represents the absence of a value.',
      },
    ],
    syntax: `score = 100\nx, y, z = 1, 2, 3\nMAX_USERS = 50\nresult = None`,
    examples: [
      {
        title: 'Dynamic Typing & Multiple Assignment',
        code: `item = 42          # int\nprint(item)\nitem = "forty-two" # now str!\nprint(item)\na, b = 5, 10\nprint(a + b)`,
        explanation: [
          'Line 1 binds `item` to the integer `42`.',
          'Line 3 rebinds the same name `item` to a string—Python allows this because it is dynamically typed.',
          'Line 5 unpacks `5` into `a` and `10` into `b` in one statement.',
        ],
        output: `42\nforty-two\n15`,
      },
    ],
    commonMistakes: [
      'Starting a variable name with a digit (`2nd_place = 10`) raises a `SyntaxError`.',
      'Using hyphens (`my-var = 5`) is invalid; use underscores (`my_var = 5`).',
    ],
    notes: 'Use descriptive `snake_case` names like `student_score` instead of vague names like `x1`.',
    quickCheck: {
      question: 'Which of these is a valid Python variable name?',
      choices: ['2fast', 'user-name', '_total_score', 'class'],
      correct: 2,
      explanation: '`_total_score` starts with an underscore and contains only letters and underscores.',
    },
  },
  'les-2-2': {
    id: 'les-2-2',
    moduleId: 'mod-2',
    title: 'Core Data Types & Type Conversion',
    duration: '20 min',
    objectives: [
      'Work with int, float, str, bool, and None',
      'Inspect types using type()',
      'Perform implicit and explicit type conversion (int(), float(), str(), bool())',
    ],
    intro:
      'Every value in Python has a data type. Understanding `int`, `float`, `str`, and `bool` lets you store numbers, text, and true/false logic accurately.',
    concepts: [
      {
        heading: 'Built-in Primitive Types & Casting',
        body: '`int` stores whole numbers (`-7, 42`). `float` stores decimals (`3.14`). `str` stores text (`"PyStart"`). `bool` stores `True` or `False`. Implicit conversion happens automatically (e.g., `5 + 2.5` becomes `7.5`). Explicit conversion (casting) uses `int()`, `float()`, `str()`, and `bool()`.',
      },
    ],
    syntax: `age = int("19")\nprice = float("9.99")\ntext = str(100)\nprint(type(age))`,
    examples: [
      {
        title: 'Inspecting & Converting Types',
        code: `a = 5\nb = 2.5\nsum_val = a + b\nprint(sum_val, type(sum_val))\ncount = int("12")\nprint(count * 2)`,
        explanation: [
          'Adding `int` `5` and `float` `2.5` implicitly produces `float` `7.5`.',
          '`type(sum_val)` confirms `<class \'float\'>`.',
          '`int("12")` explicitly converts the string `"12"` into the integer `12` so math works.',
        ],
        output: `7.5 <class 'float'>\n24`,
      },
    ],
    commonMistakes: [
      'Trying `int("3.14")` directly raises `ValueError`; convert with `int(float("3.14"))` instead.',
      'Adding a string and integer (`"Age: " + 20`) raises `TypeError`; use `str(20)` or an f-string.',
    ],
    notes: 'Remember: `bool(0)` and `bool("")` are `False`, while non-zero numbers and non-empty strings are `True`.',
    quickCheck: {
      question: 'What is the output of print(type(5 + 2.0))?',
      choices: ["<class 'int'>", "<class 'float'>", "<class 'str'>", 'Error'],
      correct: 1,
      explanation: 'Python implicitly converts `5` to `5.0` when adding a float, resulting in `<class \'float\'>`.',
    },
  },
  'les-3-1': {
    id: 'les-3-1',
    moduleId: 'mod-3',
    title: 'Input, Output, f-Strings & Escape Characters',
    duration: '30 min',
    objectives: [
      'Customize print() with sep and end parameters',
      'Read user input with input() and convert it properly',
      'Format strings cleanly with f-strings and escape characters',
    ],
    intro:
      'Interactive programs communicate with users: they display formatted output with `print()` and receive keyboard input with `input()`.',
    concepts: [
      {
        heading: 'print() Parameters, input(), f-strings & Escapes',
        body: '`print(a, b, sep="-", end="!")` changes the separator (default space) and line ending (default newline `\\n`). `input("Prompt: ")` always returns a `str`. f-strings (`f"Hi {name}"`) embed expressions directly inside `{}`. Escape characters like `\\n` (newline), `\\t` (tab), and `\\"` (quote) format text.',
      },
    ],
    syntax: `name = input("Your name: ")\nprint(f"Welcome, {name}!", end="\\n---\\n")`,
    examples: [
      {
        title: 'Formatted Output with sep, end & f-strings',
        code: `lang = "Python"\nversion = 3\nprint("2026", "12", "22", sep="-")\nprint("Loading", end="... ")\nprint("Ready!")\nprint(f"Learning {lang} {version}\\n\\tLet's code!")`,
        explanation: [
          '`sep="-"` joins the three strings with hyphens instead of spaces.',
          '`end="... "` keeps the next `print()` on the same line.',
          'The f-string injects `lang` and `version`, then `\\n\\t` adds a newline and a tab.',
        ],
        output: `2026-12-22\nLoading... Ready!\nLearning Python 3\n\tLet's code!`,
      },
    ],
    commonMistakes: [
      'Forgetting that `input()` always returns a string: `age = input("Age: "); age + 1` causes `TypeError`. Wrap with `int(input(...))`.',
    ],
    notes: 'f-strings also support formatting decimals, e.g., `f"{price:.2f}"` displays 2 decimal places.',
    quickCheck: {
      question: 'What data type does input("Enter a number: ") always return?',
      choices: ['int', 'float', 'str', 'bool'],
      correct: 2,
      explanation: '`input()` always returns a `str`, even if the user types digits.',
    },
  },
  'les-4-1': {
    id: 'les-4-1',
    moduleId: 'mod-4',
    title: 'Arithmetic, Assignment, Comparison & Logical Operators',
    duration: '25 min',
    objectives: [
      'Use arithmetic operators (+, -, *, /, //, %, **)',
      'Update variables with compound assignment (+=, -=, *=)',
      'Combine comparison (==, !=, <, >) and logical (and, or, not) expressions',
    ],
    intro:
      'Operators are special symbols that perform computations or comparisons on values and variables.',
    concepts: [
      {
        heading: 'Core Operator Families',
        body: 'Arithmetic includes `/` (float division), `//` (floor division), `%` (modulus/remainder), and `**` (exponent). Assignment operators (`+=`, `-=`) update a variable in place. Comparison operators return `True`/`False`. Logical operators (`and`, `or`, `not`) combine boolean conditions.',
      },
    ],
    syntax: `power = 2 ** 3   # 8\nrem = 10 % 3     # 1\nis_valid = (rem > 0) and (power == 8)`,
    examples: [
      {
        title: 'Division Types & Logical Checks',
        code: `print(7 / 2)   # float division\nprint(7 // 2)  # floor division\nprint(7 % 2)   # remainder\nx = 10\nx += 5\nprint(x > 12 and x < 20)`,
        explanation: [
          '`7 / 2` gives `3.5`, while `7 // 2` drops the decimal to give `3`.',
          '`7 % 2` returns the remainder `1`.',
          '`x += 5` updates `x` to `15`; `15 > 12 and 15 < 20` evaluates to `True`.',
        ],
        output: `3.5\n3\n1\nTrue`,
      },
    ],
    commonMistakes: [
      'Confusing `=` (assignment) with `==` (equality comparison).',
    ],
    notes: 'Use `x % 2 == 0` as a quick test to check whether an integer is even.',
    quickCheck: {
      question: 'What is the result of 17 // 5 in Python?',
      choices: ['3.4', '3', '2', '4'],
      correct: 1,
      explanation: '`//` is floor division, which divides and rounds down to the nearest whole number (`3`).',
    },
  },
  'les-4-2': {
    id: 'les-4-2',
    moduleId: 'mod-4',
    title: 'Bitwise, Membership, Identity Operators & Precedence',
    duration: '20 min',
    objectives: [
      'Use membership operators (in, not in) and identity operators (is, is not)',
      'Understand basic bitwise operators (&, |, ^, ~, <<, >>)',
      'Apply operator precedence rules in expressions',
    ],
    intro:
      'Beyond arithmetic and logic, Python provides concise operators to check membership in sequences, object identity in memory, and binary bit operations.',
    concepts: [
      {
        heading: 'Membership, Identity, Bitwise & Precedence',
        body: '`in` checks if an item exists in a string/list (`"py" in "python"`). `is` checks if two variables point to the exact same object (best used with `None`: `x is None`). Bitwise operators (`&`, `|`, `^`, `<<`, `>>`) operate on binary bits. Precedence order: `()` > `**` > `*, /, //, %` > `+, -` > comparisons > `not` > `and` > `or`.',
      },
    ],
    syntax: `has_py = "py" in "pystart"\nis_empty = value is None\nres = 2 + 3 * 4  # 14`,
    examples: [
      {
        title: 'Membership, Identity & Precedence',
        code: `word = "python"\nprint("th" in word)\nval = None\nprint(val is None)\nprint(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(5 & 3)  # 0101 & 0011 = 0001`,
        explanation: [
          '`"th" in word` returns `True`.',
          '`val is None` is the Pythonic way to check for `None`.',
          '`3 * 4` runs before `+ 2` -> `14`; parentheses override precedence -> `20`.',
          'Bitwise AND `5 & 3` compares binary `101` and `011`, producing `1`.',
        ],
        output: `True\nTrue\n14\n20\n1`,
      },
    ],
    commonMistakes: [
      'Using `is` instead of `==` to compare strings or numbers; `is` checks memory identity, not value equality.',
    ],
    notes: 'When in doubt about precedence, add parentheses `()` to make your intent crystal clear.',
    quickCheck: {
      question: 'Which operator checks whether a value is None in Python?',
      choices: ['in', 'is', '===', '&'],
      correct: 1,
      explanation: 'Always use `is None` or `is not None` to test for `None`.',
    },
  },
  'les-5-1': {
    id: 'les-5-1',
    moduleId: 'mod-5',
    title: 'Conditional Statements & Truthy/Falsy Values',
    duration: '40 min',
    objectives: [
      'Write if, if-else, and if-elif-else branches',
      'Use nested conditionals and short-hand ternary expressions',
      'Understand truthy and falsy values in Python',
    ],
    intro:
      'Conditional statements let your program make decisions and run different code paths based on conditions.',
    concepts: [
      {
        heading: 'Branching, Ternary Expressions & Truthiness',
        body: 'Python evaluates `if`, then optional `elif` branches, and finally `else`. A short-hand ternary expression looks like `status = "Adult" if age >= 18 else "Minor"`. Falsy values in Python are `False`, `None`, `0`, `0.0`, `""`, `[]`, `{}`, `set()`; everything else is truthy.',
      },
    ],
    syntax: `if score >= 90:\n    grade = "A"\nelif score >= 75:\n    grade = "B"\nelse:\n    grade = "C"`,
    examples: [
      {
        title: 'Multi-branch Conditions & Ternary',
        code: `temp = 28\nif temp > 30:\n    print("Hot day")\nelif temp >= 20:\n    print("Pleasant weather")\nelse:\n    print("Chilly")\n\nmsg = "Warm" if temp >= 20 else "Cold"\nprint(msg)`,
        explanation: [
          '`temp > 30` is False, so Python checks `elif temp >= 20`, which is True.',
          'The ternary expression assigns `"Warm"` in one readable line.',
        ],
        output: `Pleasant weather\nWarm`,
      },
    ],
    commonMistakes: [
      'Forgetting the colon `:` at the end of `if`, `elif`, or `else` lines.',
      'Writing `else if` instead of `elif`.',
    ],
    notes: 'Keep nesting shallow by combining conditions with `and`/`or` or returning early.',
    quickCheck: {
      question: 'Which value is considered Truthy in Python?',
      choices: ['0', '""', '[]', '"0"'],
      correct: 3,
      explanation: '`"0"` is a non-empty string, so it evaluates to `True` in a boolean context.',
    },
  },
  'les-6-1': {
    id: 'les-6-1',
    moduleId: 'mod-6',
    title: 'for Loops, while Loops & range()',
    duration: '25 min',
    objectives: [
      'Iterate over sequences and ranges using for loops',
      'Repeat actions while a condition holds using while loops',
      'Avoid accidental infinite loops',
    ],
    intro:
      'Loops automate repetitive tasks. Use a `for` loop when you know how many times to iterate (or have a collection), and a `while` loop when repeating until a condition changes.',
    concepts: [
      {
        heading: 'for, range() & while',
        body: '`range(start, stop, step)` generates numbers up to (but excluding) `stop`. A `while` loop checks its condition before every iteration—always update the loop variable inside so it does not run forever.',
      },
    ],
    syntax: `for i in range(1, 6):\n    print(i)\n\ncount = 3\nwhile count > 0:\n    print(count)\n    count -= 1`,
    examples: [
      {
        title: 'Counting with range() and while',
        code: `for n in range(2, 9, 2):\n    print(n, end=" ")\nprint()\ncount = 1\nwhile count <= 3:\n    print(f"Step {count}")\n    count += 1`,
        explanation: [
          '`range(2, 9, 2)` yields `2, 4, 6, 8` (stops before 9).',
          'The `while` loop prints Steps 1 to 3 and increments `count` each time.',
        ],
        output: `2 4 6 8 \nStep 1\nStep 2\nStep 3`,
      },
    ],
    commonMistakes: [
      'Forgetting `count += 1` inside a `while` loop creates an infinite loop.',
      'Expecting `range(1, 5)` to include `5` (it stops at `4`).',
    ],
    notes: 'Press Ctrl+C in a terminal to stop an accidental infinite loop.',
    quickCheck: {
      question: 'What numbers does range(1, 4) generate?',
      choices: ['1, 2, 3, 4', '0, 1, 2, 3', '1, 2, 3', '2, 3, 4'],
      correct: 2,
      explanation: '`range(start, stop)` includes `start` (`1`) and stops before `stop` (`4`).',
    },
  },
  'les-6-2': {
    id: 'les-6-2',
    moduleId: 'mod-6',
    title: 'Loop Control (break, continue, pass, else) & Patterns',
    duration: '25 min',
    objectives: [
      'Control loop execution with break, continue, pass, and loop else',
      'Write nested loops for grids and star patterns',
    ],
    intro:
      'Loop control statements let you exit early (`break`), skip an iteration (`continue`), or leave a placeholder (`pass`). Nested loops let you work with rows and columns.',
    concepts: [
      {
        heading: 'break, continue, pass, loop-else & Nested Loops',
        body: '`break` exits the loop immediately. `continue` jumps to the next iteration. `pass` does nothing (useful as a stub). A loop `else:` block runs only if the loop finished normally without hitting `break`.',
      },
    ],
    syntax: `for row in range(1, 4):\n    print("*" * row)`,
    examples: [
      {
        title: 'break, continue & Star Triangle Pattern',
        code: `for i in range(1, 6):\n    if i == 3:\n        continue\n    if i == 5:\n        break\n    print(i, end=" ")\nprint()\nfor r in range(1, 4):\n    for c in range(r):\n        print("*", end="")\n    print()`,
        explanation: [
          '`i == 3` is skipped by `continue`; `i == 5` stops the loop via `break`.',
          'The nested loop prints `r` stars on row `r` to form a right-angled triangle.',
        ],
        output: `1 2 4 \n*\n**\n***`,
      },
    ],
    commonMistakes: [
      'Thinking `else` on a loop runs when `break` happens—actually it runs only when `break` did NOT happen.',
    ],
    notes: 'Star patterns are a classic way to master nested loops.',
    quickCheck: {
      question: 'Which keyword skips only the current iteration and moves to the next one?',
      choices: ['break', 'pass', 'continue', 'stop'],
      correct: 2,
      explanation: '`continue` skips the rest of the current iteration and jumps to the next loop cycle.',
    },
  },
  'les-7-1': {
    id: 'les-7-1',
    moduleId: 'mod-7',
    title: 'Strings: Indexing, Slicing, Methods & Immutability',
    duration: '40 min',
    objectives: [
      'Access characters via positive/negative indexing and slicing',
      'Use essential string methods (upper, lower, strip, split, join, replace, find)',
      'Understand string immutability and traversal',
    ],
    intro:
      'Strings are ordered, immutable sequences of characters. Once created, a string cannot be modified in place—methods always return a new string.',
    concepts: [
      {
        heading: 'Indexing, Slicing & Common Methods',
        body: 'Index `0` is the first character; `-1` is the last. Slicing `s[start:stop:step]` extracts substrings (`s[::-1]` reverses a string). Useful methods include `.strip()`, `.lower()`, `.upper()`, `.replace()`, `.split()`, and `" ".join(words)`.',
      },
    ],
    syntax: `text = "  Python  "\nclean = text.strip().upper()\nrev = clean[::-1]`,
    examples: [
      {
        title: 'Slicing, Traversal & String Methods',
        code: `s = "PyStart"\nprint(s[0], s[-1], s[2:7])\nprint(s[::-1])\nwords = "learn python daily".split()\nprint("-".join(words))`,
        explanation: [
          '`s[0]` is `P`, `s[-1]` is `t`, `s[2:7]` is `Start`.',
          '`s[::-1]` reverses the string.',
          '`.split()` breaks text into a list; `"-".join()` glues it back with hyphens.',
        ],
        output: `P t Start\ntratSyP\nlearn-python-daily`,
      },
    ],
    commonMistakes: [
      'Trying `s[0] = "p"` raises `TypeError` because strings are immutable.',
    ],
    notes: 'Remember to assign the result of string methods (e.g. `s = s.strip()`), because they do not mutate `s`.',
    quickCheck: {
      question: 'What does "Python"[1:4] return?',
      choices: ['"Pyt"', '"yth"', '"ytho"', '"tho"'],
      correct: 1,
      explanation: 'Index 1 is `y`, 2 is `t`, 3 is `h`; index 4 is excluded.',
    },
  },
  'les-8-1': {
    id: 'les-8-1',
    moduleId: 'mod-8',
    title: 'Lists: Creation, Indexing, Mutating & Methods',
    duration: '25 min',
    objectives: [
      'Create lists and access elements with indexing and slicing',
      'Add, update, remove, sort, and search list elements',
    ],
    intro:
      'A list is an ordered, mutable collection that can hold any mix of data types—numbers, strings, or even other lists.',
    concepts: [
      {
        heading: 'Modifying & Searching Lists',
        body: 'Add items with `.append(x)`, `.insert(i, x)`, or `.extend(other)`. Remove with `.remove(x)`, `.pop(i)`, or `del`. Sort with `.sort()` (in-place) or `sorted(lst)` (new list). Search with `x in lst` or `.index(x)`.',
      },
    ],
    syntax: `nums = [3, 1, 4]\nnums.append(2)\nnums.sort()`,
    examples: [
      {
        title: 'List CRUD & Sorting',
        code: `fruits = ["apple", "banana"]\nfruits.append("mango")\nfruits[1] = "blueberry"\nfruits.sort()\nprint(fruits)\nprint("mango" in fruits)`,
        explanation: [
          '`.append("mango")` adds to the end.',
          '`fruits[1] = "blueberry"` replaces `"banana"` in place.',
          '`.sort()` arranges alphabetically.',
        ],
        output: `['apple', 'blueberry', 'mango']\nTrue`,
      },
    ],
    commonMistakes: [
      'Writing `nums = nums.sort()` sets `nums` to `None` because `.sort()` modifies in-place and returns `None`.',
    ],
    notes: 'Use `sorted(lst)` when you want to keep the original list unchanged.',
    quickCheck: {
      question: 'Which method adds an element to the end of a list?',
      choices: ['add()', 'push()', 'append()', 'insert_end()'],
      correct: 2,
      explanation: '`list.append(item)` adds an item to the end of the list.',
    },
  },
  'les-8-2': {
    id: 'les-8-2',
    moduleId: 'mod-8',
    title: 'List Comprehensions & Nested Lists',
    duration: '20 min',
    objectives: [
      'Write concise list comprehensions with optional conditions',
      'Create and access 2D nested lists (matrices)',
    ],
    intro:
      'List comprehensions provide a clean, Pythonic one-liner to transform or filter lists, while nested lists represent grids and tables.',
    concepts: [
      {
        heading: 'Comprehensions & 2D Lists',
        body: 'Syntax: `[expression for item in iterable if condition]`. Nested lists are accessed with two indices: `matrix[row][col]`.',
      },
    ],
    syntax: `squares = [x ** 2 for x in range(1, 6) if x % 2 == 0]`,
    examples: [
      {
        title: 'List Comprehension & Matrix Access',
        code: `evens_sq = [n * n for n in range(1, 7) if n % 2 == 0]\nprint(evens_sq)\nmatrix = [[1, 2], [3, 4]]\nprint(matrix[1][0])`,
        explanation: [
          'Filters even numbers `2, 4, 6` and squares each -> `[4, 16, 36]`.',
          '`matrix[1][0]` gets row 1 (`[3, 4]`), column 0 (`3`).',
        ],
        output: `[4, 16, 36]\n3`,
      },
    ],
    commonMistakes: [
      'Over-nesting comprehensions makes code hard to read; stick to regular loops for complex logic.',
    ],
    notes: 'List comprehensions are usually faster than appending inside a `for` loop.',
    quickCheck: {
      question: 'What does [x * 2 for x in [1, 2, 3]] produce?',
      choices: ['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', '[2, 2, 2]'],
      correct: 1,
      explanation: 'Each element in `[1, 2, 3]` is multiplied by `2`, yielding `[2, 4, 6]`.',
    },
  },
  'les-9-1': {
    id: 'les-9-1',
    moduleId: 'mod-9',
    title: 'Tuples: Packing, Unpacking & Immutability',
    duration: '25 min',
    objectives: [
      'Create tuples (including single-element tuples)',
      'Use tuple packing and unpacking',
      'Understand when to choose tuples over lists',
    ],
    intro:
      'Tuples are ordered, immutable sequences. Because they cannot be modified after creation, they are ideal for fixed data like coordinates or RGB colors.',
    concepts: [
      {
        heading: 'Immutability, Single Tuples & Unpacking',
        body: 'A single-element tuple needs a trailing comma: `(42,)`. Tuple methods are `.count()` and `.index()`. Unpacking assigns tuple items directly to variables: `x, y = (10, 20)`.',
      },
    ],
    syntax: `point = (10, 20)\nx, y = point\nsingle = (5,)`,
    examples: [
      {
        title: 'Tuple Unpacking & Swapping',
        code: `coords = (4, 8)\nx, y = coords\nprint(f"x={x}, y={y}")\na, b = 1, 2\na, b = b, a\nprint(a, b)`,
        explanation: [
          '`x, y = coords` unpacks `4` and `8`.',
          '`a, b = b, a` uses tuple packing/unpacking to swap two variables without a temp variable.',
        ],
        output: `x=4, y=8\n2 1`,
      },
    ],
    commonMistakes: [
      'Writing `(5)` instead of `(5,)` creates an integer `5`, not a tuple.',
    ],
    notes: 'Functions returning multiple values in Python actually return a tuple.',
    quickCheck: {
      question: 'How do you create a tuple with a single element 10?',
      choices: ['(10)', '[10]', '(10,)', '{10}'],
      correct: 2,
      explanation: 'A trailing comma `(10,)` is required so Python treats it as a tuple rather than parenthesized math.',
    },
  },
  'les-10-1': {
    id: 'les-10-1',
    moduleId: 'mod-10',
    title: 'Sets & Set Operations',
    duration: '30 min',
    objectives: [
      'Create sets and add/remove unique elements',
      'Compute union, intersection, difference, and symmetric difference',
    ],
    intro:
      'A set is an unordered collection of unique elements. Sets automatically remove duplicates and support mathematical set operations.',
    concepts: [
      {
        heading: 'Unique Items & Set Algebra',
        body: 'Use `{1, 2, 3}` or `set()` for an empty set (note: `{}` creates an empty dict!). Add with `.add()`, remove with `.remove()` or `.discard()`. Operations: union `|` (all items), intersection `&` (common), difference `-` (in A not B), symmetric difference `^` (in either, not both).',
      },
    ],
    syntax: `a = {1, 2, 3}\nb = {3, 4, 5}\nprint(a | b, a & b, a - b, a ^ b)`,
    examples: [
      {
        title: 'Deduplicating & Set Operations',
        code: `tags = {"python", "code", "python"}\ntags.add("learn")\nprint(tags)\na = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)\nprint(a - b)`,
        explanation: [
          'Duplicate `"python"` is automatically removed.',
          '`a & b` finds common elements `{2, 3}`.',
          '`a - b` finds elements in `a` not in `b` -> `{1}`.',
        ],
        output: `{'python', 'code', 'learn'}\n{2, 3}\n{1}`,
      },
    ],
    commonMistakes: [
      'Using `{}` to create an empty set—that creates an empty dictionary. Always use `set()`.',
    ],
    notes: 'Membership testing (`x in my_set`) is O(1) average time—much faster than searching a large list.',
    quickCheck: {
      question: 'What is {1, 2, 3} & {2, 3, 4}?',
      choices: ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1}'],
      correct: 1,
      explanation: '`&` is the intersection operator, returning elements present in both sets.',
    },
  },
  'les-11-1': {
    id: 'les-11-1',
    moduleId: 'mod-11',
    title: 'Dictionaries, Nested Dicts & Comprehensions',
    duration: '45 min',
    objectives: [
      'Store and retrieve key-value pairs in dictionaries',
      'Use .get(), .keys(), .values(), .items(), .pop(), and .update()',
      'Work with nested dictionaries and dictionary comprehensions',
    ],
    intro:
      'Dictionaries map unique keys to values, like a real-world phonebook or JSON object, allowing instant lookups by key.',
    concepts: [
      {
        heading: 'CRUD, Safe Access & Comprehensions',
        body: 'Access safely with `d.get("key", default)` to avoid `KeyError`. Loop through `.items()` for both key and value. Dictionary comprehension: `{k: v for k, v in ...}`.',
      },
    ],
    syntax: `user = {"name": "Alex", "xp": 120}\nfor k, v in user.items():\n    print(k, v)`,
    examples: [
      {
        title: 'Dictionary Operations & Comprehension',
        code: `scores = {"Alex": 90, "Maya": 95}\nscores["Sam"] = 88\nprint(scores.get("Liam", 0))\nsquared = {n: n**2 for n in range(1, 4)}\nprint(squared)`,
        explanation: [
          '`scores["Sam"] = 88` adds a new key-value pair.',
          '`.get("Liam", 0)` safely returns `0` instead of crashing.',
          'The dictionary comprehension builds `{1: 1, 2: 4, 3: 9}`.',
        ],
        output: `0\n{1: 1, 2: 4, 3: 9}`,
      },
    ],
    commonMistakes: [
      'Using `scores["missing"]` directly raises `KeyError`; use `.get()` when a key might not exist.',
    ],
    notes: 'Dictionary keys must be immutable types like strings, numbers, or tuples.',
    quickCheck: {
      question: 'Which method returns a default value instead of raising KeyError if a key is missing?',
      choices: ['find()', 'get()', 'fetch()', 'lookup()'],
      correct: 1,
      explanation: '`dict.get(key, default)` returns `default` (or `None`) when `key` is absent.',
    },
  },
};
