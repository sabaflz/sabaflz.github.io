/*
  study.js: the Study tab of the planner. A month/week calendar of study blocks for finals,
  with check-offs, light days, course filters and a day panel.

  StudyApp.start(data, { editable, onChange }) is called by ../sync.js after login or,
  for visitors, only when the study plan is set to "Everyone". Visitors get it read-only.

  data = { v: 1, active: "<term id>", terms: { "<term id>": TERM }, done: { "<term id>": [block ids] },
           light: { "<term id>": ["YYYY-MM-DD"] },
           moves: { "<term id>": { "<block id>": { k: "YYYY-MM-DD", s: "HH:MM", o: "<signature of the planned block>" } } },
           shelf: { "<term id>": true } }
  Plans pile up over the years, so only the plans that haven't ended yet get a tab. The rest move to
  the "Earlier plans" picker next to the tabs: one click away, nothing deleted, check-offs kept.
  shelf overrides that by hand: true shelves a plan that hasn't ended, false keeps an ended one on the
  tabs. A TERM may carry an optional kind ("finals", "midterms", "break", "semester") shown as a label.
  A move puts one block on another day or time without touching TERM.days, so "Put back" always works.
  If a restored plan changes the block a move points at, the signature no longer matches and the move is dropped.
  A TERM holds everything for one finals season (days, runway, notes, tips). It lives inside the
  encrypted study.json, never in a public file. New semester: use "Add a plan" in the admin bar with a file holding the new TERM,
  ask Claude to build one from the new calendar.
*/
window.StudyApp = { start: function (D, OPTS) {
  "use strict";
  var editable = !!(OPTS && OPTS.editable), onChange = OPTS && OPTS.onChange;
  D.terms = D.terms || {}; D.done = D.done || {}; D.light = D.light || {}; D.moves = D.moves || {}; D.shelf = D.shelf || {};
  var ids = Object.keys(D.terms).sort(function (a, b) { return D.terms[a].start < D.terms[b].start ? -1 : 1; });
  if (!ids.length) { $("viewArea").innerHTML = '<p class="sd-empty">No study plan yet. Log in as admin and use Restore to load a plan file.</p>'; return; }

  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var T, S, BASE, HOME, moves, START, END, done, light, filt, sel, view, weekStart, moveOpen = null, flash = null;
  var todayK = key(new Date());
  // Needs todayK, so it runs after it: picks the plan that covers today, else the next one to start.
  if (!D.terms[D.active]) D.active = pickDefault();

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function key(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function parse(k) { var a = k.split("-").map(Number); return new Date(a[0], a[1] - 1, a[2]); }
  function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function toMin(t) { var a = t.split(":").map(Number); return a[0] * 60 + a[1]; }
  function fmt(t) { var a = t.split(":").map(Number), h = a[0], m = a[1], ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return h + (m ? ":" + String(m).padStart(2, "0") : "") + " " + ap; }
  function inR(k, a, b) { return k >= a && k <= b; }
  function pref(n, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem("sf_study_" + n)); localStorage.setItem("sf_study_" + n, JSON.stringify(v)); } catch (e) { return null; } }
  function col(c) { return (T.courses[c] && T.courses[c].color) || "slate"; }
  function cname(c) { return (T.courses[c] && T.courses[c].name) || c; }
  function isStudy(b) { return !b.fixed && T.study.indexOf(b.c) >= 0; }
  function counts(b) { return !b.fixed && b.c !== "rest"; }
  function visible(k) { return (S[k] || []).filter(function (b) { return filt.has(b.c) && !(light.has(k) && !b.fixed && b.pri > 1); }); }
  function save() { D.done[T.id] = Array.from(done); D.light[T.id] = Array.from(light); D.moves[T.id] = moves; if (onChange) onChange(D); }

  /* ---------- moves: a block dragged to another day or time ---------- */
  function toT(m) { return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function sig(b) { return b.s + "|" + b.e + "|" + b.t; }
  function baseOf(id) { return HOME[id] ? BASE[HOME[id]].filter(function (b) { return b.id === id; })[0] : null; }
  function canMove(b) { return editable && !!b && !b.fixed && b.c !== "ex"; }
  function dayName(k) { var d = parse(k); return DOW[d.getDay()] + " " + MON[d.getMonth()] + " " + d.getDate(); }
  function findBlock(id) { var ks = Object.keys(S); for (var i = 0; i < ks.length; i++) { var b = S[ks[i]].filter(function (x) { return x.id === id; })[0]; if (b) return { k: ks[i], b: b }; } return null; }
  function cleanMoves(o) {
    var r = {}; if (o && typeof o === "object") Object.keys(o).forEach(function (id) {
      var m = o[id]; if (m && typeof m.k === "string" && /^\d\d:\d\d$/.test(m.s || "") && typeof m.o === "string") r[id] = { k: m.k, s: m.s, o: m.o };
    }); return r;
  }
  function applyMoves() {
    S = {}; Object.keys(BASE).forEach(function (k) { S[k] = BASE[k].map(function (b) { return Object.assign({}, b); }); });
    Object.keys(moves).forEach(function (id) {
      var m = moves[id], hk = HOME[id], b0 = baseOf(id);
      if (!b0 || b0.fixed || b0.c === "ex" || !S[m.k] || sig(b0) !== m.o) { delete moves[id]; return; }
      var i = S[hk].map(function (b) { return b.id; }).indexOf(id), b = S[hk].splice(i, 1)[0], dur = toMin(b.e) - toMin(b.s);
      b.s = m.s; b.e = toT(toMin(m.s) + dur); b.moved = 1; S[m.k].push(b);
    });
    Object.keys(S).forEach(function (k) { S[k].sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : 0; }); });
  }
  function setMove(id, k, min, quiet) {
    var b0 = baseOf(id); if (!canMove(b0) || !S[k]) return;
    var dur = toMin(b0.e) - toMin(b0.s); min = Math.max(0, Math.min(24 * 60 - dur - 1, min)); var s = toT(min);
    var cur = findBlock(id); if (cur && cur.k === k && cur.b.s === s) return;
    var prev = moves[id] || null;
    if (k === HOME[id] && s === b0.s) delete moves[id]; else moves[id] = { k: k, s: s, o: sig(b0) };
    applyMoves(); moveOpen = null;
    var clash = S[k].some(function (x) { return x.id !== id && toMin(x.s) < min + dur && toMin(x.e) > min; });
    flash = quiet ? { text: "Put back." } : { text: "Moved to " + dayName(k) + ", " + fmt(s) + "." + (clash ? " It overlaps another block." : ""), id: id, prev: prev };
    sel = k; if (view === "month" || key(weekStart) > k || key(addD(weekStart, 6)) < k) weekStart = addD(parse(k), -parse(k).getDay());
    save(); render();
  }
  function moveUI(b) {
    if (!canMove(b)) return "";
    if (moveOpen === b.id) {
      var cur = findBlock(b.id);
      return '<div class="sd-mvform"><select id="mvDay" aria-label="Move to day">' + Object.keys(BASE).sort().map(function (k) { return '<option value="' + k + '"' + (k === cur.k ? " selected" : "") + ">" + dayName(k) + "</option>"; }).join("") +
        '</select><input type="time" id="mvTime" step="900" value="' + b.s + '" aria-label="Start time"><button type="button" class="t-sm" data-mvsave="' + esc(b.id) + '">Save</button><button type="button" class="t-sm" data-mvcancel="1">Cancel</button></div>';
    }
    var b0 = baseOf(b.id);
    return '<div class="sd-mvrow"><button type="button" class="sd-lnk" data-mv="' + esc(b.id) + '">Move</button>' +
      (b.moved ? "<span>Moved from " + dayName(HOME[b.id]) + ", " + fmt(b0.s) + '</span><button type="button" class="sd-lnk" data-back="' + esc(b.id) + '">Put back</button>' : "") + "</div>";
  }

  function load(id) {
    D.active = id; T = D.terms[id]; BASE = T.days; HOME = {}; START = parse(T.start); END = parse(T.end);
    Object.keys(BASE).forEach(function (k) { BASE[k].forEach(function (b) { HOME[b.id] = k; }); });
    moves = cleanMoves(D.moves[id]); moveOpen = null; flash = null; applyMoves();
    done = new Set(D.done[id] || []); light = new Set(D.light[id] || []);
    var f = pref("filters_" + id); filt = new Set(Array.isArray(f) ? f : Object.keys(T.courses));
    sel = inR(todayK, T.start, T.end) ? todayK : T.start;
    view = pref("view") === "week" ? "week" : "month";
    weekStart = addD(parse(sel), -parse(sel).getDay());
  }

  /* ---------- plan tabs and the earlier-plans picker ---------- */
  // A plan is shelved once it has ended, unless shelf says otherwise. Shelved plans keep all their
  // data and stay one click away in the picker; nothing here ever removes a plan.
  function shelved(id) {
    if (typeof D.shelf[id] === "boolean") return D.shelf[id];
    return D.terms[id].end < todayK;
  }
  function pickDefault() {
    var live = ids.filter(function (id) { return !shelved(id); });
    var now = live.filter(function (id) { return inR(todayK, D.terms[id].start, D.terms[id].end); });
    if (now.length) return now[0];
    var next = live.filter(function (id) { return D.terms[id].start > todayK; });
    if (next.length) return next[0];
    if (live.length) return live[live.length - 1];
    return ids[ids.length - 1];
  }
  function planLabel(id) {
    var t = D.terms[id];
    return t.name + (t.kind ? " \u00b7 " + t.kind : "");
  }
  function renderTerms() {
    var el = $("termTabs");
    if (ids.length < 2) { el.hidden = true; return; }
    el.hidden = false;
    // The active plan always gets a tab, even when it is shelved, so you can see where you are.
    var tabs = ids.filter(function (id) { return !shelved(id) || id === T.id; });
    var earlier = ids.filter(function (id) { return shelved(id) && id !== T.id; }).reverse();
    var h = tabs.map(function (id) {
      return '<button type="button" role="tab" data-term="' + esc(id) + '" aria-selected="' + (id === T.id) + '"' +
        (shelved(id) ? ' class="past"' : "") + ">" + esc(planLabel(id)) + "</button>";
    }).join("");
    if (earlier.length) {
      h += '<label class="sd-pick"><span class="vh">Earlier plans</span>' +
        '<select id="planPick"><option value="">Earlier plans (' + earlier.length + ")</option>" +
        earlier.map(function (id) { return '<option value="' + esc(id) + '">' + esc(planLabel(id)) + "</option>"; }).join("") +
        "</select></label>";
    }
    if (editable) {
      h += '<button type="button" class="sd-shelfbtn" id="shelfBtn">' +
        (shelved(T.id) ? "Keep on the tabs" : "Move to earlier plans") + "</button>";
    }
    el.innerHTML = h;
  }

  /* ---------- header ---------- */
  function daysTo(k) { return Math.ceil((parse(k) - parse(todayK)) / 864e5); }
  function renderCounts() {
    var all = Object.keys(S).reduce(function (a, k) { return a.concat(S[k]); }, []).filter(counts);
    var hrs = all.reduce(function (a, b) { return a + toMin(b.e) - toMin(b.s); }, 0) / 60;
    $("counts").innerHTML = (T.countdowns || []).map(function (c) {
      var n = daysTo(c[0]);
      var dd = parse(c[0]), when = DOW[dd.getDay()] + " " + MON[dd.getMonth()] + " " + dd.getDate();
      return '<div class="sd-count' + (n >= 0 && n <= 7 ? " hot" : "") + '"><b>' + (n < 0 ? "Done" : n === 0 ? "Today" : n + (n === 1 ? " day" : " days")) + "</b><span>" + (n <= 0 ? esc(c[1]) : "until " + esc(c[1])) + " · " + when + "</span></div>";
    }).join("") + '<div class="sd-count"><b>' + Math.round(hrs) + ' hrs</b><span>of study planned</span></div>';
    $("studyTitle").textContent = T.title || "Finals Runway";
    $("studyLede").textContent = T.lede || "";
    $("studyTerm").textContent = T.name + " · " + MON[START.getMonth()] + " " + START.getDate() + " → " + MON[END.getMonth()] + " " + END.getDate();
    if (shelved(T.id)) $("studyTerm").textContent += " \u00b7 earlier plan";
  }

  function renderRunway() {
    var span = (END - START) / 864e5 + 1;
    function pos(k) { return ((parse(k) - START) / 864e5) / span * 100; }
    var now = inR(todayK, T.start, T.end) ? '<div class="sd-now" style="left:' + (pos(todayK) + 50 / span) + '%"></div>' : "";
    $("runway").innerHTML = (T.runway || []).map(function (lane) {
      return '<div class="sd-lane"><div class="sd-lab">' + esc(lane.label) + '</div><div class="sd-track">' +
        lane.segs.map(function (g) {
          var w = pos(key(addD(parse(g[1]), 1))) - pos(g[0]);
          return '<div class="sd-seg c-' + g[3] + '" style="left:' + pos(g[0]) + "%;width:" + w + '%" title="' + esc(g[2]) + '">' + esc(g[2]) + "</div>";
        }).join("") + now + "</div></div>";
    }).join("") +
      '<div class="sd-ticks">' + (T.ticks || []).map(function (k) { var d = parse(k); return '<span style="left:' + (pos(k) + 50 / span) + '%">' + MON[d.getMonth()] + " " + d.getDate() + "</span>"; }).join("") + "</div>";
  }

  /* ---------- controls ---------- */
  function renderControls() {
    $("vMonth").setAttribute("aria-pressed", view === "month");
    $("vWeek").setAttribute("aria-pressed", view === "week");
    $("sdChips").innerHTML = T.filters.map(function (c) {
      return '<button type="button" class="sd-chip" data-c="' + c + '" aria-pressed="' + filt.has(c) + '"><i class="c-' + col(c) + '"></i>' + esc(cname(c)) + "</button>";
    }).join("");
  }

  /* ---------- month ---------- */
  function dayTag(k) {
    var t = (T.tags || []).filter(function (g) { return inR(k, g[0], g[1]); })[0];
    if (t) return '<span class="sd-tag c-' + t[3] + '">' + esc(t[2]) + "</span>";
    if (light.has(k)) return '<span class="sd-tag c-green">Light</span>';
    return "";
  }
  function dayDone(k) { var st = (S[k] || []).filter(isStudy); return st.length ? st.filter(function (b) { return done.has(b.id); }).length / st.length : 0; }
  function renderMonth() {
    var first = addD(START, -START.getDay()), last = addD(END, 6 - END.getDay());
    var h = '<div class="sd-month"><div class="sd-mhead">' + DOW.map(function (d) { return "<div>" + d + "</div>"; }).join("") + '</div><div class="sd-mgrid">';
    for (var d = new Date(first); d <= last; d = addD(d, 1)) {
      var k = key(d);
      if (!S[k]) { h += '<div class="sd-cell out"><div class="sd-r1"><span class="sd-dn">' + d.getDate() + "</span></div></div>"; continue; }
      var v = visible(k);
      h += '<button type="button" class="sd-cell' + (k === sel ? " sel" : "") + (k === todayK ? " today" : "") + '" data-k="' + k + '" aria-label="' + DOW[d.getDay()] + " " + MON[d.getMonth()] + " " + d.getDate() + '">' +
        '<div class="sd-r1"><span class="sd-dn">' + d.getDate() + "</span>" + (d.getDate() === 1 || k === T.start ? '<span class="sd-mon">' + MON[d.getMonth()] + "</span>" : dayTag(k)) + "</div>" +
        v.slice(0, 4).map(function (b) { return '<div class="sd-pill c-' + col(b.c) + (done.has(b.id) ? " done" : "") + (b.moved ? " moved" : "") + '"' + (canMove(b) ? ' data-drag="' + esc(b.id) + '"' : "") + ">" + (b.fixed ? "" : esc(cname(b.c)) + " · ") + esc(b.t) + "</div>"; }).join("") +
        (v.length > 4 ? '<div class="sd-more">+' + (v.length - 4) + " more</div>" : "") +
        '<div class="sd-dots">' + v.map(function (b) { return '<i class="c-' + col(b.c) + '"></i>'; }).join("") + "</div>" +
        '<div class="sd-mbar"><i style="width:' + dayDone(k) * 100 + '%"></i></div></button>';
    }
    return h + "</div></div>";
  }

  /* ---------- week ---------- */
  function renderWeek() {
    var H0 = 8, H1 = 23, PX = 44, days = [];
    for (var i = 0; i < 7; i++) days.push(addD(weekStart, i));
    var label = MON[days[0].getMonth()] + " " + days[0].getDate() + " to " + MON[days[6].getMonth()] + " " + days[6].getDate();
    var h = '<div class="sd-week"><div class="sd-wnav"><button type="button" class="t-sm" id="wPrev"' + (key(days[0]) <= T.start ? " disabled" : "") + '>Previous</button><b>' + label +
      '</b><button type="button" class="t-sm" id="wNext"' + (key(days[6]) >= T.end ? " disabled" : "") + '>Next</button></div><div class="sd-wscroll"><div class="sd-wgrid">';
    h += '<div><div class="sd-wh">&nbsp;<b>&nbsp;</b></div><div class="sd-wcol hrs" style="height:' + (H1 - H0) * PX + 'px">';
    for (i = 0; i < H1 - H0; i++) h += '<span class="sd-hl" style="top:' + i * PX + 'px">' + ((H0 + i) % 12 || 12) + (H0 + i < 12 ? "a" : "p") + "</span>";
    h += "</div></div>";
    days.forEach(function (d) {
      var k = key(d);
      h += '<div><button type="button" class="sd-wh' + (k === todayK ? " today" : "") + '" data-k="' + k + '">' + DOW[d.getDay()] + "<b>" + d.getDate() + '</b></button><div class="sd-wcol"' + (S[k] ? ' data-col="' + k + '"' : "") + ' style="height:' + (H1 - H0) * PX + 'px">';
      for (var j = 0; j < H1 - H0; j++) h += '<div class="sd-hour" style="top:' + j * PX + 'px"></div>';
      if (S[k]) visible(k).forEach(function (b) {
        var top = (toMin(b.s) / 60 - H0) * PX, ht = Math.max(18, (toMin(b.e) - toMin(b.s)) / 60 * PX - 2);
        if (top < 0) return;
        h += '<button type="button" class="sd-blk c-' + col(b.c) + (done.has(b.id) ? " done" : "") + (b.moved ? " moved" : "") + '" data-k="' + k + '"' + (canMove(b) ? ' data-drag="' + esc(b.id) + '"' : "") + ' style="top:' + top + "px;height:" + ht + 'px"><b>' + fmt(b.s) + "</b><span>" + (b.fixed ? "" : esc(cname(b.c)) + ": ") + esc(b.t) + "</span></button>";
      });
      h += "</div></div>";
    });
    return h + "</div></div></div>";
  }

  /* ---------- day panel ---------- */
  function renderDay() {
    var d = parse(sel), k = sel, list = S[k] || [], lt = light.has(k);
    var mins = list.filter(counts).filter(function (b) { return !(lt && b.pri > 1); }).reduce(function (a, b) { return a + toMin(b.e) - toMin(b.s); }, 0);
    var h = '<div class="sd-dayhead"><div><p class="eyebrow">' + DOW[d.getDay()] + " · " + Math.round(mins / 6) / 10 + "h of study</p><h2>" + MON[d.getMonth()] + " " + d.getDate() + "</h2></div>" + dayTag(k) + "</div>";
    if (T.notes && T.notes[k]) h += '<p class="sd-note">' + esc(T.notes[k]) + "</p>";
    h += '<div class="sd-items">';
    list.filter(function (b) { return filt.has(b.c); }).forEach(function (b) {
      var skip = lt && !b.fixed && b.pri > 1, cid = "cb-" + b.id.replace(/[^\w-]/g, "_");
      if (skip) return;
      h += '<div class="sd-item' + (b.fixed ? " fixed" : "") + (done.has(b.id) ? " done" : "") + (skip ? " skip" : "") + '">' +
        (b.c === "rest" ? "<span></span>" : '<input type="checkbox" id="' + cid + '" data-id="' + esc(b.id) + '"' + (done.has(b.id) ? " checked" : "") + (editable ? "" : " disabled") + ' aria-label="Mark ' + esc(b.fixed ? b.t : cname(b.c) + " block") + ' done">') +
        '<label for="' + cid + '"><span class="sd-t">' + fmt(b.s) + " to " + fmt(b.e) + (b.pri === 3 ? " · optional" : "") + (skip ? " · skipped on light day" : "") + "</span>" +
        '<span class="sd-c tc-' + col(b.c) + '">' + esc(cname(b.c)) + '</span><span class="sd-d">' + esc(b.t) + "</span>" + (b.n ? '<span class="sd-n">' + esc(b.n) + "</span>" : "") + "</label>" + moveUI(b) + "</div>";
    });
    var drop = list.filter(function (b) { return !b.fixed && b.pri > 1; });
    var dropH = Math.round(drop.reduce(function (a, b) { return a + toMin(b.e) - toMin(b.s); }, 0) / 6) / 10;
    var nb = drop.length + " block" + (drop.length === 1 ? "" : "s") + " (" + dropH + "h)";
    var msg = lt ? "Light day on: " + nb + " dropped. Deadline, quiz and exam blocks stay."
      : drop.length ? "A light day drops " + nb + " and keeps deadline, quiz and exam blocks." : "Nothing to drop today: every block is a deadline, quiz or exam block.";
    h += '</div>' + (editable ? '<p class="sd-lightnote' + (lt ? " on" : "") + '">' + msg + "</p>" : "") +
      '<div class="sd-dayctl">' + (editable ? '<button type="button" class="t-sm' + (lt ? " on" : "") + '" id="lightBtn"' + (!lt && !drop.length ? " disabled" : "") + ">" + (lt ? "Turn light day off" : "Make it a light day") + "</button>" : "") +
      '<button type="button" class="t-sm" id="copyBtn">Copy day as text</button>' + (editable && Object.keys(moves).length ? '<button type="button" class="t-sm" id="resetMoves">Undo all moves (' + Object.keys(moves).length + ")</button>" : "") +
      '</div><p class="sd-toast" id="sdToast" aria-live="polite">' + (flash ? esc(flash.text) + (flash.id ? ' <button type="button" class="sd-lnk" id="undoBtn">Undo</button>' : "") : "") + "</p>";
    $("dayPanel").innerHTML = h;
  }

  /* ---------- progress, tips ---------- */
  function renderBottom() {
    var all = Object.keys(S).reduce(function (a, k) { return a.concat(S[k]); }, []).filter(isStudy);
    $("progress").innerHTML = T.study.map(function (c) {
      var b = all.filter(function (x) { return x.c === c; }), dn = b.filter(function (x) { return done.has(x.id); }).length;
      var hr = b.reduce(function (a, x) { return a + toMin(x.e) - toMin(x.s); }, 0) / 60, p = b.length ? dn / b.length : 0;
      return '<div class="sd-prog"><span>' + esc(cname(c)) + '</span><div class="sd-bar"><i class="c-' + col(c) + '" style="width:' + p * 100 + '%"></i></div><span class="sd-v">' + dn + "/" + b.length + " · " + Math.round(hr) + "h</span></div>";
    }).join("") + (function () {
      var fx = Object.keys(S).reduce(function (a, k) { return a.concat(S[k]); }, []).filter(function (b) { return b.fixed && b.c !== "ex"; });
      var fd = fx.filter(function (b) { return done.has(b.id); }).length;
      return '<div class="sd-prog"><span>Classes + events</span><div class="sd-bar"><i class="c-grey" style="width:' + (fx.length ? fd / fx.length * 100 : 0) + '%"></i></div><span class="sd-v">' + fd + "/" + fx.length + "</span></div>";
    })();
    $("tips").innerHTML = (T.tips || []).map(function (t) { return "<li><b>" + esc(t[0]) + "</b> " + esc(t[1]) + "</li>"; }).join("");
    $("checks").innerHTML = (T.checks || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    $("calNote").textContent = T.calendar ? "These blocks are also in my Google Calendar (" + T.calendar + ")." : "";
  }

  function render() {
    renderCounts(); renderControls();
    $("viewArea").innerHTML = view === "month" ? renderMonth() : renderWeek();
    renderDay(); renderBottom();
  }

  /* ---------- events ---------- */
  var root = $("studyRoot");
  root.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    if (t.dataset.term) { load(t.dataset.term); renderTerms(); renderRunway(); render(); return; }
    if (t.id === "shelfBtn" && editable) {
      D.shelf[T.id] = !shelved(T.id);
      if (D.shelf[T.id] === (D.terms[T.id].end < todayK)) delete D.shelf[T.id];
      save(); renderTerms(); return;
    }
    if (t.id === "vMonth" || t.id === "vWeek") { view = t.id === "vWeek" ? "week" : "month"; pref("view", view); render(); return; }
    if (t.dataset.c) { var c = t.dataset.c; filt.has(c) ? filt.delete(c) : filt.add(c); pref("filters_" + T.id, Array.from(filt)); render(); return; }
    if (t.dataset.mv) { moveOpen = t.dataset.mv; renderDay(); var f = $("mvDay"); if (f) f.focus(); return; }
    if (t.dataset.mvcancel) { moveOpen = null; renderDay(); return; }
    if (t.dataset.mvsave) { var tv = $("mvTime").value; if (/^\d\d:\d\d/.test(tv)) setMove(t.dataset.mvsave, $("mvDay").value, toMin(tv.slice(0, 5))); return; }
    if (t.dataset.back) { var b0 = baseOf(t.dataset.back); if (b0) setMove(t.dataset.back, HOME[t.dataset.back], toMin(b0.s), true); return; }
    if (t.id === "undoBtn" && flash && flash.id) { if (flash.prev) moves[flash.id] = flash.prev; else delete moves[flash.id]; applyMoves(); flash = { text: "Move undone." }; save(); render(); return; }
    if (t.id === "resetMoves" && editable) { moves = {}; applyMoves(); flash = { text: "All blocks are back where the plan put them." }; save(); render(); return; }
    if (t.dataset.k) {
      flash = null; moveOpen = null; sel = t.dataset.k; if (view === "month") weekStart = addD(parse(sel), -parse(sel).getDay()); render();
      if (window.innerWidth < 980) $("dayPanel").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (t.id === "wPrev") { weekStart = addD(weekStart, -7); render(); return; }
    if (t.id === "wNext") { weekStart = addD(weekStart, 7); render(); return; }
    if (t.id === "lightBtn" && editable) { light.has(sel) ? light.delete(sel) : light.add(sel); save(); render(); return; }
    if (t.id === "copyBtn") {
      var d = parse(sel), lt = light.has(sel);
      var txt = DOW[d.getDay()] + " " + MON[d.getMonth()] + " " + d.getDate() + "\n" + (S[sel] || []).filter(function (b) { return !(lt && !b.fixed && b.pri > 1); })
        .map(function (b) { return fmt(b.s) + "-" + fmt(b.e) + "  " + cname(b.c) + ": " + b.t; }).join("\n");
      var toast = $("sdToast");
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast.textContent = "Copied."; }, function () { toast.textContent = "Couldn't copy here. Select the list above instead."; });
    }
  });
  root.addEventListener("change", function (e) {
    if (e.target.id === "planPick") {
      var pid = e.target.value;
      if (pid && D.terms[pid]) { load(pid); renderTerms(); renderRunway(); render(); }
      return;
    }
    var cb = e.target; if (!cb.dataset || !cb.dataset.id || !editable) return;
    cb.checked ? done.add(cb.dataset.id) : done.delete(cb.dataset.id); save(); render();
  });

  /* ---------- drag and drop (mouse, trackpad, pen). On touch screens use Move in the day panel. ---------- */
  (function () {
    if (!editable) return;
    var area = $("viewArea"), H0 = 8, H1 = 23, PX = 44, st = null, mute = false;
    function clear() {
      if (!st) return; if (st.ghost) st.ghost.remove(); if (st.prev) st.prev.remove(); if (st.hot) st.hot.classList.remove("drop");
      Array.prototype.forEach.call(document.querySelectorAll(".sd-dragging"), function (e) { e.classList.remove("sd-dragging"); });
      document.documentElement.classList.remove("sd-is-dragging"); st = null;
    }
    function target(e) {
      var el = document.elementFromPoint(e.clientX, e.clientY); if (!el) return null;
      var c = el.closest(".sd-wcol[data-col]");
      if (c) { var r = c.getBoundingClientRect(), m = H0 * 60 + Math.round(((e.clientY - st.dy - r.top) / PX * 60) / 15) * 15; m = Math.max(H0 * 60, Math.min(H1 * 60 - st.dur, m)); return { k: c.getAttribute("data-col"), m: m, col: c }; }
      var cell = el.closest(".sd-cell[data-k]"); if (cell) return { k: cell.getAttribute("data-k"), m: null, cell: cell };
      return null;
    }
    area.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch" || e.button !== 0) return;
      var el = e.target.closest("[data-drag]"); if (!el || !area.contains(el)) return;
      var cur = findBlock(el.getAttribute("data-drag")); if (!cur) return;
      var r = el.getBoundingClientRect();
      st = { id: cur.b.id, el: el, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, on: false, dur: toMin(cur.b.e) - toMin(cur.b.s), start: toMin(cur.b.s), inWeek: !!el.closest(".sd-wcol") };
    });
    window.addEventListener("pointermove", function (e) {
      if (!st) return;
      if (!st.on) {
        if (Math.abs(e.clientX - st.x) + Math.abs(e.clientY - st.y) < 6) return;
        st.on = true; document.documentElement.classList.add("sd-is-dragging"); st.el.classList.add("sd-dragging");
        var cs = getComputedStyle(st.el), g = document.createElement("div"); g.className = "sd-ghost"; g.textContent = st.el.textContent;
        g.style.background = cs.backgroundColor; g.style.color = cs.color; g.style.borderLeftColor = cs.borderLeftColor; document.body.appendChild(g); st.ghost = g;
        if (!st.inWeek) st.dy = 10;
      }
      e.preventDefault();
      if (e.clientY > window.innerHeight - 48) window.scrollBy(0, 14); else if (e.clientY < 48) window.scrollBy(0, -14);
      st.ghost.style.left = (e.clientX - Math.min(st.dx, 40)) + "px"; st.ghost.style.top = (e.clientY - Math.min(st.dy, 12)) + "px";
      var t = target(e);
      if (st.hot && (!t || t.cell !== st.hot)) { st.hot.classList.remove("drop"); st.hot = null; }
      if (st.prev && (!t || !t.col || st.prev.parentNode !== t.col)) { st.prev.remove(); st.prev = null; }
      if (t && t.cell) { t.cell.classList.add("drop"); st.hot = t.cell; }
      if (t && t.col) {
        if (!st.prev) { st.prev = document.createElement("div"); st.prev.className = "sd-dropprev"; t.col.appendChild(st.prev); }
        st.prev.style.top = (t.m / 60 - H0) * PX + "px"; st.prev.style.height = Math.max(18, st.dur / 60 * PX - 2) + "px"; st.prev.textContent = fmt(toT(t.m)) + " to " + fmt(toT(t.m + st.dur));
      }
    });
    function quiet() { mute = true; setTimeout(function () { mute = false; }, 80); }
    window.addEventListener("pointerup", function (e) {
      if (!st) return; if (!st.on) { st = null; return; }
      var t = target(e), id = st.id, start = st.start; clear(); quiet();
      if (t) setMove(id, t.k, t.m == null ? start : t.m);
    });
    window.addEventListener("pointercancel", clear);
    window.addEventListener("keydown", function (e) { if (e.key === "Escape" && st && st.on) { clear(); quiet(); } });
    area.addEventListener("click", function (e) { if (mute) { e.stopPropagation(); e.preventDefault(); } }, true);
  })();

  load(D.active); renderTerms(); renderRunway(); render();
} };
