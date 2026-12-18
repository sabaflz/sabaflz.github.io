window.RECAP = {
  id: "cs61a-evaluator",
  title: "The Animator Evaluator",
  chapters: [
    {
      t: "Why this one matters",
      kind: "The project page says questions about this code will be on the final",
      p: [
        "This is the interpreter you wrote for phase one of the Animator project, in the file evaluator dot gleam. The project page says that questions about this implementation will appear on the final exam. The practice final had one, worth seven points.",
        "The types are printed on the final study guide, so you do not need to memorize spelling. You need to know what each piece means and what eval and apply do with it. There are four types, two main functions, and five facts that are easy to test."
      ]
    },
    {
      t: "The four types",
      kind: "Expect: write this program as an Expr, or write the Value it produces",
      p: [
        "First, Expr. An Expr is a piece of program text stored as data. A name is Var. A number is Literal Int. A function call is Call, holding the function expression and a list of operand expressions. There are also Lambda for an anonymous function, Let for naming a value, Case for pattern matching, and Literal List.",
        "Operators are not special. Three plus five is a Call whose function is Var of the plus sign, with operands Literal Int three and Literal Int five. So square of three plus five is a Call of Var square, holding that inner Call in its operand list.",
        "Second, Value. A Value is a result. V Int for an integer, V Bool for a boolean, V List for a list, V Data for a record like a point, and V Func for a function. Keep the two apart. Literal Int three is program text. V Int three is the answer.",
        "Third, Callable, which is what sits inside a V Func. It is either a Builtin, which carries a run function, or a User F n, which carries its parameter names, its body as an Expr, and the environment where it was created.",
        "Fourth, Env. An environment is a chain of frames. A Local frame has bindings and a parent. The chain always ends in the Global frame."
      ],
      see: "Expr      Var(name)  LiteralInt(n)  LiteralBool(b)  LiteralList(elems, rest)\n          Call(fn_expr, operands)  Lambda(params, body)\n          Case(subject, arms)  Let(name, value, body)  FieldAccess  At\nValue     VBool  VInt  VList  VData(tag, fields)  VFunc(Callable)\nCallable  Builtin(name, num_args, run)\n          UserFn(name, params, body, env)\nEnv       Local(bindings, parent)   Global(bindings)\n\nsquare(3 + 5)\n= Call(Var(\"square\"), [Call(Var(\"+\"), [LiteralInt(3), LiteralInt(5)])])\nvalue: VInt(64)"
    },
    {
      t: "eval, case by case",
      kind: "Expect: fill in or explain one arm of eval",
      p: [
        "Eval takes an Expr and an Env and returns a Result holding a Value. It is one big case on the kind of expression.",
        "A Var is looked up in the environment. A literal evaluates to the matching value.",
        "A Call does three things in order. It evaluates the function expression. Then it evaluates every operand, left to right. Then it hands the function value and the list of argument values to apply.",
        "A Lambda runs nothing. It builds a user function value that stores the parameters, the body, and the current environment. That stored environment is what makes closures work.",
        "A Let evaluates its value exactly once, in the current environment. Then it evaluates the body in the environment extended with that one new binding.",
        "A Case evaluates its subject. Then find arm walks the arms from the top and returns the first one whose pattern matches, together with the names that pattern binds. The arm's body is evaluated in the environment extended with those bindings. If no arm matches, the result is a no matching case error."
      ],
      see: "Var(name)                -> lookup(env, name)\nLiteralInt(n)            -> Ok(VInt(n))\nCall(fn_expr, operands)  -> eval fn_expr, eval operands left to right, apply(f, args)\nLambda(params, body)     -> Ok(VFunc(UserFn(\"lambda\", params, body, env)))\nLet(name, v, body)       -> eval v once; eval body in extend(env, [#(name, value)])\nCase(subject, arms)      -> eval subject; first matching arm; eval its body\n                            in env extended with the pattern's bindings"
    },
    {
      t: "apply and lookup",
      kind: "Expect: what frame is created, and what is its parent",
      p: [
        "Apply takes a function value and arguments that are already evaluated.",
        "If the value is not a function, that is a type error. If the number of arguments is wrong, that is a type error too, and it is raised before anything runs.",
        "For a Builtin, apply simply calls its run function on the arguments.",
        "For a user function, apply zips the parameter names with the argument values to make the bindings. It builds a new Local frame with those bindings, whose parent is the environment stored inside the function. Then it evaluates the body in that new frame.",
        "Lookup is the environment diagram rule. In a Local frame, check this frame's bindings. If the name is not there, look in the parent. In the Global frame, the name is either found, or it is an unbound variable error."
      ],
      see: "apply(f, args):\n  not a VFunc            -> TypeError\n  wrong number of args   -> TypeError (before anything runs)\n  Builtin(_, _, run)     -> run(args)\n  UserFn(_, params, body, parent) ->\n      eval(body, Local(dict.from_list(list.zip(params, args)), parent))\n\nlookup(env, name):\n  Local(bindings, parent) -> in bindings? value : lookup(parent, name)\n  Global(bindings)        -> found, or UnboundVariable(name)"
    },
    {
      t: "Pattern matching",
      kind: "Expect: which arm matches this value, and what names get bound",
      p: [
        "Match pattern compares one pattern with one value, and returns the names it binds, or fails.",
        "A P Int or P Bool pattern matches only an equal value, and binds nothing. A wildcard matches anything and binds nothing. A P Var matches anything and binds that name to the value.",
        "A list pattern is matched one element at a time against a list value. The first pattern is matched with the first value, and the remaining patterns with the remaining values. Their bindings are joined together. If there is a dot dot rest, it binds the rest name to whatever values are left, as a list. With no rest, the lengths must match exactly, or the pattern fails."
      ],
      see: "PInt(n), VInt(m) if n == m   -> Ok([])\nPWildcard, _                 -> Ok([])\nPVar(name), value            -> Ok([#(name, value)])\nPList(elems, rest), VList(vs) -> match_list(elems, rest, vs)\n\nmatch_list:\n  [], None, []                -> Ok([])\n  [], Some(x), vs             -> Ok([#(x, VList(vs))])\n  [p, ..ps], _, [v, ..vs]     -> bindings of p with v, plus the rest\n  anything else               -> Error(Nil)"
    },
    {
      t: "The five facts most likely to be tested",
      kind: "If you remember one chapter, make it this one",
      p: [
        "One. Only applying a user function creates a new frame. Its parent is the environment stored in the function, meaning where the function was created, not where it was called. Let and Case do not create a frame. They extend the current one.",
        "Two. A Lambda captures the environment at the moment it is evaluated. Top level functions have the Global frame as their environment.",
        "Three. Order and early exit. The function expression is evaluated first. If that fails, no operand is evaluated at all. If an operand fails, the operands after it are not evaluated, and apply is never called. So in a call to a name that does not exist, with the argument five, the five is never evaluated.",
        "Four. Counting. Every call to eval costs one step, and every call to apply costs one step, including built ins. One eval for each node of the expression tree: the call as a whole, the function name, and each operand. One apply for each call.",
        "Five. An expression is not a value. If the question asks for an Expr, write Call, Var and Literal Int. If it asks for a Value, write V Int."
      ]
    },
    {
      t: "One full trace",
      kind: "square(3 + 5), counted step by step",
      p: [
        "Take square of three plus five, where square of x is x times x.",
        "Eval is called on the whole call. That is one. It evaluates the function expression, Var square. That is two. Then the operand, which is the call three plus five. Evaluating that call is three, its function Var plus is four, the literal three is five, and the literal five is six.",
        "Now the inner call applies plus to three and five. That is the first apply, and it gives V Int eight.",
        "Back in the outer call, square is applied to eight. That is the second apply. It makes a new Local frame where x is eight, with the Global frame as its parent, and evaluates the body there.",
        "The body is x times x, which is a call. Evaluating it is one eval, Var times is another, and each x is one more. That is four more evals, for ten in total. Then times is applied to eight and eight. That is the third apply, and it gives V Int sixty four.",
        "So ten calls to eval, and three calls to apply. Just evaluating the expression as written, before the body runs, is six evals, one per node of its tree.",
        "One last detail. The parser wraps each let and each case arm in a marker called At, which records the line number. Eval on an At simply evaluates the expression inside. If a counting question involves a let or a case, check whether the study guide's version shows it."
      ],
      see: "step                                         eval  apply\nCall(square, ...)                              1\nVar(\"square\")                                  1\nCall(+), Var(\"+\"), 3, 5                        4\napply + to 3, 5            -> VInt(8)                 1\napply square: Local({x: 8}, Global)                   1\nbody: Call(*), Var(\"*\"), Var(\"x\"), Var(\"x\")    4\napply * to 8, 8            -> VInt(64)                1\ntotal                                         10      3"
    }
  ]
};
