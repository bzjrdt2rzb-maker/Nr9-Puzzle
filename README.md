# Rätsel-Rallye

Eine Kette aus zufälligen Minispielen im Browser: Jedes Rätsel wird neu erzeugt, die Reihenfolge ist zufällig, und die Rätsel werden mit der Zeit schwerer.

Spielen: <https://bzjrdt2rzb-maker.github.io/Nr9-Puzzle/>
Teil der [Spielesammlung](https://bzjrdt2rzb-maker.github.io/Nr5-spielesammlung/).

## Modi

- **Sprint** – 5 Minispiele
- **Rallye** – 10 Minispiele (empfohlen)
- **Marathon** – 20 Minispiele
- **Endlos** – so lange du willst
- **Einzeln üben** – jedes Minispiel direkt auf Leicht, Mittel oder Schwer

Jedes gelöste Rätsel gibt Punkte plus Tempo-Bonus (bis zu drei Sterne). Wer festhängt, kann **neu mischen** (neues Rätsel, Zeit läuft weiter) oder **überspringen** (0 Punkte). Rekorde werden im Browser gespeichert.

## Die 23 Minispiele

| Spiel | Worum es geht |
| --- | --- |
| Alle Lampen an | Lampen schalten sich und ihre Nachbarn um |
| Schiebepuzzle | 3×3 bzw. 4×4 Teile in die richtige Reihenfolge schieben |
| Wasserleitung | Rohre drehen, bis alles mit der Quelle verbunden ist |
| Paare finden | Memory mit eigenen Symbolen |
| Klangfolge | Leucht- und Tonfolge nachspielen |
| Farbcode knacken | Geheimen Farbcode mit Hinweisen erraten |
| Kopfrechnen | Fünf Aufgaben hintereinander |
| Farbröhren | Kugeln nach Farben sortieren |
| Eins ist anders | Das abweichende Symbol finden |
| Zahlenjagd | Zahlen so schnell wie möglich der Reihe nach antippen |
| Muster merken | Aufleuchtende Felder merken und nachtippen |
| Labyrinth | Zufälliges Labyrinth, Pfeiltasten / Wischen / Pfeilknöpfe |
| Drehbild | Verdrehte Bildteile (Eule, Ballon, Rakete) richtig drehen |
| Buchstabensalat | Wort aus durcheinandergewürfelten Buchstaben bilden |
| Bilderrätsel | Nonogramm mit Zahlenhinweisen |
| Mini-Sudoku | 4×4 bzw. 6×6 |
| Hütchenspiel | Die Kugel unter den vertauschten Hütchen verfolgen |
| Uhr stellen | Zeiger auf eine Uhrzeit stellen (schwer: „Viertel vor acht“) |
| Wie viele? | Bestimmte Symbole schnell zählen |
| Spiegelbild | Ein Muster gespiegelt nachmalen |
| Glühwürmchen | Aufleuchtende Glühwürmchen schnell antippen |
| Waage | Aus Waagen im Gleichgewicht Gewichte umrechnen |
| Ein-Strich-Weg | Einen Weg ziehen, der jedes Feld genau einmal besucht |

## Technik

Ohne Build-Schritt: `index.html`, `style.css`, `game.js` (Menü, Runden, Punkte, Ton) und `games.js` (alle Minispiele, angemeldet über `RR.register()`).
Alle Grafiken sind SVG, alle Töne werden per WebAudio erzeugt. Komplett per Tastatur, Maus oder Touch spielbar; „Animationen aus“ reduziert Bewegung.

Neues Minispiel hinzufügen: in `games.js` ein weiteres `reg({ id, name, short, how, c, par, make })` anlegen und in `index.html` ein Symbol `g-<id>` ergänzen.

## Veröffentlichen (GitHub Pages)

Repo → *Settings* → *Pages* → *Source: Deploy from a branch* → Branch mit `index.html` wählen → *Save*.
