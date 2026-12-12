# P-CL-006 – Automatisierte Qualitätssicherung (CI) als Voraussetzung paralleler Entwicklung

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | AK-20, D-006 (parallele Agenten), D-005 |
| Dringlichkeit | mittel–hoch (vor der Parallelisierung) |

## Problem
[C] Es gibt keine Tests, kein Linting und keine CI. In WO-001 hat ein einziges Skript bereits einen sichtbaren Fehler gefunden (B-08), den manuelle Prüfungen übersehen hatten. Bei mehreren parallel arbeitenden Agenten ist ohne automatische Prüfungen keine verlässliche Integration möglich.

## Vorgeschlagene Alternative
GitHub Actions bei jedem Pull Request:
1. **E2E-Tests** (Playwright, Chromium + WebKit + Firefox): Grundlage ist `docs/handover/WO-001-browsertests.py`, später je Gebäude.
2. **Vertragstests** für Modul-Manifeste und Ergebnisereignisse (P-CL-002).
3. **Barrierefreiheit** mit axe-core (WCAG 2.1 AA), Schwelle: keine neuen schwerwiegenden Verstöße.
4. **Performance-Budget** (z. B. Lighthouse CI: Ladegröße, LCP, auf gedrosseltem Profil).
5. **Lint/Format** (HTML/CSS/JS) für neuen Code; Altspiele ausgenommen.
6. **Lizenz- und Geheimnisprüfung** (z. B. Lizenz-Header je Modul, Secret-Scanning).
7. **Vorschau-Umgebung** je Pull Request (D-004: Vorschau/Testumgebung), ohne Produktivsetzung.
8. **Manuelle Gerätematrix** als Checkliste vor jeder Abnahme (Touchpad, Tablet, Chromebook, Screenreader).

## Begründung
Kim kann mit CI-Ergebnissen unabhängig und reproduzierbar prüfen. Agenten erhalten sofort Rückmeldung, und Regressionen bei geteiltem Code werden verhindert.

## Vor- und Nachteile
- Vorteile: Verlässliche Integration, nachvollziehbare QS, weniger manuelle Prüfungen.
- Nachteile: Einrichtungsaufwand, Pflege flakiger Tests, CI-Laufzeit.

## Risiken und Abhängigkeiten
Abhängig von der Technologieauswahl (Testframework passt sich an). GitHub-Actions-Kontingent bei öffentlichen Repositories derzeit kostenfrei [A].

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | Grundgerüst 1–2 Tage [A] |
| Kosten | gering |
| Sicherheit | besser (Secret-Scanning, Abhängigkeitsprüfung) |
| Wartbarkeit | deutlich besser |

## Empfehlung
CI-Grundgerüst als eigenen Arbeitsauftrag unmittelbar nach WO-001 und vor dem Machbarkeitsprototyp freigeben.

## Prüfbelege versus Annahmen
- Geprüft [T]: Playwright- und axe-Prüfungen sind im Projekt lauffähig (WO-001, 35/40 bzw. Kontrastbefunde).
- Annahme [A]: Aufwand, Kosten.
