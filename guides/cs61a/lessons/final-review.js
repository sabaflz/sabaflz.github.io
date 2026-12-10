/*
  lessons/final-review.js: Mixed review. A map of what the final covers, a
  check that mixes every area, and the hardest problem from each unit.
  The problems are the last exam-style problem of each lesson listed in
  `picks`, so this file has to load after those lessons.
*/
window.LESSONS["final-review"] = {
 "minutes": 20,
 "refTables": {
  "trails": {
   "cols": [
    "name",
    "park",
    "miles",
    "climb"
   ],
   "rows": [
    [
     "Seaview",
     "Tilden",
     4,
     700
    ],
    [
     "Wildcat Peak",
     "Tilden",
     3,
     500
    ],
    [
     "Jewel Lake",
     "Tilden",
     1,
     50
    ],
    [
     "Redwood Loop",
     "Muir Woods",
     2,
     100
    ],
    [
     "Ocean View",
     "Muir Woods",
     5,
     1300
    ],
    [
     "Tomales Point",
     "Point Reyes",
     9,
     1200
    ],
    [
     "Chimney Rock",
     "Point Reyes",
     2,
     200
    ],
    [
     "Sunset Falls",
     "Big Basin",
     10,
     2100
    ]
   ]
  }
 },
 "snippets": {
  "order": "1. Environment diagrams and 'what does this print' questions\n2. Writing Python: recursion, trees, linked lists, lists and dictionaries\n3. Objects: classes, inheritance, attributes\n4. Iterators and generators\n5. Gleam: case, lists, recursion, types\n6. Interpreters: eval and apply, frames\n7. SQL: select, join, group by, having",
  "habits": "Read the doctests first.\nWork one by hand.\nWrite the base case.\nName what must travel down or come up.\nTrace one example through your code."
 },
 "steps": [
  {
   "code": "order",
   "say": "This topic is the last stop. It does not teach anything new. It is a map of what you should be able to do cold, with a check and a set of problems taken from every unit that is on the final. The final covers everything through Lecture 36, so it is cumulative: the seven areas below are the whole exam. For the exact shape of the exam, open the practice final and the Spring 2025 walkthroughs. They have the questions in the order and format that you will see."
  },
  {
   "code": "order",
   "hl": [
    1
   ],
   "say": "Area 1, reading code. Environment diagrams, and questions of the form 'what does this expression evaluate to?' You should be able to: draw frames in the right order, say which frame a name is looked up in (the current frame first, then its parent), tell when a function call makes a new frame, and say what a list operation changes (append and extend change the list, + makes a new one, and two names can refer to the same list).",
   "ask": {
    "type": "type",
    "q": "a = [1, 2, 3]\nb = a\nb.append(4)\nWhat is len(a)?",
    "answer": "4",
    "why": "a and b are two names for the same list, so appending through b changes what a sees."
   }
  },
  {
   "code": "order",
   "hl": [
    2
   ],
   "say": "Area 2, writing recursion. For a number, the base case is usually 0 or 1 digit. For a list or linked list, it is the empty one or the last item. For a tree, a leaf. Then say what the answer for a smaller piece is, and what to do with it. Lecture 17's habits apply: ask what must travel down (an argument) and what must come up (a return value), and work the doctest by hand before you write.",
   "ask": {
    "type": "mc",
    "q": "A function on a tree needs to know the largest label above each node. How should it get that information?",
    "choices": [
     "Pass it down as an argument of a helper",
     "Return it from the leaves",
     "Use a global variable"
    ],
    "answer": 0,
    "why": "Information about ancestors travels down the recursive calls, so it is an argument."
   }
  },
  {
   "code": "order",
   "hl": [
    3,
    4
   ],
   "say": "Areas 3 and 4, objects and generators. For classes: an instance attribute belongs to one object, a class attribute is shared by all of them (and changing it through the class changes it for everyone), and a method that is not defined in a subclass comes from its parent. A call like self.f() looks f up starting from the object's own class, which is why a subclass's version wins. For iterators and generators: next() runs a generator up to the next yield and pauses, yield from hands over a whole other iterator, and a generator can be used only once.",
   "ask": {
    "type": "mc",
    "q": "class P has f and g, where g calls self.f(). Subclass C overrides f. What does C().g() use?",
    "choices": [
     "C's version of f",
     "P's version of f",
     "It is an error"
    ],
    "answer": 0,
    "why": "self is a C, so the lookup of f starts at C and finds its version first."
   }
  },
  {
   "code": "order",
   "hl": [
    5,
    6
   ],
   "say": "Areas 5 and 6, Gleam and interpreters. Gleam has no loops and no mutation: you repeat with recursion, branch with case, and build new lists instead of changing old ones. Types have variants, and a case must cover every variant. An interpreter is eval and apply on a tree of expressions: eval looks at the kind of expression (a number, a name, a call), and a call evaluates its operator and operands and then applies the function in a new frame whose parent is where the function was defined. When Gleam appears on the exam, expect to read it, complete it and evaluate it.",
   "ask": {
    "type": "mc",
    "q": "In Gleam, how do you repeat something?",
    "choices": [
     "With recursion",
     "With a while loop",
     "With a for loop"
    ],
    "answer": 0,
    "why": "There are no loops, so repeated work is written as a function that calls itself."
   }
  },
  {
   "code": "order",
   "hl": [
    7
   ],
   "say": "Area 7, SQL. Know the order of a query: SELECT what, FROM which table(s), WHERE which rows, GROUP BY how to bundle, HAVING which bundles, ORDER BY the sorting, LIMIT how many. For a join, write the ON condition or WHERE condition that matches the tables, and name the columns with the table (trails.park) when both have the same name. A table joined with itself needs two names (AS a and AS b), and a.x < b.x keeps each pair once. For group by, every non-aggregate column in SELECT should be a grouping column.",
   "ask": {
    "type": "mc",
    "q": "Which clause filters groups after GROUP BY?",
    "choices": [
     "HAVING",
     "WHERE",
     "LIMIT"
    ],
    "answer": 0,
    "why": "WHERE filters rows before the groups are made. HAVING filters the groups."
   }
  },
  {
   "code": "habits",
   "say": "On the day: read the doctests first, since they define what the function does. Work one by hand. Write the base case. Say what must travel down and what must come up. Trace one example through your code before you move on. And give an answer to every question, because partial credit is real and a blank earns nothing. Spend the time in proportion to the points. For the rest of the topic, do the check (a mix from every area) and then the problems (the hardest one from each unit). Time yourself, and use the hints only after you have tried."
  }
 ],
 "check": [
  {
   "type": "type",
   "q": "x = 5\ndef f():\n    x = 6\n    return x\nf()\nx\n\nWhat is the value of the last line?",
   "answer": "5",
   "why": "The x = 6 inside f creates a name in f's own frame. The global x is not changed."
  },
  {
   "type": "type",
   "q": "d = {'a': 1}\nd['b'] = d.get('a', 0) + 1\nsum(d.values())",
   "answer": "3",
   "why": "d['b'] becomes 1 + 1 = 2, so the values are 1 and 2, which add up to 3."
  },
  {
   "type": "type",
   "q": "def g():\n    yield 1\n    yield 2\n\nx = g()\nnext(x)\nlist(x)\n\nWhat is the value of the last line?",
   "answer": "[2]",
   "why": "next(x) used up the first yield, so the list only gets what is left, which is [2]."
  },
  {
   "type": "type",
   "q": "class A:\n    n = 0\n    def __init__(self):\n        A.n += 1\n\nA()\nA()\na = A()\na.n",
   "answer": "3",
   "why": "n is a class attribute, shared by every instance. Each A() adds 1 to it, and three were made."
  },
  {
   "type": "type",
   "q": "def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nf(4)",
   "answer": "10",
   "why": "f(4) = 4 + 3 + 2 + 1 + 0 = 10."
  },
  {
   "type": "mc",
   "q": "def make(x):\n    def inner(y):\n        return x + y\n    return inner\n\nmake(1)(2)",
   "choices": [
    "3",
    "2",
    "It is an error"
   ],
   "answer": 0,
   "why": "make(1) returns inner with x = 1 in its parent frame. Calling it with 2 returns 1 + 2."
  },
  {
   "type": "type",
   "q": "[i * i for i in [1, 2, 3, 4] if i % 2 == 0]\n\nWhat is the value? (Type it with brackets and commas.)",
   "answer": "[4, 16]",
   "why": "Only the even numbers 2 and 4 pass the filter, and their squares are 4 and 16."
  },
  {
   "type": "type",
   "q": "t = Tree(3, [Tree(1), Tree(4, [Tree(1), Tree(5)])])\nHow many nodes does t have in all?",
   "answer": "5",
   "why": "The nodes are 3, 1, 4, 1 and 5."
  },
  {
   "type": "type",
   "q": "def cf(n):\n    if n < 2:\n        return n\n    return cf(n - 1) + cf(n - 2)\n\nHow many calls to cf are made in total by cf(4)?  (Count the first call.)",
   "answer": "9",
   "why": "cf(4) calls cf(3) and cf(2). cf(3) calls cf(2) and cf(1), and so on. In all, there are 9 calls. Draw the call tree to see them."
  },
  {
   "type": "mc",
   "q": "Why is a memoized recursive Fibonacci much faster than the plain one?",
   "choices": [
    "It remembers earlier answers instead of recomputing them",
    "It uses a loop",
    "It avoids function calls entirely"
   ],
   "answer": 0,
   "why": "The plain version repeats the same calls many times. A memo stores each answer the first time."
  },
  {
   "type": "mc",
   "q": "Which expression gives a new list and leaves the old one unchanged?",
   "choices": [
    "a + [4]",
    "a.append(4)",
    "a.extend([4])"
   ],
   "answer": 0,
   "why": "The + makes a new list. The other two change a."
  },
  {
   "type": "type",
   "q": "SELECT park, COUNT(*) FROM trails GROUP BY park HAVING COUNT(*) > 1;\n\nHow many rows does this return?",
   "answer": "3",
   "why": "Tilden has 3 trails, Muir Woods 2, Point Reyes 2 and Big Basin 1, so three parks pass HAVING.",
   "tables": [
    "trails"
   ]
  },
  {
   "type": "type",
   "q": "SELECT MAX(miles) FROM trails WHERE park = 'Tilden';\n\nWhat single value does this return?",
   "answer": "4",
   "why": "WHERE keeps the three Tilden trails (4, 3 and 1 miles) and MAX takes the largest.",
   "tables": [
    "trails"
   ]
  },
  {
   "type": "mc",
   "q": "In Gleam, what must a case expression over a custom type do?",
   "choices": [
    "Cover every variant of the type",
    "Return a number",
    "Use a loop"
   ],
   "answer": 0,
   "why": "The compiler rejects a case that misses a variant, which is how Gleam avoids bad states."
  },
  {
   "type": "mc",
   "q": "In an interpreter, when a user-defined function is called, the new frame's parent is:",
   "choices": [
    "The frame where the function was defined",
    "The frame where it was called",
    "The global frame, always"
   ],
   "answer": 0,
   "why": "This is lexical scoping, the same rule as in Python's environment diagrams."
  }
 ],
 "deepen": []
};

(function () {
  var L = window.LESSONS, picks = ["recursion", "tree-recursion", "linked-lists", "trees", "mutation", "inheritance", "generators", "object-examples", "problem-solving", "adts", "interpreters", "tables", "aggregation"];
  var out = [];
  picks.forEach(function (id) {
    var l = L[id];
    if (l && l.deepen && l.deepen.length) out.push(l.deepen[l.deepen.length - 1]);
  });
  window.LESSONS["final-review"].deepen = out;
})();
