/*
  lessons/conclusion.js: Lecture 40, Conclusion. The closing puzzle from
  Discussion 0. Not on the Fall 2026 final (scope stops at Lecture 36).
*/
window.LESSONS.conclusion = {
 "minutes": 14,
 "snippets": {
  "puz": "def f(x):\n    return x + 1\n\ndef g(x):\n    return 2 * x - 1\n\ndef h(x, y):\n    return int(str(x) + str(y))",
  "ex": "f(g(h(f(g(5)), g(f(f(5))))))",
  "cls": "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __str__(self):\n        return str(self.value)\n    def calls(self):\n        return 0\n\nclass Call:\n    def __init__(self, fn, operands):\n        self.fn = fn\n        self.operands = operands\n        self.value = fn(*[o.value for o in operands])\n    def __str__(self):\n        return self.fn.__name__ + '(' + ', '.join([str(o) for o in self.operands]) + ')'\n    def calls(self):\n        return 1 + sum([o.calls() for o in self.operands])",
  "gen": "def smalls(n):\n    if n == 0:\n        yield Number(5)\n    else:\n        for operand in smalls(n - 1):\n            yield Call(f, [operand])\n            yield Call(g, [operand])\n        for k in range(n):\n            for first in smalls(k):\n                for second in smalls(n - k - 1):\n                    if first.value > 0 and second.value > 0:\n                        yield Call(h, [first, second])"
 },
 "steps": [
  {
   "code": "puz",
   "hl": [
    1,
    2,
    4,
    5,
    7,
    8
   ],
   "say": "The last lecture is not new material: it ties the course together with a puzzle from the first discussion. You have three functions. f adds 1. g doubles and subtracts 1. h glues two numbers' digits together, so h(10, 13) is 1013. Starting from the number 5, what is the shortest expression that gives the year, 2026? The lecture is about solving that with the tools of the course, and it is not on the final."
  },
  {
   "code": "ex",
   "say": "The shortest answer takes 8 calls. Evaluate it from the inside out. g(5) = 9, then f makes 10. f(f(5)) = 7, then g makes 13. h(10, 13) = 1013. Then g gives 2025 and f gives 2026. Eight calls: g, f, h, f, g, g, f, f.",
   "ask": {
    "type": "type",
    "q": "What is g(h(10, 13))?",
    "answer": "2025",
    "why": "h(10, 13) glues 10 and 13 into 1013, and then g gives 2 * 1013 - 1 = 2025."
   }
  },
  {
   "code": "cls",
   "hl": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16
   ],
   "say": "To search for such expressions with a program, the expressions need to be objects. A Number holds a value and uses no function calls. A Call holds a function and a list of operands, and computes its value by applying the function to the operands' values. The method calls() counts the calls in an expression: 0 for a Number, and 1 plus the calls of each operand for a Call. This is the same shape of recursion as in trees and in the interpreter lecture.",
   "ask": {
    "type": "type",
    "q": "For Call(f, [Call(g, [Number(5)])]), what does .calls() return?",
    "answer": "2",
    "why": "The outer Call counts 1 plus the calls of its operand. The inner Call counts 1 plus 0 for the Number. So 1 + (1 + 0) = 2."
   }
  },
  {
   "code": "gen",
   "hl": [
    1,
    2,
    3,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "say": "smalls(n) is a generator that produces every expression with exactly n calls. With n = 0 there is only the Number 5. Otherwise, there are two ways to build one: apply f or g to every expression that has n - 1 calls, or apply h to two smaller expressions whose call counts add up to n - 1, which is why k and n - k - 1 appear. The condition only allows positive values, to cut down the number of cases. This one uses yield, a generator inside a generator, and the Call class: three things from the course in a single function.",
   "ask": {
    "type": "mc",
    "q": "Why does smalls(n) loop k over range(n) and use smalls(k) and smalls(n - k - 1)?",
    "choices": [
     "The h call itself uses 1 call, so the two operands share the remaining n - 1",
     "To make the generator faster",
     "To remove duplicates"
    ],
    "answer": 0,
    "why": "A call of h counts 1, and its operands account for the other n - 1 calls, split as k and n - k - 1."
   }
  },
  {
   "code": "puz",
   "hl": [
    1
   ],
   "say": "That is the course: functions, data, recursion, objects, interpreters, SQL and a puzzle that uses all of them. The only thing left on the calendar is the Finale (Homework 10), due Sunday Dec 13. Nothing in this lecture is on the final."
  }
 ],
 "check": [
  {
   "type": "mc",
   "q": "What does h(7, 4) return?",
   "choices": [
    "74",
    "11",
    "28"
   ],
   "answer": 0,
   "why": "h glues the digits of its arguments together: int('7' + '4') = 74.",
   "code": "def f(x):\n    return x + 1\n\ndef g(x):\n    return 2 * x - 1\n\ndef h(x, y):\n    return int(str(x) + str(y))"
  },
  {
   "type": "type",
   "q": "What is g(f(5))?",
   "answer": "11",
   "why": "f(5) = 6 and g(6) = 2 * 6 - 1 = 11.",
   "code": "def f(x):\n    return x + 1\n\ndef g(x):\n    return 2 * x - 1\n\ndef h(x, y):\n    return int(str(x) + str(y))"
  },
  {
   "type": "type",
   "q": "For Call(h, [Number(5), Number(5)]), what does .value hold?",
   "answer": "55",
   "why": "h glues 5 and 5 into the number 55.",
   "code": "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __str__(self):\n        return str(self.value)\n    def calls(self):\n        return 0\n\nclass Call:\n    def __init__(self, fn, operands):\n        self.fn = fn\n        self.operands = operands\n        self.value = fn(*[o.value for o in operands])\n    def __str__(self):\n        return self.fn.__name__ + '(' + ', '.join([str(o) for o in self.operands]) + ')'\n    def calls(self):\n        return 1 + sum([o.calls() for o in self.operands])\n\ndef f(x):\n    return x + 1\ndef g(x):\n    return 2 * x - 1\ndef h(x, y):\n    return int(str(x) + str(y))"
  },
  {
   "type": "type",
   "q": "How many calls does f(g(h(f(g(5)), g(f(f(5)))))) contain?",
   "answer": "8",
   "why": "Count every f, g and h in the expression: f, g, h, f, g, g, f, f."
  },
  {
   "type": "mc",
   "q": "What does the generator smalls(0) produce?",
   "choices": [
    "Only the Number 5",
    "Nothing",
    "Every expression"
   ],
   "answer": 0,
   "why": "With n = 0 there are no calls, so the only expression is the number 5 itself.",
   "code": "def smalls(n):\n    if n == 0:\n        yield Number(5)\n    else:\n        for operand in smalls(n - 1):\n            yield Call(f, [operand])\n            yield Call(g, [operand])\n        for k in range(n):\n            for first in smalls(k):\n                for second in smalls(n - k - 1):\n                    if first.value > 0 and second.value > 0:\n                        yield Call(h, [first, second])"
  },
  {
   "type": "mc",
   "q": "Is Lecture 40 part of the final's scope?",
   "choices": [
    "No: the final covers material through Lecture 36",
    "Yes",
    "Only the generator"
   ],
   "answer": 0,
   "why": "The final covers everything through Lecture 36, Aggregation."
  }
 ],
 "deepen": [
  {
   "id": "co_calls",
   "title": "Count the calls",
   "source": "Original question",
   "desc": "Number, Call, and the functions f, g and h are already defined for you. Write count_calls(e), which returns the number of function calls in the expression e, without using the calls() method. An expression is either a Number or a Call.",
   "setup": "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __str__(self):\n        return str(self.value)\n    def calls(self):\n        return 0\n\nclass Call:\n    def __init__(self, fn, operands):\n        self.fn = fn\n        self.operands = operands\n        self.value = fn(*[o.value for o in operands])\n    def __str__(self):\n        return self.fn.__name__ + '(' + ', '.join([str(o) for o in self.operands]) + ')'\n    def calls(self):\n        return 1 + sum([o.calls() for o in self.operands])\n\ndef f(x):\n    return x + 1\n\ndef g(x):\n    return 2 * x - 1\n\ndef h(x, y):\n    return int(str(x) + str(y))\n",
   "starter": "def count_calls(e):\n    \"\"\">>> count_calls(Number(5))\n    0\n    >>> count_calls(Call(f, [Call(g, [Number(5)])]))\n    2\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_calls(e):\n    if isinstance(e, Number):\n        return 0\n    return 1 + sum([count_calls(o) for o in e.operands])",
   "tests": "assert count_calls(Number(5)) == 0\nassert count_calls(Call(f, [Call(g, [Number(5)])])) == 2\nassert count_calls(Call(h, [Call(f, [Number(5)]), Number(5)])) == 2\nassert count_calls(Call(h, [Call(h, [Number(5), Number(5)]), Call(g, [Number(5)])])) == 3",
   "hints": [
    "Base case: a Number has no calls.",
    "Otherwise this expression is one call itself, plus the calls inside its operands.",
    "return 1 + sum([count_calls(o) for o in e.operands])"
   ],
   "explain": "The same shape as counting leaves or evaluating an expression tree: handle the leaf, recurse on every operand, and combine with a sum."
  },
  {
   "id": "co_chains",
   "title": "Chains of f and g",
   "source": "Original question",
   "desc": "Write a generator chains(n) that yields the value you get from 5 by applying f or g a total of n times, in every order. For n = 0 it yields only 5. Otherwise, take every value from chains(n - 1) in order and, for each one v, first yield f(v) and then yield g(v). (f adds 1 and g is 2 * v - 1; write them inline.)",
   "starter": "def chains(n):\n    \"\"\">>> list(chains(0))\n    [5]\n    >>> list(chains(1))\n    [6, 9]\n    >>> list(chains(2))\n    [7, 11, 10, 17]\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def chains(n):\n    if n == 0:\n        yield 5\n    else:\n        for v in chains(n - 1):\n            yield v + 1\n            yield 2 * v - 1",
   "tests": "assert list(chains(0)) == [5]\nassert list(chains(1)) == [6, 9]\nassert list(chains(2)) == [7, 11, 10, 17]\nassert len(list(chains(4))) == 16\nassert list(chains(3))[:4] == [8, 13, 12, 21]",
   "hints": [
    "The base case yields 5.",
    "For n > 0, loop over chains(n - 1).",
    "For each v, yield v + 1 and then yield 2 * v - 1."
   ],
   "explain": "A recursive generator, like the lecture's smalls: build the answers for one fewer step, then extend each one in each way."
  },
  {
   "id": "co_smalls",
   "title": "The lecture's smalls",
   "source": "Original question",
   "desc": "Write smalls(n), a generator that yields every expression (as Number and Call objects) with exactly n calls, using f, g and h, starting from the Number 5. For n = 0 it yields Number(5). For n > 0 it first yields, for every operand in smalls(n - 1), Call(f, [operand]) and then Call(g, [operand]). Then, for every k in range(n), every first in smalls(k) and every second in smalls(n - k - 1), it yields Call(h, [first, second]) but only when both values are greater than 0. Number, Call, f, g and h are already defined.",
   "setup": "class Number:\n    def __init__(self, value):\n        self.value = value\n    def __str__(self):\n        return str(self.value)\n    def calls(self):\n        return 0\n\nclass Call:\n    def __init__(self, fn, operands):\n        self.fn = fn\n        self.operands = operands\n        self.value = fn(*[o.value for o in operands])\n    def __str__(self):\n        return self.fn.__name__ + '(' + ', '.join([str(o) for o in self.operands]) + ')'\n    def calls(self):\n        return 1 + sum([o.calls() for o in self.operands])\n\ndef f(x):\n    return x + 1\n\ndef g(x):\n    return 2 * x - 1\n\ndef h(x, y):\n    return int(str(x) + str(y))\n",
   "starter": "def smalls(n):\n    \"\"\">>> [str(e) for e in smalls(0)]\n    ['5']\n    >>> [str(e) for e in smalls(1)]\n    ['f(5)', 'g(5)', 'h(5, 5)']\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def smalls(n):\n    if n == 0:\n        yield Number(5)\n    else:\n        for operand in smalls(n - 1):\n            yield Call(f, [operand])\n            yield Call(g, [operand])\n        for k in range(n):\n            for first in smalls(k):\n                for second in smalls(n - k - 1):\n                    if first.value > 0 and second.value > 0:\n                        yield Call(h, [first, second])",
   "tests": "assert [str(e) for e in smalls(0)] == ['5']\nassert [str(e) for e in smalls(1)] == ['f(5)', 'g(5)', 'h(5, 5)']\nassert [str(e) for e in smalls(2)] == ['f(f(5))', 'g(f(5))', 'f(g(5))', 'g(g(5))', 'f(h(5, 5))', 'g(h(5, 5))', 'h(5, f(5))', 'h(5, g(5))', 'h(5, h(5, 5))', 'h(f(5), 5)', 'h(g(5), 5)', 'h(h(5, 5), 5)']\nassert all(e.calls() == 3 for e in smalls(3))\nassert 55 in [e.value for e in smalls(1)]",
   "hints": [
    "n = 0 yields Number(5) and nothing else.",
    "The first group is Call(f, [operand]) then Call(g, [operand]) for each operand in smalls(n - 1).",
    "The h group uses three loops (k, first, second) and a condition on the two values."
   ],
   "explain": "Everything in one function: a recursive generator that builds objects, with a loop over how to split the remaining calls between two operands."
  }
 ]
};
