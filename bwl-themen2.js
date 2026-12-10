/* Rätsel-Rallye – BWL: Grundlagen-Erklärungen, Teil 3 (Unternehmensführung). Format wie bwl-themen.js */
(function () {
  'use strict';
  var D = window.RR._det, add = {
    theorien: { t: 'Theorien der Unternehmensführung', k: 'f', kw: ['Taylor', 'Scientific Management', 'Industrieökonomie', 'Structure-Conduct', 'Five Forces', 'Porter', 'Ressourcenorientiert', 'Resource-based', 'Penrose', 'Fähigkeit', 'Kompetenz', 'Rente', 'Opportunitätskosten des Ressourceneinsatzes', 'verhaltensorientiert'], x: `
Über die Jahrzehnte haben Forscher verschiedene Antworten darauf gegeben, **was ein Unternehmen erfolgreich macht**.

## Wissenschaftliche Betriebsführung (Taylorismus)
**Frederick W. Taylor**, „Scientific Management“ (1911). Effizienz durch **starke Arbeitsteilung und Hierarchie**, **Expertenwissen statt Erfahrungswissen** und Steuerung über **genaue Arbeitsanweisungen**. Grundlage für Henry Fords **Fließband**.

## Industrieökonomie
Der Erfolg hängt von der **Branche** ab, in der man ist (**Structure-Conduct-Performance**: Branchenstruktur → Verhalten → Erfolg). Annahme: Alle Firmen einer Branche haben **gleiche Ressourcen**, und Ressourcen sind **mobil** (kaufbar).

**Porters Five Forces** (1980) analysieren, wie attraktiv eine Branche ist: Rivalität unter den Wettbewerbern (Mitte), **neue Konkurrenten**, **Verhandlungsmacht der Lieferanten**, **Verhandlungsmacht der Kunden**, **Ersatzprodukte**.

## Ressourcenorientierter Ansatz (Resource-based View, Penrose)
Genau umgekehrt: Der Erfolg kommt von **innen**. Ein Unternehmen ist ein **Bündel von Ressourcen** (materiell wie Maschinen, immateriell wie Patente, Marke, Wissen). Weil Firmen **ungleiche** Ressourcen haben, entstehen Wettbewerbsvorteile (**Resources-Conduct-Performance**).

## Fähigkeiten, Kompetenzen, Rente
- **Fähigkeiten** = **anwendungsbezogenes, unternehmensspezifisches Wissen**, mit dem man aus Ressourcen Effizienzvorteile holt. Sie stecken in **Routinen**, sind **normativ verankert** (Werte), entwickeln sich **pfadabhängig** und passen sich an.
- **Kompetenzen** = Fähigkeiten, die **Probleme lösen und Ressourcen weiterentwickeln**.
- **Rente** = ein Ertrag, der **höher ist als die Opportunitätskosten** des Ressourceneinsatzes. **Opportunitätskosten** sind der entgangene Nutzen der besten anderen Verwendung. Beispiel: Deine Maschine bringt 50.000 € Gewinn, vermietet hätte sie 30.000 € gebracht → Rente 20.000 €.

## Verhaltensorientierter Ansatz
Gibt das **Rationalprinzip auf** und erklärt, wie Menschen **wirklich** entscheiden (Psychologie, Soziologie) – Kritik am Homo oeconomicus.` },

    nio: { t: 'Neue Institutionenökonomie und Transaktionskosten', k: 'f', kw: ['Institutionenökonomie', 'Transaktion', 'Verfügungsrecht', 'Property', 'Coase', 'opportunistisch', 'begrenzte Rationalität'], x: `
Die **Neue Institutionenökonomie** (Ronald Coase, Nobelpreis) fragt, wie Regeln und Verträge (Institutionen) die Wirtschaft beeinflussen. Sie geht von drei Annahmen aus: Menschen **maximieren ihren Nutzen**, sind nur **begrenzt rational** (wissen nicht alles) und verhalten sich mitunter **opportunistisch** (nutzen Lücken zum eigenen Vorteil).

Drei Teiltheorien: **Property-Rights-Theorie** (Verfügungsrechte), **Principal-Agent-Theorie** und **Transaktionskostentheorie**.

## Transaktion und Transaktionskosten
Eine **Transaktion** ist die **Übertragung von Verfügungsrechten** im Leistungsaustausch – einfach gesagt: Wenn etwas den Besitzer wechselt (Kauf, Miete, Lizenz).

**Transaktionskosten** sind **alle Kosten, die bei dieser Übertragung auf Märkten entstehen** – nicht der Preis selbst, sondern alles drumherum:
- **Anbahnung**: Anbieter suchen, recherchieren, reisen, beraten lassen
- **Vereinbarung**: verhandeln, Verträge prüfen (Rechtsabteilung)
- **Abwicklung**: den Ablauf steuern
- **Kontrolle**: Qualität und Termine prüfen
- **Anpassung**: nachträgliche Änderungen

Beispiel Gebrauchtwagenkauf: Inserate durchsuchen, zur Besichtigung fahren, verhandeln, Kaufvertrag aufsetzen, Auto prüfen lassen – all das sind Transaktionskosten.

Sind die Transaktionskosten am Markt hoch, lohnt es sich oft, etwas **selbst im Unternehmen** zu machen statt einzukaufen.` },

    system: { t: 'Systemtheorie: Steuerung, Regelung, Lenkung', k: 'f', kw: ['System', 'Steuerung', 'Regelung', 'Lenkung', 'Regelkreis', 'Rückkopplung', 'Feedback', 'Störgröße', 'Stellgröße', 'Hans Ulrich', 'Kybernetik'], x: `
Der **systemorientierte Ansatz** (Hans Ulrich, St. Gallen) betrachtet Unternehmen als **Systeme**. Ziel: **Komplexität beherrschen**.

Ein **System** besteht aus **Elementen, die miteinander in Beziehung stehen und einen gemeinsamen Zweck verfolgen**. Begriffe dazu: Systemelement, Subsystem (Teilsystem), Systemgrenze, Beziehung, Umweltelement, Außenverbindung. Beispiel: Ein Unternehmen ist ein System, die Abteilungen sind Subsysteme, Kunden sind Umweltelemente.

## Steuerung – vorausschauend
Die Steuerung erfasst **Störgrößen schon vorab** und wirkt über **Stellgrößen** korrigierend ein, **bevor** das Ergebnis entsteht. Beispiel: Die Heizung schaltet sich höher, weil der Außenfühler Kälte meldet – noch bevor es im Raum kalt wird.

## Regelung – rückblickend (Feedback)
Hier wird der **Output überwacht**. Die Information kommt erst **nach** dem Durchlauf (**Rückkopplung / Feedback**). Ein **Regler** vergleicht Ergebnis und Ziel und greift bei Abweichung ein. Beispiel: Das Thermostat misst die Raumtemperatur (21 °C gewollt, 19 °C gemessen) und dreht die Heizung auf.

## Lenkung – beides zusammen
**Lenkung = Steuerung + Regelung**: Störungen werden **vorab berücksichtigt** und zusätzlich wird das **Ergebnis kontrolliert**.

Merkhilfe: **Steuerung schaut nach vorn, Regelung schaut zurück, Lenkung macht beides.**` },

    ufbegriff: { t: 'Was ist Unternehmensführung?', k: 'f', kw: ['Unternehmensführung', 'Management', 'Leadership', 'normativ', 'strategisch', 'operativ', 'Führungskreislauf', 'Legitimität', 'Effektivität', 'Effizienz', 'Ansoff', 'Hahn', 'Erfolgspotenzial', 'Mission'], x: `
**Unternehmensführung** umfasst alle Aufgaben, mit denen ein Unternehmen **zielorientiert gestaltet, gelenkt und entwickelt** wird. Bekannte Definitionen: Hahn – **Prozess der Willensbildung und -durchsetzung** unter Übernahme von Verantwortung; Wild – Verarbeitung von **Informationen** zur Steuerung.

## Management + Leadership
- **Management** (to manage = handhaben): Probleme lösen, Maßnahmen umsetzen; Schwerpunkt **Planung, Kontrolle, Organisation**
- **Leadership**: **Visionen und Strategien**, Richtung geben, Menschen begeistern; Schwerpunkt **Personalführung**

## Die drei Ebenen (Pyramide von oben nach unten)
- **normativ** (ganz oben): legt die **Identität** fest – Werte, Ziele, Normen, zusammengefasst in einer **Mission**. Sichert die Lebens- und Entwicklungsfähigkeit. Aufgabe: **Legitimität** („Dürfen und wollen wir das?“). Zeithorizont: dauerhaft.
- **strategisch**: **neue Erfolgspotenziale erschließen** und bestehende entwickeln. Aufgabe: **Effektivität** („Tun wir die richtigen Dinge?“). Langfristig.
- **operativ** (unten): Planung, Steuerung und Kontrolle der **laufenden Aktivitäten**, bestehende Erfolgspotenziale **effizient nutzen**. Aufgabe: **Effizienz** („Tun wir die Dinge richtig?“). Kurzfristig, klar strukturiert.

Ein **Erfolgspotenzial** ist eine Voraussetzung für künftigen Erfolg, z. B. eine starke Marke, ein Patent oder ein neuer Markt.

Effektiv = das Richtige tun. Effizient = es mit wenig Aufwand tun.

## Führungskreislauf
Planung → Steuerung → Umsetzung → Kontrolle → wieder Planung. Planung, Steuerung und Kontrolle sind das **Führungssystem**, die Umsetzung das **Ausführungssystem**.

Die Eigentümer (Eigenkapitalgeber) können Führung an **Manager delegieren** (Gewaltenteilung); Arbeitnehmer haben gesetzliche Mitwirkungsrechte.` },

    ziele: { t: 'Unternehmensziele', k: 'f', kw: ['Unternehmensziel', 'SMART', 'Sachziel', 'Formalziel', 'komplementär', 'konkurrierend', 'indifferent', 'Zielhierarchie', 'Oberziel', 'Zielsystem'], x: `
**Unternehmensziele** sind **Vorstellungen über einen zukünftigen Zustand**, den man durch Handeln erreichen will. Sie lenken das Verhalten im Unternehmen und sind der **Maßstab**, an dem Erfolg gemessen wird.

## SMART – so formuliert man gute Ziele
- **S**pecific: eindeutig – Was genau?
- **M**easurable: messbar – Woran sehen wir es?
- **A**ctivating/anspruchsvoll: erstrebenswert
- **R**easonable/realistisch: erreichbar
- **T**ime-bound: mit Termin – Bis wann?
Schlecht: „Wir wollen mehr verkaufen.“ SMART: „Wir steigern den Umsatz in Baden-Württemberg bis 31.12. um 5 %.“

## Sachziele und Formalziele
- **Sachziele**: **Was** wird produziert? Art, Menge, Qualität, Ort, Zeit (z. B. 10.000 E-Bikes im Jahr)
- **Formalziele**: **Nach welchen Regeln / mit welchem Erfolg?** Umsatz, Kosten, Gewinn, Rentabilität, Liquidität

## Wie Ziele zueinander stehen
- **komplementär**: Sie fördern sich gegenseitig (weniger Ausschuss → geringere Kosten)
- **konkurrierend**: Sie behindern sich (bessere Qualität ↔ niedrigere Kosten)
- **indifferent**: Sie berühren sich nicht (in der Praxis selten)

## Zielhierarchie
Oberziel (langfristige Gewinnmaximierung, Gesamtunternehmen) → Zwischenziel (Kostenminimierung, Produktionsleitung) → Unterziel (Abfallminimierung, Lager).

## Anforderungen an ein Zielsystem
Motivation, Realitätsbezug, **Widerspruchsfreiheit**, Verständlichkeit (je tiefer die Ebene, desto konkreter), Kontrollierbarkeit.

Neben **ökonomischen** Zielen (Gewinn) gibt es **soziale** (faire Löhne, sichere Arbeitsplätze) und **ökologische** Ziele (Ressourcen schonen) – der Weg vom Shareholder- zum Stakeholder-Value.` },

    vision: { t: 'Unternehmensvision', k: 'f', kw: ['Vision'], x: `
Eine **Vision** ist ein **konkretes Zukunftsbild**, das **nah genug** ist, um **realisierbar** zu wirken, aber **fern genug**, um **Begeisterung** für eine bessere Wirklichkeit zu wecken.

## Anforderungen
- **richtungsweisend**: zeigt, wohin es geht, und ist verbindlich
- **anspornend**: fordert heraus, begeistert
- **plausibel**: realistisch und glaubwürdig
- **prägnant**: kurz, verständlich, leicht weiterzusagen

Leitfragen: Wo und wofür wollen wir stehen? Wie machen wir die Welt besser? Was wollen wir erreicht haben?

## Beispiel Microsoft (1980er, Bill Gates)
„**A computer on every desk and in every home**“ – damals kaum vorstellbar, aber nicht unmöglich. Die Vision sagt nicht, **wie** man es schafft, sondern **wohin**. Der Weg dahin waren günstige PCs und ein einfaches Betriebssystem: Windows.

Unterschied zur **Mission** (normative Ebene): Die Mission beschreibt, **wer wir sind und wofür wir stehen**; die Vision, **wo wir hinwollen**.` },

    planung: { t: 'Planung', k: 'f', kw: ['Planung', 'strategische Planung', 'taktisch', 'Strategie', 'Top-down', 'Bottom-up', 'retrograd', 'progressiv', 'Gegenstrom', 'Planungsgegenstand', 'Planungssubjekt'], x: `
**Planung** ist die **gedankliche Vorwegnahme zukünftigen Handelns**: Man wägt verschiedene Möglichkeiten ab und entscheidet sich für den günstigsten Weg – **bevor** man handelt.

Elemente: **Planungsgegenstand** (worum geht es, z. B. Zahl der Ausbildungsplätze), **Planungssubjekt** (wer plant/entscheidet), **Planungsdaten** (feste Rahmendaten, z. B. Größe der Lehrwerkstatt), **Planungszeitraum**.

## Drei Planungsebenen
- **strategisch**: **mehr als 5 Jahre**, extrem unsicher, grob und eher qualitativ (in Worten), Unternehmensleitung. Ziel: **Erfolgspotenziale** sichern und neue erschließen, Risiken verringern.
- **taktisch**: **2–5 Jahre**, quantitativ (in Zahlen) aber grob, mittlere Führungsebene. Gestaltet langfristige Kapazitäten (Stammpersonal, Maschinen).
- **operativ**: **höchstens 1 Jahr**, wenig unsicher, fein und genau, untere Führungsebene. Die Kapazität ist gegeben (Bestellmengen, Maschinenbelegung).

Eine **Strategie** ist ein **geplantes Bündel an Maßnahmen**, um sich **im Wettbewerb zu positionieren** und die nötigen Ressourcen aufzubauen – damit entstehen Wettbewerbsvorteile und Erfolgspotenziale.

## Teilpläne abstimmen
- **retrograd (Top-down)**: von oben nach unten – Leitung gibt vor, Abteilungen setzen um
- **progressiv (Bottom-up)**: von unten nach oben – Abteilungen planen, Leitung fasst zusammen
- **Gegenstromverfahren**: zuerst **Rahmen top-down**, dann **Detailpläne bottom-up** – verbindet die Vorteile beider` },

    swot: { t: 'SWOT, Produktlebenszyklus, BCG-Matrix, Diffusion', k: 'f', kw: ['SWOT', 'Offensivstrategie', 'Präventionsstrategie', 'Entwicklungsstrategie', 'Defensivstrategie', 'Produktlebenszyklus', 'BCG', 'Cash Cow', 'Question Mark', 'Star', 'Poor Dog', 'Early Adopter', 'Laggard', 'Innovators', 'Diffusion'], x: `
## SWOT-Analyse
Kombiniert die **interne** Sicht (**S**trengths = Stärken, **W**eaknesses = Schwächen) mit der **externen** Sicht (**O**pportunities = Chancen, **T**hreats = Risiken):
- **S-O „forcieren“** (Offensivstrategie): Stärken nutzen, um Chancen zu ergreifen
- **S-T „absichern“** (Präventionsstrategie): Stärken nutzen, um Risiken abzuwehren
- **W-O „besser werden“** (Entwicklungsstrategie): Schwächen abbauen, um Chancen zu nutzen
- **W-T „vorsichtig auswählen“** (Defensivstrategie): Schwäche trifft Risiko – Schaden begrenzen

## Produktlebenszyklus
Entwicklung → Einführung (ab dem **Break-Even** wird Gewinn gemacht) → Wachstum → Reife (**Umsatzmaximum**) → Sättigung → Rückgang. Der **Gewinn** erreicht sein Maximum **vor** dem Umsatz.

## BCG-Matrix (Marktwachstum × relativer Marktanteil)
- **Question Marks**: hohes Wachstum, **niedriger** Marktanteil – neue Produkte, Zukunft ungewiss
- **Stars**: hohes Wachstum, **hoher** Marktanteil – brauchen viel Geld, um vorne zu bleiben
- **Cash Cows**: **niedriges** Wachstum, hoher Marktanteil – bringen viel Geld, brauchen wenig Investitionen („Melkkühe“)
- **Poor Dogs**: niedriges Wachstum, niedriger Marktanteil – Kandidaten zum Aussortieren

## Diffusion von Innovationen (Rogers)
Wer kauft ein neues Produkt wann? **Innovators 2,5 %** → **Early Adopters 13,5 %** → **Early Majority 34 %** → **Late Majority 34 %** → **Laggards (Nachzügler) 16 %**. Als Glockenkurve gezeichnet; addiert man auf, entsteht eine S-Kurve.` }
  };
  for (var k in add) D.T[k] = add[k];
})();
