(function () {
  "use strict";
 window.LCL_CONFIG = {
    APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwQqFv1jJDl_skjVvurwDgHeezYVBSigWmSQd6xB4aSUnRUg9iYXI67MPNmSs0WOjAy/exec",
    YOUTUBE_ID: "aBpYk9vuneE",
    MUSIC_FILE: "Bleachers - Merry Christmas, Please Don't Call (Lyrics).mp3"
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- falling snow ---------- */
  (function snow() {
    var box = $("#snow");
    var n = window.innerWidth < 600 ? 22 : 40;
    for (var i = 0; i < n; i++) {
      var f = document.createElement("span");
      f.className = "flake";
      f.textContent = Math.random() > 0.4 ? "❄" : "✦";
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = 10 + Math.random() * 18 + "px";
      f.style.opacity = 0.5 + Math.random() * 0.5;
      f.style.animationDuration = 8 + Math.random() * 10 + "s";
      f.style.animationDelay = -Math.random() * 14 + "s";
      f.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
      box.appendChild(f);
    }
  })();

  /* ---------- screens / navigation ---------- */
  var titles = { call: "Call", msg: "Messages", notif: "Notifications", home: "Check Line" };
  var current = "home";
  var chatTimers = [];

  function go(name) {
    if (!titles[name]) return;
    current = name;
    $$(".screen").forEach(function (s) { s.classList.toggle("active", s.id === "screen-" + name); });
    $$(".nav-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.go === name); });
    $("#screenTitle").textContent = titles[name];
    if (name === "msg") playChat();
    if (name === "notif") { renderNotifs(); $("#notifDot").classList.add("hide"); }
  }
  $$(".nav-btn").forEach(function (b) {
    b.addEventListener("click", function () { go(b.dataset.go); });
  });
  $("#backBtn").addEventListener("click", function () {
    if (current === "home") showView("landing"); else go("home");
  });

  /* ---------- views (landing / check / about / rules / join / caretaker) ---------- */
  var VIEWS = ["landing", "check", "about", "rules", "join", "caretaker"];
  function showView(name) {
    if (VIEWS.indexOf(name) < 0) name = "landing";
    VIEWS.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("active", v === name);
    });
    try { if (location.hash.replace("#", "") !== name) location.hash = name; } catch (e) {}
    window.scrollTo(0, 0);
    if (name === "check") { go("home"); }
  }
  $$("[data-view]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); showView(a.getAttribute("data-view")); });
  });
  /* ---------- caretaker lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg");
  function closeLb() { lb.hidden = true; lbImg.removeAttribute("src"); }
  $$(".ct-card").forEach(function (c) {
    c.addEventListener("click", function () {
      lbImg.src = c.querySelector("img").src;
      lbImg.alt = c.querySelector("img").alt;
      lb.hidden = false;
    });
  });
  lb.addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  window.addEventListener("hashchange", function () {
    var h = location.hash.replace("#", "");
    if (VIEWS.indexOf(h) > -1) {
      VIEWS.forEach(function (v) {
        var el = document.getElementById("view-" + v);
        if (el) el.classList.toggle("active", v === h);
      });
    }
  });
  (function initView() {
    var h = location.hash.replace("#", "");
    VIEWS.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("active", v === (VIEWS.indexOf(h) > -1 ? h : "landing"));
    });
  })();

  /* ---------- bubble ---------- */
  var bubbleText = $("#bubbleText");
  var bubble = $("#bubble");
  function say(html) {
    if (!bubbleText || !bubble) return;
    bubbleText.innerHTML = html;
    bubble.classList.remove("pop");
    void bubble.offsetWidth;
    bubble.classList.add("pop");
  }

  /* ---------- messages (list-card style, newest on top) ---------- */
  var SMS = [
    { from: "Unknown", text: "i miss you" },
    { from: "Unknown", text: "pick up. it's christmas eve" },
    { from: "Unknown", text: "it's cold out here" },
    { from: "Missed call", text: "99x missed call" },
    { from: "Unknown", text: "please" },
    { from: "Unknown", text: "can i call you?" }
  ];
  function playChat() {
    chatTimers.forEach(clearTimeout); chatTimers = [];
    var chat = $("#chat");
    chat.innerHTML = "";
    var total = SMS.length;
    SMS.forEach(function (m, i) {
      var card = document.createElement("div");
      card.className = "sms" + (i === 0 ? " latest" : "");
      var from = document.createElement("small");
      from.textContent = m.from;
      var p = document.createElement("p");
      p.textContent = m.text;
      card.appendChild(from); card.appendChild(p);
      // oldest message (bottom) arrives first, newest (top) arrives last
      card.style.animationDelay = (total - 1 - i) * 0.45 + 0.2 + "s";
      chat.appendChild(card);
    });
    chatTimers.push(setTimeout(function () { say("please don't<br>call!"); }, total * 450 + 600));
  }

  /* ---------- notifications ---------- */
  function renderNotifs() {
    var times = ["just now", "1 min ago", "2 min ago", "4 min ago", "7 min ago", "11 min ago",
                 "16 min ago", "23 min ago", "35 min ago", "1 hour ago", "2 hours ago", "yesterday"];
    var ul = $("#notifs"); ul.innerHTML = "";
    times.forEach(function (t, i) {
      var li = document.createElement("li");
      li.className = "red";
      li.style.animationDelay = i * 0.08 + "s";
      li.innerHTML = '<span class="ic">&#9742;</span><div>missed call<small>last christmas line · ' + t + "</small></div>";
      ul.appendChild(li);
    });
    var more = document.createElement("li");
    more.className = "red more";
    more.style.animationDelay = times.length * 0.08 + "s";
    more.innerHTML = '<span class="ic">&#9742;</span><div>+87 more missed calls<small>99x missed call</small></div>';
    ul.appendChild(more);
  }

  /* ---------- call: "calling..." -> answer opens the song on YouTube, decline does not ---------- */
  var callBtn = $("#callBtn"), declineBtn = $("#declineBtn"), callingText = $("#callingText");
  var callingHTML = callingText.innerHTML, declineTimer;
  var YT_ID = CFG.YOUTUBE_ID || "aBpYk9vuneE";
  callBtn.href = "https://www.youtube.com/watch?v=" + YT_ID;
  callBtn.addEventListener("click", function () {
    if (playing) stopMusic();               // the song on YouTube has its own sound
  });
  declineBtn.addEventListener("click", function () {
    clearTimeout(declineTimer);
    callingText.textContent = "call declined";
    callingText.classList.add("declined");
    shake();
    declineTimer = setTimeout(function () {
      callingText.innerHTML = callingHTML;
      callingText.classList.remove("declined");
    }, 2200);
  });

  function shake() {
    var p = $("#phone");
    p.classList.remove("shake"); void p.offsetWidth; p.classList.add("shake");
  }

  /* ---------- music ---------- */
  var audio = $("#bgm"), btn = $("#musicBtn"), label = $("#musicLabel");
  var mode = null;        // "file" | "synth"
  var playing = false;
  var actx = null, master = null, loopTimer = null;

  function setUI(on) {
    playing = on;
    btn.classList.toggle("playing", on);
    btn.setAttribute("aria-pressed", on);
    label.textContent = on ? "Pause music" : "Play music";
  }

  function checkFile() {
    return new Promise(function (res) {
      if (!CFG.MUSIC_FILE) return res(false);
      if (CFG.MUSIC_FILE.indexOf("data:") === 0 || location.protocol === "file:") return res(true);
      fetch(CFG.MUSIC_FILE, { method: "HEAD" })
        .then(function (r) { res(r.ok); })
        .catch(function () { res(false); });
    });
  }

  /* built-in tune: "Jingle Bells" (public domain) + sleigh bells */
  var N = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
  var MELODY = [
    ["E",1],["E",1],["E",2],["E",1],["E",1],["E",2],["E",1],["G",1],["C",1.5],["D",.5],["E",4],
    ["F",1],["F",1],["F",1.5],["F",.5],["F",1],["E",1],["E",1],["E",.5],["E",.5],["E",1],["D",1],["D",1],["E",1],["D",2],["G",2],
    ["E",1],["E",1],["E",2],["E",1],["E",1],["E",2],["E",1],["G",1],["C",1.5],["D",.5],["E",4],
    ["F",1],["F",1],["F",1.5],["F",.5],["F",1],["E",1],["E",1],["E",.5],["E",.5],["G",1],["G",1],["F",1],["D",1],["C",4]
  ];
  var BEAT = 0.4;

  function bell(freq, t, dur) {
    [[1, "sine", 0.5], [2.76, "sine", 0.12], [4.1, "triangle", 0.05]].forEach(function (p) {
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = p[1]; o.frequency.value = freq * p[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(p[2], t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.5);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + dur + 0.6);
    });
  }
  function jingle(t) {
    var len = Math.floor(actx.sampleRate * 0.06);
    var buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var s = actx.createBufferSource(); s.buffer = buf;
    var f = actx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 6000;
    var g = actx.createGain(); g.gain.value = 0.08;
    s.connect(f); f.connect(g); g.connect(master); s.start(t);
  }
  function scheduleTune() {
    var t = actx.currentTime + 0.1, total = 0;
    MELODY.forEach(function (n) {
      bell(N[n[0]], t + total * BEAT, n[1] * BEAT);
      total += n[1];
    });
    for (var b = 0; b < total; b += 1) jingle(t + b * BEAT);
    loopTimer = setTimeout(scheduleTune, (total * BEAT + 1.2) * 1000);
  }
  function startSynth() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    actx = new AC();
    master = actx.createGain(); master.gain.value = 0.35; master.connect(actx.destination);
    scheduleTune();
    return true;
  }
  function stopSynth() {
    clearTimeout(loopTimer);
    if (actx) { actx.close(); actx = null; }
  }

  // The single-file preview embeds the song as a data: URI. Some hosts refuse data: audio, so turn it into a blob: URL.
  var blobSrc = null;
  function playableSrc(src) {
    if (src.indexOf("data:") !== 0) return src;
    if (blobSrc) return blobSrc;
    try {
      var bin = atob(src.split(",")[1]), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      blobSrc = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
      return blobSrc;
    } catch (e) { return src; }
  }
  function songMissing() {
    label.textContent = "Song not found";
    btn.title = "christmas.mp3 is missing from the site files";
    setTimeout(function () { label.textContent = playing ? "Pause music" : "Play music"; }, 3000);
  }
  function startMusic() {
    // Only the Bleachers song (christmas.mp3) is ever played. No substitute tune.
    return checkFile().then(function (hasFile) {
      if (!hasFile) { songMissing(); return; }
      mode = "file";
      audio.src = playableSrc(CFG.MUSIC_FILE); audio.volume = 0.6;
      return audio.play().then(function () { setUI(true); }).catch(songMissing);
    });
  }
  function stopMusic() {
    if (mode === "file") audio.pause();
    if (mode === "synth") stopSynth();
    setUI(false);
  }
  btn.addEventListener("click", function () { playing ? stopMusic() : startMusic(); });

  /* ---------- intro ---------- */
  var intro = $("#intro");
  function closeIntro() { intro.classList.add("gone"); setTimeout(function () { intro.remove(); }, 800); }
  $("#btnAnswer").addEventListener("click", function () { startMusic(); closeIntro(); confetti(18, innerWidth / 2, innerHeight / 2); });
  $("#btnDecline").addEventListener("click", function () { closeIntro(); say("Rude…<br>but okay."); setTimeout(function () { say("please don't<br>call!"); }, 2500); });

  /* ---------- confetti ---------- */
  function confetti(n, x, y) {
    var colors = ["#3f8a6a", "#a31428", "#ffffff", "#f1a3b4", "#a9cdbc"];
    for (var i = 0; i < n; i++) {
      var c = document.createElement("i");
      c.className = "confetti";
      c.style.left = x + "px"; c.style.top = y + "px";
      c.style.background = colors[i % colors.length];
      c.style.setProperty("--x", Math.random() * 360 - 180 + "px");
      c.style.setProperty("--y", Math.random() * 300 - 200 + "px");
      c.style.setProperty("--r", Math.random() * 720 - 360 + "deg");
      document.body.appendChild(c);
      setTimeout(function (el) { el.remove(); }.bind(null, c), 1500);
    }
  }

  /* ---------- code checker (Google Sheet / Form) ---------- */
  var input = $("#codeInput"), checkBtn = $("#checkBtn"), result = $("#result");

  function parseCSV(text) {
    var rows = [], row = [], cur = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') q = false;
        else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ",") { row.push(cur); cur = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(cur); rows.push(row); row = []; cur = "";
      } else cur += ch;
    }
    if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.join("").trim() !== ""; });
  }

  function lookupSheet(code) {
    var url = CFG.SHEET_CSV_URL;
    url += (url.indexOf("?") > -1 ? "&" : "?") + "t=" + Date.now();
    return fetch(url)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (txt) {
        var rows = parseCSV(txt);
        if (!rows.length) return null;
        var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
        var ci = head.indexOf((CFG.COLUMN_CODE || "code").toLowerCase());
        var si = head.indexOf((CFG.COLUMN_STATUS || "status").toLowerCase());
        var mi = head.indexOf((CFG.COLUMN_MESSAGE || "message").toLowerCase());
        var ui = head.indexOf((CFG.COLUMN_MUSE || "muse").toLowerCase());
        if (ci < 0 || si < 0) throw new Error("Columns not found");
        for (var i = 1; i < rows.length; i++) {
          if ((rows[i][ci] || "").trim().toUpperCase() === code) {
            var st = (rows[i][si] || "").trim().toLowerCase();
            return {
              pass: (CFG.PASS_WORDS || ["pass"]).indexOf(st) > -1,
              message: mi > -1 ? (rows[i][mi] || "").trim() : "",
              muse: ui > -1 ? (rows[i][ui] || "").trim() : ""
            };
          }
        }
        return null;
      });
  }

  // Loads the script's answer without CORS (a <script> tag). Needs Code.gs v4 (callback support).
  function jsonp(url) {
    return new Promise(function (resolve, reject) {
      var name = "__lcl_" + Date.now() + "_" + Math.floor(Math.random() * 1e6), s = document.createElement("script"), t;
      function cleanup() { clearTimeout(t); try { delete window[name]; } catch (e) { window[name] = undefined; } if (s.parentNode) s.parentNode.removeChild(s); }
      window[name] = function (d) { cleanup(); resolve(d); };
      s.onerror = function () { cleanup(); reject(new Error("Could not load the Google script (blocked or offline).")); };
      t = setTimeout(function () { cleanup(); reject(new Error("The Google script did not answer. Redeploy Code.gs as a New version.")); }, 12000);
      s.src = url + "&callback=" + name;
      document.head.appendChild(s);
    });
  }

  function lookupScript(code) {
    var url = CFG.APPS_SCRIPT_URL;
    url += (url.indexOf("?") > -1 ? "&" : "?") + "code=" + encodeURIComponent(code) + "&t=" + Date.now();
    function fromJson(j) {
      if (j.error) throw new Error(j.error);
      return j.found ? { pass: !!j.pass, message: j.message || "", muse: j.muse || "", undecided: !!j.undecided } : null;
    }
    return fetch(url)                                   // plain GET: no custom headers, no CORS preflight
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (t) {
        var j;
        try { j = JSON.parse(t); }
        catch (e) { throw new Error("The script did not return data. In Deploy > Manage deployments, 'Who has access' must be Anyone."); }
        return fromJson(j);
      }, function () {                                  // fetch itself failed (CORS, network): try the <script> route
        return jsonp(url).then(fromJson);
      });
  }

  function lookupDemo(code) {
    var d = (CFG.DEMO_CODES || {})[code];
    return Promise.resolve(d || null);
  }

  function show(kind, title, msg) {
    result.className = "result show " + kind;
    result.innerHTML = "<b>" + title + "</b>" + msg;
  }
  function museName(r) {
    if (r && r.muse) return '<span class="muse-name">' + esc(r.muse) + "</span>";
    if (r && r.undecided) return '<span class="muse-name muted">muse: undecided</span>';
    return "";
  }
  function museHtml(r) {
    return r && r.muse ? '<span class="muse">Your muse: <b>' + esc(r.muse) + "</b></span>" : "";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function check() {
    var code = input.value.trim().toUpperCase();
    if (!code) {
      show("no", "Empty!", "Type your code first.");
      input.focus(); shake(); return;
    }
    checkBtn.classList.add("loading");
    show("wait", "Connecting…", "Dialing the Last Christmas Line");
    say("Calling…<br>wait!");

    var p;
    if (CFG.APPS_SCRIPT_URL) p = lookupScript(code);
    else if (CFG.SHEET_CSV_URL) p = lookupSheet(code);
    else p = lookupDemo(code);
    // With a real Google source connected, a failed lookup must not fall back to the demo codes.
    if (!CFG.APPS_SCRIPT_URL && !CFG.SHEET_CSV_URL) p = p.catch(function () { return lookupDemo(code); });

    Promise.all([p, new Promise(function (r) { setTimeout(r, 1100); })]).then(function (out) {
      var r = out[0];
      checkBtn.classList.remove("loading");
      if (!r) {
        show("no", "Not found", "We couldn't find that code.");
        say("Wrong<br>number!"); shake();
      } else if (r.pass) {
        show("ok", "Your code passed. Merry Christmas!", museName(r) + (r.message ? '<span class="note">' + esc(r.message) + "</span>" : ""));
        say("Pick up!<br>Merry<br>Christmas!");
        var b = checkBtn.getBoundingClientRect();
        confetti(40, b.left + b.width / 2, b.top);
      } else {
        show("no", "Line closed ✕", esc(r.message || "Your code did not pass.") + museHtml(r));
        say("please don't<br>call!"); shake();
      }
      if (/[?&]debug/.test(location.search)) {         // ?debug shows which source answered
        var src = CFG.APPS_SCRIPT_URL ? "Google Doc via Apps Script" : CFG.SHEET_CSV_URL ? "Google Sheet" : "DEMO codes (config.js has no Apps Script URL)";
        result.insertAdjacentHTML("beforeend", '<small class="dbg">source: ' + esc(src) + "</small>");
      }
    }).catch(function (err) {
      checkBtn.classList.remove("loading");
      var detail = "";
      if (/[?&]debug/.test(location.search)) {      // open the site with ?debug to see what went wrong
        detail = '<small class="dbg">' + esc(String((err && err.message) || err)) + "</small>";
      }
      if (window.console) console.error("Code check failed:", err);
      show("no", "Line busy", "We couldn't reach the switchboard. Please try again in a moment." + detail);
      shake();
    });
  }
  checkBtn.addEventListener("click", check);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  input.addEventListener("input", function () { result.className = "result"; });

  renderNotifs();
})();
