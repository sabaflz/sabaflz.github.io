/*
  research.js: renders one research project page from its data.js.

  A project folder (research/<id>/) holds:
    index.html          the page shell (copy research-001's, change nothing but the <title>)
    data.js             everything shown: overview, meetings, learning log, to-dos
    private/transcripts.json   meeting transcripts, encrypted with the team passphrase

  Five sections, one menu:
    Home      #home                               what's next, for whoever is looking
    To-dos    #todos, #solo                       the team list, and Saba's own plan
    Meetings  #meetings, #meetings/<id>, #presentations
    Learn     #reading, #glossary, #learned       papers, key terms, notes
    Project   #overview, #overview/<part>         question, approach, timeline, details, proposal: one at a time
  Every view is a link, so the back button and shared links work. A part of a page is
  #<view>/<part> (e.g. #todos/done); folded parts open when linked to.

  Transcripts: visitors see a lock. You and your teammate unlock with the team
  passphrase (AES-GCM, PBKDF2 600k rounds, same scheme as the planner). Adding one
  also needs your planner admin password, which unlocks the GitHub token that saves it.
*/
(function () {
  "use strict";
  // Public project: data.js sets window.RESEARCH_DATA.
  // Private project: data.js sets window.RESEARCH_LOCKED = { id, label } and the
  // content lives in data.enc.json, encrypted with the team passphrase.
  var BOOT = window.RESEARCH_DATA || window.RESEARCH_LOCKED;
  if (!BOOT) return;
  var LOCKED = !window.RESEARCH_DATA;
  var D = window.RESEARCH_DATA || null;
  var ID = BOOT.id;

  var CFG = { owner: "sabaflz", repo: "sabaflz.github.io", branch: "main" };
  var API = "https://api.github.com";
  var PRIV_URL = "private/transcripts.json";
  var PRIV_PATH = "research/" + ID + "/private/transcripts.json";
  var DATA_ENC_URL = "data.enc.json";
  var ADMIN_URL = "../../planner/data/admin.json";
  var SS_TEAM = "sf_research_team_" + ID;
  var ITER = 600000;

  var $ = function (id) { return document.getElementById(id); };
  var app = $("app");

  // ---------- text helpers ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // tiny inline markup: **bold**, *italic*, `code`, [text](https://link)
  function md(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function paras(t) {
    if (!t) return "";
    var list = Array.isArray(t) ? t : String(t).split(/\n\s*\n/);
    return list.map(function (p) { return "<p>" + md(p) + "</p>"; }).join("");
  }
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function fmtDate(iso, withDay) {
    if (!iso) return "";
    var p = iso.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2] || 1);
    return (withDay ? DAYS[d.getDay()] + ", " : "") + MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }
  // "Jan 4", with the year only when it isn't obvious (more than about 9 months away)
  function shortDate(iso, withDay) {
    var p = iso.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2] || 1);
    return Math.abs(daysTo(iso)) > 270 ? fmtDate(iso, withDay) : (withDay ? DAYS[d.getDay()] + ", " : "") + MONTHS[d.getMonth()] + " " + d.getDate();
  }
  function daysTo(iso) { var p = iso.split("-").map(Number), n = new Date(); return Math.round((Date.UTC(p[0], p[1] - 1, p[2] || 1) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); }
  function dueText(iso) {
    var n = daysTo(iso);
    return n === 0 ? "Due today" : n === 1 ? "Due tomorrow" : n < 0 ? "Due " + shortDate(iso) + ", " + -n + (n === -1 ? " day late" : " days late") : "Due " + shortDate(iso, n < 7);
  }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }

  // meetings newest first, numbered oldest first
  var meetings = [], meetingsDesc = [];
  function prep() {
    meetings = (D.meetings || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    meetings.forEach(function (m, i) { m.n = i + 1; });
    meetingsDesc = meetings.slice().reverse();
  }
  function meetingById(id) { for (var i = 0; i < meetings.length; i++) if (meetings[i].id === id) return meetings[i]; return null; }

  // every to-do: standalone ones plus each meeting's action items
  function allTodos() {
    var out = (D.todos || []).map(function (t, i) { return Object.assign({ from: t.from || null, _ref: "t:" + i }, t); });
    meetings.forEach(function (m) {
      (m.actions || []).forEach(function (a, i) { out.push(Object.assign({ from: m.id, _ref: "m:" + m.id + ":" + i }, a)); });
    });
    return out;
  }
  function fromLabel(from) {
    var m = meetingById(from);
    if (m) return '<a href="#meetings/' + esc(m.id) + '">Meeting ' + m.n + "</a>";
    return from ? esc(from) : "";
  }

  // ---------- header + menu ----------
  var SECTION = { home: "home", todos: "todos", solo: "todos", meetings: "meetings", presentations: "meetings",
    reading: "learn", glossary: "learn", learned: "learn", overview: "project" };
  function openCount() { return allTodos().filter(function (t) { return !t.done; }).length; }
  function renderShell() {
    document.title = D.title + " · Research · Saba Feilizadeh";
    $("head").innerHTML =
      '<div class="headrow"><p class="crumbs"><a href="../">Research</a> / ' + esc(D.short || D.title) + "</p>" +
      '<button type="button" class="findbtn" id="findBtn">Search</button></div>' +
      '<h1><a href="#home">' + esc(D.title) + "</a></h1>";
    $("tabs").innerHTML = "<ul>" + tab("home", "home", "Home") + tab("todos", "todos", "To-dos", openCount()) +
      tab("meetings", "meetings", "Meetings") + tab("learn", "reading", "Learn") + tab("project", "overview", "Project") + "</ul>";
    $("findBtn").onclick = openSearch;
    if (LOCKED) {
      $("lockRow").innerHTML = '<button type="button" class="linkbtn" id="pageLock">Lock this page</button>';
      $("pageLock").onclick = function () { ss(SS_TEAM, null); location.hash = ""; location.reload(); };
    }
  }
  function tab(id, href, label, n) {
    return '<li><a href="#' + href + '" data-tab="' + id + '">' + esc(label) +
      (n != null ? '<span class="n" title="Open to-dos">' + n + "</span>" : "") + "</a></li>";
  }
  function setActive(view) {
    document.querySelectorAll("#tabs a").forEach(function (a) {
      if (a.getAttribute("data-tab") === SECTION[view]) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var n = document.querySelector('#tabs [data-tab="todos"] .n'); if (n) n.textContent = openCount();
  }
  // the heading every section starts with, plus a switch when the section has more than one view
  function pageTop(title, sub, views, cur) {
    return '<div class="ptop"><h2>' + esc(title) + "</h2>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + "</div>" +
      (views && views.length > 1 ? '<nav class="seg" aria-label="' + esc(title) + ' views">' + views.map(function (v) {
        return '<a href="#' + v[0] + '"' + (v[0] === cur ? ' aria-current="page"' : "") + ">" + esc(v[1]) + "</a>";
      }).join("") + "</nav>" : "");
  }
  function learnTop(cur) {
    return pageTop("Learn", "Background for the project: what to read, what the words mean, and what we've picked up.",
      [["reading", "Papers"]].concat((D.glossary || []).length ? [["glossary", "Key terms"]] : [], [["learned", "Our notes"]]), cur);
  }
  function meetTop(cur) {
    return pageTop("Meetings", "Notes from each meeting, and the slides we presented.",
      [["meetings", "Notes"]].concat((D.presentations || []).length ? [["presentations", "Slides"]] : []), cur);
  }
  function todoTop(cur) {
    return pageTop("To-dos", "", [["todos", "Team list"]].concat(soloVisible() ? [["solo", "My plan"]] : []), cur);
  }
  // a part of a page that stays folded until someone wants it
  function fold(id, title, html, open) {
    return '<details class="fold" id="s-' + id + '"' + (open ? " open" : "") + "><summary>" + esc(title) + '</summary><div class="foldin">' + html + "</div></details>";
  }

  // ---------- the lock screen (private projects) ----------
  function renderLockScreen(err) {
    document.title = (BOOT.label || "Research") + " · Research · Saba Feilizadeh";
    $("head").innerHTML =
      '<p class="crumbs"><a href="../">Research</a> / ' + esc(BOOT.label || ID) + "</p>" +
      '<p class="eyebrow">Private</p><h1>' + esc(BOOT.label || "Research") + "</h1>" +
      '<p class="lede">This project page is private to the team.</p>';
    $("tabs").innerHTML = "";
    $("tabs").style.display = "none";
    app.innerHTML = '<div class="vault"><h3>Team only</h3><p>Enter the team passphrase to open the project.</p>' +
      '<div class="vrow"><input id="pgPass" type="password" autocomplete="current-password" placeholder="Team passphrase" aria-label="Team passphrase">' +
      '<button type="button" class="btn" id="pgGo">Unlock</button></div>' +
      (err ? '<p class="err">' + esc(err) + "</p>" : "") + "</div>";
    var go = function () { var p = $("pgPass").value; if (p) unlockPage(p, false); };
    $("pgGo").onclick = go;
    $("pgPass").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    $("pgPass").focus();
  }
  async function unlockPage(pass, silent) {
    var btn = $("pgGo"); if (btn) { btn.disabled = true; btn.textContent = "Unlocking…"; }
    try {
      var r = await fetch(DATA_ENC_URL + "?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) throw new Error("missing");
      D = JSON.parse(await decrypt(await r.json(), pass));
      ss(SS_TEAM, pass);
      $("tabs").style.display = "";
      start();
    } catch (e) {
      ss(SS_TEAM, null);
      renderLockScreen(silent ? "" : "That passphrase didn't work.");
    }
  }

  // ---------- home: what's next ----------
  function renderHome() {
    var today = localDay();
    var open = allTodos().filter(function (t) { return !t.done && forWho(t, who); })
      .sort(function (a, b) { return (a.due || "9999") < (b.due || "9999") ? -1 : 1; });
    var next = meetings.filter(function (m) { return m.status === "upcoming" && m.date >= today; })[0];
    var last = meetingsDesc.filter(function (m) { return m.status !== "upcoming"; })[0];
    var ms = (D.overview && D.overview.milestones) || [], now = -1;
    ms.forEach(function (m, i) { if (now < 0 && m.status === "now") now = i; });
    if (now < 0) ms.forEach(function (m, i) { if (now < 0 && m.status !== "done") now = i; });

    // the whole project on one line: what's done, where we are, what we're heading for
    var strip = "";
    if (now >= 0) {
      var stops = [["Now", ms[now]]];
      if (ms[now + 1]) stops.push(["Next", ms[now + 1]]);
      if (ms.length - 1 > now + 1) stops.push(["Goal", ms[ms.length - 1]]);
      strip = '<section class="strip" aria-label="Where the project stands"><div class="bar" role="img" aria-label="Step ' + (now + 1) + " of " + ms.length + '">' +
        ms.map(function (m, i) { return '<i class="' + (i === now ? "now" : m.status === "done" ? "done" : "") + '"></i>'; }).join("") + "</div>" +
        "<dl>" + stops.map(function (x) {
          return "<div" + (x[0] === "Now" ? ' class="now"' : "") + "><dt>" + x[0] + "</dt><dd>" + md(x[1].what) + "<span>" + esc(x[1].when) + "</span></dd></div>";
        }).join("") + "</dl>" + '<a class="more" href="#overview/timeline">Full timeline</a></section>';
    }
    var side = "";
    if (next) side += '<section class="hcard"><h3>Next meeting</h3><p class="big">' + esc(next.title) + '</p><p class="when">' + esc(shortDate(next.date, true)) + "</p>" +
      '<a class="more" href="#meetings/' + esc(next.id) + '">See the agenda</a></section>';
    if (last) side += '<section class="hcard"><h3>Last meeting</h3><p class="big">' + esc(last.title) + '</p><p class="when">' + esc(shortDate(last.date, true)) + "</p>" +
      (last.oneLine ? '<p class="then">' + md(last.oneLine) + "</p>" : "") +
      '<a class="more" href="#meetings/' + esc(last.id) + '">Read the notes</a></section>';

    var steps = [["overview", "Read the question", "What we're asking and why it matters"]];
    if ((D.glossary || []).length) steps.push(["glossary", "Look up the key terms", "Short definitions, no background needed"]);
    steps.push(["reading", "Skim the papers", "Each one has a one-sentence summary"]);

    app.innerHTML = '<p class="lede">' + md(D.lede || "") + "</p>" + strip +
      '<div class="home' + (side ? "" : " solo") + '"><section class="hmain"><div class="hhead"><h2>To do next</h2>' +
        '<label class="whosel">For <select id="hwho">' + WHO.map(function (w) {
          return '<option value="' + w[0] + '"' + (who === w[0] ? " selected" : "") + ">" + esc(w[1]) + "</option>";
        }).join("") + "</select></label></div>" +
        (open.length ? todoList(open.slice(0, 5), true, today) : '<p class="empty">Nothing open. Nice work.</p>') +
        '<a class="more" href="#todos">' + (open.length > 5 ? "See all " + open.length + " to-dos" : "Open the to-do list") + "</a></section>" +
      (side ? '<div class="hside">' + side + "</div>" : "") + "</div>" +
      '<section class="starthere"><h2>New to the project?</h2><ol>' + steps.map(function (x) {
        return '<li><a href="#' + x[0] + '"><b>' + esc(x[1]) + "</b><span>" + esc(x[2]) + "</span></a></li>";
      }).join("") + "</ol></section>";
    $("hwho").onchange = function () { setWho(this.value); rerender(); var el = $("hwho"); if (el) el.focus(); };
    setActive("home");
  }

  // ---------- project: one part at a time, with its own menu ----------
  // short steps are shown in full; long ones become a list of headings to open
  function stepList(items) {        // items: [title, text]
    var long = items.some(function (x) { return String(x[1] || "").length > 220; });
    return long
      ? '<div class="folds steps">' + items.map(function (x, i) { return fold("step-" + (i + 1), x[0].replace(/[*`]/g, ""), paras(x[1])); }).join("") + "</div>"
      : '<ol class="steps">' + items.map(function (x) { return "<li><b>" + md(x[0]) + "</b>" + md(x[1]) + "</li>"; }).join("") + "</ol>";
  }
  function projectParts() {
    var o = D.overview || {}, out = [];
    var add = function (id, title, html) { if (html) out.push({ id: id, title: title, html: html }); };
    add("question", "Question", (o.question ? '<div class="box question">' + paras(o.question) + "</div>" : "") +
      (o.why ? '<h3 class="sub" id="s-why">Why it matters</h3><div class="prose">' + paras(o.why) + "</div>" : ""));
    add("approach", "Approach", o.approach && o.approach.length ? stepList(o.approach.map(function (x) { return [x.title, x.text]; })) : "");
    if (o.milestones && o.milestones.length) {
      var line = function (list) {
        return '<ul class="timeline">' + list.map(function (m) {
          return '<li class="' + esc(m.status || "") + '"><div class="when">' + esc(m.when) + "</div>" +
            '<div class="what">' + md(m.what) + (m.status === "now" ? '<span class="pill st">In progress</span>' : "") + "</div></li>";
        }).join("") + "</ul>";
      };
      var done = o.milestones.filter(function (m) { return m.status === "done"; }), left = o.milestones.filter(function (m) { return m.status !== "done"; });
      add("timeline", "Timeline", (left.length ? line(left) : "") + (done.length ? '<div class="folds">' + fold("finished", "Finished (" + done.length + ")", line(done), !left.length) + "</div>" : ""));
    }
    var facts = (D.eyebrow ? [{ label: "Program", value: D.eyebrow }] : []).concat(D.meta || []).concat(o.facts || []);
    add("glance", "Details", facts.length ? '<dl class="deets">' + facts.map(function (f) {
      return "<div><dt>" + esc(f.label) + "</dt><dd>" + md(f.value) + (f.note ? "<span>" + md(f.note) + "</span>" : "") + "</dd></div>";
    }).join("") + "</dl>" : "");
    var P = o.proposal;
    if (P && P.items) add("proposal", "Proposal", (P.intro ? '<p class="muted intro">' + md(P.intro) + "</p>" : "") +
      ((P.view || P.edit) ? '<p class="btnrow">' +
        (P.view ? '<button type="button" class="btn" data-view="' + esc(P.view.path) + '">' + esc(P.view.label || "Open") + "</button> " : "") +
        (P.edit ? '<a class="btn ghost" href="' + esc(P.edit.url) + '" target="_blank" rel="noopener">' + esc(P.edit.label) + "</a>" : "") + "</p>" : "") +
      stepList(P.items.map(function (x) { return [x.h, x.b]; })));
    return out;
  }
  function renderOverview(id) {
    var parts = projectParts(), at = 0;
    if (id === "why") id = "question";
    parts.forEach(function (x, i) { if (x.id === id) at = i; });
    var cur = parts[at], next = parts[at + 1];
    setActive("overview");
    if (!cur) { app.innerHTML = pageTop("Project") + '<p class="empty">Nothing here yet.</p>'; return; }
    app.innerHTML = '<div class="proj"><nav class="pnav" aria-label="Project parts">' + parts.map(function (x, i) {
        return '<a href="#overview/' + x.id + '"' + (i === at ? ' aria-current="page"' : "") + ">" + esc(x.title) + "</a>";
      }).join("") + '</nav><section class="ppart"><div class="ptop"><h2>' + esc(cur.title) + "</h2></div>" + cur.html +
      (next ? '<p class="pnext"><a href="#overview/' + next.id + '">Next: ' + esc(next.title) + " →</a></p>" : "") + "</section></div>";
    wireViews(app);
  }

  // ---------- meetings ----------
  function meetingRow(m) {
    var open = (m.actions || []).filter(function (a) { return !a.done; }).length;
    var tail = m.status === "upcoming" ? "" : !m.summary ? "Notes coming" : open ? open + " open to-do" + (open > 1 ? "s" : "") : "";
    return '<li><a class="mrowlink" href="#meetings/' + esc(m.id) + '"><span class="mdate">' + esc(shortDate(m.date, true)) + "</span>" +
      '<span class="mmain"><b>' + esc(m.title) + "</b>" + (m.oneLine ? "<span>" + md(m.oneLine).replace(/<\/?a\b[^>]*>/g, "") + "</span>" : "") + "</span>" +
      '<span class="mtail">' + tail + '</span><span class="pgo" aria-hidden="true">›</span></a></li>';
  }
  function renderMeetings() {
    var up = meetings.filter(function (m) { return m.status === "upcoming"; });
    var past = meetingsDesc.filter(function (m) { return m.status !== "upcoming"; });
    var list = function (a) { return '<ul class="rows">' + a.map(meetingRow).join("") + "</ul>"; };
    app.innerHTML = meetTop("meetings") +
      (up.length ? '<h2 class="sec">Coming up</h2>' + list(up) : "") +
      (past.length ? '<h2 class="sec">Past meetings, newest first</h2>' + list(past) : "") +
      (meetings.length ? "" : '<p class="empty">No meetings yet.</p>');
    setActive("meetings");
  }
  function renderMeeting(id) {
    var m = meetingById(id);
    if (!m) return renderMeetings();
    var h = '<a class="back" href="#meetings">← All meetings</a>' +
      '<div class="mhead"><p class="eyebrow">Meeting ' + m.n + " · " + esc(fmtDate(m.date, true)) + "</p>" +
      "<h2>" + esc(m.title) + "</h2>" +
      '<ul class="meta">' +
        (m.where ? "<li><b>Where:</b> " + esc(m.where) + "</li>" : "") +
        (m.note ? "<li>" + md(m.note) + "</li>" : "") +
        (m.length ? "<li><b>Length:</b> " + esc(m.length) + "</li>" : "") +
        (m.attendees ? "<li><b>With:</b> " + esc(m.attendees.join(", ")) + "</li>" : "") +
      "</ul></div>";

    var list = function (a) { return '<ul class="points">' + a.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>"; };
    var has = function (a) { return a && a.length; }, up = m.status === "upcoming";
    // first what came out of it, then the detail folded underneath
    if (up && has(m.agenda)) h += '<h2 class="sec" id="s-agenda">Agenda</h2>' + list(m.agenda);
    if (m.summary) h += '<h2 class="sec" id="s-summary">Summary</h2><div class="prose">' + paras(m.summary) + "</div>";
    else if (!up) h += '<h2 class="sec" id="s-summary">Summary</h2><p class="muted">Notes are coming once the recording is transcribed.</p>';
    if (has(m.decisions)) h += '<h2 class="sec" id="s-decisions">What we decided</h2>' + list(m.decisions);
    if (has(m.actions)) h += '<h2 class="sec" id="s-actions">To-dos from this meeting</h2>' + todoList(m.actions.map(function (a, i) { return Object.assign({ _ref: "m:" + m.id + ":" + i }, a); }), true, localDay());
    var more = "";
    if (has(m.keyPoints)) more += fold("keypoints", "Key points", list(m.keyPoints));
    if (m.analysis) more += fold("analysis", "What this means for us", paras(m.analysis));
    if (has(m.learned)) more += fold("learned", "What we learned", '<ul class="points">' + m.learned.map(function (lid) {
      var L = (D.learned || []).filter(function (x) { return x.id === lid; })[0];
      return L ? '<li><a href="#learned/' + esc(L.id) + '">' + esc(L.title) + "</a></li>" : "";
    }).join("") + "</ul>");
    if (!up && has(m.agenda)) more += fold("agenda", "Agenda", list(m.agenda));
    if (!up) more += fold("transcript", "Transcript", '<div id="tx"></div>');
    if (more) h += '<h2 class="sec">More from this meeting</h2><div class="folds">' + more + "</div>";

    var i = meetings.indexOf(m), prev = meetings[i - 1], next = meetings[i + 1];
    h += '<div class="mnav"><span>' + (prev ? '<a href="#meetings/' + esc(prev.id) + '">← Meeting ' + prev.n + "</a>" : "") + "</span>" +
      "<span>" + (next ? '<a href="#meetings/' + esc(next.id) + '">Meeting ' + next.n + " →</a>" : "") + "</span></div>";
    app.innerHTML = h;
    setActive("meetings");
    if (m.status !== "upcoming") renderTranscript(m);
  }

  // ---------- to-dos ----------
  function todoList(items, hideFrom, today) {
    if (!items.length) return '<p class="empty">Nothing here.</p>';
    return '<ul class="todos">' + items.map(function (t) {
      var meta = [];
      if (t.owner) meta.push('<span class="who">' + esc(t.owner) + "</span>");
      if (t.done) {
        if (t.doneOn) meta.push('<span class="doneon">Done ' + esc(shortDate(t.doneOn)) + "</span>");
        if (t.due) meta.push("<span>Was due " + esc(shortDate(t.due)) + "</span>");
      } else if (t._ref) {
        var dcls = t.due ? (today && t.due < today ? "late" : today && t.due === today ? "today" : "") : "unplanned";
        var dtxt = t.due ? dueText(t.due) : "Not planned yet";
        meta.push('<button type="button" class="duebtn ' + dcls + '" data-due="' + esc(t._ref) + '" title="Change the due date">' + esc(dtxt) + "</button>");
      } else if (t.due) meta.push("<span>" + esc(dueText(t.due)) + "</span>");
      if (t.minutes) meta.push("<span>~" + t.minutes + " min</span>");
      if (!hideFrom && t.from) meta.push("<span>From " + fromLabel(t.from) + "</span>");
      if (t.note) meta.push("<span>" + md(t.note) + "</span>");
      return '<li class="todo' + (t.done ? " done" : "") + '">' +
        (t._ref ? '<button type="button" class="tick" data-ref="' + esc(t._ref) + '" aria-pressed="' + !!t.done + '" aria-label="' + (t.done ? "Mark not done: " : "Mark done: ") + esc(t.task.replace(/[*`]/g, "")) + '"></button>'
          : '<span class="tick" role="img" aria-label="' + (t.done ? "Done" : "Not done") + '"></span>') +
        '<span class="task">' + md(t.task) + "</span>" +
        (meta.length ? '<span class="tmeta">' + meta.join("") + "</span>" : "") + "</li>";
    }).join("") + "</ul>";
  }
  // who's looking: everyone, Saba (Saba + Both), Mobin (Mobin + Both), or only shared tasks. Remembered per browser.
  var WHO_KEY = "sf_research_who";
  var WHO = [["all", "Everyone"], ["saba", "Saba"], ["mobin", "Mobin"], ["both", "Shared"]];
  var who = store(WHO_KEY) || "all";
  function setWho(w) { who = w; store(WHO_KEY, w); }
  function forWho(t, w) {
    var o = (t.owner || "").toLowerCase();
    if (w === "all") return true;
    if (w === "both") return o === "both";
    return o === w || o === "both";
  }
  function renderTodos() {
    var all = allTodos();
    var byDue = function (a, b) { return (a.due || "9999") < (b.due || "9999") ? -1 : 1; };
    var mine = all.filter(function (t) { return forWho(t, who); });
    var open = mine.filter(function (t) { return !t.done; }).sort(byDue);
    var done = mine.filter(function (t) { return t.done; }).sort(function (a, b) { return (b.doneOn || "") < (a.doneOn || "") ? -1 : (b.doneOn || "") > (a.doneOn || "") ? 1 : 0; });
    var openFor = function (w) { return all.filter(function (t) { return !t.done && forWho(t, w); }).length; };
    var chips = WHO.map(function (c) {
      return '<button type="button" class="chip' + (who === c[0] ? " active" : "") + '" data-who="' + c[0] + '" aria-pressed="' + (who === c[0]) + '">' +
        esc(c[1]) + " · " + openFor(c[0]) + "</button>";
    }).join("");
    var today = localDay(), wk = new Date(); wk.setDate(wk.getDate() + 7); wk = localDay(wk);
    var groups = [
      ["Past due", function (t) { return t.due && t.due < today; }],
      ["Next 7 days", function (t) { return t.due && t.due >= today && t.due <= wk; }],
      ["Later", function (t) { return t.due && t.due > wk; }],
      ["Not planned yet", function (t) { return !t.due; }]
    ].map(function (g) {
      var L = open.filter(g[1]);
      return L.length ? '<h2 class="sec">' + g[0] + ' <span class="cnt">' + L.length + "</span></h2>" + todoList(L, false, today) : "";
    }).join("");
    app.innerHTML = todoTop("todos") +
      '<div class="toolbar"><div class="chiprow" id="whochips" role="group" aria-label="Show to-dos for">' + chips + "</div>" +
      (who === "saba" || who === "mobin" ? '<p class="small muted" style="margin:0">Includes shared tasks.</p>' : "") + "</div>" +
      addForm(false) +
      '<div id="s-open">' + (groups || '<p class="empty">Nothing open.</p>') + "</div>" +
      (done.length ? '<div class="folds">' + fold("done", "Done (" + done.length + ")", todoList(done)) + "</div>" : "") +
      (teamKey || !keyChecked ? "" : teamSetupBox());
    wireAdd(false);
    wireTeamSetup();
    $("whochips").onclick = function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      setWho(b.getAttribute("data-who"));
      rerender();
    };
    setActive("todos");
  }

  // ---------- reading list: a compact, filterable list + one page per paper ----------
  var RSTATUS = { "to-read": "To read", "reading": "Reading now", "read": "Read" };
  var RORDER = ["reading", "to-read", "read"], rq = "";
  function rstat(x) { return RSTATUS[x.status] ? x.status : "to-read"; }
  // reading now first, then to read, then read; newest added first within each
  function rlist() {
    var q = rq.trim().toLowerCase();
    return (D.reading || []).map(function (x, i) { return Object.assign({ _i: i }, x); }).filter(function (x) {
      return !q || [x.title, x.short, x.authors, x.venue, x.kind, x.year, x.tldr, (x.tags || []).join(" "), (x.summary || []).join(" ")].join(" ").toLowerCase().indexOf(q) !== -1;
    }).sort(function (a, b) {
      return RORDER.indexOf(rstat(a)) - RORDER.indexOf(rstat(b)) || ((a.added || "") === (b.added || "") ? a._i - b._i : ((a.added || "") < (b.added || "") ? 1 : -1));
    });
  }
  function renderReading(arg) {
    if (arg && arg.indexOf("s:") !== 0) return renderPaper(arg);
    app.innerHTML = learnTop("reading") +
      '<div class="toolbar"><div class="search"><input id="rq" type="search" placeholder="Search papers" aria-label="Search papers" value="' + esc(rq) + '"></div></div>' +
      '<div id="plist"></div>';
    function draw() {
      var L = rlist();
      $("plist").innerHTML = RORDER.map(function (st) {
        var G = L.filter(function (x) { return rstat(x) === st; });
        return G.length ? '<h2 class="sec" id="s-r-' + st + '">' + RSTATUS[st] + ' <span class="cnt">' + G.length + '</span></h2><ul class="rows">' + G.map(function (x) {
          return '<li><a class="prow2" href="#reading/' + esc(x.id) + '"><span class="mmain"><b>' + esc(x.short || x.title) + "</b>" +
            "<span>" + esc(x.short && x.short !== x.title ? x.title : [x.authors, x.year].filter(Boolean).join(" · ")) + "</span></span>" +
            '<span class="mtail">' + esc([x.kind, x.year].filter(Boolean).join(" · ")) + '</span><span class="pgo" aria-hidden="true">›</span></a></li>';
        }).join("") + "</ul>" : "";
      }).join("") || '<p class="empty">' + (rq ? "Nothing matches. Try another word." : "No papers yet.") + "</p>";
    }
    draw();
    $("rq").addEventListener("input", function () { rq = this.value; draw(); });
    setActive("reading");
  }
  function renderPaper(id) {
    var x = (D.reading || []).filter(function (p) { return p.id === id; })[0];
    if (!x) { location.hash = "#reading"; return; }
    var st = rstat(x);
    var L = rlist(), i = -1;
    L.forEach(function (p, k) { if (p.id === id) i = k; });
    var prev = i > 0 ? L[i - 1] : null, next = i >= 0 && i < L.length - 1 ? L[i + 1] : null;
    var list = function (arr) { return '<ul class="points">' + arr.map(function (t) { return "<li>" + md(t) + "</li>"; }).join("") + "</ul>"; };
    var h = '<a class="back" href="#reading">← All papers</a>' +
      '<article class="paper"><p class="eyebrow">' + esc(x.kind || "Paper") + (x.year ? " · " + x.year : "") + "</p>" +
      '<h2 class="ptitle-lg">' + esc(x.title) + "</h2>" +
      '<p class="pby">' + esc([x.authors, x.venue].filter(Boolean).join(" · ")) + "</p>" +
      '<div class="pactions"><a class="btn" href="' + esc(x.url) + '" target="_blank" rel="noopener">Open ' + (x.kind === "Tool" ? "site" : "paper") + " ↗</a>" +
        (x.links || []).map(function (l) { return '<a class="btn ghost" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>"; }).join("") +
        '<span class="pill ' + (st === "read" ? "ok" : st === "reading" ? "" : "muted") + '">' + RSTATUS[st] + "</span></div>" +
      (x.tags && x.tags.length ? '<div class="chips ptags">' + x.tags.map(function (t) { return '<span class="pill muted">' + esc(t) + "</span>"; }).join("") + "</div>" : "") +
      (x.tldr ? '<div class="box tldr"><span class="tag">In one sentence</span><p>' + md(x.tldr) + "</p></div>" : "") +
      (x.summary && x.summary.length ? '<h2 class="sec" id="s-summary">Summary</h2><div class="box">' + paras(x.summary) + "</div>" : "") +
      (x.findings && x.findings.length ? '<h2 class="sec" id="s-findings">Key findings</h2><div class="box">' + list(x.findings) + "</div>" : "") +
      (x.relevance && x.relevance.length ? '<h2 class="sec" id="s-relevance">Why it matters for us</h2><div class="box">' + list(x.relevance) + "</div>" : "") +
      (x.notes && x.notes.length ? '<h2 class="sec" id="s-notes">Our notes</h2><div class="box">' + paras(x.notes) + "</div>" : "") +
      '<p class="pfoot">' + [x.sharedBy ? "Shared by " + esc(x.sharedBy) : "", x.added ? "Added " + esc(fmtDate(x.added)) : "", x.from ? "From " + fromLabel(x.from) : ""].filter(Boolean).join(" · ") + "</p>" +
      "</article>" +
      '<div class="mnav"><span>' + (prev ? '<a href="#reading/' + esc(prev.id) + '">← ' + esc(prev.short || prev.title) + "</a>" : "") + "</span>" +
      "<span>" + (next ? '<a href="#reading/' + esc(next.id) + '">' + esc(next.short || next.title) + " →</a>" : "") + "</span></div>";
    app.innerHTML = h;
    setActive("reading");
  }

  // ---------- learning log ----------
  var lq = "", ltopic = "all";
  function renderLearned(focus) {
    // newest day first; within a day, the order they're written in data.js
    var L = (D.learned || []).map(function (x, i) { return { x: x, i: i }; })
      .sort(function (a, b) { return a.x.date === b.x.date ? a.i - b.i : (a.x.date < b.x.date ? 1 : -1); })
      .map(function (o) { return o.x; });
    var topics = [];
    L.forEach(function (x) { if (x.topic && topics.indexOf(x.topic) === -1) topics.push(x.topic); });
    app.innerHTML =
      learnTop("learned") +
      '<div class="toolbar"><div class="search"><input id="lq" type="search" placeholder="Search our notes" aria-label="Search our notes" value="' + esc(lq) + '"></div>' +
      '<div class="chiprow" id="lchips">' + ['all'].concat(topics).map(function (t) {
        var n = t === "all" ? L.length : L.filter(function (x) { return x.topic === t; }).length;
        return '<button type="button" class="chip' + (t === ltopic ? " active" : "") + '" data-t="' + esc(t) + '">' + esc(t === "all" ? "All" : t) + " · " + n + "</button>";
      }).join("") + "</div></div>" +
      '<div class="folds" id="lgrid"></div>';
    function draw() {
      var q = lq.trim().toLowerCase();
      var shown = L.filter(function (x) {
        if (ltopic !== "all" && x.topic !== ltopic) return false;
        if (!q) return true;
        return (x.title + " " + x.body + " " + (x.topic || "") + " " + (x.tags || []).join(" ")).toLowerCase().indexOf(q) !== -1;
      });
      $("lgrid").innerHTML = shown.length ? shown.map(function (x) {
        return '<details class="fold note" id="L-' + esc(x.id) + '"><summary><span>' + esc(x.title) + '</span><span class="mtail">' + esc(x.topic || "") + "</span></summary>" +
          '<div class="foldin">' + paras(x.body) +
          '<div class="lfoot"><span>' + esc(fmtDate(x.date)) + "</span>" +
          (x.from ? "<span>From " + fromLabel(x.from) + "</span>" : "") +
          (x.source ? '<span><a href="' + esc(x.source.url) + '" target="_blank" rel="noopener">' + esc(x.source.label) + "</a></span>" : "") +
          "</div></div></details>";
      }).join("") : '<p class="empty">Nothing matches. Try another word.</p>';
    }
    draw();
    $("lq").addEventListener("input", function () { lq = this.value; draw(); });
    $("lchips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      ltopic = b.getAttribute("data-t");
      this.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c === b); });
      draw();
    });
    setActive("learned");
    if (focus) {
      var el = $("L-" + focus);
      if (el) { el.open = true; el.scrollIntoView({ block: "center" }); el.classList.add("hit"); }
    }
  }

  function wireViews(root) {
    root.querySelectorAll("[data-view]").forEach(function (b) {
      b.onclick = async function () {
        // Open the tab first (inside the click) so pop-up blockers allow it, then fill it once decrypted.
        var w = window.open("", "_blank");
        var label = b.textContent; b.disabled = true; b.textContent = "Decrypting…";
        try {
          if (!w) throw new Error("blocked");
          w.document.write('<p style="font:16px system-ui;padding:24px;color:#555">Unlocking…</p>');
          var r = await fetch(b.getAttribute("data-view") + "?t=" + Date.now(), { cache: "no-store" });
          var bytes = await decryptBytes(await r.json(), ss(SS_TEAM));
          var url = URL.createObjectURL(new Blob([bytes], { type: "text/html" })); w.location.href = url; setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
        } catch (e) {
          if (w) w.close();
          toast(e && e.message === "blocked" ? "Your browser blocked the new tab. Allow pop-ups for this site and try again." : "Couldn't open it. Reload the page and try again.", true);
        }
        b.disabled = false; b.textContent = label;
      };
    });
  }

  // ---------- glossary ----------
  var gq = "", ggroup = "all";
  function renderGlossary() {
    var G = D.glossary || [];
    var total = G.reduce(function (n, g) { return n + g.items.length; }, 0);
    app.innerHTML =
      learnTop("glossary") +
      '<div class="toolbar"><div class="search"><input id="gq" type="search" placeholder="Search terms, like ClinVar or AUROC" aria-label="Search the glossary" value="' + esc(gq) + '"></div>' +
      '<div class="chiprow" id="gchips">' + [{ group: "all", items: { length: total } }].concat(G).map(function (g) {
        return '<button type="button" class="chip' + (g.group === ggroup ? " active" : "") + '" data-g="' + esc(g.group) + '">' + esc(g.group === "all" ? "All" : g.group) + " · " + g.items.length + "</button>";
      }).join("") + "</div></div>" +
      '<div id="glist"></div>';
    function draw() {
      var q = gq.trim().toLowerCase();
      var h = G.map(function (g) {
        if (ggroup !== "all" && g.group !== ggroup) return "";
        var it = g.items.filter(function (x) { return !q || (x.term + " " + x.def).toLowerCase().indexOf(q) !== -1; });
        if (!it.length) return "";
        return '<section class="gloss" id="s-g-' + esc(g.group.toLowerCase().replace(/[^a-z0-9]+/g, "-")) + '"><h2 class="sec">' + esc(g.group) + '</h2><dl>' +
          it.map(function (x) { return "<div><dt>" + esc(x.term) + "</dt><dd>" + md(x.def) + "</dd></div>"; }).join("") + "</dl></section>";
      }).join("");
      $("glist").innerHTML = h || '<p class="empty">Nothing matches. Try another word.</p>';
    }
    draw();
    $("gq").addEventListener("input", function () { gq = this.value; draw(); });
    $("gchips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      ggroup = b.getAttribute("data-g");
      this.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c === b); });
      draw();
    });
    setActive("glossary");
  }

  // ---------- router ----------
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function draw() {            // renders the view in the address bar; returns the part of it to scroll to
    var h = (location.hash || "#home").slice(1).split("/").map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    var v = h[0], a = h[1] || "", starts = function (p) { return a.indexOf(p) === 0; };
    if (v === "meetings" && a) { renderMeeting(a); return h[2]; }
    if (v === "meetings") { renderMeetings(); return; }
    if (v === "presentations") { renderPresentations(); return a; }
    if (v === "learned") {
      if (starts("t:")) { ltopic = a.slice(2); renderLearned(); return; }
      if (a) { ltopic = "all"; lq = ""; }
      renderLearned(a); return a ? false : undefined;   // false: it scrolled itself
    }
    if (v === "glossary") {
      if (starts("q:")) gq = a.slice(2);
      ggroup = starts("g:") ? a.slice(2) : "all";
      renderGlossary(); return;
    }
    if (v === "reading") { renderReading(a); return starts("s:") ? "r-" + a.slice(2) : h[2]; }
    if (v === "todos") { renderTodos(); return a; }
    if (v === "solo") { renderSolo(); return; }
    if (v === "overview") { renderOverview(a); return a === "why" ? a : undefined; }
    renderHome();
  }
  function route() {
    var part = draw();
    if (part === false) return;
    var el = part && $("s-" + part);
    if (!el) { window.scrollTo({ top: 0, behavior: "instant" }); return; }
    if (el.tagName === "DETAILS") el.open = true;
    setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 0);
  }
  // same view, new data: keep the reader's place, their open folds and the keyboard focus
  function rerender() {
    var y = window.scrollY, folds = {}, f = document.activeElement;
    var ref = f && f.getAttribute && f.getAttribute("data-ref"), chip = f && f.getAttribute && f.getAttribute("data-who");
    app.querySelectorAll("details[id]").forEach(function (d) { folds[d.id] = d.open; });
    draw();
    app.querySelectorAll("details[id]").forEach(function (d) { if (d.id in folds) d.open = folds[d.id]; });
    window.scrollTo({ top: y, behavior: "instant" });
    app.querySelectorAll("[data-ref],[data-who]").forEach(function (b) {
      if ((ref && b.getAttribute("data-ref") === ref) || (chip && b.getAttribute("data-who") === chip)) b.focus({ preventScroll: true });
    });
  }

  // ---------- search everything ----------
  function openSearch() {
    var plainText = function (x) { return (Array.isArray(x) ? x.join(" ") : String(x || "")).replace(/[*`]/g, ""); };
    var items = [];
    var add = function (kind, title, note, href, body) { items.push({ kind: kind, title: plainText(title), note: plainText(note), href: href, all: (plainText(title) + " " + plainText(note) + " " + plainText(body)).toLowerCase() }); };
    (D.glossary || []).forEach(function (g) { g.items.forEach(function (x) { add("Key terms", x.term, x.def, "#glossary/q:" + encodeURIComponent(x.term)); }); });
    meetingsDesc.forEach(function (m) { add("Meetings", m.title, fmtDate(m.date), "#meetings/" + m.id, [m.oneLine, plainText(m.summary), plainText(m.keyPoints), plainText(m.decisions), plainText(m.analysis)]); });
    (D.reading || []).forEach(function (x) { add("Papers", x.short || x.title, x.tldr || x.title, "#reading/" + x.id, [x.title, x.authors, plainText(x.tags), plainText(x.summary)]); });
    (D.learned || []).forEach(function (x) { add("Our notes", x.title, x.topic, "#learned/" + x.id, x.body); });
    allTodos().forEach(function (t) { add("To-dos", t.task, t.done ? "Done" : t.due ? "Due " + fmtDate(t.due) : "Not planned yet", "#todos" + (t.done ? "/done" : "")); });
    (D.presentations || []).forEach(function (x) { add("Slides", x.title, fmtDate(x.date), "#presentations/p" + x.n, x.summary); });
    var el = modal('<h2 id="fTitle">Search the project</h2><input id="fq" type="search" placeholder="A term, paper, meeting or to-do" aria-labelledby="fTitle"><div id="fres" aria-live="polite"></div>' +
      '<div class="mrow"><button type="button" class="btn ghost" id="fClose">Close</button></div>');
    var close = function () { closeModal(); document.removeEventListener("keydown", esckey); var b = $("findBtn"); if (b) b.focus(); };
    var esckey = function (e) { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", esckey);
    el.onclick = function (e) { if (e.target === el) close(); };
    $("fClose").onclick = close;
    $("fres").onclick = function (e) { if (e.target.closest("a")) { close(); if (e.target.closest("a").getAttribute("href") === location.hash) route(); } };
    $("fq").oninput = function () {
      var q = this.value.trim().toLowerCase(), kinds = [], by = {};
      if (q.length < 2) { $("fres").innerHTML = ""; return; }
      items.forEach(function (x) {
        if (x.all.indexOf(q) === -1) return;
        if (!by[x.kind]) { by[x.kind] = []; kinds.push(x.kind); }
        by[x.kind].push(x);
      });
      $("fres").innerHTML = kinds.map(function (k) {
        var L = by[k].sort(function (a, b) { return (b.title.toLowerCase().indexOf(q) !== -1) - (a.title.toLowerCase().indexOf(q) !== -1); });
        return "<h3>" + k + "</h3><ul>" + L.slice(0, 4).map(function (x) {
          return '<li><a href="' + esc(x.href) + '"><b>' + esc(x.title) + "</b><span>" + esc(x.note) + "</span></a></li>";
        }).join("") + "</ul>" + (L.length > 4 ? '<p class="small">' + (L.length - 4) + " more. Add a word to narrow it down.</p>" : "");
      }).join("") || '<p class="empty">Nothing matches. Try another word.</p>';
    };
    $("fq").focus();
  }

  // =====================================================================
  // Private transcripts
  // =====================================================================
  var te = new TextEncoder(), td = new TextDecoder();
  var priv = null;           // the encrypted file, once loaded
  var plain = {};            // decrypted transcripts this visit
  function b2a(b) { var s = ""; for (var i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); }
  function a2b(s) { s = atob(String(s).replace(/\s/g, "")); var o = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) o[i] = s.charCodeAt(i); return o; }
  async function deriveKey(pass, salt, iter) {
    var base = await crypto.subtle.importKey("raw", te.encode(pass), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: iter || ITER, hash: "SHA-256" }, base,
      { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function encrypt(text, pass) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), key = await deriveKey(pass, salt);
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, te.encode(text)));
    return { v: 1, kdf: "PBKDF2-SHA256", iter: ITER, salt: b2a(salt), iv: b2a(iv), ct: b2a(ct) };
  }
  async function decrypt(enc, pass) {
    var key = await deriveKey(pass, a2b(enc.salt), enc.iter);
    return td.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: a2b(enc.iv) }, key, a2b(enc.ct)));
  }
  window.ResearchCrypto = { encrypt: encrypt, decrypt: decrypt };   // used by the self-test only

  async function loadPriv() {
    try {
      var r = await fetch(PRIV_URL + "?t=" + Date.now(), { cache: "no-store" });
      priv = r.ok ? await r.json() : { v: 1, check: null, items: {} };
    } catch (e) { priv = { v: 1, check: null, items: {} }; }
    priv.items = priv.items || {};
  }
  function privHas(id) { return !!(priv && priv.items && priv.items[id]); }
  async function checkTeam(pass) {
    if (!priv.check) return true;
    try { return (await decrypt(priv.check, pass)) === "team-ok"; } catch (e) { return false; }
  }

  function renderTranscript(m) {
    var box = $("tx"); if (!box) return;
    if (!priv) { box.innerHTML = '<p class="muted small">Loading…</p>'; loadPriv().then(function () { renderTranscript(m); }); return; }
    if (plain[m.id] != null) {
      box.innerHTML = '<div class="thead"><span class="pill lock">Team only · unlocked on this tab</span>' +
        '<span><button type="button" class="linkbtn" id="txLock">Lock</button> · <button type="button" class="linkbtn" id="txAdd">Replace</button></span></div>' +
        '<div class="transcript">' + formatTranscript(plain[m.id]) + "</div>";
      $("txLock").onclick = function () { plain = {}; ss(SS_TEAM, null); renderTranscript(m); };
      $("txAdd").onclick = function () { openAdd(m); };
      return;
    }
    if (!privHas(m.id)) {
      box.innerHTML = '<div class="vault"><h3>No transcript yet</h3><p>Transcripts are encrypted and visible only to the team.</p>' +
        '<button type="button" class="btn ghost" id="txAdd">Add transcript</button></div>';
      $("txAdd").onclick = function () { openAdd(m); };
      return;
    }
    var saved = ss(SS_TEAM);
    if (saved) { tryUnlock(m, saved, true); return; }
    box.innerHTML = '<div class="vault"><h3>Private to the team</h3><p>The full transcript is encrypted. Enter the team passphrase to read it.</p>' +
      '<div class="vrow"><input id="txPass" type="password" autocomplete="current-password" placeholder="Team passphrase" aria-label="Team passphrase">' +
      '<button type="button" class="btn" id="txGo">Unlock</button></div><p class="err" id="txErr" hidden></p></div>';
    var go = function () { var p = $("txPass").value; if (p) tryUnlock(m, p, false); };
    $("txGo").onclick = go;
    $("txPass").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
  }
  async function tryUnlock(m, pass, silent) {
    var btn = $("txGo"); if (btn) { btn.disabled = true; btn.textContent = "Unlocking…"; }
    try {
      plain[m.id] = await decrypt(priv.items[m.id], pass);
      ss(SS_TEAM, pass);
      renderTranscript(m);
    } catch (e) {
      ss(SS_TEAM, null);
      if (silent) { renderTranscript(m); return; }
      if (btn) { btn.disabled = false; btn.textContent = "Unlock"; }
      var er = $("txErr"); if (er) { er.hidden = false; er.textContent = "That passphrase didn't work."; }
    }
  }
  // "Name: words" lines get the name in bold; blank lines split paragraphs
  function formatTranscript(t) {
    return String(t).split(/\n+/).filter(function (l) { return l.trim(); }).map(function (l) {
      var mm = l.match(/^\s*([A-Z][\w .'-]{0,30}?)\s*:\s+(.*)$/);
      if (mm) return "<p><b>" + esc(mm[1]) + ":</b> " + esc(mm[2]) + "</p>";
      return "<p>" + esc(l) + "</p>";
    }).join("");
  }

  // ---------- adding a transcript (Saba only: needs the planner admin password) ----------
  function modal(html) {
    var el = $("modal"); el.innerHTML = '<div class="mcard" role="dialog" aria-modal="true">' + html + "</div>"; el.hidden = false;
    el.onclick = function (e) { if (e.target === el) closeModal(); };
    return el;
  }
  function closeModal() { var el = $("modal"); el.hidden = true; el.innerHTML = ""; }
  function openAdd(m, err) {
    var first = !priv.check;
    var el = modal("<h2>Add transcript · Meeting " + m.n + "</h2>" +
      "<p>It's encrypted in your browser before it's saved, so only someone with the team passphrase can read it. Saving uses the GitHub token behind your planner admin password.</p>" +
      '<label for="aPw">Planner admin password</label><input id="aPw" type="password" autocomplete="current-password">' +
      '<label for="aTeam">' + (first ? "Create a team passphrase <span>(share it with Mobin in person or by text, never in the repo)</span>" : "Team passphrase") + "</label>" +
      '<input id="aTeam" type="password" autocomplete="new-password">' +
      (first ? '<label for="aTeam2">Type it again</label><input id="aTeam2" type="password" autocomplete="new-password">' : "") +
      '<label for="aText">Transcript <span>(paste it here; "Name: what they said" lines are formatted automatically)</span></label>' +
      '<textarea id="aText">' + esc(plain[m.id] || "") + "</textarea>" +
      (err ? '<p class="err">' + esc(err) + "</p>" : "") +
      '<div class="mrow"><button type="button" class="btn ghost" id="aCancel">Cancel</button><button type="button" class="btn" id="aSave">Encrypt and save</button></div>');
    $("aCancel").onclick = closeModal;
    $("aSave").onclick = async function () {
      var pw = $("aPw").value, team = $("aTeam").value, text = $("aText").value.trim();
      if (!pw || !team || !text) return;
      if (first && team !== $("aTeam2").value) return openAdd(m, "The two passphrases don't match.");
      if (first && team.length < 10) return openAdd(m, "Use at least 10 characters for the team passphrase.");
      this.disabled = true; this.textContent = "Saving…";
      try {
        if (!(await checkTeam(team))) throw new Error("That team passphrase doesn't match the one already in use.");
        var tok = await getToken(pw);
        var cur = await readRepo(tok);
        var file = cur.json || { v: 1, items: {} };
        file.note = "Meeting transcripts for " + D.title + ", encrypted with the team passphrase.";
        file.items = file.items || {};
        if (!file.check) file.check = await encrypt("team-ok", team);
        file.items[m.id] = await encrypt(text, team);
        file.updated = new Date().toISOString();
        await writeRepo(tok, JSON.stringify(file, null, 2) + "\n", cur.sha, "Research: transcript for " + D.short + " meeting " + m.n);
        priv = file; plain[m.id] = text; ss(SS_TEAM, team);
        closeModal(); renderTranscript(m);
      } catch (e) {
        openAdd(m, e.message || "Couldn't save.");
      }
    };
  }
  async function getToken(pw) {
    var r = await fetch(ADMIN_URL + "?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error("Couldn't find the planner admin setup. Log in to the planner once first.");
    var admin = await r.json();
    try { return await decrypt(admin.enc, pw); } catch (e) { throw new Error("Wrong admin password."); }
  }
  function gh(method, path, body, tok) {
    return fetch(API + path, { method: method, cache: "no-store",
      headers: { "Authorization": "Bearer " + tok, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      body: body ? JSON.stringify(body) : undefined });
  }
  var cpath = "/repos/" + CFG.owner + "/" + CFG.repo + "/contents/" + PRIV_PATH;
  async function readRepo(tok) {
    var r = await gh("GET", cpath + "?ref=" + CFG.branch, null, tok);
    if (r.status === 404) return { json: null, sha: null };
    if (r.status === 401) throw new Error("The planner's GitHub token has expired. Log in to the planner to renew it.");
    if (!r.ok) throw new Error("Couldn't reach GitHub (" + r.status + ").");
    var j = await r.json();
    return { json: JSON.parse(td.decode(a2b(j.content))), sha: j.sha };
  }
  async function writeRepo(tok, text, sha, msg) {
    var body = { message: msg, content: b2a(te.encode(text)), branch: CFG.branch };
    if (sha) body.sha = sha;
    var r = await gh("PUT", cpath, body, tok);
    if (!r.ok) throw new Error("GitHub didn't accept the save (" + r.status + ").");
  }

  // ---------- presentations: numbered, dated, with the slides to download ----------
  function renderPresentations() {
    var P = (D.presentations || []).slice().sort(function (a, b) { return b.n - a.n; });
    app.innerHTML = meetTop("presentations") + (P.length ? '<ul class="pres">' + P.map(function (x) {
      var m = meetingById(x.meeting);
      var btns = "";
      if (x.view) btns += '<button type="button" class="btn" data-view="' + esc(x.view.path) + '">View ' + esc(x.view.label || "slides") + "</button>";
      if (x.file) btns += '<button type="button" class="btn" data-dl="' + esc(x.file.path) + '" data-name="' + esc(x.file.name) + '" data-type="' + esc(x.file.type || "") + '">Download ' + esc(x.file.label || "slides") + "</button>";
      if (x.link) btns += '<a class="btn ghost" href="' + esc(x.link.url) + '" target="_blank" rel="noopener">' + esc(x.link.label) + " ↗</a>";
      return '<li class="prescard" id="s-p' + x.n + '"><div class="pnum">#' + x.n + '</div><div class="pbody">' +
        '<p class="eyebrow">' + esc(fmtDate(x.date, true)) + (m ? " · " + fromLabel(m.id) : "") + "</p>" +
        "<h3>" + esc(x.title) + "</h3>" +
        (x.summary ? "<p>" + md(x.summary) + "</p>" : "") +
        '<ul class="meta">' + (x.slides ? "<li><b>Slides:</b> " + x.slides + "</li>" : "") + (x.presenters ? "<li><b>Presented by:</b> " + esc(x.presenters) + "</li>" : "") + "</ul>" +
        (x.note ? '<p class="small muted">' + md(x.note) + "</p>" : "") +
        (btns ? '<div class="pactions">' + btns + "</div>" : "") + "</div></li>";
    }).join("") + "</ul>" : '<p class="empty">No slides yet.</p>');
    wireViews(app);
    app.querySelectorAll("[data-dl]").forEach(function (b) {
      b.onclick = async function () {
        var label = b.textContent; b.disabled = true; b.textContent = "Decrypting…";
        try {
          var r = await fetch(b.getAttribute("data-dl") + "?t=" + Date.now(), { cache: "no-store" });
          var enc = await r.json();
          var bytes = await decryptBytes(enc, ss(SS_TEAM));
          var url = URL.createObjectURL(new Blob([bytes], { type: b.getAttribute("data-type") || "application/octet-stream" }));
          var a = document.createElement("a"); a.href = url; a.download = b.getAttribute("data-name"); document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        } catch (e) { toast("Couldn't open that file. Reload the page and try again.", true); }
        b.disabled = false; b.textContent = label;
      };
    });
    setActive("presentations");
  }
  async function decryptBytes(enc, pass) {
    var key = await deriveKey(pass, a2b(enc.salt), enc.iter);
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: a2b(enc.iv) }, key, a2b(enc.ct)));
  }

  // ---------- Saba's private plan ----------
  // Its own file, encrypted with a personal passphrase only Saba knows (the team passphrase can't open it).
  // The tab shows only in a browser where she has unlocked it once, or when she opens #solo directly.
  var SOLO_URL = "private/personal.json", SOLO_PATH = "research/" + ID + "/private/personal.json";
  var SS_SOLO = "sf_research_solo_" + ID, LS_SOLO = "sf_research_solo_here_" + ID;
  var S = null;
  function soloVisible() {
    try { if (localStorage.getItem(LS_SOLO) === "1") return true; } catch (e) {}
    return (location.hash || "").indexOf("#solo") === 0;
  }
  async function unlockSolo(pass) {
    var r = await fetch(SOLO_URL + "?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error("missing");
    S = JSON.parse(await decrypt(await r.json(), pass));
    ss(SS_SOLO, pass);
    try { localStorage.setItem(LS_SOLO, "1"); } catch (e) {}
  }
  function renderSolo(err) {
    setActive("solo");
    if (!S) {
      var saved = ss(SS_SOLO);
      if (saved && !err) { app.innerHTML = '<p class="muted small">Unlocking…</p>'; unlockSolo(saved).then(function () { renderShell(); renderSolo(); }, function () { ss(SS_SOLO, null); renderSolo(" "); }); return; }
      app.innerHTML = todoTop("solo") + '<div class="vault"><h3>Only you</h3><p>This plan uses your personal passphrase, not the team one, so only you can open it.</p>' +
        '<div class="vrow"><input id="soloPass" type="password" autocomplete="current-password" placeholder="Personal passphrase" aria-label="Personal passphrase">' +
        '<button type="button" class="btn" id="soloGo">Unlock</button></div>' + (err && err.trim() ? '<p class="err">' + esc(err) + "</p>" : "") + "</div>";
      var go = async function () {
        var b = $("soloGo"); b.disabled = true; b.textContent = "Unlocking…";
        try { await unlockSolo($("soloPass").value); renderShell(); renderSolo(); }
        catch (e) { renderSolo("That passphrase didn't work."); }
      };
      $("soloGo").onclick = go;
      $("soloPass").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      return;
    }
    var items = (S.todos || []).map(function (t, i) { return Object.assign({ _ref: "s:" + i }, t); });
    var open = items.filter(function (t) { return !t.done; }), done = items.filter(function (t) { return t.done; });
    var mins = open.reduce(function (a, t) { return a + (t.minutes || 0); }, 0);
    var today = localDay();
    app.innerHTML = todoTop("solo") +
      '<div class="box tldr"><span class="tag">' + esc(S.title || "My plan") + "</span>" + paras(S.intro || "") +
      (mins ? '<p class="small muted">About ' + (mins >= 60 ? Math.floor(mins / 60) + " h " + (mins % 60 ? (mins % 60) + " min" : "") : mins + " min") + " of work left.</p>" : "") + "</div>" +
      addForm(true) +
      '<h2 class="sec">To do · ' + open.length + "</h2>" + todoList(open, true, today) +
      (S.later && S.later.length ? '<h2 class="sec">Pushed to next week</h2><div class="box"><ul class="points">' + S.later.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<h2 class="sec">Done · ' + done.length + "</h2>" + todoList(done, true) +
      '<p class="small muted" style="margin-top:18px">Only on this browser and any other where you unlock it. <button type="button" class="linkbtn" id="soloHide">Hide this tab here</button></p>';
    wireAdd(true);
    $("soloHide").onclick = function () { try { localStorage.removeItem(LS_SOLO); } catch (e) {} ss(SS_SOLO, null); S = null; location.hash = "#todos"; renderShell(); };
  }

  // ---------- checking off to-dos (saved to GitHub, so the whole team sees it) ----------
  var SS_TOK = "sf_research_tok";
  var DATA_PATH = "research/" + ID + "/data.enc.json";
  function findTodo(data, ref) {
    var p = ref.split(":");
    if (p[0] === "t" || p[0] === "s") return (data.todos || [])[+p[1]];
    var m = (data.meetings || []).filter(function (x) { return x.id === p[1]; })[0];
    return m && (m.actions || [])[+p[2]];
  }
  function toast(msg, isErr) {
    var t = $("rtoast");
    if (!t) { t = document.createElement("div"); t.id = "rtoast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.className = isErr ? "err" : "";
    t.hidden = false; clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, isErr ? 6000 : 2500);
  }
  function plannerToken() {
    var v = ss(SS_TOK) || ss("sf_planner_tok");
    if (!v) { try { v = localStorage.getItem("sf_planner_tok"); } catch (e) {} }
    return v;
  }
  function askAdmin() {
    return new Promise(function (resolve, reject) {
      modal("<h2>Save your check-offs</h2><p>Ticking a to-do saves it for the whole team, so it needs your planner admin password once per tab.</p>" +
        '<label for="ckPw">Planner admin password</label><input id="ckPw" type="password" autocomplete="current-password">' +
        '<p class="err" id="ckErr" hidden></p><div class="mrow"><button type="button" class="btn ghost" id="ckNo">Cancel</button><button type="button" class="btn" id="ckGo">Save</button></div>');
      $("ckPw").focus();
      var go = async function () {
        var b = $("ckGo"); b.disabled = true; b.textContent = "Checking…";
        try { var tok = await getToken($("ckPw").value); ss(SS_TOK, tok); closeModal(); resolve(tok); }
        catch (e) { b.disabled = false; b.textContent = "Save"; var er = $("ckErr"); er.hidden = false; er.textContent = e.message; }
      };
      $("ckGo").onclick = go;
      $("ckPw").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      $("ckNo").onclick = function () { closeModal(); reject(new Error("cancelled")); };
    });
  }
  function saveToggle(ref, done, task) {
    return saveChange(ref, task, function (item) {
      item.done = done;
      if (done) item.doneOn = localDay(); else delete item.doneOn;
    }, done ? "done" : "reopened");
  }
  function localDay(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function saveChange(ref, task, change, what) {
    return saveData(ref.indexOf("s:") === 0, function (data) {
      var item = findTodo(data, ref);
      if (!item || item.task !== task) throw new Error("This to-do changed since the page loaded. Reload and try again.");
      change(item);
    }, what + " to-do");
  }
  // ---- Team to-dos live in their own private repo, so the team key can't touch the website.
  // private/team-token.json (in this site) = { token, repo, path }, encrypted with the team passphrase.
  var TEAM_KEY_URL = "private/team-token.json", TEAM_KEY_PATH = "research/" + ID + "/private/team-token.json";
  var teamKey = null;          // { token, repo, path } once unlocked
  var storeLoaded = false, keyChecked = false;
  async function loadTeamKey() {
    try {
      var r = await fetch(TEAM_KEY_URL + "?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) return null;
      teamKey = JSON.parse(await decrypt(await r.json(), ss(SS_TEAM)));
      return teamKey;
    } catch (e) { return null; }
  }
  function storePath() { return "/repos/" + teamKey.repo + "/contents/" + teamKey.path; }
  function viewOf(store) {        // the store, shaped like the page data so findTodo works on it
    var ids = (D.meetings || []).map(function (m) { return m.id; });
    Object.keys(store.actions || {}).forEach(function (k) { if (ids.indexOf(k) === -1) ids.push(k); });
    return { todos: store.todos || [], meetings: ids.map(function (id) { return { id: id, actions: (store.actions || {})[id] || [] }; }) };
  }
  function storeOfView(v) {
    var a = {}; v.meetings.forEach(function (m) { if (m.actions && m.actions.length) a[m.id] = m.actions; });
    return { v: 1, todos: v.todos, actions: a };
  }
  function storeFromPage() { return storeOfView({ todos: D.todos || [], meetings: (D.meetings || []).map(function (m) { return { id: m.id, actions: m.actions || [] }; }) }); }
  function applyStore(store) {
    D.todos = store.todos || [];
    (D.meetings || []).forEach(function (m) { m.actions = (store.actions || {})[m.id] || []; });
  }
  async function loadStore() {
    if (!(await loadTeamKey())) return;
    try {
      var r = await gh("GET", storePath(), null, teamKey.token);
      if (r.ok) {
        var j = await r.json();
        applyStore(JSON.parse(await decrypt(JSON.parse(td.decode(a2b(j.content))), ss(SS_TEAM))));
      }
      storeLoaded = true;
    } catch (e) { /* keep the page's copy */ }
  }
  async function saveStore(change, what) {
    var team = ss(SS_TEAM);
    for (var attempt = 0; attempt < 3; attempt++) {
      var r = await gh("GET", storePath(), null, teamKey.token);
      if (r.status === 401 || r.status === 403) throw new Error("The team key has expired or lost access. Saba can make a new one in the To-dos tab.");
      var store, sha = null;
      if (r.status === 404) {
        if (what !== "move the to-do list here") throw new Error("The team to-do list is missing from r001-todos. Ask Saba to redo the setup.");
        store = storeFromPage();          // the one-time setup: start from the page's list
      }
      else if (!r.ok) throw new Error("Couldn't reach GitHub (" + r.status + ").");
      else { var j = await r.json(); sha = j.sha; store = JSON.parse(await decrypt(JSON.parse(td.decode(a2b(j.content))), team)); }
      var view = viewOf(store);
      change(view);
      var out = await encrypt(JSON.stringify(storeOfView(view)), team);
      out.note = "Research 001 to-dos, encrypted with the team passphrase.";
      var body = { message: "To-dos: " + what, content: b2a(te.encode(JSON.stringify(out, null, 2) + "\n")) };
      if (sha) body.sha = sha;
      var w = await gh("PUT", storePath(), body, teamKey.token);
      if (w.ok) return;
      if (w.status === 409 || w.status === 422) continue;
      throw new Error("GitHub didn't accept the save (" + w.status + ").");
    }
    throw new Error("Couldn't save after a few tries. Reload and try again.");
  }

  async function saveData(solo, change, what) {
    if (!solo && teamKey) return saveStore(change, what);
    var team = ss(solo ? SS_SOLO : SS_TEAM);
    if (!team) throw new Error("Unlock the page again, then retry.");
    var tok = plannerToken() || await askAdmin();
    var path = "/repos/" + CFG.owner + "/" + CFG.repo + "/contents/" + (solo ? SOLO_PATH : DATA_PATH);
    for (var attempt = 0; attempt < 3; attempt++) {
      var r = await gh("GET", path + "?ref=" + CFG.branch, null, tok);
      if (r.status === 401) { ss(SS_TOK, null); tok = await askAdmin(); continue; }
      if (!r.ok) throw new Error("Couldn't reach GitHub (" + r.status + ").");
      var j = await r.json();
      var enc = JSON.parse(td.decode(a2b(j.content)));
      var data = JSON.parse(await decrypt(enc, team));
      change(data);
      var out = await encrypt(JSON.stringify(data), team);
      out.note = enc.note;
      var w = await gh("PUT", path, { message: solo ? "Research: update private notes" : "Research: " + what, content: b2a(te.encode(JSON.stringify(out, null, 2) + "\n")), sha: j.sha, branch: CFG.branch }, tok);
      if (w.ok) return;
      if (w.status === 409 || w.status === 422) continue;   // someone saved at the same moment: re-read and retry
      throw new Error("GitHub didn't accept the save (" + w.status + ").");
    }
    throw new Error("Couldn't save after a few tries. Reload and try again.");
  }
  var saving = Promise.resolve();
  function toggleTodo(ref) {
    var solo = ref.indexOf("s:") === 0;
    var item = findTodo(solo ? S : D, ref); if (!item) return;
    var task = item.task;
    var prevOn = item.doneOn;
    item.done = !item.done;
    var done = item.done;
    if (done) item.doneOn = localDay(); else delete item.doneOn;
    rerender();
    saving = saving.then(function () { return saveToggle(ref, done, task); }).then(function () {
      toast(solo ? (done ? "Checked off." : "Moved back to to-do.") : done ? "Checked off. The team sees it on their next refresh." : "Moved back to open.");
    }).catch(function (e) {
      item.done = !done; if (prevOn) item.doneOn = prevOn; else delete item.doneOn; rerender();
      if (e.message !== "cancelled") toast(e.message, true);
    });
  }
  function teamSetupBox() {
    return '<details class="addtodo teamsetup"><summary>Let the team passphrase edit to-dos (one-time setup, Saba)</summary>' +
      '<div class="setupbody"><p>Right now saving needs Saba’s admin password. This gives the team passphrase a key that can <b>only</b> change the to-do list, never the website.</p>' +
      '<ol class="points"><li>On GitHub, create a <b>private</b> repository named <code>r001-todos</code>. Tick “Add a README file.”</li>' +
      '<li>Go to Settings → Developer settings → Personal access tokens → <b>Fine-grained tokens</b> → Generate new token. Name it “R001 to-dos.” Expiration: up to a year.</li>' +
      '<li>Repository access: <b>Only select repositories</b> → <code>r001-todos</code>. Permissions → Repository → <b>Contents: Read and write</b>. Nothing else.</li>' +
      '<li>Generate, copy the token, and paste it here. It’s encrypted with the team passphrase before it’s saved.</li></ol>' +
      '<form id="tkForm" autocomplete="off"><input id="tkVal" type="password" placeholder="github_pat_…" aria-label="Fine-grained token" required>' +
      '<button class="btn" type="submit">Save team key</button></form></div></details>';
  }
  function wireTeamSetup() {
    var f = $("tkForm"); if (!f) return;
    f.onsubmit = async function (e) {
      e.preventDefault();
      var token = $("tkVal").value.trim(); if (!token) return;
      var b = f.querySelector("button"); b.disabled = true; b.textContent = "Checking…";
      try {
        var key = { token: token, repo: CFG.owner + "/r001-todos", path: "todos.enc.json" };
        var probe = await gh("GET", "/repos/" + key.repo, null, token);
        if (!probe.ok) throw new Error("That token can't open " + key.repo + " (" + probe.status + "). Check the repository name and its access.");
        var info = await probe.json();
        if (!info.permissions || !info.permissions.push) throw new Error("The token can read r001-todos but can't write to it. Give it Contents: Read and write.");
        // GitHub reports your account's role on a public repo, not the token's, so test a real write.
        // The bogus sha makes GitHub reject it either way: 409/422 = the token could write, 403/404 = it can't.
        var site = await gh("PUT", "/repos/" + CFG.owner + "/" + CFG.repo + "/contents/research/research-001/data.js",
          { message: "write check (never applied)", content: btoa("check"), sha: "0000000000000000000000000000000000000000" }, token);
        if (site.status !== 403 && site.status !== 404) throw new Error("This token can also edit your website. Make one limited to r001-todos only.");
        var enc = await encrypt(JSON.stringify(key), ss(SS_TEAM));
        enc.note = "Team key for the to-do list, encrypted with the team passphrase.";
        var tok = plannerToken() || await askAdmin();
        var path = "/repos/" + CFG.owner + "/" + CFG.repo + "/contents/" + TEAM_KEY_PATH;
        var cur = await gh("GET", path + "?ref=" + CFG.branch, null, tok);
        var body = { message: "Research: team key for to-dos", content: b2a(te.encode(JSON.stringify(enc, null, 2) + "\n")), branch: CFG.branch };
        if (cur.ok) body.sha = (await cur.json()).sha;
        var w = await gh("PUT", path, body, tok);
        if (!w.ok) throw new Error("GitHub didn't accept the save (" + w.status + ").");
        teamKey = key;
        await saveStore(function () {}, "move the to-do list here");      // creates the list in r001-todos
        storeLoaded = true;
        toast("Done. Anyone with the team passphrase can now add, tick, and reschedule to-dos.");
        renderTodos();
      } catch (er) {
        b.disabled = false; b.textContent = "Save team key";
        if (er.message !== "cancelled") toast(er.message, true);
      }
    };
  }
  var addOpen = { team: false, solo: false };
  function addForm(solo) {
    return '<details class="addtodo"' + (addOpen[solo ? "solo" : "team"] ? " open" : "") + '><summary>+ Add a to-do</summary><form id="addForm" autocomplete="off">' +
      '<label for="atTask">What needs doing</label><input id="atTask" required maxlength="300" placeholder="e.g. Email Juliana the pilot plot">' +
      '<div class="atrow">' +
      (solo ? "" : '<label>Who <select id="atWho"><option>Saba</option><option>Mobin</option><option selected>Both</option></select></label>') +
      '<label>Due <input id="atDue" type="date"></label>' +
      '<button class="btn" type="submit">Add</button></div><p class="small muted" style="margin:6px 0 0">Leave the date empty for “Not planned yet.”</p></form></details>';
  }
  function wireAdd(solo) {
    var f = $("addForm"); if (!f) return;
    f.parentNode.addEventListener("toggle", function () { addOpen[solo ? "solo" : "team"] = this.open; });
    f.onsubmit = function (e) {
      e.preventDefault();
      var t = { task: $("atTask").value.trim() };
      if (!t.task) return;
      if (!solo) t.owner = $("atWho").value;
      if ($("atDue").value) t.due = $("atDue").value;
      t.added = localDay();
      var target = solo ? (S.todos = S.todos || []) : (D.todos = D.todos || []);
      target.push(t);
      addOpen[solo ? "solo" : "team"] = true; rerender();
      saving = saving.then(function () {
        return saveData(solo, function (data) { (data.todos = data.todos || []).push(t); }, "added a to-do");
      }).then(function () { toast("Added." + (solo ? "" : " The team sees it on their next refresh.")); })
      .catch(function (er) {
        var i = target.indexOf(t); if (i >= 0) target.splice(i, 1); rerender();
        if (er.message !== "cancelled") toast(er.message, true);
      });
    };
  }
  function editDue(btn) {
    var ref = btn.getAttribute("data-due"), solo = ref.indexOf("s:") === 0;
    var item = findTodo(solo ? S : D, ref); if (!item) return;
    var box = document.createElement("span");
    box.className = "dueedit";
    box.innerHTML = '<input type="date" aria-label="Due date" value="' + esc(item.due || "") + '">' +
      '<button type="button" class="linkbtn" data-act="none">Not planned</button>' +
      '<button type="button" class="linkbtn" data-act="cancel">Cancel</button>';
    btn.replaceWith(box);
    var input = box.querySelector("input"); input.focus();
    try { input.showPicker && input.showPicker(); } catch (e) {}
    var done = false;
    function commit(val) {
      if (done) return; done = true;
      var old = item.due, task = item.task;
      if ((val || null) === (old || null)) { rerender(); return; }
      if (val) item.due = val; else delete item.due;
      rerender();
      saving = saving.then(function () {
        return saveChange(ref, task, function (it) { if (val) it.due = val; else delete it.due; }, "rescheduled");
      }).then(function () {
        toast(val ? "Due " + fmtDate(val) + ". Saved." : "Marked not planned yet. Saved.");
      }).catch(function (e) {
        if (old) item.due = old; else delete item.due; rerender();
        if (e.message !== "cancelled") toast(e.message, true);
      });
    }
    input.addEventListener("change", function () { if (input.value) commit(input.value); });
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") { done = true; rerender(); } if (e.key === "Enter" && input.value) commit(input.value); });
    box.querySelector('[data-act="none"]').onclick = function () { commit(null); };
    box.querySelector('[data-act="cancel"]').onclick = function () { done = true; rerender(); };
  }
  app.addEventListener("click", function (e) {
    var b = e.target.closest(".tick[data-ref]");
    if (b) return toggleTodo(b.getAttribute("data-ref"));
    var d = e.target.closest(".duebtn[data-due]");
    if (d) editDue(d);
  });

  // ---------- go ----------
  // keep the tabs pinned exactly under the menu bar, whatever its height
  var bar = document.querySelector("header.topbar");
  function fitTabs() { if (bar) document.documentElement.style.setProperty("--navh", Math.round(bar.getBoundingClientRect().height) + "px"); }
  if (bar && window.ResizeObserver) new ResizeObserver(fitTabs).observe(bar);
  window.addEventListener("load", fitTabs);
  var started = false;
  function start() {
    prep();
    renderShell();
    route();
    if (started) return;
    started = true;
    window.addEventListener("hashchange", route);
    loadPriv().then(function () {
      var h = (location.hash || "").slice(1).split("/");
      if (h[0] === "meetings" && h[1]) { if (h[2]) route(); else rerender(); }
    });
    if (LOCKED) loadStore().then(function () { keyChecked = true; if (storeLoaded) prep(); renderShell(); rerender(); });
  }
  if (!LOCKED) start();
  else {
    var saved = ss(SS_TEAM);
    if (saved) { app.innerHTML = '<p class="muted small">Unlocking…</p>'; unlockPage(saved, true); }
    else renderLockScreen();
  }
})();
