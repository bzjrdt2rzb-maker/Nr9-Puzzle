/* Rätsel-Rallye – BWL: Mini-Case-Studies und Rechenaufgaben im Format der Klausur (Wrap-Up).
   Jede Aufgabe besteht aus Teilschritten:
     mc    – eine Antwort wählen          { t:'mc', q, o:[richtig, falsch…], ex, p }
     num   – eine Zahl ausrechnen         { t:'num', q, a, u, tol, ex, p }
     nums  – mehrere Zahlen               { t:'nums', q, f:[[Beschriftung, Wert, Einheit]], ex, p }
     match – Dinge Kategorien zuordnen    { t:'match', q, cats:[…], it:[[Text, Kategorie-Nr.]], ex, p }
     order – in die richtige Reihenfolge  { t:'order', q, it:[richtige Reihenfolge], ex, p }
     text  – frei formulieren, dann mit Musterlösung vergleichen { t:'text', q, kp:[[Stichpunkt, Muster]], model, p }
   q, Optionen und Beschriftungen sind reiner Text; intro, pre und ex dürfen HTML enthalten.
   wu: 1 = Originalaufgabe aus dem Wrap-Up (kommt beim ersten Mal mit Originalzahlen). */
(function () {
  'use strict';
  var RR = window.RR, U = RR.U, W = RR._wu;

  function fmt(n, d) { return Number(n).toLocaleString('de-DE', { maximumFractionDigits: d == null ? 2 : d, minimumFractionDigits: d && d > 0 && Math.abs(n % 1) > 1e-9 ? Math.min(d, 2) : 0 }); }
  function eur(n) { return fmt(n) + ' €'; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function range(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function tbl(head, rows, cls) {
    return '<div class="sol-scroll"><table class="wu-tab' + (cls ? ' ' + cls : '') + '"><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }

  var RFN = {
    eK: 'e. K. (eingetragener Kaufmann)', GbR: 'GbR (Gesellschaft bürgerlichen Rechts)', OHG: 'OHG (offene Handelsgesellschaft)',
    KG: 'KG (Kommanditgesellschaft)', GmbH: 'GmbH (Gesellschaft mit beschränkter Haftung)', UG: 'UG (haftungsbeschränkt) – Unternehmergesellschaft',
    AG: 'AG (Aktiengesellschaft)', eG: 'eG (eingetragene Genossenschaft)', SE: 'SE (Societas Europaea – Europäische Aktiengesellschaft)', GCK: 'GmbH & Co. KG (KG mit einer GmbH als Vollhafterin)'
  };
  function rfOpts(right, others) { return [RFN[right]].concat(U.shuffle(others.slice()).slice(0, 3).map(function (k) { return RFN[k]; })); }

  /* =====================================================================
     Mini-Case-Studies
     ===================================================================== */
  var CASES = [
    /* ---------- Rechtsformen ---------- */
    { id: 'annamax', wu: 1, kap: 'r', top: ['personenges', 'rfgrund'], t: 'Rechtsform für Anna und Max',
      intro: '<p>Anna und Max möchten gemeinsam ein <b>Handelsgewerbe</b> eröffnen. Beide sollen Gesellschafter sein. Da die beiden keine aufwändigen Publikationspflichten erfüllen möchten, wollen sie das Gewerbe als <b>Personengesellschaft</b> führen. Sie haben von den Rechtsformen e. K., GmbH, GbR und OHG gehört.</p>',
      steps: [
        { t: 'match', p: 4, q: 'Nennen Sie zu jeder der vier Rechtsformen, warum sie eine Option ist oder warum nicht.',
          cats: ['Geht nur allein, nicht zu zweit', 'Ist eine Kapitalgesellschaft', 'Passt nicht zu einem Handelsgewerbe', 'Passt: die richtige Wahl'],
          it: [['e. K. (eingetragener Kaufmann)', 0], ['GmbH (Gesellschaft mit beschränkter Haftung)', 1], ['GbR (Gesellschaft bürgerlichen Rechts)', 2], ['OHG (offene Handelsgesellschaft)', 3]],
          ex: '<p><b>e. K.</b> ist ein Einzelunternehmen, also nur für <b>eine</b> Person. <b>GmbH</b> ist eine <b>Kapitalgesellschaft</b> (und hätte mehr Publizitätspflichten). <b>GbR</b> ist nur für Tätigkeiten <b>ohne</b> Handelsgewerbe gedacht; wer ein Handelsgewerbe betreibt, ist automatisch eine OHG. <b>OHG</b> ist die Personengesellschaft für ein Handelsgewerbe: beide Gesellschafter haften unbeschränkt und leiten selbst.</p>' },
        { t: 'mc', p: 1, q: 'Wie haften Anna und Max in der OHG?',
          o: ['unbeschränkt, unmittelbar und gesamtschuldnerisch, also auch mit dem Privatvermögen', 'nur mit ihren Einlagen, das Privatvermögen bleibt immer geschützt', 'nur Anna haftet voll, Max haftet als Kommanditist nur mit der Einlage', 'gar nicht persönlich, es haftet allein das Gesellschaftsvermögen der OHG'],
          ex: '<p>In der OHG haften <b>alle</b> Gesellschafter unbeschränkt (mit dem Privatvermögen), unmittelbar (Gläubiger dürfen sich direkt an sie wenden) und gesamtschuldnerisch (jeder für die ganze Schuld).</p>' }
      ] },
    { id: 'eg', wu: 1, kap: 'r', top: ['eg'], t: 'Gleichberechtigte Mitglieder',
      intro: '<p>Sie möchten zusammen mit anderen unternehmerisch tätig werden. Dazu gründen Sie eine Gesellschaft mit <b>eigener Rechtspersönlichkeit</b>, in der alle Mitglieder gleichberechtigt sind und <b>jedes Mitglied in der Generalversammlung eine Stimme</b> hat, unabhängig von der Höhe seines Kapitalanteils.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform ist das?', o: rfOpts('eG', ['AG', 'GmbH', 'OHG', 'KG']),
          ex: '<p>Das ist die <b>eingetragene Genossenschaft (eG)</b>: Sie fördert die Erwerbstätigkeit oder Haushaltsführung ihrer Mitglieder durch einen gemeinsamen Geschäftsbetrieb. Organe: Generalversammlung, Aufsichtsrat, Vorstand. Ein festes Nennkapital gibt es nicht.</p>' },
        { t: 'mc', p: 1, q: 'Welches Organ gehört NICHT zur eG?', o: ['die Hauptversammlung der Aktionäre', 'die Generalversammlung', 'der Vorstand', 'der Aufsichtsrat'],
          ex: '<p>Die eG hat <b>Generalversammlung, Aufsichtsrat und Vorstand</b>. Eine Hauptversammlung gibt es bei der AG.</p>' }
      ] },
    { id: 'rf-ek', v: 'rf', kap: 'r', top: ['personenges', 'rfgrund'], t: 'Lena gründet allein',
      intro: '<p>Lena übernimmt einen Fahrradladen mit hohem Umsatz und Kaufmannsbetrieb (<b>Handelsgewerbe</b>). Sie will <b>allein</b> entscheiden, hat kein Startkapital übrig und nimmt in Kauf, mit ihrem ganzen Vermögen zu haften.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform passt?', o: rfOpts('eK', ['GbR', 'OHG', 'GmbH', 'UG']),
          ex: '<p>Eine Person mit Handelsgewerbe und voller Haftung: <b>Einzelunternehmen, eingetragen als e. K.</b> (eingetragener Kaufmann bzw. eingetragene Kauffrau, e. Kfr.). Kein Mindestkapital, alle Entscheidungen allein.</p>' },
        { t: 'mc', p: 1, q: 'Womit haftet Lena?', o: ['unbeschränkt, auch mit ihrem Privatvermögen', 'nur mit dem Geschäftsvermögen des Ladens', 'nur bis zur Höhe ihrer Einlage', 'nur bis zum Mindestkapital von 25.000 €'],
          ex: '<p>Der Einzelunternehmer haftet <b>unbeschränkt</b>, also auch mit dem Privatvermögen. Dafür entscheidet er allein und behält den ganzen Gewinn.</p>' }
      ] },
    { id: 'rf-gbr', v: 'rf', kap: 'r', top: ['personenges'], t: 'Tom und Mia geben Nachhilfe',
      intro: '<p>Tom und Mia bieten gemeinsam in kleinem Umfang Nachhilfe an. Ein <b>Handelsgewerbe</b> ist das <b>nicht</b>, und sie wollen keine Formalitäten wie einen Eintrag ins Handelsregister.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform haben die beiden?', o: rfOpts('GbR', ['OHG', 'eK', 'KG', 'GmbH']),
          ex: '<p>Mindestens zwei Personen, gemeinsamer Zweck, kein Handelsgewerbe: <b>GbR</b>. Sie entsteht schon durch einen formlosen Vertrag, beide haften unbeschränkt.</p>' },
        { t: 'mc', p: 1, q: 'Die Nachhilfe wächst zu einem großen Betrieb mit Handelsgewerbe. Was passiert?', o: ['Die GbR wird automatisch zur OHG.', 'Die GbR wird automatisch zur GmbH.', 'Die GbR bleibt unverändert bestehen.', 'Die GbR wird automatisch aufgelöst.'],
          ex: '<p>Sobald ein <b>Handelsgewerbe</b> betrieben wird, ist die Gesellschaft eine <b>OHG</b> (die „große Schwester“ der GbR).</p>' }
      ] },
    { id: 'rf-kg', v: 'rf', kap: 'r', top: ['personenges'], t: 'Jonas und seine Tante',
      intro: '<p>Jonas will einen Großhandel (Handelsgewerbe) führen und dafür voll haften. Seine Tante gibt 50.000 € dazu, will aber <b>nicht mitarbeiten</b> und <b>nur mit ihrer Einlage</b> haften.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform passt?', o: rfOpts('KG', ['OHG', 'GbR', 'eG', 'AG']),
          ex: '<p>Die <b>KG</b> hat zwei Gesellschaftertypen: <b>Komplementäre</b> haften komplett, <b>Kommanditisten</b> nur bis zur Höhe ihrer Einlage. Merksatz: „Komplementäre haften komplett.“</p>' },
        { t: 'mc', p: 1, q: 'Welche Rolle hat die Tante?', o: ['Kommanditistin: haftet bis zur Einlage, hat Kontrollrechte', 'Komplementärin: haftet unbeschränkt und führt die Geschäfte', 'Geschäftsführerin: leitet die KG und haftet nicht', 'Aufsichtsrätin: überwacht und haftet gar nicht'],
          ex: '<p>Die Tante ist <b>Kommanditistin</b>: Haftung nur bis zur Einlage, Leitung nur durch die Komplementäre (hier Jonas); sie hat Überwachungs- und Kontrollrechte.</p>' }
      ] },
    { id: 'rf-ug', v: 'rf', kap: 'r', top: ['kapitalges'], t: 'Gründen mit 500 €',
      intro: '<p>Sara gründet ein Software-Startup. Sie hat nur <b>500 €</b> Startkapital, möchte aber auf keinen Fall mit ihrem Privatvermögen haften.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform passt?', o: rfOpts('UG', ['GmbH', 'eK', 'GbR', 'AG']),
          ex: '<p>Die <b>UG (haftungsbeschränkt)</b> ist eine Unterart der GmbH mit einem Stammkapital von <b>mindestens 1 €</b>. Die GmbH bräuchte 25.000 €.</p>' },
        { t: 'mc', p: 1, q: 'Welche Pflicht hat die UG?', o: ['jährlich mind. 25 % des Jahresüberschusses in eine Rücklage, bis 25.000 € erreicht sind', 'jedes Jahr 50 % des Gewinns an den Staat abführen, bis 50.000 € erreicht sind', 'nach spätestens drei Jahren in eine AG mit Börsengang umwandeln', 'mindestens drei Gesellschafter aufnehmen und einen Aufsichtsrat bilden'],
          ex: '<p>Die UG muss jährlich <b>mind. 25 % des Jahresüberschusses</b> in eine Rücklage stecken, bis zusammen mit dem Stammkapital <b>25.000 €</b> erreicht sind. Dann ist die Umwandlung in eine GmbH möglich.</p>' }
      ] },
    { id: 'rf-gmbh', v: 'rf', kap: 'r', top: ['kapitalges'], t: 'Zwei Ingenieurinnen',
      intro: '<p>Zwei Ingenieurinnen gründen ein Planungsbüro. Sie bringen <b>25.000 €</b> mit, wollen ihre <b>Haftung beschränken</b> und brauchen keinen Börsengang. Später soll ein angestellter Manager die Geschäfte führen können.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform passt?', o: rfOpts('GmbH', ['AG', 'OHG', 'KG', 'eG']),
          ex: '<p>Die <b>GmbH</b> ist für kleine und mittlere Unternehmen gedacht: Stammkapital <b>mind. 25.000 €</b>, Haftung nur mit dem Gesellschaftsvermögen, Geschäftsführer müssen keine Gesellschafter sein (Fremdorganschaft).</p>' },
        { t: 'mc', p: 1, q: 'Welche Organe hat die GmbH mindestens?', o: ['Gesellschafterversammlung und Geschäftsführer', 'Hauptversammlung, Vorstand und Aufsichtsrat', 'Generalversammlung, Vorstand und Aufsichtsrat', 'Komplementäre und Kommanditisten'],
          ex: '<p>Pflicht sind <b>Gesellschafterversammlung</b> und <b>Geschäftsführer</b>; ein Aufsichtsrat ist optional (Pflicht erst ab 500 Arbeitnehmern).</p>' }
      ] },
    { id: 'rf-gck', v: 'rf', kap: 'r', top: ['typen', 'personenges'], t: 'Familienunternehmen ohne Vollhaftung',
      intro: '<p>Eine Familie möchte die Flexibilität einer Personengesellschaft behalten, aber <b>kein Familienmitglied soll unbeschränkt haften</b>.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Mischform passt?', o: rfOpts('GCK', ['KG', 'OHG', 'eG', 'GbR']),
          ex: '<p>Die <b>GmbH &amp; Co. KG</b> ist eine Typenvermischung: Eine KG, deren Komplementär (Vollhafter) eine <b>GmbH</b> ist. Damit haftet am Ende keine natürliche Person unbeschränkt.</p>' },
        { t: 'mc', p: 1, q: 'Wer ist in der GmbH & Co. KG der Komplementär?', o: ['eine GmbH', 'der älteste Gesellschafter', 'die Hausbank der Familie', 'alle Familienmitglieder gemeinsam'],
          ex: '<p>Komplementär ist die <b>GmbH</b>; sie haftet zwar unbeschränkt, aber selbst nur mit ihrem Gesellschaftsvermögen. Die Familienmitglieder sind Kommanditisten.</p>' }
      ] },
    { id: 'rf-ag', v: 'rf', kap: 'r', top: ['kapitalges'], t: 'Viel Kapital über die Börse',
      intro: '<p>Ein Batteriehersteller braucht mehrere hundert Millionen Euro und möchte das Geld von <b>vielen Anlegern über die Börse</b> einsammeln. Die Anteile sollen leicht übertragbar sein.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform passt?', o: rfOpts('AG', ['GmbH', 'KG', 'eG', 'OHG']),
          ex: '<p>Die <b>AG</b> ist der Prototyp der kapitalistischen Unternehmung: Grundkapital in leicht übertragbaren <b>Aktien</b>, Leitbild ist die börsennotierte Publikumsgesellschaft.</p>' },
        { t: 'mc', p: 1, q: 'Wie hoch ist das Mindest-Grundkapital einer AG?', o: ['50.000 €', '25.000 €', '120.000 €', '1 €'],
          ex: '<p>AG: <b>50.000 €</b> Grundkapital. GmbH 25.000 €, UG 1 €, SE 120.000 €.</p>' }
      ] },
    { id: 'rf-eg2', v: 'rf', kap: 'r', top: ['eg'], t: 'Landwirte kaufen gemeinsam',
      intro: '<p>Zwanzig Landwirte wollen gemeinsam teure Maschinen kaufen und sich so gegenseitig <b>fördern</b>. Jeder soll gleich viel zu sagen haben, egal wie viel Geld er einbringt. Neue Mitglieder sollen jederzeit eintreten können.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform passt?', o: rfOpts('eG', ['GbR', 'AG', 'GmbH', 'KG']),
          ex: '<p>Förderung der Mitglieder, ein Mitglied eine Stimme, wechselnde Mitgliederzahl: <b>eingetragene Genossenschaft (eG)</b>. Ihr Kapital schwankt mit der Zahl der Mitglieder.</p>' },
        { t: 'mc', p: 1, q: 'Landwirt Huber bringt doppelt so viel Kapital ein wie die anderen. Wie viele Stimmen hat er?', o: ['eine Stimme', 'zwei Stimmen', 'so viele, wie er Anteile hat', 'keine, er ist nur Kapitalgeber'],
          ex: '<p>In der eG gilt: <b>ein Mitglied, eine Stimme</b>, unabhängig vom Kapitalanteil.</p>' }
      ] },
    { id: 'rf-se', v: 'rf', kap: 'r', top: ['kapitalges'], t: 'Europaweit tätig',
      intro: '<p>Eine große Aktiengesellschaft ist in zwölf EU-Staaten tätig. Sie möchte einheitliche Vorschriften und ihren <b>Sitz innerhalb der EU verlegen können, ohne sich aufzulösen</b>.</p>',
      steps: [
        { t: 'mc', p: 1, q: 'Welche Rechtsform passt?', o: rfOpts('SE', ['AG', 'GmbH', 'eG', 'KG']),
          ex: '<p>Die <b>SE</b> ist die europäische AG: Grundkapital mind. <b>120.000 €</b>, Sitzverlegung ohne Auflösung, Wahl zwischen dualistischem System (Vorstand + Aufsichtsrat) und monistischem System (Board of Directors).</p>' }
      ] },

    /* ---------- Unternehmenszusammenschlüsse ---------- */
    { id: 'zus', wu: 1, kap: 'm', top: ['ma'], t: 'Formen von Unternehmenszusammenschlüssen',
      intro: '<p>Um welche Form des Unternehmenszusammenschlusses handelt es sich?</p>',
      steps: [
        { t: 'match', p: 5, q: 'Ordnen Sie jedes Beispiel der richtigen Form zu.', cats: ['Konsortium', 'Kartell', 'Joint Venture', 'Konzern', 'Fusion'],
          it: [['ATCOST21 – vier Unternehmen führen gemeinsam den Tunnel- und Tiefbau bei Stuttgart 21 durch', 0], ['OPEC – kontrolliert Fördermengen und Preise staatlicher Erdölgesellschaften', 1], ['SAIC Volkswagen – produziert Autos in China; Eigentümer: 50 % SAIC, 40 % VW, 10 % Sonstige', 2], ['Siemens – aktiv in Automatisierung, Gebäudetechnik, Energie, Schienenfahrzeugen, Medizintechnik …', 3], ['Sparkasse Rhein Neckar Nord – Zusammenschluss der Sparkassen Mannheim und Weinheim', 4]],
          ex: '<p><b>Konsortium</b> = befristet für ein Projekt (Stuttgart 21). <b>Kartell</b> = Absprache über Mengen und Preise (OPEC). <b>Joint Venture</b> = gemeinsames, rechtlich selbständiges Tochterunternehmen (SAIC VW). <b>Konzern</b> = selbständige Unternehmen unter einheitlicher Leitung (Siemens mit vielen Sparten). <b>Fusion</b> = zwei werden zu einem (Sparkassen).</p>' },
        { t: 'match', p: 2, q: 'Bleiben die Unternehmen selbständig? Ordnen Sie zu.', cats: ['Kooperation (bleiben selbständig)', 'Konzentration (Selbständigkeit geht verloren)'],
          it: [['Konsortium', 0], ['Kartell', 0], ['Joint Venture', 0], ['Konzern', 1], ['Fusion', 1]],
          ex: '<p><b>Kooperation</b>: Konsortium, Kartell, Joint Venture – die Partner bleiben rechtlich selbständig. <b>Konzentration</b>: Konzern (wirtschaftliche Selbständigkeit geht verloren) und Fusion (auch die rechtliche).</p>' }
      ] },
    { id: 'zus2', v: 'zus', kap: 'm', top: ['ma'], t: 'Neue Beispiele für Zusammenschlüsse',
      intro: '<p>Um welche Form des Unternehmenszusammenschlusses handelt es sich jeweils?</p>',
      steps: [
        { t: 'match', p: 5, q: 'Ordnen Sie jedes Beispiel der richtigen Form zu.', cats: ['Konsortium', 'Kartell', 'Joint Venture', 'Konzern', 'Fusion'],
          it: [['Drei Baufirmen bilden für den Bau einer Autobahnbrücke eine befristete Arbeitsgemeinschaft', 0], ['Mehrere Zementhersteller sprechen heimlich ihre Preise und Liefergebiete ab', 1], ['Ein deutscher und ein koreanischer Hersteller gründen gemeinsam eine eigene Batteriefirma', 2], ['Eine Holding führt mehrere rechtlich selbständige Töchter unter einheitlicher Leitung', 3], ['Zwei Volksbanken verschmelzen zu einer einzigen neuen Bank', 4]],
          ex: '<p>Befristetes Projekt = <b>Konsortium</b>; Preisabsprache = <b>Kartell</b> (meist verboten); gemeinsame neue Firma = <b>Joint Venture</b>; einheitliche Leitung selbständiger Töchter = <b>Konzern</b>; Verschmelzung zu einem = <b>Fusion</b>.</p>' },
        { t: 'match', p: 3, q: 'In welche Richtung geht der Zusammenschluss?', cats: ['horizontal', 'vertikal', 'konglomerat'],
          it: [['Eine Brauerei kauft eine andere Brauerei', 0], ['Ein Autohersteller kauft einen Reifenhersteller', 1], ['Ein Autohersteller kauft eine Autohauskette', 1], ['Ein Versicherer kauft eine Modekette', 2]],
          ex: '<p><b>Horizontal</b> = gleiche Stufe. <b>Vertikal</b> = vor- oder nachgelagerte Stufe: rückwärts Richtung Lieferant (Reifen), vorwärts Richtung Kunde (Autohaus). <b>Konglomerat</b> = ganz andere Branche, Ziel: Risiko streuen.</p>' }
      ] },
    { id: 'zusziel', wu: 1, kap: 'm', top: ['ma'], t: 'Ziele horizontaler und vertikaler Verbindungen',
      intro: '<p>Unternehmenszusammenschlüsse kann man nach <b>horizontalen</b> und <b>vertikalen</b> Verbindungen einteilen. Nennen Sie je ein Ziel.</p>',
      steps: [
        { t: 'match', p: 2, q: 'Welches Ziel gehört zu welcher Verbindung?', cats: ['horizontal', 'vertikal'],
          it: [['Ausschaltung der Konkurrenz', 0], ['marktbeherrschende Stellung schaffen', 0], ['Marktmacht gegenüber Lieferanten und Abnehmern', 0], ['Versorgung mit Vorprodukten sichern', 1], ['Absatz der eigenen Produkte sichern', 1], ['Margen der vor- und nachgelagerten Stufe sichern', 1]],
          ex: '<p><b>Horizontal</b> (gleiche Stufe): Konkurrenz ausschalten, Marktbeherrschung, Marktmacht gegenüber Lieferanten und Abnehmern. <b>Vertikal</b> (vor- oder nachgelagerte Stufe): Risikominimierung durch Sicherung der Versorgung bzw. des Absatzes, Margen sichern.</p>' }
      ] },

    /* ---------- Unternehmensführung ---------- */
    { id: 'fprozess', wu: 1, kap: 'f', top: ['ufbegriff', 'kontrolle'], t: 'Gewinnsteigerung im Führungsprozess',
      intro: '<p>Ein Unternehmen möchte gern seinen <b>Gewinn steigern</b>. Wie sehen Beispiele für die konkreten Schritte entlang des (generischen) Führungsprozesses aus?</p>',
      steps: [
        { t: 'order', p: 2, q: 'Bringen Sie die Schritte des Führungsprozesses in die richtige Reihenfolge.', it: ['Ziele', 'Planung', 'Entscheidung', 'Umsetzung', 'Kontrolle'],
          ex: '<p>Im Wrap-Up: <b>Ziele → Planung → Entscheidung → Umsetzung → Kontrolle</b>. Die Kontrolle liefert Rückkopplung für die nächste Runde. (In der Vorlesung heißt der Kreislauf auch Planung → Steuerung → Umsetzung → Kontrolle.)</p>' },
        { t: 'match', p: 5, q: 'Ordnen Sie die konkreten Maßnahmen dem passenden Schritt zu.', cats: ['Ziele', 'Planung', 'Entscheidung', 'Umsetzung', 'Kontrolle'],
          it: [['Gewinn = Umsatz − Kosten; der Umsatz stagniert, der Gewinn soll steigen', 0], ['Alternativen suchen: Absatz erhöhen (Vertriebskanäle, Werbung, Produktanpassung) oder Preis erhöhen; Vor- und Nachteile bewerten', 1], ['Wahl einer Alternative, z. B. weiterer Vertriebskanal Internet', 2], ['Meeting mit Vertrieb und Marketing; Online-Shop aufsetzen, testen, Go-Live', 3], ['Erfolg messen, Kontrolleure bestimmen (Buchhaltung? Vertrieb?), Soll-Ist-Abgleich: mehr Gewinn?', 4]],
          ex: '<p>So steht es in der Musterlösung des Wrap-Ups: Ziel (Gewinn steigern) → Planung (Umsatz = Preis × Menge: Absatz oder Preis erhöhen, bewerten) → Entscheidung (z. B. Online-Vertrieb) → Umsetzung (Feinplanung, Meeting, Shop live) → Kontrolle (Messung, Soll-Ist-Vergleich).</p>' }
      ] },
    { id: 'fprozess2', v: 'fprozess', kap: 'f', top: ['ufbegriff', 'kontrolle'], t: 'Kosten senken im Führungsprozess',
      intro: '<p>Ein Möbelhersteller möchte die <b>Stückkosten</b> in der Produktion im nächsten Jahr um 5 % senken.</p>',
      steps: [
        { t: 'match', p: 5, q: 'Ordnen Sie die Maßnahmen dem passenden Schritt des Führungsprozesses zu.', cats: ['Ziele', 'Planung', 'Entscheidung', 'Umsetzung', 'Kontrolle'],
          it: [['Stückkosten bis Jahresende um 5 % senken', 0], ['Alternativen sammeln und bewerten: Einkauf neu verhandeln, Automatisierung, weniger Ausschuss', 1], ['Die Geschäftsführung wählt: Holzlieferanten neu ausschreiben', 2], ['Ausschreibung durchführen, Verträge schließen, auf neue Lieferanten umstellen', 3], ['Stückkosten monatlich mit dem Plan vergleichen und Abweichungen analysieren', 4]],
          ex: '<p>Ziel setzen → Alternativen planen und bewerten → eine wählen → umsetzen → Soll-Ist-Vergleich (Realisationskontrolle) mit Abweichungsanalyse.</p>' },
        { t: 'mc', p: 1, q: 'Die Kontrolle vergleicht die geplanten mit den tatsächlichen Stückkosten. Welche Kontrollart ist das?', o: ['Realisationskontrolle (Soll ↔ Ist)', 'Prämissenkontrolle (Wird ↔ Ist)', 'Zielkontrolle (Soll ↔ Soll)', 'Fortschrittskontrolle (Soll ↔ Wird)'],
          ex: '<p>Geplant (Soll) gegen tatsächlich (Ist) = <b>Realisationskontrolle</b>.</p>' }
      ] },
    { id: 'smart', wu: 1, kap: 'f', top: ['ziele'], t: 'SMARTe Ziele',
      intro: '<p>Sie sind Manager in einem mittelständischen Industrieunternehmen. Der Geschäftsführer stellt das Ziel vor: <b>„Wir wollen größer werden.“</b> Sie merken an, dass das Ziel nicht besonders SMART ist.</p>',
      steps: [
        { t: 'mc', p: 2, q: 'Welche Umformulierung ist SMART?', o: ['Wir steigern den Umsatz der Sparte Industriepumpen bis zum 31.12.2027 um 10 % gegenüber 2026.', 'Wir steigern den Umsatz der Sparte Industriepumpen in den kommenden Jahren deutlich gegenüber heute.', 'Wir werden bis zum 31.12.2027 in allen Bereichen spürbar größer und besser als unsere Konkurrenz.', 'Wir steigern den Umsatz der Sparte Industriepumpen bis zum 31.12.2027 um 300 % gegenüber 2026.'],
          ex: '<p>Nur die erste ist <b>spezifisch</b> (Sparte, Umsatz), <b>messbar</b> (10 %), <b>attraktiv</b>, <b>realistisch</b> (10 % statt 300 %) und <b>terminiert</b> (31.12.2027). „Deutlich“ ist nicht messbar, „in allen Bereichen“ nicht spezifisch, 300 % nicht realistisch.</p>' },
        { t: 'match', p: 5, q: 'Welcher Teil erfüllt welchen Buchstaben von SMART?', cats: ['S – spezifisch', 'M – messbar', 'A – attraktiv', 'R – realistisch', 'T – terminiert'],
          it: [['„Umsatz der Sparte Industriepumpen“', 0], ['„um 10 % gegenüber 2026“', 1], ['Das Team hält das Ziel für lohnend und trägt es mit', 2], ['10 % passen zu Marktwachstum und Kapazität', 3], ['„bis zum 31.12.2027“', 4]],
          ex: '<p>S = genau beschrieben, M = in Zahlen prüfbar, A = erstrebenswert (motiviert), R = erreichbar, T = mit Termin.</p>' }
      ] },
    { id: 'smart2', v: 'smart', kap: 'f', top: ['ziele'], t: 'SMART: Kunden zufriedener machen',
      intro: '<p>Ein Onlinehändler formuliert: <b>„Unsere Kunden sollen zufriedener werden.“</b></p>',
      steps: [
        { t: 'mc', p: 2, q: 'Welche Umformulierung ist SMART?', o: ['Wir senken die Retourenquote im Onlineshop bis zum 30.06.2027 von 12 % auf 9 %.', 'Wir senken die Retourenquote im Onlineshop so bald wie möglich auf ein gutes Niveau.', 'Wir senken die Retourenquote im Onlineshop bis zum 30.06.2027 von 12 % auf 0 %.', 'Wir machen ab sofort alle Kunden in allen Kanälen jeden Tag glücklicher.'],
          ex: '<p>Spezifisch (Retourenquote im Onlineshop), messbar (12 % → 9 %), attraktiv, realistisch (0 % wäre unrealistisch) und terminiert (30.06.2027).</p>' },
        { t: 'mc', p: 1, q: 'Was fehlt dem Ziel „Wir senken die Retourenquote deutlich.“ vor allem?', o: ['Messbarkeit und Termin', 'Attraktivität und Realismus', 'nur die Attraktivität', 'nichts, das Ziel ist SMART'],
          ex: '<p>„Deutlich“ ist keine Zahl (nicht <b>messbar</b>), und es fehlt ein <b>Termin</b>.</p>' }
      ] },
    { id: 'swot', wu: 1, kap: 'f', top: ['swot'], t: 'SWOT-Analyse für ein Café',
      intro: '<p>Erstellen Sie eine SWOT-Analyse für das <b>Café „Bohne“</b> in der Innenstadt.</p>',
      steps: [
        { t: 'match', p: 4, q: 'Ordnen Sie die Punkte zu.', cats: ['Stärke (intern)', 'Schwäche (intern)', 'Chance (extern)', 'Risiko (extern)'],
          it: [['beste Lage direkt am Marktplatz', 0], ['eigene Rösterei, sehr guter Kaffee', 0], ['nur 20 Sitzplätze', 1], ['kein Onlineshop', 1], ['Trend zu Spezialitätenkaffee', 2], ['neue Uni-Mensa ohne Café in der Nähe', 2], ['eine große Kette eröffnet nebenan', 3], ['steigende Kaffeepreise am Weltmarkt', 3]],
          ex: '<p><b>Stärken und Schwächen</b> liegen im Unternehmen selbst (intern). <b>Chancen und Risiken</b> kommen von außen (Markt, Trends, Konkurrenz, Preise).</p>' },
        { t: 'match', p: 4, q: 'Welche Strategie gehört in welches Feld?', cats: ['S-O (Stärken nutzen für Chancen)', 'S-T (Stärken gegen Risiken)', 'W-O (Schwächen abbauen, Chancen nutzen)', 'W-T (Schwächen und Risiken meiden)'],
          it: [['Eigene Röstungen als Spezialitätenkaffee groß bewerben', 0], ['Mit Qualität und Stammkunden-Bonus gegen die Kette abgrenzen', 1], ['Onlineshop für Bohnen aufbauen, um den Trend mitzunehmen', 2], ['Kein teurer Umbau, solange die Kette Kunden abzieht', 3]],
          ex: '<p><b>S-O</b> forcieren (offensiv), <b>S-T</b> absichern, <b>W-O</b> aufholen (Schwächen beheben, um Chancen zu nutzen), <b>W-T</b> vermeiden (defensiv).</p>' }
      ] },
    { id: 'swot2', v: 'swot', kap: 'f', top: ['swot'], t: 'SWOT-Analyse für einen Fahrradhändler',
      intro: '<p>Erstellen Sie eine SWOT-Analyse für den Fahrradhändler <b>„Radwerk“</b>.</p>',
      steps: [
        { t: 'match', p: 4, q: 'Ordnen Sie die Punkte zu.', cats: ['Stärke (intern)', 'Schwäche (intern)', 'Chance (extern)', 'Risiko (extern)'],
          it: [['eigene Meisterwerkstatt', 0], ['erfahrenes Verkaufsteam', 0], ['kleine Ausstellungsfläche', 1], ['veraltetes Kassensystem', 1], ['E-Bike-Boom und Dienstrad-Leasing', 2], ['Stadt baut neue Radwege', 2], ['Onlinehändler mit Kampfpreisen', 3], ['Lieferengpässe bei Bauteilen', 3]],
          ex: '<p>Intern = was der Händler selbst hat oder nicht hat. Extern = Entwicklungen im Umfeld, die er nicht steuert.</p>' }
      ] },
    { id: 'kontrollarten', kap: 'e', top: ['kontrolle'], t: 'Kontrollarten im Getränkehandel',
      intro: '<p>Ein Getränkehändler prüft sein Geschäftsjahr. Was wird jeweils verglichen?</p>',
      steps: [
        { t: 'match', p: 5, q: 'Ordnen Sie die Vergleiche der Kontrollart zu.', cats: ['Realisationskontrolle', 'Zeitreihen-/Betriebsvergleich', 'Prämissenkontrolle', 'Zielkontrolle', 'Fortschrittskontrolle'],
          it: [['geplanter Umsatz (Soll) gegen erreichten Umsatz (Ist)', 0], ['Umsatz dieses Jahres gegen Umsatz des Vorjahres (Ist ↔ Ist)', 1], ['Stimmt die angenommene Inflation noch mit der heutigen überein? (Wird ↔ Ist)', 2], ['Passen Umsatzziel und Kostenziel zueinander? (Soll ↔ Soll)', 3], ['Schaffen wir das Jahresziel laut aktueller Prognose? (Soll ↔ Wird)', 4]],
          ex: '<p>Soll-Ist = <b>Realisationskontrolle</b>, Ist-Ist = <b>Zeitreihen- oder Betriebsvergleich</b>, Wird-Ist = <b>Prämissenkontrolle</b>, Soll-Soll = <b>Zielkontrolle</b>, Soll-Wird = <b>Fortschrittskontrolle</b>. „Wird“ ist die aktuelle Prognose.</p>' },
        { t: 'mc', p: 1, q: 'Ein externer Wirtschaftsprüfer prüft den Jahresabschluss. Ist das eine Kontrolle oder eine Prüfung?', o: ['Prüfung, weil der Prüfer unabhängig ist', 'Kontrolle, weil der Prüfer beteiligt ist', 'Kontrolle, weil sie jährlich stattfindet', 'Prüfung, weil sie freiwillig ist'],
          ex: '<p><b>Prüfer</b> sind unabhängig vom Prüfobjekt, <b>Kontrolleure</b> sind beteiligt.</p>' }
      ] },

    /* ---------- Organisation & Personal ---------- */
    { id: 'maslow', wu: 1, kap: 'o', top: ['motivation'], t: 'Maslows Bedürfnispyramide',
      intro: '<p>Erläutern Sie Maslows Bedürfnispyramide und nennen Sie für jedes Bedürfnis ein Beispiel im Arbeitskontext.</p>',
      steps: [
        { t: 'order', p: 2, q: 'Bringen Sie die Stufen von unten (Basis) nach oben (Spitze) in die richtige Reihenfolge.', it: ['Grundbedürfnisse', 'Sicherheitsbedürfnisse', 'Soziale Bedürfnisse', 'Wertschätzung', 'Selbstverwirklichung'],
          ex: '<p>Von unten nach oben: <b>Grundbedürfnisse → Sicherheit → Soziales → Wertschätzung → Selbstverwirklichung</b>. Erst wenn eine untere Stufe erfüllt ist, wird die nächste wichtig.</p>' },
        { t: 'match', p: 5, q: 'Ordnen Sie die Beispiele aus dem Arbeitsleben der Stufe zu.', cats: ['Grundbedürfnisse', 'Sicherheit', 'Soziales', 'Wertschätzung', 'Selbstverwirklichung'],
          it: [['faires Gehalt, Pausen, Kantine', 0], ['unbefristeter Vertrag, Arbeitsschutz', 1], ['gutes Team, Betriebsfeier', 2], ['Lob, Beförderung, Titel', 3], ['eigene Projekte, Weiterbildung, Gestaltungsfreiheit', 4]],
          ex: '<p>Grundbedürfnisse sichern das Leben (Geld für Essen, Pausen), Sicherheit schützt die Zukunft, Soziales gibt Zugehörigkeit, Wertschätzung gibt Anerkennung, Selbstverwirklichung lässt das eigene Potenzial entfalten.</p>' }
      ] },
    { id: 'bplan', wu: 1, kap: 'r', top: ['gruendung'], t: 'Business Plan für ein Café',
      intro: '<p>Schreiben Sie in Stichworten einen <b>Business Plan</b> für ein neues Unternehmen, hier ein Café.</p>',
      steps: [
        { t: 'match', p: 6, q: 'In welchen Teil des Business Plans gehört die Frage?', cats: ['Geschäftsidee', 'Gründerteam', 'Markteinschätzung', 'Wettbewerbssituation', 'Marketing & Vertrieb', 'Lieferanten & Vorleistungen', 'Organisation & Personal', 'Risiken', 'Finanzierung'],
          it: [['Was ist unser Alleinstellungsmerkmal (USP) und wer ist die Zielgruppe?', 0], ['Welche Fähigkeiten haben wir, welche fehlen uns noch?', 1], ['Wie groß ist der Markt für Kaffee in unserer Stadt?', 2], ['Welche Cafés gibt es schon in der Nähe?', 3], ['Wie werben wir und wie erreichen die Gäste uns?', 4], ['Woher beziehen wir Bohnen, Milch und Kuchen?', 5], ['Wen stellen wir ein und wer macht was?', 6], ['Was tun wir, wenn die Miete steigt oder Gäste ausbleiben?', 7], ['Wie viel Kapital brauchen wir und woher kommt es?', 8]],
          ex: '<p>Ein Business Plan enthält: Geschäftsidee (Idee, Zielgruppe, USP, Ziele), Gründerteam, Markteinschätzung, Wettbewerbssituation, Marketing &amp; Vertrieb, Lieferanten &amp; Vorleistungen, Organisation &amp; Personal, Risiken und Finanzierung.</p>' },
        { t: 'match', p: 2, q: 'Gehört der Punkt in einen Business Plan?', cats: ['gehört hinein', 'gehört nicht hinein'],
          it: [['Standort', 0], ['Finanzierung', 0], ['Risiken', 0], ['Jahresabschluss der letzten drei Jahre', 1], ['Lebenslauf des Steuerberaters', 1]],
          ex: '<p>Bei einer Gründung gibt es noch keine Jahresabschlüsse; der Business Plan blickt nach vorn. Der Standort gehört dagegen dazu.</p>' }
      ] },
    { id: 'standort', kap: 'm', top: ['standort'], t: 'Standort für ein neues Werk',
      intro: '<p>Ein Maschinenbauer sucht einen Standort für ein neues Werk und sammelt Faktoren.</p>',
      steps: [
        { t: 'match', p: 4, q: 'Harter oder weicher Standortfaktor?', cats: ['harter Faktor (messbar)', 'weicher Faktor (schwer messbar)'],
          it: [['Gewerbesteuer-Hebesatz', 0], ['Transportkosten zu den Kunden', 0], ['Lohnkosten', 0], ['Autobahnanschluss', 0], ['Mietspiegel', 1], ['politische Situation', 1], ['Image des Standorts', 1], ['Lebensqualität (Kultur, Schulen)', 1]],
          ex: '<p><b>Hart</b> = messbar, steht auf einer Rechnung oder in Zahlen (Steuern, Transport-, Lohnkosten, Infrastruktur). <b>Weich</b> = schwer messbar (politische Lage, Image, Lebensqualität, laut Folie auch der Mietspiegel). Genau das war Aufgabe 1 e) im Wrap-Up.</p>' }
      ] },

    /* ---------- Geschäftsmodelle ---------- */
    { id: 'eauto', wu: 1, kap: 'n', top: ['gm', 'vision', 'rfwahl'], t: 'Gründung: E-Auto',
      intro: '<p>Sie haben sich entschieden, ein Unternehmen zu gründen und ein <b>E-Auto</b> herzustellen.</p>',
      steps: [
        { t: 'mc', p: 2, q: 'a) Welche Formulierung ist eine Value Proposition (Nutzenversprechen)?', o: ['Ein kompaktes E-Auto für Pendler, das zu Hause in 4 Stunden lädt und weniger kostet als ein Verbrenner.', 'Wir bauen ein E-Auto mit 150-kW-Motor, Stahlrahmen und einer 60-kWh-Batterie aus eigener Fertigung.', 'Wir wollen bis 2030 die Nummer eins für E-Autos in Europa sein und die Mobilität grüner machen.', 'Wir verkaufen das E-Auto über einen Onlineshop und eigene Showrooms in den Innenstädten.'],
          ex: '<p>Die <b>Value Proposition</b> sagt, welchen <b>Nutzen</b> das Angebot dem Kunden bringt und welches Problem es löst. Technische Daten beschreiben nur das Produkt, das Ziel für 2030 ist eher eine Vision, der Onlineshop ist ein Kanal.</p>' },
        { t: 'match', p: 3, q: 'b) Value Proposition Canvas: Wohin gehört der Punkt?', cats: ['Customer Jobs', 'Pains', 'Gains', 'Products & Services', 'Pain Relievers', 'Gain Creators'],
          it: [['täglich 40 km zur Arbeit pendeln', 0], ['Angst, unterwegs ohne Strom liegenzubleiben', 1], ['ein gutes Gewissen beim Fahren', 2], ['E-Auto mit Wallbox', 3], ['Reichweitengarantie und Lade-App', 4], ['CO₂-Bilanz im Display und Umweltprämie', 5]],
          ex: '<p>Rechts das <b>Kundenprofil</b>: Customer Jobs (was der Kunde erledigen will), Pains (Ärger, Risiken), Gains (erwünschter Nutzen). Links das <b>Wertangebot</b>: Products &amp; Services, Pain Relievers (lindern die Pains), Gain Creators (schaffen Gains).</p>' },
        { t: 'match', p: 5, q: 'c) Business Model Canvas: In welches Feld gehört der Eintrag?', cats: ['Schlüsselpartner', 'Schlüsselaktivitäten', 'Schlüsselressourcen', 'Wertangebot', 'Kundenbeziehungen', 'Kanäle', 'Kundensegmente', 'Kostenstruktur', 'Einnahmequellen'],
          it: [['Batteriezulieferer', 0], ['Fahrzeuge entwickeln und montieren', 1], ['Patente und Ingenieurwissen', 2], ['günstig und sauber pendeln', 3], ['Community-App und Service-Hotline', 4], ['Onlineshop und Showrooms', 5], ['Pendler in Großstädten', 6], ['Material, Löhne, Forschung', 7], ['Autoverkauf und Software-Abos', 8]],
          ex: '<p>Die <b>9 Felder</b>: Schlüsselpartner, Schlüsselaktivitäten, Schlüsselressourcen, Wertangebot, Kundenbeziehungen, Kanäle, Kundensegmente, Kostenstruktur, Einnahmequellen.</p>' },
        { t: 'mc', p: 2, q: 'd) Welche Rechtsform ist für die Gründung am sinnvollsten?', o: ['GmbH (oder später AG): beschränkte Haftung bei hohem Kapitalbedarf', 'e. K.: ein Gründer haftet allein und unbeschränkt für alles', 'GbR: gemeinsamer Zweck ohne Handelsregister und Formalitäten', 'eG: Mitglieder fördern sich gegenseitig, jeder eine Stimme'],
          ex: '<p>Ein Autohersteller hat einen <b>hohen Kapitalbedarf</b> und große Risiken. Eine Kapitalgesellschaft beschränkt die Haftung: zum Start die <b>GmbH</b>, für viel Kapital von Investoren oder einen Börsengang später die <b>AG</b>. Kriterien: Haftung, Leitung, Finanzierung, Steuern, Publizität.</p>' },
        { t: 'mc', p: 2, q: 'e) Welcher Satz ist eine Unternehmensvision?', o: ['Jeder Mensch in der Stadt fährt sauber, leise und bezahlbar ans Ziel.', 'Wir steigern den Absatz bis 2028 um 20 % gegenüber 2027.', 'Unser E-Auto hat 400 km Reichweite und lädt in 30 Minuten.', 'Wir senken die Materialkosten im nächsten Jahr um 5 %.'],
          ex: '<p>Eine <b>Vision</b> ist ein konkretes, begeisterndes <b>Zukunftsbild</b>: nah genug, um realisierbar zu wirken, fern genug, um zu begeistern. Zahlenziele mit Termin sind SMARTe Ziele, technische Daten beschreiben das Produkt.</p>' }
      ] },

    /* ---------- KI ---------- */
    { id: 'aiact', kap: 'k', top: ['aiact'], t: 'EU AI Act im Unternehmen',
      intro: '<p>Ein Konzern prüft, wie der <b>EU AI Act</b> seine KI-Anwendungen einstuft.</p>',
      steps: [
        { t: 'match', p: 4, q: 'Ordnen Sie die Anwendungen der Risikoklasse zu.', cats: ['unannehmbar → verboten', 'hoch → strenge Pflichten', 'begrenzt → Transparenz', 'minimal → keine Pflichten'],
          it: [['Emotionserkennung der Mitarbeiter am Arbeitsplatz', 0], ['Social Scoring von Kunden', 0], ['KI sortiert Bewerbungen vor', 1], ['KI prüft die Kreditwürdigkeit', 1], ['Chatbot im Kundenservice', 2], ['KI-generierte Werbebilder (Deepfakes)', 2], ['Spamfilter im E-Mail-Postfach', 3]],
          ex: '<p>Der AI Act ist <b>risikobasiert</b>: verboten (Social Scoring, Emotionserkennung am Arbeitsplatz), hohes Risiko (Recruiting, Kreditwürdigkeit, Bildung), begrenztes Risiko mit Kennzeichnungspflicht (Chatbots, Deepfakes), minimales Risiko (Spamfilter, Spiele). Bußgelder bis 35 Mio. € oder 7 % des weltweiten Umsatzes.</p>' },
        { t: 'match', p: 4, q: 'Wer soll entscheiden? (Tragweite × Strukturiertheit)', cats: ['Mensch entscheidet, KI als Sparringspartner', 'KI schlägt vor, Mensch genehmigt', 'KI als Assistent', 'automatisieren'],
          it: [['Standort für ein neues Werk wählen (hohe Tragweite, unstrukturiert)', 0], ['Kredit an einen Kunden vergeben (hohe Tragweite, strukturiert)', 1], ['Entwurf für einen Newsletter schreiben (geringe Tragweite, unstrukturiert)', 2], ['Eingangsrechnungen prüfen und Mahnungen versenden (geringe Tragweite, strukturiert)', 3]],
          ex: '<p>Hohe Tragweite + unstrukturiert → der <b>Mensch</b> entscheidet. Hohe Tragweite + strukturiert → KI schlägt vor, Mensch genehmigt. Geringe Tragweite + unstrukturiert → KI als Assistent. Geringe Tragweite + strukturiert → automatisieren. Die Verantwortung bleibt immer beim Menschen.</p>' }
      ] }
  ];

  /* =====================================================================
     Rechenaufgaben: gen(orig) liefert eine Aufgabe. orig = true → Zahlen aus dem Wrap-Up
     ===================================================================== */
  var ALT = ['A1', 'A2', 'A3', 'A4', 'A5'];
  function argmax(a) { var m = -Infinity, k = -1, n = 0; a.forEach(function (v, i) { if (v > m + 1e-9) { m = v; k = i; n = 1; } else if (Math.abs(v - m) < 1e-9) n++; }); return n === 1 ? k : -1; }
  function altOpts(right) { return [ALT[right]].concat(ALT.filter(function (a, i) { return i !== right; })); }

  var CALC = [
    { id: 'regeln', wu: 1, kap: 'e', top: ['ungewiss'], t: 'Entscheidungsregeln bei Ungewissheit', gen: function (orig) {
      var M, lam;
      if (orig) { M = [[10, 20, 30, 40], [-50, 0, 50, 100], [100, 60, 20, -20], [150, 50, 0, -100], [-250, 0, 200, 400]]; lam = 0.4; }
      else {
        for (var tries = 0; tries < 400; tries++) {
          lam = pick([0.2, 0.3, 0.4, 0.6, 0.7]);
          M = ALT.map(function () { return [0, 0, 0, 0].map(function () { return range(-30, 45) * 10; }); });
          var mins = M.map(function (r) { return Math.min.apply(null, r); }), maxs = M.map(function (r) { return Math.max.apply(null, r); });
          var hu = M.map(function (r, i) { return mins[i] * (1 - lam) + maxs[i] * lam; }), lp = M.map(function (r) { return (r[0] + r[1] + r[2] + r[3]) / 4; });
          var w = [argmax(mins), argmax(maxs), argmax(hu), argmax(lp)];
          if (w.indexOf(-1) < 0 && (w[0] !== w[1] || w[2] !== w[3]) && new Set(w).size >= 3) break;
        }
      }
      var mn = M.map(function (r) { return Math.min.apply(null, r); }), mx = M.map(function (r) { return Math.max.apply(null, r); });
      var hu = M.map(function (r, i) { return r2(mn[i] * (1 - lam) + mx[i] * lam); }), lp = M.map(function (r) { return r2((r[0] + r[1] + r[2] + r[3]) / 4); });
      var table = tbl(['', 'U1', 'U2', 'U3', 'U4'], M.map(function (r, i) { return [ALT[i]].concat(r.map(function (v) { return fmt(v); })); }), 'wu-matrix');
      var l1 = fmt(1 - lam), l = fmt(lam);
      return { intro: '<p>Ein Unternehmen hat fünf Handlungsalternativen (A1–A5). Welcher der vier Umweltzustände (U1–U4) eintritt, ist <b>ungewiss</b>. Die Tabelle zeigt die Ergebnisse (z. B. Gewinn in Tsd. €).</p>' + table,
        steps: [
          { t: 'mc', p: 2, q: 'Welche Aktion wählt der Entscheidende nach der Minimax-Regel?', o: altOpts(argmax(mn)),
            ex: '<p><b>Minimax</b> (Pessimist): je Zeile das Minimum, davon das größte. Zeilenminima: ' + mn.map(function (v, i) { return ALT[i] + ' = ' + fmt(v); }).join(', ') + ' → <b>' + ALT[argmax(mn)] + '</b>.</p>' },
          { t: 'mc', p: 2, q: 'Welche Aktion wählt er nach der Maximax-Regel?', o: altOpts(argmax(mx)),
            ex: '<p><b>Maximax</b> (Optimist): je Zeile das Maximum, davon das größte. Zeilenmaxima: ' + mx.map(function (v, i) { return ALT[i] + ' = ' + fmt(v); }).join(', ') + ' → <b>' + ALT[argmax(mx)] + '</b>.</p>' },
          { t: 'nums', p: 3, q: 'Berechnen Sie die Hurwicz-Werte mit dem Optimismusparameter λ = ' + l + '.', f: M.map(function (r, i) { return [ALT[i], hu[i], '']; }),
            ex: '<p><b>Hurwicz</b>: H = min · (1 − λ) + max · λ = min · ' + l1 + ' + max · ' + l + '.</p><ul>' + M.map(function (r, i) { return '<li>' + ALT[i] + ': ' + fmt(mn[i]) + ' · ' + l1 + ' + ' + fmt(mx[i]) + ' · ' + l + ' = <b>' + fmt(hu[i]) + '</b></li>'; }).join('') + '</ul>' },
          { t: 'mc', p: 1, q: 'Welche Aktion wählt er nach der Hurwicz-Regel (λ = ' + l + ')?', o: altOpts(argmax(hu)),
            ex: '<p>Der höchste Hurwicz-Wert ist ' + fmt(Math.max.apply(null, hu)) + ' → <b>' + ALT[argmax(hu)] + '</b>.</p>' },
          { t: 'nums', p: 3, q: 'Berechnen Sie die Laplace-Werte (Durchschnitt jeder Zeile).', f: M.map(function (r, i) { return [ALT[i], lp[i], '']; }),
            ex: '<p><b>Laplace</b>: Alle Zustände gelten als gleich wahrscheinlich → Zeilensumme ÷ 4.</p><ul>' + M.map(function (r, i) { return '<li>' + ALT[i] + ': (' + r.map(function (v) { return fmt(v); }).join(' + ') + ') ÷ 4 = <b>' + fmt(lp[i]) + '</b></li>'; }).join('') + '</ul>' },
          { t: 'mc', p: 1, q: 'Welche Aktion wählt er nach der Laplace-Regel?', o: altOpts(argmax(lp)),
            ex: '<p>Der höchste Durchschnitt ist ' + fmt(Math.max.apply(null, lp)) + ' → <b>' + ALT[argmax(lp)] + '</b>.</p>' }
        ] };
    } },
    { id: 'lohn', wu: 1, kap: 'o', top: ['lohn'], t: 'Lohnformen: Akkord oder Zeitlohn?', gen: function (orig) {
      var name = orig ? 'Peter' : pick(['Aylin', 'Jonas', 'Mara', 'Tim']), prod = orig ? 'Müsliriegel' : pick(['Kartons', 'Schrauben', 'Brezeln', 'Etiketten']);
      var ml = orig ? 15 : pick([13.5, 14, 15, 16]), zu = orig ? 30 : pick([20, 25, 30, 40]), nl = orig ? 50 : pick([40, 50, 60, 80]);
      var ar = r2(ml * (1 + zu / 100)), gs = ar / nl, zl;
      if (orig) zl = 22; else { zl = r2(ar + pick([-2, -1.5, -1, 1, 1.5, 2.5])); }
      var need = zl / gs, needUp = Math.floor(need + 1e-9) + 1;
      var aBetter = ar > zl;
      return { intro: '<p>' + name + ' hat zwei Jobzusagen in der ' + prod + '-Produktion.</p><ul><li><b>Unternehmen A</b> bietet <b>Akkordlohn</b>: Mindestlohn ' + eur(ml) + ' pro Stunde, Akkordzuschlag ' + zu + ' %, Normalleistung ' + nl + ' Stück pro Stunde.</li><li><b>Unternehmen B</b> bietet <b>Zeitlohn</b>: ' + eur(zl) + ' pro Stunde.</li></ul>',
        steps: [
          { t: 'num', p: 1, q: 'Berechnen Sie den Akkordrichtsatz (€ pro Stunde).', a: ar, u: '€',
            ex: '<p><b>Akkordrichtsatz</b> = Mindestlohn × (1 + Akkordzuschlag) = ' + fmt(ml) + ' × ' + fmt(1 + zu / 100) + ' = <b>' + eur(ar) + '</b>. Das verdient man pro Stunde bei Normalleistung.</p>' },
          { t: 'num', p: 2, q: 'Berechnen Sie den Geldsatz pro Stück, den Unternehmen A bietet (auf Cent).', a: r2(gs), tol: 0.011, u: '€',
            ex: '<p><b>Geldsatz</b> = Akkordrichtsatz ÷ Normalleistung = ' + fmt(ar) + ' ÷ ' + nl + ' = <b>' + fmt(gs, 4) + ' €</b> je Stück.</p>' },
          { t: 'mc', p: 2, q: 'Welches Angebot sollte ' + name + ' wählen, wenn er/sie von der Normalleistung ausgeht?', o: aBetter ? ['Unternehmen A (Akkordlohn)', 'Unternehmen B (Zeitlohn)'] : ['Unternehmen B (Zeitlohn)', 'Unternehmen A (Akkordlohn)'],
            ex: '<p>Bei Normalleistung bringt A: ' + nl + ' × ' + fmt(gs, 4) + ' = <b>' + eur(ar) + '</b> pro Stunde, B zahlt <b>' + eur(zl) + '</b>. → ' + (aBetter ? '<b>A</b> ist besser.' : '<b>B</b> ist besser.') + '</p>' },
          { t: 'num', p: 2, q: 'Ab wie vielen ganzen Stück pro Stunde lohnt sich Unternehmen A finanziell (mehr als bei B)?', a: needUp, tol: 0, u: 'Stück',
            ex: '<p>Zeitlohn ÷ Geldsatz = ' + fmt(zl) + ' ÷ ' + fmt(gs, 4) + ' = ' + fmt(need, 2) + ' Stück. Man braucht ganze Stück und muss <b>mehr</b> verdienen → <b>' + needUp + ' Stück</b> pro Stunde.</p>' }
        ] };
    } },
    { id: 'kapwert', wu: 1, kap: 'i', top: ['zins'], t: 'Kapitalwertmethode: Maschine I oder II?', gen: function (orig) {
      var i = orig ? 0.07 : pick([0.05, 0.06, 0.08, 0.1]), A, B;
      if (orig) { A = { k: 2000, c: [500, 800], u: [2000, 2000] }; B = { k: 2500, c: [400, 400], u: [2000, 2000] }; }
      function kw(x) { return r2(-x.k + (x.u[0] - x.c[0]) / (1 + i) + (x.u[1] - x.c[1]) / Math.pow(1 + i, 2)); }
      if (!orig) {
        for (var tries = 0; tries < 200; tries++) {
          var u = pick([1800, 2000, 2400, 3000]);
          A = { k: pick([1800, 2000, 2200]), c: [pick([300, 500, 600]), pick([700, 800, 900])], u: [u, u] };
          B = { k: A.k + pick([300, 500, 600]), c: [pick([300, 400]), pick([300, 400])], u: [u, u] };
          if (kw(A) > 0 && kw(B) > 0 && Math.abs(kw(A) - kw(B)) > 5) break;
        }
      }
      var kA = kw(A), kB = kw(B), q = fmt(1 + i);
      function rows(x) { return [['Kosten für Maschine', '−' + eur(x.k), '', ''], ['Laufende Betriebskosten', '', '−' + eur(x.c[0]), '−' + eur(x.c[1])], ['Umsatz', '', eur(x.u[0]), eur(x.u[1])]]; }
      function calc(x) { return '−' + fmt(x.k) + ' + ' + fmt(x.u[0] - x.c[0]) + ' ÷ ' + q + ' + ' + fmt(x.u[1] - x.c[1]) + ' ÷ ' + q + '² = <b>' + eur(kw(x)) + '</b>'; }
      var best = kA >= kB ? 'Investition I' : 'Investition II';
      return { intro: '<p>Vergleichen Sie die beiden Investitionen. In den Kauf welcher Maschine sollte investiert werden? Kalkulationszinssatz: <b>' + fmt(i * 100) + ' %</b>.</p>' +
        '<p class="wu-cap">Investition I</p>' + tbl(['Jahr (t)', '0', '1', '2'], rows(A)) + '<p class="wu-cap">Investition II</p>' + tbl(['Jahr (t)', '0', '1', '2'], rows(B)) +
        '<p class="wu-formel">Gegeben: K₀ = Σ (Eₜ − Aₜ) · 1 ÷ (1 + i)ᵗ</p>',
        steps: [
          { t: 'num', p: 3, q: 'Berechnen Sie den Kapitalwert von Investition I.', a: kA, tol: 0.06, u: '€',
            ex: '<p>Einzahlungsüberschuss je Jahr = Umsatz − Betriebskosten, dann auf heute abzinsen: K₀ = ' + calc(A) + '.</p>' },
          { t: 'num', p: 3, q: 'Berechnen Sie den Kapitalwert von Investition II.', a: kB, tol: 0.06, u: '€',
            ex: '<p>K₀ = ' + calc(B) + '.</p>' },
          { t: 'mc', p: 1, q: 'In welche Maschine sollte investiert werden?', o: [best, best === 'Investition I' ? 'Investition II' : 'Investition I', 'in keine von beiden, da beide Kapitalwerte negativ sind', 'egal, beide sind gleich gut'],
            ex: '<p>Gewählt wird der <b>höhere positive Kapitalwert</b>: ' + best + ' (' + eur(Math.max(kA, kB)) + '). ' + (orig ? 'Beide bringen zwar 700 € Überschuss (Rendite), aber I fließt früher zurück und ist abgezinst mehr wert.' : '') + '</p>' }
        ] };
    } },
    { id: 'ust', wu: 1, kap: 'w', top: ['steuern'], t: 'Umsatzsteuer: Was bleibt als Gewinn?', gen: function (orig) {
      var ek = orig ? 10000 : pick([5950, 8330, 11900, 12000, 14280]), so = orig ? 5000 : pick([2000, 3000, 4000, 6000]), vk = orig ? 18000 : ek + so + pick([3570, 4760, 5000, 7140]);
      var ekn = r2(ek / 1.19), vkn = r2(vk / 1.19), vst = r2(ek - ekn), ust = r2(vk - vkn), g = r2(vkn - ekn - so);
      return { intro: '<p>Sie sind Unternehmer. Sie kaufen Waren für <b>' + eur(ek) + ' (inkl. 19 % USt)</b> ein. Ihre sonstigen Kosten betragen <b>' + eur(so) + '</b>. Sie verkaufen die Waren für <b>' + eur(vk) + ' (inkl. 19 % USt)</b>. Was ist Ihr Gewinn?</p>',
        steps: [
          { t: 'nums', p: 2, q: 'Rechnen Sie Einkauf und Verkauf auf netto um.', f: [['Einkauf netto', ekn, '€'], ['Verkauf netto', vkn, '€']],
            ex: '<p>Netto = Brutto ÷ 1,19. Einkauf: ' + fmt(ek) + ' ÷ 1,19 = <b>' + eur(ekn) + '</b> (Vorsteuer ' + eur(vst) + '). Verkauf: ' + fmt(vk) + ' ÷ 1,19 = <b>' + eur(vkn) + '</b> (Umsatzsteuer ' + eur(ust) + ').</p>' },
          { t: 'num', p: 1, q: 'Wie viel Umsatzsteuer überweisen Sie ans Finanzamt (Zahllast)?', a: r2(ust - vst), tol: 0.02, u: '€',
            ex: '<p>Zahllast = Umsatzsteuer − Vorsteuer = ' + fmt(ust) + ' − ' + fmt(vst) + ' = <b>' + eur(r2(ust - vst)) + '</b>. Die Umsatzsteuer ist für Unternehmen ein durchlaufender Posten.</p>' },
          { t: 'num', p: 2, q: 'Wie hoch ist Ihr Gewinn?', a: g, tol: 0.03, u: '€',
            ex: '<p>Gewinn = Verkauf netto − Einkauf netto − sonstige Kosten = ' + fmt(vkn) + ' − ' + fmt(ekn) + ' − ' + fmt(so) + ' = <b>' + eur(g) + '</b>. Gleiche Rechnung wie im Wrap-Up: Brutto-Verkauf − Brutto-Einkauf − Kosten − Umsatzsteuer + Vorsteuer.</p>' }
        ] };
    } },
    { id: 'bilanz', wu: 1, kap: 'w', top: ['bilanz'], t: 'Bilanz aus einem Text aufstellen', gen: function (orig) {
      var f = orig ? { ek: 70, sa: 1.2, vo: 0.5, ka: 0.8, vll: 0.5, fo: 0.8, kr: 0.7 } : null;
      if (!f) {
        for (var tries = 0; tries < 200; tries++) {
          f = { sa: range(8, 20) / 10, vo: range(2, 8) / 10, ka: range(2, 9) / 10, vll: range(2, 7) / 10, fo: range(2, 9) / 10, kr: range(3, 12) / 10 };
          var fk = f.vll + f.kr; f.ek = pick([50, 60, 70, 75, 80]);
          var tot = fk / (1 - f.ek / 100), fa = tot - f.sa - f.vo - f.ka - f.fo;
          if (fa > 0.05 && Math.abs(Math.round(tot * 10) - tot * 10) < 1e-6) break;
        }
      }
      var FK = r2(f.vll + f.kr), TOT = r2(FK / (1 - f.ek / 100)), EK = r2(TOT - FK), FA = r2(TOT - f.sa - f.vo - f.ka - f.fo);
      function mio(v) { return fmt(v * 1e6) + ' €'; }
      return { intro: '<p>Unternehmen ABC ist zu <b>' + f.ek + ' % eigenkapitalfinanziert</b>. Es besitzt Sachanlagen in Höhe von ' + mio(f.sa) + '. Außerdem hat es Vorräte in Höhe von ' + mio(f.vo) + ' und einen Kassenbestand von ' + mio(f.ka) + '. Das Unternehmen muss noch offene Rechnungen in Höhe von ' + mio(f.vll) + ' an seine Lieferanten bezahlen. Zudem wartet es noch darauf, dass seine Kunden ihre Rechnungen begleichen: insgesamt ' + mio(f.fo) + '. Kürzlich wurde ein Kredit in Höhe von ' + mio(f.kr) + ' bei der Sparkasse aufgenommen. Der Geschäftsführer hat außerdem Unternehmensvermögen in <b>Aktien</b> investiert; der genaue Betrag ist nicht bekannt. Sonst gibt es keine weiteren Posten.</p><p>Stellen Sie die Bilanz auf (Beträge in Mio. €).</p>',
        steps: [
          { t: 'match', p: 3, q: 'Wohin gehören die Posten?', cats: ['Anlagevermögen', 'Umlaufvermögen', 'Eigenkapital', 'Fremdkapital'],
            it: [['Sachanlagen', 0], ['Finanzanlagen (Aktien)', 0], ['Vorräte', 1], ['Forderungen aus Lieferungen und Leistungen', 1], ['Kassenbestand', 1], ['Verbindlichkeiten gegenüber Banken (Kredit)', 3], ['Verbindlichkeiten aus Lieferungen und Leistungen', 3]],
            ex: '<p>Aktiva = Mittelverwendung: <b>Anlagevermögen</b> (bleibt lange: Sachanlagen, Finanzanlagen wie langfristig gehaltene Aktien) und <b>Umlaufvermögen</b> (Vorräte, Forderungen, Kasse). Passiva = Mittelherkunft: <b>Eigenkapital</b> und <b>Fremdkapital</b> (Kredit, offene Lieferantenrechnungen).</p>' },
          { t: 'num', p: 2, q: 'Wie hoch ist die Bilanzsumme (Mio. €)?', a: TOT, tol: 0.011, u: 'Mio. €',
            ex: '<p>Bekannt ist das Fremdkapital: ' + fmt(f.kr) + ' + ' + fmt(f.vll) + ' = ' + fmt(FK) + ' Mio. €. Es macht ' + (100 - f.ek) + ' % aus (denn ' + f.ek + ' % sind Eigenkapital). Bilanzsumme = ' + fmt(FK) + ' ÷ ' + fmt((100 - f.ek) / 100) + ' = <b>' + fmt(TOT) + ' Mio. €</b>.</p>' },
          { t: 'nums', p: 3, q: 'Wie hoch sind Eigenkapital und Finanzanlagen (Mio. €)?', f: [['Eigenkapital', EK, 'Mio. €'], ['Finanzanlagen (Aktien)', FA, 'Mio. €']],
            ex: '<p>Eigenkapital = ' + f.ek + ' % von ' + fmt(TOT) + ' = <b>' + fmt(EK) + '</b>. Finanzanlagen = Bilanzsumme − übrige Aktiva = ' + fmt(TOT) + ' − ' + fmt(f.sa) + ' − ' + fmt(f.vo) + ' − ' + fmt(f.fo) + ' − ' + fmt(f.ka) + ' = <b>' + fmt(FA) + '</b>. Probe: Aktiva = Passiva = ' + fmt(TOT) + '.</p>' +
              tbl(['Aktiva (Mio. €)', '', 'Passiva (Mio. €)', ''], [['Sachanlagen', fmt(f.sa), 'Eigenkapital', fmt(EK)], ['Finanzanlagen', fmt(FA), 'Verbindl. ggü. Banken', fmt(f.kr)], ['Vorräte', fmt(f.vo), 'Verbindl. aus LL', fmt(f.vll)], ['Forderungen aus LL', fmt(f.fo), '', ''], ['Kassenbestand', fmt(f.ka), '', ''], ['<b>Gesamt</b>', '<b>' + fmt(TOT) + '</b>', '<b>Gesamt</b>', '<b>' + fmt(TOT) + '</b>']]) }
        ] };
    } },
    { id: 'kpi', wu: 1, kap: 'c', top: ['budget', 'db', 'bilanz'], t: 'Fehlende KPIs berechnen', gen: function (orig) {
      var k = orig ? { u: 2000000, g: 500000, kf: 200000, av: 4000000, zm: 1000000, fo: 3000000, vo: 2000000 } :
        { u: pick([1, 1.5, 2, 2.5, 4]) * 1e6, g: pick([1, 2, 3, 4]) * 1e5, kf: pick([1, 2, 3, 5]) * 1e5, av: pick([2, 3, 4, 5]) * 1e6, zm: pick([0.5, 1, 1.5]) * 1e6, fo: pick([1, 2, 3]) * 1e6, vo: pick([1, 1.5, 2]) * 1e6 };
      var uv = k.zm + k.fo + k.vo, gk = k.av + uv, db = k.g + k.kf, ur = r2(k.g / k.u * 100), roi = r2(k.g / gk * 100), ku = r2(k.u / gk * 100);
      return { intro: '<p>Im ERP-System der ABC GmbH fehlen wichtige KPIs (Kennzahlen). Berechnen Sie sie mit den vorhandenen Zahlen:</p>' +
        tbl(['Kennzahl', 'Wert'], [['Umsatz', eur(k.u)], ['Gewinn', eur(k.g)], ['Fixkosten', eur(k.kf)], ['Anlagevermögen', eur(k.av)], ['Zahlungsmittel', eur(k.zm)], ['Forderungen', eur(k.fo)], ['Vorräte', eur(k.vo)]]),
        steps: [
          { t: 'num', p: 1, q: 'Umlaufvermögen', a: uv, tol: 1, u: '€', ex: '<p>Umlaufvermögen = Zahlungsmittel + Forderungen + Vorräte = <b>' + eur(uv) + '</b>.</p>' },
          { t: 'num', p: 1, q: 'Deckungsbeitrag', a: db, tol: 1, u: '€', ex: '<p>Gewinn = Deckungsbeitrag − Fixkosten → <b>Deckungsbeitrag = Gewinn + Fixkosten</b> = ' + fmt(k.g) + ' + ' + fmt(k.kf) + ' = <b>' + eur(db) + '</b>.</p>' },
          { t: 'num', p: 1, q: 'Umsatzrentabilität (in %)', a: ur, tol: 0.06, u: '%', ex: '<p>Umsatzrentabilität = Gewinn ÷ Umsatz = ' + fmt(k.g) + ' ÷ ' + fmt(k.u) + ' = <b>' + fmt(ur) + ' %</b>.</p>' },
          { t: 'num', p: 2, q: 'ROI – Return on Investment (in %)', a: roi, tol: 0.06, u: '%', ex: '<p>Investiertes Kapital = Anlagevermögen + Umlaufvermögen = ' + eur(gk) + '. <b>ROI = Gewinn ÷ Gesamtkapital</b> = ' + fmt(k.g) + ' ÷ ' + fmt(gk) + ' = <b>' + fmt(roi) + ' %</b>. Probe: Umsatzrendite ' + fmt(ur) + ' % × Kapitalumschlag ' + fmt(ku / 100) + ' = ' + fmt(r2(ur * ku / 100)) + ' %.</p>' },
          { t: 'num', p: 1, q: 'Zusatz: Kapitalumschlag (in %)', a: ku, tol: 0.06, u: '%', ex: '<p>Kapitalumschlag = Umsatz ÷ investiertes Kapital = ' + fmt(k.u) + ' ÷ ' + fmt(gk) + ' = <b>' + fmt(ku) + ' %</b>.</p>' }
        ] };
    } },
    { id: 'menge', wu: 1, kap: 'p', top: ['db', 'kosten'], t: 'Produktionsmenge für einen Zielgewinn', gen: function (orig) {
      var prod = orig ? 'Zahnbürsten' : pick(['Trinkflaschen', 'Notizbücher', 'Handyhüllen', 'Kerzen']);
      var p = orig ? 1.5 : pick([2, 2.5, 3, 4, 5]), kv = orig ? 0.5 : r2(p - pick([0.5, 1, 1.25, 1.5])), Kf = orig ? 50000 : pick([20000, 30000, 40000, 60000]), G = orig ? 100000 : pick([20000, 40000, 50000, 80000]);
      var m = (G + Kf) / (p - kv), mb = Kf / (p - kv);
      return { intro: '<p>Die ABC GmbH produziert ' + prod + '. Sie kann sie für <b>' + eur(p) + '</b> verkaufen. Ein Stück kostet in der Produktion <b>' + eur(kv) + '</b>, das Werk erzeugt <b>Fixkosten von ' + eur(Kf) + '</b>.</p><p class="wu-formel">Gegeben: G = p · m − (kv · m + Kf)</p>',
        steps: [
          { t: 'num', p: 1, q: 'Wie hoch ist der Deckungsbeitrag pro Stück?', a: r2(p - kv), u: '€', ex: '<p>db = p − kv = ' + fmt(p) + ' − ' + fmt(kv) + ' = <b>' + eur(r2(p - kv)) + '</b>. So viel trägt jedes Stück zur Deckung der Fixkosten bei.</p>' },
          { t: 'num', p: 3, q: 'Wie viele Stück muss sie produzieren, um einen Gewinn von ' + eur(G) + ' zu erzielen?', a: Math.ceil(m - 1e-9), tol: 1, u: 'Stück',
            ex: '<p>G = (p − kv) · m − Kf → <b>m = (G + Kf) ÷ (p − kv)</b> = (' + fmt(G) + ' + ' + fmt(Kf) + ') ÷ ' + fmt(r2(p - kv)) + ' = <b>' + fmt(m, 2) + ' Stück</b>.</p>' },
          { t: 'num', p: 1, q: 'Zusatz: Ab welcher Menge macht sie überhaupt keinen Verlust mehr (Break-even)?', a: Math.ceil(mb - 1e-9), tol: 1, u: 'Stück',
            ex: '<p>Break-even: G = 0 → m = Kf ÷ (p − kv) = ' + fmt(Kf) + ' ÷ ' + fmt(r2(p - kv)) + ' = <b>' + fmt(mb, 2) + ' Stück</b>.</p>' }
        ] };
    } },
    { id: 'abc', wu: 1, kap: 'p', top: ['abc'], t: 'ABC-Analyse durchführen', gen: function (orig) {
      var A = orig ? [[100000, 4], [38000, 18], [180000, 1], [105000, 36], [250000, 3.4], [10000, 20], [35000, 70], [55000, 5], [175000, 1.1], [97500, 40]] : null;
      var cls;
      for (var tries = 0; tries < 300; tries++) {
        if (!A || tries > 0) {
          if (orig && tries === 0) break;
          A = [];
          for (var i = 0; i < 10; i++) A.push([pick([5000, 10000, 20000, 35000, 50000, 80000, 100000, 150000, 200000]), pick([0.5, 1, 2, 4, 5, 8, 12, 20, 40, 60])]);
        }
        var vals = A.map(function (a) { return a[0] * a[1]; }), tot = vals.reduce(function (s, v) { return s + v; }, 0);
        var ord = vals.map(function (v, i) { return i; }).sort(function (a, b) { return vals[b] - vals[a]; });
        var cum = 0; cls = [];
        ord.forEach(function (i) { cum += vals[i]; var c = cum / tot; cls[i] = c <= 0.8 + 1e-9 ? 0 : c <= 0.95 + 1e-9 ? 1 : 2; });
        var n = [0, 0, 0]; cls.forEach(function (c) { n[c]++; });
        if (orig || (n[0] >= 2 && n[0] <= 4 && n[1] >= 2 && n[2] >= 3 && new Set(vals).size === 10)) break;
      }
      vals = A.map(function (a) { return a[0] * a[1]; }); tot = vals.reduce(function (s, v) { return s + v; }, 0);
      ord = vals.map(function (v, i) { return i; }).sort(function (a, b) { return vals[b] - vals[a]; });
      var top = ord[0], c2 = 0;
      var rows = ord.map(function (i) { c2 += vals[i]; return ['Artikel ' + (i + 1), fmt(vals[i]) + ' €', fmt(vals[i] / tot * 100, 1) + ' %', fmt(c2 / tot * 100, 1) + ' %', 'ABC'.charAt(cls[i])]; });
      return { intro: '<p>Führen Sie basierend auf den folgenden Angaben eine <b>ABC-Analyse</b> durch.</p>' +
        tbl(['Artikel', 'Verbrauch (Stück)', 'Stückpreis (€)'], A.map(function (a, i) { return [String(i + 1), fmt(a[0]), fmt(a[1])]; })),
        steps: [
          { t: 'num', p: 2, q: 'Wie hoch ist der gesamte Verbrauchswert aller Artikel (Menge × Preis)?', a: tot, tol: 1, u: '€',
            ex: '<p>Verbrauchswert je Artikel = Verbrauch × Stückpreis, dann alle addieren: <b>' + eur(tot) + '</b>.</p>' },
          { t: 'mc', p: 1, q: 'Welcher Artikel hat den höchsten Verbrauchswert?', o: ['Artikel ' + (top + 1)].concat(U.shuffle(ord.slice(1)).slice(0, 3).map(function (i) { return 'Artikel ' + (i + 1); })),
            ex: '<p>Artikel ' + (top + 1) + ': ' + fmt(A[top][0]) + ' × ' + fmt(A[top][1]) + ' = <b>' + eur(vals[top]) + '</b> (' + fmt(vals[top] / tot * 100, 1) + ' %). Sortiert wird nach dem <b>Wert</b>, nicht nach der Menge.</p>' },
          { t: 'match', p: 5, q: 'Ordnen Sie jeden Artikel einer Klasse zu (A bis ca. 80 % kumuliert, B bis ca. 95 %, Rest C).', cats: ['A-Gut', 'B-Gut', 'C-Gut'],
            it: A.map(function (a, i) { return ['Artikel ' + (i + 1) + ' (' + fmt(vals[i]) + ' €)', cls[i]]; }),
            ex: '<p>Nach Verbrauchswert absteigend sortieren und kumulieren:</p>' + tbl(['Artikel', 'Wert', 'Anteil', 'kumuliert', 'Klasse'], rows) + '<p><b>A-Güter</b>: wenige Artikel mit ≈ 80 % des Werts → genau planen und kontrollieren. <b>C-Güter</b>: viele Artikel mit wenig Wert → einfach und verbrauchsorientiert beschaffen.</p>' }
        ] };
    } },
    { id: 'bestell', wu: 1, kap: 'p', top: ['bestell'], t: 'Optimale Bestellmenge', gen: function (orig) {
      var B = orig ? 6 : pick([4, 6, 8, 12]), geb = orig ? 0.5 : pick([0.5, 1]), Kb = orig ? 100 : pick([50, 80, 100, 120]), p = orig ? 2000 : pick([1000, 1500, 2000, 2500]), q = orig ? 8 : pick([5, 8, 10]);
      var R = [['monatlich', 12], ['vierteljährlich', 4], ['halbjährlich', 2], ['jährlich', 1]];
      var T = R.map(function (r) { var m = B / r[1], bk = r[1] * Kb, lk = m / 2 * p * q / 100; return { n: r[0], k: r[1], bk: bk, m: m, avg: m / 2, lk: r2(lk), g: r2(bk + lk) }; });
      var best = T.slice().sort(function (a, b) { return a.g - b.g; })[0];
      var mo = Math.sqrt(2 * B * Kb / (p * q / 100)), isGeb = Math.abs(mo / geb - Math.round(mo / geb)) > 1e-6;
      return { intro: '<p>Ein Kunststoffhersteller benötigt pro Jahr <b>' + fmt(B) + ' t</b> Granulat. Es wird in <b>Gebinden zu ' + fmt(geb) + ' t</b> verkauft. Soll monatlich, vierteljährlich, halbjährlich oder jährlich bestellt werden?</p><ul><li>Kosten je Bestellung: ' + eur(Kb) + '</li><li>Einstandspreis: ' + eur(p) + ' je t</li><li>Lagerhaltungskostensatz: ' + q + ' %</li></ul><p class="wu-formel">Gegeben: m_opt = √(2 · B · Kf ÷ (p · q))</p>',
        steps: [
          { t: 'nums', p: 4, q: 'a) Berechnen Sie tabellarisch die Gesamtkosten (Bestellkosten + Lagerkosten) je Rhythmus.', f: T.map(function (r) { return [r.n + ' (' + r.k + '×)', r.g, '€']; }),
            ex: '<p>Bestellkosten = Anzahl × ' + eur(Kb) + '. Menge je Bestellung = ' + fmt(B) + ' t ÷ Anzahl. Ø Lagerbestand = Menge ÷ 2. Lagerkosten = Ø Lagerbestand × ' + fmt(p) + ' € × ' + q + ' %.</p>' +
              tbl(['Rhythmus', 'Bestellungen', 'Bestellkosten', 't je Bestellung', 'Ø Lager (t)', 'Lagerkosten', 'Gesamt'], T.map(function (r) { return [r.n, String(r.k), eur(r.bk), fmt(r.m), fmt(r.avg), eur(r.lk), '<b>' + eur(r.g) + '</b>']; })) },
          { t: 'mc', p: 1, q: 'Welcher Bestellrhythmus ist am günstigsten?', o: [best.n].concat(T.filter(function (r) { return r !== best; }).map(function (r) { return r.n; })),
            ex: '<p>Am günstigsten: <b>' + best.n + '</b> mit ' + eur(best.g) + ' Gesamtkosten. Viele Bestellungen kosten viel Bestellkosten, große Mengen viel Lagerkosten – das Optimum liegt dazwischen.</p>' },
          { t: 'num', p: 2, q: 'b) Berechnen Sie die optimale Bestellmenge mit der Formel (in t, auf 2 Nachkommastellen).', a: r2(mo), tol: 0.011, u: 't',
            ex: '<p>m_opt = √(2 · ' + fmt(B) + ' · ' + fmt(Kb) + ' ÷ (' + fmt(p) + ' · ' + fmt(q / 100) + ')) = √(' + fmt(2 * B * Kb) + ' ÷ ' + fmt(p * q / 100) + ') = √' + fmt(2 * B * Kb / (p * q / 100), 4) + ' = <b>' + fmt(mo, 2) + ' t</b>.' + (orig ? ' (Im Wrap-Up steht 2,73; genau gerechnet sind es 2,7386 → gerundet 2,74.)' : '') + '</p>' },
          { t: 'mc', p: 1, q: 'c) Warum kann die optimale Bestellmenge ' + (isGeb ? 'nicht genau so bestellt werden?' : 'hier trotzdem nur in Gebinden bestellt werden?'),
            o: ['Weil nur ganze Gebinde zu je ' + fmt(geb) + ' t verkauft werden', 'Weil die Lagerkosten dann negativ würden', 'Weil der Lieferant nur einmal im Jahr liefert', 'Weil der Jahresbedarf dann nicht gedeckt wäre'],
            ex: '<p>Granulat gibt es nur in <b>Gebinden zu ' + fmt(geb) + ' t</b>. ' + (isGeb ? fmt(mo, 2) + ' t ist kein Vielfaches davon; man muss auf ein ganzes Gebinde runden (und es sollte auch zu einer ganzzahligen Anzahl Bestellungen passen).' : 'Die Menge muss immer ein Vielfaches davon sein.') + '</p>' }
        ] };
    } },
    { id: 'organigramm', wu: 1, kap: 'o', top: ['orga', 'stellen'], t: 'Organigramm: Spanne und Tiefe', gen: function (orig) {
      var sp = orig ? 3 : pick([2, 3, 4]), tf = orig ? 2 : (sp === 4 ? 2 : pick([2, 3]));
      var n = 0, lv = 1; for (var t = 1; t <= tf; t++) { lv *= sp; n += lv; }
      var lvl = []; lv = 1; for (t = 1; t <= tf; t++) { lv *= sp; lvl.push(lv); }
      return { intro: '<p>Stellen Sie gedanklich ein Organigramm eines Unternehmens dar, das abgesehen von der Unternehmensleitung <b>' + n + ' weitere Mitarbeitende</b> beschäftigt, eine <b>Leitungsspanne von ' + sp + '</b> und eine <b>Leitungstiefe von ' + tf + '</b> hat.</p>',
        steps: [
          { t: 'nums', p: 2, q: 'Wie viele Stellen gibt es auf jeder Ebene unter der Leitung?', f: lvl.map(function (v, i) { return ['Ebene ' + (i + 1), v, 'Stellen']; }),
            ex: '<p>Die Leitung hat ' + sp + ' direkt unterstellte Stellen (Spanne ' + sp + '). Jede davon hat wieder ' + sp + ' usw. Ebenen: ' + lvl.join(' + ') + ' = ' + n + '.</p>' + orgSvg(sp, tf) },
          { t: 'mc', p: 1, q: 'Was bedeutet die Leitungstiefe von ' + tf + '?', o: ['Es gibt ' + tf + ' Hierarchieebenen unter der Leitung', 'Jede Führungskraft hat ' + tf + ' direkt Unterstellte', 'Es gibt ' + tf + ' Stabsstellen neben der Leitung', 'Jede Stelle hat ' + tf + ' Vorgesetzte'],
            ex: '<p><b>Leitungstiefe</b> = Anzahl der Hierarchieebenen. <b>Leitungsspanne</b> = Anzahl der direkt unterstellten Stellen. Viele Ebenen + kleine Spanne = steile Organisation, wenige Ebenen + große Spanne = flache Organisation.</p>' },
          { t: 'num', p: 1, q: 'Wie viele Mitarbeitende hätte das Unternehmen (ohne Leitung), wenn eine weitere Ebene mit derselben Spanne dazukäme?', a: n + lvl[lvl.length - 1] * sp, tol: 0, u: 'Mitarbeitende',
            ex: '<p>Die neue Ebene hat ' + lvl[lvl.length - 1] + ' × ' + sp + ' = ' + (lvl[lvl.length - 1] * sp) + ' Stellen → ' + n + ' + ' + (lvl[lvl.length - 1] * sp) + ' = <b>' + (n + lvl[lvl.length - 1] * sp) + '</b>.</p>' }
        ] };
    } }
  ];

  /* Organigramm als SVG (Leitung oben, Ebenen darunter) */
  function orgSvg(sp, tf) {
    var levels = [1], lv = 1; for (var t = 1; t <= tf; t++) { lv *= sp; levels.push(lv); }
    var Wd = Math.max(320, levels[levels.length - 1] * 26), H = levels.length * 56, out = '';
    var pos = levels.map(function (n, li) { var arr = []; for (var i = 0; i < n; i++) arr.push({ x: (i + 0.5) * Wd / n, y: 18 + li * 56 }); return arr; });
    for (var li = 1; li < pos.length; li++) pos[li].forEach(function (p, i) { var par = pos[li - 1][Math.floor(i / sp)]; out += '<path d="M' + par.x + ' ' + (par.y + 10) + 'V' + (par.y + 28) + 'H' + p.x + 'V' + (p.y - 10) + '" />'; });
    var bw = Math.min(40, Wd / levels[levels.length - 1] - 4);
    pos.forEach(function (row, li) { row.forEach(function (p) { out += '<rect x="' + (p.x - (li ? bw : 34) / 2) + '" y="' + (p.y - 10) + '" width="' + (li ? bw : 34) + '" height="20" rx="4" class="' + (li ? 'o-s' : 'o-l') + '"/>'; }); });
    return '<svg class="wu-org" viewBox="0 0 ' + Wd + ' ' + (H + 4) + '" role="img" aria-label="Organigramm mit Spanne ' + sp + ' und Tiefe ' + tf + '">' + out + '</svg>';
  }

  W.CASES = CASES; W.CALC = CALC; W.tbl = tbl; W.fmt = fmt;
})();
