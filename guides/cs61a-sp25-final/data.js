// Spring 2025 CS 61A final, worked one step at a time.
// oos: true marks a part that staff listed as out of scope for Fall 2026.
window.PF = [
{ n: 1, title: "What Would Python Display?", pts: 5, topic: "Lazy map, nested comprehensions, recursive generators",
  code: `nest = [[[x, y] for x in range(y, 3)] for y in range(1, 3)]

def dip(s):
    if s:
        for x in dip(s[1:]):
            yield x + 1
        yield s[0]`,
  parts: [
  { label: "a", pts: 1, ask: "next(map(lambda x: 6 // (x - 2), range(5)))",
    steps: [
      "<code>map</code> is lazy, and <code>next</code> asks for only one value. So the lambda runs once, on the first item of <code>range(5)</code>, which is 0.",
      "<code>6 // (0 - 2)</code> is <code>6 // -2</code>, which is -3.",
      "At <code>x = 2</code> this would divide by zero, but that item is never requested, so there is no error."
    ], answer: "-3",
    trap: "Answering ERROR because of the division by zero at x = 2. Only the first value is ever computed." },
  { label: "b", pts: 2, ask: "nest[1]",
    steps: [
      "Read a nested comprehension from the outside in. The outer part is <code>for y in range(1, 3)</code>, so there are two inner lists: one for <code>y = 1</code> and one for <code>y = 2</code>. <code>nest[1]</code> is the second, where <code>y = 2</code>.",
      "For <code>y = 2</code> the inner list is <code>[[x, 2] for x in range(2, 3)]</code>. <code>range(2, 3)</code> holds only 2.",
      "So the inner list has one item, <code>[2, 2]</code>. Keep both pairs of brackets: it is a list containing one list."
    ], answer: "[[2, 2]]" },
  { label: "c", pts: 2, ask: "list(dip([3, 4, 5]))",
    steps: [
      "Work from the smallest case up. <code>dip([])</code> yields nothing, because <code>if s</code> is false.",
      "<code>dip([5])</code>: the loop over <code>dip([])</code> does nothing, then it yields <code>s[0]</code>. Yields: 5.",
      "<code>dip([4, 5])</code>: for each value of <code>dip([5])</code> yield it plus 1, giving 6. Then yield its own first element, 4. Yields: 6, 4.",
      "<code>dip([3, 4, 5])</code>: each value of <code>dip([4, 5])</code> plus 1 gives 7, 5. Then its own first element, 3."
    ], answer: "[7, 5, 3]" }
  ],
  takeaway: "For a recursive generator, write out what the smallest call yields, then build each larger call from the one below it. Do not try to trace it top down." },

{ n: 2, title: "Square Bears on Stairs", pts: 7, topic: "Environment diagram, aliasing, order of growth",
  code: ` 1: stairs = [2, [3, [4, 5]]]
 2: squares = [[9], [16], [25]]
 3: where = lambda i: squares[i]
 4:
 5: def bears(squares):
 6:     stairs[1].append(squares[1].pop())
 7:     squares[2] = 36
 8:     print(where(1))
 9:     print(stairs[1])
10:
11: bears(stairs[1] + squares[1])`,
  parts: [
  { label: "a", pts: 2, ask: "What does print(where(1)) display on line 8?",
    steps: [
      "There are two things named <code>squares</code>: the global list from line 2, and the parameter of <code>bears</code>.",
      "<code>where</code> was defined in the global frame, so its parent is global. When its body looks up <code>squares</code>, it finds the <b>global</b> one, no matter where it is called from.",
      "Did anything change the global <code>squares</code>? Line 11 used <code>squares[1]</code> inside a <code>+</code>, which only reads it. Lines 6 and 7 use the local <code>squares</code>. So global <code>squares[1]</code> is still <code>[16]</code>."
    ], answer: "[16]",
    trap: "Using the local squares inside where. A function looks names up in the frame where it was defined, not the frame that called it." },
  { label: "b", pts: 3, ask: "What does print(stairs[1]) display on line 9?",
    steps: [
      "Line 11 builds the argument: <code>stairs[1] + squares[1]</code> is <code>[3, [4, 5]] + [16]</code>. <code>+</code> makes a new list: 3, a pointer to the same inner <code>[4, 5]</code>, and 16. The local <code>squares</code> is this new list.",
      "Line 6, inner part first: local <code>squares[1]</code> is the shared <code>[4, 5]</code>. <code>.pop()</code> removes and returns 5, so that shared list is now <code>[4]</code>.",
      "Then <code>stairs[1].append(5)</code>. <code>stairs[1]</code> is the original <code>[3, [4, 5]]</code> list, whose inner list just became <code>[4]</code>. After the append it is <code>[3, [4], 5]</code>.",
      "Line 7 changes slot 2 of the local list only (16 becomes 36). <code>stairs[1]</code> is a different list, so it is unaffected."
    ], answer: "[3, [4], 5]" },
  { label: "c", pts: 1, oos: true, ask: "Order of growth of skipsum(s), which makes two recursive calls on s[2:] and s[3:]",
    steps: ["Each call makes two more calls, each on a list only 2 or 3 shorter. The number of calls roughly doubles every couple of elements, which is exponential."],
    answer: "exponential" },
  { label: "d", pts: 1, oos: true, ask: "Order of growth if skipsum were memoized",
    steps: ["With memoization each distinct argument is computed once. The arguments are the suffixes of <code>s</code>, and there are only about <code>len(s)</code> of them, so it is linear."],
    answer: "linear" }
  ],
  takeaway: "Draw one box per list and never redraw it. + and slicing make a new outer box that still points at the same inner boxes; pop and append change a box in place." },

{ n: 3, title: "Swap Meet", pts: 6, topic: "List comprehension over indexes",
  code: `def swap(s, t, u):
    """Return a new list like s but with the elements at positions t and u swapped.
    >>> swap(['p', 'q', 'r', 's'], 0, 2)
    ['r', 'q', 'p', 's']
    """
    def select(i):
        if ___a___:
            return ___b___
        else:
            return ___c___
    return [select(x) for x in ___d___]`,
  parts: [
  { label: "a to d", pts: 6, ask: "All four blanks",
    steps: [
      "Start at the bottom. The result has one element per position, and <code>select</code> takes an index <code>i</code>. So (d) loops over the indexes: <code>range(len(s))</code>. (<code>range(s)</code> is an error because <code>s</code> is a list.)",
      "<code>select(i)</code> returns the element that belongs at position <code>i</code>. For most positions that is just <code>s[i]</code>. That is (c).",
      "(a) The special positions are <code>t</code> and <code>u</code>: <code>i == t or i == u</code>, or equivalently <code>i in [t, u]</code>. Both boxes are correct. <code>i == t or u</code> is wrong: it means <code>(i == t) or u</code>, which is true whenever <code>u</code> is not 0.",
      "(b) At position <code>t</code> we need <code>s[u]</code>, and at <code>u</code> we need <code>s[t]</code>, in one expression. Use the hint: <code>t + u - i</code> is <code>u</code> when <code>i</code> is <code>t</code>, and <code>t</code> when <code>i</code> is <code>u</code>."
    ], answer: "(a) i == t or i == u   and   i in [t, u]\n(b) s[t + u - i]\n(c) s[i]\n(d) range(len(s))",
    trap: "Selecting i == t or u. Python does not read it as 'i equals t or u'." }
  ],
  takeaway: "When a blank must give one value in one case and another value in the other, look for arithmetic that flips between them, like t + u - i." },

{ n: 4, title: "Tree Spree", pts: 11, topic: "Tree recursion that builds a list; tree mutation",
  code: `def offspring(t, x):
    """List the labels of all nodes whose parents are labeled x."""
    result = []
    for b in t.branches:
        if ___a___:
            result.append(___b___)
        result.___c___
    return result

def graft(t, u, x):
    """Mutate Tree t so that the node rooted at label x is replaced by Tree u."""
    s = ___d___
    if x in s:
        ___e___
    else:
        for b in t.branches:
            ___f___`,
  parts: [
  { label: "a", pts: 5, ask: "offspring: blanks (a), (b), (c)",
    steps: [
      "We want children of nodes labeled <code>x</code>. Inside the loop, <code>t</code> is the parent and <code>b</code> is the child.",
      "(a) The test is on the parent: <code>t.label == x</code>. (<code>x</code> is a value, not a tree, so there is no <code>x.label</code>.)",
      "(b) When the parent matches, collect the child's label: <code>b.label</code>.",
      "(c) Matches can also be deeper, so add everything found in the branch. <code>offspring(b, x)</code> returns a list, and <code>extend</code> adds each of its items. <code>append</code> would add the whole list as one nested item.",
      "This line is not inside the <code>if</code>: we search every branch whether or not this node matched."
    ], answer: "(a) t.label == x\n(b) b.label\n(c) extend(offspring(b, x))" },
  { label: "b", pts: 6, oos: true, ask: "graft: blanks (d), (e), (f)",
    steps: [
      "To replace a node you must change its parent's <code>branches</code> list, so look one level down: (d) <code>s</code> is the list of labels of the children.",
      "(e) If <code>x</code> is one of the children, replace that slot. <code>s.index(x)</code> gives its position, and the children are in the same order: <code>t.branches[s.index(x)] = u</code>.",
      "(f) Otherwise keep looking in every branch: <code>graft(b, u, x)</code>. No <code>return</code>, since the function mutates and returns nothing. <code>b = u</code> would only re-point the loop variable."
    ], answer: "(d) [b.label for b in t.branches]\n(e) t.branches[s.index(x)] = u\n(f) graft(b, u, x)" }
  ],
  takeaway: "In a loop over t.branches you hold both a parent (t) and a child (b). Decide which one each test and each action is about." },

{ n: 5, title: "Row, Row, Row Your Boat", pts: 12, topic: "Classes, inheritance, super(), class attributes",
  code: `class Boat:
    def __init__(self, number):
        self.number = number
        self.where = {}       # A dict from Rowers to seat numbers
    def add(self, folks):
        for p in folks:
            if p.sit(___a___):
                ___b___       # Assign them the lowest available seat number

class Rower:
    def __init__(self, name):
        self.name = name
        self.boat = None
    def sit(self, boat):
        if self.boat is None:
            self.boat = boat
            return True
        print(self, 'already has a seat!')
    def __str__(self):
        return f'{self.name} in Boat {self.boat.number} Seat {___c___}'

class Captain(Rower):
    claimed = {}
    def sit(self, boat):
        if boat not in Captain.claimed:
            if ___d___:
                ___e___ # Claim the boat
                return True
        else:
            print(f"{self.name} won't sit. {___f___} is captain of Boat {boat.number}!")`,
  intro: "Rowers get the lowest free seat number in a boat. A Captain will not sit in a boat that another Captain has claimed.",
  parts: [
  { label: "a, b", pts: 4, ask: "Boat.add",
    steps: [
      "(a) <code>sit</code> takes a boat and stores it in <code>self.boat</code>. Inside a <code>Boat</code> method, the boat is <code>self</code>.",
      "(b) Seats are handed out 0, 1, 2, ... and <code>self.where</code> has one entry per seated rower. So the next free seat number is the number of entries so far: <code>len(self.where)</code>.",
      "Store it with the rower as the key: <code>self.where[p] = len(self.where)</code>. The right side is evaluated before the new key is added, so the first rower gets 0."
    ], answer: "(a) self\n(b) self.where[p] = len(self.where)" },
  { label: "c", pts: 3, oos: true, ask: "Rower.__str__: the seat number",
    steps: ["The seat numbers live in the boat's dictionary, keyed by rower. From the rower, go to its boat, then look itself up: <code>self.boat.where[self]</code>."],
    answer: "self.boat.where[self]" },
  { label: "d, e, f", pts: 5, ask: "Captain.sit",
    steps: [
      "The description says: after checking for another captain, do the normal rower check (already has a seat?). That check is exactly <code>Rower.sit</code>, so (d) calls the parent's method.",
      "Two correct ways to write that call: <code>super().sit(boat)</code>, where <code>self</code> is passed automatically, and <code>Rower.sit(self, boat)</code>, where calling through the class means you pass <code>self</code> yourself. The other options have the wrong number of arguments.",
      "(e) <code>claimed</code> is a dictionary and the code tests <code>boat not in Captain.claimed</code>, so boats are the keys. Blank (f) needs the captain's name back, so the value is the captain: <code>self.claimed[boat] = self</code>.",
      "This changes the shared class dictionary, because it adds a key to the existing object. <code>claimed[boat] = self</code> without <code>self.</code> is an error: there is no local name <code>claimed</code>.",
      "(f) Look up who claimed this boat and take their name: <code>self.claimed[boat].name</code>."
    ], answer: "(d) super().sit(boat)   and   Rower.sit(self, boat)\n(e) self.claimed[boat] = self\n(f) self.claimed[boat].name" }
  ],
  takeaway: "For 'select all' on method calls, count arguments: through an instance or super() the object is passed for you; through the class name you pass it yourself." },

{ n: 6, title: "Arithmetic", pts: 18, topic: "Tree recursion on strings, linked lists, generators",
  code: `def can_equal(digits, n):
    """Whether adding + and - symbols to digits can form an expression equal to n.
    >>> can_equal('45332', 14)   # 45-33+2
    True
    """
    if ___a___:
        return True
    for k in range(1, ___b___):
        if ___c___([can_equal(___d___, n - sign * ___e___) for sign in [1, -1]]):
            return True
    return ___f___

def join_link(s):
    if s is Link.empty:
        return ''
    return ___g___

def to_link(t):
    try:
        return ___h___
    except StopIteration:
        return Link.empty

def terms(digits, n):
    """Yield the numbers in an expression showing can_equal(digits, n).
    >>> list(terms('45332', 38))   # 4+5-3+32
    [4, 5, -3, 32]
    """
    digits = to_link(iter(digits))   # linked list of one-digit strings
    first = 0
    while digits:
        first = ___i___
        rest = ___j___
        if can_equal(rest, n - first):
            yield first
            first, n = 0, n - first
        elif can_equal(rest, n + first):
            ___k___
            first, n = 0, n + first
        digits = digits.rest`,
  parts: [
  { label: "a", pts: 8, ask: "can_equal: blanks (a) to (f)",
    steps: [
      "The recursive idea: choose the <b>first number</b> (the first <code>k</code> digits) and its sign, then ask whether the remaining digits can make up what is left of <code>n</code>.",
      "(a) Base case: success means all digits are used <b>and</b> nothing is left to make: <code>digits == '' and n == 0</code>. With <code>or</code>, leftover digits would wrongly count as success.",
      "(b) The first number can use 1 digit up to all of them. <code>range</code> excludes its end, so the end is <code>len(digits) + 1</code>.",
      "(e) The first number is the first <code>k</code> characters as an integer: <code>int(digits[:k])</code>. (d) The digits left over are <code>digits[k:]</code>.",
      "If the first number is added, the rest must total <code>n</code> minus it; if subtracted, <code>n</code> plus it. That is what <code>n - sign * ...</code> does for sign 1 and -1.",
      "(c) Either sign working is enough: <code>any</code>. (f) If no split works, return <code>False</code>."
    ], answer: "(a) digits == '' and n == 0\n(b) len(digits) + 1\n(c) any\n(d) digits[k:]\n(e) int(digits[:k])\n(f) False" },
  { label: "b", pts: 4, ask: "join_link and to_link: blanks (g), (h)",
    steps: [
      "(g) Standard linked list recursion: the first string, plus the join of the rest. <code>s.first + join_link(s.rest)</code>. The recursive call takes a linked list, so it gets <code>s.rest</code>, not <code>s.rest.first</code>.",
      "(h) <code>t</code> is an iterator, so <code>next(t)</code> gives the next value and moves it forward. Build <code>Link(next(t), to_link(t))</code>: the same iterator is passed on, already advanced.",
      "When the iterator runs out, <code>next(t)</code> raises <code>StopIteration</code>, and the <code>except</code> returns the empty list. That is the base case."
    ], answer: "(g) s.first + join_link(s.rest)\n(h) Link(next(t), to_link(t))",
    trap: "Link(next(t), to_link(next(t))) calls next twice per step and drops every other value." },
  { label: "c", pts: 6, ask: "terms: blanks (i), (j), (k)",
    steps: [
      "The loop walks through the digits one at a time. <code>first</code> is the number being built from the digits seen since the last yield.",
      "(i) Adding one more digit to a number: shift it left and add the digit. <code>first * 10 + int(digits.first)</code>. The elements are one-character strings, so convert with <code>int</code>.",
      "(j) <code>can_equal</code> takes a string, but the remaining digits are a linked list. Turn them back into a string: <code>join_link(digits.rest)</code>.",
      "First branch: if the rest can make <code>n - first</code>, then <code>first</code> is a positive term. Yield it and reduce <code>n</code>.",
      "(k) Second branch: the rest can make <code>n + first</code>, which means <code>first</code> is subtracted. So yield <code>-first</code>. If neither branch works, nothing is yielded and the next digit joins <code>first</code>."
    ], answer: "(i) first * 10 + int(digits.first)\n(j) join_link(digits.rest)\n(k) yield -first" }
  ],
  takeaway: "'Can these make n' problems follow one shape: take a first piece, subtract its effect from the target, and recurse on what is left. Success is when both the input and the target are used up." },

{ n: 7, title: "Finally Some Scheme", pts: 10, topic: "Scheme: out of scope for Fall 2026",
  code: `; Fall 2026 teaches Gleam in place of Scheme.`,
  intro: "Skip this whole question. For practice on the same ideas in Gleam, redo Question 6 of the practice final.",
  parts: [],
  takeaway: "The underlying skill still applies: recursion on a list with a base case for empty and a step on first and rest." },

{ n: 8, title: "WHERE Brainrot='Italian'", pts: 6, topic: "SQL joins, aggregation, self-join",
  code: `who(name, size, kind)        kinds(living, what)

SELECT SUM(size) AS total FROM ___a___;

SELECT a.name, COUNT(*) FROM who AS a, who AS b
  WHERE a.name != b.name AND ___b___ GROUP BY a.name;`,
  parts: [
  { label: "a", pts: 3, ask: "Total size of all characters that have a living kind",
    steps: [
      "Size is in <code>who</code>; living is in <code>kinds</code>. Join them, matching each character to the row for its kind.",
      "Read the column names carefully. In <code>who</code> the column is <code>kind</code>. In <code>kinds</code> the matching column is <code>what</code>. So the match is <code>kind = what</code>. (<code>kinds</code> is a table name, not a column.)",
      "Keep the living ones. The column is <code>living</code> and its values are the strings <code>'yes'</code> and <code>'no'</code>, so the string needs quotes: <code>living = 'yes'</code>. Without quotes, <code>yes</code> would be read as a column name."
    ], answer: "who JOIN kinds ON kind=what WHERE living='yes'" },
  { label: "b", pts: 3, ask: "How many other characters each character can battle (select all that apply)",
    steps: [
      "<code>who AS a, who AS b</code> pairs every character with every character. <code>a.name != b.name</code> removes pairs with itself. Then <code>GROUP BY a.name</code> with <code>COUNT(*)</code> counts the partners that are left.",
      "The rule: the smaller is at least half the larger. We do not know which of <code>a</code> and <code>b</code> is smaller, so the condition must work both ways round.",
      "<code>a.size >= b.size * 0.5 AND b.size >= a.size * 0.5</code>: each is at least half the other. Correct. With <code>OR</code> it is always true, since the larger one is always at least half the smaller.",
      "<code>MIN(a.size, b.size) >= MAX(a.size, b.size) * 0.5</code> says the rule directly. Correct.",
      "<code>MIN(a.size / b.size, b.size / a.size) >= 0.5</code>: the smaller ratio is smaller over larger. Correct. With <code>MAX</code> the ratio is at least 1, so it is always true."
    ], answer: "a.size >= b.size * 0.5 AND b.size >= a.size * 0.5\nMIN(a.size, b.size) >= MAX(a.size, b.size) * 0.5\nMIN(a.size / b.size, b.size / a.size) >= 0.5",
    trap: "Picking a one-sided condition like a.size >= b.size * 0.5. It lets a huge character battle a tiny one." }
  ],
  takeaway: "For 'select all' conditions, test each option on one extreme pair, such as sizes 1500 and 60. Any option that accepts it is wrong." },

{ n: 9, title: "A+ questions", pts: 0, topic: "Dictionary lookup with a default; lazy search with next and filter",
  code: `def swap(s, t, u):   # no if, and, or, lambda
    return [___ for x in range(len(s))]

def equal(digits, n):
    def f(digits): ...   # generator of every expression string
    return ___`,
  intro: "Worth no regular points. Do these last.",
  parts: [
  { label: "a", pts: 0, ask: "swap without if, and, or, lambda",
    steps: [
      "We need: position <code>t</code> reads from <code>u</code>, position <code>u</code> reads from <code>t</code>, every other position reads from itself. A dictionary can hold the two special cases: <code>{t: u, u: t}</code>.",
      "<code>.get(x, x)</code> looks <code>x</code> up and falls back to <code>x</code> itself when it is not a key. Use that as the index."
    ], answer: "s[{t: u, u: t}.get(x, x)]" },
  { label: "b", pts: 0, ask: "equal: return the first expression string that evaluates to n",
    steps: [
      "<code>f(digits)</code> yields every possible expression. We want the first one whose value is <code>n</code>, without generating the rest.",
      "<code>filter</code> is lazy and <code>next</code> takes one value, so together they stop at the first match: <code>next(filter(lambda x: eval(x) == n, f(digits)))</code>."
    ], answer: "next(filter(lambda x: eval(x) == n, f(digits)))" }
  ],
  takeaway: "next(filter(...)) is the lazy way to say 'first item that passes a test'." }
];
