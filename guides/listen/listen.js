/* listen.js: a read-aloud player for long study recaps.
   The page sets window.RECAP = { id, title, chapters: [{ t, kind, p: [paragraphs], see }] }.
   Speech comes from the browser, one sentence at a time, so you can pause, go back or forward
   a sentence or a chapter, tap any sentence, drag the bar, and change speed. Your place is saved. */
(function () {
  "use strict";
  var R = window.RECAP, syn = window.speechSynthesis, can = !!syn && "SpeechSynthesisUtterance" in window;
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function split(text) { return (String(text).match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)["')\]]*\s*/g) || [String(text)]).map(function (x) { return x.trim(); }).filter(Boolean); }
  function words(s) { return s.split(/\s+/).length; }

  /* Flatten into one list of sentences. */
  var S = [], CH = [];
  R.chapters.forEach(function (c, ci) {
    var first = S.length, w = 0;
    c.p.forEach(function (par, pi) { split(par).forEach(function (t) { S.push({ t: t, c: ci, p: pi, w: words(t) }); w += words(t); }); });
    CH.push({ first: first, last: S.length - 1, w: w });
  });
  var WPM = 165, cum = [0]; S.forEach(function (s) { cum.push(cum[cum.length - 1] + s.w); });
  var TOTAL = cum[cum.length - 1];

  var KEY = "listen:" + R.id, st = { i: 0, rate: 1, voice: "", follow: true };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved) { st.i = Math.min(saved.i || 0, S.length - 1); st.rate = saved.rate || 1; st.voice = saved.voice || ""; st.follow = saved.follow !== false; } } catch (e) {}
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var playing = false, ended = false, tok = 0, utter = null, lock = null, RATES = [0.8, 1, 1.15, 1.3, 1.5, 1.75, 2];

  function mins(w) { var sec = Math.round(w / (WPM * st.rate) * 60), m = Math.floor(sec / 60), s = sec % 60; return m + ":" + (s < 10 ? "0" : "") + s; }

  /* ---- page ---- */
  var h = "";
  R.chapters.forEach(function (c, ci) {
    h += '<section class="ch" id="ch' + (ci + 1) + '"><h2><small>' + (ci + 1) + "</small>" + esc(c.t) + "</h2>" + (c.kind ? '<p class="kind">' + esc(c.kind) + "</p>" : "");
    var k = CH[ci].first;
    c.p.forEach(function (par) { h += "<p>" + split(par).map(function (t) { return '<span class="s" data-i="' + (k++) + '">' + esc(t) + "</span>"; }).join(" ") + "</p>"; });
    if (c.see) h += '<pre class="see">' + esc(c.see) + "</pre>";
    h += "</section>";
  });
  $("script").innerHTML = h;
  $("toc").innerHTML = "<summary>Chapters <span>" + R.chapters.length + " parts · about " + Math.round(TOTAL / WPM) + " min at 1x</span></summary><ol>" + R.chapters.map(function (c, ci) {
    return '<li><button type="button" data-ch="' + ci + '"><span class="n">' + (ci + 1) + "</span><span>" + esc(c.t) + '</span><span class="d">' + Math.max(1, Math.round(CH[ci].w / WPM)) + " min</span></button></li>";
  }).join("") + "</ol>";
  $("seek").max = S.length - 1;
  var spans = document.querySelectorAll(".s");

  function ui(scroll) {
    var cur = S[st.i], ci = cur.c;
    for (var k = 0; k < spans.length; k++) { spans[k].classList.toggle("now", k === st.i); spans[k].classList.toggle("heard", k < st.i); }
    var tb = document.querySelectorAll("#toc button");
    for (var j = 0; j < tb.length; j++) { tb[j].setAttribute("aria-current", j === ci); tb[j].parentNode.classList.toggle("done", CH[j].last < st.i); }
    $("nowt").textContent = (ci + 1) + ". " + R.chapters[ci].t;
    $("time").textContent = mins(cum[st.i]) + " / " + mins(TOTAL);
    $("seek").value = st.i;
    $("play").innerHTML = playing
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>Pause'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>' + (st.i > 0 ? "Resume" : "Play");
    $("play").setAttribute("aria-pressed", playing);
    $("ratev").textContent = st.rate + "x";
    if (scroll && st.follow) { var el = spans[st.i], r = el.getBoundingClientRect(), bottom = window.innerHeight - ($("player").offsetHeight + 40); if (r.top < 70 || r.bottom > bottom) window.scrollTo({ top: window.scrollY + r.top - Math.max(90, window.innerHeight * 0.28), behavior: "smooth" }); }
  }

  /* ---- voices ---- */
  var voices = [];
  function loadVoices() {
    if (!can) return;
    voices = syn.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang) || v.lang === "en"; });
    var score = function (v) { var n = v.name; return (/natural|premium|enhanced|siri|neural/i.test(n) ? 8 : 0) + (/samantha|ava|allison|google us english|aria|jenny|zoe/i.test(n) ? 4 : 0) + (/en[-_]US/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0); };
    voices.sort(function (a, b) { return score(b) - score(a); });
    $("voice").innerHTML = voices.map(function (v) { return '<option value="' + esc(v.name) + '"' + (v.name === st.voice ? " selected" : "") + ">" + esc(v.name.replace(/\s*\(.*?\)\s*/g, " ").trim()) + "</option>"; }).join("") || "<option>Default voice</option>";
  }
  function voiceObj() { for (var k = 0; k < voices.length; k++) if (voices[k].name === st.voice) return voices[k]; return voices[0] || null; }

  /* ---- speech ---- */
  function stop() { tok++; playing = false; if (can) { try { syn.cancel(); } catch (e) {} } }
  function wake(on) {
    try {
      if (on && navigator.wakeLock && !lock) navigator.wakeLock.request("screen").then(function (l) { lock = l; l.addEventListener("release", function () { lock = null; }); }, function () {});
      else if (!on && lock) { lock.release(); lock = null; }
    } catch (e) {}
  }
  function speak(i) {
    if (!can) return;
    var busy = syn.speaking || syn.pending;
    stop(); st.i = Math.max(0, Math.min(i, S.length - 1)); playing = true; persist(); wake(true);
    var my = tok, go = function () {
      if (my !== tok) return;
      var u = new SpeechSynthesisUtterance(S[st.i].t); utter = u;   // kept so the browser does not drop it mid-sentence
      u.rate = st.rate; var v = voiceObj(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
      u.onend = function () {
        if (my !== tok) return;
        if (st.i < S.length - 1) { var gap = S[st.i + 1].c !== S[st.i].c ? 700 : S[st.i + 1].p !== S[st.i].p ? 260 : 0; st.i++; persist(); ui(true); setTimeout(function () { if (my === tok) speak(st.i); }, gap); }
        else { playing = false; ended = true; wake(false); ui(); }
      };
      u.onerror = function (e) { if (my !== tok || e.error === "interrupted" || e.error === "canceled") return; playing = false; wake(false); ui(); };
      syn.speak(u); if (syn.paused) syn.resume();
    };
    if (busy) setTimeout(go, 90); else go();
    ui(true);
  }
  function toggle() { if (playing) { stop(); wake(false); persist(); ui(); } else { var from = ended ? 0 : st.i; ended = false; speak(from); } }
  function jump(i) { ended = false; i = Math.max(0, Math.min(i, S.length - 1)); if (playing) speak(i); else { st.i = i; persist(); ui(true); } }
  function chapter(d) {
    var ci = S[st.i].c;
    if (d < 0) jump(st.i > CH[ci].first + 1 ? CH[ci].first : CH[Math.max(0, ci - 1)].first);
    else if (ci < CH.length - 1) jump(CH[ci + 1].first);
  }

  $("play").addEventListener("click", toggle);
  $("back").addEventListener("click", function () { jump(st.i - 1); });
  $("fwd").addEventListener("click", function () { jump(st.i + 1); });
  $("prevc").addEventListener("click", function () { chapter(-1); });
  $("nextc").addEventListener("click", function () { chapter(1); });
  $("rate").addEventListener("click", function () { st.rate = RATES[(RATES.indexOf(st.rate) + 1) % RATES.length]; persist(); if (playing) speak(st.i); else ui(); });
  $("seek").addEventListener("input", function () { st.i = +this.value; ui(true); });
  $("seek").addEventListener("change", function () { jump(+this.value); });
  $("voice").addEventListener("change", function () { st.voice = this.value; persist(); if (playing) speak(st.i); });
  $("follow").checked = st.follow;
  $("follow").addEventListener("change", function () { st.follow = this.checked; persist(); });
  $("script").addEventListener("click", function (e) { var s = e.target.closest(".s"); if (s) { if (can) speak(+s.getAttribute("data-i")); else jump(+s.getAttribute("data-i")); } });
  $("toc").addEventListener("click", function (e) { var b = e.target.closest("button[data-ch]"); if (b) jump(CH[+b.getAttribute("data-ch")].first); });
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === " ") { if (e.target.tagName === "BUTTON") return; e.preventDefault(); toggle(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); jump(st.i - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); jump(st.i + 1); }
    else if (e.key === "[") chapter(-1);
    else if (e.key === "]") chapter(1);
  });
  /* Speech stops when the page is closed or reloaded; do not leave it queued. */
  window.addEventListener("pagehide", function () { stop(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && playing && lock === null) wake(true); });

  if (can) { loadVoices(); if (syn.onvoiceschanged !== undefined) syn.onvoiceschanged = loadVoices; }
  else { $("nospeech").hidden = false; }
  ui();
  window.LISTEN = { sentences: S, chapters: CH, words: TOTAL, state: st };
})();
