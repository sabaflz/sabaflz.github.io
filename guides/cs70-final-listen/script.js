window.RECAP = {
  id: "cs70-final",
  title: "CS 70 Final: the long evening",
  chapters: [
    {
      t: "Four o'clock: sitting down",
      kind: "The shape of the exam and the order you will take it in",
      p: [
        "It is Friday afternoon. The CS 61A exam is behind you, you have eaten, and you walk into Dwinelle, room 250. Your exam runs from four until ten at night. That is six hours, in a reduced distraction room that is less than a third full. Bring your Cal ID, pencils and a spare, an eraser, water, a snack for the breaks, and whatever notes sheet the course policies allow.",
        "This exam is not one long list of problems. It has three kinds of thing in it. First, topic questions, one per topic, where you are trying to get a clean pass on each topic you have not passed yet. Second, Markov chains, the new topic, which gives you two attempts on this exam. Third, four synthesis questions, which chain several topics into one story and are weighted separately.",
        "On a topic question, completion beats reaching. Your own plan says a half right answer scores the same as a blank. So the goal tonight is clean and checked, one topic at a time, and never rushed.",
        "Skip any topic you have already passed on a quiz. There is no benefit to doing it again.",
        "You are going to walk the exam in the order from your plan, easiest to pass first. Six quick topics while you are fresh. A break. Two synthesis questions. Then five heavier topics, including your first Markov chain attempt. Another break. Two more synthesis questions. And a mop up at the end. I will tell this in that same order, and at every stop I will say what the question looks like and what to watch.",
        "Spend the first ten minutes on the front page. Read the topic checklist, circle your targets, and circle the four synthesis questions."
      ]
    },
    {
      t: "First stop: concentration and the law of large numbers",
      kind: "Expect: bound the chance that X is far from its mean, or how many samples are needed",
      p: [
        "The first stop is pure plug in, which is why it comes first.",
        "There are two inequalities. Markov's inequality needs only the mean, and it needs X to be nonnegative. The probability that X is at least a, is at most the expected value of X, divided by a.",
        "Chebyshev's inequality needs the mean and the variance. The probability that X lands at least a away from its mean, in either direction, is at most the variance divided by a squared. Said another way, the chance of being k standard deviations away or more is at most one over k squared.",
        "Choosing between them is easy. If you only know the mean and X cannot be negative, use Markov. If you know the variance too, use Chebyshev, because it is tighter. Always write down which one you used.",
        "Here is the standard example. Toss a fair coin n times. What is the chance of at least three quarters heads? The mean is n over two. Markov gives n over two, divided by three n over four, which is two thirds. For Chebyshev, the variance is n over four, and three quarters heads is n over four away from the mean. So the bound is n over four, divided by n over four squared, which is four over n. Much better.",
        "The law of large numbers says the average of many independent samples gets close to the true mean. The proof is just Chebyshev applied to the average, whose variance is sigma squared over n.",
        "That gives the sample size formula. To be within epsilon of the true mean with probability at least one minus delta, you need n at least sigma squared, divided by epsilon squared times delta. For a proportion, like a poll, the variance is at most one quarter, so n is at least one over four epsilon squared delta. With epsilon one tenth and delta five percent, that is five hundred people. Halving epsilon costs four times the samples. Halving delta costs twice.",
        "What to watch. Chebyshev uses the variance and a squared, not the standard deviation and a. A one sided question still goes through the two sided bound. Markov cannot be used on a variable that can be negative. And a bound bigger than one tells you nothing."
      ],
      see: "Markov      X >= 0:   P(X >= a) <= E[X] / a\nChebyshev             P(|X - mu| >= a) <= Var(X) / a^2\n                      P(|X - mu| >= k sigma) <= 1 / k^2\nSamples               n >= sigma^2 / (eps^2 * delta)\nPolling               n >= 1 / (4 * eps^2 * delta)"
    },
    {
      t: "Second stop: expectation and linearity",
      kind: "Expect: find the expected number of something, almost always with indicators",
      p: [
        "The second stop is the most useful tool in the whole course.",
        "Expectation is the long run average. It is the sum, over every value, of the value times its probability. And expectation is linear. The expectation of a sum is the sum of the expectations, always, even when the pieces depend on each other.",
        "That is what makes the indicator trick work. An indicator is one if an event happens and zero if it does not, and its expectation is just the probability of the event. So when a question says, find the expected number of something, do three things. Write the count as a sum of indicators, one per item. Find the probability that a single indicator is one. Add them up.",
        "The classic is fixed points. Shuffle n hats and hand them back at random. The chance that person i gets their own hat is one over n. There are n people. So the expected number of people with their own hat is n times one over n, which is exactly one, no matter how big n is.",
        "Another one. Throw m balls into n bins. The chance a given bin is empty is one minus one over n, to the power m. So the expected number of empty bins is n times that.",
        "Some expectations you can simply quote. A binomial is n p. A geometric, the number of trials up to and including the first success, is one over p. A Poisson is lambda. One fair die is three and a half, and two dice sum to seven.",
        "If you need the expectation of a function of X, like X squared, you do not need a new distribution. Sum the function of each value times that value's probability.",
        "What to watch. Linearity is only about sums and constant multiples. The expectation of a product is the product of the expectations only when the variables are independent. The expectation of X squared is not the square of the expectation. And always write the probability that X equals a value, never just the probability of X."
      ],
      see: "E[X] = sum of a * P(X = a)\nE[aX + bY + c] = a E[X] + b E[Y] + c        (always)\nX = I_1 + ... + I_n   =>   E[X] = P(A_1) + ... + P(A_n)\nfixed points: n * (1/n) = 1\nempty bins:   n * (1 - 1/n)^m"
    },
    {
      t: "Third stop: variance",
      kind: "Expect: find the variance of X, often for a sum",
      p: [
        "The third stop follows straight from the second.",
        "Variance measures spread around the mean. The formula you will actually use is the expectation of X squared, minus the square of the expectation of X. Find the expectation of X squared by summing each value squared times its probability, then subtract.",
        "Scaling. The variance of a X plus b is a squared times the variance of X. The plus b disappears, because shifting does not change spread. And the a gets squared. That square is the most common slip in this topic.",
        "For a sum, variances add only when the pieces are independent. If they are not, you must add the cross terms: the variance of X plus Y is the variance of X, plus the variance of Y, plus two times the covariance.",
        "Here is one that surprises people. For independent X and Y, the variance of X minus Y is still the variance of X plus the variance of Y. A plus, not a minus.",
        "Variances to quote. A single yes or no trial with probability p has variance p times one minus p, which is never more than one quarter. A binomial is n p times one minus p. A geometric is one minus p, over p squared. A Poisson is lambda. A fair die is thirty five over twelve.",
        "When the count is a sum of indicators that depend on each other, compute the expectation of X squared directly. It is the sum of the single indicator expectations, plus the sum over all ordered pairs of the probability that both happen. There are n times n minus one ordered pairs. For fixed points, that gives one plus one, which is two. Subtract the mean squared, which is one, and the variance is one.",
        "What to watch. Standard deviations never add. Variance is never negative, so if you get a negative number, you subtracted the wrong way. And check independence before you add variances."
      ],
      see: "Var(X) = E[X^2] - (E[X])^2\nVar(aX + b) = a^2 Var(X)\nVar(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y)\nindependent: Var(X - Y) = Var(X) + Var(Y)"
    },
    {
      t: "Fourth stop: covariance, correlation and conditional expectation",
      kind: "Expect: compute a covariance or correlation, expand one like brackets, or average over cases",
      p: [
        "The fourth stop pairs with variance, so take it right after.",
        "Covariance measures how two variables move together. It is the expectation of the product, minus the product of the expectations. So you need three numbers: the expectation of X Y, the expectation of X, and the expectation of Y.",
        "Covariance behaves like multiplication of brackets. The covariance of X with itself is the variance. It is symmetric. Constants that are added drop out, and constants that multiply come out front. And it splits over sums. So the covariance of X plus two Y, with three X minus Y, expands into four terms. Three times the variance of X, minus the covariance, plus six times the covariance, minus two times the variance of Y. Collect them, and you get three variance of X, plus five covariance, minus two variance of Y.",
        "For two indicators, the covariance is the probability that both happen, minus the product of the two probabilities.",
        "Correlation is the covariance divided by both standard deviations. It has no units, and it always lies between minus one and one. Plus or minus one means an exact straight line relationship. Zero means uncorrelated.",
        "Independent variables have covariance zero. The reverse is false. Zero covariance does not mean independent. The example to remember is a point chosen evenly from four places: one zero, minus one zero, zero one, and zero minus one. The product is always zero and both means are zero, so the covariance is zero. But if X is one, Y is forced to be zero, so they are clearly dependent.",
        "This topic also carries conditional expectation. The expected value of X given that Y equals some value is an ordinary average, taken inside that case. The law of total expectation says, split into cases, average each case, and weight each by how likely it is. If it rains one third of the time and the commute then averages forty minutes, and otherwise twenty five, the overall average is one third of forty plus two thirds of twenty five, which is thirty.",
        "What to watch. Do not forget the two in front of the covariance in the variance of a sum. And divide by standard deviations, not variances, for correlation."
      ],
      see: "Cov(X, Y) = E[XY] - E[X] E[Y]\nCov(aX + b, cY + d) = a c Cov(X, Y)\nCov(X + 2Y, 3X - Y) = 3 Var(X) + 5 Cov(X, Y) - 2 Var(Y)\ncorr = Cov(X, Y) / (SD(X) SD(Y)),  between -1 and 1\nE[X] = sum over y of E[X | Y = y] P(Y = y)"
    },
    {
      t: "Fifth stop: inclusion-exclusion and the union bound",
      kind: "Expect: the probability that at least one of several events happens",
      p: [
        "The fifth stop is about unions, the chance that at least one thing happens.",
        "For two events, add the two probabilities and subtract the overlap, because the overlap was counted twice. For three events, add the three singles, subtract the three pairs, and add back the triple. In general the signs alternate.",
        "The union bound is the quick version. The probability of a union is at most the sum of the probabilities. It needs no independence at all, and it is what you use when the question only wants to show that the chance of something going wrong is small.",
        "Pick the tool by what you know. If the events cannot happen together, just add. If they are independent, use one minus the product of the chances that each one fails. In general, use inclusion-exclusion. And if you only need an upper bound, use the union bound.",
        "At least one almost always means one minus the probability of none. Roll three dice. The chance your number shows at least once is one minus five sixths cubed, which is ninety one over two hundred sixteen, about forty two percent. It is not one half.",
        "A counting example of the same idea. How many numbers from one to one hundred are divisible by two, three or five? Fifty, plus thirty three, plus twenty. Minus sixteen, ten and six for the pairs. Plus three for all three. That is seventy four.",
        "What to watch. Mind the overlap term. People lose this topic by adding the probabilities and stopping. And for three events, there are three pair terms, not one."
      ],
      see: "P(A or B) = P(A) + P(B) - P(A and B)\nthree events: singles - pairs + triple\nunion bound:  P(A_1 or ... or A_n) <= P(A_1) + ... + P(A_n)\nindependent:  1 - (1 - P(A_1)) ... (1 - P(A_n))\nat least one = 1 - P(none)"
    },
    {
      t: "Sixth stop: conditional probability and Bayes",
      kind: "Expect: given a positive result, what is the chance of the cause",
      p: [
        "The sixth stop closes the first block. The formulas here are short. The risk is setting up the events.",
        "The probability of A given B is the probability of both, divided by the probability of B. You are rescaling to the world where B is true.",
        "Turn that around and you get the product rule. The probability of both is the probability of A, times the probability of B given A. For a chain of steps, like drawing cards without replacement, keep multiplying, each step conditioned on everything before it.",
        "The law of total probability builds the probability of B from cases. Split the world into cases that do not overlap and cover everything. For each case, multiply the chance of B in that case by the chance of the case. Add them.",
        "Bayes' rule flips a conditional. The probability of the cause given the evidence, is the probability of the evidence given the cause, times the prior probability of the cause, divided by the total probability of the evidence.",
        "Work this one in your head. Five percent of people are affected. The test is positive for ninety percent of affected people, and for twenty percent of healthy people. First the denominator. Point nine times point zero five is point zero four five. Point two times point nine five is point one nine. Together, point two three five. Then Bayes. Point zero four five over point two three five is nine over forty seven, about nineteen percent. Even with a positive test, the chance is under one in five, because the condition is rare.",
        "If you get stuck, draw a tree. Each branch is a conditional probability. Multiply along a path, and add the paths that land in the event.",
        "To test whether two events are independent, check directly whether the probability of both equals the product. Do not guess from the wording.",
        "What to watch. The probability of A given B and the probability of B given A are different numbers. Never drop the prior. And events that cannot happen together are not independent. They are as dependent as it gets."
      ],
      see: "P(A | B) = P(A and B) / P(B)\nP(B) = sum of P(B | A_i) P(A_i)\nP(A | B) = P(B | A) P(A) / P(B)\n\n0.9 * 0.05 = 0.045      0.2 * 0.95 = 0.19\nP(+) = 0.235            P(affected | +) = 0.045 / 0.235 = 9/47"
    },
    {
      t: "First break, then the synthesis questions",
      kind: "Expect: one story with several parts, each from a different topic",
      p: [
        "It is about twenty to six. Six topics are banked. Take your ten minutes. Drink water, eat something, and look away from the paper.",
        "When you come back, you take two synthesis questions while you are still sharp. Your plan gives each about thirty minutes.",
        "A synthesis question is one story that chains several topics. The parts are connected, and later parts usually use earlier answers. So if you are unsure of a part, write your best answer and carry it forward anyway.",
        "Start every one the same way. Name the random variable, and say what distribution it has. Is it a count of successes in a fixed number of tries? That is binomial. A wait until the first success? Geometric. Events arriving at a steady rate? Poisson for the count, exponential for the wait. Then go part by part.",
        "There are four chains that show up again and again. Counting, into probability, into Bayes. Indicators, into expectation, into variance, into Chebyshev. Exponential or geometric waits, into the memoryless property, into the central limit theorem. And a Markov chain, into a hitting time, into the long run distribution.",
        "Listen for the trigger words. Expected means linearity and indicators. At least means the complement or the union bound. Given means conditional probability or Bayes. Far from the mean means Chebyshev. For large n means the central limit theorem.",
        "What to watch. Synthesis is weighted separately, so protect its time. Do not let a stubborn topic question eat into it. And show your setup, because that is where the partial credit lives."
      ]
    },
    {
      t: "Seventh stop: continuous distributions",
      kind: "Expect: given a density, find a constant, a probability, an expectation or a variance",
      p: [
        "It is about five to seven, and the second block begins. These five topics take a few more steps each.",
        "For a continuous variable, probability is area under the density curve. The density is never negative, and the total area is one. A single point has probability zero, so less than and less than or equal give the same answer.",
        "The first move on any density question is to normalize. If there is an unknown constant, set the total area equal to one and solve for it.",
        "The cumulative distribution function is the running total, the probability that X is at most x. It climbs from zero to one and never goes down. The probability of landing between a and b is the function at b minus the function at a. And the density is the derivative of that function.",
        "Expectation and variance work exactly as before, with integrals in place of sums. The mean is the integral of x times the density. The variance is still the expectation of X squared minus the mean squared.",
        "Two distributions are worth knowing by heart. Uniform between a and b has density one over the length. Its mean is the midpoint, and its variance is the length squared over twelve. The probability of any piece is just its length over the total length.",
        "Exponential with rate lambda is the waiting time for something that happens at a steady rate. The chance of waiting longer than a is e to the minus lambda a. Use that tail directly and you never need to integrate. The mean is one over lambda, and the variance is one over lambda squared. It is memoryless. If you have already waited some time, the remaining wait has the same distribution as a fresh one.",
        "For example, with a rate of point zero two per minute, the chance of an event within one hundred minutes is one minus e to the minus two, about eighty six and a half percent.",
        "For a point chosen evenly inside a shape, probability is area over area.",
        "What to watch. Be careful which way the inequality points when you use the cumulative function. Greater than is one minus the function. A density can be bigger than one, because it is probability per unit length. And for a density drawn as a triangle or a trapezoid, areas are faster than integrals."
      ],
      see: "density f >= 0, total area 1,  P(a <= X <= b) = area from a to b\nF(x) = P(X <= x),  f = F'\nUniform(a, b):   mean (a + b)/2,  variance (b - a)^2 / 12\nExponential(l):  P(X > a) = e^(-l a),  mean 1/l,  variance 1/l^2"
    },
    {
      t: "Eighth stop: the Gaussian and the central limit theorem",
      kind: "Expect: approximate the chance that a sum or average of many things lands in a range",
      p: [
        "The eighth stop is the bell curve.",
        "A normal distribution is named by its mean and its variance. Read that carefully. The second number is the variance, not the standard deviation.",
        "Every normal question uses the same move, called standardizing. Subtract the mean, and divide by the standard deviation. That turns any normal into the standard normal, with mean zero and variance one, and then you read the answer from the table, written with the Greek letter phi.",
        "Phi of zero is one half. Phi of one is about point eight four. Phi of two is about point nine seven seven. Phi of minus z is one minus phi of z. And the chance of landing within z of the center on both sides is two phi of z, minus one. Roughly sixty eight percent is within one standard deviation, ninety five within two, and ninety nine point seven within three.",
        "For example, heights with mean sixty nine and standard deviation three. The chance of being at most sixty four is phi of minus five thirds, which is one minus phi of one point six seven, about five percent.",
        "When you add independent normals, the result is normal. The means add, and the variances add. Standard deviations do not add. And for a difference, the means subtract, but the variances still add.",
        "The central limit theorem says that the sum of many independent copies of anything is approximately normal. If one copy has mean mu and variance sigma squared, the sum of n of them has mean n times mu, and variance n times sigma squared. The average has mean mu, and variance sigma squared over n.",
        "So the recipe is three steps. Find the mean and variance of one copy. Multiply both by n for the sum. Then standardize the boundary, using the square root of the variance, and read phi. For n fair coin flips, the number of heads is about normal with mean n over two and variance n over four.",
        "What to watch. Compute the variance carefully first, then take its square root before dividing. Chebyshev gives a guaranteed but loose bound. The central limit theorem gives a sharper number, but it is an approximation for large n."
      ],
      see: "Z = (X - mu) / sigma\nPhi(0) = 0.5   Phi(1) = 0.84   Phi(2) = 0.977   Phi(-z) = 1 - Phi(z)\nP(|Z| <= z) = 2 Phi(z) - 1\nsum of n:     Normal(n mu, n sigma^2)\naverage:      Normal(mu, sigma^2 / n)"
    },
    {
      t: "Ninth stop: counting",
      kind: "Expect: how many ways, with a trap about overcounting",
      p: [
        "The ninth stop is counting, and the danger is counting the same thing twice.",
        "Two rules sit under everything. A sequence of choices multiplies. Separate cases that cannot overlap add.",
        "Before you reach for a formula, ask two questions. Does order matter? And can an item repeat? That gives four cases for drawing k things from n. Order matters, repeats allowed: n to the power k. Order matters, no repeats: n factorial over n minus k factorial. Order does not matter, no repeats: n choose k. Order does not matter, repeats allowed: n plus k minus one, choose k.",
        "That last case is stars and bars. To put identical items into labeled bins, picture the items as stars, and put bars between the bins. With n items and k bins, the count is n plus k minus one, choose k minus one. If every bin must get at least one, hand one to each bin first, and then count the rest freely.",
        "For arrangements with repeated letters, arrange as if all were different, then divide by the orderings inside each group of identical letters. Banana has six letters, with three of one, two of another, and one of a third. Six factorial over three factorial times two factorial is sixty.",
        "Now the trap. For at least one, do not pick one required item and then fill the rest freely. Anything with two required items gets counted twice. Use the complement instead. For example, committees of four from six seniors and five juniors with at least one senior. All committees, eleven choose four, is three hundred thirty. Committees with no seniors, five choose four, is five. So the answer is three hundred twenty five. The wrong method gives seven hundred twenty.",
        "When the conditions overlap, use inclusion-exclusion: add the singles, subtract the pairs, add the triples.",
        "If you are asked to prove an identity by counting, describe one set that both sides count, and count it in two ways. The usual stories are picking a committee, picking a committee with a chair, or splitting on whether one fixed person is in.",
        "What to watch. Always ask what is labeled and what is identical. And test your formula on a tiny case you can list by hand."
      ],
      see: "ordered, repeats:      n^k\nordered, no repeats:   n! / (n - k)!\nunordered, no repeats: C(n, k)\nunordered, repeats:    C(n + k - 1, k)\nn items, k bins:       C(n + k - 1, k - 1)\nBANANA: 6! / (3! 2! 1!) = 60\nat least one senior: C(11, 4) - C(5, 4) = 325"
    },
    {
      t: "Tenth stop: Markov chains, first attempt",
      kind: "Expect: find the stationary distribution, or the expected number of steps to reach a state",
      p: [
        "The tenth stop is the new topic, and you get two attempts at it tonight. This is the first.",
        "A Markov chain is a set of states and a table of transition probabilities. The entry in row i and column j is the chance of going to j next, given you are at i now. Every row adds up to one. Where you go next depends only on where you are, not on how you got there.",
        "Always draw the state diagram first. If the question needs memory, like two heads in a row, add states that remember what you need.",
        "The first question type is the stationary distribution, the long run fraction of time spent in each state. It is a row of probabilities, call it pi, that does not change when you take a step. So pi equals pi times the table. Write one balance equation per state. The amount of pi at a state equals the sum of what flows in. For each state that can reach it, take that state's pi, times the chance of moving here. Then add the equation that says all the pi values sum to one. One of the balance equations is always redundant, so drop it, and solve.",
        "Three shortcuts. For two states, where the chance of switching from one to two is a, and from two back to one is b, the answer is b over a plus b, and a over a plus b. If the columns of the table also sum to one, the answer is uniform. And for a random walk on a connected graph, each vertex gets its degree divided by twice the number of edges.",
        "The second question type is the hitting time, the expected number of steps to reach a target. Set the target's value to zero. For every other state, write: the expected time from here, equals one, plus the sum over next states of the chance of going there times the expected time from there. Then solve the equations. For a fair coin, the expected number of flips to get two heads in a row is six.",
        "The third type is the probability of reaching A before B. Same idea, with one change. Set the value to one at A and zero at B, and for every other state, average the neighbors' values. There is no plus one. For a fair gambler starting with i dollars and stopping at zero or at M, the chance of reaching M is i over M.",
        "A chain is irreducible if every state can reach every other. Then there is exactly one stationary distribution. If it is also aperiodic, which a self loop guarantees, the chain converges to it from any start.",
        "What to watch. Distributions are row vectors and multiply on the left. Hitting times have the plus one, and A before B does not. After you solve, check that your pi sums to one and satisfies one equation you did not use."
      ],
      see: "pi = pi P,  and the pi values sum to 1\ntwo states, switch chances a and b:  pi = (b/(a+b), a/(a+b))\nhitting time:  T(target) = 0,  T(i) = 1 + sum of P(i,j) T(j)\nA before B:    h(A) = 1, h(B) = 0,  h(i) = sum of P(i,j) h(j)\ngraph walk:    pi(v) = deg(v) / (2 * edges)"
    },
    {
      t: "Eleventh stop: joint distributions and independence",
      kind: "Expect: a table of two variables; find marginals, a conditional, and decide independence",
      p: [
        "The eleventh stop ends the second block, and it is all about a table.",
        "A joint distribution gives the probability of every pair of values of X and Y. All the entries add up to one. Draw it as a grid, with the values of X down the side and the values of Y across the top.",
        "The marginal distribution of X comes from adding across each row. The marginal of Y comes from adding down each column. Write those totals in the margins of the table. That is where the name comes from.",
        "A conditional probability is one entry divided by the right total. The probability that X is a, given Y is b, is the joint entry, divided by the column total for b.",
        "X and Y are independent exactly when every single entry equals the product of its row total and its column total. To show they are dependent, one entry that fails is enough. The fastest giveaway is a zero entry whose row total and column total are both positive.",
        "To get the expectation of the product from the table, multiply each pair of values by its entry and add. That feeds straight into covariance.",
        "What to watch. Marginalize carefully. Most lost points here are arithmetic, adding the wrong row or column. After you fill in the margins, check that each set of totals adds to one. And remember that independence must hold for every entry, not just one."
      ],
      see: "marginal:     P(X = a) = sum over b of P(X = a, Y = b)\nconditional:  P(X = a | Y = b) = P(X = a, Y = b) / P(Y = b)\nindependent:  every entry = row total * column total"
    },
    {
      t: "Second break, then the last two synthesis questions",
      kind: "Half past eight: reset before the final stretch",
      p: [
        "It is about twenty five past eight. Take the second break. You have been working for four and a half hours, so really take it. Water, snack, stretch your hands.",
        "Then come back for synthesis three and four, with about thirty minutes each, exactly as before. Name the variable and its distribution. Go part by part. Carry answers forward.",
        "If a part asks for something you just did as a topic question, that is not a coincidence. Use the same method, and the same care.",
        "By about twenty five to ten, the synthesis questions are done, and what is left is the mop up."
      ]
    },
    {
      t: "Twelfth stop: stable matching",
      kind: "Expect: run propose and reject by hand, or decide whether a matching is stable",
      p: [
        "The mop up starts with stable matching, because running the algorithm is mechanical.",
        "There are two sides, proposers and receivers, and each one has a ranked list of the other side. Each day, every proposer who is not being held proposes to the top choice still on their list. Each receiver keeps the best offer they have seen so far, on a string, and rejects the rest. A rejected proposer crosses that name off. You repeat until a day with no rejections, and then read off the matching.",
        "Simulate it day by day in a small table, and do not skip days. Holding an offer is not accepting it. A receiver can still trade up later.",
        "A matching is stable when there is no rogue couple. A rogue couple is two people who are not matched to each other and who both prefer each other to their current partners. Both must prefer it. One sided envy is not enough.",
        "The algorithm always ends with a stable matching, and it ends within n squared days, because every day before the last, at least one name gets crossed off.",
        "The key fact for proofs is the improvement lemma. Once a receiver has an offer, the offer they hold only ever gets better. Proposers move down their lists. Receivers move up.",
        "The result is proposer optimal and receiver pessimal. Each proposer gets the best partner they could have in any stable matching, and each receiver gets the worst. Optimal does not mean first choice. If you run the algorithm with each side proposing and get the same matching both times, that is the only stable matching.",
        "What to watch. To show a matching is unstable, name one rogue couple. To show it is stable, you have to check every pair that is not matched. If the question asks for a proof, quote the improvement lemma by name."
      ],
      see: "each day: unheld proposers propose to their top remaining choice\nreceivers hold the best so far, reject the rest\nstop on a day with no rejections\nstable = no pair who BOTH prefer each other to their partners\nproposer-optimal, receiver-pessimal"
    },
    {
      t: "Thirteenth stop: countability, and Markov chains again",
      kind: "Expect: is this set countable or uncountable, with a short justification",
      p: [
        "Two things are left, and you choose between them by how the evening went.",
        "If your first Markov chain attempt felt shaky, the second attempt comes first. Draw the diagram again from scratch. Write the balance equations, or the hitting time equations, fresh. Do not copy your first attempt's setup. Then check the answer.",
        "The other one is countability, which is the most proof heavy topic, so it is the lowest priority. Attempt it only if the final offers it and you have time.",
        "A set is countable if you can list its elements one after another, so that each one appears at some finite position. Equivalently, you can match it one to one into the natural numbers. The natural numbers, the integers, the rationals, pairs of naturals, all finite strings, and all computer programs are countable. Any subset of a countable set is countable. The recipe for a listing is, order by size, then in order within each size.",
        "A set is uncountable if no such list can exist. The real numbers, any interval of them, infinite binary strings, all subsets of the naturals, and functions from the naturals to zero and one are uncountable.",
        "The proof tool is diagonalization. Assume you had a complete list. Write it as rows. Build a new object that differs from row one in position one, from row two in position two, and so on. It differs from every row, so it is not on the list. Contradiction.",
        "What to watch. Diagonalization needs infinitely long objects. It fails for finite strings, because the diagonal object would be infinitely long, and so it would not be in the set. And you rarely need an exact matching. A one to one map into a countable set proves countable. A one to one map from an uncountable set into yours proves uncountable."
      ]
    },
    {
      t: "Ten o'clock: the last check",
      kind: "The mistakes that cost a whole topic, and how to finish",
      p: [
        "You are in the last minutes. Before anything new, recheck the answers that felt shaky. Rechecking a sure thing beats a rushed attempt at a hard one.",
        "If you fell behind tonight, you drop from the bottom. Countability first, then stable matching, then joint distributions. Never rush one of the first six topics to make room for one of the last three.",
        "Here are the mistakes that cost a whole topic. Run through them against your paper.",
        "Did you write the probability that X equals a value, and not just the probability of X? Did you add variances of variables that are not independent? Did you mix up the expectation of X squared with the square of the expectation? Did you forget to square the constant in the variance of a constant times X? Did you read zero covariance as independent, or events that cannot overlap as independent?",
        "Did you swap A given B with B given A? Did you use Markov's inequality on something that can be negative? Did you divide by the variance when you should have divided by the standard deviation? Did you put a plus one in an A before B equation, or leave it out of a hitting time?",
        "And the simplest check of all. Is every probability between zero and one, and does every distribution add up to one?",
        "That is the whole exam. Thirteen stops, four stories, two breaks. You do not have to be fast tonight. You have to be clean. Define the objects first, write the setup, and check each answer on a small case.",
        "When you hand it in, the semester is finished. Good luck tonight."
      ]
    }
  ]
};
