/*
  content.js — CS 70 Fall 2026 Quiz 11 study content.
  Scope: Concentration Inequalities & LLN, Continuous Distributions,
  Gaussian Distribution & CLT. Built from Notes 23, 24, and 25.
  Quiz 11 is Fri Dec 4. This is the last and largest quiz.

  Schema matches the Quiz 8/9/10 guides.
*/

window.CS70 = {
  meta: {
    course: "CS 70",
    term: "Fall 2026",
    staff: "Hug, Sabin",
    examDate: "2026-12-04T19:00:00-08:00",
    examLabel: "Friday, Dec 4",
    notesUrl: "https://www.eecs70.org/",
    policiesUrl: "https://www.eecs70.org/policies/"
  },

  passedTopics: [],

  topics: [
    /* =================== 1. MARKOV'S INEQUALITY =================== */
    {
      id: "markov", name: "Markov's Inequality",
      videos: [ { t: "Markov's Inequality Intuition", by: "Ben Lambert", note: "Builds the intuition for the bound, then the formula", url: "https://www.youtube.com/watch?v=4nHcPJsxyv8" } ],
      threshold: "A bound from the mean alone", allOrNothing: false,
      note: [
        { h: "The statement", body: "For a <b>nonnegative</b> random variable X with finite mean and any constant c &gt; 0, ℙ[X ≥ c] ≤ E[X]/c. It bounds the chance of a large value using only the mean." },
        { h: "The nonnegative catch", body: "Markov needs X ≥ 0. The intuition: not everyone can be far above average when nothing is below zero to balance it out. At most 1/k of a nonnegative population can be k times the average, which is Markov with c = k·E[X]." },
        { h: "When to reach for it", body: "Use Markov when all you know is the mean. It is the weakest of the bounds and often loose, but it needs almost no information. If you also know the variance, Chebyshev (next) does much better." }
      ],
      formulas: [
        { k: "Markov", v: "ℙ[X ≥ c] ≤ E[X]/c  (X ≥ 0, c > 0)" },
        { k: "Multiple-of-mean form", v: "ℙ[X ≥ k·E[X]] ≤ 1/k" },
        { k: "Requirement", v: "X must be nonnegative" }
      ],
      worked: [
        { tag: "From the mean", q: "A nonnegative X has E[X] = 5. Bound ℙ[X ≥ 20].", a: "ℙ[X ≥ 20] ≤ E[X]/20 = 5/20 = <b>1/4</b>. All from the mean, no other information needed." },
        { tag: "Note 23 · coin tosses", q: "Toss a fair coin n times, X = number of heads. Bound ℙ[X ≥ (3/4)n] with Markov.", a: "X ~ Binomial(n, 1/2), so E[X] = n/2. Markov: ℙ[X ≥ 3n/4] ≤ (n/2)/(3n/4) = <b>2/3</b>. Notice this does not shrink with n, which is why Markov is weak here." },
        { tag: "Multiple of the mean", q: "For any nonnegative X, bound the chance it is at least 10 times its mean.", a: "ℙ[X ≥ 10·E[X]] ≤ <b>1/10</b>, directly from the multiple-of-mean form." }
      ],
      quiz: [
        { q: "Markov's inequality states, for nonnegative X and c > 0:", choices: ["ℙ[X ≥ c] ≤ Var(X)/c²", "ℙ[X ≥ c] ≤ E[X]/c", "ℙ[X ≥ c] ≤ c/E[X]", "ℙ[|X − μ| ≥ c] ≤ E[X]/c"], answer: 1, why: "The mean over the threshold, for a nonnegative variable." },
        { q: "Markov's inequality requires X to be:", type: "sa", accept: ["nonnegative", "non-negative", "≥ 0", "greater than or equal to 0", "positive"], answer: "nonnegative", why: "It only applies to random variables that never go below 0." },
        { q: "A nonnegative X has mean 4. An upper bound on ℙ[X ≥ 16] is:", type: "sa", accept: ["1/4", "0.25", ".25"], answer: "1/4", why: "E[X]/16 = 4/16 = 1/4." },
        { q: "The chance a nonnegative variable is at least 5 times its mean is at most:", type: "sa", accept: ["1/5", "0.2", ".2"], answer: "1/5", why: "ℙ[X ≥ k·E[X]] ≤ 1/k with k = 5." }
      ]
    },

    /* =================== 2. CHEBYSHEV'S INEQUALITY =================== */
    {
      id: "chebyshev", name: "Chebyshev's Inequality",
      videos: [ { t: "Examples of Chebyshev's Inequality", by: "Engineering Funda", note: "Worked Chebyshev bound examples", url: "https://www.youtube.com/watch?v=MePKCf0U2-E" } ],
      threshold: "A much tighter bound using the variance", allOrNothing: false,
      note: [
        { h: "The statement", body: "For any random variable X with mean μ and any c &gt; 0, ℙ[|X − μ| ≥ c] ≤ Var(X)/c². It bounds the chance of landing far from the mean, in either direction, using the variance." },
        { h: "The k-sigma form", body: "Setting c = kσ gives ℙ[|X − μ| ≥ kσ] ≤ 1/k². So at least 1 − 1/k² of the distribution sits within k standard deviations of the mean. For k = 2, at least 3/4 is within 2σ." },
        { h: "Why it beats Markov", body: "Chebyshev uses the variance, not just the mean, so it is far tighter. On the coin example Markov gave the constant 2/3, while Chebyshev gives 4/n, which shrinks as n grows. It also applies to any variable with a mean and variance, no nonnegativity needed." },
        { h: "How it is proved", body: "Apply Markov to the nonnegative variable Y = (X − μ)², whose mean is Var(X). That is the whole trick, and it is worth remembering as the link between the two inequalities." }
      ],
      formulas: [
        { k: "Chebyshev", v: "ℙ[|X − μ| ≥ c] ≤ Var(X)/c²" },
        { k: "k-sigma form", v: "ℙ[|X − μ| ≥ kσ] ≤ 1/k²" },
        { k: "Within kσ", v: "at least 1 − 1/k² of the mass" },
        { k: "No sign requirement", v: "works for any X with a mean and variance" }
      ],
      worked: [
        { tag: "Direct", q: "X has mean 10 and variance 4. Bound ℙ[|X − 10| ≥ 6].", a: "ℙ[|X − 10| ≥ 6] ≤ Var(X)/6² = 4/36 = <b>1/9</b>." },
        { tag: "k-sigma", q: "What fraction of any distribution lies within 2 standard deviations of the mean, at minimum?", a: "ℙ[|X − μ| ≥ 2σ] ≤ 1/4, so at least <b>3/4</b> of the mass is within 2σ, whatever the distribution." },
        { tag: "Note 23 · coin, tighter", q: "Fair coin n times, X = heads. Bound ℙ[X ≥ 3n/4] with Chebyshev.", a: "μ = n/2, Var = n/4. ℙ[X ≥ 3n/4] = ℙ[X − n/2 ≥ n/4] ≤ ℙ[|X − n/2| ≥ n/4] ≤ (n/4)/(n/4)² = <b>4/n</b>, which beats Markov's 2/3 for large n." }
      ],
      learn: [
        { teach: "<h3>What Chebyshev says</h3><p>ℙ[|X − μ| ≥ c] ≤ Var(X)/c². Being far from the mean is unlikely when the variance is small. It bounds both tails at once because of the absolute value.</p>",
          check: { q: "Chebyshev's inequality bounds ℙ[|X − μ| ≥ c] by:", choices: ["E[X]/c", "Var(X)/c²", "1/c²", "Var(X)/c"], answer: 1, why: "Variance over the squared threshold." } },
        { teach: "<h3>The k-sigma version</h3><p>Measure the distance in standard deviations by setting c = kσ. Then ℙ[|X − μ| ≥ kσ] ≤ 1/k². This is the form most problems want, since it is scale-free.</p>",
          check: { q: "ℙ[|X − μ| ≥ 3σ] is at most:", type: "sa", accept: ["1/9", "0.111", "0.11"], answer: "1/9", why: "1/k² with k = 3." } },
        { teach: "<h3>Turn it around</h3><p>The complement says at least 1 − 1/k² of the distribution is within kσ of the mean. For k = 2 that is 3/4, for k = 3 that is 8/9. This holds for every distribution with a finite variance.</p>",
          check: { q: "At least what fraction of any distribution is within 2σ of its mean?", type: "sa", accept: ["3/4", "0.75", ".75"], answer: "3/4", why: "1 − 1/2² = 3/4." } },
        { teach: "<h3>Why it is strong</h3><p>Chebyshev needs only a mean and a variance, so it applies to any such variable, and because it uses the variance it is far tighter than Markov. Pair it with Var(average) = σ²/n and you get the Law of Large Numbers, next.</p>" }
      ],
      quiz: [
        { q: "Chebyshev's inequality states:", choices: ["ℙ[|X − μ| ≥ c] ≤ Var(X)/c²", "ℙ[X ≥ c] ≤ E[X]/c", "ℙ[|X − μ| ≥ c] ≤ σ/c", "ℙ[X ≥ c] ≤ Var(X)/c"], answer: 0, why: "Variance over the squared threshold, bounding both tails." },
        { q: "The k-sigma form says ℙ[|X − μ| ≥ kσ] is at most:", type: "sa", accept: ["1/k^2", "1/k²", "1 / k^2"], answer: "1/k²", why: "Set c = kσ in Chebyshev." },
        { q: "X has mean 0 and variance 9. An upper bound on ℙ[|X| ≥ 6] is:", type: "sa", accept: ["1/4", "0.25", ".25"], answer: "1/4", why: "Var/c² = 9/36 = 1/4." },
        { q: "Compared with Markov, Chebyshev is tighter because it uses:", choices: ["only the mean", "the variance", "nonnegativity", "the median"], answer: 1, why: "Chebyshev uses the variance, which carries more information than the mean alone." }
      ]
    },

    /* =================== 3. LAW OF LARGE NUMBERS =================== */
    {
      id: "lln", name: "The Law of Large Numbers",
      videos: [ { t: "Law of Large Numbers", by: "The Organic Chemistry Tutor", note: "What the LLN says, with examples", url: "https://www.youtube.com/watch?v=ihTpK6dXSas" } ],
      threshold: "Why averages converge to the mean", allOrNothing: false,
      note: [
        { h: "The statement", body: "Let X₁, X₂, … be i.i.d. with mean μ. Their running average Aₙ = (X₁ + ⋯ + Xₙ)/n satisfies ℙ[|Aₙ − μ| ≥ ε] → 0 as n → ∞, for every ε &gt; 0. Average enough samples and the average lands as close to μ as you like, with probability approaching 1." },
        { h: "Why it is true", body: "The average has mean μ and variance Var(Aₙ) = σ²/n, which goes to 0. Chebyshev then gives ℙ[|Aₙ − μ| ≥ ε] ≤ σ²/(nε²) → 0. The whole law is one application of Chebyshev to a shrinking variance." },
        { h: "Estimation and sample size", body: "To estimate an unknown mean within error ε with confidence 1 − δ, you need ℙ[|Aₙ − μ| ≥ ε] ≤ δ, so n ≥ σ²/(ε²δ). For estimating a coin's bias, σ² = p(1−p) ≤ 1/4, giving the clean n ≥ 1/(4ε²δ)." },
        { h: "A striking consequence", body: "The required sample size depends on the accuracy you want, not on the size of the population. That is why a poll of a few thousand people can estimate an entire country." }
      ],
      formulas: [
        { k: "LLN", v: "ℙ[|Aₙ − μ| ≥ ε] → 0 as n → ∞" },
        { k: "Average's variance", v: "Var(Aₙ) = σ²/n" },
        { k: "Chebyshev bound", v: "ℙ[|Aₙ − μ| ≥ ε] ≤ σ²/(nε²)" },
        { k: "Coin sample size", v: "n ≥ 1/(4ε²δ)" }
      ],
      worked: [
        { tag: "Note 23 · poll size", q: "To estimate a coin's bias within ε = 0.1 with confidence 95% (δ = 0.05), how many tosses suffice?", a: "n ≥ 1/(4ε²δ) = 1/(4·0.01·0.05) = 1/0.002 = <b>500</b>." },
        { tag: "Tighter accuracy", q: "Now estimate the bias within ε = 0.05 at the same confidence δ = 0.05.", a: "n ≥ 1/(4·0.0025·0.05) = 1/0.0005 = <b>2000</b>. Halving the error roughly quadruples the samples, since ε is squared." },
        { tag: "Why it works", q: "Why does the average concentrate while a single sample does not?", a: "A single X has variance σ², fixed. The average has variance σ²/n, which shrinks to 0, so by Chebyshev the average is almost surely close to μ for large n." }
      ],
      quiz: [
        { q: "The Law of Large Numbers says the sample average Aₙ = (X₁ + ⋯ + Xₙ)/n:", choices: ["equals μ exactly for large n", "has ℙ[|Aₙ − μ| ≥ ε] → 0 as n → ∞", "has variance that grows with n", "is always normal"], answer: 1, why: "The probability of any fixed deviation from μ tends to 0." },
        { q: "The variance of the sample average of n i.i.d. variables (each variance σ²) is:", type: "sa", accept: ["σ²/n", "sigma^2/n", "σ^2/n", "variance/n"], answer: "σ²/n", why: "Var((1/n)ΣXᵢ) = (1/n²)·nσ² = σ²/n." },
        { q: "The LLN is proved by applying which inequality to the sample average?", choices: ["Markov", "Chebyshev", "the union bound", "the triangle inequality"], answer: 1, why: "Chebyshev on Aₙ, whose variance σ²/n tends to 0." },
        { q: "To estimate a coin's bias within ε = 0.1 at confidence δ = 0.05, a sufficient number of tosses is:", type: "sa", accept: ["500", "n = 500"], answer: "500", why: "1/(4·0.01·0.05) = 500." }
      ]
    },

    /* =================== 4. CONTINUOUS RANDOM VARIABLES =================== */
    {
      id: "continuous", name: "Continuous Random Variables",
      videos: [ { t: "Continuous Probability Distributions: Basic Introduction", by: "The Organic Chemistry Tutor", note: "Density functions and areas", url: "https://www.youtube.com/watch?v=QxqxdQ_g2uw" }, { t: "Continuous Uniform Distribution Problems", by: "The Organic Chemistry Tutor", note: "Worked uniform-distribution problems", url: "https://www.youtube.com/watch?v=KfunVw-0AH0" }, { t: "Exponential Distribution Problems", by: "The Organic Chemistry Tutor", note: "Continuous exponential, worked", url: "https://www.youtube.com/watch?v=J3KSjZFVbis" } ],
      threshold: "Densities, areas, and two key distributions", allOrNothing: false,
      note: [
        { h: "Density instead of a PMF", body: "A continuous X is described by a <b>probability density function</b> f(x) with f(x) ≥ 0 and ∫ f = 1. Probabilities are areas: ℙ[a ≤ X ≤ b] = ∫ₐᵇ f(x) dx. A single point has ℙ[X = a] = 0, so ≤ and &lt; make no difference." },
        { h: "Density is not probability", body: "f(x) is probability <b>per unit length</b>, not a probability, so it can exceed 1. Only its integral over an interval is a probability. The CDF is F(x) = ℙ[X ≤ x] = ∫ from −∞ to x of f, and f(x) = F′(x)." },
        { h: "Expectation and variance", body: "Same ideas as the discrete case with sums replaced by integrals: E[X] = ∫ x·f(x) dx, and Var(X) = E[X²] − (E[X])² with E[X²] = ∫ x²·f(x) dx." },
        { h: "The two to know", body: "<b>Uniform on [0, ℓ]</b>: f = 1/ℓ on the interval, E[X] = ℓ/2, Var(X) = ℓ²/12. <b>Exponential(λ)</b>: f(x) = λ e^(−λx) for x ≥ 0, E[X] = 1/λ, Var(X) = 1/λ², and the tail ℙ[X &gt; t] = e^(−λt). The exponential is the continuous, memoryless analog of the geometric." }
      ],
      formulas: [
        { k: "Density", v: "f ≥ 0, ∫ f = 1; ℙ[a≤X≤b] = ∫ₐᵇ f" },
        { k: "CDF", v: "F(x) = ℙ[X ≤ x] = ∫_{−∞}^x f; f = F′" },
        { k: "Mean / variance", v: "E[X] = ∫ x f(x) dx; Var = E[X²] − μ²" },
        { k: "Uniform[0,ℓ]", v: "E = ℓ/2, Var = ℓ²/12" },
        { k: "Exponential(λ)", v: "E = 1/λ, Var = 1/λ², ℙ[X>t] = e^(−λt)" }
      ],
      worked: [
        { tag: "Uniform", q: "X is uniform on [0, 10]. Find E[X], Var(X), and ℙ[3 ≤ X ≤ 7].", a: "E[X] = 10/2 = 5, Var(X) = 10²/12 = <b>25/3</b> ≈ 8.33. And ℙ[3 ≤ X ≤ 7] = (7 − 3)/10 = <b>0.4</b> (length over total length)." },
        { tag: "Exponential", q: "X ~ Exp(2). Find E[X], Var(X), and ℙ[X > 1].", a: "E[X] = 1/2, Var(X) = 1/4, and ℙ[X > 1] = e^(−2·1) = <b>e⁻²</b> ≈ 0.135." },
        { tag: "Density can exceed 1", q: "A uniform density on [0, 1/2] takes what constant value, and is that a problem?", a: "f = 1/(1/2) = 2 on the interval. A density of 2 is fine: it is probability per unit length, and the area ∫₀^{1/2} 2 dx = 1 is still a valid probability." }
      ],
      quiz: [
        { q: "For a continuous X, ℙ[a ≤ X ≤ b] equals:", choices: ["f(b) − f(a)", "∫ₐᵇ f(x) dx", "f(a)·(b − a)", "Σ f(x)"], answer: 1, why: "A probability is the area under the density over the interval." },
        { q: "For a continuous random variable, ℙ[X = a] equals:", type: "sa", accept: ["0", "zero"], answer: "0", why: "A single point has zero width, hence zero area." },
        { q: "For X ~ Exp(λ), the tail ℙ[X > t] equals:", choices: ["e^(−λt)", "1 − e^(−λt)", "λ e^(−λt)", "1/λ"], answer: 0, why: "The exponential tail decays as e^(−λt)." },
        { q: "X is uniform on [0, 6]. Then E[X] and Var(X) are:", type: "sa", accept: ["3 and 3", "e=3 var=3", "3, 3", "mean 3 variance 3"], answer: "E[X] = 3, Var(X) = 3", why: "ℓ/2 = 3 and ℓ²/12 = 36/12 = 3." }
      ]
    },

    /* =================== 5. NORMAL (GAUSSIAN) DISTRIBUTION =================== */
    {
      id: "normal", name: "The Normal (Gaussian) Distribution",
      videos: [ { t: "Standard Normal Distribution, Z-Scores & the Empirical Rule", by: "The Organic Chemistry Tutor", note: "Standardizing and the 68-95-99.7 rule", url: "https://www.youtube.com/watch?v=CjF_yQ2N638" } ],
      threshold: "The bell curve, and how to standardize it", allOrNothing: false,
      note: [
        { h: "The distribution", body: "X ~ N(μ, σ²) has the bell-shaped density f(x) = (1/√(2πσ²))·e^(−(x−μ)²/(2σ²)), symmetric about μ with width set by σ. Its mean is μ and its variance is σ². The special case N(0, 1) is the <b>standard normal</b>." },
        { h: "Standardizing", body: "If X ~ N(μ, σ²) then Z = (X − μ)/σ ~ N(0, 1). So every normal probability reduces to the standard normal: ℙ[X ≤ a] = ℙ[Z ≤ (a − μ)/σ]. This is why tables only list N(0, 1)." },
        { h: "The useful landmarks", body: "For a normal, about 68% of the mass is within 1σ of the mean, about 95% within 2σ, and about 99.7% within 3σ. These are far tighter than Chebyshev's general bounds, because the normal is a specific shape." },
        { h: "Sums stay normal", body: "A sum of independent normals is normal: if X ~ N(μ_X, σ_X²) and Y ~ N(μ_Y, σ_Y²) are independent, then aX + bY ~ N(aμ_X + bμ_Y, a²σ_X² + b²σ_Y²). Means combine linearly, variances combine with squared coefficients." }
      ],
      formulas: [
        { k: "Normal", v: "X ~ N(μ, σ²), E = μ, Var = σ²" },
        { k: "Standardize", v: "Z = (X − μ)/σ ~ N(0, 1)" },
        { k: "Reduce to Z", v: "ℙ[X ≤ a] = ℙ[Z ≤ (a − μ)/σ]" },
        { k: "Empirical rule", v: "≈68% / 95% / 99.7% within 1 / 2 / 3 σ" },
        { k: "Sum of normals", v: "aX + bY ~ N(aμ_X + bμ_Y, a²σ_X² + b²σ_Y²)" }
      ],
      worked: [
        { tag: "Standardize", q: "Scores are X ~ N(100, 15²). Find ℙ[X ≤ 115].", a: "Standardize: ℙ[X ≤ 115] = ℙ[Z ≤ (115 − 100)/15] = ℙ[Z ≤ 1] ≈ <b>0.84</b> (one standard deviation above the mean)." },
        { tag: "Within 2 sigma", q: "For X ~ N(100, 15²), roughly what is ℙ[70 ≤ X ≤ 130]?", a: "70 and 130 are exactly μ ± 2σ, so by the empirical rule about <b>95%</b> of the mass lies there." },
        { tag: "Sum of normals", q: "X ~ N(1, 2) and Y ~ N(3, 5) are independent. What is the distribution of X + Y?", a: "Means add and variances add: X + Y ~ <b>N(4, 7)</b>." }
      ],
      learn: [
        { teach: "<h3>Everything reduces to Z</h3><p>There is really only one normal you need: the standard normal N(0, 1). Any X ~ N(μ, σ²) becomes standard by subtracting the mean and dividing by σ: Z = (X − μ)/σ.</p>",
          check: { q: "To standardize X ~ N(μ, σ²) you compute:", choices: ["(X − μ)/σ²", "(X − μ)/σ", "X/σ − μ", "(X − σ)/μ"], answer: 1, why: "Subtract the mean, divide by the standard deviation." } },
        { teach: "<h3>Convert the question</h3><p>To find ℙ[X ≤ a], turn the bound into a z-score: ℙ[X ≤ a] = ℙ[Z ≤ (a − μ)/σ]. The z-score is how many standard deviations a sits from the mean.</p>",
          check: { q: "For X ~ N(100, 15²), the z-score of a = 130 is:", type: "sa", accept: ["2", "+2"], answer: "2", why: "(130 − 100)/15 = 2." } },
        { teach: "<h3>Read the landmarks</h3><p>Once in z-units, use the empirical rule: about 68% within 1, 95% within 2, 99.7% within 3. So ℙ[Z ≤ 1] ≈ 0.84 (half of the outer 32% is in the upper tail: 0.5 + 0.68/2).</p>",
          check: { q: "Approximately, ℙ[Z ≤ 2] for a standard normal is about:", choices: ["0.95", "0.975", "0.68", "0.84"], answer: 1, why: "95% is within ±2σ, leaving 2.5% in each tail, so ℙ[Z ≤ 2] ≈ 0.975." } },
        { teach: "<h3>Sums are easy too</h3><p>Independent normals add to a normal: just add the means, and add the variances (with squared coefficients for aX + bY). You never have to integrate the bell curve by hand, standardize and use landmarks or a table.</p>" }
      ],
      quiz: [
        { q: "To standardize X ~ N(μ, σ²), you use Z =", choices: ["(X − μ)/σ", "(X − μ)/σ²", "X/σ", "(X − σ)/μ"], answer: 0, why: "Subtract the mean and divide by the standard deviation to get N(0, 1)." },
        { q: "For X ~ N(μ, σ²), the mean and variance are:", type: "sa", accept: ["μ and σ²", "mu and sigma^2", "μ, σ²", "mean μ variance σ^2"], answer: "μ and σ²", why: "The two parameters are exactly the mean and the variance." },
        { q: "About what fraction of a normal lies within 2 standard deviations of the mean?", type: "sa", accept: ["95%", "0.95", ".95", "about 95%"], answer: "about 95%", why: "The empirical rule: 68/95/99.7 for 1/2/3 σ." },
        { q: "Independent X ~ N(2, 3) and Y ~ N(5, 4). Then X + Y ~", type: "sa", accept: ["n(7,7)", "n(7, 7)", "normal(7,7)", "mean 7 variance 7"], answer: "N(7, 7)", why: "Means add (2 + 5) and variances add (3 + 4)." }
      ]
    },

    /* =================== 6. CENTRAL LIMIT THEOREM =================== */
    {
      id: "clt", name: "The Central Limit Theorem",
      videos: [ { t: "Central Limit Theorem: Sampling Distribution of Sample Means", by: "The Organic Chemistry Tutor", note: "CLT, worked examples", url: "https://www.youtube.com/watch?v=4YLtvNeRIrg" } ],
      threshold: "Why averages become normal", allOrNothing: false,
      note: [
        { h: "The statement", body: "Let X₁, X₂, … be i.i.d. with mean μ and variance σ², and Sₙ = X₁ + ⋯ + Xₙ. Then the standardized sum (Sₙ − nμ)/(σ√n) converges to the standard normal N(0, 1) as n → ∞. The average, or sum, of many i.i.d. variables is approximately normal, whatever the original distribution." },
        { h: "LLN says where, CLT says the shape", body: "The Law of Large Numbers says the average lands near μ. The CLT is stronger: it says the fluctuations around μ have a specific shape, the bell curve, with the spread shrinking like σ/√n for the average." },
        { h: "How you use it", body: "For large n, treat Sₙ as approximately N(nμ, nσ²) and the average Aₙ as approximately N(μ, σ²/n). Then answer any probability question by standardizing, exactly as in the normal topic." },
        { h: "Why the normal is everywhere", body: "Anything built by averaging many small independent effects (measurement errors, heights, aggregate counts) comes out approximately normal. The CLT is the reason the bell curve shows up across the sciences." }
      ],
      formulas: [
        { k: "CLT", v: "(Sₙ − nμ)/(σ√n) → N(0, 1)" },
        { k: "Sum, large n", v: "Sₙ ≈ N(nμ, nσ²)" },
        { k: "Average, large n", v: "Aₙ ≈ N(μ, σ²/n)" },
        { k: "Needs", v: "i.i.d., finite mean and variance, large n" }
      ],
      worked: [
        { tag: "Sum of dice", q: "Roll 100 fair dice, S = the total. Approximate the distribution of S.", a: "Each die has μ = 3.5 and σ² = 35/12. By the CLT, S ≈ N(100·3.5, 100·35/12) = <b>N(350, 2916.7)</b>, so σ(S) ≈ 17.1." },
        { tag: "A tail probability", q: "For those 100 dice, approximate ℙ[S ≥ 385].", a: "Standardize with μ = 350, σ ≈ 17.1: z = (385 − 350)/17.1 ≈ 2.05, so ℙ[S ≥ 385] ≈ ℙ[Z ≥ 2.05] ≈ <b>0.02</b>." },
        { tag: "Average", q: "What does the CLT say about the average of the 100 dice?", a: "Aₙ ≈ N(3.5, (35/12)/100) = N(3.5, 0.0292), so σ ≈ 0.17. The average is tightly bunched around 3.5, which is the LLN with a normal shape attached." }
      ],
      quiz: [
        { q: "The Central Limit Theorem says that for i.i.d. X₁, …, Xₙ, the standardized sum (Sₙ − nμ)/(σ√n) converges to:", choices: ["μ", "the Poisson distribution", "the standard normal N(0, 1)", "0"], answer: 2, why: "The standardized sum approaches N(0, 1), whatever the original distribution." },
        { q: "For large n, the sample average Aₙ of i.i.d. variables is approximately:", choices: ["N(μ, σ²)", "N(μ, σ²/n)", "N(nμ, nσ²)", "N(0, 1)"], answer: 1, why: "The average has mean μ and variance σ²/n, and the CLT makes its shape normal." },
        { q: "The CLT requires the variables to be:", choices: ["normal already", "i.i.d. with finite mean and variance", "nonnegative", "independent but differently distributed"], answer: 1, why: "Identically distributed, independent, with a finite mean and variance." },
        { q: "Roll 100 fair dice (each μ = 3.5, σ² = 35/12). The CLT approximates the total S as:", type: "sa", accept: ["n(350, 2916.7)", "n(350,2916.67)", "normal mean 350", "n(350, 100*35/12)", "mean 350"], answer: "N(350, 100·35/12) ≈ N(350, 2916.7)", why: "Mean nμ = 350, variance nσ² = 100·35/12." }
      ]
    }
  ],

  /* Synthesis: braided problems, quiz style. */
  synthesis: [
    { tag: "Chebyshev to a sample size · concentration + LLN",
      q: "A factory's widget weights have mean μ (unknown) and standard deviation σ = 2 grams. You want to estimate μ within 0.5 grams with confidence at least 95%. Using Chebyshev, how many widgets must you weigh?",
      a: "The sample average Aₙ has variance σ²/n = 4/n. Chebyshev: ℙ[|Aₙ − μ| ≥ 0.5] ≤ (4/n)/(0.5)² = 16/n. Make this ≤ 0.05: 16/n ≤ 0.05, so n ≥ 320. Weigh at least <b>320</b> widgets.",
      lesson: "Estimation problems are Chebyshev applied to the average, whose variance is σ²/n. Set the Chebyshev bound ≤ δ and solve for n. The LLN is the promise that this works at all, and Chebyshev gives the actual number." },
    { tag: "CLT normal approximation · continuous + normal + CLT",
      q: "A website gets a mean of 50 orders per hour with standard deviation 10, hour to hour independently. Over a 36-hour stretch, approximate the probability the total exceeds 1860 orders.",
      a: "By the CLT the total S ≈ N(36·50, 36·10²) = N(1800, 3600), so σ(S) = 60. Standardize: z = (1860 − 1800)/60 = 1, so ℙ[S > 1860] ≈ ℙ[Z > 1] ≈ 1 − 0.84 = <b>0.16</b>.",
      lesson: "Sum of many independent pieces, so reach for the CLT: S ≈ N(nμ, nσ²). Then it is just a standardize-and-read-the-landmark problem, exactly like the normal topic. The hard part is recognizing that a sum over many units is a CLT question." }
  ]
};

/* This guide's own practice problems. */
window.CS70.practice = {
  "markov": [
    { q: "A nonnegative X has E[X] = 3. Bound ℙ[X ≥ 12].", sol: "E[X]/12 = 3/12 = 1/4." },
    { q: "Average income in a group is $40,000. Using Markov, at most what fraction earn at least $200,000?", sol: "ℙ[X ≥ 200000] ≤ 40000/200000 = 1/5, so at most 20%." },
    { q: "Why can you not apply Markov to a variable that takes negative values?", sol: "The proof needs every value ≥ 0 to bound the sum from below. With negatives the inequality E[X] ≥ c·ℙ[X ≥ c] can fail." }
  ],
  "chebyshev": [
    { q: "X has mean 50 and variance 25. Bound ℙ[|X − 50| ≥ 15].", sol: "Var/c² = 25/225 = 1/9." },
    { q: "At least what fraction of any distribution is within 3 standard deviations of the mean?", sol: "1 − 1/3² = 1 − 1/9 = 8/9." },
    { q: "X has mean 0, variance 4. Bound ℙ[X ≥ 5] (one tail).", sol: "ℙ[X ≥ 5] ≤ ℙ[|X| ≥ 5] ≤ 4/25. Chebyshev bounds both tails, so this is a valid (loose) one-tail bound." }
  ],
  "lln": [
    { q: "Estimate a proportion within ε = 0.02 at confidence δ = 0.05. How many samples (coin-bias bound)?", sol: "n ≥ 1/(4ε²δ) = 1/(4·0.0004·0.05) = 1/0.00008 = 12500." },
    { q: "Samples have variance σ² = 9. How large must n be so the average has variance at most 0.01?", sol: "σ²/n ≤ 0.01 means 9/n ≤ 0.01, so n ≥ 900." },
    { q: "A single fair die has variance 35/12. What is the variance of the average of 48 i.i.d. dice?", sol: "(35/12)/48 = 35/576 ≈ 0.0608." }
  ],
  "continuous": [
    { q: "X is uniform on [2, 8]. Find E[X] and ℙ[X ≤ 5].", sol: "E[X] = (2 + 8)/2 = 5. ℙ[X ≤ 5] = (5 − 2)/(8 − 2) = 3/6 = 0.5." },
    { q: "X ~ Exp(1/4) (mean 4). Find ℙ[X > 8].", sol: "ℙ[X > 8] = e^(−(1/4)·8) = e⁻² ≈ 0.135." },
    { q: "A density is f(x) = 2x on [0, 1] and 0 elsewhere. Check it integrates to 1 and find E[X].", sol: "∫₀¹ 2x dx = x²|₀¹ = 1, valid. E[X] = ∫₀¹ x·2x dx = ∫₀¹ 2x² dx = 2/3." }
  ],
  "normal": [
    { q: "X ~ N(500, 100²) (SAT-like). Find the z-score of 650 and roughly ℙ[X ≤ 650].", sol: "z = (650 − 500)/100 = 1.5. ℙ[X ≤ 650] = ℙ[Z ≤ 1.5] ≈ 0.933." },
    { q: "X ~ N(0, 1). Roughly what is ℙ[−1 ≤ X ≤ 1]?", sol: "About 68%, the one-sigma band." },
    { q: "Independent X ~ N(10, 4) and Y ~ N(20, 9). Find the distribution of X + Y and of X − Y.", sol: "X + Y ~ N(30, 13) and X − Y ~ N(−10, 13). Variances add either way (coefficients squared)." }
  ],
  "clt": [
    { q: "Flip a fair coin 400 times. Approximate the distribution of the number of heads.", sol: "Each flip has μ = 0.5, σ² = 0.25. Sum ≈ N(200, 100), so σ = 10." },
    { q: "For those 400 flips, approximate ℙ[heads ≥ 220].", sol: "z = (220 − 200)/10 = 2, so ≈ ℙ[Z ≥ 2] ≈ 0.025." },
    { q: "Average 144 i.i.d. samples with μ = 10, σ = 6. Approximate the distribution of the average.", sol: "Aₙ ≈ N(10, 36/144) = N(10, 0.25), so σ = 0.5." }
  ]
};

/* Reread the source material. */
window.CS70.exams = [
  { sem: "Note 23 · Concentration Inequalities & LLN", exam: "https://www.eecs70.org/", sol: "https://www.eecs70.org/" },
  { sem: "Note 24 · Continuous Probability", exam: "https://www.eecs70.org/", sol: "https://www.eecs70.org/" },
  { sem: "Note 25 · Gaussian Distribution & CLT", exam: "https://www.eecs70.org/", sol: "https://www.eecs70.org/" }
];
window.CS70.resourceLinks = [
  { label: "Course notes (all)", url: "https://www.eecs70.org/" },
  { label: "Homework & solutions", url: "https://www.eecs70.org/" },
  { label: "Discussion worksheets", url: "https://www.eecs70.org/discussions/" },
  { label: "Resources page", url: "https://www.eecs70.org/resources/" }
];

window.CS70.queue = [
  { id: "markov",     name: "Markov's Inequality" },
  { id: "chebyshev",  name: "Chebyshev's Inequality" },
  { id: "lln",        name: "The Law of Large Numbers" },
  { id: "continuous", name: "Continuous Random Variables" },
  { id: "normal",     name: "The Normal (Gaussian) Distribution" },
  { id: "clt",        name: "The Central Limit Theorem" }
];
