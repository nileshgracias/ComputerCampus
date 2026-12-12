# P-CL-003 – D-006: senkrechter Durchstich vor vollständiger Außenwelt

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | **D-006 (freigegeben)**, ROADMAP Schritte 2–7, AK-03/04 |
| Dringlichkeit | **hoch**: vor Beginn von Roadmap-Schritt 3 entscheiden |

## Problem
Laut ROADMAP folgen auf den Machbarkeitsprototyp (2) die vollständige Außenwelt mit zehn Gebäuden (3), dann das Referenzgebäude (4), dann der Baukasten (5). [A] Damit entsteht der teuerste Teil (Grafik und Navigation für zehn Gebäude) vor dem Kern (Lernkreislauf, Datenmodell, Fortschritt, Performance im Innenraum). Erkenntnisse aus dem Referenzgebäude, etwa zu Übergängen, Ladezeiten, Barrierefreiheit und Gerätegrenzen, führen dann wahrscheinlich zu Nacharbeit an der Außenwelt. Zehn Gebäude sind zudem fachlich noch nicht spezifiziert (AK-04/05 offen).

## Vorgeschlagene Alternative
D-006 inhaltlich beibehalten, Reihenfolge anpassen:
1. **Machbarkeitsprototyp** (wie geplant), erweitert um messbare Kriterien: Zielgeräte, FPS bzw. Ladezeit, Offline/LAN (P-CL-004), Barrierefreiheit.
2. **Senkrechter Durchstich:** Mini-Campus mit Außenbereich und 2–3 Gebäuden. Davon ist **Maus & Tastatur vollständig** (Innenraum, Stationen, Labrador, Übung/Challenge, Fortschritt, Freischaltung), die anderen sind Platzhalter. Dazu Modulschnittstelle (P-CL-002), lokaler Spielstand und minimaler Sync.
3. Abnahme des Durchstichs auf echten Geräten; Ableitung der **Vorlage** für Gebäude (Akzeptanzkriterien, Checklisten).
4. **Pilot-Parallelisierung:** ein zweites, inhaltlich anderes Gebäude (z. B. EVA oder Daten & Informationen) durch einen Agenten. Danach die Baukasten-Komponenten herauslösen.
5. **Vollständige Außenwelt** mit zehn Gebäuden und breite Parallelisierung.

## Begründung
Risiken früh und billig klären, Wiederverwendbares aus mindestens zwei echten Fällen ableiten und schnell einen im Unterricht nutzbaren Stand erreichen (Feedback von Lehrkräften und Kindern). „Campuswelt zuerst“ bleibt als Leitbild erhalten, nur der vollständige Ausbau verschiebt sich.

## Vor- und Nachteile
- Vorteile: geringeres Nacharbeitsrisiko, frühere Nutzbarkeit, belastbarere Schnittstellen, Agentenprozess wird erprobt, bevor er skaliert.
- Nachteile: Die Gesamtvision (10 Gebäude) ist später sichtbar, Präsentationswirkung am Anfang geringer.

## Risiken und Abhängigkeiten
Erfordert eine Anpassung von D-006 bzw. der ROADMAP durch Nilesh. Abhängig von AK-03/04/05/14/17.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | Gesamtaufwand voraussichtlich geringer (weniger Nacharbeit) [A] |
| Kosten | geringer |
| Sicherheit | neutral, Datenschutzkonzept früher erprobt |
| Wartbarkeit | besser |

## Empfehlung
ROADMAP-Schritte 3 und 4 tauschen bzw. Schritt 3 auf einen Mini-Campus reduzieren. Breite Parallelisierung erst nach erfolgreichem Pilot.

## Prüfbelege versus Annahmen
- Geprüft [C]: ROADMAP, DECISION_LOG D-006, GAME_DESIGN, Stand der Anforderungen (0/20 freigegeben).
- Annahme [A]: Nacharbeitsrisiko und Aufwandsvergleich (Erfahrungswerte).
