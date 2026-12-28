/*
  course.js: the course map for the Data C104 learning app (Human Contexts and Ethics of Data, Spring 2027).
  Units follow the public Data C104 syllabus (Fall 2020, the latest one posted). Readings and cases change each term, so this map gets updated from your Spring 2027 syllabus.
  Order in this file = order on the map. A topic becomes playable once lessons/<id>.js
  exists and is listed in index.html. Fields are described in ../cs70/course.js.
*/
window.COURSE = {
 "key": "sf_course_data104_v1",
 "title": "Data C104",
 "name": "Human Contexts and Ethics of Data",
 "term": "Spring 2027",
 "site": "https://cdss.berkeley.edu/data-104-human-contexts-and-ethics-data",
 "basis": "Units follow the public Data C104 syllabus (Fall 2020, the latest one posted). Readings and cases change each term, so this map gets updated from your Spring 2027 syllabus.",
 "exams": [],
 "levels": [
  {
   "id": "first",
   "label": "Learning it for the first time",
   "desc": "Every idea from the start, with extra notes on the terms from history and science and technology studies."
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
   "title": "Our datafied world",
   "exam": "Midterm",
   "topics": [
    { "id": "sts-lenses", "lecture": 1, "title": "What makes the world datafied", "blurb": "The lenses of science and technology studies, and what counts as data.", "est": 45 },
    { "id": "facial-recognition", "lecture": 2, "title": "Facial recognition", "blurb": "A case study: how a technology carries assumptions about people.", "est": 40 },
    { "id": "scientific-racism", "lecture": 3, "title": "Biometrics and scientific racism", "blurb": "Physiognomy and measuring bodies, 1880 to 1920.", "est": 45 },
    { "id": "cybernetics", "lecture": 4, "title": "Cold War computing and cybernetics", "blurb": "Where the idea of people as information systems came from.", "est": 45 },
    { "id": "data-futures", "lecture": 5, "title": "Data futures", "blurb": "How visions of the future shape what gets built.", "est": 35 }
   ]
  },
  {
   "title": "Responsible data",
   "exam": "Midterm",
   "topics": [
    { "id": "ethics-practice", "lecture": 6, "title": "Ethics and professional practice", "blurb": "Ethical frameworks and what responsibility means for a practitioner.", "est": 45 },
    { "id": "institutions", "lecture": 7, "title": "Responsible institutions", "blurb": "Review boards, codes and regulation, and where they fall short.", "est": 45 },
    { "id": "good-life", "lecture": 8, "title": "The good life and co-production", "blurb": "How technical order and social order are made together.", "est": 45 },
    { "id": "critique", "lecture": 9, "title": "What critique is", "blurb": "How to analyze a technology without just praising or condemning it.", "est": 35 }
   ]
  },
  {
   "title": "When data are personal",
   "exam": "Midterm",
   "topics": [
    { "id": "personal-data", "lecture": 10, "title": "Personal origins of data and selfhood", "blurb": "The quantified self, social media and identity.", "est": 45 },
    { "id": "privacy", "lecture": 11, "title": "Privacy", "blurb": "Contextual integrity, consent, and why anonymizing is hard.", "est": 50 },
    { "id": "analytics", "lecture": 12, "title": "Analytics of personal data", "blurb": "Profiling, targeting, and what is inferred about you.", "est": 40 }
   ]
  },
  {
   "title": "Collective life",
   "exam": "Final",
   "topics": [
    { "id": "populations", "lecture": 13, "title": "Populations and states", "blurb": "Censuses, statistics, and how states see people.", "est": 45 },
    { "id": "surveillance", "lecture": 14, "title": "Surveillance, security and predictive policing", "blurb": "Watching populations, and prediction in policing.", "est": 50 },
    { "id": "arguments", "lecture": 15, "title": "Making arguments with data", "blurb": "Evidence, persuasion, and choice, influence and manipulation.", "est": 45 },
    { "id": "sentencing", "lecture": 16, "title": "Algorithmic sentencing", "blurb": "Risk scores, and competing definitions of fairness.", "est": 50 }
   ]
  },
  {
   "title": "Data and democracy",
   "exam": "Final",
   "topics": [
    { "id": "moderation", "lecture": 17, "title": "Content moderation and elections", "blurb": "Platforms, moderation, and data in campaigns.", "est": 45 },
    { "id": "public-sphere", "lecture": 18, "title": "The public sphere and expertise", "blurb": "Who gets to know, and how experts and publics relate.", "est": 45 },
    { "id": "law", "lecture": 19, "title": "Data, algorithms and the law", "blurb": "How law responds to automated decisions.", "est": 45 }
   ]
  },
  {
   "title": "Science, industry and making",
   "exam": "Final",
   "topics": [
    { "id": "science", "lecture": 20, "title": "Transformations in science", "blurb": "What data-driven methods change about how science is done.", "est": 40 },
    { "id": "silicon-valley", "lecture": 21, "title": "Silicon Valley and industrial revolutions", "blurb": "The history behind the tech industry.", "est": 45 },
    { "id": "environment-labor", "lecture": 22, "title": "Environment and labor", "blurb": "The material costs of data, and how work is changing.", "est": 45 },
    { "id": "making", "lecture": 23, "title": "The tech workplace and making worlds together", "blurb": "Acting responsibly inside an organization.", "est": 40 },
    { "id": "final-review", "lecture": 24, "title": "Final review", "blurb": "The course's concepts applied to a new case.", "est": 60 }
   ]
  }
 ]
};
window.LESSONS = window.LESSONS || {};
