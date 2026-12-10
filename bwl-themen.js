/* Rätsel-Rallye – BWL: ausführliche Grundlagen-Erklärungen für den „?“-Knopf.
   Geschrieben für Leute ohne Vorwissen: jedes Thema erklärt die Begriffe von Grund auf, mit Beispielen.
   Mini-Auszeichnung: Leerzeile = neuer Absatz, „- “ = Aufzählung, „## “ = Zwischenüberschrift, **fett**.
   kw = Stichwörter, über die Aussagen (z. B. im Faktencheck) automatisch dem passenden Thema zugeordnet werden. */
(function () {
  'use strict';
  var D = window.RR._det = window.RR._det || {};
  D.KAP = [
    ['g', 'Grundlagen der BWL'], ['r', 'Gründung & Rechtsformen'], ['m', 'M&A, Standort, Liquidation'],
    ['f', 'Unternehmensführung & Planung'], ['e', 'Entscheiden, Kontrolle, Führung'], ['o', 'Organisation & Personal'],
    ['p', 'Produktion & Material'], ['i', 'Finanzierung & Investition'], ['w', 'Rechnungswesen & Steuern'],
    ['c', 'Controlling'], ['n', 'Information & Innovation'], ['k', 'Künstliche Intelligenz']
  ];
  D.T = {
    /* ================= Teil 1 – Grundlagen ================= */
    bwldef: { t: 'Was ist BWL überhaupt?', k: 'g', kw: ['BWL', 'Betriebswirtschaftslehre', 'Erfahrungsobjekt', 'Erkenntnisobjekt', 'Wissenschaft', 'deskriptiv', 'pragmatisch', 'Erfahrungswissenschaft', 'Teilbereiche der BWL'], x: `
**Betriebswirtschaftslehre (BWL)** ist die Wissenschaft davon, wie Betriebe – also Firmen, Läden, Fabriken, Banken – vernünftig mit knappen Mitteln umgehen. „Knapp“ heißt: Geld, Zeit, Material und Arbeitskraft sind begrenzt, man kann nicht alles gleichzeitig haben.

Die BWL will drei Dinge: einzelwirtschaftliche Vorgänge **beschreiben**, sie **erklären** (warum passiert das?) und **Handlungsempfehlungen** geben (was sollte ein Unternehmen tun?).

## Erfahrungsobjekt und Erkenntnisobjekt
- **Erfahrungsobjekt = der Betrieb.** Das ist das „Ding“, das man in der Wirklichkeit beobachten kann.
- **Erkenntnisobjekt = das Wirtschaften.** Das ist der Blickwinkel, unter dem die BWL den Betrieb anschaut. Ein Jurist schaut sich denselben Betrieb unter dem Blickwinkel „Recht“ an, ein Ingenieur unter „Technik“.
- Kurz: BWL untersucht **das Wirtschaften in und von Betrieben**.

## Was macht eine Wissenschaft aus?
**Wissenschaft** ist die systematische Gewinnung von Erkenntnissen mit dem Anspruch, die Dinge so zu zeigen, wie sie wirklich sind. Jede Wissenschaft hat einen Erkenntnisgegenstand, ein Erkenntnisziel, Methoden und Systematiken (Ordnungen).

Die BWL ist eine **Erfahrungswissenschaft** (empirisch): Sie prüft ihre Aussagen an der Wirklichkeit.

## Die drei Ziele als Pyramide (von unten nach oben)
- **deskriptiv** (beschreibend): Begriffe festlegen, einteilen, beschreiben
- **theoretisch**: erklären (Ursache → Wirkung) und vorhersagen
- **pragmatisch** (praktisch): Empfehlungen geben, gestalten

## Teilbereiche
Materialwirtschaft, Produktion, Absatz (Marketing), Finanzwirtschaft, Informationswirtschaft (Controlling, Rechnungswesen), Personalwirtschaft und Unternehmensführung. Dazu die **speziellen BWLs** für Branchen, z. B. Bank- oder Industriebetriebslehre.` },

    bwlgesch: { t: 'Wie die BWL entstanden ist', k: 'g', kw: ['Nicklisch', 'Rieger', 'Schmalenbach', 'Fritz Schmidt', 'Handelshochschul', '1898', 'oikonomia', 'Privatwirtschaftslehre'], x: `
Das Wort **Ökonomie** kommt vom griechischen *oikonomia* (um 500 v. Chr.) und meinte das vernünftige Führen eines Haushalts.

**1898** wurden die ersten **Handelshochschulen** gegründet (u. a. St. Gallen, Leipzig, Aachen, Wien und **Mannheim**). Grund war die Industrialisierung: Fabriken brauchten Leute, die rechnen, buchen und planen konnten. Anfangs hieß das Fach **Privatwirtschaftslehre** oder Handelswissenschaft (Buchhaltung, Bilanzen, Handelsrecht). Als eigenständige Wissenschaft gilt die BWL ab etwa **1912** – vorher war sie Teil der Volkswirtschaftslehre.

## Die vier Gründerväter – so kannst du sie dir merken
- **Heinrich Nicklisch** (Berlin): schrieb das erste Buch der „Betriebslehre“. Seine Richtung ist **normativ-wertend**: Ein Betrieb soll sich nach den Grundwerten der Gesellschaft richten. Merkhilfe: **N**icklisch = **N**ormen.
- **Wilhelm Rieger** (Nürnberg): Der Betrieb soll vor allem Gewinn bzw. **Rentabilität** erzielen. Nach Adam Smith: „Gemeinnutz kommt von Eigennutz“. Er gilt als gedanklicher **Vater des Shareholder-Value-Ansatzes** (Unternehmen soll den Wert für die Eigentümer steigern). Merkhilfe: **R**ieger = **R**entabilität.
- **Eugen Schmalenbach** (Köln): BWL als **angewandte Wissenschaft**; erfand die **„Dynamische Bilanz“**, um Gewinne periodengerecht (jedem Jahr richtig zugeordnet) zu ermitteln – wichtig in der Inflation der 1920er. Richtung: **empirisch-realistisch**.
- **Fritz Schmidt** (Frankfurt): **„Organische Tageswertbilanz“** – Prinzip der **Substanzerhaltung**: Abschreibungen sollen so hoch sein, dass man eine Maschine später zum heutigen Preis ersetzen kann.` },

    betrieb: { t: 'Der Betrieb', k: 'g', kw: ['Betrieb', 'Unternehmung', 'Firma', 'Fabrik', 'finanzielles Gleichgewicht', 'Kostendeckungsprinzip', 'erwerbswirtschaftlich', 'B2B', 'B2C', 'Kleinstunternehmen', 'Großunternehmen', 'Güter- und Geldkreislauf', 'Sachleistungsbetrieb'], x: `
Ein **Betrieb** ist eine **planvoll organisierte Wirtschaftseinheit**, in der **Produktionsfaktoren kombiniert** werden, um Sachgüter und Dienstleistungen herzustellen und zu verkaufen.

**Produktionsfaktoren** sind alles, was man zum Herstellen braucht: **Arbeit** (Menschen), **Betriebsmittel** (Maschinen, Gebäude) und **Werkstoffe** (Material). Eine Bäckerei kombiniert z. B. Bäcker (Arbeit), Ofen (Betriebsmittel) und Mehl (Werkstoff) zu Brötchen.

## Ein Betrieb als System ist …
offen (tauscht mit der Umwelt aus), dynamisch (verändert sich), komplex, autonom (entscheidet selbst), marktgerichtet, produktiv und sozial (Menschen arbeiten zusammen).

## Güter- und Geldkreislauf
Der Betrieb kauft Produktionsfaktoren ein (Geld fließt raus), produziert, verkauft an Haushalte (**B2C** = Business to Consumer) oder an andere Betriebe (**B2B** = Business to Business) und bekommt dafür Geld (Einzahlungen). Dazu kommen Geld von Kapitalgebern, Zinsen/Tilgung an sie, Subventionen (Geld vom Staat) und Steuern (Geld an den Staat).

## Finanzielles Gleichgewicht = Überlebensbedingung
Langfristig müssen die **Einzahlungen mindestens so hoch wie die Auszahlungen** sein. Kommt weniger Geld rein als raus, wird das Unternehmen **zahlungsunfähig** und muss aufhören.

## Private und öffentliche Betriebe
- **private**: wollen Gewinn → **erwerbswirtschaftliches Prinzip**
- **öffentliche** (Staat, Stadt): wollen nur ihre Kosten decken → **Kostendeckungsprinzip** (z. B. Stadtwerke, Schwimmbad)
- **Haushalte** sind keine Betriebe: Sie verbrauchen (konsumieren) statt zu produzieren.

## Ähnliche Wörter, andere Bedeutung
- **Unternehmung**: Betrieb in der Marktwirtschaft
- **Firma**: der **Name**, unter dem ein Kaufmann Geschäfte macht
- **Fabrik**: Produktionsstätte für Sachgüter
- **Geschäft**: ein einzelnes Geschäft (Transaktion) oder der Ort dafür

## Größenklassen der EU
Kleinst < 10 Mitarbeiter (≤ 2 Mio. € Umsatz) · Klein < 50 (≤ 10 Mio.) · Mittel < 250 (≤ 50 Mio. Umsatz oder ≤ 43 Mio. Bilanzsumme) · Groß ab 250. In Deutschland arbeiten **44 %** der Beschäftigten in Großunternehmen.` },

    wirtschaften: { t: 'Wirtschaften, Rationalprinzip und ökonomisches Prinzip', k: 'g', kw: ['Wirtschaften', 'Rationalprinzip', 'Homo oeconomicus', 'Prospect', 'Loss Aversion', 'Endowment', 'Maximumprinzip', 'Minimumprinzip', 'Optimumprinzip', 'ökonomische Prinzip', 'ökonomisches Prinzip', 'Auswahlprinzip', 'Wirtschaftlichkeitsprinzip'], x: `
**Wirtschaften** heißt: **sorgsam mit knappen Ressourcen umgehen**. Weil nicht genug für alles da ist, muss man abwägen.

## Rationalprinzip
Wer vernünftig (rational) handelt, wählt von mehreren Möglichkeiten die beste. Das ist das **Rationalprinzip**.

## Homo oeconomicus
Eine gedachte Kunstfigur: ein Mensch, der **streng rational** handelt und **nur an seinen eigenen Vorteil** denkt. Er macht Rechnungen einfacher, aber echte Menschen handeln oft **irrational**.

Die **deskriptive Entscheidungstheorie** beschreibt, wie Menschen wirklich entscheiden. Beispiel **Prospect Theory** (Kahneman & Tversky, 1979):
- **Loss Aversion (Verlustaversion)**: Ein Verlust von 100 € schmerzt stärker, als ein Gewinn von 100 € freut.
- **Endowment Effect (Besitztumseffekt)**: Was uns gehört, bewerten wir höher als dasselbe Ding, das uns nicht gehört.

## Ökonomisches Prinzip (Wirtschaftlichkeitsprinzip)
Keine knappen Mittel verschwenden: Das Verhältnis von **Input** (Einsatz) zu **Output** (Ergebnis) soll möglichst gut sein. Drei Varianten:
- **Maximumprinzip**: Der **Input ist vorgegeben**, der Output soll **maximal** sein. Mit 10 Litern Benzin möglichst weit fahren.
- **Minimumprinzip**: Der **Output ist vorgegeben**, der Input soll **minimal** sein. 100 km mit möglichst wenig Benzin fahren.
- **Optimumprinzip**: Beides ist offen, das **Verhältnis** Output zu Input soll möglichst günstig sein.

Merkhilfe: Das Prinzip heißt nach dem, was man **verändert** – beim Maximumprinzip maximiert man den Output.

Allgemein heißt das: Ertrag minus Aufwand maximieren → **langfristige Gewinnmaximierung**.

## Auswahlprinzip
Viele Fachleute schauen auf denselben Betrieb (Jurist, Techniker, Psychologe). Die **Perspektive**, die man dabei einnimmt, heißt **Auswahlprinzip**. Nachbarwissenschaften haben das **gleiche Erfahrungsobjekt, aber ein anderes Auswahlprinzip**.` },

    ordnung: { t: 'Marktwirtschaft, VWL und Gliederung der BWL', k: 'g', kw: ['Marktwirtschaft', 'Planwirtschaft', 'VWL', 'Volkswirtschaft', 'Mikroökonomie', 'Makroökonomie', 'Verdrängungswettbewerb', 'Gründungsphase', 'Liquidationsphase', 'Kernfunktion', 'Gliederung'], x: `
## Wirtschaftsordnungen
- **kapitalistische Marktwirtschaft**: Angebot und Nachfrage regeln alles
- **sozialistische Planwirtschaft**: der Staat plant, was produziert wird
- **soziale Marktwirtschaft** (Deutschland): Marktwirtschaft mit sozialen und ökologischen „Leitplanken“

Im **Verdrängungswettbewerb** überlebt ein Unternehmen nur, wenn es Kundenwünsche **besser** erfüllt oder **günstiger** produziert als die Konkurrenz.

## BWL und VWL
Die **VWL** (Volkswirtschaftslehre) betrachtet die **ganze Wirtschaft** eines Landes. Sie hat zwei Teile:
- **Mikroökonomie**: einzelne Marktteilnehmer, Preisbildung, Marktformen wie Monopol (ein Anbieter) und Oligopol (wenige Anbieter)
- **Makroökonomie**: das große Ganze – Arbeitslosigkeit, Inflation, Konjunktur, Geld
Die **BWL** schaut dagegen auf den **einzelnen Betrieb** von innen.

## Wie man die BWL gliedern kann
- nach **Funktionen** (Produktion, Absatz, Finanzierung …)
- nach **Branchen** (Bank, Handel, Industrie …)
- nach **Phasen** (genetisch): **Gründung** (Standort, Rechtsform, Kapital) → **Betrieb** (produzieren, Börsengang, Zusammenschlüsse) → **Liquidation** (Krise, Insolvenz, Auflösung)
- nach **Prozessen** der Unternehmensführung: Ziel festlegen → Planen → Entscheiden → Ausführen → Kontrollieren

**Kernfunktionen** sind Produktion, Absatz sowie Investition und Finanzierung. **Übergreifend** wirken Unternehmensführung und Rechnungswesen.` },

    sh: { t: 'Shareholder- und Stakeholder-Ansatz', k: 'g', kw: ['Shareholder-Ansatz', 'Stakeholder', 'Individualismus', 'Kollektivismus', 'Anspruchsgruppen', 'Eigennutz', 'Gemeinwohl'], x: `
**Shareholder** sind die **Eigentümer** (z. B. Aktionäre), die Eigenkapital gegeben haben. **Stakeholder** sind **alle Anspruchsgruppen**, die ein Interesse am Unternehmen haben: Mitarbeiter, Kunden, Lieferanten, Banken, Staat, Anwohner.

## Zwei Menschenbilder
- **Individualismus**: Jeder maximiert seinen **Eigennutz** → führt zur **wirtschaftstheoretisch** fundierten BWL.
- **Kollektivismus**: Eine Gruppe maximiert das **Gemeinwohl** → führt zur **verhaltenswissenschaftlich** fundierten BWL.

## Zwei Koordinationsmodelle
- **Shareholder-Ansatz**: Die **Eigenkapitalgeber haben Vorrang**, weil sie das Unternehmen leiten und das Risiko tragen (verlieren ihr Geld zuerst). Die Interessen der anderen werden über **Verträge** geregelt (Arbeitsvertrag, Liefervertrag).
- **Stakeholder-Ansatz**: Alle Anspruchsgruppen haben **gleiche Mitspracherechte**. Konflikte werden am **runden Tisch** im gewaltfreien Gespräch gelöst.

Beispiel: Soll ein Werk geschlossen werden, um den Gewinn zu erhöhen? Nach dem Shareholder-Ansatz zählt vor allem, was den Eigentümern nützt; nach dem Stakeholder-Ansatz reden Mitarbeiter, Stadt und Eigentümer gleichberechtigt mit.` },

    /* ================= Teil 2 – Gründung & Rechtsformen ================= */
    gruendung: { t: 'Unternehmensgründung und Business Plan', k: 'r', kw: ['Gründung', 'Business Plan', 'USP', 'Alleinstellungsmerkmal', '4 Ps', 'Startup', 'Unicorn', 'Grownup', 'monopolistisch', 'oligopolistisch', 'polypolistisch', 'Liquiditätsplan'], x: `
In Deutschland gab es 2025 über **640.500 Gründungen**. Chancen: eigene Idee, selbstbestimmt arbeiten, mehr verdienen. Risiken: Scheitern, Verantwortung, eigene Absicherung, viel Arbeit, unregelmäßiges Einkommen.

## Vorgehen laut IHK
1. Planung / Business Plan → 2. Genehmigungen (z. B. Meisterbrief) → 3. Finanzierung sichern → 4. Namen finden, Markenrechte prüfen → 5. Anmelden (Gewerbeamt, Finanzamt, ggf. Handelsregister)

## Der Business Plan
Ein schriftlicher Plan, der zeigt, ob die Geschäftsidee tragfähig ist – für dich selbst und für Geldgeber. **10 Bausteine**:
1. **Geschäftsidee** mit **USP** (*Unique Selling Proposition* = **Alleinstellungsmerkmal**: Was kann ich, was andere nicht können?)
2. Gründerprofil (Qualifikation, Erfahrung, Team)
3. Markteinschätzung (Zielgruppe, Marktvolumen)
4. Wettbewerb
5. Marketing & Vertrieb mit den **4 Ps**: **Price** (Preis), **Product** (Produkt), **Place** (Vertriebsweg), **Promotion** (Werbung)
6. Lieferanten – Marktformen: **monopolistisch** = 1 Anbieter, **oligopolistisch** = wenige, **polypolistisch** = viele
7. Standort
8. Organisation & Personal (inkl. Rechtsform)
9. Risikoanalyse
10. Finanzplanung, inkl. **Liquiditätsplan für 12–24 Monate** (wann kommt Geld rein, wann geht es raus?)

## Startups
Ein **Startup** ist eine junge Firma auf der **Suche nach einem wiederholbaren und skalierbaren Geschäftsmodell** (Steve Blank). Merkmale: **jünger als 10 Jahre**, **hoch innovativ**, **stark wachsend**. Ein **Unicorn** ist ein Startup mit einem Wert von **über 1 Mrd. US-Dollar**. **Grownups** sind ehemalige Startups mit etabliertem Modell, bei denen **Profitabilität wichtiger als Wachstum** ist (z. B. Spotify, Flix, Netflix).` },

    konstitutiv: { t: 'Konstitutive Entscheidungen', k: 'r', kw: ['konstitutiv'], x: `
**Konstitutiv** bedeutet „grundlegend, verfassend“. **Konstitutive Entscheidungen** sind **Führungsentscheidungen von grundlegender Bedeutung**, die **nur einmal oder sehr selten** getroffen werden – sie legen sozusagen die „Verfassung“ des Unternehmens fest.

## Die vier Beispiele aus der Vorlesung
- **Wahl der Rechtsform** (z. B. GmbH oder AG?)
- **Wahl des Standorts** (wo bauen wir die Fabrik?)
- **Zusammenschluss** mit anderen Unternehmen (M&A)
- **Liquidation** (Auflösung des Unternehmens)

Gegenbeispiel: Wie viele Brötchen eine Bäckerei morgen backt, ist **keine** konstitutive Entscheidung – das wird täglich neu entschieden (operativ).

Merkhilfe: Konstitutive Entscheidungen sind wie die Wahl eines Hauses: Man trifft sie selten, sie wirken lange und lassen sich nur mit viel Aufwand rückgängig machen.` },

    rfgrund: { t: 'Rechtsformen: die Grundlagen', k: 'r', kw: ['juristische Person', 'natürliche Person', 'Selbstorganschaft', 'Fremdorganschaft', 'personengeprägt', 'kapitalgeprägt', 'Personengesellschaft', 'Kapitalgesellschaft', 'unbeschränkt', 'Haftung', 'Eigentum, Herrschaft'], x: `
Die **Rechtsform** ist das rechtliche „Kleid“ eines Unternehmens. Sie regelt vor allem drei Dinge: **Eigentum** (wem gehört es?), **Herrschaft** (wer leitet es?) und **Haftung** (wer zahlt, wenn Schulden nicht beglichen werden?).

## Haften – was heißt das?
Kann ein Unternehmen seine Schulden nicht bezahlen, greifen die Gläubiger auf Vermögen zu. **Unbeschränkt haften** heißt: Der Inhaber zahlt auch mit seinem **Privatvermögen** (Haus, Auto, Ersparnisse). **Beschränkt haften** heißt: Nur das Vermögen der Gesellschaft ist weg, das Privatvermögen bleibt geschützt.

## Natürliche und juristische Personen
- **natürliche Person** = ein Mensch
- **juristische Person** = ein von der Rechtsordnung geschaffenes Gebilde mit **eigener Rechtspersönlichkeit**. Es kann selbst Verträge schließen, klagen, Eigentum haben – z. B. eine GmbH oder AG. Es handelt durch **Organe** (z. B. Geschäftsführer, Vorstand).

## Zwei Grundtypen
- **Personengeprägt** (Einzelunternehmen, GbR, OHG, KG): Die Eigentümer sind die Unternehmer, **leiten selbst** (**Selbstorganschaft**) und **haften unbeschränkt** mit ihrem Privatvermögen.
- **Kapitalgeprägt** (GmbH, AG, UG, SE, KGaA): Die Eigentümer sind zunächst nur **Kapitalgeber**, die Haftung ist auf das **Gesellschaftsvermögen beschränkt**. Leiten dürfen auch **angestellte Manager**, die nicht Eigentümer sind (**Fremdorganschaft**). Das Unternehmen ist eine juristische Person.

## Haftungsbegriffe als Paare
- **unbeschränkt – beschränkt**: mit allem oder nur mit der Einlage
- **unmittelbar – mittelbar**: Gläubiger dürfen sich direkt an den Gesellschafter wenden – oder nur an die Gesellschaft
- **solidarisch – einzeln**: Jeder haftet für die **ganze** Schuld (Gläubiger sucht sich aus, wen er anspricht) – oder nur für seinen Teil

OHG-Gesellschafter haften **unmittelbar, unbeschränkt, solidarisch**; GmbH-Gesellschafter **mittelbar, beschränkt, einzeln**.` },

    pa: { t: 'Principal-Agent-Theorie', k: 'r', kw: ['Principal', 'Prinzipal', 'Agent', 'asymmetrisch'], x: `
Die **Principal-Agent-Theorie** betrachtet **Auftraggeber-Auftragnehmer-Beziehungen**: Ein **Prinzipal** (Auftraggeber) lässt einen **Agenten** (Auftragnehmer) eine Aufgabe für sich erledigen und gibt ihm dafür Entscheidungskompetenzen.

## Das Problem
Beide wollen ihren **eigenen Nutzen** maximieren, und die Informationen sind **ungleich verteilt** (**asymmetrische Information**):
- Der **Prinzipal** hat **unvollkommene Information**: Er sieht nicht genau, was der Agent tut und warum.
- Der **Agent** hat **vollkommene Information** und kann das ausnutzen, um **eigene Interessen** zu verfolgen.

## Beispiel AG
Die **Aktionäre** (Prinzipale) gehören das Unternehmen, der **Vorstand** (Agent) leitet es. Der Vorstand könnte z. B. teure Dienstwagen kaufen oder riskante Projekte für den eigenen Ruhm starten.

## Die drei Werkzeuge des Prinzipals
- **Transparenz erhöhen**: Hauptversammlung, Jahresabschluss – der Vorstand muss offenlegen, was er tut
- **Überwachen**: Aufsichtsrat, Kapitalmarkt (fällt der Aktienkurs, merkt man Probleme)
- **Ergebnisbeteiligung**: Aktienoptionen für den Vorstand – geht es den Aktionären gut, geht es auch ihm gut. So werden die Interessen angeglichen.

Alltagsbeispiel: Du (Prinzipal) bringst dein Auto in die Werkstatt (Agent). Die Werkstatt weiß besser, was wirklich kaputt ist, und könnte unnötige Reparaturen berechnen.` },

    personenges: { t: 'Einzelunternehmen, GbR, OHG und KG', k: 'r', kw: ['Einzelunternehmen', 'e. K.', 'GbR', 'OHG', 'KG', 'Kommanditist', 'Komplementär', 'Halbrechtsfähig', 'Handelsgewerbe', 'gesamtschuldnerisch'], x: `
## Einzelunternehmen
Eine **einzelne Person** betreibt ein Gewerbe. Im Handelsregister heißt sie „**eingetragener Kaufmann (e. K.)**“. Sie haftet **persönlich und mit ihrem ganzen Vermögen**. Vorteil: unabhängig, wenige Formvorschriften. Nachteile: schwer an Geld zu kommen, unbeschränkte Haftung, Nachfolgeprobleme. Zahlenmäßig die häufigste Rechtsform (67,8 %), macht aber nur 9,7 % des Umsatzes.

## GbR (Gesellschaft bürgerlichen Rechts)
Mindestens **zwei Personen** schließen einen **Vertrag**, um einen **gemeinsamen Zweck** zu erreichen. Der Vertrag ist **formfrei** (sogar mündlich). Sie ist der **Grundtyp der Personengesellschaft** – betreibt aber **kein Handelsgewerbe** (z. B. Fahrgemeinschaft, Arztpraxis, kleines Projekt). Alle Gesellschafter haften unbeschränkt.

## OHG (Offene Handelsgesellschaft)
Die „große Schwester“ der GbR: Eine Personengesellschaft, die ein **Handelsgewerbe** betreibt und bei der **alle Gesellschafter unbeschränkt haften** – **unmittelbar, unbeschränkt, gesamtschuldnerisch (solidarisch)**. Jeder darf allein die Geschäfte führen (**Selbstorganschaft**). Sie ist **halbrechtsfähig**: Sie kann unter ihrem Namen Verträge schließen, Grundstücke kaufen, klagen und verklagt werden.

## KG (Kommanditgesellschaft)
Wie die OHG, aber mit **zwei Arten** von Gesellschaftern:
- **Komplementäre** haften **unbeschränkt** und **leiten** das Unternehmen.
- **Kommanditisten** haften **nur bis zur Höhe ihrer Einlage** und haben nur **Kontrollrechte**.

Merksatz: **„Komplementäre haften komplett, Kommanditisten nur bis zur Höhe ihrer Einlage.“**

Beispiel: Anna (Komplementärin) führt die KG, Ben steckt als Kommanditist 20.000 € hinein. Geht die KG pleite, kann Ben höchstens seine 20.000 € verlieren, Anna dagegen auch ihr Haus.` },

    kapitalges: { t: 'AG, GmbH, UG, KGaA und SE', k: 'r', kw: ['AG', 'Aktiengesellschaft', 'GmbH', 'UG', 'KGaA', 'SE', 'Hauptversammlung', 'Aufsichtsrat', 'Vorstand', 'Stammkapital', 'Grundkapital', 'Societas', 'notariell', 'Board', 'monistisch', 'dualistisch', 'Mindestkapital'], x: `
Kapitalgesellschaften sind **juristische Personen**: Es haftet nur das **Vermögen der Gesellschaft**, nicht das der Eigentümer.

## AG (Aktiengesellschaft)
Der **Prototyp der kapitalistischen Unternehmung**. Das **Grundkapital** beträgt **mindestens 50.000 €** und ist in **Aktien** zerlegt, die man leicht verkaufen kann (Börse). Wer Aktien hat, ist **Aktionär** = Miteigentümer, bekommt **Dividende** (Gewinnanteil) und darf abstimmen. Drei Organe:
- **Hauptversammlung**: alle Aktionäre, **eine Stimme pro Aktie**; wählt den Aufsichtsrat und den Abschlussprüfer, beschließt Satzungsänderungen
- **Aufsichtsrat**: **überwacht** den Vorstand und bestellt ihn; **3–21 Mitglieder**, für **höchstens 4 Jahre**
- **Vorstand**: **leitet** die AG **in eigener Verantwortung** – er ist **nicht weisungsgebunden**, weder an den Aufsichtsrat noch an die Hauptversammlung

Warum an die Börse? Statt einen Kredit aufzunehmen (Zinsen, Risiko), holt man sich **Eigenkapital** von vielen Aktionären.

## GmbH (Gesellschaft mit beschränkter Haftung)
Das **Stammkapital** beträgt **mindestens 25.000 €**. Anteile kann man nur mit **notariellem Vertrag** übertragen (anders als Aktien). Gedacht für **kleine und mittlere Unternehmen**. Organe: **Gesellschafterversammlung** und **Geschäftsführer** (muss kein Gesellschafter sein), ein Aufsichtsrat ist optional.

## UG (haftungsbeschränkt)
Die „Mini-GmbH“, eingeführt mit der **GmbH-Novelle 2008** (§ 5a GmbHG). Gründung schon mit **1 €** Stammkapital, sofort bar einzuzahlen (**keine Sacheinlagen**). Pflicht: jedes Jahr **mindestens 25 % des Jahresüberschusses** zurücklegen, bis zusammen mit dem Stammkapital **25.000 €** erreicht sind – dann kann sie eine GmbH werden.

## KGaA (Kommanditgesellschaft auf Aktien)
Eine **Kombination aus AG und KG**: mindestens ein **Komplementär**, der unbeschränkt haftet und leitet, und **Kommanditaktionäre**, die nur mit ihrer Aktie haften.

## SE (Societas Europaea)
Die **europäische AG**, erleichtert **grenzüberschreitendes** Arbeiten. Grundkapital **mindestens 120.000 €**. Sie kann ihren Sitz **ohne Auflösung** in ein anderes EU-Land verlegen. Wahl zwischen **dualistischem** System (Vorstand + Aufsichtsrat, wie die deutsche AG) und **monistischem** System (ein **Board of Directors**, wie in den USA).

Merkreihe Mindestkapital: **UG 1 € · GmbH 25.000 € · AG 50.000 € · SE 120.000 €**.` },

    eg: { t: 'Genossenschaft und Stiftung', k: 'r', kw: ['Genossenschaft', 'eG', 'Stiftung', 'Destinatär', 'Nachschuss', 'Generalversammlung'], x: `
## Genossenschaft (eG)
Eine Gesellschaft mit eigener Rechtspersönlichkeit, die **ihre Mitglieder fördern** will – bei deren Erwerb oder Haushaltsführung – durch einen **gemeinsamen Geschäftsbetrieb** (§ 1 GenG). Sie will also nicht in erster Linie Gewinn für Investoren, sondern ihren Mitgliedern helfen.

- Beispiele: **Volksbanken** (Kreditgenossenschaft), **Winzer- oder Molkereigenossenschaften**, **Baugenossenschaften** (günstige Wohnungen für Mitglieder)
- **Jedes Mitglied hat eine Stimme** – egal wie viel Geld es eingezahlt hat (anders als bei der AG: eine Stimme pro Aktie)
- **Kein festes Nennkapital**: Es schwankt, wenn Mitglieder ein- oder austreten
- Gründung mit **mindestens 3 Personen**, Eintrag ins **Genossenschaftsregister**
- Organe: **Generalversammlung**, **Aufsichtsrat**, **Vorstand**
- Haftung zuerst mit dem Genossenschaftsvermögen; in der Insolvenz kann es eine **Nachschusspflicht** der Mitglieder geben

## Rechtsfähige Stiftung des privaten Rechts
Keine Vereinigung von Personen, sondern **verselbständigtes Vermögen**: Ein Stifter gibt Geld oder Firmenanteile in eine Institution, die damit einen **von ihm festgelegten Zweck** verfolgt. Sie hat **keine Mitglieder**, nur **Begünstigte (Destinatäre)**. Organ ist der **Vorstand**. Großer Vorteil: Der Zweck wird **auch nach dem Tod des Stifters** weiterverfolgt.` },

    typen: { t: 'Typendehnung, Typenvermischung, GmbH & Co. KG', k: 'r', kw: ['Typendehnung', 'Typenvermischung', 'GmbH & Co', 'Publikums-KG', 'Einmann-GmbH', 'Durchgriffshaftung', 'Mischform'], x: `
Das Gesetz beschreibt für jede Rechtsform einen **Grundtyp**. In der Praxis wird davon oft abgewichen.

## Typendehnung
Die Zahl der Gesellschafter oder die Verträge weichen **stark vom gesetzlichen Grundtyp** ab:
- **kapitalistische Personengesellschaft**: eine Personengesellschaft mit sehr vielen Gesellschaftern, die nur Geld geben, z. B. eine **Publikums-KG** für Immobilienprojekte
- **personalistische Kapitalgesellschaft**: z. B. die **Einmann-GmbH** – eine GmbH mit nur einem Gesellschafter. Missbraucht er sie betrügerisch, greift die **Durchgriffshaftung**: Er haftet doch mit seinem Privatvermögen.

## Typenvermischung (Mischformen)
Zwei Rechtsformen werden kombiniert, um **Vorteile zu verbinden und Nachteile auszuschalten**. Gründe: **Haftung begrenzen, Steuern sparen, Mitbestimmung, Prüfungs- und Publizitätspflichten**.

## GmbH & Co. KG – das wichtigste Beispiel
Eine KG braucht einen Komplementär, der unbeschränkt haftet. Hier ist dieser Komplementär **keine natürliche Person, sondern eine GmbH**. Die GmbH haftet zwar unbeschränkt – aber eben nur mit ihrem eigenen GmbH-Vermögen. So ist die **Haftung praktisch auf das GmbH-Vermögen beschränkt**, und kein Mensch haftet mit seinem Privatvermögen. Zunehmend gibt es auch die **SE & Co. KG**.` },

    rfwahl: { t: 'Kriterien der Rechtsformwahl und Rechtsformwechsel', k: 'r', kw: ['Rechtsformwahl', 'Innenverhältnis', 'Außenverhältnis', 'Mitbestimmung', 'Publizität', 'Ad-hoc', 'Umgründung', 'Umwandlung', 'stille Reserven', 'Kapitalabzug', 'Parität', 'KapCoRiLiG'], x: `
Bei der Wahl der Rechtsform geht es darum, die Beziehungen **zwischen den Gesellschaftern** (**Innenverhältnis**) und **zwischen Unternehmen und Außenwelt** wie Gläubigern, Kunden, Staat (**Außenverhältnis**) zu regeln.

## Wichtige Kriterien
Leitung und Kontrolle · **Haftung** · Mitbestimmung der Arbeitnehmer · Publizitäts- und Prüfungspflichten · Steuern · Nachfolge/Erbe · Rechnungslegung · Gewinnverteilung · Entnahmen · Anonymität · Flexibilität · **Kapitalbeschaffung**

## Mitbestimmung der Arbeitnehmer
- **arbeitsrechtlich** (Betriebsrat, Arbeitsschutz): gilt **unabhängig von der Rechtsform**
- **unternehmerisch** (Arbeitnehmer sitzen im Aufsichtsrat): hängt von der Rechtsform ab. **500–2.000 Arbeitnehmer → ein Drittel** der Aufsichtsratssitze, **über 2.000 → die Hälfte (Parität)**

## Publizität
Kapitalgesellschaften müssen ihre Zahlen veröffentlichen. Eine börsennotierte AG muss zusätzlich Quartalsberichte erstellen und kursrelevante Nachrichten sofort melden (**Ad-hoc-Publizität**).

## Kapitalbeschaffung
Die **AG** kommt über die Börse leicht an viel Geld. Personenunternehmen leiden unter dem **Kapitalabzugsrisiko**: Wird ein Gesellschafter krank oder lässt sich scheiden, zieht er womöglich sein Geld ab. Das Nennkapital einer Kapitalgesellschaft darf dagegen nicht einfach zurückgezahlt werden.

## Rechtsform wechseln
- **Umgründung**: Das alte Unternehmen wird formell **aufgelöst (liquidiert)** und alles **einzeln** übertragen. Dabei müssen die **stillen Reserven aufgelöst** werden (→ meist Steuern).
- **Umwandlung**: Formwechsel im Ganzen (**Gesamtrechtsnachfolge**), die stillen Reserven können **übertragen** werden.

**Stille Reserven** sind Werte, die nicht in der Bilanz stehen: Ein Grundstück steht z. B. mit 100.000 € in der Bilanz, ist aber heute 300.000 € wert – 200.000 € sind stille Reserve.` },

    ma: { t: 'Unternehmenszusammenschlüsse (M&A)', k: 'm', kw: ['M&A', 'Merger', 'Fusion', 'Konzern', 'Kartell', 'Joint Venture', 'Konsortium', 'Kooperation', 'Konzentration', 'horizontal', 'vertikal', 'konglomerat', 'Rückwärtsintegration', 'Vorwärtsintegration', 'Due Diligence', 'Synergie'], x: `
**M&A** steht für **Mergers & Acquisitions** (Fusionen und Übernahmen): die **Verbindung bisher rechtlich und wirtschaftlich selbständiger Unternehmen** zu größeren Einheiten.

## Nach der Bindungsintensität
**Kooperation** – man arbeitet zusammen, bleibt aber **rechtlich selbständig**:
- **Konsortium**: vertraglich und meist **befristet**, z. B. mehrere Baufirmen für einen Großauftrag
- **Kartell**: nur **vertragliche Absprachen** (über Preise, Mengen), Ziel meist **Wettbewerbsbeschränkung** – meist verboten
- **Joint Venture**: mindestens zwei Firmen gründen ein **gemeinsames, rechtlich selbständiges** Unternehmen

**Konzentration** – Selbständigkeit geht ganz oder teilweise verloren:
- **Konzern**: rechtlich selbständige Unternehmen unter **einheitlicher Leitung** (in der Praxis sehr verbreitet, z. B. VW mit Audi und Porsche)
- **Fusion**: beide geben **rechtliche und wirtschaftliche Selbständigkeit** auf → es entsteht **ein** Unternehmen

## Nach der Richtung
- **horizontal**: gleiche Stufe (Autohersteller kauft Autohersteller) → Konkurrenz ausschalten, Marktmacht
- **vertikal**: vor- oder nachgelagerte Stufe. **Rückwärts** = Richtung **Lieferant** (Autohersteller kauft Reifenfabrik), **vorwärts** = Richtung **Kunde** (Autohersteller kauft Autohaus) → Versorgung und Absatz sichern
- **konglomerat**: ganz andere Branche (Autohersteller kauft Versicherung) → Risiko streuen

## Ziele
Oberziel **langfristige Gewinnmaximierung**; Unterziele: **Rationalisieren** (wirtschaftlicher werden), **Konzentrieren** (Verhandlungsmacht), **Diversifizieren** (Risiken streuen).

## Ablauf
1. Vorbereitung → 2. **Due Diligence** („gebotene Sorgfalt“: der Käufer prüft das Unternehmen genau, um Risiken und einen fairen Preis zu finden) → 3. Vertragsverhandlung und Unterschrift → 4. Vollzug und **Integration** (IT, Organisation zusammenführen, **Synergien** heben: 1 + 1 > 2).` },

    standort: { t: 'Standortwahl', k: 'm', kw: ['Standort', 'harte Faktoren', 'weiche Faktoren', 'One-Stop'], x: `
Die **Standortwahl** ist eine **konstitutive Entscheidung**: Sie wirkt **langfristig** und ist **schwer rückgängig** zu machen (eine Fabrik kann man nicht einfach umziehen).

**Standort** meint den Sitz der **Zentrale** (rechtlicher Sitz, z. B. VW in Wolfsburg) **und** alle anderen Orte, an denen das Unternehmen tätig ist (Werke, Filialen).

## Harte Standortfaktoren – messbar, in Zahlen fassbar
Lage und Verkehrsanbindung, Rohstoffe, Steuern und Subventionen, Kosten (Transport, Lohn, Miete, Grundstück, Energie), Umweltauflagen, Absatzmöglichkeiten, Nähe zu Lieferanten, verfügbare Arbeitskräfte, Kommunikationsnetz

## Weiche Standortfaktoren – schwer messbar
politische Lage, Bevölkerung (Alter, Bildung), Kaufkraft, Konkurrenz, Kooperationspartner, **Lebensqualität** (Kultur, Freizeit, Schulen, Ärzte), **Image** des Standorts

Merkhilfe: Was man auf einer Rechnung findet, ist hart; was man „fühlt“, ist weich.

## Warum liegen Konkurrenten oft direkt nebeneinander?
Aldi, Lidl und Edeka am selben Kreisel: Der Standort ist für alle optimal, Kunden erledigen alles an einem Ort (**One-Stop-Shopping** – ein Synergieeffekt), und die Stadt genehmigt Märkte oft nur in wenigen Gebieten.` },

    liquidation: { t: 'Liquidation', k: 'm', kw: ['Liquidation', 'Insolvenz', 'Sperrjahr', 'i. L.'], x: `
**Liquidation** ist die **freiwillige** Beendigung und Abwicklung eines Unternehmens. Die Eigentümer entscheiden selbst: „Wir hören auf.“ Gegenstück ist die **Insolvenz** – sie ist **unfreiwillig**, weil das Unternehmen seine Rechnungen nicht mehr zahlen kann.

## Ablauf bei einer GmbH
1. Auflösungsbeschluss, Anmeldung beim Handelsregister
2. Bekanntmachung im Bundesanzeiger
3. Die Firma trägt den Zusatz „**i. L.**“ (in Liquidation)
4. Liquidationseröffnungsbilanz
5. Laufende Geschäfte beenden, Gläubiger bezahlen, Vermögen zu Geld machen
6. **Ein Sperrjahr** abwarten (damit sich noch Gläubiger melden können)
7. Restgeld an die Gesellschafter auszahlen, Löschung aus dem Handelsregister` }
  };
})();
