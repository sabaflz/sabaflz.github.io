/* CS 70 Quiz 11 guide. Reference reader + interactive self-test. Vanilla JS. */
(function () {
  "use strict";
  var D = window.CS70;
  if (!D) return;

  var NS = "cs70_q11_";   // storage namespace, distinct from the other guides
  var store = {
    getJSON: function (k, d) { try { var v = localStorage.getItem(NS + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    setJSON: function (k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} },
    get: function (k, d) { try { var v = localStorage.getItem(NS + k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(NS + k, v); } catch (e) {} }
  };

  var content = document.getElementById("content");
  var topicNav = document.getElementById("topicNav");
  var sidebar = document.getElementById("sidebar");

  // Which course note each topic comes from (Fall 2026 numbering, eecs70.org)
  var NOTE_SOURCE = {
    "markov": "Note 23", "chebyshev": "Note 23", "lln": "Note 23",
    "continuous": "Note 24", "normal": "Note 25", "clt": "Note 25"
  };
  function noteShort(id) { var s = NOTE_SOURCE[id]; return s ? s.replace(/Notes?\s/, "N") : ""; }

  // progress: { topicId: {best: n, total: m} }
  var progress = store.getJSON("progress", {});

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function norm(s) { return String(s).toLowerCase().replace(/\s+/g, "").replace(/[*·]/g, ""); }

  // ---- voiceover: turn note HTML (full of math symbols) into speakable English ----
  function speakify(html) {
    var s = String(html).replace(/<[^>]+>/g, " ");
    var subs = [
      [/∀/g, " for all "], [/∃/g, " there exists "], [/⟺|⇔/g, " if and only if "],
      [/⟹|⇒|=>/g, " implies "], [/≡/g, " is equivalent to "], [/≠/g, " not equal to "],
      [/≤/g, " at most "], [/≥/g, " at least "], [/∧/g, " and "], [/∨/g, " or "],
      [/¬/g, " not "], [/∈/g, " in "], [/∏/g, " the product of "], [/Σ/g, " the sum of "],
      [/√/g, " square root of "], [/≈/g, " approximately "], [/⁻¹/g, " inverse "],
      [/Δ/g, " delta "], [/·|×/g, " times "], [/≢/g, " is not equivalent to "],
      [/²/g, " squared "], [/³/g, " cubed "], [/ⁿ/g, " to the n "], [/ᵉ/g, " to the e "],
      [/ᵢ/g, " i "], [/ⱼ/g, " j "], [/ₖ/g, " k "], [/GF\(/g, " the field G F of "],
      [/K₅/g, " K five "], [/K₃,₃/g, " K three three "], [/\bKₙ\b/g, " K n "]
    ];
    subs.forEach(function (m) { s = s.replace(m[0], m[1]); });
    s = s.replace(/&amp;/g, " and ").replace(/&lt;/g, " less than ").replace(/&gt;/g, " greater than ").replace(/&quot;/g, '"');
    return s.replace(/\s+/g, " ").trim();
  }

  var speech = {
    on: false, btn: null,
    supported: function () { return ("speechSynthesis" in window) && ("SpeechSynthesisUtterance" in window); },
    setLabel: function () { if (this.btn) this.btn.textContent = this.on ? "■ Stop" : "▶ Listen"; },
    stop: function () { try { window.speechSynthesis.cancel(); } catch (e) {} this.on = false; this.setLabel(); },
    toggle: function (text, btn) {
      if (this.on && this.btn === btn) { this.stop(); return; }
      this.stop();
      this.btn = btn;
      if (!this.supported()) { btn.textContent = "Audio N/A"; btn.disabled = true; return; }
      var u = new SpeechSynthesisUtterance(text);
      u.rate = 1; u.lang = "en-US";
      var self = this;
      u.onend = function () { self.on = false; self.setLabel(); };
      u.onerror = function () { self.on = false; self.setLabel(); };
      this.on = true; this.setLabel();
      try { window.speechSynthesis.speak(u); } catch (e) { this.on = false; this.setLabel(); }
    }
  };

  // ---- countdown ----
  (function () {
    try {
      var days = Math.ceil((new Date(D.meta.examDate) - new Date()) / 86400000);
      var el = document.getElementById("cd");
      if (el) el.textContent = days > 1 ? ("T minus " + days + " days") : (days === 1 ? "Tomorrow" : (days === 0 ? "Today" : "Exam passed"));
    } catch (e) {}
    var nl = document.getElementById("notesLink");
    if (nl) nl.href = D.meta.notesUrl;
  })();

  // ---- sidebar nav ----
  function topicDone(t) {
    if (store.getJSON("manualPass", {})[t.id]) return true;
    var p = progress[t.id];
    return p && p.total > 0 && p.best === p.total;
  }
  function buildNav() {
    topicNav.innerHTML = "";
    D.topics.forEach(function (t) {
      var a = document.createElement("a");
      a.className = "tnav" + (t.passed ? " is-passed" : "");
      a.href = "#" + t.id;
      a.dataset.id = t.id;
      var dotCls = "dot" + (t.passed ? " passed" : (topicDone(t) ? " done" : ""));
      var sn = noteShort(t.id);
      a.innerHTML = '<span class="' + dotCls + '"></span>' +
        '<span class="tlabel">' + esc(t.name) + '</span>' +
        (sn ? '<span class="tbadge note">' + esc(sn) + '</span>' : '');
      topicNav.appendChild(a);
    });
    updateSummary();
  }
  function updateSummary() {
    var n = D.topics.filter(function (t) { return !t.passed && topicDone(t); }).length;
    var tot = D.topics.filter(function (t) { return !t.passed; }).length;
    document.getElementById("passedCount").textContent = n + " / " + tot;
    // refresh dots
    document.querySelectorAll(".tnav").forEach(function (a) {
      var t = D.topics.find(function (x) { return x.id === a.dataset.id; });
      if (!t || t.passed) return;
      var dot = a.querySelector(".dot");
      dot.className = "dot" + (topicDone(t) ? " done" : "");
    });
  }

  // ---- render a topic ----
  function renderTopic(t) {
    var h = "";
    var src = NOTE_SOURCE[t.id];
    h += '<div class="topic-head"><h1>' + esc(t.name) + "</h1>";
    if (src) h += '<a class="pill note" href="' + esc(D.meta.notesUrl) + '" target="_blank" rel="noopener">📖 ' + esc(src) + "</a>";
    if (t.passed) h += '<span class="pill passed">already passed</span>';
    else {
      h += '<span class="pill' + (t.allOrNothing ? ' aon' : '') + '">' + esc(t.threshold) + "</span>";
      var mp = store.getJSON("manualPass", {})[t.id];
      h += '<button class="mark-btn' + (mp ? " on" : "") + '" id="markPass">' +
        (mp ? "✓ Marked passed" : "Mark passed") + "</button>";
    }
    h += "</div>";
    h += '<p class="topic-sub">' + (t.passed
      ? "Already solid. Reference only, no need to re-attempt it."
      : "Read the notes, drill the worked examples, then take the self-test at the bottom.") + "</p>";

    // guided lesson launcher
    if (t.learn && t.learn.length) {
      var ldone = store.getJSON("learnDone", {})[t.id];
      h += '<button class="learn-launch" id="learnLaunch"><span class="ll-ic">◉</span>' +
        '<span class="ll-txt"><b>Guided lesson' + (ldone ? ' ✓' : '') + '</b>' +
        '<small>Learn it one step at a time, with a quick check at each stage before you move on</small></span>' +
        '<span class="ll-go">Start →</span></button>';
    }

    // notes
    if (t.note && t.note.length) {
      h += '<h2 class="sec">Notes ' + (src ? '<span class="sec-src">from ' + esc(src) + '</span>' : '') +
        '</h2><div class="note-cols">';
      t.note.forEach(function (s) {
        h += '<div class="note-block"><h3>' + esc(s.h) + "</h3><p>" + s.body + "</p></div>";
      });
      h += "</div>";
    }
    // formulas
    if (t.formulas && t.formulas.length) {
      h += '<h2 class="sec">Formulas</h2><div class="formula-grid">';
      t.formulas.forEach(function (f) {
        h += '<div class="fml"><span class="k">' + esc(f.k) + '</span><span class="v">' + esc(f.v) + "</span></div>";
      });
      h += "</div>";
    }
    // worked
    if (t.worked && t.worked.length) {
      h += '<h2 class="sec">Worked examples</h2>';
      t.worked.forEach(function (w) {
        h += '<div class="worked"><span class="wtag">' + esc(w.tag) + '</span>' +
          '<p class="wq">' + esc(w.q) + '</p><p class="wa">' + w.a + "</p></div>";
      });
    }
    // practice problems (original, this guide's own)
    var prac = (window.CS70.practice || {})[t.id];
    if (prac && prac.length) {
      h += '<h2 class="sec">Practice problems</h2>';
      h += '<p class="sub" style="margin:-6px 0 10px">Original problems in exam style. Try each on paper, then reveal the solution.</p>';
      prac.forEach(function (pr, pi) {
        h += '<div class="prac"><p class="prac-q">' + esc(pr.q) + '</p>' +
          '<button class="prac-btn" type="button" data-pi="' + pi + '">Show solution</button>' +
          '<div class="prac-sol" hidden>' + esc(pr.sol) + '</div></div>';
      });
    }
    // videos
    if (t.videos && t.videos.length) {
      h += '<h2 class="sec">Watch</h2><div class="vid-list">';
      t.videos.forEach(function (v) {
        h += '<a class="vid" href="' + esc(v.url) + '" target="_blank" rel="noopener">' +
          '<span class="vplay" aria-hidden="true">▶</span>' +
          '<span class="vmeta"><span class="vt">' + esc(v.t) + '</span>' +
          '<span class="vsub">' + esc(v.by) + ' · ' + esc(v.note) + '</span></span>' +
          '<span class="vgo">↗</span></a>';
      });
      h += "</div>";
    }
    // quiz
    if (t.quiz && t.quiz.length) {
      h += '<h2 class="sec">Self-test</h2><div id="quizMount"></div>';
    }
    h += '<footer class="inner-foot">CS 70 ' + esc(D.meta.term) + ' · ' + esc(D.meta.staff) +
      ' · built from Notes 23, 24, and 25 · progress saves in this browser</footer>';
    content.innerHTML = h;
    if (t.quiz && t.quiz.length) mountQuiz(t);
    content.querySelectorAll(".prac-btn").forEach(function (bn) {
      bn.onclick = function () {
        var sol = bn.nextElementSibling, show = sol.hidden;
        sol.hidden = !show;
        bn.textContent = show ? "Hide solution" : "Show solution";
      };
    });
    addSectionAudio();
    var ll = document.getElementById("learnLaunch");
    if (ll) ll.onclick = function () { startLearn(t); };
    var mpb = document.getElementById("markPass");
    if (mpb) mpb.onclick = function () {
      var m = store.getJSON("manualPass", {});
      m[t.id] = !m[t.id];
      store.setJSON("manualPass", m);
      updateSummary();
      renderTopic(t);
    };
    content.scrollIntoView ? window.scrollTo(0, 0) : null;
  }

  // ---- per-section audio: add a Listen button to every section heading ----
  function addSectionAudio() {
    content.querySelectorAll("h2.sec").forEach(function (hh) {
      if (/self-test/i.test(hh.textContent)) return;        // quiz isn't read aloud
      if (hh.querySelector(".listen-btn")) return;
      var btn = document.createElement("button");
      btn.className = "listen-btn sec-listen";
      btn.type = "button";
      btn.textContent = "▶ Listen";
      hh.appendChild(btn);
      btn.onclick = function () {
        var parts = [], node = hh.nextElementSibling;
        while (node && !(node.tagName === "H2" && node.classList.contains("sec"))) {
          var clone = node.cloneNode(true);
          clone.querySelectorAll(".prac-sol[hidden],.listen-btn,button").forEach(function (x) { x.remove(); });
          parts.push(clone.textContent);
          node = node.nextElementSibling;
        }
        var head = hh.textContent.replace(/▶ Listen|■ Stop/g, "");
        speech.toggle(speakify(head + ". " + parts.join(". ")), btn);
      };
    });
  }

  // ---- Practice queue: a short, ordered plan of what to work ----
  function renderQueue() {
    var q = window.CS70.queue || [];
    var done = store.getJSON("queueDone", {});
    var pdf = "https://www.eecs70.org/assets/pdf/";
    var site = "https://www.eecs70.org/";
    function item(key, url, label, sol) {
      var isDone = !!done[key];
      var ext = url.charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"';
      return '<div class="q-item' + (isDone ? " done" : "") + '" data-key="' + key + '">' +
        '<input type="checkbox"' + (isDone ? " checked" : "") + '>' +
        '<span class="q-main"><a href="' + esc(url) + '"' + ext + ">" + esc(label) + "</a>" +
        (sol ? ' <a class="q-sol" href="' + esc(sol) + '" target="_blank" rel="noopener">solution ↗</a>' : "") +
        "</span></div>";
    }
    var h = '<div class="topic-head"><h1>Practice queue</h1></div>';
    h += '<p class="topic-sub">A short, ordered plan for the days before Friday. Work top to bottom and tick items off as you go, it saves in your browser. Problem sets first, then this guide’s own problems, and read the notes whenever a topic feels shaky.</p>';

    h += '<h2 class="sec">Problem sets for these topics</h2>';
    h += '<p class="sub" style="margin:-6px 0 10px">The homework and discussions covering concentration, continuous distributions, and the CLT.</p><div class="q-list">';
    h += item("hw12", pdf + "hw12.pdf", "Homework 12", pdf + "hw12-sol.pdf");
    h += item("hw13", pdf + "hw13.pdf", "Homework 13", pdf + "hw13-sol.pdf");
    h += item("dis11", pdf + "dis11.pdf", "Discussion 11", pdf + "dis11-sol.pdf");
    h += item("dis12", pdf + "dis12.pdf", "Discussion 12", pdf + "dis12-sol.pdf");
    h += "</div>";

    h += '<h2 class="sec">This guide’s practice problems</h2>';
    h += '<p class="sub" style="margin:-6px 0 10px">My own problems on each topic page. Try on paper, then reveal.</p><div class="q-list">';
    q.forEach(function (t) {
      h += item("prac:" + t.id, "#" + t.id, t.name + " · practice problems", null);
    });
    h += "</div>";

    h += '<h2 class="sec">Reread the source notes</h2>';
    h += '<p class="sub" style="margin:-6px 0 10px">Open these only where a self-test exposed a gap. Reading cover to cover is slower than fixing the specific thing you missed.</p><div class="q-list">';
    h += item("n23", site, "Note 23 · Concentration Inequalities & LLN", null);
    h += item("n24", site, "Note 24 · Continuous Probability", null);
    h += item("n25", site, "Note 25 · Gaussian Distribution & CLT", null);
    h += "</div>";

    h += '<div class="trap"><b>Use solutions to check, not to read first.</b> The struggle before you look is where the learning happens. Homework and discussion links go to the official PDFs at eecs70.org.</div>';
    content.innerHTML = h;
    content.querySelectorAll(".q-item").forEach(function (it) {
      var box = it.querySelector("input"), key = it.dataset.key;
      box.addEventListener("change", function () {
        var d = store.getJSON("queueDone", {});
        if (box.checked) d[key] = true; else delete d[key];
        store.setJSON("queueDone", d);
        it.classList.toggle("done", box.checked);
      });
    });
    addSectionAudio();
    window.scrollTo(0, 0);
  }

  // ---- Course materials (links to the official site, not copies) ----
  function renderExams() {
    var h = '<div class="topic-head"><h1>Course materials</h1></div>';
    h += '<p class="topic-sub">Where the quiz content lives, on the course’s own site. Read the notes for the theory and work the problem sets for reps. Open everything at eecs70.org.</p>';
    h += '<h2 class="sec">Source notes</h2><div class="exam-list">';
    (window.CS70.exams || []).forEach(function (e) {
      h += '<div class="exam-row"><span class="exam-sem">' + esc(e.sem) + '</span>' +
        '<span class="exam-links"><a href="' + esc(e.exam) + '" target="_blank" rel="noopener">Read ↗</a></span></div>';
    });
    h += '</div><h2 class="sec">Course resources</h2><div class="exam-list">';
    (window.CS70.resourceLinks || []).forEach(function (r) {
      h += '<div class="exam-row"><span class="exam-sem">' + esc(r.label) + '</span>' +
        '<span class="exam-links"><a href="' + esc(r.url) + '" target="_blank" rel="noopener">Open ↗</a></span></div>';
    });
    h += '</div>';
    h += '<div class="trap"><b>Notes for theory, problem sets for reps.</b> The self-tests and practice problems in this guide are written to drill the same ideas, so work those directly and use the official PDFs to go deeper.</div>';
    content.innerHTML = h;
    addSectionAudio();
    window.scrollTo(0, 0);
  }

  // ---- Guided lesson: teach a step, check it, require correct to advance ----
  function startLearn(t) {
    speech.stop();
    var steps = t.learn, i = 0;

    function render() {
      var step = steps[i];
      var html = '<div class="learn-head">' +
        '<button class="qn-btn" id="learnBack">← Back to ' + esc(t.name) + '</button>' +
        '<span class="learn-prog">Step ' + (i + 1) + " of " + steps.length + "</span></div>";
      html += '<div class="learn-card"><div class="learn-teach">' + step.teach +
        ' <button class="listen-btn sm" id="learnListen">▶ Listen</button></div>';
      if (step.check) html += '<div class="learn-check" id="learnCheck"></div>';
      else html += '<div class="quiz-nav"><span></span>' +
        (i < steps.length - 1 ? '<button class="qn-btn primary" id="learnNext">Continue →</button>'
          : '<button class="qn-btn primary" id="learnDone">Finish lesson</button>') + "</div>";
      html += "</div>";
      content.innerHTML = html;
      wireCommon();
      if (step.check) renderCheck(step.check);
      window.scrollTo(0, 0);
    }

    function wireCommon() {
      document.getElementById("learnBack").onclick = function () { speech.stop(); renderTopic(t); };
      var nx = document.getElementById("learnNext"); if (nx) nx.onclick = function () { speech.stop(); i++; render(); };
      var dn = document.getElementById("learnDone"); if (dn) dn.onclick = finish;
      var ls = document.getElementById("learnListen");
      if (ls) ls.onclick = function () { speech.toggle(speakify(steps[i].teach), ls); };
    }

    function renderCheck(c) {
      var mount = document.getElementById("learnCheck");
      var html = '<p class="qprompt">' + esc(c.q) + "</p>";
      if (c.type === "sa") {
        html += '<div class="sa-row"><input class="sa-input" id="lsa" placeholder="type your answer">' +
          '<button class="sa-check" id="lsaBtn">Check</button></div>';
      } else {
        html += '<div class="choices">';
        c.choices.forEach(function (ch, ci) {
          html += '<button class="choice" data-ci="' + ci + '"><span class="ck">' +
            String.fromCharCode(65 + ci) + '</span><span>' + esc(ch) + "</span></button>";
        });
        html += "</div>";
      }
      html += '<div class="feedback" id="lfb"></div><div class="quiz-nav"><span></span><span id="lcont"></span></div>';
      mount.innerHTML = html;

      function pass() {
        var fb = document.getElementById("lfb");
        fb.className = "feedback show ok";
        fb.innerHTML = '<span class="verdict">Correct.</span>' + esc(c.why || "");
        document.getElementById("lcont").innerHTML = (i < steps.length - 1)
          ? '<button class="qn-btn primary" id="lnext2">Continue →</button>'
          : '<button class="qn-btn primary" id="ldone2">Finish lesson</button>';
        var n2 = document.getElementById("lnext2"); if (n2) n2.onclick = function () { speech.stop(); i++; render(); };
        var d2 = document.getElementById("ldone2"); if (d2) d2.onclick = finish;
      }
      function fail() {
        var fb = document.getElementById("lfb");
        fb.className = "feedback show no";
        fb.innerHTML = '<span class="verdict">Not quite.</span>Give it another look, then try again.';
      }
      if (c.type === "sa") {
        var inp = document.getElementById("lsa"), b = document.getElementById("lsaBtn");
        function sub() {
          var g = inp.value.trim(); if (!g) return;
          var ok = (c.accept || []).some(function (x) { return norm(x) === norm(g); });
          if (ok) { inp.disabled = true; b.disabled = true; pass(); } else fail();
        }
        b.onclick = sub; inp.onkeydown = function (e) { if (e.key === "Enter") sub(); };
      } else {
        mount.querySelectorAll(".choice").forEach(function (bn) {
          bn.onclick = function () {
            var ci = +bn.dataset.ci;
            if (ci === c.answer) {
              mount.querySelectorAll(".choice").forEach(function (x) {
                x.disabled = true; if (+x.dataset.ci === c.answer) x.classList.add("correct");
              });
              pass();
            } else { bn.classList.add("wrong"); fail(); }
          };
        });
      }
    }

    function finish() {
      speech.stop();
      var ld = store.getJSON("learnDone", {}); ld[t.id] = true; store.setJSON("learnDone", ld);
      content.innerHTML = '<div class="learn-card learn-finish"><div class="big">✓</div>' +
        '<h2 style="margin:0 0 6px">Lesson complete</h2>' +
        '<p class="topic-sub" style="margin:0 0 18px">You worked through ' + esc(t.name) +
        ' step by step. Now lock it in with the self-test.</p>' +
        '<div class="quiz-nav" style="justify-content:center;gap:10px">' +
        '<button class="qn-btn" id="lagain">Review lesson again</button>' +
        '<button class="qn-btn primary" id="toTopic">Back to topic &amp; self-test</button></div></div>';
      document.getElementById("lagain").onclick = function () { i = 0; render(); };
      document.getElementById("toTopic").onclick = function () { renderTopic(t); };
      updateSummary();
    }

    render();
  }

  // ---- quiz engine ----
  function mountQuiz(t) {
    var mount = document.getElementById("quizMount");
    var i = 0, correct = 0, answered = {};
    var qs = t.quiz;

    function render() {
      var q = qs[i];
      var html = '<div class="quiz-wrap">';
      html += '<div class="quiz-top"><span class="q-counter">Question ' + (i + 1) + ' of ' + qs.length + '</span>' +
        '<span class="qscore">Score <b>' + correct + "</b> / " + qs.length + "</span></div>";
      html += '<p class="qprompt">' + esc(q.q) + "</p>";

      var a = answered[i];
      if (q.type === "sa") {
        html += '<div class="sa-row"><input class="sa-input" id="saIn" placeholder="type your answer" ' +
          (a ? 'disabled value="' + esc(a.given) + '"' : '') + '>' +
          (a ? '' : '<button class="sa-check" id="saBtn">Check</button>') + "</div>";
      } else {
        html += '<div class="choices">';
        q.choices.forEach(function (c, ci) {
          var cls = "choice";
          if (a) {
            if (ci === q.answer) cls += " correct";
            else if (ci === a.given) cls += " wrong";
            else cls += " dim";
          }
          html += '<button class="' + cls + '" data-ci="' + ci + '"' + (a ? " disabled" : "") + '>' +
            '<span class="ck">' + String.fromCharCode(65 + ci) + '</span><span>' + esc(c) + "</span></button>";
        });
        html += "</div>";
      }

      html += '<div class="feedback' + (a ? " show " + (a.ok ? "ok" : "no") : "") + '" id="fb">';
      if (a) {
        html += '<span class="verdict">' + (a.ok ? "Correct." : "Not quite.") + "</span>" + esc(q.why || "");
        if (!a.ok && q.answer && q.type === "sa") html += '<span class="ans">Answer: ' + esc(q.answer) + "</span>";
      }
      html += "</div>";

      html += '<div class="quiz-nav">' +
        '<button class="qn-btn" id="prevBtn"' + (i === 0 ? " disabled" : "") + '>← Prev</button>';
      if (i < qs.length - 1) html += '<button class="qn-btn primary" id="nextBtn">Next →</button>';
      else html += '<button class="qn-btn primary" id="doneBtn">See result</button>';
      html += "</div></div>";

      mount.innerHTML = html;
      wire(q);
    }

    function wire(q) {
      var prev = document.getElementById("prevBtn");
      if (prev) prev.onclick = function () { if (i > 0) { i--; render(); } };
      var next = document.getElementById("nextBtn");
      if (next) next.onclick = function () { if (i < qs.length - 1) { i++; render(); } };
      var done = document.getElementById("doneBtn");
      if (done) done.onclick = finish;

      if (answered[i]) return; // already locked

      if (q.type === "sa") {
        var btn = document.getElementById("saBtn"), inp = document.getElementById("saIn");
        function submit() {
          var given = inp.value.trim();
          if (!given) return;
          var ok = (q.accept || []).some(function (x) { return norm(x) === norm(given); });
          answered[i] = { given: given, ok: ok };
          if (ok) correct++;
          saveBest();
          render();
        }
        if (btn) btn.onclick = submit;
        if (inp) inp.onkeydown = function (e) { if (e.key === "Enter") submit(); };
        if (inp) inp.focus();
      } else {
        mount.querySelectorAll(".choice").forEach(function (b) {
          b.onclick = function () {
            var ci = +b.dataset.ci;
            var ok = ci === q.answer;
            answered[i] = { given: ci, ok: ok };
            if (ok) correct++;
            saveBest();
            render();
          };
        });
      }
    }

    function saveBest() {
      var ansCount = Object.keys(answered).length;
      if (ansCount === qs.length) {
        var prevBest = (progress[t.id] && progress[t.id].best) || 0;
        progress[t.id] = { best: Math.max(prevBest, correct), total: qs.length };
        store.setJSON("progress", progress);
        updateSummary();
      }
    }

    function finish() {
      saveBest();
      var pct = Math.round((correct / qs.length) * 100);
      var passLine = t.allOrNothing
        ? (correct === qs.length ? "Clean sweep. This all-or-nothing topic is ready." : "This topic needs every question right. Review the misses and run it again.")
        : (correct >= Math.ceil(qs.length * 0.7) ? "Solid. You'd likely pass this topic." : "Shaky. Re-read the notes and retry.");
      mount.innerHTML = '<div class="quiz-wrap"><div class="quiz-done">' +
        '<div class="big">' + correct + " / " + qs.length + "</div>" +
        '<p class="msg">' + esc(passLine) + "</p>" +
        '<button class="qn-btn primary" id="retry">Retry quiz</button></div></div>';
      document.getElementById("retry").onclick = function () {
        i = 0; correct = 0; answered = {}; render();
      };
    }

    render();
  }

  // ---- special views ----
  function renderSynthesis() {
    var h = '<div class="topic-head"><h1>Synthesis questions</h1>' +
      '<span class="pill">braids topics together</span></div>';
    h += '<p class="topic-sub">The quiz-style questions where several ideas meet in one problem. Name the moves before you compute, and always show the reasoning chain.</p>';
    h += '<p class="sec-src" style="margin:0 0 8px">Draws on: Markov, Chebyshev, the Law of Large Numbers, continuous distributions, the Normal, and the CLT (Notes 23, 24, and 25)</p>';
    D.synthesis.forEach(function (s) {
      h += '<div class="worked"><span class="wtag">' + esc(s.tag) + '</span>' +
        '<p class="wq">' + esc(s.q) + '</p><p class="wa">' + s.a + "</p></div>";
      h += '<div class="trap"><b>Takeaway:</b> ' + esc(s.lesson) + "</div>";
    });
    content.innerHTML = h;
    addSectionAudio();
    window.scrollTo(0, 0);
  }

  function renderCheat() {
    var h = '<div class="topic-head"><h1>Complete cheat sheet</h1></div>';
    h += '<p class="topic-sub">Every formula for Quiz 11, plus how to actually run it. Recipes first for the methods people blank on under time, then a quick-reference grid, then how to handle a question that mixes topics.</p>';
    var groups = [
      ["Markov · N23", [
        "ℙ[X ≥ c] ≤ E[X]/c  (X ≥ 0, c > 0)",
        "ℙ[X ≥ k·E[X]] ≤ 1/k",
        "needs X nonnegative; uses the mean only"
      ]],
      ["Chebyshev · N23", [
        "ℙ[|X − μ| ≥ c] ≤ Var(X)/c²",
        "ℙ[|X − μ| ≥ kσ] ≤ 1/k²",
        "within kσ: at least 1 − 1/k² of the mass"
      ]],
      ["Law of Large Numbers · N23", [
        "Aₙ = (X₁ + ⋯ + Xₙ)/n, Var(Aₙ) = σ²/n",
        "ℙ[|Aₙ − μ| ≥ ε] ≤ σ²/(nε²) → 0",
        "coin sample size: n ≥ 1/(4ε²δ)"
      ]],
      ["Continuous RVs · N24", [
        "f ≥ 0, ∫ f = 1; ℙ[a≤X≤b] = ∫ₐᵇ f; ℙ[X=a]=0",
        "E = ∫ x f dx; Var = E[X²] − μ²",
        "Uniform[0,ℓ]: ℓ/2, ℓ²/12",
        "Exp(λ): 1/λ, 1/λ², ℙ[X>t] = e^(−λt)"
      ]],
      ["Normal · N25", [
        "X ~ N(μ, σ²): E = μ, Var = σ²",
        "Z = (X − μ)/σ ~ N(0, 1)",
        "68 / 95 / 99.7 within 1 / 2 / 3 σ",
        "sum of independent normals is normal"
      ]],
      ["Central Limit Theorem · N25", [
        "(Sₙ − nμ)/(σ√n) → N(0, 1)",
        "Sₙ ≈ N(nμ, nσ²)",
        "Aₙ ≈ N(μ, σ²/n)"
      ]]
    ];
    var recipes = [
      { name: "Bound with Markov", note: "N23", use: "You know only the mean, and X is nonnegative.",
        steps: ["Check X ≥ 0.", "ℙ[X ≥ c] ≤ E[X]/c.", "For a multiple of the mean, ℙ[X ≥ k·E[X]] ≤ 1/k.", "Expect it to be loose; if you also have the variance, use Chebyshev."],
        ex: "E[X] = 5: ℙ[X ≥ 20] ≤ 1/4." },
      { name: "Bound with Chebyshev", note: "N23", use: "You know the mean and the variance. Much tighter than Markov.",
        steps: ["Get μ and Var(X).", "ℙ[|X − μ| ≥ c] ≤ Var(X)/c².", "In k-sigma units it is 1/k², and at least 1 − 1/k² is within kσ.", "It bounds both tails at once, no sign requirement."],
        ex: "μ = 10, Var = 4: ℙ[|X − 10| ≥ 6] ≤ 1/9." },
      { name: "Size a sample (LLN)", note: "N23", use: "“How many samples to estimate a mean within ε?”",
        steps: ["The sample average has variance σ²/n.", "Chebyshev: ℙ[|Aₙ − μ| ≥ ε] ≤ σ²/(nε²).", "Set that ≤ δ and solve for n.", "For a coin bias, σ² ≤ 1/4, so n ≥ 1/(4ε²δ)."],
        ex: "ε = 0.1, δ = 0.05: n ≥ 500." },
      { name: "Work a continuous RV", note: "N24", use: "A variable given by a density f(x).",
        steps: ["Probabilities are areas: ℙ[a ≤ X ≤ b] = ∫ₐᵇ f(x) dx, and ℙ[X = a] = 0.", "E[X] = ∫ x f(x) dx, Var = ∫ x² f(x) dx − μ².", "Know Uniform[0, ℓ] (ℓ/2, ℓ²/12) and Exp(λ) (1/λ, 1/λ²).", "For an exponential wait, ℙ[X > t] = e^(−λt)."],
        ex: "Uniform[0, 10]: ℙ[3 ≤ X ≤ 7] = 0.4." },
      { name: "Compute a normal probability", note: "N25", use: "A bound on a normal variable.",
        steps: ["Standardize: z = (a − μ)/σ.", "ℙ[X ≤ a] = ℙ[Z ≤ z].", "Read the landmark (68 / 95 / 99.7) or a z-table.", "Sums of independent normals: add means, add variances."],
        ex: "N(100, 15²): ℙ[X ≤ 115] = ℙ[Z ≤ 1] ≈ 0.84." },
      { name: "Apply the CLT", note: "N25", use: "A sum or average of many i.i.d. variables.",
        steps: ["For large n, the sum Sₙ ≈ N(nμ, nσ²).", "The average Aₙ ≈ N(μ, σ²/n).", "Then standardize and read it like any normal.", "Needs i.i.d. with a finite mean and variance."],
        ex: "100 dice: S ≈ N(350, 2916.7)." }
    ];
    h += '<h2 class="sec">How to use each method</h2>';
    h += '<p class="sub" style="margin:-6px 0 12px">The formula plus the steps to run it under time, the ones that are easy to blank on.</p>';
    recipes.forEach(function (r) {
      h += '<div class="recipe"><div class="recipe-head"><span class="recipe-name">' + esc(r.name) + '</span><span class="recipe-note">' + esc(r.note) + "</span></div>";
      if (r.use) h += '<p class="recipe-use">' + esc(r.use) + "</p>";
      h += '<ol class="recipe-steps">';
      r.steps.forEach(function (s) { h += "<li>" + esc(s) + "</li>"; });
      h += "</ol>";
      if (r.ex) h += '<div class="recipe-ex"><b>e.g.</b> ' + esc(r.ex) + "</div>";
      h += "</div>";
    });
    h += '<h2 class="sec">Quick reference</h2>';
    h += '<div class="note-cols">';
    groups.forEach(function (g) {
      h += '<div class="note-block"><h3>' + esc(g[0]) + "</h3><ul style='margin:4px 0 0;padding-left:18px'>";
      g[1].forEach(function (li) { h += "<li style='font-size:13.5px;margin:3px 0'>" + esc(li) + "</li>"; });
      h += "</ul></div>";
    });
    h += "</div>";

    h += '<h2 class="sec">When topics mix</h2>';
    h += '<p class="sub" style="margin:-6px 0 12px">The questions that braid two or three ideas into one problem. These are the bridges and the attack plan.</p>';
    h += '<div class="note-block"><h3>The bridges (what connects to what)</h3><ul style="margin:4px 0 0;padding-left:18px;font-size:14px">' +
      '<li><b>Chebyshev is Markov applied to (X − μ)²</b>, which is why it uses the variance and beats the mean-only bound.</li>' +
      '<li><b>The LLN is Chebyshev on the average</b>, whose variance σ²/n shrinks to 0.</li>' +
      '<li><b>The CLT upgrades the LLN:</b> it names the shape of the fluctuations (normal), not just where the average lands.</li>' +
      '<li><b>A normal question and a CLT question</b> are solved the same way: standardize to Z.</li></ul></div>';
    h += '<div class="note-block"><h3>Attack plan</h3><ol style="margin:4px 0 0;padding-left:20px;font-size:14px">' +
      '<li><b>Only the mean?</b> Markov. <b>Mean and variance?</b> Chebyshev, it is tighter.</li>' +
      '<li><b>“How many samples?”</b> is Chebyshev on the average, variance σ²/n. Set the bound ≤ δ and solve.</li>' +
      '<li><b>Continuous probabilities are areas;</b> a single point has probability 0.</li>' +
      '<li><b>Normal question?</b> Standardize z = (value − μ)/σ, then read 68 / 95 / 99.7.</li>' +
      '<li><b>Sum or average of many i.i.d.?</b> CLT: Sₙ ≈ N(nμ, nσ²).</li>' +
      '<li><b>Independent normals add:</b> means add, variances add (coefficients squared).</li></ol></div>';
    h += '<div class="note-block"><h3>Common combinations</h3><ul style="margin:4px 0 0;padding-left:18px;font-size:14px">' +
      '<li><b>Sample size:</b> Chebyshev plus Var(average) = σ²/n.</li>' +
      '<li><b>Tail of a big sum:</b> CLT to N(nμ, nσ²), then standardize.</li>' +
      '<li><b>Exponential wait:</b> ℙ[X > t] = e^(−λt), the continuous geometric.</li>' +
      '<li><b>Bound without a shape:</b> Chebyshev works for any distribution with a variance.</li></ul></div>';

    h += '<div class="trap"><b>One page, the whole quiz.</b> Put the two inequalities, the sample-size formula n ≥ 1/(4ε²δ), the Uniform and Exponential facts, the standardize step z = (x − μ)/σ with 68/95/99.7, and Sₙ ≈ N(nμ, nσ²) on your sheet.</div>';
    content.innerHTML = h;
    addSectionAudio();
    window.scrollTo(0, 0);
  }

  function renderPlan() {
    var h = '<div class="topic-head"><h1>Study plan &amp; quiz strategy</h1></div>';
    h += '<p class="topic-sub">The last quiz, and the biggest: six topics across Notes 23, 24, and 25. They chain together, Markov leads to Chebyshev leads to the Law of Large Numbers, and continuous variables lead to the Normal and the CLT. Learn them in order and each one sets up the next. Five days is enough if you start now.</p>';
    h += '<h2 class="sec">In-quiz strategy</h2><ol>' +
      '<li><b>Pick the bound.</b> Only the mean given, and X ≥ 0? Markov. Mean and variance? Chebyshev.</li>' +
      '<li><b>“How many samples?”</b> → Chebyshev on the average, variance σ²/n. Set it ≤ δ and solve for n.</li>' +
      '<li><b>Continuous:</b> probabilities are areas, and ℙ[X = a] = 0.</li>' +
      '<li><b>Normal:</b> standardize z = (x − μ)/σ, then read 68 / 95 / 99.7.</li>' +
      '<li><b>Many i.i.d. added up?</b> CLT: Sₙ ≈ N(nμ, nσ²), then standardize.</li></ol>';
    h += '<h2 class="sec">Plan to Friday</h2><div class="plan-grid">';
    var days = [
      ["Now (Sun)", "The inequalities", ["Markov and Chebyshev, with the Chebyshev guided lesson. Do both self-tests.", "Start a one-page sheet with the two bounds and the k-sigma rule."]],
      ["Mon – Tue", "Laws and curves", ["The Law of Large Numbers, then Continuous Random Variables.", "Drill the sample-size practice and the Uniform and Exponential facts."]],
      ["Wed – Thu", "The bell curve", ["The Normal with its guided lesson, then the Central Limit Theorem.", "Practice standardizing and the Sₙ ≈ N(nμ, nσ²) approximation."]],
      ["Friday (quiz day)", "Tie it together", ["Run both synthesis questions, then skim your sheet.", "Learn nothing new. Trust the week."]]
    ];
    days.forEach(function (d) {
      h += '<div class="day"><span class="d">' + esc(d[0]) + '</span><div class="t">' + esc(d[1]) + "</div><ul>";
      d[2].forEach(function (li) { h += "<li>" + esc(li) + "</li>"; });
      h += "</ul></div>";
    });
    h += "</div>";
    content.innerHTML = h;
    addSectionAudio();
    window.scrollTo(0, 0);
  }

  // ---- routing ----
  function setActive(id) {
    document.querySelectorAll(".tnav").forEach(function (a) { a.classList.toggle("active", a.dataset.id === id); });
  }
  function route() {
    var hash = (location.hash || "").replace("#", "");
    closeMenu();
    speech.stop();
    if (hash === "synthesis") { setActive(""); return renderSynthesis(); }
    if (hash === "queue") { setActive(""); return renderQueue(); }
    if (hash === "exams") { setActive(""); return renderExams(); }
    if (hash === "cheatsheet") { setActive(""); return renderCheat(); }
    if (hash === "plan" || !hash) { setActive(""); return renderPlan(); }
    var t = D.topics.find(function (x) { return x.id === hash; });
    if (t) { setActive(t.id); renderTopic(t); }
    else { setActive(""); renderPlan(); }
  }
  window.addEventListener("hashchange", route);

  // ---- mobile menu ----
  var scrim;
  function openMenu() { sidebar.classList.add("open"); if (scrim) scrim.classList.add("show"); }
  function closeMenu() { sidebar.classList.remove("open"); if (scrim) scrim.classList.remove("show"); }
  (function () {
    var btn = document.getElementById("menuBtn");
    scrim = document.createElement("div"); scrim.className = "scrim";
    document.body.appendChild(scrim);
    scrim.onclick = closeMenu;
    if (btn) btn.onclick = openMenu;
  })();

  // theme toggle is handled site-wide by assets/js/theme.js

  buildNav();
  route();
})();
