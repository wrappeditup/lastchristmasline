(function () {
  "use strict";

  /* ---------- config (config.js is loaded first; these are only fallbacks) ---------- */
  window.LCL_CONFIG = window.LCL_CONFIG || {};
  var CFG = window.LCL_CONFIG;
  CFG.APPS_SCRIPT_URL = CFG.APPS_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbw0fde0a0vaaG_SCiBkqqXuL46YqYy78jRkZXFznSchg6tLpw8Fj2lBFO9TPlPjCn7C/exec";
  CFG.YOUTUBE_ID = CFG.YOUTUBE_ID || "aBpYk9vuneE";
  var PASS_WORDS = CFG.PASS_WORDS || ["pass", "passed", "yes", "ok", "lolos", "true", "approved"];
  var PENDING_WORDS = CFG.PENDING_WORDS || ["pending", "undecided", "wait", "waiting", "maybe", "menunggu"];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- falling snow ---------- */
  (function snow() {
    var box = $("#snow");
    if (!box) return;
    var n = window.innerWidth < 600 ? 22 : 40;
    for (var i = 0; i < n; i++) {
      var f = document.createElement("span");
      f.className = "flake";
      f.textContent = Math.random() > 0.4 ? "\u2744" : "\u2726";
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = 10 + Math.random() * 18 + "px";
      f.style.opacity = 0.5 + Math.random() * 0.5;
      f.style.animationDuration = 8 + Math.random() * 10 + "s";
      f.style.animationDelay = -Math.random() * 14 + "s";
      f.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
      box.appendChild(f);
    }
  })();

  /* ---------- intro (incoming call) ---------- */
  var intro = $("#intro");
  function closeIntro() { if (intro) intro.classList.add("gone"); }
  var btnDecline = $("#btnDecline");
  var btnAnswer = $("#btnAnswer");
  if (btnDecline) btnDecline.addEventListener("click", function () { closeIntro(); });
  if (btnAnswer) btnAnswer.addEventListener("click", function () { closeIntro(); startMusic(); });

  /* ---------- phone screens ---------- */
  var titles = { call: "Call", msg: "Messages", notif: "Notifications", home: "Check Line" };
  var current = "home";
  var chatTimers = [];

  function go(name) {
    if (!titles[name]) return;
    current = name;
    $$(".screen").forEach(function (s) {
      s.classList.toggle("active", s.id === "screen-" + name);
    });
    $$(".nav-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-go") === name);
    });
    var st = $("#screenTitle");
    if (st) st.textContent = titles[name];
    if (name === "msg") playChat();
    if (name === "notif") {
      renderNotifs();
      var dot = $("#notifDot");
      if (dot) dot.classList.add("hide");
    }
  }

  $$(".nav-btn").forEach(function (b) {
    b.addEventListener("click", function () { go(b.getAttribute("data-go")); });
  });

  var backBtn = $("#backBtn");
  if (backBtn) {
    backBtn.addEventListener("click", function () {
      if (current === "home") showView("landing");
      else go("home");
    });
  }

  /* ---------- views (landing / check / about / rules / join / caretaker) ---------- */
  var VIEWS = ["landing", "check", "about", "rules", "join", "caretaker"];

  function showView(name) {
    if (VIEWS.indexOf(name) < 0) name = "landing";
    VIEWS.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("active", v === name);
    });
    try {
      if (location.hash.replace("#", "") !== name) location.hash = name;
    } catch (e) {}
    window.scrollTo(0, 0);
    if (name === "check") go("home");
  }

  $$("[data-view]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      showView(a.getAttribute("data-view"));
    });
  });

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
    var target = VIEWS.indexOf(h) > -1 ? h : "landing";
    VIEWS.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("active", v === target);
    });
  })();

  /* ---------- caretaker lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg");
  function closeLb() {
    if (!lb || !lbImg) return;
    lb.hidden = true;
    lbImg.removeAttribute("src");
  }
  $$(".ct-card").forEach(function (c) {
    c.addEventListener("click", function () {
      if (!lb || !lbImg) return;
      var img = c.querySelector("img");
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lb.hidden = false;
    });
  });
  if (lb) lb.addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lb && !lb.hidden) closeLb();
  });

  /* ---------- messages ---------- */
  var SMS = [
    { from: "Unknown", text: "i miss you" },
    { from: "Unknown", text: "pick up. it's christmas eve" },
    { from: "Unknown", text: "it's cold out here" },
    { from: "Missed call", text: "99x missed call" },
    { from: "Unknown", text: "please" },
    { from: "Unknown", text: "can i call you?" }
  ];
  function playChat() {
    chatTimers.forEach(clearTimeout);
    chatTimers = [];
    var chat = $("#chat");
    if (!chat) return;
    chat.innerHTML = "";
    var total = SMS.length;
    SMS.forEach(function (m, i) {
      var card = document.createElement("div");
      card.className = "sms" + (i === 0 ? " latest" : "");
      var from = document.createElement("small");
      from.textContent = m.from;
      var p = document.createElement("p");
      p.textContent = m.text;
      card.appendChild(from);
      card.appendChild(p);
      card.style.animationDelay = (total - 1 - i) * 0.45 + 0.2 + "s";
      chat.appendChild(card);
    });
  }

  /* ---------- notifications ---------- */
  function renderNotifs() {
    var ul = $("#notifs");
    if (!ul) return;
    var times = ["just now", "1 min ago", "2 min ago", "4 min ago", "7 min ago", "11 min ago",
      "16 min ago", "23 min ago", "35 min ago", "1 hour ago", "2 hours ago", "yesterday"];
    ul.innerHTML = "";
    times.forEach(function (t, i) {
      var li = document.createElement("li");
      li.className = "red";
      li.style.animationDelay = i * 0.08 + "s";
      li.innerHTML = '<span class="ic">&#9742;</span><div>missed call<small>last christmas line \u00b7 ' + t + "</small></div>";
      ul.appendChild(li);
    });
    var more = document.createElement("li");
    more.className = "red more";
    more.style.animationDelay = times.length * 0.08 + "s";
    more.innerHTML = '<span class="ic">&#9742;</span><div>+87 more missed calls<small>99x missed call</small></div>';
    ul.appendChild(more);
  }

  /* ---------- call screen ---------- */
  var callBtn = $("#callBtn"), declineBtn = $("#declineBtn"), callingText = $("#callingText");
  var callingHTML = callingText ? callingText.innerHTML : "";
  var declineTimer;

  function shake() {
    var p = $("#phone");
    if (!p) return;
    p.classList.remove("shake");
    void p.offsetWidth;
    p.classList.add("shake");
  }

  if (callBtn) {
    callBtn.href = "https://www.youtube.com/watch?v=" + CFG.YOUTUBE_ID;
    callBtn.addEventListener("click", function () {
      if (playing) stopMusic();
    });
  }
  if (declineBtn) {
    declineBtn.addEventListener("click", function () {
      clearTimeout(declineTimer);
      if (callingText) {
        callingText.textContent = "call declined";
        callingText.classList.add("declined");
      }
      shake();
      declineTimer = setTimeout(function () {
        if (callingText) {
          callingText.innerHTML = callingHTML;
          callingText.classList.remove("declined");
        }
      }, 2200);
    });
  }

  /* ---------- code checker ---------- */
  var codeInput = $("#codeInput");
  var checkBtn = $("#checkBtn");
  var resultBox = $("#result");

  function isPass(v) {
    if (v === true) return true;
    if (v === false || v == null) return false;
    return PASS_WORDS.indexOf(String(v).trim().toLowerCase()) > -1;
  }
  
    function isPending(v) {
    if (v == null) return false;
    return PENDING_WORDS.indexOf(String(v).trim().toLowerCase()) > -1;
  }

  function showResult(kind, html) {
    if (!resultBox) return;
    resultBox.className = "result show " + kind;
    resultBox.innerHTML = html;
  }

  function renderResult(r) {
    if (r.pass) {
      var html =
        '<b>' +
        '<span style="font-family:OgdredWeary !important;font-size:40px !important">Y</span>' +
        '<span style="font-family:Klasikap !important;font-size:28px !important">our code passed. Merry Christma</span>' +
        '<span style="font-family:Youthead !important;font-size:40px !important">s!</span>' +
        '</b>';
      if (r.message) html += "<span>" + esc(r.message) + "</span>";
      if (r.muse) html += '<span class="muse">Muse: <b class="muse-name">' + esc(r.muse) + "</b></span>";
      showResult("ok", html);
    } else if (r.pending) {
      var pmsg = r.message || "Your line is still undecided. Check again later.";
      showResult("pending", "<b>Still undecided</b><span>" + esc(pmsg) + "</span>");
    } else {
      var msg = r.message || "Not this time. Please don't call!";
      showResult("no", "<b>Line closed</b><span>" + esc(msg) + "</span>");
    }
  }

  /* turn whatever the Apps Script / sheet returns into { pass, message, muse } */
  function normalize(data) {
    if (!data) return null;
    if (typeof data === "string") {
      var parts = data.split("|").map(function (s) { return s.trim(); });
      if (parts.length >= 2) return { pass: isPass(parts[1]), pending: isPending(parts[1]), message: parts[2] || "", muse: parts[3] || "" };
      return null;
    }
    if (data.found === false) return { pass: false, message: data.message || "Code not found." };
    var status = data.status !== undefined ? data.status : data.pass;
    return {
      pass: isPass(status),
      pending: isPending(status),
      message: data.message || data.msg || "",
      muse: data.muse || data.Muse || ""
    };
  }

  function lookupRemote(code) {
    var url = CFG.APPS_SCRIPT_URL;
    if (!url) return Promise.reject(new Error("no url"));
    var full = url + (url.indexOf("?") > -1 ? "&" : "?") + "code=" + encodeURIComponent(code);
    return fetch(full, { method: "GET" })
      .then(function (res) {
        if (!res.ok) throw new Error("http " + res.status);
        return res.text();
      })
      .then(function (text) {
        var data;
        try { data = JSON.parse(text); } catch (e) { data = text; }
        var n = normalize(data);
        if (!n) throw new Error("bad response");
        return n;
      });
  }

  function lookupDemo(code) {
    var d = CFG.DEMO_CODES && CFG.DEMO_CODES[code];
    if (d) return { pass: !!d.pass, message: d.message || "", muse: d.muse || "" };
    return { pass: false, message: "Code not found." };
  }

  function checkCode() {
    if (!codeInput || !checkBtn) return;
    var code = codeInput.value.trim().toUpperCase();
    if (!code) {
      showResult("wait", "Please enter your code first.");
      shake();
      return;
    }
    checkBtn.classList.add("loading");
    showResult("wait", "Dialing the Last Christmas Line" + "...");
    lookupRemote(code)
      .catch(function () { return lookupDemo(code); })
      .then(function (r) {
        checkBtn.classList.remove("loading");
        renderResult(r);
        if (!r.pass && !r.pending) shake();
      });
  }

  if (checkBtn) checkBtn.addEventListener("click", checkCode);
  if (codeInput) {
    codeInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") checkCode();
    });
  }

  /* ---------- music ---------- */
  var audio = $("#bgm"), musicBtn = $("#musicBtn"), musicLabel = $("#musicLabel");
  var playing = false;
  var mode = null;
  var actx = null, master = null, loopTimer = null;

  function setUI(on) {
    playing = on;
    if (musicBtn) {
      musicBtn.classList.toggle("playing", on);
      musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    if (musicLabel) musicLabel.textContent = on ? "Pause music" : "Play music";
  }

  function checkFile() {
    return new Promise(function (res) {
      if (!CFG.MUSIC_FILE) return res(false);
      if (location.protocol === "file:") return res(true);
      fetch(CFG.MUSIC_FILE, { method: "HEAD" })
        .then(function (r) { res(r.ok); })
        .catch(function () { res(false); });
    });
  }

  var N = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
  var MELODY = [
    ["E", 1], ["E", 1], ["E", 2], ["E", 1], ["E", 1], ["E", 2], ["E", 1], ["G", 1], ["C", 1.5], ["D", 0.5], ["E", 4],
    ["F", 1], ["F", 1], ["F", 1.5], ["F", 0.5], ["F", 1], ["E", 1], ["E", 1], ["E", 0.5], ["E", 0.5], ["E", 1], ["D", 1], ["D", 1], ["E", 1], ["D", 2], ["G", 2],
    ["E", 1], ["E", 1], ["E", 2], ["E", 1], ["E", 1], ["E", 2], ["E", 1], ["G", 1], ["C", 1.5], ["D", 0.5], ["E", 4],
    ["F", 1], ["F", 1], ["F", 1.5], ["F", 0.5], ["F", 1], ["E", 1], ["E", 1], ["E", 0.5], ["E", 0.5], ["G", 1], ["G", 1], ["F", 1], ["D", 1], ["C", 4]
  ];
  var BEAT = 0.4;

  function bell(freq, t, dur) {
    [[1, "sine", 0.5], [2.76, "sine", 0.12], [4.1, "triangle", 0.05]].forEach(function (p) {
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = p[1];
      o.frequency.value = freq * p[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(p[2], t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.5);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + dur + 0.6);
    });
  }

  function jingle(t) {
    var len = Math.floor(actx.sampleRate * 0.06);
    var buf = actx.createBuffer(1, len, actx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var s = actx.createBufferSource();
    s.buffer = buf;
    var f = actx.createBiquadFilter();
    f.type = "highpass";
    f.frequency.value = 6000;
    var g = actx.createGain();
    g.gain.value = 0.08;
    s.connect(f);
    f.connect(g);
    g.connect(master);
    s.start(t);
  }

  function scheduleTune() {
    var t = actx.currentTime + 0.1, total = 0;
    MELODY.forEach(function (n) {
      bell(N[n[0]], t + total * BEAT, n[1] * BEAT);
      total += n[1];
    });
    for (var i = 0; i < total * 2; i++) jingle(t + i * BEAT * 0.5);
    loopTimer = setTimeout(scheduleTune, (total * BEAT + 1.5) * 1000);
  }

  function startSynth() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!actx) {
      actx = new AC();
      master = actx.createGain();
      master.gain.value = 0.5;
      master.connect(actx.destination);
    }
    if (actx.state === "suspended") actx.resume();
    mode = "synth";
    scheduleTune();
    setUI(true);
  }

  function startMusic() {
    if (playing) return;
    checkFile().then(function (ok) {
      if (ok && audio) {
        audio.src = CFG.MUSIC_FILE;
        audio.loop = true;
        var p = audio.play();
        mode = "file";
        setUI(true);
        if (p && p.catch) p.catch(function () { mode = null; setUI(false); startSynth(); });
      } else {
        startSynth();
      }
    });
  }

  function stopMusic() {
    if (mode === "file" && audio) audio.pause();
    if (mode === "synth") {
      clearTimeout(loopTimer);
      if (actx && actx.state === "running") actx.suspend();
    }
    mode = null;
    setUI(false);
  }

  if (musicBtn) {
    musicBtn.addEventListener("click", function () {
      if (playing) stopMusic();
      else startMusic();
    });
  }
})();
