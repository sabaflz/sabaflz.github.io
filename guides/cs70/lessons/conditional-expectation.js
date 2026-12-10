/*
  lessons/conditional-expectation.js: conditional expectation E[X | Y = y], E[X | Y] as a
  random variable, and the law of total expectation. Built from Discussion 13,
  problem 5 (synthesis prep), where the course introduces it; there is no note on it.
*/
window.LESSONS["conditional-expectation"] = {
  "minutes": 22,
  "boards": {
    "def": [
      "X, Y discrete random variables.",
      "E[X | Y = y] = Σₓ x · ℙ[X = x | Y = y]      a NUMBER, for each value y.",
      "E[X | Y] is the RANDOM VARIABLE that equals E[X | Y = y] when Y = y.",
      "   (so it is a function of Y: g(Y) with g(y) = E[X | Y = y])",
      "",
      "Example joint distribution of (X, Y):",
      "             Y = 0    Y = 1",
      "   X = 0      1/4      1/8",
      "   X = 1      1/4      3/8",
      "ℙ[Y = 0] = 1/2,   ℙ[Y = 1] = 1/2.",
      "E[X | Y = 0] = 1 · (1/4)/(1/2) = 1/2,    E[X | Y = 1] = 1 · (3/8)/(1/2) = 3/4.",
      "So E[X | Y] takes the value 1/2 with probability 1/2 and 3/4 with probability 1/2."
    ],
    "law": [
      "Law of total expectation:     E[ E[X | Y] ] = E[X].",
      "",
      "Proof (a chain of equalities, one justification per line):",
      "E[ E[X | Y] ] = Σ_y E[X | Y = y] · ℙ[Y = y]                         (E of a function of Y)",
      "            = Σ_y ( Σₓ x · ℙ[X = x | Y = y] ) · ℙ[Y = y]          (definition of E[X | Y = y])",
      "            = Σ_y Σₓ x · ℙ[X = x, Y = y]                           (product rule)",
      "            = Σₓ x · Σ_y ℙ[X = x, Y = y]                           (swap the sums, pull out x)",
      "            = Σₓ x · ℙ[X = x]                                      (total probability)",
      "            = E[X].                                                (definition of E[X])",
      "",
      "Check with the example:  (1/2)(1/2) + (3/4)(1/2) = 5/8,   and  E[X] = ℙ[X = 1] = 1/4 + 3/8 = 5/8."
    ],
    "use": [
      "Use 1: split into cases.     E[X] = Σ_y E[X | Y = y] ℙ[Y = y]",
      "   Bag A (prob 1/3): 6 buses on average. Bag B (prob 2/3): 2 buses on average.",
      "   E[buses] = (1/3)(6) + (2/3)(2) = 10/3.",
      "",
      "Use 2: a random number of terms.   S = X₁ + … + X_N,  N independent of the Xᵢ, E[Xᵢ] = μ.",
      "   E[S | N = n] = nμ       so  E[S | N] = Nμ,    and   E[S] = E[Nμ] = μ E[N].",
      "   Roll a die (N), flip a fair coin N times:  E[heads] = (1/2)(7/2) = 7/4.",
      "",
      "Use 3: first-step analysis IS the law of total expectation.",
      "   T = flips until the first heads, ℙ[heads] = p.   Condition on the first flip:",
      "   E[T] = p · 1 + (1 − p)(1 + E[T])     ⟹     E[T] = 1/p."
    ],
    "trap": [
      "Careful:",
      "   E[X | Y = 2]   is a number.",
      "   E[X | Y]       is a random variable (it depends on Y). Its expectation is a number.",
      "If X and Y are independent, conditioning does nothing:  E[X | Y] = E[X].",
      "If X = f(Y), then E[X | Y] = X.",
      "In general, E[X | Y] is NOT E[X] and E[XY] is NOT E[X] E[Y] unless something is independent or uncorrelated."
    ]
  },
  "steps": [
    {
      "board": "def",
      "hl": [
        1,
        2
      ],
      "say": "Until now, expectation has been one number for a random variable. This lesson adds a refinement. Once you know the value of another random variable Y, the distribution of X changes, so its average changes too. The expectation of X given Y = y is the weighted average of x, with weights ℙ[X = x | Y = y], the conditional probabilities. It is an ordinary number for each fixed y.",
      "basics": "Σₓ means sum over every value x that X can take. ℙ[X = x | Y = y] is the probability that X = x given that Y = y."
    },
    {
      "board": "def",
      "hl": [
        3,
        4
      ],
      "say": "Now the subtle step. If you do not fix y, then E[X given Y] is a random variable. It is the function g(Y), where g(y) is the number E[X | Y = y]. Its value depends on what Y turns out to be, so it has a distribution and an expectation of its own. You can think of it as: first look at Y, then report the average of X among outcomes with that Y.",
      "ask": {
        "type": "mc",
        "q": "Which of these is a random variable?",
        "choices": [
          "E[X | Y = 3]",
          "E[X | Y]",
          "ℙ[X = 1]"
        ],
        "answer": 1,
        "why": "E[X | Y = 3] is a fixed number, and so is ℙ[X = 1]. E[X | Y] is a function of Y, so its value changes with the outcome."
      }
    },
    {
      "board": "def",
      "hl": [
        6,
        7,
        8,
        9,
        10
      ],
      "say": "Here is a small example. The joint table gives the probability of each pair (X, Y), with X and Y both 0 or 1. Adding each column, ℙ[Y = 0] = 1/2 and ℙ[Y = 1] = 1/2. Given Y = 0, X is 1 with probability (1/4)/(1/2) = 1/2. Given Y = 1, X is 1 with probability (3/8)/(1/2) = 3/4.",
      "ask": {
        "type": "type",
        "q": "What is E[X | Y = 1] in this example?",
        "answer": "3/4",
        "accept": [
          "0.75",
          ".75"
        ],
        "why": "Given Y = 1, X is 1 with probability 3/4 and 0 otherwise, so the conditional expectation is 3/4."
      }
    },
    {
      "board": "def",
      "hl": [
        11,
        12
      ],
      "say": "So E[X given Y] is the random variable that equals 1/2 when Y = 0 and 3/4 when Y = 1, and each of those happens with probability 1/2. Notice that it is not constant, and notice also that it is not the same as E[X], which is 5/8. Its average is, though, and that is the law of total expectation."
    },
    {
      "board": "law",
      "hl": [
        1
      ],
      "say": "The law of total expectation says that the expectation of E[X given Y] is E[X]. In words: average the conditional averages, weighted by how likely each condition is, and you recover the overall average. In the example, (1/2)(1/2) + (3/4)(1/2) = 5/8, and E[X] is ℙ[X = 1] = 1/4 + 3/8 = 5/8. They agree.",
      "ask": {
        "type": "type",
        "q": "A class has two sections. Section A has 60% of the students and averages 70 on a test. Section B has the other 40% and averages 80. What is the average score of a randomly chosen student?",
        "answer": "74",
        "why": "Condition on the section: 0.6 · 70 + 0.4 · 80 = 42 + 32 = 74. That is E[score] = E[E[score | section]]."
      }
    },
    {
      "board": "law",
      "hl": [
        3,
        4,
        5,
        6
      ],
      "say": "The proof is a chain of equalities and the discussion asks you to justify each one. Start with the left side. E[X given Y] is a function of Y, so its expectation is the sum over y of its value times ℙ[Y = y]. Expand the inner conditional expectation with its definition. The product rule turns ℙ[X = x given Y = y] times ℙ[Y = y] into the joint probability ℙ[X = x and Y = y].",
      "tip": "If a problem says 'write each derivation as a chain of equalities with a brief justification on every line', put the reason in a comment at the end of the line, like the course's Bernoulli example. Name the rule: linearity, definition, product rule, total probability."
    },
    {
      "board": "law",
      "hl": [
        7,
        8,
        9
      ],
      "say": "Then swap the order of the two sums, which is fine because everything is finite, and pull x outside the sum over y. The sum over y of the joint probability ℙ[X = x and Y = y] is ℙ[X = x] by total probability, and then Σ x ℙ[X = x] is the definition of E[X]. That is the whole proof.",
      "ask": {
        "type": "mc",
        "q": "Which rule turns Σ_y ℙ[X = x, Y = y] into ℙ[X = x]?",
        "choices": [
          "Linearity of expectation",
          "The law of total probability (sum the joint probability over all y)",
          "Bayes' rule"
        ],
        "answer": 1,
        "why": "Summing the joint probability over every value of y leaves the marginal probability of X = x. That is total probability."
      }
    },
    {
      "board": "use",
      "hl": [
        1,
        2,
        3
      ],
      "say": "The first use is to split into cases. If you know the average in each case and how likely each case is, the overall average is the weighted sum. Suppose a morning is a rainy one with probability 1/3, and then the expected number of buses is 6. Otherwise the expected number is 2. The overall expectation is (1/3)(6) + (2/3)(2) = 10/3.",
      "ask": {
        "type": "type",
        "q": "With probability 1/4 a game pays 8 on average, and with probability 3/4 it pays 4 on average. What is the overall expected payout?",
        "answer": "5",
        "why": "(1/4)(8) + (3/4)(4) = 2 + 3 = 5."
      }
    },
    {
      "board": "use",
      "hl": [
        5,
        6,
        7
      ],
      "say": "The second use is a random number of terms. Suppose you add up N random numbers, and N is itself random but independent of the numbers. Given N = n there are exactly n terms, each with mean μ, so the conditional expectation is nμ. Then E[S given N] is Nμ, and the law of total expectation gives E[S] = μ E[N]. For a die roll N followed by that many fair coin flips, the expected number of heads is (1/2)(7/2) = 7/4.",
      "tip": "You cannot just multiply expectations of N and the terms unless N is independent of the terms. Condition on N first, and the independence is what lets you treat the number of terms as fixed."
    },
    {
      "board": "use",
      "hl": [
        9,
        10,
        11
      ],
      "say": "The third use is one you have already done without a name. The first-step equations for hitting times in Markov chains are the law of total expectation. To find the expected number of flips T until the first heads, condition on the first flip. With probability p you stop after 1 flip. With probability 1 − p you have used 1 flip and then you are back where you started, so E[T] = p · 1 + (1 − p)(1 + E[T]). Solve it: p E[T] = 1, so E[T] = 1/p.",
      "ask": {
        "type": "type",
        "q": "A fair die is rolled until a 6 appears. Using the first-step equation, what is the expected number of rolls?",
        "answer": "6",
        "why": "E[T] = (1/6)(1) + (5/6)(1 + E[T]), so E[T]/6 = 1 and E[T] = 6."
      }
    },
    {
      "board": "trap",
      "hl": [
        1,
        2,
        3
      ],
      "say": "Keep the two objects apart. E[X given Y = 2] is a number. E[X given Y] is a random variable, a function of Y. A statement like 'E[E[X given Y]] = E[X]' mixes both: the inner is a random variable, the outer expectation turns it into a number. If X and Y are independent, knowing Y tells you nothing, so E[X given Y] is just the constant E[X].",
      "ask": {
        "type": "mc",
        "q": "X and Y are independent and E[X] = 5. What is E[X | Y]?",
        "choices": [
          "The constant 5",
          "Y",
          "Not enough information"
        ],
        "answer": 0,
        "why": "Independence means conditioning on Y does not change the distribution of X, so E[X | Y = y] = E[X] = 5 for every y."
      }
    },
    {
      "board": "trap",
      "hl": [
        4,
        5,
        6
      ],
      "say": "Two more facts. If X is a function of Y, say X = f(Y), then once you know Y you know X exactly, so E[X given Y] = X. And independence is the hypothesis that makes simple answers valid: E[XY] = E[X] E[Y] needs independence (or at least zero covariance). On a synthesis question, the point of the law of total expectation is to turn a complicated expectation into a sum over a few easy cases.",
      "tip": "When you see a two-stage experiment (first choose something, then run another experiment that depends on it), think: condition on the first stage."
    }
  ],
  "check": [
    {
      "type": "mc",
      "q": "What kind of object is E[X | Y]?",
      "choices": [
        "A random variable that depends on Y",
        "A fixed number",
        "A probability"
      ],
      "answer": 0,
      "why": "It is the function g(Y) with g(y) = E[X | Y = y], so its value changes with Y."
    },
    {
      "type": "type",
      "q": "Y is 0 or 1 with equal probability. E[X | Y = 0] = 10 and E[X | Y = 1] = 20. What is E[X]?",
      "answer": "15",
      "why": "E[X] = E[E[X | Y]] = (1/2)(10) + (1/2)(20) = 15."
    },
    {
      "type": "type",
      "q": "A die is rolled to get N, then a fair coin is flipped N times. Expected number of heads?",
      "answer": "7/4",
      "why": "E[heads | N] = N/2, so E[heads] = E[N]/2 = (7/2)/2 = 7/4.",
      "accept": [
        "1.75"
      ]
    },
    {
      "type": "mc",
      "q": "Which equation is the law of total expectation?",
      "choices": [
        "E[X] = E[E[X | Y]]",
        "E[X | Y] = E[X]",
        "E[XY] = E[X] E[Y]"
      ],
      "answer": 0,
      "why": "Averaging the conditional expectation over Y gives back E[X]. The other two are true only under extra conditions."
    },
    {
      "type": "mc",
      "q": "X and Y are independent. Then E[X | Y] equals:",
      "choices": [
        "E[X]",
        "Y",
        "0"
      ],
      "answer": 0,
      "why": "Independence means Y carries no information about X, so the conditional average is the plain average."
    },
    {
      "type": "type",
      "q": "A fair coin is flipped until the first head. Using the first-step equation E[T] = 1/2 · 1 + 1/2 · (1 + E[T]), what is E[T]?",
      "answer": "2",
      "why": "E[T]/2 = 1, so E[T] = 2."
    },
    {
      "type": "mc",
      "q": "In the proof of the law of total expectation, which step uses the product rule?",
      "choices": [
        "Rewriting ℙ[X = x | Y = y] ℙ[Y = y] as ℙ[X = x, Y = y]",
        "Swapping the order of the sums",
        "Summing the joint probability over y"
      ],
      "answer": 0,
      "why": "The product rule says ℙ[A | B] ℙ[B] = ℙ[A and B]."
    }
  ],
  "deepen": [
    {
      "id": "ce_dicecoins",
      "title": "A die then coins",
      "source": "Original question",
      "desc": [
        "You roll a fair die and get N. Then you flip a fair coin N times and let H be the number of heads.",
        "(a) Find E[H | N = n] for each n. (b) Use the law of total expectation to find E[H]."
      ],
      "hints": [
        "Given N = n, H is a Binomial(n, 1/2).",
        "E[H | N] = N/2 is a function of N.",
        "E[N] for a fair die is 7/2."
      ],
      "solution": [
        "(a) Given N = n, H is Binomial(n, 1/2), so E[H | N = n] = n/2.",
        "(b) E[H] = E[E[H | N]] = E[N/2] = E[N]/2 = (7/2)/2 = 7/4."
      ],
      "answer": "7/4",
      "explain": "Condition on the first stage, compute the average of the second stage with the first stage fixed, then average that over the first stage.",
      "answerLabel": "E[H] =",
      "accept": [
        "1.75"
      ]
    },
    {
      "id": "ce_buses",
      "title": "Rainy and dry mornings",
      "source": "Original question",
      "desc": [
        "Each morning is rainy with probability 1/3 and dry with probability 2/3. On a rainy morning the number of buses you see in an hour is Poisson with mean 6. On a dry morning it is Poisson with mean 2. Let X be the number of buses on a random morning and Y = 1 if the morning is rainy, 0 otherwise.",
        "(a) Write E[X | Y] as a random variable. (b) Find E[X] with the law of total expectation. (c) Is X independent of Y? Explain in one sentence."
      ],
      "hints": [
        "The mean of a Poisson(λ) is λ.",
        "E[X | Y = 1] = 6 and E[X | Y = 0] = 2.",
        "If X and Y were independent, E[X | Y] would be constant."
      ],
      "solution": [
        "(a) E[X | Y] = 6 when Y = 1 (probability 1/3) and 2 when Y = 0 (probability 2/3).",
        "(b) E[X] = (1/3)(6) + (2/3)(2) = 2 + 4/3 = 10/3.",
        "(c) No: E[X | Y] is not constant (6 versus 2), so Y changes the distribution of X."
      ],
      "answer": "10/3",
      "explain": "A mixture of two cases has expectation equal to the weighted average of the case means. E[X | Y] being non-constant is the signature of dependence.",
      "answerLabel": "E[X] =",
      "accept": [
        "3.33",
        "3.3333"
      ]
    },
    {
      "id": "ce_table",
      "title": "Compute E[X | Y] from a table",
      "source": "Original question",
      "desc": [
        "X and Y take values in {0, 1} with joint probabilities ℙ[X = 0, Y = 0] = 1/4, ℙ[X = 1, Y = 0] = 1/4, ℙ[X = 0, Y = 1] = 1/8, ℙ[X = 1, Y = 1] = 3/8.",
        "(a) Find ℙ[Y = 0] and ℙ[Y = 1]. (b) Find E[X | Y = 0] and E[X | Y = 1]. (c) Check the law of total expectation by computing E[E[X | Y]] and E[X] separately."
      ],
      "hints": [
        "ℙ[Y = y] is a column sum.",
        "E[X | Y = y] = ℙ[X = 1 | Y = y] since X is 0 or 1.",
        "E[X] = ℙ[X = 1]."
      ],
      "solution": [
        "(a) ℙ[Y = 0] = 1/4 + 1/4 = 1/2 and ℙ[Y = 1] = 1/8 + 3/8 = 1/2.",
        "(b) E[X | Y = 0] = (1/4)/(1/2) = 1/2. E[X | Y = 1] = (3/8)/(1/2) = 3/4.",
        "(c) E[E[X | Y]] = (1/2)(1/2) + (3/4)(1/2) = 5/8. E[X] = ℙ[X = 1] = 1/4 + 3/8 = 5/8. They match."
      ],
      "answer": "5/8",
      "explain": "For a 0/1 variable, E[X | Y = y] is the conditional probability that X = 1. Averaging those over Y gives the overall probability.",
      "answerLabel": "E[X] =",
      "accept": [
        "0.625",
        ".625"
      ]
    }
  ]
};
