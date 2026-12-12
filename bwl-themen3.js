/* Rätsel-Rallye – BWL: Grundlagen-Erklärungen, Entscheiden, Kontrolle, Führung, Organisation, Personal, Produktion */
(function () {
  'use strict';
  var D = window.RR._det, add = {
    entscheidung: { t: 'Betriebliches Entscheiden: Sicherheit, Risiko, Ungewissheit', k: 'e', kw: ['Entscheidungsprozess', 'Sicherheit', 'Ungewissheit', 'Risiko', 'Wahrscheinlichkeit', 'Aktionsraum', 'Zustandsraum', 'Ergebnismatrix', 'Ergebnisraum', 'dominiert', 'ineffizient', 'Unterlassung', 'Risikoneigung', 'risikoscheu', 'risikofreudig', 'risikoneutral', 'Entscheidungsregel'], x: `
Im **Entscheidungsprozess** werden drei Dinge analysiert und aufeinander abgestimmt: die **Ziele**, die **Handlungsalternativen** (was kann ich tun?) und die **Umweltbedingungen** (was kann passieren, ohne dass ich es beeinflusse?).

## Wie viel weiß ich? Drei Informationsstände
- **Sicherheit**: Ich weiß genau, was passiert.
- **Risiko**: Ich weiß nicht, was passiert, **kenne aber die Wahrscheinlichkeiten** (z. B. 30 % Regen) – objektiv (Statistik, Sterbetafeln) oder subjektiv (Experte schätzt).
- **Ungewissheit**: Ich kenne **nicht einmal die Wahrscheinlichkeiten**.

## Die Ergebnismatrix
- **Aktionsraum**: meine Alternativen A1, A2, A3 … (ich kann nur eine wählen) → **Zeilen**
- **Zustandsraum**: mögliche Umweltzustände U1, U2 … (z. B. Konjunktur gut/mittel/schlecht) → **Spalten**
- **Ergebnisraum**: in jeder Zelle steht das Ergebnis e, wenn ich Ai wähle und Uj eintritt

Eine Alternative ist **ineffizient**, wenn sie von einer anderen **dominiert** wird – also in **keinem** Zustand besser ist. Beispiel: die **Unterlassungsalternative** „nichts tun“ mit 0 in jedem Zustand, wenn alle anderen überall mehr bringen.

## Risikoneigung
Die **subjektive Bereitschaft**, unsichere Ergebnisse in Kauf zu nehmen. Beispiel: A1 bringt sicher 100 €. A2 bringt mit 40 % −200 € und mit 60 % +300 € – im Durchschnitt auch 100 €.
- **risikoscheu** → A1 (Verlust vermeiden)
- **risikofreudig** → A2 (Chance auf 300 €)
- **risikoneutral** → egal (indifferent), gleicher Durchschnitt

**Entscheidungsregeln** geben Handlungsanweisungen, die zur jeweiligen Risikoneigung passen.` },

    ungewiss: { t: 'Entscheidungsregeln bei Ungewissheit (muss man können!)', k: 'e', kw: ['Laplace', 'Minimax', 'Maximax', 'Hurwicz', 'Optimismusparameter', 'Zeilenminimum', 'Zeilenmaximum', 'Pessimis', 'Optimis', 'λ', 'Wald'], x: `
Bei **Ungewissheit** kennt man die Wahrscheinlichkeiten der Umweltzustände nicht. Laut Dozent **„muss man können!!“**. Wir nehmen die Matrix aus der Vorlesung:

- A1: 180 · 60 · 210
- A2: 100 · 110 · 180
- A3: 80 · 100 · 240

## Laplace-Regel – „alles gleich wahrscheinlich“
Weil man nichts weiß, nimmt man an, dass **jeder Zustand gleich wahrscheinlich** ist. Man bildet für jede Zeile den **Durchschnitt** (Zeilensumme ÷ Anzahl Zustände) und wählt den **höchsten**.
A1: (180 + 60 + 210) ÷ 3 = 150 · A2: 130 · A3: 140 → **A1**.

## Minimax-Regel – der Pessimist
Man rechnet mit dem **schlimmsten Fall**: Je Zeile das **Minimum** suchen, dann davon das **größte** wählen („das Beste vom Schlechtesten“).
Minima: A1 60 · A2 100 · A3 80 → **A2**.

## Maximax-Regel – der Optimist
Man rechnet mit dem **besten Fall**: Je Zeile das **Maximum**, davon das **größte**.
Maxima: A1 210 · A2 180 · A3 240 → **A3**.

## Hurwicz-Regel – der Mittelweg
Mischt Pessimismus und Optimismus mit dem **Optimismusparameter λ** (Lambda, zwischen 0 und 1):
**Hu = Zeilenminimum · (1 − λ) + Zeilenmaximum · λ**
Das **Maximum** wird mit **λ** gewichtet, das **Minimum** mit **(1 − λ)**. Höchster Wert gewinnt.
Mit λ = 0,2: A1 = 60 · 0,8 + 210 · 0,2 = 48 + 42 = 90 · A2 = 100 · 0,8 + 180 · 0,2 = 80 + 36 = **116** · A3 = 64 + 48 = 112 → **A2**.

- **λ = 0** → nur das Minimum zählt → wie **Minimax** (sehr vorsichtig)
- **λ = 1** → nur das Maximum zählt → wie **Maximax** (sehr optimistisch)

## Typische Fehler
- Bei Minimax das **kleinste** Minimum wählen – falsch, man nimmt das **größte**.
- Bei Hurwicz λ und (1 − λ) vertauschen.
- Bei Laplace durch die Zahl der **Alternativen** statt der **Zustände** teilen.` },

    risikoregeln: { t: 'Regeln unter Risiko (kommt nicht dran)', k: 'e', kw: ['μ-Prinzip', 'Bayes', 'Bernoulli', '(μ,σ)', 'Erwartungswert', 'Standardabweichung'], x: `
Laut Dozent **„kommt nicht dran“** – hier nur, damit du die Begriffe einordnen kannst. Unter **Risiko** sind die **Wahrscheinlichkeiten bekannt**.

- **μ-Prinzip (Bayes-Regel)**: Man berechnet den **Erwartungswert** μ (jedes Ergebnis × seine Wahrscheinlichkeit, alles addiert) und wählt den höchsten. Für risikoneutrale Entscheider.
- **(μ,σ)-Prinzip**: Berücksichtigt zusätzlich die **Streuung** σ (wie stark die Ergebnisse schwanken): P = μ + q · σ. Ist q negativ, wird Risiko bestraft (risikoscheu).
- **Bernoulli-Prinzip**: Ergebnisse werden zuerst in **Nutzen** umgerechnet, dann wird der Erwartungswert des Nutzens gebildet.

Wichtig für die Klausur ist nur der Unterschied: **Risiko = Wahrscheinlichkeiten bekannt**, **Ungewissheit = unbekannt** – und dass Laplace, Minimax, Maximax und Hurwicz zur **Ungewissheit** gehören.` },

    spiel: { t: 'Spieltheorie und Nash-Gleichgewicht', k: 'e', kw: ['Spieltheorie', 'Nash', 'Gegenspieler', 'nicht-kooperativ', 'beste Antwort'], x: `
Auf der Folie zur Spieltheorie hat der Dozent **„Klausur!?“** notiert – also gut lernen.

Die **Spieltheorie** untersucht Entscheidungen, bei denen es einen **bewusst handelnden Gegenspieler** gibt, der auf meine Entscheidung **reagiert**. Ein **Spiel** ist jede Situation, in der die Spieler die erwarteten Reaktionen der anderen einbeziehen. Beispiel: Senke ich den Preis, senkt mein Konkurrent vielleicht auch – dann verdienen beide weniger.

## Nash-Gleichgewicht
Benannt nach **John Forbes Nash** (Film „A Beautiful Mind“). Eine Kombination von Strategien in **nicht-kooperativen Spielen** (die Spieler sprechen sich nicht verbindlich ab), bei der **kein Spieler einseitig abweichen möchte**. Jede Strategie ist die **beste Antwort** auf die Strategie des anderen.

Beispiel: Zwei Tankstellen an einer Kreuzung. Beide verlangen 1,80 €. Senkt eine allein den Preis, zieht die andere sofort nach, und beide verdienen weniger; erhöht eine allein, verliert sie alle Kunden. Also bleibt jede bei 1,80 € – keiner hat einen Anreiz, allein etwas zu ändern. Das ist ein Nash-Gleichgewicht.` },

    kontrolle: { t: 'Unternehmenskontrolle', k: 'e', kw: ['Kontrolle', 'Prüfer', 'Kontrolleur', 'Abweichungsanalyse', 'Realisationskontrolle', 'Prämissenkontrolle', 'Zielkontrolle', 'Fortschrittskontrolle', 'Zeitreihenvergleich', 'Disziplinierung', 'Soll-Ist'], x: `
**Kontrolle** ist Teil des **Regelkreises**: Ziel setzen → planen und entscheiden → ausführen → **geplantes mit tatsächlichem Ergebnis vergleichen** → **Abweichungsanalyse** → Rückkopplung in die nächste Planung.

Ursachen für Abweichungen: **Unsicherheit** (die Planung lag daneben) oder **Unzulänglichkeit** (die Ausführung war schlecht).

## Prüfer und Kontrolleure
- **Prüfer** haben **keine Verbindung** zu dem, was sie prüfen (z. B. externer Wirtschaftsprüfer).
- **Kontrolleure** sind am Ergebnis **beteiligt** (z. B. der Abteilungsleiter kontrolliert die eigene Abteilung).

## Wozu kontrollieren? Fünf Funktionen
- **Dokumentation**: später nachvollziehbar (Steuerprüfung)
- **Disziplinierung**: Schon das **Wissen** um Kontrolle sorgt für korrektes Verhalten (Kameras gegen Ladendiebstahl)
- **Entscheidungsgrundlage**: Abweichungen zeigen, wo man gegensteuern muss
- **Erfahrung sammeln**: z. B. Nachkalkulation mit echten Zahlen
- **Entlohnung**: gute Leistung belohnen, schlechte sanktionieren

## Kontrollarten – was wird womit verglichen?
- **Soll ↔ Ist** = **Realisationskontrolle** (Haben wir das Ziel erreicht?)
- **Ist ↔ Ist** = **Betriebs- oder Zeitreihenvergleich** (dieses Jahr vs. letztes Jahr, wir vs. Konkurrenz)
- **Wird ↔ Ist** = **Prämissenkontrolle** (Stimmen unsere Annahmen noch?)
- **Soll ↔ Soll** = **Zielkontrolle** (Passen die Ziele zueinander?)
- **Soll ↔ Wird** = **Fortschrittskontrolle** (Schaffen wir das Ziel voraussichtlich?)
„Wird“ heißt: die aktuelle Prognose, was voraussichtlich herauskommt.` },

    mafuehrung: { t: 'Mitarbeiterführung', k: 'e', kw: ['Mitarbeiterführung', 'Führungsstil', 'direkte Führung', 'indirekte Führung', 'Coaching', 'fördern und fordern'], x: `
**Mitarbeiterführung (Leadership)** ist die **Steuerung und Einflussnahme auf das Verhalten von Angestellten**. Vorgesetzte verfolgen ein übergeordnetes Unternehmensziel und **fördern und fordern** ihre Mitarbeiter, damit diese die Ziele erreichen. Auch die **Erfolgskontrolle** gehört dazu.

## Direkt und indirekt
- **direkte Führung**: persönlich und situativ – motivieren, loben, kritisieren, Feedback geben, fördern
- **indirekte Führung**: über Rahmenbedingungen – Beurteilungs- und Beförderungsrichtlinien, gewünschte Führungsstile; meist von der Geschäftsleitung festgelegt

## Merkmale guter Führung
- **Zielsetzung**: klare, realistische Ziele motivieren
- **Delegation**: Verantwortung abgeben → Mitarbeiter können sich entfalten
- **Kommunikation**: offen und transparent → Vertrauen
- **Feedback**: regelmäßig und konstruktiv
- **Coaching**: individuelle Entwicklung, bindet gute Leute

## Führungsstil
Ein **Führungsstil** ist das **typische Verhaltensmuster eines Vorgesetzten gegenüber seinen weisungsgebundenen Mitarbeitern** – also die Art, wie jemand regelmäßig führt (eher bestimmend oder eher beteiligend).` },

    /* ================= Teil 4 – Organisation & Personal ================= */
    orga: { t: 'Organisation und Aufbauorganisation', k: 'o', kw: ['Organisation', 'Aufbauorganisation', 'Stelle', 'Instanz', 'Leitungsspanne', 'Leitungstiefe', 'verrichtungsorientiert', 'objektorientiert', 'funktionale Organisation', 'divisional', 'Entlastungsfunktion', 'Rationalisierungsfunktion'], x: `
**Organisation** ist das Bemühen der Unternehmensleitung, die betriebliche **Leistungserstellung und -verwertung so zu strukturieren**, dass auf der Ausführungsebene möglichst **wenig Effizienz verloren** geht.

- **Organisation als Tätigkeit**: Regeln schaffen („wir organisieren“)
- **Organisation als Zustand**: die bestehende Ordnung. Die **Aufbauorganisation** ist die hierarchische Ordnung, die dauerhaft regelt, **wer welche Rechte und Pflichten** hat.

Vorteile einer Aufbauorganisation: **Entlastung** der Leitung, **Rationalisierung** durch Arbeitsteilung, **Kostenminimierung**. Nachteile: Bürokratie (**Erfolgseinbußen**), wenig Spielraum (**Motivationseinbußen**).

## Wie man Aufgaben aufteilt
- **verrichtungsorientiert** (nach Tätigkeit) → **funktionale Organisation**: Einkauf, Produktion, Marketing
- **objektorientiert** (nach Produkt/Kunde/Region) → **divisionale oder Spartenorganisation**: Sparte Pkw, Sparte Lkw

## Stelle
Eine **Stelle** ist der **Aufgabenbereich einer Person**, der **unabhängig davon existiert, wer ihn gerade besetzt**. Die Stelle „Buchhalter/in“ bleibt bestehen, auch wenn Frau Meier kündigt.
- **Instanzen** (leitende Stellen) dürfen Weisungen geben.
- **Ausführende Stellen** (unterste Ebene) haben kein Weisungsrecht.

## Leitungsspanne und Leitungstiefe
- **Leitungsspanne** = Anzahl der **direkt unterstellten** Stellen
- **Leitungstiefe** = Anzahl der **Hierarchieebenen**
Bei 30 Mitarbeitern: **flach** = 1 Chef mit Spanne 30, Tiefe 1; **steil** = Spanne 2, Tiefe 4.` },

    stellen: { t: 'Linien-, Stab- und Zentralstellen, Delegation', k: 'o', kw: ['Linienstelle', 'Stabstelle', 'Zentralstelle', 'Instanzenweg', 'Delegation', 'weisungsgebunden', 'weisungsberechtigt'], x: `
## Linienstellen
Sie liegen im **Instanzenweg** (der „Dienstweg“ von oben nach unten). Nach **oben** sind sie **weisungsgebunden** (müssen Anweisungen befolgen), nach **unten weisungsberechtigt** (dürfen Anweisungen geben). Beispiel: Abteilungsleiter Produktion.

## Stabstellen
Sie **bereiten Führungsentscheidungen vor** und entlasten die Leitung, haben aber **keine Weisungsbefugnis**. Sie beraten nur. Beispiele: strategische Planung, Arbeitsvorbereitung, Marktforschung, Assistenz der Geschäftsführung.

## Zentralstellen
Sie **bündeln (zentralisieren) Aufgaben**, die sonst in vielen Bereichen doppelt anfallen würden – das **senkt Kosten**. Beispiele: Rechnungswesen, IT, Personalabteilung. Statt in jeder Sparte eine eigene Lohnbuchhaltung gibt es eine zentrale.

## Delegation
Delegation heißt: **Aufgaben, Entscheidungsbefugnisse und Verantwortung** werden **nach unten** übertragen. So **entlastet** sich die Leitung von **taktischen und operativen Aufgaben** und kann sich auf Strategie konzentrieren. Ebenen: strategisch (Unternehmensleitung) → taktisch (Bereichsleitung) → operativ (Abteilungen) → Ausführung.` },

    leitsys: { t: 'Leitungssysteme: Einlinien, Mehrlinien, Sparten, Matrix', k: 'o', kw: ['Einlinien', 'Mehrlinien', 'Stablinien', 'Spartenorganisation', 'Matrix', 'Fadenkreuz'], x: `
Ein **Leitungssystem** legt fest, **wer wem Anweisungen geben darf**.

- **Einliniensystem**: Jede Stelle hat **genau einen** Vorgesetzten. + klar, wer bestimmt (**Transparenz**). − **lange Kommunikationswege** (alles über den Dienstweg).
- **Mehrliniensystem**: Eine Stelle hat **mehrere** Vorgesetzte (je nach Fachgebiet). + kurze Wege, Spezialwissen. − **Kompetenzüberschneidungen** (wer hat recht, wenn zwei Chefs widersprechen?).
- **Stablinienorganisation**: Einliniensystem **plus beratende Stäbe** und **Zentralstellen**.
- **Spartenorganisation** (divisional): Gliederung nach **Produktgruppen, Absatzgebieten oder Kundengruppen**; jede Sparte hat ihre eigenen Funktionen (eigener Einkauf, eigene Produktion …).
- **Matrixorganisation**: eine **Sonderform des Mehrliniensystems**. Jede Stelle sitzt im **Fadenkreuz** zweier Leitungen: der **Spartenleitung** (z. B. Produkt A) und der **Funktionsleitung** (z. B. Marketing). Eine Marketingfrau für Produkt A hat also zwei Chefs.` },

    mby: { t: 'Managementtechniken: Management by …', k: 'o', kw: ['Management by', 'Exception', 'by Delegation', 'by Objectives', 'by System', 'Harzburger', 'Zielvereinbarung', 'Abteilungsegoismus'], x: `
## Management by Exception (Führung nach dem Ausnahmeprinzip)
Mitarbeiter erledigen **Normalfälle selbst**; die Führung greift **nur in Ausnahmefällen** ein (negative Abweichung, kritische Lage). + Entlastung von Routine. − **keine Eigeninitiative** gefördert, **vergangenheitsorientiert** (man reagiert erst im Nachhinein).

## Management by Delegation
Die Führung **überträgt Aufgaben samt Kompetenz und Verantwortung** und beschränkt sich auf die **Erfolgskontrolle** (**Harzburger Modell**: „Führung im Mitarbeiterverhältnis“). Mitarbeiter werden **Entscheidungsträger** statt Befehlsempfänger. − Was ist „Chefsache“? Keine Zielorientierung; die Führung schiebt oft nur lästige Routine ab.

## Management by Objectives (Führung durch Zielvereinbarung)
Führung und Mitarbeiter **vereinbaren gemeinsam konkrete Ziele**; **wie** der Mitarbeiter sie erreicht, entscheidet er **frei**. + motiviert. − Teilziele müssen zusammenpassen, sonst **Abteilungsegoismus** (jede Abteilung optimiert nur sich). Organisationstheoretisch schlüssig (**Profitcenter-Prinzip**), praktisch schwer.

## Management by System
Führung über ein **computergestütztes Planungs-, Kontroll- und Informationssystem** nach Regeln der **Kybernetik** (Regelkreise). Ziel: **Gesamtoptimum**. − Nur Routine ist automatisierbar, menschliches Urteil bleibt unverzichtbar.` },

    personal: { t: 'Personalwirtschaft: Grundlagen', k: 'o', kw: ['Personalwirtschaft', 'Personalmanagement', 'Personalwesen', 'Humankapital', 'Fachkräftemangel', 'Tarifvertrag', 'Arbeitsvertrag', 'Sozialgesetzbuch', 'Personalertrag'], x: `
**Personalwirtschaft (Personalmanagement)** umfasst **alle auf die Mitarbeiter bezogenen Gestaltungsmöglichkeiten**, um die Unternehmensziele zu erreichen.

Zwei Blickwinkel: **verhaltenswissenschaftlich** (Interessen und Verhalten der Mitarbeiter) → „Personal**wesen**“; **ökonomisch** (Personal als Leistungs- und Kostenfaktor) → „Personal**wirtschaft**“.

## Der Handlungsrahmen ist eingeengt
1. **Vertragsfreiheit eingeschränkt**: Arbeit ist ein besonderer Produktionsfaktor (Menschen!), deshalb gibt es Gesetze (Mindestlohn, Kündigungsschutz, Arbeitszeit) und Tarifverträge.
2. **Fachkräftemangel**: weniger junge Leute, höhere Anforderungen → gute Leute anwerben und als **Stammpersonal binden**.
3. **Weniger Flexibilität**: Im Aufschwung findet man nicht schnell genug Leute, im Abschwung verhindert der Kündigungsschutz schnellen Abbau.

## Rechtlicher Rahmen
**Arbeitsvertrag** (Arbeit gegen Lohn), **Tarifverträge** (zwischen Gewerkschaft und Arbeitgeberverband), **Schutzgesetze** (Mindestlohn, Urlaub, Kündigungsschutz …) und das **Sozialgesetzbuch** (Arbeitgeberanteil zur Kranken-, Renten-, Pflege-, Arbeitslosen- und Unfallversicherung).

## Zielsystem
Oberziel Gewinnmaximierung → Gesamtziel **„Maximiere den Humankapitalwert!“** (Humankapital = Wissen und Können der Mitarbeiter) → Teilziele: **Personalengpass und -überhang vermeiden** (Personalplanung) und **Personalertrag steigern** (Personalführung, Anreize).

Ein Mitarbeiter kostet in der **Ausbildung** mehr, als er bringt, in der **regulären Beschäftigung** bringt er mehr, als er kostet, und im **Ruhestand** verursacht er nur noch Aufwand (z. B. Betriebsrente).` },

    pplanung: { t: 'Personalplanung', k: 'o', kw: ['Personalplanung', 'Personalbedarf', 'Personalbeschaffung', 'Personalabbau', 'Personaleinsatz', 'Personalentwicklung', 'Stammpersonal', 'interne Beschaffung', 'externe Beschaffung', 'Betriebsblindheit', 'Änderungskündigung', 'Aufhebungsvertrag', 'Leiharbeit', 'Umschulung', 'Fortbildung', 'Arbeitsteilung'], x: `
**Personalplanung** passt die **Personalkapazität** (wie viele Leute mit welchem Können) an den **kurz-, mittel- und langfristigen Bedarf** an.

## Fünf Teilplanungen
- **Personalbedarfsplanung**: Wie viele Beschäftigte mit welcher Qualifikation brauchen wir wann? (**Soll-Ist-Vergleich**)
- **Personalbeschaffungsplanung**: Wie schließen wir eine Lücke? (Soll > Ist)
- **Personalabbauplanung**: Wie bauen wir Überkapazität ab? (Soll < Ist)
- **Personaleinsatzplanung**: Wer arbeitet wann, wo, woran? – Aufgaben **sachlich, räumlich und zeitlich** verteilen über **Arbeitsteilung, Arbeitsplatzgestaltung, Arbeitszeitregelung**
- **Personalentwicklungsplanung**: Wie steigern wir die Qualifikation mittel- und langfristig?

## Beschaffung nach Dauer des Bedarfs
kurzfristig (Saison) → Überstunden, Aushilfen · mittelfristig (Konjunktur) → **Leiharbeit**, befristete Verträge · langfristig (Wachstum) → **unbefristete Verträge = Stammpersonal**

**Stammpersonal** = alle Mitarbeiter, die **auch bei einem mittelfristigen Bedarfsrückgang nicht betriebsbedingt gekündigt** werden sollen – der feste Kern.

## Intern oder extern?
- **intern** (eigene Leute versetzen/befördern): günstig, schnell, kaum Einarbeitung, Fähigkeiten bekannt – aber Gefahr der **Betriebsblindheit**
- **extern** (Stellenanzeige, Agentur): teuer, langsam, viel Einarbeitung – aber **neue Ideen**; Risiko Fehlgriff

## Personalabbau – vom sanften zum harten Mittel
1. ohne Vertragsänderung: Überstunden abbauen, Einstellungsstopp, natürliche Fluktuation
2. mit Änderung: Versetzung, Kurzarbeit
3. Kündigung: **Änderungskündigung** (weiter, aber zu neuen Bedingungen), **Aufhebungsvertrag** (einvernehmlich), **betriebsbedingte Kündigung** – erst, wenn sanftere Mittel ausgeschöpft sind

## Arbeitsteilung
+ Spezialisierung, schnelle Einarbeitung · − **Monotonie**, einseitige Belastung, Mitarbeiter fühlt sich als **Werkzeug**

## Personalentwicklung
**Ausbildung** (berufsvorbereitend) · **Fortbildung** (berufsbegleitend) · **Umschulung** (berufswechselnd) · **Karriereplanung** (aufstiegsvorbereitend)` },

    motivation: { t: 'Motivation und Bedürfnisse', k: 'o', kw: ['Motivation', 'Maslow', 'Bedürfnispyramide', 'Selbstverwirklichung', 'monetär', 'nicht-monetär', 'Generation Z', 'Arbeitszufriedenheit'], x: `
**Motivationsinstrumente** sollen den Unternehmenserfolg steigern, indem sie die **Arbeitszufriedenheit** und die **Leistungsbereitschaft** erhöhen.

- **monetär** (mit Geld): Gehalt, betriebliche Sozialleistungen (z. B. Betriebsrente), Erfolgs- und Kapitalbeteiligung
- **nicht-monetär**: Betriebsklima, Führungsstil, interessante Arbeitsinhalte, Arbeitsplatz, Arbeitszeit, Weiterbildung und Aufstieg

## Maslows Bedürfnispyramide (von unten nach oben)
1. **Grundbedürfnisse**: Essen, Trinken, Schlafen
2. **Sicherheit**: sicherer Job, Wohnung
3. **Soziale Bedürfnisse**: Freundschaft, dazugehören
4. **Wertschätzung**: Anerkennung, Status (Ich-Bedürfnisse)
5. **Selbstverwirklichung**: das eigene Potenzial entfalten
Idee: Erst wenn untere Stufen erfüllt sind, werden höhere wichtig.

## Was Generation Z will (Zenjob 2021)
Platz 1: **Ehrlichkeit und offene Kommunikation**, Platz 2: gutes Gehalt, Platz 3: Offenheit für neue Ideen, danach Weiterbildung, Nachhaltigkeit … Firmenfeiern auf dem letzten Platz.` },

    lohn: { t: 'Lohnformen und Akkordlohn', k: 'o', kw: ['Zeitlohn', 'Akkordlohn', 'Prämienlohn', 'Akkordrichtsatz', 'Geldsatz', 'Normalleistung', 'Akkordzuschlag', 'Anforderungsgerechtigkeit', 'Leistungsgerechtigkeit', 'Mindestlohn'], x: `
## Was ist ein gerechter Lohn?
- Sicht des **Arbeitnehmers**: Bezahlung für den **Input** (Können, Anstrengung) → **Anforderungsgerechtigkeit**
- Sicht des **Arbeitgebers**: Bezahlung für den **Output** (Menge, Qualität) → **Leistungsgerechtigkeit**

## Drei Lohnformen
**Zeitlohn** (Input) – **Prämienlohn** (Mischform) – **Akkordlohn** (Output)

- **Zeitlohn**: bezahlt wird die **Arbeitszeit**, egal wie viel man schafft. + einfach, keine Hetze, gute Qualität. − kein Leistungsanreiz; der Arbeitgeber trägt das Risiko geringer Produktivität.
- **Akkordlohn**: der Verdienst hängt von der **produzierten Menge** ab.

## Akkordlohn Schritt für Schritt (Beispiel der Vorlesung)
- **Mindestlohn (ML)** = 15 €/h – der garantierte Stundenlohn
- **Akkordzuschlag (AZ)** = 20 % vom ML = 3 € – Extra für Akkordarbeit
- **Akkordrichtsatz (AR)** = ML + AZ = **18 €** – das verdient man bei Normalleistung
- **Normalleistung (NL)** = 3 Stück pro Stunde
- **Geldsatz je Stück (GS)** = AR ÷ NL = 18 ÷ 3 = **6 €**
- **Stundenverdienst** = GS × tatsächliche Stückzahl, **aber mindestens ML**:
  1 Stück → 6 € → es gibt **15 €** (Mindestlohn) · 2 Stück → 12 € → **15 €** · 3 Stück → **18 €** · 4 Stück → **24 €**` },

    newwork: { t: 'New Work', k: 'o', kw: ['New Work', 'Agilität', 'Scrum', 'OKR', 'Open Book', 'lernende Organisation', 'Work-Life', 'Vertrauensarbeitszeit', 'Homeoffice'], x: `
**New Work** meint moderne, flexible Formen der Arbeit – weg vom reinen Geldverdienen, hin zu **Arbeit als Mittel der Selbstverwirklichung**.

- **Strukturen**: flache Hierarchien, Transparenz, **New Leadership** (Chef als Coach und Mentor), **Agilität** (Scrum, Design Thinking, OKRs = Objectives and Key Results), Netzwerkorganisation
- **Beziehungen**: Work-Life-Balance oder -Blending, Diversität und Inklusion, lebenslanges Lernen, positive Fehlerkultur, New Pay und Equal Pay
- **Zeit und Ort**: Gleitzeit, **Vertrauensarbeitszeit** (keiner stempelt), 4-Tage-Woche, Sabbatical, Homeoffice, Coworking Spaces, Shared Desks
- **Denkmodelle**: **Open Book Management** (alle sehen die Zahlen des Unternehmens), **lernende Organisation** (aus Fehlern lernen)` },

    /* ================= Produktion & Material ================= */
    produktion: { t: 'Produktion, Produktions- und Kostentheorie', k: 'p', kw: ['Produktion im weiteren', 'Produktion i. w. S', 'i. e. S', 'Produktionstheorie', 'Kostentheorie', 'technisch effizient', 'technische Effizienz', 'Isokosten', 'Faktorkombination', 'sukzessive', 'Logistik', 'Partialisierung'], x: `
## Produktion im weiteren und im engeren Sinn
- **i. w. S.** (im weiteren Sinn): jede **Kombination von Produktionsfaktoren**, also der **gesamte betriebliche Leistungsprozess** – Beschaffung, Transport, Lager, Fertigung, Absatz
- **i. e. S.** (im engeren Sinn): **nur die Leistungserstellung** selbst, also das eigentliche Herstellen

Teilbereiche: Beschaffung, Transport, Lagerhaltung, Fertigung. **Logistik** ist eine **Querschnittsfunktion**: Sie koordiniert Lager, Aufträge und Transport.

Weil eine Gesamtplanung von allem auf einmal zu komplex wäre, plant man **sukzessive** (nacheinander, **Partialisierung**): Zuerst der Absatz (was können wir verkaufen?), daraus folgt der Produktionsplan.

## Produktionstheorie und Kostentheorie
- **Produktionstheorie**: Wie hängen **eingesetzte Faktormengen** und **Ausbringungsmenge** zusammen? (Wie viel Mehl und Arbeit für 100 Brote?)
- **Kostentheorie**: Wie hängen **Ausbringungsmenge** und **Kosten** zusammen? (Was kosten 100 Brote, was 200?)

## Technische Effizienz
Eine Faktorkombination ist **technisch effizient**, wenn man **keinen Faktor verringern** kann, ohne einen anderen zu erhöhen, und mit dem gleichen Einsatz **nicht mehr** herstellen kann. Beispiel: Für 5 Stück braucht man (2 Maschinenstunden, 3 Arbeitsstunden) oder (2, 6) – (2, 6) ist ineffizient, weil (2, 3) dasselbe mit weniger Arbeit schafft.

## Isokostengerade
Alle Faktorkombinationen, die **gleich viel kosten**. Sie schneidet die Achsen bei Budget ÷ Faktorpreis; ihre **Steigung** ist das **Preisverhältnis** der Faktoren. Mehr Budget verschiebt sie parallel nach außen.` },

    kosten: { t: 'Kostenbegriffe: fix, variabel, Leerkosten, Grenzkosten', k: 'p', kw: ['Fixkosten', 'fixe Kosten', 'variable Kosten', 'Bereitschaftskosten', 'Mengenkosten', 'Leerkosten', 'Nutzkosten', 'sprungfix', 'intervallfix', 'Grenzkosten', 'Durchschnittskosten', 'Stückkosten', 'Fixkostendegression', 'Kostenfunktion', 'Kostendeterminante'], x: `
Die wichtigste Formel (vom Dozenten rot eingekreist): **K = K_f + K_v(m)**
- **K** = Gesamtkosten
- **K_f** = **Fixkosten** (auch **Bereitschaftskosten**): fallen **auch bei Menge null** an – Miete, Versicherung, Gehalt des Hausmeisters
- **K_v(m)** = **variable Kosten** (auch **Mengenkosten**): steigen mit der Menge m – Material, Strom für die Maschine. Linear: k_v · m
- **m** = Ausbringungsmenge (produzierte Stück)

Beispiel: Fixkosten 100.000 €, 10 € Material pro Stück, 2.000 Stück → K = 100.000 + 10 · 2.000 = 120.000 €.

## Leerkosten und Nutzkosten
Fixkosten fallen immer an – aber werden sie auch **genutzt**?
- **Nutzkosten**: der Teil der Fixkosten, der **produktiv genutzt** wird
- **Leerkosten**: der Teil der Fixkosten, der wegen **schlechter Auslastung ungenutzt** bleibt
Eine Maschine für 20.000 Stück läuft nur für 10.000 → die Hälfte der Fixkosten sind Leerkosten. Bei Menge 0 sind **alle** Fixkosten Leerkosten.

## Sprungfixe (intervallfixe) Kosten
Entstehen, weil Faktoren **nicht beliebig teilbar** sind: Ab einer bestimmten Menge braucht man eine **zweite Maschine** oder **eine weitere Vollzeitkraft** – die Kosten springen wie eine Treppe nach oben.

## Grenzkosten
Die Kosten der **letzten (zusätzlichen) Einheit**: K' = dK/dm. Bei linearer Kostenfunktion sind die Grenzkosten gleich k_v. Das 2.001. Stück kostet zusätzlich 10 €.

## Stückkosten (Durchschnittskosten)
**k = K ÷ m = K_f ÷ m + k_v**. Bei 2.000 Stück: 120.000 ÷ 2.000 = 60 €; bei 4.000 Stück: 140.000 ÷ 4.000 = 35 €.
Die Fixkosten verteilen sich auf mehr Stück, deshalb sinken die Stückkosten: **Fixkostendegression**.` },

    db: { t: 'Gewinn, Deckungsbeitrag und Programmplanung', k: 'p', kw: ['Deckungsbeitrag', 'Gewinn', 'Produktionsprogramm', 'Engpass', 'Fertigungstiefe', 'Make or Buy', 'Produktionsportfolio'], x: `
## Gewinn
**G = E − K = p · m − (k_v · m + K_f)**
- E = Erlöse (Umsatz) = Preis p × Menge m
- K = Kosten = variable Kosten + Fixkosten

## Deckungsbeitrag
- **Stückdeckungsbeitrag db = p − k_v**: Was bleibt pro verkauftem Stück übrig, nachdem die variablen Kosten bezahlt sind? Dieser Betrag „deckt“ nach und nach die Fixkosten.
- **Periodendeckungsbeitrag DB = db · m**
- **Gewinn G = DB − K_f**

Beispiel: Ein T-Shirt kostet 20 €, Stoff und Druck kosten 12 € → db = 8 €. Bei 5.000 Stück ist DB = 40.000 €. Fixkosten 30.000 € → Gewinn 10.000 €.

Solange db > 0 ist, lohnt sich jedes zusätzlich verkaufte Stück – es verringert den Verlust oder erhöht den Gewinn.

## Produktionsprogrammplanung
- **langfristig**: Kapazitäten an die erwartete Nachfrage anpassen – welches **Produktportfolio**, welches **Verfahren** (Manufaktur oder Massenfertigung), welche **Fertigungstiefe** (selbst machen oder zukaufen = **Make or Buy**), welcher Kapazitätsrahmen
- **kurzfristig**: die Kapazität ist fix; Ziel ist die **optimale Auslastung des Engpasses**, also maximaler Gewinn mit den gegebenen Maschinen` },

    material: { t: 'Materialwirtschaft', k: 'p', kw: ['Materialwirtschaft', 'Just-in-Time', 'Primärbedarf', 'Sekundärbedarf', 'Tertiärbedarf', 'programmorientiert', 'verbrauchsorientiert', 'programmgebunden', 'verbrauchsgebunden', 'gleitender Durchschnitt', 'Sicherheitsbestand', 'Lagerkosten', 'Beschaffungskosten'], x: `
**Ziel der Materialwirtschaft**: **alle Kosten der Beschaffung und Bereitstellung von Material minimieren** – und dabei das richtige Material in der richtigen **Menge**, **Qualität**, zur richtigen **Zeit** am richtigen **Ort** haben.

## Kostenarten
- **unmittelbare Beschaffungskosten**: der Einkaufspreis
- **mittelbare Beschaffungskosten**: Transport, **bestellfixe Kosten** (fallen pro Bestellung an, egal wie groß – z. B. Bestellabwicklung, Wareneingangsprüfung)
- **Lagerkosten**: Miete, Zinsen auf das gebundene Geld, Verwaltung, Versicherung

## Lagerkosten sparen – aber es gibt einen Haken
- **fallweise Beschaffung** (nur bei Auftrag bestellen): Lagerkosten ↓, aber mittelbare Beschaffungskosten ↑
- **Just-in-Time** (Lieferung genau dann, wenn es gebraucht wird; der LKW als „rollendes Lager“): Lagerkosten ↓, aber Einkaufspreise ↑

## Bedarfsarten
- **Primärbedarf**: die geplanten Endprodukte (1.000 Fahrräder)
- **Sekundärbedarf**: Rohstoffe und Einbauteile (2.000 Reifen) – meist **programmgebunden** (aus dem Produktionsplan errechenbar)
- **Tertiärbedarf**: Hilfs- und Betriebsstoffe, Verschleißwerkzeuge (Schmieröl, Bohrer) – meist **verbrauchsgebunden** (aus dem bisherigen Verbrauch geschätzt)

## Wie ermittelt man den Bedarf?
- **programmorientiert**: genau aus dem Produktionsplan berechnet – genau, aber **aufwendig**
- **verbrauchsorientiert**: aus der Vergangenheit geschätzt (einfacher Durchschnitt, **gleitender Durchschnitt** der letzten Perioden, Regression) – weniger Aufwand, aber **höhere Sicherheitsbestände** nötig` },

    abc: { t: 'ABC-Analyse', k: 'p', kw: ['ABC', 'A-Güter', 'B-Güter', 'C-Güter', 'Wertanteil'], x: `
Mit der **ABC-Analyse** teilt man alle Materialien danach ein, **wie viel Geld** für sie ausgegeben wird:
- **A-Güter**: **hoher Wertanteil** – typisch ca. **80 % des Werts**, aber nur ca. **10 % der Artenzahl** (wenige, teure Teile, z. B. Motoren)
- **B-Güter**: dazwischen
- **C-Güter**: **niedriger Wertanteil** – viele billige Kleinteile (Schrauben, Kabelbinder)

## Vorgehen in drei Schritten
1. Für jede Materialart den **Verbrauchswert** der Periode berechnen: **Menge × Preis**
2. Den **Anteil** jeder Art am gesamten Verbrauchswert bestimmen
3. **Absteigend sortieren** und die Grenzen für A, B, C ziehen

## Wozu das Ganze?
Man konzentriert die Arbeit auf das, was viel Geld bindet:
- **A-Güter**: genau planen (**programmgesteuert**), gut verhandeln, kleiner Lagerbestand
- **B-Güter**: **verbrauchsorientiert**
- **C-Güter**: **grob schätzen**, lieber etwas mehr auf Lager – der Aufwand genauer Planung lohnt sich nicht

Achtung Falle: A-Güter sind **wenige Arten** mit **viel Wert** – nicht umgekehrt.` },

    bestell: { t: 'Optimale Bestellmenge', k: 'p', kw: ['Bestellmenge', 'Bestellhäufigkeit', 'bestellfix', 'Andler'], x: `
Bestellt man **selten in großen Mengen**, spart man **bestellfixe Kosten**, hat aber hohe **Lagerkosten**. Bestellt man **oft in kleinen Mengen**, ist es umgekehrt. Die **optimale Bestellmenge** ist die Menge, bei der die **Gesamtkosten minimal** sind.

## Formel
**m_opt = √(2 · B · K_f ÷ (p · q))**
- **B** = Jahresbedarf (Stück pro Jahr)
- **K_f** = **bestellfixe Kosten je Bestellung** (fallen bei jeder Bestellung an)
- **p** = Preis pro Stück
- **q** = Zins- und Lagerkostensatz in % des Materialwerts (als Dezimalzahl, 20 % = 0,2)
- Der durchschnittliche Lagerbestand ist m ÷ 2. Außerdem gilt B = h · m (Bestellhäufigkeit × Bestellmenge).

## Beispiel
B = 2.000 Stück, K_f = 50 €, p = 10 €, q = 20 %:
m_opt = √(2 · 2.000 · 50 ÷ (10 · 0,2)) = √(200.000 ÷ 2) = √100.000 ≈ **316 Stück** pro Bestellung, also gut 6 Bestellungen im Jahr.

Herleitung: Gesamtkosten K = B · p + K_f · B/m + (m · p ÷ 2) · q, ableiten nach m und gleich null setzen.` },

    fertigung: { t: 'Fertigungsplanung', k: 'p', kw: ['Fertigungstyp', 'Werkstattfertigung', 'Fließfertigung', 'Gruppenfertigung', 'Einzelfertigung', 'Serienfertigung', 'Sortenfertigung', 'Massenfertigung', 'Durchlaufterminierung', 'Kapazitätsterminierung', 'Kapazitätsanpassung', 'Belastungsanpassung', 'Auswärtsvergabe'], x: `
Die **Fertigungsplanung** legt die **Aufbauorganisation** der Fertigung (welche Verfahren) und die **Ablauforganisation** (zeitliche Abfolge) fest.

## Fertigungstypen
- nach Stückzahl: **Einzel-** (ein Maßanzug), **Serien-**, **Sorten-** (Varianten eines Grundprodukts), **Massenfertigung** (Schrauben)
- nach Organisation: **Werkstatt-**, **Gruppen-**, **Fließfertigung**

## Werkstatt- vs. Fließfertigung
- **Werkstattfertigung**: gleichartige Maschinen stehen zusammen (alle Bohrmaschinen in einem Raum), das Werkstück wandert. **Flexibel**, wenig Kapital, aber **hoch qualifiziertes Personal**, **lange Wege**, hohe Lohnstückkosten, viele Wartezeiten (Leerkosten).
- **Fließfertigung**: Maschinen stehen in der Reihenfolge der Arbeitsschritte (Fließband). **Hohe Kapitalintensität und Fixkosten**, **wenig flexibel**, aber kurze Wege, niedrige Lohnstückkosten, geringe Qualifikation nötig.

## Durchlaufterminierung
Ermittelt die **notwendige Bearbeitungszeit eines Auftrags**, damit der **Liefertermin eingehalten** wird. Beispiel 100 Anzüge: Zuschneiden 2 Tage → Zusammenstecken (Jacke 3) → Nähen (Jacke 6) → Bügeln 2 → über die Jacke **13 Arbeitstage**; die Hose ist schneller und hat Puffer. Der längste Weg bestimmt die Dauer.

## Kapazitätsterminierung
Vergleicht benötigte und vorhandene Kapazität je Fertigungsstelle: **Idealzustand**, **Unterbeschäftigung** oder **Überbeschäftigung**. Ausgleich durch
- **Kapazitätsanpassung** (Kapazität verändern): Überstunden, Zusatzschichten, Einstellungen bzw. Kurzarbeit, Abbau
- **Belastungsanpassung** (Arbeitslast verändern): Termine verschieben, Zusatzaufträge annehmen, **Auswärtsvergabe** (an andere Firmen geben)` }
  };
  for (var k in add) D.T[k] = add[k];
})();
