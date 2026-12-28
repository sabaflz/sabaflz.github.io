/* guidesync.js: syncs your study guide progress across devices and browsers.

   The guides (CS 61A, CS 70, the quiz and midterm guides, the ASAMST guides) keep
   everything in this browser's localStorage: lesson progress, answers, ratings, topic
   flags, page flags with their emoji and notes. When you're logged in as owner (see
   assets/js/owner.js), this file copies those keys to sync/guides.json on the "sync"
   branch of this repo, encrypted with your admin password, and pulls them back on
   every other device. Public visitors never run any of it.

   - It's on the "sync" branch, not main, so saving never rebuilds the website.
   - A change made on one device replaces the old copy everywhere else.
   - When both sides changed (or a browser syncs for the first time) the two are merged,
     keeping everything from both, so nothing you did in one browser is lost to another.
   - Saves 15 seconds after your last change, and right away when you leave the page.
*/
(function () {
  "use strict";
  if (window.GuideSync) return;

  var REPO = "/repos/sabaflz/sabaflz.github.io/contents/sync/guides.json";
  var BRANCH = "sync";
  var PREFIXES = ["sf_cs61a_", "sf_cs70_", "sf_course_", "sf_asamst_", "sf_pad_", "cs61a_", "cs70_", "guideflags:"];
  var META = "sf_sync_meta";                 // { key: last change time } for this browser
  var ITER = 600000;

  function sget(k) {
    try {
      var v = sessionStorage.getItem(k);
      if (!v && localStorage.getItem("sf_keep") === "1") { v = localStorage.getItem(k); if (v) sessionStorage.setItem(k, v); }
      return v;
    } catch (e) { return null; }
  }
  var token = sget("sf_planner_tok"), pass = sget("sf_planner_pw");
  if (!token || !pass || !window.crypto || !crypto.subtle) return;   // only the owner syncs

  var LS = window.localStorage;
  var origSet = Storage.prototype.setItem, origRemove = Storage.prototype.removeItem;
  function tracked(k) { k = String(k); for (var i = 0; i < PREFIXES.length; i++) if (k.indexOf(PREFIXES[i]) === 0) return true; return false; }
  function rawSet(k, v) { try { origSet.call(LS, k, v); } catch (e) {} }
  function rawRemove(k) { try { origRemove.call(LS, k); } catch (e) {} }

  /* meta[key] = { b: the synced copy's time when this browser last synced it,
                   s: that copy's value (the base for three-way merges),
                   d: 1 when changed here since then, n: change counter, t: last change here } */
  var meta = {};
  try { meta = JSON.parse(LS.getItem(META) || "{}") || {}; } catch (e) { meta = {}; }
  function saveMeta() { rawSet(META, JSON.stringify(meta)); }

  /* ---- notice every change the guides make --------------------------------- */
  var dirty = false, timer = null, frozen = false;
  function touched(k) { var m = meta[k] || (meta[k] = { b: 0, s: null, d: 1, n: 0 }); m.d = 1; m.n = (m.n || 0) + 1; m.t = Date.now(); saveMeta(); dirty = true; status("Unsaved", "mid"); clearTimeout(timer); timer = setTimeout(sync, 15000); }
  Storage.prototype.setItem = function (k, v) {
    if (frozen && this === LS && tracked(k)) return;     // page is reloading with newer data
    var before = this === LS && tracked(k) ? LS.getItem(k) : null;
    origSet.call(this, k, v);
    if (this === LS && tracked(k) && before !== String(v)) touched(String(k));
  };
  Storage.prototype.removeItem = function (k) {
    var had = this === LS && tracked(k) && LS.getItem(k) != null;
    origRemove.call(this, k);
    if (had) touched(String(k));
  };

  /* ---- crypto: same scheme as the planner (PBKDF2 + AES-GCM) --------------- */
  var te = new TextEncoder(), td = new TextDecoder(), keyCache = {};
  function b2s(b) { var s = ""; for (var i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); }
  function s2b(s) { s = atob(String(s).replace(/\s/g, "")); var o = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) o[i] = s.charCodeAt(i); return o; }
  function key(saltB64, iter) {
    var id = saltB64 + ":" + iter;
    if (!keyCache[id]) keyCache[id] = crypto.subtle.importKey("raw", te.encode(pass), "PBKDF2", false, ["deriveKey"]).then(function (base) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt: s2b(saltB64), iterations: iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    });
    return keyCache[id];
  }
  var salt = null;
  async function encrypt(text) {
    if (!salt) salt = b2s(crypto.getRandomValues(new Uint8Array(16)));
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, await key(salt, ITER), te.encode(text));
    return { salt: salt, iter: ITER, iv: b2s(iv), ct: b2s(new Uint8Array(ct)) };
  }
  async function decrypt(enc) {
    salt = enc.salt;
    var pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: s2b(enc.iv) }, await key(enc.salt, enc.iter || ITER), s2b(enc.ct));
    return td.decode(pt);
  }

  /* ---- GitHub ---------------------------------------------------------------- */
  function gh(method, body) {
    var s = body ? JSON.stringify(body) : undefined;
    return fetch("https://api.github.com" + REPO + (method === "GET" ? "?ref=" + BRANCH + "&t=" + Date.now() : ""), {
      method: method, cache: "no-store", keepalive: !!s && s.length < 60000,   // lets a save finish as the page closes
      headers: { "Authorization": "Bearer " + token, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      body: s
    });
  }
  var sha = null;
  async function pull() {
    var r = await gh("GET");
    if (r.status === 404) { sha = null; return { keys: {} }; }
    if (!r.ok) throw new Error("GitHub " + r.status);
    var j = await r.json(); sha = j.sha;
    var file = JSON.parse(td.decode(s2b(j.content)));
    return JSON.parse(await decrypt(file.enc));
  }
  async function push(remote) {
    var text = JSON.stringify({ v: 1, note: "Study guide progress, encrypted with the planner admin password.", enc: await encrypt(JSON.stringify(remote)) });
    var body = { message: "Guides: sync progress", content: b2s(te.encode(text)), branch: BRANCH };
    if (sha) body.sha = sha;
    var r = await gh("PUT", body);
    if (r.status === 409 || r.status === 422) return false;       // someone else saved first
    if (!r.ok) throw new Error("GitHub " + r.status);
    sha = (await r.json()).content.sha;
    return true;
  }

  /* ---- merge ------------------------------------------------------------------ */
  /* Three-way merge of one guide's saved state: base = the copy both sides last agreed
     on, l = this browser, r = the synced copy. Fields changed on only one side keep that
     change; a field changed on both sides keeps the newer edit; lists keep both. */
  function isObj(x) { return x && typeof x === "object" && !Array.isArray(x); }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function m3(b, l, r, localNewer) {
    if (same(l, r)) return l;
    if (same(l, b)) return r;
    if (same(r, b)) return l;
    if (isObj(l) && isObj(r)) {
      var o = {}, ks = {}, k; for (k in l) ks[k] = 1; for (k in r) ks[k] = 1;
      for (k in ks) { var v = m3(isObj(b) ? b[k] : undefined, l[k], r[k], localNewer); if (v !== undefined) o[k] = v; }
      return o;
    }
    if (Array.isArray(l) && Array.isArray(r)) {
      var seen = {}, out = []; l.concat(r).forEach(function (x) { var s = JSON.stringify(x); if (!seen[s]) { seen[s] = 1; out.push(x); } }); return out;
    }
    return localNewer ? l : r;
  }
  function parse(s) { if (s == null) return undefined; try { return JSON.parse(s); } catch (e) { return { __raw: s }; } }
  function show(v) { if (v === undefined) return null; return v && v.__raw !== undefined && Object.keys(v).length === 1 ? v.__raw : JSON.stringify(v); }
  function mergeText(base, l, r, localNewer) {
    var out = m3(base == null ? {} : parse(base), parse(l), parse(r), localNewer);
    return out === undefined ? null : show(out);
  }
  function localKeys() { var out = []; for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (tracked(k)) out.push(k); } return out; }

  /* Compares this browser with the synced copy, key by key:
     - changed only here             -> send it
     - changed only on another device -> take it
     - changed on both, or never synced from this browser -> three-way merge
     Returns what changed here, whether to send, and the bookkeeping to keep once sent. */
  function merge(remote) {
    var keys = remote.keys = remote.keys || {}, changed = false, needPush = false, now = Date.now(), next = {};
    var all = {}; localKeys().forEach(function (k) { all[k] = 1; }); Object.keys(keys).forEach(function (k) { all[k] = 1; }); Object.keys(meta).forEach(function (k) { all[k] = 1; });
    function setLocal(k, v) { if (v == null) rawRemove(k); else rawSet(k, v); changed = true; }
    Object.keys(all).forEach(function (k) {
      var lv = LS.getItem(k), m = meta[k], r = keys[k], n = m ? m.n || 0 : 0;
      var mine = !m || !!m.d, theirs = !!r && (!m || r.t !== m.b);
      if (!r) {
        if (lv != null) { keys[k] = { v: lv, t: now }; needPush = true; next[k] = { b: now, s: lv, n: n }; }
        else if (m) next[k] = { b: 0, s: null, n: n };
        return;
      }
      var rv = r.v == null ? null : r.v;
      if (!theirs) {
        if (mine && lv !== rv) { keys[k] = { v: lv, t: now }; needPush = true; next[k] = { b: now, s: lv, n: n }; }
        else next[k] = { b: r.t, s: rv, n: n };
        return;
      }
      if (!mine) { if (lv !== rv) setLocal(k, rv); next[k] = { b: r.t, s: rv, n: n }; return; }
      var out = lv === rv ? lv : mergeText(m ? m.s : null, lv, rv, !!m && (m.t || 0) > r.t);
      var t = r.t;
      if (out !== rv) { t = now; keys[k] = { v: out, t: t }; needPush = true; }
      if (out !== lv) setLocal(k, out);
      next[k] = { b: t, s: out, n: n };
    });
    return { changed: changed, needPush: needPush, next: next };
  }
  /* Record what was synced. A key edited again while it was being sent stays unsaved. */
  function commit(next) {
    Object.keys(next).forEach(function (k) {
      var m = meta[k], x = next[k];
      if (m && (m.n || 0) !== x.n) { m.b = x.b; m.s = x.s; return; }
      meta[k] = { b: x.b, s: x.s, d: 0, n: x.n, t: m ? m.t || 0 : 0 };
    });
    saveMeta();
  }

  /* ---- the sync loop ---------------------------------------------------------- */
  var busy = false, again = false, lastPull = 0, reloadLater = false;
  function reloadNow() {
    var last = +(sessionStorage.getItem("sf_sync_reload") || 0);
    if (Date.now() - last < 10000) return;               // never loop
    sessionStorage.setItem("sf_sync_reload", String(Date.now()));
    frozen = true; location.reload();
  }
  async function sync(opts) {
    opts = opts || {};
    if (busy) { again = true; return; }
    busy = true; clearTimeout(timer); timer = null;
    var hadDirty = dirty;
    try {
      status("Syncing…", "mid");
      for (var tries = 0; tries < 3; tries++) {
        var remote = await pull(); lastPull = Date.now();
        var res = merge(remote);
        if (res.needPush && !(await push(remote))) continue;   // lost a race: pull again
        commit(res.next);
        dirty = Object.keys(meta).some(function (k) { return meta[k].d; });
        status(dirty ? "Unsaved" : "Synced", dirty ? "mid" : "good");
        if (dirty) { clearTimeout(timer); timer = setTimeout(sync, 15000); }
        /* The guide on screen still holds the old copy in memory and would save it
           back over the new one, so reload it to show the synced version. */
        if (res.changed && /\/guides\//.test(location.pathname)) {
          if (opts.reload === false || document.visibilityState === "hidden") reloadLater = true;
          else { reloadNow(); return; }
        }
        break;
      }
    } catch (e) {
      dirty = dirty || hadDirty;
      status(/401/.test(e.message) ? "Not synced: log in again" : "Not synced, will retry", "bad");
      if (!/401/.test(e.message)) { clearTimeout(timer); timer = setTimeout(sync, 60000); }
    }
    busy = false;
    if (again) { again = false; sync(); }
  }

  /* Save right away when you leave or hide the page; check for news when you come back. */
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden" && dirty) sync({ reload: false });
    else if (document.visibilityState === "visible" && reloadLater) reloadNow();
    else if (document.visibilityState === "visible" && Date.now() - lastPull > 60000) sync();
  });
  window.addEventListener("pagehide", function () { if (dirty) sync({ reload: false }); });

  /* ---- a small status pill, bottom left --------------------------------------- */
  var pill = null, hideT = null;
  function status(text, tone) {
    if (!document.body) return;
    if (!pill) {
      pill = document.createElement("div");
      pill.setAttribute("role", "status");
      pill.style.cssText = "position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:70;" +
        "font:500 12.5px/1 system-ui,sans-serif;padding:7px 11px;border-radius:999px;background:rgba(22,25,58,.88);color:#fff;" +
        "pointer-events:none;transition:opacity .3s;opacity:0";
      document.body.appendChild(pill);
    }
    pill.textContent = (tone === "good" ? "✓ " : tone === "bad" ? "! " : "") + text;
    pill.style.background = tone === "bad" ? "rgba(180,83,26,.95)" : "rgba(22,25,58,.88)";
    pill.style.opacity = "1";
    clearTimeout(hideT);
    if (tone === "good") hideT = setTimeout(function () { pill.style.opacity = "0"; }, 1800);
  }

  window.GuideSync = { sync: sync };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { sync(); });
  else sync();
})();
