/*
  lessons/problem-solving.js: Lecture 17, Problem solving.
  Tree problems worked step by step, with the design recipe from the lecture.
*/
window.LESSONS["problem-solving"] = {
 "minutes": 18,
 "snippets": {
  "rules": "t = Tree(2, [Tree(1), Tree(1, [Tree(0), Tree(1)])])\n\nt.label          # the root's label\nt.branches       # the list of branches\nt.branches[1]    # a branch, which is a Tree\nis_leaf(t)       # does t have no branches?",
  "bigs": "def bigs(t):\n    \"\"\"Return the number of nodes in t that are larger than all their ancestors.\n    >>> a = Tree(1, [Tree(4, [Tree(4), Tree(5)]), Tree(3, [Tree(0, [Tree(2)])])])\n    >>> bigs(a)\n    4\n    \"\"\"\n    def f(a, x):\n        if a.label > x:\n            return 1 + sum([f(b, a.label) for b in a.branches])\n        else:\n            return sum([f(b, x) for b in a.branches])\n    return f(t, t.label - 1)",
  "recipe": "# 1. Data: what is the input? what does it look like in an example?\n# 2. Signature and purpose: what goes in, what comes out, in one sentence.\n# 3. Examples: work two or three by hand.\n# 4. Template: the shape of the code, from the shape of the data.\n# 5. Fill in the gaps, using the examples.\n# 6. Test it against the examples.",
  "big": "def count_big(t, n):\n    \"\"\"Return the number of paths in t that have a sum larger or equal to n.\n    >>> t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\n    >>> count_big(t, 3)\n    3\n    >>> count_big(t, 6)\n    2\n    \"\"\"\n    if is_leaf(t):\n        return one(t.label >= n)\n    else:\n        return sum([count_big(b, n - t.label) for b in t.branches])",
  "printbig": "def print_big(t, n):\n    def helper(t, p):\n        p = p + [t.label]\n        if is_leaf(t):\n            if sum(p) >= n:\n                print(p)\n        else:\n            for b in t.branches:\n                helper(b, p)\n    helper(t, [])",
  "only": "def only_paths(t, n):\n    if is_leaf(t) and t.label == n:\n        return t\n    new_branches = [only_paths(b, n - t.label) for b in t.branches]\n    if any(new_branches):\n        return Tree(t.label, [b for b in new_branches if b != None])"
 },
 "steps": [
  {
   "code": "rules",
   "hl": [
    3,
    4,
    5,
    6
   ],
   "say": "Lecture 17 is not about a new feature of Python. It is about how to attack an unfamiliar exam problem, using trees as the example. The first rule is to use only the tools the data gives you. For a tree you can ask for its label, its list of branches, one branch by index, and whether it is a leaf, and you can treat a tree as a value to pass or return. Every tree solution is built from these five moves.",
   "syntax": "Python notes: t.branches[1] is the second branch, because lists count from 0. A tree is created with Tree(label, [branches]).",
   "ask": {
    "type": "type",
    "q": "t = Tree(2, [Tree(1), Tree(1, [Tree(0), Tree(1)])]). What is t.branches[1].branches[0].label?",
    "answer": "0",
    "why": "t.branches[1] is the tree with label 1 and branches Tree(0) and Tree(1). Its first branch has label 0."
   }
  },
  {
   "code": "bigs",
   "hl": [
    2,
    3,
    4,
    5
   ],
   "say": "The first problem: count the nodes whose label is larger than every label above them (their ancestors). In the example, 1 (the root) counts, 4 counts, the 4 under it does not, since it is not larger than its parent 4, and the 5 counts. The 3 counts, 0 does not, 2 does not because 3 is above it. That is 4. Work the example by hand before writing anything, and mark the nodes that count."
  },
  {
   "code": "bigs",
   "hl": [
    8,
    9,
    10,
    11,
    12
   ],
   "say": "Now ask what a node needs to know. To decide whether it counts, it needs the largest label among its ancestors, so that information has to travel down. A function that only receives a tree cannot know it, so the solution writes a helper f(a, x) that takes a node and the largest ancestor label x. If a.label > x, this node counts for 1, and its branches are checked against the new largest, which is a.label. Otherwise it counts for 0 and the branches keep the old x. Either way, add up the answers of the branches.",
   "syntax": "Python notes: sum([... for b in a.branches]) adds up one number per branch. A def inside a def is a helper that can use the outer function's names.",
   "ask": {
    "type": "mc",
    "q": "Why does the helper take a second argument x?",
    "choices": [
     "The largest ancestor label has to be passed down from parent to child",
     "To count the leaves",
     "To avoid using recursion"
    ],
    "answer": 0,
    "why": "A node's answer depends on what is above it, and the only way down a tree is through the recursive calls, so the information travels as an argument."
   }
  },
  {
   "code": "bigs",
   "hl": [
    13
   ],
   "say": "The last line starts the process. The root has no ancestors, so it always counts, and it needs a starting x that is smaller than any label. The root's own label minus one does the job, because then a.label > x is true at the root. That is a trick worth keeping: choose the starting value so that the first test is true.",
   "ask": {
    "type": "type",
    "q": "Using bigs on Tree(5, [Tree(7), Tree(6, [Tree(6), Tree(9)])]). What does it return?",
    "answer": "4",
    "why": "5 counts (the root). 7 counts (7 > 5). 6 counts (6 > 5). The 6 below it does not (6 is not larger than its parent 6). 9 counts (9 is larger than 5 and 6). That is 4."
   }
  },
  {
   "code": "recipe",
   "say": "Lecture 17 gives a general process, taken from the book How to Design Programs. 1: understand the data, with an example. 2: write the signature (what comes in and goes out) and a one sentence purpose. 3: work examples by hand. 4: build a template from the shape of the data, which for a tree means 'if leaf: ..., else: do something with each branch'. 5: fill in the gaps using the purpose and the examples. 6: test against the examples. On an exam, steps 1 to 3 are free: the doctest is usually already given, and working it by hand is the quickest way to find what the answer needs to track."
  },
  {
   "code": "big",
   "hl": [
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "say": "Second problem, from a Fall 2015 final: count the paths from the root to a leaf whose labels add up to at least n. First the signature: it takes a tree and a number, and returns a number. Then the data. A path always ends at a leaf, so a leaf is the base case: that single path has the sum t.label, and counts if t.label >= n. The one() in the starter turns True into 1 and False into 0. For a branch node, every path goes through exactly one branch, so add up the answers for the branches. The key move: after taking the root, the branches only need to reach n - t.label, so the target shrinks as you go down.",
   "ask": {
    "type": "type",
    "q": "t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])]). What does count_big(t, 6) return?",
    "answer": "2",
    "why": "The paths are 1,2 (sum 3), 1,3,4 (sum 8) and 1,3,5 (sum 9). Two of them are at least 6."
   }
  },
  {
   "code": "printbig",
   "hl": [
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "say": "Third: the same idea, but print the paths instead of counting them. Now you need the path itself, so a helper carries it down as a list p. At each node, make a longer list with p + [t.label] (a new list, so the caller's list is not changed). At a leaf, print p if sum(p) >= n. Otherwise call the helper on each branch. The first call passes the empty list. Notice the shape: the information that travels down, the path, is the second argument of the helper.",
   "syntax": "Python notes: p + [x] makes a new list. p.append(x) would change p itself and the other branches would see it, which is a classic mistake here.",
   "ask": {
    "type": "mc",
    "q": "Why is the path extended with p + [t.label] and not p.append(t.label)?",
    "choices": [
     "Appending would change the list that every other branch also uses",
     "append is slower",
     "append does not work on lists"
    ],
    "answer": 0,
    "why": "All the branches of a node receive the same p. If one branch changed it, the next branch would start from the wrong path."
   }
  },
  {
   "code": "only",
   "hl": [
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "say": "Fourth, from a Fall 2023 midterm: return a new tree that keeps only the nodes on a root-to-leaf path whose labels sum to n, or None if there is no such path. The base case is a leaf whose label is exactly n: return it. Otherwise solve each branch for n - t.label, getting a list of results, each a tree or None. If any of them is a tree, this node is on a good path, so return a new Tree with its label and just the branches that are not None. If none is, the function falls off the end and returns None.",
   "ask": {
    "type": "mc",
    "q": "Why does the function end without a return when no branch works?",
    "choices": [
     "A function that returns nothing gives None, which is the wanted answer",
     "It is a mistake",
     "Python raises an error"
    ],
    "answer": 0,
    "why": "The question asks for None in that case, and falling off the end of a function returns None."
   }
  },
  {
   "code": "recipe",
   "say": "Take these habits to the exam. Work the doctest by hand first. Ask what a node needs to know and where that information has to come from: a parent (pass it down as an argument), or the children (return it up). Write the base case first. If you are stuck on code, write the part you do know, since partial credit is real. And test by tracing one small example through your code before you finish. The practice problems below are the same kind of question, so do them before moving on."
  }
 ],
 "check": [
  {
   "type": "type",
   "q": "t = Tree(3, [Tree(1), Tree(4, [Tree(1), Tree(5)])])\nHow many leaves does t have?",
   "answer": "3",
   "why": "The leaves are the trees with no branches: Tree(1), Tree(1) and Tree(5). The 4 has branches, so it is not a leaf."
  },
  {
   "type": "mc",
   "q": "In bigs, what does the helper's second argument x stand for?",
   "choices": [
    "The largest label among the node's ancestors",
    "The number of nodes counted so far",
    "The depth of the node"
   ],
   "answer": 0,
   "why": "It is passed down so each node can compare itself with everything above it."
  },
  {
   "type": "mc",
   "q": "In count_big, what is the target for the branches when the current node has label 3 and the target is 10?",
   "choices": [
    "7",
    "13",
    "10"
   ],
   "answer": 0,
   "why": "The root contributes 3 to every path below it, so the rest of each path must add up to 10 - 3 = 7."
  },
  {
   "type": "mc",
   "q": "Which step of the design recipe comes first?",
   "choices": [
    "Understand the data and work an example",
    "Write the code",
    "Run the tests"
   ],
   "answer": 0,
   "why": "The recipe starts with the data and examples. The code comes after the template."
  },
  {
   "type": "mc",
   "q": "In only_paths, what should be returned for a leaf whose label is not equal to the remaining target?",
   "choices": [
    "None (nothing is returned)",
    "The leaf",
    "Tree(0)"
   ],
   "answer": 0,
   "why": "This leaf is not on a good path. The function falls through to the end and returns None."
  },
  {
   "type": "type",
   "q": "path = [1, 3]\nbigger = path + [5]\nlen(path)",
   "answer": "2",
   "why": "path + [5] builds a new list. path is not changed, so its length is still 2."
  }
 ],
 "deepen": [
  {
   "id": "ps_bigs",
   "title": "Bigs",
   "source": "Original question",
   "desc": "Return the number of nodes in t whose label is larger than the labels of all of their ancestors. The root has no ancestors, so it always counts. Tree and is_leaf are already defined for you.",
   "starter": "def bigs(t):\n    \"\"\"Return the number of nodes in t that are larger than all their ancestors.\n    >>> a = Tree(1, [Tree(4, [Tree(4), Tree(5)]), Tree(3, [Tree(0, [Tree(2)])])])\n    >>> bigs(a)\n    4\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def bigs(t):\n    def f(a, x):\n        if a.label > x:\n            return 1 + sum([f(b, a.label) for b in a.branches])\n        else:\n            return sum([f(b, x) for b in a.branches])\n    return f(t, t.label - 1)",
   "tests": "a = Tree(1, [Tree(4, [Tree(4), Tree(5)]), Tree(3, [Tree(0, [Tree(2)])])])\nassert bigs(a) == 4\nassert bigs(Tree(5)) == 1\nassert bigs(Tree(5, [Tree(7), Tree(6, [Tree(6), Tree(9)])])) == 4\nassert bigs(Tree(9, [Tree(1), Tree(2, [Tree(3)])])) == 1\nassert bigs(Tree(1, [Tree(2, [Tree(3, [Tree(4)])])])) == 4",
   "hints": [
    "Each node needs to know the largest label above it. Write a helper that takes a node and that value.",
    "If the node's label is larger than the value, it counts 1, and its branches get the node's label as their new value.",
    "Start with t.label - 1, so the root always counts."
   ],
   "explain": "The answer depends on what is above a node, so it is passed down as an argument. The counts come back up as sums."
  },
  {
   "id": "ps_count_big",
   "title": "Paths that are big enough",
   "source": "Original question",
   "desc": "Return the number of paths from the root of t to a leaf whose labels add up to at least n. Tree and is_leaf are already defined for you.",
   "starter": "def count_big(t, n):\n    \"\"\"Return the number of paths in t that have a sum larger or equal to n.\n    >>> t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\n    >>> count_big(t, 3)\n    3\n    >>> count_big(t, 6)\n    2\n    >>> count_big(t, 9)\n    1\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def count_big(t, n):\n    if is_leaf(t):\n        if t.label >= n:\n            return 1\n        return 0\n    return sum([count_big(b, n - t.label) for b in t.branches])",
   "tests": "t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\nassert count_big(t, 3) == 3\nassert count_big(t, 6) == 2\nassert count_big(t, 9) == 1\nassert count_big(t, 10) == 0\nassert count_big(Tree(4), 4) == 1\nassert count_big(Tree(4), 5) == 0",
   "hints": [
    "A leaf is a path of one node. When is it big enough?",
    "For a node with branches, every path goes through exactly one branch, so add the branches' counts.",
    "After using t.label, the branches only need to reach n - t.label."
   ],
   "explain": "The target shrinks as you go down, so no list of labels is needed. The leaf checks whether what is left is enough."
  },
  {
   "id": "ps_print_big",
   "title": "Print the big paths",
   "source": "Original question",
   "desc": "Print each path from the root to a leaf whose labels add up to at least n, as a list, from left to right. Tree and is_leaf are already defined for you.",
   "starter": "def print_big(t, n):\n    \"\"\"Print the paths in t that have a sum larger or equal to n.\n    >>> t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\n    >>> print_big(t, 3)\n    [1, 2]\n    [1, 3, 4]\n    [1, 3, 5]\n    >>> print_big(t, 6)\n    [1, 3, 4]\n    [1, 3, 5]\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def print_big(t, n):\n    def helper(t, p):\n        p = p + [t.label]\n        if is_leaf(t):\n            if sum(p) >= n:\n                print(p)\n        else:\n            for b in t.branches:\n                helper(b, p)\n    helper(t, [])",
   "tests": "import io, contextlib\ndef run(t, n):\n    out = io.StringIO()\n    with contextlib.redirect_stdout(out):\n        print_big(t, n)\n    return out.getvalue()\nt = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\nassert run(t, 3) == '[1, 2]\\n[1, 3, 4]\\n[1, 3, 5]\\n'\nassert run(t, 6) == '[1, 3, 4]\\n[1, 3, 5]\\n'\nassert run(t, 9) == '[1, 3, 5]\\n'\nassert run(t, 20) == ''\nassert run(Tree(7), 7) == '[7]\\n'",
   "hints": [
    "The path so far has to travel down, so write a helper with a second argument p.",
    "Make a new list: p = p + [t.label]. Do not use append.",
    "At a leaf, print p if sum(p) >= n. Otherwise call the helper on every branch. Start with []."
   ],
   "explain": "The helper carries the path down. Because p + [x] makes a new list, every branch begins with the right path."
  },
  {
   "id": "ps_only_paths",
   "title": "Only the good paths",
   "source": "Original question",
   "desc": "Return a new Tree that only has the nodes of t that lie on a path from the root to a leaf whose labels sum to n, or None if there is no such path. A leaf alone is a path. Tree and is_leaf are already defined for you.",
   "starter": "def only_paths(t, n):\n    \"\"\">>> t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\n    >>> only_paths(t, 8) == Tree(1, [Tree(3, [Tree(4)])])\n    True\n    >>> only_paths(t, 9) == Tree(1, [Tree(3, [Tree(5)])])\n    True\n    >>> only_paths(t, 2) is None\n    True\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def only_paths(t, n):\n    if is_leaf(t) and t.label == n:\n        return t\n    new_branches = [only_paths(b, n - t.label) for b in t.branches]\n    if any(new_branches):\n        return Tree(t.label, [b for b in new_branches if b != None])",
   "tests": "t = Tree(1, [Tree(2), Tree(3, [Tree(4), Tree(5)])])\nassert only_paths(t, 8) == Tree(1, [Tree(3, [Tree(4)])])\nassert only_paths(t, 9) == Tree(1, [Tree(3, [Tree(5)])])\nassert only_paths(t, 3) == Tree(1, [Tree(2)])\nassert only_paths(t, 2) is None\nassert only_paths(Tree(5), 5) == Tree(5)\nassert only_paths(Tree(5), 4) is None",
   "hints": [
    "A leaf is good exactly when its label equals what is left of n.",
    "Solve every branch for n - t.label. Each answer is a tree or None.",
    "If any answer is a tree, return a Tree with the label and the answers that are not None. Otherwise return nothing (None)."
   ],
   "explain": "Each call returns a tree or None. The parent keeps the good ones and returns None when there are none."
  }
 ]
};
