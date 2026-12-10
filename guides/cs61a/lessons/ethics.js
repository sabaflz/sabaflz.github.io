/*
  lessons/ethics.js: Lecture 39, Ethics. Slides only, no code, and not on
  the Fall 2026 final (its scope stops at Lecture 36).
*/
window.LESSONS.ethics = {
 "minutes": 9,
 "snippets": {
  "quote": "Therac-25: a radiation therapy machine\nreplaced hardware safety interlocks with software.\nSix patients received massive overdoses, 1985-1987."
 },
 "steps": [
  {
   "code": "quote",
   "say": "Lecture 39 is a discussion of what happens when software meets the world. It is not on the final and has no code. It is here so the guide covers every lecture. The first example is the Therac-25, a radiation therapy machine from the 1980s. Earlier models had hardware that physically stopped dangerous settings. For this one, those checks were replaced with software. Because of bugs, including one that depended on how fast the operator typed, several patients were given massive overdoses of radiation, and some died.",
   "ask": {
    "type": "mc",
    "q": "What went wrong with the Therac-25's design?",
    "choices": [
     "Safety that used to be done by hardware was left to software that had bugs",
     "It did not have a screen",
     "It was too slow"
    ],
    "answer": 0,
    "why": "Software replaced hardware interlocks. The bugs then had nothing to catch them."
   }
  },
  {
   "code": "quote",
   "say": "The lecture draws practices from this: keep designs simple and modular, use reliable components, test unexpected ways of using the system as well as expected ones, involve people who know the field in the design, report errors clearly so that operators know what is happening, and build safety into the whole system, not only into one program."
  },
  {
   "code": "quote",
   "say": "The second theme is who is responsible. The lecture's view is that computer scientists should think about what their work will do, that building things is often the most effective way to shape what happens, and that you are accountable for the effects of what you build even when they were not intended. Self-driving cars are the example. In the Uber ATG crash in 2018, the US safety board concluded there was inadequate safety risk assessment, ineffective oversight of the backup operators, no way to deal with automation complacency (people stop paying attention when a machine usually works), and a weak safety culture.",
   "ask": {
    "type": "mc",
    "q": "What is 'automation complacency'?",
    "choices": [
     "People stop paying attention because the machine usually works",
     "A computer refusing to run",
     "Writing too many tests"
    ],
    "answer": 0,
    "why": "A backup operator who is rarely needed stops watching closely, which is what happened in the crash."
   }
  },
  {
   "code": "quote",
   "say": "The third example is privacy. In 2010, Google launched Buzz, a social feature that made the people each user emailed most often public by default. After complaints, the FTC settled with Google: it may not misrepresent its privacy practices, it has to run a privacy program, and it is audited by an outside party for 20 years."
  },
  {
   "code": "quote",
   "say": "The last part is about learning with large language models. The studies cited all point one way. In a study of about 50 classrooms in Turkey, students who practiced with a plain GPT-4 tutor did about 17% worse on the later exam than the control group, while those who used a version built to give hints, not answers, did about the same as the control group. A study of the ALEKS tutoring system found that students spent less time learning each quarter. A study of 26,811 students in China found that homework scores rose 18% but exam scores fell 20%, and that 81% of the students used it to get their homework done for them.",
   "ask": {
    "type": "mc",
    "q": "What do these studies suggest about getting answers from an AI while practicing?",
    "choices": [
     "Practice scores go up while learning can go down",
     "Learning always goes up",
     "It makes no difference"
    ],
    "answer": 0,
    "why": "Easy answers raise the homework score and not the understanding, which shows on the exam."
   }
  },
  {
   "code": "quote",
   "say": "The lecture ends with where to go next: CS 61B, 61C, Data 8, 100 and 102, CS 189, 182 and 185, CS 180, EECS 183 and CS 195, and Data 104 on ethics. There is nothing to memorize here for the final. The takeaway: write code you could explain, because the final will ask you to."
  }
 ],
 "check": [
  {
   "type": "mc",
   "q": "Which of these is one of the practices the lecture draws from the Therac-25?",
   "choices": [
    "Test unexpected uses, not only expected ones",
    "Make the design as large as possible",
    "Remove all error messages"
   ],
   "answer": 0,
   "why": "Several errors were only triggered by unusual sequences, such as fast typing. The lecture recommends testing for such cases."
  },
  {
   "type": "mc",
   "q": "In the lecture's view, who is accountable for what software does?",
   "choices": [
    "The people who build it, even for effects they did not intend",
    "Only the users",
    "Nobody, if it was an accident"
   ],
   "answer": 0,
   "why": "The lecture argues that developers are accountable for the consequences of their work."
  },
  {
   "type": "mc",
   "q": "What were the terms of the FTC settlement over Google Buzz?",
   "choices": [
    "A privacy program and independent audits for 20 years",
    "A ban on social features",
    "A fine only"
   ],
   "answer": 0,
   "why": "The settlement also forbade misrepresenting its privacy practices."
  },
  {
   "type": "mc",
   "q": "In the study of students in China, what happened to the scores?",
   "choices": [
    "Homework went up and exam scores went down",
    "Both went up",
    "Both went down"
   ],
   "answer": 0,
   "why": "Homework rose about 18% and exams fell about 20%. Most of the students had the AI do their homework."
  },
  {
   "type": "mc",
   "q": "Is Lecture 39 part of the final's scope?",
   "choices": [
    "No: the final covers material through Lecture 36",
    "Yes, in full",
    "Only the Therac-25"
   ],
   "answer": 0,
   "why": "The course says the final covers everything through Lecture 36, Aggregation."
  }
 ],
 "deepen": []
};
