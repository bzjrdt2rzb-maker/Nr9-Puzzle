/* Rätsel-Rallye – Kern: Menü, Runden, Punkte, Ton, Overlays.
   Die einzelnen Minispiele stehen in games.js und melden sich über RR.register() an. */
(function () {
  'use strict';

  var COLLECTION = 'https://bzjrdt2rzb-maker.github.io/Nr5-spielesammlung/';
  var KEY = 'raetsel-rallye-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Hilfen für die Minispiele ---------- */
  var U = {
    $: $, $$: $$,
    rnd: function (n) { return Math.floor(Math.random() * n); },
    range: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
    pick: function (a) { return a[Math.floor(Math.random() * a.length)]; },
    shuffle: function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
    seq: function (n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; },
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); },
    icon: function (id, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  };

  /* Farbpalette für Spielsymbole: hell, mittel, dunkel */
  var PAL = {
    red: ['#ffa3a3', '#ef4459', '#8f1630', 'Rot', 'rote'],
    orange: ['#ffc58a', '#fb8a2e', '#9a3f07', 'Orange', 'orange'],
    yellow: ['#fff1a0', '#fbc531', '#94620a', 'Gelb', 'gelbe'],
    green: ['#a7f3b5', '#2fbf63', '#14612f', 'Grün', 'grüne'],
    teal: ['#a5f3e9', '#18b8a8', '#0b5d57', 'Türkis', 'türkise'],
    blue: ['#a9d2ff', '#3b82f6', '#173e8c', 'Blau', 'blaue'],
    violet: ['#d6c2ff', '#8b5cf6', '#46238f', 'Lila', 'lila'],
    pink: ['#ffc2e6', '#ec4899', '#86164f', 'Rosa', 'rosa']
  };
  var SYM = {
    star: 'M50 7l12.6 25.6 28.2 4.1-20.4 19.9 4.8 28.1L50 71.4 24.8 84.7l4.8-28.1L9.2 36.7l28.2-4.1z',
    heart: 'M50 88C20 66 8 50 8 33a21 21 0 0 1 42-9 21 21 0 0 1 42 9c0 17-12 33-42 55z',
    moon: 'M60 8a42 42 0 1 0 32 64A35 35 0 0 1 60 8z',
    drop: 'M50 6C36 29 20 46 20 63a30 30 0 0 0 60 0C80 46 64 29 50 6z',
    leaf: 'M86 12C42 12 14 34 14 66c0 8 2 15 6 21 5-19 18-35 38-46-17 15-27 30-31 48 6 2 11 3 16 3 31 0 43-31 43-80z',
    bolt: 'M60 5 17 57h28l-7 38 46-56H56z',
    diamond: 'M50 6 91 50 50 94 9 50z',
    circle: 'M50 9a41 41 0 1 1 0 82 41 41 0 1 1 0-82z',
    triangle: 'M50 9c3 0 5 1 7 4l34 62c3 6-1 12-7 12H16c-6 0-10-6-7-12l34-62c2-3 4-4 7-4z',
    square: 'M27 13h46a14 14 0 0 1 14 14v46a14 14 0 0 1-14 14H27a14 14 0 0 1-14-14V27a14 14 0 0 1 14-14z',
    hex: 'M50 7l37 21.5v43L50 93 13 71.5v-43z',
    plus: 'M39 10h22v29h29v22H61v29H39V61H10V39h29z',
    crown: 'M10 30l21 19 19-33 19 33 21-19-9 56H19z',
    bell: 'M50 7c-5 0-7 3-7 7-15 4-23 17-23 33v17l-9 11h78l-9-11V47c0-16-8-29-23-33 0-4-2-7-7-7zM39 81a11 11 0 0 0 22 0z'
  };
  U.PAL = PAL; U.SYM = SYM;
  U.colors = Object.keys(PAL); U.shapes = Object.keys(SYM);
  /* Mehrschichtiges Symbol: Verlauf, dunkle Kontur, Glanzlicht oben links */
  U.sym = function (shape, color, extra) {
    var p = PAL[color] || PAL.blue, d = SYM[shape] || SYM.circle;
    return '<svg class="sym" viewBox="0 0 100 100" aria-hidden="true"' + (extra || '') + '>' +
      '<path d="' + d + '" transform="translate(2 4)" fill="#000" opacity=".22"/>' +
      '<path d="' + d + '" fill="url(#gr-' + color + ')" stroke="' + p[2] + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="url(#gloss)" opacity=".9"/></svg>';
  };

  /* ---------- Speicher ---------- */
  var store = (function () {
    var d = {};
    try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
    d.best = d.best || {}; d.played = d.played || {};
    if (d.sound == null) d.sound = true;
    if (d.reduce == null) d.reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    return { d: d, save: function () { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* privat */ } } };
  })();

  /* ---------- Ton (WebAudio) ---------- */
  var ac = null;
  function tone(f, dur, type, vol, delay) {
    if (!store.d.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      var t = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.12));
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + (dur || 0.12) + 0.02);
    } catch (e) { /* kein Ton */ }
  }
  var sfx = {
    tone: tone,
    tap: function () { tone(520 + Math.random() * 80, 0.06, 'triangle', 0.06); },
    ok: function () { tone(660, 0.09, 'sine', 0.07); tone(880, 0.12, 'sine', 0.06, 0.07); },
    err: function () { tone(180, 0.16, 'sawtooth', 0.04); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.18, 'triangle', 0.07, i * 0.09); }); },
    big: function () { [392, 523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.07, i * 0.1); }); }
  };
  U.sfx = sfx;

  /* ---------- Registrierung ---------- */
  var GAMES = [];
  var RR = window.RR = { U: U, games: GAMES, register: function (g) { g.set = g.set || 'puzzle'; GAMES.push(g); } };
  function inSet(set) { return GAMES.filter(function (g) { return g.set === set; }); }

  /* ---------- Zustand ---------- */
  var MODES = {
    short: { n: 5, name: 'Sprint', sub: '5 Minispiele' },
    normal: { n: 10, name: 'Rallye', sub: '10 Minispiele' },
    long: { n: 20, name: 'Marathon', sub: '20 Minispiele' },
    endless: { n: Infinity, name: 'Endlos', sub: 'bis du aufhörst' },
    /* BWL-Klausurtraining: nur Spiele aus bwl.js; Schwerpunkte kommen über „weight“ öfter dran */
    bwlfocus: { n: 6, name: 'Muss-können-Training', sub: 'Entscheidungsregeln & Bilanz', set: 'bwl', only: ['ungewiss', 'regeln', 'bilanz'] },
    bwl5: { n: 5, name: 'BWL-Kurztraining', sub: '5 Aufgaben', set: 'bwl' },
    bwl10: { n: 10, name: 'Klausur-Simulation', sub: '10 Aufgaben', set: 'bwl' },
    bwlinf: { n: Infinity, name: 'BWL endlos', sub: 'bis du aufhörst', set: 'bwl' },
    bwlmemo: { n: 6, name: 'Auswendiglern-Runde', sub: 'Definitionen, Lücken, Aufzählungen, Schaubilder', set: 'bwl', only: ['defpuzzle', 'luecke', 'liste', 'schaubild'] },
    bwlmemoinf: { n: Infinity, name: 'Auswendiglernen endlos', sub: 'bis du aufhörst', set: 'bwl', only: ['defpuzzle', 'luecke', 'liste', 'schaubild'] },
    bwldet: { n: 4, name: 'Details-Runde', sub: 'alles aus den Folien', set: 'bwl', only: ['detmix', 'dettf'] },
    bwldetinf: { n: Infinity, name: 'Details endlos', sub: 'bis du aufhörst', set: 'bwl', only: ['detmix', 'dettf'] },
    bwlgl: { n: 6, name: 'Begriffe-Runde', sub: 'Fachbegriffe, Definitionen, Abkürzungen', set: 'bwl', only: ['glkarte', 'glwahl', 'glpaare', 'abk'] },
    bwlglinf: { n: Infinity, name: 'Begriffe endlos', sub: 'bis du aufhörst', set: 'bwl', only: ['glkarte', 'glwahl', 'glpaare', 'abk'] },
    bwlexam: { n: 1, name: 'Probeklausur 70 Minuten', sub: '70 Punkte, neu zusammengestellt', set: 'bwl', only: ['wrprobe'] },
    bwlwrap: { n: 4, name: 'Probeklausur', sub: 'alle vier Aufgabentypen', set: 'bwl', only: ['wrbeg', 'wrerkl', 'wrfall', 'wrrech'] },
    bwlwrapinf: { n: Infinity, name: 'Probeklausur endlos', sub: 'bis du aufhörst', set: 'bwl', only: ['wrbeg', 'wrfall', 'wrrech', 'wrerkl'] }
  };
  var run = null;      // laufende Rallye
  var cur = null;      // laufendes Minispiel {game, ctx, t0, level}
  var tick = null;

  function fmt(sec) { sec = Math.max(0, Math.floor(sec)); var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function gameById(id) { for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i]; return null; }
  function tileHtml(g, cls) {
    return '<span class="gtile ' + (cls || '') + '" style="--c1:' + g.c[0] + ';--c2:' + g.c[1] + '">' + U.icon('g-' + g.id) + '</span>';
  }
  var LVL = ['', 'Leicht', 'Mittel', 'Schwer'];

  /* Zufällige Reihenfolge ohne Wiederholung, bis alle Spiele einmal dran waren */
  function nextGame() {
    if (!run.bag.length) {
      var pool = inSet(run.set || 'puzzle'), ids = [];
      if (run.only) pool = pool.filter(function (g) { return run.only.indexOf(g.id) >= 0; });
      pool.forEach(function (g) { for (var w = 0; w < (g.weight || 1); w++) ids.push(g.id); });
      run.bag = U.shuffle(ids);
      for (var k = 1; k < run.bag.length; k++) if (run.bag[k] === run.bag[k - 1]) { var j = U.rnd(run.bag.length), t = run.bag[k]; run.bag[k] = run.bag[j]; run.bag[j] = t; }
      if (run.last && run.bag[0] === run.last && run.bag.length > 1) run.bag.push(run.bag.shift());
    }
    var id = run.bag.shift(); run.last = id;
    return gameById(id);
  }
  function levelFor(i) {
    if (!isFinite(run.n)) return Math.min(3, 1 + Math.floor(i / 5));
    var n = run.n; return i < n / 3 ? 1 : i < (2 * n) / 3 ? 2 : 3;
  }

  /* ---------- Screens ---------- */
  function show(id) {
    $$('.screen').forEach(function (s) { s.hidden = s.id !== id; });
    document.body.dataset.screen = id;
  }

  /* ---------- Overlay ---------- */
  var lastFocus = null;
  function overlay(html, opts) {
    opts = opts || {};
    var ov = $('#overlay'), box = $('#ovBox');
    lastFocus = document.activeElement;
    box.className = 'ov-box ' + (opts.cls || '');
    box.innerHTML = html;
    ov.hidden = false;
    requestAnimationFrame(function () { ov.classList.add('show'); });
    var f = $('[data-autofocus]', box) || $('button, a', box);
    setTimeout(function () { if (f) f.focus(); }, 40);
    ov.onkeydown = function (e) {
      if (e.key === 'Escape' && opts.onEsc) { e.preventDefault(); opts.onEsc(); }
      if (e.key === 'Tab') {
        var fs = $$('button:not([disabled]), a[href]', box); if (!fs.length) return;
        var a = fs[0], z = fs[fs.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    return box;
  }
  function closeOverlay() {
    var ov = $('#overlay'); ov.classList.remove('show'); ov.hidden = true; $('#ovBox').innerHTML = '';
  }

  /* ---------- Konfetti ---------- */
  function confetti(n) {
    if (store.d.reduce) return;
    var cv = $('#fx'), c = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cols = ['#ffd166', '#5eead4', '#ff7a8a', '#a78bfa', '#7dd3fc', '#86efac'];
    var ps = [];
    for (var i = 0; i < (n || 90); i++) ps.push({ x: innerWidth / 2 + (Math.random() - 0.5) * 120, y: innerHeight * 0.42, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * 6, w: 5 + Math.random() * 6, h: 3 + Math.random() * 5, c: cols[i % cols.length], s: (Math.random() - 0.5) * 0.4, life: 0 });
    var t0 = performance.now();
    (function frame(t) {
      c.clearRect(0, 0, innerWidth, innerHeight);
      var alive = false;
      ps.forEach(function (p) {
        p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.s;
        if (p.y < innerHeight + 20) alive = true;
        c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.c; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); c.restore();
      });
      if (alive && t - t0 < 3500) requestAnimationFrame(frame); else c.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  }

  /* ---------- Minispiel starten ---------- */
  function makeCtx(level) {
    var timers = [], listeners = [], dead = false, won = false;
    var ctx = {
      level: level, U: U, sfx: sfx,
      reduce: function () { return store.d.reduce; },
      isDone: function () { return won || dead; },
      misses: [],
      /* Lernspiele hinterlegen hier, wie die Lösung samt Erklärung aussieht (HTML) */
      solution: function (fn) { ctx.solveFn = fn; },
      /* Lernspiele melden Fehler mit einem Merksatz: kostet Punkte, landet in der Wiederholungsliste */
      miss: function (note) { ctx.misses.push(note || ''); },
      status: function (t, kind) { var s = $('#status'); s.textContent = t || ''; s.className = 'status' + (kind ? ' ' + kind : ''); },
      timeout: function (fn, ms) { var id = setTimeout(function () { if (!dead) fn(); }, ms); timers.push(id); return id; },
      interval: function (fn, ms) { var id = setInterval(function () { if (!dead) fn(); }, ms); timers.push(id); return id; },
      on: function (t, ev, fn, o) { t.addEventListener(ev, fn, o); listeners.push([t, ev, fn, o]); },
      shake: function (node) { node = node || $('#board'); node.classList.remove('shake'); void node.offsetWidth; node.classList.add('shake'); },
      win: function (msg) {
        if (won || dead) return; won = true;
        sfx.win();
        $('#board').classList.add('solved');
        ctx.status(msg || 'Geschafft!', 'ok');
        setTimeout(function () { if (!dead) finishRound(false); }, store.d.reduce ? 350 : 900);
      },
      destroy: function () {
        dead = true;
        timers.forEach(function (id) { clearTimeout(id); clearInterval(id); });
        listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
      }
    };
    return ctx;
  }

  function mountGame(g, level) {
    if (cur && cur.ctx) cur.ctx.destroy();
    var board = $('#board');
    board.className = 'board b-' + g.id; board.innerHTML = '';
    $('#gName').textContent = g.name;
    $('#gHow').textContent = typeof g.how === 'function' ? g.how(level) : g.how;
    $('#gIcon').innerHTML = tileHtml(g, 'lg');
    $('#gLevel').textContent = LVL[level];
    $('#gLevel').dataset.l = level;
    var ctx = makeCtx(level);
    ctx.status('');
    cur = { game: g, ctx: ctx, level: level, t0: performance.now() };
    try { g.make(board, ctx); } catch (err) { console.error(err); ctx.status('Dieses Rätsel hat sich verhakt. Tippe auf „Neu mischen“.', 'bad'); }
    $('#btnReroll').hidden = g.noReroll === true;
    $('#btnSolve').hidden = !ctx.solveFn;
    $('#btnHelp').hidden = !(g.set === 'bwl' && RR.help);
  }
  /* Lösung mit Erklärung: kostet einmal pro Aufgabe Punkte wie ein Fehler, die Zeit läuft weiter */
  function showSolution() {
    if (!cur || !cur.ctx.solveFn || cur.ctx.isDone()) return;
    var html;
    try { html = cur.ctx.solveFn(); } catch (e) { console.error(e); return; }
    if (!cur.ctx.solvedShown) { cur.ctx.solvedShown = true; cur.ctx.misses.push(''); }
    var box = overlay('<div class="sol"><p class="eyebrow">' + U.icon('i-bulb') + ' Lösung mit Erklärung</p><h2>' + U.esc(cur.game.name) + '</h2>' +
      '<div class="sol-body">' + html + '</div>' +
      '<p class="sol-note">Probier die Aufgabe jetzt selbst zu Ende oder mische eine neue. Das Ansehen der Lösung zählt wie ein Fehler (−20 Punkte).</p>' +
      '<div class="row"><button class="btn primary big" type="button" data-close data-autofocus>' + U.icon('i-play') + '<span>Weiter üben</span></button></div></div>',
      { cls: 'pop wide', onEsc: closeOverlay });
    $('[data-close]', box).addEventListener('click', closeOverlay);
    setTimeout(function () { box.scrollTop = 0; }, 80);
  }

  function startRound() {
    var i = run.i, g = nextGame(), level = run.practice ? run.level : levelFor(i);
    run.cur = { id: g.id, level: level };
    updateHud();
    var box = overlay(
      '<div class="intro">' + tileHtml(g, 'xl float') +
      '<p class="eyebrow">' + (run.practice ? 'Übung' : (run.set === 'bwl' ? 'Aufgabe ' : 'Minispiel ') + (i + 1) + (isFinite(run.n) ? ' von ' + run.n : '')) + ' · <span class="lvl" data-l="' + level + '">' + LVL[level] + '</span></p>' +
      '<h2>' + U.esc(g.name) + '</h2><p class="how">' + U.esc(typeof g.how === 'function' ? g.how(level) : g.how) + '</p>' +
      '<button class="btn primary big" type="button" data-go data-autofocus>' + U.icon('i-play') + '<span>Los geht’s</span></button></div>',
      { cls: 'pop', onEsc: function () { go(); } });
    function go() {
      closeOverlay(); show('play'); mountGame(g, level); startTick();
      tone(440, 0.08, 'triangle', 0.05); tone(660, 0.1, 'triangle', 0.05, 0.06);
    }
    $('[data-go]', box).addEventListener('click', go);
  }

  function startTick() {
    stopTick();
    tick = setInterval(function () {
      if (!cur) return;
      $('#tRound').textContent = fmt((performance.now() - cur.t0) / 1000);
      if (run && !run.practice) $('#tTotal').textContent = fmt(run.time + (performance.now() - cur.t0) / 1000);
    }, 250);
  }
  function stopTick() { if (tick) clearInterval(tick); tick = null; }

  function scoreFor(g, level, sec, misses) {
    var par = (g.par || 40) * (0.8 + level * 0.35);
    var base = 100 + (level - 1) * 50;
    var bonus = Math.max(0, Math.round(100 * (1 - sec / par)));
    var minus = Math.min(base - 20, (misses || 0) * 20);
    return { base: base, bonus: bonus, minus: minus, total: base + bonus - minus };
  }
  function notesOf(list) {
    var seen = {}, out = [];
    list.forEach(function (n) { if (n && !seen[n]) { seen[n] = 1; out.push(n); } });
    return out;
  }
  function notesHtml(notes, max) {
    if (!notes.length) return '';
    return '<div class="review"><h3>' + U.icon('i-eye') + '<span>Zum Wiederholen</span></h3><ul>' +
      notes.slice(0, max || 8).map(function (n) { return '<li>' + U.esc(n) + '</li>'; }).join('') + '</ul></div>';
  }

  function finishRound(skipped) {
    if (!cur || !run) return;
    var sec = (performance.now() - cur.t0) / 1000, g = cur.game, level = cur.level;
    cur.ctx.destroy(); stopTick();
    var misses = cur.ctx.misses.slice();
    var sc = skipped ? { base: 0, bonus: 0, minus: 0, total: 0 } : scoreFor(g, level, sec, misses.length);
    run.time += sec; run.score += sc.total;
    run.log.push({ id: g.id, level: level, sec: sec, pts: sc.total, skipped: skipped, misses: misses });
    run.i++;
    if (!skipped) { store.d.played[g.id] = (store.d.played[g.id] || 0) + 1; store.save(); }
    updateHud();
    cur = null;
    if (run.practice) return practiceDone(g, level, sec, sc, skipped, misses);
    var last = run.i >= run.n;
    if (!skipped) confetti(60);
    var box = overlay(
      '<div class="result">' +
      (skipped ? '<div class="res-ico skip">' + U.icon('i-skip') + '</div><h2>Übersprungen</h2><p class="how">Kein Problem – weiter geht’s mit ' + (run.set === 'bwl' ? 'der nächsten Aufgabe' : 'dem nächsten Rätsel') + '.</p>'
        : '<div class="res-ico">' + starsSvg(sc.bonus) + '</div><h2>' + U.esc(g.name) + ' gelöst!</h2>' +
        '<dl class="pts"><div><dt>Gelöst (' + LVL[level] + ')</dt><dd>+' + sc.base + '</dd></div><div><dt>Tempo-Bonus · ' + fmt(sec) + '</dt><dd>+' + sc.bonus + '</dd></div>' +
        (sc.minus ? '<div class="minus"><dt>' + misses.length + ' Fehler</dt><dd>−' + sc.minus + '</dd></div>' : '') + '<div class="sum"><dt>Gesamt bisher</dt><dd data-count="' + run.score + '">' + (run.score - sc.total) + '</dd></div></dl>' + notesHtml(notesOf(misses), 3)) +
      '<div class="row">' +
      (!isFinite(run.n) ? '<button class="btn ghost" type="button" data-end>' + U.icon('i-flag') + '<span>Beenden</span></button>' : '') +
      '<button class="btn primary big" type="button" data-next data-autofocus>' + U.icon(last ? 'i-trophy' : 'i-next') + '<span>' + (last ? 'Zum Ergebnis' : run.set === 'bwl' ? 'Nächste Aufgabe' : 'Nächstes Rätsel') + '</span></button></div></div>',
      { cls: 'pop', onEsc: function () { next(); } });
    countUp($('[data-count]', box));
    function next() { closeOverlay(); if (last) endRun(); else startRound(); }
    $('[data-next]', box).addEventListener('click', next);
    var e = $('[data-end]', box); if (e) e.addEventListener('click', function () { closeOverlay(); endRun(); });
  }

  function starsSvg(bonus) {
    var n = bonus >= 60 ? 3 : bonus >= 25 ? 2 : 1, h = '<svg class="stars" viewBox="0 0 150 52" aria-label="' + n + ' von 3 Sternen" role="img">';
    for (var i = 0; i < 3; i++) {
      var on = i < n, x = 8 + i * 46, y = i === 1 ? 0 : 8;
      h += '<g transform="translate(' + x + ' ' + y + ') scale(.42)" class="' + (on ? 'st on' : 'st') + '" style="--d:' + (i * 120) + 'ms"><path d="' + SYM.star + '" fill="' + (on ? 'url(#gr-yellow)' : '#3a3560') + '" stroke="' + (on ? '#94620a' : '#2a2548') + '" stroke-width="5" stroke-linejoin="round"/>' + (on ? '<path d="' + SYM.star + '" fill="url(#gloss)"/>' : '') + '</g>';
    }
    return h + '</svg>';
  }
  function countUp(node) {
    if (!node) return;
    var to = +node.dataset.count, from = +node.textContent;
    if (store.d.reduce) { node.textContent = to; return; }
    var t0 = performance.now();
    (function f(t) { var k = Math.min(1, (t - t0) / 700); node.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
  }

  function practiceDone(g, level, sec, sc, skipped, misses) {
    if (!skipped) confetti(50);
    var box = overlay(
      '<div class="result"><div class="res-ico">' + (skipped ? U.icon('i-skip') : starsSvg(sc.bonus)) + '</div>' +
      '<h2>' + (skipped ? 'Abgebrochen' : U.esc(g.name) + ' gelöst!') + '</h2>' +
      (skipped ? '' : '<p class="how">Zeit: <b class="num">' + fmt(sec) + '</b> · ' + sc.total + ' Punkte (' + LVL[level] + ')' + (g.set === 'bwl' ? (misses.length ? ' · ' + misses.length + ' Fehler' : ' · fehlerfrei') : '') + '</p>' + notesHtml(notesOf(misses), 5)) +
      '<div class="row"><button class="btn ghost" type="button" data-menu>' + U.icon('i-home') + '<span>Zum Menü</span></button>' +
      '<button class="btn primary big" type="button" data-again data-autofocus>' + U.icon('i-restart') + '<span>Noch einmal</span></button></div></div>',
      { cls: 'pop', onEsc: function () { closeOverlay(); toMenu(); } });
    $('[data-menu]', box).addEventListener('click', function () { closeOverlay(); toMenu(); });
    $('[data-again]', box).addEventListener('click', function () { closeOverlay(); practice(g.id, level); });
  }

  function endRun() {
    stopTick();
    var r = run, key = r.mode, best = store.d.best[key], solved = r.log.filter(function (l) { return !l.skipped; }).length;
    var isBest = r.score > 0 && (!best || r.score > best.score);
    if (isBest) { store.d.best[key] = { score: r.score, time: Math.round(r.time), solved: solved, n: r.log.length }; store.save(); }
    confetti(140); sfx.big();
    var rows = r.log.map(function (l, i) {
      var g = gameById(l.id);
      return '<li>' + tileHtml(g, 'sm') + '<span class="nm">' + (i + 1) + '. ' + U.esc(g.name) + ' <small class="lvl" data-l="' + l.level + '">' + LVL[l.level] + '</small></span><span class="num">' + (l.skipped ? '–' : fmt(l.sec)) + '</span><b class="num' + (l.skipped ? ' sk' : '') + '">' + (l.skipped ? 'übersprungen' : '+' + l.pts) + '</b></li>';
    }).join('');
    var box = overlay(
      '<div class="final"><div class="trophy">' + trophySvg() + '</div>' +
      '<p class="eyebrow">' + MODES[key].name + ' beendet</p><h2>' + (isBest ? 'Neuer Rekord!' : 'Super gemacht!') + '</h2>' +
      '<div class="kpis"><div><b class="num" data-count="' + r.score + '">0</b><span>Punkte</span></div><div><b class="num">' + solved + '/' + r.log.length + '</b><span>gelöst</span></div><div><b class="num">' + fmt(r.time) + '</b><span>Zeit</span></div></div>' +
      (best && !isBest ? '<p class="how">Dein Rekord: <b class="num">' + best.score + '</b> Punkte</p>' : '') +
      '<ol class="log">' + rows + '</ol>' +
      notesHtml(notesOf([].concat.apply([], r.log.map(function (l) { return l.misses || []; }))), 8) +
      '<div class="row"><button class="btn ghost" type="button" data-menu>' + U.icon('i-home') + '<span>Zum Menü</span></button>' +
      '<button class="btn primary big" type="button" data-again data-autofocus>' + U.icon('i-restart') + '<span>' + (r.set === 'bwl' ? 'Neue Runde' : 'Neue Rallye') + '</span></button></div></div>',
      { cls: 'pop wide', onEsc: function () { closeOverlay(); toMenu(); } });
    countUp($('[data-count]', box));
    $('[data-menu]', box).addEventListener('click', function () { closeOverlay(); toMenu(); });
    $('[data-again]', box).addEventListener('click', function () { closeOverlay(); startRun(key); });
    run = null;
  }
  function trophySvg() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="tr-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1a0"/><stop offset=".5" stop-color="#fbc531"/><stop offset="1" stop-color="#b9761f"/></linearGradient></defs>' +
      '<circle cx="60" cy="56" r="50" fill="#ffd166" opacity=".12"/><g class="rays" stroke="#ffd166" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M60 4v10M60 98v8M8 56h10M102 56h10M23 19l7 7M90 86l7 7M97 19l-7 7M30 86l-7 7"/></g>' +
      '<path d="M38 22h44v18c0 14-10 26-22 26S38 54 38 40Z" fill="url(#tr-g)" stroke="#7a4a0a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M38 28H26c0 14 6 20 14 22M82 28h12c0 14-6 20-14 22" fill="none" stroke="#b9761f" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M54 66h12l2 14H52Z" fill="#d89a2a" stroke="#7a4a0a" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="80" width="40" height="14" rx="4" fill="url(#tr-g)" stroke="#7a4a0a" stroke-width="3"/>' +
      '<path d="M46 28c0 10 3 18 8 22" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"/>' +
      '<path d="M60 30l3.6 7.3 8 1.2-5.8 5.6 1.4 8L60 48.3l-7.2 3.8 1.4-8-5.8-5.6 8-1.2Z" fill="#fff8d6"/></svg>';
  }

  /* ---------- HUD ---------- */
  function updateHud() {
    if (!run) return;
    $('#hudRun').hidden = !!run.practice;
    $('#score').textContent = run.score;
    $('#roundNo').textContent = run.practice ? 'Übung' : (Math.min(run.i + 1, run.n) + (isFinite(run.n) ? ' / ' + run.n : ''));
    var bar = $('#progress');
    if (run.practice || !isFinite(run.n)) { bar.hidden = true; }
    else {
      bar.hidden = false;
      var h = ''; for (var i = 0; i < run.n; i++) { var l = run.log[i]; h += '<i class="' + (l ? (l.skipped ? 'sk' : 'ok') : i === run.i ? 'now' : '') + '"></i>'; }
      bar.innerHTML = h;
    }
    $('#btnEnd').hidden = !(run && !isFinite(run.n) && !run.practice);
  }

  /* ---------- Starten ---------- */
  function startRun(mode) {
    var M = MODES[mode];
    run = { mode: mode, n: M.n, set: M.set || 'puzzle', only: M.only || null, i: 0, score: 0, time: 0, log: [], bag: [], last: null };
    $('#tTotal').textContent = '00:00';
    startRound();
  }
  function practice(id, level) {
    run = { practice: true, mode: 'practice', set: gameById(id).set, n: 1, i: 0, score: 0, time: 0, log: [], bag: [id], level: level };
    startRound();
  }
  function toMenu() {
    if (cur) { cur.ctx.destroy(); cur = null; }
    stopTick(); run = null; show('menu'); renderMenu();
  }
  function askLeave() {
    var box = overlay('<div class="result"><h2>' + (run && run.set === 'bwl' && !run.practice ? 'Training verlassen?' : 'Rallye verlassen?') + '</h2><p class="how">' + (run && !run.practice ? 'Dein Fortschritt in dieser Runde geht verloren.' : 'Diese Aufgabe wird abgebrochen.') + '</p>' +
      '<div class="row"><button class="btn ghost" type="button" data-stay data-autofocus>' + U.icon('i-play') + '<span>Weiterspielen</span></button>' +
      '<button class="btn danger" type="button" data-leave>' + U.icon('i-home') + '<span>Zum Menü</span></button></div></div>', { cls: 'pop', onEsc: function () { closeOverlay(); } });
    $('[data-stay]', box).addEventListener('click', closeOverlay);
    $('[data-leave]', box).addEventListener('click', function () { closeOverlay(); toMenu(); });
  }

  /* ---------- Menü ---------- */
  var practiceLevel = 1;
  function renderMenu() {
    $$('[data-mode]').forEach(function (b) {
      var m = b.dataset.mode, best = store.d.best[m], el = $('.best', b);
      el.innerHTML = best ? U.icon('i-trophy') + '<span>Rekord <b class="num">' + best.score + '</b></span>' : '<span>noch kein Rekord</span>';
    });
    $('#gameCount').textContent = inSet('puzzle').length;
    $('#gallery').innerHTML = galleryHtml(inSet('puzzle'));
    $('#bwlGallery').innerHTML = galleryHtml(inSet('bwl').filter(function (g) { return !g.cat; }));
    $('#memoGallery').innerHTML = galleryHtml(inSet('bwl').filter(function (g) { return g.cat === 'memo'; }));
    $('#detGallery').innerHTML = galleryHtml(inSet('bwl').filter(function (g) { return g.cat === 'detail'; }));
    $('#glGallery').innerHTML = galleryHtml(inSet('bwl').filter(function (g) { return g.cat === 'begriffe'; }));
    if ($('#wrapGallery')) $('#wrapGallery').innerHTML = galleryHtml(inSet('bwl').filter(function (g) { return g.cat === 'wrap'; }));
    (RR.onMenu || []).forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
    renderStats();
    setTab(store.d.tab || 'spiele', true); setBcat(store.d.bcat || 'klausur', true);
    syncSettings();
  }
  /* ---------- Filter: Spiele | BWL | Anderes, in BWL: Klausurtraining | Auswendiglernen ---------- */
  var TABS = ['spiele', 'bwl', 'anderes'];
  function setTab(t, quiet) {
    if (TABS.indexOf(t) < 0) t = 'spiele';
    $$('[data-tab]').forEach(function (b) { var on = b.dataset.tab === t; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    $$('[data-pane]').forEach(function (el) { el.hidden = el.dataset.pane !== t; });
    if (store.d.tab !== t) { store.d.tab = t; store.save(); }
    if (!quiet && history.replaceState) history.replaceState(null, '', '#' + t);
  }
  var BCATS = ['klausur', 'wrap', 'memo', 'detail', 'begriffe'], HASHCAT = { auswendiglernen: 'memo', details: 'detail', begriffe: 'begriffe', klausur: 'klausur', probeklausur: 'wrap', wrapup: 'wrap' };
  function setBcat(c) {
    if (BCATS.indexOf(c) < 0) c = 'klausur';
    $$('[data-bcat]').forEach(function (b) { var on = b.dataset.bcat === c; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    $$('[data-bpane]').forEach(function (el) { el.hidden = el.dataset.bpane !== c; });
    if (store.d.bcat !== c) { store.d.bcat = c; store.save(); }
  }
  function tabKeys(sel, set) {
    $$(sel).forEach(function (b, i, all) {
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
        e.preventDefault(); var nb = all[(i + d + all.length) % all.length]; set(nb.dataset[sel === '[data-tab]' ? 'tab' : 'bcat']); nb.focus();
      });
    });
  }
  function renderStats() {
    var el = $('#stats'); if (!el) return;
    function solved(set) { return inSet(set).reduce(function (a, g) { return a + (store.d.played[g.id] || 0); }, 0); }
    var fav = GAMES.slice().sort(function (a, b) { return (store.d.played[b.id] || 0) - (store.d.played[a.id] || 0); })[0];
    var rec = Object.keys(MODES).filter(function (k) { return store.d.best[k]; });
    el.innerHTML = '<div><dt>Rätsel gelöst</dt><dd class="num">' + solved('puzzle') + '</dd></div>' +
      '<div><dt>BWL-Aufgaben gelöst</dt><dd class="num">' + solved('bwl') + '</dd></div>' +
      '<div><dt>Am häufigsten gespielt</dt><dd>' + (fav && store.d.played[fav.id] ? U.esc(fav.name) : '–') + '</dd></div>' +
      '<div class="wide"><dt>Rekorde</dt><dd>' + (rec.length ? '<ul>' + rec.map(function (k) { return '<li>' + U.esc(MODES[k].name) + ': <b class="num">' + store.d.best[k].score + '</b></li>'; }).join('') + '</ul>' : 'noch keine – spiel eine Runde!') + '</dd></div>';
  }
  function galleryHtml(list) {
    return list.map(function (g) {
      var n = store.d.played[g.id] || 0;
      return '<li><button class="gcard" type="button" data-practice="' + g.id + '" style="--c1:' + g.c[0] + ';--c2:' + g.c[1] + '">' +
        tileHtml(g) + '<span class="gtxt"><b>' + U.esc(g.name) + '</b><small>' + U.esc(g.short) + '</small></span>' +
        (n ? '<span class="played" title="' + n + '× gelöst">' + U.icon('i-check') + '<span class="num">' + n + '</span></span>' : '') +
        '</button></li>';
    }).join('');
  }
  function syncSettings() {
    var s = $('#btnSound'); s.setAttribute('aria-pressed', String(store.d.sound));
    $('use', s).setAttribute('href', store.d.sound ? '#i-sound' : '#i-mute');
    $('.lbl', s).textContent = store.d.sound ? 'Ton an' : 'Ton aus';
    var r = $('#btnMotion'); r.setAttribute('aria-pressed', String(store.d.reduce));
    $('.lbl', r).textContent = store.d.reduce ? 'Wenig Bewegung' : 'Animationen an';
    $$('[data-toggle="sound"]').forEach(function (b) { b.setAttribute('aria-pressed', String(store.d.sound)); $('use', b).setAttribute('href', store.d.sound ? '#i-sound' : '#i-mute'); $('.lbl', b).textContent = store.d.sound ? 'Ton an' : 'Ton aus'; });
    $$('[data-toggle="motion"]').forEach(function (b) { b.setAttribute('aria-pressed', String(store.d.reduce)); $('.lbl', b).textContent = store.d.reduce ? 'Wenig Bewegung' : 'Animationen an'; });
    document.documentElement.classList.toggle('reduce', store.d.reduce);
    var hs = $('#hudSound'); $('use', hs).setAttribute('href', store.d.sound ? '#i-sound' : '#i-mute'); hs.setAttribute('aria-pressed', String(store.d.sound));
  }

  /* ---------- Symbole/Verläufe einmal anlegen ---------- */
  function defs() {
    var h = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>';
    Object.keys(PAL).forEach(function (k) {
      var p = PAL[k];
      h += '<linearGradient id="gr-' + k + '" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="' + p[0] + '"/><stop offset=".55" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[2] + '"/></linearGradient>';
      h += '<radialGradient id="rg-' + k + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="' + p[0] + '"/><stop offset=".7" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[2] + '"/></radialGradient>';
    });
    h += '</defs></svg>';
    document.body.insertAdjacentHTML('afterbegin', h);
  }

  /* ---------- Hintergrund: schwebende Formen ---------- */
  function sky() {
    var el = $('#floaters'), h = '';
    var shapes = ['star', 'diamond', 'circle', 'hex', 'plus', 'triangle'];
    for (var i = 0; i < 14; i++) {
      var s = 18 + Math.random() * 38;
      h += '<span style="left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + s + 'px;height:' + s + 'px;--d:' + (8 + Math.random() * 10) + 's;--o:' + (-Math.random() * 10) + 's;--r:' + (Math.random() * 360) + 'deg">' + U.sym(shapes[i % shapes.length], U.colors[i % U.colors.length]) + '</span>';
    }
    el.innerHTML = h;
  }

  /* ---------- Init ---------- */
  function init() {
    defs(); sky();
    $$('.collection-link').forEach(function (a) { a.href = COLLECTION; });
    $$('[data-mode]').forEach(function (b) { b.addEventListener('click', function () { tone(520, 0.08, 'triangle', 0.06); startRun(b.dataset.mode); }); });
    $$('.gallery').forEach(function (gal) { gal.addEventListener('click', function (e) { var b = e.target.closest('[data-practice]'); if (b) practice(b.dataset.practice, practiceLevel); }); });
    $$('[data-plevel]').forEach(function (b) {
      b.addEventListener('click', function () {
        practiceLevel = +b.dataset.plevel;
        $$('[data-plevel]').forEach(function (x) { x.setAttribute('aria-checked', String(+x.dataset.plevel === practiceLevel)); });
      });
    });
    $('#btnSound').addEventListener('click', function () { store.d.sound = !store.d.sound; store.save(); syncSettings(); tone(660, 0.08); });
    $('#hudSound').addEventListener('click', function () { store.d.sound = !store.d.sound; store.save(); syncSettings(); tone(660, 0.08); });
    $('#btnMotion').addEventListener('click', function () { store.d.reduce = !store.d.reduce; store.save(); syncSettings(); });
    $$('[data-toggle="sound"]').forEach(function (b) { b.addEventListener('click', function () { store.d.sound = !store.d.sound; store.save(); syncSettings(); tone(660, 0.08); }); });
    $$('[data-toggle="motion"]').forEach(function (b) { b.addEventListener('click', function () { store.d.reduce = !store.d.reduce; store.save(); syncSettings(); }); });
    $$('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { sfx.tap(); setTab(b.dataset.tab); }); });
    $$('[data-bcat]').forEach(function (b) { b.addEventListener('click', function () { sfx.tap(); setBcat(b.dataset.bcat); }); });
    $$('[data-goto]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); setTab(a.dataset.goto); $('.tabs').scrollIntoView({ block: 'start' }); }); });
    tabKeys('[data-tab]', setTab); tabKeys('[data-bcat]', setBcat);
    window.addEventListener('hashchange', function () { var t = location.hash.slice(1); if (TABS.indexOf(t) >= 0) setTab(t, true); else if (HASHCAT[t]) { setTab('bwl', true); setBcat(HASHCAT[t]); } });
    var h = location.hash.slice(1); if (TABS.indexOf(h) >= 0) { store.d.tab = h; } else if (HASHCAT[h]) { store.d.tab = 'bwl'; store.d.bcat = HASHCAT[h]; }
    $('#btnHome').addEventListener('click', askLeave);
    $('#btnSolve').addEventListener('click', function () { sfx.tap(); showSolution(); });
    $('#btnHelp').addEventListener('click', function () { if (cur && RR.help) { sfx.tap(); RR.help.forBoard($('#board'), cur.game); } });
    $('#btnSkip').addEventListener('click', function () { if (cur && !cur.ctx.isDone()) { sfx.tap(); finishRound(true); } });
    $('#btnReroll').addEventListener('click', function () { if (cur && !cur.ctx.isDone()) { var t0 = cur.t0; mountGame(cur.game, cur.level); cur.t0 = t0; sfx.tap(); } });
    $('#btnEnd').addEventListener('click', function () { if (cur) { cur.ctx.destroy(); cur = null; } endRun(); });
    renderMenu(); show('menu');
  }
  document.addEventListener('DOMContentLoaded', init);
  RR.overlay = overlay; RR.closeOverlay = closeOverlay;
  RR._debug = { practice: function (id, l) { practice(id, l || 1); closeOverlay(); show('play'); mountGame(gameById(id), l || 1); startTick(); }, cur: function () { return cur; } };
})();
