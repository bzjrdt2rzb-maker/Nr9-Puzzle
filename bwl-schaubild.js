/* Schaubild-Puzzle: Modelle und Schaubilder aus den Folien erst ansehen und
   erklären lassen, dann zerlegt wieder zusammensetzen.
   Jedes Schaubild: Rasterlayout aus Kästchen. Ein Kästchen ist entweder fest
   (Überschrift, Pfeil, Zahl) oder ein Puzzlefeld, das ab Stufe `lv` frei bleibt.
   Felder: r/c = Zeile/Spalte, rs/cs = Ausdehnung, t = Text, x = Erklärung,
   h = Tipp im leeren Feld (Stufe 1, mit hk auf allen Stufen), k = Art (head|arrow|num|op|blank). */
(function () {
  'use strict';
  var RR = window.RR, U = RR.U, $ = U.$, $$ = U.$$, esc = U.esc, B = RR._bwl;
  if (!B || !B.dnd) return;

  var SB = [
    { id: 'five', t: 'Porters Five Forces', topic: 'theorien', cols: 3,
      was: 'Porters Five Forces (1980) ist ein Schaubild, mit dem man prüft, wie attraktiv eine Branche ist, also ob man dort gut Geld verdienen kann. Fünf Kräfte drücken auf den Gewinn: in der Mitte der Wettbewerb der Firmen untereinander, drumherum vier Kräfte von außen. Je stärker die Kräfte, desto unattraktiver die Branche.',
      it: [
        { r: 1, c: 2, t: 'Bedrohung durch neue Konkurrenten', h: 'oben: wer neu dazukommt', x: 'Wie leicht können neue Firmen in die Branche einsteigen? Je leichter der Einstieg, desto mehr Druck auf die Preise.' },
        { r: 2, c: 1, t: 'Verhandlungsmacht der Lieferanten', h: 'links: wer uns beliefert', x: 'Können Lieferanten hohe Preise durchsetzen, z. B. weil es nur wenige von ihnen gibt?' },
        { r: 2, c: 2, t: 'Rivalität unter den Wettbewerbern', h: 'Mitte: Kampf der bestehenden Firmen', x: 'Die Mitte: Wie hart kämpfen die Firmen, die schon in der Branche sind, gegeneinander (Preiskampf, Werbung)? Alle anderen Kräfte wirken darauf ein.', core: 1 },
        { r: 2, c: 3, t: 'Verhandlungsmacht der Kunden', h: 'rechts: wer bei uns kauft', x: 'Können Kunden (Abnehmer) niedrige Preise erzwingen, z. B. weil sie sehr groß sind oder leicht wechseln können?' },
        { r: 3, c: 2, t: 'Bedrohung durch Ersatzprodukte', h: 'unten: was unser Produkt ersetzen kann', x: 'Gibt es andere Produkte, die dasselbe Bedürfnis erfüllen? Beispiel: Bahn statt Flugzeug, Streaming statt DVD.' }
      ],
      fakes: [['Verhandlungsmacht der Mitarbeiter', 'Mitarbeiter gehören nicht zu Porters fünf Kräften. Er betrachtet nur die Marktkräfte rund um die Branche.'],
        ['Bedrohung durch den Staat', 'Der Staat ist keine der fünf Kräfte. Die fünf sind: neue Konkurrenten, Lieferanten, Kunden, Ersatzprodukte und die Rivalität in der Mitte.']] },

    { id: 'bilanz', t: 'Aufbau der Bilanz', topic: 'bilanz', cols: 2,
      was: 'Die Bilanz ist ein „Foto“ des Unternehmens an einem Stichtag (z. B. 31.12.). Links steht, wofür das Geld steckt (das Vermögen), rechts, woher dieses Geld kommt (das Kapital). Beide Seiten sind immer gleich groß, weil jeder Euro Vermögen irgendwoher stammen muss.',
      it: [
        { r: 1, c: 1, t: 'Aktiva', lv: 2, k: 'head', h: 'linke Seite', x: 'Linke Seite: Wie ist das Geld angelegt? (Mittelverwendung). Hier steht das Vermögen.' },
        { r: 1, c: 2, t: 'Passiva', lv: 2, k: 'head', h: 'rechte Seite', x: 'Rechte Seite: Woher kommt das Geld? (Mittelherkunft). Hier steht das Kapital.' },
        { r: 2, c: 1, t: 'Anlagevermögen', h: 'links oben: bleibt lange', x: 'Bleibt lange im Unternehmen: Grundstücke, Gebäude, Maschinen, Beteiligungen.' },
        { r: 2, c: 2, t: 'Eigenkapital', h: 'rechts oben: von den Eigentümern', x: 'Geld der Eigentümer: ihre Einlagen und einbehaltene Gewinne.' },
        { r: 3, c: 1, t: 'Umlaufvermögen', h: 'links unten: kurzfristig', x: 'Ist nur kurz da und „läuft um“: Vorräte, Forderungen (Kunden schulden uns Geld), Kasse, Bankguthaben.' },
        { r: 3, c: 2, t: 'Fremdkapital', h: 'rechts unten: von Gläubigern', x: 'Geld von Gläubigern, das zurückgezahlt werden muss: Bankkredite, Verbindlichkeiten (wir schulden Lieferanten Geld), Rückstellungen.' },
        { r: 4, c: 1, cs: 2, t: 'Summe Aktiva = Summe Passiva', fix: 1, k: 'head', x: 'Muss immer gleich sein: Jeder Euro Vermögen (links) kommt aus einer Quelle (rechts).' }
      ],
      fakes: [['Umsatzerlöse', 'Umsatzerlöse stehen nicht in der Bilanz, sondern in der GuV. Die Bilanz zeigt einen Zeitpunkt, die GuV einen Zeitraum.'],
        ['Aufwand', 'Aufwand gehört in die GuV (Gewinn- und Verlustrechnung), nicht in die Bilanz.']] },

    { id: 'swot', t: 'SWOT-Analyse', topic: 'swot', cols: 3,
      was: 'Die SWOT-Analyse ist eine Vier-Felder-Tafel. Sie stellt die interne Sicht (Stärken und Schwächen des eigenen Unternehmens) der externen Sicht (Chancen und Risiken im Umfeld) gegenüber. Wo sich eine Zeile und eine Spalte kreuzen, steht die passende Strategie. Der Name kommt aus dem Englischen: Strengths, Weaknesses, Opportunities, Threats.',
      it: [
        { r: 1, c: 1, t: '', fix: 1, k: 'blank' },
        { r: 1, c: 2, t: 'Stärken (S, intern)', fix: 1, k: 'head', x: 'Worin das eigene Unternehmen gut ist (interne Sicht).' },
        { r: 1, c: 3, t: 'Schwächen (W, intern)', fix: 1, k: 'head', x: 'Worin das eigene Unternehmen schlecht ist (interne Sicht).' },
        { r: 2, c: 1, t: 'Chancen (O, extern)', fix: 1, k: 'head', x: 'Günstige Entwicklungen im Umfeld, z. B. ein wachsender Markt (externe Sicht).' },
        { r: 3, c: 1, t: 'Risiken (T, extern)', fix: 1, k: 'head', x: 'Gefahren aus dem Umfeld, z. B. ein neuer Konkurrent (externe Sicht).' },
        { r: 2, c: 2, t: 'S-O: forcieren', h: 'Stärke trifft Chance', x: 'Offensivstrategie: Stärken nutzen, um Chancen zu ergreifen.' },
        { r: 2, c: 3, t: 'W-O: besser werden', h: 'Schwäche trifft Chance', x: 'Entwicklungsstrategie: Schwächen abbauen, um Chancen nutzen zu können.' },
        { r: 3, c: 2, t: 'S-T: absichern', h: 'Stärke trifft Risiko', x: 'Präventionsstrategie: Stärken nutzen, um Risiken abzuwehren.' },
        { r: 3, c: 3, t: 'W-T: vorsichtig auswählen', h: 'Schwäche trifft Risiko', x: 'Defensivstrategie: Hier trifft eine Schwäche auf ein Risiko, also Schaden begrenzen.' }
      ],
      fakes: [['S-W: ausgleichen', 'Stärken und Schwächen sind beide intern. Die SWOT kombiniert immer eine interne mit einer externen Sicht.'],
        ['O-T: abwarten', 'Chancen und Risiken sind beide extern. Die SWOT kombiniert immer eine interne mit einer externen Sicht.']] },

    { id: 'bcg', t: 'BCG-Matrix', topic: 'swot', cols: 3,
      was: 'Die BCG-Matrix (von der Boston Consulting Group) sortiert die Produkte eines Unternehmens nach zwei Fragen: Wächst der Markt stark? Und hat das Produkt im Vergleich zum größten Konkurrenten einen hohen Marktanteil? So entstehen vier Felder mit bildhaften Namen.',
      it: [
        { r: 1, c: 1, t: '', fix: 1, k: 'blank' },
        { r: 1, c: 2, t: 'niedriger relativer Marktanteil', fix: 1, k: 'head' },
        { r: 1, c: 3, t: 'hoher relativer Marktanteil', fix: 1, k: 'head' },
        { r: 2, c: 1, t: 'hohes Marktwachstum', fix: 1, k: 'head' },
        { r: 3, c: 1, t: 'niedriges Marktwachstum', fix: 1, k: 'head' },
        { r: 2, c: 2, t: 'Question Marks', h: 'neu und unsicher', x: 'Hohes Wachstum, aber niedriger Marktanteil: neue Produkte, deren Zukunft ungewiss ist.' },
        { r: 2, c: 3, t: 'Stars', h: 'Gewinner im Wachstumsmarkt', x: 'Hohes Wachstum und hoher Marktanteil: brauchen viel Geld, um vorne zu bleiben.' },
        { r: 3, c: 2, t: 'Poor Dogs', h: 'Kandidat zum Aussortieren', x: 'Niedriges Wachstum und niedriger Marktanteil: Kandidaten zum Aussortieren.' },
        { r: 3, c: 3, t: 'Cash Cows', h: 'bringt viel Geld', x: 'Niedriges Wachstum, hoher Marktanteil: bringen viel Geld und brauchen wenig Investitionen („Melkkühe“).' }
      ],
      fakes: [['Rising Stars', 'Gibt es in der BCG-Matrix nicht. Die vier Felder heißen Question Marks, Stars, Cash Cows und Poor Dogs.'],
        ['Golden Eggs', 'Gibt es in der BCG-Matrix nicht. Die vier Felder heißen Question Marks, Stars, Cash Cows und Poor Dogs.']] },

    { id: 'finanz', t: 'Finanzierungsarten (Vier-Felder-Tafel)', topic: 'finanz', cols: 3,
      was: 'Finanzierung heißt: Geld beschaffen. Die Vier-Felder-Tafel ordnet jede Finanzierung nach zwei Fragen. Kommt das Geld von außen oder aus dem Unternehmen selbst? Und wird der Geldgeber Eigentümer (Eigenkapital) oder nur Gläubiger, der sein Geld zurückbekommt (Fremdkapital)?',
      it: [
        { r: 1, c: 1, t: '', fix: 1, k: 'blank' },
        { r: 1, c: 2, t: 'Eigenkapital (Geldgeber wird Eigentümer)', fix: 1, k: 'head' },
        { r: 1, c: 3, t: 'Fremdkapital (Geldgeber wird Gläubiger)', fix: 1, k: 'head' },
        { r: 2, c: 1, t: 'Außenfinanzierung (Geld von außen)', fix: 1, k: 'head' },
        { r: 3, c: 1, t: 'Innenfinanzierung (Geld aus dem Unternehmen)', fix: 1, k: 'head' },
        { r: 2, c: 2, t: 'Beteiligungsfinanzierung', h: 'Eigentümer zahlen ein', x: 'Außen + eigen: Eigentümer bringen Geld ein, z. B. durch neue Aktien. Laut Dozent eine der häufigsten Arten.' },
        { r: 2, c: 3, t: 'Kreditfinanzierung', h: 'die Bank leiht Geld', x: 'Außen + fremd: Geld von der Bank („Bank, bitte gib Geld“), das mit Zinsen zurückgezahlt wird. Laut Dozent eine der häufigsten Arten.' },
        { r: 3, c: 2, t: 'Selbstfinanzierung', h: 'Gewinn bleibt im Unternehmen', x: 'Innen + eigen: Der Gewinn wird nicht ausgeschüttet, sondern wieder investiert (Gewinnthesaurierung).' },
        { r: 3, c: 3, t: 'Rückstellungsbildung', h: 'Geld für spätere Pflichten', x: 'Innen + fremd: Geld für spätere Verpflichtungen (z. B. Betriebsrenten) wird zurückgelegt und kann bis dahin genutzt werden.' }
      ],
      fakes: [['Steuerfinanzierung', 'Kein Feld der Tafel. Steuern finanzieren den Staat, nicht das Unternehmen.'],
        ['Umsatzfinanzierung', 'Kein Feld der Tafel. Die vier Felder sind Beteiligungs-, Kredit-, Selbstfinanzierung und Rückstellungsbildung.']] },

    { id: 'ebenen', t: 'Die drei Ebenen der Unternehmensführung', topic: 'ufbegriff', cols: 2, pyr: 1,
      was: 'Unternehmensführung findet auf drei Ebenen statt, gezeichnet als Pyramide. Oben wird festgelegt, wer das Unternehmen sein will. In der Mitte wird entschieden, wohin es langfristig geht. Unten läuft das Tagesgeschäft. Zu jeder Ebene gehört eine Leitfrage.',
      it: [
        { r: 1, c: 1, t: 'normativ', h: 'oben', x: 'Legt die Identität fest: Werte, Normen, die Mission. Gilt dauerhaft.', w: 1 },
        { r: 1, c: 2, t: 'Legitimität: Dürfen und wollen wir das?', lv: 2, h: 'Leitfrage oben', x: 'Die Leitfrage der normativen Ebene.' },
        { r: 2, c: 1, t: 'strategisch', h: 'Mitte', x: 'Erschließt neue Erfolgspotenziale (z. B. neue Märkte) und entwickelt bestehende. Langfristig.', w: 2 },
        { r: 2, c: 2, t: 'Effektivität: Tun wir die richtigen Dinge?', lv: 2, h: 'Leitfrage Mitte', x: 'Die Leitfrage der strategischen Ebene. Effektiv = das Richtige tun.' },
        { r: 3, c: 1, t: 'operativ', h: 'unten', x: 'Plant, steuert und kontrolliert das laufende Geschäft. Kurzfristig.', w: 3 },
        { r: 3, c: 2, t: 'Effizienz: Tun wir die Dinge richtig?', lv: 2, h: 'Leitfrage unten', x: 'Die Leitfrage der operativen Ebene. Effizient = mit wenig Aufwand.' }
      ],
      fakes: [['taktisch', 'Die Vorlesung unterscheidet nur normativ, strategisch und operativ.'],
        ['Rentabilität: Lohnt sich das?', 'Keine der drei Leitfragen. Die Leitfragen fragen nach Legitimität, Effektivität und Effizienz.']] },

    { id: 'wiss', t: 'Die drei Ziele der BWL (Pyramide)', topic: 'bwldef', cols: 2, pyr: 1,
      was: 'Die BWL verfolgt drei Ziele, die aufeinander aufbauen, gezeichnet als Pyramide. Unten liegt die Grundlage: Erst muss man etwas beschreiben können, dann erklären, und erst ganz oben gibt man Empfehlungen.',
      it: [
        { r: 1, c: 1, t: 'pragmatisch', h: 'Spitze', x: 'Praktisch: Empfehlungen geben, gestalten („Was sollte ein Unternehmen tun?“).', w: 1 },
        { r: 1, c: 2, t: 'Empfehlungen geben, gestalten', lv: 2, h: 'was die Spitze tut', x: 'Die Aufgabe der pragmatischen Ebene.' },
        { r: 2, c: 1, t: 'theoretisch', h: 'Mitte', x: 'Erklären (Ursache → Wirkung) und vorhersagen.', w: 2 },
        { r: 2, c: 2, t: 'erklären und vorhersagen', lv: 2, h: 'was die Mitte tut', x: 'Die Aufgabe der theoretischen Ebene.' },
        { r: 3, c: 1, t: 'deskriptiv', h: 'Basis', x: 'Beschreibend: Begriffe festlegen, einteilen, beschreiben.', w: 3 },
        { r: 3, c: 2, t: 'Begriffe festlegen, beschreiben', lv: 2, h: 'was die Basis tut', x: 'Die Aufgabe der deskriptiven Ebene.' }
      ],
      fakes: [['normativ', '„Normativ“ ist eine Ebene der Unternehmensführung, kein Ziel in der BWL-Pyramide.'],
        ['Werte festlegen', 'Werte festlegen gehört zur normativen Unternehmensführung, nicht zu den Zielen der BWL als Wissenschaft.']] },

    { id: 'kreis', t: 'Führungskreislauf', topic: 'ufbegriff', cols: 3,
      was: 'Führung läuft im Kreis: Man plant, steuert, setzt um und kontrolliert. Das Ergebnis der Kontrolle ist der Ausgangspunkt für die nächste Planung. Planung, Steuerung und Kontrolle bilden das Führungssystem, die Umsetzung das Ausführungssystem. Gelesen wird oben beginnend im Uhrzeigersinn.',
      it: [
        { r: 1, c: 1, t: '↗', fix: 1, k: 'arrow' },
        { r: 1, c: 2, t: 'Planung', h: 'Start (Schritt 1)', hk: 1, x: 'Ziele setzen und festlegen, was getan werden soll. Teil des Führungssystems.' },
        { r: 1, c: 3, t: '↘', fix: 1, k: 'arrow' },
        { r: 2, c: 1, t: 'Kontrolle', h: 'Schritt 4', x: 'Soll und Ist vergleichen. Abweichungen fließen in die nächste Planung. Teil des Führungssystems.' },
        { r: 2, c: 2, t: 'Führungs­kreislauf', fix: 1, k: 'head' },
        { r: 2, c: 3, t: 'Steuerung', h: 'Schritt 2', x: 'Maßnahmen veranlassen und die Abläufe lenken. Teil des Führungssystems.' },
        { r: 3, c: 1, t: '↖', fix: 1, k: 'arrow' },
        { r: 3, c: 2, t: 'Umsetzung', h: 'Schritt 3', x: 'Die eigentliche Ausführung der Aufgaben. Das ist das Ausführungssystem.' },
        { r: 3, c: 3, t: '↙', fix: 1, k: 'arrow' }
      ],
      fakes: [['Motivation', 'Gehört nicht zu den vier Schritten des Führungskreislaufs (Planung, Steuerung, Umsetzung, Kontrolle).'],
        ['Organisation', 'Gehört nicht zu den vier Schritten des Führungskreislaufs (Planung, Steuerung, Umsetzung, Kontrolle).']] },

    { id: 'bsc', t: 'Balanced Scorecard: vier Perspektiven', topic: 'budget', cols: 2,
      was: 'Die Balanced Scorecard (BSC) ist ein Kennzahlensystem im Controlling. Sie schaut nicht nur auf Geld, sondern misst das Unternehmen aus vier Blickwinkeln (Perspektiven). Die Perspektiven bauen als Ursache-Wirkungs-Kette aufeinander auf: Lernen verbessert die Prozesse, gute Prozesse machen Kunden zufrieden, zufriedene Kunden bringen finanziellen Erfolg.',
      it: [
        { r: 1, c: 1, t: 'Finanzen', h: 'ganz oben: das Ziel', x: 'Wie sehen uns die Kapitalgeber? Kennzahl z. B. ROCE.' },
        { r: 1, c: 2, t: 'z. B. ROCE', lv: 2, h: 'Kennzahl oben', x: 'ROCE = Jahresüberschuss ÷ betriebsnotwendiges Kapital.', k: 'num' },
        { r: 2, c: 1, t: '↑ bewirkt', fix: 1, k: 'arrow' },
        { r: 3, c: 1, t: 'Kunden', h: 'zweite Stufe', x: 'Wie sehen uns die Kunden? Kennzahl z. B. Kundentreue.' },
        { r: 3, c: 2, t: 'z. B. Kundentreue', lv: 2, h: 'Kennzahl', x: 'Treue Kunden kaufen wieder und bringen Umsatz.', k: 'num' },
        { r: 4, c: 1, t: '↑ bewirkt', fix: 1, k: 'arrow' },
        { r: 5, c: 1, t: 'interne Prozesse', h: 'dritte Stufe', x: 'Worin müssen wir intern gut sein? Kennzahl z. B. Durchlaufzeit.' },
        { r: 5, c: 2, t: 'z. B. Durchlaufzeit', lv: 2, h: 'Kennzahl', x: 'Wie lange ein Auftrag durch das Unternehmen braucht.', k: 'num' },
        { r: 6, c: 1, t: '↑ bewirkt', fix: 1, k: 'arrow' },
        { r: 7, c: 1, t: 'Lernen und Innovation', h: 'Basis', x: 'Wie bleiben wir zukunftsfähig? Kennzahl z. B. Wissen der Mitarbeiter.' },
        { r: 7, c: 2, t: 'z. B. Wissen der Mitarbeiter', lv: 2, h: 'Kennzahl', x: 'Gut ausgebildete Mitarbeiter verbessern die Prozesse.', k: 'num' }
      ],
      fakes: [['Umwelt', 'Keine der vier BSC-Perspektiven. Die vier sind Finanzen, Kunden, interne Prozesse sowie Lernen und Innovation.'],
        ['Lieferanten', 'Keine der vier BSC-Perspektiven. Die vier sind Finanzen, Kunden, interne Prozesse sowie Lernen und Innovation.']] },

    { id: 'ergebnis', t: 'Vom Gesamtergebnis zum Betriebsergebnis', topic: 'ergebnis', cols: 3, calc: 1,
      was: 'Wie viel hat das Unternehmen wirklich mit seinem Kerngeschäft verdient? Dieses Rechenschema aus der Vorlesung zieht Schritt für Schritt alles ab, was nicht zum normalen Betrieb gehört. Die Zahlen sind das Beispiel aus der Vorlesung.',
      it: [
        { r: 1, c: 1, t: '', fix: 1, k: 'op' }, { r: 1, c: 2, t: 'Ertrag', lv: 2, h: 'Start: alles, was hereinkommt', x: 'Alle Wertzuflüsse des Jahres.' }, { r: 1, c: 3, t: '3.250', fix: 1, k: 'num' },
        { r: 2, c: 1, t: '−', fix: 1, k: 'op' }, { r: 2, c: 2, t: 'Aufwand', lv: 2, h: 'alles, was verbraucht wird', x: 'Aller Werteverzehr des Jahres.' }, { r: 2, c: 3, t: '2.000', fix: 1, k: 'num' },
        { r: 3, c: 1, t: '=', fix: 1, k: 'op' }, { r: 3, c: 2, t: 'Gesamtergebnis', h: 'erstes Zwischenergebnis', x: 'Ertrag − Aufwand: die gesamte Änderung des Eigenkapitals (Gewinn oder Verlust).' }, { r: 3, c: 3, t: '1.250', fix: 1, k: 'num' },
        { r: 4, c: 1, t: '−', fix: 1, k: 'op' }, { r: 4, c: 2, t: 'neutrales Ergebnis', h: 'betriebsfremd, außergewöhnlich, periodenfremd', x: 'Alles, was nicht zum normalen Kerngeschäft gehört, z. B. Spekulationsgewinne oder ein Brand.' }, { r: 4, c: 3, t: '250', fix: 1, k: 'num' },
        { r: 5, c: 1, t: '=', fix: 1, k: 'op' }, { r: 5, c: 2, t: 'ordentliches Ergebnis', h: 'nur das normale Geschäft', x: 'Das Ergebnis aus dem regelmäßigen Kerngeschäft.' }, { r: 5, c: 3, t: '1.000', fix: 1, k: 'num' },
        { r: 6, c: 1, t: '−', fix: 1, k: 'op' }, { r: 6, c: 2, t: 'Zusatzkosten (kalkulatorisch)', h: 'Kosten, die nie bezahlt werden', x: 'Kosten, die eigentlich anfallen, aber nie bezahlt werden: Zinsen auf das eigene Kapital (600), Unternehmerlohn (180), Miete für eigene Räume (150).' }, { r: 6, c: 3, t: '930', fix: 1, k: 'num' },
        { r: 7, c: 1, t: '=', fix: 1, k: 'op' }, { r: 7, c: 2, t: 'Betriebsergebnis', h: 'der „echte“ Betriebsgewinn', x: 'Erlöse − Kosten: der echte Gewinn aus dem Betrieb, ein Residualgewinn als Belohnung für das unternehmerische Risiko.' }, { r: 7, c: 3, t: '70', fix: 1, k: 'num' }
      ],
      fakes: [['Umsatzsteuer', 'Die Umsatzsteuer ist ein durchlaufender Posten und kommt in diesem Schema nicht vor.'],
        ['Cash-Flow', 'Der Cash-Flow ist eine Zahlungsgröße und kommt in diesem Schema nicht vor.']] },

    { id: 'regel', t: 'Steuerung, Regelung, Lenkung', topic: 'system', cols: 2,
      was: 'Die Systemtheorie betrachtet ein Unternehmen wie ein technisches System, das man beeinflussen will. Es gibt drei Arten: vorausschauend, rückblickend oder beides. Merkhilfe: Steuerung schaut nach vorn, Regelung schaut zurück, Lenkung macht beides.',
      it: [
        { r: 1, c: 1, t: 'Steuerung', h: 'schaut nach vorn', x: 'Erfasst Störgrößen schon vorab und greift ein, bevor das Ergebnis entsteht. Beispiel: Der Außenfühler meldet Kälte, die Heizung dreht vorher hoch.' },
        { r: 1, c: 2, t: 'vorausschauend: Störgrößen vorab erfassen', fix: 1, k: 'head' },
        { r: 2, c: 1, t: 'Regelung', h: 'schaut zurück', x: 'Überwacht den Output und greift bei Abweichung ein (Rückkopplung, Feedback). Beispiel: Das Thermostat misst 19 °C statt 21 °C und dreht auf.' },
        { r: 2, c: 2, t: 'rückblickend: Output überwachen (Feedback)', fix: 1, k: 'head' },
        { r: 3, c: 1, t: 'Lenkung', h: 'macht beides', x: 'Steuerung + Regelung: Störungen vorab berücksichtigen und zusätzlich das Ergebnis kontrollieren.' },
        { r: 3, c: 2, t: 'beides kombiniert', fix: 1, k: 'head' }
      ],
      fakes: [['Kontrolle', 'Kontrolle allein ist keiner der drei Begriffe der Systemtheorie (Steuerung, Regelung, Lenkung).']] },

    { id: 'plz', t: 'Produktlebenszyklus', topic: 'swot', cols: 2,
      was: 'Jedes Produkt durchläuft ein „Leben“: Es wird entwickelt, auf den Markt gebracht, verkauft sich immer besser, erreicht den Höhepunkt und wird irgendwann kaum noch gekauft. Gelesen wird von oben nach unten (die Zeit läuft nach unten).',
      it: [
        { r: 1, c: 1, t: 'Entwicklung', h: 'Phase 1', x: 'Das Produkt wird entwickelt. Es gibt noch keinen Umsatz, nur Kosten.' },
        { r: 1, c: 2, t: 'noch kein Umsatz', fix: 1, k: 'num' },
        { r: 2, c: 1, t: 'Einführung', h: 'Phase 2', x: 'Das Produkt kommt auf den Markt. Ab dem Break-Even wird Gewinn gemacht.' },
        { r: 2, c: 2, t: 'ab dem Break-Even Gewinn', fix: 1, k: 'num' },
        { r: 3, c: 1, t: 'Wachstum', h: 'Phase 3', x: 'Der Umsatz steigt schnell. Der Gewinn erreicht sein Maximum vor dem Umsatz.' },
        { r: 3, c: 2, t: 'Gewinn erreicht sein Maximum', fix: 1, k: 'num' },
        { r: 4, c: 1, t: 'Reife', h: 'Phase 4', x: 'Der Umsatz erreicht sein Maximum.' },
        { r: 4, c: 2, t: 'Umsatzmaximum', fix: 1, k: 'num' },
        { r: 5, c: 1, t: 'Sättigung', h: 'Phase 5', x: 'Fast alle, die das Produkt wollen, haben es schon. Der Umsatz stagniert.' },
        { r: 5, c: 2, t: 'Umsatz stagniert', fix: 1, k: 'num' },
        { r: 6, c: 1, t: 'Rückgang', h: 'Phase 6', x: 'Das Produkt wird kaum noch gekauft.' },
        { r: 6, c: 2, t: 'Umsatz sinkt', fix: 1, k: 'num' }
      ],
      fakes: [['Erholung', 'Gibt es im Produktlebenszyklus nicht. Nach dem Rückgang ist das Produkt am Ende.'],
        ['Expansion', 'Heißt in der Vorlesung Wachstum.']] },

    { id: 'bmc', t: 'Business Model Canvas', topic: 'gm', cols: 10, wide: 1,
      was: 'Der Business Model Canvas ist ein Plakat mit 9 Feldern, auf dem man ein Geschäftsmodell auf einen Blick beschreibt, also wie ein Unternehmen funktioniert und Geld verdient. In der Mitte steht das Wertangebot. Rechts davon steht alles rund um die Kunden, links alles, was man intern dafür braucht. Unten stehen Kosten und Einnahmen.',
      it: [
        { r: 1, c: 1, cs: 2, rs: 2, t: 'Schlüsselpartner', h: 'ganz links', x: 'Wer hilft uns? Lieferanten, Partnerfirmen.' },
        { r: 1, c: 3, cs: 2, t: 'Schlüsselaktivitäten', h: 'links oben', x: 'Was müssen wir tun? Z. B. produzieren oder eine Plattform betreiben.' },
        { r: 2, c: 3, cs: 2, t: 'Schlüsselressourcen', h: 'links unten', x: 'Was brauchen wir dafür? Z. B. Maschinen, Patente, Mitarbeiter.' },
        { r: 1, c: 5, cs: 2, rs: 2, t: 'Wertangebot', h: 'Mitte', x: 'Welchen Nutzen bieten wir den Kunden (Value Proposition)? Das Herz des Canvas.', core: 1 },
        { r: 1, c: 7, cs: 2, t: 'Kundenbeziehungen', h: 'rechts oben', x: 'Wie pflegen wir den Kontakt? Z. B. persönliche Beratung oder Community.' },
        { r: 2, c: 7, cs: 2, t: 'Kanäle', h: 'rechts unten', x: 'Wie erreichen wir die Kunden? Z. B. Laden, App, Online-Shop.' },
        { r: 1, c: 9, cs: 2, rs: 2, t: 'Kundensegmente', h: 'ganz rechts', x: 'Für wen schaffen wir Wert? Welche Kundengruppen?' },
        { r: 3, c: 1, cs: 5, t: 'Kostenstruktur', h: 'unten links', x: 'Welche Kosten entstehen durch das Geschäftsmodell?' },
        { r: 3, c: 6, cs: 5, t: 'Einnahmequellen', h: 'unten rechts', x: 'Wofür zahlen die Kunden? Z. B. Verkauf, Abo, Gebühren.' }
      ],
      fakes: [['Wettbewerber', 'Der Canvas hat kein Feld für Wettbewerber. Die 9 Felder beschreiben nur das eigene Geschäftsmodell.'],
        ['Vision', 'Der Canvas hat kein Feld für die Vision.']] }
  ];

  /* ---------- Lernstand: welche Schaubilder schon angesehen ---------- */
  var LS = 'rr-sb-v1', seen = {};
  try { seen = JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { seen = {}; }
  function markSeen(id) { seen[id] = (seen[id] || 0) + 1; try { localStorage.setItem(LS, JSON.stringify(seen)); } catch (e) { /* privat */ } }

  function isSlot(it, L) { return !it.fix && L >= (it.lv || 1); }
  function pos(it) { return 'grid-row:' + it.r + (it.rs ? ' / span ' + it.rs : '') + ';grid-column:' + it.c + (it.cs ? ' / span ' + it.cs : ''); }
  function cls(it, S) { return 'sb-it' + (it.k ? ' sb-' + it.k : '') + (it.core ? ' sb-core' : '') + (S.pyr && it.w ? ' sb-w' + it.w : ''); }
  function gridOpen(S, extra) { return '<div class="sb-grid' + (S.wide ? ' sb-wide' : '') + (S.calc ? ' sb-calc' : '') + (extra || '') + '" style="--c:' + S.cols + '">'; }
  function staticHtml(S) {
    return gridOpen(S) + S.it.map(function (it) { return '<div class="' + cls(it, S) + '" style="' + pos(it) + '">' + esc(it.t) + '</div>'; }).join('') + '</div>';
  }

  B.reg({
    id: 'schaubild', cat: 'memo', name: 'Schaubild-Puzzle', short: 'Modelle ansehen und zusammensetzen', c: ['#c4b5fd', '#7c3aed'], par: 80, weight: 1,
    how: function (l) {
      return 'Erst ansehen: Tippe die Kästchen an, um sie erklärt zu bekommen. Dann wird das Schaubild zerlegt und du setzt es wieder zusammen (Kärtchen ziehen oder antippen, dann Feld antippen).' +
        (l === 1 ? ' In den leeren Feldern stehen Tipps.' : l === 2 ? ' Keine Tipps mehr, dafür mehr Felder und eine Falle.' : ' Ohne Tipps, mit mehreren Fallen.');
    },
    make: function (b, x) {
      var L = x.level;
      var S = U.shuffle(SB.slice()).sort(function (a, c) { return (seen[a.id] || 0) - (seen[c.id] || 0); })[0];
      var slots = S.it.filter(function (it) { return isSlot(it, L); }), left = slots.length, phase = 'learn';

      function learn() {
        phase = 'learn';
        b.innerHTML = '<div class="bw bw-sb"><div class="def-term"><span class="eyebrow">Schaubild · erst ansehen</span><b>' + esc(S.t) + '</b>' + B.qBtn() + '</div>' +
          '<div class="sb-was"><b>Was ist das?</b> ' + esc(S.was) + '</div>' +
          gridOpen(S, ' sb-learn') + S.it.map(function (it, i) {
            var tap = it.x ? ' role="button" tabindex="0" data-i="' + i + '"' : '';
            return '<div class="' + cls(it, S) + (isSlot(it, L) ? ' sb-will' : '') + '" style="' + pos(it) + '"' + tap + '>' + esc(it.t) + '</div>';
          }).join('') + '</div>' +
          '<div class="sb-exp" aria-live="polite"><p class="xi-sm">Tippe ein Kästchen an, um zu lesen, was es bedeutet. Gestrichelt umrandete Kästchen musst du gleich selbst einsetzen.</p></div>' +
          '<div class="row"><button type="button" class="btn primary" data-go>' + U.icon('i-shuffle') + '<span>Zerlegen und zusammensetzen</span></button></div></div>';
        x.status('Schau dir das Schaubild in Ruhe an.');
      }
      function explainItem(i) {
        var it = S.it[i]; if (!it || !it.x) return;
        $$('.sb-learn .sb-it', b).forEach(function (el) { el.classList.toggle('on', el.dataset.i === String(i)); });
        $('.sb-exp', b).innerHTML = '<p class="xi-t"><b>' + esc(it.t) + '</b></p><p>' + esc(it.x) + '</p>';
      }
      function puzzle() {
        phase = 'puzzle'; markSeen(S.id);
        var nf = [0, 1, 2][L - 1], fakes = U.shuffle((S.fakes || []).slice()).slice(0, nf);
        var tiles = slots.map(function (it) { return it.t; }).concat(fakes.map(function (f) { return f[0]; }));
        b.innerHTML = '<div class="bw bw-sb"><div class="def-term"><span class="eyebrow">Schaubild · zusammensetzen</span><b>' + esc(S.t) + '</b>' + B.qBtn() + '</div>' +
          '<div class="tray">' + U.shuffle(tiles).map(function (t) { return '<button type="button" class="chip" data-t="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
          gridOpen(S) + S.it.map(function (it, i) {
            if (!isSlot(it, L)) return '<div class="' + cls(it, S) + '" style="' + pos(it) + '">' + esc(it.t) + '</div>';
            var hint = (L === 1 || it.hk) && it.h ? it.h : '';
            return '<div class="' + cls(it, S) + ' sb-slot" style="' + pos(it) + '"' + B.zoneAttrs(String(i), 'Feld' + (hint ? ': ' + hint : '')) + '><span class="sb-h">' + esc(hint) + '</span></div>';
          }).join('') + '</div>' +
          '<div class="row"><button type="button" class="btn ghost small" data-back>' + U.icon('i-eye') + '<span>Nochmal ansehen</span></button></div></div>';
        x.status(left + ' Teile einzusetzen' + (nf ? ', ' + nf + (nf > 1 ? ' Fallen' : ' Falle') + ' dabei' : '') + '.');
        B.dnd(b, x, function (chip, z) {
          if (z.classList.contains('filled')) return;
          var it = S.it[+z.dataset.zone], t = chip.dataset.t;
          if (t === it.t) {
            z.innerHTML = esc(it.t); z.classList.add('filled'); z.removeAttribute('tabindex'); chip.remove(); left--; x.sfx.ok();
            x.status(it.t + ' sitzt. Noch ' + left + '.', 'ok');
            B.info(b, '<p class="xi-t"><b>' + esc(it.t) + '</b></p><p>' + esc(it.x || '') + '</p>', 'ok', '.sb-grid');
            if (!left) {
              $$('.tray .chip', b).forEach(function (c) { c.disabled = true; c.classList.add('used'); });
              B.info(b, '<p class="xi-t"><b>Komplett!</b> So sieht „' + esc(S.t) + '“ aus.</p><p>' + esc(S.was) + '</p>', 'ok', '.sb-grid');
              x.win(S.t + ' komplett!');
            }
          } else {
            var fk = (S.fakes || []).filter(function (f) { return f[0] === t; })[0];
            var own = S.it.filter(function (o) { return o.t === t; })[0];
            B.wrong(x, chip, S.t + ': ' + (it.h ? it.h + ' = ' : '') + it.t, '„' + t + '“ gehört nicht in dieses Feld.');
            B.info(b, '<p class="xi-t">„' + esc(t) + '“ gehört nicht hierhin.</p>' +
              (fk ? '<p><b>Falle:</b> ' + esc(fk[1]) + '</p>' : own && own.x ? '<p>' + esc(t) + ': ' + esc(own.x) + '</p>' : '') +
              '<p class="xi-sm">Tipp: „Nochmal ansehen“ zeigt dir das ganze Schaubild.</p>', 'bad', '.sb-grid');
          }
        });
      }
      b.addEventListener('click', function (e) {
        if (e.target.closest('[data-help]')) { RR.help && RR.help.open({ topics: [S.topic], title: S.t, head: '<div class="hlp-q"><p>' + esc(S.was) + '</p>' + staticHtml(S) + '</div>' }); return; }
        if (x.isDone()) return;
        if (e.target.closest('[data-go]')) { puzzle(); return; }
        if (e.target.closest('[data-back]')) { openLook(); return; }
        var t = phase === 'learn' && e.target.closest('[data-i]'); if (t) explainItem(+t.dataset.i);
      });
      b.addEventListener('keydown', function (e) {
        var t = phase === 'learn' && e.target.closest('[data-i]');
        if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); explainItem(+t.dataset.i); }
      });
      function openLook() {
        var html = '<div class="sol"><p class="eyebrow">Nochmal ansehen</p><h2>' + esc(S.t) + '</h2><div class="sol-body"><p>' + esc(S.was) + '</p>' + staticHtml(S) +
          '<ul class="sol-l">' + S.it.filter(function (it) { return it.x && !it.fix; }).map(function (it) { return '<li><b>' + esc(it.t) + '</b>: ' + esc(it.x) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="row"><button class="btn primary big" type="button" data-close data-autofocus>' + U.icon('i-check') + '<span>Weiter puzzeln</span></button></div></div>';
        var box = RR.overlay(html, { cls: 'pop wide', onEsc: RR.closeOverlay });
        $('[data-close]', box).addEventListener('click', RR.closeOverlay);
      }
      x.solution(function () {
        return '<p class="sol-q">' + esc(S.t) + '</p>' + staticHtml(S) +
          '<ul class="sol-l">' + S.it.filter(function (it) { return it.x && !it.fix; }).map(function (it) { return '<li><b>' + esc(it.t) + '</b>: ' + esc(it.x) + '</li>'; }).join('') + '</ul>';
      });
      if (L === 3 && seen[S.id]) puzzle(); else learn();
    }
  });
  RR._sb = SB;
})();
