# Blumen Minh, Version 6

Stand 15.12.2026. Lokal: `python3 -m http.server 4327 --bind 127.0.0.1` in diesem Ordner, dann http://localhost:4327
Versionen 1 bis 5 bleiben unverändert daneben (Ports 4322 bis 4326). Sicherung vor der Agent-Runde: ../_sicherungen/blumen-minh-v6-vor-agents-2026-12-15/

## Woher die Teile kommen (Bastis Rückmeldung vom 15.12.)
- Grundlage Version 4 (Hero mit Ladentür, 4,8, Mosaik, „So entsteht Ihr Strauß“, Saison-Monate, Besuch, Fußzeile, Handy-Leiste)
- Aus Version 5: die Auswahl (Galerie + Strauß/Topfpflanze/Gesteck, Größe, Farbpunkte, Anlass, Abholtag, Satz zum Vorlesen) als Abschnitt „Vorbestellen“ und „Für jeden Anlass“ als Querleiste, deren Karten die Vorbestellung ausfüllen
- Farbe: immer hell (kein automatischer Dunkelmodus mehr). Weißer Grund #fbfbf8, dunkelgrüne Schrift #1d3a2c, helles Salbei-Feld hinter „Vorbestellen“, dunkelgrüne Bänder bei Saison und Fußzeile, Rosa für Knöpfe

## Aufbau
Hero, Bewertung, Mosaik, Ablauf, Für jeden Anlass, Vorbestellen, Saison (dunkelgrün), Besuch, Fußzeile.

## Prüfung mit fünf Agents (15.12.), Noten 7 bis 7,5 von 10. Umgesetzt (A und B):
- Trauer-Karte zeigt jetzt den Kranz (vorher Weihnachtsstrauß)
- „So anfragen“ springt so, dass Anruf-Knopf und Satz sichtbar sind; Fokus auf die Überschrift
- Knopf zeigt die Nummer („Anrufen: 01 405 38 60“), Navigation mit Nummer bleibt am Laptop stehen
- „Text kopieren“ entfernt (Festnetz, kein SMS; WhatsApp unbekannt)
- Handy: Mosaik ohne Schiefstand, Monatsleiste nicht abgeschnitten, Leiste unten kürzer und im Besuch-Teil ausgeblendet, Tippflächen 44 px, weißer Farbpunkt mit Rand
- Mitte straffer (Mosaik weniger Streuung und kürzer fixiert, Ablauf kürzer, Bewertung enger), Schrift kräftiger (Boska 400), Fließtext dunkler, Hero-Knöpfe unter dem Text, Hero-Text sagt wie bestellt wird

## Offen, nur Basti oder der Laden kann entscheiden (Punkt D)
- Preise je Größe? Bisher keine, nichts erfinden
- Ungesicherte Angaben vorsichtiger formulieren oder klären: „frühmorgens mit der Lieferung“, „vor Ihren Augen gebunden, ein paar Minuten“, Hochzeit/Trauer/Gestecke als Angebot, Station Strozzigasse „direkt vor dem Laden“, U2/U3 600 m, an Feiertagen geschlossen
- Hero-Foto ist ein KI-Raum mit Stuck und Kronleuchter, vermutlich nicht der echte Laden: echtes Foto besorgen
- Studiofotos (graue Vasen) bewusst behalten, ein Agent fand sie zu kühl
- Hochzeit/Trauer: Satz sagt „Ich hole es morgen ab“, besser wäre ein Beratungstermin (bei Bedarf umbauen)

## Annahmen
Wie Version 4 und 5: Fotos KI-Platzhalter, Angebot und Saisonblumen angenommen, Impressum/Datenschutz Entwürfe.

## Online (seit 15.12.2026)
- Repo (öffentlich): https://github.com/bastthonline-netizen/blumen-minh
- Ansehen: https://bastthonline-netizen.github.io/blumen-minh/ (GitHub Pages, Zweig main)
- noindex gesetzt, damit Google die Probeseite nicht als offizielle Seite des Ladens listet
- Änderungen: committen und pushen, Pages baut automatisch neu
