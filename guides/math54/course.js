/*
  course.js: the course map for the Math 54 learning app (Linear Algebra and Differential Equations, Spring 2027).
  Topics follow the standard Math 54 sequence (linear algebra, then differential equations). I set this up as Math 54: if your linear algebra course is a different one, say so and I will rebuild the map.
  Order in this file = order on the map. A topic becomes playable once lessons/<id>.js
  exists and is listed in index.html. Fields are described in ../cs70/course.js.
*/
window.COURSE = {
 "key": "sf_course_math54_v1",
 "title": "Math 54",
 "name": "Linear Algebra and Differential Equations",
 "term": "Spring 2027",
 "site": "",
 "basis": "Topics follow the standard Math 54 sequence (linear algebra, then differential equations). I set this up as Math 54: if your linear algebra course is a different one, say so and I will rebuild the map.",
 "exams": [],
 "levels": [
  {
   "id": "first",
   "label": "Learning it for the first time",
   "desc": "Every idea from the start, with extra notes on notation and how to set up each computation."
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
   "title": "Linear systems",
   "exam": "Midterm 1",
   "topics": [
    { "id": "systems", "lecture": 1, "title": "Linear systems and row reduction", "blurb": "Augmented matrices, echelon forms, pivots and free variables.", "est": 55 },
    { "id": "vectors", "lecture": 2, "title": "Vectors and span", "blurb": "Linear combinations, span, and the matrix equation Ax = b.", "est": 50 },
    { "id": "independence", "lecture": 3, "title": "Linear independence", "blurb": "Homogeneous systems, dependence relations, and solution sets.", "est": 50 },
    { "id": "transformations", "lecture": 4, "title": "Linear transformations", "blurb": "Matrices as maps, standard matrices, one-to-one and onto.", "est": 55 }
   ]
  },
  {
   "title": "Matrix algebra",
   "exam": "Midterm 1",
   "topics": [
    { "id": "matrix-ops", "lecture": 5, "title": "Matrix operations and inverses", "blurb": "Products, transposes, inverses, and the invertible matrix theorem.", "est": 55 },
    { "id": "determinants", "lecture": 6, "title": "Determinants", "blurb": "Cofactor expansion, row operations, and volume.", "est": 50 }
   ]
  },
  {
   "title": "Vector spaces",
   "exam": "Midterm 1",
   "topics": [
    { "id": "vector-spaces", "lecture": 7, "title": "Vector spaces and subspaces", "blurb": "The axioms, null space and column space.", "est": 55 },
    { "id": "bases", "lecture": 8, "title": "Bases, dimension and rank", "blurb": "Coordinates, dimension, and the rank theorem.", "est": 55 },
    { "id": "change-of-basis", "lecture": 9, "title": "Change of basis", "blurb": "Coordinate maps and the matrix of a transformation in a new basis.", "est": 50 }
   ]
  },
  {
   "title": "Eigenvalues",
   "exam": "Midterm 2",
   "topics": [
    { "id": "eigen", "lecture": 10, "title": "Eigenvalues and eigenvectors", "blurb": "The characteristic equation and eigenspaces.", "est": 55 },
    { "id": "diagonalization", "lecture": 11, "title": "Diagonalization", "blurb": "When A = PDP⁻¹ exists, and powers of a matrix.", "est": 50 },
    { "id": "complex-eigen", "lecture": 12, "title": "Complex eigenvalues", "blurb": "Rotation and scaling hidden in a real matrix.", "est": 45 }
   ]
  },
  {
   "title": "Orthogonality",
   "exam": "Midterm 2",
   "topics": [
    { "id": "inner-product", "lecture": 13, "title": "Inner products and orthogonality", "blurb": "Length, angle, orthogonal sets and orthogonal complements.", "est": 50 },
    { "id": "projections", "lecture": 14, "title": "Projections and Gram-Schmidt", "blurb": "Orthogonal projection, orthonormal bases and QR.", "est": 55 },
    { "id": "least-squares", "lecture": 15, "title": "Least squares", "blurb": "The normal equations and fitting a line to data.", "est": 50 },
    { "id": "symmetric", "lecture": 16, "title": "Symmetric matrices and the SVD", "blurb": "The spectral theorem, quadratic forms and the singular value decomposition.", "est": 60 }
   ]
  },
  {
   "title": "Differential equations",
   "exam": "Final",
   "topics": [
    { "id": "second-order", "lecture": 17, "title": "Second-order linear equations", "blurb": "The characteristic equation: real, repeated and complex roots.", "est": 55 },
    { "id": "nonhomogeneous", "lecture": 18, "title": "Nonhomogeneous equations", "blurb": "Undetermined coefficients and variation of parameters.", "est": 55 },
    { "id": "ode-systems", "lecture": 19, "title": "Systems of differential equations", "blurb": "Solving x' = Ax with eigenvalues, and phase portraits.", "est": 60 },
    { "id": "fourier", "lecture": 20, "title": "Fourier series", "blurb": "Orthogonal functions, coefficients, and sine and cosine series.", "est": 55 },
    { "id": "pde", "lecture": 21, "title": "The heat and wave equations", "blurb": "Separation of variables with boundary conditions.", "est": 55 },
    { "id": "final-review", "lecture": 22, "title": "Final review", "blurb": "Which technique fits which problem, across the whole course.", "est": 60 }
   ]
  }
 ]
};
window.LESSONS = window.LESSONS || {};
