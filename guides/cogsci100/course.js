/*
  course.js: the course map for the CogSci C100 learning app (Basic Issues in Cognition, Spring 2027).
  Topics follow the catalog description and recent syllabi: perception, imagery, consciousness, memory, concepts, language, judgment and development. The course changes a lot with the instructor, so this map gets rebuilt from your Spring 2027 syllabus.
  Order in this file = order on the map. A topic becomes playable once lessons/<id>.js
  exists and is listed in index.html. Fields are described in ../cs70/course.js.
*/
window.COURSE = {
 "key": "sf_course_cogsci100_v1",
 "title": "CogSci C100",
 "name": "Basic Issues in Cognition",
 "term": "Spring 2027",
 "site": "",
 "basis": "Topics follow the catalog description and recent syllabi: perception, imagery, consciousness, memory, concepts, language, judgment and development. The course changes a lot with the instructor, so this map gets rebuilt from your Spring 2027 syllabus.",
 "exams": [],
 "levels": [
  {
   "id": "first",
   "label": "Learning it for the first time",
   "desc": "Every idea from the start, with extra notes on the experiments behind each claim."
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
   "title": "Foundations",
   "exam": "Midterm",
   "topics": [
    { "id": "what-is-cognition", "lecture": 1, "title": "What cognitive science studies", "blurb": "The mind as an information processor, levels of analysis, and the computational model of mind.", "est": 45 },
    { "id": "methods", "lecture": 2, "title": "Methods", "blurb": "Reaction times, accuracy, experiments, neuroimaging and patient studies, and what each can show.", "est": 50 },
    { "id": "brain", "lecture": 3, "title": "The brain", "blurb": "Neurons, the major regions, and how function is localized and distributed.", "est": 45 }
   ]
  },
  {
   "title": "Perception and attention",
   "exam": "Midterm",
   "topics": [
    { "id": "perception", "lecture": 4, "title": "Perception", "blurb": "From sensation to a percept: bottom-up and top-down processing.", "est": 50 },
    { "id": "object-recognition", "lecture": 5, "title": "Recognizing objects", "blurb": "Features, templates, context, and what breaks in agnosia.", "est": 50 },
    { "id": "attention", "lecture": 6, "title": "Attention", "blurb": "Selection, filter theories, divided attention and visual search.", "est": 55 },
    { "id": "imagery", "lecture": 7, "title": "Mental imagery", "blurb": "Rotation and scanning experiments, and the imagery debate.", "est": 45 },
    { "id": "consciousness", "lecture": 8, "title": "Consciousness", "blurb": "Awareness, blindsight, and what experiments can say about experience.", "est": 45 }
   ]
  },
  {
   "title": "Memory",
   "exam": "Midterm",
   "topics": [
    { "id": "working-memory", "lecture": 9, "title": "Short-term and working memory", "blurb": "Capacity, the modal model, and Baddeley's working memory.", "est": 50 },
    { "id": "encoding", "lecture": 10, "title": "Encoding and retrieval", "blurb": "Levels of processing, context effects and the testing effect.", "est": 50 },
    { "id": "long-term", "lecture": 11, "title": "Long-term memory systems", "blurb": "Episodic, semantic and procedural memory, and amnesia.", "est": 50 },
    { "id": "memory-errors", "lecture": 12, "title": "Forgetting and false memories", "blurb": "Interference, reconstruction, and eyewitness memory.", "est": 45 }
   ]
  },
  {
   "title": "Knowledge and language",
   "exam": "Final",
   "topics": [
    { "id": "concepts", "lecture": 13, "title": "Concepts and categories", "blurb": "Definitions, prototypes, exemplars and theories.", "est": 50 },
    { "id": "knowledge", "lecture": 14, "title": "Semantic networks", "blurb": "How knowledge is organized, priming, and connectionist models.", "est": 45 },
    { "id": "language", "lecture": 15, "title": "Language", "blurb": "Sounds, words, syntax and meaning, and how sentences are understood.", "est": 55 },
    { "id": "language-thought", "lecture": 16, "title": "Language and thought", "blurb": "Linguistic relativity, and acquisition.", "est": 45 }
   ]
  },
  {
   "title": "Thinking",
   "exam": "Final",
   "topics": [
    { "id": "problem-solving", "lecture": 17, "title": "Problem solving", "blurb": "Search, insight, analogy and expertise.", "est": 50 },
    { "id": "reasoning", "lecture": 18, "title": "Reasoning", "blurb": "Deduction, induction, and why people depart from logic.", "est": 50 },
    { "id": "judgment", "lecture": 19, "title": "Judgment and decision making", "blurb": "Heuristics and biases, framing, and expected utility.", "est": 55 },
    { "id": "development", "lecture": 20, "title": "Cognitive development", "blurb": "Piaget, infant methods, and what children know early.", "est": 50 },
    { "id": "final-review", "lecture": 21, "title": "Final review", "blurb": "Theories against the evidence for each, across the whole course.", "est": 60 }
   ]
  }
 ]
};
window.LESSONS = window.LESSONS || {};
