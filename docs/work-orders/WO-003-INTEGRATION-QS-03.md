# WO-003-INTEGRATION-QS-03
Status: Fachlich freigegeben D-051, 13.12.2026. **Technisch arbeitsfreigegeben gemäß D-052.**
Claude: Umsetzung; Kim: fachliche Begleitung; Work: unabhängige QS; Nilesh: Abnahme.
Repository nileshgracias/ComputerCampus; Branch integration/wo-002-wo-003; Ausgangscommit 3aa2cf01e1de53c94e71818b7efeaf6d720698dd.
Grundlage: D-008, D-045–051, WO-003-INTEGRATION-QS-02, Work-Bericht ComputerCampus-QS-02.md vom 13.12.2026. B01/B03 positiv bewertet, D-046 bleibt erhalten, Gesamtabnahme zurückgestellt.

## Abnahmekriterien
- NK-01: config.projects[] Pflichtfelder id, outputDir, repeatEach, metadata, testDir, testIgnore, testMatch, timeout gemäß offiziellen Typdefinitionen Playwright 1.63.0 verbindlich prüfen. name/retries und bisherige Prüfungen erhalten. Lockfile-Version und Typgrundlage belegen.
- NK-02: Jedes der acht Felder einzeln aus gültigem Bericht entfernen; vor/nach Korrektur reproduzieren. Kontrollbericht und unveränderte übrige Browserberichte verwenden, abgeleitete Prüfsummen korrekt aktualisieren.
- NK-03: Falsche Typen und Feldstrukturen je Feld prüfen, gültige Varianten gemäß Typdefinitionen dokumentieren. Keine unbegründete zusätzliche Einschränkung.
- NK-04: Gültige synthetische und reale Berichte aller drei Browser akzeptieren; reguläre Testfehler korrekt bewerten.
- NK-05: Ungültige Berichte durch qa-summary und ci-gate kontrolliert ablehnen (Exit ungleich 0, keine unkontrollierten Stacktraces). Positive Kontrolle mit vollständig bestandenen Tests muss beide Werkzeuge grün ergeben.
- NK-06: Unvollständige Fixtures ergänzen, ursprüngliche Testziele und Assertions erhalten; Änderungen einzeln begründen.
- NK-07: 295 Selbsttests erhalten oder inhaltliche Gleichwertigkeit nachweisen; Einzelfallzuordnung und geänderte Assertions dokumentieren. Neue Fälle gesondert ausweisen.
- NK-08: B01/B03 unverändert erhalten; Regressionen einschließlich historischer Bestätigungsbindung und Zeitgrenzen prüfen.
- NK-09: Vollständige CI mit Testlistenabgleich, Chromium, Firefox, WebKit. Erwartet 232/274 Pflichtausführungen grün, 42 rot (B08 30, R01 6, R02 6), Gesamtstatus rot, Gate bei regulären Testfehlern grün. 80/80 und 98/98 Pflichtprüfungen erhalten. Abweichungen untersuchen.
- NK-10: Übergabe docs/handover/WO-003-INTEGRATION-QS-03.md: vollständige SHAs, Diff, Befehle, Rohprotokolle, Reproduktionsskripte und SHA256, CI-Lauf-/Job-/Artefakt-IDs, Metadaten, tatsächliche Ergebnisse, Abweichungen, Blocker, nicht ausgeführte Prüfungen und eigene Fehler. Historische Prozesslücken nicht als nachgewiesen darstellen.
- NK-11: Acht Anwendungsdateien, fachliche Anwendungstests, Manifest, Änderungsregister und AB-001 unverändert (Blob-Nachweis).
- NK-12: D-045/D-050 einschließlich Klarstellungen einhalten; nur synthetische Daten. Keine technische Arbeit vor gesonderter Freigabe.

## Abhängigkeiten und Ablauf
| Paket | Voraussetzung | Bearbeitung |
|---|---|---|
| AP-01 | technische Freigabe | Repository/Remote, Branch, exakter Ausgangscommit, sauberer Arbeitsbaum, aktuelle main-Dokumente, Lockfile prüfen |
| AP-02 | AP-01 | acht isolierte Reproduktionen am Ausgangsstand |
| AP-03 | AP-02 | gezielte Validierung und notwendige Fixture-Anpassungen |
| AP-04 | AP-03 | Einzeltests, Regressionen, vollständige Selbsttests |
| AP-05 | AP-04 | vollständige CI; keine konkurrierenden Pushes |
| AP-06 | AP-05 | Übergabe und Nachweise |
| AP-07 | AP-06 | unabhängige QS durch Work, fachliche Bewertung Kim |
| AP-08 | AP-07 | Entscheidung Nilesh |
Abweichungen stoppen, abhängige Schritte erst nach erfolgreicher Voraussetzung; unabhängige Fortsetzung begründen. Vor jedem Commit Branch, vor Push zusätzlich Remote und Zielkopf prüfen. Keine Force-Pushes, eigenmächtigen Löschungen oder Hard-Resets. Keine Änderung der main-Historie.

## Grenzen
Nur B02-relevante QA-Werkzeuge, notwendige Selbsttests/Fixtures und Übergabedokumentation auf Integrationsbranch nach technischer Freigabe. Strikte Versionssperre (0.0.0) bleibt separater Hinweis, keine neue Anforderung. WO-004, R01/R02, QS-INT-005/006, Campus-Design, Repository-Einstellungen, Merge und Produktivsetzung ausgeschlossen. Keine Abschwächung oder Umdeklaration von Prüfungen. Keine selbst erteilte Abnahme. Historische Prozessnachweise und semantische Gleichwertigkeit bleiben bis zum Nachweis offen.


## D-052 – Technische Arbeitsfreigabe WO-003-INTEGRATION-QS-03 (13.12.2026)
Nilesh erteilt ausdrücklich die technische Arbeitsfreigabe gemäß D-051 und docs/work-orders/WO-003-INTEGRATION-QS-03.md, NK-01–12. Ausschließlich B02 auf integration/wo-002-wo-003, Ausgangscommit 3aa2cf01e1de53c94e71818b7efeaf6d720698dd. D-045/D-050 einschließlich Klarstellungen verbindlich. Keine Anwendungsänderung, kein WO-004, R-01/R-02, QS-INT-005/006, Repository-Einstellungsänderung, Merge oder Produktivsetzung. D-046 bleibt erhalten; unabhängige Nachprüfung durch Work, fachliche Bewertung Kim, Abnahme ausschließlich Nilesh.
