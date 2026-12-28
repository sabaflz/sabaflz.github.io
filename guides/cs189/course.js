/*
  course.js: the course map for the CS 189 learning app (Introduction to Machine Learning, Spring 2027).
  Topics follow Jonathan Shewchuk's Spring 2025 lecture list, one topic per lecture. Dates get added once the Spring 2027 page is posted.
  Order in this file = order on the map. A topic becomes playable once lessons/<id>.js
  exists and is listed in index.html. Fields are described in ../cs70/course.js.
*/
window.COURSE = {
 "key": "sf_course_cs189_v1",
 "title": "CS 189",
 "name": "Introduction to Machine Learning",
 "term": "Spring 2027",
 "site": "https://people.eecs.berkeley.edu/~jrs/189/",
 "basis": "Topics follow Jonathan Shewchuk's Spring 2025 lecture list, one topic per lecture. Dates get added once the Spring 2027 page is posted.",
 "exams": [],
 "levels": [
  {
   "id": "first",
   "label": "Learning it for the first time",
   "desc": "Every idea from the start, with extra notes on the linear algebra and probability each lecture leans on."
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
   "title": "Linear classifiers",
   "exam": "Midterm",
   "topics": [
    { "id": "intro", "lecture": 1, "title": "Classification and validation", "blurb": "Training, validation and test sets, and what overfitting and underfitting look like.", "est": 45 },
    { "id": "linear-classifiers", "lecture": 2, "title": "Linear classifiers and perceptrons", "blurb": "Decision boundaries, the centroid method and the perceptron.", "est": 50 },
    { "id": "gradient-descent", "lecture": 3, "title": "Gradient descent and the hard-margin SVM", "blurb": "Gradient descent, SGD, weight space versus feature space, and maximum margin.", "est": 55 },
    { "id": "soft-margin", "lecture": 4, "title": "Soft-margin SVM and features", "blurb": "Slack variables, and nonlinear boundaries from lifting to a higher dimension.", "est": 50 },
    { "id": "abstractions", "lecture": 5, "title": "ML abstractions and optimization", "blurb": "Data, model, optimization problem, algorithm, and the main kinds of optimization problem.", "est": 45 }
   ]
  },
  {
   "title": "Decision theory and Gaussians",
   "exam": "Midterm",
   "topics": [
    { "id": "decision-theory", "lecture": 6, "title": "Decision theory", "blurb": "The Bayes decision rule, risk, and generative versus discriminative models.", "est": 55 },
    { "id": "gda", "lecture": 7, "title": "Gaussian discriminant analysis", "blurb": "QDA and LDA, maximum likelihood estimation, and isotropic Gaussians.", "est": 55 },
    { "id": "eigen", "lecture": 8, "title": "Eigenvectors and anisotropic Gaussians", "blurb": "Eigendecomposition of symmetric matrices, quadratic forms and covariance.", "est": 55 },
    { "id": "gda-ii", "lecture": 9, "title": "MLE, QDA and LDA revisited", "blurb": "Fitting anisotropic Gaussians, and what LDA and QDA become.", "est": 50 }
   ]
  },
  {
   "title": "Regression",
   "exam": "Midterm",
   "topics": [
    { "id": "regression", "lecture": 10, "title": "Regression and logistic regression", "blurb": "Least squares, the normal equations, the pseudoinverse and logistic regression.", "est": 60 },
    { "id": "newton", "lecture": 11, "title": "Newton's method and ROC curves", "blurb": "Newton's method for logistic regression, LDA versus logistic regression, ROC curves.", "est": 50 },
    { "id": "bias-variance", "lecture": 12, "title": "Statistical justifications and bias-variance", "blurb": "Cost functions from maximum likelihood, and the bias-variance decomposition.", "est": 55 },
    { "id": "regularization", "lecture": 13, "title": "Ridge regression and Lasso", "blurb": "Regularization, MAP, subset selection and the Lasso.", "est": 55 }
   ]
  },
  {
   "title": "Trees and ensembles",
   "exam": "Final",
   "topics": [
    { "id": "decision-trees", "lecture": 14, "title": "Decision trees", "blurb": "Building a tree, entropy and information gain.", "est": 50 },
    { "id": "ensembles", "lecture": 15, "title": "Tree variations and random forests", "blurb": "Regression trees, pruning, bagging, random forests and ensembles.", "est": 50 }
   ]
  },
  {
   "title": "Neural networks",
   "exam": "Final",
   "topics": [
    { "id": "neural-nets", "lecture": 16, "title": "Neural networks and backpropagation", "blurb": "Layers of units, gradient descent, and computing gradients by backpropagation.", "est": 60 },
    { "id": "nn-ii", "lecture": 17, "title": "Vanishing gradients, ReLU and softmax", "blurb": "Why sigmoids stall, ReLUs, and softmax with cross-entropy loss.", "est": 50 },
    { "id": "nn-training", "lecture": 18, "title": "Training heuristics", "blurb": "Neuron biology, faster training, and weight initialization.", "est": 45 },
    { "id": "convnets", "lecture": 19, "title": "Convolutional neural networks", "blurb": "The visual cortex, convolution and pooling, LeNet and AlexNet.", "est": 50 }
   ]
  },
  {
   "title": "Unsupervised learning and more",
   "exam": "Final",
   "topics": [
    { "id": "pca", "lecture": 20, "title": "Unsupervised learning and PCA", "blurb": "Principal components from variance, projection error, and eigenfaces.", "est": 55 },
    { "id": "svd-clustering", "lecture": 21, "title": "The SVD and clustering", "blurb": "The SVD for PCA, k-means, and hierarchical clustering.", "est": 55 },
    { "id": "nn-regularization", "lecture": 22, "title": "Regularizing neural networks", "blurb": "The pseudoinverse and SVD, data augmentation, dropout and double descent.", "est": 50 },
    { "id": "batchnorm", "lecture": 23, "title": "Batch normalization, ResNets and AdamW", "blurb": "Three ideas that make deep networks trainable.", "est": 45 },
    { "id": "boosting-knn", "lecture": 24, "title": "AdaBoost and nearest neighbors", "blurb": "Boosting weak learners, and k-nearest neighbor classification.", "est": 50 },
    { "id": "knn-search", "lecture": 25, "title": "Nearest neighbor search", "blurb": "Voronoi diagrams and k-d trees.", "est": 45 },
    { "id": "final-review", "lecture": 26, "title": "Final review", "blurb": "One pass over every method: when to use it, what it optimizes, how it fails.", "est": 60 }
   ]
  }
 ]
};
window.LESSONS = window.LESSONS || {};
