# P-CL-012 – Härtung der CI: Branch-Schutz, gepinnte Actions, Abhängigkeitsaktualisierung, Vorschau

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh (Repository-Einstellungen nur durch Nilesh) |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-003) |
| Bezug | WO-003 („Branch-Schutz-/Vorschau-Einstellungen gesondert beantragen“), D-004 (Vorschau/Testumgebung), D-005, AK-20 |
| Dringlichkeit | mittel |

## Problem
- [C] Ohne Branch-Schutz kann `main` trotz rotem QA-Status geändert werden. Die Freigabesperre aus D-014/AK-20 ist dann nicht technisch durchgesetzt.
- [C] Der Workflow nutzt Actions über Versions-Tags (`actions/checkout@v4` usw.). Tags sind veränderlich, gepinnte Commit-SHAs sind sicherer.
- [C] Für die npm-Abhängigkeiten der QA ist keine automatische Sicherheitsaktualisierung eingerichtet.
- [C] GitHub Pages bietet je Repository nur eine Seite. Vorschauen je Pull Request gibt es bisher nur als herunterladbares Artefakt.

## Vorgeschlagene Alternative (Antrag auf Einstellungen)
1. **Branch-Schutz für `main`:** Pull Request erforderlich; erforderliche Statusprüfung „Gesamtstatus“ (Job `summary` im Workflow QA); keine direkten Pushes; keine Force-Pushes; Freigabe durch Nilesh. Hinweis: Solange B-08, R-01 und die Lizenzprüfungen rot sind, ist der Status rot. Merges brauchen dann eine bewusste, dokumentierte Ausnahme durch Nilesh oder müssen warten, bis WO-002/WO-004 integriert sind.
2. **Actions auf Commit-SHAs pinnen** und **Dependabot** für `github-actions` und `npm` (Verzeichnis `qa/`) aktivieren.
3. **Vorschau:** Variante A (umgesetzt): Artefakt „vorschau-<sha>“ je Lauf, lokal starten. Variante B: automatische Vorschau-URLs je Pull Request über einen separaten Hosting-Dienst. Erfordert Anbieterwahl, Zugangsdaten (Secrets) und Datenschutzprüfung (D-003: deutscher Server) und wird daher nicht vorgeschlagen, bevor die Hostingfrage geklärt ist.
4. **R-01 fachlich klären:** Soll der Direktzugriff auf gesperrte Stationen künftig unterbunden werden (Zielverhalten), oder wird die clientseitige Sperre bewusst als ausreichend akzeptiert? Im zweiten Fall R-01 per dokumentierter Entscheidung in eine Info-Prüfung umstufen.

## Vor- und Nachteile
- Vorteile: technische Durchsetzung der QA-Freigabesperre, geringeres Lieferkettenrisiko.
- Nachteile: Ein dauerhaft roter Status blockiert Merges, bis Fehler behoben oder Ausnahmen entschieden sind. Dependabot erzeugt regelmäßig Pull Requests.

## Risiken und Abhängigkeiten
Einstellungen nur durch Repository-Admin (Nilesh). Abhängig von der Entscheidung zu R-01 und der Integration von WO-002/WO-004.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | gering (Einstellungen, ca. 1 h) |
| Kosten | keine (öffentliches Repository) [A] |
| Sicherheit | besser |
| Wartbarkeit | besser |

## Empfehlung
Punkte 1 und 2 nach Abnahme von WO-003 aktivieren. Punkt 4 entscheiden, bevor der Branch-Schutz greift.

## Prüfbelege versus Annahmen
- Geprüft [C/T]: Workflow-Datei, CI-Lauf auf `work/wo-003`, Ergebnisse von R-01, B-08 und L-01/L-02.
- Annahme [A]: Kostenfreiheit, Aufwand.
