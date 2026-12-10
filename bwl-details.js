/* Rätsel-Rallye – BWL: Kategorien „Details“ (alles aus den Folien) und „Begriffe“ (Fachbegriffe, Definitionen, Abkürzungen)
   sowie der „?“-Knopf, der jedes Thema ausführlich und ohne Vorwissen erklärt.
   Daten: bwl-themen*.js (RR._det.T), bwl-fragen.js (RR._det.Q), bwl-begriffe.js (RR._det.G, RR._det.A). */
(function () {
  'use strict';
  var RR = window.RR, U = RR.U, $ = U.$, $$ = U.$$, esc = U.esc, D = RR._det, B = RR._bwl;
  function reg(g) { g.set = 'bwl'; RR.register(g); }
  var KAPN = {}; D.KAP.forEach(function (k) { KAPN[k[0]] = k[1]; });

  /* ---------- Speicher: Filter und Lernstand ---------- */
  var LS = 'rr-det-v1', st;
  try { st = JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { st = {}; }
  st.f = st.f || { k: 'alle', w: 0 }; st.gf = st.gf || { k: 'alle', w: 0 }; st.q = st.q || {}; st.g = st.g || {};
  function save() { try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) { /* privat */ } }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function mark(map, id, ok) { var r = map[id] || [0, 0]; r[ok ? 0 : 1]++; map[id] = r; save(); }
  /* unbekannte und falsch beantwortete zuerst, sicher gewusste zuletzt */
  function order(list, map, idOf) {
    return U.shuffle(list.slice()).sort(function (a, b) {
      var ra = map[idOf(a)] || [0, 0], rb = map[idOf(b)] || [0, 0];
      return (ra[0] - ra[1] * 2) - (rb[0] - rb[1] * 2);
    });
  }

  /* ---------- Mini-Markdown für die Erklärtexte ---------- */
  function inl(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'); }
  function md(src) {
    var out = [], list = null, ord = false;
    function flush() { if (list) { out.push((ord ? '<ol>' : '<ul>') + list.join('') + (ord ? '</ol>' : '</ul>')); list = null; } }
    src.trim().split(/\n/).forEach(function (line) {
      var l = line.trim(), m;
      if (!l) { flush(); return; }
      if (/^## /.test(l)) { flush(); out.push('<h4>' + inl(l.slice(3)) + '</h4>'); return; }
      if ((m = /^- (.*)/.exec(l))) { if (!list || ord) { flush(); list = []; ord = false; } list.push('<li>' + inl(m[1]) + '</li>'); return; }
      if ((m = /^\d+\. (.*)/.exec(l))) { if (!list || !ord) { flush(); list = []; ord = true; } list.push('<li>' + inl(m[1]) + '</li>'); return; }
      flush(); out.push('<p>' + inl(l) + '</p>');
    });
    flush();
    return out.join('');
  }

  /* ---------- Thema zu einem Text finden ---------- */
  var RX = {};
  function kwRx(k) {
    if (RX[k]) return RX[k];
    var e = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), short = k.length <= 4 || /^[A-ZÄÖÜ0-9&.\- ]+$/.test(k);
    RX[k] = new RegExp('(^|[^A-Za-zÄÖÜäöüß0-9])' + e + (short ? '(?![A-Za-zÄÖÜäöüß])' : ''), short ? '' : 'i');
    return RX[k];
  }
  /* Eindeutige Stichwörter, die immer zum selben Thema führen sollen */
  var PIN = [['Laplace', 'ungewiss'], ['Minimax', 'ungewiss'], ['Maximax', 'ungewiss'], ['Hurwicz', 'ungewiss'], ['Business Model Canvas', 'gm'], ['Geschäftsmodell', 'gm'],
    ['Führungskreislauf', 'ufbegriff'], ['Unternehmensvision', 'vision'], ['Balanced Scorecard', 'budget'], ['Akkord', 'lohn'], ['Aktivseite', 'bilanz'], ['Passivseite', 'bilanz'], ['Stichtag', 'bilanz']];
  function topicsFor(text, max, kap) {
    var sc = [];
    Object.keys(D.T).forEach(function (key) {
      var s = 0;
      PIN.forEach(function (p) { if (p[1] === key && text.indexOf(p[0]) >= 0) s += 20; });
      if (kap && D.T[key].k === kap) s += 2;
      D.T[key].kw.forEach(function (k) { if (kwRx(k).test(text)) s += k.length >= 8 ? 3 : k.length >= 5 ? 2 : 1; });
      if (s) sc.push([key, s]);
    });
    sc.sort(function (a, b) { return b[1] - a[1]; });
    return sc.slice(0, max || 4).map(function (x) { return x[0]; });
  }
  D.topicsFor = topicsFor;

  /* ---------- Der „?“-Knopf: ausführliche Erklärung im Overlay ---------- */
  function qBtn(label) { return '<button type="button" class="qhelp" data-help aria-label="' + esc(label || 'Ausführlich erklären') + '" title="Ausführlich erklären">?</button>'; }
  function openHelp(o) {
    o = o || {};
    var keys = (o.topics && o.topics.length ? o.topics : topicsFor(o.text || '', 4)).filter(function (k) { return D.T[k]; });
    var seen = {}; keys = keys.filter(function (k) { if (seen[k]) return false; seen[k] = 1; return true; });
    var main = keys[0], rest = keys.slice(1, 4), T = main && D.T[main];
    var html = '<div class="sol hlp"><p class="eyebrow"><span class="qmark" aria-hidden="true">?</span> Ausführlich erklärt – ohne Vorwissen</p>' +
      '<h2>' + esc(o.title || (T ? T.t : 'Erklärung')) + '</h2><div class="sol-body">' + (o.head || '') +
      (T ? (o.title ? '<h3 class="hlp-t">Grundlagen: ' + esc(T.t) + '</h3>' : '') + '<div class="hlp-md">' + md(T.x) + '</div>' : '<p>Zu dieser Aufgabe gibt es keinen eigenen Grundlagentext. Schau in der Liste unten nach dem passenden Kapitel.</p>') +
      (rest.length ? '<h3 class="hlp-t">Passt auch dazu</h3>' + rest.map(function (k) { return '<details class="hlp-more"><summary>' + esc(D.T[k].t) + '</summary><div class="hlp-md">' + md(D.T[k].x) + '</div></details>'; }).join('') : '') +
      (!T ? D.KAP.map(function (kp) { return '<details class="hlp-more"><summary>' + esc(kp[1]) + '</summary>' + Object.keys(D.T).filter(function (k) { return D.T[k].k === kp[0]; }).map(function (k) { return '<details class="hlp-more in"><summary>' + esc(D.T[k].t) + '</summary><div class="hlp-md">' + md(D.T[k].x) + '</div></details>'; }).join('') + '</details>'; }).join('') : '') +
      '</div><div class="row"><button class="btn primary big" type="button" data-close data-autofocus>' + U.icon('i-check') + '<span>Verstanden</span></button></div></div>';
    var box = RR.overlay(html, { cls: 'pop wide', onEsc: RR.closeOverlay });
    $('[data-close]', box).addEventListener('click', RR.closeOverlay);
    setTimeout(function () { box.scrollTop = 0; }, 60);
  }
  /* Für die Aktionsleiste: erklärt, worum es in der aktuellen Aufgabe geht */
  RR.help = {
    open: openHelp,
    forBoard: function (board, game) {
      var txt = (board.innerText || board.textContent || '') + ' ' + (game ? game.name + ' ' + (game.short || '') : '');
      var lx = $('.def-term b', board), extra = lx ? lx.textContent : '';
      openHelp({ text: extra ? extra + ' ' + extra + ' ' + txt : txt, title: null });
    },
    md: md, qBtn: qBtn
  };

  /* ---------- Fragenpool ---------- */
  var ABKQ = D.A.map(function (a) {
    var same = D.A.filter(function (o) { return o !== a && o[1] !== a[1]; });
    return { abk: a, kap: a[3] };
  });
  /* Falsche Antwortmöglichkeiten mit denselben Anfangsbuchstaben (D.AF) */
  function fakesOf(a) {
    var f = (D.AF && D.AF[a[0]]) || [];
    if (f.length >= 3) return f.slice(0, 3);
    return f.concat(U.shuffle(D.A.filter(function (o) { return o !== a; })).slice(0, 3 - f.length).map(function (o) { return o[1]; }));
  }
  function maskAbk(t, a) { return t.split(a[0]).join('…'); }
  function abkQuestion(a) {
    return [a[3], 0, null, 'Wofür steht die Abkürzung „' + a[0] + '“?', [a[1]].concat(fakesOf(a)), a[0] + ' = ' + a[1] + (a[2] ? '. ' + a[2] + '.' : '.')];
  }
  function qid(q) { return hash(q[3]); }
  function pool(mode) {
    var f = st.f, list = D.Q.slice();
    if (mode === 'mix') list = list.concat(ABKQ.map(function (x) { return abkQuestion(x.abk); }));
    if (mode === 'tf') list = list.filter(function (q) { return typeof q[4] === 'boolean'; });
    var a = list.filter(function (q) { return (f.k === 'alle' || q[0] === f.k) && (!f.w || q[1] > 0); });
    if (a.length < 4) a = list.filter(function (q) { return f.k === 'alle' || q[0] === f.k; });
    if (a.length < 4) a = list;
    return a;
  }
  function flagHtml(fl) { return fl === 1 ? '<span class="dflag bang" title="Folie mit rotem Ausrufezeichen">! Folie</span>' : fl === 2 ? '<span class="dflag hand" title="Handschriftliche Notiz des Dozenten">✍ Dozent</span>' : ''; }
  function topicOf(q) { return q[2] && D.T[q[2]] ? [q[2]] : topicsFor(q[3] + ' ' + (Array.isArray(q[4]) ? q[4][0] : '') + ' ' + q[5], 3); }

  /* =====================================================================
     Details-Abfrage (gemischt) und Wahr oder falsch?
     ===================================================================== */
  function detailGame(mode) {
    return function (b, x) {
      var n = [6, 8, 10][x.level - 1], queue = order(pool(mode), st.q, qid).slice(0, n), right = 0, cur = null, answered = false;
      function correctText(q) { return typeof q[4] === 'boolean' ? (q[4] ? 'Die Aussage stimmt.' : 'Die Aussage stimmt nicht.') : 'Richtig ist: ' + q[4][0]; }
      function headHtml(q, done) {
        return '<div class="hlp-q"><p class="eyebrow">' + (typeof q[4] === 'boolean' ? 'Aussage' : 'Frage') + '</p><p><b>' + esc(q[3]) + '</b></p>' +
          (done ? '<p class="hlp-a">' + esc(correctText(q)) + '</p><p>' + esc(q[5]) + '</p>' : '<p class="hlp-hint">Die Auflösung siehst du, sobald du geantwortet hast. Unten steht alles, was du dafür wissen musst.</p>') + '</div>';
      }
      function paint() {
        cur = queue[0]; answered = false;
        var q = cur, tf = typeof q[4] === 'boolean', opts = tf ? null : U.shuffle(q[4].slice());
        b.innerHTML = '<div class="bw bw-det"><div class="dcard"><div class="dtop"><span class="eyebrow">' + Math.min(right + 1, n) + ' von ' + n + ' · ' + esc(KAPN[q[0]] || '') + (queue.length > n - right ? ' · Wiederholung' : '') + '</span>' + flagHtml(q[1]) + qBtn() + '</div>' +
          '<p class="dq">' + esc(q[3]) + '</p></div>' +
          (tf ? '<div class="fbtns"><button type="button" class="btn fno" data-a="0">' + U.icon('i-x') + '<span>Falsch</span></button><button type="button" class="btn fyes" data-a="1">' + U.icon('i-check') + '<span>Stimmt</span></button></div>'
            : '<div class="dopts">' + opts.map(function (o, i) { return '<button type="button" class="dopt" data-o="' + esc(o) + '"><span class="k">' + 'ABCD'.charAt(i) + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '</div>') +
          '</div>';
        x.status(right + ' von ' + n + ' richtig');
      }
      function answer(val) {
        if (answered || x.isDone()) return;
        var q = cur, tf = typeof q[4] === 'boolean', ok = tf ? val === (q[4] ? '1' : '0') : val === q[4][0];
        answered = true; queue.shift(); mark(st.q, qid(q), ok);
        $$('[data-a],[data-o]', b).forEach(function (bt) {
          bt.disabled = true;
          var v = bt.dataset.a != null ? bt.dataset.a : bt.dataset.o, isRight = tf ? v === (q[4] ? '1' : '0') : v === q[4][0];
          if (isRight) bt.classList.add('right'); else if (v === val) bt.classList.add('wrongpick');
        });
        if (ok) { right++; x.sfx.ok(); x.status('Richtig! ' + right + ' von ' + n, 'ok'); }
        else { queue.push(q); x.sfx.err(); x.shake($('.dcard', b)); x.miss(q[3] + ' → ' + correctText(q)); x.status('Leider falsch – die Frage kommt noch einmal.', 'bad'); }
        var last = ok && right === n;
        B.info(b, '<p class="xi-t"><b class="' + (ok ? 'okc' : 'badc') + '">' + (ok ? 'Richtig.' : 'Leider falsch.') + '</b> ' + esc(correctText(q)) + '</p><p>' + esc(q[5]) + '</p>' +
          '<div class="row"><button type="button" class="btn ghost small" data-help>' + '<span class="qmark" aria-hidden="true">?</span><span>Ausführlich erklären</span></button></div>' + B.nextBtn(last), ok ? 'ok' : 'bad', null, true);
        var nb = $('[data-next]', b); if (nb) nb.focus({ preventScroll: true });
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-help]')) { openHelp({ topics: topicOf(cur), title: 'Worum geht es hier?', head: headHtml(cur, answered) }); return; }
        if (x.isDone()) return;
        if (e.target.closest('[data-next]')) { if (right === n) x.win('Alle Fragen geknackt!'); else paint(); return; }
        var bt = e.target.closest('[data-a],[data-o]');
        if (bt && !bt.disabled) answer(bt.dataset.a != null ? bt.dataset.a : bt.dataset.o);
      });
      x.on(document, 'keydown', function (e) {
        if (document.querySelector('#overlay:not([hidden])') || x.isDone()) return;
        if (answered) { if (e.key === 'Enter' && !e.target.closest('button')) { var nb = $('[data-next]', b); if (nb) nb.click(); } return; }
        if (typeof cur[4] === 'boolean') { if (e.key === 'ArrowLeft') answer('0'); if (e.key === 'ArrowRight') answer('1'); }
        else { var i = '1234'.indexOf(e.key); if (i < 0) i = 'abcd'.indexOf(e.key.toLowerCase()); var o = $$('[data-o]', b)[i]; if (o) o.click(); }
      });
      x.solution(function () {
        var q = cur, T = D.T[topicOf(q)[0]];
        return '<p class="sol-q">' + esc(q[3]) + '</p><p class="sol-res"><b class="win">' + esc(correctText(q)) + '</b></p><p>' + esc(q[5]) + '</p>' +
          (T ? '<details class="hlp-more"><summary>Grundlagen: ' + esc(T.t) + '</summary><div class="hlp-md">' + md(T.x) + '</div></details>' : '');
      });
      paint();
    };
  }
  reg({ id: 'detmix', cat: 'detail', name: 'Details-Abfrage', short: 'Alles aus den Folien', c: ['#fda4af', '#be123c'], par: 80,
    how: 'Fragen und Aussagen zu allem, was in den Folien steht – „!“-Folien und Dozenten-Notizen sind markiert. Der „?“-Knopf erklärt das Thema ausführlich. Falsche Antworten kommen noch einmal.',
    make: detailGame('mix') });
  reg({ id: 'dettf', cat: 'detail', name: 'Wahr oder falsch?', short: 'Aussagen prüfen', c: ['#93c5fd', '#1d4ed8'], par: 70,
    how: 'Stimmt die Aussage? Antippen oder Pfeiltasten ← → . Der „?“-Knopf erklärt alles ausführlich, auch schon vor der Antwort.',
    make: detailGame('tf') });

  /* =====================================================================
     Begriffe: Karteikarten, Welcher Begriff?, Zuordnen, Abkürzungen
     ===================================================================== */
  function gpool() {
    var f = st.gf, a = D.G.filter(function (g) { return (f.k === 'alle' || g[2] === f.k) && (!f.w || g[3] > 0); });
    if (a.length < 6) a = D.G.filter(function (g) { return f.k === 'alle' || g[2] === f.k; });
    if (a.length < 6) a = D.G.slice();
    return a;
  }
  function gid(g) { return hash(g[0]); }
  function gHelp(g) { return topicsFor(g[0] + ' ' + g[0] + ' ' + g[1], 3); }
  function gExplain(g) { return '<p class="xi-t"><b>' + esc(g[0]) + '</b>: ' + esc(g[1]) + '</p>' + B.bsp(g[4]); }
  function others(g, list, k) {
    var same = U.shuffle(list.filter(function (o) { return o !== g && o[2] === g[2]; })), rest = U.shuffle(list.filter(function (o) { return o !== g && o[2] !== g[2]; }));
    return same.concat(rest).slice(0, k);
  }

  reg({ id: 'glkarte', cat: 'begriffe', name: 'Karteikarten', short: 'Begriff ↔ Definition', c: ['#fcd34d', '#b45309'], par: 70,
    how: function (l) { return (l === 1 ? 'Du siehst einen Fachbegriff. Überlege die Definition, dann umdrehen.' : 'Mal siehst du den Begriff, mal die Definition. Überlege die andere Seite, dann umdrehen.') + ' Ehrlich bewerten: „Nochmal“ legt die Karte nach hinten.'; },
    make: function (b, x) {
      var n = [6, 8, 10][x.level - 1], stack = order(gpool(), st.g, gid).slice(0, n), done = 0, flipped = false, rev = false, g;
      function paint() {
        g = stack[0]; flipped = false; rev = x.level > 1 && Math.random() < 0.5;
        b.innerHTML = '<div class="bw bw-kk"><div class="kk" tabindex="-1"><div class="dtop"><span class="eyebrow">' + Math.min(done + 1, n) + ' von ' + n + ' · ' + esc(KAPN[g[2]]) + (stack.length > n - done ? ' · Wiederholung' : '') + '</span>' + flagHtml(g[3]) + qBtn() + '</div>' +
          '<p class="kk-front">' + (rev ? '<span class="kk-l">Welcher Begriff ist das?</span>' + esc(g[1]) : '<span class="kk-l">Was bedeutet …</span><b>' + esc(g[0]) + '</b>') + '</p><div class="kk-back" hidden></div></div>' +
          '<div class="row kk-btns"><button type="button" class="btn primary" data-flip>' + U.icon('i-eye') + '<span>Umdrehen</span></button></div></div>';
        x.status(done + ' von ' + n + ' gewusst');
      }
      function flip() {
        if (flipped) return; flipped = true;
        var back = $('.kk-back', b); back.hidden = false;
        back.innerHTML = (rev ? '<b class="kk-term">' + esc(g[0]) + '</b>' : '<p>' + esc(g[1]) + '</p>') + B.bsp(g[4]);
        $('.kk-btns', b).innerHTML = '<button type="button" class="btn fno" data-k="0">' + U.icon('i-restart') + '<span>Nochmal</span></button><button type="button" class="btn fyes" data-k="1">' + U.icon('i-check') + '<span>Gewusst</span></button>';
        $('[data-k="1"]', b).focus({ preventScroll: true });
      }
      function rate(ok) {
        if (!flipped || x.isDone()) return;
        stack.shift(); mark(st.g, gid(g), ok);
        if (ok) { done++; x.sfx.ok(); } else { stack.push(g); x.sfx.tap(); x.miss(g[0] + ': ' + g[1]); }
        if (done === n) x.win('Alle Karten gewusst!'); else paint();
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-help]')) { openHelp({ topics: gHelp(g), title: g[0], head: flipped ? '<div class="hlp-q">' + gExplain(g) + '</div>' : '' }); return; }
        if (e.target.closest('[data-flip]')) flip();
        var k = e.target.closest('[data-k]'); if (k) rate(k.dataset.k === '1');
      });
      x.on(document, 'keydown', function (e) {
        if (document.querySelector('#overlay:not([hidden])')) return;
        if (e.key === ' ' && !flipped) { e.preventDefault(); flip(); }
        if (flipped && e.key === 'ArrowRight') rate(true);
        if (flipped && e.key === 'ArrowLeft') rate(false);
      });
      x.solution(function () { return '<p class="sol-q">' + esc(g[0]) + '</p><p>' + esc(g[1]) + '</p>' + B.bsp(g[4]); });
      paint();
    } });

  reg({ id: 'glwahl', cat: 'begriffe', name: 'Welcher Begriff?', short: 'Definition erkennen', c: ['#6ee7b7', '#047857'], par: 70,
    how: function (l) { return l < 3 ? 'Lies die Definition und tippe den passenden Fachbegriff an.' : 'Mal Definition → Begriff, mal Begriff → Definition. Tippe die richtige Antwort an.'; },
    make: function (b, x) {
      var list = gpool(), n = [5, 7, 9][x.level - 1], queue = order(list, st.g, gid).slice(0, n), right = 0, g, rev, answered;
      function paint() {
        g = queue[0]; answered = false; rev = x.level === 3 && Math.random() < 0.5;
        var opts = U.shuffle([g].concat(others(g, list.length >= 4 ? list : D.G, 3)));
        b.innerHTML = '<div class="bw bw-det"><div class="dcard"><div class="dtop"><span class="eyebrow">' + Math.min(right + 1, n) + ' von ' + n + ' · ' + esc(KAPN[g[2]]) + '</span>' + flagHtml(g[3]) + qBtn() + '</div>' +
          '<p class="dq">' + (rev ? 'Was bedeutet <b>' + esc(g[0]) + '</b>?' : '„' + esc(g[1]) + '“') + '</p></div>' +
          '<div class="dopts' + (rev ? ' long' : '') + '">' + opts.map(function (o, i) { return '<button type="button" class="dopt" data-o="' + esc(o[0]) + '"><span class="k">' + 'ABCD'.charAt(i) + '</span><span>' + esc(rev ? o[1] : o[0]) + '</span></button>'; }).join('') + '</div></div>';
        x.status(right + ' von ' + n + ' richtig');
      }
      function answer(v) {
        if (answered || x.isDone()) return; answered = true;
        var ok = v === g[0]; queue.shift(); mark(st.g, gid(g), ok);
        $$('[data-o]', b).forEach(function (bt) { bt.disabled = true; if (bt.dataset.o === g[0]) bt.classList.add('right'); else if (bt.dataset.o === v) bt.classList.add('wrongpick'); });
        var picked = D.G.filter(function (o) { return o[0] === v; })[0];
        if (ok) { right++; x.sfx.ok(); } else { queue.push(g); x.sfx.err(); x.shake($('.dcard', b)); x.miss(g[0] + ': ' + g[1]); }
        B.info(b, (ok ? '<p class="xi-t"><b class="okc">Richtig.</b></p>' : '<p class="xi-t"><b class="badc">Leider falsch.</b> Gesucht war <b>' + esc(g[0]) + '</b>.</p>') + gExplain(g) +
          (!ok && picked ? '<p><small>Deine Wahl „' + esc(picked[0]) + '“ bedeutet: ' + esc(picked[1]) + '</small></p>' : '') +
          '<div class="row"><button type="button" class="btn ghost small" data-help><span class="qmark" aria-hidden="true">?</span><span>Ausführlich erklären</span></button></div>' + B.nextBtn(ok && right === n), ok ? 'ok' : 'bad', null, true);
        var nb = $('[data-next]', b); if (nb) nb.focus({ preventScroll: true });
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-help]')) { openHelp({ topics: gHelp(g), title: g[0], head: answered ? '<div class="hlp-q">' + gExplain(g) + '</div>' : '' }); return; }
        if (x.isDone()) return;
        if (e.target.closest('[data-next]')) { if (right === n) x.win('Alle Begriffe erkannt!'); else paint(); return; }
        var bt = e.target.closest('[data-o]'); if (bt && !bt.disabled) answer(bt.dataset.o);
      });
      x.on(document, 'keydown', function (e) {
        if (document.querySelector('#overlay:not([hidden])') || answered) return;
        var i = '1234'.indexOf(e.key); var o = $$('[data-o]', b)[i]; if (o) o.click();
      });
      x.solution(function () { return '<p class="sol-q">' + (rev ? esc(g[0]) : '„' + esc(g[1]) + '“') + '</p><p class="sol-res">Lösung: <b class="win">' + esc(rev ? g[1] : g[0]) + '</b></p>' + B.bsp(g[4]); });
      paint();
    } });

  reg({ id: 'glpaare', cat: 'begriffe', name: 'Begriffe zuordnen', short: 'Paare finden', c: ['#c4b5fd', '#5b21b6'], par: 75,
    how: 'Tippe einen Begriff und dann die passende Definition an (oder umgekehrt). Jede richtige Verbindung wird erklärt.',
    make: function (b, x) {
      var n = [4, 5, 6][x.level - 1], set = order(gpool(), st.g, gid).slice(0, 12), pick = [], sel = null, left;
      set.forEach(function (g) { if (pick.length < n && !pick.some(function (p) { return p[1] === g[1]; })) pick.push(g); });
      left = pick.length;
      b.innerHTML = '<div class="bw bw-pairs"><div class="pcol"><span class="eyebrow">Begriffe</span>' + U.shuffle(pick.slice()).map(function (g) { return '<button type="button" class="pitem term" data-t="' + esc(g[0]) + '">' + esc(g[0]) + '</button>'; }).join('') + '</div>' +
        '<div class="pcol"><span class="eyebrow">Definitionen</span>' + U.shuffle(pick.slice()).map(function (g) { return '<button type="button" class="pitem def" data-d="' + esc(g[0]) + '">' + esc(g[1]) + '</button>'; }).join('') + '</div></div>';
      function clear() { if (sel) sel.classList.remove('sel'); sel = null; }
      b.addEventListener('click', function (e) {
        var help = e.target.closest('[data-help]'); if (help) { var gg = D.G.filter(function (o) { return o[0] === help.dataset.help; })[0]; if (gg) openHelp({ topics: gHelp(gg), title: gg[0], head: '<div class="hlp-q">' + gExplain(gg) + '</div>' }); return; }
        if (x.isDone()) return;
        var it = e.target.closest('.pitem'); if (!it || it.disabled) return;
        if (!sel || sel.classList.contains(it.classList.contains('term') ? 'term' : 'def')) { clear(); sel = it; it.classList.add('sel'); x.sfx.tap(); return; }
        var t = sel.classList.contains('term') ? sel : it, d = t === sel ? it : sel, g = pick.filter(function (p) { return p[0] === t.dataset.t; })[0];
        if (t.dataset.t === d.dataset.d) {
          t.disabled = d.disabled = true; t.classList.add('done'); d.classList.add('done'); clear(); left--; x.sfx.ok(); mark(st.g, gid(g), true);
          B.info(b, gExplain(g) + '<div class="row"><button type="button" class="btn ghost small" data-help="' + esc(g[0]) + '"><span class="qmark" aria-hidden="true">?</span><span>Ausführlich erklären</span></button></div>', 'ok');
          x.status(left ? 'Richtig! Noch ' + left + '.' : 'Alle Paare gefunden!', 'ok');
          if (!left) x.win('Alle Paare gefunden!');
        } else {
          var gd = pick.filter(function (p) { return p[0] === d.dataset.d; })[0]; mark(st.g, gid(g), false);
          B.wrong(x, d, g[0] + ': ' + g[1], '„' + g[0] + '“ passt nicht zu dieser Definition.');
          B.info(b, '<p class="xi-t"><b class="badc">Passt nicht.</b> Diese Definition gehört zu einem anderen Begriff.</p><p><b>' + esc(g[0]) + '</b> bedeutet: ' + esc(g[1]) + '</p>', 'bad');
          clear();
        }
      });
      x.solution(function () { return '<ul class="sol-l">' + pick.map(function (g) { return '<li><b>' + esc(g[0]) + '</b>: ' + esc(g[1]) + '</li>'; }).join('') + '</ul>'; });
      x.status(left + ' Paare finden.');
    } });

  reg({ id: 'abk', cat: 'begriffe', name: 'Abkürzungen', short: 'Was steckt dahinter?', c: ['#fdba74', '#c2410c'], par: 70,
    how: function (l) { return l === 1 ? 'Wofür steht die Abkürzung? Tippe die ausgeschriebene Form an. Vorsicht: Die falschen Antworten haben dieselben Anfangsbuchstaben.' : l === 2 ? 'Mal Abkürzung → Langform (mit täuschend ähnlichen Fallen), mal Erklärung → Abkürzung.' : 'Setze die Langform aus Wort-Kärtchen zusammen – in der richtigen Reihenfolge. Vorsicht, falsche Wörter sind dabei.'; },
    make: function (b, x) {
      var f = st.gf, list = D.A.filter(function (a) { return f.k === 'alle' || a[3] === f.k; });
      if (list.length < 4) list = D.A.slice();
      var n = [6, 8, 8][x.level - 1], queue = order(list, st.g, function (a) { return hash('A' + a[0]); }).slice(0, n), right = 0, a, mode, answered, built;
      function words(s) { return s.replace(/[()]/g, '').split(/\s+/).filter(Boolean); }
      function paint() {
        a = queue[0]; answered = false;
        mode = x.level === 1 ? 'mc' : x.level === 2 ? (Math.random() < 0.5 && a[2] ? 'rev' : 'mc') : (words(a[1]).length <= 7 && Math.random() < 0.7 ? 'build' : 'mc');
        var head = '<div class="dcard"><div class="dtop"><span class="eyebrow">' + Math.min(right + 1, n) + ' von ' + n + ' · ' + esc(KAPN[a[3]]) + '</span>' + qBtn() + '</div>';
        if (mode === 'build') {
          var w = words(a[1]), extra = [];
          fakesOf(a).forEach(function (fk) { words(fk).forEach(function (q) { if (w.indexOf(q) < 0 && extra.indexOf(q) < 0) extra.push(q); }); });
          extra = U.shuffle(extra).slice(0, 4);
          built = [];
          b.innerHTML = '<div class="bw bw-det">' + head + '<p class="dq">Schreib aus: <b class="abk-big">' + esc(a[0]) + '</b></p><div class="abk-line" aria-live="polite"></div></div>' +
            '<div class="tray">' + U.shuffle(w.concat(extra)).map(function (q, i) { return '<button type="button" class="chip" data-w="' + esc(q) + '" data-i="' + i + '">' + esc(q) + '</button>'; }).join('') + '</div></div>';
        } else {
          // mc: echte Langform gegen drei täuschend ähnliche (gleiche Anfangsbuchstaben)
          // rev: Erklärung lesen, Abkürzung aus demselben Kapitel wählen – hier helfen Buchstaben nicht
          var opts = mode === 'mc' ? U.shuffle([a[1]].concat(fakesOf(a)))
            : U.shuffle([a[0]].concat(U.shuffle(D.A.filter(function (o) { return o !== a && o[3] === a[3]; })).concat(U.shuffle(D.A.filter(function (o) { return o[3] !== a[3]; }))).slice(0, 3).map(function (o) { return o[0]; })));
          b.innerHTML = '<div class="bw bw-det">' + head + '<p class="dq">' + (mode === 'mc' ? 'Wofür steht <b class="abk-big">' + esc(a[0]) + '</b>?' : 'Welche Abkürzung passt? <b>' + esc(maskAbk(a[2], a)) + '</b>') + '</p></div>' +
            '<div class="dopts' + (mode === 'mc' ? ' long' : '') + '">' + opts.map(function (o, i) { return '<button type="button" class="dopt" data-o="' + esc(o) + '"><span class="k">' + 'ABCD'.charAt(i) + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '</div></div>';
        }
        x.status(right + ' von ' + n + ' richtig');
      }
      var picked = null;
      function explain(ok) {
        var fake = !ok && picked && (D.AF[a[0]] || []).indexOf(picked) >= 0;
        return (ok ? '<p class="xi-t"><b class="okc">Richtig.</b></p>' : '<p class="xi-t"><b class="badc">Leider falsch.</b></p>') +
          (fake ? '<p>„' + esc(picked) + '“ klingt ähnlich, ist aber nicht gemeint. Die Anfangsbuchstaben allein reichen nicht – merk dir die echten Wörter.</p>' : '') +
          '<p class="xi-t"><b>' + esc(a[0]) + '</b> = ' + esc(a[1]) + '</p>' + (a[2] ? '<p>' + esc(a[2]) + '</p>' : '') +
          '<div class="row"><button type="button" class="btn ghost small" data-help><span class="qmark" aria-hidden="true">?</span><span>Ausführlich erklären</span></button></div>';
      }
      function finish(ok) {
        answered = true; queue.shift(); mark(st.g, hash('A' + a[0]), ok);
        if (ok) { right++; x.sfx.ok(); } else { queue.push(a); x.sfx.err(); x.miss(a[0] + ' = ' + a[1]); }
        B.info(b, explain(ok) + B.nextBtn(ok && right === n), ok ? 'ok' : 'bad', null, true);
        var nb = $('[data-next]', b); if (nb) nb.focus({ preventScroll: true });
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-help]')) { openHelp({ topics: topicsFor(a[0] + ' ' + a[1] + ' ' + a[1] + ' ' + a[2], 4, a[3]), title: a[0] + ' = ' + a[1], head: '<div class="hlp-q"><p><b>' + esc(a[0]) + '</b> steht für <b>' + esc(a[1]) + '</b>.</p>' + (a[2] ? '<p>' + esc(a[2]) + '</p>' : '') + '</div>' }); return; }
        if (x.isDone()) return;
        if (e.target.closest('[data-next]')) { if (right === n) x.win('Alle Abkürzungen geknackt!'); else paint(); return; }
        if (answered) return;
        var bt = e.target.closest('[data-o]');
        if (bt) {
          var want = mode === 'mc' ? a[1] : a[0], ok = bt.dataset.o === want; picked = bt.dataset.o;
          $$('[data-o]', b).forEach(function (q) { q.disabled = true; if (q.dataset.o === want) q.classList.add('right'); else if (q === bt) q.classList.add('wrongpick'); });
          if (!ok) x.shake($('.dcard', b));
          finish(ok); return;
        }
        var c = e.target.closest('.chip');
        if (c && !c.disabled && mode === 'build') {
          var w = words(a[1]), need = w[built.length];
          if (c.dataset.w === need) {
            built.push(need); c.disabled = true; c.classList.add('used'); x.sfx.tap();
            $('.abk-line', b).innerHTML = built.map(function (q) { return '<span class="abk-w">' + esc(q) + '</span>'; }).join(' ');
            if (built.length === w.length) finish(true);
          } else {
            B.wrong(x, c, a[0] + ' = ' + a[1], '„' + c.dataset.w + '“ ist hier nicht das nächste Wort.');
            if (!a._miss) { a._miss = 1; }
          }
        }
      });
      x.solution(function () { return '<p class="sol-q">' + esc(a[0]) + '</p><p class="sol-res"><b class="win">' + esc(a[1]) + '</b></p>' + (a[2] ? '<p>' + esc(a[2]) + '</p>' : ''); });
      paint();
    } });

  /* =====================================================================
     Menü: Filter (Kapitel, nur „!“) und Lernstand für Details und Begriffe
     ===================================================================== */
  function filterHtml(which) {
    var f = which === 'det' ? st.f : st.gf;
    return '<div class="dfilter"><label class="dsel"><span>Kapitel</span><select data-dfk="' + which + '"><option value="alle">Alle Kapitel</option>' +
      D.KAP.map(function (k) { return '<option value="' + k[0] + '"' + (f.k === k[0] ? ' selected' : '') + '>' + esc(k[1]) + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="dtog" role="switch" aria-checked="' + (f.w ? 'true' : 'false') + '" data-dfw="' + which + '"><span class="dot" aria-hidden="true"></span>Nur „!“-Folien &amp; Dozenten-Notizen</button>' +
      '<p class="dprog" data-dprog="' + which + '"></p></div>';
  }
  function progress(which) {
    var f = which === 'det' ? st.f : st.gf, list, map = which === 'det' ? st.q : st.g, idf = which === 'det' ? qid : gid;
    list = which === 'det' ? D.Q.filter(function (q) { return (f.k === 'alle' || q[0] === f.k) && (!f.w || q[1] > 0); })
      : D.G.filter(function (g) { return (f.k === 'alle' || g[2] === f.k) && (!f.w || g[3] > 0); });
    var sure = list.filter(function (q) { var r = map[idf(q)]; return r && r[0] > r[1]; }).length, seen = list.filter(function (q) { return map[idf(q)]; }).length;
    return '<b>' + sure + '</b> von ' + list.length + (which === 'det' ? ' Fragen' : ' Begriffen') + ' sicher · ' + seen + ' schon geübt';
  }
  function renderFilters() {
    ['det', 'gl'].forEach(function (w) {
      var host = document.getElementById(w + 'Filter'); if (!host) return;
      if (!host.firstChild) host.innerHTML = filterHtml(w);
      var p = $('[data-dprog="' + w + '"]', host); if (p) p.innerHTML = progress(w);
    });
  }
  document.addEventListener('change', function (e) {
    var s = e.target.closest('[data-dfk]'); if (!s) return;
    (s.dataset.dfk === 'det' ? st.f : st.gf).k = s.value; save(); renderFilters();
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-dfw]'); if (!t) return;
    var f = t.dataset.dfw === 'det' ? st.f : st.gf; f.w = f.w ? 0 : 1; t.setAttribute('aria-checked', f.w ? 'true' : 'false'); save(); renderFilters();
  });
  RR.onMenu = RR.onMenu || [];
  RR.onMenu.push(renderFilters);
  D.stats = function () { return { q: D.Q.length, g: D.G.length, a: D.A.length, t: Object.keys(D.T).length }; };
})();
