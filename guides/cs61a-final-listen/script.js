window.RECAP = {
  id: "cs61a-final",
  title: "CS 61A Final: the walk-through",
  chapters: [
    {
      t: "Before you walk in",
      kind: "The plan for the morning and the shape of the exam",
      p: [
        "Tomorrow morning is CS 61A. Your exam runs from nine ten in the morning until three in the afternoon, in Cory Hall, room 299. That room is on the second floor, in the same hallway as the advising suite, behind the glass doors. You have 340 minutes, which is double time, so nothing tomorrow is a race.",
        "Bring your Cal ID, pencils, an eraser, water, and the three note sheets you made yourself. The staff hand you their own study guides for all three midterms and for the final, so the interpreter types are already printed for you. Do not spend your own sheets copying them.",
        "The exam covers everything through lecture 36. That means Python from functions all the way to generators, then Gleam, interpreters, web applications, and SQL.",
        "Here is how to picture it. This semester's practice final had eight questions, and the real one will most likely be built the same way. So think of the exam as a building with eight rooms. Room one is What Would Python Display. Room two is a box and pointer puzzle about copying lists. Room three is one long problem that mixes lists, iterators, tree recursion and generators, and it was worth about a quarter of the points. Room four is a tree problem. Room five is the interpreter. Room six puts Gleam next to Python linked lists, and it was worth about a fifth of the points. Room seven is classes. Room eight is SQL.",
        "There are also three side doors, for topics that did not get their own question on the practice final but are fair game: environment diagrams, efficiency, and web applications. I will walk you through every room and every side door, and in each one I will tell you what kind of question to expect and what to watch."
      ]
    },
    {
      t: "Room one: What Would Python Display",
      kind: "Expect: short expressions and prints, with lambdas and tricky lookups",
      p: [
        "You open the first door and there is a block of small definitions, followed by a few expressions. For each one you write exactly what shows up on the screen.",
        "Start with the rule for every call. First evaluate the operator, to find out which function it is. Then evaluate the operands, left to right. Then apply the function to those values. Nested calls finish from the inside out.",
        "Next, keep two columns in your head: what is displayed, and what is returned. Print displays its arguments and returns None. Return hands a value back and displays nothing. So print of print of one, comma two, shows one on the first line, and then None two on the second line, because the inner print ran first and gave back None.",
        "At the prompt, a bare expression shows its value, unless that value is None, in which case nothing shows. Strings show with quotes at the prompt, and without quotes when printed. A function that never reaches a return gives back None.",
        "Now the operators. A single slash is true division and always gives a float. Double slash is floor division. Percent is the remainder. And, or, return one of their operands, not always True or False. And gives back the first false value, or the last value if none is false. Or gives back the first true value, or the last value if none is true. Both stop early, so one or one divided by zero is just one, with no error.",
        "Here is the trap the practice final used. A lambda body does not run when the lambda is created. It runs when the lambda is called, and it looks names up at that moment. So if f is lambda y, x times y, and x is changed afterwards, f uses the new x. But a lambda that is called right away locks in the value it was given. On the practice final, x went from two, to three, to ten. One function had been called immediately while x was three, so it remembered three. The other looked x up late and found ten. The answer was three hundred, not sixty.",
        "The same idea explains lazy map. Map does nothing until someone asks it for a value. If the list or a variable changes before you drain the map, the output uses the changed version.",
        "What to watch in this room: write each printed line the moment it happens, in order. Circle every print that sits inside another call. And ask of every name, when does this get looked up."
      ],
      see: "print(print(1), 2)      # 1, then: None 2\n3 and 0 and 1/0         # 0\n'' or [] or 5           # 5\n\nx = 1\nf = lambda y: x * y     # x is looked up when f is called\nx = 10\nf(3)                    # 30"
    },
    {
      t: "Side door: environments and higher-order functions",
      kind: "Expect: an environment diagram, or fill in a blank so a chain of calls gives a number",
      p: [
        "Off the first room there is a side door, and behind it is the environment diagram. It may show up as its own question, or hidden inside another one.",
        "When a function is called, you open a new frame. You label it with the function's name and its parent. The parent is the frame where the function was defined, never the frame where it was called. Then you bind the parameters to the argument values, and run the body in that frame.",
        "To look a name up, check the current frame, then its parent, then the parent's parent, until you reach Global. Assignment is different. Assignment always binds in the current frame only.",
        "A function defined inside another function remembers the frame it was born in. That is a closure. Make adder of three returns an inner function that still knows n is three.",
        "Keep f and f with parentheses apart. The name alone is the function itself. With parentheses, you are calling it right now and using what it returns. When you see several pairs of parentheses in a row, each pair is one call. Count the pairs, match them to the nested lambdas or defs, and substitute one call at a time from the inside out.",
        "A decorator is the same shape. At trace on top of def square means square equals trace of square. The name ends up bound to whatever the decorator returned.",
        "Two errors come from this room. If a function assigns to a name anywhere in its body, that name is local for the whole body, so reading it before the assignment is an unbound local error. And an inner function cannot rebind a name from its parent with plain assignment. It can only change a mutable object from the parent, like the first item of a list.",
        "What to watch: the parent comes from where the function was defined. Write the return value in each frame before you close it."
      ],
      see: "def make_adder(n):\n    def adder(k):\n        return n + k      # n comes from the parent frame\n    return adder\n\nmake_adder(3)(4)          # 7\n\n@trace1\ndef square(x): ...        # same as: square = trace1(square)"
    },
    {
      t: "Room two: Do you copy?",
      kind: "Expect: a numbered list of lines that slice, append and reassign, then what does print show",
      p: [
        "The second room has a short program with numbered lines, and two print calls at the end. This is a box and pointer question, and the whole thing is won by drawing.",
        "Draw one box for every list, and never redraw a box. Names hold arrows to boxes. Slots inside a list hold arrows too.",
        "For every line, ask one question. Does this line change an existing box, or does it build a new one? These change an existing list: append, extend, insert, pop, remove, sort, reverse, assigning to an index, assigning to a slice, and plus equals. These build a new list: a slice, the plus operator, calling list, a comprehension, and sorted.",
        "Assignment never copies. B equals a gives one list two names. A slice gives a shallow copy. The outer box is new, but if a slot pointed at an inner list, the copy's slot points at that same inner list.",
        "That was exactly the practice final. Inner was a list holding five, and a small list holding six. A copy was made by slicing and adding, so the copy had its own outer box but shared the small list. Then four things happened. Changing index zero of inner did not touch the copy. Appending to inner did not touch the copy. Appending seven to the small list did show up in the copy, because both point at it. And finally, assigning eight into slot one of inner only moved inner's arrow. It did not change the small list. So the copy printed five, then the list six seven. And the name that pointed at the small list printed six seven.",
        "More rules for this room. Append adds its argument as one single item, so appending a list puts that very list inside. Extend adds each item separately. The mutating methods return None, except pop, which returns the item it removed. So s equals s dot append of x throws the list away and leaves s as None.",
        "Double equals compares contents. Is compares identity, meaning the same box.",
        "Inside a function, the parameter is another name for the caller's list. Methods and index assignment change what the caller sees. But s equals s plus something builds a new list and only moves the local name.",
        "Two last traps. A default argument that is a list is created once, when the function is defined, so it keeps growing across calls. And a tuple cannot be changed, but a list sitting inside a tuple can.",
        "What to watch: assigning into a slot moves an arrow. It never changes the object the arrow used to point at."
      ],
      see: "def copy(s):\n    return s[:1] + s[1:]\n\ninner = [5, [6]]\nfirst = copy(inner)     # new outer list, same inner [6]\nsecond = inner[1]\ninner[0] = 7\ninner.append(7)\ninner[1].append(7)      # the shared inner list changes\ninner[1] = 8            # only inner's arrow moves\nprint(first)            # [5, [6, 7]]\nprint(second)           # [6, 7]"
    },
    {
      t: "Room three, part one: recursion",
      kind: "Expect: fill in the blanks of a recursive function, often a 'how many ways' or 'is it possible' question",
      p: [
        "Room three is the big one. On the practice final it was one story with five parts, and it used lists, iterators, tree recursion and generators together. So I will take it in three passes. First, recursion.",
        "Every recursive function has the same recipe. A base case that answers the smallest input with no recursive call. A recursive call on something smaller. And a way to combine. Do not trace the whole stack. Trust that the call on the smaller input returns the right answer, then decide what to do with it. That trust is the leap of faith.",
        "Tree recursion means more than one recursive call. The pattern to know cold is use it or skip it. Each item is either included or not. For counting, the base cases are success first, then failure. If the target has reached zero, return one. If you have run out of items or gone negative, return zero. Then add the count that uses the first item to the count that skips it. Success has to be checked first, or you lose the answers that finish on the last item.",
        "Count partitions is the same idea. The ways to write n using parts of size at most m is the ways that use a part of size m, plus the ways that never use m. Using m means recursing on n minus m, with m unchanged. Never using m means recursing on n, with m minus one.",
        "When the rule depends on something earlier, like a budget, a count, or the previous item, add a parameter that carries it, and update it in the branch that spends it. A helper function with the extra parameter keeps the original signature.",
        "Then choose the combiner from what the question asks. Add for how many. Max or min for the best. Any or or for is it possible. All or and for does every one work. List concatenation for give me all of them. The practice final asked whether an equation with question marks could be made true. That is try every allowed digit for the first question mark, recurse on the rest, and ask whether any of them works.",
        "What to watch: find the base case from the smallest input and from the return type. If the function returns a number, the base case is a number. If it returns a list, the base case is a list."
      ],
      see: "def count_subsets(s, total):\n    if total == 0:              # success first\n        return 1\n    if not s or total < 0:      # then failure\n        return 0\n    use = count_subsets(s[1:], total - s[0])\n    skip = count_subsets(s[1:], total)\n    return use + skip\n\ndef cp(n, m):                   # parts of size at most m\n    if n == 0: return 1\n    if n < 0 or m == 0: return 0\n    return cp(n - m, m) + cp(n, m - 1)"
    },
    {
      t: "Room three, part two: lists and dictionaries",
      kind: "Expect: one-line blanks using comprehensions, slices, min or max with a key, and dictionary lookups",
      p: [
        "The second pass through room three is the small tools that fill the blanks.",
        "A slice always builds a new list, and it never gives an error for being out of range. S from one onward is the rest of the list, which is what recursion on lists uses. Negative one is the last item.",
        "Read a comprehension from the middle. Take each x in the list, keep it if the condition holds, and produce the expression at the front. With two for clauses, the left one is the outer loop.",
        "Sum, max, min, all and any replace most loops. All of an empty list is True. Any of an empty list is False. Max with a key returns the item whose key is largest. It does not return the key value. The practice final used min over a dictionary's keys with a key function, to find the label whose sum was closest to a target.",
        "For dictionaries, a for loop goes over the keys. The word in checks keys, not values. Square brackets on a missing key is a key error, so use get with a default when the key may be missing. Pop on a dictionary removes a key and hands you its value. Keys must be immutable, so a tuple can be a key and a list cannot.",
        "Strings behave like lists you cannot change. They slice, they support in, and every string method returns a new string. Count tells you how many times something appears.",
        "What to watch: in a comprehension, check the operator carefully. One star multiplies. Two stars is a power. And range of one to n stops at n minus one."
      ],
      see: "[x + 1 for x in [1, 2, 3, 4] if x % 2 == 0]    # [3, 5]\nmax(s, key=f)          # the item, not f(item)\nd.get('z', 0)          # safe lookup\ntotal = d.pop(k)       # remove k, get its value\nall([])  # True        any([])  # False"
    },
    {
      t: "Room three, part three: iterators and generators",
      kind: "Expect: tracing next calls, a shared iterator, and writing a generator with yield from",
      p: [
        "The third pass is iterators and generators, and the practice final had a clever one here.",
        "An iterable is something you can loop over, like a list, a range, a string or a dictionary. Calling iter on it gives an iterator, which is a single pass with a position. Next gives the item at the position and moves forward. When nothing is left, next raises stop iteration. Calling list on a used up iterator gives an empty list.",
        "Two iterators made from the same list move separately. But two names for one iterator share a single position. And that was the practice final trick. One iterator over an equation was passed to the same helper twice. The first call read items until it reached the equals sign, and returned. The second call picked up right after the equals sign, and read the rest. Same iterator, same arrow, two calls. So draw an arrow for every iterator, and move it on every next.",
        "Map, filter, zip and reversed are lazy. They return iterators, and no work happens until a value is requested.",
        "A generator function is a function with yield in it. Calling it does not run the body at all. It just returns a generator. Each next runs the body until the following yield, hands out that value, and pauses there. So a print that sits between two yields happens on the next request, not when the generator is created. Reaching the end of the body, or a return, ends the generator.",
        "Yield hands out one value. Yield from hands out every value of another iterable. In a recursive generator you almost always want yield from the recursive call. A plain yield of the recursive call hands out a generator object, not its values. Use a for loop over the recursive call when you need to change each result before yielding it, and yield from when you pass results through untouched.",
        "To write a generator of all the ways, think of the counting version first, use it or skip it. Then, where the counting version would return one, yield a result instead.",
        "What to watch: never call list on an infinite generator. And when a for loop and a next share one iterator, they both consume it."
      ],
      see: "t = iter([1, 2, 3, 4])\na = t                  # same iterator, same position\nnext(a)                # 1\nnext(t)                # 2\nlist(t)                # [3, 4]\n\ndef tree_labels(t):\n    yield t.label\n    for b in t.branches:\n        yield from tree_labels(b)"
    },
    {
      t: "Room four: Trim the tree",
      kind: "Expect: fill in blanks in a tree function, often with a helper inside and a new tree returned",
      p: [
        "Room four is a tree. A tree has a label and a list of branches, and every branch is itself a tree. A leaf is a tree whose list of branches is empty. Branches are indexed from zero, so branches at one is the second branch.",
        "Before writing anything, decide which of three jobs the function does. Does it return a value, does it print, or does it change something? On the practice final, a helper inside the function was declared to return nothing. Its job was to fill in a dictionary. So the blank inside its loop could not use a return value. It simply called the helper on each branch. Then, after the loop, it stored this node's entry, which was its own label plus the stored sums of its branches.",
        "The standard move is this. Handle the current node. Recurse on every branch with a list comprehension. Then combine with sum, max, any or all. Often you need no explicit base case, because for a leaf the comprehension is empty and the sum of nothing is zero.",
        "To build a new tree, call Tree with the new label and a comprehension of the rebuilt branches. To prune, build the list of new branches, and keep only the ones you want.",
        "When the answer needs information from above, such as the path so far, a running total, or what is left of a budget, pass it down as an extra argument, usually in a helper. Subtract this node's label from the target on the way down. To collect every path from the root to a leaf, put this label in front of each path that comes back from the branches.",
        "What to watch: inside a loop over the branches you are holding two trees, the parent t and the child b. For every test, ask which of the two it is about. And check your answer on a single leaf."
      ],
      see: "def sum_labels(t):\n    return t.label + sum([sum_labels(b) for b in t.branches])\n\ndef increment(t):      # a new tree\n    return Tree(t.label + 1, [increment(b) for b in t.branches])\n\ndef paths(t):\n    if is_leaf(t):\n        return [[t.label]]\n    return [[t.label] + p for b in t.branches for p in paths(b)]"
    },
    {
      t: "Room five: the interpreter",
      kind: "Expect: write a program as an Expr value, give the Value it produces, and count or order calls to eval and apply",
      p: [
        "Room five is the interpreter, and it uses the evaluator from the Animator project. The types are printed on the final study guide, so you only need to understand them.",
        "An interpreter is a program that runs programs. Parsing turns text into a tree. Evaluation walks the tree. So a piece of program text is just data. A number is a leaf. A name is a leaf. A call is a node that holds the function expression and a list of operand expressions.",
        "The practice final asked you to write the expression for square of three plus five. The outer piece is a Call. Its function is the name square, written as Var of square. Its one operand is three plus five. And in this evaluator an operator is just a function called by name, so three plus five is itself a Call, whose function is Var of the plus sign, and whose operands are literal int three and literal int five. Nest the second call inside the operand list of the first.",
        "Then it asked for the value. A value is a result, not program text, so the answer is V Int of sixty four, the integer value type from the study guide. Keep expressions and values apart. One is the question, the other is the answer.",
        "Now the engine. Eval takes an expression and an environment, and returns a value. A number evaluates to itself. A name is looked up in the environment, in the current frame, then the parent, up to Global. For a call, eval evaluates the operator, then evaluates each operand left to right, and then hands the function and the finished argument values to apply.",
        "Apply does one of two things. For a built in, it just runs it. For a user defined function, it makes a new frame, binds the parameters to the arguments, sets the parent to the environment where the function was created, and evaluates the body there. Eval and apply call each other.",
        "To count, draw the expression tree. Every node is one eval: every number, every name, every operator name, and every call as a whole. Every call node is one apply. For f of one plus two, comma g of x, there are nine evals. And three things are applied, in this order: plus, then g, then f, because a function is applied only after all of its operands are finished. If an operand raises an error, that call is evaluated but never applied.",
        "What to watch: the order is operator, then operands left to right, then apply. And a function's frame gets its parent from where the function was created, the same closure rule as Python."
      ],
      see: "// square(3 + 5) as data\nCall(Var(\"square\"), [Call(Var(\"+\"), [LiteralInt(3), LiteralInt(5)])])\n\n// its value: VInt(64)\n\n// f(1 + 2, g(x))\n// evaluated: f, 1 + 2, 1, 2, +, g(x), g, x, and the whole call\n// applied:   +   then g   then f"
    },
    {
      t: "Room six, part one: linked lists and the Gleam language",
      kind: "Expect: the same function written twice, once on a Python linked list and once in Gleam",
      p: [
        "Room six is the second biggest room. It gives you one idea and asks for it in Python on a linked list, and then again in Gleam.",
        "Start with the Python side. A linked list is either empty, written as an empty tuple, or a Link with a first value and a rest. Always test is instance of Link before you touch first or rest. To walk it, loop while it is a Link, and move to the rest, one node at a time. To build a new one, wrap each value in a new Link around the recursive result, and return the empty tuple at the end. The practice final used two pointers. One stayed at the start, the other was moved k steps ahead, and then both walked together, comparing values.",
        "Now Gleam. There is no return keyword. The value of the last expression in the body is the result. Every parameter and the result have a type. Echo prints.",
        "Integers and floats never mix. Float operators carry a dot, like plus dot. Slash on integers is integer division. Strings use double quotes only, and are joined with the less than, greater than symbol. Booleans are capital True and False, with double ampersand, double bar, and exclamation mark. To group arithmetic you use braces, not parentheses.",
        "Nothing is ever modified. Let gives a name to a value. A second let with the same name makes a new variable that shadows the old one for the code after it. A function that captured the old one keeps the old value. So let x be three, define a function that returns x, then let x be four. Calling the function still gives three.",
        "There is no if statement. Case does that job. Patterns are tried from top to bottom and the first match wins. Underscore matches anything. A guard adds a condition with the word if. The arms must cover every possibility, and all arms must produce the same type. A case is an expression, so it has a value.",
        "There are no loops either. A loop becomes a recursive function, with a case for the stopping condition. A call is a tail call when it is the very last thing the function does. Carry the running answer in an extra parameter, called an accumulator, so nothing is left waiting. Then Gleam can throw each finished frame away and run in constant space. N plus a recursive call is not a tail call, because the addition still has to happen afterwards.",
        "An anonymous function is written f n, parameters, then the body in braces. The pipe passes the value on its left as the first argument of the call on its right.",
        "What to watch: translating Python to Gleam, if becomes case, a loop becomes a recursive helper whose parameters are the loop variables, and every parameter needs a type."
      ],
      see: "def sum_link(s):\n    total = 0\n    while isinstance(s, Link):\n        total, s = total + s.first, s.rest\n    return total\n\nlet x = 3\nlet f = fn() { x }\nlet x = 4\necho f()    // 3\n\nfn sum_from(n: Int, k: Int, total: Int) -> Int {\n  case k > n {\n    True -> total\n    False -> sum_from(n, k + 1, total + k)   // tail call\n  }\n}"
    },
    {
      t: "Room six, part two: Gleam lists, types and immutable data",
      kind: "Expect: pattern matching on lists, map and filter instead of counters, custom types and Result",
      p: [
        "Still in room six. A Gleam list is a linked list. All items have one type, adding at the front is cheap, and there is no indexing.",
        "You take a list apart with patterns. Empty brackets match the empty list. First, comma, dot dot rest matches a list with at least one item, and that is the same split as first and rest on a Python Link. A single underscore in brackets matches exactly one item. Two names match exactly two. Put specific patterns above general ones, because order matters.",
        "To build a list, put the new item in front, then dot dot, then the recursive result.",
        "The practice final asked for a zip map. You match on two lists at once. If both have a first item, the answer is the function applied to the two firsts, in front of the recursive call on the two rests. In every other case, the answer is the empty list.",
        "Then it asked for the count of matching pairs, and here is the key habit. In Python you kept a counter in a loop. In Gleam there is no counter. You zip the list against itself shifted by k, compare each pair to get a list of booleans, filter to keep the true ones, and take the length. Expect the Gleam answer to be built from map, filter, fold and length.",
        "In the list module, the list comes first and the function second. Fold is the accumulator loop: a list, a starting value, and a function of the running total and the next item.",
        "Custom types. A type lists its variants, and a value is exactly one of them. A variant can carry fields. A function over the type is a case with one arm per variant, pulling the fields out by position. The compiler rejects a case that misses a variant.",
        "A function that can fail returns a Result. That is either Ok with a value, or Error with a reason, and the caller handles both with a case. List first returns a Result. Dictionary get returns a Result, never a bare value.",
        "Every update returns a new value and leaves the old one alone. Dictionary insert gives you a new dictionary. Record update copies a record with one field changed. So to carry state, you pass the dictionary so far as a parameter, and hand the new one to the next call. That is how every Python loop that mutated something gets rewritten.",
        "What to watch: dot dot goes in front of the rest. And when a question shows Python and Gleam side by side, they are the same recursion wearing different clothes."
      ],
      see: "fn sum(s: List(Int)) -> Int {\n  case s {\n    [] -> 0\n    [first, ..rest] -> first + sum(rest)\n  }\n}\n\npub fn zip_map(s: List(a), t: List(b), f: fn(a, b) -> c) -> List(c) {\n  case s, t {\n    [x, ..xs], [y, ..ys] -> [f(x, y), ..zip_map(xs, ys, f)]\n    _, _ -> []\n  }\n}\n\ncase dict.get(d, \"ada\") { Ok(n) -> n  Error(_) -> 0 }"
    },
    {
      t: "Room seven: Students",
      kind: "Expect: fill in a class and its methods from doctests, with class attributes shared by every instance",
      p: [
        "Room seven is classes. On the practice final there were two classes, students and discussion groups, and the blanks tested one thing above all: the difference between an instance attribute and a class attribute.",
        "A class attribute is written at the class level, and it is shared by every instance. An instance attribute is set on self, usually in init, and belongs to one object.",
        "When you read object dot name, Python looks in the instance first, then in its class, then in each base class going up. The first match wins. When you assign object dot name, it always writes on the instance. Only assigning through the class name writes on the class.",
        "That gives the classic trap. Self dot total equals self dot total plus one reads the class value, but writes a brand new instance attribute. The shared value never changes. To update shared state, go through the class name.",
        "The practice final kept the list of all groups as a class attribute. From inside the other class, you reach it through the class name, group class dot groups. And remember that a list stored as a class attribute is one list shared by all instances. If each object needs its own list, create it in init.",
        "Calling the class creates the instance and runs init. You do not pass self yourself. When a method is called through an instance, self is filled in for you. When it is called through the class name, you pass the object yourself. The wrong number of arguments is a type error.",
        "For inheritance, a subclass gets everything it does not override. Super dot method runs the base version, but self is still the subclass instance, so any attribute lookup inside starts again from the subclass. If the subclass defines its own init, the base init does not run unless you call it through super. With two base classes, lookup goes left to right in the order they are listed.",
        "Printing uses the s t r method. The prompt, and items shown inside a list, use the repr method. If only repr exists, print uses it too.",
        "What to watch: read the doctest as the specification. Every value it displays tells you an attribute or method that must exist. Quotes in the output mean a string shown by repr. No quotes means it was printed."
      ],
      see: "class Ticket:\n    price = 12                    # class attribute, shared\n    def __init__(self, holder):\n        self.holder = holder      # instance attribute\n\na = Ticket('Ada'); b = Ticket('Bo')\nTicket.price = 15     # a.price 15, b.price 15\nb.price = 5           # only b; a.price still 15\nTicket.price = 20     # a.price 20, b.price 5"
    },
    {
      t: "Room eight: Students in SQL",
      kind: "Expect: fill in clauses of a query, usually GROUP BY with a count, a join, and a top one",
      p: [
        "The last room is SQL. It was the smallest on the practice final, and it is very learnable points.",
        "The clauses must be written in this order: select, from, where, group by, having, order by, limit. But they run in a different order: from, where, group by, having, select, order by, limit. When you are stuck, write the query in the order it runs. Build the rows, drop rows, make groups, drop groups, compute columns, then sort and cut.",
        "Small syntax. Equality is a single equals sign. Strings use single quotes. As names a column. The default sort is ascending, and D E S C reverses it. An integer divided by an integer truncates, so multiply by one point zero if you need a decimal.",
        "A join makes every pairing of a row from one table with a row from the other. The condition keeps only the pairs that belong together. Forget the condition and you get every combination. On works only with the word join, never with a comma. With a comma, the condition goes in where. When both tables have a column with the same name, write table dot column. Joining n tables needs n minus one matching conditions.",
        "To compare rows of the same table, join it with itself under two aliases. A dot name less than b dot name keeps each pair once. Not equal keeps each pair twice.",
        "Aggregates collapse many rows into one value: count, sum, average, min and max. Count star counts rows. Group by makes one output row per group. Where filters rows before grouping, and cannot contain an aggregate. Having filters groups after grouping, and can. In a grouped query, select only the grouping columns and aggregates.",
        "The practice final asked for the most used keyword and how many students chose it. Per keyword means group by keyword, with count star. And for the top one, remember that SQL cannot nest aggregates, so max of count is not valid. Instead, order by count star descending, and limit one.",
        "What to watch: for each X, how many, total, and average all mean group by. A condition on a count or a sum belongs in having. The hard version is join first, then group, then sort and limit."
      ],
      see: "SELECT keyword, COUNT(*) AS total\n  FROM students\n  GROUP BY keyword\n  ORDER BY COUNT(*) DESC\n  LIMIT 1;\n\nSELECT park, COUNT(*) AS trails\n  FROM trails\n  WHERE miles < 5          -- rows, before grouping\n  GROUP BY park\n  HAVING COUNT(*) > 1;     -- groups, after"
    },
    {
      t: "Two more side doors: efficiency and web applications",
      kind: "Expect: name an order of growth, or run a list of messages through an update function",
      p: [
        "Two side doors are left, and both are short.",
        "The first is efficiency. Ask what happens to the number of steps when the input doubles. If it grows by one step, that is logarithmic, and it comes from halving the problem each time, like fast exponentiation or binary search. If it doubles, that is linear, one pass or one recursive call on n minus one. If it quadruples, that is quadratic, from nested loops over the input. And two or more recursive calls on n minus one is exponential, like plain Fibonacci.",
        "Watch for hidden costs. The word in on a list, slicing, and sum are each linear by themselves. For nested loops, multiply. For loops one after another, add.",
        "Memoization fixes repeated work in tree recursion. Keep a dictionary as a cache. Check the cache first, and store the answer before returning it. Rebind the same name to the memoized version, so the recursive calls inside hit the cache too.",
        "The second side door is web applications. A page is a tree of elements. H T M L gives the structure, C S S gives the appearance, and events such as clicks call handler functions.",
        "The pattern from lecture is model, view, update. The model is all of the app's data. View is a pure function from the model to the page. A user action sends a message. Update takes the current model and the message, and returns the next model, and the page is redrawn from it. Nothing edits the page directly.",
        "In Gleam, the model is a record type, and the messages are a custom type with one variant per user action. Update is a case with one arm per message, and each arm returns a new model, usually with record update syntax.",
        "If the exam gives you a list of messages, start from the initial model, apply update once per message, in order, and write the model after each one. If it asks you to add a feature, there are three places to touch. New data is a new field in the model. A new action is a new message variant with a new arm in update. And showing it is a new element in the view.",
        "What to watch: these are the same skills as the earlier rooms. A page is tree recursion. Update is a case on a custom type."
      ],
      see: "fn update(model: Model, msg: Msg) -> Model {\n  case msg {\n    UserAdded(m) -> Model(..model, sessions: [m, ..model.sessions])\n    UserReset -> Model(..model, sessions: [])\n  }\n}"
    },
    {
      t: "Walking back out: the game plan",
      kind: "How to spend 340 minutes, and the traps to check before you hand it in",
      p: [
        "You have seen every room. Here is how to walk the building tomorrow.",
        "On the first pass, answer everything you can do in a couple of minutes per part, and skip anything that fights back. The rooms are not in order of difficulty. SQL at the end and the interpreter in the middle are often faster points than the long problem in room three. On the second pass, take the long problems. With double time, you can afford to trace every answer once on the smallest example.",
        "For any problem you do not recognize, do five things. Read the doctests before the description, and work one by hand. Say the inputs, the output type, and the base case value. Name the pattern: digits, use it or skip it, two pointers, combine over branches, accumulate, or generate. Fill in the blanks whose shape is forced, like the base case and the return. Then run the smallest doctest through what you wrote.",
        "Never leave a blank empty. A correct base case and a correct skeleton earn points.",
        "Before you hand it in, check for the traps that cost the most. A list assigned the result of append is now None. Assignment makes an alias, not a copy. A return inside a loop ends on the first pass. A for loop over a dictionary gives keys. Range stops one short. Yield of a recursive call needs to be yield from. Self dot x equals self dot x plus one creates an instance attribute. In Gleam, there is no return, and nothing is modified. In SQL, an aggregate in where is an error, and belongs in having.",
        "If there is a bonus question at the end, it is worth no regular points. Do it last, and only after everything else is checked.",
        "The exam ends at three. Your CS 70 final starts at four, in Dwinelle 250. So when you walk out of Cory, CS 61A is finished. Eat something, drink water, and walk over. Do not review this exam in your head on the way.",
        "You know these rooms. You have been in all of them before. Go slowly, draw the boxes, and write what the code does, not what you expect it to do. Good luck tomorrow."
      ]
    }
  ]
};
