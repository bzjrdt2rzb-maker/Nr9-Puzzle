/* Rätsel-Rallye – die Minispiele.
   Jedes Spiel: { id, name, short, how, c:[farbe1, farbe2], par (Sekunden), make(board, ctx) }
   ctx: level (1–3), win(), status(), sfx, timeout(), interval(), on(), shake(), reduce() */
(function () {
  'use strict';
  var RR = window.RR, U = RR.U, $ = U.$, $$ = U.$$;
  var reg = RR.register;

  function grid(b, cls, n, m, cell) {
    var h = '<div class="' + cls + '" style="--n:' + n + ';--m:' + (m || n) + '">';
    for (var i = 0; i < n * (m || n); i++) h += cell(i);
    b.innerHTML = h + '</div>';
    return b.firstChild;
  }
  function plural(n, a, b) { return n === 1 ? a : b; }

  /* =====================================================================
     1. Lichter aus (wie die Lämpchen im Escape Room)
     ===================================================================== */
  reg({
    id: 'lights', name: 'Alle Lampen an', short: 'Lampen umschalten', c: ['#ffd166', '#f59e0b'], par: 35,
    how: 'Tippe eine Lampe an: Sie und ihre Nachbarn oben, unten, links und rechts schalten um. Bring alle Lampen zum Leuchten.',
    make: function (b, x) {
      var n = [3, 4, 5][x.level - 1], L = [], moves = 0, i;
      for (i = 0; i < n * n; i++) L.push(1);
      function press(k) {
        var r = Math.floor(k / n), c = k % n;
        [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(function (p) { if (p[0] >= 0 && p[0] < n && p[1] >= 0 && p[1] < n) L[p[0] * n + p[1]] ^= 1; });
      }
      var presses = U.shuffle(U.seq(n * n)).slice(0, n + x.level + 1);
      presses.forEach(press);
      if (L.every(Boolean)) press(0);
      var bulb = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="halo" cx="24" cy="20" r="20"/><path class="glass" d="M24 5a14 14 0 0 0-8.4 25.2c1.6 1.4 2.4 3.2 2.4 5.2h12c0-2 .8-3.8 2.4-5.2A14 14 0 0 0 24 5Z"/><path class="wire" d="M20 29l2-8 2 4 2-4 2 8"/><rect class="base" x="18" y="36" width="12" height="7" rx="2.5"/><path class="shine" d="M16 14a9 9 0 0 1 5-5"/></svg>';
      var g = grid(b, 'g-lights', n, n, function (k) { return '<button type="button" class="bulb" data-k="' + k + '">' + bulb + '</button>'; });
      function paint() {
        $$('.bulb', g).forEach(function (el, k) { el.classList.toggle('on', !!L[k]); el.setAttribute('aria-label', 'Lampe ' + (k + 1) + (L[k] ? ', an' : ', aus')); el.setAttribute('aria-pressed', String(!!L[k])); });
        var on = L.filter(Boolean).length;
        x.status(on + ' von ' + L.length + ' Lampen leuchten · ' + moves + ' ' + plural(moves, 'Zug', 'Züge'));
      }
      g.addEventListener('click', function (e) {
        var el = e.target.closest('.bulb'); if (!el || x.isDone()) return;
        press(+el.dataset.k); moves++; x.sfx.tone(300 + L.filter(Boolean).length * 30, 0.07, 'triangle', 0.06); paint();
        if (L.every(Boolean)) x.win('Alles hell! ' + moves + ' Züge.');
      });
      paint();
    }
  });

  /* =====================================================================
     2. Schiebepuzzle
     ===================================================================== */
  var SLIDE_BG = [
    'linear-gradient(135deg,#ff9a76 0%,#ffd166 35%,#5eead4 70%,#6d43e0 100%)',
    'linear-gradient(160deg,#a78bfa 0%,#f472b6 40%,#fb923c 75%,#fde047 100%)',
    'linear-gradient(120deg,#34d399 0%,#22d3ee 40%,#6366f1 80%,#a855f7 100%)'
  ];
  reg({
    id: 'slide', name: 'Schiebepuzzle', short: 'Teile ordnen', c: ['#5eead4', '#0e9f9a'], par: 70,
    how: function (l) { return 'Schiebe die Teile in die Lücke, bis die Zahlen von 1 bis ' + (l === 3 ? 15 : 8) + ' der Reihe nach liegen – die Lücke kommt unten rechts hin.'; },
    make: function (b, x) {
      var n = x.level === 3 ? 4 : 3, N = n * n, S = U.seq(N), e = N - 1, prev = -1, steps = [0, 30, 60, 140][x.level];
      for (var s = 0; s < steps; s++) {
        var nb = neighbors(e).filter(function (k) { return k !== prev; }), k = U.pick(nb);
        S[e] = S[k]; S[k] = N - 1; prev = e; e = k;
      }
      if (solvedS()) { var k2 = neighbors(e)[0]; S[e] = S[k2]; S[k2] = N - 1; }
      function neighbors(p) { var r = Math.floor(p / n), c = p % n, a = []; if (r > 0) a.push(p - n); if (r < n - 1) a.push(p + n); if (c > 0) a.push(p - 1); if (c < n - 1) a.push(p + 1); return a; }
      function solvedS() { for (var i = 0; i < N; i++) if (S[i] !== i) return false; return true; }
      var bg = U.pick(SLIDE_BG), moves = 0;
      var wrap = grid(b, 'g-slide', n, n, function () { return ''; });
      var tiles = [];
      for (var t = 0; t < N - 1; t++) {
        var el = document.createElement('button');
        el.type = 'button'; el.className = 'stile'; el.dataset.t = t;
        el.style.backgroundImage = bg;
        el.style.backgroundSize = (n * 100) + '% ' + (n * 100) + '%';
        el.style.backgroundPosition = ((t % n) / (n - 1) * 100) + '% ' + (Math.floor(t / n) / (n - 1) * 100) + '%';
        el.innerHTML = '<span>' + (t + 1) + '</span>';
        el.setAttribute('aria-label', 'Teil ' + (t + 1));
        wrap.appendChild(el); tiles.push(el);
      }
      function place() {
        S.forEach(function (t, p) {
          if (t === N - 1) return;
          var el = tiles[t]; el.style.setProperty('--x', p % n); el.style.setProperty('--y', Math.floor(p / n));
          el.classList.toggle('home', t === p);
        });
        x.status(moves + ' ' + plural(moves, 'Zug', 'Züge'));
      }
      wrap.addEventListener('click', function (ev) {
        var el = ev.target.closest('.stile'); if (!el || x.isDone()) return;
        var p = S.indexOf(+el.dataset.t), em = S.indexOf(N - 1);
        if (neighbors(em).indexOf(p) < 0) { x.sfx.err(); x.shake(el); return; }
        S[em] = S[p]; S[p] = N - 1; moves++; x.sfx.tap(); place();
        if (solvedS()) x.win('Alles an seinem Platz – ' + moves + ' Züge.');
      });
      place();
    }
  });

  /* =====================================================================
     3. Rohre verbinden
     ===================================================================== */
  reg({
    id: 'pipes', name: 'Wasserleitung', short: 'Rohre drehen', c: ['#7dd3fc', '#2563eb'], par: 60,
    how: 'Tippe Rohrstücke an, um sie zu drehen. Verbinde alle Rohre mit der Quelle in der Mitte – ohne offene Enden.',
    make: function (b, x) {
      var n = [4, 5, 6][x.level - 1], N = n * n, M = [], seen = [], i;
      var DIR = [[-1, 0, 1, 4], [0, 1, 2, 8], [1, 0, 4, 1], [0, -1, 8, 2]]; // dr, dc, bit, gegenbit
      for (i = 0; i < N; i++) { M.push(0); seen.push(false); }
      var src = Math.floor(n / 2) * n + Math.floor((n - 1) / 2);
      // zufälliger Spannbaum (Prim-artig)
      var front = [src]; seen[src] = true;
      while (front.length) {
        var fi = U.rnd(front.length), cur = front[fi], r = Math.floor(cur / n), c = cur % n;
        var opts = DIR.filter(function (d) { var rr = r + d[0], cc = c + d[1]; return rr >= 0 && rr < n && cc >= 0 && cc < n && !seen[rr * n + cc] && countBits(M[cur]) < 3; });
        if (!opts.length) { front.splice(fi, 1); continue; }
        var d = U.pick(opts), nx = (r + d[0]) * n + c + d[1];
        M[cur] |= d[2]; M[nx] |= d[3]; seen[nx] = true; front.push(nx);
      }
      for (i = 0; i < N; i++) if (!seen[i]) { /* sollte nie passieren */ }
      function countBits(m) { return (m & 1) + (m >> 1 & 1) + (m >> 2 & 1) + (m >> 3 & 1); }
      function rot(m) { return ((m << 1) | (m >> 3)) & 15; }
      var R = M.map(function () { return 0; }), A = M.slice();
      for (i = 0; i < N; i++) { var k = U.rnd(4); for (var j = 0; j < k; j++) A[i] = rot(A[i]); R[i] = k * 90; }
      if (check().all) { A[0] = rot(A[0]); R[0] += 90; if (check().all) { A[1] = rot(A[1]); R[1] += 90; } }
      function check() {
        var reach = {}, q = [src], open = false; reach[src] = 1;
        while (q.length) {
          var p = q.shift(), r = Math.floor(p / n), c = p % n;
          DIR.forEach(function (d) {
            if (!(A[p] & d[2])) return;
            var rr = r + d[0], cc = c + d[1];
            if (rr < 0 || rr >= n || cc < 0 || cc >= n) { open = true; return; }
            var nx = rr * n + cc;
            if (!(A[nx] & d[3])) { open = true; return; }
            if (!reach[nx]) { reach[nx] = 1; q.push(nx); }
          });
        }
        var cnt = Object.keys(reach).length;
        return { reach: reach, all: cnt === N && !open, cnt: cnt };
      }
      function pipeSvg(m, isSrc) {
        var h = '<svg viewBox="0 0 100 100" aria-hidden="true"><g class="pp">';
        // Arme in Grundstellung (oben=1, rechts=2, unten=4, links=8)
        var arms = { 1: 'M50 50V-2', 2: 'M50 50H102', 4: 'M50 50V102', 8: 'M50 50H-2' };
        var d = ''; [1, 2, 4, 8].forEach(function (bit) { if (m & bit) d += arms[bit]; });
        h += '<path class="p-out" d="' + d + '"/><path class="p-in" d="' + d + '"/><path class="p-water" d="' + d + '"/>';
        h += isSrc ? '<circle class="p-src" cx="50" cy="50" r="22"/><circle class="p-src-in" cx="50" cy="50" r="12"/>' : (countBits(m) === 1 ? '<circle class="p-end" cx="50" cy="50" r="15"/>' : '<circle class="p-joint" cx="50" cy="50" r="14"/>');
        return h + '</g></svg>';
      }
      var g = grid(b, 'g-pipes', n, n, function (k) { return '<button type="button" class="pipe' + (k === src ? ' src' : '') + '" data-k="' + k + '" aria-label="Rohr ' + (k + 1) + '"><span class="rot" style="transform:rotate(' + R[k] + 'deg)">' + pipeSvg(M[k], k === src) + '</span></button>'; });
      function paint() {
        var ch = check();
        $$('.pipe', g).forEach(function (el, k) { el.classList.toggle('wet', !!ch.reach[k]); });
        x.status(ch.cnt + ' von ' + N + ' Rohren verbunden');
        return ch;
      }
      g.addEventListener('click', function (e) {
        var el = e.target.closest('.pipe'); if (!el || x.isDone()) return;
        var k = +el.dataset.k; A[k] = rot(A[k]); R[k] += 90;
        $('.rot', el).style.transform = 'rotate(' + R[k] + 'deg)';
        x.sfx.tone(240 + U.rnd(60), 0.05, 'square', 0.03);
        if (paint().all) x.win('Das Wasser fließt überall!');
      });
      paint();
    }
  });

  /* =====================================================================
     4. Memory
     ===================================================================== */
  reg({
    id: 'memory', name: 'Paare finden', short: 'Memory', c: ['#ff9ad5', '#db2777'], par: 55,
    how: 'Decke immer zwei Karten auf. Findest du ein Paar, bleiben sie offen. Finde alle Paare.',
    make: function (b, x) {
      var pairs = [6, 8, 10][x.level - 1], cols = [4, 4, 5][x.level - 1], rows = pairs * 2 / cols;
      var shapes = U.shuffle(U.shapes.slice()), colors = U.shuffle(U.colors.slice());
      var kinds = []; for (var i = 0; i < pairs; i++) kinds.push([shapes[i % shapes.length], colors[i % colors.length]]);
      var deck = U.shuffle(kinds.concat(kinds).map(function (k, i) { return { k: k, id: kinds.indexOf(k) }; }));
      var g = grid(b, 'g-memory', cols, rows, function (i) {
        var k = deck[i].k;
        return '<button type="button" class="mcard" data-i="' + i + '" aria-label="Karte ' + (i + 1) + ', verdeckt"><span class="mc-in"><span class="mc-back"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6l3.5 8.5 9 .8-6.8 6 2 8.8L20 25.4l-7.7 4.7 2-8.8-6.8-6 9-.8z"/></svg></span><span class="mc-front">' + U.sym(k[0], k[1]) + '</span></span></button>';
      });
      var open = [], found = 0, tries = 0, lock = false;
      g.addEventListener('click', function (e) {
        var el = e.target.closest('.mcard'); if (!el || lock || x.isDone() || el.classList.contains('up')) return;
        el.classList.add('up'); x.sfx.tap();
        var d = deck[+el.dataset.i]; el.setAttribute('aria-label', 'Karte ' + (+el.dataset.i + 1) + ': ' + U.PAL[d.k[1]][3] + ' ' + d.k[0]);
        open.push(el);
        if (open.length === 2) {
          tries++;
          var a = deck[+open[0].dataset.i], c = deck[+open[1].dataset.i];
          if (a.id === c.id) {
            open.forEach(function (o) { o.classList.add('match'); }); open = []; found++; x.sfx.ok();
            if (found === pairs) x.win('Alle ' + pairs + ' Paare gefunden!');
          } else {
            lock = true;
            x.timeout(function () { open.forEach(function (o) { o.classList.remove('up'); o.setAttribute('aria-label', 'Karte ' + (+o.dataset.i + 1) + ', verdeckt'); }); open = []; lock = false; }, 800);
          }
          x.status(found + ' von ' + pairs + ' Paaren · ' + tries + ' Versuche');
        }
      });
      x.status('0 von ' + pairs + ' Paaren');
    }
  });

  /* =====================================================================
     5. Klangfolge (Simon)
     ===================================================================== */
  reg({
    id: 'simon', name: 'Klangfolge', short: 'Folge nachspielen', c: ['#a78bfa', '#6d28d9'], par: 35,
    how: 'Schau und hör genau hin: Die Felder leuchten in einer Reihenfolge auf. Tippe sie danach genauso nach.',
    make: function (b, x) {
      var len = [4, 5, 7][x.level - 1], seqA = [], i, pads = ['teal', 'pink', 'yellow', 'blue'], freq = [330, 415, 494, 587];
      for (i = 0; i < len; i++) seqA.push(U.rnd(4));
      b.innerHTML = '<div class="g-simon"><div class="simon">' + pads.map(function (p, k) { return '<button type="button" class="pad p' + k + '" data-k="' + k + '" style="--pc:' + U.PAL[p][1] + ';--pl:' + U.PAL[p][0] + '" aria-label="Feld ' + (k + 1) + '" disabled></button>'; }).join('') +
        '<div class="hub"><span class="hub-n num">0/' + len + '</span></div></div>' +
        '<button type="button" class="btn ghost small" data-replay disabled>' + U.icon('i-eye') + '<span>Noch einmal zeigen</span></button></div>';
      var pos = 0, busy = true, padsEl = $$('.pad', b), replay = $('[data-replay]', b), hub = $('.hub-n', b);
      function flash(k, d) { padsEl[k].classList.add('lit'); x.sfx.tone(freq[k], d / 1000, 'sine', 0.09); x.timeout(function () { padsEl[k].classList.remove('lit'); }, d); }
      function play() {
        busy = true; pos = 0; hub.textContent = '0/' + len;
        padsEl.forEach(function (p) { p.disabled = true; }); replay.disabled = true;
        x.status('Pass auf …');
        var d = [560, 480, 400][x.level - 1];
        seqA.forEach(function (k, j) { x.timeout(function () { flash(k, d * 0.75); }, 600 + j * d); });
        x.timeout(function () { busy = false; padsEl.forEach(function (p) { p.disabled = false; }); replay.disabled = false; padsEl[0].focus(); x.status('Jetzt du!'); }, 600 + len * d);
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-replay]')) { if (!busy) play(); return; }
        var el = e.target.closest('.pad'); if (!el || busy || x.isDone()) return;
        var k = +el.dataset.k; flash(k, 220);
        if (k !== seqA[pos]) { x.sfx.err(); x.shake($('.simon', b)); x.status('Hoppla – das war falsch. Ich zeige es noch einmal.', 'bad'); busy = true; x.timeout(play, 900); return; }
        pos++; hub.textContent = pos + '/' + len;
        if (pos === len) x.win('Perfekt nachgespielt!');
      });
      play();
    }
  });

  /* =====================================================================
     6. Farbcode knacken
     ===================================================================== */
  reg({
    id: 'code', name: 'Farbcode knacken', short: 'Code erraten', c: ['#86efac', '#16a34a'], par: 80,
    how: function (l) { return 'Errate den geheimen Code aus ' + (l === 1 ? 3 : 4) + ' Farben. Volle Punkte: Farbe am richtigen Platz. Ringe: Farbe kommt vor, aber an anderer Stelle.'; },
    make: function (b, x) {
      var L = x.level === 1 ? 3 : 4, C = ['red', 'yellow', 'green', 'blue', 'violet', 'orange'].slice(0, [4, 5, 6][x.level - 1]);
      var secret = []; for (var i = 0; i < L; i++) secret.push(U.rnd(C.length));
      var guess = [], hist = [];
      b.innerHTML = '<div class="g-code"><ol class="hist"></ol><div class="cur" aria-label="Dein Versuch"></div>' +
        '<div class="palette">' + C.map(function (c, k) { return '<button type="button" class="peg-btn" data-c="' + k + '" aria-label="' + U.PAL[c][3] + '">' + peg(c) + '</button>'; }).join('') + '</div>' +
        '<div class="row"><button type="button" class="btn ghost small" data-del>' + U.icon('i-del') + '<span>Löschen</span></button><button type="button" class="btn primary small" data-check disabled>' + U.icon('i-check') + '<span>Prüfen</span></button></div></div>';
      function peg(c) { return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="16" fill="#000" opacity=".25"/><circle cx="20" cy="19" r="16" fill="url(#rg-' + c + ')" stroke="' + U.PAL[c][2] + '" stroke-width="2"/></svg>'; }
      function paint() {
        var h = ''; for (var i = 0; i < L; i++) h += '<span class="slot' + (i === guess.length ? ' next' : '') + '">' + (guess[i] != null ? peg(C[guess[i]]) : '') + '</span>';
        $('.cur', b).innerHTML = h;
        $('[data-check]', b).disabled = guess.length < L;
        $('.hist', b).innerHTML = hist.map(function (hh, j) {
          var fb = ''; for (var a = 0; a < hh.black; a++) fb += '<i class="fb full"></i>'; for (a = 0; a < hh.white; a++) fb += '<i class="fb ring"></i>'; for (a = hh.black + hh.white; a < L; a++) fb += '<i class="fb"></i>';
          return '<li><span class="hn num">' + (j + 1) + '</span><span class="hp">' + hh.g.map(function (k) { return '<span class="slot sm">' + peg(C[k]) + '</span>'; }).join('') + '</span><span class="fbs" aria-label="' + hh.black + ' richtig platziert, ' + hh.white + ' an falscher Stelle">' + fb + '</span></li>';
        }).join('');
        var hl = $('.hist', b); hl.scrollTop = hl.scrollHeight;
      }
      b.addEventListener('click', function (e) {
        if (x.isDone()) return;
        var p = e.target.closest('[data-c]');
        if (p && guess.length < L) { guess.push(+p.dataset.c); x.sfx.tap(); paint(); return; }
        if (e.target.closest('[data-del]')) { guess.pop(); paint(); return; }
        if (e.target.closest('[data-check]') && guess.length === L) {
          var black = 0, white = 0, sc = {}, gc = {};
          guess.forEach(function (k, j) { if (k === secret[j]) black++; else { sc[secret[j]] = (sc[secret[j]] || 0) + 1; gc[k] = (gc[k] || 0) + 1; } });
          Object.keys(gc).forEach(function (k) { white += Math.min(gc[k], sc[k] || 0); });
          hist.push({ g: guess.slice(), black: black, white: white }); guess = [];
          paint();
          if (black === L) x.win('Code geknackt nach ' + hist.length + ' ' + plural(hist.length, 'Versuch', 'Versuchen') + '!');
          else { x.sfx.tone(300 + black * 120, 0.12, 'triangle', 0.06); x.status(black + ' richtig platziert, ' + white + ' an falscher Stelle'); }
        }
      });
      paint();
    }
  });

  /* =====================================================================
     7. Kopfrechnen
     ===================================================================== */
  reg({
    id: 'math', name: 'Kopfrechnen', short: '5 Aufgaben', c: ['#fdba74', '#ea580c'], par: 30,
    how: 'Löse fünf Rechenaufgaben hintereinander. Tippe jeweils das richtige Ergebnis an.',
    make: function (b, x) {
      var total = 5, done = 0;
      function task() {
        var l = x.level, a, c, op, res;
        var kind = l === 1 ? U.pick(['+', '-']) : l === 2 ? U.pick(['+', '-', '×']) : U.pick(['+', '-', '×', '×', ':']);
        if (kind === '+') { a = U.range(2, [12, 45, 90][l - 1]); c = U.range(2, [9, 40, 90][l - 1]); res = a + c; }
        else if (kind === '-') { a = U.range(6, [20, 60, 150][l - 1]); c = U.range(1, a - 1); res = a - c; }
        else if (kind === '×') { a = U.range(2, l === 2 ? 5 : 9); c = U.range(2, l === 2 ? 10 : 12); res = a * c; }
        else { c = U.range(2, 9); res = U.range(2, 10); a = c * res; }
        var opts = [res];
        while (opts.length < 4) { var w = res + U.pick([-10, -2, -1, 1, 2, 10, -3, 3, c, -c]); if (w >= 0 && opts.indexOf(w) < 0) opts.push(w); }
        U.shuffle(opts);
        b.innerHTML = '<div class="g-math"><div class="dots">' + U.seq(total).map(function (i) { return '<i class="' + (i < done ? 'ok' : i === done ? 'now' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="eq"><span class="num">' + a + '</span><b>' + kind + '</b><span class="num">' + c + '</span><b>=</b><span class="q">?</span></div>' +
          '<div class="answers">' + opts.map(function (o) { return '<button type="button" class="ans num" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div></div>';
        $('.ans', b).focus();
        x.status('Aufgabe ' + (done + 1) + ' von ' + total);
        b.onclick = function (e) {
          var el = e.target.closest('.ans'); if (!el || x.isDone() || el.disabled) return;
          if (+el.dataset.v === res) {
            el.classList.add('right'); $('.q', b).textContent = res; done++; x.sfx.ok();
            if (done === total) { b.onclick = null; x.win('Alle fünf richtig!'); } else x.timeout(task, 450);
          } else { el.classList.add('wrong'); el.disabled = true; x.sfx.err(); x.shake(el); }
        };
      }
      task();
    }
  });

  /* =====================================================================
     8. Farbröhren sortieren
     ===================================================================== */
  reg({
    id: 'tubes', name: 'Farbröhren', short: 'Kugeln sortieren', c: ['#f0abfc', '#9333ea'], par: 70,
    how: 'Tippe eine Röhre an und dann eine andere: Die obersten Kugeln wandern hinüber – aber nur auf die gleiche Farbe oder in eine leere Röhre. Sortiere jede Farbe in eine eigene Röhre.',
    make: function (b, x) {
      var nc = [3, 4, 5][x.level - 1], cap = 4, cols = U.shuffle(['red', 'yellow', 'green', 'blue', 'violet', 'orange', 'pink']).slice(0, nc);
      var T, balls = [];
      cols.forEach(function (c, i) { for (var k = 0; k < cap; k++) balls.push(i); });
      do {
        U.shuffle(balls); T = [];
        for (var t = 0; t < nc; t++) T.push(balls.slice(t * cap, t * cap + cap));
      } while (T.some(function (tb) { return tb.every(function (v) { return v === tb[0]; }); }));
      T.push([]); T.push([]);
      var sel = -1, moves = 0, hist = [];
      function ball(c) { return '<svg viewBox="0 0 40 40" class="ball" aria-hidden="true"><circle cx="20" cy="22" r="16" fill="#000" opacity=".2"/><circle cx="20" cy="20" r="16" fill="url(#rg-' + c + ')" stroke="' + U.PAL[c][2] + '" stroke-width="1.5"/></svg>'; }
      function paint() {
        b.innerHTML = '<div class="g-tubes" style="--t:' + T.length + '">' + T.map(function (tb, i) {
          var done = tb.length === cap && tb.every(function (v) { return v === tb[0]; });
          return '<button type="button" class="tube' + (i === sel ? ' sel' : '') + (done ? ' full' : '') + '" data-t="' + i + '" aria-label="Röhre ' + (i + 1) + ': ' + (tb.length ? tb.map(function (v) { return U.PAL[cols[v]][3]; }).join(', ') : 'leer') + '"><span class="glass">' +
            tb.map(function (v, k) { return '<span class="bslot' + (i === sel && k === tb.length - 1 ? ' lift' : '') + '">' + ball(cols[v]) + '</span>'; }).join('') + '</span></button>';
        }).join('') + '</div><button type="button" class="btn ghost small undo" data-undo' + (hist.length ? '' : ' disabled') + '>' + U.icon('i-restart') + '<span>Zug zurück</span></button>';
        x.status(moves + ' ' + plural(moves, 'Zug', 'Züge'));
      }
      function solved() { return T.every(function (tb) { return !tb.length || (tb.length === cap && tb.every(function (v) { return v === tb[0]; })); }); }
      b.onclick = function (e) {
        if (x.isDone()) return;
        if (e.target.closest('[data-undo]')) { if (hist.length) { T = hist.pop(); sel = -1; moves++; paint(); } return; }
        var el = e.target.closest('.tube'); if (!el) return;
        var i = +el.dataset.t;
        if (sel < 0) { if (T[i].length) { sel = i; x.sfx.tap(); paint(); var f = $('[data-t="' + i + '"]', b); if (f) f.focus(); } return; }
        if (sel === i) { sel = -1; paint(); return; }
        var from = T[sel], to = T[i], top = from[from.length - 1];
        if (to.length >= cap || (to.length && to[to.length - 1] !== top)) { x.sfx.err(); x.shake(el); sel = -1; paint(); return; }
        hist.push(T.map(function (a) { return a.slice(); }));
        while (from.length && from[from.length - 1] === top && to.length < cap) to.push(from.pop());
        sel = -1; moves++; x.sfx.tone(400 + to.length * 60, 0.08, 'sine', 0.07); paint();
        var f2 = $('[data-t="' + i + '"]', b); if (f2) f2.focus();
        if (solved()) x.win('Alles sortiert in ' + moves + ' Zügen!');
      };
      paint();
    }
  });

  /* =====================================================================
     9. Finde das andere
     ===================================================================== */
  reg({
    id: 'odd', name: 'Eins ist anders', short: 'Unterschied finden', c: ['#fca5a5', '#e11d48'], par: 25,
    how: 'Alle Symbole sehen gleich aus – bis auf eines. Finde es! Drei Runden.',
    make: function (b, x) {
      var rounds = 3, r = 0;
      function round() {
        var n = [4, 5, 6][x.level - 1], N = n * n, odd = U.rnd(N);
        var shape = U.pick(['star', 'heart', 'moon', 'drop', 'leaf', 'bolt', 'bell', 'crown']), color = U.pick(U.colors);
        var kinds = x.level === 1 ? ['color', 'shape'] : x.level === 2 ? ['color', 'shape', 'flip', 'size'] : ['flip', 'size', 'near', 'rot'];
        var kind = U.pick(kinds), oShape = shape, oColor = color, oT = '';
        if (kind === 'color') oColor = U.pick(U.colors.filter(function (c) { return c !== color; }));
        if (kind === 'near') { var near = { red: 'pink', pink: 'red', orange: 'yellow', yellow: 'orange', green: 'teal', teal: 'green', blue: 'violet', violet: 'blue' }; oColor = near[color]; }
        if (kind === 'shape') oShape = U.pick(['star', 'heart', 'moon', 'drop', 'leaf', 'bolt', 'bell', 'crown'].filter(function (s) { return s !== shape; }));
        if (kind === 'flip') oT = 'transform:scaleX(-1)';
        if (kind === 'rot') oT = 'transform:rotate(' + U.pick([90, 180, -90]) + 'deg)';
        if (kind === 'size') oT = 'transform:scale(' + (x.level === 3 ? 0.8 : 0.7) + ')';
        if ((kind === 'flip') && (shape === 'heart' || shape === 'drop' || shape === 'crown' || shape === 'bell' || shape === 'star')) { kind = 'rot'; oT = 'transform:rotate(180deg)'; }
        var g = grid(b, 'g-odd', n, n, function (i) {
          var o = i === odd;
          return '<button type="button" class="oc" data-i="' + i + '" aria-label="Symbol ' + (i + 1) + '"><span style="' + (o ? oT : '') + '">' + U.sym(o ? oShape : shape, o ? oColor : color) + '</span></button>';
        });
        x.status('Runde ' + (r + 1) + ' von ' + rounds);
        g.onclick = function (e) {
          var el = e.target.closest('.oc'); if (!el || x.isDone()) return;
          if (+el.dataset.i === odd) {
            el.classList.add('found'); r++; x.sfx.ok();
            if (r === rounds) x.win('Adleraugen! Alle drei gefunden.'); else x.timeout(round, 500);
          } else { x.sfx.err(); x.shake(el); }
        };
      }
      round();
    }
  });

  /* =====================================================================
     10. Zahlenjagd (Schulte-Tafel)
     ===================================================================== */
  reg({
    id: 'schulte', name: 'Zahlenjagd', short: 'Zahlen der Reihe nach', c: ['#67e8f9', '#0891b2'], par: 30,
    how: function (l) { var n = [9, 16, 25][l - 1]; return 'Tippe die Zahlen von 1 bis ' + n + ' so schnell wie möglich der Reihe nach an.'; },
    make: function (b, x) {
      var n = [3, 4, 5][x.level - 1], N = n * n, nums = U.shuffle(U.seq(N).map(function (i) { return i + 1; })), next = 1;
      var tints = ['teal', 'violet', 'orange', 'pink', 'blue', 'green'];
      var g = grid(b, 'g-schulte', n, n, function (i) { return '<button type="button" class="sc num" data-v="' + nums[i] + '" style="--tc:' + U.PAL[tints[U.rnd(tints.length)]][1] + ';--fs:' + (0.85 + Math.random() * 0.4) + '">' + nums[i] + '</button>'; });
      x.status('Suche die 1');
      g.addEventListener('click', function (e) {
        var el = e.target.closest('.sc'); if (!el || x.isDone() || el.disabled) return;
        if (+el.dataset.v === next) {
          el.classList.add('hit'); el.disabled = true; x.sfx.tone(400 + next * 18, 0.06, 'triangle', 0.06); next++;
          if (next > N) x.win('Alle ' + N + ' Zahlen gefunden!'); else x.status('Suche die ' + next);
        } else { x.sfx.err(); x.shake(el); }
      });
    }
  });

  /* =====================================================================
     11. Muster merken
     ===================================================================== */
  reg({
    id: 'pattern', name: 'Muster merken', short: 'Felder merken', c: ['#c4b5fd', '#7c3aed'], par: 25,
    how: 'Einige Felder leuchten kurz auf. Merk sie dir und tippe sie danach alle an.',
    make: function (b, x) {
      var n = [4, 5, 5][x.level - 1], k = [5, 7, 9][x.level - 1], N = n * n, P = U.shuffle(U.seq(N)).slice(0, k), hit = {}, phase = 'show', errors = 0;
      var g = grid(b, 'g-pattern', n, n, function (i) { return '<button type="button" class="pc" data-i="' + i + '" aria-label="Feld ' + (i + 1) + '" disabled></button>'; });
      var cells = $$('.pc', g);
      function show() {
        phase = 'show'; hit = {};
        cells.forEach(function (c) { c.className = 'pc'; c.disabled = true; });
        P.forEach(function (i) { cells[i].classList.add('lit'); });
        x.status('Merk dir die ' + k + ' leuchtenden Felder …');
        x.timeout(function () {
          P.forEach(function (i) { cells[i].classList.remove('lit'); });
          cells.forEach(function (c) { c.disabled = false; });
          phase = 'play'; cells[0].focus(); x.status('Jetzt du: 0 von ' + k);
        }, [2600, 2600, 2400][x.level - 1]);
      }
      g.addEventListener('click', function (e) {
        var el = e.target.closest('.pc'); if (!el || phase !== 'play' || x.isDone()) return;
        var i = +el.dataset.i; if (hit[i]) return;
        if (P.indexOf(i) >= 0) {
          hit[i] = 1; el.classList.add('ok'); x.sfx.tone(500 + Object.keys(hit).length * 40, 0.07, 'triangle', 0.06);
          var c = Object.keys(hit).length; x.status('Jetzt du: ' + c + ' von ' + k);
          if (c === k) x.win(errors ? 'Geschafft!' : 'Fehlerfrei gemerkt!');
        } else {
          el.classList.add('no'); x.sfx.err(); errors++; phase = 'wait';
          x.status('Leider daneben – schau noch einmal hin.', 'bad');
          x.timeout(show, 900);
        }
      });
      show();
    }
  });

  /* =====================================================================
     12. Labyrinth
     ===================================================================== */
  reg({
    id: 'maze', name: 'Labyrinth', short: 'Weg zum Stern', c: ['#bef264', '#4d7c0f'], par: 40,
    how: 'Führe die Kugel zum Stern. Mit den Pfeiltasten, durch Wischen oder mit den Pfeilknöpfen.',
    make: function (b, x) {
      var n = [7, 10, 13][x.level - 1], W = [], i, vis = [];
      for (i = 0; i < n * n; i++) { W.push(15); vis.push(false); } // Wände: 1 oben, 2 rechts, 4 unten, 8 links
      var st = [0]; vis[0] = true;
      var D = [[-1, 0, 1, 4], [0, 1, 2, 8], [1, 0, 4, 1], [0, -1, 8, 2]];
      while (st.length) {
        var c = st[st.length - 1], r = Math.floor(c / n), cc = c % n;
        var opts = D.filter(function (d) { var rr = r + d[0], c2 = cc + d[1]; return rr >= 0 && rr < n && c2 >= 0 && c2 < n && !vis[rr * n + c2]; });
        if (!opts.length) { st.pop(); continue; }
        var d = U.pick(opts), nx = (r + d[0]) * n + cc + d[1];
        W[c] &= ~d[2]; W[nx] &= ~d[3]; vis[nx] = true; st.push(nx);
      }
      var goal = n * n - 1, pos = 0, S = 100 / n, trail = [0];
      var lines = '';
      for (i = 0; i < n * n; i++) {
        var rx = (i % n) * S, ry = Math.floor(i / n) * S;
        if (W[i] & 1) lines += 'M' + rx + ' ' + ry + 'h' + S;
        if (W[i] & 8) lines += 'M' + rx + ' ' + ry + 'v' + S;
        if ((W[i] & 2) && i % n === n - 1) lines += 'M' + (rx + S) + ' ' + ry + 'v' + S;
        if ((W[i] & 4) && Math.floor(i / n) === n - 1) lines += 'M' + rx + ' ' + (ry + S) + 'h' + S;
      }
      b.innerHTML = '<div class="g-maze"><svg class="maze" viewBox="-2 -2 104 104" role="img" aria-label="Labyrinth"><rect x="-2" y="-2" width="104" height="104" rx="3" class="mz-bg"/>' +
        '<path class="mz-trail" d=""/><path class="mz-wall-sh" d="' + lines + '" transform="translate(.5 .7)"/><path class="mz-wall" d="' + lines + '"/>' +
        '<g transform="translate(' + ((goal % n) * S + S / 2) + ' ' + (Math.floor(goal / n) * S + S / 2) + ') scale(' + (S / 120) + ') translate(-50 -50)" class="mz-goal">' + U.sym('star', 'yellow').replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>' +
        '<g class="mz-me"><circle r="' + (S * 0.32) + '" class="me-glow"/><circle r="' + (S * 0.3) + '" fill="url(#rg-teal)" stroke="#0b5d57" stroke-width="' + (S * 0.06) + '"/></g></svg>' +
        '<div class="dpad"><button type="button" class="hbtn" data-d="0" aria-label="Hoch">' + U.icon('i-up') + '</button><button type="button" class="hbtn" data-d="3" aria-label="Links">' + U.icon('i-left') + '</button><button type="button" class="hbtn" data-d="2" aria-label="Runter">' + U.icon('i-down') + '</button><button type="button" class="hbtn" data-d="1" aria-label="Rechts">' + U.icon('i-right') + '</button></div></div>';
      var me = $('.mz-me', b), tr = $('.mz-trail', b);
      function ctr(p) { return [(p % n) * S + S / 2, Math.floor(p / n) * S + S / 2]; }
      function paint() {
        var q = ctr(pos); me.setAttribute('transform', 'translate(' + q[0] + ' ' + q[1] + ')');
        tr.setAttribute('d', trail.map(function (p, k) { var z = ctr(p); return (k ? 'L' : 'M') + z[0] + ' ' + z[1]; }).join(''));
        tr.style.strokeWidth = S * 0.22;
      }
      function move(di) {
        if (x.isDone()) return;
        var d = D[di]; if (W[pos] & d[2]) { x.sfx.tone(140, 0.05, 'square', 0.03); return; }
        pos = pos + d[0] * n + d[1];
        if (trail.length > 1 && trail[trail.length - 2] === pos) trail.pop(); else trail.push(pos);
        x.sfx.tone(520, 0.03, 'triangle', 0.03); paint();
        if (pos === goal) x.win('Ziel erreicht!');
      }
      // im Gang weiterrollen, bis eine Abzweigung kommt
      function slide(di) {
        move(di); var guard = 0;
        while (!x.isDone() && guard++ < n * 2) {
          var open = D.filter(function (dd, k) { return !(W[pos] & dd[2]) && k !== (di + 2) % 4; });
          if (open.length !== 1 || (W[pos] & D[di][2])) break;
          if (open[0] !== D[di]) break;
          move(di);
        }
      }
      x.on(window, 'keydown', function (e) {
        var m = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3, w: 0, d: 1, s: 2, a: 3 }[e.key];
        if (m == null || !$('#overlay').hidden) return; e.preventDefault(); move(m);
      });
      $('.dpad', b).addEventListener('click', function (e) { var el = e.target.closest('[data-d]'); if (el) move(+el.dataset.d); });
      var sx = 0, sy = 0, svg = $('.maze', b);
      svg.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
      svg.addEventListener('pointerup', function (e) {
        var dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
        slide(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
      });
      paint();
    }
  });

  /* =====================================================================
     13. Drehbild (Eule & Co.)
     ===================================================================== */
  var PICS = {
    owl: '<rect width="300" height="300" fill="#22205a"/><circle cx="60" cy="60" r="34" fill="#fff3c4"/><circle cx="48" cy="52" r="8" fill="#e8dca6"/><circle cx="70" cy="74" r="5" fill="#e8dca6"/>' +
      '<g fill="#fff" opacity=".8"><circle cx="230" cy="40" r="2.5"/><circle cx="262" cy="80" r="2"/><circle cx="200" cy="24" r="1.6"/><circle cx="150" cy="30" r="2"/><circle cx="118" cy="70" r="1.6"/></g>' +
      '<path d="M0 250c50-20 100-8 140 4s110 18 160-10v56H0Z" fill="#1b1648"/><path d="M-10 236h320l-6 16H-4Z" fill="#7a4a24"/><path d="M-10 236h320v5H-10Z" fill="#a8693a"/>' +
      '<g><path d="M150 72c-52 0-80 40-80 96 0 44 30 70 80 70s80-26 80-70c0-56-28-96-80-96Z" fill="#b5713a"/><path d="M150 72c-52 0-80 40-80 96 0 10 2 20 6 28 0-56 30-104 74-104s74 48 74 104c4-8 6-18 6-28 0-56-28-96-80-96Z" fill="#c98547"/>' +
      '<path d="M82 92l-6-40 36 26ZM218 92l6-40-36 26Z" fill="#8a5226"/><path d="M150 140c-28 0-46 20-46 50 0 26 20 44 46 44s46-18 46-44c0-30-18-50-46-50Z" fill="#f3d6a6"/>' +
      '<g fill="#c98547"><path d="M128 170l8 8 8-8M156 170l8 8 8-8M140 196l8 8 8-8M128 216l8 6 8-6M156 216l8 6 8-6"/></g>' +
      '<circle cx="118" cy="124" r="30" fill="#fff5dd"/><circle cx="182" cy="124" r="30" fill="#fff5dd"/><circle cx="118" cy="124" r="18" fill="#ffb020"/><circle cx="182" cy="124" r="18" fill="#ffb020"/>' +
      '<circle cx="122" cy="126" r="10" fill="#1b1037"/><circle cx="178" cy="126" r="10" fill="#1b1037"/><circle cx="126" cy="121" r="4" fill="#fff"/><circle cx="182" cy="121" r="4" fill="#fff"/>' +
      '<path d="M150 140l-10 10 10 16 10-16Z" fill="#ff8a2a"/><path d="M78 160c-18 12-22 44-10 70 10-10 18-30 18-52Z" fill="#8a5226"/><path d="M222 160c18 12 22 44 10 70-10-10-18-30-18-52Z" fill="#8a5226"/>' +
      '<path d="M126 236l-6 10M136 236v12M164 236v12M174 236l6 10" stroke="#ff8a2a" stroke-width="6" stroke-linecap="round"/></g>' +
      '<rect x="6" y="6" width="288" height="288" rx="14" fill="none" stroke="#e9b45c" stroke-width="12"/><rect x="14" y="14" width="272" height="272" rx="8" fill="none" stroke="#7a4a24" stroke-width="3"/>',
    balloon: '<defs><linearGradient id="pb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb7ff"/><stop offset="1" stop-color="#ffd9a6"/></linearGradient></defs><rect width="300" height="300" fill="url(#pb-sky)"/>' +
      '<circle cx="246" cy="62" r="26" fill="#fff4b0"/><g fill="#fff"><ellipse cx="60" cy="70" rx="34" ry="12"/><ellipse cx="82" cy="62" rx="20" ry="13"/><ellipse cx="226" cy="150" rx="30" ry="10"/></g>' +
      '<path d="M0 230c60-40 120-40 170-10s90 20 130-4v84H0Z" fill="#59c26b"/><path d="M0 262c70-26 150-26 210-4s70 10 90 2v40H0Z" fill="#2f9a4a"/>' +
      '<path d="M40 250v-18M34 238h12" stroke="#7a4a24" stroke-width="4"/><circle cx="40" cy="226" r="12" fill="#1f7a3a"/><path d="M250 268v-22" stroke="#7a4a24" stroke-width="5"/><circle cx="250" cy="238" r="16" fill="#1f7a3a"/>' +
      '<g><path d="M150 40c-46 0-72 34-72 72 0 34 30 60 56 88h32c26-28 56-54 56-88 0-38-26-72-72-72Z" fill="#ef4459"/>' +
      '<path d="M150 40c-20 0-32 34-32 72 0 34 12 60 22 88h20c10-28 22-54 22-88 0-38-12-72-32-72Z" fill="#ffd166"/><path d="M150 40c-6 0-10 34-10 72 0 34 4 60 6 88h8c2-28 6-54 6-88 0-38-4-72-10-72Z" fill="#3b82f6"/>' +
      '<path d="M100 76c8-18 22-28 40-32" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".55"/>' +
      '<path d="M134 200l4 26M166 200l-4 26" stroke="#5a3a1a" stroke-width="3"/><rect x="132" y="224" width="36" height="24" rx="4" fill="#a8693a"/><path d="M132 232h36" stroke="#7a4a24" stroke-width="3"/></g>' +
      '<rect x="6" y="6" width="288" height="288" rx="14" fill="none" stroke="#e9b45c" stroke-width="12"/><rect x="14" y="14" width="272" height="272" rx="8" fill="none" stroke="#7a4a24" stroke-width="3"/>',
    rocket: '<rect width="300" height="300" fill="#140f3a"/><g fill="#fff"><circle cx="40" cy="50" r="2"/><circle cx="90" cy="120" r="1.5"/><circle cx="250" cy="40" r="2.4"/><circle cx="220" cy="210" r="1.8"/><circle cx="60" cy="230" r="2"/><circle cx="270" cy="150" r="1.5"/></g>' +
      '<circle cx="236" cy="96" r="34" fill="#f59e8b"/><path d="M204 88c20 6 44 4 64-6" stroke="#d9705c" stroke-width="6" fill="none"/><circle cx="62" cy="96" r="14" fill="#8bd3ff"/>' +
      '<g transform="rotate(20 150 160)"><path d="M150 40c-26 22-36 56-36 96v50h72v-50c0-40-10-74-36-96Z" fill="#eef2ff"/><path d="M150 40c-10 22-14 56-14 96v50h50v-50c0-40-10-74-36-96Z" fill="#c7d2fe"/>' +
      '<path d="M150 40c-12 10-20 22-26 36h52c-6-14-14-26-26-36Z" fill="#ef4459"/><circle cx="150" cy="116" r="16" fill="#3b82f6" stroke="#1e3a8a" stroke-width="5"/><circle cx="145" cy="111" r="5" fill="#bfdbfe"/>' +
      '<path d="M114 160l-26 34h26ZM186 160l26 34h-26Z" fill="#ef4459"/><path d="M128 186h44l-6 14h-32Z" fill="#64748b"/><path d="M134 200c4 28 12 44 16 52 4-8 12-24 16-52Z" fill="#fbbf24"/><path d="M142 200c2 18 6 28 8 34 2-6 6-16 8-34Z" fill="#fff4b0"/></g>' +
      '<rect x="6" y="6" width="288" height="288" rx="14" fill="none" stroke="#e9b45c" stroke-width="12"/><rect x="14" y="14" width="272" height="272" rx="8" fill="none" stroke="#7a4a24" stroke-width="3"/>'
  };
  var picN = 0;
  reg({
    id: 'rotate', name: 'Drehbild', short: 'Bildteile drehen', c: ['#fcd34d', '#d97706'], par: 45,
    how: 'Das Bild ist in Teile zerfallen, die verdreht liegen. Tippe ein Teil an, um es zu drehen, bis das Bild wieder stimmt.',
    make: function (b, x) {
      var n = x.level === 3 ? 4 : 3, N = n * n, key = U.pick(Object.keys(PICS)), id = 'pic' + (++picN), s = 300 / n;
      var R = U.seq(N).map(function () { return U.rnd(4); });
      var need = [3, 5, 9][x.level - 1], wrong = R.filter(Boolean).length;
      U.shuffle(U.seq(N)).forEach(function (k) { if (wrong < need && !R[k]) { R[k] = 1 + U.rnd(3); wrong++; } });
      var A = R.map(function (r) { return r * 90; });
      b.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><symbol id="' + id + '" viewBox="0 0 300 300">' + PICS[key].replace(/id="pb-sky"/g, 'id="' + id + '-sky"').replace(/url\(#pb-sky\)/g, 'url(#' + id + '-sky)') + '</symbol></defs></svg>';
      var g = document.createElement('div'); g.className = 'g-rotate'; g.style.setProperty('--n', n);
      var h = '';
      for (var k = 0; k < N; k++) {
        var vx = (k % n) * s, vy = Math.floor(k / n) * s;
        h += '<button type="button" class="rt" data-k="' + k + '" aria-label="Bildteil ' + (k + 1) + '"><span class="rt-in" style="transform:rotate(' + A[k] + 'deg)"><svg viewBox="' + vx + ' ' + vy + ' ' + s + ' ' + s + '" aria-hidden="true"><use href="#' + id + '" width="300" height="300"/></svg></span></button>';
      }
      g.innerHTML = h; b.appendChild(g);
      function left() { return R.filter(Boolean).length; }
      x.status(left() + ' Teile sind noch verdreht');
      g.addEventListener('click', function (e) {
        var el = e.target.closest('.rt'); if (!el || x.isDone()) return;
        var k2 = +el.dataset.k; R[k2] = (R[k2] + 1) % 4; A[k2] += 90;
        $('.rt-in', el).style.transform = 'rotate(' + A[k2] + 'deg)'; el.classList.toggle('ok', !R[k2]);
        x.sfx.tone(R[k2] ? 330 : 660, 0.06, 'triangle', 0.06);
        var l = left(); x.status(l ? l + ' ' + plural(l, 'Teil ist', 'Teile sind') + ' noch verdreht' : '');
        if (!l) { g.classList.add('whole'); x.win('Das Bild ist wieder ganz!'); }
      });
      U.$$('.rt', g).forEach(function (el, k3) { el.classList.toggle('ok', !R[k3]); });
    }
  });

  /* =====================================================================
     14. Buchstabensalat
     ===================================================================== */
  var WORDS = {
    1: [['HUND', 'Tier'], ['KATZE', 'Tier'], ['MAUS', 'Tier'], ['ZEBRA', 'Tier'], ['TIGER', 'Tier'], ['APFEL', 'Obst'], ['BIRNE', 'Obst'], ['WOLKE', 'Himmel'], ['SONNE', 'Himmel'], ['STERN', 'Himmel'], ['BLUME', 'Garten'], ['BAUM', 'Natur'], ['BROT', 'Essen'], ['FISCH', 'Tier'], ['BALL', 'Spielzeug'], ['SCHAF', 'Tier'], ['PILZ', 'Wald'], ['BOOT', 'Fahrzeug'], ['ZUG', 'Fahrzeug'], ['KUH', 'Tier']],
    2: [['GARTEN', 'Draußen'], ['BANANE', 'Obst'], ['ROBOTER', 'Technik'], ['PINSEL', 'Malen'], ['RAKETE', 'Weltall'], ['GITARRE', 'Musik'], ['KARTOFFEL', 'Gemüse'], ['SCHULE', 'Ort'], ['FENSTER', 'Haus'], ['DRACHE', 'Fantasie'], ['PIRAT', 'Abenteuer'], ['WINTER', 'Jahreszeit'], ['TOMATE', 'Gemüse'], ['ELEFANT', 'Tier'], ['KAMEL', 'Tier'], ['SCHERE', 'Werkzeug'], ['KUCHEN', 'Essen'], ['LAMPE', 'Licht']],
    3: [['SCHMETTERLING', 'Tier'], ['LEUCHTTURM', 'Gebäude'], ['DINOSAURIER', 'Urzeit'], ['REGENBOGEN', 'Himmel'], ['SCHOKOLADE', 'Süßes'], ['FLUGZEUG', 'Fahrzeug'], ['KROKODIL', 'Tier'], ['ERDBEERE', 'Obst'], ['TELESKOP', 'Sterne'], ['ABENTEUER', 'Erlebnis'], ['PINGUIN', 'Tier'], ['KOMPASS', 'Reise'], ['VULKAN', 'Natur'], ['SCHATZKARTE', 'Pirat'], ['ZAUBERER', 'Fantasie']]
  };
  function sortLetters(w) { return w.split('').sort().join(''); }
  reg({
    id: 'anagram', name: 'Buchstabensalat', short: 'Wort finden', c: ['#93c5fd', '#4f46e5'], par: 40,
    how: 'Die Buchstaben eines Wortes sind durcheinander. Tippe sie in der richtigen Reihenfolge an. Der Hinweis verrät, worum es geht.',
    make: function (b, x) {
      var e = U.pick(WORDS[x.level]), word = e[0], letters;
      do { letters = U.shuffle(word.split('').map(function (ch, i) { return { ch: ch, i: i }; })); } while (letters.map(function (l) { return l.ch; }).join('') === word);
      var all = [].concat(WORDS[1], WORDS[2], WORDS[3]).map(function (w) { return w[0]; });
      var picked = [];
      b.innerHTML = '<div class="g-anagram"><p class="hint-chip">' + U.icon('i-eye') + '<span>Hinweis: <b>' + U.esc(e[1]) + '</b> · ' + word.length + ' Buchstaben</span></p><div class="answer"></div><div class="letters"></div>' +
        '<button type="button" class="btn ghost small" data-clear>' + U.icon('i-del') + '<span>Alles zurück</span></button></div>';
      function paint() {
        var ans = ''; for (var i = 0; i < word.length; i++) ans += '<button type="button" class="lt slot' + (picked[i] != null ? ' filled' : '') + '" data-a="' + i + '"' + (picked[i] == null ? ' disabled aria-label="leer"' : '') + '>' + (picked[i] != null ? letters[picked[i]].ch : '') + '</button>';
        $('.answer', b).innerHTML = ans;
        $('.letters', b).innerHTML = letters.map(function (l, k) { var used = picked.indexOf(k) >= 0; return '<button type="button" class="lt" data-l="' + k + '"' + (used ? ' disabled' : '') + '>' + l.ch + '</button>'; }).join('');
      }
      b.onclick = function (ev) {
        if (x.isDone()) return;
        if (ev.target.closest('[data-clear]')) { picked = []; paint(); return; }
        var a = ev.target.closest('[data-a]');
        if (a && picked[+a.dataset.a] != null) { picked.splice(+a.dataset.a, 1); x.sfx.tap(); paint(); return; }
        var l = ev.target.closest('[data-l]'); if (!l || l.disabled) return;
        picked.push(+l.dataset.l); x.sfx.tone(440 + picked.length * 30, 0.05, 'triangle', 0.06); paint();
        var nxt = $('.letters .lt:not([disabled])', b); if (nxt) nxt.focus();
        if (picked.length === word.length) {
          var w = picked.map(function (k) { return letters[k].ch; }).join('');
          if (w === word || (all.indexOf(w) >= 0 && sortLetters(w) === sortLetters(word))) { $('.answer', b).classList.add('right'); x.win('Richtig: ' + w + '!'); }
          else { x.sfx.err(); x.shake($('.answer', b)); x.status('„' + w + '“ ist es nicht – versuch es noch einmal.', 'bad'); x.timeout(function () { picked = []; paint(); }, 700); }
        }
      };
      paint();
    }
  });

  /* =====================================================================
     15. Nonogramm
     ===================================================================== */
  reg({
    id: 'nonogram', name: 'Bilderrätsel', short: 'Nonogramm', c: ['#5eead4', '#0f766e'], par: 90,
    how: 'Die Zahlen am Rand sagen, wie viele Felder in einer Reihe oder Spalte hintereinander gefüllt sind. Mehrere Zahlen = mehrere Blöcke mit Lücke dazwischen. Fülle das Gitter passend aus.',
    make: function (b, x) {
      var n = [5, 5, 6][x.level - 1], dens = [0.62, 0.55, 0.55][x.level - 1], P = [], F = [], i;
      for (i = 0; i < n * n; i++) { P.push(Math.random() < dens ? 1 : 0); F.push(0); }
      for (i = 0; i < n; i++) { if (!P.slice(i * n, i * n + n).some(Boolean)) P[i * n + U.rnd(n)] = 1; }
      function clue(arr) { var r = [], c = 0; arr.forEach(function (v) { if (v === 1) c++; else if (c) { r.push(c); c = 0; } }); if (c) r.push(c); return r.length ? r : [0]; }
      function row(A, r) { return A.slice(r * n, r * n + n); }
      function col(A, c) { var a = []; for (var r = 0; r < n; r++) a.push(A[r * n + c]); return a; }
      var RC = [], CC = [];
      for (i = 0; i < n; i++) { RC.push(clue(row(P, i))); CC.push(clue(col(P, i))); }
      var mode = 1; // 1 = füllen, 2 = Kreuz
      var h = '<div class="g-nono" style="--n:' + n + '"><span class="corner"></span>';
      for (i = 0; i < n; i++) h += '<span class="cc" data-cc="' + i + '">' + CC[i].map(function (v) { return '<b>' + v + '</b>'; }).join('') + '</span>';
      for (var r = 0; r < n; r++) {
        h += '<span class="rc" data-rc="' + r + '">' + RC[r].map(function (v) { return '<b>' + v + '</b>'; }).join('') + '</span>';
        for (var c = 0; c < n; c++) h += '<button type="button" class="nc" data-i="' + (r * n + c) + '" aria-label="Reihe ' + (r + 1) + ', Spalte ' + (c + 1) + '"></button>';
      }
      h += '</div><div class="seg nmode" role="radiogroup" aria-label="Werkzeug"><button type="button" role="radio" aria-checked="true" data-m="1"><span class="sw fill"></span>Füllen</button><button type="button" role="radio" aria-checked="false" data-m="2">' + U.icon('i-x') + 'Kreuz</button></div>';
      b.innerHTML = h;
      function eq(a, c2) { return a.join(',') === c2.join(','); }
      function paint() {
        $$('.nc', b).forEach(function (el, k) { el.className = 'nc' + (F[k] === 1 ? ' on' : F[k] === 2 ? ' x' : ''); });
        var F1 = F.map(function (v) { return v === 1 ? 1 : 0; }), ok = 0;
        for (var k = 0; k < n; k++) {
          var ro = eq(clue(row(F1, k)), RC[k]), co = eq(clue(col(F1, k)), CC[k]);
          $('[data-rc="' + k + '"]', b).classList.toggle('ok', ro); $('[data-cc="' + k + '"]', b).classList.toggle('ok', co);
          ok += ro + co;
        }
        return ok === 2 * n;
      }
      b.onclick = function (e) {
        if (x.isDone()) return;
        var m = e.target.closest('[data-m]');
        if (m) { mode = +m.dataset.m; $$('[data-m]', b).forEach(function (q) { q.setAttribute('aria-checked', String(q === m)); }); return; }
        var el = e.target.closest('.nc'); if (!el) return;
        var k = +el.dataset.i; F[k] = F[k] === mode ? 0 : mode; x.sfx.tone(F[k] === 1 ? 520 : 300, 0.04, 'triangle', 0.05);
        if (paint()) x.win('Das Bild ist fertig!');
      };
      b.oncontextmenu = function (e) { var el = e.target.closest('.nc'); if (!el || x.isDone()) return; e.preventDefault(); var k = +el.dataset.i; F[k] = F[k] === 2 ? 0 : 2; paint(); };
      paint();
      x.status('Tipp: Fang mit den großen Zahlen an. Rechtsklick setzt ein Kreuz.');
    }
  });

  /* =====================================================================
     16. Mini-Sudoku
     ===================================================================== */
  reg({
    id: 'sudoku', name: 'Mini-Sudoku', short: 'Zahlen eintragen', c: ['#fda4af', '#be123c'], par: 80,
    how: function (l) { var n = l === 3 ? 6 : 4; return 'Fülle das Gitter mit 1 bis ' + n + ': Jede Zahl genau einmal in jeder Reihe, jeder Spalte und jedem dick umrandeten Block.'; },
    make: function (b, x) {
      var n = x.level === 3 ? 6 : 4, br = 2, bc = n === 6 ? 3 : 2, G = [], r, c;
      for (r = 0; r < n; r++) for (c = 0; c < n; c++) G.push((r * bc + Math.floor(r / br) + c) % n);
      // mischen: Ziffern, Reihen im Band, Spalten im Stapel, Bänder
      var dig = U.shuffle(U.seq(n));
      function rowsPerm() { var bands = U.shuffle(U.seq(n / br)), out = []; bands.forEach(function (bd) { U.shuffle(U.seq(br)).forEach(function (k) { out.push(bd * br + k); }); }); return out; }
      function colsPerm() { var st = U.shuffle(U.seq(n / bc)), out = []; st.forEach(function (s) { U.shuffle(U.seq(bc)).forEach(function (k) { out.push(s * bc + k); }); }); return out; }
      var rp = rowsPerm(), cp = colsPerm(), Sol = [];
      for (r = 0; r < n; r++) for (c = 0; c < n; c++) Sol.push(dig[G[rp[r] * n + cp[c]]] + 1);
      var keep = [10, 7, 18][x.level - 1], given = {}; U.shuffle(U.seq(n * n)).slice(0, keep).forEach(function (k) { given[k] = 1; });
      var V = Sol.map(function (v, k) { return given[k] ? v : 0; }), sel = -1;
      var h = '<div class="g-sudoku" style="--n:' + n + '">';
      for (var k = 0; k < n * n; k++) {
        r = Math.floor(k / n); c = k % n;
        var cls = 'sd' + (given[k] ? ' given' : '') + ((c + 1) % bc === 0 && c < n - 1 ? ' br' : '') + ((r + 1) % br === 0 && r < n - 1 ? ' bb' : '');
        h += '<button type="button" class="' + cls + '" data-k="' + k + '"' + (given[k] ? ' aria-disabled="true"' : '') + '></button>';
      }
      h += '</div><div class="numpad">' + U.seq(n).map(function (i) { return '<button type="button" class="nk num" data-v="' + (i + 1) + '">' + (i + 1) + '</button>'; }).join('') + '<button type="button" class="nk" data-v="0" aria-label="Löschen">' + U.icon('i-del') + '</button></div>';
      b.innerHTML = h;
      function conflicts() {
        var bad = {};
        for (var a = 0; a < n * n; a++) {
          if (!V[a]) continue;
          for (var z = a + 1; z < n * n; z++) {
            if (V[z] !== V[a]) continue;
            var ra = Math.floor(a / n), ca = a % n, rz = Math.floor(z / n), cz = z % n;
            if (ra === rz || ca === cz || (Math.floor(ra / br) === Math.floor(rz / br) && Math.floor(ca / bc) === Math.floor(cz / bc))) { bad[a] = 1; bad[z] = 1; }
          }
        }
        return bad;
      }
      function paint() {
        var bad = conflicts();
        $$('.sd', b).forEach(function (el, q) {
          el.textContent = V[q] || '';
          el.classList.toggle('sel', q === sel); el.classList.toggle('bad', !!bad[q]);
          el.classList.toggle('same', sel >= 0 && V[sel] && V[q] === V[sel] && q !== sel);
          el.setAttribute('aria-label', 'Reihe ' + (Math.floor(q / n) + 1) + ', Spalte ' + (q % n + 1) + ': ' + (V[q] || 'leer'));
        });
        var full = V.every(Boolean), nb = Object.keys(bad).length;
        x.status(nb ? 'Da passt etwas nicht – rot markierte Zahlen kommen doppelt vor.' : full ? '' : 'Wähle ein Feld und dann eine Zahl.', nb ? 'bad' : '');
        return full && !nb;
      }
      function setV(v) {
        if (sel < 0 || given[sel] || x.isDone()) return;
        V[sel] = v; x.sfx.tap();
        if (paint()) x.win('Sudoku gelöst!');
      }
      b.onclick = function (e) {
        if (x.isDone()) return;
        var el = e.target.closest('.sd');
        if (el) { var q = +el.dataset.k; if (given[q]) { sel = q; paint(); return; } sel = q; paint(); return; }
        var nk = e.target.closest('.nk'); if (nk) setV(+nk.dataset.v);
      };
      x.on(window, 'keydown', function (e) {
        if (!$('#overlay').hidden) return;
        if (/^[0-9]$/.test(e.key) && +e.key <= n) { setV(+e.key); e.preventDefault(); }
        if (e.key === 'Backspace' || e.key === 'Delete') { setV(0); e.preventDefault(); }
      });
      sel = V.indexOf(0); paint();
    }
  });

  /* =====================================================================
     17. Hütchenspiel
     ===================================================================== */
  reg({
    id: 'shells', name: 'Hütchenspiel', short: 'Kugel verfolgen', c: ['#fca5a5', '#b91c1c'], par: 25, noReroll: true,
    how: 'Unter einem Hütchen liegt eine Kugel. Die Hütchen werden vertauscht – behalte die Kugel im Auge und tippe danach auf das richtige Hütchen. Zweimal richtig gewinnt.',
    make: function (b, x) {
      var nCups = [3, 4, 5][x.level - 1], swaps = [5, 8, 11][x.level - 1], speed = [520, 400, 300][x.level - 1], wins = 0, need = 2;
      var cupSvg = '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="40" ry="6" fill="#000" opacity=".28"/><path d="M22 90 34 22c1-6 6-10 16-10s15 4 16 10l12 68Z" fill="url(#gr-red)" stroke="#8f1630" stroke-width="3" stroke-linejoin="round"/><path d="M30 70h40M27 80h46" stroke="#8f1630" stroke-width="3" opacity=".5"/><path d="M40 24c-2 18-4 40-6 58" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/><ellipse cx="50" cy="90" rx="28" ry="5" fill="#8f1630"/></svg>';
      b.innerHTML = '<div class="g-shells" style="--c:' + nCups + '"><div class="table"></div><div class="tally"></div></div>';
      var table = $('.table', b), slots, ballAt, busy;
      function tally() { $('.tally', b).innerHTML = U.seq(need).map(function (i) { return '<i class="' + (i < wins ? 'on' : '') + '"></i>'; }).join(''); }
      function setup() {
        busy = true; slots = U.seq(nCups); ballAt = U.rnd(nCups);
        table.innerHTML = '<span class="ballx">' + U.sym('circle', 'yellow') + '</span>' + U.seq(nCups).map(function (i) { return '<button type="button" class="cup up" data-c="' + i + '" aria-label="Hütchen" disabled>' + cupSvg + '</button>'; }).join('');
        var cups = $$('.cup', table), ball = $('.ballx', table);
        function layout() { cups.forEach(function (el, i) { el.style.left = (slots[i] + 0.5) * (100 / nCups) + '%'; }); ball.style.left = (slots[ballAt] + 0.5) * (100 / nCups) + '%'; }
        table.style.setProperty('--sp', speed + 'ms');
        layout(); tally();
        x.status('Merk dir, wo die Kugel liegt …');
        x.timeout(function () {
          cups.forEach(function (el) { el.classList.remove('up'); });
          ball.classList.add('hide');
          var s = 0;
          function swap() {
            if (s >= swaps) {
              cups.forEach(function (el) { el.disabled = false; }); busy = false; x.status('Wo ist die Kugel?'); cups[0].focus(); return;
            }
            var a = U.rnd(nCups), c = (a + 1 + U.rnd(nCups - 1)) % nCups, ia = slots.indexOf(a), ic = slots.indexOf(c);
            slots[ia] = c; slots[ic] = a; layout(); x.sfx.tone(200 + U.rnd(80), 0.05, 'triangle', 0.04);
            cups[ia].classList.add('hop'); cups[ic].classList.add('dip');
            x.timeout(function () { cups[ia].classList.remove('hop'); cups[ic].classList.remove('dip'); }, speed);
            s++; x.timeout(swap, speed + 60);
          }
          x.timeout(swap, 600);
        }, 1300);
        table.onclick = function (e) {
          var el = e.target.closest('.cup'); if (!el || busy || x.isDone()) return;
          busy = true; var i = +el.dataset.c;
          cups.forEach(function (q) { q.disabled = true; }); ball.classList.remove('hide');
          el.classList.add('up');
          if (i === ballAt) {
            wins++; tally(); x.sfx.ok();
            if (wins >= need) x.win('Scharfer Blick!'); else { x.status('Richtig! Noch einmal …', 'ok'); x.timeout(setup, 1300); }
          } else {
            cups[ballAt].classList.add('up'); x.sfx.err(); x.status('Knapp daneben – neue Runde.', 'bad'); x.timeout(setup, 1600);
          }
        };
      }
      setup();
    }
  });

  /* =====================================================================
     18. Uhr stellen
     ===================================================================== */
  var NUMW = ['zwölf', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
  function timeWords(h, m) {
    var nh = h % 12 + 1, hw = NUMW[h % 12] === 'eins' ? 'ein' : NUMW[h % 12], nw = NUMW[nh % 12];
    if (m === 0) return hw + ' Uhr';
    if (m === 15) return 'Viertel nach ' + NUMW[h % 12];
    if (m === 30) return 'halb ' + nw;
    if (m === 45) return 'Viertel vor ' + nw;
    if (m < 15) return ['', '', '', '', '', 'fünf', '', '', '', '', 'zehn'][m] + ' nach ' + NUMW[h % 12];
    if (m === 20) return 'zwanzig nach ' + NUMW[h % 12];
    if (m === 25) return 'fünf vor halb ' + nw;
    if (m === 35) return 'fünf nach halb ' + nw;
    if (m === 40) return 'zwanzig vor ' + nw;
    if (m === 50) return 'zehn vor ' + nw;
    return 'fünf vor ' + nw;
  }
  reg({
    id: 'clock', name: 'Uhr stellen', short: 'Zeiger stellen', c: ['#fde68a', '#ca8a04'], par: 35,
    how: 'Stelle die Zeiger der Uhr auf die gesuchte Zeit. Zwei Uhrzeiten hintereinander.',
    make: function (b, x) {
      var step = x.level === 1 ? 15 : 5, rounds = 2, r = 0, th, tm, h, m;
      function ticks() { var s = ''; for (var i = 0; i < 60; i++) { var a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = big ? 78 : 84; s += '<line x1="' + (100 + Math.sin(a) * r1) + '" y1="' + (100 - Math.cos(a) * r1) + '" x2="' + (100 + Math.sin(a) * 90) + '" y2="' + (100 - Math.cos(a) * 90) + '" class="' + (big ? 'tk big' : 'tk') + '"/>'; } for (i = 1; i <= 12; i++) { var a2 = i * 30 * Math.PI / 180; s += '<text x="' + (100 + Math.sin(a2) * 64) + '" y="' + (100 - Math.cos(a2) * 64 + 7) + '">' + i + '</text>'; } return s; }
      function setup() {
        th = U.range(1, 12); tm = x.level === 1 ? U.pick([0, 30, 15, 45]) : U.rnd(12) * 5;
        h = U.range(1, 12); m = U.rnd(60 / step) * step; if (h === th && m === tm) h = h % 12 + 1;
        var target = x.level === 3 ? timeWords(th, tm) : th + ':' + (tm < 10 ? '0' : '') + tm;
        b.innerHTML = '<div class="g-clock"><p class="target">Stelle die Uhr auf <b>' + target + '</b></p>' +
          '<svg class="clockf" viewBox="0 0 200 200" role="img" aria-label="Uhr"><circle cx="100" cy="103" r="96" fill="#000" opacity=".25"/><circle cx="100" cy="100" r="96" class="rim"/><circle cx="100" cy="100" r="88" class="face"/>' + ticks() +
          '<line class="hh" x1="100" y1="100" x2="100" y2="52"/><line class="mh" x1="100" y1="100" x2="100" y2="24"/><circle cx="100" cy="100" r="7" class="pin"/></svg>' +
          '<div class="clock-ctl"><div class="cg"><span>Stunde</span><button type="button" class="hbtn" data-h="-1" aria-label="Stunde zurück">' + U.icon('i-left') + '</button><button type="button" class="hbtn" data-h="1" aria-label="Stunde vor">' + U.icon('i-right') + '</button></div>' +
          '<div class="cg"><span>Minuten</span><button type="button" class="hbtn" data-m="-' + step + '" aria-label="' + step + ' Minuten zurück">' + U.icon('i-left') + '</button><button type="button" class="hbtn" data-m="' + step + '" aria-label="' + step + ' Minuten vor">' + U.icon('i-right') + '</button></div></div></div>';
        x.status('Uhrzeit ' + (r + 1) + ' von ' + rounds);
        paint();
      }
      function paint() {
        $('.hh', b).setAttribute('transform', 'rotate(' + ((h % 12) * 30 + m / 2) + ' 100 100)');
        $('.mh', b).setAttribute('transform', 'rotate(' + (m * 6) + ' 100 100)');
        $('.clockf', b).setAttribute('aria-label', 'Uhr zeigt ' + h + ':' + (m < 10 ? '0' : '') + m);
      }
      b.onclick = function (e) {
        if (x.isDone()) return;
        var bh = e.target.closest('[data-h]'), bm = e.target.closest('[data-m]');
        if (bh) { h = ((h - 1 + +bh.dataset.h + 12) % 12) + 1; }
        else if (bm) { m += +bm.dataset.m; if (m >= 60) { m -= 60; h = h % 12 + 1; } if (m < 0) { m += 60; h = ((h + 10) % 12) + 1; } }
        else return;
        x.sfx.tone(800, 0.02, 'square', 0.03); paint();
        if (h === th && m === tm) {
          r++; x.sfx.ok();
          if (r === rounds) x.win('Pünktlich wie ein Uhrmacher!'); else { x.status('Richtig!', 'ok'); x.timeout(setup, 700); }
        }
      };
      setup();
    }
  });

  /* =====================================================================
     19. Zählen
     ===================================================================== */
  reg({
    id: 'count', name: 'Wie viele?', short: 'Schnell zählen', c: ['#a5f3fc', '#0e7490'], par: 30,
    how: 'Zähle die gesuchten Symbole und tippe die richtige Zahl an. Drei Runden.',
    make: function (b, x) {
      var rounds = 3, r = 0;
      function round() {
        var total = [12, 18, 26][x.level - 1], tShape = U.pick(['star', 'heart', 'moon', 'drop', 'leaf', 'bolt']), tColor = U.pick(U.colors);
        var cnt = U.range(3, [6, 9, 12][x.level - 1]), items = [], i;
        for (i = 0; i < cnt; i++) items.push([tShape, tColor]);
        var near = { red: 'pink', pink: 'red', orange: 'yellow', yellow: 'orange', green: 'teal', teal: 'green', blue: 'violet', violet: 'blue' };
        while (items.length < total) {
          var s = Math.random() < 0.5 ? tShape : U.pick(U.shapes), c = Math.random() < 0.5 ? tColor : U.pick(U.colors);
          if (x.level === 3 && Math.random() < 0.3) { s = tShape; c = near[tColor]; }
          if (s === tShape && c === tColor) continue;
          items.push([s, c]);
        }
        U.shuffle(items);
        // ungefähr gleichmäßig verteilen (Gitter mit Zittern)
        var cols = Math.ceil(Math.sqrt(total * 1.5)), rows = Math.ceil(total / cols), cells = U.shuffle(U.seq(cols * rows));
        var h = '<div class="g-count"><p class="target">Wie viele ' + U.sym(tShape, tColor) + '<b>' + U.PAL[tColor][4] + ' ' + ({ star: 'Sterne', heart: 'Herzen', moon: 'Monde', drop: 'Tropfen', leaf: 'Blätter', bolt: 'Blitze' })[tShape] + '</b> siehst du?</p><div class="field">';
        items.forEach(function (it, k) {
          var cell = cells[k], cx = (cell % cols + 0.2 + Math.random() * 0.6) / cols * 100, cy = (Math.floor(cell / cols) + 0.2 + Math.random() * 0.6) / rows * 100;
          h += '<span class="ci" style="left:' + cx + '%;top:' + cy + '%;transform:translate(-50%,-50%) rotate(' + U.range(-35, 35) + 'deg) scale(' + (0.8 + Math.random() * 0.4) + ')">' + U.sym(it[0], it[1]) + '</span>';
        });
        var opts = [cnt]; while (opts.length < 4) { var w = cnt + U.pick([-3, -2, -1, 1, 2, 3]); if (w > 0 && opts.indexOf(w) < 0) opts.push(w); }
        opts.sort(function (a, c2) { return a - c2; });
        h += '</div><div class="answers">' + opts.map(function (o) { return '<button type="button" class="ans num" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div></div>';
        b.innerHTML = h; x.status('Runde ' + (r + 1) + ' von ' + rounds);
        b.onclick = function (e) {
          var el = e.target.closest('.ans'); if (!el || el.disabled || x.isDone()) return;
          if (+el.dataset.v === cnt) { el.classList.add('right'); r++; x.sfx.ok(); if (r === rounds) x.win('Richtig gezählt!'); else x.timeout(round, 500); }
          else { el.classList.add('wrong'); el.disabled = true; x.sfx.err(); x.shake(el); }
        };
      }
      round();
    }
  });

  /* =====================================================================
     20. Spiegelbild
     ===================================================================== */
  reg({
    id: 'mirror', name: 'Spiegelbild', short: 'Muster spiegeln', c: ['#d8b4fe', '#7e22ce'], par: 45,
    how: 'Links siehst du ein Muster. Male rechts sein Spiegelbild – so, als stünde ein Spiegel auf der Mittellinie.',
    make: function (b, x) {
      var n = [4, 5, 6][x.level - 1], k = [5, 8, 12][x.level - 1], N = n * n, P = {}, F = {};
      U.shuffle(U.seq(N)).slice(0, k).forEach(function (i) { P[i] = 1; });
      var color = U.pick(['teal', 'pink', 'orange', 'violet', 'blue']);
      function target(i) { var r = Math.floor(i / n), c = i % n; return r * n + (n - 1 - c); }
      var h = '<div class="g-mirror" style="--n:' + n + ';--mc:' + U.PAL[color][1] + ';--ml:' + U.PAL[color][0] + '"><div class="mg src">';
      for (var i = 0; i < N; i++) h += '<span class="mc' + (P[i] ? ' on' : '') + '"></span>';
      h += '</div><div class="mline" aria-hidden="true"></div><div class="mg dst">';
      for (i = 0; i < N; i++) h += '<button type="button" class="mc" data-i="' + i + '" aria-label="Reihe ' + (Math.floor(i / n) + 1) + ', Spalte ' + (i % n + 1) + '"></button>';
      b.innerHTML = h + '</div></div>';
      function ok() { for (var q = 0; q < N; q++) if (!!F[q] !== !!P[target(q)]) return false; return true; }
      $('.dst', b).addEventListener('click', function (e) {
        var el = e.target.closest('.mc'); if (!el || x.isDone()) return;
        var q = +el.dataset.i; F[q] = !F[q]; el.classList.toggle('on', F[q]); el.setAttribute('aria-pressed', String(F[q]));
        x.sfx.tone(F[q] ? 560 : 360, 0.05, 'triangle', 0.05);
        var cnt = Object.keys(F).filter(function (z) { return F[z]; }).length;
        x.status(cnt + ' von ' + k + ' Feldern gemalt');
        if (ok()) x.win('Perfekt gespiegelt!');
      });
      x.status('0 von ' + k + ' Feldern gemalt');
    }
  });

  /* =====================================================================
     21. Glühwürmchen fangen
     ===================================================================== */
  reg({
    id: 'fireflies', name: 'Glühwürmchen', short: 'Schnell antippen', c: ['#d9f99d', '#65a30d'], par: 25, noReroll: true,
    how: 'Glühwürmchen leuchten kurz auf. Tippe sie an, bevor sie wieder verschwinden!',
    make: function (b, x) {
      var need = [8, 10, 12][x.level - 1], life = [1700, 1300, 1000][x.level - 1], every = [700, 560, 450][x.level - 1], got = 0, missed = 0, id = 0;
      b.innerHTML = '<div class="g-flies"><div class="night"><i class="grass"></i></div><div class="meter"><span class="fill"></span></div></div>';
      var night = $('.night', b), fill = $('.fill', b);
      var fly = '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="34" r="22" class="glow"/><ellipse cx="18" cy="24" rx="10" ry="6" class="wing" transform="rotate(-25 18 24)"/><ellipse cx="42" cy="24" rx="10" ry="6" class="wing" transform="rotate(25 42 24)"/><ellipse cx="30" cy="30" rx="7" ry="11" fill="#3f2a14"/><ellipse cx="30" cy="38" rx="6" ry="7" class="lamp"/><circle cx="30" cy="19" r="5" fill="#2a1a0e"/></svg>';
      function spawn() {
        if (x.isDone()) return;
        var el = document.createElement('button'); el.type = 'button'; el.className = 'fly'; el.dataset.id = ++id;
        el.setAttribute('aria-label', 'Glühwürmchen');
        el.style.left = (8 + Math.random() * 84) + '%'; el.style.top = (8 + Math.random() * 76) + '%';
        el.style.setProperty('--life', life + 'ms');
        el.innerHTML = fly; night.appendChild(el);
        x.timeout(function () { if (el.parentNode && !el.classList.contains('caught')) { el.classList.add('gone'); missed++; x.timeout(function () { el.remove(); }, 250); } }, life);
      }
      night.addEventListener('pointerdown', function (e) {
        var el = e.target.closest('.fly'); if (!el || el.classList.contains('caught') || el.classList.contains('gone') || x.isDone()) return;
        e.preventDefault(); catchIt(el);
      });
      night.addEventListener('click', function (e) { var el = e.target.closest('.fly'); if (el && e.detail === 0 && !el.classList.contains('caught')) catchIt(el); });
      function catchIt(el) {
        el.classList.add('caught'); got++; x.sfx.tone(700 + got * 40, 0.08, 'sine', 0.07);
        fill.style.transform = 'scaleX(' + Math.min(1, got / need) + ')';
        x.status(got + ' von ' + need + ' gefangen');
        x.timeout(function () { el.remove(); }, 350);
        if (got >= need) x.win('Das Glas leuchtet hell!');
      }
      x.status('0 von ' + need + ' gefangen');
      x.timeout(function () { spawn(); x.interval(spawn, every); }, 500);
    }
  });

  /* =====================================================================
     22. Waage
     ===================================================================== */
  reg({
    id: 'balance', name: 'Waage', short: 'Gewichte tauschen', c: ['#fbcfe8', '#be185d'], par: 40,
    how: 'Die Waagen sind im Gleichgewicht. Finde heraus, wie viele der kleinen Symbole so schwer sind wie das gefragte. Zwei Runden.',
    make: function (b, x) {
      var rounds = 2, r = 0;
      var NAMES = { star: ['Stern', 'Sterne'], moon: ['Mond', 'Monde'], drop: ['Tropfen', 'Tropfen'], diamond: ['Raute', 'Rauten'], hex: ['Sechseck', 'Sechsecke'], circle: ['Kreis', 'Kreise'], heart: ['Herz', 'Herzen'] };
      function scale(lItems, rItems) {
        function pan(items) { return '<span class="pan-items">' + items.map(function (it) { return '<span class="wi">' + U.sym(it[0], it[1]) + '</span>'; }).join('') + '</span>'; }
        return '<div class="scale"><div class="beam"><div class="pan l">' + pan(lItems) + '<i class="dish"></i></div><div class="pan r">' + pan(rItems) + '<i class="dish"></i></div></div><i class="post"></i><i class="sfoot"></i></div>';
      }
      function rep(it, k) { var a = []; for (var i = 0; i < k; i++) a.push(it); return a; }
      function round() {
        var sh = U.shuffle(Object.keys(NAMES)), cl = U.shuffle(['yellow', 'violet', 'teal', 'pink', 'orange', 'blue']);
        var A = [sh[0], cl[0]], B = [sh[1], cl[1]], C = [sh[2], cl[2]], D = [sh[3], cl[3]];
        var a = U.range(2, 3), c = U.range(2, 3), d = 2, q = 1, ans, scales = '';
        if (x.level === 1) { scales = scale([A], rep(B, a)) + scale([B], rep(C, c)); ans = a * c; }
        else if (x.level === 2) { q = 2; a = U.range(2, 3); c = 2; scales = scale([A], rep(B, a)) + scale([B], rep(C, c)); ans = q * a * c; }
        else { a = 2; c = U.range(2, 3); d = 2; scales = scale([A], rep(B, a)) + scale([B], rep(C, c)) + scale([C], rep(D, d)); ans = a * c * d; }
        var last = x.level === 3 ? D : C;
        var opts = [ans]; while (opts.length < 4) { var w = ans + U.pick([-4, -2, -1, 1, 2, 3, 4, 6]); if (w > 0 && opts.indexOf(w) < 0) opts.push(w); }
        opts.sort(function (p, z) { return p - z; });
        b.innerHTML = '<div class="g-balance"><div class="scales">' + scales + '</div>' +
          '<p class="target">' + (q > 1 ? q + ' ' : '') + U.sym(A[0], A[1]) + (q > 1 ? ' ' + U.sym(A[0], A[1]) : '') + ' <b>=</b> wie viele ' + U.sym(last[0], last[1]) + ' ?</p>' +
          '<div class="answers">' + opts.map(function (o) { return '<button type="button" class="ans num" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div></div>';
        x.status('Runde ' + (r + 1) + ' von ' + rounds + ' · ' + (q > 1 ? q + ' ' + NAMES[A[0]][1] : '1 ' + NAMES[A[0]][0]) + ' = ? ' + NAMES[last[0]][1]);
        b.onclick = function (e) {
          var el = e.target.closest('.ans'); if (!el || el.disabled || x.isDone()) return;
          if (+el.dataset.v === ans) { el.classList.add('right'); r++; x.sfx.ok(); if (r === rounds) x.win('Gut gewogen!'); else x.timeout(round, 600); }
          else { el.classList.add('wrong'); el.disabled = true; x.sfx.err(); x.shake(el); }
        };
      }
      round();
    }
  });

  /* =====================================================================
     23. Ein-Strich-Weg
     ===================================================================== */
  reg({
    id: 'path', name: 'Ein-Strich-Weg', short: 'Alle Felder besuchen', c: ['#99f6e4', '#0d9488'], par: 50,
    how: 'Starte beim leuchtenden Feld und ziehe einen Weg durch alle freien Felder – jedes genau einmal. Tippe dazu immer ein Nachbarfeld an. Tippst du auf ein Feld deines Weges, wird er bis dorthin zurückgenommen.',
    make: function (b, x) {
      var n = [4, 5, 6][x.level - 1], N = n * n, blocks = [1, 3, 5][x.level - 1], target = N - blocks, sol = null, tries = 0;
      function nb(p) { var r = Math.floor(p / n), c = p % n, a = []; if (r > 0) a.push(p - n); if (r < n - 1) a.push(p + n); if (c > 0) a.push(p - 1); if (c < n - 1) a.push(p + 1); return a; }
      function dfs(path, used, budget) {
        if (path.length === target) return path.slice();
        if (budget.n-- <= 0) return null;
        var p = path[path.length - 1];
        var opts = U.shuffle(nb(p).filter(function (q) { return !used[q]; }));
        opts.sort(function (a, c) { return nb(a).filter(function (q) { return !used[q]; }).length - nb(c).filter(function (q) { return !used[q]; }).length; });
        for (var i = 0; i < opts.length; i++) {
          used[opts[i]] = 1; path.push(opts[i]);
          var res = dfs(path, used, budget); if (res) return res;
          path.pop(); used[opts[i]] = 0;
        }
        return null;
      }
      while (!sol && tries++ < 60) { var s = U.rnd(N), u = {}; u[s] = 1; sol = dfs([s], u, { n: 4000 }); }
      if (!sol) { target = N; blocks = 0; var u2 = {}; u2[0] = 1; sol = dfs([0], u2, { n: 50000 }); }
      var free = {}; sol.forEach(function (p) { free[p] = 1; });
      var start = sol[0], path = [start];
      var g = grid(b, 'g-path', n, n, function (i) { return free[i] ? '<button type="button" class="pa" data-i="' + i + '" aria-label="Feld ' + (i + 1) + '"></button>' : '<span class="pa block" aria-hidden="true"></span>'; });
      var svgNS = 'http://www.w3.org/2000/svg', line = document.createElementNS(svgNS, 'svg');
      line.setAttribute('viewBox', '0 0 ' + n + ' ' + n); line.setAttribute('class', 'pline'); line.setAttribute('aria-hidden', 'true');
      line.innerHTML = '<polyline class="pl-sh"/><polyline class="pl"/>'; g.appendChild(line);
      function paint() {
        $$('.pa[data-i]', g).forEach(function (el) {
          var i = +el.dataset.i, k = path.indexOf(i);
          el.classList.toggle('on', k >= 0); el.classList.toggle('head', i === path[path.length - 1]); el.classList.toggle('start', i === start);
          el.classList.toggle('can', k < 0 && nb(path[path.length - 1]).indexOf(i) >= 0);
        });
        var pts = path.map(function (p) { return (p % n + 0.5) + ',' + (Math.floor(p / n) + 0.5); }).join(' ');
        $$('polyline', line).forEach(function (pl) { pl.setAttribute('points', pts); });
        x.status(path.length + ' von ' + target + ' Feldern');
      }
      g.addEventListener('click', function (e) {
        var el = e.target.closest('.pa[data-i]'); if (!el || x.isDone()) return;
        var i = +el.dataset.i, k = path.indexOf(i);
        if (k >= 0) { path = path.slice(0, k + 1); x.sfx.tone(300, 0.05, 'triangle', 0.04); paint(); return; }
        if (nb(path[path.length - 1]).indexOf(i) < 0) { x.sfx.err(); x.shake(el); return; }
        path.push(i); x.sfx.tone(380 + path.length * 14, 0.05, 'triangle', 0.05); paint();
        if (path.length === target) x.win('Jedes Feld genau einmal – stark!');
      });
      paint();
    }
  });
})();
