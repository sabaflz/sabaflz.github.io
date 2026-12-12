/*
  practice-extra.js: Practice-stage problems for the topics that have no past-exam
  problems in ../cs61a-mt3-practice/problems.js. All are original questions, in the
  same shape as a lesson's deepen problems. Loaded after the lesson files; each list
  is attached to its lesson as `practice`.
*/
(function () {
  var EXTRA = {
 "functions": [
  {
   "id": "px_fn_dist",
   "title": "Distance squared",
   "source": "Original question",
   "desc": "Return the square of the distance between the points (x1, y1) and (x2, y2): the difference in x squared plus the difference in y squared. Write it as a single return expression.",
   "starter": "def distance_squared(x1, y1, x2, y2):\n    \"\"\"Return the squared distance between (x1, y1) and (x2, y2).\n    >>> distance_squared(0, 0, 3, 4)\n    25\n    >>> distance_squared(1, 1, 1, 1)\n    0\n    >>> distance_squared(2, 5, -1, 5)\n    9\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def distance_squared(x1, y1, x2, y2):\n    return (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)",
   "tests": "assert distance_squared(0, 0, 3, 4) == 25\nassert distance_squared(1, 1, 1, 1) == 0\nassert distance_squared(2, 5, -1, 5) == 9\nassert distance_squared(-2, -3, 2, 0) == 25\nassert distance_squared(0, 0, 0, 7) == 49",
   "hints": [
    "The difference in x is x2 - x1. Square it by multiplying it by itself.",
    "Do the same for y and add the two squares.",
    "return (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)"
   ],
   "explain": "A function body can be one return statement. Parentheses decide what is multiplied: without them, x2 - x1 * x2 - x1 means something else."
  },
  {
   "id": "px_fn_tens",
   "title": "The tens digit",
   "source": "Original question",
   "desc": "Return the tens digit of the non-negative integer n: the digit second from the right. A number below 10 has tens digit 0. Use // and %.",
   "starter": "def tens_digit(n):\n    \"\"\"Return the tens digit of n.\n    >>> tens_digit(1234)\n    3\n    >>> tens_digit(7)\n    0\n    >>> tens_digit(90)\n    9\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def tens_digit(n):\n    return n // 10 % 10",
   "tests": "assert tens_digit(1234) == 3\nassert tens_digit(7) == 0\nassert tens_digit(90) == 9\nassert tens_digit(100) == 0\nassert tens_digit(15) == 1",
   "hints": [
    "n // 10 removes the last digit.",
    "n % 10 gives the last digit of n.",
    "Remove the last digit, then take the last digit of what remains: n // 10 % 10."
   ],
   "explain": "// 10 drops the last digit and % 10 keeps only the last digit. Almost every digit problem in the course is built from these two moves."
  },
  {
   "id": "px_fn_clamp",
   "title": "Clamp a value",
   "source": "Original question",
   "desc": "Return x limited to the range from lo to hi: if x is below lo return lo, if it is above hi return hi, and otherwise return x. Assume lo <= hi. Write it with min and max and no if statement.",
   "starter": "def clamp(x, lo, hi):\n    \"\"\"Return x limited to the range lo to hi.\n    >>> clamp(5, 0, 10)\n    5\n    >>> clamp(-3, 0, 10)\n    0\n    >>> clamp(42, 0, 10)\n    10\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def clamp(x, lo, hi):\n    return max(lo, min(x, hi))",
   "tests": "assert clamp(5, 0, 10) == 5\nassert clamp(-3, 0, 10) == 0\nassert clamp(42, 0, 10) == 10\nassert clamp(10, 0, 10) == 10\nassert clamp(7, 7, 7) == 7",
   "hints": [
    "min(x, hi) is x unless x is too big, in which case it is hi.",
    "Then make sure the result is not below lo.",
    "return max(lo, min(x, hi))"
   ],
   "explain": "Call expressions nest: the value of the inner call becomes an argument of the outer one. The inner min handles the top of the range and the outer max handles the bottom."
  }
 ],
 "control": [
  {
   "id": "px_ctl_sum_digits",
   "title": "Sum the digits",
   "source": "Original question",
   "desc": "Return the sum of the digits of the non-negative integer n. Use a while loop.",
   "starter": "def sum_digits(n):\n    \"\"\"Return the sum of the digits of n.\n    >>> sum_digits(1234)\n    10\n    >>> sum_digits(0)\n    0\n    >>> sum_digits(909)\n    18\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def sum_digits(n):\n    total = 0\n    while n > 0:\n        total = total + n % 10\n        n = n // 10\n    return total",
   "tests": "assert sum_digits(1234) == 10\nassert sum_digits(0) == 0\nassert sum_digits(909) == 18\nassert sum_digits(5) == 5\nassert sum_digits(1000000) == 1",
   "hints": [
    "Keep a running total that starts at 0.",
    "Each time through the loop, add the last digit (n % 10) and then remove it (n // 10).",
    "The loop stops when n reaches 0."
   ],
   "explain": "The standard digit loop: take the last digit, use it, drop it, and repeat until nothing is left."
  },
  {
   "id": "px_ctl_prime",
   "title": "Is it prime?",
   "source": "Original question",
   "desc": "Return True if n is a prime number and False otherwise. A prime is an integer greater than 1 whose only divisors are 1 and itself.",
   "starter": "def is_prime(n):\n    \"\"\"Return whether n is prime.\n    >>> is_prime(7)\n    True\n    >>> is_prime(9)\n    False\n    >>> is_prime(1)\n    False\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def is_prime(n):\n    if n < 2:\n        return False\n    k = 2\n    while k < n:\n        if n % k == 0:\n            return False\n        k = k + 1\n    return True",
   "tests": "assert is_prime(7) is True\nassert is_prime(9) is False\nassert is_prime(1) is False\nassert is_prime(2) is True\nassert is_prime(0) is False\nassert is_prime(97) is True\nassert is_prime(91) is False",
   "hints": [
    "Numbers below 2 are not prime. Handle them first.",
    "Try every k from 2 up to n - 1. If any of them divides n, return False at once.",
    "Only after the loop has finished without finding a divisor can you return True."
   ],
   "explain": "Return False as soon as one divisor is found, and return True only after the loop ends. Putting return True inside the loop is the classic mistake."
  },
  {
   "id": "px_ctl_collatz",
   "title": "Steps to reach 1",
   "source": "Original question",
   "desc": "Start with a positive integer n. If it is even, halve it. If it is odd, triple it and add 1. Repeat until the number is 1. Return how many steps that takes.",
   "starter": "def steps_to_one(n):\n    \"\"\"Return the number of steps for n to reach 1.\n    >>> steps_to_one(1)\n    0\n    >>> steps_to_one(8)\n    3\n    >>> steps_to_one(6)\n    8\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def steps_to_one(n):\n    steps = 0\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = 3 * n + 1\n        steps = steps + 1\n    return steps",
   "tests": "assert steps_to_one(1) == 0\nassert steps_to_one(8) == 3\nassert steps_to_one(6) == 8\nassert steps_to_one(2) == 1\nassert steps_to_one(27) == 111",
   "hints": [
    "Count steps in a variable that starts at 0.",
    "Loop while n is not 1. Inside, change n with an if and an else.",
    "Add 1 to the count each time through the loop, and return the count at the end."
   ],
   "explain": "A while loop with an if inside: the condition says when to stop, the if says how to change n, and a counter records how many times the body ran."
  }
 ],
 "hof": [
  {
   "id": "px_hof_compose",
   "title": "Compose two functions",
   "source": "Original question",
   "desc": "Return a function h such that h(x) is f(g(x)): g is applied first, then f.",
   "starter": "def compose(f, g):\n    \"\"\"Return a function h, where h(x) = f(g(x)).\n    >>> add_one = lambda x: x + 1\n    >>> double = lambda x: 2 * x\n    >>> compose(add_one, double)(5)\n    11\n    >>> compose(double, add_one)(5)\n    12\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def compose(f, g):\n    def h(x):\n        return f(g(x))\n    return h",
   "tests": "add_one = lambda x: x + 1\ndouble = lambda x: 2 * x\nassert compose(add_one, double)(5) == 11\nassert compose(double, add_one)(5) == 12\nassert compose(abs, add_one)(-9) == 8\nassert compose(double, double)(3) == 12",
   "hints": [
    "compose has to return a function, so define one inside it.",
    "The inner function takes x and returns f(g(x)).",
    "Return the inner function itself, without calling it."
   ],
   "explain": "A function that returns a function: define the new function inside, using the arguments of the outer one, and return it."
  },
  {
   "id": "px_hof_repeated",
   "title": "Apply a function n times",
   "source": "Original question",
   "desc": "Return a function that applies f to its argument n times. With n = 0 the returned function gives back its argument unchanged.",
   "starter": "def repeated(f, n):\n    \"\"\"Return a function that applies f n times.\n    >>> repeated(lambda x: x + 3, 4)(0)\n    12\n    >>> repeated(lambda x: x * 2, 3)(1)\n    8\n    >>> repeated(lambda x: x * 2, 0)(7)\n    7\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def repeated(f, n):\n    def g(x):\n        k = 0\n        while k < n:\n            x = f(x)\n            k = k + 1\n        return x\n    return g",
   "tests": "assert repeated(lambda x: x + 3, 4)(0) == 12\nassert repeated(lambda x: x * 2, 3)(1) == 8\nassert repeated(lambda x: x * 2, 0)(7) == 7\nassert repeated(abs, 5)(-2) == 2\nassert repeated(lambda x: x * x, 2)(3) == 81",
   "hints": [
    "Define an inner function g(x) and return it.",
    "Inside g, use a loop that runs n times.",
    "Each time, replace x with f(x). After the loop, return x."
   ],
   "explain": "The loop lives inside the returned function, so the work happens when that function is called, not when repeated is called."
  },
  {
   "id": "px_hof_count_where",
   "title": "Count the numbers that pass",
   "source": "Original question",
   "desc": "Return how many integers from 1 to n (including n) make pred return a true value.",
   "starter": "def count_where(pred, n):\n    \"\"\"Return how many k in 1..n satisfy pred.\n    >>> count_where(lambda k: k % 2 == 0, 10)\n    5\n    >>> count_where(lambda k: k * k < 50, 100)\n    7\n    >>> count_where(lambda k: False, 5)\n    0\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_where(pred, n):\n    count = 0\n    k = 1\n    while k <= n:\n        if pred(k):\n            count = count + 1\n        k = k + 1\n    return count",
   "tests": "assert count_where(lambda k: k % 2 == 0, 10) == 5\nassert count_where(lambda k: k * k < 50, 100) == 7\nassert count_where(lambda k: False, 5) == 0\nassert count_where(lambda k: True, 0) == 0\nassert count_where(lambda k: k % 3 == 0, 9) == 3",
   "hints": [
    "Loop k from 1 to n.",
    "Call pred(k) in an if. Add 1 to a counter when it is true.",
    "Return the counter after the loop."
   ],
   "explain": "A function passed in as an argument is called like any other function. The loop is general, and pred says what to count."
  }
 ],
 "environments": [
  {
   "id": "px_env_linear",
   "title": "Make a line",
   "source": "Original question",
   "desc": "Return a function of x that computes m * x + b.",
   "starter": "def linear(m, b):\n    \"\"\"Return the function x -> m * x + b.\n    >>> f = linear(2, 3)\n    >>> f(0)\n    3\n    >>> f(5)\n    13\n    >>> linear(-1, 0)(4)\n    -4\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def linear(m, b):\n    return lambda x: m * x + b",
   "tests": "f = linear(2, 3)\nassert f(0) == 3\nassert f(5) == 13\nassert linear(-1, 0)(4) == -4\nassert linear(0, 7)(100) == 7\ng = linear(3, 1)\nassert f(1) == 5 and g(1) == 4",
   "hints": [
    "The result is a function of one argument x.",
    "A lambda expression is the shortest way to write it: lambda x: ...",
    "return lambda x: m * x + b"
   ],
   "explain": "The lambda's body uses m and b from the frame of the call to linear. Each call to linear makes a new frame, so f and g remember different values."
  },
  {
   "id": "px_env_larger",
   "title": "The larger output",
   "source": "Original question",
   "desc": "Return a function of x that gives whichever is larger, f(x) or g(x).",
   "starter": "def larger_of(f, g):\n    \"\"\"Return the function x -> max(f(x), g(x)).\n    >>> h = larger_of(lambda x: x * x, lambda x: x + 6)\n    >>> h(2)\n    8\n    >>> h(3)\n    9\n    >>> h(-5)\n    25\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def larger_of(f, g):\n    def h(x):\n        return max(f(x), g(x))\n    return h",
   "tests": "h = larger_of(lambda x: x * x, lambda x: x + 6)\nassert h(2) == 8\nassert h(3) == 9\nassert h(-5) == 25\nassert larger_of(abs, lambda x: 3)(-1) == 3\nassert larger_of(abs, lambda x: 3)(-9) == 9",
   "hints": [
    "Define an inner function of x.",
    "Inside it, call both f and g on x.",
    "Return the max of the two results, and return the inner function from larger_of."
   ],
   "explain": "The inner function finds f and g in its parent frame, the frame of the call to larger_of."
  },
  {
   "id": "px_env_twice_then",
   "title": "Twice, then once",
   "source": "Original question",
   "desc": "Return a function of x that applies f to x twice and then applies g to the result: g(f(f(x))).",
   "starter": "def twice_then(f, g):\n    \"\"\"Return the function x -> g(f(f(x))).\n    >>> twice_then(lambda x: x + 1, lambda x: x * 10)(3)\n    50\n    >>> twice_then(lambda x: x * x, abs)(-2)\n    16\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def twice_then(f, g):\n    return lambda x: g(f(f(x)))",
   "tests": "assert twice_then(lambda x: x + 1, lambda x: x * 10)(3) == 50\nassert twice_then(lambda x: x * x, abs)(-2) == 16\nassert twice_then(lambda x: x - 5, lambda x: x)(0) == -10\nassert twice_then(abs, lambda x: -x)(-4) == -4",
   "hints": [
    "The innermost call happens first: f(x).",
    "Apply f to that result, then g to that.",
    "return lambda x: g(f(f(x)))"
   ],
   "explain": "Nested calls are evaluated from the inside out, so the function written last on the left is applied last."
  }
 ],
 "abstraction": [
  {
   "id": "px_abs_uncurry",
   "title": "Undo currying",
   "source": "Original question",
   "desc": "f is a curried function: f(x) returns a function that takes y. Return an ordinary two-argument function g, where g(x, y) is f(x)(y).",
   "starter": "def uncurry2(f):\n    \"\"\"Return g, where g(x, y) = f(x)(y).\n    >>> curried_add = lambda x: lambda y: x + y\n    >>> uncurry2(curried_add)(3, 4)\n    7\n    >>> uncurry2(lambda x: lambda y: x * y)(5, 6)\n    30\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def uncurry2(f):\n    def g(x, y):\n        return f(x)(y)\n    return g",
   "tests": "curried_add = lambda x: lambda y: x + y\nassert uncurry2(curried_add)(3, 4) == 7\nassert uncurry2(lambda x: lambda y: x * y)(5, 6) == 30\nassert uncurry2(lambda x: lambda y: x - y)(10, 1) == 9\nassert uncurry2(lambda x: lambda y: [x, y])(1, 2) == [1, 2]",
   "hints": [
    "The result takes two arguments, x and y.",
    "f(x) is a function. Call it on y.",
    "def g(x, y): return f(x)(y), then return g."
   ],
   "explain": "f(x)(y) is two calls in a row: f(x) is evaluated first and its value, a function, is then called on y."
  },
  {
   "id": "px_abs_summation",
   "title": "A general sum",
   "source": "Original question",
   "desc": "Return term(1) + term(2) + ... + term(n). When n is 0 the sum is 0.",
   "starter": "def summation(n, term):\n    \"\"\"Return the sum of term(k) for k from 1 to n.\n    >>> summation(4, lambda k: k)\n    10\n    >>> summation(3, lambda k: k * k)\n    14\n    >>> summation(0, lambda k: k)\n    0\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def summation(n, term):\n    total = 0\n    k = 1\n    while k <= n:\n        total = total + term(k)\n        k = k + 1\n    return total",
   "tests": "assert summation(4, lambda k: k) == 10\nassert summation(3, lambda k: k * k) == 14\nassert summation(0, lambda k: k) == 0\nassert summation(5, lambda k: 1) == 5\nassert summation(3, lambda k: 10 ** k) == 1110",
   "hints": [
    "Keep a running total and a counter k that starts at 1.",
    "Add term(k), not k, to the total.",
    "Stop after k passes n and return the total."
   ],
   "explain": "One function now does the work of sum of integers, sum of squares and many others. The part that changes between them is passed in as term."
  },
  {
   "id": "px_abs_accumulate",
   "title": "Sum and product in one",
   "source": "Original question",
   "desc": "Generalize summation. merger is a two-argument function such as add or mul. Start with the value start, then combine it with term(1), then with term(2), up to term(n), using merger each time: merger(merger(start, term(1)), term(2)) and so on.",
   "starter": "def accumulate(merger, start, n, term):\n    \"\"\"Combine start with term(1), ..., term(n) using merger.\n    >>> from operator import add, mul\n    >>> accumulate(add, 0, 4, lambda k: k)\n    10\n    >>> accumulate(mul, 1, 4, lambda k: k)\n    24\n    >>> accumulate(add, 100, 0, lambda k: k)\n    100\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def accumulate(merger, start, n, term):\n    total = start\n    k = 1\n    while k <= n:\n        total = merger(total, term(k))\n        k = k + 1\n    return total",
   "tests": "from operator import add, mul\nassert accumulate(add, 0, 4, lambda k: k) == 10\nassert accumulate(mul, 1, 4, lambda k: k) == 24\nassert accumulate(add, 100, 0, lambda k: k) == 100\nassert accumulate(mul, 2, 3, lambda k: k * k) == 72\nassert accumulate(lambda a, b: a + [b], [], 3, lambda k: k * 10) == [10, 20, 30]",
   "hints": [
    "Begin with total = start.",
    "Each time through the loop, replace total with merger(total, term(k)).",
    "Keep the order: the running total is the first argument and the new term is the second."
   ],
   "explain": "The loop is the same as in summation. Only two things were turned into arguments: how to combine (merger) and where to begin (start)."
  }
 ],
 "function-examples": [
  {
   "id": "px_fx_divisors",
   "title": "Count the divisors",
   "source": "Original question",
   "desc": "Return how many integers from 1 to n divide n exactly, for a positive integer n.",
   "starter": "def count_divisors(n):\n    \"\"\"Return the number of divisors of n.\n    >>> count_divisors(6)\n    4\n    >>> count_divisors(7)\n    2\n    >>> count_divisors(1)\n    1\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_divisors(n):\n    count = 0\n    k = 1\n    while k <= n:\n        if n % k == 0:\n            count = count + 1\n        k = k + 1\n    return count",
   "tests": "assert count_divisors(6) == 4\nassert count_divisors(7) == 2\nassert count_divisors(1) == 1\nassert count_divisors(12) == 6\nassert count_divisors(49) == 3",
   "hints": [
    "Try every k from 1 to n.",
    "k divides n exactly when n % k == 0.",
    "Count the k that pass and return the count."
   ],
   "explain": "Loop over the candidates, test each with %, and count."
  },
  {
   "id": "px_fx_adjacent",
   "title": "Two equal digits in a row",
   "source": "Original question",
   "desc": "Return True if the positive integer n has two equal digits next to each other, and False otherwise.",
   "starter": "def has_repeat(n):\n    \"\"\"Return whether n has two equal adjacent digits.\n    >>> has_repeat(1223)\n    True\n    >>> has_repeat(1212)\n    False\n    >>> has_repeat(7)\n    False\n    >>> has_repeat(100)\n    True\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def has_repeat(n):\n    while n >= 10:\n        if n % 10 == n // 10 % 10:\n            return True\n        n = n // 10\n    return False",
   "tests": "assert has_repeat(1223) is True\nassert has_repeat(1212) is False\nassert has_repeat(7) is False\nassert has_repeat(100) is True\nassert has_repeat(55) is True\nassert has_repeat(9876543210) is False\nassert has_repeat(3345) is True",
   "hints": [
    "Compare the last digit with the digit before it.",
    "The last digit is n % 10 and the one before it is n // 10 % 10.",
    "If they are equal, return True. Otherwise drop the last digit and continue while at least two digits remain."
   ],
   "explain": "Look at the last two digits, then drop one digit and look again. The loop needs at least two digits, which is why the condition is n >= 10."
  },
  {
   "id": "px_fx_nth",
   "title": "The nth number that passes",
   "source": "Original question",
   "desc": "Return the nth positive integer k, counting from 1, for which pred(k) is true. Assume that there are enough such numbers.",
   "starter": "def nth_where(pred, n):\n    \"\"\"Return the nth positive integer that satisfies pred.\n    >>> nth_where(lambda k: k % 2 == 0, 3)\n    6\n    >>> nth_where(lambda k: k % 10 == 7, 2)\n    17\n    >>> nth_where(lambda k: True, 5)\n    5\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def nth_where(pred, n):\n    k = 0\n    found = 0\n    while found < n:\n        k = k + 1\n        if pred(k):\n            found = found + 1\n    return k",
   "tests": "assert nth_where(lambda k: k % 2 == 0, 3) == 6\nassert nth_where(lambda k: k % 10 == 7, 2) == 17\nassert nth_where(lambda k: True, 5) == 5\nassert nth_where(lambda k: k * k > 50, 1) == 8\nassert nth_where(lambda k: k % 5 == 0, 4) == 20",
   "hints": [
    "Use two variables: the number being tried and how many passing numbers have been found.",
    "Loop until the found count reaches n.",
    "Each time, move to the next number and add 1 to the count if it passes. Return the number being tried when the loop ends."
   ],
   "explain": "Two counters that move at different speeds: one goes up every time, the other only when the test passes. The loop is controlled by the slower one."
  }
 ],
 "problem-solving": [
  {
   "id": "px_ps_max_path",
   "title": "The largest path sum",
   "source": "Original question",
   "desc": "Return the largest sum of labels along any path from the root of t to a leaf. Tree and is_leaf are already defined for you.",
   "starter": "def max_path(t):\n    \"\"\"Return the largest root-to-leaf sum of labels in t.\n    >>> t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\n    >>> max_path(t)\n    9\n    >>> max_path(Tree(7))\n    7\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def max_path(t):\n    if is_leaf(t):\n        return t.label\n    return t.label + max([max_path(b) for b in t.branches])",
   "tests": "t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\nassert max_path(t) == 9\nassert max_path(Tree(7)) == 7\nassert max_path(Tree(1, [Tree(10), Tree(2, [Tree(3)])])) == 11\nassert max_path(Tree(-1, [Tree(-5), Tree(-2)])) == -3",
   "hints": [
    "For a leaf, the only path is the leaf itself.",
    "Otherwise, the best path goes through one of the branches. Find the best path of each branch.",
    "Add the root label to the largest of the branch answers."
   ],
   "explain": "Here the information travels up: each branch returns its best sum, and the node picks the largest and adds its own label."
  },
  {
   "id": "px_ps_deep",
   "title": "Nodes that are deep enough",
   "source": "Original question",
   "desc": "Return the number of nodes of t that are at depth d or deeper. The root is at depth 0, its branches are at depth 1, and so on.",
   "starter": "def count_deep(t, d):\n    \"\"\"Return the number of nodes of t at depth d or more.\n    >>> t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\n    >>> count_deep(t, 0)\n    5\n    >>> count_deep(t, 1)\n    4\n    >>> count_deep(t, 2)\n    2\n    >>> count_deep(t, 3)\n    0\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_deep(t, d):\n    below = sum([count_deep(b, d - 1) for b in t.branches])\n    if d <= 0:\n        return 1 + below\n    return below",
   "tests": "t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\nassert count_deep(t, 0) == 5\nassert count_deep(t, 1) == 4\nassert count_deep(t, 2) == 2\nassert count_deep(t, 3) == 0\nassert count_deep(Tree(9), 0) == 1\nassert count_deep(Tree(9), 1) == 0",
   "hints": [
    "A branch of t is one level deeper, so for a branch the remaining depth is d - 1.",
    "The root counts when d is 0 or less.",
    "Add up the answers of the branches, and add 1 if the root itself counts."
   ],
   "explain": "The depth still needed is passed down, shrinking by 1 at each level. Once it reaches 0, every node below counts as well, which is why the test is d <= 0."
  },
  {
   "id": "px_ps_all_paths",
   "title": "Every path",
   "source": "Original question",
   "desc": "Return a list of all the paths from the root of t to a leaf, from left to right. Each path is a list of labels.",
   "starter": "def all_paths(t):\n    \"\"\"Return a list of the root-to-leaf paths of t.\n    >>> t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\n    >>> all_paths(t)\n    [[1, 2], [1, 3, 4], [1, 3, 5]]\n    >>> all_paths(Tree(7))\n    [[7]]\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def all_paths(t):\n    if is_leaf(t):\n        return [[t.label]]\n    paths = []\n    for b in t.branches:\n        for p in all_paths(b):\n            paths.append([t.label] + p)\n    return paths",
   "tests": "t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\nassert all_paths(t) == [[1, 2], [1, 3, 4], [1, 3, 5]]\nassert all_paths(Tree(7)) == [[7]]\nassert all_paths(Tree(1, [Tree(2, [Tree(3, [Tree(4)])])])) == [[1, 2, 3, 4]]\nassert all_paths(Tree(0, [Tree(1), Tree(2), Tree(3)])) == [[0, 1], [0, 2], [0, 3]]",
   "hints": [
    "A leaf has exactly one path, the list holding its own label. The result is a list of paths, so it is [[t.label]].",
    "Every path of t is the root label followed by a path of one of the branches.",
    "For each branch and each of its paths p, add [t.label] + p to the result."
   ],
   "explain": "The return value is a list of lists. Getting the base case right, [[t.label]] and not [t.label], is what makes the recursive step work."
  }
 ],
 "efficiency": [
  {
   "id": "px_eff_stairs",
   "title": "Stairs, remembered",
   "source": "Original question",
   "desc": "Count the ways to climb n stairs when each move goes up 1, 2 or 3 stairs. There is 1 way to climb 0 stairs, and no way to climb a negative number. The plain tree recursion is far too slow for n = 200, so remember each answer in a dictionary.",
   "starter": "def count_ways(n, memo=None):\n    \"\"\"Return the number of ways to climb n stairs taking 1, 2 or 3 at a time.\n    >>> count_ways(3)\n    4\n    >>> count_ways(4)\n    7\n    >>> count_ways(30)\n    53798080\n    \"\"\"\n    if memo is None:\n        memo = {}\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_ways(n, memo=None):\n    if memo is None:\n        memo = {}\n    if n < 0:\n        return 0\n    if n == 0:\n        return 1\n    if n not in memo:\n        memo[n] = count_ways(n - 1, memo) + count_ways(n - 2, memo) + count_ways(n - 3, memo)\n    return memo[n]",
   "tests": "assert count_ways(3) == 4\nassert count_ways(4) == 7\nassert count_ways(30) == 53798080\nassert count_ways(0) == 1\nassert count_ways(1) == 1\nassert count_ways(200) == 52622583840983769603765180599790256716084480555530641",
   "hints": [
    "Write the plain recursion first: the last move was 1, 2 or 3 stairs.",
    "Before computing, check whether n is already a key of memo.",
    "Store the answer in memo[n] before returning it, and pass memo to every recursive call."
   ],
   "explain": "Without the dictionary the number of calls grows exponentially. With it, each n is computed once, so the work grows linearly with n."
  },
  {
   "id": "px_eff_power",
   "title": "Fast exponentiation",
   "source": "Original question",
   "desc": "Return b raised to the power n, for an integer n >= 0, using recursion that halves n: when n is even, b to the n is the square of b to the n // 2. The tests use n in the hundreds of thousands, where one recursive call per unit of n would exceed Python's recursion limit.",
   "starter": "def fast_power(b, n):\n    \"\"\"Return b ** n using about log n multiplications.\n    >>> fast_power(2, 10)\n    1024\n    >>> fast_power(3, 5)\n    243\n    >>> fast_power(7, 0)\n    1\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def fast_power(b, n):\n    if n == 0:\n        return 1\n    half = fast_power(b, n // 2)\n    if n % 2 == 0:\n        return half * half\n    return b * half * half",
   "tests": "assert fast_power(2, 10) == 1024\nassert fast_power(3, 5) == 243\nassert fast_power(7, 0) == 1\nassert fast_power(5, 1) == 5\nassert fast_power(1, 300000) == 1\nassert fast_power(2, 100000) == 2 ** 100000",
   "hints": [
    "The base case is n == 0, where the answer is 1.",
    "Compute the answer for n // 2 once and store it in a variable.",
    "If n is even, return half * half. If n is odd, one more factor of b is needed."
   ],
   "explain": "Halving n at each call gives about log n calls, where subtracting 1 gives n calls. Computing the half once matters: calling it twice would bring the work back to n."
  },
  {
   "id": "px_eff_common",
   "title": "Common items of sorted lists",
   "source": "Original question",
   "desc": "a and b are lists of numbers sorted from smallest to largest, with no repeats inside either one. Return how many numbers appear in both. Walk through the two lists together with two indices, so that each item is looked at once.",
   "starter": "def count_common(a, b):\n    \"\"\"Return how many numbers are in both sorted lists.\n    >>> count_common([1, 3, 5, 7], [3, 4, 5, 6])\n    2\n    >>> count_common([1, 2], [3, 4])\n    0\n    >>> count_common([], [1])\n    0\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_common(a, b):\n    i, j, count = 0, 0, 0\n    while i < len(a) and j < len(b):\n        if a[i] == b[j]:\n            count = count + 1\n            i = i + 1\n            j = j + 1\n        elif a[i] < b[j]:\n            i = i + 1\n        else:\n            j = j + 1\n    return count",
   "tests": "assert count_common([1, 3, 5, 7], [3, 4, 5, 6]) == 2\nassert count_common([1, 2], [3, 4]) == 0\nassert count_common([], [1]) == 0\nassert count_common([2, 4, 6], [2, 4, 6]) == 3\nassert count_common(list(range(0, 60000, 2)), list(range(0, 60000, 3))) == 10000",
   "hints": [
    "Keep an index into each list, both starting at 0.",
    "If the two current items are equal, count one and move both indices forward.",
    "Otherwise move forward the index of the smaller item, because that item cannot appear later in the other list."
   ],
   "explain": "Because both lists are sorted, the smaller of the two current items can be discarded for good. Each step moves at least one index, so the work is linear in the total length."
  }
 ],
 "functional-programming": [
  {
   "id": "px_fp_gap",
   "title": "The gap between two numbers",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "gap(3, 10)",
      "7"
     ],
     [
      "gap(10, 3)",
      "7"
     ],
     [
      "gap(4, 4)",
      "0"
     ],
     [
      "gap(-2, 5)",
      "7"
     ],
     [
      "gap(0, -9)",
      "9"
     ]
    ],
    "show": 3
   },
   "desc": "Write a Gleam function gap that takes two Ints and returns how far apart they are, which is never negative. Use a case expression on a comparison. For example, gap(3, 10) is 7 and gap(10, 3) is 7.",
   "starter": "fn gap(a: Int, b: Int) -> Int {\n  // your code here\n}\n",
   "solution": "fn gap(a: Int, b: Int) -> Int {\n  case a > b {\n    True -> a - b\n    False -> b - a\n  }\n}",
   "hints": [
    "Gleam has no if statement. Use case on the Bool a > b.",
    "The two patterns are True and False.",
    "Subtract the smaller from the larger in each branch."
   ],
   "explain": "A case on a Bool does the job of if and else. Each branch is an expression, and its value is the value of the whole case."
  },
  {
   "id": "px_fp_length",
   "title": "How long is the list?",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "length([4, 5, 6])",
      "3"
     ],
     [
      "length([])",
      "0"
     ],
     [
      "length([9])",
      "1"
     ],
     [
      "length([1, 1, 1, 1, 1])",
      "5"
     ]
    ]
   },
   "desc": "Write a Gleam function length that returns the number of items in a List(Int), using recursion and list patterns. Do not use list.length. For example, length([4, 5, 6]) is 3 and length([]) is 0.",
   "starter": "fn length(s: List(Int)) -> Int {\n  // your code here\n}\n",
   "solution": "fn length(s: List(Int)) -> Int {\n  case s {\n    [] -> 0\n    [_, ..rest] -> 1 + length(rest)\n  }\n}",
   "hints": [
    "Use case s with two patterns: the empty list and a list with a first item.",
    "The empty list has length 0.",
    "[_, ..rest] names the rest of the list. The answer is 1 + length(rest). The underscore says the first item itself is not needed."
   ],
   "explain": "Recursion over a list in Gleam always has this shape: one pattern for [] and one for [first, ..rest]."
  },
  {
   "id": "px_fp_double",
   "title": "Double every item",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "double_all([1, 5, 2])",
      "[2, 10, 4]"
     ],
     [
      "double_all([])",
      "[]"
     ],
     [
      "double_all([0])",
      "[0]"
     ],
     [
      "double_all([-3, 3])",
      "[-6, 6]"
     ]
    ]
   },
   "desc": "Write a Gleam function double_all that takes a List(Int) and returns a new list in which every item is doubled, in the same order. Use recursion. For example, double_all([1, 5, 2]) is [2, 10, 4].",
   "starter": "fn double_all(s: List(Int)) -> List(Int) {\n  // your code here\n}\n",
   "solution": "fn double_all(s: List(Int)) -> List(Int) {\n  case s {\n    [] -> []\n    [first, ..rest] -> [first * 2, ..double_all(rest)]\n  }\n}",
   "hints": [
    "An empty list doubled is an empty list.",
    "For [first, ..rest], the new list starts with first * 2.",
    "The rest of the new list is double_all(rest). Build the list with [first * 2, ..double_all(rest)]."
   ],
   "explain": "Lists cannot be changed, so the function builds a new one. The syntax [x, ..others] is used both to take a list apart in a pattern and to build one in an expression."
  }
 ],
 "adts": [
  {
   "id": "px_adt_area",
   "title": "Areas of shapes",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "area(Square(3))",
      "9"
     ],
     [
      "area(Rect(2, 5))",
      "10"
     ],
     [
      "area(Square(0))",
      "0"
     ],
     [
      "area(Rect(7, 1))",
      "7"
     ]
    ],
    "show": 2
   },
   "desc": "Define a Gleam type Shape with two variants: Square with one Int field named side, and Rect with two Int fields named width and height. Then write area(s: Shape) -> Int. For example, area(Square(3)) is 9 and area(Rect(2, 5)) is 10.",
   "starter": "type Shape {\n  // the two variants go here\n}\n\nfn area(s: Shape) -> Int {\n  // your code here\n}\n",
   "solution": "type Shape {\n  Square(side: Int)\n  Rect(width: Int, height: Int)\n}\n\nfn area(s: Shape) -> Int {\n  case s {\n    Square(side) -> side * side\n    Rect(width, height) -> width * height\n  }\n}",
   "hints": [
    "A variant with fields is written Name(field: Type).",
    "In area, use case s with one pattern per variant.",
    "Square(side) -> side * side and Rect(width, height) -> width * height."
   ],
   "explain": "A custom type lists every form a value can take, and a case over it has one branch per variant. The compiler rejects a case that leaves a variant out."
  },
  {
   "id": "px_adt_first",
   "title": "The first item, safely",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "first([7, 8])",
      "Ok(7)"
     ],
     [
      "first([])",
      "Error(Nil)"
     ],
     [
      "first([0])",
      "Ok(0)"
     ],
     [
      "first([-1, -2, -3])",
      "Ok(-1)"
     ]
    ]
   },
   "desc": "Write a Gleam function first(s: List(Int)) -> Result(Int, Nil). It returns Ok with the first item of the list, or Error(Nil) when the list is empty. For example, first([7, 8]) is Ok(7) and first([]) is Error(Nil).",
   "starter": "fn first(s: List(Int)) -> Result(Int, Nil) {\n  // your code here\n}\n",
   "solution": "fn first(s: List(Int)) -> Result(Int, Nil) {\n  case s {\n    [] -> Error(Nil)\n    [x, ..] -> Ok(x)\n  }\n}",
   "hints": [
    "There are two cases: the list is empty, or it has a first item.",
    "An empty list gives Error(Nil).",
    "[x, ..] matches any list with at least one item, and names the first one. Wrap it: Ok(x)."
   ],
   "explain": "Gleam has no None and no exceptions. A function that can fail returns a Result, and the caller must handle both Ok and Error."
  },
  {
   "id": "px_adt_total",
   "title": "Add up a tree",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "total(Tree(1, [Tree(2, [Tree(3, []), Tree(4, [])]), Tree(5, [])]))",
      "15"
     ],
     [
      "total(Tree(7, []))",
      "7"
     ],
     [
      "total(Tree(1, [Tree(1, [Tree(1, [])])]))",
      "3"
     ],
     [
      "total(Tree(0, [Tree(-2, []), Tree(2, [])]))",
      "0"
     ]
    ]
   },
   "desc": "Using the Tree type in the starter code, write total(t: Tree(Int)) -> Int, the sum of every label in the tree. For the tree with label 1 whose branches are a tree 2 with leaves 3 and 4, and a leaf 5, the answer is 15. You may use list.map and int.sum.",
   "starter": "import gleam/int\nimport gleam/list\n\ntype Tree(a) {\n  Tree(label: a, branches: List(Tree(a)))\n}\n\nfn total(t: Tree(Int)) -> Int {\n  // your code here\n}\n",
   "solution": "import gleam/int\nimport gleam/list\n\ntype Tree(a) {\n  Tree(label: a, branches: List(Tree(a)))\n}\n\nfn total(t: Tree(Int)) -> Int {\n  t.label + int.sum(list.map(t.branches, total))\n}",
   "hints": [
    "The total of a tree is its own label plus the totals of its branches.",
    "list.map(t.branches, total) gives the total of each branch as a list.",
    "int.sum adds that list up. A leaf needs no special case, because the sum of an empty list is 0."
   ],
   "explain": "The same tree recursion as in Python: call the function on every branch and combine. With list.map and int.sum, the leaf case comes for free."
  }
 ],
 "immutable-data": [
  {
   "id": "px_imm_replace",
   "title": "Replace without changing",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "replace([1, 2, 1, 3], 1, 9)",
      "[9, 2, 9, 3]"
     ],
     [
      "replace([], 1, 9)",
      "[]"
     ],
     [
      "replace([4, 5], 1, 9)",
      "[4, 5]"
     ],
     [
      "replace([7, 7], 7, 0)",
      "[0, 0]"
     ]
    ]
   },
   "desc": "Write a Gleam function replace(s: List(Int), old: Int, new: Int) -> List(Int) that returns a new list in which every item equal to old is replaced by new. The original list is not changed, because it cannot be. For example, replace([1, 2, 1, 3], 1, 9) is [9, 2, 9, 3].",
   "starter": "fn replace(s: List(Int), old: Int, new: Int) -> List(Int) {\n  // your code here\n}\n",
   "solution": "fn replace(s: List(Int), old: Int, new: Int) -> List(Int) {\n  case s {\n    [] -> []\n    [first, ..rest] if first == old -> [new, ..replace(rest, old, new)]\n    [first, ..rest] -> [first, ..replace(rest, old, new)]\n  }\n}",
   "hints": [
    "Use case s with a pattern for the empty list.",
    "A guard tells the two other cases apart: [first, ..rest] if first == old.",
    "In each case, build a new list: the item to keep (new or first), then the replaced rest."
   ],
   "explain": "In Python you might assign into the list. In Gleam you build a new list, and the old one is still there unchanged for anyone else who holds it."
  },
  {
   "id": "px_imm_reverse",
   "title": "Reverse with an accumulator",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "reverse([1, 2, 3])",
      "[3, 2, 1]"
     ],
     [
      "reverse([])",
      "[]"
     ],
     [
      "reverse([5])",
      "[5]"
     ],
     [
      "reverse([1, 1, 2])",
      "[2, 1, 1]"
     ]
    ]
   },
   "desc": "Write a Gleam function reverse(s: List(Int)) -> List(Int) that returns the items in the opposite order. Use a helper function that carries the reversed list so far as a second argument, so that the recursive call is the whole result. Do not use list.reverse. For example, reverse([1, 2, 3]) is [3, 2, 1].",
   "starter": "fn reverse(s: List(Int)) -> List(Int) {\n  // call your helper here\n}\n\n// write the helper function here\n",
   "solution": "fn reverse(s: List(Int)) -> List(Int) {\n  reverse_onto(s, [])\n}\n\nfn reverse_onto(s: List(Int), so_far: List(Int)) -> List(Int) {\n  case s {\n    [] -> so_far\n    [first, ..rest] -> reverse_onto(rest, [first, ..so_far])\n  }\n}",
   "hints": [
    "The helper takes the list still to do and the result so far, which starts as [].",
    "When the list to do is empty, the result so far is the answer.",
    "Otherwise move the first item onto the front of the result so far: [first, ..so_far]."
   ],
   "explain": "Putting each item on the front of the accumulator reverses the order naturally. This is how a loop that builds a list is written without mutation."
  },
  {
   "id": "px_imm_lengths",
   "title": "A dictionary of lengths",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "dict.get(lengths([\"hi\", \"gleam\"]), \"gleam\")",
      "Ok(5)"
     ],
     [
      "dict.get(lengths([\"hi\", \"gleam\"]), \"hi\")",
      "Ok(2)"
     ],
     [
      "dict.size(lengths([]))",
      "0"
     ],
     [
      "dict.get(lengths([\"a\"]), \"b\")",
      "Error(Nil)"
     ],
     [
      "dict.size(lengths([\"x\", \"x\", \"yy\"]))",
      "2"
     ]
    ]
   },
   "desc": "Write a Gleam function lengths(words: List(String)) -> Dict(String, Int) that returns a dictionary from each word to its number of characters. Use string.length and dict.insert, and carry the dictionary so far in a helper. For example, dict.get(lengths([\"hi\", \"gleam\"]), \"gleam\") is Ok(5).",
   "starter": "import gleam/dict.{type Dict}\nimport gleam/string\n\nfn lengths(words: List(String)) -> Dict(String, Int) {\n  // call your helper here\n}\n\n// write the helper function here\n",
   "solution": "import gleam/dict.{type Dict}\nimport gleam/string\n\nfn lengths(words: List(String)) -> Dict(String, Int) {\n  lengths_from(words, dict.new())\n}\n\nfn lengths_from(words: List(String), so_far: Dict(String, Int)) -> Dict(String, Int) {\n  case words {\n    [] -> so_far\n    [word, ..rest] -> lengths_from(rest, dict.insert(so_far, word, string.length(word)))\n  }\n}",
   "hints": [
    "Start the helper with an empty dictionary: dict.new().",
    "dict.insert(d, key, value) returns a new dictionary. It does not change d.",
    "Pass the new dictionary to the recursive call, and return the dictionary when the list is empty."
   ],
   "explain": "dict.insert gives back a new dictionary each time, so the dictionary travels through the recursion as an argument."
  }
 ],
 "interpreters": [
  {
   "id": "px_int_env",
   "title": "Evaluate with variables",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "eval(Binary(Add, Var(\"x\"), Num(1)), sf_env())",
      "5"
     ],
     [
      "eval(Binary(Mul, Var(\"x\"), Var(\"y\")), sf_env())",
      "40"
     ],
     [
      "eval(Var(\"z\"), sf_env())",
      "0"
     ],
     [
      "eval(Num(8), sf_env())",
      "8"
     ],
     [
      "eval(Binary(Sub, Binary(Div, Var(\"y\"), Num(3)), Var(\"x\")), sf_env())",
      "-1"
     ]
    ],
    "setup": "fn sf_env() -> Dict(String, Int) {\n  dict.from_list([#(\"x\", 4), #(\"y\", 10)])\n}\n",
    "show": 3
   },
   "desc": "Using the Expr type in the starter code, write eval(e: Expr, env: Dict(String, Int)) -> Int. A Num is its own value. A Var is looked up in env with dict.get, and a name that is not there has the value 0. A Binary evaluates both sides and combines them with the operator (Div is whole-number division). In the examples, sf_env() is a dictionary binding x to 4 and y to 10.",
   "starter": "import gleam/dict.{type Dict}\n\ntype Expr {\n  Num(Int)\n  Var(String)\n  Binary(op: Op, left: Expr, right: Expr)\n}\n\ntype Op {\n  Add\n  Sub\n  Mul\n  Div\n}\n\nfn eval(e: Expr, env: Dict(String, Int)) -> Int {\n  // your code here\n}\n",
   "solution": "import gleam/dict.{type Dict}\n\ntype Expr {\n  Num(Int)\n  Var(String)\n  Binary(op: Op, left: Expr, right: Expr)\n}\n\ntype Op {\n  Add\n  Sub\n  Mul\n  Div\n}\n\nfn eval(e: Expr, env: Dict(String, Int)) -> Int {\n  case e {\n    Num(n) -> n\n    Var(name) ->\n      case dict.get(env, name) {\n        Ok(value) -> value\n        Error(_) -> 0\n      }\n    Binary(op, left, right) -> {\n      let a = eval(left, env)\n      let b = eval(right, env)\n      case op {\n        Add -> a + b\n        Sub -> a - b\n        Mul -> a * b\n        Div -> a / b\n      }\n    }\n  }\n}",
   "hints": [
    "Write case e with one pattern per variant.",
    "For Var(name), dict.get returns a Result. Use a case: Ok(value) gives the value and Error(_) gives 0.",
    "For Binary, evaluate left and right with recursive calls, passing env along, then use a case on op."
   ],
   "explain": "eval is one case per kind of expression. Names are looked up in the environment, which is passed unchanged to every recursive call."
  },
  {
   "id": "px_int_vars",
   "title": "Which names does it use?",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "vars(Binary(Mul, Var(\"x\"), Binary(Add, Num(2), Var(\"y\"))))",
      "[\"x\", \"y\"]"
     ],
     [
      "vars(Num(3))",
      "[]"
     ],
     [
      "vars(Var(\"a\"))",
      "[\"a\"]"
     ],
     [
      "vars(Binary(Sub, Var(\"x\"), Var(\"x\")))",
      "[\"x\", \"x\"]"
     ]
    ]
   },
   "desc": "Using the Expr type in the starter code, write vars(e: Expr) -> List(String), the list of every variable name in the expression, from left to right. A name that appears twice is listed twice. For example, the expression for x * (2 + y) gives [\"x\", \"y\"]. You may use list.append, which joins two lists.",
   "starter": "import gleam/list\n\ntype Expr {\n  Num(Int)\n  Var(String)\n  Binary(op: Op, left: Expr, right: Expr)\n}\n\ntype Op {\n  Add\n  Sub\n  Mul\n  Div\n}\n\nfn vars(e: Expr) -> List(String) {\n  // your code here\n}\n",
   "solution": "import gleam/list\n\ntype Expr {\n  Num(Int)\n  Var(String)\n  Binary(op: Op, left: Expr, right: Expr)\n}\n\ntype Op {\n  Add\n  Sub\n  Mul\n  Div\n}\n\nfn vars(e: Expr) -> List(String) {\n  case e {\n    Num(_) -> []\n    Var(name) -> [name]\n    Binary(_, left, right) -> list.append(vars(left), vars(right))\n  }\n}",
   "hints": [
    "A Num has no names, so its answer is the empty list.",
    "A Var gives a list with one name.",
    "A Binary gives the names of the left side followed by the names of the right side: list.append(vars(left), vars(right))."
   ],
   "explain": "The same shape as eval, with lists joined in place of numbers combined. Any analysis of a program's syntax tree looks like this."
  },
  {
   "id": "px_int_safe",
   "title": "Evaluate without crashing",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "eval(Binary(Add, Num(2), Num(3)))",
      "Ok(5)"
     ],
     [
      "eval(Binary(Div, Num(7), Num(0)))",
      "Error(\"divide by zero\")"
     ],
     [
      "eval(Var(\"x\"))",
      "Error(\"unbound\")"
     ],
     [
      "eval(Binary(Mul, Num(4), Binary(Div, Num(9), Num(3))))",
      "Ok(12)"
     ],
     [
      "eval(Binary(Add, Var(\"x\"), Binary(Div, Num(1), Num(0))))",
      "Error(\"unbound\")"
     ],
     [
      "eval(Binary(Sub, Num(1), Binary(Div, Num(1), Num(0))))",
      "Error(\"divide by zero\")"
     ]
    ],
    "show": 3
   },
   "desc": "Using the Expr type in the starter code, write eval(e: Expr) -> Result(Int, String) for expressions without variables. A Num gives Ok of its value. A Var gives Error(\"unbound\"). A Binary evaluates the left side, then the right side, and if either is an Error that Error is the result (the left one first). Dividing by zero gives Error(\"divide by zero\").",
   "starter": "type Expr {\n  Num(Int)\n  Var(String)\n  Binary(op: Op, left: Expr, right: Expr)\n}\n\ntype Op {\n  Add\n  Sub\n  Mul\n  Div\n}\n\nfn eval(e: Expr) -> Result(Int, String) {\n  // your code here\n}\n",
   "solution": "type Expr {\n  Num(Int)\n  Var(String)\n  Binary(op: Op, left: Expr, right: Expr)\n}\n\ntype Op {\n  Add\n  Sub\n  Mul\n  Div\n}\n\nfn eval(e: Expr) -> Result(Int, String) {\n  case e {\n    Num(n) -> Ok(n)\n    Var(_) -> Error(\"unbound\")\n    Binary(op, left, right) ->\n      case eval(left), eval(right) {\n        Error(message), _ -> Error(message)\n        _, Error(message) -> Error(message)\n        Ok(a), Ok(b) ->\n          case op, b {\n            Add, _ -> Ok(a + b)\n            Sub, _ -> Ok(a - b)\n            Mul, _ -> Ok(a * b)\n            Div, 0 -> Error(\"divide by zero\")\n            Div, _ -> Ok(a / b)\n          }\n      }\n  }\n}",
   "hints": [
    "Every branch must return a Result, so a number n becomes Ok(n).",
    "You can match two values at once: case eval(left), eval(right) { ... } with patterns such as Error(message), _.",
    "When both sides are Ok, look at the operator. Division needs one more check: is the right side 0?"
   ],
   "explain": "Errors are ordinary values here. Each step checks the Results of the smaller steps and passes an Error along, which is what an exception does for you in Python."
  }
 ],
 "browsers": [
  {
   "id": "px_br_tag",
   "title": "Count a tag",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "count_tag(sf_page(), \"button\")",
      "2"
     ],
     [
      "count_tag(sf_page(), \"div\")",
      "1"
     ],
     [
      "count_tag(sf_page(), \"img\")",
      "0"
     ],
     [
      "count_tag(Text(\"button\"), \"button\")",
      "0"
     ],
     [
      "count_tag(Element(\"p\", \"\", [Element(\"p\", \"\", [])]), \"p\")",
      "2"
     ]
    ],
    "setup": "fn sf_page() -> Node {\n  Element(\"div\", \"card\", [\n    Element(\"p\", \"\", [Text(\"Tasks left: 3\")]),\n    Element(\"button\", \"primary\", [Text(\"Add task\")]),\n    Element(\"button\", \"primary\", [Text(\"Clear\")]),\n  ])\n}\n",
    "show": 3
   },
   "desc": "A page is a tree of nodes, using the Node type in the starter code. Write count_tag(n: Node, tag: String) -> Int, the number of elements anywhere in the tree with the given tag. In the examples, sf_page() is the sample page shown under the problem: a div holding a paragraph and two buttons.",
   "starter": "import gleam/int\nimport gleam/list\n\ntype Node {\n  Text(String)\n  Element(tag: String, class: String, children: List(Node))\n}\n\nfn count_tag(n: Node, tag: String) -> Int {\n  // your code here\n}\n",
   "solution": "import gleam/int\nimport gleam/list\n\ntype Node {\n  Text(String)\n  Element(tag: String, class: String, children: List(Node))\n}\n\nfn count_tag(n: Node, tag: String) -> Int {\n  case n {\n    Text(_) -> 0\n    Element(t, _, children) -> {\n      let below = int.sum(list.map(children, fn(child) { count_tag(child, tag) }))\n      case t == tag {\n        True -> 1 + below\n        False -> below\n      }\n    }\n  }\n}",
   "hints": [
    "A Text node is not an element, so it counts 0.",
    "For an element, count the matches among its children with list.map and int.sum.",
    "list.map needs a function of one argument: fn(child) { count_tag(child, tag) }. Add 1 if this element's own tag matches."
   ],
   "explain": "Tree recursion over the page: the count for an element is the count for its children, plus one if it matches itself."
  },
  {
   "id": "px_br_depth",
   "title": "How deeply nested?",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "depth(sf_page())",
      "2"
     ],
     [
      "depth(Text(\"x\"))",
      "0"
     ],
     [
      "depth(Element(\"br\", \"\", []))",
      "1"
     ],
     [
      "depth(Element(\"a\", \"\", [Element(\"b\", \"\", [Element(\"c\", \"\", [Text(\"hi\")])]), Text(\"z\")]))",
      "3"
     ]
    ],
    "setup": "fn sf_page() -> Node {\n  Element(\"div\", \"card\", [\n    Element(\"p\", \"\", [Text(\"Tasks left: 3\")]),\n    Element(\"button\", \"primary\", [Text(\"Add task\")]),\n    Element(\"button\", \"primary\", [Text(\"Clear\")]),\n  ])\n}\n",
    "show": 3
   },
   "desc": "Using the same Node type, write depth(n: Node) -> Int. A Text node has depth 0. An element with no children has depth 1. Any other element has depth 1 more than its deepest child. You may use list.map and list.fold, or write a helper that finds the largest Int in a list.",
   "starter": "import gleam/int\nimport gleam/list\n\ntype Node {\n  Text(String)\n  Element(tag: String, class: String, children: List(Node))\n}\n\nfn depth(n: Node) -> Int {\n  // your code here\n}\n",
   "solution": "import gleam/int\nimport gleam/list\n\ntype Node {\n  Text(String)\n  Element(tag: String, class: String, children: List(Node))\n}\n\nfn depth(n: Node) -> Int {\n  case n {\n    Text(_) -> 0\n    Element(_, _, children) -> 1 + list.fold(list.map(children, depth), 0, int.max)\n  }\n}",
   "hints": [
    "A Text node is the base case, with depth 0.",
    "list.map(children, depth) gives the depth of every child.",
    "list.fold(depths, 0, int.max) finds the largest, and gives 0 when there are no children. Add 1 for the element itself."
   ],
   "explain": "The height of a tree, written for the page: 1 plus the largest answer among the children. Folding with int.max from 0 handles an element with no children."
  },
  {
   "id": "px_br_has",
   "title": "Is this text on the page?",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "has_text(sf_page(), \"Clear\")",
      "True"
     ],
     [
      "has_text(sf_page(), \"Delete\")",
      "False"
     ],
     [
      "has_text(Text(\"a\"), \"a\")",
      "True"
     ],
     [
      "has_text(Element(\"p\", \"a\", []), \"a\")",
      "False"
     ],
     [
      "has_text(sf_page(), \"Tasks left: 3\")",
      "True"
     ]
    ],
    "setup": "fn sf_page() -> Node {\n  Element(\"div\", \"card\", [\n    Element(\"p\", \"\", [Text(\"Tasks left: 3\")]),\n    Element(\"button\", \"primary\", [Text(\"Add task\")]),\n    Element(\"button\", \"primary\", [Text(\"Clear\")]),\n  ])\n}\n",
    "show": 3
   },
   "desc": "Using the same Node type, write has_text(n: Node, s: String) -> Bool, which is True when some Text node anywhere in the tree holds exactly the string s. You may use list.any, which takes a list and a function and is True when the function is True for at least one item.",
   "starter": "import gleam/list\n\ntype Node {\n  Text(String)\n  Element(tag: String, class: String, children: List(Node))\n}\n\nfn has_text(n: Node, s: String) -> Bool {\n  // your code here\n}\n",
   "solution": "import gleam/list\n\ntype Node {\n  Text(String)\n  Element(tag: String, class: String, children: List(Node))\n}\n\nfn has_text(n: Node, s: String) -> Bool {\n  case n {\n    Text(t) -> t == s\n    Element(_, _, children) -> list.any(children, fn(child) { has_text(child, s) })\n  }\n}",
   "hints": [
    "For a Text node, compare its string with s.",
    "An element has the text if any of its children has it.",
    "list.any(children, fn(child) { has_text(child, s) })"
   ],
   "explain": "A search through a tree: a leaf answers for itself, and an element asks whether any child says yes."
  }
 ],
 "applications": [
  {
   "id": "px_app_lamp",
   "title": "A lamp switch",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "update(False, Toggled)",
      "True"
     ],
     [
      "update(True, Toggled)",
      "False"
     ],
     [
      "update(True, TurnedOff)",
      "False"
     ],
     [
      "update(False, TurnedOff)",
      "False"
     ],
     [
      "update(update(False, Toggled), Toggled)",
      "False"
     ]
    ],
    "show": 3
   },
   "desc": "An app controls a lamp. Its model is a Bool that is True when the lamp is on. Define a Msg type with two variants, Toggled and TurnedOff, and write update(on: Bool, msg: Msg) -> Bool. Toggled flips the lamp, and TurnedOff makes it off whatever it was.",
   "starter": "type Msg {\n  // the two variants go here\n}\n\nfn update(on: Bool, msg: Msg) -> Bool {\n  // your code here\n}\n",
   "solution": "type Msg {\n  Toggled\n  TurnedOff\n}\n\nfn update(on: Bool, msg: Msg) -> Bool {\n  case msg {\n    Toggled -> !on\n    TurnedOff -> False\n  }\n}",
   "hints": [
    "The variants have no fields: write just their names, one per line.",
    "In update, use case msg with one branch per message.",
    "The opposite of a Bool is written with an exclamation mark: !on."
   ],
   "explain": "update takes the current model and a message and returns the next model. It never changes anything: it returns a new value."
  },
  {
   "id": "px_app_stepper",
   "title": "A counter with a step size",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "update(Model(10, 5), Stepped).count",
      "15"
     ],
     [
      "update(Model(10, 5), StepChanged(2)).step",
      "2"
     ],
     [
      "update(Model(10, 5), StepChanged(2)).count",
      "10"
     ],
     [
      "update(Model(10, 5), Reset).count",
      "0"
     ],
     [
      "update(Model(10, 5), Reset).step",
      "5"
     ],
     [
      "update(update(Model(0, 1), StepChanged(4)), Stepped).count",
      "4"
     ]
    ],
    "show": 3
   },
   "desc": "An app has the model and messages given in the starter code. The model holds a count and a step. Write update. Stepped adds the step to the count. StepChanged(n) sets the step to n and keeps the count. Reset sets the count to 0 and keeps the step.",
   "starter": "type Model {\n  Model(count: Int, step: Int)\n}\n\ntype Msg {\n  Stepped\n  StepChanged(Int)\n  Reset\n}\n\nfn update(model: Model, msg: Msg) -> Model {\n  // your code here\n}\n",
   "solution": "type Model {\n  Model(count: Int, step: Int)\n}\n\ntype Msg {\n  Stepped\n  StepChanged(Int)\n  Reset\n}\n\nfn update(model: Model, msg: Msg) -> Model {\n  case msg {\n    Stepped -> Model(..model, count: model.count + model.step)\n    StepChanged(n) -> Model(..model, step: n)\n    Reset -> Model(..model, count: 0)\n  }\n}",
   "hints": [
    "Use case msg with a branch for each of the three messages.",
    "model.count and model.step read the fields.",
    "Model(..model, count: 0) makes a new model that copies the old one and changes one field."
   ],
   "explain": "A model with several fields is updated by building a new record. The ..model syntax copies every field you do not name."
  },
  {
   "id": "px_app_view",
   "title": "Show the model",
   "source": "Original question",
   "lang": "Gleam",
   "gleam": {
    "tests": [
     [
      "view(0)",
      "\"No items\""
     ],
     [
      "view(1)",
      "\"1 item\""
     ],
     [
      "view(7)",
      "\"7 items\""
     ],
     [
      "view(120)",
      "\"120 items\""
     ]
    ],
    "show": 3
   },
   "desc": "The view of an app turns the model into what the user sees. Here the view is just a String. Write view(count: Int) -> String. It returns \"No items\" when the count is 0, \"1 item\" when it is 1, and otherwise the number followed by \" items\", such as \"7 items\". Use int.to_string, and <> to join strings.",
   "starter": "import gleam/int\n\nfn view(count: Int) -> String {\n  // your code here\n}\n",
   "solution": "import gleam/int\n\nfn view(count: Int) -> String {\n  case count {\n    0 -> \"No items\"\n    1 -> \"1 item\"\n    _ -> int.to_string(count) <> \" items\"\n  }\n}",
   "hints": [
    "Use case count with patterns 0, 1 and an underscore for everything else.",
    "int.to_string(count) turns the number into a String.",
    "Strings are joined with <>, not +."
   ],
   "explain": "The view is a pure function of the model: the same model always gives the same output. That is what makes an app built this way easy to test."
  }
 ],
 "sql": [
  {
   "id": "px_sql_easy",
   "title": "Short and flat",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query on the trails table with two columns, name and miles, with one row for each trail that is at most 3 miles long and climbs less than 300 feet, ordered by name from A to Z.",
   "starter": "SELECT ______\n  FROM trails\n  WHERE ______\n  ORDER BY ______;\n",
   "solution": "SELECT name, miles\n  FROM trails\n  WHERE miles <= 3 AND climb < 300\n  ORDER BY name;",
   "hints": [
    "Two conditions are joined with AND.",
    "At most 3 is miles <= 3. Less than 300 is climb < 300.",
    "ORDER BY name sorts text from A to Z."
   ],
   "explain": "WHERE can combine conditions with AND and OR. A column used in WHERE, such as climb, does not have to appear in SELECT.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": true,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "px_sql_rate",
   "title": "Feet per mile",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query with two columns, name and rate, for every trail that is at least 4 miles long. The rate is the climb divided by the miles (these are whole numbers, so SQL keeps only the whole part). Order the rows from the highest rate to the lowest.",
   "starter": "SELECT name, ______ AS rate\n  FROM trails\n  WHERE ______\n  ORDER BY ______;\n",
   "solution": "SELECT name, climb / miles AS rate\n  FROM trails\n  WHERE miles >= 4\n  ORDER BY rate DESC;",
   "hints": [
    "A column of the result can be an expression: climb / miles.",
    "AS rate gives that column its name.",
    "You can order by the new name: ORDER BY rate DESC."
   ],
   "explain": "SELECT can compute new columns from old ones, and AS names them. The new name can be used in ORDER BY.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": true,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "px_sql_hours",
   "title": "The long hikes",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query on the hikes table with three columns, hiker, trail and hours, for every hike that took at least 120 minutes. The hours column is the minutes divided by 60 (whole part only). Order the rows from the longest hike in minutes to the shortest.",
   "starter": "SELECT ______\n  FROM hikes\n  WHERE ______\n  ORDER BY ______;\n",
   "solution": "SELECT hiker, trail, minutes / 60 AS hours\n  FROM hikes\n  WHERE minutes >= 120\n  ORDER BY minutes DESC;",
   "hints": [
    "The third column is minutes / 60 AS hours.",
    "The condition is minutes >= 120.",
    "Order by minutes, not hours, so that two hikes with the same number of whole hours are still in the right order."
   ],
   "explain": "You may order by a column that is not in the result. Here the order uses the exact minutes while the result shows whole hours.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": true,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  }
 ],
 "tables": [
  {
   "id": "px_tb_hike_miles",
   "title": "How far each hike was",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query with two columns, hiker and miles, with one row for every hike in the hikes table, giving who hiked and the length of the trail. The lengths are in the trails table.",
   "starter": "SELECT ______\n  FROM hikes JOIN trails\n  ON ______;\n",
   "solution": "SELECT hiker, miles\n  FROM hikes JOIN trails\n  ON hikes.trail = trails.name;",
   "hints": [
    "The two tables are connected by the trail's name.",
    "In hikes that column is called trail, and in trails it is called name.",
    "ON hikes.trail = trails.name"
   ],
   "explain": "A join condition says which column of one table matches which column of the other. The matching columns do not need to have the same name.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": false,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "px_tb_free",
   "title": "Free trails",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query with two columns, name and region, for every trail in a park whose fee is 0. The fee and the region are in the parks table.",
   "starter": "SELECT ______\n  FROM trails JOIN parks\n  ON ______\n  WHERE ______;\n",
   "solution": "SELECT name, region\n  FROM trails JOIN parks\n  ON trails.park = parks.park\n  WHERE fee = 0;",
   "hints": [
    "Both tables have a column called park. Say which one you mean with the table name and a dot.",
    "ON trails.park = parks.park matches each trail with its park.",
    "Then filter with WHERE fee = 0."
   ],
   "explain": "ON matches the rows of the two tables and WHERE filters the matched rows. A column name that is in both tables has to be written with its table.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": false,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "px_tb_same_park",
   "title": "Two trails, one park",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query with three columns, first, second and park. Each row names two different trails that are in the same park, and that park. List each pair once, with the name that comes first in the alphabet in the first column.",
   "starter": "SELECT a.name AS first, ______\n  FROM trails AS a JOIN trails AS b\n  ON ______\n  WHERE ______;\n",
   "solution": "SELECT a.name AS first, b.name AS second, a.park AS park\n  FROM trails AS a JOIN trails AS b\n  ON a.park = b.park\n  WHERE a.name < b.name;",
   "hints": [
    "Join trails with itself, with the two copies named a and b.",
    "The rows match when a.park = b.park.",
    "a.name < b.name removes a trail paired with itself and keeps each pair once, in alphabetical order."
   ],
   "explain": "A table joined with itself needs two names. The < comparison is the standard way to keep each unordered pair once.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": false,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  }
 ],
 "aggregation": [
  {
   "id": "px_ag_hiker",
   "title": "Each hiker's totals",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query with three columns, hiker, hikes and minutes, with one row per hiker: the number of hikes they have done and the total minutes they spent.",
   "starter": "SELECT hiker, ______ AS hikes, ______ AS minutes\n  FROM hikes\n  GROUP BY ______;\n",
   "solution": "SELECT hiker, COUNT(*) AS hikes, SUM(minutes) AS minutes\n  FROM hikes\n  GROUP BY hiker;",
   "hints": [
    "One row per hiker means GROUP BY hiker.",
    "COUNT(*) counts the rows in each group.",
    "SUM(minutes) adds up the minutes in each group."
   ],
   "explain": "GROUP BY makes one row per group, and each aggregate function is computed inside the group. One query can use several aggregates.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": false,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "px_ag_region",
   "title": "Miles by region",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query with two columns, region and miles, giving for each region the total miles of all the trails in its parks. The region of a park is in the parks table.",
   "starter": "SELECT region, ______ AS miles\n  FROM trails JOIN parks\n  ON ______\n  GROUP BY ______;\n",
   "solution": "SELECT region, SUM(miles) AS miles\n  FROM trails JOIN parks\n  ON trails.park = parks.park\n  GROUP BY region;",
   "hints": [
    "Join the tables first, so that each trail row also has its region.",
    "Then group the joined rows by region.",
    "SUM(miles) adds the miles of the trails in each region."
   ],
   "explain": "Join first, then group. The groups are made from the joined rows, so you can group by a column of one table and add up a column of the other.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": false,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "px_ag_steep_parks",
   "title": "Parks that are steep on average",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write a query with two columns, park and highest. Include only the parks whose trails climb more than 500 feet on average. The highest column is the biggest climb of any trail in that park.",
   "starter": "SELECT park, ______ AS highest\n  FROM trails\n  GROUP BY ______\n  HAVING ______;\n",
   "solution": "SELECT park, MAX(climb) AS highest\n  FROM trails\n  GROUP BY park\n  HAVING AVG(climb) > 500;",
   "hints": [
    "Group the trails by park.",
    "A condition about a whole group goes in HAVING, not WHERE.",
    "HAVING AVG(climb) > 500 keeps the steep parks, and MAX(climb) is the column to show."
   ],
   "explain": "HAVING filters groups, and it may use an aggregate that is not in SELECT. WHERE cannot do this, because it runs before the groups exist.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": false,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ]
   }
  }
 ],
 "databases": [
  {
   "id": "px_db_log",
   "title": "Log two hikes",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Add two rows to the hikes table with one INSERT statement: Ana hiked Ocean View in 180 minutes, and Ben hiked Jewel Lake in 30 minutes. The checker then lists every hike.",
   "starter": "INSERT INTO hikes VALUES\n  ______;\n",
   "solution": "INSERT INTO hikes VALUES\n  ('Ana', 'Ocean View', 180),\n  ('Ben', 'Jewel Lake', 30);",
   "hints": [
    "The columns of hikes are hiker, trail, minutes, in that order.",
    "Each row goes in its own parentheses, with text in single quotes.",
    "Separate the two rows with a comma."
   ],
   "explain": "INSERT INTO adds rows, one per pair of parentheses, with the values in the order of the table's columns.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": true,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ],
    "check": "SELECT hiker, trail, minutes FROM hikes ORDER BY hiker, trail, minutes;"
   }
  },
  {
   "id": "px_db_fee",
   "title": "Raise the Marin fees",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Every park in the region Marin raises its fee by 5. Write one UPDATE statement that makes this change to the parks table and leaves the other parks alone. The checker then lists each park and its fee.",
   "starter": "UPDATE parks\n  SET ______\n  WHERE ______;\n",
   "solution": "UPDATE parks\n  SET fee = fee + 5\n  WHERE region = 'Marin';",
   "hints": [
    "SET fee = fee + 5 uses the old fee to make the new one.",
    "Only Marin changes, so add a WHERE.",
    "WHERE region = 'Marin'"
   ],
   "explain": "UPDATE changes only the rows that match its WHERE. The right side of SET may use the row's current values.",
   "sql": {
    "setup": "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 0),\n  ('Muir Woods', 'Marin', 15),\n  ('Point Reyes', 'Marin', 0),\n  ('Big Basin', 'South Bay', 10);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Ana', 'Seaview', 120),\n  ('Ana', 'Jewel Lake', 25),\n  ('Ana', 'Tomales Point', 300),\n  ('Ben', 'Seaview', 100),\n  ('Ben', 'Redwood Loop', 50),\n  ('Ben', 'Sunset Falls', 330),\n  ('Cy', 'Ocean View', 170),\n  ('Cy', 'Seaview', 110),\n  ('Cy', 'Chimney Rock', 45);\n",
    "hidden": [
     "CREATE TABLE parks(park, region, fee);\nINSERT INTO parks VALUES\n  ('Tilden', 'East Bay', 5),\n  ('Sibley', 'East Bay', 0),\n  ('Mount Tam', 'Marin', 8),\n  ('Castle Rock', 'South Bay', 0),\n  ('Butano', 'Coast', 12);\n\nCREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n\nCREATE TABLE hikes(hiker, trail, minutes);\nINSERT INTO hikes VALUES\n  ('Dee', 'Nimitz Way', 200),\n  ('Dee', 'Round Top', 80),\n  ('Eli', 'Nimitz Way', 190),\n  ('Eli', 'Steep Ravine', 210),\n  ('Eli', 'East Peak', 140),\n  ('Fay', 'Ano Nuevo', 400),\n  ('Fay', 'Lake Loop', 45),\n  ('Gus', 'Steep Ravine', 230),\n  ('Gus', 'Goat Rock', 160),\n  ('Dee', 'Goat Rock', 150),\n  ('Fay', 'Nimitz Way', 215);\n"
    ],
    "ordered": true,
    "tables": [
     {
      "name": "trails",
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
     },
     {
      "name": "parks",
      "cols": [
       "park",
       "region",
       "fee"
      ],
      "rows": [
       [
        "Tilden",
        "East Bay",
        0
       ],
       [
        "Muir Woods",
        "Marin",
        15
       ],
       [
        "Point Reyes",
        "Marin",
        0
       ],
       [
        "Big Basin",
        "South Bay",
        10
       ]
      ]
     },
     {
      "name": "hikes",
      "cols": [
       "hiker",
       "trail",
       "minutes"
      ],
      "rows": [
       [
        "Ana",
        "Seaview",
        120
       ],
       [
        "Ana",
        "Jewel Lake",
        25
       ],
       [
        "Ana",
        "Tomales Point",
        300
       ],
       [
        "Ben",
        "Seaview",
        100
       ],
       [
        "Ben",
        "Redwood Loop",
        50
       ],
       [
        "Ben",
        "Sunset Falls",
        330
       ],
       [
        "Cy",
        "Ocean View",
        170
       ],
       [
        "Cy",
        "Seaview",
        110
       ],
       [
        "Cy",
        "Chimney Rock",
        45
       ]
      ]
     }
    ],
    "check": "SELECT park, fee FROM parks ORDER BY park;"
   }
  }
 ],
 "search": [
  {
   "id": "px_se_count",
   "title": "Count the files",
   "source": "Original question",
   "desc": "A file system is a dictionary. A value that is a dictionary is a folder, and any other value is a file. Return the total number of files, at every level.",
   "starter": "def count_files(fs):\n    \"\"\"Return the number of files in the nested dictionary fs.\n    >>> fs = {'docs': {'a.txt': 1, 'notes': {'b.txt': 1}}, 'c.py': 1}\n    >>> count_files(fs)\n    3\n    >>> count_files({})\n    0\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_files(fs):\n    total = 0\n    for name in fs:\n        if isinstance(fs[name], dict):\n            total = total + count_files(fs[name])\n        else:\n            total = total + 1\n    return total",
   "tests": "fs = {'docs': {'a.txt': 1, 'notes': {'b.txt': 1}}, 'c.py': 1}\nassert count_files(fs) == 3\nassert count_files({}) == 0\nassert count_files({'empty': {}}) == 0\nassert count_files({'a': 1, 'b': 2, 'c': {'d': {'e': {'f': 0}}}}) == 3",
   "hints": [
    "Loop over the names in the dictionary.",
    "isinstance(fs[name], dict) tells you whether a name is a folder.",
    "A folder contributes the count of files inside it. A file contributes 1."
   ],
   "explain": "Tree recursion over a dictionary: a file is a leaf and a folder is a subtree."
  },
  {
   "id": "px_se_all_words",
   "title": "Pages with every word",
   "source": "Original question",
   "desc": "index maps each word to the list of pages that contain it. Return a sorted list of the pages that contain every word in the list words. A word that is not in the index is on no page. Assume words has at least one word.",
   "starter": "def pages_with_all(index, words):\n    \"\"\"Return the sorted pages that contain every one of the words.\n    >>> index = {'red': ['p1', 'p2'], 'blue': ['p2', 'p3'], 'green': ['p2']}\n    >>> pages_with_all(index, ['red', 'blue'])\n    ['p2']\n    >>> pages_with_all(index, ['red'])\n    ['p1', 'p2']\n    >>> pages_with_all(index, ['red', 'pink'])\n    []\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def pages_with_all(index, words):\n    result = index.get(words[0], [])\n    for word in words[1:]:\n        result = [p for p in result if p in index.get(word, [])]\n    return sorted(result)",
   "tests": "index = {'red': ['p1', 'p2'], 'blue': ['p2', 'p3'], 'green': ['p2']}\nassert pages_with_all(index, ['red', 'blue']) == ['p2']\nassert pages_with_all(index, ['red']) == ['p1', 'p2']\nassert pages_with_all(index, ['red', 'pink']) == []\nassert pages_with_all(index, ['blue', 'green', 'red']) == ['p2']\nassert pages_with_all({'a': ['z', 'y']}, ['a']) == ['y', 'z']",
   "hints": [
    "Start with the pages of the first word. Use index.get(word, []) so a missing word gives an empty list.",
    "For each later word, keep only the pages that are also in that word's list.",
    "Sort the result before returning it."
   ],
   "explain": "A search for several words is an intersection of the lists in the index. Starting from one list and filtering it by the others is the simplest way to compute it."
  }
 ],
 "conclusion": [
  {
   "id": "px_co_glue",
   "title": "Glue it to itself",
   "source": "Original question",
   "desc": "h(x, y) joins the digits of x and y, so h(5, 5) is 55. Starting from 5, apply h to the current number and itself n times, and return the result. With n = 0 the result is 5.",
   "starter": "def glue(n):\n    \"\"\"Return the result of applying x -> h(x, x) to 5, n times.\n    >>> glue(0)\n    5\n    >>> glue(1)\n    55\n    >>> glue(2)\n    5555\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def glue(n):\n    x = 5\n    while n > 0:\n        x = int(str(x) + str(x))\n        n = n - 1\n    return x",
   "tests": "assert glue(0) == 5\nassert glue(1) == 55\nassert glue(2) == 5555\nassert glue(3) == 55555555\nassert len(str(glue(5))) == 32",
   "hints": [
    "h(x, x) is int(str(x) + str(x)).",
    "Start with x = 5 and repeat n times.",
    "Each time, replace x with h(x, x)."
   ],
   "explain": "str turns a number into its digits and + joins two strings, so int(str(x) + str(x)) writes x twice in a row."
  },
  {
   "id": "px_co_reach",
   "title": "Can you reach it?",
   "source": "Original question",
   "desc": "f adds 1 to a number and g doubles it and subtracts 1. Return True if target can be produced from the number start by applying f or g exactly n times in some order, and False otherwise.",
   "starter": "def reachable(start, target, n):\n    \"\"\"Return whether target can be made from start with exactly n uses of f and g.\n    >>> reachable(5, 5, 0)\n    True\n    >>> reachable(5, 9, 1)\n    True\n    >>> reachable(5, 10, 2)\n    True\n    >>> reachable(5, 8, 2)\n    False\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def reachable(start, target, n):\n    if n == 0:\n        return start == target\n    return reachable(start + 1, target, n - 1) or reachable(2 * start - 1, target, n - 1)",
   "tests": "assert reachable(5, 5, 0) is True\nassert reachable(5, 9, 1) is True\nassert reachable(5, 10, 2) is True\nassert reachable(5, 8, 2) is False\nassert reachable(5, 6, 0) is False\nassert reachable(5, 17, 2) is True\nassert reachable(5, 7, 2) is True\nassert reachable(1, 1, 3) is True",
   "hints": [
    "With no steps left, the answer is whether start already equals target.",
    "Otherwise the first step is either f or g. Try both.",
    "After f the number is start + 1, and after g it is 2 * start - 1. Each leaves n - 1 steps."
   ],
   "explain": "Tree recursion over choices: each call tries both possible next steps and the answers are joined with or."
  }
 ],
 "ethics":[
  {
   "id": "px_eth_interlock",
   "title": "A safety interlock",
   "source": "Original question",
   "desc": "The Therac-25 let software fire the beam in a setting the old hardware would have blocked. Write the check in software. fire(mode, shield_in, dose) returns the string \"fired\" only when the settings are safe. The mode must be \"electron\" or \"xray\". In \"xray\" mode the shield must be in place. The dose must be greater than 0 and at most 200. Otherwise return a message that names the first problem found, checked in that order: \"unknown mode\", \"shield missing\", \"bad dose\".",
   "starter": "def fire(mode, shield_in, dose):\n    \"\"\"Return 'fired' when the settings are safe, or name the first problem.\n    >>> fire('electron', False, 150)\n    'fired'\n    >>> fire('xray', True, 200)\n    'fired'\n    >>> fire('xray', False, 150)\n    'shield missing'\n    >>> fire('laser', True, 150)\n    'unknown mode'\n    >>> fire('electron', True, 250)\n    'bad dose'\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def fire(mode, shield_in, dose):\n    if mode != 'electron' and mode != 'xray':\n        return 'unknown mode'\n    if mode == 'xray' and not shield_in:\n        return 'shield missing'\n    if dose <= 0 or dose > 200:\n        return 'bad dose'\n    return 'fired'",
   "tests": "assert fire('electron', False, 150) == 'fired'\nassert fire('xray', True, 200) == 'fired'\nassert fire('xray', False, 150) == 'shield missing'\nassert fire('laser', True, 150) == 'unknown mode'\nassert fire('electron', True, 250) == 'bad dose'\nassert fire('electron', False, 0) == 'bad dose'\nassert fire('xray', False, -5) == 'shield missing'\nassert fire('laser', False, 999) == 'unknown mode'\nassert fire('xray', True, 1) == 'fired'",
   "hints": [
    "Check for each problem in the order given, and return as soon as you find one.",
    "The shield only matters in 'xray' mode.",
    "The last line, reached only when nothing was wrong, is return 'fired'."
   ],
   "explain": "Every unsafe case returns early with its own message, so the beam fires only on the last line. That is two of the lecture's practices at once: safety is built into the code path, and the error tells the operator what is wrong."
  },
  {
   "id": "px_eth_private",
   "title": "Private by default",
   "source": "Original question",
   "desc": "Google Buzz made each user's most-emailed contacts public unless they turned it off. Write the opposite default. A user is a dictionary with a \"contacts\" list and maybe a \"share\" key. shown(user) returns the contacts list only when \"share\" is present and is exactly True. In every other case, including when the key is missing, it returns an empty list.",
   "starter": "def shown(user):\n    \"\"\"Return the user's contacts only if they chose to share them.\n    >>> shown({'contacts': ['ana', 'ben'], 'share': True})\n    ['ana', 'ben']\n    >>> shown({'contacts': ['ana', 'ben'], 'share': False})\n    []\n    >>> shown({'contacts': ['ana', 'ben']})\n    []\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def shown(user):\n    if user.get('share') is True:\n        return user['contacts']\n    return []",
   "tests": "assert shown({'contacts': ['ana', 'ben'], 'share': True}) == ['ana', 'ben']\nassert shown({'contacts': ['ana', 'ben'], 'share': False}) == []\nassert shown({'contacts': ['ana', 'ben']}) == []\nassert shown({'contacts': ['cy'], 'share': 'no'}) == []\nassert shown({'contacts': ['cy'], 'share': None}) == []\nassert shown({'contacts': [], 'share': True}) == []",
   "hints": [
    "user['share'] raises an error when the key is missing. user.get('share') returns None instead.",
    "Only the value True counts as a yes. A string such as 'no' is truthy, so test with is True.",
    "Return [] in every other case."
   ],
   "explain": "The safe answer is the one you get when nothing was chosen. A missing key, False, None and an unexpected value all fall through to the empty list, so sharing happens only after a clear yes."
  },
  {
   "id": "px_eth_parse",
   "title": "Unexpected input",
   "source": "Original question",
   "desc": "The lecture's advice is to test unexpected uses, not only expected ones. An operator types a dose as text. parse_dose(text) returns the dose as an integer when the text is a whole number from 1 to 200, with spaces around it allowed. For anything else (an empty string, letters, a decimal point, a minus sign, a number out of range) it returns None. It must never raise an error.",
   "starter": "def parse_dose(text):\n    \"\"\"Return the dose typed in text as an int, or None if it is not a\n    whole number from 1 to 200.\n    >>> parse_dose('150')\n    150\n    >>> parse_dose('  20 ')\n    20\n    >>> print(parse_dose('abc'))\n    None\n    >>> print(parse_dose('250'))\n    None\n    >>> print(parse_dose(''))\n    None\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def parse_dose(text):\n    text = text.strip()\n    if not text.isdigit():\n        return None\n    dose = int(text)\n    if dose < 1 or dose > 200:\n        return None\n    return dose",
   "tests": "assert parse_dose('150') == 150\nassert parse_dose('  20 ') == 20\nassert parse_dose('abc') is None\nassert parse_dose('250') is None\nassert parse_dose('') is None\nassert parse_dose('   ') is None\nassert parse_dose('-5') is None\nassert parse_dose('1.5') is None\nassert parse_dose('0') is None\nassert parse_dose('200') == 200\nassert parse_dose('1') == 1\nassert parse_dose('12a') is None",
   "hints": [
    "text.strip() removes the spaces at both ends.",
    "text.isdigit() is True only when the text is not empty and every character is a digit, so it rejects '', '-5' and '1.5'.",
    "Only call int(text) after that check passes, then test the range."
   ],
   "explain": "Checking before converting means int() is never given text it cannot handle. Most of the hidden tests are the unexpected cases: blank, negative, decimal, zero and mixed text."
  }
 ]
};
  Object.keys(EXTRA).forEach(function (id) { if (window.LESSONS[id]) window.LESSONS[id].practice = EXTRA[id]; });
})();
