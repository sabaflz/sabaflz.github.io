/*
  opps.js: the Opportunities tab of the planner. A tracker for flyers, emails and
  announcements, each with a verdict (do it / maybe / skip), a reason and a next step.

  OppsApp.start(data, { editable, onChange }) is called by ../sync.js after login or, for
  visitors, only when this tab is set to "Everyone". Visitors get it read-only.

  data = { v: 1, items: [ITEM], refs: [{ id, title, body }] }
  ITEM = { id, added: "YYYY-MM-DD", title, when: "free text", date: "YYYY-MM-DD" (the day it
           happens or is due; optional), until: "YYYY-MM-DD" (last day, for ranges; optional),
           verdict: "do" | "maybe" | "skip", why, next, link, where,
           status: "open" | "going" | "done" | "skipped", note: "my own note" }

  Everything lives in the encrypted planner/data/opportunities.json, never in a public file.
  "Import update" merges a file Claude made: new items are added, and for items already here
  the description is refreshed while your status and notes are kept.
*/
window.OppsApp = { start: function (D, OPTS) {
  "use strict";
  var editable = !!(OPTS && OPTS.editable), onChange = OPTS && OPTS.onChange;
  D.items = Array.isArray(D.items) ? D.items : []; D.refs = Array.isArray(D.refs) ? D.refs : [];

  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var VERDICT = { "do": "Do it", "maybe": "If free", "skip": "Skip" };
  var STATUS = [["open", "Open"], ["going", "Doing it"], ["done", "Done"], ["skipped", "Skipped"]];
  var filt = "all";
  try { filt = localStorage.getItem("sf_opps_filter") || "all"; } catch (e) {}

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function key(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(k) { var p = String(k).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function isDate(k) { return /^\d{4}-\d{2}-\d{2}$/.test(k || ""); }
  function nice(k) { var d = parse(k); return DOW[d.getDay()] + " " + MON[d.getMonth()] + " " + d.getDate(); }
  function daysTo(k) { return Math.round((parse(k) - parse(key(new Date()))) / 86400000); }
  function safeLink(u) { return /^https:\/\//i.test(u || "") ? u : ""; }
  function save() { if (onChange) onChange(D); }
  function uid() { return "o" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); }

  /* An open item whose last day has gone by counts as passed. */
  function lastDay(it) { return isDate(it.until) ? it.until : isDate(it.date) ? it.date : null; }
  function passed(it) { var l = lastDay(it); return !!l && daysTo(l) < 0; }
  function bucket(it) {
    if (it.status === "done" || it.status === "skipped") return "closed";
    if (passed(it)) return "passed";
    return "open";
  }
  function soon(it) {
    if (!isDate(it.date)) return "";
    var n = daysTo(it.date), l = lastDay(it);
    if (n > 0) return n === 1 ? "tomorrow" : "in " + n + " days";
    if (n === 0) return "today";
    if (l && daysTo(l) >= 0) return "on now";
    return "";
  }

  function card(it) {
    var b = bucket(it), link = safeLink(it.link), when = it.when || (isDate(it.date) ? nice(it.date) : "No date");
    var s = soon(it), urgent = b === "open" && isDate(it.date) && daysTo(it.date) <= 2 && daysTo(lastDay(it)) >= 0 && it.verdict !== "skip";
    var h = '<article class="op-card v-' + esc(it.verdict || "maybe") + (b !== "open" ? " is-closed" : "") + '" data-id="' + esc(it.id) + '">' +
      '<div class="op-head"><span class="op-verdict">' + esc(VERDICT[it.verdict] || "If free") + '</span>' +
      '<h3>' + esc(it.title) + '</h3></div>' +
      '<p class="op-when">' + esc(when) + (it.where ? " · " + esc(it.where) : "") +
        (s && b === "open" ? ' <span class="op-soon' + (urgent ? " urgent" : "") + '">' + esc(s) + '</span>' : "") +
        (b === "passed" ? ' <span class="op-soon">passed</span>' : "") + '</p>' +
      (it.why ? '<p class="op-why">' + esc(it.why) + '</p>' : "") +
      (it.next ? '<p class="op-next"><b>Next:</b> ' + esc(it.next) + '</p>' : "") +
      (link ? '<p class="op-link"><a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">Open link</a></p>' : "");
    if (editable) {
      h += '<div class="op-foot"><div class="op-status" role="group" aria-label="Status">' +
        STATUS.map(function (st) { return '<button type="button" data-status="' + st[0] + '" aria-pressed="' + ((it.status || "open") === st[0]) + '">' + st[1] + '</button>'; }).join("") +
        '</div><button type="button" class="op-x" data-remove aria-label="Remove ' + esc(it.title) + '">Remove</button></div>' +
        '<label class="op-note"><span>My note</span><textarea rows="1" data-note placeholder="Add a note">' + esc(it.note || "") + '</textarea></label>';
    } else if (it.note) h += '<p class="op-why"><b>Note:</b> ' + esc(it.note) + '</p>';
    return h + '</article>';
  }

  function section(title, list, hint) {
    if (!list.length) return "";
    return '<section class="op-sec"><h2>' + esc(title) + ' <span class="op-n">' + list.length + '</span></h2>' +
      (hint ? '<p class="op-hint">' + esc(hint) + '</p>' : "") + '<div class="op-grid">' + list.map(card).join("") + '</div></section>';
  }

  function render() {
    var items = D.items.filter(function (it) { return filt === "all" || it.verdict === filt; });
    function byDate(a, b) { var x = isDate(a.date) ? a.date : "9999", y = isDate(b.date) ? b.date : "9999"; return x < y ? -1 : x > y ? 1 : 0; }
    /* Soonest first; something already under way counts as today. Same day: Do it, then If free, then Skip. */
    var today = key(new Date()), RANK = { "do": 0, "maybe": 1, "skip": 2 };
    function eff(it) { return isDate(it.date) ? (it.date < today ? today : it.date) : "9999"; }
    function byNext(a, b) { var x = eff(a), y = eff(b); if (x !== y) return x < y ? -1 : 1; var r = (RANK[a.verdict] || 1) - (RANK[b.verdict] || 1); return r || byDate(a, b); }
    var open = items.filter(function (it) { return bucket(it) === "open"; }).sort(byNext);
    var dated = open.filter(function (it) { return isDate(it.date); }), undated = open.filter(function (it) { return !isDate(it.date); });
    var closed = items.filter(function (it) { return bucket(it) !== "open"; }).sort(function (a, b) { return -byDate(a, b); });

    var all = D.items.filter(function (it) { return bucket(it) === "open"; });
    var act = all.filter(function (it) { return it.verdict === "do" && (it.status || "open") === "open"; }).length;
    var nextUp = all.filter(function (it) { return isDate(it.date) && it.verdict !== "skip" && daysTo(lastDay(it)) >= 0; }).sort(byNext)[0];
    $("opCounts").innerHTML =
      '<div class="op-count"><b>' + all.length + '</b><span>open</span></div>' +
      '<div class="op-count"><b>' + act + '</b><span>marked "Do it", not started</span></div>' +
      '<div class="op-count wide"><b>' + (nextUp ? esc(nextUp.title) : "Nothing dated") + '</b><span>' + (nextUp ? "next up · " + esc(nice(eff(nextUp))) + (soon(nextUp) ? " · " + esc(soon(nextUp)) : "") : "no upcoming dates") + '</span></div>';

    $("opChips").innerHTML = [["all", "All"], ["do", "Do it"], ["maybe", "If free"], ["skip", "Skip"]].map(function (c) {
      return '<button type="button" data-filter="' + c[0] + '" aria-pressed="' + (filt === c[0]) + '">' + c[1] + '</button>';
    }).join("");

    var html = section("Coming up", dated) + section("Anytime", undated, "No date or deadline.") +
      section("Done or passed", closed);
    if (!D.items.length) html = '<p class="op-empty">Nothing tracked yet.' + (editable ? ' Use "Import update" to load a file from Claude, or add one yourself.' : "") + '</p>';
    else if (!html) html = '<p class="op-empty">Nothing with this filter.</p>';
    $("opList").innerHTML = html;

    $("opRefs").innerHTML = D.refs.length ? '<h2>Keep in mind</h2>' + D.refs.map(function (r) {
      return '<details class="op-ref"><summary>' + esc(r.title) + '</summary><p>' + esc(r.body) + '</p></details>';
    }).join("") : "";
    $("opRefs").hidden = !D.refs.length;
    $("opTools").hidden = !editable;
    grow();
  }
  function grow() { document.querySelectorAll("textarea[data-note]").forEach(function (t) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; }); }
  function find(el) { var c = el.closest("[data-id]"); if (!c) return null; var id = c.getAttribute("data-id"); return D.items.filter(function (it) { return it.id === id; })[0] || null; }
  function say(text, bad) { var m = $("opMsg"); m.textContent = text; m.className = "op-msg" + (bad ? " bad" : ""); m.hidden = !text; }

  var root = $("oppsRoot");
  root.addEventListener("click", function (e) {
    var f = e.target.closest("[data-filter]");
    if (f) { filt = f.getAttribute("data-filter"); try { localStorage.setItem("sf_opps_filter", filt); } catch (x) {} render(); return; }
    if (!editable) return;
    var s = e.target.closest("[data-status]");
    if (s) { var it = find(s); if (it) { it.status = s.getAttribute("data-status"); save(); render(); } return; }
    var r = e.target.closest("[data-remove]");
    if (r) {
      var it2 = find(r); if (!it2) return;
      var c = r.closest("[data-id]");
      if (r.getAttribute("data-sure") !== "1") { r.setAttribute("data-sure", "1"); r.textContent = "Remove for good?"; setTimeout(function () { if (r.isConnected) { r.removeAttribute("data-sure"); r.textContent = "Remove"; } }, 4000); return; }
      D.items = D.items.filter(function (x) { return x !== it2; }); save(); if (c) c.remove(); render(); return;
    }
    if (e.target.id === "opAddToggle") { var form = $("opForm"); form.hidden = !form.hidden; if (!form.hidden) $("fTitle").focus(); return; }
    if (e.target.id === "opAddCancel") { $("opForm").hidden = true; return; }
    if (e.target.id === "opAddSave") {
      var title = $("fTitle").value.trim(); if (!title) { $("fTitle").focus(); return; }
      D.items.push({ id: uid(), added: key(new Date()), title: title, when: $("fWhen").value.trim(), date: isDate($("fDate").value) ? $("fDate").value : "",
        verdict: $("fVerdict").value, why: $("fWhy").value.trim(), next: $("fNext").value.trim(), link: safeLink($("fLink").value.trim()), status: "open", note: "" });
      ["fTitle", "fWhen", "fDate", "fWhy", "fNext", "fLink"].forEach(function (id) { $(id).value = ""; });
      $("opForm").hidden = true; save(); render(); say("Added.");
    }
  });
  root.addEventListener("change", function (e) {
    if (!editable) return;
    if (e.target.matches("textarea[data-note]")) { var it = find(e.target); if (it) { it.note = e.target.value.trim(); save(); } return; }
    if (e.target.id === "opImport" && e.target.files && e.target.files[0]) {
      var file = e.target.files[0], rd = new FileReader();
      rd.onload = function () {
        try {
          var j = JSON.parse(rd.result), src = j && (j.type === "sf-opps-update" || j.type === "sf-opps-backup") ? (j.data || j) : null;
          if (!src || !Array.isArray(src.items)) throw 0;
          var added = 0, updated = 0;
          src.items.forEach(function (n) {
            if (!n || !n.id || !n.title) return;
            var cur = D.items.filter(function (x) { return x.id === n.id; })[0];
            if (!cur) { D.items.push({ id: String(n.id), added: n.added || key(new Date()), title: String(n.title), when: n.when || "", date: isDate(n.date) ? n.date : "", until: isDate(n.until) ? n.until : "",
              verdict: VERDICT[n.verdict] ? n.verdict : "maybe", why: n.why || "", next: n.next || "", link: safeLink(n.link), where: n.where || "", status: /^(open|going|done|skipped)$/.test(n.status) ? n.status : "open", note: "" }); added++; return; }
            var before = JSON.stringify(cur);
            ["title", "when", "why", "next", "where"].forEach(function (k) { if (typeof n[k] === "string") cur[k] = n[k]; });
            if (n.date !== undefined) cur.date = isDate(n.date) ? n.date : "";
            if (n.until !== undefined) cur.until = isDate(n.until) ? n.until : "";
            if (VERDICT[n.verdict]) cur.verdict = n.verdict;
            if (n.link !== undefined) cur.link = safeLink(n.link);
            if (JSON.stringify(cur) !== before) updated++;
          });
          if (Array.isArray(src.refs)) src.refs.forEach(function (r) {
            if (!r || !r.id || !r.title) return;
            var cur = D.refs.filter(function (x) { return x.id === r.id; })[0];
            if (cur) { cur.title = String(r.title); cur.body = String(r.body || ""); } else D.refs.push({ id: String(r.id), title: String(r.title), body: String(r.body || "") });
          });
          save(); render(); say("Imported: " + added + " new, " + updated + " updated. Your statuses and notes were kept.");
        } catch (x) { say("That file isn't an opportunities update.", true); }
        e.target.value = "";
      };
      rd.readAsText(file);
    }
  });
  root.addEventListener("input", function (e) { if (e.target.matches("textarea[data-note]")) { e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; } });

  render();
} };
