/*
  course.js: the course map for the CS 61B learning app (Data Structures, Spring 2027).
  Topics follow the lecture order CS 61B has used in recent semesters. The order and dates get re-aligned once the Spring 2027 calendar is posted.
  Order in this file = order on the map. A topic becomes playable once lessons/<id>.js
  exists and is listed in index.html. Fields are described in ../cs70/course.js.
*/
window.COURSE = {
 "key": "sf_course_cs61b_v1",
 "title": "CS 61B",
 "name": "Data Structures",
 "term": "Spring 2027",
 "site": "https://datastructur.es/",
 "basis": "Topics follow the lecture order CS 61B has used in recent semesters. The order and dates get re-aligned once the Spring 2027 calendar is posted.",
 "exams": [],
 "levels": [
  {
   "id": "first",
   "label": "Learning it for the first time",
   "desc": "Every idea from the start, with extra notes on Java syntax, coming from Python."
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
   "title": "Java and lists",
   "exam": "Midterm 1",
   "topics": [
    { "id": "java-intro", "lecture": 1, "title": "From Python to Java", "blurb": "Static typing, compiling, classes with main, and how a Python program maps onto Java.", "est": 50 },
    { "id": "classes", "lecture": 2, "title": "Defining and using classes", "blurb": "Instance variables, constructors, static versus instance, and arrays of objects.", "est": 50 },
    { "id": "references", "lecture": 3, "title": "References and recursion on lists", "blurb": "Primitive versus reference types, the golden rule of equals, and IntList.", "est": 55 },
    { "id": "sllists", "lecture": 4, "title": "SLLists", "blurb": "Wrapping the naked list: nested classes, private, caching size, and sentinel nodes.", "est": 55 },
    { "id": "dllists", "lecture": 5, "title": "DLLists and arrays", "blurb": "Doubly linked lists, circular sentinels, generics, and arrays in Java.", "est": 50 },
    { "id": "alists", "lecture": 6, "title": "ALists and resizing", "blurb": "Array-backed lists, resizing by a factor, amortized cost and memory use.", "est": 50 },
    { "id": "testing", "lecture": 7, "title": "Testing", "blurb": "Unit tests, test-driven development, and finding bugs with small cases.", "est": 40 }
   ]
  },
  {
   "title": "Inheritance",
   "exam": "Midterm 1",
   "topics": [
    { "id": "interfaces", "lecture": 8, "title": "Interfaces and implementation inheritance", "blurb": "Hypernyms and hyponyms, interface versus default methods, static and dynamic type.", "est": 55 },
    { "id": "extends", "lecture": 9, "title": "Extends, casting and higher-order functions", "blurb": "Subclasses, super, constructors, casting, and passing behavior around in Java.", "est": 55 },
    { "id": "polymorphism", "lecture": 10, "title": "Subtype polymorphism and comparators", "blurb": "Comparable, Comparator, and writing code that works for many types.", "est": 50 },
    { "id": "iterators", "lecture": 11, "title": "Iterators and object methods", "blurb": "Iterable and Iterator, the enhanced for loop, toString, equals, and exceptions.", "est": 55 }
   ]
  },
  {
   "title": "Efficiency and trees",
   "exam": "Midterm 2",
   "topics": [
    { "id": "asymptotics", "lecture": 12, "title": "Asymptotics I", "blurb": "Counting steps, order of growth, and big theta, big O and big omega.", "est": 55 },
    { "id": "disjoint-sets", "lecture": 13, "title": "Disjoint sets", "blurb": "Quick find, quick union, weighted quick union and path compression.", "est": 55 },
    { "id": "asymptotics-ii", "lecture": 14, "title": "Asymptotics II", "blurb": "Loops, recursion trees, binary search, mergesort, and amortized analysis.", "est": 55 },
    { "id": "bsts", "lecture": 15, "title": "ADTs, sets, maps and BSTs", "blurb": "Abstract data types and binary search trees: search, insert and delete.", "est": 55 },
    { "id": "b-trees", "lecture": 16, "title": "B-trees (2-3 and 2-3-4 trees)", "blurb": "Why BSTs get tall, and trees that stay bushy by splitting nodes.", "est": 50 },
    { "id": "red-black", "lecture": 17, "title": "Red-black trees", "blurb": "Rotations and left-leaning red-black trees as a BST view of a 2-3 tree.", "est": 55 },
    { "id": "hashing", "lecture": 18, "title": "Hashing", "blurb": "Hash codes, buckets, load factor, resizing, and writing a good hashCode.", "est": 55 },
    { "id": "heaps", "lecture": 19, "title": "Heaps and priority queues", "blurb": "The priority queue ADT, binary min-heaps, and the array representation.", "est": 50 }
   ]
  },
  {
   "title": "Graphs",
   "exam": "Midterm 2",
   "topics": [
    { "id": "traversals", "lecture": 20, "title": "Tree and graph traversals", "blurb": "Preorder, inorder, postorder, level order, and depth-first search on graphs.", "est": 50 },
    { "id": "graph-impl", "lecture": 21, "title": "Graph traversals and implementations", "blurb": "Breadth-first search, adjacency lists versus matrices, and their costs.", "est": 50 },
    { "id": "shortest-paths", "lecture": 22, "title": "Shortest paths", "blurb": "Dijkstra's algorithm, why it works, and A* with a heuristic.", "est": 60 },
    { "id": "msts", "lecture": 23, "title": "Minimum spanning trees", "blurb": "The cut property, Prim's algorithm and Kruskal's algorithm.", "est": 55 },
    { "id": "dags", "lecture": 24, "title": "Directed acyclic graphs", "blurb": "Topological sort, shortest and longest paths in a DAG, and reductions.", "est": 50 },
    { "id": "tries", "lecture": 25, "title": "Tries", "blurb": "Prefix trees for string keys, and prefix matching and autocomplete.", "est": 40 }
   ]
  },
  {
   "title": "Sorting and beyond",
   "exam": "Final",
   "topics": [
    { "id": "sorting", "lecture": 26, "title": "Basic sorts", "blurb": "Selection sort, heapsort, mergesort and insertion sort, with their costs.", "est": 55 },
    { "id": "quicksort", "lecture": 27, "title": "Quicksort", "blurb": "Partitioning, pivot choice, and why quicksort is fast in practice.", "est": 55 },
    { "id": "sorting-bounds", "lecture": 28, "title": "Stability and sorting lower bounds", "blurb": "Stable sorts, quick select, and why comparison sorts need N log N.", "est": 50 },
    { "id": "radix", "lecture": 29, "title": "Radix sorts", "blurb": "Counting sort, LSD and MSD radix sort, and when they win.", "est": 50 },
    { "id": "compression", "lecture": 30, "title": "Compression and complexity", "blurb": "Prefix-free codes, Huffman coding, and what P and NP mean.", "est": 50 },
    { "id": "final-review", "lecture": 31, "title": "Final review", "blurb": "Pick the right data structure for a problem, with runtime in every case.", "est": 60 }
   ]
  }
 ]
};
window.LESSONS = window.LESSONS || {};
