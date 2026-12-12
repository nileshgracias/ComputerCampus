# P-CL-002 – Modulschnittstelle für Lernspiele und Gebäude („Game Module Contract“)

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | D-006 (Baukasten, parallele Entwicklung), AK-06, AK-14, AK-17, P-CL-001 |
| Dringlichkeit | **hoch**: Voraussetzung vor jeder parallelen Gebäudeentwicklung |

## Problem
- [C] Zwischen Spielen und Campus gibt es nur zwei unversionierte `localStorage`-Schlüssel. Die Freischaltlogik ist in `games/index.html` hart codiert. Tastatur und Tipp-Rennen melden gar keinen Fortschritt.
- [C] Bearbeitungen werden direkt in Spieldateien eingefügt (`cc…`-Schicht). Das vermischt Lizenz- und Codeverantwortung.
- [A] Parallele Agenten ohne gemeinsamen Vertrag erzeugen inkompatible Formate.

## Vorgeschlagene Alternative
Ein schmaler, versionierter Vertrag. Plattform und Module kennen sich nur über diesen:
1. **Manifest** je Modul (`module.json`): `id`, `version`, `title`, `world`, `competencies[]`, `requires[]` (Freischaltvoraussetzungen), `devices` (mouse/touchpad/touch/keyboard), `settings` (unterstützte Anpassungen), `license`, `attribution`.
2. **Start** über URL- bzw. Init-Nachricht: Sprache, Einstellungen (Zeitfaktor, Hilfen, reduzierte Bewegung, Schriftgröße), Modus (Übung/Challenge). Keine personenbezogenen Daten an Module.
3. **Ergebnisereignis** (`postMessage` an die Plattform bzw. Rückgabe-URL): `{schema:"cc.result/1", moduleId, mode, passed, perCompetency:{…}, durationMs, startedAt}`.
4. **Plattformdienste**: Fortschritt, Freischaltung, Speicherung (lokal und Sync) liegen ausschließlich in der Plattform. Module speichern nichts Campus-Relevantes selbst.
5. **Einbettung** per eigener Seite oder `iframe` mit Rücksprung. Für übernommene Spiele ein kleiner, gekennzeichneter **Adapter**, der Spielereignisse in Ergebnisereignisse übersetzt.
6. **Vertragstest**: Ein generischer Test startet jedes Modul und validiert das Ergebnisereignis gegen das JSON-Schema.

## Begründung
Damit lassen sich Gebäude unabhängig entwickeln, testen und lizenzieren. Freischaltregeln werden Daten statt Code. Spätere Backends (AK-08/09) und LMS-Anbindungen (D-003, z. B. LTI 1.3/xAPI [A]) setzen auf demselben Ergebnisformat auf.

## Vor- und Nachteile
- Vorteile: Parallelisierbarkeit, lizenzrechtliche Trennung, testbar, Technologie je Modul austauschbar.
- Nachteile: Vorabaufwand für die Spezifikation. Die Einbettung per iframe erfordert Sorgfalt bei Fokus, Tastatur und Barrierefreiheit.

## Risiken und Abhängigkeiten
Abhängig von AK-14 (Spielstände) und AK-17. Risiko: Ein zu früh zu detaillierter Vertrag muss später geändert werden. Gegenmittel: Versionierung (`cc.result/1`), nur Mindestumfang festlegen.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | Spezifikation 1–2 Tage; Adapter je Altspiel 0,5–1 Tag [A] |
| Kosten | gering |
| Sicherheit | besser: `postMessage` mit Herkunftsprüfung, keine personenbezogenen Daten in Modulen |
| Wartbarkeit | deutlich besser |

## Empfehlung
Als Teil von AK-17 durch Kim spezifizieren lassen. Claude liefert einen technischen Entwurf mit JSON-Schemas, wenn freigegeben. Erprobung am Referenzgebäude (P-CL-003).

## Prüfbelege versus Annahmen
- Geprüft [C/T]: Ist-Schnittstellen, Speicherschlüssel und Freischaltlogik (T04).
- Annahme [A]: Aufwandsschätzung, LMS-Standards als Zielbild.
