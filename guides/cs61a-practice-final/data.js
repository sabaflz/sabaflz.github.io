// Fall 2026 CS 61A practice final, worked one step at a time.
// Each part: { label, pts, ask, steps: [html...], answer (plain text, shown as code) }
window.PF = [
{ n: 1, title: "What Would Python Display?", pts: 5, topic: "Lambdas, late lookup, map is lazy",
  code: `square = lambda x: x * x

def times(a, b, c):
    x = a
    f = lambda y: x * y
    x = b
    g = (lambda q: lambda r: q * r)(x)
    x = c
    print(f(g(x)))

def delay(s):
    last = None
    for x in s:
        if last:
            print(x)
            return last
        last = x

w = [print, abs, square, print]`,
  parts: [
  { label: "a", pts: 2, ask: "times(2, 3, 10)",
    steps: [
      "A lambda body does not run when the lambda is created. <code>f = lambda y: x * y</code> stores no value for <code>x</code>. It looks <code>x</code> up later, when <code>f</code> is called.",
      "<code>g</code> is different. <code>(lambda q: lambda r: q * r)(x)</code> is called right away, while <code>x</code> is 3. So <code>q</code> is bound to 3 for good, and <code>g</code> is <code>lambda r: 3 * r</code>.",
      "Then <code>x = c</code> makes <code>x</code> 10. Now evaluate <code>f(g(x))</code> from the inside: <code>g(10)</code> is 3 * 10 = 30.",
      "<code>f(30)</code> looks up <code>x</code> now, in the frame of <code>times</code>, and finds 10. So 10 * 30 = 300."
    ], answer: "300",
    trap: "Writing 60 (using x = 2 for f). A name inside a function is looked up when the function runs, not when it is defined. To freeze a value, pass it as an argument, which is what g does." },
  { label: "b", pts: 3, ask: "print(delay(map(lambda f: f(-2), w)))",
    steps: [
      "<code>map</code> is lazy. Nothing in <code>w</code> is called until the <code>for</code> loop in <code>delay</code> asks for the next item.",
      "First item: <code>print(-2)</code> runs. It displays <b>-2</b> and returns <code>None</code>, so <code>x</code> is <code>None</code>. <code>last</code> is <code>None</code> (falsy), so skip the <code>if</code> and set <code>last = None</code>.",
      "Second item: <code>abs(-2)</code> is 2. <code>last</code> is still <code>None</code>, so skip the <code>if</code> and set <code>last = 2</code>.",
      "Third item: <code>square(-2)</code> is 4. <code>last</code> is 2 (truthy), so <code>print(x)</code> displays <b>4</b> and the function returns <code>last</code>, which is 2.",
      "The fourth item, the second <code>print</code>, is never called because the loop ended. The outer <code>print</code> displays the return value, <b>2</b>."
    ], answer: "-2\n4\n2",
    trap: "Forgetting that print returns None, or calling all four functions up front as if map built a list." }
  ],
  takeaway: "Two rules cover this whole question: names are looked up when a function body runs, and map does no work until something iterates over it." },

{ n: 2, title: "Do You Copy?", pts: 4, topic: "Slicing, shallow copies, aliasing",
  code: ` 1: def copy(s):
 2:    return s[:1] + s[1:]
 3: inner = [5, [6]]
 4: first = copy(inner)
 5: second = inner[1]
 6: inner[0] = 7
 7: inner.append(7)
 8: inner[1].append(7)
 9: inner[1] = 8
10: print(first)
11: print(second)`,
  parts: [
  { label: "a", pts: 2, ask: "What does print(first) display?",
    steps: [
      "Give the inner list a name so you can track it: call the list <code>[6]</code> box B. Line 3 makes <code>inner</code> a list holding 5 and a pointer to B.",
      "Line 4: slicing and <code>+</code> both build new lists, so <code>first</code> is a new outer list. But its second slot is a copy of the pointer, so it still points at the same box B. This is a shallow copy.",
      "Lines 6 and 7 change the outer list <code>inner</code> only. <code>first</code> is a separate outer list, so it still reads 5, then B.",
      "Line 8: <code>inner[1].append(7)</code> changes box B itself to <code>[6, 7]</code>. Everyone pointing at B sees it, including <code>first</code>.",
      "Line 9 points <code>inner[1]</code> at 8. That changes a slot in <code>inner</code>, not box B."
    ], answer: "[5, [6, 7]]" },
  { label: "b", pts: 2, ask: "What does print(second) display?",
    steps: [
      "Line 5: <code>second = inner[1]</code> makes <code>second</code> another name for box B. No copy is made.",
      "Line 8 appended 7 to B. Line 9 only re-pointed a slot of <code>inner</code>; it did not touch B or <code>second</code>."
    ], answer: "[6, 7]",
    trap: "Answering 8. Assigning to inner[1] changes what that slot points to. It never changes the object the slot used to point to." }
  ],
  takeaway: "Ask of every line: does it change an object (append, s[i] = ... on that list) or re-point a name or slot? Only changes to an object are seen through other names." },

{ n: 3, title: "Math Placement Exam", pts: 21, topic: "Lists, iterators, tree recursion, generators",
  code: `def is_equation(s):
    number, equals = True, 0
    for x in s:
        ok = (number and (___a___)) or (___b___ ['+', '-', '='])
        if not ok:
            return False
        if x == '=':
            equals += 1
        number = not number
    return ___c___

def evaluate(equation, answers):
    assert is_equation(equation) and len(answers) == equation.count('?')
    eq_iter, ans_iter = iter(equation), iter(answers)
    return tally(eq_iter, ans_iter) == tally(eq_iter, ans_iter)

def tally(eq, ans):
    number, total = True, 0
    multiplier = 1 # should always be either 1 or -1
    for x in eq:
        if ___d___:
            if x == '?':
                ___e___
            total += multiplier * x
        else:
            if x == '=':
                ___f___
            else:
                multiplier = ___g___[x]
        number = not number
    return total

def feasible(eq, allowed=range(0, 10)):
    if '?' not in eq:
        return ___h___
    n = min([i for i in range(len(eq)) if ___i___])   # index of the first ?
    return any([___j___ for x in allowed])

def solve(equation, allowed=range(0, 10)):
    def candidates(n):
        if n == 0:
            yield []
        else:
            for first in allowed:
                for rest in ___k___:
                    yield ___l___
    blanks = equation.count('?')
    return ___m___(___n___, candidates(blanks))`,
  intro: "An equation is a list like <code>[7, '+', 2, '=', '?', '+', 6]</code>: numbers (integers or <code>'?'</code>) and operators alternate, it starts and ends with a number, and it has exactly one <code>'='</code>.",
  parts: [
  { label: "a, b, c", pts: 5, ask: "is_equation: the three blanks",
    steps: [
      "Read the given lines first. <code>number</code> flips every step, so it is <code>True</code> at positions where a number is expected and <code>False</code> where an operator is expected.",
      "(a) is the test for a valid number: an integer, or the string <code>'?'</code>. It must be <code>or</code>, and the question mark needs quotes because it is a string.",
      "(b) is the other half: we are not expecting a number, and <code>x</code> is one of the operators. The list is already written after the blank, so the blank ends with <code>x in</code>.",
      "(c): the loop passed, so what is left to check? The equation must end with a number. After a number, <code>number</code> was flipped to <code>False</code>. And there must be exactly one <code>=</code>."
    ], answer: "(a) isinstance(x, int) or x == '?'\n(b) not number and x in\n(c) not number and equals == 1",
    trap: "Returning equals == 1 alone. The doctest [-7, '+', 2, '=', '?', '-'] ends on an operator and must be False." },
  { label: "d, e, f, g", pts: 5, ask: "tally: value of one side of the equation",
    steps: [
      "The key fact: <code>evaluate</code> calls <code>tally</code> twice on the <b>same</b> iterator. An iterator remembers its place. The first call must stop right after <code>=</code>, so the second call starts on the right side.",
      "(d) Same flip pattern as before: the first branch handles numbers, so the test is <code>number</code>. (Not <code>isinstance(x, int)</code>, because <code>'?'</code> is a number here and is not an int.)",
      "(e) A <code>'?'</code> gets its value from the next answer: <code>x = next(ans)</code>. The line after it then adds <code>multiplier * x</code>.",
      "(f) At <code>=</code> this side is finished, so <code>return total</code>. The <code>for</code> loop already consumed the <code>=</code>, so the next call begins after it.",
      "(g) Otherwise <code>x</code> is <code>'+'</code> or <code>'-'</code>. Turn it into 1 or -1 with a dictionary, then index it with <code>[x]</code>."
    ], answer: "(d) number\n(e) x = next(ans)\n(f) return total\n(g) {'+': 1, '-': -1}" },
  { label: "h, i, j", pts: 6, ask: "feasible: can the ?s be filled from allowed",
    steps: [
      "This is tree recursion: fill in <b>one</b> <code>?</code> and let the recursive call deal with the rest.",
      "(h) Base case: no <code>?</code> left. Then the equation is all numbers, and it is feasible exactly when it is true: <code>evaluate(eq, [])</code>. The answers list is empty because there are no <code>?</code>s.",
      "(i) We want indexes <code>i</code> where the element is a question mark: <code>eq[i] == '?'</code>. (<code>i</code> itself is an integer, never <code>'?'</code>.)",
      "(j) For each allowed <code>x</code>, build a new equation with position <code>n</code> replaced by <code>x</code>: everything before, then <code>[x]</code>, then everything after. Recurse on it, and pass <code>allowed</code> along so the default is not used by accident.",
      "<code>any</code> returns True if at least one choice works, which is exactly the meaning of feasible."
    ], answer: "(h) evaluate(eq, [])\n(i) eq[i] == '?'\n(j) feasible(eq[:n] + [x] + eq[n+1:], allowed)",
    trap: "Dropping allowed in the recursive call. The last doctest uses range(-10, 10) and would fail." },
  { label: "k, l, m, n", pts: 5, ask: "solve: an iterator over every answer list that works",
    steps: [
      "<code>candidates(n)</code> yields every list of <code>n</code> allowed values. Standard pattern: pick the first value, and get every way to pick the remaining <code>n - 1</code> from a recursive call.",
      "(k) The rest comes from <code>candidates(n-1)</code>.",
      "(l) <code>first</code> is a number and <code>rest</code> is a list, so join them as <code>[first] + rest</code>.",
      "(m) and (n): keep only the candidates that satisfy the equation. Keeping some items is <code>filter</code>, and it takes a one-argument function first: <code>lambda a: evaluate(equation, a)</code>.",
      "<code>filter</code> returns an iterator, which is what the docstring asks for."
    ], answer: "(k) candidates(n-1)\n(l) [first] + rest\n(m) filter\n(n) lambda a: evaluate(equation, a)" }
  ],
  takeaway: "Long questions are several small ones. Read the docstring and doctests for each function, then use the code that is already written (the flipping number flag, the shared iterator) to tell you what each blank must do." },

{ n: 4, title: "Trim the Tree", pts: 10, topic: "Tree recursion, dictionaries, building new trees",
  code: `def sums(t):
    result = {}
    def insert(t):
        for b in t.branches:
            ___a___
        result[t.label] = ___b___
    insert(t)
    return result

def one_cut(t, n):
    d = sums(t)
    total = d.pop(t.label)   # total is the sum of all labels
    target = min(d.keys(), key=lambda label: ___c___)
    def cut(t):
        ___d___
    ___e___`,
  parts: [
  { label: "a, b", pts: 5, ask: "sums: map each label to the sum of its subtree",
    steps: [
      "<code>insert</code> returns nothing (the signature says <code>-> None</code>). Its job is to fill in <code>result</code>. So (a) cannot use a return value; it just calls <code>insert(b)</code> on each branch.",
      "After the loop, every branch <code>b</code> already has its subtree sum stored at <code>result[b.label]</code>. That is the recursive leap of faith.",
      "(b) A node's sum is its own label plus the sums of its branches: <code>t.label + sum([result[b.label] for b in t.branches])</code>. For a leaf the list is empty and the sum is just the label."
    ], answer: "(a) insert(b)\n(b) t.label + sum([result[b.label] for b in t.branches])" },
  { label: "c, d, e", pts: 5, ask: "one_cut: remove the one subtree that brings the total closest to n",
    steps: [
      "(c) Removing the node with a given label removes its whole subtree, which sums to <code>d[label]</code>. What remains sums to <code>total - d[label]</code>. We want that closest to <code>n</code>, so minimize the distance <code>abs(n - (total - d[label]))</code>.",
      "(d) <code>cut</code> must return a <b>new</b> tree, so the options that assign to <code>t.branches</code> or to <code>t</code> are out. Only the <code>return Tree(...)</code> options are left.",
      "The target may be deep in the tree, so each kept branch must itself be cut: <code>[cut(b) for b in t.branches if b.label != target]</code>. The option without <code>cut(b)</code> only removes a target that is a direct child.",
      "(e) Start the recursion at the root and return its result: <code>return cut(t)</code>."
    ], answer: "(c) abs(n - (total - d[label]))\n(d) return Tree(t.label, [cut(b) for b in t.branches if b.label != target])\n(e) return cut(t)",
    trap: "t = Tree(...) inside cut only re-points the local name t. Nothing is returned, so the caller gets None." }
  ],
  takeaway: "For tree problems, decide first: does the function return a value, or fill in something outside itself? Then trust the recursive call on each branch to have done its job." },

{ n: 5, title: "Evaluating Gleam", pts: 7, topic: "Interpreters: Expr, Value, eval and apply",
  code: `fn square(x: Int) -> Int {
  x * x
}`,
  intro: "Uses the Animator evaluator and the <code>Expr</code> and <code>Value</code> types from the Final Study Guide. An <code>Expr</code> is a piece of program text as data. A <code>Value</code> is a result.",
  parts: [
  { label: "5.1", pts: 2, ask: "Write the Expr for square(3 + 5)",
    steps: [
      "A function call is <code>Call(function expression, [operand expressions])</code>. The function here is the name <code>square</code>, which is <code>Var(\"square\")</code>.",
      "The one operand is <code>3 + 5</code>. In this evaluator an operator is just a function called by name, so it is another <code>Call</code>: <code>Call(Var(\"+\"), [LiteralInt(3), LiteralInt(5)])</code>.",
      "Nest the second inside the operand list of the first."
    ], answer: 'Call(Var("square"), [Call(Var("+"), [LiteralInt(3), LiteralInt(5)])])' },
  { label: "5.2", pts: 1, ask: "Write the Value that square(3 + 5) evaluates to",
    steps: ["3 + 5 is 8 and 8 * 8 is 64. An integer result is wrapped as <code>VInt</code>. Write the wrapper, not the bare number."],
    answer: "VInt(64)" },
  { label: "5.3", pts: 2, ask: "square(3 + does_not_exist(5)): which expressions get evaluated?",
    steps: [
      "Follow <code>eval</code> on a <code>Call</code>: it evaluates the function expression first, then each operand left to right, and only then calls <code>apply</code>.",
      "Outer call: evaluate <code>square</code> (found). Then evaluate its operand, <code>3 + does_not_exist(5)</code>.",
      "That operand is a call too: evaluate <code>+</code> (found), then <code>3</code>, then the second operand <code>does_not_exist(5)</code>.",
      "That is also a call: evaluate the name <code>does_not_exist</code>. The lookup fails and evaluation stops with an error.",
      "So <code>5</code> was never reached. The body of <code>square</code> never ran either, so <code>x</code>, <code>*</code> and <code>x * x</code> were never evaluated."
    ], answer: "square, +, 3, does_not_exist, does_not_exist(5), 3 + does_not_exist(5)" },
  { label: "5.4", pts: 1, ask: "Which functions are applied?",
    steps: ["<code>apply</code> only happens after every operand of a call has been evaluated. The error came before any call finished evaluating its operands."],
    answer: "None" },
  { label: "5.5", pts: 1, ask: "Why is the second argument of VData a Gleam list and not a VList?",
    steps: [
      "There are two programs in play: the evaluator (written in Gleam) and the program it is running.",
      "<code>VList</code> stands for a list <b>inside the program being run</b>. The field values of a <code>Line</code> are not a list in that program. The brackets are just how the evaluator itself stores them."
    ], answer: "A VList represents a list value in the program being evaluated; the second argument to VData is the evaluator's own storage for the field values." }
  ],
  takeaway: "Evaluated means eval was called on it, even if it then failed. Applied means all operands succeeded first. Trace calls outside in: function expression, operands left to right, then apply." },

{ n: 6, title: "Gleam vs Python", pts: 17, topic: "Linked lists, Gleam pattern matching, map and filter",
  code: `def match(s, k):
    t, count = s, 0
    ___a___:
        if isinstance(t, Link):
            ___b___
    while isinstance(t, Link):
        if ___c___:
            count += 1
        ___d___
    return count

pub fn zip_map(s: List(a), t: List(b), f: fn(a, b) -> c) -> List(c) {
  case s, t {
    ___e___ -> [___f___, ___g___]
    ___h___ -> []
  }
}

pub fn advance(s: List(a), k: Int) -> List(a) { ... }  // elements of s from index k on

pub fn match(s: List(Int), k: Int) -> Int {
  ___i___(___j___(zip_map(s, ___k___, ___l___), fn(same) { same }))
}`,
  intro: "<code>match(s, k)</code> counts the pairs of equal elements that are <code>k</code> positions apart. Same idea three times: line the list up against itself shifted by <code>k</code>.",
  parts: [
  { label: "a, b, c, d", pts: 5, ask: "match in Python, on a linked list",
    steps: [
      "Two pointers. <code>s</code> stays at the start and <code>t</code> moves <code>k</code> steps ahead. After that they are always <code>k</code> apart.",
      "(a) and (b): move <code>t</code> forward <code>k</code> times: <code>for x in range(k)</code>, with <code>t = t.rest</code> inside. The <code>isinstance</code> check stops it from running off the end of a short list.",
      "(c) Compare the two elements that are <code>k</code> apart: <code>s.first == t.first</code>.",
      "(d) Move both pointers one step, together: <code>s, t = s.rest, t.rest</code>. The loop ends when <code>t</code> runs off the end."
    ], answer: "(a) for x in range(k)\n(b) t = t.rest\n(c) s.first == t.first\n(d) s, t = s.rest, t.rest" },
  { label: "e, f, g, h", pts: 7, ask: "zip_map in Gleam",
    steps: [
      "Gleam has no loops, so this is recursion with <code>case</code>. Matching on two values at once uses a comma: <code>case s, t</code>, and each pattern has two parts.",
      "(e) The recursive case needs both lists non-empty. The question fixes the names: <code>[x, ..s_rest], [y, ..t_rest]</code>.",
      "(f) The first element of the result is <code>f(x, y)</code>. It is one element, so no extra brackets.",
      "(g) The rest of the result is the recursive call, spread into the list with two dots: <code>..zip_map(s_rest, t_rest, f)</code>. This is Gleam's way of writing 'this element, followed by that list'.",
      "(h) Everything else, meaning either list is empty, gives <code>[]</code>. With two values the catch-all is <code>_, _</code>. A single <code>_</code> does not match two values, and <code>[], []</code> would miss the case where only one list is empty."
    ], answer: "(e) [x, ..s_rest], [y, ..t_rest]\n(f) f(x, y)\n(g) ..zip_map(s_rest, t_rest, f)\n(h) _, _" },
  { label: "i, j, k, l", pts: 5, ask: "match in Gleam, in one line",
    steps: [
      "Read it from the inside. <code>zip_map(s, ___, ___)</code> should pair each element with the one <code>k</code> later. So (k) is the shifted list, <code>advance(s, k)</code>.",
      "(l) For each pair, record whether they are equal: <code>fn(a, b) { a == b }</code>. The result is a list of <code>True</code> and <code>False</code>.",
      "(j) <code>fn(same) { same }</code> keeps the items that are <code>True</code>. Keeping some items is <code>list.filter</code>.",
      "(i) Count what is left: <code>list.length</code>."
    ], answer: "(i) list.length\n(j) list.filter\n(k) advance(s, k)\n(l) fn(a, b) { a == b }" }
  ],
  takeaway: "A Python while loop over a linked list and a Gleam case on [first, ..rest] are the same recursion. In Gleam, expect the answer to be built from map, filter and length instead of a counter." },

{ n: 7, title: "Students", pts: 9, topic: "Classes: instance vs class attributes",
  code: `class Student():
    def __init__(self, name, keyword):
        self.name = name
        self.group = ___a___
        for group in ___b___:
            if group.keyword == keyword and len(group.students) < 6:
                self.group = ___c___
        if not self.group:
            self.group = ___d___
        ___e___

class DiscGroup():
    groups = []   # All of the DiscGroup instances

    def __init__(self, keyword):
        self.students = []
        self.keyword = keyword
        self.id = ___f___
        ___g___`,
  intro: "A new student joins an existing group with the same keyword and fewer than 6 students, or else a new group. Group ids count up from 0.",
  parts: [
  { label: "a to e", pts: 6, ask: "Student.__init__",
    steps: [
      "(a) Later there is <code>if not self.group</code>, which means 'no group found yet'. So start with <code>None</code>. Starting with <code>DiscGroup(keyword)</code> would create a new group for every student.",
      "(b) All groups live in the class attribute. From inside another class you reach it through the class name: <code>DiscGroup.groups</code>.",
      "(c) A matching group with room was found, so join it: <code>group</code>.",
      "(d) Nothing matched, so make one: <code>DiscGroup(keyword)</code>. A student has no <code>self.keyword</code> attribute, and <code>self</code> is not passed explicitly when calling a class.",
      "(e) The doctest shows the group listing its students' names, so the student must be added to the group's list: <code>self.group.students.append(self)</code>. Append the student, not the name, because <code>__str__</code> reads <code>s.name</code>."
    ], answer: "(a) None\n(b) DiscGroup.groups\n(c) group\n(d) DiscGroup(keyword)\n(e) self.group.students.append(self)" },
  { label: "f, g", pts: 3, ask: "DiscGroup.__init__",
    steps: [
      "(f) Ids count up from 0, and <code>groups</code> holds every group made so far. So the next id is its length: <code>len(DiscGroup.groups)</code>, which is 0 for the first group.",
      "(g) Register the new group: <code>DiscGroup.groups.append(self)</code>. Do this after computing the id, or the first id would be 1.",
      "<code>self.groups.append(self)</code> also works, because <code>append</code> changes the shared list. But <code>self.groups = ...</code> would create a separate instance attribute, so prefer the class name."
    ], answer: "(f) len(DiscGroup.groups)\n(g) DiscGroup.groups.append(self)" }
  ],
  takeaway: "Use the doctest output as the spec. Each thing it prints tells you an attribute that must have been set somewhere in __init__." },

{ n: 8, title: "Students in SQL", pts: 6, topic: "GROUP BY, ORDER BY, LIMIT, JOIN, HAVING",
  code: `students(name, discussion_id, keyword)
discussions(id, ta, room)

SELECT keyword, ___a___ AS total FROM students ___b___;

CREATE TABLE big AS
  SELECT ta, id FROM students JOIN discussions ___c___;`,
  parts: [
  { label: "a, b", pts: 3, ask: "The most used keyword and how many students chose it",
    steps: [
      "'How many per keyword' means one group per keyword: <code>GROUP BY keyword</code>, and the count of rows in each group is <code>COUNT(*)</code>. That is (a).",
      "Now we want only the biggest group. SQL cannot nest aggregates, so anything with <code>MAX(COUNT(*))</code> is not valid.",
      "The standard way to get 'the top one': sort the groups from largest to smallest and keep the first row: <code>ORDER BY COUNT(*) DESC LIMIT 1</code>.",
      "Check the others: ordering by <code>keyword</code> sorts alphabetically, not by size, and without <code>GROUP BY</code> there is only one group for the whole table."
    ], answer: "(a) COUNT(*)\n(b) GROUP BY keyword ORDER BY COUNT(*) DESC LIMIT 1" },
  { label: "c", pts: 3, ask: "big: the ta and id of each discussion with more than 20 students",
    steps: [
      "A join makes every pairing of a student row with a discussion row. Keep only the real pairings, where the student is in that discussion: <code>ON discussion_id = id</code>.",
      "Now there is one row per student, with their discussion's <code>ta</code> and <code>id</code> attached. Counting students per discussion means <code>GROUP BY id</code>.",
      "The condition is about a whole group (its size), so it goes in <code>HAVING</code>, not <code>WHERE</code>: <code>HAVING COUNT(*) > 20</code>.",
      "Selecting <code>ta</code> is fine because every row in a group shares the same discussion, and so the same ta."
    ], answer: "ON discussion_id = id GROUP BY id HAVING COUNT(*) > 20",
    trap: "WHERE COUNT(*) > 20. WHERE filters single rows before grouping, so it cannot use an aggregate." }
  ],
  takeaway: "Write SQL in the order it runs: FROM and JOIN build the rows, WHERE drops rows, GROUP BY makes groups, HAVING drops groups, then ORDER BY and LIMIT pick from what is left." },

{ n: 9, title: "Final Boss (A+ question)", pts: 0, topic: "Reusing one_cut twice",
  code: `def g(t):
    return t.label + sum([g(b) for b in t.branches])

def two_cut(t, n):
    """Like one_cut, but remove 2 non-root nodes so the label sum is closest to n.
    You may call one_cut but not sums."""
    return ___`,
  intro: "Worth no regular points. Do it last, and only if the rest is checked.",
  parts: [
  { label: "a", pts: 0, ask: "One expression that removes the best pair of nodes",
    steps: [
      "<code>g(t)</code> is the sum of all labels. We are only allowed <code>one_cut</code>, which makes one cut aimed at a target sum.",
      "Idea: try every possible first cut, then let <code>one_cut(…, n)</code> choose the best second cut for each.",
      "How do you get every possible first cut out of <code>one_cut</code>? Every tree left after one cut has some sum between 0 and <code>g(t) - 1</code>. Asking <code>one_cut(t, k)</code> for each <code>k</code> in <code>range(g(t))</code> hits each of those sums exactly, so each possible first cut shows up.",
      "For each of those trees, <code>one_cut(that tree, n)</code> makes the best second cut. That gives a list of candidate trees.",
      "Pick the candidate whose sum is closest to <code>n</code>: <code>min(..., key=lambda t: abs(n - g(t)))</code>."
    ], answer: "min([one_cut(one_cut(t, k), n) for k in range(g(t))], key=lambda t: abs(n - g(t)))" }
  ],
  takeaway: "When you may only call one helper, ask what inputs would make that helper produce every case you need, then choose among the results with min and a key." }
];
