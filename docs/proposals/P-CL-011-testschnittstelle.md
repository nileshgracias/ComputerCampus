# P-CL-011 – Stabile Testschnittstelle statt Zugriff auf interne Spielvariablen

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-003) |
| Bezug | WO-003, P-CL-002 (Modulschnittstelle), P-CL-006, AK-17, AK-20 |
| Dringlichkeit | mittel (vor dem Mini-Campus/Referenzgebäude) |

## Problem
[C/T] Die WO-003-Tests müssen Zustand und Aufgabentyp aus globalen Variablen der Spiele lesen (`gameActive`, `ccChallengeAttempts`, `CC_CHALLENGE_TASKS`, `currentChal`, `currentSentence` …). Für die Vollständigkeitsprüfungen F-25 und F-35 setzen sie Aufgaben gezielt per Skript. Das koppelt die Tests an Implementierungsdetails: Jede Umbenennung bricht Tests, auch wenn sich das Verhalten nicht ändert. Eindeutige Selektoren (`data-testid`) fehlen.

## Vorgeschlagene Alternative
1. Für neue Module (P-CL-002): definierte, versionierte Testschnittstelle, z. B. Zustandsereignisse (`cc.state/1`: Modus, Aufgabe, Versuch, Treffer je Kompetenz, Restzeit) und Steuerung nur in Testbuilds (fester Zufalls-Seed statt Aufgabeninjektion).
2. `data-testid`-Attribute für alle prüfrelevanten Bedienelemente.
3. Altspiele: keine Änderung (Lizenz- und Statusgründe). Der Zugriff auf interne Variablen bleibt als dokumentierte Ausnahme in `qa/tests/helpers.mjs` gebündelt.

## Vor- und Nachteile
- Vorteile: robuste Tests, weniger Pflegeaufwand, parallele Agentenentwicklung gegen einen stabilen Testvertrag.
- Nachteile: geringer Mehraufwand je Modul. Testschnittstelle darf im Produktivbetrieb keine Manipulation ermöglichen (nur Lesen bzw. nur Testbuild).

## Risiken und Abhängigkeiten
Abhängig von P-CL-002 und der Technologieentscheidung. Sicherheitsrisiko, wenn Steuerfunktionen produktiv aktiv bleiben. Gegenmaßnahme: Build-Schalter, Vertragstest „im Produktivbuild nicht vorhanden“.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | gering je Modul [A] |
| Kosten | gering |
| Sicherheit | neutral bei Beschränkung auf Testbuilds |
| Wartbarkeit | deutlich besser |

## Empfehlung
In die Spezifikation der Modulschnittstelle (AK-17) aufnehmen.

## Prüfbelege versus Annahmen
- Geprüft [C]: `qa/tests/helpers.mjs`, Tests F-10–F-15, F-25, F-35 greifen auf interne Variablen zu.
- Annahme [A]: Aufwand.
