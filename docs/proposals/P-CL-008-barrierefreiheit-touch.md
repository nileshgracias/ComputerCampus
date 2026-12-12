# P-CL-008 – Barrierefreiheit und Touch-Unterstützung als Querschnittsanforderung

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | AK-11 (Nachteilsausgleich), AK-18, D-004; Plattformziel „Windows, Notebooks, Chromebooks, Tablets“ |
| Dringlichkeit | mittel (als Akzeptanzkriterium vor dem Referenzgebäude festlegen) |

## Problem
- [C/T] Ziehen nur per Mausereignis (B-04). Touchgeräte voraussichtlich ausgeschlossen [A].
- [C] Feste Zeitlimits ohne Anpassung (WCAG 2.2.1 „Timing Adjustable“), widerspricht dem Nachteilsausgleich.
- [C] Im Übungsmodus gibt es Wellen „Achte auf die Farbe“, bei denen die Aufgabe nur über Farbe erkennbar ist (WCAG 1.4.1).
- [C] Keine Berücksichtigung von `prefers-reduced-motion`; viele Animationen.
- [T] axe-core: Kontrastmängel auf Startseite (15), Übersicht (5) und in den Spielen (je 2).
- [A] Tastaturspiele hängen von physischer QWERTZ-Tastatur und `keydown`-Ereignissen ab. Bildschirmtastaturen liefern diese oft nicht.

## Vorgeschlagene Alternative
1. Zielstandard **WCAG 2.1 AA** (bzw. BITV 2.0 als Orientierung) für Plattform und neue Module als Akzeptanzkriterium.
2. **Pointer Events** statt Maus-Ereignissen für alle neuen Interaktionen. Gerätespezifische Stationen ausdrücklich deklarieren (Manifest `devices`).
3. Zentrale **Einstellungen** (Zeitfaktor, Hilfen, reduzierte Bewegung, Kontrast, Schriftgröße), über die Modulschnittstelle weitergegeben.
4. Farbe nie als einziges Unterscheidungsmerkmal (Form, Symbol oder Text ergänzen).
5. Für Tablets: eigene Touch-Station (Tippen, Langes Drücken, Wischen, Ziehen) statt Maus- bzw. Touchpad-Training; Texteingabe über `input`/`beforeinput` statt `keydown`.

## Begründung
Nachteilsausgleich (D-004) und Plattformunabhängigkeit sind beschlossene Ziele. Nachträgliche Barrierefreiheit ist erheblich teurer als eingeplante.

## Vor- und Nachteile
- Vorteile: breitere Nutzbarkeit, rechtliche Anforderungen im öffentlichen Bereich [A], bessere Qualität für alle.
- Nachteile: zusätzlicher Konzeptions- und Testaufwand je Modul.

## Risiken und Abhängigkeiten
3D-Darstellung erschwert Barrierefreiheit (siehe P-CL-009). Abhängig von AK-18 und P-CL-002.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | mittel, laufend |
| Kosten | gering–mittel |
| Sicherheit | neutral |
| Wartbarkeit | besser (zentrale Einstellungen) |

## Empfehlung
Punkte 1–4 als verbindliche Akzeptanzkriterien in AK-18 aufnehmen. Punkt 5 als fachliche Entscheidung (offene Frage 3 im Bericht).

## Prüfbelege versus Annahmen
- Geprüft [C/T]: Ereignistypen im Quelltext, axe-Ergebnisse (nur Startzustände), Farbcodierung im Code.
- Annahme [A]: Verhalten realer Touchgeräte und Bildschirmtastaturen; rechtliche Pflichten.
