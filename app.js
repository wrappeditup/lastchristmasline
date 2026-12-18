(function () {
  "use strict";
  window.LCL_CONFIG = {
    APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbw0fde0a0vaaG_SCiBkqqXuL46YqYy78jRkZXFznSchg6tLpw8Fj2lBFO9TPlPjCn7C/exec",
    YOUTUBE_ID: "aBpYk9vuneE"
  };
  var CFG = window.LCL_CONFIG;
  var $ = function (s, r) { return (r \vert{}\vert{} document).querySelector(s); }; var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- falling snow ---------- */
  (function snow() {
    var box = $("#snow");
    if (!box) return;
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
    $$(".screen").forEach(function (s) { s.classList.toggle("active", s.id === "screen-" + name); }); $$
(".nav-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.go === name); });
    var st = $("#screenTitle");
    if (st) st.textContent = titles[name];
    if (name === "msg") playChat();
    if (name === "notif") {
      renderNotifs();
      var dot = $("#notifDot"); if (dot) dot.classList.add("hide"); } } $$(".nav-btn").forEach(function (b) {
    b.addEventListener("click", function () { go(b.dataset.go); });
  });
  var backBtn = $("#backBtn"); if (backBtn) { backBtn.addEventListener("click", function () { if (current === "home") showView("landing"); else go("home"); }); }    /* ---------- views (landing / check / about / rules / join / caretaker) ---------- */ var VIEWS = ["landing", "check", "about", "rules", "join", "caretaker"]; function showView(name) { if (VIEWS.indexOf(name) < 0) name = "landing"; VIEWS.forEach(function (v) { var el = document.getElementById("view-" + v); if (el) el.classList.toggle("active", v === name); }); try { if (location.hash.replace("#", "") !== name) location.hash = name; } catch (e) {} window.scrollTo(0, 0); if (name === "check") { go("home"); } } $$("[data-view]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); showView(a.getAttribute("data-view")); });
  });

  /* ---------- caretaker lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg"); function closeLb() { if (!lb \vert{}\vert{} !lbImg) return; lb.hidden = true; lbImg.removeAttribute("src"); } $$(".ct-card").forEach(function (c) {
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
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb && !lb.hidden) closeLb(); });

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
      card.appendChild(from); card.appendChild(p);
      card.style.animationDelay = (total - 1 - i) * 0.45 + 0.2 + "s";
      chat.appendChild(card);
    });
    chatTimers.push(setTimeout(function () { say("please don't<br>call!"); }, total * 450 + 600));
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
  var callingHTML = callingText ? callingText.innerHTML : "", declineTimer;
  var YT_ID = CFG.YOUTUBE_ID || "aBpYk9vuneE";
  if (callBtn) {
    callBtn.href = "https://www.youtube.com/watch?v=" + YT_ID;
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

  function shake() {
    var p = $("#phone");
    if (!p) return;
    p.classList.remove("shake"); void p.offsetWidth; p.classList.add("shake");
  }

  /* ---------- music ---------- */
  var audio = $("#bgm"), btn = $("#musicBtn"), label = $("#musicLabel");
  var mode = null;
  var playing = false;
  var actx = null, master = null, loopTimer = null;

  function setUI(on) {
    playing = on;
    if (btn) {
      btn.classList.toggle("playing", on);
      btn.setAttribute("aria-pressed", on);
    }
    if (label) label.textContent = on ? "Pause music" : "Play music";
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
    for (
