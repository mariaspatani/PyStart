import { modules } from './modules';

const q = (type, prompt, options, correct, explanation, code = null) => ({
  type,
  prompt,
  options,
  correct,
  explanation,
  code,
});

const moduleQuestionBank = {
  'mod-1': [
    q('Multiple Choice', 'Who created the Python programming language?', ['Dennis Ritchie', 'Guido van Rossum', 'James Gosling', 'Bjarne Stroustrup'], 1, 'Guido van Rossum created Python and released it in 1991.'),
    q('Predict Output', 'What does this code print?', ['Hello', 'print("Hello")', 'Error', 'Nothing'], 0, 'print() outputs the string passed to it.', 'print("Hello")'),
    q('True or False', 'Python uses curly braces { } to define code blocks.', ['True', 'False'], 1, 'Python uses indentation (spaces), not curly braces, to define code blocks.'),
    q('Find the Error', 'What is wrong with this line: `class = "Python"`?', ['Missing quotes', 'class is a reserved keyword', 'Missing semicolon', 'Nothing is wrong'], 1, '`class` is a reserved Python keyword and cannot be used as a variable name.'),
  ],
  'mod-2': [
    q('Multiple Choice', 'Which of these is a valid variable name?', ['2name', 'my-name', 'my_name', 'for'], 2, 'Underscores are allowed; starting with digits, hyphens, or keywords are invalid.'),
    q('Predict Output', 'What is printed by the following code?', ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"], 1, '3.5 is a floating-point number.', 'x = 3.5\nprint(type(x))'),
    q('Fill Missing Code', 'Convert the string "42" to an integer: `num = ____("42")`', ['str', 'float', 'int', 'bool'], 2, 'int("42") converts the string to integer 42.'),
    q('True or False', 'In Python, a variable’s type can change when you assign a new value to it.', ['True', 'False'], 0, 'Python is dynamically typed.'),
  ],
  'mod-3': [
    q('Multiple Choice', 'What type does input() always return?', ['int', 'float', 'str', 'bool'], 2, 'input() always returns a string (str).'),
    q('Predict Output', 'What is the output?', ['2026 12 22', '2026-12-22', '2026,12,22', 'Error'], 1, 'sep="-" joins arguments with a hyphen.', 'print("2026", "12", "22", sep="-")'),
    q('Identify Syntax', 'Which is a valid f-string?', ['f"Hi {name}"', '"Hi {name}"', 'f("Hi {name}")', '$"Hi {name}"'], 0, 'f-strings start with f or F before the opening quote.'),
    q('True or False', 'The escape character \\n inserts a horizontal tab.', ['True', 'False'], 1, '\\n inserts a newline; \\t inserts a tab.'),
  ],
  'mod-4': [
    q('Predict Output', 'What does `17 // 5` evaluate to?', ['3.4', '3', '2', '4'], 1, '// performs floor division, returning 3.'),
    q('Predict Output', 'What is the result of `2 + 3 * 4`?', ['20', '14', '24', '9'], 1, 'Multiplication has higher precedence than addition: 2 + 12 = 14.'),
    q('Multiple Choice', 'Which operator checks whether a value exists inside a list or string?', ['is', 'in', '&', '=='], 1, 'The membership operator `in` checks containment.'),
    q('True or False', '`x is None` is the recommended way to check for None.', ['True', 'False'], 0, 'Identity comparison `is None` is standard Python practice.'),
  ],
  'mod-5': [
    q('Identify Syntax', 'Which keyword checks an additional condition after `if`?', ['else if', 'elseif', 'elif', 'when'], 2, 'Python uses `elif`.'),
    q('Predict Output', 'What does this print?', ['Pass', 'Fail', 'Error', 'Nothing'], 0, '75 >= 50 is True, so "Pass" is printed.', 'score = 75\nprint("Pass" if score >= 50 else "Fail")'),
    q('Multiple Choice', 'Which of the following is a Falsy value?', ['"False"', '[0]', '""', '1'], 2, 'An empty string `""` is falsy; non-empty strings and lists are truthy.'),
    q('True or False', 'Every `if` statement must have an `else` block.', ['True', 'False'], 1, '`else` is completely optional.'),
  ],
  'mod-6': [
    q('Predict Output', 'How many numbers does `range(1, 5)` produce?', ['5', '4', '3', '6'], 1, 'range(1, 5) produces 1, 2, 3, 4 (4 numbers).'),
    q('Multiple Choice', 'Which statement immediately exits the enclosing loop?', ['continue', 'pass', 'break', 'skip'], 2, '`break` terminates the loop immediately.'),
    q('True or False', 'A loop `else` block runs only if the loop did NOT exit via `break`.', ['True', 'False'], 0, 'Loop else executes upon normal completion without `break`.'),
    q('Find the Error', 'What happens if a `while x > 0:` loop never decreases `x`?', ['SyntaxError', 'Infinite loop', 'Runs once', 'Returns None'], 1, 'Without updating the condition variable, the loop runs forever.'),
  ],
  'mod-7': [
    q('Predict Output', 'What is printed?', ['Py', 'yth', 'ytho', 'Pyt'], 1, 'Index 1 is y, 2 is t, 3 is h; 4 is excluded.', 'print("Python"[1:4])'),
    q('True or False', 'Strings in Python are mutable.', ['True', 'False'], 1, 'Strings are immutable; methods return new strings.'),
    q('Multiple Choice', 'Which expression reverses string `s`?', ['s.reverse()', 's[::-1]', 'rev(s)', 's[-1:0]'], 1, 'Slicing with step -1 (`s[::-1]`) reverses a string.'),
    q('Fill Missing Code', 'Split `"a,b,c"` by comma: `"a,b,c".____(",")`', ['join', 'strip', 'split', 'slice'], 2, '`.split(",")` splits a string into a list by comma.'),
  ],
  'mod-8': [
    q('Multiple Choice', 'Which method adds an item to the end of a list?', ['add()', 'append()', 'push()', 'insert_last()'], 1, '`append()` adds to the end of a list.'),
    q('Predict Output', 'What does `[x * 2 for x in [1, 2, 3]]` evaluate to?', ['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', '[2, 2, 2]'], 1, 'Each item is doubled.'),
    q('Find the Error', 'What is `nums` after `nums = [3, 1, 2].sort()`?', ['[1, 2, 3]', '[3, 1, 2]', 'None', 'Error'], 2, '`.sort()` sorts in place and returns `None`.'),
    q('True or False', 'Lists can contain elements of different data types.', ['True', 'False'], 0, 'Python lists are heterogeneous.'),
  ],
  'mod-9': [
    q('Identify Syntax', 'How do you write a single-element tuple?', ['(5)', '(5,)', '[5]', '{5}'], 1, 'A trailing comma is required for a 1-element tuple.'),
    q('True or False', 'Tuples can be modified after creation using .append().', ['True', 'False'], 1, 'Tuples are immutable.'),
    q('Predict Output', 'What are `a` and `b` after `a, b = (10, 20)`?', ['a=10, b=20', 'a=(10,20), b=None', 'Error', 'a=20, b=10'], 0, 'Tuple unpacking assigns 10 to a and 20 to b.'),
  ],
  'mod-10': [
    q('Find the Error', 'What does `x = {}` create?', ['Empty set', 'Empty dict', 'Empty list', 'Empty tuple'], 1, '`{}` creates an empty dictionary; use `set()` for an empty set.'),
    q('Predict Output', 'What is `{1, 2, 3} & {2, 3, 4}`?', ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1}'], 1, '`&` computes set intersection.'),
    q('True or False', 'Sets automatically remove duplicate values.', ['True', 'False'], 0, 'Every element in a set is unique.'),
  ],
  'mod-11': [
    q('Multiple Choice', 'Which method safely looks up a key with a default fallback?', ['find()', 'get()', 'lookup()', 'has()'], 1, '`dict.get(key, default)` avoids `KeyError`.'),
    q('Predict Output', 'What does `{x: x*x for x in [2, 3]}` produce?', ['[4, 9]', '{2: 4, 3: 9}', '{4, 9}', 'Error'], 1, 'Dictionary comprehension maps 2->4 and 3->9.'),
    q('True or False', 'A Python list can be used as a dictionary key.', ['True', 'False'], 1, 'Dictionary keys must be hashable/immutable; lists are mutable.'),
  ],
  'mod-12': [
    q('Multiple Choice', 'What does a function return if it has no `return` statement?', ['0', 'False', 'None', '""'], 2, 'Functions without `return` return `None`.'),
    q('Multiple Choice', 'What type is `**kwargs` inside a function?', ['tuple', 'list', 'dict', 'set'], 2, '`**kwargs` collects keyword arguments into a dictionary.'),
    q('Predict Output', 'What is ` (lambda x: x + 5)(10) `?', ['5', '10', '15', 'Error'], 2, 'The lambda adds 5 to 10, returning 15.'),
    q('True or False', 'Every recursive function needs a base case to avoid infinite recursion.', ['True', 'False'], 0, 'Without a base case, recursion hits `RecursionError`.'),
  ],
  'mod-13': [
    q('Multiple Choice', 'Which command installs third-party Python packages?', ['py get', 'pip install', 'npm install', 'import install'], 1, '`pip install <package>` installs packages from PyPI.'),
    q('True or False', '`if __name__ == "__main__":` runs only when a file is executed directly.', ['True', 'False'], 0, 'When imported, `__name__` is the module name instead of `"__main__"`.'),
    q('Identify Syntax', 'Import only `sqrt` from `math`:', ['import sqrt from math', 'from math import sqrt', 'using math.sqrt', 'include math: sqrt'], 1, '`from math import sqrt` imports just `sqrt`.'),
  ],
  'mod-14': [
    q('Multiple Choice', 'Which mode opens a file for appending without erasing existing data?', ['"r"', '"w"', '"a"', '"x"'], 2, '`"a"` appends to the end of the file.'),
    q('True or False', 'Using `with open(...) as f:` automatically closes the file.', ['True', 'False'], 0, 'The context manager closes the file even if an exception occurs.'),
    q('Multiple Choice', 'Which module parses JSON strings into Python dicts?', ['csv', 'json', 'os', 'sys'], 1, '`json.loads()` and `json.load()` parse JSON.'),
  ],
  'mod-15': [
    q('Multiple Choice', 'Which block ALWAYS executes in `try/except/else/finally`?', ['try', 'except', 'else', 'finally'], 3, '`finally` always runs for cleanup.'),
    q('Identify Syntax', 'Which keyword manually triggers an exception?', ['throw', 'raise', 'error', 'trigger'], 1, 'Python uses `raise`, e.g., `raise ValueError("bad input")`.'),
    q('True or False', 'A `SyntaxError` is caught at runtime by `try/except` in the same file.', ['True', 'False'], 1, 'SyntaxErrors occur during parsing before the script executes.'),
  ],
  'mod-16': [
    q('Multiple Choice', 'Which method initializes a new class instance?', ['__start__', '__init__', '__main__', '__new_obj__'], 1, '`__init__` initializes instance attributes.'),
    q('Fill Missing Code', 'Call the parent constructor: `____().__init__(name)`', ['parent', 'base', 'super', 'self'], 2, '`super().__init__(...)` delegates to the parent class.'),
    q('True or False', 'The `@property` decorator lets a method be accessed like an attribute.', ['True', 'False'], 0, '`@property` exposes getter methods as attributes.'),
  ],
  'mod-17': [
    q('Multiple Choice', 'Which keyword turns a function into a generator?', ['return', 'yield', 'next', 'iter'], 1, '`yield` produces values lazily one at a time.'),
    q('Multiple Choice', 'What exception is raised when an iterator has no more items?', ['IndexError', 'EndIteration', 'StopIteration', 'ValueError'], 2, '`next()` raises `StopIteration` at the end.'),
    q('True or False', 'Generator expressions use parentheses `(x for x in range(5))`.', ['True', 'False'], 0, 'Parentheses create a lazy generator expression.'),
  ],
  'mod-18': [
    q('Multiple Choice', 'Which built-in pairs items with their index in a loop?', ['zip()', 'enumerate()', 'map()', 'filter()'], 1, '`enumerate()` yields `(index, item)` pairs.'),
    q('Multiple Choice', 'Which decorator auto-generates `__init__` and `__repr__`?', ['@property', '@staticmethod', '@dataclass', '@classmethod'], 2, '`@dataclass` reduces boilerplate for data-holding classes.'),
    q('True or False', 'Type hints in Python (`x: int`) are enforced as runtime errors by default.', ['True', 'False'], 1, 'Type hints are metadata for static checkers/IDEs, not runtime enforcement.'),
  ],
  'mod-19': [
    q('Multiple Choice', 'Which module provides `Counter` for counting frequencies?', ['math', 'collections', 'statistics', 'pathlib'], 1, '`collections.Counter` counts hashable elements.'),
    q('Multiple Choice', 'Which module is recommended for modern cross-platform file paths?', ['pathlib', 'random', 'datetime', 'math'], 0, '`pathlib.Path` provides object-oriented filesystem paths.'),
    q('Predict Output', 'What does `statistics.mean([10, 20, 30])` return?', ['10', '20', '30', '60'], 1, 'The arithmetic mean of 10, 20, 30 is 20.'),
  ],
  'mod-20': [
    q('Multiple Choice', 'Which HTTP status code means a request succeeded?', ['200', '404', '500', '401'], 0, '200 OK indicates success.'),
    q('Multiple Choice', 'Which method on a `requests` response parses JSON?', ['resp.parse()', 'resp.json()', 'resp.dict()', 'resp.body()'], 1, '`resp.json()` decodes JSON into Python objects.'),
    q('True or False', 'Passing `timeout=` to `requests.get()` prevents hanging forever.', ['True', 'False'], 0, 'Always specify a timeout for network calls.'),
  ],
  'mod-21': [
    q('Multiple Choice', 'Which built-in Python module works with SQLite databases?', ['sql', 'sqlite3', 'pymysql', 'db'], 1, '`sqlite3` is included in Python’s standard library.'),
    q('Multiple Choice', 'Why use `?` placeholders in SQLite queries?', ['Faster disk', 'Prevent SQL injection', 'Shorter code', 'Required for SELECT'], 1, 'Parameterized queries safely bind values and prevent SQL injection.'),
    q('True or False', '`:memory:` creates a temporary SQLite database in RAM.', ['True', 'False'], 0, '`:memory:` is great for fast tests and experiments.'),
  ],
  'mod-22': [
    q('Multiple Choice', 'What prefix must test methods have in `unittest`?', ['check_', 'verify_', 'test_', 'run_'], 2, '`unittest` discovers methods starting with `test_`.'),
    q('Multiple Choice', 'Which built-in pauses execution and opens the `pdb` debugger?', ['pause()', 'debug()', 'breakpoint()', 'stop()'], 2, '`breakpoint()` enters the Python debugger.'),
    q('True or False', 'You should read a Python traceback from the bottom line upward.', ['True', 'False'], 0, 'The bottom line shows the exception type and message.'),
  ],
};

export const quizzes = modules.map((mod) => ({
  moduleId: mod.id,
  moduleNumber: mod.number,
  title: `${mod.title} Quiz`,
  description: `Test your mastery of Module ${mod.number}: ${mod.title}.`,
  questions: moduleQuestionBank[mod.id] || [],
}));

export function getQuizByModuleId(moduleId) {
  return quizzes.find((qz) => qz.moduleId === moduleId) || null;
}
