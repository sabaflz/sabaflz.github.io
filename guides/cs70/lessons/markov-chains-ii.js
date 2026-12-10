/*
  lessons/markov-chains-ii.js: Lecture 27 (Markov chains, text generation) and Note 27.
  Convergence to the invariant distribution (irreducible and aperiodic), the card
  shuffle, random walks on graphs, and generating text with a Markov chain. The
  large language model preview at the end of the lecture is out of scope.
*/
window.LESSONS["markov-chains-ii"] = {
  "minutes": 30,
  "boards": {
    "thm": [
      "Finite Markov chain with transition matrix P and invariant distribution π (πP = π).",
      "Irreducible: from every state i you can reach every state j in finitely many steps",
      "   (the transition diagram is strongly connected).",
      "Period of state i:   d(i) = gcd{ n > 0 : Pⁿ(i, i) > 0 }.",
      "   In an irreducible chain d(i) is the same for every state i.",
      "Aperiodic: d(i) = 1.   A self-loop anywhere in an irreducible chain makes it aperiodic.",
      "",
      "Fundamental Theorem: finite + irreducible + aperiodic ⟹",
      "   there is a unique invariant distribution π, π(i) > 0 for all i,",
      "   and ℙ[Xₙ = i] → π(i) as n → ∞, whatever X₀ is."
    ],
    "twostate": [
      "Two states 0 and 1.   P = [ 1 − a    a    ]",
      "                          [   a    1 − a  ]",
      "",
      "0 < a < 1:   irreducible, self-loops so aperiodic,   π = [1/2, 1/2]",
      "a = 0:       never leaves its state, NOT irreducible",
      "a = 1:       0 → 1 → 0 → 1 …  every return takes an even number of steps,",
      "             period d = 2, so NOT aperiodic.  Started at 0, ℙ[Xₙ = 0] is 1, 0, 1, 0, …",
      "             and never converges (although π = [1/2, 1/2] still exists)."
    ],
    "shuffle": [
      "Shuffling 52 cards.  States: all 52! orderings.  Goal: uniform distribution.",
      "Step: pick two positions at random (with replacement) and swap those cards.",
      "  Irreducible: any ordering can be reached by a sequence of swaps.",
      "  Aperiodic:   P(i, i) > 0 (you can pick the same card twice), a self-loop.",
      "  Symmetric:   P(i, j) = P(j, i). Two orderings that differ by one swap are",
      "               reached by picking that pair in either order: 2/52² each way.",
      "Check that uniform π(i) = 1/N (N = 52!) is invariant:",
      "   [πP](j) = Σᵢ π(i) P(i, j) = (1/N) Σᵢ P(j, i) = 1/N = π(j).",
      "Irreducible + aperiodic + symmetric ⟹ unique invariant distribution is uniform."
    ],
    "walk": [
      "Random walk on a connected undirected graph G = (V, E):",
      "   from v, move to a uniformly random neighbor.   P(u, v) = 1/deg(u) for each edge {u, v}.",
      "Irreducible  ⟺  G is connected.",
      "Aperiodic    ⟺  G is not bipartite (it has an odd cycle).",
      "Invariant distribution:   π(v) = deg(v) / (2|E|).",
      "Check:  [πP](v) = Σ over neighbors u of v of  (deg(u)/2|E|)(1/deg(u))",
      "                 = deg(v)/2|E| = π(v).",
      "",
      "Example: edges AB, AD, AE, BC, BE, CE, DE, EF   (8 edges, 2|E| = 16)",
      "   degrees  A 3, B 3, C 2, D 2, E 5, F 1",
      "   π = (3, 3, 2, 2, 5, 1)/16"
    ],
    "text": [
      "Shannon (1948): generate text with a model of the language.",
      "0-gram: each character uniform from {A, …, Z, space}.     XFOML RXKHRJFFJUJ ZLPWCFWKCYJ …",
      "1-gram: character j with its English frequency r_j.         (neither of these is a Markov chain)",
      "2-gram (bigram): next character depends on the previous one. A Markov chain!",
      "",
      "Training text  \"he hears henry\"   counts of (previous → next):",
      "   h → e: 3     e → ␣: 1   e → a: 1   e → n: 1     ␣ → h: 2",
      "   a → r: 1     r → s: 1   r → y: 1   s → ␣: 1     n → r: 1",
      "Divide each row by its total to get P:   P(e → ␣) = P(e → a) = P(e → n) = 1/3,",
      "   P(h → e) = 1,   P(r → s) = P(r → y) = 1/2,   P(␣ → h) = 1, …",
      "Problem: y never appears before another letter, so row y is empty.",
      "Fix: add an end-of-text token EOT, with y → EOT.  Generation stops at EOT."
    ],
    "banana": [
      "Training text \"banana\" (with EOT at the end):",
      "   b → a: 1     a → n: 2     a → EOT: 1     n → a: 2",
      "   P(b → a) = 1,   P(a → n) = 2/3,   P(a → EOT) = 1/3,   P(n → a) = 1",
      "Expected number of steps until EOT, β(·):",
      "   β(EOT) = 0",
      "   β(b) = 1 + β(a)",
      "   β(a) = 1 + (2/3) β(n) + (1/3) · 0",
      "   β(n) = 1 + β(a)",
      "So β(a) = 1 + (2/3)(1 + β(a)), giving β(a) = 5,  β(n) = 6,  β(b) = 6."
    ],
    "llm": [
      "Out of scope for CS 70 (a preview of 182, 188 and 189).",
      "Tokens: text is split into pieces (often parts of words), not letters or whole words.",
      "Embedding: each token is a vector of numbers (300 numbers in the word2vec demo,",
      "   12,288 in the GPT-3 example from lecture).",
      "A transformer mixes the vectors so each token takes its neighbors into account.",
      "The last token's enriched vector is used to predict the next token, then repeat.",
      "Same idea as the Markov text model (predict the next token from what came before),",
      "but the context is far longer and the probabilities come from a learned model."
    ]
  },
  "steps": [
    {
      "board": "thm",
      "hl": [
        1,
        2,
        3
      ],
      "say": "Lecture 27 starts where Lecture 26 stopped. You already know that a chain can settle into an invariant distribution, meaning a row vector π with πP = π. The questions now are: when does the chain really get there, and from any start? The first condition is irreducibility. A chain is irreducible if you can get from every state to every other state in some number of steps. Drawn as a diagram, that means you can follow arrows from any state to any other, which is called strongly connected.",
      "basics": "gcd means greatest common divisor. Pⁿ(i, i) is the chance of being back at i exactly n steps after leaving it.",
      "ask": {
        "type": "mc",
        "q": "A chain has two states, 0 and 1, and P(0, 1) = 0 while P(1, 0) = 1. Is it irreducible?",
        "choices": [
          "Yes",
          "No, because 1 can reach 0 but 0 cannot reach 1"
        ],
        "answer": 1,
        "why": "There is no way to get from 0 to 1, since P(0, 1) = 0 and state 0 only goes to itself. Irreducible needs a path in both directions."
      }
    },
    {
      "board": "thm",
      "hl": [
        4,
        5,
        6
      ],
      "say": "The second condition is about timing. The period of a state i is the gcd of all the numbers n for which you can be back at i exactly n steps after leaving it. If the period is 1, there is no pattern in when you can return. If it is 2, you can only come back at even times. A fact worth remembering: in an irreducible chain every state has the same period, so you only need to compute it for one state. A chain is aperiodic when that period is 1, and a quick way to guarantee that is a self-loop, because then you can return in 1 step.",
      "tip": "If an exam asks whether an irreducible chain is aperiodic, look for a self-loop first. If there is none, find two cycle lengths through the same state whose gcd is 1, for example a cycle of length 2 and one of length 3."
    },
    {
      "board": "twostate",
      "hl": [
        1,
        2,
        3,
        4
      ],
      "say": "Here is the smallest example. Two states, and in each you stay with probability 1 − a and switch with probability a. For any a strictly between 0 and 1 the chain is irreducible and, because of the self-loops, aperiodic. Its invariant distribution is one half for each state, by symmetry.",
      "ask": {
        "type": "mc",
        "q": "For which values of a is this two-state chain irreducible?",
        "choices": [
          "Every a from 0 to 1",
          "Every a with 0 < a ≤ 1",
          "Only 0 < a < 1"
        ],
        "answer": 1,
        "why": "If a = 0 the chain never leaves its state. For any a > 0 you can go from 0 to 1 and back, so it is irreducible, including a = 1. (At a = 1 it is irreducible but periodic.)"
      }
    },
    {
      "board": "twostate",
      "hl": [
        5,
        6,
        7,
        8
      ],
      "say": "Now the bad case. With a = 1 the chain flips every step. You can only return to your state after 2, 4, 6, … steps, so the period is 2. Start at state 0 and the probability of being at 0 is 1, then 0, then 1, then 0, so it oscillates forever and never converges. The invariant distribution [1/2, 1/2] does exist, but this chain never settles into it. That is the content of the second condition: periodicity is the only thing that can stop an irreducible chain from converging.",
      "ask": {
        "type": "type",
        "q": "With a = 1, started at state 0, what is ℙ[X₅ = 0]?",
        "answer": "0",
        "why": "The chain alternates 0, 1, 0, 1, so it is at 0 at even times and at 1 at odd times. At time 5 it is at 1, so ℙ[X₅ = 0] = 0."
      }
    },
    {
      "board": "thm",
      "hl": [
        8,
        9,
        10
      ],
      "say": "Put the two conditions together and you get the Fundamental Theorem of Markov Chains, which the course states without proof. A finite chain that is irreducible and aperiodic has exactly one invariant distribution π, every entry of π is positive, and the distribution of Xₙ converges to π no matter where you start. So for such a chain, solving πP = π (plus Σπ(i) = 1) tells you the long-run fraction of time in each state, and also what ℙ[Xₙ = i] approaches.",
      "ask": {
        "type": "mc",
        "q": "A finite chain is irreducible and aperiodic with invariant distribution π = [0.5, 0.3, 0.2]. It starts in state 3. What does ℙ[Xₙ = 1] approach as n grows?",
        "choices": [
          "0, because it started elsewhere",
          "0.5",
          "0.2"
        ],
        "answer": 1,
        "why": "The theorem says the limit is π(1) = 0.5 whatever the starting state is."
      }
    },
    {
      "board": "shuffle",
      "hl": [
        1,
        2,
        3
      ],
      "say": "The note gives a surprising use. How do you shuffle a deck so that every one of the 52 factorial orderings is equally likely? Model it as a Markov chain whose states are all the orderings. The step here is a slow shuffle: pick two positions at random, with replacement, and swap those cards. This is not how a casino shuffles, but it is easy to analyze.",
      "basics": "52! is 52 factorial, about 8 × 10⁶⁷. We never need its value, only the fact that it is a finite number N."
    },
    {
      "board": "shuffle",
      "hl": [
        4,
        5,
        6,
        7
      ],
      "say": "Check the conditions. Irreducible: any ordering can be turned into any other by a sequence of swaps, which is a standard fact about permutations. Aperiodic: you can pick the same position twice, which leaves the deck unchanged, so every state has a self-loop. Finally the transition matrix is symmetric: two orderings that differ by swapping one pair of cards each reach the other with probability 2/52², since you can pick the pair in either order, and all other pairs of distinct orderings have probability 0 both ways.",
      "ask": {
        "type": "mc",
        "q": "Why does a self-loop on every state make the shuffle chain aperiodic?",
        "choices": [
          "You can return to a state in 1 step, so the gcd of return times is 1",
          "Self-loops make the chain irreducible",
          "Self-loops make the matrix symmetric"
        ],
        "answer": 0,
        "why": "A return in 1 step means 1 is among the return lengths, so the gcd is 1. Irreducibility and symmetry are separate facts that need their own arguments."
      }
    },
    {
      "board": "shuffle",
      "hl": [
        7,
        8,
        9
      ],
      "say": "Now the invariant distribution. Guess the uniform distribution, π(i) = 1/N for every ordering. To check it, compute the new probability of ordering j: add up π(i) times P(i, j) over all i. Since π(i) = 1/N is a constant, pull it out, and by symmetry P(i, j) = P(j, i), so what is left is the sum of row j of P, which is 1. The total is 1/N = π(j), so the uniform distribution is invariant, and by uniqueness it is the only one. Conclusion: keep shuffling long enough and every ordering becomes (almost) equally likely.",
      "tip": "The pattern is worth remembering. If P is symmetric then the uniform distribution is invariant, because the column sums equal the row sums, which are 1."
    },
    {
      "board": "walk",
      "hl": [
        1,
        2,
        3,
        4
      ],
      "say": "Another important family is random walks on graphs. Take an undirected graph and a walker that, at each step, moves to a uniformly random neighbor. Each vertex v sends probability 1/deg(v) along each of its edges. The walk is irreducible exactly when the graph is connected. It is aperiodic exactly when the graph is not bipartite, that is, when it has an odd cycle, because an odd cycle lets you return to a vertex in an odd number of steps as well as an even one.",
      "basics": "A graph is bipartite if you can split the vertices into two groups so that every edge goes between the groups. Bipartite graphs have no odd cycles."
    },
    {
      "board": "walk",
      "hl": [
        5,
        6,
        7
      ],
      "say": "Here is the neat result. The invariant distribution of a random walk on a connected, non-bipartite graph is π(v) = deg(v) divided by 2|E|, where |E| is the number of edges. A vertex with more edges is visited more. The check is short: [πP](v) sums over the neighbors u of v the product of π(u) and P(u, v), which is deg(u)/2|E| times 1/deg(u). The degrees cancel, leaving 1/2|E| for each of the deg(v) neighbors, which adds up to deg(v)/2|E| = π(v).",
      "ask": {
        "type": "type",
        "q": "A connected, non-bipartite graph has 5 edges and a vertex v of degree 4. What is π(v)?",
        "answer": "2/5",
        "accept": [
          "0.4",
          ".4",
          "4/10"
        ],
        "why": "2|E| = 10 and deg(v) = 4, so π(v) = 4/10 = 2/5."
      }
    },
    {
      "board": "walk",
      "hl": [
        9,
        10,
        11
      ],
      "say": "Take the graph from the note: edges AB, AD, AE, BC, BE, CE, DE, EF. Its degrees are 3, 3, 2, 2, 5 and 1, which add up to 16, twice the number of edges. So the walker spends 3/16 of the time at A, 5/16 at the hub E, and only 1/16 at the leaf F. The graph contains the triangle A, B, E, an odd cycle, so it is not bipartite and the walk really does converge.",
      "ask": {
        "type": "mc",
        "q": "In this graph the walker is at F, which has one neighbor. What is the probability that its next step goes to E?",
        "choices": [
          "1/16",
          "1/5",
          "1"
        ],
        "answer": 2,
        "why": "F has degree 1, so P(F, E) = 1/deg(F) = 1. The 1/16 is the long-run share of time at F, not a transition probability."
      }
    },
    {
      "board": "text",
      "hl": [
        1,
        2,
        3,
        4
      ],
      "say": "Now the part of the lecture about generating text. In 1948 Claude Shannon built the earliest generative language models we know of. His first try picked every letter uniformly at random, which gives nonsense like XFOML RXKHRJFFJUJ. The second picked each letter with its frequency in English. Neither is a Markov chain, since each letter is drawn without looking at the one before. The third, a bigram model, lets the next letter depend on the previous one. That is a Markov chain, with the characters as states.",
      "ask": {
        "type": "mc",
        "q": "Why is the model that picks each letter with its English frequency not a Markov chain?",
        "choices": [
          "The next letter does not depend on the current one at all, so there is no state-to-state structure to speak of",
          "It has too many states",
          "The probabilities do not add up to 1"
        ],
        "answer": 0,
        "why": "Each draw is independent of everything before it, so there are no transition probabilities that depend on the current letter. A bigram model does depend on the previous letter, which is what makes it a chain."
      }
    },
    {
      "board": "text",
      "hl": [
        6,
        7,
        8,
        9,
        10
      ],
      "say": "To build a bigram model, take training text and count how often each character follows each other character. With the text 'he hears henry' the letter h is followed by e all three times, so P(h → e) = 1. The letter e is followed once each by a space, an a and an n, so each has probability 1/3. Divide each row of counts by its total and you have a transition matrix. Then generate: start somewhere, and repeatedly sample the next letter from the row of the current letter.",
      "ask": {
        "type": "type",
        "q": "In 'he hears henry', how many times does the letter r occur followed by another character (that is, how many transitions out of r)?",
        "answer": "2",
        "why": "The text has two r's: 'hears' has r followed by s, and 'henry' has r followed by y. Each of the two gives one transition, so row r has total count 2, which is why P(r → s) = P(r → y) = 1/2."
      }
    },
    {
      "board": "text",
      "hl": [
        11,
        12
      ],
      "say": "There is a bug in this model: the final y of 'henry' is never followed by anything, so row y is empty and the transition from y is undefined. The fix is an end-of-text token, EOT, appended to the training text, so y → EOT has probability 1. When the generator samples EOT it stops. The model now produces finite texts, such as 'he he heary' or 'henrs hears heary'.",
      "tip": "An absorbing state turns text generation into a hitting-time question: the length of a generated text is the number of steps to reach EOT."
    },
    {
      "board": "banana",
      "hl": [
        1,
        2,
        3
      ],
      "say": "Because of that, the tools from Lecture 26 apply directly. Take the training text banana, with an EOT at the end. The transitions are b to a once, a to n twice, a to EOT once, and n to a twice. So from a you go to n with probability 2/3 and to EOT with probability 1/3, while b and n each have a single move.",
      "ask": {
        "type": "mc",
        "q": "In the banana model, from which state(s) can the text end?",
        "choices": [
          "Only a",
          "Only n",
          "Any state"
        ],
        "answer": 0,
        "why": "Only a is ever followed by EOT in the training text, so only state a has an edge into EOT."
      }
    },
    {
      "board": "banana",
      "hl": [
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "say": "How long is a generated text on average? Let β(s) be the expected number of steps until EOT from s. Then β(EOT) = 0, β(b) = 1 + β(a), β(n) = 1 + β(a), and β(a) = 1 + (2/3) β(n), since with probability 1/3 you stop. Substituting, β(a) = 1 + (2/3)(1 + β(a)), so β(a) / 3 = 5/3 and β(a) = 5. Then β(n) = β(b) = 6. These are the same first-step equations you used for hitting times.",
      "ask": {
        "type": "type",
        "q": "Using the banana model, what is the expected number of steps until EOT when you start at b?",
        "answer": "6",
        "why": "β(b) = 1 + β(a) = 1 + 5 = 6."
      }
    },
    {
      "board": "text",
      "hl": [
        4
      ],
      "say": "You can make the model smarter by letting the next character depend on the previous k characters, or the next word depend on the previous k words. The states are then the last k items. A larger k gives text that looks more like the training text, but it also needs far more training data, and for large k the generator mostly copies whole passages from its training text. That is the trade-off the lecture illustrates.",
      "basics": "A k-gram model has one state for every distinct sequence of k items seen in the training text."
    },
    {
      "board": "llm",
      "hl": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "say": "The last part of the lecture is explicitly out of scope for CS 70: it is a preview of how large language models work. Text is cut into tokens, each token is looked up as a long vector of numbers called an embedding, a transformer mixes these vectors so that each token takes the others into account, and the enriched vector of the final token is used to predict the next token. It is the same shape as the bigram model, which predicts the next item from what came before, but with a very long context and learned probabilities. You do not need to know any of this for the exam. Everything before this step could be."
    }
  ],
  "check": [
    {
      "type": "mc",
      "q": "Which two properties does a finite Markov chain need so that its distribution converges to a unique invariant distribution from any start?",
      "choices": [
        "Irreducible and aperiodic",
        "Symmetric and aperiodic",
        "Irreducible and symmetric"
      ],
      "answer": 0,
      "why": "That is the Fundamental Theorem. Symmetry is only a special case that happens to give the uniform distribution."
    },
    {
      "type": "type",
      "q": "An irreducible chain has a state i with Pⁿ(i, i) > 0 exactly for n = 4, 6, 8, and so on (all even numbers from 4). What is the period of i?",
      "answer": "2",
      "why": "The gcd of 4, 6, 8, … is 2. Since the chain is irreducible, every state has period 2, so it is not aperiodic."
    },
    {
      "type": "mc",
      "q": "A random walk on a connected graph that is bipartite. Which statement is true?",
      "choices": [
        "It is irreducible but periodic",
        "It is aperiodic but not irreducible",
        "It is irreducible and aperiodic"
      ],
      "answer": 0,
      "why": "Connected gives irreducible. Bipartite means no odd cycles, so every return takes an even number of steps and the period is 2."
    },
    {
      "type": "type",
      "q": "A random walk on a connected, non-bipartite graph has 12 edges. A vertex w has degree 3. What is π(w)?",
      "answer": "1/8",
      "why": "π(w) = deg(w)/2|E| = 3/24 = 1/8.",
      "accept": [
        "0.125",
        ".125",
        "3/24"
      ]
    },
    {
      "type": "mc",
      "q": "Why does a symmetric transition matrix have the uniform distribution as an invariant distribution?",
      "choices": [
        "Each column then sums to 1, so [πP](j) = (1/N) Σᵢ P(i, j) = 1/N",
        "Symmetric matrices have all entries equal",
        "Because the chain is aperiodic"
      ],
      "answer": 0,
      "why": "By symmetry the column sum Σᵢ P(i, j) equals the row sum Σᵢ P(j, i) = 1."
    },
    {
      "type": "mc",
      "q": "In a bigram text model, what plays the role of a state?",
      "choices": [
        "The previous character",
        "The whole text so far",
        "The position in the text"
      ],
      "answer": 0,
      "why": "The next character depends only on the previous one, which is exactly the Markov property."
    },
    {
      "type": "type",
      "q": "Training text 'abab' with an EOT appended. P(b → EOT) as a fraction?",
      "answer": "1/2",
      "why": "The text is a, b, a, b, EOT. The first b is followed by a and the second b is followed by EOT, so P(b → a) = P(b → EOT) = 1/2.",
      "accept": [
        "0.5",
        ".5"
      ]
    },
    {
      "type": "mc",
      "q": "Why do text models add an end-of-text token?",
      "choices": [
        "Without it, the last character has no outgoing transition, so the chain is undefined there",
        "To make the chain periodic",
        "To make the matrix symmetric"
      ],
      "answer": 0,
      "why": "The final character of the training text is never followed by anything, so its row would be empty. EOT gives it somewhere to go and lets generation stop."
    }
  ],
  "deepen": [
    {
      "id": "mc2_lollipop",
      "title": "A walk on a triangle with a tail",
      "source": "Original question",
      "desc": [
        "A token walks on this graph: a triangle on vertices 1, 2, 3, then a path 3 to 4 and 4 to 5. The edges are 1-2, 2-3, 1-3, 3-4 and 4-5. At every step it moves to a uniformly random neighbor of its current vertex.",
        "(a) Is the walk irreducible and aperiodic? (b) Find the invariant distribution π. (c) Starting at vertex 5, what is the expected number of steps until the walk first returns to vertex 5?"
      ],
      "hints": [
        "For (a) check connectivity and look for an odd cycle.",
        "The invariant distribution is deg(v) divided by 2|E|.",
        "The mean return time to a state i in an irreducible chain is 1/π(i)."
      ],
      "solution": [
        "(a) The graph is connected, so the walk is irreducible. The triangle 1-2-3 is an odd cycle, so the graph is not bipartite and the walk is aperiodic (return times to 1 include 3 and also 2: 1→2→1).",
        "(b) |E| = 5, so 2|E| = 10. Degrees: vertex 1 has 2, vertex 2 has 2, vertex 3 has 3, vertex 4 has 2, vertex 5 has 1.",
        "    π = (2, 2, 3, 2, 1)/10.",
        "(c) The mean return time to vertex 5 is 1/π(5) = 10 steps."
      ],
      "answer": "10",
      "explain": "For a random walk on a connected, non-bipartite graph, π(v) = deg(v)/2|E|, and the mean return time to v is 2|E|/deg(v). A leaf attached to a bigger graph is visited rarely, so returning to it takes a long time.",
      "answerLabel": "expected return time to vertex 5 ="
    },
    {
      "id": "mc2_banana",
      "title": "How long is a generated word?",
      "source": "Original question",
      "desc": [
        "A bigram model is trained on the word 'banana', with an end-of-text token EOT appended: b, a, n, a, n, a, EOT. States are characters, and transition probabilities are the observed fractions.",
        "(a) Write down all the transition probabilities. (b) Generation starts at a. What is the expected number of steps until EOT is reached? (c) Starting at b, what is the probability that the generated text is exactly 'ba' followed by EOT?"
      ],
      "hints": [
        "Count the pairs: b → a, a → n, n → a, a → n, n → a, a → EOT.",
        "For (b), write the first-step equations β(a) = 1 + (2/3)β(n), β(n) = 1 + β(a).",
        "For (c) the path b, a, EOT has two steps: b → a, then a → EOT."
      ],
      "solution": [
        "(a) Counts: b → a 1, a → n 2, a → EOT 1, n → a 2. So P(b → a) = 1, P(a → n) = 2/3, P(a → EOT) = 1/3, P(n → a) = 1.",
        "(b) β(a) = 1 + (2/3) β(n) and β(n) = 1 + β(a). So β(a) = 1 + (2/3)(1 + β(a)), β(a)/3 = 5/3, β(a) = 5.",
        "(c) ℙ[b → a → EOT] = P(b → a) · P(a → EOT) = 1 · 1/3 = 1/3."
      ],
      "answer": "5",
      "explain": "The length of a generated text is a hitting time to the EOT state, so first-step equations give its expectation. Probabilities of specific outputs are products of transition probabilities along the path.",
      "answerLabel": "expected steps from a =",
      "accept": [
        "5 steps"
      ]
    },
    {
      "id": "mc2_threecards",
      "title": "A lazy shuffle of three cards",
      "source": "Original question",
      "desc": [
        "Three cards are in some order, so there are 3! = 6 orderings. At each step you pick a position i and a position j, each uniform on {1, 2, 3} and independent, and swap the cards in positions i and j (if i = j nothing happens).",
        "(a) What is the probability that one step leaves the ordering unchanged? (b) Is the chain irreducible and aperiodic, and what is its invariant distribution? (c) Starting from the ordering ABC, what is the expected number of steps until you first return to ABC?"
      ],
      "hints": [
        "For (a), the ordering is unchanged exactly when i = j. How many of the 9 pairs (i, j) are those?",
        "Two different orderings that differ by one swap are reached by two of the 9 pairs (i, j).",
        "The mean return time is 1/π(i). What is π when the matrix is symmetric?"
      ],
      "solution": [
        "(a) i = j for 3 of the 9 equally likely pairs, so P(unchanged) = 3/9 = 1/3.",
        "(b) Each ordering has 3 neighbors (swap positions 1-2, 1-3 or 2-3), each reached with probability 2/9 (the pair in either order). Check: 1/3 + 3 · 2/9 = 1. The chain is irreducible (swaps generate every permutation), aperiodic (P(i, i) = 1/3 > 0) and symmetric, so the invariant distribution is uniform: π(i) = 1/6.",
        "(c) The mean return time to ABC is 1/π(ABC) = 6 steps."
      ],
      "answer": "6",
      "explain": "Symmetric and aperiodic and irreducible gives a uniform invariant distribution, and the mean return time to any state is the number of states.",
      "answerLabel": "expected return time ="
    }
  ]
};
