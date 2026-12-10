/*
  lessons/databases.js: Lecture 37, Databases. Not on the Fall 2026 final
  (its scope stops at Lecture 36). Same shape as the other lesson files.
*/
window.LESSONS.databases = {
 "minutes": 17,
 "refTables": {
  "trails": {
   "cols": [
    "name",
    "park",
    "miles",
    "climb"
   ],
   "rows": [
    [
     "Seaview",
     "Tilden",
     4,
     700
    ],
    [
     "Wildcat Peak",
     "Tilden",
     3,
     500
    ],
    [
     "Jewel Lake",
     "Tilden",
     1,
     50
    ],
    [
     "Redwood Loop",
     "Muir Woods",
     2,
     100
    ],
    [
     "Ocean View",
     "Muir Woods",
     5,
     1300
    ],
    [
     "Tomales Point",
     "Point Reyes",
     9,
     1200
    ],
    [
     "Chimney Rock",
     "Point Reyes",
     2,
     200
    ],
    [
     "Sunset Falls",
     "Big Basin",
     10,
     2100
    ]
   ]
  }
 },
 "snippets": {
  "create": "CREATE TABLE users (id UNIQUE, first, last, email, role);",
  "insert": "INSERT INTO users VALUES\n  (0, 'Kay', 'Ousterhout', 'kayo@berkeley.edu', 'Instructor');",
  "more": "INSERT INTO users VALUES\n  (1, 'Ada', 'Lee', 'ada@example.edu', 'Student'),\n  (2, 'Ben', 'Cho', 'ben@example.edu', 'Student');",
  "update": "UPDATE users SET role = 'Professor' WHERE id = 0;",
  "updateall": "UPDATE users SET role = 'Member';",
  "delete": "DELETE FROM users WHERE role = 'Student';",
  "deleteall": "DELETE FROM users;\n\nDROP TABLE users;",
  "py": "import sqlite3\n\ndb = sqlite3.Connection('users.db')\ndb.execute('CREATE TABLE IF NOT EXISTS users (id UNIQUE, first, last, email, role);')\ndb.execute(\"INSERT INTO users VALUES (0, 'Kay', 'Ousterhout', 'kayo@berkeley.edu', 'Instructor');\")\nusers = db.execute('SELECT * FROM users').fetchall()\nfor user in users:\n    print(user)",
  "unsafe": "name = \"Robert'); DROP TABLE Students; --\"\n\ncmd = \"INSERT INTO Students VALUES ('\" + name + \"');\"\ndb.executescript(cmd)",
  "safe": "name = \"Robert'); DROP TABLE Students; --\"\n\ndb.execute('INSERT INTO Students VALUES (?)', [name])",
  "cards": "CREATE TABLE cards(card, place, hand);\n\nINSERT INTO cards VALUES ('K', 'Player', 0);\n\nSELECT * FROM cards WHERE place = 'Player';\n\nUPDATE cards SET place = 'Discard';",
  "score": "def hand_score(hand):\n    total = sum([points[card] for card in hand])\n    if total <= 11 and 'A' in hand:\n        return total + 10\n    return total"
 },
 "steps": [
  {
   "code": "create",
   "hl": [
    1
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": []
    }
   ],
   "say": "Until now every query only read a table. A real program also has to make tables and change what is in them. CREATE TABLE makes a new table: you give it a name and list its columns in parentheses. The table that results is empty. It has columns, and no rows yet."
  },
  {
   "code": "create",
   "hl": [
    1
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": []
    }
   ],
   "say": "A column can come with a constraint. Writing UNIQUE after id means that no two rows are allowed to have the same id. If you try to add a row that repeats an id, the database refuses and reports an error. The other columns here have no constraint at all.",
   "ask": {
    "type": "mc",
    "q": "The id column is declared UNIQUE. What happens when you INSERT a row whose id is already in the table?",
    "choices": [
     "It replaces the old row",
     "The database reports an error and the new row is not added",
     "Both rows are kept"
    ],
    "answer": 1,
    "why": "UNIQUE is a rule the database enforces. A row that would break it is rejected."
   }
  },
  {
   "code": "insert",
   "hl": [
    1,
    2
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": [
      [
       0,
       "Kay",
       "Ousterhout",
       "kayo@berkeley.edu",
       "Instructor"
      ]
     ]
    }
   ],
   "say": "INSERT INTO adds a row. After VALUES you write one value for each column, in the same order as the columns were listed when the table was made. Strings go in single quotes. Our table now has one row."
  },
  {
   "code": "more",
   "hl": [
    1,
    2,
    3
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": [
      [
       0,
       "Kay",
       "Ousterhout",
       "kayo@berkeley.edu",
       "Instructor"
      ],
      [
       1,
       "Ada",
       "Lee",
       "ada@example.edu",
       "Student"
      ],
      [
       2,
       "Ben",
       "Cho",
       "ben@example.edu",
       "Student"
      ]
     ]
    }
   ],
   "say": "One INSERT can add several rows: put each row in its own parentheses and separate them with commas. Now there are three rows. Nothing has changed about the columns. Only rows come and go."
  },
  {
   "code": "update",
   "hl": [
    1
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": [
      [
       "0",
       "Kay",
       "Ousterhout",
       "kayo@berkeley.edu",
       "Professor"
      ],
      [
       1,
       "Ada",
       "Lee",
       "ada@example.edu",
       "Student"
      ],
      [
       2,
       "Ben",
       "Cho",
       "ben@example.edu",
       "Student"
      ]
     ]
    }
   ],
   "say": "UPDATE changes values that are already there. SET says which column gets which new value, and WHERE says which rows to change. Here only the row with id 0 changes. Rows that do not match the WHERE are left exactly as they were.",
   "ask": {
    "type": "type",
    "q": "Starting from the table with Kay, Ada and Ben, how many rows does UPDATE users SET role = 'Alum' WHERE role = 'Student'; change?",
    "answer": "2",
    "why": "Ada and Ben are the two rows whose role is Student. Kay is an Instructor, so that row is untouched."
   }
  },
  {
   "code": "updateall",
   "hl": [
    1
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": [
      [
       0,
       "Kay",
       "Ousterhout",
       "kayo@berkeley.edu",
       "Member"
      ],
      [
       1,
       "Ada",
       "Lee",
       "ada@example.edu",
       "Member"
      ],
      [
       2,
       "Ben",
       "Cho",
       "ben@example.edu",
       "Member"
      ]
     ]
    }
   ],
   "say": "If you leave out the WHERE, the UPDATE applies to every row. This is a common way to damage data by accident: the statement is valid, it just does more than you meant. Read the WHERE before you run an UPDATE."
  },
  {
   "code": "delete",
   "hl": [
    1
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": [
      [
       0,
       "Kay",
       "Ousterhout",
       "kayo@berkeley.edu",
       "Instructor"
      ]
     ]
    }
   ],
   "say": "DELETE FROM removes rows. The WHERE chooses which ones, in the same way as in a query. Ada and Ben had the role Student, so both rows are gone and Kay's row remains. The table itself still exists, with all its columns.",
   "ask": {
    "type": "type",
    "q": "The table has Kay (Instructor), Ada (Student) and Ben (Student). After DELETE FROM users WHERE role = 'Student'; how many rows remain?",
    "answer": "1",
    "why": "Two rows match the WHERE and are removed. One row is left."
   }
  },
  {
   "code": "deleteall",
   "hl": [
    1,
    3
   ],
   "tables": [
    {
     "name": "users",
     "cols": [
      "id",
      "first",
      "last",
      "email",
      "role"
     ],
     "rows": []
    }
   ],
   "say": "DELETE with no WHERE removes every row but keeps the table, which can then be filled again. DROP TABLE is different: it removes the table itself, columns and all. Afterwards a query on that table is an error, because there is no such table.",
   "ask": {
    "type": "mc",
    "q": "Which statement leaves behind an empty table that still has its columns?",
    "choices": [
     "DELETE FROM users;",
     "DROP TABLE users;",
     "UPDATE users SET id = NULL;"
    ],
    "answer": 0,
    "why": "DELETE empties the table and DROP TABLE removes it. The UPDATE would keep every row."
   }
  },
  {
   "code": "py",
   "hl": [
    1,
    3,
    4,
    5
   ],
   "say": "Programs usually talk to a database from another language. Python has a module called sqlite3. sqlite3.Connection opens a database file, and its execute method runs one SQL statement. A query hands back its rows, and fetchall collects them into a list of tuples, one tuple per row. So SQL does the storing and filtering, and Python does everything else.",
   "syntax": "Python notes: import loads a module. f.method(args) calls a method on an object. A tuple is like a list written with parentheses, but it cannot be changed."
  },
  {
   "code": "unsafe",
   "hl": [
    1,
    3,
    4
   ],
   "say": "There is a danger when the SQL text is built from a string a user typed. Look at name. It contains a closing quote, a semicolon, a second statement, and two dashes. Two dashes start a comment in SQL, so everything after them is ignored. Joined into the command with plus, the text becomes INSERT INTO Students VALUES ('Robert'); DROP TABLE Students; --'); and executescript, which runs several statements, would run both. This is called a SQL injection attack.",
   "ask": {
    "type": "mc",
    "q": "Why does the attack work?",
    "choices": [
     "The user's text is treated as part of the SQL, so it can contain statements of its own",
     "SQL does not allow quotes inside names",
     "executescript only runs DROP TABLE statements"
    ],
    "answer": 0,
    "why": "Joining strings makes the data and the command one piece of text. The database cannot tell which part the user was meant to control."
   }
  },
  {
   "code": "safe",
   "hl": [
    3
   ],
   "say": "The fix is to keep the command and the data apart. Put a question mark where the value goes, and pass the values as a separate list. SQLite makes its plan for the statement first, and only afterwards plugs the value in as plain data. The value is never read as SQL, so the whole odd string is just a very strange name stored in the table.",
   "ask": {
    "type": "mc",
    "q": "Why does the question mark version stop the attack?",
    "choices": [
     "The value is passed separately and is never parsed as SQL",
     "The question mark deletes quote characters",
     "It checks that the name is a real name"
    ],
    "answer": 0,
    "why": "The statement is fixed before the value arrives. Quotes, semicolons and dashes inside the value are ordinary characters."
   }
  },
  {
   "code": "cards",
   "hl": [
    1,
    3,
    5,
    7
   ],
   "say": "The lecture's example was a game of Blackjack, with the database holding the state of the game. One table, cards, has a row for every card dealt: which card, where it is (Player, Dealer or Discard) and which hand it belongs to. Dealing a card is an INSERT. A player's cards are a SELECT with WHERE place = the player. At the end of a hand, one UPDATE moves every card to Discard. Nothing about the game lives in Python variables except the shuffled deck."
  },
  {
   "code": "score",
   "hl": [
    1,
    2,
    3,
    4,
    5
   ],
   "say": "Python reads the cards back and scores them. The score is the sum of the card points, where an Ace counts 1, and face cards count 10. If that total is 11 or less and the hand has an Ace, the Ace can count as 11 instead, so the function adds 10.",
   "ask": {
    "type": "type",
    "q": "Using this function, what is the score of the hand ['A', 'K']? (An Ace is 1 and a King is 10.)",
    "answer": "21",
    "why": "The total is 1 + 10 = 11. That is 11 or less and the hand has an Ace, so the function adds 10 and the score is 21."
   }
  },
  {
   "code": "cards",
   "hl": [
    1
   ],
   "say": "That is the whole lecture. CREATE TABLE and DROP TABLE make and remove tables. INSERT, UPDATE and DELETE change the rows. A program can send these statements from Python, as long as the values travel as parameters and are never glued into the text. Nothing here is on the final exam, whose scope stops at Aggregation, so treat it as background."
  }
 ],
 "check": [
  {
   "type": "mc",
   "q": "Which statement adds a row to a table?",
   "choices": [
    "INSERT INTO",
    "UPDATE",
    "CREATE TABLE"
   ],
   "answer": 0,
   "why": "INSERT INTO adds rows. UPDATE changes rows that exist and CREATE TABLE makes a new, empty table."
  },
  {
   "type": "type",
   "code": "UPDATE trails SET miles = miles + 1 WHERE park = 'Tilden';",
   "tables": [
    "trails"
   ],
   "q": "Using the trails table above, how many rows does this statement change?",
   "answer": "3",
   "why": "Seaview, Wildcat Peak and Jewel Lake are the three Tilden trails. Only rows that match the WHERE change."
  },
  {
   "type": "type",
   "code": "DELETE FROM trails WHERE climb < 200;",
   "tables": [
    "trails"
   ],
   "q": "Using the trails table above, how many rows are left in trails after this statement?",
   "answer": "6",
   "why": "Jewel Lake (50 feet) and Redwood Loop (100 feet) climb less than 200, so two of the eight rows are deleted."
  },
  {
   "type": "mc",
   "code": "DELETE FROM trails;",
   "q": "What does this statement do?",
   "choices": [
    "Removes every row but keeps the table",
    "Removes the table",
    "Is an error without a WHERE"
   ],
   "answer": 0,
   "why": "Without a WHERE, DELETE applies to all rows. The table and its columns stay. Removing the table itself is DROP TABLE."
  },
  {
   "type": "mc",
   "code": "cmd = \"DELETE FROM notes WHERE id = \" + user_text\ndb.execute(cmd)",
   "q": "A user types the text 0 OR 1 = 1. What happens?",
   "choices": [
    "Only the note with id 0 is deleted",
    "Every note is deleted",
    "The statement is an error"
   ],
   "answer": 1,
   "why": "The command becomes DELETE FROM notes WHERE id = 0 OR 1 = 1. The condition 1 = 1 is true for every row, so every row is deleted."
  },
  {
   "type": "mc",
   "q": "Which is the safe way to use a name typed by a user in a statement?",
   "choices": [
    "Join the name into the SQL text with +",
    "Put ? in the statement and pass the name separately",
    "Check that the name has no spaces"
   ],
   "answer": 1,
   "why": "With a parameter the value never becomes part of the SQL text, so it cannot add statements of its own."
  }
 ],
 "deepen": [
  {
   "id": "db_create",
   "title": "A table of picks",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Create a table named picks with two columns, name and miles. Then add two rows to it: the first has the name Seaview and 4 miles, and the second has the name Jewel Lake and 1 mile. The result of the final query SELECT * FROM picks; is checked.",
   "starter": "CREATE TABLE ______;\n\nINSERT INTO picks VALUES\n  ______;\n",
   "solution": "CREATE TABLE picks(name, miles);\n\nINSERT INTO picks VALUES\n  ('Seaview', 4),\n  ('Jewel Lake', 1);",
   "hints": [
    "CREATE TABLE picks(...) lists the column names in parentheses, separated by commas.",
    "The columns are name and miles, so the table is picks(name, miles).",
    "Each row goes in its own parentheses, in column order, with a comma between rows: ('Seaview', 4), ('Jewel Lake', 1)."
   ],
   "explain": "CREATE TABLE makes the table and INSERT INTO ... VALUES adds the rows. Each row has one value per column, in the order the columns were listed. The checker then runs SELECT * FROM picks to see what you made.",
   "sql": {
    "setup": "",
    "hidden": [
     "CREATE TABLE unused(x);\n"
    ],
    "check": "SELECT * FROM picks;",
    "ordered": false
   }
  },
  {
   "id": "db_update",
   "title": "Steeper Tilden trails",
   "source": "Original question",
   "lang": "SQL",
   "desc": "A trail survey found that every trail in the park Tilden climbs 100 feet more than the table says. Write one UPDATE statement that adds 100 to the climb of every Tilden trail and changes nothing else. The checker then lists the name and climb of every trail, ordered by name.",
   "starter": "UPDATE trails\n  SET ______\n  WHERE ______;\n",
   "solution": "UPDATE trails\n  SET climb = climb + 100\n  WHERE park = 'Tilden';",
   "hints": [
    "SET names a column and gives it a new value.",
    "The new value is built from the old one: climb = climb + 100.",
    "The WHERE limits the change to one park: park = 'Tilden'."
   ],
   "explain": "SET can use the old value of a column on the right of the equals sign. The WHERE decides which rows are updated, and without it every trail in every park would have changed.",
   "sql": {
    "setup": "CREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n",
    "hidden": [
     "CREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n"
    ],
    "check": "SELECT name, climb FROM trails ORDER BY name;",
    "ordered": true,
    "tables": [
     {
      "name": "trails",
      "cols": [
       "name",
       "park",
       "miles",
       "climb"
      ],
      "rows": [
       [
        "Seaview",
        "Tilden",
        4,
        700
       ],
       [
        "Wildcat Peak",
        "Tilden",
        3,
        500
       ],
       [
        "Jewel Lake",
        "Tilden",
        1,
        50
       ],
       [
        "Redwood Loop",
        "Muir Woods",
        2,
        100
       ],
       [
        "Ocean View",
        "Muir Woods",
        5,
        1300
       ],
       [
        "Tomales Point",
        "Point Reyes",
        9,
        1200
       ],
       [
        "Chimney Rock",
        "Point Reyes",
        2,
        200
       ],
       [
        "Sunset Falls",
        "Big Basin",
        10,
        2100
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "db_delete",
   "title": "Drop the short trails",
   "source": "Original question",
   "lang": "SQL",
   "desc": "Write one DELETE statement that removes every trail shorter than 3 miles. A trail of exactly 3 miles stays. The checker then lists the names of the remaining trails, ordered by name.",
   "starter": "DELETE FROM trails\n  WHERE ______;\n",
   "solution": "DELETE FROM trails\n  WHERE miles < 3;",
   "hints": [
    "The condition is about the miles column.",
    "Shorter than 3 means less than 3, so use <, not <=.",
    "miles < 3"
   ],
   "explain": "The WHERE in a DELETE works just as it does in a SELECT: rows that satisfy it are the ones affected. Using <= by mistake would also delete the trails of exactly 3 miles.",
   "sql": {
    "setup": "CREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Seaview', 'Tilden', 4, 700),\n  ('Wildcat Peak', 'Tilden', 3, 500),\n  ('Jewel Lake', 'Tilden', 1, 50),\n  ('Redwood Loop', 'Muir Woods', 2, 100),\n  ('Ocean View', 'Muir Woods', 5, 1300),\n  ('Tomales Point', 'Point Reyes', 9, 1200),\n  ('Chimney Rock', 'Point Reyes', 2, 200),\n  ('Sunset Falls', 'Big Basin', 10, 2100);\n",
    "hidden": [
     "CREATE TABLE trails(name, park, miles, climb);\nINSERT INTO trails VALUES\n  ('Nimitz Way', 'Tilden', 8, 900),\n  ('Lake Loop', 'Tilden', 2, 40),\n  ('Round Top', 'Sibley', 3, 450),\n  ('Steep Ravine', 'Mount Tam', 6, 1500),\n  ('Verna Dunshee', 'Mount Tam', 1, 60),\n  ('East Peak', 'Mount Tam', 4, 1100),\n  ('Goat Rock', 'Castle Rock', 5, 1000),\n  ('Saratoga Gap', 'Castle Rock', 7, 1250),\n  ('Ano Nuevo', 'Butano', 11, 1900),\n  ('Creek Walk', 'Butano', 2, 150);\n"
    ],
    "check": "SELECT name FROM trails ORDER BY name;",
    "ordered": true,
    "tables": [
     {
      "name": "trails",
      "cols": [
       "name",
       "park",
       "miles",
       "climb"
      ],
      "rows": [
       [
        "Seaview",
        "Tilden",
        4,
        700
       ],
       [
        "Wildcat Peak",
        "Tilden",
        3,
        500
       ],
       [
        "Jewel Lake",
        "Tilden",
        1,
        50
       ],
       [
        "Redwood Loop",
        "Muir Woods",
        2,
        100
       ],
       [
        "Ocean View",
        "Muir Woods",
        5,
        1300
       ],
       [
        "Tomales Point",
        "Point Reyes",
        9,
        1200
       ],
       [
        "Chimney Rock",
        "Point Reyes",
        2,
        200
       ],
       [
        "Sunset Falls",
        "Big Basin",
        10,
        2100
       ]
      ]
     }
    ]
   }
  },
  {
   "id": "db_discard",
   "title": "End of a hand",
   "source": "Original question",
   "lang": "SQL",
   "desc": "The cards table from the Blackjack example holds one row per dealt card. Hand 0 is over, but hand 1 is still being played. Write one UPDATE statement that moves every card of hand 0 to the place Discard and leaves every other card alone. The checker then counts the cards in each place, ordered by place.",
   "starter": "UPDATE cards\n  SET ______\n  WHERE ______;\n",
   "solution": "UPDATE cards\n  SET place = 'Discard'\n  WHERE hand = 0;",
   "hints": [
    "SET place = ... gives the new place.",
    "The text Discard goes in single quotes.",
    "Only hand 0 should change, so the WHERE is hand = 0."
   ],
   "explain": "UPDATE with SET and WHERE is the 'change some rows' tool. The lecture's version had no WHERE, because it was run when every card in play was to be discarded.",
   "sql": {
    "setup": "CREATE TABLE cards(card, place, hand);\nINSERT INTO cards VALUES\n  ('K', 'Player', 0),\n  ('5', 'Dealer', 0),\n  ('A', 'Player', 0),\n  ('9', 'Dealer', 0),\n  ('7', 'Player', 1),\n  ('Q', 'Dealer', 1);\n",
    "hidden": [
     "CREATE TABLE cards(card, place, hand);\nINSERT INTO cards VALUES\n  ('2', 'Player', 3),\n  ('J', 'Dealer', 3),\n  ('4', 'Player', 3),\n  ('A', 'Dealer', 4),\n  ('8', 'Player', 4),\n  ('3', 'Player', 5),\n  ('10', 'Dealer', 5),\n  ('6', 'Dealer', 5);\n"
    ],
    "check": "SELECT place, COUNT(*) AS n FROM cards GROUP BY place ORDER BY place;",
    "ordered": true,
    "tables": [
     {
      "name": "cards",
      "cols": [
       "card",
       "place",
       "hand"
      ],
      "rows": [
       [
        "K",
        "Player",
        0
       ],
       [
        "5",
        "Dealer",
        0
       ],
       [
        "A",
        "Player",
        0
       ],
       [
        "9",
        "Dealer",
        0
       ],
       [
        "7",
        "Player",
        1
       ],
       [
        "Q",
        "Dealer",
        1
       ]
      ]
     }
    ]
   }
  }
 ]
};
