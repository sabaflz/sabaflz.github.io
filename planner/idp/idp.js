/*
  idp.js: the Development Plan page (/planner/idp/).

  The plan itself is plain HTML in the private repo (site-private/planner/idp.html) and is
  only fetched after owner login. This file loads it and makes it trackable:

  - Status chips (Skills assessment) become menus: Not started, In progress, Done, Ongoing.
  - SMART goals get a Status column, and each goal's actions become a checklist.
  - Semester roadmap "Career and projects" items become a checklist.
  - Check-ins get a "Mark reviewed today" button that remembers the last review date.

  What you tick is saved to site-private/planner/idp-state.json (private, like the plan), so
  it follows you across devices. It is also kept in this browser, so nothing is lost if a
  save fails. Items are matched by their text: rewording a row in idp.html resets that row.
*/
(function () {
  "use strict";
  var el = document.getElementById("idp-app");
  if (!Owner.signedIn()) { Owner.lockScreen(el, "My development plan is just for me."); return; }
  el.textContent = "Loading…";

  var STATE_PATH = "planner/idp-state.json", LS = "sf_idp_state";
  var API = "https://api.github.com/repos/" + Owner.repo.owner + "/" + Owner.repo.repo + "/contents/" + STATE_PATH;
  var STATUSES = [["not", "Not started"], ["prog", "In progress"], ["done", "Done"], ["on", "Ongoing"]];
  var S = { v: 1, status: {}, checks: {}, reviewed: [] };
  var sha = null, pending = {}, timer = null, saving = false, again = false;

  function token() { try { return sessionStorage.getItem("sf_planner_tok"); } catch (e) { return null; } }
  function slug(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70); }
  function today() { var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
  function nice(k) { var p = k.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()] + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
  function b64e(s) { var b = new TextEncoder().encode(s), o = ""; for (var i = 0; i < b.length; i += 0x8000) o += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(o); }
  function b64d(s) { s = atob(String(s).replace(/\s/g, "")); var o = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) o[i] = s.charCodeAt(i); return new TextDecoder().decode(o); }
  function clean(x) {
    x = x && typeof x === "object" ? x : {};
    return { v: 1, status: x.status && typeof x.status === "object" ? x.status : {}, checks: x.checks && typeof x.checks === "object" ? x.checks : {},
             reviewed: Array.isArray(x.reviewed) ? x.reviewed.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d); }) : [] };
  }
  function local() { try { return clean(JSON.parse(localStorage.getItem(LS) || "{}")); } catch (e) { return clean({}); } }
  function keepLocal() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }

  /* ---- saving to the private repo ------------------------------------------- */
  function gh(method, body) {
    return fetch(API + (method === "GET" ? "?ref=" + Owner.repo.branch + "&t=" + Date.now() : ""), {
      method: method, cache: "no-store",
      headers: { "Authorization": "Bearer " + token(), "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      body: body ? JSON.stringify(body) : undefined
    });
  }
  async function pull() {
    var r = await gh("GET");
    if (r.status === 404) { sha = null; return null; }
    if (!r.ok) throw new Error("GitHub " + r.status);
    var j = await r.json(); sha = j.sha;
    return clean(JSON.parse(b64d(j.content)));
  }
  /* Apply only what changed here on top of the newest saved copy, so two devices don't undo each other. */
  function applyPending(base) {
    Object.keys(pending).forEach(function (k) {
      var p = pending[k];
      if (p.kind === "status") { if (p.val) base.status[p.key] = p.val; else delete base.status[p.key]; }
      else if (p.kind === "check") { if (p.val) base.checks[p.key] = 1; else delete base.checks[p.key]; }
      else if (p.kind === "review") { if (p.val) { if (base.reviewed.indexOf(p.key) < 0) base.reviewed.push(p.key); } else base.reviewed = base.reviewed.filter(function (d) { return d !== p.key; }); }
    });
    base.reviewed.sort();
    return base;
  }
  async function saveNow() {
    if (saving) { again = true; return; }
    saving = true; clearTimeout(timer); timer = null;
    var sent = pending; pending = {};
    try {
      note("Saving…");
      for (var tries = 0; tries < 3; tries++) {
        var base = (await pull()) || clean({});
        var keep = pending; pending = sent; var merged = applyPending(base); pending = keep;
        var body = { message: "Development plan: progress", content: b64e(JSON.stringify(merged, null, 1) + "\n"), branch: Owner.repo.branch };
        if (sha) body.sha = sha;
        var r = await gh("PUT", body);
        if (r.status === 409 || r.status === 422) continue;
        if (r.status === 403 || r.status === 404) throw Object.assign(new Error("no-write"), { noWrite: true });
        if (!r.ok) throw new Error("GitHub " + r.status);
        sha = (await r.json()).content.sha;
        note("Saved", "good");
        break;
      }
    } catch (e) {
      Object.keys(sent).forEach(function (k) { if (!pending[k]) pending[k] = sent[k]; });
      note(e.noWrite ? "Saved on this device only. Your GitHub token can read the private repo but can't write to it."
                     : "Saved on this device only. Couldn't reach GitHub, will retry.", "bad");
      if (!e.noWrite) { clearTimeout(timer); timer = setTimeout(saveNow, 60000); }
    }
    saving = false;
    if (again) { again = false; saveNow(); }
  }
  function changed(kind, key, val) {
    pending[kind + ":" + key] = { kind: kind, key: key, val: val };
    keepLocal(); summary();
    note("Unsaved…"); clearTimeout(timer); timer = setTimeout(saveNow, 1500);
  }
  window.addEventListener("pagehide", function () { if (Object.keys(pending).length) saveNow(); });

  var noteEl = null, noteT = null;
  function note(text, tone) {
    if (!noteEl) return;
    noteEl.textContent = text; noteEl.className = "idp-save" + (tone ? " " + tone : "");
    clearTimeout(noteT);
    if (tone === "good") noteT = setTimeout(function () { noteEl.textContent = "All changes saved"; }, 1600);
  }

  /* ---- turning the plain plan into something you can tick ------------------- */
  function colIndex(table, name) {
    var ths = table.querySelectorAll("thead th");
    for (var i = 0; i < ths.length; i++) if (ths[i].textContent.trim().toLowerCase() === name) return i;
    return -1;
  }
  function rows(table) { return Array.prototype.slice.call(table.querySelectorAll("tbody tr")).filter(function (tr) { return !tr.classList.contains("idp-group") && tr.cells.length > 1; }); }
  /* "a; b (c; d); e" -> ["a", "b (c; d)", "e"]: split on semicolons that aren't inside brackets */
  function splitItems(text) {
    var out = [], depth = 0, cur = "";
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === "(" || ch === "[") depth++; else if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
      if (ch === ";" && depth === 0) { if (cur.trim()) out.push(cur.trim()); cur = ""; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function statusSelect(key, fallback, label) {
    var sel = document.createElement("select");
    sel.className = "st st-sel"; sel.setAttribute("data-status", key); sel.setAttribute("aria-label", "Status: " + label);
    STATUSES.forEach(function (s) { var o = document.createElement("option"); o.value = s[0]; o.textContent = s[1]; sel.appendChild(o); });
    sel.setAttribute("data-default", fallback);
    paintStatus(sel);
    return sel;
  }
  function paintStatus(sel) {
    var v = S.status[sel.getAttribute("data-status")] || sel.getAttribute("data-default");
    sel.value = v; sel.className = "st st-sel st-" + v;
    var tr = sel.closest("tr"); if (tr) tr.classList.toggle("idp-done", v === "done");
  }
  function checklist(td, baseKey) {
    var items = splitItems(td.textContent);
    if (!items.length) return;
    var ul = document.createElement("ul"); ul.className = "idp-todo";
    items.forEach(function (text) {
      var key = baseKey + "|" + slug(text), li = document.createElement("li"), lab = document.createElement("label"), cb = document.createElement("input"), sp = document.createElement("span");
      cb.type = "checkbox"; cb.setAttribute("data-check", key); cb.checked = !!S.checks[key];
      sp.textContent = text; lab.appendChild(cb); lab.appendChild(sp); li.appendChild(lab); ul.appendChild(li);
    });
    td.textContent = ""; td.appendChild(ul);
  }
  function enhance() {
    /* Skills: existing chips become menus */
    var skills = document.querySelector("#skills table");
    if (skills) rows(skills).forEach(function (tr) {
      var chip = tr.querySelector(".st"); if (!chip) return;
      var def = chip.classList.contains("st-not") ? "not" : chip.classList.contains("st-on") ? "on" : chip.classList.contains("st-done") ? "done" : "prog";
      var name = tr.cells[0].textContent.trim();
      chip.replaceWith(statusSelect("skills|" + slug(name), def, name));
    });
    /* SMART goals: a Status column, and Actions as a checklist */
    var smart = document.querySelector("#smart table");
    if (smart) {
      var gi = colIndex(smart, "goal"), ai = colIndex(smart, "actions");
      if (gi < 0) gi = 1;
      var th = document.createElement("th"); th.textContent = "Status"; smart.querySelector("thead tr").appendChild(th);
      rows(smart).forEach(function (tr) {
        var goal = tr.cells[gi] ? tr.cells[gi].textContent.trim() : tr.cells[0].textContent.trim(), k = "smart|" + slug(goal);
        if (ai >= 0 && tr.cells[ai]) checklist(tr.cells[ai], k);
        var td = document.createElement("td"); td.appendChild(statusSelect(k, "not", goal)); tr.appendChild(td);
      });
    }
    /* Roadmap: career and project items as a checklist */
    var road = document.querySelector("#roadmap table");
    if (road) {
      var ci = colIndex(road, "career and projects");
      if (ci >= 0) rows(road).forEach(function (tr) { if (tr.cells[ci]) checklist(tr.cells[ci], "roadmap|" + slug(tr.cells[0].textContent)); });
    }
    /* Check-ins: remember when the plan was last reviewed */
    var checks = document.querySelector(".idp-checks");
    if (checks) {
      var box = document.createElement("div"); box.className = "idp-review";
      box.innerHTML = '<span id="idpLast"></span> <button type="button" class="t-sm" id="idpReview">Mark reviewed today</button>';
      checks.parentNode.insertBefore(box, checks.nextSibling);
    }
    /* Summary strip and save status, above the plan */
    var main = document.querySelector(".idp-main");
    if (main) {
      var bar = document.createElement("div"); bar.className = "idp-sum";
      bar.innerHTML = '<div class="idp-sum-n" id="idpSum"></div><span class="idp-save" id="idpSave" role="status">All changes saved</span>';
      main.insertBefore(bar, main.firstChild);
      noteEl = document.getElementById("idpSave");
    }
    summary();
  }
  function summary() {
    var cbs = el.querySelectorAll("input[data-check]"), done = 0;
    cbs.forEach(function (c) { if (c.checked) done++; c.closest("li").classList.toggle("is-done", c.checked); });
    var sels = el.querySelectorAll("select[data-status]"), by = { not: 0, prog: 0, done: 0, on: 0 };
    sels.forEach(function (s) { by[s.value] = (by[s.value] || 0) + 1; });
    var sum = document.getElementById("idpSum");
    if (sum) sum.innerHTML =
      "<span><b>" + done + " of " + cbs.length + "</b> actions checked off</span>" +
      "<span><b>" + by.done + "</b> done</span><span><b>" + by.prog + "</b> in progress</span><span><b>" + by.not + "</b> not started</span>";
    var last = S.reviewed.length ? S.reviewed[S.reviewed.length - 1] : null, lastEl = document.getElementById("idpLast"), btn = document.getElementById("idpReview");
    if (lastEl) lastEl.textContent = last ? "Last reviewed " + nice(last) + "." : "Not reviewed yet.";
    if (btn) { var isToday = last === today(); btn.textContent = isToday ? "Undo today's review" : "Mark reviewed today"; }
  }

  el.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches("select[data-status]")) {
      var k = t.getAttribute("data-status"), v = t.value;
      if (v === t.getAttribute("data-default")) delete S.status[k]; else S.status[k] = v;
      paintStatus(t); changed("status", k, S.status[k] || null);
    } else if (t.matches("input[data-check]")) {
      var ck = t.getAttribute("data-check");
      if (t.checked) S.checks[ck] = 1; else delete S.checks[ck];
      changed("check", ck, t.checked);
    }
  });
  el.addEventListener("click", function (e) {
    if (e.target.id !== "idpReview") return;
    var d = today(), had = S.reviewed.indexOf(d) >= 0;
    if (had) S.reviewed = S.reviewed.filter(function (x) { return x !== d; }); else { S.reviewed.push(d); S.reviewed.sort(); }
    changed("review", d, !had);
  });

  /* Scrollspy: light up the side-nav link for the section in view. */
  function spy() {
    var links = Array.prototype.slice.call(el.querySelectorAll(".idp-side a"));
    var secs = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    if (!secs.length) return;
    var ticking = false;
    function update() {
      ticking = false;
      var cur = secs[0], line = Math.max(180, window.innerHeight * 0.25);
      for (var i = 0; i < secs.length; i++) {
        if (secs[i].getBoundingClientRect().top <= line) cur = secs[i];
      }
      /* At the very bottom, the last section is the one you're reading. */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1];
      links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + cur.id); });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  Owner.text("planner/idp.html").then(async function (html) {
    S = local();
    try { var saved = await pull(); if (saved) { S = saved; keepLocal(); } } catch (e) { /* offline or no access: use this browser's copy */ }
    el.innerHTML = html; enhance(); spy();
  }).catch(function (e) { if (e.locked) Owner.lockScreen(el); else el.textContent = e.message; });
})();
