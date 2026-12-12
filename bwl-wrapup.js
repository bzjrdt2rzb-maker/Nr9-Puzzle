/* Rätsel-Rallye – BWL: Kategorie „Probeklausur“ nach dem Wrap-Up der Vorlesung.
   Vier Aufgabentypen wie in der Klausur: richtig/falsch + Begründung, „Erklären Sie …“, Mini-Case-Studies, Rechenaufgaben.
   Außerdem: Wrap-Up-Inhalte in den Details-Pool übernehmen und nicht klausurrelevante Themen ausblenden.
   Daten: bwl-wrapup-daten.js (RR._wu), bwl-wrapup-faelle.js (RR._wu.CASES, RR._wu.CALC). */
(function () {
  'use strict';
  var RR = window.RR, U = RR.U, $ = U.$, $$ = U.$$, esc = U.esc, D = RR._det, B = RR._bwl, W = RR._wu;
  function reg(g) { g.set = 'bwl'; RR.register(g); }
  var KAPN = {}; D.KAP.forEach(function (k) { KAPN[k[0]] = k[1]; });

  /* ---------- Speicher ---------- */
  var LS = 'rr-wu-v1', st;
  try { st = JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { st = {}; }
  st.seen = st.seen || {}; st.tf = st.tf || {}; st.erk = st.erk || {}; if (st.excl == null) st.excl = true;
  function save() { try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) { /* privat */ } }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  /* =====================================================================
     1. Wrap-Up-Inhalte in den Fragenpool übernehmen
     ===================================================================== */
  D.T.klausur = W.TOPIC;
  D.T.porter = { t: 'Generische Wettbewerbsstrategien nach Porter', k: 'f', kw: ['Porter', 'Kostenführerschaft', 'Differenzierung', 'Wettbewerbsstrategie', 'zwischen den Stühlen'], x:
    'Michael **Porter** sagt: Ein Unternehmen braucht eine klare Strategie, um sich im Wettbewerb durchzusetzen. Die beiden Grundtypen (generische Wettbewerbsstrategien):\n\n' +
    '- **Kostenführerschaft**: der **günstigste Anbieter** der Branche sein, z. B. Aldi oder Ryanair. Das gelingt über große Mengen, einfache Prozesse und niedrige Kosten.\n' +
    '- **Differenzierung**: ein **einzigartiges Angebot**, für das Kunden mehr zahlen, z. B. Apple oder Miele (Qualität, Marke, Design, Service).\n\n' +
    'Beide Strategien kann man auf den ganzen Markt oder nur auf eine Nische ausrichten (**Fokus**).\n\n' +
    'Wer sich nicht entscheidet, sitzt **„zwischen den Stühlen“** (stuck in the middle): weder billig genug noch besonders genug. Diese Aussage war im Wrap-Up als **richtig** markiert.' };
  W.TF.forEach(function (t) {
    if (t[2] === 'theorien') t[2] = 'porter';
    D.Q.push([t[0], 3, t[2], t[3], t[4], t[5]]);
  });
  W.QX.forEach(function (q) { if (q[2] === 'theorien') q[2] = 'porter'; D.Q.push(q); });

  /* =====================================================================
     2. Nicht klausurrelevante Themen ausblenden (Einstellung, Standard: an)
     ===================================================================== */
  function prune(arr, keep) { if (!arr) return 0; var n = 0; for (var i = arr.length - 1; i >= 0; i--) if (!keep(arr[i])) { arr.splice(i, 1); n++; } return n; }
  function hit(s) { return W.EXCL_RX.test(s); }
  var EXCLUDED = 0;
  if (st.excl) {
    var ET = W.EXCL_T;
    EXCLUDED += prune(D.Q, function (q) { return q[1] === 3 || (ET.indexOf(q[2]) < 0 && !hit(q[3] + ' ' + (Array.isArray(q[4]) ? q[4][0] : '') + ' ' + q[5])); });
    EXCLUDED += prune(D.G, function (g) { return !hit(g[0] + ' ' + g[1]); });
    EXCLUDED += prune(D.A, function (a) { return !hit(a[0] + ' ' + a[1] + ' ' + (a[2] || '')); });
    EXCLUDED += prune(B.DEFS, function (d) { return !hit(d[0] + ' ' + d[1]); });
    EXCLUDED += prune(B.TERMS, function (d) { return !hit(d[0] + ' ' + d[1]); });
    EXCLUDED += prune(B.LISTS, function (l) { return !hit(l.q + ' ' + l.i.join(' ')); });
    EXCLUDED += prune(B.SEQS, function (l) { return !hit(l.t + ' ' + l.s.join(' ')); });
    EXCLUDED += prune(B.FACTS, function (f) { return !hit(f[1] + ' ' + f[2]); });
    EXCLUDED += prune(RR._sb, function (s) { return ET.indexOf(s.topic) < 0; });
    ET.forEach(function (k) { delete D.T[k]; });
  }

  /* =====================================================================
     3. Aufgaben-Engine: Teilaufgaben nacheinander, Punkte wie in der Klausur
     ===================================================================== */
  var parseNum = B.parseNum, fmt = W.fmt;
  function mcHtml(s, si) {
    var o = s._o || (s._o = U.shuffle(s.o.map(function (t, i) { return { t: t, i: i }; })));
    return '<div class="dopts' + (o.some(function (x) { return x.t.length > 40; }) ? ' long' : '') + '">' + o.map(function (x, k) {
      return '<button type="button" class="dopt" data-mc="' + x.i + '"><span class="k">' + 'ABCDEF'.charAt(k) + '</span><span>' + esc(x.t) + '</span></button>';
    }).join('') + '</div>';
  }
  function numField(id, label, unit) {
    return '<label class="wu-num" for="' + id + '"><span>' + esc(label) + '</span><span class="wu-in"><input id="' + id + '" class="rin num" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="' + esc(label) + '">' + (unit ? '<i>' + esc(unit) + '</i>' : '') + '</span></label>';
  }
  function checkBtn(lbl, dis) { return '<div class="row"><button type="button" class="btn primary small" data-chk' + (dis ? ' disabled' : '') + '>' + U.icon('i-check') + '<span>' + (lbl || 'Prüfen') + '</span></button></div>'; }
  var uid = 0;
  function stepBody(s) {
    var id = 'wu' + (++uid);
    switch (s.t) {
      case 'mc': return mcHtml(s);
      case 'num': return '<div class="wu-nums">' + numField(id, 'Ergebnis', s.u) + '</div>' + checkBtn();
      case 'nums': return '<div class="wu-nums">' + s.f.map(function (f, i) { return numField(id + '_' + i, f[0], f[2]); }).join('') + '</div>' + checkBtn();
      case 'match':
        s._it = s._it || U.shuffle(s.it.map(function (it, i) { return { t: it[0], c: it[1], i: i }; }));
        var sel = s.cats.length > 4;
        return '<div class="wu-match' + (sel ? ' sel' : '') + '">' + s._it.map(function (it, k) {
          return '<div class="wu-mrow" data-mrow="' + k + '"><span class="wu-mi">' + esc(it.t) + '</span>' +
            (sel ? '<select class="wu-msel" data-msel="' + k + '" aria-label="Kategorie für ' + esc(it.t) + '"><option value="">– wählen –</option>' + s.cats.map(function (c, ci) { return '<option value="' + ci + '">' + esc(c) + '</option>'; }).join('') + '</select>'
              : '<span class="wu-mcats" role="group" aria-label="Kategorie für ' + esc(it.t) + '">' + s.cats.map(function (c, ci) { return '<button type="button" class="wu-mc" data-mc2="' + ci + '" aria-pressed="false">' + esc(c) + '</button>'; }).join('') + '</span>') +
            '</div>';
        }).join('') + '</div>' + checkBtn('Prüfen', true);
      case 'order':
        s._pool = s._pool || U.shuffle(s.it.map(function (t, i) { return i; }));
        return '<ol class="wu-seq" aria-label="Deine Reihenfolge"></ol><div class="tray wu-otray">' + s._pool.map(function (i) { return '<button type="button" class="chip" data-oi="' + i + '">' + esc(s.it[i]) + '</button>'; }).join('') + '</div>' +
          '<div class="row"><button type="button" class="btn ghost small" data-oreset>' + U.icon('i-restart') + '<span>Zurücksetzen</span></button><button type="button" class="btn primary small" data-chk disabled>' + U.icon('i-check') + '<span>Prüfen</span></button></div>';
      case 'text':
        return '<label class="wu-tlabel" for="' + id + '">Deine Antwort (Stichpunkte reichen, wie in der Klausur)</label><textarea id="' + id + '" class="wu-txt" rows="6" spellcheck="true" placeholder="Schreib deine Antwort hier hin …"></textarea>' +
          '<div class="row"><button type="button" class="btn primary small" data-reveal>' + U.icon('i-eye') + '<span>Musterlösung zeigen</span></button></div>';
      case 'rf':
        return '<div class="fbtns"><button type="button" class="btn fno" data-rf="0">' + U.icon('i-x') + '<span>Falsch</span></button><button type="button" class="btn fyes" data-rf="1">' + U.icon('i-check') + '<span>Richtig</span></button></div>';
    }
    return '';
  }
  function answerText(s) {
    switch (s.t) {
      case 'mc': return esc(s.o[0]);
      case 'num': return '<b>' + fmt(s.a) + (s.u ? ' ' + esc(s.u) : '') + '</b>';
      case 'nums': return s.f.map(function (f) { return esc(f[0]) + ': <b>' + fmt(f[1]) + (f[2] ? ' ' + esc(f[2]) : '') + '</b>'; }).join(' · ');
      case 'match': return '<ul>' + s.it.map(function (it) { return '<li>' + esc(it[0]) + ' → <b>' + esc(s.cats[it[1]]) + '</b></li>'; }).join('') + '</ul>';
      case 'order': return s.it.map(esc).join(' → ');
      case 'text': return '<ul>' + s.kp.map(function (k) { return '<li>' + esc(k[0]) + '</li>'; }).join('') + '</ul>';
      case 'rf': return s.v ? 'Richtig – keine Begründung nötig.' : 'Falsch. Begründung: ' + esc(s.kurz);
    }
    return '';
  }
  function pts(n) { return n === 1 ? '1 Punkt' : fmt(n) + ' Punkte'; }
  function taskPts(t) { return t.steps.reduce(function (a, s) { return a + (s.p || 1); }, 0); }

  /* tasks: [{t, intro, kap, top, wu, steps}] */
  function runTasks(b, x, tasks, o) {
    o = o || {};
    var ti = 0, si = 0, got = 0, max = 0, task, locked = false;
    tasks.forEach(function (t) { t.steps.forEach(function (s) { max += s.p || 1; }); });
    function status() { x.status(fmt(got) + ' von ' + fmt(max) + ' Punkten' + (tasks.length > 1 ? ' · Aufgabe ' + (ti + 1) + ' von ' + tasks.length : '')); }
    function paintTask() {
      task = tasks[ti]; si = 0;
      b.innerHTML = '<div class="bw bw-wu"><div class="dcard wu-card"><div class="dtop"><span class="eyebrow">' + (o.label || 'Aufgabe') + (tasks.length > 1 ? ' ' + (ti + 1) + ' von ' + tasks.length : '') + ' · ' + esc(KAPN[task.kap] || '') + (o.exam ? ' · ' + pts(taskPts(task)) : '') + '</span>' +
        (task.badge === false ? '' : task.wu ? '<span class="dflag wu" title="Diese Aufgabe stand so im Wrap-Up der Vorlesung">Original Wrap-Up</span>' : '<span class="dflag var" title="Ähnliche Aufgabe zu denselben Inhalten">Variante</span>') + B.qBtn() + '</div>' +
        '<h3 class="wu-title">' + esc(task.t) + '</h3>' + (task.intro ? '<div class="wu-intro">' + task.intro + '</div>' : '') + '</div>' +
        '<ol class="wu-steps"></ol></div>';
      if (o.exam) $('.bw', b).insertAdjacentHTML('afterbegin', '<div class="wu-exambar" role="timer" aria-live="off"><span class="wu-clock">' + U.icon('i-clock') + '<b data-clock>' + clock() + '</b></span><span class="wu-prog">Aufgabe ' + (ti + 1) + ' von ' + tasks.length + '</span><span class="wu-score"><b>' + fmt(got) + '</b> / ' + fmt(max) + ' P.</span></div>');
      if (o.calc && B.calculator) B.calculator(b);
      addStep(); status();
    }
    function stepEl() { return $$('.wu-step', b)[si]; }
    /* Prüfungsmodus: Countdown, Punkte je Aufgabentyp, Auswertung am Ende */
    var t0 = Date.now(), lim = o.exam ? o.exam.min * 60000 : 0, atTimeout = null, byKind = {};
    function left() { return Math.max(0, lim - (Date.now() - t0)); }
    function clock() { var ms = left(), m = Math.floor(ms / 60000), sec = Math.floor(ms / 1000) % 60; return (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec; }
    if (o.exam) x.interval(function () {
      var c = $('[data-clock]', b);
      if (c) { c.textContent = clock(); c.parentNode.classList.toggle('low', left() < 10 * 60000); c.parentNode.classList.toggle('over', left() === 0); }
      if (left() === 0 && atTimeout == null) { atTimeout = got; x.status('Die ' + o.exam.min + ' Minuten sind um. Du kannst weitermachen, gewertet wird aber der Stand von eben: ' + fmt(got) + ' Punkte.', 'bad'); }
    }, 1000);
    function summary() {
      var kinds = Object.keys(byKind), fin = atTimeout != null ? atTimeout : got, used = Math.min(o.exam.min, Math.round((Date.now() - t0) / 60000));
      b.innerHTML = '<div class="bw bw-wu"><div class="dcard wu-card wu-sum"><p class="eyebrow">Auswertung deiner Probeklausur</p>' +
        '<p class="wu-big"><b>' + fmt(fin) + '</b> von ' + fmt(max) + ' Punkten <small>(' + Math.round(fin / max * 100) + ' %)</small></p>' +
        '<p class="note">Bearbeitungszeit: ' + (atTimeout != null ? 'Zeit überschritten' : used + ' von ' + o.exam.min + ' Minuten') + (atTimeout != null ? '. Nach Ablauf hast du noch ' + fmt(got - atTimeout) + ' Punkte geholt; die würden in der echten Klausur nicht zählen.' : '.') + '</p>' +
        '<div class="sol-scroll"><table class="wu-tab"><thead><tr><th scope="col">Aufgabentyp</th><th scope="col">Punkte</th><th scope="col">Quote</th></tr></thead><tbody>' +
        kinds.map(function (k) { var r = byKind[k]; return '<tr><th scope="row">' + esc(k) + '</th><td>' + fmt(r[0]) + ' / ' + fmt(r[1]) + '</td><td>' + Math.round(r[0] / r[1] * 100) + ' %</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="note">Was du falsch hattest, steht gleich in der Liste „Zum Wiederholen“. Jede neue Probeklausur wird neu zusammengestellt.</p>' +
        '<div class="row"><button type="button" class="btn primary" data-finish>' + U.icon('i-check') + '<span>Abschließen</span></button></div></div></div>';
      x.status(fmt(got) + ' von ' + fmt(max) + ' Punkten', 'ok');
      var f = $('[data-finish]', b); if (f) f.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
    function addStep() {
      var s = task.steps[si], li = document.createElement('li');
      li.className = 'wu-step cur'; li.dataset.si = si;
      var letter = task.steps.length > 1 ? '<b class="wu-l">' + 'abcdefghij'.charAt(si) + ')</b> ' : '';
      li.innerHTML = '<p class="wu-q">' + letter + (s.t === 'rf' ? '„' + esc(s.q) + '“' : esc(s.q)) + ' <span class="wu-p">(' + pts(s.p || 1) + ')</span>' + (s.wu ? ' <span class="dflag wu" title="Stand so im Wrap-Up">Wrap-Up</span>' : '') + '</p>' + (s.pre || '') + '<div class="wu-body">' + stepBody(s) + '</div>';
      $('.wu-steps', b).appendChild(li);
      locked = false; s._tries = 0;
      if (si > 0) { var r = li.getBoundingClientRect(); if (r.top > window.innerHeight * 0.75) li.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      var f = $('input, textarea', li); if (f && si > 0) f.focus({ preventScroll: true });
    }
    function finish(gain, ok, ex, note) {
      var s = task.steps[si], li = stepEl(), p = s.p || 1;
      var hint = $('.wu-hint', li); if (hint) hint.remove();
      locked = true; got += gain; if (o.onStep) o.onStep(s, ok);
      if (task.kind) { var kk = byKind[task.kind] || (byKind[task.kind] = [0, 0]); kk[0] += gain; kk[1] += p; }
      var sc = $('.wu-score b', b); if (sc) sc.textContent = fmt(got); li.classList.remove('cur'); li.classList.add(ok ? 'ok' : gain > 0 ? 'part' : 'bad');
      $$('button, input, select, textarea', $('.wu-body', li)).forEach(function (el) { el.disabled = true; });
      if (ok) x.sfx.ok(); else { x.sfx.err(); x.shake($('.wu-body', li)); x.miss(note || (task.t + ': ' + s.q)); }
      var last = si === task.steps.length - 1, lastAll = last && ti === tasks.length - 1;
      var ex2 = document.createElement('div'); ex2.className = 'xinfo ' + (ok ? 'ok' : 'bad'); ex2.setAttribute('aria-live', 'polite');
      ex2.innerHTML = '<span class="xi-h">' + U.icon('i-bulb') + 'Erklärung</span><p class="xi-t"><b class="' + (ok ? 'okc' : gain > 0 ? '' : 'badc') + '">' + (ok ? 'Richtig.' : gain > 0 ? 'Teilweise richtig.' : 'Leider falsch.') + '</b> ' + fmt(gain) + ' von ' + pts(p) + '.</p>' +
        (ok ? '' : '<div class="wu-sol"><b>Lösung:</b> ' + answerText(s) + '</div>') + (ex || s.ex || '') +
        '<div class="row"><button type="button" class="btn ghost small" data-help><span class="qmark" aria-hidden="true">?</span><span>Ausführlich erklären</span></button></div>' +
        (last ? B.nextBtn(lastAll) : '<div class="row"><button type="button" class="btn primary small" data-nstep>' + U.icon('i-next') + '<span>Nächste Teilaufgabe</span></button></div>');
      li.appendChild(ex2);
      status();
      var nb = $('[data-next],[data-nstep]', li); if (nb) nb.focus({ preventScroll: true });
      var r = ex2.getBoundingClientRect(); if (r.top > window.innerHeight * 0.6) window.scrollBy({ top: r.top - window.innerHeight * 0.35, behavior: 'smooth' });
    }
    function tryAgain(li, msg) {
      x.sfx.err(); x.shake($('.wu-body', li)); x.status(msg, 'bad');
      var h = $('.wu-hint', li); if (!h) { h = document.createElement('p'); h.className = 'wu-hint'; $('.wu-body', li).appendChild(h); }
      h.textContent = msg;
    }
    function near(v, a, tol) { return isFinite(v) && Math.abs(v - a) <= (tol == null ? Math.max(0.011, Math.abs(a) * 0.0005) : tol); }
    function check() {
      if (locked) return;
      var s = task.steps[si], li = stepEl(), p = s.p || 1;
      if (s.t === 'num' || s.t === 'nums') {
        var fs = $$('input.rin', li), vals = s.t === 'num' ? [s.a] : s.f.map(function (f) { return f[1]; });
        if (fs.some(function (f) { return !f.value.trim(); })) { tryAgain(li, 'Bitte alle Felder ausfüllen.'); return; }
        var okN = 0;
        fs.forEach(function (f, i) { var good = near(parseNum(f.value), vals[i], s.tol); f.classList.toggle('good', good); f.classList.toggle('badv', !good); if (good) okN++; });
        if (okN === fs.length) { finish(p, true); return; }
        s._tries++;
        if (s._tries < 2) { tryAgain(li, (fs.length > 1 ? okN + ' von ' + fs.length + ' stimmen. ' : 'Noch nicht. ') + 'Prüf die rot markierten Werte und versuch es noch einmal.'); return; }
        finish(Math.floor(p * okN / fs.length), false); return;
      }
      if (s.t === 'match') {
        var n = 0;
        s._it.forEach(function (it, k) {
          var row = $('[data-mrow="' + k + '"]', li), v = row.dataset.v;
          var good = String(it.c) === v; if (good) n++;
          row.classList.add(good ? 'good' : 'badv');
          if (!good) row.insertAdjacentHTML('beforeend', '<span class="wu-right">→ ' + esc(s.cats[it.c]) + '</span>');
        });
        finish(Math.round(p * n / s._it.length * 2) / 2, n === s._it.length, null, task.t + ': ' + n + ' von ' + s._it.length + ' richtig zugeordnet'); return;
      }
      if (s.t === 'order') {
        var seq = $$('.wu-seq [data-si2]', li).map(function (e) { return +e.dataset.si2; }), c = 0;
        seq.forEach(function (v, k) { var good = v === k; if (good) c++; $$('.wu-seq li', li)[k].classList.add(good ? 'good' : 'badv'); });
        finish(c === s.it.length ? p : Math.floor(p * c / s.it.length), c === s.it.length, null, task.t + ': Reihenfolge ' + s.it.join(' → ')); return;
      }
    }
    function choose(i) {
      if (locked) return;
      var s = task.steps[si], li = stepEl(), ok = i === 0;
      $$('[data-mc]', li).forEach(function (bt) { var v = +bt.dataset.mc; if (v === 0) bt.classList.add('right'); else if (v === i) bt.classList.add('wrongpick'); });
      var picked = s.o[i];
      finish(ok ? (s.p || 1) : 0, ok, null, task.t + ': ' + s.q + ' → ' + s.o[0] + (ok ? '' : ' (gewählt: ' + picked + ')'));
    }
    /* richtig/falsch + Begründung */
    function rf(v) {
      if (locked) return;
      var s = task.steps[si], li = stepEl(), said = v === '1';
      $$('[data-rf]', li).forEach(function (bt) { bt.disabled = true; if ((bt.dataset.rf === '1') === s.v) bt.classList.add('right'); else bt.classList.add('wrongpick'); });
      if (said !== s.v) { finish(0, false, s.ex, s.q + ' → ' + (s.v ? 'richtig' : 'falsch: ' + s.kurz)); return; }
      if (s.v) { finish(s.p, true, '<p>' + esc(s.ex) + '</p><p><small>Bei richtigen Aussagen ist in der Klausur keine Begründung nötig.</small></p>'); return; }
      /* Falsch erkannt → Begründung wählen */
      x.sfx.tap();
      var opts = s._r || (s._r = U.shuffle([0, 1, 2]));
      $('.wu-body', li).insertAdjacentHTML('beforeend', '<p class="wu-sub">Gut erkannt: Die Aussage ist falsch. <b>Begründen Sie</b> – welche Begründung stimmt?</p><div class="dopts long">' +
        opts.map(function (k, j) { return '<button type="button" class="dopt" data-rr="' + k + '"><span class="k">' + 'ABC'.charAt(j) + '</span><span>' + esc(k === 0 ? s.kurz : s.wr[k - 1]) + '</span></button>'; }).join('') + '</div>');
      var first = $('[data-rr]', li); if (first) first.focus({ preventScroll: true });
    }
    function rfReason(k) {
      if (locked) return;
      var s = task.steps[si], li = stepEl(), ok = k === 0;
      $$('[data-rr]', li).forEach(function (bt) { var v = +bt.dataset.rr; if (v === 0) bt.classList.add('right'); else if (v === k) bt.classList.add('wrongpick'); });
      finish(ok ? s.p : 0, ok, '<p>' + esc(s.ex) + '</p>' + (ok ? '' : '<p><small>In der Klausur gibt es die Punkte nur für die richtige Begründung.</small></p>'), s.q + ' → falsch, weil: ' + s.kurz);
    }
    /* Freitext: Musterlösung zeigen, Stichpunkte abhaken */
    function reveal() {
      if (locked) return;
      var s = task.steps[si], li = stepEl(), txt = ($('textarea', li).value || '').toLowerCase();
      $('[data-reveal]', li).disabled = true; $('textarea', li).readOnly = true;
      var html = '<div class="wu-kp"><p class="wu-sub"><b>Vergleiche mit der Musterlösung.</b> Hake ab, was in deiner Antwort vorkommt (Treffer sind schon vorausgewählt):</p><ul class="wu-kpl">' +
        s.kp.map(function (k, i) {
          var m = false; try { m = !!txt && new RegExp(k[1], 'i').test(txt); } catch (e) { m = false; }
          return '<li><label><input type="checkbox" data-kp="' + i + '"' + (m ? ' checked' : '') + '><span>' + esc(k[0]) + '</span></label></li>';
        }).join('') + '</ul><details class="hlp-more" open><summary>Musterlösung</summary><p>' + esc(s.model) + '</p></details>' +
        '<div class="row"><button type="button" class="btn primary small" data-kpok>' + U.icon('i-check') + '<span>Punkte übernehmen</span></button></div></div>';
      $('.wu-body', li).insertAdjacentHTML('beforeend', html);
      x.sfx.tap();
    }
    function kpDone() {
      if (locked) return;
      var s = task.steps[si], li = stepEl(), n = $$('[data-kp]:checked', li).length, p = s.p || s.kp.length, gain = Math.round(p * n / s.kp.length * 2) / 2;
      if (s.id) { var r = st.erk[s.id] || [0, 0]; r[n === s.kp.length ? 0 : 1]++; st.erk[s.id] = r; save(); }
      $$('[data-kp]', li).forEach(function (c) { c.disabled = true; }); $('[data-kpok]', li).disabled = true;
      finish(gain, n === s.kp.length, '<p>' + (n === s.kp.length ? 'Alle Stichpunkte drin – so sieht eine volle Antwort aus.' : 'Es fehlen noch: ' + s.kp.filter(function (k, i) { return !$('[data-kp="' + i + '"]', li).checked; }).map(function (k) { return esc(k[0]); }).join('; ') + '.') + '</p>',
        s.q + ' → ' + s.kp.map(function (k) { return k[0]; }).join('; '));
    }
    x.on(b, 'click', function (e) {
      if (e.target.closest('[data-help]')) {
        var s = task.steps[si];
        RR.help.open({ topics: s.top ? [s.top].concat(task.top) : task.top, title: task.t, head: '<div class="hlp-q"><p class="eyebrow">Aufgabe</p><p><b>' + esc(s.q) + '</b></p>' + (locked ? '<p class="hlp-a">' + answerText(s) + '</p>' : '<p class="hlp-hint">Die Lösung siehst du, sobald du geantwortet hast. Unten steht alles, was du dafür wissen musst.</p>') + '</div>' });
        return;
      }
      if (x.isDone()) return;
      if (e.target.closest('[data-finish]')) { x.win(fmt(atTimeout != null ? atTimeout : got) + ' von ' + fmt(max) + ' Punkten!'); return; }
      if (e.target.closest('[data-next]')) { if (ti === tasks.length - 1 && o.exam) { summary(); return; } if (ti === tasks.length - 1) { if (o.onEnd) o.onEnd(); x.win(o.winMsg ? o.winMsg(got, max) : fmt(got) + ' von ' + fmt(max) + ' Punkten!'); } else { ti++; paintTask(); } return; }
      if (e.target.closest('[data-nstep]')) { e.target.closest('[data-nstep]').closest('.row').remove(); si++; addStep(); return; }
      var t;
      if ((t = e.target.closest('[data-mc]')) && !t.disabled) { choose(+t.dataset.mc); return; }
      if ((t = e.target.closest('[data-rf]')) && !t.disabled) { rf(t.dataset.rf); return; }
      if ((t = e.target.closest('[data-rr]')) && !t.disabled) { rfReason(+t.dataset.rr); return; }
      if ((t = e.target.closest('[data-chk]')) && !t.disabled) { check(); return; }
      if ((t = e.target.closest('[data-reveal]')) && !t.disabled) { reveal(); return; }
      if ((t = e.target.closest('[data-kpok]')) && !t.disabled) { kpDone(); return; }
      if ((t = e.target.closest('[data-mc2]')) && !t.disabled) {
        var row = t.closest('[data-mrow]'); row.dataset.v = t.dataset.mc2;
        $$('[data-mc2]', row).forEach(function (q) { q.setAttribute('aria-pressed', String(q === t)); });
        x.sfx.tap(); matchReady(); return;
      }
      if ((t = e.target.closest('[data-oi]')) && !t.disabled) {
        var li = stepEl(), seq = $('.wu-seq', li), item = document.createElement('li');
        item.innerHTML = '<button type="button" class="chip on" data-si2="' + t.dataset.oi + '">' + t.innerHTML + '</button>'; seq.appendChild(item); t.remove(); x.sfx.tap();
        $('[data-chk]', li).disabled = !!$('[data-oi]', li); return;
      }
      if ((t = e.target.closest('[data-si2]')) && !t.disabled && !locked) {
        var li2 = stepEl(); $('.wu-otray', li2).insertAdjacentHTML('beforeend', '<button type="button" class="chip" data-oi="' + t.dataset.si2 + '">' + t.innerHTML + '</button>'); t.closest('li').remove();
        $('[data-chk]', li2).disabled = true; return;
      }
      if ((t = e.target.closest('[data-oreset]')) && !t.disabled) {
        var li3 = stepEl(); $$('.wu-seq [data-si2]', li3).forEach(function (c) { $('.wu-otray', li3).insertAdjacentHTML('beforeend', '<button type="button" class="chip" data-oi="' + c.dataset.si2 + '">' + c.innerHTML + '</button>'); c.closest('li').remove(); });
        $('[data-chk]', li3).disabled = true;
      }
    });
    function matchReady() { var li = stepEl(); $('[data-chk]', li).disabled = $$('[data-mrow]', li).some(function (r) { return r.dataset.v == null || r.dataset.v === ''; }); }
    x.on(b, 'change', function (e) {
      var s = e.target.closest('[data-msel]'); if (!s) return;
      s.closest('[data-mrow]').dataset.v = s.value; matchReady();
    });
    x.on(b, 'keydown', function (e) {
      if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('rin')) { e.preventDefault(); check(); }
    });
    x.on(document, 'keydown', function (e) {
      if (document.querySelector('#overlay:not([hidden])') || x.isDone()) return;
      if (e.target.closest && e.target.closest('input, textarea, select')) return;
      var s = task.steps[si];
      if (locked) { if (e.key === 'Enter' && !e.target.closest('button')) { var nb = $('[data-next],[data-nstep]', b); if (nb) nb.click(); } return; }
      if (s.t === 'rf' && !$('[data-rr]', stepEl())) { if (e.key === 'ArrowLeft') rf('0'); if (e.key === 'ArrowRight') rf('1'); }
    });
    x.solution(function () {
      var t = task;
      return '<p class="sol-q">' + esc(t.t) + '</p>' + (t.intro ? '<div class="wu-intro">' + t.intro + '</div>' : '') + '<ol class="wu-solsteps">' + t.steps.map(function (s) {
        return '<li><p><b>' + (s.t === 'rf' ? '„' + esc(s.q) + '“' : esc(s.q)) + '</b></p><p class="sol-res">' + answerText(s) + '</p>' + (s.t === 'text' ? '<p>' + esc(s.model) + '</p>' : s.t === 'rf' ? '<p>' + esc(s.ex) + '</p>' : (s.ex || '')) + '</li>';
      }).join('') + '</ol>';
    });
    b._wu = function () { return { task: task, si: si, locked: locked, got: got, max: max }; };
    paintTask();
  }

  /* ---------- Auswahl: Originale zuerst, dann Varianten, Ungesehenes vor Gesehenem ---------- */
  function pickTasks(list, n) {
    var score = function (c) { var s = st.seen[c.id] || 0; return s * 10 + (c.wu ? 0 : 1) + Math.random(); };
    var sorted = list.slice().sort(function (a, b) { return score(a) - score(b); }), out = [], groups = {};
    sorted.forEach(function (c) { if (out.length < n && !groups[c.v || c.id]) { out.push(c); groups[c.v || c.id] = 1; } });
    sorted.forEach(function (c) { if (out.length < n && out.indexOf(c) < 0) out.push(c); });
    return out;
  }
  function markSeen(list) { list.forEach(function (c) { st.seen[c.id] = (st.seen[c.id] || 0) + 1; }); save(); }
  function clone(c) { return { id: c.id, wu: c.wu, kap: c.kap, top: c.top, t: c.t, intro: c.intro, steps: c.steps.map(function (s) { var o = {}; for (var k in s) if (k.charAt(0) !== '_') o[k] = s[k]; return o; }) }; }

  /* =====================================================================
     4. Die vier Spiele
     ===================================================================== */
  function rfTask(n) {
    var idOf = function (t) { return hash(t[3]); };
    var list = W.TF.slice().sort(function (a, c) {
      var ra = st.tf[idOf(a)], rc = st.tf[idOf(c)];
      var sa = ra ? 10 + ra[0] - ra[1] * 2 : (a[1] ? 0 : 1), sc = rc ? 10 + rc[0] - rc[1] * 2 : (c[1] ? 0 : 1);
      return sa - sc + (Math.random() - 0.5) * 0.5;
    }).slice(0, n);
    /* mindestens eine richtige und eine falsche Aussage */
    if (!list.some(function (t) { return t[4]; })) list[n - 1] = U.pick(W.TF.filter(function (t) { return t[4] && list.indexOf(t) < 0; }));
    if (!list.some(function (t) { return !t[4]; })) list[n - 1] = U.pick(W.TF.filter(function (t) { return !t[4] && list.indexOf(t) < 0; }));
    list = U.shuffle(list);
    var task = { id: 'wrbeg', wu: 0, badge: false, kind: 'Richtig/falsch + Begründung', kap: list[0][0], t: 'Begründen Sie, ob die folgenden Aussagen richtig oder falsch sind.',
      intro: '<p>Sie erhalten <b>2 Punkte</b> für jede korrekte Begründung. Bei richtigen Aussagen ist keine Begründung nötig.</p>',
      top: [], steps: list.map(function (t) { return { t: 'rf', p: 2, q: t[3], v: t[4], ex: t[5], kurz: t[7], wr: t[6], wu: t[1], tid: idOf(t), top: t[2] }; }) };
    task.top = list.map(function (t) { return t[2]; }).filter(function (k, i, a) { return D.T[k] && a.indexOf(k) === i; });
    return task;
  }
  function tfMark(s, ok) { if (!s.tid) return; var r = st.tf[s.tid] || [0, 0]; r[ok ? 0 : 1]++; st.tf[s.tid] = r; save(); }
  function erkList(n) {
    return W.ERK.map(function (e) { return { e: e, id: 'erk' + hash(e[3]) }; }).sort(function (a, c) {
      var ra = st.erk[a.id], rc = st.erk[c.id];
      var sa = ra ? 10 + ra[0] * 2 - ra[1] : (a.e[1] ? 0 : 1), sc = rc ? 10 + rc[0] * 2 - rc[1] : (c.e[1] ? 0 : 1);
      return sa - sc + Math.random() * 0.8;
    }).slice(0, n);
  }
  function erkTask(it) {
    var e = it.e;
    return { id: it.id, wu: e[1], kind: 'Erklären Sie …', kap: e[0], top: [e[2]].filter(function (k) { return D.T[k]; }), t: 'Erklären Sie …', intro: '',
      steps: [{ t: 'text', id: it.id, q: e[3], kp: e[4], model: e[5], p: e[4].length }] };
  }
  function caseTask(c) { var t = clone(c); t.kind = 'Mini-Case-Studies'; return t; }
  function calcTask(c) {
    var orig = !st.seen[c.id], t = c.gen(orig);
    return { id: c.id, wu: orig ? 1 : 0, kind: 'Rechenaufgaben', kap: c.kap, top: c.top, t: c.t + (orig ? '' : ' (neue Zahlen)'), intro: t.intro, steps: t.steps };
  }

  reg({ id: 'wrbeg', cat: 'wrap', name: 'Richtig oder falsch + Begründung', short: 'Theorie wie in der Klausur', c: ['#fca5a5', '#b91c1c'], par: 120,
    how: 'Wie in der Klausur: Ist die Aussage richtig oder falsch? Bei falschen Aussagen wählst du danach die richtige Begründung – nur dafür gibt es die 2 Punkte. Richtige Aussagen brauchen keine Begründung. Der „?“-Knopf erklärt das Thema.',
    make: function (b, x) {
      runTasks(b, x, [rfTask([4, 6, 8][x.level - 1])], { label: 'Aufgabe 1', onStep: tfMark });
    } });

  reg({ id: 'wrerkl', cat: 'wrap', name: 'Erklären Sie …', short: 'Wissen in eigenen Worten', c: ['#fde68a', '#b45309'], par: 240,
    how: 'Schreib deine Antwort in Stichpunkten auf (oder überleg sie dir), dann „Musterlösung zeigen“. Stichpunkte, die in deinem Text vorkommen, sind schon abgehakt – korrigiere ehrlich und hol dir die Punkte. Der „?“-Knopf erklärt das Thema ohne Vorwissen.',
    make: function (b, x) {
      runTasks(b, x, erkList([1, 2, 3][x.level - 1]).map(erkTask), { label: 'Aufgabe' });
    } });

  reg({ id: 'wrfall', cat: 'wrap', name: 'Mini-Case-Studies', short: 'Wissen auf Fälle anwenden', c: ['#a5b4fc', '#4338ca'], par: 180,
    how: 'Kurze Fälle wie in der Klausur, in Teilaufgaben a), b), c) … Zuerst kommen die Originalaufgaben aus dem Wrap-Up, danach ähnliche Fälle. Nach jeder Teilaufgabe siehst du die Lösung mit Erklärung.',
    make: function (b, x) {
      var list = pickTasks(W.CASES, [2, 3, 4][x.level - 1]);
      markSeen(list);
      runTasks(b, x, list.map(caseTask), { label: 'Fall' });
    } });

  reg({ id: 'wrrech', cat: 'wrap', name: 'Rechenaufgaben', short: 'Übungsaufgaben aus der Vorlesung', c: ['#6ee7b7', '#047857'], par: 300,
    how: 'Die Rechenaufgaben aus dem Wrap-Up: beim ersten Mal mit den Originalzahlen, danach mit neuen Zahlen. Rechne mit dem Taschenrechner unten (wie in der Klausur erlaubt). Pro Feld hast du zwei Versuche.',
    make: function (b, x) {
      var list = pickTasks(W.CALC, [1, 2, 2][x.level - 1]), tasks = list.map(calcTask);
      markSeen(list);
      runTasks(b, x, tasks, { label: 'Rechenaufgabe', calc: true });
    } });

  /* Komplette Probeklausur: 70 Minuten, genau 70 Punkte (1 Punkt ≈ 1 Minute), Aufgabenmix wie im Wrap-Up */
  function buildExam(total) {
    var ptsOf = function (steps) { return steps.reduce(function (a, s) { return a + (s.p || 1); }, 0); };
    var calcPts = {}; W.CALC.forEach(function (c) { calcPts[c.id] = ptsOf(c.gen(false).steps); });
    for (var tries = 0; tries < 3000; tries++) {
      var nCalc = U.pick([3, 3, 4]), nCase = U.pick([3, 3, 4]), nErk = U.pick([1, 2, 2]);
      var calcs = pickTasks(W.CALC, nCalc), cases = pickTasks(W.CASES, nCase), erks = erkList(nErk);
      if (calcs.filter(function (c) { return c.id === 'regeln' || c.id === 'bilanz'; }).length === 0 && Math.random() < 0.7) continue;
      var sum = calcs.reduce(function (a, c) { return a + calcPts[c.id]; }, 0) + cases.reduce(function (a, c) { return a + ptsOf(c.steps); }, 0) + erks.reduce(function (a, it) { return a + it.e[4].length; }, 0);
      var rest = total - sum;
      if (rest % 2 || rest < 8 || rest > 16) continue;
      return { rf: rest / 2, calcs: calcs, cases: cases, erks: erks };
    }
    return null;
  }
  reg({ id: 'wrprobe', cat: 'wrap', name: 'Probeklausur 70 Minuten', short: '70 Punkte, neu zusammengestellt', c: ['#c4b5fd', '#6d28d9'], par: 4200, noReroll: false,
    how: 'Eine komplette Probeklausur wie der BWL-Teil der echten Klausur: 70 Minuten, 70 Punkte (1 Punkt ≈ 1 Minute). Aufgabe 1 ist richtig/falsch mit Begründung, danach Mini-Cases, „Erklären Sie …“ und Rechenaufgaben. Die Uhr läuft rückwärts; am Ende gibt es eine Auswertung nach Aufgabentyp. Jede Probeklausur wird neu zusammengestellt.',
    make: function (b, x) {
      var E = buildExam(70);
      if (!E) { b.innerHTML = '<p class="note">Die Probeklausur konnte nicht zusammengestellt werden. Tippe auf „Neu mischen“.</p>'; return; }
      var tasks = [rfTask(E.rf)].concat(U.shuffle(E.cases.map(caseTask).concat(E.erks.map(erkTask))), E.calcs.map(calcTask));
      markSeen(E.cases.concat(E.calcs));
      runTasks(b, x, tasks, { label: 'Aufgabe', calc: true, exam: { min: 70 }, onStep: tfMark });
    } });

  /* =====================================================================
     5. Menü: Klausur-Infos und Filter
     ===================================================================== */
  function infoHtml() {
    var K = W.KLAUSUR;
    return '<div class="wu-info"><div class="wu-ihead"><span class="wu-date">' + U.icon('i-cap') + '<b>Klausur: ' + esc(K.datum) + '</b></span></div>' +
      '<ul class="wu-facts">' + K.infos.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<details class="hlp-more"><summary>Die vier Fragetypen</summary><dl class="xi-parts">' + K.typen.map(function (t) { return '<div><dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd></div>'; }).join('') + '</dl></details>' +
      '<details class="hlp-more"><summary>Diese Formeln bekommst du in der Klausur</summary><dl class="xi-parts">' + K.formeln.map(function (t) { return '<div><dt>' + esc(t[0]) + '</dt><dd class="num">' + esc(t[1]) + '</dd></div>'; }).join('') + '</dl><p class="note">Alle anderen Formeln (z. B. Akkordlohn, Deckungsbeitrag, Kennzahlen) musst du selbst können.</p></details>' +
      '<details class="hlp-more"><summary>Kommt nicht dran</summary><ul>' + K.raus.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></details>' +
      '<button type="button" class="dtog" role="switch" aria-checked="' + (st.excl ? 'true' : 'false') + '" data-wuexcl><span class="dot" aria-hidden="true"></span>Nicht klausurrelevante Themen überall ausblenden</button>' +
      '<p class="dprog">' + (st.excl ? 'Ausgeblendet: <b>' + EXCLUDED + '</b> Fragen, Begriffe und Aufgaben zu diesen Themen.' : 'Alle Themen werden abgefragt, auch die ausgeschlossenen.') + '</p></div>';
  }
  function renderInfo() { var h = document.getElementById('wrapInfo'); if (h) h.innerHTML = infoHtml(); var g = document.getElementById('wrapGallery'); if (g && !g.firstChild) { /* game.js füllt */ } }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-wuexcl]'); if (!t) return;
    st.excl = !st.excl; save(); t.setAttribute('aria-checked', st.excl ? 'true' : 'false');
    var p = t.nextElementSibling; if (p) p.textContent = 'Wird übernommen …';
    setTimeout(function () { location.reload(); }, 250);
  });
  RR.onMenu = RR.onMenu || [];
  RR.onMenu.push(renderInfo);
  W.state = st; W.excluded = function () { return EXCLUDED; };
})();
