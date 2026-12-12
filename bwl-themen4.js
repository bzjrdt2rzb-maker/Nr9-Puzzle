/* Rätsel-Rallye – BWL: Grundlagen-Erklärungen, Finanzen, Rechnungswesen, Controlling, Information, Innovation, KI */
(function () {
  'use strict';
  var D = window.RR._det, add = {
    finanz: { t: 'Finanzierung und Investition', k: 'i', kw: ['Finanzierung', 'Investition', 'Beteiligungsfinanzierung', 'Kreditfinanzierung', 'Selbstfinanzierung', 'Rückstellung', 'Außenfinanzierung', 'Innenfinanzierung', 'Eigenfinanzierung', 'Fremdfinanzierung', 'Thesaurierung', 'Vermögensumschichtung', 'Sachinvestition', 'Finanzinvestition', 'gegenläufig'], x: `
- **Finanzierung** = **Bereitstellung finanzieller Mittel**, damit jemand seine Ziele verfolgen kann (z. B. eine Investition). → Woher kommt das Geld?
- **Investition** = **heute Geld hingeben (Auszahlung)**, um **in Zukunft mehr Geld zurückzubekommen (Einzahlungen)**. → Wofür wird das Geld verwendet?

## Die Finanzierungsarten – eine Vier-Felder-Tafel
Zwei Fragen: Kommt das Geld **von außen oder von innen**? Und wird der Geldgeber **Eigentümer (Eigenkapital) oder Gläubiger (Fremdkapital)**?
- **außen + eigen = Beteiligungsfinanzierung**: Eigentümer bringen Geld ein, z. B. durch **neue Aktien** („Wie Leute im Unternehmen investieren können“)
- **außen + fremd = Kreditfinanzierung**: Geld von der Bank („**Bank, bitte gib Geld**“), muss mit Zinsen zurückgezahlt werden
- **innen + eigen = Selbstfinanzierung**: **Gewinn wird nicht ausgeschüttet, sondern wieder investiert** (**Gewinnthesaurierung**)
- **innen + fremd = Rückstellungsbildung**: Geld für **spätere Verpflichtungen** (z. B. Betriebsrenten, Prozesskosten) wird zurückgelegt und kann bis dahin genutzt werden
- dazu Innenfinanzierung durch **Vermögensumschichtung** (z. B. eine nicht benötigte Maschine verkaufen)

Laut Dozent sind **Beteiligungs- und Kreditfinanzierung „die häufigsten“**.

## Investitionsarten
**Sachinvestitionen** (Maschinen, Grundstücke) · **Finanzinvestitionen** (Wertpapiere, Beteiligungen) · **immaterielle Investitionen** (Patente, Lizenzen). Alles zusammen: ein **Unternehmenskauf**.

## Güter und Geld fließen gegenläufig
Das Unternehmen gibt Geld (Auszahlung) und bekommt dafür Produktionsfaktoren; es gibt Produkte und bekommt dafür Geld (Einzahlung). Der Dozent notierte: **„Produkt- und Finanzfluss sind gegenläufig“**. Und: Zahlungsströme von Investitionen gibt es **„nicht nur bei Unternehmen“** – auch ein Studium ist eine Investition (erst zahlen, später mehr verdienen).` },

    zins: { t: 'Aufzinsen, Abzinsen und Kapitalwert', k: 'i', kw: ['Aufzins', 'Abzins', 'Kapitalwert', 'Barwert', 'Kalkulationszins', 'Endwert', 'K₀', 'K0'], x: `
Ein Euro heute ist mehr wert als ein Euro in drei Jahren – denn heute kann man ihn anlegen und Zinsen bekommen.

## Aufzinsen – vom Heute in die Zukunft
**Endwert = Betrag · (1 + i)^t** (i = Zinssatz als Dezimalzahl, t = Jahre)
1.000 € bei 10 %: nach 1 Jahr 1.100 €, nach 2 Jahren 1.210 €, nach 3 Jahren 1.331 € (Zinseszins!).

## Abzinsen – von der Zukunft ins Heute
**Barwert = Betrag ÷ (1 + i)^t**
1.000 €, die man in 1 / 2 / 3 Jahren bekommt, sind heute nur **909 / 826 / 751 €** wert (bei 10 %).

## Kapitalwertmethode (das gängigste Verfahren)
Man zinst **alle Zahlungen** einer Investition auf heute (t₀) ab und addiert sie:
**K₀ = Σ (E_t − A_t) · 1 ÷ (1 + i)^t**
- E_t = Einzahlungen im Jahr t, A_t = Auszahlungen im Jahr t
- i = **Kalkulationszins** (was man anderswo bekommen würde)

**K₀ > 0 → die Investition lohnt sich** (sie bringt mehr als die Alternativanlage). K₀ < 0 → lieber lassen.

Beispiel: Heute −1.000 €, in einem Jahr +1.210 € bei 10 %: K₀ = −1.000 + 1.210 ÷ 1,1 = −1.000 + 1.100 = **+100 €** → vorteilhaft.` },

    kapmarkt: { t: 'Kapitalmarkt und Finanzinvestitionen', k: 'i', kw: ['Kapitalmarkt', 'Anleihe', 'Schuldverschreibung', 'Aktie', 'Derivat', 'vollkommen', 'vollständig', 'informationseffizient', 'Informationseffizienz', 'Portfolio', 'Markowitz', 'Diversifikation', 'Asset Allocation'], x: `
Der **Kapitalmarkt** ist die **Gesamtheit aller Möglichkeiten, frühere gegen spätere Zahlungen zu tauschen** – z. B. heute Geld geben, später mit Zinsen zurückbekommen.

## Drei Arten von Wertpapieren
- **Anleihen (Schuldverschreibungen)**: man leiht dem Unternehmen Geld und bekommt **Zinsen** → zinsabhängige Ansprüche
- **Aktien**: man wird Miteigentümer und bekommt **Gewinnanteile** (Dividende) → gewinnabhängig, **„hohes Risiko“** (Notiz des Dozenten)
- **Derivate** (Optionen, Futures): ihr Wert ist von einem **Basiswert** abgeleitet (Aktie, Währung, Index)

## Vollkommen und vollständig – nicht verwechseln!
- **vollkommener** Kapitalmarkt: Der **Preis** eines Zahlungsstroms ist **für alle gleich und gegeben** – keiner kann ihn beeinflussen. (Dozent: „stimmt nicht fürs meiste“)
- **vollständiger** Kapitalmarkt: **Jeder beliebige Zahlungsstrom** ist handelbar (jede Höhe, jeder Zeitpunkt).

## Informationseffizienz
Ein Markt ist **informationseffizient**, wenn die Preise **alle verfügbaren Informationen vollständig widerspiegeln**. Viele Anleger kaufen unterbewertete und verkaufen überbewertete Aktien, bis der Preis „fair“ ist.

## Portfoliotheorie (Harry Markowitz, Nobelpreis)
Man betrachtet nicht einzelne Aktien, sondern das **ganze Depot (Portfolio)**. Durch **Diversifikation** (Streuung auf verschiedene Aktien) **sinkt das Risiko**: „Nicht alle Eier in einen Korb legen.“

Schritte einer Anlageentscheidung: Anlagepolitik festlegen (Ziele, **Asset Allocation**) → Finanzanalyse → Portfolio zusammenstellen → Performance prüfen.` },

    rewe: { t: 'Rechnungswesen: extern, intern und die Grundbegriffe', k: 'w', kw: ['Rechnungswesen', 'Einzahlung', 'Auszahlung', 'Einnahme', 'Ausgabe', 'Ertrag', 'Aufwand', 'Erlös', 'Kosten', 'Bestandsgröße', 'Stromgröße', 'Geldvermögen', 'liquide Mittel', 'Reinvermögen', 'Finanzbuchhaltung'], x: `
## Zwei Teile des Rechnungswesens
- **extern** (Finanzbuchhaltung): **Jahresabschluss** (Bilanz, GuV) für **Außenstehende** – Banken, Aktionäre, Finanzamt, Mitarbeiter
- **intern** (Betriebsbuchhaltung): **Kosten- und Leistungsrechnung**, Planungsrechnung für das **Management**

## Bestandsgrößen und Stromgrößen
Eine **Bestandsgröße** gilt für einen **Zeitpunkt** (wie viel Wasser ist in der Badewanne?). Eine **Stromgröße** gilt für einen **Zeitraum** (wie viel fließt rein oder raus?). Es gibt **vier Begriffspaare**, jedes gehört zu einem Bestand:

- **Einzahlung / Auszahlung** → Bestand **Zahlungsmittel** (Bargeld + Sichtguthaben = **liquide Mittel**). Es fließt echtes Geld.
- **Einnahme / Ausgabe** → Bestand **Geldvermögen** = Zahlungsmittel + **Forderungen** − **Verbindlichkeiten**. Zählt auch, wenn erst eine Rechnung geschrieben wird.
- **Ertrag / Aufwand** → Bestand **Reinvermögen (Eigenkapital)**. Jeder Wertzuwachs oder -verzehr im Jahresabschluss (GuV).
- **Erlös / Kosten** → **betriebsnotwendiges Vermögen**. Nur, was mit dem **eigentlichen Betriebszweck** zu tun hat.

## Beispiel zum Auseinanderhalten
Du verkaufst im Dezember Ware für 1.000 € auf Rechnung, der Kunde zahlt im Januar.
- Dezember: **Einnahme** (Forderung entsteht) und **Ertrag/Erlös**, aber **keine Einzahlung**
- Januar: **Einzahlung** (Geld kommt aufs Konto), aber keine neue Einnahme (Forderung wird nur zu Geld)

Merkhilfe: Ein-/Auszahlung = **Geld bewegt sich**. Einnahme/Ausgabe = **Geld oder Anspruch darauf**. Ertrag/Aufwand = **Wert für das ganze Unternehmen**. Erlös/Kosten = **Wert nur für den Betriebszweck**.` },

    ergebnis: { t: 'Ordentlich und neutral, Gesamt- und Betriebsergebnis', k: 'w', kw: ['ordentlich', 'neutral', 'betriebsfremd', 'außergewöhnlich', 'periodenfremd', 'Gesamtergebnis', 'Betriebsergebnis', 'Zusatzkosten', 'kalkulatorisch', 'Residualgewinn'], x: `
## Neutral oder ordentlich?
Erträge und Aufwendungen sind **ordentlich**, wenn sie zum **normalen Kerngeschäft** gehören und regelmäßig vorkommen. Sie sind **neutral**, wenn sie
1. **betriebsfremd** sind (nichts mit dem Betriebszweck zu tun: ein Maschinenbauer spekuliert mit Aktien),
2. **außergewöhnlich** sind (Brandkatastrophe) oder
3. **periodenfremd** sind (gehören eigentlich zu einem anderen Jahr, z. B. Steuernachzahlung).

Beispiele:
- neutrale Erträge: Spekulationsgewinne, Schuldenerlass, Verkauf einer Anlage **über** ihrem Buchwert
- ordentliche Erträge: **Umsatzerlöse**, Bestandsmehrung an Fertigprodukten
- neutrale Aufwendungen: Spekulationsverluste, **Brand**, Anlagenverkauf **unter** Buchwert
- ordentliche Aufwendungen: Personal-, Material-, Energieaufwand

## Kosten und Erlöse
- **Kosten** = **bewerteter Verzehr von Gütern und Dienstleistungen**, der **durch die betriebliche Leistungserstellung verursacht** wird
- **Erlöse** = Wert aller Leistungen der **typischen betrieblichen Tätigkeit**

## Gesamtergebnis und Betriebsergebnis
- **Ertrag − Aufwand = Gesamtergebnis** (gesamte Änderung des Eigenkapitals, Gewinn oder Verlust)
- **Erlöse − Kosten = Betriebsergebnis** (nur der betriebliche Teil)

Beispiel der Vorlesung: Ertrag 3.250 − Aufwand 2.000 = **Gesamtergebnis 1.250**. Minus neutrales Ergebnis 250 = ordentliches Ergebnis 1.000. Minus **Zusatzkosten** (kalkulatorische Kosten, die nie bezahlt werden, aber eigentlich anfallen: Zinsen auf das eigene Kapital 600, Unternehmerlohn 180, Miete für eigene Räume 150) = **Betriebsergebnis 70**. Dieser „echte“ Betriebsgewinn ist ein **Residualgewinn** – die Belohnung für das unternehmerische Risiko.` },

    liquiditaet: { t: 'Liquidität, Cashflow, Cash-to-Cash, KLR', k: 'w', kw: ['Liquidität', 'Cashflow', 'Cash-to-Cash', 'C2C', 'Kundenziel', 'Lieferantenziel', 'Realisationsprinzip', 'Kostenart', 'Kostenstelle', 'Kostenträger', 'Kosten- und Leistungsrechnung'], x: `
## Liquidität
Die Fähigkeit, seine **Zahlungsverpflichtungen pünktlich zu erfüllen**. Ein Unternehmen kann Gewinn machen und trotzdem pleitegehen, wenn das Geld zu spät hereinkommt.
- **Kundenziel** = Tage, bis der **Kunde zahlt** (je länger, desto mehr offene Forderungen)
- **Lieferantenziel** = Tage, bis **wir unseren Lieferanten zahlen** (je länger, desto mehr Verbindlichkeiten)

## Cashflow
Eine **Kennzahl**, die **Ein- und Auszahlungen eines Zeitraums gegenüberstellt**. Sie zeigt, wie viel Geld das Unternehmen aus eigener Kraft erwirtschaftet → Aussagen über **Innenfinanzierung und Liquidität**.

## Cash-to-Cash-Periode
Die Zeit zwischen **unserer Zahlung an den Lieferanten** und der **Zahlung des Kunden an uns**:
**C2C = Lagerdauer + Kundenziel − Lieferantenziel**
In dieser Zeit ist unser Geld gebunden. Laut Dozent **„muss möglichst gering gehalten werden“**.
Beispiel: 40 Tage Lager + 30 Tage Kundenziel − 20 Tage Lieferantenziel = **50 Tage**.

## Realisationsprinzip
Ein Ertrag darf erst gebucht werden, wenn das Geschäft **erfolgreich abgeschlossen** ist: Der Nutzen ist sicher, er lässt sich messen, und **Risiken und Nutzen sind auf den Kunden übergegangen** (z. B. Ware ist geliefert).

## Kosten- und Leistungsrechnung (KLR)
Ordnet Kosten ihren **Ursachen** zu, drei Fragen:
- **Kostenarten**: **Welche** Kosten? (Material, Löhne)
- **Kostenstellen**: **Wo** sind sie entstanden? (Abteilung Produktion)
- **Kostenträger**: **Wofür**? (Produkt A)` },

    bilanz: { t: 'Bilanz und GuV', k: 'w', kw: ['Bilanz', 'Aktiva', 'Passiva', 'Anlagevermögen', 'Umlaufvermögen', 'Eigenkapital', 'Fremdkapital', 'GuV', 'Gewinn- und Verlust', 'Gesamtkostenverfahren', 'Jahresabschluss', 'Anhang', 'Lagebericht', 'Stichtag', 'Mittelherkunft', 'Mittelverwendung', 'Forderungen', 'Verbindlichkeiten', 'EBIT', 'Jahresüberschuss'], x: `
Der **Jahresabschluss** nach HGB besteht aus **Bilanz und GuV**; **Kapitalgesellschaften** brauchen zusätzlich **Anhang und Lagebericht**.

## Die Bilanz
Die **Gegenüberstellung von Aktiva (Vermögen) und Passiva (Kapital) zu einem Stichtag** – ein Foto des Unternehmens an einem Tag, z. B. 31.12.
- **Aktiva (links)**: **Wie ist das Geld angelegt?** (Mittelverwendung)
  - **Anlagevermögen**: bleibt lange im Unternehmen – Grundstücke, Gebäude, Maschinen (Sachanlagen), Beteiligungen (Finanzanlagen)
  - **Umlaufvermögen**: kurzfristig – Vorräte, **Forderungen** (Kunden schulden uns Geld), Kasse, Bankguthaben
- **Passiva (rechts)**: **Woher kommt das Geld?** (Mittelherkunft)
  - **Eigenkapital**: von den Eigentümern
  - **Fremdkapital**: von Gläubigern – Bankkredite, **Verbindlichkeiten** (wir schulden Lieferanten Geld), Rückstellungen

**Summe Aktiva = Summe Passiva – muss immer gleich sein!** Jeder Euro Vermögen kommt irgendwoher. Laut Dozent kommt in der Klausur eine **Bilanz aus einem langen Text** dran.

Beispiel: Du gründest mit 10.000 € eigenem Geld und 20.000 € Kredit und kaufst eine Maschine für 25.000 €. Aktiva: Maschine 25.000 + Bank 5.000 = 30.000. Passiva: Eigenkapital 10.000 + Kredit 20.000 = 30.000. ✓

Typische Falle: **Umsatzerlöse** stehen **nicht** in der Bilanz, sondern in der GuV (Zeitraum statt Zeitpunkt).

## GuV (Gewinn- und Verlustrechnung)
Zeigt **für ein Jahr** alle **Erträge** und **Aufwendungen**; der Saldo ist der **Jahresüberschuss** (Gewinn) oder **-fehlbetrag** (Verlust).
**Gesamtkostenverfahren**: Umsatzerlöse ± Bestandsveränderungen + aktivierte Eigenleistungen + sonstige Erträge − Material − Personal − Abschreibungen − sonstige Aufwendungen = **Betriebsergebnis (EBIT)**, dann ± Finanzergebnis und Steuern = **Jahresüberschuss**.` },

    steuern: { t: 'Unternehmenssteuern', k: 'w', kw: ['Umsatzsteuer', 'Mehrwertsteuer', 'Vorsteuer', 'Zahllast', 'Körperschaftsteuer', 'Gewerbesteuer', 'durchlaufender Posten', 'indirekte Steuer', 'direkte Steuer', 'Freiberufler', 'Bestimmungsland'], x: `
## Umsatzsteuer (Mehrwertsteuer)
Wird auf Verkäufe im Inland erhoben: **19 %** allgemein, **7 %** ermäßigt (z. B. Lebensmittel). Sie ist eine **indirekte Steuer**: Das Unternehmen führt sie ans Finanzamt ab (Steuerschuldner), bezahlen tut sie aber der **Endverbraucher** (Steuerträger).

Für Unternehmen ist sie ein **durchlaufender Posten**: Was sie beim Einkauf an Umsatzsteuer zahlen (**Vorsteuer**), ziehen sie von der beim Verkauf kassierten Umsatzsteuer ab. Nur die Differenz, die **Zahllast**, geht ans Finanzamt.
Beispiel: Verkauf für 1.000 € netto → 190 € USt kassiert. Einkauf für 600 € netto → 114 € Vorsteuer gezahlt. **Zahllast = 190 − 114 = 76 €**.

Exporte sind steuerfrei, Importe kosten **Einfuhrumsatzsteuer** (**Bestimmungslandprinzip**: besteuert wird im Land des Verbrauchs).

## Körperschaftsteuer
Die „Einkommensteuer“ **juristischer Personen** (GmbH, AG): **15 %** auf den Gewinn; bei Verlust keine. Eine **direkte Steuer** (Zahler = Träger).

## Gewerbesteuer
Auf den **Gewerbeertrag**, erhoben von der **Gemeinde** (deshalb je nach Ort verschieden, im Schnitt ca. **15 %**). Zahlen **Personen- und Kapitalgesellschaften**, **nicht aber Freiberufler** (Ärzte, Architekten, Steuerberater). Wird **nicht** auf die Körperschaftsteuer angerechnet.

Ergiebigste Steuern 2022: Lohnsteuer (227 Mrd.), Umsatzsteuer (191 Mrd.), …, Gewerbesteuer (70 Mrd.), Körperschaftsteuer (46 Mrd.).` },

    controlling: { t: 'Controlling', k: 'c', kw: ['Controlling', 'Anpassungs- und Innovationsfunktion', 'Zielausrichtungsfunktion', 'Servicefunktion', 'Koordinationsinstrument'], x: `
**Controlling** heißt **nicht einfach „Kontrolle“**. Es ist die **Summe aller Maßnahmen, die die Führungsbereiche Planung, Kontrolle, Organisation, Personalführung und Information so koordinieren, dass die Unternehmensziele optimal erreicht werden**. Ein Controller ist wie ein Navigator, der dem Kapitän (Management) Zahlen und Kurskorrekturen liefert.

## Drei Funktionen
- **Anpassungs- und Innovationsfunktion**: die Führung mit der Umwelt abstimmen (Markt verändert sich → Pläne anpassen)
- **Zielausrichtungsfunktion**: alle Aktivitäten auf die Unternehmensziele ausrichten
- **Service- und Unterstützungsfunktion**: Werkzeuge auswählen, Informationen liefern

## Instrumente
- **übergreifend** (wirken in allen Bereichen): **Budgetierung**, **Kennzahlen- und Zielsysteme**, **Verrechnungs- und Lenkungspreise**
- **isoliert** (nur in einem Bereich): z. B. Kosten- und Erlösrechnung, Investitionsrechnung, Abweichungsanalyse` },

    wert: { t: 'Wertorientierte Führung, Shareholder Value, EVA', k: 'c', kw: ['wertorientiert', 'Shareholder Value', 'Indifferenzbedingung', 'ewige Rente', 'EVA', 'Economic Value Added', 'NOPAT', 'WACC', 'Übergewinn', 'Opportunitätskosten', 'Alternativanlage', 'Unternehmenswert'], x: `
## Wertorientierte Unternehmensführung
Ziel: Entscheidungen so treffen, dass das im Betrieb gebundene **Eigenkapital eine höhere Verzinsung** bringt **als eine vergleichbare Alternativanlage**. Sonst könnten die Eigentümer ihr Geld besser woanders anlegen.

**Opportunitätskosten** = der entgangene Ertrag der **besten Alternative**. Steckst du 100.000 € in deine Firma statt in Aktien mit 7 % Rendite, entgehen dir 7.000 € – das sind deine Opportunitätskosten.

## Shareholder Value
Der **Wert des Unternehmens (bzw. Anteils) aus Sicht des Eigentümers**. Maximierung des Shareholder Value = langfristige Gewinnmaximierung.

## Indifferenzbedingung
**EK · i = E − A**: Der Gewinn aus dem Unternehmen (Erträge − Aufwendungen) ist genau so hoch wie das, was das Eigenkapital in der Alternativanlage gebracht hätte. Dann ist es **egal** (indifferent), ob man investiert.

## Ewige Rente
Eine **zeitlich unbefristete Zahlung in jedes Jahr gleicher Höhe** (z. B. eine gleichbleibende Gewinnausschüttung).
**Unternehmenswert = (E − A) ÷ i**
Beispiel: 80.000 € pro Jahr bei i = 5 % → 80.000 ÷ 0,05 = **1.600.000 €**; bei 8 % → 1.000.000 €; bei 10 % → 800.000 €. Höherer Zins → niedrigerer Wert.

## EVA (Economic Value Added)
Ein **einperiodiges** Modell: Unternehmensergebnis **minus Kapitalkosten** = **betrieblicher Übergewinn**.
**EVA = (E − A) − K · i**
- E − A = **NOPAT** (Gewinn nach Steuern, vor Fremdkapitalzinsen)
- K = gesamtes betriebsnotwendiges Kapital (Eigen- + Fremdkapital)
- i = Mindestverzinsung bzw. Mischzins (**WACC**)
Beispiel: 5.000 − 3.900 = 1.100; Kapitalkosten 10.000 · 0,08 = 800 → **EVA = +300**. **EVA > 0** heißt: Es wurde mehr verdient, als die Kapitalgeber mindestens verlangen.
+ einfach, berücksichtigt Kapitalkosten · − nur ein Jahr betrachtet → Gefahr, sinnvolle Investitionen zu unterlassen` },

    risiko: { t: 'Risikomanagement', k: 'c', kw: ['Risikomanagement', 'Risikoidentifikation', 'Risikobewertung', 'Risikosteuerung', 'Risikokontrolle', 'Chance', 'Schadenshöhe', 'Eintrittswahrscheinlichkeit', 'Tsunami'], x: `
- **Risiko** = eine **negative Abweichung** von einem erwarteten Ergebnis (es kommt schlechter als gedacht)
- **Chance** = eine **positive Abweichung** (es kommt besser als gedacht)
- **Risikomanagement** = **alle Maßnahmen, um einzelne Risiken zu erkennen und bestmöglich zu beherrschen**

## Vier Arbeitsschritte
1. **Risikoidentifikation**: Welche Risiken gibt es wo? (Notiz des Dozenten: „z. B. Tsunami, Politik“)
2. **Risikobewertung**: wie schlimm? → **Verlusthöhe × Wahrscheinlichkeit**
3. **Risikosteuerung**: Gesamtrisiko verringern (vermeiden, versichern, begrenzen)
4. **Risikokontrolle**: Stimmt die Lage noch mit den Annahmen überein?

## Bewertung mit dem Erwartungswert
**Erwartungswert = Eintrittswahrscheinlichkeit w × Schadenshöhe SH**
- 100.000 € Schaden mit 1 % → 1.000 €
- 3 Mio. € mit 1 % → 30.000 €
- 100.000 € mit 30 % → 30.000 €
- 3 Mio. € mit 30 % → **900.000 €** (das gefährlichste Risiko)

## Risikosteuerung
Den Erwartungswert der Risiken auf einen Betrag **begrenzen, der sich am Eigenkapital orientiert** – denn das Eigenkapital ist der Puffer, der Verluste auffangen muss. Beispiel: Eigenkapital 1 Mio. €, vertretbar sind 40 % → Risiken dürfen höchstens 0,4 Mio. € ausmachen.` },

    budget: { t: 'Budgetierung, Kennzahlen, BSC, Verrechnungspreise', k: 'c', kw: ['Budget', 'Kennzahl', 'KPI', 'ROI', 'Return on Investment', 'Du-Pont', 'Umsatzrentabilität', 'Kapitalumschlag', 'EBITDA', 'Balanced Scorecard', 'BSC', 'ROCE', 'Verrechnungspreis', 'Profitcenter', 'Top-Down-Budget', 'Bottom-Up-Budget'], x: `
## Budget und Budgetierung
Ein **Budget** ist eine **vorgegebene Wertgröße** (meist ein Geldbetrag), die der Verantwortliche **einhalten muss** – z. B. „Marketing darf 200.000 € ausgeben“. **Budgetierung** ist das **Erstellen und Kontrollieren** von Budgets.
Funktionen: **Planung**, **Koordination** (Engpässe früh sehen), **Motivation**, **Kontrolle** (Soll-Ist-Vergleich).
Top-Down: aus Planbilanz und Plan-GuV werden Bereichsbudgets abgeleitet. Bottom-Up: aus dem Absatzbudget über Produktion und Beschaffung zur Planbilanz.

## Kennzahlen (KPI)
Zahlen, die **messbare Sachverhalte in aussagekräftiger, komprimierter Form** wiedergeben.

**ROI (Return on Investment)** = Gewinn ÷ Gesamtkapital = **Umsatzrentabilität × Kapitalumschlag** = (G ÷ U) · (U ÷ GK). Das ist das **Du-Pont-System**.
Beispiel: Gewinn 50.000, Umsatz 500.000, Kapital 250.000 → 10 % · 2 = **20 %**.

- **EBIT** = Gewinn **vor Zinsen und Steuern** (operativer Gewinn)
- **EBITDA** = zusätzlich **vor Abschreibungen** – gut zum Vergleichen von Firmen

## Balanced Scorecard (BSC)
Soll eine **Balance** schaffen zwischen strategischen und operativen, externen und internen, kurz- und langfristigen, Zahlen- und Qualitätsgrößen, Vergangenheit und Zukunft. **Vier Perspektiven**: **Finanzen** (z. B. ROCE) ← **Kunden** (Kundentreue) ← **interne Prozesse** (Durchlaufzeit) ← **Lernen und Innovation** (Wissen der Mitarbeiter).
**ROCE** = Jahresüberschuss ÷ betriebsnotwendiges Kapital.

## Verrechnungspreise und Profitcenter
Bei stufenweiser Fertigung teilt man das Unternehmen in **Profitcenter** (Abteilungen mit eigenem Gewinn). Liefert Stufe I an Stufe II, wird intern ein **Verrechnungspreis** berechnet. So sieht man, **wo Wert geschaffen wird**.` },

    info: { t: 'Informationswirtschaft und Informationssysteme', k: 'n', kw: ['Informationswirtschaft', 'IuK', 'analytische Informationssysteme', 'analytisches', 'operative Informationssysteme', 'MIS', 'Management-Informationssystem', 'ERP', 'Enterprise Resource', 'Data Warehouse', 'Reporting', 'Berichtswesen', 'Standardbericht', 'Abweichungsbericht', 'Bedarfsbericht', 'PPS', 'vertikale Integration', 'horizontale Integration'], x: `
**Aufgabe der Informationswirtschaft**: allen Beteiligten **zweckdienliche Informationen** zur bestmöglichen Zielerreichung liefern. Dabei wägt man **Informationsnutzen** (bessere Entscheidung) gegen **Informationskosten** ab. Leitfrage (Notiz des Dozenten): **Welche** Informationen, **wann**, **wo**, in **welcher Form**, für **wen**?

## Analytische und operative Systeme
- **analytische Informationssysteme** (z. B. **MIS** = Management-Informationssystem): liefern der **oberen und mittleren Führung** Daten für **strategische und taktische** Planung und Kontrolle – Berichte und Kennzahlen zu Markt, Kunden, Finanzen
- **operative Informationssysteme**: liefern Daten zur Steuerung **programmierbarer (Routine-)Entscheidungen** in einem Funktionsbereich – z. B. **PPS** (Produktionsplanung und -steuerung), Warenwirtschaft, Bestellwesen, **ERP**

## ERP (Enterprise Resource Planning)
**Bereichsübergreifende Software, die die operativen Prozesse steuert und auswertet** (z. B. SAP). Ein Auftrag geht ins Modul Vertrieb → Lager prüft den Bestand → fehlt etwas, entsteht ein Produktionsauftrag. Alle Bereiche arbeiten mit denselben Daten (**horizontale Integration**).

## Vertikale Integration – von der Basis zur Entscheidung
1. Jeder Geschäftsvorfall erzeugt Daten → 2. Daten auswählen und vereinheitlichen → 3. Speichern im **Data Warehouse** (zentrales Datenlager, „Stausee“) → 4. Berichte erstellen

## Reporting (Berichtswesen)
Systematische Aufbereitung von Informationen für die Führung, z. B. für den **Soll-Ist-Vergleich**. Berichtsarten: **Standardbericht** (regelmäßig, z. B. wöchentliche Umsätze), **Abweichungsbericht** (bei Abweichungen, mit Ursachen), **Bedarfsbericht** (auf Anfrage, z. B. vor einem Firmenkauf).` },

    innovation: { t: 'Innovationsmanagement', k: 'n', kw: ['Innovation', 'Schumpeter', 'schöpferische Zerstörung', 'inkrementell', 'radikal', 'disruptiv', 'Innovator', 'Kodak', 'First Mover', 'Late Mover', 'Open Innovation', 'Closed Innovation', 'S-Kurve', 'Hype Cycle', 'Gartner', 'Prozessinnovation', 'Lock-in', 'Free-Rider', 'Kannibal'], x: `
**„Innovation ist schöpferische Zerstörung“** (Schumpeter) – das Neue verdrängt das Alte (Pferdekutsche → Auto, iPod + Handy → Smartphone).

**Innovation = Erfindung + Verwertung**: Eine Erfindung allein reicht nicht, man muss damit auch Geld verdienen. **Innovationsmanagement** ist die **systematische Planung, Steuerung und Kontrolle** von Innovationen.

## Innovationsarten
**Produkt**- (neue Ware) · **Service**- (neue Dienstleistung) · **Geschäftsmodell**- (Leasing statt Kauf, Software als Abo) · **Prozessinnovation** (interne Abläufe besser machen)

Prozess: Idee → Bewertung (Machbarkeit) → Entwicklung → Test → Markteinführung

## Wie neu ist es?
- **inkrementell**: schrittweise Verbesserung (bessere Handykamera), **geringe Unsicherheit**, früh am Markt sein ist wichtig
- **radikal**: etwas komplett Neues (das erste iPhone), **hohe Unsicherheit**, der richtige Zeitpunkt ist wichtig
- **disruptiv**: verdrängt ein bestehendes Produkt komplett; anfangs oft „schlechter“, aber billiger und einfacher

## Innovator's Dilemma und Kodak
Etablierte Firmen scheitern oft **nicht an schlechtem Management**, sondern weil sie **vernünftig auf ihre besten Kunden und Margen achten** und neue Märkte unterschätzen. **Kodak** war Marktführer bei Filmen, baute **1975** intern die erste Digitalkamera, hielt aber aus Angst vor **Kannibalisierung** (das Neue frisst das Alte) an der Analogfotografie fest – **2012 insolvent**. Steve Jobs: „If we don't cannibalize ourselves, someone else will.“

## First Mover oder Late Mover?
- **First Mover** (als Erster am Markt): + hoher Marktanteil, **Lock-in** (Kunden bleiben hängen), höhere Preise, Erfahrungskurve, Standards setzen, Patente · − hohes Risiko
- **Late Mover** (später): + **Free-Rider-Effekte** (Markt existiert schon), aus Fehlern anderer lernen, geringere F&E-Kosten · − Markt besetzt

## Weitere Begriffe
- **Closed Innovation**: alles intern · **Open Innovation**: Kunden, Hochschulen, andere Firmen werden einbezogen
- **S-Kurve**: Jede Technologie stößt an eine Leistungsgrenze und wird von einer neuen abgelöst
- **Gartner Hype Cycle**: Auslöser → **Gipfel der überzogenen Erwartungen** → **Tal der Enttäuschungen** → Pfad der Erleuchtung → Plateau der Produktivität
- Flops: Windows Vista, Segway, Crystal Pepsi` },

    gm: { t: 'Geschäftsmodelle und Werkzeuge', k: 'n', kw: ['Geschäftsmodell', 'Value Proposition', 'Nutzenversprechen', 'Design Thinking', 'Business Model Canvas', 'Canvas', 'Pay-by-the-hour', 'SaaS', 'Build-to-Order'], x: `
Ein **Geschäftsmodell** beschreibt, **wie ein Unternehmen funktioniert und wie es Geld verdient**. Es ist oft so wichtig wie das Produkt selbst.

Beispiele aus der Vorlesung:
- **IKEA**: Kunden transportieren und montieren selbst → günstiger
- **Dell**: Verkauf **ohne Zwischenhändler**, Computer erst nach Bestellung gebaut (**Build-to-Order**)
- **Rolls-Royce**: verkauft keine Flugzeugturbinen, sondern **Betriebsstunden** („Pay-by-the-hour“)
- **Schindler**: Aufzüge nur mit Wartungsvertrag
- **Salesforce**: Software als Abo aus der Cloud (**SaaS** = Software as a Service)
- **MyTaxi**: Taxi per App bestellen und bezahlen

## Value Proposition (Nutzenversprechen)
**Welchen Nutzen** verspricht das Unternehmen seinen Kunden? Skype: „Wherever you are, wherever they are, Skype keeps you together.“

## Werkzeuge
- **Design Thinking**: Verstehen → Beobachten → Standpunkt definieren → Ideen finden → Prototyp bauen → Testen
- **Value Proposition Canvas**: links das Angebot (Produkte, **Gain Creators** = was Freude macht, **Pain Relievers** = was Schmerzen lindert), rechts das Kundenprofil (Customer Jobs, Gains, Pains)
- **Business Model Canvas**: **9 Felder** – Schlüsselpartner, Schlüsselaktivitäten, Schlüsselressourcen, Wertangebot, Kundenbeziehungen, Kanäle, Kundensegmente, Kostenstruktur, Einnahmequellen` },

    ki: { t: 'Künstliche Intelligenz: Begriffe, Stärken, Grenzen', k: 'k', kw: ['KI', 'Künstliche Intelligenz', 'KI-System', 'maschinelles Lernen', 'Deep Learning', 'generative', 'LLM', 'KI-Agent', 'Halluzination', 'Black Box', 'Bias', 'Korrelation', 'garbage', 'Dartmouth', 'Deep Blue', 'Transformer', 'Basisinnovation', 'Querschnittstechnologie'], x: `
## Was ist ein KI-System? (EU AI Act, Art. 3)
Ein **maschinengestütztes System, das aus Eingaben ableitet, wie es Vorhersagen, Inhalte, Empfehlungen oder Entscheidungen erzeugt**. Es arbeitet mit unterschiedlicher **Autonomie** und kann sich nach dem Start **anpassen**.

Unterschied: **Klassische Software** folgt festen Wenn-dann-Regeln (Regeln + Daten → Ergebnis). **Maschinelles Lernen** lernt die Regeln selbst aus Beispielen (Daten + Ergebnisse → Modell).

## Begriffe ineinander geschachtelt
**KI** (Oberbegriff) ⊃ **maschinelles Lernen** (Muster aus Daten) ⊃ **Deep Learning** (vielschichtige neuronale Netze) ⊃ **generative KI** (erzeugt neue Inhalte; **LLMs** = große Sprachmodelle wie ChatGPT, Claude, Gemini). **KI-Agenten** nutzen generative KI, um **mehrschrittige Aufgaben mit Werkzeugen selbstständig** zu erledigen.

## Stärken und Grenzen
Stärken: Muster erkennen, schnell und rund um die Uhr, Prognosen, Texte und Code erzeugen, Bedienung in natürlicher Sprache.
Grenzen:
- **Halluzinationen**: erfundene, aber überzeugend klingende Antworten
- **Korrelation statt Kausalität**: erkennt Zusammenhänge, nicht Ursachen
- **„Garbage in, garbage out“**: schlechte Daten → schlechte Ergebnisse
- **Bias**: Verzerrungen aus den Trainingsdaten
- **Black Box**: man sieht nicht, wie das Ergebnis zustande kommt
- Kosten für Rechenleistung, Energie, Lizenzen

## Drei Stufen
1. **Assistieren** (Mensch fragt, KI antwortet) → 2. **Unterstützen** (KI schlägt vor, Mensch entscheidet) → 3. **Handeln/Agent** (KI plant und führt aus). Mehr Autonomie → mehr Kontrolle nötig.

## KI als Basisinnovation
Wie Dampfmaschine, Strom, Internet eine **Querschnittstechnologie**. Zeitstrahl: **1956** Dartmouth-Konferenz (Begriff „Artificial Intelligence“) · **1997** Deep Blue schlägt Kasparow · **2012** Durchbruch Deep Learning · **2017** Transformer · **2022** ChatGPT · **2025/26** KI-Agenten.` },

    kiwirt: { t: 'KI in Unternehmen: Verbreitung, Erlösmodelle, Funktionsbereiche', k: 'k', kw: ['Bitkom', 'nutzerbasiert', 'nutzungsbasiert', 'ergebnisbasiert', 'seat', 'Predictive Maintenance', 'prädiktiv', 'präventiv', 'reaktiv', 'E-Rechnung', 'Klarna', 'SAP', 'Wertschöpfungskette', 'Taylorismus 2.0', 'Agentic'], x: `
## Verbreitung
Bitkom (2026, ab 20 Mitarbeitern): **57 %** der Unternehmen nutzen KI (2025: 36 %, 2024: 20 %). Andere Studien kommen auf andere Zahlen, weil **Definition, Stichprobe und Zeitpunkt** verschieden sind → **Studien kritisch lesen**. Auf der Diffusionskurve hat KI allgemein die **späte Mehrheit** erreicht, generative KI (ca. 25 %) die **frühe Mehrheit**. Laut Gartner werden **über 40 % der Agenten-Projekte** bis Ende 2027 abgebrochen.

## Erlösmodelle im Wandel (Softwareanbieter)
- **nutzerbasiert** (pro Nutzer/„Seat“ und Monat): planbar – aber wenn KI-Agenten Arbeit übernehmen, gibt es **weniger Nutzer**
- **nutzungsbasiert** (pro Anfrage, Datenmenge): skaliert, für Kunden schwer planbar
- **ergebnisbasiert** (pro gelöstem Ticket): der Anbieter trägt das Risiko
Trend: **Bezahlung für Ergebnisse statt für Zugänge**. Das ist das **Innovator's Dilemma der Softwareanbieter** (Beispiel SAP: Aktie stark gefallen, obwohl das Cloud-Geschäft wächst).

## KI in den Funktionsbereichen
- **Beschaffung**: bessere Bedarfsprognose → weniger Unsicherheit → niedrigerer Sicherheitsbestand → **weniger Kapitalbindung**
- **Produktion – Instandhaltung**: **reaktiv** (reparieren, wenn kaputt), **präventiv** (feste Intervalle, Teile oft zu früh getauscht), **prädiktiv / Predictive Maintenance** (Sensoren + KI sagen den Ausfall voraus)
- **Personal**: Bewerbervorauswahl – Risiko **Bias** (Amazon stoppte 2018 ein Tool, das Frauen benachteiligte); Recruiting gilt als **Hochrisiko-KI**
- **Rechnungswesen**: **E-Rechnung** – Empfang Pflicht ab 1.1.2025, Versand ab 2027/2028
- **Service**: Lehrstück **Klarna** – 2024 ersetzte KI ~700 Servicekräfte, 2025 litt die Qualität → **Effizienz ≠ Effektivität**

## Kapitalwert eines KI-Projekts
Bei 10 % Zins: −250 / 50 / 90 / 100 / 100 T€ → **C₀ = +13,3 T€** (knapp vorteilhaft). Dauert der Anlauf ein Jahr länger → **−19,8 T€**. Kritisch: Anlaufzeit, Akzeptanz, laufende Kosten.

## Organisation und Arbeit
**„Taylorismus 2.0“**: KI übernimmt standardisierbare Teilaufgaben, Menschen bleiben für Ausnahmen und Urteil zuständig.` },

    aiact: { t: 'EU AI Act, Verzerrungen und wer entscheidet', k: 'k', kw: ['AI Act', 'Hochrisiko', 'Social Scoring', 'Transparenzpflicht', 'Automation Bias', 'Human in the Loop', 'begrenzte Rationalität', 'Simon', 'DSGVO', 'Ankereffekt', 'Tragweite'], x: `
## EU AI Act – risikobasiert
- **unannehmbares Risiko → verboten**: Social Scoring, Emotionserkennung am Arbeitsplatz
- **hohes Risiko → strenge Pflichten**: **Recruiting**, Kreditwürdigkeit, Bildung
- **begrenztes Risiko → Transparenz**: Chatbots und Deepfakes müssen gekennzeichnet sein
- **minimales Risiko → keine Pflichten**: Spamfilter, Spiele
In Kraft seit 1.8.2024, schrittweise gültig. Bußgelder bis **35 Mio. € oder 7 % des weltweiten Umsatzes**.

## Wer entscheidet? (Tragweite × Strukturiertheit)
- hohe Tragweite, unstrukturiert → **Mensch entscheidet**, KI als Sparringspartner (Strategie, Standortwahl)
- hohe Tragweite, strukturiert → **KI schlägt vor, Mensch genehmigt** (Kreditvergabe)
- geringe Tragweite, unstrukturiert → **KI als Assistent** (Textentwürfe)
- geringe Tragweite, strukturiert → **automatisieren** (Rechnungsprüfung, Mahnwesen)

Der Homo oeconomicus hätte vollständige Information; in der Realität gilt **begrenzte Rationalität** (Herbert **Simon**). KI verarbeitet mehr Informationen, beseitigt aber **keine Ungewissheit** → die **Verantwortung bleibt beim Menschen**.

## Verzerrungen
- menschlich: **Ankereffekt**, Bestätigungsfehler, Verlustaversion, Müdigkeit
- maschinell: Trainingsdaten-Bias, Halluzinationen, Scheingenauigkeit, veraltetes Wissen
- im Zusammenspiel: **Automation Bias** = zu viel Vertrauen in die KI
Gegenmittel: **Human in the Loop** mit echter Entscheidungsbefugnis, Vier-Augen-Prinzip, Quellen verlangen, Stichproben.` }
  };
  for (var k in add) D.T[k] = add[k];
})();
