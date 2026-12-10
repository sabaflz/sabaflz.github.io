/*
  lessons/search.js: Lecture 38, Search. Not on the Fall 2026 final
  (its scope stops at Lecture 36). Same shape as the other lesson files.
*/
window.LESSONS.search = {
 "minutes": 15,
 "snippets": {
  "fs": "import os\n\ndef search(target, directory):\n    matches = []\n    for name in os.listdir(directory):\n        path = os.path.join(directory, name)\n        if target in name:\n            matches.append(path)\n        elif os.path.isdir(path):\n            matches.extend(search(target, path))\n    return matches",
  "tree": "fs = {'docs': {'a.txt': 1, 'notes': {'a2.txt': 1}},\n      'pics': {'cat.png': 1},\n      'a.py': 1}\n\nfind_files(fs, 'a')",
  "visit": "visited = []\n\ndef visit(url):\n    if url in visited:\n        return\n    visited.append(url)\n    for link in links_on(url):\n        visit(link)",
  "index": "index = {}\n\ndef crawl(url):\n    if url in visited:\n        return\n    visited.append(url)\n    for word in words_on(url):\n        if word not in index:\n            index[word] = []\n        if url not in index[word]:\n            index[word].append(url)\n    for link in links_on(url):\n        crawl(link)",
  "lookup": "def search(target):\n    if target in index:\n        return index[target]\n    print('No pages found.')",
  "rank": "referrers = {}\n\nfor page in links:\n    for link in links[page]:\n        referrers[link] = referrers.get(link, 0) + 1\n\nreferrers['b.html']"
 },
 "steps": [
  {
   "code": "fs",
   "hl": [
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "say": "Searching is one of the most common things a computer does. The lecture starts with the search you run on your own machine: find every file whose name contains some text. A folder holds files and other folders, and those hold more, so the file system is a tree. This function walks it. For each name in a directory it builds the full path, and if the name contains the target it records the path. Otherwise, if the name is a folder, it calls itself on that folder and adds whatever that finds.",
   "syntax": "Python notes: os.listdir(d) lists the names inside folder d. os.path.join glues a folder and a name into a path. os.path.isdir asks whether a path is a folder. list.extend adds all the items of another list."
  },
  {
   "code": "fs",
   "hl": [
    7,
    8,
    9,
    10
   ],
   "say": "The shape is the tree recursion you already know. A file is like a leaf: nothing more to look inside. A folder is like a tree with branches: you search each branch and combine the results with extend. One detail is the elif. A folder whose own name matches is recorded, and then the search does not go into it.",
   "ask": {
    "type": "mc",
    "q": "A folder named 'data' matches the target 'data'. What does this search do with the files inside that folder?",
    "choices": [
     "It searches them too",
     "It does not look inside, because of the elif",
     "It deletes them"
    ],
    "answer": 1,
    "why": "The if branch runs and the elif is skipped, so the recursive call is never made for a matching folder."
   }
  },
  {
   "code": "tree",
   "hl": [
    1,
    2,
    3,
    4,
    6
   ],
   "say": "On the exam we cannot ask you to touch a real disk, so a file system is modeled with nested dictionaries. A dictionary is a folder, whose keys are names. A value that is another dictionary is a sub-folder and anything else is a file. Reading a search then means following the nesting. Searching this one for 'a' goes into docs and finds docs/a.txt, then goes into notes and finds docs/notes/a2.txt. It then finds pics/cat.png and a.py.",
   "ask": {
    "type": "type",
    "q": "How many names in this dictionary contain the letter a, counting names at every level (a folder counts as a name too)?",
    "answer": "4",
    "why": "Reading every name: docs, a.txt, notes, a2.txt, pics, cat.png, a.py. Only a.txt, a2.txt, cat.png and a.py contain an a, and 'cat.png' has one in cat, so the count is 4."
   }
  },
  {
   "code": "visit",
   "hl": [
    1,
    3,
    4,
    5,
    6,
    7
   ],
   "say": "Now the web. A web page links to other pages, and those link back. That is not a tree, it is a graph: you can arrive at the same page by many routes, and there can be cycles, such as page a linking to b and b linking back to a. Run the file-system recursion on it and it never stops. The fix is a list of pages we have already seen. Before doing anything on a page, check it, and after, add it.",
   "ask": {
    "type": "mc",
    "q": "Without the visited list, what happens when page a links to page b and b links back to a?",
    "choices": [
     "The search finishes quickly",
     "It goes back and forth forever (until Python runs out of room)",
     "It only visits a"
    ],
    "answer": 1,
    "why": "Each visit calls the other. Nothing ever stops it, so the recursion never reaches a base case."
   }
  },
  {
   "code": "index",
   "hl": [
    1,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13
   ],
   "say": "Real search engines do not walk the web when you type. They walk it ahead of time and build an index: a dictionary where each word is a key, and the value is the list of pages that contain it. This is called crawling. For every new page, for every word on it, add the page to that word's list (once), then go on to the page's links."
  },
  {
   "code": "lookup",
   "hl": [
    1,
    2,
    3,
    4
   ],
   "say": "Once the index exists, a search is just a dictionary lookup, which is fast no matter how many pages were crawled. If the word is a key, return its list of pages. If it is not, there is nothing to find.",
   "ask": {
    "type": "mc",
    "q": "Why is answering a search from the index fast?",
    "choices": [
     "It is a dictionary lookup, not a fresh walk of the web",
     "Python searches are always fast",
     "The index only holds ten pages"
    ],
    "answer": 0,
    "why": "The expensive walk happened earlier, during the crawl. Each search is a single lookup."
   }
  },
  {
   "code": "rank",
   "hl": [
    1,
    3,
    4,
    5,
    7
   ],
   "say": "A word can appear on millions of pages, so the order matters. One simple idea, which grew into PageRank, is that a page many others link to is probably more useful. Count it. For every page and every link on it, add one to that link's count. The counts can then be used to sort the results. The real thing also weighs who links, but the idea is the same.",
   "ask": {
    "type": "type",
    "q": "links = {'a': ['b', 'c'], 'b': ['c'], 'c': ['a', 'b']}. After the loop, what is referrers['c']?",
    "answer": "2",
    "why": "Page c is linked from a and from b. Two pages link to it."
   }
  },
  {
   "code": "lookup",
   "hl": [
    1
   ],
   "say": "The last idea is scale. Results are loaded lazily, only as far as you scroll. The full index of a big search engine is over 100 petabytes, which is about 200,000 laptops with 500 gigabytes each, so no one machine can hold it. The index is split across many machines, which is a problem for a different course. For this one, the useful parts are the two recursions (a tree and a graph), the visited list, and the dictionary of words to pages. This lecture is background and is not on the final."
  }
 ],
 "check": [
  {
   "type": "mc",
   "q": "What data structure does a file system have?",
   "choices": [
    "A tree: folders hold files and other folders",
    "A single list",
    "A graph with cycles"
   ],
   "answer": 0,
   "why": "A folder contains items, some of which are folders again, and nothing is ever inside two folders. That is a tree."
  },
  {
   "type": "mc",
   "q": "Why does a web crawler need a list of visited pages but a file search does not?",
   "choices": [
    "Pages can link back to ones already seen, so a crawler could loop forever",
    "Web pages are larger",
    "File systems have no names"
   ],
   "answer": 0,
   "why": "The web is a graph with cycles. A file system is a tree, where you never reach the same place twice."
  },
  {
   "type": "type",
   "q": "fs = {'x': {'y.txt': 1}, 'y.py': 2}\n\nA search for the text 'y' (matching names that contain it, as find_files below does) finds how many names?",
   "answer": "2",
   "why": "The folder 'x' does not contain a y, so it is searched, and finds y.txt inside it. Then y.py matches. That makes 2."
  },
  {
   "type": "mc",
   "q": "What is an index in a search engine?",
   "choices": [
    "A dictionary from words to the pages that contain them",
    "A list of every page's size",
    "A copy of every page"
   ],
   "answer": 0,
   "why": "It maps each word to the list of pages where it appears, so a search is a lookup."
  },
  {
   "type": "type",
   "q": "links = {'a': ['b'], 'b': ['a', 'c'], 'c': []}\nHow many pages link to 'a'?",
   "answer": "1",
   "why": "Only b links to a."
  },
  {
   "type": "mc",
   "q": "What is the main idea behind ranking by inbound links?",
   "choices": [
    "A page many other pages link to is probably more useful",
    "Short pages come first",
    "Pages with more words come first"
   ],
   "answer": 0,
   "why": "This is the idea behind PageRank: other pages' links are a vote."
  }
 ],
 "deepen": [
  {
   "id": "se_find",
   "title": "Find files",
   "source": "Original question",
   "desc": "A file system is a dictionary. Its keys are names. A value that is a dictionary is a folder, and any other value is a file. Return a list of the paths of every name that contains target, in sorted order at each level. A path is the folders' names joined with '/', so the file y.txt in folder x has path 'x/y.txt'. A folder whose own name contains target is included, and the search does not look inside it.",
   "starter": "def find_files(fs, target, prefix=''):\n    \"\"\">>> fs = {'docs': {'a.txt': 1, 'notes': {'a2.txt': 1}}, 'pics': {'cat.png': 1}, 'a.py': 1}\n    >>> find_files(fs, 'a')\n    ['a.py', 'docs/a.txt', 'docs/notes/a2.txt', 'pics/cat.png']\n    >>> find_files(fs, 'docs')\n    ['docs']\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def find_files(fs, target, prefix=''):\n    matches = []\n    for name in sorted(fs):\n        path = prefix + name\n        if target in name:\n            matches.append(path)\n        elif isinstance(fs[name], dict):\n            matches.extend(find_files(fs[name], target, path + '/'))\n    return matches",
   "tests": "fs = {'docs': {'a.txt': 1, 'notes': {'a2.txt': 1}}, 'pics': {'cat.png': 1}, 'a.py': 1}\nassert find_files(fs, 'a') == ['a.py', 'docs/a.txt', 'docs/notes/a2.txt', 'pics/cat.png']\nassert find_files(fs, 'docs') == ['docs']\nassert find_files(fs, 'zzz') == []\nassert find_files({}, 'a') == []\nassert find_files({'x': {'y.txt': 1}, 'y.py': 2}, 'y') == ['x/y.txt', 'y.py']",
   "hints": [
    "Loop over the sorted names. Build the path as prefix + name.",
    "If the name contains target, add the path. Otherwise, if the value is a dictionary, recurse.",
    "Pass path + '/' as the new prefix, and use extend to add what the recursive call returns."
   ],
   "explain": "This is the lecture's search function with a dictionary standing in for the disk. The elif is what keeps the search from going inside a matching folder."
  },
  {
   "id": "se_reach",
   "title": "Pages reachable",
   "source": "Original question",
   "desc": "links is a dictionary from each page's name to the list of pages it links to. Return a sorted list of every page you can reach by following links from start, including start itself. A page may be linked from several places, and links can form cycles, so make sure the function terminates.",
   "starter": "def reachable(links, start):\n    \"\"\">>> links = {'a': ['b', 'c'], 'b': ['a'], 'c': ['d'], 'd': [], 'e': ['a']}\n    >>> reachable(links, 'a')\n    ['a', 'b', 'c', 'd']\n    >>> reachable(links, 'd')\n    ['d']\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def reachable(links, start):\n    visited = []\n    def visit(page):\n        if page in visited:\n            return\n        visited.append(page)\n        for nxt in links.get(page, []):\n            visit(nxt)\n    visit(start)\n    return sorted(visited)",
   "tests": "links = {'a': ['b', 'c'], 'b': ['a'], 'c': ['d'], 'd': [], 'e': ['a']}\nassert reachable(links, 'a') == ['a', 'b', 'c', 'd']\nassert reachable(links, 'd') == ['d']\nassert reachable(links, 'e') == ['a', 'b', 'c', 'd', 'e']\nassert reachable({'x': ['x']}, 'x') == ['x']\nassert reachable({'p': ['q'], 'q': ['p']}, 'p') == ['p', 'q']",
   "hints": [
    "You need a list of pages already seen. A helper function inside can add to it.",
    "At the top of the helper, return if the page is already in the list. Otherwise add it, then visit each link.",
    "Use links.get(page, []) in case a page has no entry."
   ],
   "explain": "This is the crawler with the same visited list. The visited check comes first, so a cycle stops the second time round."
  },
  {
   "id": "se_index",
   "title": "Build an index",
   "source": "Original question",
   "desc": "pages is a dictionary from a page's name to its text. Return a dictionary that maps each word to the list of page names whose text contains it. Words are separated by spaces. A page appears at most once in a word's list, and pages are added in the order they appear in pages.",
   "starter": "def build_index(pages):\n    \"\"\">>> pages = {'p1': 'red blue red', 'p2': 'blue green'}\n    >>> index = build_index(pages)\n    >>> index['red']\n    ['p1']\n    >>> index['blue']\n    ['p1', 'p2']\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def build_index(pages):\n    index = {}\n    for name in pages:\n        for word in pages[name].split():\n            if word not in index:\n                index[word] = []\n            if name not in index[word]:\n                index[word].append(name)\n    return index",
   "tests": "pages = {'p1': 'red blue red', 'p2': 'blue green'}\nindex = build_index(pages)\nassert index['red'] == ['p1']\nassert index['blue'] == ['p1', 'p2']\nassert index['green'] == ['p2']\nassert 'yellow' not in index\nassert build_index({}) == {}\nassert build_index({'a': 'x x x'}) == {'x': ['a']}",
   "hints": [
    "Make an empty dictionary. Loop over page names, then over the words of each page's text (use .split()).",
    "If the word is not a key yet, start its list. If the page is not in the list yet, append it.",
    "The second check is what stops a repeated word adding a page twice."
   ],
   "explain": "This is the inside of the crawler: a dictionary from word to a list, filled without duplicates."
  },
  {
   "id": "se_rank",
   "title": "Count inbound links",
   "source": "Original question",
   "desc": "links is a dictionary from each page to the list of pages it links to (a page does not link to the same page twice). Return a dictionary that gives every page that appears as a key, and also any page that is only linked to, the number of pages that link to it. A page nobody links to has the count 0.",
   "starter": "def inbound(links):\n    \"\"\">>> inbound({'a': ['b', 'c'], 'b': ['c'], 'c': []})\n    {'a': 0, 'b': 1, 'c': 2}\n    \"\"\"\n    \"*** YOUR CODE HERE ***\"\n",
   "solution": "def inbound(links):\n    counts = {}\n    for page in links:\n        if page not in counts:\n            counts[page] = 0\n        for link in links[page]:\n            counts[link] = counts.get(link, 0) + 1\n    return counts",
   "tests": "assert inbound({'a': ['b', 'c'], 'b': ['c'], 'c': []}) == {'a': 0, 'b': 1, 'c': 2}\nassert inbound({}) == {}\nassert inbound({'a': ['z']}) == {'a': 0, 'z': 1}\nassert inbound({'a': ['b'], 'b': ['a']}) == {'a': 1, 'b': 1}",
   "hints": [
    "Every key should appear in the result, even with 0.",
    "Use counts.get(link, 0) + 1 to add one for each link.",
    "A page can get a link before it is reached as a key, so do not overwrite its count with 0 later."
   ],
   "explain": "The slide's loop, with one extra detail: a page that only appears as a link target still needs a count."
  }
 ]
};
