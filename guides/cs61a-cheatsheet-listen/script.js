window.RECAP = {
  id: "cs61a-cheatsheet",
  title: "CS 61A Cheat Sheet, read aloud",
  chapters: [
    {
      t: "How to use this",
      kind: "The cheat sheet, box by box, with where each one earns points",
      p: [
        "This is your CS 61A cheat sheet, read in order, unit by unit. For every box I will say two things. What the rule is, and where on the exam you will reach for it.",
        "Keep in mind the eight kinds of question from the practice final. What Would Python Display. The box and pointer copy puzzle. The long problem with lists, iterators, tree recursion and generators. The tree problem. The interpreter. Gleam next to Python linked lists. Classes. And SQL. When I say where a box is needed, I mean one of those.",
        "As you listen, notice which boxes you could not have said yourself. Those are the ones that belong on your three note sheets."
      ]
    },
    {
      t: "Unit 1: Functions and control",
      kind: "Needed in: What Would Python Display, and every blank you fill in",
      p: [
        "Box one, evaluating a call. Evaluate the operator, evaluate the operands left to right, then apply. Nested calls finish inside out. You need this on every single line of What Would Python Display, and again in the interpreter question, because eval follows exactly this order.",
        "Box two, print versus return. Print displays and gives back None. Return hands back a value and displays nothing. A function with no return gives None. You need this whenever a print sits inside another call. Print of print of one, comma two, shows one, and then None two.",
        "Box three, numbers. Slash always gives a float. Double slash floors. Percent is the remainder. N percent ten is the last digit, and n double slash ten is everything but the last digit. You need this for any problem about digits.",
        "Box four, truthiness and short circuiting. The false values are False, zero, None, the empty string, and empty containers. And returns the first false operand, or the last one. Or returns the first true operand, or the last one. Both stop early. You need this when a display question mixes and, or, with something that would be an error, like dividing by zero.",
        "Box five, if and while. Only the first true branch runs. A return inside a loop leaves the whole function. You need this to check your own loops: something in the body must move toward the exit.",
        "Box six, assignment. In x comma y equals y comma x, the right side is fully evaluated first. A def statement binds a name and does not run the body.",
        "Box seven, doctests and pure functions. The line after the prompt is exactly what must display. You need this on every fill in the blank, because the doctest is the specification.",
        "Box eight, names are looked up when the body runs. A function sees the value a name has at call time, not at definition time. This was the heart of the first practice final question. A lambda that uses x reads x when it is called. A lambda that was called immediately has already locked its value in. Lazy map follows the same rule."
      ]
    },
    {
      t: "Unit 2: Higher-order functions and environments",
      kind: "Needed in: What Would Python Display, environment diagrams, and the interpreter",
      p: [
        "Box one, functions as values. A function can take functions and return functions. The returned function remembers the frame where it was defined. You need this any time you see two pairs of parentheses in a row, like make adder of three, of four.",
        "Box two, lambda. A function with one return expression and no name. Its parent is the frame where the lambda was evaluated, and its body does not run until it is called.",
        "Box three, f versus f with parentheses, and composing. The bare name is the function. With parentheses you call it now. For f of f of x, do the inner call first and write the intermediate value down. Your cheat sheet marks this as a miss from your midterm two diagnostic, so slow down here.",
        "Box four, currying. A two argument function becomes a chain of one argument functions. Count the pairs of parentheses. Each pair is one call.",
        "Box five, the environment diagram rules. A call opens a new frame. The parent is the frame where the function was defined. Parameters are bound, then the body runs. Lookup walks from the current frame up through parents to Global. Assignment binds in the current frame only. You need this for any diagram, and it is the same rule the interpreter uses for user defined functions.",
        "Box six, state without arguments. An inner function can change a mutable object from its parent frame, like the first slot of a list. Plain assignment would create a new local name instead. You need this when a question says a function remembers, or keeps track.",
        "Box seven, decorators. At trace above def square means square equals trace of square. Same shape as make adder: a def inside a def, returning the inner one.",
        "Box eight, common errors. A name error means the name is bound nowhere on the path. A type error means the wrong number of arguments, or calling something that is not a function. An unbound local error means the name is assigned somewhere in this function and read before that. You need this when a display question's answer is Error."
      ]
    },
    {
      t: "Unit 3: Recursion and tree recursion",
      kind: "Needed in: the long problem, the tree problem, and every Gleam function",
      p: [
        "Box one, the recipe. A base case with no recursive call. A recursive call on something smaller, which you trust. A way to combine. You need this everywhere, and in Gleam it is the only kind of loop there is.",
        "Box two, digits and counting down. One recursive call, shrinking one step. Sum of digits is the last digit plus the sum of digits of the rest. Check the base case with the smallest legal input.",
        "Box three, use it or skip it. Each element is either included or not. Check success first, then failure. Add the count that uses the first item to the count that skips it. You need this for any question that says how many ways, subsets, subsequences, or choices. The practice final's feasible question was this, with any in place of plus.",
        "Box four, count partitions. Ways to make n with parts up to m is, use a part of size m and keep m, plus, never use m and lower it by one. To forbid repeats, lower m in the branch that uses it too.",
        "Box five, carrying extra state. When the rule depends on a budget, a count, or the previous item, add a parameter and update it in the branch that spends it. A helper keeps the original signature. You need this whenever the docstring adds a constraint like at most k.",
        "Box six, paths. The last step was one of a few options, so the total is the sum over those options. To return the actual answers and not a count, build lists by putting this item in front of each result from the recursive call.",
        "And the exam box. Pick the combiner from the question. Add for counting. Max or min for best. Any or all for exists and for every. List concatenation for all of them. Find the base case from the return type."
      ]
    },
    {
      t: "Unit 4: Sequences, containers and dictionaries",
      kind: "Needed in: the one-line blanks of the long problem and the tree problem",
      p: [
        "Box one, lists, indexing and slicing. A slice always builds a new list and never raises an error for being out of range. S from one onward is the rest. Negative one is the last item. You need this for recursion on a list, and in the copy puzzle, where a slice means a new outer box.",
        "Box two, for and range. Loop over values when you only need items. Loop over indices when you need positions or neighbors. Range of n stops at n minus one.",
        "Box three, list comprehensions. The output expression first, then the for, then an optional filter. Your cheat sheet flags a diagnostic miss here: one star doubles, two stars squares. You need comprehensions in nearly every tree blank, as in, some function of b, for b in the branches.",
        "Box four, aggregating. Sum, max, min, all, any, sorted. Max with a key returns the item, not the key's value. All of an empty list is True, and any of an empty list is False. You need max or min with a key when the question says closest to, or largest by. The practice final's tree question used min over dictionary keys with a key function.",
        "Box five, strings and tuples. Both are immutable. Strings slice like lists. A tuple can be a dictionary key, and a list cannot.",
        "Box six, dictionaries. A for loop gives keys. In checks keys. Square brackets on a missing key is a key error, and get with a default is the safe lookup. Pop removes a key and returns its value. You need get when you are grouping or counting into a dictionary.",
        "Box seven, more built ins. Index, count, sorted with reverse or a key, split and join for strings, zip and enumerate. You need count and index when the question is about positions of a symbol, like the question marks in the practice final's equations."
      ]
    },
    {
      t: "Unit 5: Linked lists and trees",
      kind: "Needed in: the tree problem, and the Python half of Gleam versus Python",
      p: [
        "Box one, data classes. The constructor is built from the listed fields, and you read fields with a dot.",
        "Box two, Link. A linked list is the empty tuple, or a first value and a rest. Test is instance of Link before touching first or rest. You need this in the Gleam versus Python question, every time.",
        "Box three, walking a linked list. Recursively, it is first plus the answer for the rest. With a loop, it is while s is a Link, update, then move to the rest. Advance one node at a time.",
        "Box four, building a new linked list. Return the empty tuple at the end, and wrap each kept value in a new Link around the recursive result.",
        "Box five, merging two sorted lists. Advance only the side whose first value you used. You need this shape for any two pointer problem. The practice final moved one pointer k steps ahead, then walked both together.",
        "Box six, Tree. A label and a list of branches. A leaf has no branches. Branches are indexed from zero, which your cheat sheet marks as a diagnostic miss.",
        "Box seven, the tree patterns. Handle this node, recurse on every branch in a comprehension, and combine. Often no base case is needed, because a leaf's comprehension is empty.",
        "Box eight, paths from the root. Either pass what you have collected so far down as an argument, or build each path on the way back up by putting this label in front.",
        "Box nine, the moves, and pruning. First decide whether the function returns, prints, or changes something. When the answer needs information from above, pass it down in a helper. To prune, build the new branches and keep only the ones you want. Inside the loop you hold a parent and a child, so ask which one each test is about.",
        "Box ten, the design recipe. Write the template from the shape of the data first: if it is a leaf, something, otherwise something with each branch. On the exam that template earns points and shows you what each blank is for."
      ]
    },
    {
      t: "Unit 6: Mutation",
      kind: "Needed in: the copy puzzle, and any display question with lists",
      p: [
        "Box one, the list methods. Append adds one item at the end. Extend adds each item of another list. Insert puts an item at an index. Pop removes and returns an item. Remove deletes the first equal item. They all return None except pop. And plus equals on a list mutates it, like extend. You need this table for the copy puzzle, line by line.",
        "Box two, aliasing versus copying. Assignment never copies. A slice, the list function, or a comprehension makes a shallow copy: a new outer list whose inner lists are still shared. This is the whole practice final question two.",
        "Box three, is versus double equals. Double equals compares contents. Is asks whether it is the same object.",
        "Box four, append versus extend with nesting. Appending a list stores an arrow to that same list, so later changes to it show through. Extending copies the item arrows.",
        "Box five, mutating inside a function. The parameter is another name for the caller's list. Methods and index assignment are seen by the caller. S equals s plus something builds a new list and the caller sees nothing. You need this when a question says mutate in place versus return a new list.",
        "Box six, dictionaries mutate too, and are shared the same way. Do not add or remove keys while looping over one.",
        "Box seven, the mutable default and tuples. A default list is made once, when the function is defined, so it grows across calls. A tuple cannot change, but a list inside it can.",
        "Box eight, the two columns. Changes the object: append, extend, index assignment, plus equals, pop, remove, sort, reverse. Makes a new object: plus, a slice, list, a comprehension, sorted. Plain assignment only re points a name. Draw one box per list and never redraw it."
      ]
    },
    {
      t: "Unit 7: Classes, attributes and inheritance",
      kind: "Needed in: the classes question, and display questions with objects",
      p: [
        "Box one, the class statement. Class attributes sit at the class level and are shared. Instance attributes are set on self in init. Calling the class makes a new instance and passes it to init for you.",
        "Box two, attribute lookup. Instance first, then its class, then each base class going up. First match wins. Reading falls through to the class. Assigning through an object always writes on the instance.",
        "Box three, instance versus class assignment. Once an instance has its own attribute, changes to the class no longer show through it. The trap is self dot total equals self dot total plus one, which reads the class value and writes an instance attribute. To update shared state, go through the class name. You need this for the practice final's students question, where the list of all groups lived on the class.",
        "Box four, inheritance and overriding. A subclass gets everything it does not override. Super dot method runs the base version, but self is still the subclass instance, so attribute lookups start from the subclass again.",
        "Box five, super init. If the subclass defines init, the base init does not run unless you call it.",
        "Box six, s t r and repr. Print uses s t r. The prompt uses repr, and so do items shown inside a list. If only repr exists, print uses it too. You need this for display questions with objects.",
        "Box seven, is a versus has a. Inherit when one thing is a kind of another. Store an attribute when one thing owns another. Give each instance its own list in init, because a list on the class is shared by all.",
        "Box eight, bound methods. Through an instance, self is filled in. Through the class name, you pass the object yourself. Count the arguments.",
        "Box nine, multiple inheritance. Lookup goes to the class, then its bases left to right as listed.",
        "Box ten, read the doctest as the spec. Every displayed value tells you an attribute or method that must exist. Quotes mean repr of a string. No quotes means it was printed."
      ]
    },
    {
      t: "Unit 8: Iterators and generators",
      kind: "Needed in: the long problem, and display questions that call next",
      p: [
        "Box one, iter and next. An iterator is one pass with a position. Next returns the item and moves on. A used up iterator gives an empty list, and next on it raises stop iteration. Iter of an iterator is the same iterator.",
        "Box two, the lazy built ins. Map, filter, zip and reversed return iterators and do no work until asked. Changing the underlying list before draining changes what comes out. You need this in display questions.",
        "Box three, generator functions. Calling one does not run the body. Each next runs to the following yield. Reaching the end raises stop iteration.",
        "Box four, yield versus yield from. Yield hands out one value. Yield from hands out every value of an iterable. Recursive generators need yield from the recursive call. You need this whenever the question says, write a generator that yields all of something.",
        "Box five, recursive generators. It is tree recursion where you yield each answer and do not count. Loop over the recursive results when you must change each one. Use yield from when you pass them through.",
        "Box six, the display checklist. Creating a generator prints nothing. A print between two yields happens on the next request.",
        "Box seven, infinite generators and first match. A generator can run forever because it only works when asked. Next of filter gives the first item that passes. Never call list on an infinite one.",
        "Box eight, shared iterators. Two names for one iterator share a position. One iterator passed to two helpers is consumed by both. That was the practice final's trick: the same iterator was handed to a helper twice, and the second call continued where the first stopped. Draw an arrow for each iterator and move it on every next."
      ]
    },
    {
      t: "Unit 9: Efficiency",
      kind: "Needed in: a short order of growth part, or add memoization",
      p: [
        "Box one, memoization. A cache dictionary. If the argument is not in the cache, compute and store it. Return the cached value. Rebind the same name, so the recursive calls inside use the cache. You need this when the question says the function repeats the same subproblems.",
        "Box two, orders of growth. Constant is fixed work, like indexing or a dictionary lookup. Logarithmic halves the problem each step. Linear is one pass, or one recursive call on n minus one. Quadratic is nested loops over n. Exponential is two or more recursive calls on n minus one. The test is to double n. One more step is logarithmic. Double the steps is linear. Four times is quadratic.",
        "Box three, fast exponentiation. Compute the half once and reuse it. Calling it twice would be linear again.",
        "Box four, counting calls. Draw the call tree for a small input and count nodes. Slicing copies the list, so recursion that slices at every step does linear work per call.",
        "Hidden costs to remember: in on a list, slicing, and sum are each linear."
      ]
    },
    {
      t: "Unit 10: Gleam, functional programming",
      kind: "Needed in: Gleam versus Python, the interpreter, and web applications",
      p: [
        "Box one, functions and types. No return keyword. The last expression is the result. Every parameter and the result have a type. Echo prints. You need this to read any Gleam code on the exam.",
        "Box two, operators that differ from Python. Integer operators are plain. Float operators carry a dot. Strings use double quotes and join with the less than, greater than symbol. Booleans are capital True and False with double ampersand, double bar and exclamation mark. Slash on integers is integer division. Group with braces, not parentheses. You need this when translating a Python expression.",
        "Box three, let, immutability and shadowing. Nothing is modified. A second let with the same name is a new variable for the code after it. A function keeps the value it captured. You need this for what does this Gleam program print.",
        "Box four, case replaces if. Patterns are tried top to bottom, first match wins. A guard adds a condition. Alternatives are separated by a bar. Underscore catches everything. The arms must cover every possibility and give the same type. You need this in every Gleam blank.",
        "Box five, anonymous and higher order functions. F n, parameters, body in braces. A lowercase type name means any type, the same one everywhere it appears. The practice final's zip map had three of those.",
        "Box six, recursion in place of loops. There is no while and no for.",
        "Box seven, tail recursion with an accumulator. A call is a tail call when it is the last thing the function does. Carry the running answer in a parameter. Then Gleam discards each finished frame and runs in constant space. Python keeps every frame. You need this if a part asks which version is tail recursive, or asks you to rewrite one.",
        "Box eight, the pipe. The value on the left becomes the first argument of the call on the right."
      ]
    },
    {
      t: "Unit 11: Gleam lists, types and immutable data",
      kind: "Needed in: Gleam versus Python, and the types behind the interpreter",
      p: [
        "Box one, lists and list patterns. A Gleam list is a linked list. Empty brackets for empty. First, comma, dot dot rest, for a first item and the rest. To prepend, write the new item, then dot dot, then the old list. You need this in every Gleam list function.",
        "Box two, more patterns. One underscore in brackets is exactly one item. Two names is exactly two. A pattern can carry a guard. Put specific patterns above general ones.",
        "Box three, the standard library. Map, filter, fold, length, reverse, append and flatten. The list comes first, the function second. Fold takes the list, a starting value, and a function of the running total and the item. You need these because Gleam answers are built from them, not from counters. Count of matching pairs became length of filter.",
        "Box four, custom types. A value is exactly one of the type's variants, and variants can carry fields. You need this to read the interpreter's expression and value types.",
        "Box five, matching on variants. One arm per variant, pulling fields out by position.",
        "Box six, recursive types. A Gleam tree has a label and a list of trees, the same shape as the Python one.",
        "Box seven, Result. A function that can fail returns Ok with a value, or Error with a reason, and the caller matches both. List first and dictionary get both return a Result. You need this in the interpreter, where eval returns a Result.",
        "Box eight, tuples, records and dictionaries. A tuple is written with a hash sign and parentheses. Record update copies a record with one field changed. Dictionary insert returns a new dictionary.",
        "Box nine, carrying state without mutation. Pass the dictionary so far as a parameter and hand the new one to the next call. You need this to translate any Python loop that mutated something.",
        "Box ten, memoizing without mutation. Return the answer together with the updated cache, and thread that cache into the next call.",
        "Box eleven, small things. Let assert crashes if the pattern does not match. Nil is the nothing value. Pub makes a function visible to other modules."
      ]
    },
    {
      t: "Unit 12: Interpreters",
      kind: "Needed in: the interpreter question, start to finish",
      p: [
        "Box one, from text to value. Parsing turns characters into a tree. Analysis checks it. Execution walks it.",
        "Box two, programs as data. An expression is a tree. Leaves are numbers and names. Inner nodes are operations and calls. Parentheses disappear, because the tree's shape carries the grouping. You need this for the first part of the interpreter question: write this expression as a value of the expression type. On the practice final, square of three plus five was a Call of the name square, holding a Call of the name plus, holding two integer literals.",
        "Box three, environments as frames. A frame has bindings, and a local frame has a parent. Lookup checks the current frame, then the parent, up to Global. A local binding shadows a global one.",
        "Box four, eval. It takes an expression and an environment and returns a value. One arm per kind of expression, recursing on the parts.",
        "Box five, apply. It takes an operation or function, and arguments that are already evaluated, and produces the result. The order for a call is: evaluate the operator, evaluate the operands left to right, bind them to the parameters in a new frame, and evaluate the body there. Built ins skip the last two steps.",
        "Box six, the full picture. A number is itself. A name is looked up. A call is eval, eval, then apply. An anonymous function becomes a function value that remembers the current environment. And a user defined function's new frame has, as its parent, the environment where the function was created.",
        "Box seven, evaluated versus applied. Evaluated means eval was called on it, even if it then failed. Applied means every operand finished first. For f of one plus two, comma g of x, nine things are evaluated, and three are applied, in the order plus, g, f. You need this for the counting part. Draw the tree: one eval per node, one apply per call node. If an operand errors, the call around it is never applied."
      ]
    },
    {
      t: "Unit 13: Browsers and applications",
      kind: "Needed in: a possible model, view, update part",
      p: [
        "Box one, the three languages. H T M L is structure, a tree of elements. C S S is appearance, chosen by selectors, and a class selector starts with a dot. JavaScript is behavior, run on events like clicks.",
        "Box two, the page as a tree type. A node is either text, or an element with a tag, a class, and children. A function over a page has one arm for text and one arm for an element that recurses on its children. You need this if they ask you to count or collect something on a page. It is tree recursion again.",
        "Box three, model, view, update. The model is all the data. View turns the model into the page. A user action sends a message. Update takes the model and the message and returns the next model. Nothing edits the page directly.",
        "Box four, the types. The model is a record. The message type has one variant per user action. Update is a case with one arm per message, returning a new model with record update syntax. You need this for what is the model after these messages: start from the initial model and apply update once per message, writing the model each time.",
        "Box five, view and wiring. An element is a list of attributes and a list of children. On click names the message a click sends. To add a feature, there are three places: a field in the model, a variant and an arm for the action, and an element in the view."
      ]
    },
    {
      t: "Unit 14: SQL",
      kind: "Needed in: the SQL question",
      p: [
        "Box one, the shape of a query. Written in this order: select, from, where, group by, having, order by, limit. Run in this order: from, where, group by, having, select, order by, limit. You need the written order to place a blank, and the run order to work out what a query outputs.",
        "Box two, select, filter, sort. One equals sign for equality. Single quotes for strings. As renames. Ascending by default, D E S C to reverse.",
        "Box three, expressions and new tables. A column can be any expression of the row. Two bars join strings. Integer division truncates, so multiply by one point zero. Create table, as, select, saves a result under a name.",
        "Box four, joins. Every pairing of rows, filtered by the condition. On works only with the word join. With a comma, put the condition in where. Write table dot column when both tables share a column name. You need this the moment a question mentions two tables. The practice final joined students to discussions on the discussion number.",
        "Box five, joining a table with itself. Two aliases. Less than between the names keeps each pair once. You need this for pairs, siblings, or taller than.",
        "Box six, three tables need two matching conditions. In general, n tables need n minus one.",
        "Box seven, aggregation. Count, sum, average, min, max. With no group by, the whole table is one group and you get one row.",
        "Box eight, group by and having. One output row per group. Where filters rows before grouping and cannot hold an aggregate. Having filters groups afterwards and can. In a grouped query, select only the grouping columns and aggregates. You need this whenever you hear for each, how many, total, or average.",
        "Box nine, join, then group. Attach the extra columns with a join, group by the entity, aggregate, then sort and limit for the top few. And remember that you cannot nest aggregates, so the top one is order by count star descending, limit one."
      ]
    },
    {
      t: "Unit 15: Strategy, and what to copy onto your sheets",
      kind: "Needed in: the whole exam",
      p: [
        "The last unit is not tested directly. It is how you use everything else.",
        "For a problem you do not recognize: read the doctests first and work one by hand. Say the inputs, the output type, and the base case value. Name the pattern. Fill in the blanks whose shape is forced. Run the smallest doctest through your answer.",
        "The trap list. A list assigned the result of append is None. B equals a is an alias. Square brackets on a missing key is an error. A return inside a loop ends on the first pass. Print of a function with no return shows None. A for loop over a dictionary gives keys. Range stops one short. Yield of a recursive call needs yield from. Self dot x equals self dot x plus one makes an instance attribute.",
        "The which tool list. How many ways means tree recursion. All the ways means a generator or list building recursion. For each node means a comprehension over the branches. In place means mutation and returning None. Remembers means a closure or an instance attribute. Repeated subproblems means memoize. One of several kinds, in Gleam, means a custom type and a case. For each group, in SQL, means group by.",
        "The side by side table. Python def is Gleam f n with types. If is case. A loop is recursion or map and fold. First and rest on a Link is first, dot dot rest. None and exceptions become Result. Mutating in place becomes building a new value.",
        "So what goes on your three sheets? Not the interpreter types, because the staff study guide prints them. Put down the things you had to stop and think about tonight. For most people that is the mutation columns, the class versus instance trap, yield from, the Gleam operators and patterns, the eval and apply order, and the SQL clause order with where versus having.",
        "That is the whole cheat sheet. If a box surprised you, go back to its chapter and hear it once more. Then stop, and sleep."
      ]
    }
  ]
};
