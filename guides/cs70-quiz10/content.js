/*
  content.js — CS 70 Fall 2026 Quiz 10 study content.
  Scope: Variance, Covariance & Correlation. Built from Notes 21 and 22.
  Quiz 10 was Fri 11/20; these topics return on the final (Dec 18),
  so the countdown points at the final.

  Schema matches the Quiz 8/9 guides.
*/

window.CS70 = {
  meta: {
    course: "CS 70",
    term: "Fall 2026",
    staff: "Hug, Sabin",
    examDate: "2026-12-18T19:00:00-08:00",
    examLabel: "Final, Dec 18",
    notesUrl: "https://www.eecs70.org/",
    policiesUrl: "https://www.eecs70.org/policies/"
  },

  passedTopics: [],

  topics: [
    /* =================== 1. LOTUS =================== */
    {
      id: "lotus", name: "Expectation of a Function (LOTUS)",
      videos: [ { t: "Probability Distribution: Mean, Variance & Expected Value", by: "The Organic Chemistry Tutor", note: "Expected value and variance of a distribution", url: "https://www.youtube.com/watch?v=KMLR_lOnVmI" } ],
      threshold: "The E[X²] step every variance problem starts with", allOrNothing: false,
      note: [
        { h: "The rule", body: "To get the expectation of a function of X, weight the function values the same way you weighted X: E[f(X)] = Σₓ f(x)·ℙ[X = x]. This is sometimes called LOTUS, the Law of the Unconscious Statistician." },
        { h: "The case you will actually use", body: "By far the most common instance is E[X²] = Σₓ x²·ℙ[X = x]. You need E[X²] for variance, so this is really the first move of almost every Quiz 10 problem." },
        { h: "The warning to tattoo on your hand", body: "E[f(X)] ≠ f(E[X]) in general. In particular E[X²] ≠ (E[X])². A fair die has E[X²] = 91/6 ≈ 15.17 but (E[X])² = 12.25. They are different numbers, and the gap between them is exactly the variance." }
      ],
      formulas: [
        { k: "LOTUS", v: "E[f(X)] = Σₓ f(x)·ℙ[X = x]" },
        { k: "Second moment", v: "E[X²] = Σₓ x²·ℙ[X = x]" },
        { k: "The trap", v: "E[X²] ≠ (E[X])²" }
      ],
      worked: [
        { tag: "Fair die", q: "Compute E[X²] for one fair die.", a: "E[X²] = (1² + 2² + 3² + 4² + 5² + 6²)/6 = (1 + 4 + 9 + 16 + 25 + 36)/6 = <b>91/6</b> ≈ 15.17. Compare (E[X])² = 3.5² = 12.25, which is smaller." },
        { tag: "Uniform{1,2,3}", q: "For X uniform on {1, 2, 3}, find E[X²].", a: "E[X²] = (1 + 4 + 9)/3 = <b>14/3</b> ≈ 4.67, while (E[X])² = 2² = 4. Different, as always." },
        { tag: "A nonlinear f", q: "For a fair die, is E[1/X] equal to 1/E[X]?", a: "E[1/X] = (1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6)/6 = 49/120 ≈ 0.408, but 1/E[X] = 1/3.5 = 2/7 ≈ 0.286. <b>Not equal.</b> f(E[X]) is almost never E[f(X)]." }
      ],
      quiz: [
        { q: "LOTUS says E[f(X)] equals:", choices: ["f(E[X])", "Σₓ f(x)·ℙ[X = x]", "Σₓ x·ℙ[X = x]", "f(X)·ℙ[X]"], answer: 1, why: "Weight each f(x) by the probability of that x, then sum." },
        { q: "For one fair die, E[X²] =", type: "sa", accept: ["91/6", "15.17", "15.166666666666666"], answer: "91/6 ≈ 15.17", why: "(1+4+9+16+25+36)/6 = 91/6." },
        { q: "Is E[X²] always equal to (E[X])²?", choices: ["Yes", "No"], answer: 1, why: "They differ by exactly the variance, which is zero only for a constant." },
        { q: "For X uniform on {1, 2, 3}, E[X²] =", type: "sa", accept: ["14/3", "4.67", "4.666666666666667"], answer: "14/3", why: "(1 + 4 + 9)/3 = 14/3." }
      ]
    },

    /* =================== 2. VARIANCE & STANDARD DEVIATION =================== */
    {
      id: "variance", name: "Variance & Standard Deviation",
      videos: [ { t: "Probability Distribution: Mean, Variance & Expected Value", by: "The Organic Chemistry Tutor", note: "Expected value and variance of a distribution", url: "https://www.youtube.com/watch?v=KMLR_lOnVmI" } ],
      threshold: "The definition and the formula you actually use", allOrNothing: false,
      note: [
        { h: "What variance measures", body: "Variance is the expected squared distance from the mean: with μ = E[X], Var(X) = E[(X − μ)²]. It is large when X is usually far from its mean and small when X stays close." },
        { h: "The formula you will actually use", body: "Expanding the square gives the computing formula Var(X) = E[X²] − μ². So the recipe is: find μ = E[X], find E[X²] by LOTUS, then subtract μ². Almost every variance you compute goes through this." },
        { h: "Standard deviation", body: "The standard deviation is σ(X) = √Var(X). Taking the square root puts it back in the same units as X, so σ is the typical distance of X from its mean. Variance and σ carry the same information, just squared or not." },
        { h: "Scaling and shifting", body: "Var(cX) = c²·Var(X): a constant multiplier comes out squared, and σ(cX) = |c|·σ(X). Adding a constant changes nothing: Var(X + b) = Var(X), because shifting every value moves the mean too and leaves the spread untouched." }
      ],
      formulas: [
        { k: "Definition", v: "Var(X) = E[(X − μ)²]" },
        { k: "Computing formula", v: "Var(X) = E[X²] − μ²" },
        { k: "Std deviation", v: "σ(X) = √Var(X)" },
        { k: "Scale / shift", v: "Var(cX) = c²Var(X); Var(X + b) = Var(X)" }
      ],
      worked: [
        { tag: "Fair die", q: "Find Var(X) for one fair die.", a: "μ = 7/2 and E[X²] = 91/6. So Var(X) = 91/6 − (7/2)² = 91/6 − 49/4 = <b>35/12</b> ≈ 2.92, and σ = √(35/12) ≈ 1.71." },
        { tag: "Scaling", q: "Using Var(X) = 35/12 for the die, what is Var(2X)?", a: "Var(2X) = 2²·Var(X) = 4·(35/12) = <b>35/3</b>. The multiplier comes out squared." },
        { tag: "Shifting", q: "What is Var(X + 10) for the die?", a: "Adding a constant does not change spread, so Var(X + 10) = Var(X) = <b>35/12</b>." }
      ],
      learn: [
        { teach: "<h3>The three-step recipe</h3><p>Every variance computation is the same three moves: find the mean μ = E[X], find the second moment E[X²] with LOTUS, then subtract: Var(X) = E[X²] − μ². Let us run it on a fair die.</p>",
          check: { q: "The computing formula for variance is:", choices: ["Var(X) = E[X²] + μ²", "Var(X) = E[X²] − μ²", "Var(X) = (E[X])² − E[X²]"], answer: 1, why: "Second moment minus the square of the mean." } },
        { teach: "<h3>Step 1 and 2: the two pieces</h3><p>For a fair die, μ = (1+2+3+4+5+6)/6 = 7/2, so μ² = 49/4. And E[X²] = (1+4+9+16+25+36)/6 = 91/6. Notice you need both, and they are different computations.</p>",
          check: { q: "For a fair die, μ² (the square of the mean) equals:", type: "sa", accept: ["49/4", "12.25"], answer: "49/4", why: "μ = 7/2, so μ² = 49/4 = 12.25." } },
        { teach: "<h3>Step 3: subtract</h3><p>Var(X) = E[X²] − μ² = 91/6 − 49/4. Put over 12: 182/12 − 147/12 = 35/12. So the die has variance 35/12, and σ = √(35/12) ≈ 1.71.</p>",
          check: { q: "91/6 − 49/4 =", type: "sa", accept: ["35/12", "2.92", "2.9166666666666665"], answer: "35/12", why: "182/12 − 147/12 = 35/12." } },
        { teach: "<h3>Then scaling is free</h3><p>Once you have Var(X), remember Var(cX) = c²Var(X) and Var(X + b) = Var(X). So Var(2X) = 4·(35/12) = 35/3, and Var(X + 100) is still 35/12. Multipliers square, shifts vanish.</p>" }
      ],
      quiz: [
        { q: "The computing formula for variance is:", choices: ["E[X²] + μ²", "E[X²] − μ²", "μ² − E[X²]", "E[(X − μ)]"], answer: 1, why: "Var(X) = E[X²] − (E[X])²." },
        { q: "The standard deviation σ(X) equals:", type: "sa", accept: ["sqrt(var(x))", "√var(x)", "square root of the variance", "sqrt(variance)"], answer: "√Var(X)", why: "The square root of the variance, back in the units of X." },
        { q: "If Var(X) = v, then Var(3X) =", type: "sa", accept: ["9v", "9 var(x)", "9*v"], answer: "9v", why: "Var(cX) = c²Var(X), and 3² = 9." },
        { q: "For one fair die, Var(X) =", type: "sa", accept: ["35/12", "2.92", "2.9166666666666665"], answer: "35/12", why: "91/6 − 49/4 = 35/12." }
      ]
    },

    /* =================== 3. VARIANCE OF COMMON DISTRIBUTIONS =================== */
    {
      id: "variance-distributions", name: "Variance of Common Distributions",
      videos: [ { t: "Binomial Distribution: Probability, Mean & Standard Deviation", by: "The Organic Chemistry Tutor", note: "Worked binomial problems", url: "https://www.youtube.com/watch?v=3PWKQiLK41M" }, { t: "Geometric Distribution: Probability, Mean, Variance & SD", by: "The Organic Chemistry Tutor", note: "Worked geometric problems", url: "https://www.youtube.com/watch?v=d5iAWPnrH6w" } ],
      threshold: "Recognize the distribution, recall its variance", allOrNothing: false,
      note: [
        { h: "The five to memorize", body: "Just like you learned the means on Quiz 9, learn these variances cold. <b>Bernoulli(p)</b>: p(1−p). <b>Binomial(n, p)</b>: np(1−p). <b>Uniform{1,…,n}</b>: (n²−1)/12. <b>Geometric(p)</b>: (1−p)/p². <b>Poisson(λ)</b>: λ." },
        { h: "Two you can derive on sight", body: "An indicator I_A is just a Bernoulli, so Var(I_A) = p(1−p) with p = ℙ[A]. And a fair die is Uniform{1,…,6}, so its variance is (36−1)/12 = 35/12, matching the hand computation." },
        { h: "A memory hook for Poisson", body: "For a Poisson, the mean and the variance are the same number, λ. That is unusual and worth remembering, since it is a quick way to spot or sanity-check a Poisson." }
      ],
      formulas: [
        { k: "Bernoulli(p)", v: "p(1−p)" },
        { k: "Binomial(n,p)", v: "np(1−p)" },
        { k: "Uniform{1..n}", v: "(n²−1)/12" },
        { k: "Geometric(p)", v: "(1−p)/p²" },
        { k: "Poisson(λ)", v: "λ (same as the mean)" }
      ],
      worked: [
        { tag: "Binomial", q: "X ~ Binomial(10, 1/2), the number of heads in 10 fair flips. Find Var(X).", a: "Var(X) = np(1−p) = 10·(1/2)·(1/2) = <b>10/4 = 2.5</b>, so σ = √2.5 ≈ 1.58." },
        { tag: "Geometric", q: "X ~ Geometric(1/6), rolls until the first 6. Find Var(X).", a: "Var(X) = (1−p)/p² = (5/6)/(1/6)² = (5/6)·36 = <b>30</b>." },
        { tag: "Poisson", q: "X ~ Poisson(4). Give both the mean and the variance.", a: "Both equal λ, so E[X] = 4 and Var(X) = <b>4</b>." }
      ],
      quiz: [
        { q: "The variance of Binomial(n, p) is:", choices: ["np", "np(1−p)", "(n²−1)/12", "p(1−p)"], answer: 1, why: "Sum of n independent Bernoulli(p) indicators, each with variance p(1−p)." },
        { q: "The variance of Geometric(p) is:", type: "sa", accept: ["(1-p)/p^2", "(1-p)/p²", "(1 - p) / p^2"], answer: "(1−p)/p²", why: "Standard geometric variance." },
        { q: "For X ~ Poisson(λ), the variance equals:", type: "sa", accept: ["λ", "lambda"], answer: "λ", why: "A Poisson has mean and variance both equal to λ." },
        { q: "An indicator I_A with ℙ[A] = p has variance:", type: "sa", accept: ["p(1-p)", "p(1 - p)", "p - p^2", "p(1−p)"], answer: "p(1−p)", why: "An indicator is Bernoulli(p)." }
      ]
    },

    /* =================== 4. VARIANCE OF SUMS & INDEPENDENCE =================== */
    {
      id: "variance-sums", name: "Variance of Sums & Independence",
      videos: [ { t: "Correlation Coefficient using the Covariance Formula", by: "The Organic Chemistry Tutor", note: "Covariance is the cross term in Var(X+Y); when variables are independent it is zero, so the variances just add", url: "https://www.youtube.com/watch?v=5wIiOFnXSYs" } ],
      threshold: "When variances add, and when they do not", allOrNothing: false,
      note: [
        { h: "The two independence facts", body: "For <b>independent</b> X and Y: the expectation of the product factors, E[XY] = E[X]·E[Y], and variances add, Var(X + Y) = Var(X) + Var(Y). Both of these need independence." },
        { h: "Many variables", body: "For independent X₁, …, Xₙ, Var(Σ Xᵢ) = Σ Var(Xᵢ). If they are i.i.d., Var = n·Var(X₁), so the standard deviation grows like √n. The mean grows like n but the spread grows like √n, which is why averages <b>concentrate</b>: this is the whole idea behind the next quiz." },
        { h: "The warning", body: "Neither rule holds in general. Var(X + Y) = Var(X) + Var(Y) can fail badly when X and Y are dependent (the fix is the covariance term, next topic). Contrast this with linearity of expectation, E[X + Y] = E[X] + E[Y], which never needs independence." },
        { h: "Binomial, cleanly", body: "Write X ~ Binomial(n, p) as a sum of n independent indicators Iᵢ, each Var(Iᵢ) = p(1−p). Since they are independent, Var(X) = n·p(1−p). That is where np(1−p) comes from." }
      ],
      formulas: [
        { k: "Independent product", v: "E[XY] = E[X]·E[Y]" },
        { k: "Independent sum", v: "Var(X + Y) = Var(X) + Var(Y)" },
        { k: "i.i.d. sum", v: "Var(Σ Xᵢ) = n·Var(X₁), σ ∝ √n" },
        { k: "Not general", v: "both fail without independence" }
      ],
      worked: [
        { tag: "Two dice", q: "X and Y are independent fair dice. Find Var(X + Y).", a: "Variances add: Var(X + Y) = Var(X) + Var(Y) = 35/12 + 35/12 = <b>35/6</b> ≈ 5.83." },
        { tag: "Binomial", q: "Derive Var(Binomial(n, p)) with indicators.", a: "X = I₁ + ⋯ + Iₙ with the Iᵢ independent, each Var(Iᵢ) = p(1−p). Independent, so Var(X) = Σ Var(Iᵢ) = <b>np(1−p)</b>." },
        { tag: "Averages concentrate", q: "Count heads in n i.i.d. fair flips. How does the standard deviation grow?", a: "Var = n·(1/4), so σ = √n/2. The mean is n/2 but the spread is only about √n/2, so for large n the fraction of heads clusters tightly near 1/2." }
      ],
      quiz: [
        { q: "For independent X and Y, Var(X + Y) equals:", choices: ["Var(X) + Var(Y)", "Var(X) + Var(Y) + 2E[XY]", "Var(X)·Var(Y)", "Var(X) − Var(Y)"], answer: 0, why: "Variances add when the variables are independent." },
        { q: "For independent X and Y, E[XY] equals:", type: "sa", accept: ["e[x]e[y]", "e[x]*e[y]", "e[x]·e[y]", "e[x] e[y]"], answer: "E[X]·E[Y]", why: "The expectation of the product factors under independence." },
        { q: "Does Var(X + Y) = Var(X) + Var(Y) require independence?", choices: ["No, it always holds", "Yes"], answer: 1, why: "Without independence you need a covariance term: Var(X+Y) = Var(X) + Var(Y) + 2cov(X,Y)." },
        { q: "Two independent fair dice. Var of their sum:", type: "sa", accept: ["35/6", "5.83", "5.833333333333333"], answer: "35/6", why: "35/12 + 35/12 = 35/6." }
      ]
    },

    /* =================== 5. COVARIANCE =================== */
    {
      id: "covariance", name: "Covariance",
      videos: [ { t: "Correlation Coefficient using the Covariance Formula", by: "The Organic Chemistry Tutor", note: "Covariance and correlation, worked", url: "https://www.youtube.com/watch?v=5wIiOFnXSYs" } ],
      threshold: "How two variables move together", allOrNothing: false,
      note: [
        { h: "The definition", body: "Covariance measures whether two variables tend to move together: cov(X, Y) = E[(X − μ_X)(Y − μ_Y)] = E[XY] − E[X]·E[Y]. Positive means they tend to be large together, negative means one is large when the other is small." },
        { h: "The fact that makes sums work", body: "Var(X + Y) = Var(X) + Var(Y) + 2·cov(X, Y). The covariance term is exactly what independence kills, which is why variances add only in the independent case. This is the general sum rule." },
        { h: "Independence and the one-way street", body: "If X and Y are independent then cov(X, Y) = 0. The converse is <b>false</b>: cov(X, Y) = 0 does not imply independent. Zero covariance only rules out a linear relationship, not every relationship." },
        { h: "Handy properties", body: "cov(X, X) = Var(X). Covariance is bilinear: constants added drop out and multipliers pull out, cov(aX + b, cY + d) = ac·cov(X, Y), and more generally cov(Σ aᵢXᵢ, Σ bⱼYⱼ) = ΣΣ aᵢbⱼ·cov(Xᵢ, Yⱼ)." }
      ],
      formulas: [
        { k: "Definition", v: "cov(X, Y) = E[XY] − E[X]E[Y]" },
        { k: "cov with itself", v: "cov(X, X) = Var(X)" },
        { k: "Sum rule", v: "Var(X+Y) = Var(X) + Var(Y) + 2cov(X, Y)" },
        { k: "Independent / bilinear", v: "indep ⇒ cov = 0 (not converse); cov(aX+b, cY+d) = ac·cov(X,Y)" }
      ],
      worked: [
        { tag: "From the pieces", q: "If E[XY] = 2, E[X] = 1, E[Y] = 1.5, find cov(X, Y).", a: "cov(X, Y) = E[XY] − E[X]E[Y] = 2 − (1)(1.5) = <b>0.5</b>. Positive, so they tend to move together." },
        { tag: "Variance of a sum", q: "Var(X) = 2, Var(Y) = 3, cov(X, Y) = 1. Find Var(X + Y).", a: "Var(X + Y) = 2 + 3 + 2·(1) = <b>7</b>. Without the covariance term you would have gotten 5, which would be wrong here." },
        { tag: "Zero cov, still dependent", q: "X is uniform on {−1, 0, 1} and Y = X². Find cov(X, Y) and comment.", a: "E[X] = 0, and E[XY] = E[X³] = 0, so cov(X, Y) = 0 − 0 = <b>0</b>. Yet Y is completely determined by X. So zero covariance does <b>not</b> mean independent." }
      ],
      learn: [
        { teach: "<h3>What covariance is</h3><p>cov(X, Y) = E[XY] − E[X]E[Y]. Read the sign: positive means X and Y tend to be big together, negative means they move in opposite directions, zero means no <i>linear</i> tendency either way.</p>",
          check: { q: "cov(X, Y) equals:", choices: ["E[X]E[Y] − E[XY]", "E[XY] − E[X]E[Y]", "E[XY] + E[X]E[Y]"], answer: 1, why: "Expectation of the product minus the product of the expectations." } },
        { teach: "<h3>Why it appears in Var(X + Y)</h3><p>The honest sum rule is Var(X + Y) = Var(X) + Var(Y) + 2cov(X, Y). When X and Y are independent, cov = 0 and the familiar “variances add” falls out. When they are not, you must keep the 2cov term.</p>",
          check: { q: "Var(X + Y) in general equals:", choices: ["Var(X) + Var(Y)", "Var(X) + Var(Y) + 2cov(X, Y)", "Var(X) + Var(Y) + cov(X, Y)"], answer: 1, why: "The covariance term carries the dependence, with a factor of 2." } },
        { teach: "<h3>The one-way street</h3><p>Independent forces cov = 0. But cov = 0 does not force independence. The example Y = X² with X uniform on {−1, 0, 1} has covariance 0 while Y is fully determined by X. Covariance only sees linear association.</p>",
          check: { q: "If cov(X, Y) = 0, must X and Y be independent?", choices: ["Yes", "No"], answer: 1, why: "Zero covariance rules out linear association only, not every dependence." } },
        { teach: "<h3>The shortcuts</h3><p>cov(X, X) = Var(X), so variance is just covariance with itself. And covariance is bilinear: cov(aX + b, cY + d) = ac·cov(X, Y). Added constants fall away, multipliers pull straight out. These two facts handle most computations fast.</p>" }
      ],
      quiz: [
        { q: "cov(X, Y) equals:", choices: ["E[XY] − E[X]E[Y]", "E[X]E[Y] − E[XY]", "E[X²] − μ²", "E[(X − Y)²]"], answer: 0, why: "Expectation of the product minus product of expectations." },
        { q: "cov(X, X) equals:", type: "sa", accept: ["var(x)", "variance of x", "var(x) = e[x^2]-μ^2"], answer: "Var(X)", why: "Covariance of a variable with itself is its variance." },
        { q: "If cov(X, Y) = 0, are X and Y necessarily independent?", choices: ["Yes", "No"], answer: 1, why: "Independence implies cov = 0, but not the reverse." },
        { q: "In general, Var(X + Y) =", choices: ["Var(X) + Var(Y)", "Var(X) + Var(Y) + 2cov(X, Y)", "Var(X)·Var(Y)"], answer: 1, why: "Keep the 2cov(X, Y) term unless the variables are independent." }
      ]
    },

    /* =================== 6. CORRELATION =================== */
    {
      id: "correlation", name: "Correlation",
      videos: [ { t: "Correlation Coefficient using the Covariance Formula", by: "The Organic Chemistry Tutor", note: "Covariance and correlation, worked", url: "https://www.youtube.com/watch?v=5wIiOFnXSYs" } ],
      threshold: "Covariance rescaled to live in [−1, 1]", allOrNothing: false,
      note: [
        { h: "The definition", body: "Correlation is covariance divided by the two standard deviations: Corr(X, Y) = cov(X, Y) / (σ(X)·σ(Y)). It is the covariance of the <b>standardized</b> versions of X and Y, which makes it unit-free." },
        { h: "Why it beats covariance", body: "The raw size of a covariance depends on the units and scale of X and Y, so you cannot tell from the number alone whether an association is strong. Correlation fixes this: it always lands in [−1, +1], so it is comparable across different pairs of variables." },
        { h: "Reading the value", body: "The sign matches the covariance. The magnitude measures how close to a straight line the relationship is. Corr(X, Y) = +1 or −1 exactly when Y is a perfect linear function of X, Y = aX + b, with a &gt; 0 giving +1 and a &lt; 0 giving −1." },
        { h: "Standardized variables", body: "The standardized version of X is X̃ = (X − μ)/σ. It has mean 0 and variance 1, so it strips out the units and scale. Correlation is exactly E[X̃·Ỹ]." }
      ],
      formulas: [
        { k: "Definition", v: "Corr(X, Y) = cov(X, Y) / (σ(X)·σ(Y))" },
        { k: "Range", v: "−1 ≤ Corr(X, Y) ≤ +1" },
        { k: "Extremes", v: "Corr = ±1 ⇔ Y = aX + b (a>0: +1, a<0: −1)" },
        { k: "Standardized", v: "X̃ = (X − μ)/σ, mean 0, variance 1" }
      ],
      worked: [
        { tag: "From the pieces", q: "cov(X, Y) = 0.5, σ(X) = 1, σ(Y) = 2. Find Corr(X, Y).", a: "Corr(X, Y) = 0.5 / (1·2) = <b>0.25</b>. A weak positive association." },
        { tag: "Perfect line", q: "Y = 3X + 5. What is Corr(X, Y)?", a: "Y is a linear function of X with positive slope, so Corr(X, Y) = <b>+1</b>, no computation needed." },
        { tag: "Negative line", q: "Y = −2X + 1. What is Corr(X, Y)?", a: "Linear with negative slope, so Corr(X, Y) = <b>−1</b>." }
      ],
      quiz: [
        { q: "Corr(X, Y) equals:", choices: ["cov(X, Y)", "cov(X, Y) / (σ(X)·σ(Y))", "cov(X, Y)·σ(X)·σ(Y)", "E[XY]"], answer: 1, why: "Covariance normalized by the two standard deviations." },
        { q: "The correlation always lies in which range?", type: "sa", accept: ["[-1,1]", "-1 to 1", "[-1, 1]", "-1 and 1", "between -1 and 1"], answer: "[−1, +1]", why: "Correlation is the covariance of standardized variables, which is bounded by 1 in magnitude." },
        { q: "Corr(X, Y) = +1 means:", choices: ["X and Y are independent", "Y is a perfect increasing linear function of X", "cov(X, Y) = 0", "Var(X) = Var(Y)"], answer: 1, why: "Correlation hits +1 exactly when Y = aX + b with a > 0." },
        { q: "A standardized variable X̃ = (X − μ)/σ has mean and variance:", type: "sa", accept: ["0 and 1", "mean 0 variance 1", "0, 1", "0 and 1 respectively"], answer: "mean 0, variance 1", why: "Subtracting the mean centers it, dividing by σ scales the variance to 1." }
      ]
    }
  ],

  /* Synthesis: braided problems, quiz style. */
  synthesis: [
    { tag: "Sum rule, with and without independence",
      q: "X and Y are fair dice, each with variance 35/12. Find Var(X + Y) if they are independent, and then if Y = X (perfectly dependent). Explain the gap.",
      a: "<b>Independent:</b> variances add, Var(X + Y) = 35/12 + 35/12 = <b>35/6</b>. <b>If Y = X:</b> then X + Y = 2X, so Var(2X) = 4·(35/12) = <b>35/3</b>, which is twice as large. The difference is the covariance term: with Y = X, cov(X, Y) = Var(X) = 35/12, and Var(X) + Var(Y) + 2cov = 35/12 + 35/12 + 2·(35/12) = 35/3.",
      lesson: "Dependence can change a variance by a lot. The clean rule Var(X+Y) = Var(X) + Var(Y) is only the independent special case. When in doubt, write the full Var(X) + Var(Y) + 2cov(X, Y) and check whether cov is really zero." },
    { tag: "Covariance and correlation of two indicators",
      q: "Draw one card from a standard deck. Let X = 1 if it is red, Y = 1 if it is a heart. Find cov(X, Y) and Corr(X, Y).",
      a: "ℙ[red] = 1/2, ℙ[heart] = 1/4, and every heart is red so ℙ[red and heart] = 1/4, giving E[XY] = 1/4. Then cov(X, Y) = 1/4 − (1/2)(1/4) = 1/4 − 1/8 = <b>1/8</b>. For correlation: Var(X) = (1/2)(1/2) = 1/4 so σ(X) = 1/2, and Var(Y) = (1/4)(3/4) = 3/16 so σ(Y) = √3/4. Thus Corr(X, Y) = (1/8) / ((1/2)(√3/4)) = (1/8)/(√3/8) = <b>1/√3</b> ≈ 0.577.",
      lesson: "Indicators turn covariance into probabilities: E[XY] = ℙ[both events], so cov = ℙ[A ∩ B] − ℙ[A]ℙ[B], which is exactly the independence gap from Quiz 8. Correlation then rescales it into a comparable 0.58." }
  ]
};

/* This guide's own practice problems. */
window.CS70.practice = {
  "lotus": [
    { q: "X ~ Bernoulli(p). Compute E[X²], and notice how it compares to E[X].", sol: "X is 0 or 1, and 0² = 0, 1² = 1, so E[X²] = p = E[X]. For a 0/1 variable the second moment equals the mean." },
    { q: "X is uniform on {1, 2, 3, 4}. Find E[X²].", sol: "(1 + 4 + 9 + 16)/4 = 30/4 = 7.5." },
    { q: "A fair coin pays X = 2 on heads and X = 0 on tails. Find E[X²] and (E[X])².", sol: "E[X²] = (1/2)(4) + (1/2)(0) = 2. E[X] = 1, so (E[X])² = 1. They differ, and the gap 1 is the variance." }
  ],
  "variance": [
    { q: "X is uniform on {1, 2, 3, 4}. Find Var(X).", sol: "μ = 2.5, E[X²] = 7.5, so Var(X) = 7.5 − 6.25 = 1.25. (Check with the formula (n²−1)/12 = 15/12 = 1.25.)" },
    { q: "Y = 5X + 3 where Var(X) = 2. Find Var(Y) and σ(Y).", sol: "Var(Y) = 5²·Var(X) = 25·2 = 50, and the +3 does nothing. σ(Y) = √50 ≈ 7.07." },
    { q: "A fair coin pays $3 on heads and $1 on tails. Find the variance of the payout.", sol: "μ = 2, E[X²] = (1/2)(9) + (1/2)(1) = 5, Var = 5 − 4 = 1." }
  ],
  "variance-distributions": [
    { q: "A biased coin has p = 0.2. You flip it 50 times. Variance of the number of heads?", sol: "Binomial(50, 0.2): np(1−p) = 50·0.2·0.8 = 8." },
    { q: "You draw cards with replacement until the first ace. Variance of the number of draws?", sol: "Geometric(1/13): (1−p)/p² = (12/13)/(1/13)² = (12/13)·169 = 156." },
    { q: "X ~ Poisson(9). Give the mean, variance, and standard deviation.", sol: "Mean 9, variance 9, σ = 3." }
  ],
  "variance-sums": [
    { q: "Roll three independent fair dice. Variance of the total?", sol: "Each die has variance 35/12, independent, so Var(total) = 3·(35/12) = 35/4 = 8.75." },
    { q: "X ~ Binomial(100, 0.5). Find Var(X) and σ(X).", sol: "Var = 100·0.5·0.5 = 25, σ = 5." },
    { q: "Average n = 400 i.i.d. fair dice: let A = (X₁ + ⋯ + Xₙ)/n. Find Var(A).", sol: "Var(sum) = 400·(35/12). Then Var(A) = Var(sum)/n² = (400·35/12)/400² = (35/12)/400 ≈ 0.0073. The average barely varies, which is concentration." }
  ],
  "covariance": [
    { q: "E[XY] = 10, E[X] = 2, E[Y] = 4. Find cov(X, Y).", sol: "10 − (2)(4) = 2." },
    { q: "Var(X) = 4, Var(Y) = 9, cov(X, Y) = −2. Find Var(X + Y) and Var(X − Y).", sol: "Var(X + Y) = 4 + 9 + 2(−2) = 9. Var(X − Y) = 4 + 9 − 2(−2) = 17 (the sign on the 2cov term flips for a difference)." },
    { q: "Using bilinearity, express cov(2X + 1, 3Y − 4) in terms of cov(X, Y).", sol: "Constants drop, multipliers pull out: 2·3·cov(X, Y) = 6·cov(X, Y)." }
  ],
  "correlation": [
    { q: "cov(X, Y) = −3, σ(X) = 2, σ(Y) = 3. Find Corr(X, Y).", sol: "−3 / (2·3) = −0.5." },
    { q: "Y = −4X + 7. What is Corr(X, Y), and why do you not need any numbers?", sol: "Y is an exact linear function of X with negative slope, so Corr = −1 regardless of the distribution of X." },
    { q: "If Corr(X, Y) = 0.8 and σ(X) = σ(Y) = 2, find cov(X, Y).", sol: "cov = Corr·σ(X)σ(Y) = 0.8·4 = 3.2." }
  ]
};

/* Reread the source material. */
window.CS70.exams = [
  { sem: "Note 21 · Variance", exam: "https://www.eecs70.org/", sol: "https://www.eecs70.org/" },
  { sem: "Note 22 · Covariance & Correlation", exam: "https://www.eecs70.org/", sol: "https://www.eecs70.org/" }
];
window.CS70.resourceLinks = [
  { label: "Course notes (all)", url: "https://www.eecs70.org/" },
  { label: "Homework & solutions", url: "https://www.eecs70.org/" },
  { label: "Discussion worksheets", url: "https://www.eecs70.org/discussions/" },
  { label: "Resources page", url: "https://www.eecs70.org/resources/" }
];

window.CS70.queue = [
  { id: "lotus",                  name: "Expectation of a Function (LOTUS)" },
  { id: "variance",               name: "Variance & Standard Deviation" },
  { id: "variance-distributions", name: "Variance of Common Distributions" },
  { id: "variance-sums",          name: "Variance of Sums & Independence" },
  { id: "covariance",             name: "Covariance" },
  { id: "correlation",            name: "Correlation" }
];
