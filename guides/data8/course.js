/*
  course.js: the course map for the Data 8 learning app (Foundations of Data Science, Spring 2027).
  Topics follow the order of the Data 8 textbook, Computational and Inferential Thinking, which the lectures track. Dates get added once the Spring 2027 calendar is posted.
  Order in this file = order on the map. A topic becomes playable once lessons/<id>.js
  exists and is listed in index.html. Fields are described in ../cs70/course.js.
*/
window.COURSE = {
 "key": "sf_course_data8_v1",
 "title": "Data 8",
 "name": "Foundations of Data Science",
 "term": "Spring 2027",
 "site": "https://www.data8.org/",
 "basis": "Topics follow the order of the Data 8 textbook, Computational and Inferential Thinking, which the lectures track. Dates get added once the Spring 2027 calendar is posted.",
 "exams": [],
 "levels": [
  {
   "id": "first",
   "label": "Learning it for the first time",
   "desc": "Every idea from the start, with extra notes on Python and the datascience table library."
  },
  {
   "id": "refresh",
   "label": "I've seen it before",
   "desc": "The full lessons, without the extra notes."
  },
  {
   "id": "review",
   "label": "Reviewing for an exam",
   "desc": "Go straight to questions. Lessons are there if you need them."
  }
 ],
 "defaultLevel": "first",
 "pace": {
  "perCheckQuestion": 1.5,
  "perDeepenProblem": 12,
  "perPracticeProblem": 20
 },
 "units": [
  {
   "title": "Python and tables",
   "exam": "Midterm",
   "topics": [
    { "id": "intro", "lecture": 1, "title": "What data science is", "blurb": "Exploration, inference and prediction, and telling association from causation.", "est": 35 },
    { "id": "expressions", "lecture": 2, "title": "Expressions, names and data types", "blurb": "Python as a calculator, call expressions, numbers and strings.", "est": 40 },
    { "id": "arrays", "lecture": 3, "title": "Arrays", "blurb": "Arrays, ranges, and arithmetic on a whole column at once.", "est": 40 },
    { "id": "tables", "lecture": 4, "title": "Tables", "blurb": "Building tables, selecting columns, sorting, and filtering rows with where.", "est": 50 },
    { "id": "visualization", "lecture": 5, "title": "Charts", "blurb": "Bar charts, scatter plots, line plots, and which to use for which data.", "est": 45 },
    { "id": "histograms", "lecture": 6, "title": "Histograms", "blurb": "Binning, density, and why area is what a histogram shows.", "est": 45 },
    { "id": "functions", "lecture": 7, "title": "Functions and apply", "blurb": "Defining functions and applying them to every row.", "est": 45 },
    { "id": "groups", "lecture": 8, "title": "Groups, pivots and joins", "blurb": "Grouping by one or two columns, pivot tables, and joining tables.", "est": 55 }
   ]
  },
  {
   "title": "Chance and sampling",
   "exam": "Midterm",
   "topics": [
    { "id": "iteration", "lecture": 9, "title": "Conditionals and iteration", "blurb": "if statements, for loops, and simulating by repetition.", "est": 45 },
    { "id": "chance", "lecture": 10, "title": "Chance", "blurb": "Probability rules: complement, multiplication and addition.", "est": 45 },
    { "id": "sampling", "lecture": 11, "title": "Sampling and empirical distributions", "blurb": "Random samples, the law of averages, and statistics versus parameters.", "est": 50 },
    { "id": "models", "lecture": 12, "title": "Assessing models", "blurb": "Simulating a statistic under a model and comparing it with the data.", "est": 50 }
   ]
  },
  {
   "title": "Testing hypotheses",
   "exam": "Midterm",
   "topics": [
    { "id": "hypothesis-tests", "lecture": 13, "title": "Decisions and uncertainty", "blurb": "Null and alternative, test statistics, p-values, and error probabilities.", "est": 55 },
    { "id": "ab-testing", "lecture": 14, "title": "A/B testing and causality", "blurb": "Permutation tests, and when a randomized trial supports a causal claim.", "est": 55 }
   ]
  },
  {
   "title": "Estimation",
   "exam": "Final",
   "topics": [
    { "id": "bootstrap", "lecture": 15, "title": "The bootstrap", "blurb": "Percentiles, resampling from the sample, and what the bootstrap estimates.", "est": 50 },
    { "id": "confidence-intervals", "lecture": 16, "title": "Confidence intervals", "blurb": "Building an interval, what 95% confidence means, and using it to test.", "est": 50 },
    { "id": "center-spread", "lecture": 17, "title": "Center and spread", "blurb": "Mean, standard deviation, Chebyshev's bounds and standard units.", "est": 50 },
    { "id": "normal", "lecture": 18, "title": "The normal distribution and the CLT", "blurb": "The bell curve, the central limit theorem, and the variability of a sample mean.", "est": 55 },
    { "id": "sample-size", "lecture": 19, "title": "Designing experiments", "blurb": "Choosing a sample size for a given accuracy.", "est": 40 }
   ]
  },
  {
   "title": "Prediction",
   "exam": "Final",
   "topics": [
    { "id": "correlation", "lecture": 20, "title": "Correlation", "blurb": "The correlation coefficient, what it measures, and what it misses.", "est": 45 },
    { "id": "regression", "lecture": 21, "title": "Linear regression", "blurb": "The regression line in standard units and in original units.", "est": 50 },
    { "id": "least-squares", "lecture": 22, "title": "Least squares and residuals", "blurb": "Minimizing squared error, residual plots, and diagnosing a bad fit.", "est": 50 },
    { "id": "regression-inference", "lecture": 23, "title": "Inference for regression", "blurb": "Bootstrapping the slope and predicting with an interval.", "est": 50 },
    { "id": "classification", "lecture": 24, "title": "Classification", "blurb": "Nearest neighbors, training and test sets, and measuring accuracy.", "est": 55 },
    { "id": "bayes", "lecture": 25, "title": "Updating predictions", "blurb": "Bayes' rule with tree diagrams, and making decisions from it.", "est": 45 },
    { "id": "final-review", "lecture": 26, "title": "Final review", "blurb": "Which method answers which question, from every part of the course.", "est": 60 }
   ]
  }
 ]
};
window.LESSONS = window.LESSONS || {};
