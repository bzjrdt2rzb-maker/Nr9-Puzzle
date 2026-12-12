/* Rätsel-Rallye – BWL-Klausurtraining.
   Lernspiele zur Vorlesung „Einführung in die BWL“ (DHBW Mannheim, WiSe 2026).
   Jedes Spiel meldet sich wie die Minispiele über RR.register() an, aber mit set: 'bwl'.
   Schwerpunkte laut Dozent: Entscheidungsregeln bei Ungewissheit („muss können“) und
   Bilanz aus einem Fließtext aufstellen – diese Spiele haben weight > 1 und kommen öfter dran.
   Regeln unter Risiko kommen in der Klausur nicht dran und werden deshalb nicht abgefragt.
   ctx.miss(merksatz) zählt einen Fehler (kostet Punkte) und sammelt den Merksatz für die Wiederholungsliste. */
(function () {
  'use strict';
  var RR = window.RR, U = RR.U, $ = U.$, $$ = U.$$, esc = U.esc;
  function reg(g) { g.set = 'bwl'; RR.register(g); }

  /* ---------- Zahlen ---------- */
  function fmt(n, d) { return Number(n).toLocaleString('de-DE', { maximumFractionDigits: d == null ? 2 : d }); }
  function eur(n) { return fmt(n) + ' €'; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function min(a) { return Math.min.apply(null, a); }
  function max(a) { return Math.max.apply(null, a); }
  /* „1.600.000“, „116,5“, „-19,8 €“, „20 %“ → Zahl */
  function parseNum(s) {
    s = String(s || '').replace(/[\s€%]/g, '').replace(/[−–]/g, '-');
    if (!s) return NaN;
    if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    return s === '' || s === '-' ? NaN : Number(s);
  }
  function near(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 0.01 : tol); }

  /* ---------- Ziehen & Ablegen (Maus, Touch) oder Antippen + Ziel antippen (auch per Tastatur) ---------- */
  function dnd(root, x, onDrop) {
    var sel = null, drag = null, swallow = false;
    function pick(chip) {
      if (sel) sel.classList.remove('sel');
      sel = chip && chip !== sel ? chip : null;
      if (sel) sel.classList.add('sel');
      root.classList.toggle('picking', !!sel);
    }
    function drop(chip, zone) {
      pick(null);
      if (!chip || !zone || chip.disabled) return;
      onDrop(chip, zone);
    }
    root.addEventListener('click', function (e) {
      if (swallow || x.isDone()) return;
      var chip = e.target.closest('.chip');
      if (chip && root.contains(chip) && !chip.disabled) { x.sfx.tap(); pick(chip); return; }
      var zone = e.target.closest('[data-zone]');
      if (zone && sel) drop(sel, zone);
    });
    root.addEventListener('keydown', function (e) {
      var zone = e.target.closest('[data-zone]');
      if (zone && (e.key === 'Enter' || e.key === ' ') && e.target === zone) { e.preventDefault(); if (sel) drop(sel, zone); }
      if (e.key === 'Escape') pick(null);
    });
    root.addEventListener('pointerdown', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip || chip.disabled || e.button > 0 || x.isDone()) return;
      drag = { chip: chip, x0: e.clientX, y0: e.clientY, on: false, ghost: null, over: null };
    });
    x.on(window, 'pointermove', function (e) {
      if (!drag) return;
      if (!drag.on) {
        if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) < 8) return;
        drag.on = true; pick(drag.chip);
        var r = drag.chip.getBoundingClientRect(), g = drag.chip.cloneNode(true);
        g.className = 'chip ghost'; g.style.width = r.width + 'px';
        drag.dx = e.clientX - r.left; drag.dy = e.clientY - r.top;
        document.body.appendChild(g); drag.ghost = g; drag.chip.classList.add('dragging');
      }
      e.preventDefault();
      drag.py = e.clientY;
      if (!drag.auto) drag.auto = x.interval(function () {
        if (!drag || drag.py == null) return;
        var edge = 90, h = window.innerHeight;
        if (drag.py < edge) window.scrollBy(0, -Math.ceil((edge - drag.py) / 6));
        else if (drag.py > h - edge) window.scrollBy(0, Math.ceil((drag.py - (h - edge)) / 6));
      }, 16);
      drag.ghost.style.transform = 'translate(' + (e.clientX - drag.dx) + 'px,' + (e.clientY - drag.dy) + 'px) rotate(-2deg)';
      var el = document.elementFromPoint(e.clientX, e.clientY), z = el && el.closest('[data-zone]');
      if (z && !root.contains(z)) z = null;
      if (z !== drag.over) { if (drag.over) drag.over.classList.remove('over'); drag.over = z; if (z) z.classList.add('over'); }
    }, { passive: false });
    function end(e) {
      if (!drag) return;
      var d = drag; drag = null;
      if (d.auto) clearInterval(d.auto);
      if (!d.on) return;
      d.ghost.remove(); d.chip.classList.remove('dragging');
      if (d.over) d.over.classList.remove('over');
      swallow = true; setTimeout(function () { swallow = false; }, 0);
      if (e.type === 'pointerup' && d.over) drop(d.chip, d.over); else pick(null);
    }
    x.on(window, 'pointerup', end);
    x.on(window, 'pointercancel', end);
    return { clear: function () { pick(null); } };
  }
  function zoneAttrs(id, label) { return ' data-zone="' + id + '" role="button" tabindex="0" aria-label="' + esc(label) + '"'; }
  /* Bausteine für „Lösung zeigen“ (Strings sind schon escaped) */
  function tbl(head, rows) {
    return '<div class="sol-scroll"><table class="sol-t"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function merke(t) { return '<p class="sol-merke"><b>Merke:</b> ' + esc(t) + '</p>'; }
  function wrong(x, el, note, msg) {
    x.sfx.err(); if (el) x.shake(el);
    x.miss(note); x.status(msg || note, 'bad');
  }

  /* =====================================================================
     Erklärungen: Formeln (Was ist das? Bestandteile, Beispiel) und
     Erklärkarte, die nach jeder Antwort erscheint – egal ob richtig oder falsch.
     ===================================================================== */
  var FX = {
    hurwicz: { n: 'Hurwicz-Regel', f: 'Hu = min · (1 − λ) + max · λ',
      was: 'Entscheidungsregel bei Ungewissheit, die zwischen Pessimismus und Optimismus abwägt: Jede Alternative bekommt einen gewichteten Mix aus ihrem schlechtesten und ihrem besten Ergebnis. Gewählt wird der höchste Hu-Wert.',
      teile: [['Hu', 'Hurwicz-Wert (Entscheidungswert) einer Alternative'], ['min', 'Zeilenminimum: schlechtestes Ergebnis der Alternative'], ['max', 'Zeilenmaximum: bestes Ergebnis der Alternative'], ['λ', 'Optimismusparameter zwischen 0 und 1: Gewicht des besten Falls'], ['1 − λ', 'Gewicht des schlechtesten Falls (Pessimismus)']],
      bsp: 'A1 hat die Ergebnisse 20, 80 und 50, λ = 0,6 → Hu = 20 · 0,4 + 80 · 0,6 = 8 + 48 = 56. Mit λ = 0 wäre es Minimax, mit λ = 1 Maximax.' },
    laplace: { n: 'Laplace-Regel', f: 'Laplace-Wert = Zeilensumme ÷ Anzahl Zustände',
      was: 'Regel des unzureichenden Grundes: Weil man nichts über die Wahrscheinlichkeiten weiß, gelten alle Umweltzustände als gleich wahrscheinlich. Man bildet je Alternative den Durchschnitt und wählt den höchsten.',
      teile: [['Zeilensumme', 'alle Ergebnisse einer Alternative addiert'], ['Anzahl Zustände', 'wie viele Umweltzustände (Spalten) es gibt']],
      bsp: 'A1: 30, 90, 60 → (30 + 90 + 60) ÷ 3 = 60. Hat A2 den Durchschnitt 55, wird A1 gewählt.' },
    minimax: { n: 'Minimax-Regel', f: 'wähle das größte Zeilenminimum',
      was: 'Regel des Pessimisten (Wald-Regel): Man rechnet bei jeder Alternative mit dem schlimmsten Fall und wählt die Alternative, deren schlechtestes Ergebnis am besten ist.',
      teile: [['Zeilenminimum', 'schlechtestes Ergebnis einer Alternative'], ['größtes', 'von allen Zeilenminima das höchste wählen']],
      bsp: 'A1: 20 / 80 / 50 → min 20. A2: 40 / 60 / 45 → min 40. Minimax wählt A2.' },
    maximax: { n: 'Maximax-Regel', f: 'wähle das größte Zeilenmaximum',
      was: 'Regel des Optimisten: Man rechnet bei jeder Alternative mit dem besten Fall und wählt die Alternative mit dem höchsten Maximum.',
      teile: [['Zeilenmaximum', 'bestes Ergebnis einer Alternative'], ['größtes', 'von allen Zeilenmaxima das höchste wählen']],
      bsp: 'A1: 20 / 80 / 50 → max 80. A2: 40 / 60 / 45 → max 60. Maximax wählt A1.' },
    kosten: { n: 'Kostenfunktion', f: 'K = K_f + K_v(m)',
      was: 'Zerlegt die Gesamtkosten in einen festen Teil, der immer anfällt, und einen Teil, der mit der Produktionsmenge wächst.',
      teile: [['K', 'Gesamtkosten'], ['K_f', 'Fixkosten: fallen auch bei Menge 0 an (z. B. Miete)'], ['K_v(m)', 'variable Kosten, abhängig von der Menge (linear: k_v · m)'], ['m', 'Ausbringungsmenge in Stück']],
      bsp: 'Miete 10.000 €, Material 5 € je Stück, 2.000 Stück → K = 10.000 + 5 · 2.000 = 20.000 €.' },
    stueck: { n: 'Stückkosten', f: 'k = K ÷ m = K_f ÷ m + k_v',
      was: 'Durchschnittliche Kosten pro Stück. Weil sich die Fixkosten auf mehr Stück verteilen, sinken die Stückkosten mit steigender Menge (Fixkostendegression).',
      teile: [['k', 'Stückkosten (Kosten je Stück)'], ['K', 'Gesamtkosten'], ['m', 'Menge'], ['K_f ÷ m', 'fixe Stückkosten'], ['k_v', 'variable Stückkosten']],
      bsp: 'K_f = 50.000 €, m = 5.000 Stück, k_v = 8 € → k = 10 + 8 = 18 € je Stück.' },
    db: { n: 'Stückdeckungsbeitrag', f: 'db = p − k_v',
      was: 'Betrag, den jedes verkaufte Stück zur Deckung der Fixkosten beiträgt. Sind die Fixkosten gedeckt, ist alles Weitere Gewinn.',
      teile: [['db', 'Deckungsbeitrag je Stück'], ['p', 'Verkaufspreis je Stück'], ['k_v', 'variable Stückkosten']],
      bsp: 'Preis 50 €, variable Kosten 30 € → db = 20 € je Stück.' },
    gewinn: { n: 'Gewinn', f: 'G = DB − K_f = (p − k_v) · m − K_f',
      was: 'Was übrig bleibt, wenn der gesamte Deckungsbeitrag die Fixkosten übersteigt.',
      teile: [['G', 'Gewinn'], ['DB', 'gesamter Deckungsbeitrag = db · m'], ['p', 'Preis je Stück'], ['k_v', 'variable Stückkosten'], ['m', 'verkaufte Menge'], ['K_f', 'Fixkosten']],
      bsp: '(50 − 30) · 3.000 − 40.000 = 60.000 − 40.000 = 20.000 € Gewinn.' },
    breakeven: { n: 'Gewinnschwelle (Break-even)', f: 'm = K_f ÷ (p − k_v)',
      was: 'Die Menge, bei der der Gewinn genau null ist: Die Deckungsbeiträge decken gerade die Fixkosten. Jedes weitere Stück bringt Gewinn.',
      teile: [['m', 'Break-even-Menge'], ['K_f', 'Fixkosten'], ['p − k_v', 'Stückdeckungsbeitrag db']],
      bsp: 'K_f = 40.000 €, db = 20 € → m = 40.000 ÷ 20 = 2.000 Stück.' },
    abzins: { n: 'Abzinsen (Barwert)', f: 'Barwert = Zahlung · 1 ÷ (1 + i)^t',
      was: 'Rechnet eine Zahlung aus der Zukunft auf ihren heutigen Wert (t₀) zurück. Geld heute ist mehr wert, weil man es anlegen könnte.',
      teile: [['1 ÷ (1 + i)^t', 'Abzinsungsfaktor (bei 10 %: t1 0,909 · t2 0,826 · t3 0,751)'], ['i', 'Kalkulationszins, z. B. 10 % = 0,1'], ['t', 'Anzahl Jahre bis zur Zahlung']],
      bsp: '1.000 € in 2 Jahren bei 10 % → 1.000 · 0,826 = 826 € heute.' },
    aufzins: { n: 'Aufzinsen (Endwert)', f: 'Endwert = Betrag · (1 + i)^t',
      was: 'Rechnet einen heutigen Betrag mit Zins und Zinseszins auf einen späteren Zeitpunkt hoch.',
      teile: [['(1 + i)^t', 'Aufzinsungsfaktor'], ['i', 'Zinssatz'], ['t', 'Laufzeit in Jahren']],
      bsp: '1.000 € für 2 Jahre zu 10 % → 1.000 · 1,1² = 1.210 €.' },
    kapitalwert: { n: 'Kapitalwertmethode', f: 'K₀ = Σ (E_t − A_t) · 1 ÷ (1 + i)^t',
      was: 'Dynamische Investitionsrechnung: Alle Ein- und Auszahlungen einer Investition werden auf heute abgezinst und addiert. K₀ > 0 heißt: Die Investition verdient mehr als den Kalkulationszins und lohnt sich.',
      teile: [['K₀', 'Kapitalwert zum Zeitpunkt t₀ (heute)'], ['E_t − A_t', 'Einzahlungsüberschuss im Jahr t (in t₀ meist die Anschaffung, negativ)'], ['1 ÷ (1 + i)^t', 'Abzinsungsfaktor'], ['Σ', 'Summe über alle Jahre']],
      bsp: '−1.000 heute, +600 in t1, +600 in t2, i = 10 % → −1.000 + 600 · 0,909 + 600 · 0,826 = +41 € → vorteilhaft.' },
    rente: { n: 'Ewige Rente (Unternehmenswert)', f: 'UW = (E − A) ÷ i',
      was: 'Barwert eines Überschusses, der jedes Jahr gleich hoch und unendlich lange fließt. So wird im Shareholder-Value-Ansatz der Wert des Unternehmens aus Sicht der Eigentümer geschätzt.',
      teile: [['UW', 'Unternehmenswert (Wert des Eigenkapitals)'], ['E − A', 'jährlicher Überschuss (Einzahlungen − Auszahlungen) bzw. Ausschüttung'], ['i', 'Kalkulationszins (geforderte Mindestrendite)']],
      bsp: '100.000 € pro Jahr bei i = 8 % → UW = 100.000 ÷ 0,08 = 1.250.000 €.' },
    indiff: { n: 'Indifferenzbedingung', f: 'EK · i = E − A',
      was: 'Der Eigentümer ist gleichgültig (indifferent) zwischen seinem Unternehmen und einer Anlage zum Kalkulationszins, wenn die Verzinsung seines Kapitals genau dem Überschuss entspricht. Umgestellt ergibt sich der Unternehmenswert EK = (E − A) ÷ i.',
      teile: [['EK', 'Eigenkapital bzw. Unternehmenswert'], ['i', 'Kalkulationszins (Rendite der Alternativanlage)'], ['E − A', 'jährlicher Überschuss']],
      bsp: 'E − A = 80.000 €, i = 8 % → EK = 1.000.000 €, denn 1.000.000 · 0,08 = 80.000.' },
    eva: { n: 'Economic Value Added (EVA)', f: 'EVA = (E − A) − K · i',
      was: 'Übergewinn: das operative Ergebnis minus der Kosten für das eingesetzte Kapital. EVA > 0 heißt, das Unternehmen verdient mehr, als die Kapitalgeber mindestens verlangen – es schafft Wert.',
      teile: [['E', 'Erlöse'], ['A', 'operativer Aufwand'], ['E − A', 'operatives Ergebnis'], ['K', 'betriebsnotwendiges (gebundenes) Kapital'], ['i', 'Kapitalkostensatz'], ['K · i', 'Kapitalkosten in €']],
      bsp: 'E − A = 3.000 €, K = 20.000 €, i = 10 % → EVA = 3.000 − 2.000 = 1.000 €.' },
    roi: { n: 'ROI (Du-Pont-Schema)', f: 'ROI = G ÷ GK = (G ÷ U) · (U ÷ GK)',
      was: 'Return on Investment: Wie viel Gewinn bringt das eingesetzte Gesamtkapital? Das Du-Pont-Schema zerlegt ihn in Umsatzrentabilität und Kapitalumschlag.',
      teile: [['G', 'Gewinn'], ['U', 'Umsatz'], ['GK', 'Gesamtkapital'], ['G ÷ U', 'Umsatzrentabilität: Gewinn je Euro Umsatz'], ['U ÷ GK', 'Kapitalumschlag: wie oft das Kapital über den Umsatz zurückfließt']],
      bsp: 'Umsatzrentabilität 5 % · Kapitalumschlag 2 = ROI 10 %.' },
    bilanz: { n: 'Bilanzgleichung', f: 'Eigenkapital = Summe Aktiva − Fremdkapital',
      was: 'Aktiva (Mittelverwendung: das Vermögen) und Passiva (Mittelherkunft: das Kapital) sind immer gleich groß. Das Eigenkapital ist die Restgröße.',
      teile: [['Summe Aktiva', 'Anlagevermögen + Umlaufvermögen'], ['Fremdkapital', 'Schulden: Verbindlichkeiten und Rückstellungen'], ['Eigenkapital', 'Kapital der Eigentümer']],
      bsp: 'Aktiva 500.000 €, Fremdkapital 300.000 € → Eigenkapital 200.000 €.' },
    geldverm: { n: 'Geldvermögen', f: 'Geldvermögen = Zahlungsmittel + Forderungen − Verbindlichkeiten',
      was: 'Der Netto-Geldbestand: was das Unternehmen an Geld hat und noch bekommt, minus was es selbst noch zahlen muss.',
      teile: [['Zahlungsmittel', 'Kasse und Bankguthaben'], ['Forderungen', 'Geld, das Kunden noch zahlen müssen'], ['Verbindlichkeiten', 'Geld, das man selbst noch zahlen muss']],
      bsp: '10.000 + 25.000 − 15.000 = 20.000 € Geldvermögen.' },
    akkord: { n: 'Akkordlohn', f: 'AR = ML + AZ · GS = AR ÷ NL · SV = GS · Istleistung (mind. ML)',
      was: 'Leistungslohn: Bezahlt wird nach der produzierten Menge. Wer schneller als normal arbeitet, verdient mehr; der Mindestlohn ist garantiert.',
      teile: [['ML', 'Mindestlohn je Stunde (garantiert)'], ['AZ', 'Akkordzuschlag, meist 10–25 % auf den ML'], ['AR', 'Akkordrichtsatz = ML + AZ: Stundenlohn bei Normalleistung'], ['NL', 'Normalleistung: Stück pro Stunde bei normalem Tempo'], ['GS', 'Geldsatz: Lohn je Stück'], ['SV', 'Stundenverdienst']],
      bsp: 'ML 15 €, AZ 20 % → AR 18 €. NL 3 Stück/h → GS 6 €. Istleistung 4 Stück/h → SV 24 €/h.' },
    ust: { n: 'Umsatzsteuer-Zahllast', f: 'Zahllast = vereinnahmte USt − Vorsteuer',
      was: 'Das Unternehmen kassiert Umsatzsteuer von seinen Kunden und zahlt selbst Vorsteuer an seine Lieferanten. Ans Finanzamt geht nur die Differenz; die Steuer trägt am Ende der Endverbraucher.',
      teile: [['vereinnahmte USt', '19 % (ermäßigt 7 %) auf die eigenen Verkäufe'], ['Vorsteuer', 'Umsatzsteuer auf die eigenen Einkäufe'], ['Zahllast', 'Betrag, der ans Finanzamt überwiesen wird']],
      bsp: 'Verkäufe 10.000 € netto → 1.900 € USt. Einkäufe 4.000 € → 760 € Vorsteuer. Zahllast 1.140 €.' },
    risiko: { n: 'Risikobewertung', f: 'Schadenserwartung = w · SH',
      was: 'Bewertet ein Risiko als durchschnittlich zu erwartenden Schaden. So lassen sich Risiken vergleichen und nach Wichtigkeit ordnen.',
      teile: [['w', 'Eintrittswahrscheinlichkeit'], ['SH', 'Schadenshöhe, falls das Risiko eintritt']],
      bsp: 'Brand mit 2 % Wahrscheinlichkeit und 500.000 € Schaden → 10.000 € Erwartungsschaden.' },
    betrieb: { n: 'Betriebsergebnis', f: 'Betriebsergebnis = Erlöse − Kosten',
      was: 'Ergebnis nur aus dem eigentlichen Betriebszweck (Kosten- und Leistungsrechnung). Neutrale Erträge und Aufwendungen bleiben draußen, kalkulatorische Kosten (Zusatzkosten) kommen hinzu.',
      teile: [['Erlöse', 'betriebliche Leistungen, z. B. Umsatz aus dem Kerngeschäft'], ['Kosten', 'bewerteter Güterverzehr für die Leistungserstellung, inkl. kalkulatorischer Kosten']],
      bsp: 'Erträge 3.000 − Aufwand 2.000 = 1.000 Gesamtergebnis; − 100 neutrales Ergebnis − 600 Zusatzkosten = 300 Betriebsergebnis.' },
    gesamt: { n: 'Gesamtergebnis', f: 'Gesamtergebnis = Erträge − Aufwendungen',
      was: 'Ergebnis der Finanzbuchhaltung (GuV). Es enthält alles, auch neutrale Posten wie Spekulationsgewinne oder Brandschäden.',
      teile: [['Erträge', 'gesamter Wertzuwachs einer Periode'], ['Aufwendungen', 'gesamter Werteverzehr einer Periode']],
      bsp: 'Erträge 800.000 €, Aufwendungen 720.000 € → Gesamtergebnis 80.000 €.' },
    c2c: { n: 'Cash-to-Cash-Periode', f: 'Cash-to-Cash = Lagerdauer + Kundenziel − Lieferantenziel',
      was: 'Die Zeit, in der das Unternehmen in Vorleistung geht: von der Zahlung an den Lieferanten bis zum Geldeingang vom Kunden. Diese Lücke muss finanziert werden, deshalb soll sie möglichst gering sein.',
      teile: [['Lagerdauer', 'Tage, die Material und Ware in Lager und Produktion liegen'], ['Kundenziel', 'Tage, die Kunden bis zur Zahlung Zeit haben'], ['Lieferantenziel', 'Tage, die man selbst bis zur Zahlung an Lieferanten Zeit hat']],
      bsp: '30 Tage Lager + 30 Tage Kundenziel − 14 Tage Lieferantenziel = 46 Tage.' },
    bestell: { n: 'Optimale Bestellmenge (Andler)', f: 'm_opt = √(2 · B · K_f ÷ (p · q))',
      was: 'Die Bestellmenge, bei der die Summe aus Bestellkosten (viele kleine Bestellungen sind teuer) und Lagerkosten (große Bestellungen binden Kapital) am niedrigsten ist.',
      teile: [['m_opt', 'optimale Menge je Bestellung'], ['B', 'Jahresbedarf in Mengeneinheiten'], ['K_f', 'bestellfixe Kosten je Bestellung'], ['p', 'Einstandspreis je Mengeneinheit'], ['q', 'Lager- und Zinskostensatz, z. B. 20 % = 0,2']],
      bsp: 'B = 2.000, K_f = 50 €, p = 10 €, q = 0,2 → √(200.000 ÷ 2) = √100.000 ≈ 316 Stück je Bestellung.' }
  };
  var FX_OF = {
    'Hurwicz-Regel': 'hurwicz', 'Hurwicz-Wert einer Zeile': 'hurwicz', 'Laplace-Regel': 'laplace', 'Laplace-Wert einer Zeile': 'laplace',
    'Kostenfunktion': 'kosten', 'Stückkosten': 'stueck', 'Stückdeckungsbeitrag': 'db', 'Deckungsbeitrag': 'db', 'Gewinn': 'gewinn', 'Gewinnschwelle': 'breakeven',
    'Abzinsen': 'abzins', 'Aufzinsen': 'aufzins', 'Kapitalwert': 'kapitalwert', 'Ewige Rente': 'rente', 'Shareholder Value (ewige Rente)': 'rente', 'Indifferenzbedingung': 'indiff',
    'Economic Value Added': 'eva', 'ROI (Du-Pont)': 'roi', 'Bilanz (Aktiva = Passiva)': 'bilanz', 'Geldvermögen': 'geldverm', 'Akkordlohn: Geldsatz je Stück': 'akkord', 'Akkordlohn': 'akkord',
    'Umsatzsteuer': 'ust', 'Umsatzsteuer-Zahllast': 'ust', 'Risikobewertung': 'risiko', 'Betriebsergebnis': 'betrieb', 'Gesamtergebnis': 'gesamt',
    'Cash-to-Cash-Periode': 'c2c', 'Optimale Bestellmenge': 'bestell'
  };
  /* Formel erklären. o.noFormula: Formel und Beispiel weglassen (Tipp nach falscher Antwort) */
  function fxHtml(key, o) {
    var F = FX[FX_OF[key] || key]; o = o || {};
    if (!F) return '';
    return '<p class="xi-t"><b>' + esc(F.n) + '</b>: ' + esc(F.was) + '</p>' +
      (o.noFormula ? '' : '<p class="xi-f">' + esc(F.f) + '</p>') +
      '<dl class="xi-parts">' + F.teile.map(function (t) { return '<div><dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (o.noFormula ? '' : '<p class="xi-bsp"><b>Beispiel:</b> ' + esc(F.bsp) + '</p>');
  }
  /* Erklärkarte im Spielfeld zeigen; after = Selektor, hinter dem sie stehen soll */
  function info(b, html, tone, after, scroll) {
    var el = $('.xinfo', b);
    if (!el) {
      el = document.createElement('div'); el.setAttribute('aria-live', 'polite');
      var ref = after && $(after, b);
      if (ref && ref.parentNode) ref.parentNode.insertBefore(el, ref.nextSibling);
      else { var hb = $('.bw', b) || b, tr = $('.tr', hb); if (tr && tr.parentNode === hb) hb.insertBefore(el, tr); else hb.appendChild(el); }
    }
    el.className = 'xinfo' + (tone ? ' ' + tone : '');
    el.innerHTML = '<span class="xi-h">' + U.icon('i-bulb') + 'Erklärung</span>' + html;
    if (scroll) {
      var r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.6) window.scrollBy({ top: r.top - window.innerHeight * 0.4, behavior: document.querySelector('html.reduce, body.reduce') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth' });
    }
    return el;
  }
  function nextBtn(last) { return '<div class="row"><button type="button" class="btn primary small" data-next>' + U.icon('i-next') + '<span>' + (last ? 'Fertig' : 'Weiter') + '</span></button></div>'; }
  function qBtn() { return '<button type="button" class="qhelp" data-help aria-label="Ausführlich erklären" title="Ausführlich erklären">?</button>'; }
  function helpOpen(o) { if (RR.help) RR.help.open(o); }
  function bsp(t) { return t ? '<p class="xi-bsp"><b>Beispiel:</b> ' + esc(t) + '</p>' : ''; }

  /* =====================================================================
     Aufklappbarer Taschenrechner für die Rechenaufgaben
     ===================================================================== */
  /* Sicherer Rechenausdruck-Parser (kein eval): + − × ÷ ^ √ % ( ) und Dezimalkomma */
  function evalExpr(src) {
    var s = String(src).replace(/\s+/g, '').replace(/[×*·]/g, '*').replace(/[÷:\/]/g, '/').replace(/[−–]/g, '-').replace(/√/g, 'r'), i = 0;
    function peek() { return s.charAt(i); }
    function num() {
      var m = /^\d+(?:[.,]\d*)?|^[.,]\d+/.exec(s.slice(i));
      if (!m) throw new Error('Zahl erwartet');
      i += m[0].length; return Number(m[0].replace(',', '.'));
    }
    function primary() {
      if (peek() === '(') { i++; var v = expr(); if (peek() === ')') i++; return v; }
      return num();
    }
    function unary() {
      if (peek() === '-') { i++; return -unary(); }
      if (peek() === '+') { i++; return unary(); }
      if (peek() === 'r') { i++; var r = unary(); if (r < 0) throw new Error('√ einer negativen Zahl'); return Math.sqrt(r); }
      var v = primary();
      while (peek() === '%') { i++; v = v / 100; }
      return v;
    }
    function power() { var b = unary(); if (peek() === '^') { i++; return Math.pow(b, power()); } return b; }
    function term() {
      var v = power();
      while (peek() === '*' || peek() === '/' || peek() === '(' || peek() === 'r') {
        var op = peek(); if (op === '*' || op === '/') i++;
        var w = power();
        if (op === '/') { if (w === 0) throw new Error('Division durch 0'); v /= w; } else v *= w;
      }
      return v;
    }
    function expr() { var v = term(); while (peek() === '+' || peek() === '-') { var op = s.charAt(i++), w = term(); v = op === '+' ? v + w : v - w; } return v; }
    if (!s) throw new Error('leer');
    var v = expr();
    if (i < s.length) throw new Error('Unerwartetes Zeichen „' + s.charAt(i) + '“');
    if (!isFinite(v)) throw new Error('kein Ergebnis');
    return v;
  }
  function calcFmt(v) { return Number(v.toFixed(10)).toLocaleString('de-DE', { maximumFractionDigits: 6, useGrouping: false }); }
  var CALC_KEYS = [['C', 'clr'], ['(', '('], [')', ')'], ['⌫', 'del'], ['÷', '÷'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['√', '√'], ['×', '×'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['xʸ', '^'], ['−', '−'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['%', '%'], ['+', '+'],
    ['0', '0', 'w2'], [',', ','], ['=', 'eq', 'w2']];
  /* Taschenrechner unten in die Aufgabe hängen; Ergebnis lässt sich ins letzte Eingabefeld übernehmen */
  function calculator(b) {
    var host = $('.bw', b) || b, open = false;
    try { open = localStorage.getItem('rr-calc-open') === '1'; } catch (e) { /* privat */ }
    var d = document.createElement('details'); d.className = 'tr'; d.open = open;
    d.innerHTML = '<summary>' + U.icon('i-calc') + '<span>Taschenrechner</span><small>aufklappen</small></summary>' +
      '<div class="tr-body"><div class="tr-disp"><input class="tr-in num" type="text" inputmode="none" autocomplete="off" spellcheck="false" aria-label="Rechnung" placeholder="z. B. 1000 × 0,826">' +
      '<output class="tr-res num" aria-live="polite">0</output><small class="tr-hist"></small></div>' +
      '<div class="tr-keys">' + CALC_KEYS.map(function (k) {
        var cls = k[1] === 'eq' ? ' eq' : /^[0-9,]$/.test(k[1]) ? ' dig' : k[1] === 'clr' || k[1] === 'del' ? ' fn' : ' op';
        return '<button type="button" class="tr-k' + cls + (k[2] ? ' ' + k[2] : '') + '" data-k="' + k[1] + '" aria-label="' + ({ clr: 'Alles löschen', del: 'Zeichen löschen', eq: 'Ergebnis', '^': 'hoch', '√': 'Wurzel', '÷': 'geteilt', '×': 'mal', '−': 'minus' }[k[1]] || k[0]) + '">' + k[0] + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="btn ghost small tr-use" data-use>' + U.icon('i-down') + '<span>Ergebnis ins Antwortfeld</span></button></div>';
    host.appendChild(d);
    var inp = $('.tr-in', d), res = $('.tr-res', d), hist = $('.tr-hist', d), lastField = null, last = null;
    d.addEventListener('toggle', function () { $('summary small', d).textContent = d.open ? 'zuklappen' : 'aufklappen'; try { localStorage.setItem('rr-calc-open', d.open ? '1' : '0'); } catch (e) { /* privat */ } });
    $('summary small', d).textContent = d.open ? 'zuklappen' : 'aufklappen';
    b.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('rin')) lastField = e.target; });
    function preview() {
      if (!inp.value.trim()) { res.textContent = '0'; res.classList.remove('err'); last = null; return; }
      try { last = evalExpr(inp.value); res.textContent = '= ' + calcFmt(last); res.classList.remove('err'); } catch (e) { last = null; res.textContent = '…'; res.classList.remove('err'); }
    }
    function equals() {
      try {
        var v = evalExpr(inp.value); hist.textContent = inp.value + ' = ' + calcFmt(v);
        inp.value = calcFmt(v); last = v; res.textContent = '= ' + calcFmt(v); res.classList.remove('err');
      } catch (e) { res.textContent = e.message; res.classList.add('err'); }
    }
    d.addEventListener('click', function (e) {
      var k = e.target.closest('[data-k]');
      if (k) {
        var c = k.dataset.k;
        if (c === 'clr') { inp.value = ''; hist.textContent = ''; }
        else if (c === 'del') inp.value = inp.value.slice(0, -1);
        else if (c === 'eq') { equals(); return; }
        else inp.value += c;
        preview(); return;
      }
      if (e.target.closest('[data-use]')) {
        if (last == null) { try { last = evalExpr(inp.value); } catch (err) { res.textContent = 'Erst etwas ausrechnen'; res.classList.add('err'); return; } }
        var f = lastField && !lastField.disabled && document.body.contains(lastField) ? lastField : $$('.rin', b).filter(function (q) { return !q.disabled; })[0];
        if (!f) { res.textContent = 'Kein freies Antwortfeld'; res.classList.add('err'); return; }
        f.value = calcFmt(Math.round(last * 100) / 100); f.focus();
      }
    });
    inp.addEventListener('input', preview);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); equals(); } });
    return d;
  }

  /* =====================================================================
     Entscheidungsregeln bei Ungewissheit – gemeinsame Daten
     ===================================================================== */
  var RULES = {
    laplace: {
      name: 'Laplace', col: 'Ø Zeile',
      f: 'Zeilensumme ÷ Anzahl Zustände',
      note: 'Laplace: Alle Zustände gleich wahrscheinlich → Zeilensumme ÷ Anzahl der Umweltzustände, dann den höchsten Durchschnitt wählen.',
      val: function (r) { return r2(sum(r) / r.length); },
      calc: function (r) { return '(' + r.map(function (v) { return fmt(v); }).join(' + ') + ') ÷ ' + r.length + ' = ' + fmt(r2(sum(r) / r.length)); }
    },
    minimax: {
      name: 'Minimax', col: 'Zeilen-Min', tap: 'min',
      f: 'je Zeile das Minimum, davon das größte',
      note: 'Minimax (Pessimist): In jeder Zeile das schlechteste Ergebnis (Minimum) suchen – davon das größte wählen.',
      val: function (r) { return min(r); },
      calc: function (r) { return 'min(' + r.map(function (v) { return fmt(v); }).join('; ') + ') = ' + fmt(min(r)); }
    },
    maximax: {
      name: 'Maximax', col: 'Zeilen-Max', tap: 'max',
      f: 'je Zeile das Maximum, davon das größte',
      note: 'Maximax (Optimist): In jeder Zeile das beste Ergebnis (Maximum) suchen – davon das größte wählen.',
      val: function (r) { return max(r); },
      calc: function (r) { return 'max(' + r.map(function (v) { return fmt(v); }).join('; ') + ') = ' + fmt(max(r)); }
    },
    hurwicz: {
      name: 'Hurwicz', col: 'Hu-Wert',
      f: 'Hu = min · (1 − λ) + max · λ',
      note: 'Hurwicz: Hu = Zeilenminimum · (1 − λ) + Zeilenmaximum · λ (λ = Optimismusparameter), dann den höchsten Hu-Wert wählen.',
      val: function (r, l) { return r2(min(r) * (1 - l) + max(r) * l); },
      calc: function (r, l) { return fmt(min(r)) + ' · ' + fmt(r2(1 - l)) + ' + ' + fmt(max(r)) + ' · ' + fmt(l) + ' = ' + fmt(r2(min(r) * (1 - l))) + ' + ' + fmt(r2(max(r) * l)) + ' = ' + fmt(r2(min(r) * (1 - l) + max(r) * l)); }
    }
  };
  function ruleName(id, lam) { return RULES[id].name + (id === 'hurwicz' ? ' (λ = ' + fmt(lam) + ')' : ''); }
  function winner(M, id, lam) {
    var v = M.map(function (r) { return RULES[id].val(r, lam); }), m = max(v);
    return v.filter(function (q) { return q === m; }).length === 1 ? v.indexOf(m) : -1;
  }
  var SCEN = [
    { t: 'Eisdiele plant den Sommer', a: ['Großes Sortiment', 'Kleiner Stand', 'Eiswagen', 'Café-Ecke'], u: ['Hitzesommer', 'durchwachsen', 'Regensommer', 'Kälteeinbruch'] },
    { t: 'Start-up wählt sein Produkt', a: ['E-Bike', 'E-Scooter', 'Lastenrad', 'Abo-Modell'], u: ['Boom', 'Stagnation', 'Krise', 'neue Gesetze'] },
    { t: 'Bäckerei sucht einen Standort', a: ['Innenstadt', 'Bahnhof', 'Gewerbegebiet', 'Vorort'], u: ['viel Laufkundschaft', 'normal', 'Baustelle', 'Konkurrenz eröffnet'] },
    { t: 'Festival-Veranstalter plant', a: ['Open Air', 'Halle', 'Hybrid', 'Kleinkunst'], u: ['Sonne', 'Wolken', 'Gewitter', 'Hitzewelle'] },
    { t: 'Modelabel wählt die Kollektion', a: ['Trendlinie', 'Klassiker', 'Öko-Linie', 'Sportmode'], u: ['Trend trifft', 'normal', 'Flaute', 'Lieferengpass'] }
  ];
  function genMatrix(nA, nU, lo, hi, laplace) {
    var M = [];
    for (var a = 0; a < nA; a++) {
      var r = [];
      for (var u = 0; u < nU; u++) r.push(U.range(lo / 10, hi / 10) * 10);
      if (laplace) { var k = 0; while ((sum(r) / 10) % nU !== 0 && k++ < nU) r[nU - 1] += 10; }
      M.push(r);
    }
    return M;
  }
  function mxHead(sc, nU, extra) {
    return '<thead><tr><th scope="col"><span class="sr">Alternative</span></th>' +
      U.seq(nU).map(function (u) { return '<th scope="col"><b>U' + (u + 1) + '</b><small>' + esc(sc.u[u]) + '</small></th>'; }).join('') +
      (extra || '') + '</tr></thead>';
  }
  function altHead(sc, a, btn) {
    var inner = '<b>A' + (a + 1) + '</b><small>' + esc(sc.a[a]) + '</small>';
    return '<th scope="row">' + (btn ? '<button type="button" class="alt" data-alt="' + a + '" disabled>' + inner + '</button>' : '<span class="alt">' + inner + '</span>') + '</th>';
  }

  /* =====================================================================
     1. Entscheidungsmatrix durchrechnen  (Klausur: „muss können!!“)
     ===================================================================== */
  reg({
    id: 'ungewiss', name: 'Entscheidungsmatrix', short: 'Laplace, Minimax, Maximax, Hurwicz', c: ['#ffe08a', '#f59e0b'], par: 90, weight: 3,
    how: 'Entscheidung bei Ungewissheit: Wende die angegebene Regel auf die Ergebnismatrix an. Erst die Entscheidungswerte je Alternative bestimmen (Zelle antippen oder Wert eintippen), dann die beste Alternative wählen.',
    make: function (b, x) {
      var L = x.level, nA = L === 3 ? 4 : 3, nU = L === 1 ? 3 : 4;
      var pool = L === 1 ? ['maximax', 'minimax', 'laplace'] : L === 2 ? ['maximax', 'minimax', 'laplace', 'hurwicz'] : ['hurwicz', 'laplace', 'hurwicz', 'minimax'];
      var rule = U.pick(pool), R = RULES[rule], lam = U.pick(L === 3 ? [0.25, 0.3, 0.7, 0.75, 0.4] : [0.2, 0.4, 0.5, 0.6, 0.8]);
      var lo = L === 3 ? -100 : 0, hi = L === 1 ? 250 : 300, M, w, tries = 0;
      do {
        M = genMatrix(nA, nU, lo, hi, rule === 'laplace'); w = winner(M, rule, lam);
        var others = Object.keys(RULES).filter(function (k) { return k !== rule; }).map(function (k) { return winner(M, k, lam); });
      } while ((w < 0 || others.every(function (o) { return o === w; })) && tries++ < 400);
      var vals = M.map(function (r) { return R.val(r, lam); }), sc = U.pick(SCEN), tap = !!R.tap;
      var done = vals.map(function () { return false; }), errs = vals.map(function () { return 0; }), phase = 1;

      b.innerHTML = '<div class="bw bw-mx">' +
        '<div class="mx-case"><span class="eyebrow">' + esc(sc.t) + ' · Gewinne in T€</span>' +
        '<div class="rulebox"><b>' + esc(ruleName(rule, lam)) + '</b><span>' + esc(R.f) + '</span></div></div>' +
        '<div class="mx-wrap"><table class="mx">' + mxHead(sc, nU, '<th scope="col" class="mxv">' + esc(R.col) + '</th>') + '<tbody>' +
        M.map(function (r, a) {
          return '<tr data-r="' + a + '">' + altHead(sc, a, true) + r.map(function (v, u) {
            return '<td>' + (tap ? '<button type="button" class="cell num" data-r="' + a + '" data-u="' + u + '">' + fmt(v) + '</button>' : '<span class="cell num">' + fmt(v) + '</span>') + '</td>';
          }).join('') + '<td class="mxv">' + (tap ? '<span class="rv num">?</span>' : '<input class="rin num" inputmode="decimal" autocomplete="off" data-r="' + a + '" aria-label="' + esc(R.col) + ' für A' + (a + 1) + '" placeholder="?">') + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        (tap ? '' : '<div class="row"><button type="button" class="btn primary small" data-check>' + U.icon('i-check') + '<span>Werte prüfen</span></button></div>') +
        '<p class="hint" aria-live="polite"></p></div>';
      var hint = $('.hint', b);
      x.solution(function () {
        return '<p><b>' + esc(ruleName(rule, lam)) + '</b>: ' + esc(R.f) + '</p>' +
          tbl(['Alternative', 'Rechnung', esc(R.col)], M.map(function (r, a) {
            return ['A' + (a + 1) + ' <small>' + esc(sc.a[a]) + '</small>', esc(R.calc(r, lam)), (a === w ? '<b class="win">' : '<b>') + fmt(vals[a]) + (a === w ? ' ✓' : '') + '</b>'];
          })) +
          '<p class="sol-res">Gewählt wird <b>A' + (w + 1) + ' (' + esc(sc.a[w]) + ')</b>, weil ' + fmt(vals[w]) + ' der höchste Wert in der Spalte „' + esc(R.col) + '“ ist.</p>' +
          merke(R.note + (rule === 'hurwicz' ? ' λ = 0 entspricht Minimax, λ = 1 entspricht Maximax.' : '')) +
          '<div class="sol-fx">' + fxHtml(rule) + '</div>';
      });
      function why(tone, extra) { info(b, (extra ? '<p class="xi-calc">' + esc(extra) + '</p>' : '') + fxHtml(rule), tone, '.hint'); }

      function toPhase2() {
        phase = 2; x.sfx.ok();
        $$('.alt', b).forEach(function (el) { el.disabled = false; });
        var cb = $('[data-check]', b); if (cb) cb.hidden = true;
        b.querySelector('.bw-mx').classList.add('pick');
        x.status('Alle Werte stehen. Welche Alternative wählst du nach ' + R.name + '?');
        $('.alt', b).focus();
      }
      function rowDone(a, how) {
        done[a] = true;
        var tr = $('tr[data-r="' + a + '"]', b); tr.classList.add('ok');
        if (tap) $('.rv', tr).textContent = fmt(vals[a]);
        else { var inp = $('.rin', tr); inp.value = fmt(vals[a]); inp.disabled = true; }
        if (how) hint.textContent = how;
        if (done.every(Boolean)) x.timeout(toPhase2, 350);
      }
      function check() {
        if (phase !== 1 || x.isDone()) return;
        var bad = 0, first = null;
        $$('.rin', b).forEach(function (inp) {
          var a = +inp.dataset.r; if (done[a]) return;
          var v = parseNum(inp.value);
          if (inp.value.trim() === '') { bad++; first = first || inp; return; }
          if (near(v, vals[a])) { rowDone(a); return; }
          bad++; errs[a]++; first = first || inp;
          inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad');
          if (errs[a] >= 2) { x.miss(R.note); rowDone(a, 'A' + (a + 1) + ': ' + R.calc(M[a], lam)); bad--; }
          else { x.miss(R.note); hint.textContent = 'Tipp für A' + (a + 1) + ': ' + R.f + (rule === 'hurwicz' ? ' mit λ = ' + fmt(lam) : '') + '.'; }
        });
        if (bad > 0 && first) { x.sfx.err(); first.focus(); x.status('Noch nicht alles richtig – schau dir die markierten Zeilen an.', 'bad'); why('bad'); }
        else { if (!done.every(Boolean)) x.status(''); why('ok', M.map(function (r, a) { return 'A' + (a + 1) + ': ' + R.calc(r, lam); }).join(' · ')); }
      }
      b.addEventListener('click', function (e) {
        if (x.isDone()) return;
        if (e.target.closest('[data-check]')) return check();
        var c = e.target.closest('button.cell');
        if (c && phase === 1) {
          var a = +c.dataset.r; if (done[a]) return;
          var v = M[a][+c.dataset.u];
          if (v === vals[a]) { c.classList.add('hit'); x.sfx.tap(); rowDone(a); x.status(''); why('ok', 'A' + (a + 1) + ': ' + R.calc(M[a], lam)); }
          else { wrong(x, c, R.note, 'A' + (a + 1) + ': Gesucht ist das Zeilen-' + (R.tap === 'min' ? 'Minimum (schlechtester Fall)' : 'Maximum (bester Fall)') + '.'); why('bad', fmt(v) + ' ist nicht das Zeilen-' + (R.tap === 'min' ? 'Minimum' : 'Maximum') + ' von A' + (a + 1) + '.'); }
          return;
        }
        var alt = e.target.closest('.alt');
        if (alt && phase === 2 && !alt.disabled) {
          var k = +alt.dataset.alt;
          if (k === w) { alt.classList.add('win'); x.win('A' + (w + 1) + ' (' + sc.a[w] + ') – richtig nach ' + R.name + '!'); }
          else { alt.disabled = true; wrong(x, alt, 'Zum Schluss immer die Alternative mit dem HÖCHSTEN Entscheidungswert wählen – auch bei Minimax.', 'Nicht ganz: Gewählt wird die Alternative mit dem höchsten Wert in der Spalte „' + R.col + '“.'); why('bad', 'A' + (k + 1) + ' hat ' + fmt(vals[k]) + ' – es gibt einen höheren Wert in der Spalte „' + R.col + '“. Zum Schluss wird immer der HÖCHSTE Entscheidungswert gewählt, auch bei Minimax.'); }
        }
      });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.classList.contains('rin')) { e.preventDefault(); check(); }
      });
      x.status(tap ? 'Tippe in jeder Zeile den passenden Wert an.' : 'Trage für jede Alternative den Wert ein (Komma oder Punkt geht beides).');
      if (!tap) { calculator(b); $('.rin', b).focus(); }
    }
  });

  /* =====================================================================
     2. Wer wählt was? – Regeln den Alternativen zuordnen
     ===================================================================== */
  reg({
    id: 'regeln', name: 'Wer wählt was?', short: 'Regeln zuordnen', c: ['#fdba74', '#ea580c'], par: 75, weight: 2,
    how: 'Ziehe jede Entscheidungsregel auf die Alternative, die sie wählen würde (oder Regel antippen, dann Zeile antippen). Mehrere Regeln können dieselbe Alternative wählen.',
    make: function (b, x) {
      var L = x.level, nA = L === 1 ? 3 : 4, nU = L === 3 ? 4 : 3;
      var rules = L === 1 ? ['maximax', 'minimax'] : L === 2 ? ['maximax', 'minimax', 'laplace'] : ['maximax', 'minimax', 'laplace', 'hurwicz'];
      var lam = U.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), need = Math.min(rules.length, 3), M, W, tries = 0;
      do {
        M = genMatrix(nA, nU, L === 3 ? -50 : 0, 300, rules.indexOf('laplace') >= 0);
        W = rules.map(function (r) { return winner(M, r, lam); });
        var distinct = W.filter(function (v, i) { return W.indexOf(v) === i; }).length;
      } while ((W.indexOf(-1) >= 0 || distinct < need) && tries++ < 800);
      var sc = U.pick(SCEN), left = rules.length;
      b.innerHTML = '<div class="bw bw-rg"><span class="eyebrow">' + esc(sc.t) + ' · Gewinne in T€</span>' +
        '<div class="tray">' + U.shuffle(rules.slice()).map(function (r) {
          return '<button type="button" class="chip rule" data-rule="' + r + '"><b>' + esc(ruleName(r, lam)) + '</b><small>' + esc(RULES[r].f) + '</small></button>';
        }).join('') + '</div>' +
        '<div class="mx-wrap"><table class="mx">' + mxHead(sc, nU, '<th scope="col" class="mxv">gewählt von</th>') + '<tbody>' +
        M.map(function (r, a) {
          return '<tr class="droprow"' + zoneAttrs('a' + a, 'Alternative A' + (a + 1)) + '>' + altHead(sc, a, false) + r.map(function (v) { return '<td><span class="cell num">' + fmt(v) + '</span></td>'; }).join('') + '<td class="mxv"><div class="rslot"></div></td></tr>';
        }).join('') + '</tbody></table></div></div>';
      x.solution(function () {
        return '<p>Für jede Regel die Entscheidungswerte je Alternative berechnen und dann den höchsten Wert wählen:</p>' +
          tbl(['Alternative'].concat(rules.map(function (r) { return esc(ruleName(r, lam)); })), M.map(function (row, a) {
            return ['A' + (a + 1) + ' <small>' + esc(sc.a[a]) + '</small>'].concat(rules.map(function (r, j) {
              return W[j] === a ? '<b class="win">' + fmt(RULES[r].val(row, lam)) + ' ✓</b>' : fmt(RULES[r].val(row, lam));
            }));
          })) +
          '<ul class="sol-l">' + rules.map(function (r, j) { return '<li><b>' + esc(ruleName(r, lam)) + ' → A' + (W[j] + 1) + '</b>: ' + esc(RULES[r].note) + '<br><small>Beispiel: ' + esc(FX[r].bsp) + '</small></li>'; }).join('') + '</ul>';
      });
      dnd(b, x, function (chip, zone) {
        var r = chip.dataset.rule, a = +zone.dataset.zone.slice(1), R = RULES[r];
        if (W[rules.indexOf(r)] === a) {
          chip.disabled = true; chip.classList.add('placed'); $('.rslot', zone).appendChild(chip); x.sfx.ok();
          left--; x.status(ruleName(r, lam) + ' → A' + (a + 1) + '. ' + M.map(function (row, i) { return 'A' + (i + 1) + ': ' + fmt(R.val(row, lam)); }).join(' · '), 'ok');
          info(b, '<p class="xi-calc">' + esc(ruleName(r, lam)) + ' wählt A' + (a + 1) + ' – ' + esc(M.map(function (row, i) { return 'A' + (i + 1) + ': ' + R.calc(row, lam); }).join(' · ')) + '</p>' + fxHtml(r), 'ok', '.tray');
          if (!left) x.win('Alle Regeln richtig zugeordnet!');
        } else {
          wrong(x, chip, R.note, R.name + ' wählt nicht A' + (a + 1) + '. ' + R.f + '.');
          info(b, '<p class="xi-calc">' + esc(R.name) + ' wählt nicht A' + (a + 1) + '. Rechne die Werte für jede Zeile aus und nimm den höchsten:</p>' + fxHtml(r), 'bad', '.tray');
        }
      });
      x.status('Noch ' + left + ' Regeln zuzuordnen.');
    }
  });

  /* =====================================================================
     3. Bilanz-Baukasten  (Klausur: Bilanz aus einem langen Text aufstellen)
     ===================================================================== */
  var BIL = {
    AV: { n: 'Anlagevermögen', side: 'A' }, UV: { n: 'Umlaufvermögen', side: 'A' },
    EK: { n: 'Eigenkapital', side: 'P' }, FK: { n: 'Fremdkapital', side: 'P' }, X: { n: 'Nicht in die Bilanz', side: '' }
  };
  var POSTEN = [
    { k: 'AV', s: 'Firmengelände mit Halle', p: 'Grundstücke und Gebäude', r: [150, 400], t: 'Dem Unternehmen gehört das Firmengelände samt Werkshalle; es steht mit {v} in den Büchern.', why: 'Grundstücke und Gebäude dienen dauerhaft dem Betrieb → Anlagevermögen (Sachanlagen).' },
    { k: 'AV', s: 'Maschinen', p: 'Technische Anlagen und Maschinen', r: [60, 200], t: 'In der Fertigung stehen eigene Maschinen im Wert von {v}.', why: 'Maschinen werden langfristig genutzt → Anlagevermögen (Sachanlagen).' },
    { k: 'AV', s: 'Lieferwagen', p: 'Fuhrpark', r: [20, 80], t: 'Für Auslieferungen besitzt die Firma zwei Lieferwagen im Wert von {v}.', why: 'Eigene Fahrzeuge bleiben länger im Betrieb → Anlagevermögen.' },
    { k: 'AV', s: 'Büroeinrichtung', p: 'Betriebs- und Geschäftsausstattung', r: [10, 50], t: 'Die Büroeinrichtung samt Computern hat einen Buchwert von {v}.', why: 'Büroausstattung wird dauerhaft genutzt → Anlagevermögen (BGA).' },
    { k: 'AV', s: 'Gekauftes Patent', p: 'Patente und Lizenzen', r: [15, 60], t: 'Vor zwei Jahren wurde ein Patent für ein Fertigungsverfahren gekauft; Wert heute {v}.', why: 'Ein gekauftes Patent ist ein immaterieller Vermögensgegenstand → Anlagevermögen.' },
    { k: 'AV', s: 'Beteiligung am Zulieferer', p: 'Beteiligungen (Finanzanlagen)', r: [30, 120], t: 'Außerdem hält das Unternehmen dauerhaft eine Beteiligung an einem Zulieferer im Wert von {v}.', why: 'Dauerhaft gehaltene Beteiligungen sind Finanzanlagen → Anlagevermögen.' },
    { k: 'UV', s: 'Rohstoffe im Lager', p: 'Roh-, Hilfs- und Betriebsstoffe', r: [10, 60], t: 'Im Lager liegen Rohstoffe für {v}.', why: 'Rohstoffe werden bald verbraucht → Umlaufvermögen (Vorräte).' },
    { k: 'UV', s: 'Fertige Produkte', p: 'Fertige Erzeugnisse', r: [10, 70], t: 'Fertige, noch nicht verkaufte Produkte im Wert von {v} warten auf die Auslieferung.', why: 'Fertige Erzeugnisse sollen verkauft werden → Umlaufvermögen (Vorräte).' },
    { k: 'UV', s: 'Offene Kundenrechnungen', p: 'Forderungen aus Lieferungen und Leistungen', r: [15, 90], t: 'Kunden haben bereits gelieferte Ware im Wert von {v} noch nicht bezahlt.', why: 'Noch nicht bezahlte Kundenrechnungen sind Forderungen → Umlaufvermögen.' },
    { k: 'UV', s: 'Guthaben auf dem Geschäftskonto', p: 'Bankguthaben', r: [10, 80], t: 'Auf dem Geschäftskonto bei der Hausbank liegen {v}.', why: 'Bankguthaben sind flüssige Mittel → Umlaufvermögen.' },
    { k: 'UV', s: 'Bargeld', p: 'Kasse', r: [1, 8], t: 'In der Kasse befinden sich {v} Bargeld.', why: 'Bargeld (Kasse) gehört zu den flüssigen Mitteln → Umlaufvermögen.' },
    { k: 'UV', s: 'Kurzfristig gekaufte Aktien', p: 'Wertpapiere des Umlaufvermögens', r: [5, 40], t: 'Überschüssiges Geld wurde kurzfristig in Aktien angelegt ({v}); sie sollen bald wieder verkauft werden.', why: 'Nur kurzfristig gehaltene Wertpapiere → Umlaufvermögen (dauerhafte wären Finanzanlagen).' },
    { k: 'FK', s: 'Bankdarlehen', p: 'Verbindlichkeiten gegenüber Kreditinstituten', t: 'Für den Kauf der Halle wurde ein Bankdarlehen aufgenommen, das noch mit {v} offen ist.', why: 'Ein Bankdarlehen ist geliehenes Geld → Fremdkapital (Verbindlichkeiten ggü. Kreditinstituten).' },
    { k: 'FK', s: 'Offene Lieferantenrechnungen', p: 'Verbindlichkeiten aus Lieferungen und Leistungen', t: 'Rechnungen von Lieferanten über {v} sind noch nicht bezahlt.', why: 'Unbezahlte Lieferantenrechnungen sind Schulden → Fremdkapital (Verbindlichkeiten aus LuL).' },
    { k: 'FK', s: 'Rückstellung für Rechtsstreit', p: 'Rückstellungen', t: 'Für einen laufenden Rechtsstreit wurde eine Rückstellung von {v} gebildet.', why: 'Rückstellungen sind ungewisse Verbindlichkeiten → Fremdkapital.' },
    { k: 'FK', s: 'Darlehen eines Geschäftspartners', p: 'Sonstige Verbindlichkeiten', t: 'Ein befreundeter Geschäftspartner hat ein Darlehen gegeben, von dem noch {v} zurückzuzahlen sind.', why: 'Auch ein privates Darlehen muss zurückgezahlt werden → Fremdkapital.' },
    { k: 'X', s: 'Umsatzerlöse des Jahres', p: 'GuV: Ertrag', r: [200, 900], t: 'Im abgelaufenen Jahr erzielte das Unternehmen Umsatzerlöse von {v}.', why: 'Umsatzerlöse sind ein Ertrag (Stromgröße über das Jahr) → GuV, nicht Bilanz.' },
    { k: 'X', s: 'Löhne und Gehälter des Jahres', p: 'GuV: Aufwand', r: [80, 400], t: 'Für Löhne und Gehälter wurden im Jahr {v} ausgegeben.', why: 'Personalaufwand ist eine Stromgröße → GuV, nicht Bilanz.' },
    { k: 'X', s: 'Gemietetes Außenlager', p: 'gehört nicht dem Unternehmen', r: [10, 40], t: 'Zusätzlich nutzt die Firma ein gemietetes Außenlager, das einen Wert von {v} hat.', why: 'Gemietetes gehört dem Vermieter, nicht dem Unternehmen → nicht in die eigene Bilanz (nur die Miete ist Aufwand).' },
    { k: 'X', s: 'Abschreibungen des Jahres', p: 'GuV: Aufwand', r: [5, 40], t: 'Die Abschreibungen des Geschäftsjahres betrugen {v}.', why: 'Abschreibungen sind Aufwand des Jahres → GuV. In der Bilanz steht nur der Restbuchwert.' },
    { k: 'X', s: 'Geplanter Maschinenkauf', p: 'noch nicht gekauft', r: [40, 150], t: 'Im nächsten Jahr soll eine weitere Maschine für {v} angeschafft werden.', why: 'Was erst geplant ist, gehört am Stichtag noch nicht zum Vermögen → nicht in die Bilanz.' }
  ];
  var FIRMEN = ['Müller Metallbau GmbH', 'Sonnenhof Bäckerei GmbH', 'Kurpfalz Druck GmbH', 'Neckar Möbelwerkstatt GmbH', 'Rheinblick Fahrradbau GmbH', 'Quadrate Kaffeerösterei GmbH'];

  reg({
    id: 'bilanz', name: 'Bilanz-Baukasten', short: 'Bilanz aus Text aufstellen', c: ['#5eead4', '#0e9f9a'], par: 120, weight: 3,
    how: function (l) {
      return 'Lies den Text und ordne jeden Posten der richtigen Bilanzseite zu: Anlage- oder Umlaufvermögen (Aktiva), Eigen- oder Fremdkapital (Passiva)' +
        (l > 1 ? ' – oder „nicht in die Bilanz“' : '') + '. Ziehen oder antippen.' + (l === 3 ? ' Das Eigenkapital steht nicht im Text: Berechne es zum Schluss.' : '') + ' Aktiva = Passiva!';
    },
    make: function (b, x) {
      var L = x.level, cnt = [{ AV: 2, UV: 2, FK: 1, X: 0 }, { AV: 3, UV: 3, FK: 2, X: 1 }, { AV: 3, UV: 4, FK: 3, X: 2 }][L - 1];
      var items = [];
      ['AV', 'UV', 'FK', 'X'].forEach(function (k) {
        U.shuffle(POSTEN.filter(function (p) { return p.k === k; })).slice(0, cnt[k]).forEach(function (p) { items.push({ p: p, k: k, v: p.r ? U.range(p.r[0], p.r[1]) * 1000 : 0 }); });
      });
      var aktiva = sum(items.filter(function (i) { return i.k === 'AV' || i.k === 'UV'; }).map(function (i) { return i.v; }));
      var fkItems = items.filter(function (i) { return i.k === 'FK'; }), fk = Math.round(aktiva * (0.35 + Math.random() * 0.3) / 1000) * 1000, restFk = fk;
      fkItems.forEach(function (it, j) {
        it.v = j === fkItems.length - 1 ? restFk : Math.max(1000, Math.round(restFk * (0.3 + Math.random() * 0.4) / 1000) * 1000);
        restFk -= it.v;
      });
      var ek = aktiva - fk;
      var ekItem = { p: { k: 'EK', s: 'Kapital der Gesellschafter', p: 'Eigenkapital', t: 'Die Gesellschafter haben dem Unternehmen insgesamt {v} Eigenkapital zur Verfügung gestellt bzw. darin belassen.', why: 'Kapital der Eigentümer (Einlagen, einbehaltene Gewinne) → Eigenkapital.' }, k: 'EK', v: ek };
      if (L < 3) items.push(ekItem);
      items.forEach(function (it, i) { it.id = i; });
      var firm = U.pick(FIRMEN), story = U.shuffle(items.slice()).map(function (it) { return esc(it.p.t).replace('{v}', '<b>' + eur(it.v) + '</b>'); });
      if (L === 3) story.push('Das Eigenkapital wird im Text nicht genannt – es ergibt sich als Differenz.');
      var placed = 0, total = items.length, sums = { AV: 0, UV: 0, EK: 0, FK: 0 };

      function zone(k, extra) {
        return '<div class="bz z-' + k + '"' + zoneAttrs(k, BIL[k].n) + '><div class="bz-h"><b>' + BIL[k].n + '</b><span class="num" data-sum="' + k + '">' + (k === 'X' ? '' : '0 €') + '</span></div><ul class="bz-l"></ul>' + (extra || '') + '</div>';
      }
      b.innerHTML = '<div class="bw bw-bil">' +
        '<article class="story"><h4>' + esc(firm) + ' · Stichtag 31.12.</h4><p>' + story.join(' ') + '</p></article>' +
        '<div class="tray" aria-label="Posten aus dem Text">' + U.shuffle(items.slice()).map(function (it) {
          return '<button type="button" class="chip" data-id="' + it.id + '"><span>' + esc(it.p.s) + '</span><b class="num">' + eur(it.v) + '</b></button>';
        }).join('') + '</div>' +
        '<div class="tkonto"><div class="side"><div class="sh"><b>Aktiva</b><small>Wofür wird das Kapital verwendet?</small></div>' + zone('AV') + zone('UV') +
        '<div class="tot"><span>Summe Aktiva</span><b class="num" data-tot="A">0 €</b></div></div>' +
        '<div class="side"><div class="sh"><b>Passiva</b><small>Woher kommt das Kapital?</small></div>' +
        zone('EK', L === 3 ? '<div class="ek-in"><label for="ekIn">Eigenkapital = Aktiva − Fremdkapital</label><div class="row"><input id="ekIn" class="rin num" inputmode="decimal" autocomplete="off" placeholder="€" disabled><button type="button" class="btn primary small" data-ek disabled>' + U.icon('i-check') + '<span>Prüfen</span></button></div></div>' : '') +
        zone('FK') + '<div class="tot"><span>Summe Passiva</span><b class="num" data-tot="P">0 €</b></div></div></div>' +
        (cnt.X ? zone('X') : '') + '</div>';

      if (L === 3) calculator(b);
      x.solution(function () {
        function sec(k, title) {
          var its = items.filter(function (i) { return i.k === k; });
          if (!its.length && !(k === 'EK' && L === 3)) return '';
          var tot = sum(its.map(function (i) { return i.v; }));
          return '<h4>' + title + (k === 'X' ? '' : ' <span class="num">' + eur(k === 'EK' ? ek : tot) + '</span>') + '</h4><ul class="sol-l">' +
            its.map(function (i) { return '<li><b>' + esc(i.p.s) + '</b> → ' + esc(i.p.p) + (k === 'X' ? '' : ' (' + eur(i.v) + ')') + '<br><small>' + esc(i.p.why) + '</small></li>'; }).join('') +
            (k === 'EK' && L === 3 ? '<li><b>Eigenkapital als Restgröße</b>: ' + eur(aktiva) + ' − ' + eur(fk) + ' = ' + eur(ek) + '</li>' : '') + '</ul>';
        }
        return '<div class="sol-bil"><div><h3>Aktiva</h3>' + sec('AV', 'Anlagevermögen') + sec('UV', 'Umlaufvermögen') + '<p class="sol-res">Summe Aktiva: <b>' + eur(aktiva) + '</b></p></div>' +
          '<div><h3>Passiva</h3>' + sec('EK', 'Eigenkapital') + sec('FK', 'Fremdkapital') + '<p class="sol-res">Summe Passiva: <b>' + eur(ek + fk) + '</b></p></div></div>' +
          sec('X', 'Nicht in die Bilanz') +
          merke('Aktiva = Mittelverwendung (Anlagevermögen dauerhaft, Umlaufvermögen kurzfristig). Passiva = Mittelherkunft (Eigenkapital der Eigentümer, Fremdkapital = Schulden inkl. Rückstellungen). Stromgrößen wie Umsatz, Löhne oder Abschreibungen gehören in die GuV. Aktiva = Passiva!') +
          '<div class="sol-fx">' + fxHtml('bilanz') + '<ul class="sol-l">' + ['AV', 'UV', 'EK', 'FK', 'X'].map(function (k) { return '<li>' + esc(BIL_X[k]) + '</li>'; }).join('') + '</ul></div>';
      });
      function paint() {
        Object.keys(sums).forEach(function (k) { var el = $('[data-sum="' + k + '"]', b); if (el) el.textContent = eur(sums[k]); });
        var A = sums.AV + sums.UV, P = sums.EK + sums.FK;
        $('[data-tot="A"]', b).textContent = eur(A); $('[data-tot="P"]', b).textContent = eur(P);
        b.querySelector('.tkonto').classList.toggle('even', A === P && A > 0);
      }
      function finish() {
        paint();
        x.win('Bilanz steht: Aktiva = Passiva = ' + eur(aktiva) + '.');
      }
      dnd(b, x, function (chip, z) {
        var it = items[+chip.dataset.id], k = z.dataset.zone;
        if (k === it.k) {
          chip.disabled = true; chip.classList.add('placed');
          var li = document.createElement('li');
          li.innerHTML = '<span>' + esc(it.p.p) + '</span><b class="num">' + (it.k === 'X' ? '' : eur(it.v)) + '</b>';
          $('.bz-l', z).appendChild(li); chip.remove();
          if (sums[k] != null) sums[k] += it.v;
          placed++; x.sfx.ok(); paint();
          x.status(it.p.why, 'ok');
          info(b, '<p class="xi-t"><b>' + esc(it.p.s) + '</b> → ' + esc(it.p.p) + '</p><p>' + esc(it.p.why) + '</p><p class="xi-sm">' + esc(BIL_X[it.k]) + '</p>', 'ok', '.tray');
          if (placed === total) {
            if (L === 3) {
              var inp = $('#ekIn', b); inp.disabled = false; $('[data-ek]', b).disabled = false; inp.focus();
              x.status('Alle Posten sind verbucht. Jetzt das Eigenkapital als Differenz berechnen.');
            } else finish();
          }
        } else {
          var note = it.p.why;
          wrong(x, chip, note, '„' + it.p.s + '“ gehört nicht zu „' + BIL[k].n + '“. ' + note);
          info(b, '<p class="xi-t">„' + esc(it.p.s) + '“ gehört nicht zu <b>' + esc(BIL[k].n) + '</b>.</p><p class="xi-sm">' + esc(BIL_X[k]) + '</p><p>' + esc(note) + '</p>', 'bad', '.tray');
        }
      });
      function checkEk() {
        var inp = $('#ekIn', b); if (!inp || inp.disabled || x.isDone()) return;
        var v = parseNum(inp.value);
        if (near(v, ek, 1)) {
          inp.disabled = true; $('[data-ek]', b).disabled = true; inp.value = eur(ek);
          sums.EK = ek; info(b, fxHtml('bilanz'), 'ok', '.tray'); finish();
        } else {
          inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad');
          wrong(x, null, 'Eigenkapital als Restgröße: EK = Summe Aktiva − Fremdkapital (Aktiva = Passiva muss immer gleich sein).',
            'Nicht ganz. Summe Aktiva ' + eur(aktiva) + ' minus Fremdkapital ' + eur(fk) + ' = ?');
          info(b, fxHtml('bilanz'), 'bad', '.tray');
        }
      }
      b.addEventListener('click', function (e) { if (e.target.closest('[data-ek]')) checkEk(); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'ekIn') { e.preventDefault(); checkEk(); } });
      paint();
      x.status(total + ' Posten zu verbuchen.');
    }
  });

  /* =====================================================================
     4. Rechtsform-Steckbriefe
     ===================================================================== */
  var RF = [
    { n: 'Einzelunternehmen', lang: 'eingetragener Kaufmann / eingetragene Kauffrau (e. K.)', kap: 'kein Mindestkapital', haft: 'Inhaber unbeschränkt mit Privatvermögen', leit: 'Inhaber selbst', bes: 'hohe Unabhängigkeit, wenige Formvorschriften' },
    { n: 'GbR', lang: 'Gesellschaft bürgerlichen Rechts', kap: 'kein Mindestkapital', haft: 'alle Gesellschafter unbeschränkt', leit: 'alle Gesellschafter gemeinsam', bes: 'formfreier Vertrag, kein Gewerbebetrieb' },
    { n: 'OHG', lang: 'Offene Handelsgesellschaft', kap: 'kein Mindestkapital', haft: 'unmittelbar, unbeschränkt, solidarisch', leit: 'jeder Gesellschafter (Selbstorganschaft)', bes: 'betreibt ein Handelsgewerbe' },
    { n: 'KG', lang: 'Kommanditgesellschaft', kap: 'kein Mindestkapital', haft: 'Komplementär unbeschränkt, Kommanditist bis zur Einlage', leit: 'nur die Komplementäre', bes: 'Kommanditisten haben nur Kontrollrechte' },
    { n: 'GmbH', lang: 'Gesellschaft mit beschränkter Haftung', kap: '25.000 €', haft: 'nur Gesellschaftsvermögen', leit: 'Geschäftsführer (Fremdorganschaft)', bes: 'Anteile nur per Notarvertrag übertragbar' },
    { n: 'UG (haftungsbeschränkt)', lang: 'Unternehmergesellschaft (haftungsbeschränkt)', kap: '1 €', haft: 'nur Gesellschaftsvermögen', leit: 'Geschäftsführer (wie GmbH)', bes: '25 % des Jahresüberschusses in die Rücklage' },
    { n: 'AG', lang: 'Aktiengesellschaft', kap: '50.000 €', haft: 'nur Gesellschaftsvermögen', leit: 'Vorstand, überwacht vom Aufsichtsrat', bes: 'Hauptversammlung: eine Stimme je Aktie' },
    { n: 'SE', lang: 'Societas Europaea (Europäische Aktiengesellschaft)', kap: '120.000 €', haft: 'nur Gesellschaftsvermögen', leit: 'Vorstand + Aufsichtsrat oder Board of Directors', bes: 'Sitzverlegung in der EU ohne Auflösung' },
    { n: 'eG', lang: 'eingetragene Genossenschaft', kap: 'kein festes Nennkapital', haft: 'Genossenschaftsvermögen (ggf. Nachschuss)', leit: 'Vorstand; jedes Mitglied eine Stimme', bes: 'mindestens 3 Mitglieder, fördert ihre Mitglieder' }
  ];
  var RF_COLS = [['lang', 'Ausgeschrieben'], ['kap', 'Mindestkapital'], ['haft', 'Haftung'], ['leit', 'Leitung'], ['bes', 'Besonderheit']];
  reg({
    id: 'rechtsform', name: 'Rechtsform-Steckbriefe', short: 'Kapital, Haftung, Leitung', c: ['#a5b4fc', '#6d43e0'], par: 90,
    how: 'Fülle die Steckbriefe: Wofür steht die Abkürzung ausgeschrieben, und welche Merkmale passen? Ziehe jedes Kärtchen in die passende Zeile und Spalte (oder antippen, dann Feld antippen). Vorsicht: Ein paar ausgeschriebene Formen sind Fallen und passen nirgends.',
    make: function (b, x) {
      var L = x.level, nF = [3, 4, 5][L - 1], cols = RF_COLS.slice(0, [3, 4, 5][L - 1]);
      var forms = L === 1 ? U.shuffle([RF[0], RF[4], RF[6], RF[5], RF[7]]).slice(0, 3) : U.shuffle(RF.slice()).slice(0, nF);
      var tiles = [];
      forms.forEach(function (f, fi) { cols.forEach(function (c) { tiles.push({ t: f[c[0]], fi: fi, c: c[0] }); }); });
      var left = tiles.length;
      // Fallen: falsche Langformen mit denselben Anfangsbuchstaben (z. B. „Gesellschaft mit begrenzter Haftung“)
      var AF = (RR._det && RR._det.AF) || {}, decoys = [];
      forms.forEach(function (f) { var d = AF[f.n === 'Einzelunternehmen' ? 'e. K.' : f.n]; if (d) decoys.push(U.pick(d)); });
      U.shuffle(decoys).slice(0, [2, 3, 3][L - 1]).forEach(function (d) { tiles.push({ t: d, fi: -1, c: 'lang' }); });
      b.innerHTML = '<div class="bw bw-rf"><div class="tray">' + U.shuffle(tiles.slice()).map(function (t, i) {
        return '<button type="button" class="chip" data-t="' + esc(t.t) + '" data-c="' + t.c + '">' + esc(t.t) + '</button>';
      }).join('') + '</div>' +
        '<div class="mx-wrap"><table class="rf" style="--cols:' + cols.length + '"><thead><tr><th></th>' + cols.map(function (c) { return '<th scope="col">' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
        forms.map(function (f, fi) {
          return '<tr><th scope="row">' + esc(f.n) + '</th>' + cols.map(function (c) { return '<td class="rf-c"' + zoneAttrs(fi + ':' + c[0], f.n + ', ' + c[1]) + '></td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div></div>';
      x.solution(function () {
        return tbl(['Rechtsform'].concat(cols.map(function (c) { return c[1]; })), forms.map(function (f) {
          return ['<b>' + esc(f.n) + '</b>'].concat(cols.map(function (c) { return esc(f[c[0]]); }));
        })) + '<ul class="sol-l">' + forms.map(function (f) { return '<li><b>' + esc(f.n) + '</b> (' + esc(f.lang) + '): ' + esc(RF_X[f.n]) + '</li>'; }).join('') + '</ul>' + merke('Personengesellschaften (GbR, OHG, KG): kein Mindestkapital, persönliche Haftung, Selbstorganschaft. Kapitalgesellschaften (GmbH 25.000 €, UG 1 €, AG 50.000 €, SE 120.000 €): Haftung nur mit dem Gesellschaftsvermögen, Fremdorganschaft.');
      });
      dnd(b, x, function (chip, z) {
        if (z.classList.contains('filled')) return;
        var parts = z.dataset.zone.split(':'), f = forms[+parts[0]], c = parts[1];
        var colName = RF_COLS.filter(function (q) { return q[0] === c; })[0][1];
        if (f[c] === chip.dataset.t) {
          z.textContent = chip.dataset.t; z.classList.add('filled'); z.removeAttribute('tabindex'); chip.remove(); left--; x.sfx.ok();
          x.status(f.n + ' · ' + colName + ': ' + f[c], 'ok');
          info(b, '<p class="xi-t"><b>' + esc(f.n) + '</b> = ' + esc(f.lang) + '</p><p>' + esc(colName) + ': ' + esc(f[c]) + '</p><p>' + esc(RF_X[f.n]) + '</p>', 'ok', '.tray');
          if (!left) { $$('.tray .chip', b).forEach(function (c) { c.disabled = true; c.classList.add('used'); }); x.win('Alle Steckbriefe komplett!'); }
        } else {
          wrong(x, chip, f.n + ' – ' + colName + ': ' + f[c] + '.', chip.dataset.t + ' passt nicht zu „' + f.n + ' · ' + colName + '“.');
          info(b, '<p class="xi-t">„' + esc(chip.dataset.t) + '“ passt nicht zu <b>' + esc(f.n) + '</b> · ' + esc(colName) + '.</p><p><b>' + esc(f.n) + '</b> = ' + esc(f.lang) + '. ' + esc(RF_X[f.n]) + '</p>', 'bad', '.tray');
        }
      });
      x.status(left + ' Merkmale zu verteilen.');
    }
  });

  /* =====================================================================
     5. Begriffs-Memory
     ===================================================================== */
  var TERMS = [
    ['Konstitutive Entscheidung', 'grundlegende Führungsentscheidung, einmalig oder sehr selten (z. B. Rechtsform, Standort)'],
    ['Kartell', 'vertragliche Absprache zur Wettbewerbsbeschränkung'],
    ['Joint Venture', 'gemeinsam gegründetes, rechtlich selbständiges Gemeinschaftsunternehmen'],
    ['Fusion', 'zwei Unternehmen werden zu einem – beide verlieren ihre Selbständigkeit'],
    ['Konzern', 'rechtlich selbständige Unternehmen unter einheitlicher Leitung'],
    ['Due Diligence', 'sorgfältige Prüfung des Kaufobjekts vor einer M&A-Transaktion'],
    ['Liquidation', 'freiwillige Beendigung und Abwicklung eines Unternehmens'],
    ['Homo oeconomicus', 'streng rationale Kunstfigur, nur auf den eigenen Vorteil bedacht'],
    ['Maximumprinzip', 'gegebener Input → möglichst großer Output'],
    ['Minimumprinzip', 'gegebener Output → möglichst geringer Input'],
    ['Erfahrungsobjekt der BWL', 'der Betrieb'],
    ['Erkenntnisobjekt der BWL', 'das Wirtschaften'],
    ['Stabstelle', 'bereitet Entscheidungen vor, hat aber keine Weisungsbefugnis'],
    ['Leitungsspanne', 'Anzahl der direkt unterstellten Stellen'],
    ['Matrixorganisation', 'Stelle im Fadenkreuz von Sparten- und Funktionsleitung'],
    ['Management by Exception', 'Führung greift nur in Ausnahmefällen ein'],
    ['Management by Objectives', 'Führung über gemeinsam vereinbarte Ziele'],
    ['Stammpersonal', 'Mitarbeiter, die auch bei Bedarfsrückgang nicht gekündigt werden sollen'],
    ['Akkordlohn', 'Verdienst hängt von der produzierten Menge ab'],
    ['Leerkosten', 'ungenutzter Teil der Fixkosten bei geringer Auslastung'],
    ['Grenzkosten', 'Kosten der letzten produzierten Einheit (K′)'],
    ['Fixkostendegression', 'Stückkosten sinken, wenn die Menge steigt'],
    ['Just-in-Time', '„rollendes Lager“: Material kommt genau dann, wenn es gebraucht wird'],
    ['ABC-Analyse', 'Material nach Wertanteil ordnen – A-Güter ≈ 80 % des Werts'],
    ['Selbstfinanzierung', 'Gewinne einbehalten und reinvestieren (Thesaurierung)'],
    ['Kapitalwert', 'Summe aller auf heute (t₀) abgezinsten Zahlungen'],
    ['Cash-to-Cash-Periode', 'Zeit zwischen Zahlung an Lieferanten und Zahlung vom Kunden'],
    ['EVA', 'Ergebnis minus Kapitalkosten = betrieblicher Übergewinn'],
    ['Nash-Gleichgewicht', 'kein Spieler will einseitig von seiner Strategie abweichen'],
    ['Vision', 'begeisterndes, aber realisierbares Zukunftsbild'],
    ['Gegenstromverfahren', 'erst Rahmenplan top-down, dann Detailpläne bottom-up'],
    ['Cash Cow', 'niedriges Marktwachstum, hoher relativer Marktanteil'],
    ['Question Mark', 'hohes Marktwachstum, niedriger relativer Marktanteil'],
    ['Open Innovation', 'Innovationsprozess für Kunden, Hochschulen und Partner öffnen'],
    ['Prinzipal', 'Auftraggeber mit unvollkommener Information über den Agenten'],
    ['Transaktionskosten', 'Kosten für Anbahnung, Vereinbarung, Abwicklung, Kontrolle, Anpassung'],
    ['Predictive Maintenance', 'Wartung nach dem tatsächlichen Zustand, erkannt aus Sensordaten'],
    ['Automation Bias', 'zu viel Vertrauen in die Vorschläge einer KI'],
    ['Realisationsprinzip', 'Ertrag gilt erst bei abgeschlossener Transaktion als realisiert'],
    ['Lenkung (Systemtheorie)', 'Kombination aus Steuerung und Regelung']
  ];
  reg({
    id: 'begriffe', name: 'Begriffs-Memory', short: 'Begriff ↔ Definition', c: ['#ff9ad5', '#db2777'], par: 80,
    how: 'Decke immer zwei Karten auf. Findest du einen Begriff und seine passende Erklärung, bleiben beide offen.',
    make: function (b, x) {
      var pairs = [4, 6, 8][x.level - 1], set = U.shuffle(TERMS.slice()).slice(0, pairs);
      var deck = [];
      set.forEach(function (p, i) { deck.push({ id: i, t: p[0], term: true }); deck.push({ id: i, t: p[1], term: false }); });
      U.shuffle(deck);
      b.innerHTML = '<div class="bw bw-mem" style="--n:' + (pairs > 4 ? 4 : 4) + '">' + deck.map(function (d, i) {
        return '<button type="button" class="tcard' + (d.term ? ' term' : ' def') + '" data-i="' + i + '" aria-label="Karte ' + (i + 1) + ', verdeckt"><span class="tc-in"><span class="tc-back" aria-hidden="true">' + U.icon('g-begriffe') + '</span><span class="tc-front">' + esc(d.t) + '</span></span></button>';
      }).join('') + '</div>';
      var open = [], found = 0, lock = false, tries = 0;
      x.solution(function () {
        return '<ul class="sol-l">' + set.map(function (p) { return '<li><b>' + esc(p[0]) + '</b>: ' + esc(p[1]) + (TERM_BSP[p[0]] ? '<br><small>Beispiel: ' + esc(TERM_BSP[p[0]]) + '</small>' : '') + '</li>'; }).join('') + '</ul>';
      });
      b.addEventListener('click', function (e) {
        var el = e.target.closest('.tcard'); if (!el || lock || x.isDone() || el.classList.contains('up')) return;
        el.classList.add('up'); x.sfx.tap(); open.push(el);
        var d = deck[+el.dataset.i]; el.setAttribute('aria-label', (d.term ? 'Begriff: ' : 'Erklärung: ') + d.t);
        if (open.length < 2) return;
        tries++;
        var a = deck[+open[0].dataset.i], c = deck[+open[1].dataset.i];
        if (a.id === c.id && a.term !== c.term) {
          open.forEach(function (o) { o.classList.add('match'); }); open = []; found++; x.sfx.ok();
          x.status(set[a.id][0] + ': ' + set[a.id][1], 'ok');
          info(b, '<p class="xi-t"><b>' + esc(set[a.id][0]) + '</b>: ' + esc(set[a.id][1]) + '</p>' + bsp(TERM_BSP[set[a.id][0]]), 'ok', '.bw-mem');
          if (found === pairs) x.win('Alle ' + pairs + ' Paare gefunden!');
        } else {
          lock = true;
          x.timeout(function () { open.forEach(function (o) { o.classList.remove('up'); o.setAttribute('aria-label', 'Karte ' + (+o.dataset.i + 1) + ', verdeckt'); }); open = []; lock = false; }, 1500);
          x.status(found + ' von ' + pairs + ' Paaren · ' + tries + ' Versuche');
          var tc = a.term ? a : c.term ? c : null;
          info(b, '<p class="xi-calc">Kein Paar.</p>' + (tc ? '<p class="xi-t"><b>' + esc(set[tc.id][0]) + '</b> bedeutet: ' + esc(set[tc.id][1]) + '</p>' + bsp(TERM_BSP[set[tc.id][0]]) : '<p>Du hast zwei Erklärungen aufgedeckt – ein Paar besteht aus einem Begriff und seiner Erklärung.</p>'), 'bad', '.bw-mem');
        }
      });
      x.status('0 von ' + pairs + ' Paaren');
    }
  });

  /* =====================================================================
     6. Sortiermaschine – Begriffe in Fächer sortieren
     ===================================================================== */
  var SORTS = [
    { t: 'Finanzierungsarten', grid: 2, b: ['Beteiligungsfinanzierung|außen · eigen', 'Kreditfinanzierung|außen · fremd', 'Selbstfinanzierung|innen · eigen', 'Rückstellungsfinanzierung|innen · fremd'],
      note: 'Finanzierungsmatrix: Außen + Eigen = Beteiligung · Außen + Fremd = Kredit · Innen + Eigen = Selbstfinanzierung (Thesaurierung) · Innen + Fremd = Rückstellungen.',
      i: [['Neue Aktien ausgeben', 0], ['Neuer Gesellschafter zahlt eine Einlage', 0], ['Kommanditist steigt mit Kapital ein', 0], ['Bankdarlehen aufnehmen', 1], ['Anleihe (Schuldverschreibung) ausgeben', 1], ['Lieferantenkredit nutzen', 1],
        ['Gewinn wird nicht ausgeschüttet, sondern reinvestiert', 2], ['Gewinnthesaurierung', 2], ['Pensionsrückstellungen bilden', 3], ['Rückstellung für einen Rechtsstreit bilden', 3]] },
    { t: 'Standortfaktoren', b: ['harter Faktor|messbar', 'weicher Faktor|schwer messbar'],
      note: 'Harte Standortfaktoren sind messbar (Kosten, Steuern, Infrastruktur); weiche betreffen Image, Lebensqualität, Politik, Demografie.',
      i: [['Transportkosten', 0], ['Lohnkosten', 0], ['Grundstückspreise', 0], ['Gewerbesteuer-Hebesatz', 0], ['Verkehrsanbindung', 0], ['Subventionen', 0], ['Energiekosten', 0], ['Umweltauflagen', 0],
        ['Standortimage', 1], ['Lebensqualität', 1], ['Kulturangebot', 1], ['Politische Situation', 1], ['Kaufkraft der Bevölkerung', 1], ['Demografie', 1]] },
    { t: 'Sachziel oder Formalziel?', b: ['Sachziel|Was?', 'Formalziel|Nach welchen Regeln?'],
      note: 'Sachziele sagen, WAS produziert wird (Art, Menge, Qualität, Ort, Zeit); Formalziele sind Umsatz-, Kosten-, Gewinn-, Rentabilitäts- und Liquiditätsziele.',
      i: [['10.000 E-Bikes pro Jahr herstellen', 0], ['Ausschussquote unter 1 %', 0], ['Neue Filiale in Köln eröffnen', 0], ['Lieferung innerhalb von 24 Stunden', 0], ['Neues Modell bis März entwickeln', 0],
        ['Umsatz um 5 % steigern', 1], ['Kosten um 10 % senken', 1], ['Eigenkapitalrentabilität von 12 %', 1], ['Jederzeit zahlungsfähig bleiben', 1], ['Gewinn maximieren', 1]] },
    { t: 'Richtung von Zusammenschlüssen', b: ['horizontal|gleiche Stufe', 'vertikal|vor- oder nachgelagerte Stufe', 'konglomerat|andere Branche'],
      note: 'Horizontal = gleiche Produktionsstufe · vertikal = vor-/nachgelagerte Stufe (Rückwärts-/Vorwärtsintegration) · konglomerat = branchenfremd (Risikostreuung).',
      i: [['Brauerei kauft eine andere Brauerei', 0], ['Zwei Autohersteller fusionieren', 0], ['Supermarktkette übernimmt Konkurrenten', 0], ['Autohersteller kauft Reifenlieferanten', 1], ['Molkerei übernimmt Supermärkte', 1], ['Bäckerei kauft eine Mühle', 1],
        ['Versicherer kauft ein Modelabel', 2], ['Autobauer übernimmt eine Hotelkette', 2], ['Elektrokonzern kauft Lebensmittelhersteller', 2]] },
    { t: 'Kooperation oder Konzentration?', b: ['Kooperation|bleiben rechtlich selbständig', 'Konzentration|Verlust der Selbständigkeit'],
      note: 'Kooperation: freiwillig, rechtlich selbständig (Kartell, Konsortium, Joint Venture). Konzentration: Verlust wirtschaftlicher/rechtlicher Selbständigkeit (Beteiligung, Konzern, Fusion).',
      i: [['Kartell', 0], ['Joint Venture', 0], ['Konsortium für einen Großauftrag', 0], ['Arbeitsgemeinschaft', 0], ['Interessengemeinschaft', 0], ['Fusion', 1], ['Konzern', 1], ['Mehrheitsbeteiligung', 1], ['Unterordnungskonzern', 1]] },
    { t: 'Ordentlich oder neutral?', b: ['ordentlich|Kerngeschäft, nachhaltig', 'neutral|betriebsfremd, außergewöhnlich, periodenfremd'],
      note: 'Neutral = betriebsfremd, außergewöhnlich oder periodenfremd (z. B. Spekulation, Brand, Anlagenverkauf über/unter Buchwert); ordentlich = Kerngeschäft.',
      i: [['Umsatzerlöse', 0], ['Personalaufwand', 0], ['Materialaufwand', 0], ['Energieaufwand', 0], ['Bestandsmehrung an Fertigerzeugnissen', 0],
        ['Spekulationsgewinn mit Aktien', 1], ['Brandschaden in der Halle', 1], ['Anlage über Buchwert verkauft', 1], ['Anlage unter Buchwert verkauft', 1], ['Schuldenerlass', 1]] },
    { t: 'BCG-Matrix', grid: 2, b: ['Question Mark|hohes Wachstum · niedriger Anteil', 'Star|hohes Wachstum · hoher Anteil', 'Poor Dog|niedriges Wachstum · niedriger Anteil', 'Cash Cow|niedriges Wachstum · hoher Anteil'],
      note: 'BCG: Question Mark (Wachstum hoch, Anteil niedrig) · Star (beides hoch) · Cash Cow (Wachstum niedrig, Anteil hoch → Geldquelle) · Poor Dog (beides niedrig).',
      i: [['Meist in der Einführungsphase, Zukunft ungewiss', 0], ['Braucht Investitionen, um sich zu entscheiden', 0], ['Hohe Investitionen, um die Position zu halten', 1], ['Wachstumsmarkt, Marktführer', 1],
        ['Produkt wird kaum noch benötigt', 2], ['Kandidat für die Einstellung', 2], ['Liefert Geld bei kaum Investitionen', 3], ['Gesättigter Markt, Marktführer', 3]] },
    { t: 'SWOT eines E-Bike-Start-ups', grid: 2, b: ['Stärke|intern, positiv', 'Schwäche|intern, negativ', 'Chance|extern, positiv', 'Risiko|extern, negativ'],
      note: 'SWOT: Stärken/Schwächen liegen im Unternehmen (intern), Chancen/Risiken kommen aus der Umwelt (extern).',
      i: [['Patentierter Akku mit großer Reichweite', 0], ['Starke Marke bei jungen Kunden', 0], ['Kleines Vertriebsnetz', 1], ['Abhängig von einem einzigen Lieferanten', 1],
        ['Staatliche Förderung für E-Mobilität', 2], ['Trend zum Pendeln mit dem Rad', 2], ['Neue Billig-Konkurrenz aus Asien', 3], ['Steigende Lithiumpreise', 3]] },
    { t: 'EU AI Act – Risikoklassen', grid: 2, b: ['verboten|unannehmbares Risiko', 'hohes Risiko|strenge Pflichten', 'begrenztes Risiko|Transparenzpflicht', 'minimales Risiko|keine Pflichten'],
      note: 'AI Act: verboten (Social Scoring, Emotionserkennung am Arbeitsplatz) · hoch (Recruiting, Kreditwürdigkeit, Bildung) · begrenzt (Chatbots, Deepfakes kennzeichnen) · minimal (Spamfilter, Spiele).',
      i: [['Social Scoring', 0], ['Emotionserkennung am Arbeitsplatz', 0], ['KI-Vorauswahl von Bewerbungen', 1], ['KI prüft die Kreditwürdigkeit', 1], ['KI bewertet Prüfungen', 1],
        ['Chatbot im Kundenservice', 2], ['Deepfake-Video', 2], ['Spamfilter', 3], ['KI-Gegner in einem Videospiel', 3]] },
    { t: 'Planungsebenen', b: ['strategisch|≥ 5 Jahre', 'taktisch|2–5 Jahre', 'operativ|max. 1 Jahr'],
      note: 'Strategisch (≥ 5 J., Erfolgspotenziale) · taktisch (2–5 J., Kapazitäten, Programm, Stammpersonal) · operativ (≤ 1 J., Feinplanung bei gegebener Kapazität).',
      i: [['Markteintritt in China', 0], ['Neues Geschäftsfeld erschließen', 0], ['Produktion ins Ausland verlagern', 0], ['Produktionsprogramm festlegen', 1], ['Stammpersonal planen', 1], ['Langfristige Lieferverträge', 1],
        ['Maschinenbelegung', 2], ['Bestellmengen festlegen', 2], ['Zusatzauftrag annehmen?', 2]] },
    { t: 'Personalbeschaffung', b: ['intern|aus dem eigenen Betrieb', 'extern|vom Arbeitsmarkt'],
      note: 'Intern: schnell, günstig, Fähigkeiten bekannt (Risiko Betriebsblindheit). Extern: neue Ideen, aber teurer und langsamer.',
      i: [['Innerbetriebliche Stellenanzeige', 0], ['Überstunden (Mehrarbeit)', 0], ['Personalentwicklung', 0], ['Urlaubsverschiebung', 0], ['Agentur für Arbeit', 1], ['Personalagentur', 1], ['Stellenanzeige im Internet', 1], ['Personalleasing', 1]] },
    { t: 'Fixe oder variable Kosten?', b: ['fixe Kosten|fallen auch bei Menge 0 an', 'variable Kosten|hängen von der Menge ab'],
      note: 'K = K_f + K_v(m): Fixkosten (Bereitschaftskosten) fallen auch bei Ausbringung null an, variable Kosten steigen mit der Menge.',
      i: [['Miete für die Halle', 0], ['Gehalt der Geschäftsführerin', 0], ['Versicherungsbeitrag', 0], ['Zinsen für ein Darlehen', 0], ['Rohstoffverbrauch', 1], ['Akkordlöhne', 1], ['Verpackung je Stück', 1], ['Versandkosten je Paket', 1]] },
    { t: 'Innovationsgrad', b: ['inkrementell|kontinuierliche Verbesserung', 'radikal|etwas komplett Neues'],
      note: 'Inkrementell = Verbesserung mit geringer Unsicherheit; radikal = etwas Neues mit hoher Unsicherheit (disruptiv, wenn es Bestehendes verdrängt).',
      i: [['Bessere Smartphone-Kamera', 0], ['Formulierungshilfe im Office-Programm', 0], ['Genauere Absatzprognose', 0], ['Analoges Formular wird digital', 0], ['Erstes Smartphone', 1], ['Auto statt Pferdekutsche', 1], ['AlphaFold sagt Proteinstrukturen vorher', 1]] },
    { t: 'Kontrollarten', b: ['Realisationskontrolle|Soll ↔ Ist', 'Zeitreihen-/Betriebsvergleich|Ist ↔ Ist', 'Prämissenkontrolle|Wird ↔ Ist', 'Zielkontrolle|Soll ↔ Soll', 'Fortschrittskontrolle|Soll ↔ Wird'],
      note: 'Kontrollarten: Soll/Ist = Realisation · Ist/Ist = Zeitreihen-/Betriebsvergleich · Wird/Ist = Prämissen · Soll/Soll = Ziel · Soll/Wird = Fortschritt.',
      i: [['Geplanter Umsatz vs. tatsächlicher Umsatz', 0], ['Umsatz 2025 vs. Umsatz 2026', 1], ['Erwartete Konjunktur vs. eingetretene Konjunktur', 2], ['Passen die Planziele der Bereiche zusammen?', 3], ['Wird das Projekt den Plan noch erreichen?', 4]] }
  ];
  reg({
    id: 'sortieren', name: 'Sortiermaschine', short: 'Begriffe in Fächer', c: ['#86efac', '#16a34a'], par: 70,
    how: 'Sortiere jede Karte in das richtige Fach – ziehen oder erst Karte, dann Fach antippen.',
    make: function (b, x) {
      var L = x.level, pool = SORTS.filter(function (s) { return L === 1 ? s.b.length <= 3 && s.t !== 'Kontrollarten' : true; });
      var S = U.pick(pool), n = Math.min(S.i.length, [6, 8, 10][L - 1]);
      var picked = U.shuffle(S.i.slice()).slice(0, n), left = n;
      var cols = S.grid || Math.min(S.b.length, 3);
      b.innerHTML = '<div class="bw bw-sort"><span class="eyebrow">' + esc(S.t) + '</span><div class="tray">' + picked.map(function (it, i) {
        return '<button type="button" class="chip" data-k="' + it[1] + '" data-i="' + i + '">' + esc(it[0]) + '</button>';
      }).join('') + '</div><div class="bins" style="--c:' + cols + '">' + S.b.map(function (bb, k) {
        var p = bb.split('|');
        return '<div class="bin"' + zoneAttrs(String(k), p[0]) + '><div class="bin-h"><b>' + esc(p[0]) + '</b>' + (p[1] ? '<small>' + esc(p[1]) + '</small>' : '') + '</div><ul class="bin-l"></ul></div>';
      }).join('') + '</div></div>';
      x.solution(function () {
        return '<div class="sol-bins">' + S.b.map(function (bb, k) {
          var p = bb.split('|'), its = picked.filter(function (it) { return it[1] === k; });
          return '<div><h4>' + esc(p[0]) + (p[1] ? ' <small>' + esc(p[1]) + '</small>' : '') + '</h4><ul class="sol-l">' + (its.length ? its.map(function (it) { return '<li>' + esc(it[0]) + '</li>'; }).join('') : '<li><small>diesmal nichts</small></li>') + '</ul></div>';
        }).join('') + '</div>' + merke(S.note);
      });
      dnd(b, x, function (chip, z) {
        var k = +z.dataset.zone, it = picked[+chip.dataset.i];
        if (+chip.dataset.k === k) {
          var li = document.createElement('li'); li.textContent = it[0]; $('.bin-l', z).appendChild(li); chip.remove(); left--; x.sfx.ok();
          x.status(left ? 'Richtig! Noch ' + left + '.' : '', 'ok');
          var bp = S.b[k].split('|');
          info(b, '<p class="xi-t">„' + esc(it[0]) + '“ → <b>' + esc(bp[0]) + '</b>' + (bp[1] ? ' (' + esc(bp[1]) + ')' : '') + '</p><p class="xi-sm">' + esc(S.note) + '</p>', 'ok', '.tray');
          if (!left) x.win('Alles einsortiert!');
        } else {
          wrong(x, chip, S.note, '„' + it[0] + '“ gehört woanders hin. ' + S.note);
          var zp = S.b[k].split('|');
          info(b, '<p class="xi-t">„' + esc(it[0]) + '“ gehört nicht zu <b>' + esc(zp[0]) + '</b>' + (zp[1] ? ' (' + esc(zp[1]) + ')' : '') + '.</p><p class="xi-sm">' + esc(S.note) + '</p>', 'bad', '.tray');
        }
      });
      x.status(left + ' Karten zu sortieren.');
    }
  });

  /* =====================================================================
     7. Reihenfolge – Abläufe in die richtige Ordnung bringen
     ===================================================================== */
  var SEQS = [
    { t: 'Ablauf einer M&A-Transaktion', s: ['Vorbereitung', 'Due Diligence (Prüfung)', 'Vertragsverhandlung und -unterzeichnung', 'Vollzug und Integration'] },
    { t: 'Risikomanagement', s: ['Risikoidentifikation', 'Risikobewertung', 'Risikosteuerung', 'Risikokontrolle'] },
    { t: 'Informationen: von der Basis zur Entscheidung', s: ['Generierung (jeder Geschäftsvorfall)', 'Datenauswahl und -transfer', 'Speicherung im Data Warehouse', 'Berichterstellung'] },
    { t: 'Innovationsprozess', s: ['Ideengenerierung', 'Ideenbewertung (Machbarkeitsstudie)', 'Entwicklung', 'Tests', 'Einführung'] },
    { t: 'Maslow – von unten nach oben', s: ['Grundbedürfnisse', 'Sicherheitsbedürfnisse', 'Soziale Bedürfnisse', 'Wertschätzung', 'Selbstverwirklichung'] },
    { t: 'Gartner Hype Cycle', s: ['Technologischer Auslöser', 'Gipfel der überzogenen Erwartungen', 'Tal der Enttäuschungen', 'Pfad der Erleuchtung', 'Plateau der Produktivität'] },
    { t: 'Adoptionskurve nach Rogers', s: ['Innovators (2,5 %)', 'Early Adopters (13,5 %)', 'Early Majority (34 %)', 'Late Majority (34 %)', 'Laggards (16 %)'] },
    { t: 'Prozess der Unternehmensführung', s: ['Zielfestlegung', 'Planung', 'Entscheidung', 'Ausführung', 'Kontrolle'] },
    { t: 'Gründung nach IHK', s: ['Business Plan erstellen', 'Genehmigungen einholen', 'Finanzierung sichern', 'Namen finden, Markenrechte prüfen', 'Anmelden (Gewerbe, Steuer, Register)'] },
    { t: 'E-Rechnung mit KI', s: ['E-Rechnung geht ein', 'Automatische Erfassung', 'KI-Kontierungsvorschlag', 'Prüfung auf Auffälligkeiten', 'Freigabe, Buchung, Zahlung'] },
    { t: 'Produktlebenszyklus', s: ['Entwicklung', 'Einführung', 'Wachstum', 'Reife', 'Sättigung', 'Rückgang'] },
    { t: 'Design Thinking', s: ['Verstehen', 'Beobachten', 'Standpunkt definieren', 'Ideen finden', 'Prototypen entwickeln', 'Testen'] },
    { t: 'Meilensteine der KI', s: ['1956 Dartmouth-Konferenz', '1997 Deep Blue schlägt Kasparow', '2012 Durchbruch Deep Learning', '2017 Transformer-Architektur', '2022 ChatGPT', '2025/26 KI-Agenten'] },
    { t: 'Theorien der Unternehmensführung (zeitlich)', s: ['Wissenschaftliche Betriebsführung (Taylor)', 'Produktivitätsorientierter Ansatz', 'Entscheidungstheorie', 'Industrieökonomie', 'Ressourcenorientierter Ansatz', 'Neue Institutionenökonomie'] },
    { t: 'Liquidation einer GmbH', s: ['Auflösungsbeschluss zum Handelsregister', 'Bekanntmachung im Bundesanzeiger', 'Firmenzusatz „i. L.“', 'Liquidationseröffnungsbilanz', 'Laufende Geschäfte beenden', 'Gläubiger befriedigen', 'Vermögen zu Geld machen', 'Ein Sperrjahr abwarten', 'Ausschüttung und Löschung'] },
    { t: 'GuV nach dem Gesamtkostenverfahren', s: ['Umsatzerlöse', '± Bestandsveränderungen', '+ andere aktivierte Eigenleistungen', '+ sonstige betriebliche Erträge', '− Materialaufwand', '− Personalaufwand', '− Abschreibungen', '− sonstige betriebliche Aufwendungen', '= Betriebsergebnis (EBIT)'] }
  ];
  reg({
    id: 'reihenfolge', name: 'Reihenfolge', short: 'Abläufe ordnen', c: ['#7dd3fc', '#2563eb'], par: 50,
    how: 'Tippe die Schritte in der richtigen Reihenfolge an. Ein falscher Schritt wackelt – überlege, was davor passieren muss.',
    make: function (b, x) {
      var L = x.level, pool = SEQS.filter(function (s) { return L === 1 ? s.s.length <= 5 : L === 2 ? s.s.length >= 5 && s.s.length <= 6 : s.s.length >= 6; });
      var S = U.pick(pool), order = U.shuffle(U.seq(S.s.length)), pos = 0, streak = 0;
      b.innerHTML = '<div class="bw bw-seq"><span class="eyebrow">' + esc(S.t) + '</span><ol class="seq-done"></ol><div class="seq-pool">' +
        order.map(function (k) { return '<button type="button" class="chip" data-k="' + k + '">' + esc(S.s[k]) + '</button>'; }).join('') + '</div></div>';
      var doneList = $('.seq-done', b);
      x.solution(function () {
        return '<p><b>' + esc(S.t) + '</b> – richtige Reihenfolge:</p><ol class="sol-l">' + S.s.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' + (SEQ_X[S.t] ? merke(SEQ_X[S.t]) : '');
      });
      b.addEventListener('click', function (e) {
        var el = e.target.closest('.chip'); if (!el || x.isDone() || el.disabled) return;
        var k = +el.dataset.k;
        if (k === pos) {
          var li = document.createElement('li'); li.innerHTML = '<span class="num">' + (pos + 1) + '</span>' + esc(S.s[k]); doneList.appendChild(li);
          el.remove(); pos++; streak = 0; x.sfx.tone(440 + pos * 50, 0.08, 'triangle', 0.06);
          $$('.chip.cue', b).forEach(function (c) { c.classList.remove('cue'); });
          x.status(pos + ' von ' + S.s.length);
          info(b, '<p class="xi-t">Schritt ' + pos + ': <b>' + esc(S.s[k]) + '</b></p><p class="xi-sm">' + esc(SEQ_X[S.t] || '') + '</p>', 'ok');
          if (pos === S.s.length) x.win(S.t + ' – komplett!');
        } else {
          streak++;
          wrong(x, el, S.t + ': ' + S.s.join(' → '), 'Noch nicht – vorher kommt etwas anderes.');
          info(b, '<p class="xi-t">„' + esc(S.s[k]) + '“ kommt erst ' + (k > pos ? 'später' : 'früher') + ' (Schritt ' + (k + 1) + ').</p><p class="xi-sm">' + esc(SEQ_X[S.t] || '') + '</p>', 'bad');
          if (streak >= 2) { var c = $('.chip[data-k="' + pos + '"]', b); if (c) c.classList.add('cue'); }
        }
      });
      x.status('0 von ' + S.s.length);
    }
  });

  /* =====================================================================
     8. Rechen-Werkstatt – Klausurformeln anwenden
     ===================================================================== */
  function T(t, given, q, ans, unit, f, sol, tol) { return { t: t, given: given, q: q, ans: ans, unit: unit == null ? '€' : unit, f: f, sol: sol, tol: tol == null ? 0.01 : tol }; }
  var TASKS = {
    db: function () {
      var p = U.range(4, 16) * 5, kv = p - U.range(1, 6) * 5;
      return T('Deckungsbeitrag', [['Preis p', eur(p)], ['variable Stückkosten k_v', eur(kv)]], 'Wie hoch ist der Stückdeckungsbeitrag db?', p - kv, '€',
        'Deckungsbeitrag: db = p − k_v', 'db = ' + fmt(p) + ' − ' + fmt(kv) + ' = ' + eur(p - kv));
    },
    stueck: function () {
      var m = U.pick([2000, 4000, 5000, 8000, 10000]), kf = U.pick([5, 10, 12, 20, 25, 30, 50]), Kf = kf * m, kv = U.range(4, 20);
      return T('Stückkosten', [['Fixkosten K_f', eur(Kf)], ['variable Stückkosten k_v', eur(kv)], ['Menge m', fmt(m) + ' Stück']], 'Wie hoch sind die Stückkosten k?', kf + kv, '€',
        'Stückkosten: k = K_f / m + k_v', 'k = ' + fmt(Kf) + ' / ' + fmt(m) + ' + ' + fmt(kv) + ' = ' + fmt(kf) + ' + ' + fmt(kv) + ' = ' + eur(kf + kv));
    },
    gewinn: function () {
      var p = U.range(6, 16) * 5, kv = p - U.range(2, 6) * 5, m = U.range(2, 16) * 500, Kf = U.range(2, 12) * 5000, G = (p - kv) * m - Kf;
      return T('Gewinn', [['Preis p', eur(p)], ['k_v', eur(kv)], ['Menge m', fmt(m) + ' Stück'], ['Fixkosten K_f', eur(Kf)]], 'Wie hoch ist der Gewinn G?', G, '€',
        'Gewinn: G = (p − k_v) · m − K_f = DB − K_f', 'G = (' + fmt(p) + ' − ' + fmt(kv) + ') · ' + fmt(m) + ' − ' + fmt(Kf) + ' = ' + fmt((p - kv) * m) + ' − ' + fmt(Kf) + ' = ' + eur(G));
    },
    breakeven: function () {
      var db = U.range(2, 10) * 5, me = U.range(2, 20) * 250, Kf = db * me, p = db + U.range(2, 8) * 5;
      return T('Gewinnschwelle', [['Preis p', eur(p)], ['k_v', eur(p - db)], ['Fixkosten K_f', eur(Kf)]], 'Ab welcher Menge m wird Gewinn erzielt (G = 0)?', me, 'Stück',
        'Gewinnschwelle: G = 0 ⇔ db · m = K_f ⇔ m = K_f / (p − k_v)', 'm = ' + fmt(Kf) + ' / (' + fmt(p) + ' − ' + fmt(p - db) + ') = ' + fmt(Kf) + ' / ' + fmt(db) + ' = ' + fmt(me) + ' Stück');
    },
    akkord: function () {
      var ML = U.pick([14, 15, 16]), AZ = U.pick([10, 20, 25]), NL = U.pick([2, 3, 4, 5]), ist = Math.max(1, NL + U.range(-2, 2));
      var AR = r2(ML * (1 + AZ / 100)), GS = r2(AR / NL), SV = Math.max(r2(GS * ist), ML);
      return T('Akkordlohn', [['Mindestlohn ML', eur(ML) + '/h'], ['Akkordzuschlag AZ', AZ + ' % von ML'], ['Normalleistung NL', NL + ' Stück/h'], ['Istleistung', ist + ' Stück/h']], 'Wie hoch ist der Stundenverdienst SV?', SV, '€',
        'Akkordlohn: AR = ML + AZ; GS = AR / NL; SV = GS · Istleistung, aber mindestens ML',
        'AR = ' + fmt(ML) + ' + ' + fmt(r2(AR - ML)) + ' = ' + eur(AR) + '; GS = ' + fmt(AR) + ' / ' + NL + ' = ' + eur(GS) + '; SV = ' + fmt(GS) + ' · ' + ist + ' = ' + eur(r2(GS * ist)) + (SV === ML && GS * ist < ML ? ' < ML → ' + eur(ML) : ''), 0.02);
    },
    rente: function () {
      var cf = U.pick([40000, 60000, 80000, 100000, 120000]), i = U.pick([4, 5, 8, 10]), uw = r2(cf / (i / 100));
      return T('Shareholder Value (ewige Rente)', [['jährliche Ausschüttung E − A', eur(cf)], ['Kalkulationszins i', i + ' %']], 'Wie hoch ist der Unternehmenswert UW (Eigenkapital)?', uw, '€',
        'Ewige Rente: UW = (E − A) / i', 'UW = ' + fmt(cf) + ' / ' + fmt(i / 100) + ' = ' + eur(uw), 1);
    },
    eva: function () {
      var E = U.range(8, 18) * 500, A = E - U.range(6, 20) * 100, K = U.range(5, 20) * 1000, i = U.pick([5, 8, 10]), eva = r2(E - A - K * i / 100);
      return T('Economic Value Added', [['Erlöse E', eur(E)], ['operativer Aufwand A', eur(A)], ['betriebsnotwendiges Kapital K', eur(K)], ['Kapitalkostensatz i', i + ' %']], 'Wie hoch ist der EVA?', eva, '€',
        'EVA = (E − A) − K · i', 'EVA = (' + fmt(E) + ' − ' + fmt(A) + ') − ' + fmt(K) + ' · ' + fmt(i / 100) + ' = ' + fmt(E - A) + ' − ' + fmt(r2(K * i / 100)) + ' = ' + eur(eva));
    },
    roi: function () {
      var ur = U.pick([4, 5, 8, 10, 12, 20]), ku = U.pick([0.5, 1, 1.5, 2, 2.5]), Um = U.range(2, 20) * 100000, G = Um * ur / 100, GK = r2(Um / ku), roi = r2(ur * ku);
      return T('ROI (Du-Pont)', [['Gewinn G', eur(G)], ['Umsatz U', eur(Um)], ['Gesamtkapital GK', eur(GK)]], 'Wie hoch ist der ROI (in %)?', roi, '%',
        'ROI = G / GK = Umsatzrentabilität (G/U) · Kapitalumschlag (U/GK)', 'ROI = ' + fmt(ur) + ' % · ' + fmt(ku) + ' = ' + fmt(roi) + ' %', 0.05);
    },
    abzins: function () {
      var Z = U.pick([1000, 2000, 5000, 10000]), t = U.range(1, 3), f = [0, 0.909, 0.826, 0.751][t], up = Math.random() < 0.4;
      if (up) {
        var ev = r2(Z * Math.pow(1.1, t));
        return T('Aufzinsen', [['heutiger Betrag', eur(Z)], ['Zins i', '10 %'], ['Laufzeit', t + ' Jahr' + (t > 1 ? 'e' : '')]], 'Wie viel ist der Betrag nach ' + t + ' Jahr' + (t > 1 ? 'en' : '') + ' wert?', ev, '€',
          'Aufzinsen: Endwert = Betrag · (1 + i)^t', fmt(Z) + ' · 1,1^' + t + ' = ' + eur(ev), 1);
      }
      return T('Abzinsen', [['Zahlung in t' + t, eur(Z)], ['Zins i', '10 %'], ['Abzinsungsfaktoren', 't1 0,909 · t2 0,826 · t3 0,751']], 'Was ist die Zahlung heute (t0) wert?', r2(Z * f), '€',
        'Abzinsen: Barwert = Zahlung · 1 / (1 + i)^t', fmt(Z) + ' · ' + fmt(f, 3) + ' = ' + eur(r2(Z * f)), 1);
    },
    kapitalwert: function (L) {
      var n = L === 3 ? 3 : 2, F = [1, 0.909, 0.826, 0.751], a0 = -U.range(4, 12) * 100, cf = [a0], k0 = a0, parts = [fmt(a0)];
      for (var t = 1; t <= n; t++) { var c = U.range(1, 8) * 100; cf.push(c); k0 += c * F[t]; parts.push(fmt(c) + ' · ' + fmt(F[t], 3)); }
      k0 = r2(k0);
      return T('Kapitalwert', [['Zahlungen t0 … t' + n, cf.map(function (v) { return fmt(v); }).join(' / ') + ' €'], ['Zins i', '10 %'], ['Abzinsungsfaktoren', 't1 0,909 · t2 0,826' + (n === 3 ? ' · t3 0,751' : '')]],
        'Wie hoch ist der Kapitalwert K₀? (' + (k0 > 0 ? '' : '') + 'positiv = vorteilhaft)', k0, '€',
        'Kapitalwert: K₀ = Σ (E_t − A_t) · 1/(1 + i)^t; K₀ > 0 → Investition vorteilhaft', 'K₀ = ' + parts.join(' + ') + ' = ' + eur(k0) + (k0 > 0 ? ' → vorteilhaft' : ' → nicht vorteilhaft'), 2);
    },
    schaden: function () {
      var SH = U.pick([100000, 500000, 2000000, 3000000]), w = U.pick([0.01, 0.05, 0.1, 0.3]);
      return T('Risikobewertung', [['Schadenshöhe SH', eur(SH)], ['Eintrittswahrscheinlichkeit w', fmt(w * 100) + ' %']], 'Wie hoch ist der Erwartungswert des Schadens?', r2(SH * w), '€',
        'Risikobewertung: Erwartungswert = w · SH', fmt(w) + ' · ' + fmt(SH) + ' = ' + eur(r2(SH * w)));
    },
    geldverm: function () {
      var Z = U.range(2, 30) * 1000, F = U.range(5, 40) * 1000, V = U.range(3, 50) * 1000;
      return T('Geldvermögen', [['Zahlungsmittel', eur(Z)], ['Forderungen', eur(F)], ['Verbindlichkeiten', eur(V)]], 'Wie hoch ist das Geldvermögen?', Z + F - V, '€',
        'Geldvermögen = Zahlungsmittel + Forderungen − Verbindlichkeiten', fmt(Z) + ' + ' + fmt(F) + ' − ' + fmt(V) + ' = ' + eur(Z + F - V));
    },
    ust: function (L) {
      if (L === 1) {
        var a = U.range(10, 90) * 100, v = U.range(5, 60) * 100;
        return T('Umsatzsteuer-Zahllast', [['vereinnahmte Umsatzsteuer', eur(a)], ['gezahlte Vorsteuer', eur(v)]], 'Wie hoch ist die Zahllast ans Finanzamt?', a - v, '€',
          'USt-Zahllast = vereinnahmte USt − Vorsteuer', fmt(a) + ' − ' + fmt(v) + ' = ' + eur(a - v));
      }
      var Um = U.range(5, 40) * 1000, Ek = U.range(2, Math.floor(Um / 1000) - 1) * 1000, z = r2(0.19 * Um - 0.19 * Ek);
      return T('Umsatzsteuer-Zahllast', [['Netto-Verkäufe', eur(Um)], ['Netto-Einkäufe', eur(Ek)], ['Steuersatz', '19 %']], 'Wie hoch ist die Zahllast ans Finanzamt?', z, '€',
        'USt-Zahllast = vereinnahmte USt (19 % der Verkäufe) − Vorsteuer (19 % der Einkäufe)', fmt(r2(0.19 * Um)) + ' − ' + fmt(r2(0.19 * Ek)) + ' = ' + eur(z));
    },
    c2c: function () {
      var lag = U.range(2, 9) * 5, kz = U.pick([14, 21, 30, 45, 60]), lz = U.pick([10, 14, 21, 30]);
      return T('Cash-to-Cash-Periode', [['Lager-/Produktionsdauer', lag + ' Tage'], ['Kundenziel', kz + ' Tage'], ['Lieferantenziel', lz + ' Tage']], 'Wie lang ist die Cash-to-Cash-Periode?', lag + kz - lz, 'Tage',
        'Cash-to-Cash = Lagerdauer + Kundenziel − Lieferantenziel (möglichst gering halten!)', lag + ' + ' + kz + ' − ' + lz + ' = ' + (lag + kz - lz) + ' Tage');
    },
    bestell: function () {
      var B, Kf, p, q, m, t = 0;
      do { m = U.pick([100, 200, 400, 500, 1000]); p = U.pick([2, 4, 5, 10, 20]); q = U.pick([0.1, 0.2, 0.25]); B = U.pick([1000, 2000, 4000, 5000, 10000, 20000]); Kf = r2(m * m * p * q / (2 * B)); }
      while ((Kf % 1 !== 0 || Kf < 10 || Kf > 500) && t++ < 200);
      return T('Optimale Bestellmenge', [['Jahresbedarf B', fmt(B) + ' ME'], ['bestellfixe Kosten K_f', eur(Kf)], ['Preis p', eur(p) + '/ME'], ['Lager- & Zinskostensatz q', fmt(q * 100) + ' %']], 'Wie groß ist die optimale Bestellmenge?', m, 'ME',
        'Optimale Bestellmenge: m_opt = √(2 · B · K_f / (p · q))', '√(2 · ' + fmt(B) + ' · ' + fmt(Kf) + ' / (' + fmt(p) + ' · ' + fmt(q) + ')) = √' + fmt(m * m) + ' = ' + fmt(m) + ' ME', 0.5);
    },
    betrieb: function () {
      var E = U.range(25, 40) * 100, A = U.range(15, 22) * 100, n = U.range(1, 4) * 50, z = U.range(5, 12) * 100, be = E - A - n - z;
      return T('Betriebsergebnis', [['Erträge', eur(E)], ['Aufwendungen', eur(A)], ['davon neutrales Ergebnis', eur(n)], ['Zusatzkosten (kalk. Zinsen, Unternehmerlohn, Miete)', eur(z)]], 'Wie hoch ist das Betriebsergebnis?', be, '€',
        'Gesamtergebnis = Ertrag − Aufwand; − neutrales Ergebnis = ordentliches Ergebnis; − Zusatzkosten = Betriebsergebnis',
        fmt(E) + ' − ' + fmt(A) + ' = ' + fmt(E - A) + '; − ' + fmt(n) + ' = ' + fmt(E - A - n) + '; − ' + fmt(z) + ' = ' + eur(be));
    },
    hurwiczRow: function () {
      var lo = U.range(0, 12) * 10, hi = lo + U.range(3, 20) * 10, l = U.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), v = r2(lo * (1 - l) + hi * l);
      return T('Hurwicz-Wert einer Zeile', [['Zeilenminimum', fmt(lo)], ['Zeilenmaximum', fmt(hi)], ['Optimismusparameter λ', fmt(l)]], 'Wie hoch ist der Hurwicz-Wert?', v, '',
        RULES.hurwicz.note, fmt(lo) + ' · ' + fmt(r2(1 - l)) + ' + ' + fmt(hi) + ' · ' + fmt(l) + ' = ' + fmt(v));
    },
    laplaceRow: function () {
      var n = U.pick([3, 4]), r = [];
      for (var i = 0; i < n; i++) r.push(U.range(0, 25) * 10);
      var k = 0; while ((sum(r) / 10) % n !== 0 && k++ < n) r[n - 1] += 10;
      return T('Laplace-Wert einer Zeile', [['Ergebnisse von A1', r.map(function (v) { return fmt(v); }).join(' · ')]], 'Wie hoch ist der Laplace-Wert von A1?', sum(r) / n, '',
        RULES.laplace.note, RULES.laplace.calc(r));
    }
  };
  var TASK_LV = [
    ['db', 'stueck', 'abzins', 'schaden', 'geldverm', 'ust', 'hurwiczRow', 'laplaceRow', 'c2c'],
    ['gewinn', 'akkord', 'rente', 'eva', 'kapitalwert', 'ust', 'c2c', 'hurwiczRow', 'stueck', 'abzins'],
    ['breakeven', 'roi', 'bestell', 'betrieb', 'kapitalwert', 'eva', 'akkord', 'rente', 'gewinn', 'hurwiczRow']
  ];
  reg({
    id: 'rechnen', name: 'Rechen-Werkstatt', short: 'Formeln anwenden', c: ['#fca5a5', '#e11d48'], par: 110,
    how: 'Rechne die Klausuraufgaben aus der Formelsammlung: Deckungsbeitrag, Kapitalwert, EVA, Akkordlohn & Co. Bei einem Fehler gibt es zuerst die Formel, dann den Rechenweg.',
    make: function (b, x) {
      var L = x.level, n = L === 3 ? 4 : 3, kinds = U.shuffle(TASK_LV[L - 1].slice()).slice(0, n), k = 0, task, errs;
      function show() {
        task = TASKS[kinds[k]](L); errs = 0;
        b.innerHTML = '<div class="bw bw-calc"><div class="dots">' + U.seq(n).map(function (i) { return '<i class="' + (i < k ? 'ok' : i === k ? 'now' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="calc-card"><span class="eyebrow">' + esc(task.t) + '</span><dl class="given">' + task.given.map(function (g) { return '<div><dt>' + esc(g[0]) + '</dt><dd class="num">' + esc(g[1]) + '</dd></div>'; }).join('') + '</dl>' +
          '<p class="q">' + esc(task.q) + '</p><div class="calc-in"><input class="rin num" inputmode="decimal" autocomplete="off" aria-label="Ergebnis" placeholder="Ergebnis"><span class="unit">' + esc(task.unit) + '</span>' +
          '<button type="button" class="btn primary small" data-go>' + U.icon('i-check') + '<span>Prüfen</span></button></div><p class="hint" aria-live="polite"></p></div></div>';
        calculator(b); $('.rin', b).focus();
        x.status('Aufgabe ' + (k + 1) + ' von ' + n);
      }
      x.solution(function () {
        return '<p class="sol-q">' + esc(task.q) + '</p>' + tbl(['Gegeben', 'Wert'], task.given.map(function (g) { return [esc(g[0]), '<b>' + esc(g[1]) + '</b>']; })) +
          '<p><b>Formel:</b> ' + esc(task.f) + '</p><p><b>Rechenweg:</b> ' + esc(task.sol) + '</p>' +
          '<p class="sol-res">Ergebnis: <b>' + fmt(task.ans) + (task.unit ? ' ' + esc(task.unit) : '') + '</b></p>' +
          '<div class="sol-fx">' + fxHtml(task.t) + '</div>';
      });
      function next() { k++; if (k === n) x.win('Alle ' + n + ' Aufgaben gelöst!'); else show(); }
      function go() {
        if (x.isDone()) return;
        var inp = $('.rin', b), btn = $('[data-go]', b);
        if (btn.dataset.next) return next();
        var v = parseNum(inp.value);
        if (inp.value.trim() === '' || isNaN(v)) { x.status('Gib eine Zahl ein.', 'bad'); inp.focus(); return; }
        if (near(v, task.ans, task.tol)) {
          x.sfx.ok(); inp.disabled = true; inp.classList.add('good');
          $('.hint', b).textContent = task.sol; x.status('Richtig!', 'ok');
          btn.dataset.next = '1'; $('span', btn).textContent = k + 1 === n ? 'Fertig' : 'Weiter'; btn.focus();
          info(b, '<p class="xi-calc">Rechenweg: ' + esc(task.sol) + '</p>' + fxHtml(task.t), 'ok', null, true);
          return;
        }
        errs++; inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad');
        wrong(x, null, task.f, errs === 1 ? 'Noch nicht. Formel: ' + task.f : 'Rechenweg: ' + task.sol);
        info(b, fxHtml(task.t), 'bad', null, true);
        if (errs === 1) $('.hint', b).textContent = task.f;
        else { $('.hint', b).textContent = task.sol; inp.value = ''; inp.placeholder = 'jetzt du: ' + fmt(task.ans); }
        inp.focus();
      }
      b.addEventListener('click', function (e) { if (e.target.closest('[data-go]')) go(); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.classList.contains('rin')) { e.preventDefault(); go(); } });
      show();
    }
  });

  /* =====================================================================
     9. Formel-Baukasten
     ===================================================================== */
  var FORMS = [
    { l: 'Hu', r: [['min', '·', '(1 − λ)', '+', 'max', '·', 'λ'], ['max', '·', 'λ', '+', 'min', '·', '(1 − λ)']], d: ['μ', '(1 + λ)', '−'], n: 'Hurwicz-Regel' },
    { l: 'Laplace-Wert', r: [['Zeilensumme', '÷', 'Anzahl Zustände']], d: ['Zeilenmaximum', '·'], n: 'Laplace-Regel' },
    { l: 'K', r: [['K_f', '+', 'K_v(m)'], ['K_v(m)', '+', 'K_f']], d: ['·', 'k_v', '−'], n: 'Kostenfunktion' },
    { l: 'k', r: [['K', '÷', 'm']], d: ['K_f', '·', 'p'], n: 'Stückkosten' },
    { l: 'db', r: [['p', '−', 'k_v']], d: ['K_f', '+', 'm'], n: 'Stückdeckungsbeitrag' },
    { l: 'G', r: [['DB', '−', 'K_f']], d: ['+', 'db', 'k_v'], n: 'Gewinn' },
    { l: 'Abzinsungsfaktor', r: [['1', '÷', '(1 + i)^t']], d: ['(1 − i)^t', '·'], n: 'Abzinsen' },
    { l: 'UW', r: [['(E − A)', '÷', 'i']], d: ['·', 'K', '(1 + i)'], n: 'Ewige Rente' },
    { l: 'EVA', r: [['(E − A)', '−', 'K', '·', 'i']], d: ['+', 'EK', '÷'], n: 'Economic Value Added' },
    { l: 'ROI', r: [['Umsatzrentabilität', '·', 'Kapitalumschlag'], ['Kapitalumschlag', '·', 'Umsatzrentabilität']], d: ['+', 'Cashflow', 'EBIT'], n: 'ROI (Du-Pont)' },
    { l: 'Eigenkapital', r: [['Summe Aktiva', '−', 'Fremdkapital']], d: ['+', 'Umsatz', 'Anlagevermögen'], n: 'Bilanz (Aktiva = Passiva)' },
    { l: 'Geldvermögen', r: [['Zahlungsmittel', '+', 'Forderungen', '−', 'Verbindlichkeiten'], ['Forderungen', '+', 'Zahlungsmittel', '−', 'Verbindlichkeiten']], d: ['Eigenkapital', '·'], n: 'Geldvermögen' },
    { l: 'GS', r: [['AR', '÷', 'NL']], d: ['ML', '·', '+'], n: 'Akkordlohn: Geldsatz je Stück' },
    { l: 'USt-Zahllast', r: [['vereinnahmte USt', '−', 'Vorsteuer']], d: ['+', 'Einkommensteuer'], n: 'Umsatzsteuer' },
    { l: 'Schadenserwartung', r: [['w', '·', 'SH'], ['SH', '·', 'w']], d: ['+', 'σ', '÷'], n: 'Risikobewertung' },
    { l: 'Betriebsergebnis', r: [['Erlöse', '−', 'Kosten']], d: ['Erträge', 'Aufwendungen', '+'], n: 'Betriebsergebnis' },
    { l: 'Gesamtergebnis', r: [['Erträge', '−', 'Aufwendungen']], d: ['Erlöse', 'Kosten', '+'], n: 'Gesamtergebnis' },
    { l: 'Cash-to-Cash', r: [['Lagerdauer', '+', 'Kundenziel', '−', 'Lieferantenziel'], ['Kundenziel', '+', 'Lagerdauer', '−', 'Lieferantenziel']], d: ['·', 'Umsatz'], n: 'Cash-to-Cash-Periode' },
    { l: 'm_opt', r: [['√(', '2 · B · K_f', '÷', '(p · q)', ')']], d: ['B · p', '·'], n: 'Optimale Bestellmenge' },
    { l: 'EK · i', r: [['E', '−', 'A']], d: ['+', 'K'], n: 'Indifferenzbedingung' }
  ];
  reg({
    id: 'formel', name: 'Formel-Baukasten', short: 'Formeln zusammensetzen', c: ['#c4b5fd', '#7c3aed'], par: 70,
    how: 'Baue die Formel aus den Bausteinen zusammen: Tippe sie in der richtigen Reihenfolge an. Angetippte Bausteine im Formelfeld nimmst du mit einem Tipp wieder heraus. Vorsicht, nicht jeder Baustein gehört dazu!',
    make: function (b, x) {
      var L = x.level, n = [2, 3, 4][L - 1], pool = U.shuffle(FORMS.slice());
      if (Math.random() < 0.6) { var hu = pool.filter(function (f) { return f.l === 'Hu'; })[0]; pool.splice(pool.indexOf(hu), 1); pool.unshift(hu); }
      var list = pool.slice(0, n), k = 0, F, built;
      function show() {
        F = list[k]; built = [];
        var toks = F.r[0].concat(F.d.slice(0, L === 1 ? 1 : L === 2 ? 2 : 3));
        b.innerHTML = '<div class="bw bw-form"><div class="dots">' + U.seq(n).map(function (i) { return '<i class="' + (i < k ? 'ok' : i === k ? 'now' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="ftitle"><span class="eyebrow">' + esc(F.n) + '</span>' + qBtn() + '</div>' + (FX[FX_OF[F.n] || F.n] ? '<p class="fwas"><b>Was ist das?</b> ' + esc(FX[FX_OF[F.n] || F.n].was) + '</p>' : '') + '<div class="fline"><span class="flhs">' + esc(F.l) + ' =</span><div class="fslot" aria-label="Deine Formel"></div></div>' +
          '<div class="tray">' + U.shuffle(toks).map(function (t, i) { return '<button type="button" class="chip tok" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
          '<div class="row"><button type="button" class="btn ghost small" data-clear>' + U.icon('i-del') + '<span>Leeren</span></button><button type="button" class="btn primary small" data-ok>' + U.icon('i-check') + '<span>Prüfen</span></button></div></div>';
        x.status('Formel ' + (k + 1) + ' von ' + n);
      }
      x.solution(function () {
        return '<p><b>' + esc(F.n) + '</b></p><p class="sol-formula">' + esc(F.l) + ' = ' + esc(F.r[0].join(' ')) + '</p>' +
          (F.r.length > 1 ? '<p><small>Ebenfalls richtig: ' + F.r.slice(1).map(function (r) { return esc(F.l + ' = ' + r.join(' ')); }).join(' · ') + '</small></p>' : '') +
          '<p><small>Nicht dazu gehören: ' + esc(F.d.join(', ')) + '</small></p>' +
          '<div class="sol-fx">' + fxHtml(F.n) + '</div>';
      });
      function paint() {
        $('.fslot', b).innerHTML = built.map(function (el, i) { return '<button type="button" class="chip tok in" data-b="' + i + '">' + esc(el.textContent) + '</button>'; }).join('');
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-help]')) {
          var solved = !!$('.fslot.good', b);
          helpOpen({ title: F.n, text: F.n, topics: RR._det ? RR._det.topicsFor(F.n + ' ' + F.n + ' ' + (FX[FX_OF[F.n] || F.n] || { was: '' }).was, 3) : [],
            head: '<div class="hlp-q">' + fxHtml(F.n, { noFormula: !solved }) + (solved ? '' : '<p class="hlp-hint">Die fertige Formel siehst du, sobald du sie gebaut hast – oder über „Lösung zeigen“. Oben steht, was jeder Baustein bedeutet.</p>') + '</div>' });
          return;
        }
        if (x.isDone()) return;
        if (e.target.closest('[data-next]')) { if (k === n) x.win('Alle Formeln sitzen!'); else show(); return; }
        if ($('.fslot.good', b)) return;
        var t = e.target.closest('.chip.tok');
        if (t && !t.classList.contains('in') && !t.hidden) { built.push(t); t.hidden = true; x.sfx.tap(); paint(); return; }
        if (t && t.classList.contains('in')) { var el = built.splice(+t.dataset.b, 1)[0]; el.hidden = false; paint(); return; }
        if (e.target.closest('[data-clear]')) { built.forEach(function (q) { q.hidden = false; }); built = []; paint(); return; }
        if (e.target.closest('[data-ok]')) {
          var seq = built.map(function (q) { return q.textContent; }).join('|');
          if (F.r.some(function (r) { return r.join('|') === seq; })) {
            x.sfx.ok(); $('.fslot', b).classList.add('good'); x.status(F.l + ' = ' + F.r[0].join(' '), 'ok');
            k++; info(b, fxHtml(F.n) + nextBtn(k === n), 'ok', null, true); var nb = $('[data-next]', b); if (nb) nb.focus({ preventScroll: true });
          } else {
            wrong(x, $('.fslot', b), F.n + ': ' + F.l + ' = ' + F.r[0].join(' '), built.length ? 'Noch nicht richtig. Prüfe Reihenfolge und Bausteine.' : 'Tippe zuerst Bausteine an.');
            if (built.length) info(b, '<p class="xi-calc">Tipp – das bedeuten die Bausteine:</p>' + fxHtml(F.n, { noFormula: true }), 'bad', null, true);
          }
        }
      });
      show();
    }
  });

  /* =====================================================================
     10. Faktencheck – Stimmt’s? Falsche Karten kommen wieder
     ===================================================================== */
  var FACTS = [
    [1, 'Bei Ungewissheit sind die Eintrittswahrscheinlichkeiten der Umweltzustände unbekannt.', 'Genau: Risiko = Wahrscheinlichkeiten bekannt, Ungewissheit = unbekannt.'],
    [0, 'Die Laplace-Regel gewichtet jeden Umweltzustand mit seiner tatsächlichen Wahrscheinlichkeit.', 'Laplace unterstellt GLEICHE Wahrscheinlichkeiten → einfacher Zeilendurchschnitt.'],
    [1, 'Die Minimax-Regel ist die Regel des Pessimisten.', 'Ja: Sie schaut je Alternative auf den schlechtesten Fall und wählt davon den besten.'],
    [0, 'Bei der Minimax-Regel wählt man die Alternative mit dem kleinsten Zeilenminimum.', 'Falsch: Man wählt das GRÖSSTE der Zeilenminima.'],
    [1, 'Hurwicz mit λ = 0 führt zum gleichen Ergebnis wie Minimax.', 'Richtig: Hu = min · 1 + max · 0 = Zeilenminimum.'],
    [1, 'Hurwicz mit λ = 1 entspricht der Maximax-Regel.', 'Richtig: Hu = min · 0 + max · 1 = Zeilenmaximum.'],
    [0, 'Beim Hurwicz-Kriterium wird das Zeilenmaximum mit (1 − λ) gewichtet.', 'Falsch: Maximum · λ, Minimum · (1 − λ).'],
    [0, 'Das μ-Prinzip ist eine Entscheidungsregel bei Ungewissheit.', 'Falsch: μ-, (μ,σ)- und Bernoulli-Prinzip sind Regeln unter RISIKO (laut Dozent nicht klausurrelevant).'],
    [1, 'Eine Alternative, die von allen anderen dominiert wird, ist ineffizient.', 'Ja: Beispiel Unterlassungsalternative mit 0 in jedem Zustand.'],
    [1, 'In der Bilanz ist die Summe der Aktiva immer gleich der Summe der Passiva.', 'Ja – Aktiva = Passiva „muss immer gleich sein“.'],
    [0, 'Umsatzerlöse stehen auf der Aktivseite der Bilanz.', 'Falsch: Umsatzerlöse sind Erträge (Stromgröße) → GuV.'],
    [1, 'Die Passivseite zeigt, woher das Kapital stammt (Mittelherkunft).', 'Richtig. Die Aktivseite zeigt die Mittelverwendung.'],
    [0, 'Rückstellungen gehören zum Eigenkapital.', 'Falsch: Rückstellungen sind ungewisse Verbindlichkeiten → Fremdkapital.'],
    [1, 'Forderungen aus Lieferungen und Leistungen gehören zum Umlaufvermögen.', 'Richtig.'],
    [0, 'Ein Bankdarlehen steht auf der Aktivseite.', 'Falsch: Es ist Fremdkapital → Passivseite.'],
    [1, 'Eine Bilanz ist eine Stichtagsbetrachtung, die GuV betrachtet einen Zeitraum.', 'Richtig: Bestandsgrößen vs. Stromgrößen.'],
    [1, 'Kapitalgesellschaften müssen zusätzlich zu Bilanz und GuV einen Anhang und Lagebericht erstellen.', 'Richtig (HGB).'],
    [0, 'Das Mindestkapital einer GmbH beträgt 50.000 €.', 'Falsch: GmbH 25.000 €, AG 50.000 €, SE 120.000 €, UG 1 €.'],
    [1, 'Kommanditisten haften nur bis zur Höhe ihrer Einlage.', 'Merksatz: Komplementäre haften komplett, Kommanditisten nur bis zur Einlage.'],
    [0, 'In der KG leiten die Kommanditisten das Unternehmen.', 'Falsch: Leitung nur durch Komplementäre; Kommanditisten haben Kontrollrechte.'],
    [1, 'Bei der GmbH & Co. KG ist der Komplementär eine GmbH.', 'Ja – so wird die Haftung auf das GmbH-Vermögen beschränkt.'],
    [0, 'Der Vorstand einer AG ist an Weisungen der Hauptversammlung gebunden.', 'Falsch: Der Vorstand leitet in eigener Verantwortung und ist nicht weisungsgebunden.'],
    [1, 'In der Genossenschaft hat jedes Mitglied eine Stimme – unabhängig vom Kapitalanteil.', 'Richtig.'],
    [1, 'Die UG muss jährlich mindestens 25 % des Jahresüberschusses in eine Rücklage einstellen.', 'Richtig, bis zusammen mit dem Stammkapital 25.000 € erreicht sind.'],
    [0, 'Bei einer Umgründung werden die stillen Reserven übertragen, ohne aufgelöst zu werden.', 'Falsch: Bei der Umgründung (Liquidation + Einzelübertragung) müssen stille Reserven aufgelöst werden; bei der Umwandlung nicht.'],
    [0, 'Eine Liquidation ist immer unfreiwillig.', 'Falsch: Liquidation = freiwillig; Insolvenz = unfreiwillig.'],
    [1, 'Ein Kartell ist eine Form der Kooperation.', 'Ja: vertragliche Absprache, rechtlich selbständig – Ziel meist Wettbewerbsbeschränkung.'],
    [0, 'Bei einer Fusion bleiben beide Unternehmen rechtlich selbständig.', 'Falsch: Bei der Fusion entsteht EIN Unternehmen. Rechtlich selbständig unter einheitlicher Leitung = Konzern.'],
    [1, 'Kauft ein Autohersteller seinen Reifenlieferanten, ist das eine vertikale Rückwärtsintegration.', 'Richtig: Richtung Lieferant = rückwärts.'],
    [1, 'Das Erfahrungsobjekt der BWL ist der Betrieb, das Erkenntnisobjekt das Wirtschaften.', 'Richtig.'],
    [0, 'Beim Minimumprinzip ist der Input gegeben und der Output soll maximal sein.', 'Falsch: Das ist das Maximumprinzip. Minimumprinzip: Output gegeben, Input minimal.'],
    [1, 'Fixkosten fallen auch bei einer Ausbringungsmenge von null an.', 'Ja: K = K_f + K_v(m) – bei m = 0 bleibt K_f.'],
    [1, 'Mit steigender Menge sinken die fixen Stückkosten (Fixkostendegression).', 'Richtig: k_f = K_f / m.'],
    [0, 'Der Stückdeckungsbeitrag ist Preis minus Stückkosten (inkl. Fixkosten).', 'Falsch: db = p − k_v (nur variable Stückkosten).'],
    [1, 'Eine Investition ist nach der Kapitalwertmethode vorteilhaft, wenn K₀ > 0.', 'Richtig.'],
    [1, 'Beteiligungsfinanzierung ist Außen- und Eigenfinanzierung.', 'Richtig – z. B. Ausgabe neuer Aktien.'],
    [0, 'Selbstfinanzierung ist eine Form der Außenfinanzierung.', 'Falsch: Selbstfinanzierung (Gewinnthesaurierung) ist Innen- und Eigenfinanzierung.'],
    [1, 'Die Cash-to-Cash-Periode sollte möglichst gering gehalten werden.', 'Ja – laut Dozent ein Muss.'],
    [0, 'Ein Markt ist vollständig, wenn der Preis eines Zahlungsstroms für alle gleich ist.', 'Falsch: Das ist „vollkommen“. Vollständig = jeder beliebige Zahlungsstrom ist handelbar.'],
    [1, 'Erlöse minus Kosten ergeben das Betriebsergebnis.', 'Richtig. Ertrag − Aufwand = Gesamtergebnis.'],
    [0, 'Ein Spekulationsgewinn mit Aktien ist ein ordentlicher Ertrag eines Maschinenbauers.', 'Falsch: betriebsfremd → neutraler Ertrag.'],
    [1, 'Die Umsatzsteuer ist für Unternehmen ein durchlaufender Posten.', 'Richtig: Nur die Zahllast (USt − Vorsteuer) wird abgeführt; Träger ist der Endverbraucher.'],
    [0, 'Freiberufler wie Ärzte zahlen Gewerbesteuer.', 'Falsch: Freiberufler sind von der Gewerbesteuer ausgenommen.'],
    [1, 'Stabstellen haben keine Weisungsbefugnis.', 'Richtig: Sie bereiten Entscheidungen vor.'],
    [0, 'Im Einliniensystem hat jede Stelle mehrere Vorgesetzte.', 'Falsch: genau einen. Mehrere = Mehrliniensystem (z. B. Matrix).'],
    [1, 'Strategische Planung umfasst einen Zeitraum von mindestens 5 Jahren.', 'Richtig: taktisch 2–5 Jahre, operativ max. 1 Jahr.'],
    [1, 'Beim Gegenstromverfahren wird zuerst top-down ein Rahmen gesetzt und dann bottom-up detailliert.', 'Richtig.'],
    [0, 'Cash Cows haben ein hohes Marktwachstum.', 'Falsch: niedriges Wachstum, hoher relativer Marktanteil.'],
    [1, 'Die S-O-Strategie der SWOT-Analyse heißt „forcieren“ (Offensivstrategie).', 'Richtig.'],
    [0, 'Formalziele beschreiben, welche Produkte in welcher Menge hergestellt werden.', 'Falsch: Das sind Sachziele. Formalziele = Umsatz, Kosten, Gewinn, Rentabilität, Liquidität.'],
    [1, 'Im Nash-Gleichgewicht möchte kein Spieler einseitig abweichen.', 'Richtig.'],
    [0, 'Beim Akkordlohn erhält der Mitarbeiter immer nur Geldsatz mal Istleistung, auch wenn das unter dem Mindestlohn liegt.', 'Falsch: Der Mindestlohn ist garantiert.'],
    [1, 'Bei Management by Exception greift die Führung nur in Ausnahmefällen ein.', 'Richtig.'],
    [1, 'Die Leitungsspanne ist die Anzahl der direkt unterstellten Stellen.', 'Richtig; die Leitungstiefe ist die Zahl der Hierarchieebenen.'],
    [0, 'A-Güter machen in der ABC-Analyse etwa 80 % der Artenzahl aus.', 'Falsch: ca. 80 % des WERTES bei nur ca. 10 % der Artenzahl.'],
    [1, 'Innovation = Erfindung + Verwertung.', 'Richtig (invention + exploitation).'],
    [0, 'Ein Late Mover profitiert vor allem vom Lock-in-Effekt.', 'Falsch: Lock-in ist ein First-Mover-Vorteil; Late Mover profitieren von Free-Rider-Effekten.'],
    [1, 'Laut EU AI Act gilt KI für die Bewerbervorauswahl als Hochrisiko-KI.', 'Richtig.'],
    [0, 'Ein EVA kleiner als null bedeutet, dass die Kapitalkosten verdient wurden.', 'Falsch: EVA > 0 heißt, das Ergebnis übersteigt die Mindestverzinsung.'],
    [1, 'Der Shareholder-Ansatz räumt den Eigenkapitalgebern Vorrang ein.', 'Richtig. Beim Stakeholder-Ansatz haben alle Anspruchsgruppen gleiche Rechte.'],
    [1, 'Konstitutive Entscheidungen werden nur einmalig oder sehr selten getroffen.', 'Richtig – z. B. Rechtsform, Standort, Zusammenschluss, Liquidation.'],
    [0, 'Prüfer sind an den geprüften Sachverhalten selbst beteiligt.', 'Falsch: Prüfer stehen in keiner Verbindung dazu – Kontrolleure sind beteiligt.']
  ];
  reg({
    id: 'fakten', name: 'Faktencheck', short: 'Stimmt’s oder nicht?', c: ['#67e8f9', '#0891b2'], par: 70,
    how: 'Stimmt die Aussage oder nicht? Antippen, Pfeiltasten ← → oder Karte zur Seite wischen. Falsch beantwortete Karten kommen am Ende noch einmal.',
    make: function (b, x) {
      var n = [6, 8, 10][x.level - 1], stack = U.shuffle(FACTS.slice()).slice(0, n), right = 0, busy = false;
      b.innerHTML = '<div class="bw bw-fact"><div class="fstack"><div class="fcard" tabindex="-1"></div></div>' +
        '<div class="fbtns"><button type="button" class="btn fno" data-a="0">' + U.icon('i-x') + '<span>Falsch</span></button><button type="button" class="btn fyes" data-a="1">' + U.icon('i-check') + '<span>Stimmt</span></button></div>' +
        '<div class="fexp" aria-live="polite"></div></div>';
      var card = $('.fcard', b), exp = $('.fexp', b), lastF = null;
      x.solution(function () {
        var f = stack[0];
        return '<p class="sol-q">„' + esc(f[1]) + '“</p><p class="sol-res">Die Aussage ist <b class="' + (f[0] ? 'win' : 'lose') + '">' + (f[0] ? 'richtig' : 'falsch') + '</b>.</p><p>' + esc(f[2]) + '</p>';
      });
      function paint() {
        var f = stack[0]; card.className = 'fcard'; card.style.transform = '';
        card.innerHTML = '<span class="eyebrow">' + (right + 1 > n ? n : right + 1) + ' von ' + n + (stack.length > n - right ? ' · Wiederholung' : '') + '</span>' + qBtn() + '<p>' + esc(f[1]) + '</p>';
        x.status(right + ' von ' + n + ' richtig');
      }
      function answer(a) {
        if (busy || x.isDone()) return;
        var f = stack.shift(); busy = true; lastF = f;
        if (a === f[0]) {
          right++; x.sfx.ok(); card.classList.add(a ? 'go-r' : 'go-l');
          exp.innerHTML = '<b class="okc">Richtig.</b> ' + esc(f[2]) + ' <button type="button" class="linkq" data-help-last>? ausführlich</button>';
          x.timeout(function () { busy = false; if (right === n) x.win('Alle Aussagen geknackt!'); else paint(); }, 700);
        } else {
          stack.push(f); x.miss(f[2]);
          x.sfx.err(); x.shake(card);
          exp.innerHTML = '<b class="badc">' + (f[0] ? 'Stimmt doch!' : 'Stimmt nicht!') + '</b> ' + esc(f[2]) + ' <i>Die Karte kommt noch einmal.</i> <button type="button" class="linkq" data-help-last>? ausführlich</button>';
          x.timeout(function () { busy = false; paint(); }, 1600);
        }
      }
      b.addEventListener('click', function (e) {
        var h = e.target.closest('[data-help], [data-help-last]');
        if (h) {
          var f = h.hasAttribute('data-help-last') && lastF ? lastF : stack[0], done = f === lastF;
          helpOpen({ title: 'Worum geht es hier?', text: f[1] + ' ' + f[2],
            head: '<div class="hlp-q"><p class="eyebrow">Aussage</p><p><b>' + esc(f[1]) + '</b></p>' + (done ? '<p class="hlp-a">Die Aussage ist ' + (f[0] ? 'richtig' : 'falsch') + '.</p><p>' + esc(f[2]) + '</p>' : '<p class="hlp-hint">Die Auflösung siehst du, sobald du geantwortet hast. Unten steht alles, was du dafür wissen musst.</p>') + '</div>' });
          return;
        }
        var bt = e.target.closest('[data-a]'); if (bt) answer(+bt.dataset.a);
      });
      x.on(document, 'keydown', function (e) { if (document.querySelector('#overlay:not([hidden])')) return; if (e.key === 'ArrowLeft') answer(0); if (e.key === 'ArrowRight') answer(1); });
      var sx = null;
      card.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; sx = e.clientX; card.setPointerCapture && card.setPointerCapture(e.pointerId); });
      card.addEventListener('pointermove', function (e) { if (sx == null || busy) return; var d = e.clientX - sx; card.style.transform = 'translateX(' + d + 'px) rotate(' + d / 20 + 'deg)'; });
      card.addEventListener('pointerup', function (e) { if (sx == null) return; var d = e.clientX - sx; sx = null; card.style.transform = ''; if (Math.abs(d) > 70) answer(d > 0 ? 1 : 0); });
      card.addEventListener('pointercancel', function () { sx = null; card.style.transform = ''; });
      paint();
    }
  });

  /* =====================================================================
     Auswendiglernen: Definitionen und Aufzählungen aus der Vorlesung.
     [eckige Klammern] markieren die Schlüsselwörter für den Lückentext.
     ===================================================================== */
  var DEFS = [
    ['BWL', 'Ziel der BWL ist die [Beschreibung] und [Erklärung] einzelwirtschaftlicher Phänomene sowie die Erarbeitung von [Handlungsempfehlungen] für Praktiker.'],
    ['Betrieb', 'Ein Betrieb ist eine [planvoll] organisierte [Wirtschaftseinheit], in der [Produktionsfaktoren] kombiniert werden, um [Sachgüter] und Dienstleistungen herzustellen und abzusetzen.'],
    ['Wirtschaften', 'Wirtschaften ist der [sorgsame] Umgang mit [knappen] Ressourcen.'],
    ['Wissenschaft', 'Wissenschaft ist die [systematische] Gewinnung von [Erkenntnissen] mit dem Anspruch, die Dinge so zu zeigen, wie sie [tatsächlich] sind.'],
    ['Konstitutive Entscheidungen', 'Konstitutive Entscheidungen sind [Führungsentscheidungen] von [grundlegender] Bedeutung, die [einmalig] oder sehr selten getroffen werden.'],
    ['Mergers & Acquisitions', 'M&A ist die [Verbindung] bisher [rechtlich] und [wirtschaftlich] selbständiger Unternehmen zu größeren Wirtschaftseinheiten.'],
    ['Joint Venture', 'Bei einem Joint Venture gründen mindestens [zwei] selbständige Unternehmen ein [gemeinsam] geführtes, [rechtlich] selbständiges Unternehmen.'],
    ['Liquidation', 'Die Liquidation ist die [freiwillige] Beendigung und [Abwicklung] eines Unternehmens, die Insolvenz dagegen ist [unfreiwillig].'],
    ['Juristische Person', 'Juristische Personen sind von der [Rechtsordnung] geschaffene Gebilde mit [eigener] [Rechtspersönlichkeit].'],
    ['Homo oeconomicus', 'Der Homo oeconomicus ist eine [Kunstfigur], die streng [rational] handelt und nur auf den [eigenen] Vorteil bedacht ist.'],
    ['Unternehmensziele', 'Unternehmensziele sind [normative] Vorstellungen über einen [zukünftigen] Zustand, der durch [Handlungen] erreicht werden soll.'],
    ['Vision', 'Eine Vision ist ein konkretes [Zukunftsbild], nah genug, um [realisierbar] zu wirken, und fern genug, um [Begeisterung] zu wecken.'],
    ['Planung', 'Planung ist die [gedankliche] Vorwegnahme [zukünftigen] Handelns durch Abwägen von [Alternativen] und Entscheidung für den günstigsten Weg.'],
    ['Strategie', 'Eine Strategie ist ein geplantes [Bündel] an Maßnahmen zur [Positionierung] im Wettbewerb und Gestaltung der [Ressourcenbasis].'],
    ['Nash-Gleichgewicht', 'Im Nash-Gleichgewicht möchte [kein] Spieler [einseitig] von seiner Strategie abweichen; die Strategien sind gegenseitig [beste] Antworten.'],
    ['Organisation', 'Organisation strukturiert die [Leistungserstellung] und -verwertung so, dass [Effizienzverluste] auf der [Ausführungsebene] minimiert werden.'],
    ['Stelle', 'Eine Stelle ist der [Aufgabenbereich] einer Person, der [unabhängig] von der [Besetzung] existiert.'],
    ['Personalwirtschaft', 'Personalwirtschaft umfasst alle auf die [Mitarbeiter] bezogenen [Gestaltungsmöglichkeiten] zur Erreichung der [Unternehmensziele].'],
    ['Stammpersonal', 'Stammpersonal sind alle Mitarbeiter, die auch bei [mittelfristigem] Bedarfsrückgang von [betriebsbedingten] [Kündigungen] ausgenommen werden sollen.'],
    ['Mitarbeiterführung', 'Mitarbeiterführung ist die [Steuerung] und [Einflussnahme] auf das [Verhalten] von Angestellten.'],
    ['Führungsstil', 'Ein Führungsstil ist das [Verhaltensmuster] eines Vorgesetzten gegenüber [weisungsgebundenen] Mitarbeitern.'],
    ['Finanzierung', 'Finanzierung ist die [Bereitstellung] [finanzieller] Mittel, damit ein Wirtschaftssubjekt seine [Ziele] verfolgen kann.'],
    ['Investition', 'Eine Investition ist die heutige Hingabe von Geld als [Auszahlung] mit der Absicht, in Zukunft [höhere] Rückflüsse als [Einzahlungen] zu erzielen.'],
    ['Kapitalmarkt', 'Der Kapitalmarkt ist die Gesamtheit aller Möglichkeiten, [frühere] gegen [spätere] [Zahlungen] zu tauschen.'],
    ['Kosten', 'Kosten sind der [bewertete] [Verzehr] von Gütern und Dienstleistungen, verursacht durch die betriebliche [Leistungserstellung].'],
    ['Bilanz', 'Die Bilanz ist die Gegenüberstellung von [Aktiva] als Vermögen und [Passiva] als Kapital zu einem [Stichtag].'],
    ['Liquidität', 'Liquidität ist die [Fähigkeit], [Zahlungsverpflichtungen] nachzukommen.'],
    ['Cashflow', 'Der Cashflow ist eine Kennzahl, die [Einzahlungen] und [Auszahlungen] eines [Zeitraums] gegenüberstellt.'],
    ['Cash-to-Cash-Periode', 'Die Cash-to-Cash-Periode ist der Zeitraum zwischen der Zahlung an [Lieferanten] und der Zahlung vom [Kunden]; sie sollte möglichst [gering] sein.'],
    ['Controlling', 'Controlling ist die Summe aller Maßnahmen, die Planung, [Kontrolle], Organisation, Personalführung und [Information] so [koordinieren], dass die Unternehmensziele optimal erreicht werden.'],
    ['Shareholder Value', 'Der Shareholder Value ist der [Wert] des Unternehmens aus Sicht der [Eigentümer].'],
    ['Risiko', 'Risiko ist die [negative] Abweichung von einem [erwarteten] Ergebniswert; eine [positive] Abweichung heißt Chance.'],
    ['Budget', 'Ein Budget ist eine vorgegebene [Wertgröße], meist ein Geldbetrag, die der [Verantwortliche] einhalten muss.'],
    ['Kennzahlen', 'Kennzahlen sind Zahlen, die [quantitativ] messbare Sachverhalte in [aussagekräftiger], [komprimierter] Form wiedergeben.'],
    ['Innovationsmanagement', 'Innovationsmanagement ist die [systematische] Planung, Steuerung und [Kontrolle] von Innovationen mit dem Ziel der wirtschaftlichen [Verwertung].'],
    ['Geschäftsmodell', 'Ein Geschäftsmodell beschreibt die [Funktionsweise] eines Unternehmens und wie es [Gewinne] erwirtschaftet.'],
    ['Transaktionskosten', 'Transaktionskosten sind alle Kosten der Übertragung von [Verfügungsrechten] auf Märkten: [Anbahnung], Vereinbarung, [Abwicklung], Kontrolle und Anpassung.'],
    ['Realisationsprinzip', 'Ein [Ertrag] gilt als realisiert, wenn die [Transaktion] erfolgreich [abgeschlossen] ist.']
  ];
  function defPlain(d) { return d.replace(/[\[\]]/g, ''); }
  function defKeys(d) { var m = d.match(/\[[^\]]+\]/g) || []; return m.map(function (k) { return k.slice(1, -1); }); }
  function defHtml(d) { return esc(d).replace(/\[([^\]]+)\]/g, '<b>$1</b>'); }
  /* Text in n etwa gleich große Wortgruppen schneiden */
  function chunks(text, n) {
    var w = text.split(' '), out = [], per = w.length / n;
    for (var i = 0; i < n; i++) { var a = Math.round(i * per), z = Math.round((i + 1) * per); if (z > a) out.push(w.slice(a, z).join(' ')); }
    return out;
  }

  /* 11. Definitions-Puzzle */
  reg({
    id: 'defpuzzle', cat: 'memo', name: 'Definitions-Puzzle', short: 'Definition zusammensetzen', c: ['#fde68a', '#d97706'], par: 70,
    how: 'Neue Definitionen siehst du zuerst in Ruhe mit Erklärung und Beispiel. Danach wird sie zerschnitten: Tippe die Teile in der richtigen Reihenfolge an. Ein Tipp auf ein gelegtes Teil nimmt es wieder heraus.',
    make: function (b, x) {
      var L = x.level, n = [2, 2, 3][L - 1], k = 0, D, parts, built, learning = false;
      // Unbekannte Definitionen zuerst, damit man Neues kennenlernt
      var DS = 'rr-defseen-v1', dseen = {};
      try { dseen = JSON.parse(localStorage.getItem(DS)) || {}; } catch (e) { dseen = {}; }
      var list = U.shuffle(DEFS.slice()).sort(function (a, c) { return (dseen[a[0]] || 0) - (dseen[c[0]] || 0); }).slice(0, n);
      function show() {
        D = list[k];
        // Erstkontakt (oder Stufe 1): erst ansehen und verstehen, dann puzzeln
        if (L === 1 || !dseen[D[0]]) { learn(); return; }
        build();
      }
      function learn() {
        learning = true;
        b.innerHTML = '<div class="bw bw-def"><div class="dots">' + U.seq(n).map(function (i) { return '<i class="' + (i < k ? 'ok' : i === k ? 'now' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="def-term"><span class="eyebrow">Neu · erst ansehen</span><b>' + esc(D[0]) + '</b></div>' +
          '<div class="def-learn"><p class="def-full">' + defHtml(D[1]) + '</p>' + bsp(DEF_BSP[D[0]]) +
          '<p class="xi-sm">Lies die Definition zweimal. Die <b>fett</b> gedruckten Schlüsselwörter musst du gleich in der richtigen Reihenfolge wiederfinden.</p></div>' +
          '<div class="row"><button type="button" class="btn primary" data-go>' + U.icon('i-shuffle') + '<span>Zerschneiden und zusammensetzen</span></button></div></div>';
        x.status('Definition ' + (k + 1) + ' von ' + n + ': erst ansehen');
        var go = $('[data-go]', b); if (go) go.focus({ preventScroll: true });
      }
      function build() {
        learning = false; built = [];
        dseen[D[0]] = (dseen[D[0]] || 0) + 1; try { localStorage.setItem(DS, JSON.stringify(dseen)); } catch (e) { /* privat */ }
        var plain = defPlain(D[1]), words = plain.split(' ').length;
        parts = chunks(plain, Math.min(words, [4, 6, 9][L - 1]));
        b.innerHTML = '<div class="bw bw-def"><div class="dots">' + U.seq(n).map(function (i) { return '<i class="' + (i < k ? 'ok' : i === k ? 'now' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="def-term"><span class="eyebrow">Definition</span><b>' + esc(D[0]) + '</b></div>' +
          '<div class="def-slot" aria-label="Deine Definition"></div>' +
          '<div class="tray">' + U.shuffle(parts.map(function (p, i) { return [p, i]; })).map(function (p) { return '<button type="button" class="chip piece" data-t="' + esc(p[0]) + '">' + esc(p[0]) + '</button>'; }).join('') + '</div></div>';
        x.status('Definition ' + (k + 1) + ' von ' + n + ' · ' + parts.length + ' Teile');
      }
      function paint() {
        $('.def-slot', b).innerHTML = built.map(function (el, i) { return '<button type="button" class="chip piece in" data-b="' + i + '">' + esc(el.dataset.t) + '</button>'; }).join('');
      }
      function check() {
        var ok = built.every(function (el, i) { return el.dataset.t === parts[i]; });
        if (ok) {
          x.sfx.ok(); $('.def-slot', b).classList.add('good'); x.status(D[0] + ' – sitzt!', 'ok');
          k++; info(b, '<p class="xi-t"><b>' + esc(D[0]) + '</b>: ' + defHtml(D[1]) + '</p>' + bsp(DEF_BSP[D[0]]) + '<p class="xi-sm">Fett = Schlüsselwörter, die du wörtlich können solltest.</p>' + nextBtn(k === n), 'ok', null, true);
          var nb = $('[data-next]', b); if (nb) nb.focus({ preventScroll: true });
        } else {
          var first = 0; while (built[first].dataset.t === parts[first]) first++;
          wrong(x, $('.def-slot', b), D[0] + ': ' + defPlain(D[1]), 'Fast! Ab Teil ' + (first + 1) + ' stimmt die Reihenfolge nicht.');
          $$('.def-slot .chip', b).forEach(function (c, i) { c.classList.toggle('bad', i >= first); });
          info(b, '<p class="xi-calc">Die ersten ' + first + ' Teile stimmen' + (first ? '' : ' noch nicht') + '. Tippe die roten Teile an, um sie zurückzulegen.</p><p class="xi-t">Worum geht es bei <b>' + esc(D[0]) + '</b>?</p>' + bsp(DEF_BSP[D[0]]), 'bad', null, true);
        }
      }
      b.addEventListener('click', function (e) {
        if (x.isDone()) return;
        if (e.target.closest('[data-go]')) { build(); return; }
        if (learning) return;
        if (e.target.closest('[data-next]')) { if (k === n) x.win('Alle Definitionen zusammengesetzt!'); else show(); return; }
        if ($('.def-slot.good', b)) return;
        var t = e.target.closest('.chip.piece'); if (!t) return;
        if (t.classList.contains('in')) { var el = built.splice(+t.dataset.b, 1)[0]; el.hidden = false; paint(); return; }
        if (t.hidden) return;
        built.push(t); t.hidden = true; x.sfx.tap(); paint();
        if (built.length === parts.length) check();
      });
      x.solution(function () {
        return '<p class="sol-q">' + esc(D[0]) + '</p><p>' + defHtml(D[1]) + '</p>' +
          '<ol class="sol-l">' + parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' + bsp(DEF_BSP[D[0]]) +
          merke('Fett gedruckt sind die Schlüsselwörter – die solltest du in der Klausur wörtlich wiedergeben können.');
      });
      show();
    }
  });

  /* 12. Lückentext */
  reg({
    id: 'luecke', cat: 'memo', name: 'Lückentext', short: 'Schlüsselwörter einsetzen', c: ['#bef264', '#4d7c0f'], par: 60,
    how: 'In den Definitionen fehlen Schlüsselwörter. Ziehe das passende Wort in jede Lücke (oder Wort antippen, dann Lücke antippen). Nicht jedes Wort wird gebraucht!',
    make: function (b, x) {
      var L = x.level, n = [2, 2, 3][L - 1], list = U.shuffle(DEFS.slice()).slice(0, n), k = 0, D, gaps, left;
      function show() {
        D = list[k];
        var keys = defKeys(D[1]), maxGaps = [2, 3, 9][L - 1];
        gaps = U.shuffle(U.seq(keys.length)).slice(0, Math.min(maxGaps, keys.length)).sort(function (a, c) { return a - c; });
        var others = [];
        DEFS.forEach(function (d) { if (d !== D) defKeys(d[1]).forEach(function (w) { if (keys.indexOf(w) < 0 && others.indexOf(w) < 0) others.push(w); }); });
        var words = gaps.map(function (g) { return keys[g]; }).concat(U.shuffle(others).slice(0, [1, 2, 4][L - 1]));
        var gi = 0, ki = 0;
        var html = esc(D[1]).replace(/\[([^\]]+)\]/g, function (m, w) {
          var isGap = gaps.indexOf(ki) >= 0; ki++;
          if (!isGap) return '<b>' + w + '</b>';
          return '<span class="gap"' + zoneAttrs('g' + (gi++), 'Lücke') + ' data-w="' + w + '">&nbsp;</span>';
        });
        left = gaps.length;
        b.innerHTML = '<div class="bw bw-gap"><div class="dots">' + U.seq(n).map(function (i) { return '<i class="' + (i < k ? 'ok' : i === k ? 'now' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="def-term"><span class="eyebrow">Definition</span><b>' + esc(D[0]) + '</b></div>' +
          '<p class="gap-text">' + html + '</p>' +
          '<div class="tray">' + U.shuffle(words).map(function (w) { return '<button type="button" class="chip" data-w="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') + '</div></div>';
        x.status('Definition ' + (k + 1) + ' von ' + n + ' · ' + left + ' Lücken');
      }
      b.addEventListener('click', function (e) {
        if (!x.isDone() && e.target.closest('[data-next]')) { if (k === n) x.win('Alle Lücken gefüllt!'); else show(); }
      });
      dnd(b, x, function (chip, z) {
        if (z.classList.contains('filled') || !left) return;
        var w = chip.dataset.w;
        if (w === z.dataset.w) {
          z.textContent = z.dataset.w; z.classList.add('filled'); z.removeAttribute('tabindex'); chip.remove(); left--; x.sfx.ok();
          if (!left) {
            x.status(D[0] + ' – komplett!', 'ok'); k++;
            info(b, '<p class="xi-t"><b>' + esc(D[0]) + '</b>: ' + defHtml(D[1]) + '</p>' + bsp(DEF_BSP[D[0]]) + nextBtn(k === n), 'ok', null, true);
            var nb = $('[data-next]', b); if (nb) nb.focus({ preventScroll: true });
          } else {
            x.status('Richtig! Noch ' + left + ' Lücken.', 'ok');
            info(b, '<p class="xi-t">„<b>' + esc(w) + '</b>“ passt.</p><p class="xi-sm">Worum geht es bei ' + esc(D[0]) + '?</p>' + bsp(DEF_BSP[D[0]]), 'ok');
          }
        } else {
          wrong(x, chip, D[0] + ': ' + defPlain(D[1]), '„' + w + '“ passt hier nicht.');
          var src = DEFS.filter(function (d) { return d !== D && defKeys(d[1]).indexOf(w) >= 0; })[0];
          info(b, (src ? '<p class="xi-t">„' + esc(w) + '“ ist ein Schlüsselwort aus der Definition <b>' + esc(src[0]) + '</b>: ' + defHtml(src[1]) + '</p>'
            : '<p class="xi-t">„' + esc(w) + '“ gehört in eine andere Lücke dieser Definition.</p>') +
            '<p class="xi-sm">Worum geht es bei <b>' + esc(D[0]) + '</b>?</p>' + bsp(DEF_BSP[D[0]]), 'bad');
        }
      });
      x.solution(function () {
        return '<p class="sol-q">' + esc(D[0]) + '</p><p>' + defHtml(D[1]) + '</p>' + bsp(DEF_BSP[D[0]]) + merke('Lerntipp: Lies die Definition laut und decke die fett gedruckten Wörter ab – kannst du sie ergänzen?');
      });
      show();
    }
  });

  /* 13. Aufzählungen merken */
  var LISTS = [
    { q: 'SMART-Ziele', i: ['Specific', 'Measurable', 'Activating', 'Reasonable', 'Time-bound'], d: ['Simple', 'Motivating', 'Rational', 'Transparent'] },
    { q: 'Porters Five Forces', i: ['Rivalität unter Wettbewerbern', 'Bedrohung durch neue Konkurrenten', 'Verhandlungsstärke der Lieferanten', 'Verhandlungsstärke der Kunden', 'Bedrohung durch Ersatzprodukte'], d: ['Staatliche Regulierung', 'Inflation', 'Technologiewandel'] },
    { q: 'Die 4 Ps (Marketing-Mix im Business Plan)', i: ['Price', 'Product', 'Place', 'Promotion'], d: ['People', 'Process', 'Profit'] },
    { q: 'Ziele von Wissenschaften (Pyramide)', i: ['deskriptiv', 'theoretisch', 'pragmatisch'], d: ['normativ', 'empirisch', 'spekulativ'] },
    { q: 'Ebenen der Unternehmensführung', i: ['normativ', 'strategisch', 'operativ'], d: ['taktisch', 'funktional'] },
    { q: 'Informationsstände beim Entscheiden', i: ['Sicherheit', 'Risiko', 'Ungewissheit'], d: ['Wahrscheinlichkeit', 'Chance'] },
    { q: 'Entscheidungsregeln bei Ungewissheit', i: ['Laplace', 'Minimax', 'Maximax', 'Hurwicz'], d: ['μ-Prinzip', 'Bernoulli-Prinzip', '(μ,σ)-Prinzip'] },
    { q: 'Funktionen der Kontrolle', i: ['Dokumentation', 'Disziplinierung', 'Entscheidungsgrundlagen', 'Sammeln von Erfahrungen', 'Entlohnung'], d: ['Motivation', 'Delegation', 'Koordination'] },
    { q: 'Funktionen der Budgetierung', i: ['Planung', 'Koordination', 'Motivation', 'Kontrolle'], d: ['Dokumentation', 'Disziplinierung', 'Entlohnung'] },
    { q: 'Merkmale guter Mitarbeiterführung', i: ['Zielsetzung', 'Delegation', 'Kommunikation', 'Feedback', 'Coaching'], d: ['Sanktion', 'Überwachung', 'Hierarchie'] },
    { q: 'Werkzeuge des Prinzipals (Principal-Agent)', i: ['Transparenzerhöhung', 'Überwachung', 'Ergebnisbeteiligung'], d: ['Kündigung', 'Weisung', 'Delegation'] },
    { q: 'Theorien der Neuen Institutionenökonomie', i: ['Property-Rights-Theorie', 'Principal-Agent-Theorie', 'Transaktionskostentheorie'], d: ['Spieltheorie', 'Systemtheorie', 'Evolutionstheorie'] },
    { q: 'Merkmale eines Startups', i: ['jünger als 10 Jahre', 'hoch innovativ', 'signifikantes Wachstum'], d: ['profitabel', 'börsennotiert', 'mehr als 250 Mitarbeiter'] },
    { q: 'Funktionen des Controllings', i: ['Anpassungs- und Innovationsfunktion', 'Zielausrichtungsfunktion', 'Service- und Unterstützungsfunktion'], d: ['Dokumentationsfunktion', 'Disziplinierungsfunktion'] },
    { q: 'Formen der Personalentwicklung', i: ['Ausbildung', 'Fortbildung', 'Umschulung', 'Karriereplanung'], d: ['Leiharbeit', 'Kurzarbeit', 'Aufhebungsvertrag'] },
    { q: 'Innovationsarten', i: ['Produktinnovation', 'Serviceinnovation', 'Geschäftsmodellinnovation', 'Prozessinnovation'], d: ['Preisinnovation', 'Standortinnovation'] },
    { q: 'Perspektiven der Balanced Scorecard', i: ['Finanzen', 'Kunden', 'interne Prozesse', 'Lernen und Innovation'], d: ['Lieferanten', 'Umwelt', 'Wettbewerb'] },
    { q: 'Kriterien der Kosten- und Leistungsrechnung', i: ['Kostenarten', 'Kostenstellen', 'Kostenträger'], d: ['Kostenzeiten', 'Kostenorte', 'Kostenziele'] },
    { q: 'Merkmale „neutral“ bei Aufwand und Ertrag', i: ['betriebsfremd', 'außergewöhnlich', 'periodenfremd'], d: ['ordentlich', 'regelmäßig', 'betriebsbedingt'] },
    { q: 'Phasen eines Unternehmens', i: ['Gründungsphase', 'Betriebsphase', 'Liquidationsphase'], d: ['Wachstumsphase', 'Reifephase'] },
    { q: 'Produktionsfaktoren im Güterkreislauf', i: ['Arbeit', 'Betriebsmittel', 'Werkstoffe'], d: ['Kapital', 'Boden', 'Information'] },
    { q: 'Der Betrieb als System ist …', i: ['offen', 'dynamisch', 'komplex', 'autonom', 'marktgerichtet', 'produktiv', 'sozial'], d: ['geschlossen', 'statisch', 'staatlich'] },
    { q: 'Felder des Business Model Canvas', i: ['Schlüsselpartner', 'Schlüsselaktivitäten', 'Schlüsselressourcen', 'Wertangebot', 'Kundenbeziehungen', 'Kanäle', 'Kundensegmente', 'Kostenstruktur', 'Einnahmequellen'], d: ['Wettbewerber', 'Vision', 'Standort'] },
    { q: 'Grenzen von KI', i: ['Halluzinationen', 'Korrelation statt Kausalität', 'Datenqualität', 'Bias', 'Black Box', 'Kosten'], d: ['Geschwindigkeit', 'Mustererkennung', 'Skalierbarkeit'] },
    { q: 'Teilaufgaben im Führungskreislauf', i: ['Planung', 'Steuerung', 'Umsetzung', 'Kontrolle'], d: ['Finanzierung', 'Beschaffung'] },
    { q: 'Wirtschaftsordnungen', i: ['kapitalistische Marktwirtschaft', 'sozialistische Planwirtschaft', 'soziale Marktwirtschaft'], d: ['Tauschwirtschaft', 'Kreislaufwirtschaft'] },
    { q: 'Teilpläne der Personalplanung', i: ['Personalbedarfsplanung', 'Personalbeschaffungsplanung', 'Personalabbauplanung', 'Personaleinsatzplanung', 'Personalentwicklungsplanung'], d: ['Personalkostenplanung', 'Personalmarketingplanung'] }
  ];
  /* Was ist der Oberbegriff überhaupt? Ein Satz ohne Vorwissen, steht in der Aufgabe über den Lücken */
  var LIST_W = {
    'SMART-Ziele': 'eine Checkliste, mit der man prüft, ob ein Unternehmensziel gut formuliert ist – jeder Buchstabe steht für eine Anforderung.',
    'Porters Five Forces': 'ein Modell von Michael Porter, das zeigt, wie attraktiv eine Branche ist – fünf Kräfte bestimmen, wie viel Gewinn dort möglich ist.',
    'Die 4 Ps (Marketing-Mix im Business Plan)': 'die vier Stellschrauben, mit denen ein Unternehmen sein Angebot am Markt gestaltet; im Business Plan beschreibt man sie im Baustein Marketing & Vertrieb.',
    'Ziele von Wissenschaften (Pyramide)': 'die Stufen dessen, was eine Wissenschaft erreichen will – vom bloßen Beschreiben bis zum konkreten Ratgeben.',
    'Ebenen der Unternehmensführung': 'die drei Stockwerke der Führung, vom grundsätzlichen „Wer sind wir?“ bis zum Tagesgeschäft.',
    'Informationsstände beim Entscheiden': 'wie viel ein Entscheider über die Zukunft weiß – davon hängt ab, welche Entscheidungsregeln man nutzen kann.',
    'Entscheidungsregeln bei Ungewissheit': 'Rechenregeln, mit denen man eine Alternative wählt, wenn man nicht einmal die Wahrscheinlichkeiten der möglichen Zukünfte kennt (laut Dozent „muss können!!“).',
    'Funktionen der Kontrolle': 'die Gründe, warum ein Unternehmen überhaupt kontrolliert, also Soll und Ist vergleicht.',
    'Funktionen der Budgetierung': 'wozu Budgets gut sind – ein Budget ist ein vorgegebener Geldbetrag, den ein Verantwortlicher einhalten muss.',
    'Merkmale guter Mitarbeiterführung': 'woran man erkennt, dass Vorgesetzte ihre Mitarbeiter gut führen, also fördern und fordern.',
    'Werkzeuge des Prinzipals (Principal-Agent)': 'die Mittel, mit denen ein Auftraggeber (z. B. Aktionäre) verhindert, dass ein Auftragnehmer (z. B. Vorstand) nur eigene Interessen verfolgt.',
    'Theorien der Neuen Institutionenökonomie': 'drei Theorien, die erklären, wie Verträge, Rechte und Regeln (Institutionen) wirtschaftliches Handeln beeinflussen.',
    'Merkmale eines Startups': 'woran man ein Startup erkennt – eine junge Firma, die noch ein funktionierendes Geschäftsmodell sucht.',
    'Funktionen des Controllings': 'die Aufgaben des Controllings, das Planung, Kontrolle, Organisation, Personalführung und Information koordiniert.',
    'Formen der Personalentwicklung': 'Wege, wie ein Unternehmen das Wissen und Können seiner Mitarbeiter (Humankapital) aufbaut.',
    'Innovationsarten': 'die Bereiche, in denen ein Unternehmen etwas Neues einführen kann (Innovation = Erfindung + Verwertung).',
    'Perspektiven der Balanced Scorecard': 'die Balanced Scorecard (BSC) ist ein Kennzahlensystem im Controlling, das nicht nur auf Geld schaut, sondern das Unternehmen aus vier Blickwinkeln (Perspektiven) misst, damit kurz- und langfristige Ziele im Gleichgewicht („balanced“) bleiben.',
    'Kriterien der Kosten- und Leistungsrechnung': 'die drei Fragen, mit denen die Kosten- und Leistungsrechnung jede Kostenposition einordnet: welche, wo, wofür.',
    'Merkmale „neutral“ bei Aufwand und Ertrag': 'neutral heißt: gehört nicht zum normalen Kerngeschäft – diese drei Gründe machen einen Aufwand oder Ertrag neutral.',
    'Phasen eines Unternehmens': 'der Lebenslauf eines Unternehmens von der Gründung bis zur Auflösung (genetische Gliederung der BWL).',
    'Produktionsfaktoren im Güterkreislauf': 'alles, was ein Betrieb kombiniert, um etwas herzustellen.',
    'Der Betrieb als System ist …': 'Eigenschaften, mit denen man einen Betrieb beschreibt, wenn man ihn als System betrachtet (Elemente, die zusammenwirken).',
    'Felder des Business Model Canvas': 'das Business Model Canvas ist ein einseitiges Raster mit 9 Feldern, mit dem man ein Geschäftsmodell beschreibt – also wie ein Unternehmen Geld verdient.',
    'Grenzen von KI': 'die Schwächen und Risiken, die Künstliche Intelligenz trotz ihrer Stärken hat.',
    'Teilaufgaben im Führungskreislauf': 'die Schritte, die Führung immer wieder im Kreis durchläuft.',
    'Wirtschaftsordnungen': 'die Grundformen, wie ein Staat seine Wirtschaft organisiert.',
    'Teilpläne der Personalplanung': 'Personalplanung passt die Zahl und Qualifikation der Mitarbeiter an den Bedarf an – sie besteht aus fünf Teilplänen.'
  };
  reg({
    id: 'liste', cat: 'memo', name: 'Aufzählungen merken', short: 'Alle Punkte einer Liste', c: ['#f0abfc', '#9333ea'], par: 60,
    how: function (l) { return 'Wie viele Punkte hat die Liste? Tippe alle richtigen an – Vorsicht, es sind falsche dabei.' + (l === 1 ? ' Die Anfangsbuchstaben helfen dir.' : ''); },
    make: function (b, x) {
      var L = x.level, n = [2, 2, 3][L - 1];
      var pool = LISTS.filter(function (l) { return L === 1 ? l.i.length <= 5 : L === 2 ? l.i.length <= 7 : true; });
      var list = U.shuffle(pool.slice()).slice(0, n), k = 0, S, left;
      function show() {
        S = list[k]; left = S.i.length;
        var chips = S.i.concat(U.shuffle(S.d.slice()).slice(0, [2, 3, 3][L - 1]));
        var slots = U.shuffle(S.i.slice());
        b.innerHTML = '<div class="bw bw-list"><div class="dots">' + U.seq(n).map(function (i) { return '<i class="' + (i < k ? 'ok' : i === k ? 'now' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="def-term"><span class="eyebrow">Nenne alle ' + S.i.length + qBtn() + '</span><b>' + esc(S.q) + '</b>' + (LIST_W[S.q] ? '<span class="lwas"><b>Was ist das?</b> ' + esc(LIST_W[S.q]) + '</span>' : '') + '</div>' +
          '<ol class="lslots">' + slots.map(function (t) { return '<li data-t="' + esc(t) + '"><span class="num">' + (L === 1 ? esc(t.charAt(0)) + '…' : '?') + '</span></li>'; }).join('') + '</ol>' +
          '<div class="tray">' + U.shuffle(chips).map(function (t) { return '<button type="button" class="chip" data-t="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>';
        x.status('Liste ' + (k + 1) + ' von ' + n + ' · noch ' + left);
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-help]')) {
          var LX0 = LIST_X[S.q] || { x: {} }, all = !left || $$('.lslots li.ok', b).length === S.i.length;
          helpOpen({ title: S.q, text: S.q + ' ' + S.q + ' ' + S.i.join(' '),
            head: '<div class="hlp-q"><p><b>' + esc(S.q) + '</b>' + (LIST_W[S.q] ? ': ' + esc(LIST_W[S.q]) : '') + '</p>' + (all ? '<ul>' + S.i.map(function (q) { return '<li><b>' + esc(q) + '</b>' + (LX0.x[q] ? ': ' + esc(LX0.x[q]) : '') + '</li>'; }).join('') + '</ul>' + bsp(LX0.b) : '<p class="hlp-hint">Gesucht sind ' + S.i.length + ' Punkte. Die Grundlagen unten erklären das Thema mit allen Punkten.</p>') + '</div>' });
          return;
        }
        if (x.isDone()) return;
        if (e.target.closest('[data-next]')) { if (k === n) x.win('Alle Listen vollständig!'); else show(); return; }
        var c = e.target.closest('.chip'); if (!c || c.disabled || !left) return;
        var t = c.dataset.t, LX = LIST_X[S.q] || { x: {} };
        if (S.i.indexOf(t) >= 0) {
          var li = $$('.lslots li', b).filter(function (l) { return l.dataset.t === t; })[0];
          li.classList.add('ok'); li.innerHTML = '<span class="num">✓</span>' + esc(t); c.remove(); left--; x.sfx.ok();
          if (!left) {
            k++; x.status(S.q + ' – vollständig!', 'ok');
            info(b, '<p class="xi-t"><b>' + esc(S.q) + '</b></p><ul class="xi-list">' + S.i.map(function (q) { return '<li><b>' + esc(q) + '</b>' + (LX.x[q] ? ': ' + esc(LX.x[q]) : '') + '</li>'; }).join('') + '</ul>' + bsp(LX.b) + nextBtn(k === n), 'ok', null, true);
            var nb = $('[data-next]', b); if (nb) nb.focus({ preventScroll: true });
          } else {
            x.status('Richtig! Noch ' + left + '.', 'ok');
            info(b, '<p class="xi-t"><b>' + esc(t) + '</b>' + (LX.x[t] ? ': ' + esc(LX.x[t]) : '') + '</p>', 'ok');
          }
        } else {
          c.disabled = true; c.classList.add('nope');
          wrong(x, c, S.q + ': ' + S.i.join(', '), '„' + t + '“ gehört nicht zu „' + S.q + '“.');
          info(b, '<p class="xi-t">„' + esc(t) + '“ gehört nicht zu <b>' + esc(S.q) + '</b>.</p>' + bsp(LX.b), 'bad');
        }
      });
      x.solution(function () {
        var LX = LIST_X[S.q] || { x: {} };
        return '<p class="sol-q">' + esc(S.q) + ' (' + S.i.length + ')</p><ol class="sol-l">' + S.i.map(function (t) { return '<li><b>' + esc(t) + '</b>' + (LX.x[t] ? ': ' + esc(LX.x[t]) : '') + '</li>'; }).join('') + '</ol>' + bsp(LX.b) +
          '<p><small>Nicht dazu gehören: ' + esc(S.d.join(', ')) + '</small></p>' +
          merke('Eselsbrücke: Merk dir die Anfangsbuchstaben ' + S.i.map(function (t) { return t.charAt(0).toUpperCase(); }).join('-') + ' und die Anzahl (' + S.i.length + ').');
      });
      show();
    }
  });


  /* =====================================================================
     Beispiele und Erklärungen zu Fachbegriffen, Definitionen, Listen
     ===================================================================== */
  var TERM_BSP = {
    'Konstitutive Entscheidung': 'Ein Start-up entscheidet, ob es eine GmbH oder eine UG wird und wo es seinen Sitz hat.',
    'Kartell': 'Mehrere Zementhersteller sprechen heimlich ihre Preise ab (in Deutschland verboten).',
    'Joint Venture': 'Zwei Autobauer gründen gemeinsam eine Batterie-GmbH, an der beide 50 % halten.',
    'Fusion': 'Zwei Brauereien verschmelzen zu einer einzigen Gesellschaft; die alten Firmen erlöschen.',
    'Konzern': 'Eine Holding mit mehreren Tochter-GmbHs, die rechtlich selbständig bleiben, aber zentral geführt werden.',
    'Due Diligence': 'Vor dem Kauf prüfen Anwälte und Wirtschaftsprüfer Bilanzen, Verträge und Risiken des Zielunternehmens.',
    'Liquidation': 'Der Inhaber geht in Rente, verkauft das Inventar, zahlt alle Schulden und lässt die GmbH löschen.',
    'Homo oeconomicus': 'Er kennt alle Handytarife und nimmt immer den günstigsten – ohne Gefühle, Gewohnheit oder Bequemlichkeit.',
    'Maximumprinzip': 'Mit 1.000 € Werbebudget (Input fest) möglichst viele Kunden erreichen.',
    'Minimumprinzip': '1.000 Flyer (Output fest) zum niedrigsten Preis drucken lassen.',
    'Erfahrungsobjekt der BWL': 'Die Bäckerei um die Ecke, ein Krankenhaus, ein Autohersteller.',
    'Erkenntnisobjekt der BWL': 'Die Frage, wie die Bäckerei ihre knappen Mittel (Mehl, Zeit, Geld) sinnvoll einsetzt.',
    'Stabstelle': 'Die Rechtsabteilung berät den Vorstand, darf aber den Abteilungen nichts anordnen.',
    'Leitungsspanne': 'Eine Teamleiterin mit 8 direkten Mitarbeitern hat die Leitungsspanne 8.',
    'Matrixorganisation': 'Eine Controllerin berichtet an die Spartenleitung „E-Bikes“ und an die Funktionsleitung „Finanzen“.',
    'Management by Exception': 'Die Chefin meldet sich nur, wenn die Reklamationsquote über 2 % steigt.',
    'Management by Objectives': 'Mit dem Vertrieb wird „+10 % Umsatz bis Dezember“ vereinbart; wie das erreicht wird, entscheidet das Team.',
    'Stammpersonal': 'Die erfahrenen Facharbeiter, die auch in einer Auftragsflaute bleiben.',
    'Akkordlohn': 'Eine Näherin bekommt 6 € je fertigem Hemd, mindestens aber den Mindestlohn.',
    'Leerkosten': 'Eine Maschine kostet 10.000 € fix und ist nur zu 60 % ausgelastet → 4.000 € Leerkosten.',
    'Grenzkosten': 'Das 1.001. Brötchen kostet zusätzlich 0,15 € für Teig und Energie.',
    'Fixkostendegression': '10.000 € Miete auf 1.000 Stück = 10 € je Stück, auf 5.000 Stück nur noch 2 €.',
    'Just-in-Time': 'Autositze werden erst wenige Stunden vor dem Einbau direkt ans Montageband geliefert.',
    'ABC-Analyse': 'Motoren (A-Güter) werden eng gesteuert, Schrauben (C-Güter) einfach in großen Mengen bestellt.',
    'Selbstfinanzierung': 'Die GmbH schüttet 200.000 € Gewinn nicht aus, sondern kauft davon eine Maschine.',
    'Kapitalwert': '−1.000 € heute, +600 € in einem und in zwei Jahren, 10 % Zins → K₀ ≈ +41 € → die Investition lohnt sich.',
    'Cash-to-Cash-Periode': '30 Tage Lager + 30 Tage Kundenziel − 14 Tage Lieferantenziel = 46 Tage, die vorfinanziert werden müssen.',
    'EVA': 'Operatives Ergebnis 3.000 €, Kapitalkosten 2.000 € → EVA 1.000 €: Es wurde Wert geschaffen.',
    'Nash-Gleichgewicht': 'Zwei Tankstellen nebeneinander verlangen denselben Preis: Wer allein teurer wird, verliert Kunden, wer allein billiger wird, verschenkt Marge.',
    'Vision': '„Bis 2030 pendelt jede zweite Person in unserer Stadt mit unserem E-Bike.“',
    'Gegenstromverfahren': 'Der Vorstand gibt 5 % Wachstum vor, die Abteilungen planen im Detail und melden zurück, was machbar ist.',
    'Cash Cow': 'Ein etabliertes Waschmittel, Marktführer in einem gesättigten Markt.',
    'Question Mark': 'Ein neuer Energydrink im boomenden Markt mit erst 2 % Marktanteil.',
    'Open Innovation': 'Ein Sportartikelhersteller lässt Kunden online neue Schuhdesigns einreichen und abstimmen.',
    'Prinzipal': 'Die Aktionäre (Prinzipal) können den Vorstand (Agent) nicht ständig beobachten.',
    'Transaktionskosten': 'Zeit und Anwaltskosten, um einen Lieferanten zu finden und den Vertrag auszuhandeln.',
    'Predictive Maintenance': 'Sensoren melden ungewöhnliche Vibrationen – die Maschine wird gewartet, bevor sie ausfällt.',
    'Automation Bias': 'Ein Sachbearbeiter übernimmt den KI-Buchungsvorschlag ungeprüft, obwohl er falsch ist.',
    'Realisationsprinzip': 'Ware im Dezember geliefert und abgenommen → Umsatz im alten Jahr, auch wenn erst im Januar bezahlt wird.',
    'Lenkung (Systemtheorie)': 'Heizung: Steuerung = festes Zeitprogramm, Regelung = Thermostat misst die Temperatur und korrigiert.'
  };
  var DEF_BSP = {
    'BWL': 'Beschreiben: Wie viele Start-ups scheitern? Erklären: Warum scheitern sie? Empfehlen: Was sollte eine Gründerin tun?',
    'Betrieb': 'Eine Schreinerei kombiniert Arbeit, Maschinen und Holz zu Tischen und verkauft sie.',
    'Wirtschaften': 'Ein Café plant, wie es mit zwei Mitarbeitern und knappem Budget den Samstag schafft.',
    'Wissenschaft': 'Eine Studie misst systematisch, ob Homeoffice die Produktivität verändert.',
    'Konstitutive Entscheidungen': 'Wahl der Rechtsform, des Standorts, ein Zusammenschluss oder die Liquidation.',
    'Mergers & Acquisitions': 'Ein Konzern kauft ein Start-up und gliedert es in seine Organisation ein.',
    'Joint Venture': 'Zwei Firmen gründen gemeinsam eine GmbH, um den chinesischen Markt zu erschließen.',
    'Liquidation': 'Freiwillig: Der Inhaber schließt seinen Laden geordnet. Insolvenz: Die Firma ist zahlungsunfähig.',
    'Juristische Person': 'Eine GmbH kann selbst Verträge schließen, Eigentum haben, klagen und verklagt werden.',
    'Homo oeconomicus': 'Er vergleicht alle Angebote vollständig und kauft immer das günstigste.',
    'Unternehmensziele': '„Im nächsten Jahr den Umsatz um 5 % steigern.“',
    'Vision': '„Bis 2030 pendelt jede zweite Person in unserer Stadt mit unserem E-Bike.“',
    'Planung': 'Vor einer Messe werden Kosten, Personal und Alternativen durchgespielt, dann wird entschieden.',
    'Strategie': 'Kostenführerschaft: besonders günstig produzieren und über den Preis gewinnen.',
    'Nash-Gleichgewicht': 'Zwei Tankstellen verlangen denselben Preis – keine kann sich allein durch eine Preisänderung verbessern.',
    'Organisation': 'Feste Zuständigkeiten in der Reklamationsabteilung, damit nichts doppelt oder gar nicht bearbeitet wird.',
    'Stelle': 'Die Stelle „Einkäuferin“ bleibt bestehen, auch wenn die Person kündigt.',
    'Personalwirtschaft': 'Personalplanung, Recruiting, Weiterbildung, Entlohnung und Freisetzung.',
    'Stammpersonal': 'Die erfahrenen Facharbeiter, die auch in einer Auftragsflaute bleiben.',
    'Mitarbeiterführung': 'Die Teamleiterin führt Zielgespräche und gibt regelmäßig Feedback.',
    'Führungsstil': 'Autoritär (Chef entscheidet allein) bis kooperativ (Team entscheidet mit).',
    'Finanzierung': 'Ein Bankkredit, damit eine neue Maschine gekauft werden kann.',
    'Investition': '100.000 € heute für eine Maschine, die in den nächsten Jahren 130.000 € Überschüsse bringt.',
    'Kapitalmarkt': 'Man leiht sich heute 1.000 € und zahlt in einem Jahr 1.050 € zurück.',
    'Kosten': 'Holzverbrauch für 100 Tische, bewertet mit 20 € je Tisch = 2.000 € Materialkosten.',
    'Bilanz': 'Zum 31.12.: Vermögen 500.000 € = Eigenkapital 200.000 € + Fremdkapital 300.000 €.',
    'Liquidität': 'Die Firma kann am Monatsende Löhne und Lieferantenrechnungen pünktlich bezahlen.',
    'Cashflow': 'Im Quartal 120.000 € Einzahlungen und 90.000 € Auszahlungen → Cashflow 30.000 €.',
    'Cash-to-Cash-Periode': '30 Tage Lager + 30 Tage Kundenziel − 14 Tage Lieferantenziel = 46 Tage.',
    'Controlling': 'Monatlicher Soll-Ist-Vergleich mit Abweichungsanalyse für die Geschäftsführung.',
    'Shareholder Value': 'Börsenwert einer AG: Aktienkurs × Anzahl der Aktien.',
    'Risiko': 'Geplant 100.000 € Gewinn, erreicht 80.000 € → Risiko eingetreten; 120.000 € wären die Chance gewesen.',
    'Budget': 'Die Marketingabteilung darf 2026 höchstens 50.000 € ausgeben.',
    'Kennzahlen': 'Eigenkapitalquote = Eigenkapital ÷ Gesamtkapital, z. B. 40 %.',
    'Innovationsmanagement': 'Ideenwettbewerb, Bewertung, Prototyp, Markteinführung – gesteuert von einem Innovationsteam.',
    'Geschäftsmodell': 'Ein Musik-Streamingdienst: Gratis-Nutzung mit Werbung, Geld über Premium-Abos.',
    'Transaktionskosten': 'Zeit und Anwaltskosten, um einen Lieferanten zu finden und den Vertrag auszuhandeln.',
    'Realisationsprinzip': 'Ware im Dezember geliefert und abgenommen → Ertrag im alten Jahr, auch wenn erst im Januar bezahlt wird.'
  };
  var LIST_X = {
    'SMART-Ziele': { b: '„Umsatz bis 31.12. um 5 % steigern“ ist SMART, „besser werden“ nicht.', x: { 'Specific': 'konkret und eindeutig formuliert', 'Measurable': 'messbar: man kann prüfen, ob es erreicht ist', 'Activating': 'motivierend, spornt an', 'Reasonable': 'realistisch erreichbar', 'Time-bound': 'mit festem Termin' } },
    'Porters Five Forces': { b: 'Airline-Branche: harte Rivalität, Bahn als Ersatzprodukt, starke Kunden durch Preisvergleich.', x: { 'Rivalität unter Wettbewerbern': 'Wie hart kämpfen die bestehenden Anbieter (Preise, Werbung)?', 'Bedrohung durch neue Konkurrenten': 'Wie leicht kommen neue Anbieter in den Markt (Eintrittsbarrieren)?', 'Verhandlungsstärke der Lieferanten': 'Können Lieferanten Preise und Bedingungen diktieren?', 'Verhandlungsstärke der Kunden': 'Können Kunden die Preise drücken?', 'Bedrohung durch Ersatzprodukte': 'Gibt es Alternativen für denselben Zweck (Bahn statt Flug)?' } },
    'Die 4 Ps (Marketing-Mix im Business Plan)': { b: 'E-Bike: Premium-Modell (Product), 3.000 € (Price), Fachhandel und Online-Shop (Place), Instagram-Kampagne (Promotion).', x: { 'Price': 'Preis, Rabatte, Zahlungsbedingungen', 'Product': 'Produkt: Leistung, Qualität, Design, Marke', 'Place': 'Distribution: über welche Wege es zum Kunden kommt', 'Promotion': 'Kommunikation: Werbung, Social Media, PR' } },
    'Ziele von Wissenschaften (Pyramide)': { b: 'Wie viele Start-ups scheitern (deskriptiv)? Warum (theoretisch)? Was sollen Gründer tun (pragmatisch)?', x: { 'deskriptiv': 'beschreiben, was ist', 'theoretisch': 'erklären, warum es so ist', 'pragmatisch': 'Handlungsempfehlungen für die Praxis geben' } },
    'Ebenen der Unternehmensführung': { b: 'Leitbild „nachhaltig“ (normativ) → Öko-Produktlinie aufbauen (strategisch) → Bestellung beim Bio-Lieferanten (operativ).', x: { 'normativ': 'Werte, Vision, Leitbild: Wer wollen wir sein?', 'strategisch': 'langfristige Ausrichtung, Erfolgspotenziale aufbauen', 'operativ': 'Tagesgeschäft, konkrete Umsetzung' } },
    'Informationsstände beim Entscheiden': { b: 'Festgeldzins (Sicherheit), Würfelspiel (Risiko), Erfolg eines völlig neuen Produkts (Ungewissheit).', x: { 'Sicherheit': 'das Ergebnis ist sicher bekannt', 'Risiko': 'die Wahrscheinlichkeiten der Umweltzustände sind bekannt', 'Ungewissheit': 'die Zustände sind bekannt, ihre Wahrscheinlichkeiten nicht' } },
    'Entscheidungsregeln bei Ungewissheit': { b: 'A1: 20 / 80 / 50 → Laplace 50, Minimax 20, Maximax 80, Hurwicz (λ = 0,5) 50.', x: { 'Laplace': 'Durchschnitt: alle Zustände gleich wahrscheinlich', 'Minimax': 'Pessimist: das größte der Zeilenminima', 'Maximax': 'Optimist: das größte der Zeilenmaxima', 'Hurwicz': 'Mix: min · (1 − λ) + max · λ' } },
    'Funktionen der Kontrolle': { b: 'Der Soll-Ist-Vergleich im Vertrieb zeigt eine Lücke – darauf wird reagiert und daraus für das nächste Jahr gelernt.', x: { 'Dokumentation': 'Ergebnisse werden festgehalten', 'Disziplinierung': 'wer kontrolliert wird, arbeitet sorgfältiger', 'Entscheidungsgrundlagen': 'Abweichungen zeigen, wo gegengesteuert werden muss', 'Sammeln von Erfahrungen': 'aus Fehlern für die nächste Planung lernen', 'Entlohnung': 'Grundlage für leistungsabhängige Vergütung' } },
    'Funktionen der Budgetierung': { b: 'Marketing bekommt 50.000 €: Es muss vorausplanen, sich mit dem Vertrieb abstimmen, hat ein klares Ziel und wird am Jahresende geprüft.', x: { 'Planung': 'zwingt dazu, die Zukunft durchzudenken', 'Koordination': 'stimmt die Bereiche aufeinander ab', 'Motivation': 'eine klare Vorgabe wirkt als Ziel', 'Kontrolle': 'ermöglicht den Soll-Ist-Vergleich' } },
    'Merkmale guter Mitarbeiterführung': { b: 'Jahresgespräch mit Zielen, eigenverantwortlichem Projekt, wöchentlichem Austausch und Weiterbildung.', x: { 'Zielsetzung': 'klare Ziele vereinbaren', 'Delegation': 'Aufgaben und Verantwortung übertragen', 'Kommunikation': 'regelmäßig informieren und zuhören', 'Feedback': 'Rückmeldung zur Leistung geben', 'Coaching': 'Mitarbeitende gezielt fördern' } },
    'Werkzeuge des Prinzipals (Principal-Agent)': { b: 'Aktionäre verlangen Quartalsberichte (Transparenz), setzen einen Aufsichtsrat ein (Überwachung) und zahlen dem Vorstand Aktienoptionen (Ergebnisbeteiligung).', x: { 'Transparenzerhöhung': 'Berichtspflichten, Informationssysteme', 'Überwachung': 'Kontrolle durch Aufsichtsrat oder Prüfer', 'Ergebnisbeteiligung': 'Boni, Aktienoptionen: der Agent profitiert mit' } },
    'Theorien der Neuen Institutionenökonomie': { b: 'Soll eine Firma die Kantine selbst betreiben oder einen Caterer beauftragen? → Transaktionskostentheorie.', x: { 'Property-Rights-Theorie': 'Wem gehören die Verfügungsrechte und wie sind sie verteilt?', 'Principal-Agent-Theorie': 'Auftraggeber und Auftragnehmer mit ungleicher Information', 'Transaktionskostentheorie': 'Markt oder eigene Organisation – was kostet weniger?' } },
    'Merkmale eines Startups': { b: 'Ein 3 Jahre altes KI-Unternehmen mit neuem Produkt, das jedes Jahr seine Mitarbeiterzahl verdoppelt.', x: { 'jünger als 10 Jahre': 'ein junges Unternehmen', 'hoch innovativ': 'neue Technologie oder neues Geschäftsmodell', 'signifikantes Wachstum': 'will stark wachsen (Umsatz oder Mitarbeitende)' } },
    'Funktionen des Controllings': { b: 'Das Controlling meldet sinkende Margen, richtet die Bereiche auf das Gewinnziel aus und liefert der Geschäftsführung die Zahlen.', x: { 'Anpassungs- und Innovationsfunktion': 'hilft, auf Veränderungen der Umwelt zu reagieren', 'Zielausrichtungsfunktion': 'richtet alle Bereiche auf die Unternehmensziele aus', 'Service- und Unterstützungsfunktion': 'liefert der Führung Informationen und Methoden' } },
    'Formen der Personalentwicklung': { b: 'Azubi (Ausbildung), Meisterkurs (Fortbildung), Bäcker wird IT-Fachkraft (Umschulung), Weg zur Teamleitung (Karriereplanung).', x: { 'Ausbildung': 'Erstausbildung, z. B. Azubis oder duales Studium', 'Fortbildung': 'Weiterqualifizierung im ausgeübten Beruf', 'Umschulung': 'Qualifizierung für einen neuen Beruf', 'Karriereplanung': 'geplanter Aufstieg im Unternehmen' } },
    'Innovationsarten': { b: 'Smartphone (Produkt), Lieferdienst (Service), Abo statt Kauf (Geschäftsmodell), Roboter in der Montage (Prozess).', x: { 'Produktinnovation': 'neues oder verbessertes Produkt', 'Serviceinnovation': 'neue Dienstleistung', 'Geschäftsmodellinnovation': 'neue Art, Geld zu verdienen', 'Prozessinnovation': 'neue Herstellung oder neue Abläufe' } },
    'Perspektiven der Balanced Scorecard': { b: 'Kennzahlen: ROI (Finanzen), Kundenzufriedenheit (Kunden), Durchlaufzeit (Prozesse), Weiterbildungstage (Lernen).', x: { 'Finanzen': 'Wie sehen uns die Eigentümer? (Umsatz, ROI)', 'Kunden': 'Wie sehen uns die Kunden? (Zufriedenheit, Marktanteil)', 'interne Prozesse': 'Worin müssen wir exzellent sein? (Qualität, Durchlaufzeit)', 'Lernen und Innovation': 'Wie bleiben wir zukunftsfähig? (Weiterbildung, Ideen)' } },
    'Kriterien der Kosten- und Leistungsrechnung': { b: 'Materialkosten (Art) sind in der Fertigung (Stelle) für das Modell „City-Bike“ (Träger) angefallen.', x: { 'Kostenarten': 'Welche Kosten sind angefallen? (Material, Personal)', 'Kostenstellen': 'Wo sind sie angefallen? (Fertigung, Vertrieb)', 'Kostenträger': 'Wofür sind sie angefallen? (Produkt, Auftrag)' } },
    'Merkmale „neutral“ bei Aufwand und Ertrag': { b: 'Spekulationsgewinn (betriebsfremd), Brandschaden (außergewöhnlich), Steuernachzahlung für 2024 (periodenfremd).', x: { 'betriebsfremd': 'hat nichts mit dem Betriebszweck zu tun', 'außergewöhnlich': 'ungewöhnlich oder einmalig', 'periodenfremd': 'gehört eigentlich in ein anderes Jahr' } },
    'Phasen eines Unternehmens': { b: 'Gründung der GmbH 2020, Geschäftsbetrieb bis 2035, Auflösung und Löschung 2036.', x: { 'Gründungsphase': 'Entstehung, konstitutive Entscheidungen', 'Betriebsphase': 'laufende Geschäftstätigkeit', 'Liquidationsphase': 'Auflösung und Abwicklung' } },
    'Produktionsfaktoren im Güterkreislauf': { b: 'Schreinerei: Schreiner (Arbeit), Säge (Betriebsmittel), Holz und Leim (Werkstoffe).', x: { 'Arbeit': 'menschliche Arbeitsleistung', 'Betriebsmittel': 'Maschinen, Gebäude, Werkzeuge – werden genutzt, nicht verbraucht', 'Werkstoffe': 'Roh-, Hilfs- und Betriebsstoffe, gehen ins Produkt ein' } },
    'Der Betrieb als System ist …': { b: 'Eine Bäckerei kauft Mehl ein (offen), passt ihr Sortiment an (dynamisch) und verkauft an Kunden (marktgerichtet).', x: { 'offen': 'tauscht Güter und Informationen mit der Umwelt aus', 'dynamisch': 'verändert sich ständig', 'komplex': 'viele Elemente und Beziehungen', 'autonom': 'entscheidet selbst über seine Ziele', 'marktgerichtet': 'produziert für den Markt', 'produktiv': 'schafft Güter und Leistungen', 'sozial': 'Menschen arbeiten zusammen' } },
    'Felder des Business Model Canvas': { b: 'Lieferdienst: Wertangebot „Essen in 30 Minuten“, Kanal App, Einnahmen über Liefergebühren, Schlüsselpartner Restaurants.', x: { 'Schlüsselpartner': 'Lieferanten und Kooperationspartner', 'Schlüsselaktivitäten': 'was man unbedingt tun muss (z. B. Produktion, Plattformpflege)', 'Schlüsselressourcen': 'was man unbedingt braucht (z. B. Patente, Personal)', 'Wertangebot': 'welches Problem man für die Kunden löst', 'Kundenbeziehungen': 'wie man Kunden betreut (persönlich, Self-Service)', 'Kanäle': 'wie man Kunden erreicht (Shop, App)', 'Kundensegmente': 'für wen man Wert schafft', 'Kostenstruktur': 'die wichtigsten Kosten', 'Einnahmequellen': 'wofür Kunden zahlen (Kauf, Abo, Werbung)' } },
    'Grenzen von KI': { b: 'Ein Chatbot erfindet eine Quelle (Halluzination); ein Bewerbungsfilter benachteiligt Frauen, weil die alten Daten verzerrt waren (Bias).', x: { 'Halluzinationen': 'erfindet plausibel klingende, aber falsche Fakten', 'Korrelation statt Kausalität': 'erkennt Zusammenhänge, aber keine Ursachen', 'Datenqualität': 'schlechte Daten führen zu schlechten Ergebnissen', 'Bias': 'übernimmt Verzerrungen aus den Trainingsdaten', 'Black Box': 'Entscheidungen sind schwer nachvollziehbar', 'Kosten': 'Rechenleistung, Lizenzen und Einführung kosten viel' } },
    'Teilaufgaben im Führungskreislauf': { b: 'Ziel +5 % planen, Maßnahmen anstoßen, Kampagne durchführen, am Quartalsende Soll und Ist vergleichen.', x: { 'Planung': 'Ziele und Wege festlegen', 'Steuerung': 'Maßnahmen veranlassen und lenken', 'Umsetzung': 'die Maßnahmen ausführen', 'Kontrolle': 'Soll und Ist vergleichen, Abweichungen zurückmelden' } },
    'Wirtschaftsordnungen': { b: 'Deutschland: soziale Marktwirtschaft. DDR: sozialistische Planwirtschaft.', x: { 'kapitalistische Marktwirtschaft': 'der Markt steuert, Privateigentum, kaum Staat', 'sozialistische Planwirtschaft': 'der Staat plant Produktion und Preise, Gemeineigentum', 'soziale Marktwirtschaft': 'Markt plus sozialer Ausgleich durch den Staat' } },
    'Teilpläne der Personalplanung': { b: 'Für das neue Werk: 50 Stellen (Bedarf), Stellenanzeigen (Beschaffung), Schichtplan (Einsatz), Schulungen (Entwicklung).', x: { 'Personalbedarfsplanung': 'Wie viele und welche Mitarbeitenden brauchen wir?', 'Personalbeschaffungsplanung': 'Wie gewinnen wir sie (intern oder extern)?', 'Personalabbauplanung': 'Wie bauen wir einen Überhang ab?', 'Personaleinsatzplanung': 'Wer arbeitet wann und wo?', 'Personalentwicklungsplanung': 'Wie qualifizieren wir sie weiter?' } }
  };
  var SEQ_X = {
    'Ablauf einer M&A-Transaktion': 'Erst vorbereiten und ein Ziel suchen, dann das Unternehmen gründlich prüfen (Due Diligence), dann verhandeln und unterschreiben, zuletzt zusammenführen.',
    'Risikomanagement': 'Erst Risiken erkennen, dann bewerten (w · SH), dann steuern (vermeiden, vermindern, überwälzen oder tragen) und zuletzt kontrollieren.',
    'Informationen: von der Basis zur Entscheidung': 'Daten entstehen bei jedem Geschäftsvorfall, werden ausgewählt, im Data Warehouse gespeichert und zu Berichten für die Entscheider verdichtet.',
    'Innovationsprozess': 'Von der Idee über die Bewertung und Entwicklung bis zum Test und zur Markteinführung.',
    'Maslow – von unten nach oben': 'Bedürfnispyramide: Erst wenn die unteren Bedürfnisse erfüllt sind, motivieren die höheren. Beispiel: Wer um seinen Job fürchtet, denkt nicht an Selbstverwirklichung.',
    'Gartner Hype Cycle': 'Neue Technologien werden erst überschätzt, dann unterschätzt, bevor sie produktiv genutzt werden.',
    'Adoptionskurve nach Rogers': 'So verbreitet sich eine Innovation: von wenigen Pionieren über die Mehrheit bis zu den Nachzüglern.',
    'Prozess der Unternehmensführung': 'Erst Ziele setzen, dann Alternativen planen, entscheiden, umsetzen und mit einem Soll-Ist-Vergleich kontrollieren.',
    'Gründung nach IHK': 'Erst Plan und Genehmigungen, dann das Geld sichern, dann einen Namen finden und schließlich offiziell anmelden.',
    'E-Rechnung mit KI': 'Die KI erfasst, kontiert und prüft – der Mensch gibt am Ende frei.',
    'Produktlebenszyklus': 'Der Umsatz steigt nach der Einführung, erreicht in Reife und Sättigung seinen Höhepunkt und fällt im Rückgang.',
    'Design Thinking': 'Nutzerzentrierte Innovationsmethode: erst das Problem verstehen, dann Ideen, Prototypen und Tests mit echten Nutzern.',
    'Meilensteine der KI': 'Von der Namensgebung der KI 1956 bis zu heutigen KI-Agenten.',
    'Theorien der Unternehmensführung (zeitlich)': 'Vom Taylorismus (Effizienz am Arbeitsplatz) bis zur Neuen Institutionenökonomie (Verträge und Anreize).',
    'Liquidation einer GmbH': 'Gesetzlicher Ablauf: Beschluss, Bekanntmachung, Abwicklung, Schutz der Gläubiger durch das Sperrjahr – erst danach bekommen die Gesellschafter Geld.',
    'GuV nach dem Gesamtkostenverfahren': 'Alle Erträge und Aufwendungen der Periode nach Arten gegliedert; am Ende steht das Betriebsergebnis (EBIT).'
  };
  var RF_X = {
    'Einzelunternehmen': 'Eine Person betreibt das Unternehmen allein und auf eigenes Risiko. Beispiel: Malermeister Huber e. K.',
    'GbR': 'Mindestens zwei Personen verfolgen gemeinsam einen Zweck. Beispiel: Zwei Freundinnen eröffnen ein Fotostudio.',
    'OHG': 'Personengesellschaft mit Handelsgewerbe, in der alle voll haften. Beispiel: Geschwister führen einen Großhandel.',
    'KG': 'Personengesellschaft mit Vollhaftern (Komplementäre) und Teilhaftern (Kommanditisten). Beispiel: Die Mutter leitet, die Kinder sind mit Einlagen beteiligt.',
    'GmbH': 'Kapitalgesellschaft, die nur mit dem Firmenvermögen haftet. Beispiel: ein mittelständischer Maschinenbauer.',
    'UG (haftungsbeschränkt)': '„Mini-GmbH“ für Gründer mit wenig Kapital. Beispiel: ein Start-up mit 500 € Stammkapital.',
    'AG': 'Kapitalgesellschaft, deren Anteile (Aktien) auch an der Börse gehandelt werden können. Beispiel: große börsennotierte Industriekonzerne.',
    'SE': 'Europäische Aktiengesellschaft, die in mehreren EU-Ländern tätig ist. Beispiel: große europäische Software- oder Versicherungskonzerne.',
    'eG': 'Die Mitglieder fördern sich gegenseitig. Beispiel: Volksbanken oder Wohnungsgenossenschaften.'
  };
  var BIL_X = {
    AV: 'Anlagevermögen: Vermögen, das dauerhaft dem Betrieb dient (Gebäude, Maschinen, Patente, Beteiligungen).',
    UV: 'Umlaufvermögen: Vermögen, das nur kurz bleibt – es wird verbraucht, verkauft oder ist schon Geld (Vorräte, Forderungen, Bank, Kasse).',
    EK: 'Eigenkapital: Kapital der Eigentümer (Einlagen und einbehaltene Gewinne).',
    FK: 'Fremdkapital: Schulden gegenüber Dritten (Darlehen, Lieferantenrechnungen, Rückstellungen).',
    X: 'Nicht in die Bilanz: Stromgrößen der GuV (Umsatz, Löhne, Abschreibungen) und alles, was dem Unternehmen am Stichtag nicht gehört.'
  };

  RR._bwl = { calculator: calculator, parseNum: parseNum, reg: reg, dnd: dnd, zoneAttrs: zoneAttrs, qBtn: qBtn, info: info, nextBtn: nextBtn, wrong: wrong, bsp: bsp, fxHtml: fxHtml, FACTS: FACTS, LIST_W: LIST_W, FORMS: FORMS, RULES: RULES, DEFS: DEFS, LISTS: LISTS, FX: FX, FX_OF: FX_OF, TERM_BSP: TERM_BSP, DEF_BSP: DEF_BSP, LIST_X: LIST_X, SEQ_X: SEQ_X, RF_X: RF_X, TERMS: TERMS, SEQS: SEQS, RF: RF, TASKS: TASKS };
})();
