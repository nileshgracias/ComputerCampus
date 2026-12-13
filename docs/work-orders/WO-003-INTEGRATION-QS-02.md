# WO-003-INTEGRATION-QS-02
Status: Fachlich freigegeben gemäß D-048; technisch arbeitsfreigegeben gemäß D-049 (13.12.2026). Verbindlich für die technische Bearbeitung ist zusätzlich der Abschnitt „Technischer Arbeitsauftrag (D-049)“ am Ende dieses Dokuments.
Grundlage: D-046/D-047/D-048/D-049, docs/reviews/WO-003-INTEGRATION-QS-KIM.md, konsolidierte negative Abnahmeempfehlung.
Zielbranch integration/wo-002-wo-003; verbindlicher Ausgangscommit 9060168564171837e5781b3db96fe7ee4e7a3b1e. Bei Abweichung stoppen. Aktuelle main-Dokumentation lesen, nicht mergen. PS-01–15 und D-008 gelten.

## B01 – Bestätigungsbindung (kritisch)
Vollständigen kanonischen Änderungsdatensatz (ID, Typ, before/after einschließlich Kategorie und Browsergeltung, Referenzstand, Entscheidungsbezug) an unveränderlichen fachlichen Nachweis binden. SHA-256 über eindeutig spezifizierte Kanonisierung empfohlen; Hash muss aus bestätigtem Nachweis stammen, nicht allein aus veränderlichem Register. MC-001–018 exakt gegen historisch bestätigten Stand prüfen; keine neuen Bestätigungen durch Claude. Falls zusätzliche Bestätigung erforderlich, Kim/Nilesh vorlegen.
Abnahme: B01-T01a/b und T02 isoliert und vollständig ablehnen, T03 annehmen; geänderte Zuordnung, Typ, Scope, Referenz und gleichzeitige Register-/Hashänderung ablehnen. 80/80 und 98/98 Pflichtprüfungen erhalten. Keine Umwidmung ohne erneute Freigabe.

## B02 – Vollständige Berichtsvalidierung (hoch)
Playwright 1.63 tatsächliches JSON-Format als Grundlage dokumentieren. Alle relevanten verschachtelten Felder einschließlich stdout/stderr, attachments, error/errors, location/errorLocation, cause und Annotationen auf Typen, erforderliche Felder und zulässige Varianten prüfen. Keine pauschale Ablehnung gültiger optionaler Felder. Ungültigen Gesamtbericht kontrolliert ablehnen; summary und gate dürfen nicht grün werden.
Abnahme: B02-T01/T02/T03a/b ablehnen, T04 annehmen; fehlende Felder, falsche Typen und weitere verschachtelte Varianten systematisch testen. Gültige reale Berichte aller drei Browser sowie reguläre Testfehler korrekt behandeln. Keine Stacktraces bei ungültigen Eingaben.

## B03 – Zeitkonsistenz (mittel)
Berichtsbeginn plus Dauer muss mit dokumentiertem Prozess-/Metadatenzeitfenster konsistent sein. Einheiten, endliche nichtnegative Dauer, Grenzwerte und begründete begrenzte Toleranz spezifizieren. Keine willkürliche Aufweichung. Reproduktion 10:00 Jobstart, 10:00:30 Berichtsbeginn, 60 min Dauer, 10:05 Metadaten: Gate rot. Gültiger Kontrollbericht grün. Tests für Grenzwerte, ungültige Dauer, Start-/Endzeitwidersprüche und tatsächliche CI-Berichte.

## Gemeinsame Abnahmekriterien
- Originale 213 Selftests erhalten oder nachweislich gleichwertig erweitern; Zuordnung der ursprünglichen 132 und zusätzlichen 81 Fälle dokumentieren. Neue Negativ- und Positivfälle für B01–B03.
- Vollständige Selftests und Testlistenabgleich mit Playwright, Chromium/Firefox/WebKit. Erwarteter unveränderter Anwendungsstand: 232/274 Pflichtausführungen bestanden, 42 rot (B08 30, R01 6, R02 6), keine künstliche Grünbewertung. Abweichungen erklären.
- AB-001 unverändert, Herkunft und technische Schutzfälle erhalten. Keine Erweiterung.
- Übergabe: exakte Commits, Dateidiff, Befehle, vollständige Rohprotokolle, Skripte, SHA256, CI-Lauf-/Job-/Artefakt-IDs, Metadaten, tatsächliche Ergebnisse und nicht ausgeführte Prüfungen. Reproduktion vor/nach Korrektur. Keine Geheimnisse oder realen Schülerdaten.
- Nächste unabhängige QS: alle NP-01–12 erneut bewerten; insbesondere vollständige Einzelfallzuordnung, drei bislang lokal blockierte Playwright-Fälle, aktuelle CI-Rohberichte, B01 integrierte unabhängige Reproduktion, B03 Rohbeleg und Prozessnachweise. Nicht nachweisbare Punkte ausdrücklich offen lassen.

## Grenzen
Nur QA-Werkzeuge, notwendige QA-Selftests und Übergabedokumentation für B01–B03 nach gesonderter Arbeitsfreigabe. Keine Änderung der acht Anwendungsdateien, des Testmanifests, der fachlichen Anwendungstests oder AB-001. Keine WO-004, R-01/R-02, QS-INT-005/006, Repository-Einstellungen, Merge oder Produktivsetzung. Keine selbst erteilte Abnahme. Fachliche Freigabe und technische Arbeitsfreigabe durch Nilesh getrennt erforderlich.


D-048 (Nilesh, ausdrücklich bestätigt): Fachliche Freigabe QS-NP-B01–B03 einschließlich Abnahmekriterien gemäß WO-003-INTEGRATION-QS-02. Verbindlicher historischer Bezugsstand für MC-001–018: 76575b053cf01b6e53b2c2ff84a6ddc779d09823. Vollständige Änderungsdatensätze aus qa/manifest-changes.json samt effektiver Kategorie und Browsergeltung aus den zugehörigen historischen Manifesten und Entscheidungsbezug binden; keine neuen Bestätigungen konstruieren. Künftige Bestätigungsnachweise müssen den kanonischen Datensatzhash nennen. B02: reale CI-Berichte aller drei Browser und offizielle Typdefinitionen der verwendeten Playwright-Version berücksichtigen. B03: begründete begrenzte Zeittoleranz und Grenzwerttests. Bisherige Teilabnahme D-046 bleibt bestehen; negative abschließende Abnahmeempfehlung. Keine technische Arbeits-, Merge- oder Produktivfreigabe.

## Technischer Arbeitsauftrag (D-049)
Ausführung: Claude Code. Unabhängige QS: Kim. Abnahme: ausschließlich Nilesh. Die vorstehenden Abschnitte gelten unverändert; dieser Abschnitt konkretisiert sie.

### 1. Grundlage
D-049 (technische Arbeitsfreigabe), D-048 (fachliche Freigabe und Bezugsstand), D-008, D-029, D-039 bis D-047, PS-01 bis PS-15 (D-045), docs/reviews/WO-003-INTEGRATION-QS-KIM.md und der Reproduktionsbericht QS-NP-B01/B02 vom 12.12.2026.

### 2. Prüfstand und Prozessvorprüfung
- Repository nileshgracias/ComputerCampus, Branch integration/wo-002-wo-003, Ausgangscommit 9060168564171837e5781b3db96fe7ee4e7a3b1e.
- Vor Arbeitsbeginn auf main lesen: CLAUDE.md, PROJECT_STATUS, DECISION_LOG, REQUIREMENTS, dieses Dokument.
- Vor der ersten Änderung prüfen und dokumentieren: Repository/Remote, aktiver Branch, Ausgangscommit, sauberer Arbeitsbaum, keine ungesicherten Änderungen, Umfang. Bei jeder Abweichung anhalten und melden.
- Vor jedem Commit Branch prüfen, vor jedem Push zusätzlich Zielrepository und Remote-Kopf. Keine Force-Pushes, keine Hard-Resets im Repository, keine eigenmächtigen Löschungen. Bei versehentlichem Branchwechsel Änderungen sichern und melden. Keine allgemeinen Prozessschutzskripte.

### 3. QS-NP-B01 – Bestätigungsbindung (kritisch)
- Kanonischer Datensatz je Registereintrag: ID, Typ, before/after mit Titel, effektiver Kategorie und effektiver Browsergeltung aus dem jeweiligen historischen Manifest, Referenzstand, decision, decisionExcerpt, authorization. Kanonisierung eindeutig spezifizieren und dokumentieren; SHA-256 darüber.
- MC-001 bis MC-018: Datensatz muss exakt dem Stand in 76575b053cf01b6e53b2c2ff84a6ddc779d09823:qa/manifest-changes.json entsprechen (Kategorie/Geltung aus 76575b053cf01b6e53b2c2ff84a6ddc779d09823:qa/qa-manifest.json bzw. Referenzmanifest 0d288bf13346e39e41b8c8e2efce62c54100c4ed). Bezugsstand im Werkzeug fest verankert. Keine neuen Bestätigungen konstruieren.
- Künftige Bestätigungen: Der bestätigende Nachweis auf main (Prüfbericht oder Entscheidung) muss den kanonischen Datensatzhash nennen; ein Hash nur im veränderlichen Register genügt nicht.
- Jede Abweichung zwischen aktuellem und bestätigtem Datensatz (Zuordnung, Typ, Scope, Kategorie, Referenz, Entscheidungsbezug, auch bei gleichzeitiger Register- und Hashänderung) führt zur Ablehnung, in checkChangeRegistry und checkMandatoryKept.
- Abnahme: B01-T01a/b und T02 isoliert und in der vollständigen Manifestprüfung einschließlich Testlistenabgleich abgelehnt, T03 angenommen; 80/80 und 98/98 Pflichtprüfungen erhalten.

### 4. QS-NP-B02 – Vollständige Berichtsvalidierung (hoch)
- Grundlage dokumentieren: offizielle Typdefinitionen des JSON-Reporters von Playwright 1.63 und reale CI-Berichte aller drei Browser.
- Elementweise Typprüfung: stdout/stderr, attachments, error/errors einschließlich location und cause, errorLocation, Annotationen. Gültige optionale Felder nicht pauschal ablehnen; zulässige Varianten dokumentieren.
- Ungültige Berichte vollständig und kontrolliert ablehnen; qa-summary und ci-gate nie grün, keine Stacktraces.
- Abnahme: B02-T01, T02, T03a, T03b abgelehnt, T04 angenommen; fehlende Felder, falsche Typen und verschachtelte Varianten systematisch getestet; reale Berichte aller drei Browser und reguläre Testfehler weiterhin korrekt behandelt.

### 5. QS-NP-B03 – Zeitkonsistenz (mittel)
- Berichtsbeginn plus Berichtsdauer muss im durch die Metadaten belegten Zeitfenster (Jobbeginn bis Schreiben der Metadaten) liegen.
- Einheiten, endliche nichtnegative Dauer und eine aus realen CI-Läufen hergeleitete, begründete und begrenzte Toleranz spezifizieren; keine pauschale Aufweichung.
- Abnahme: Reproduktionsfall (Jobbeginn 10:00, Berichtsbeginn 10:00:30, Dauer 60 min, Metadaten 10:05) rot; gültiger Kontrollbericht grün; Tests für Grenzwerte, ungültige Dauer, Start-/Endzeitwidersprüche und reale CI-Berichte.

### 6. Gemeinsame QS
- Alle 213 bestehenden Selbsttests erhalten oder nachweislich gleichwertig erweitern; Einzelfallzuordnung 132/81/neu dokumentieren; neue Positiv- und Negativfälle für B01–B03.
- Reproduktion vor und nach der Korrektur mit den Skripten des Reproduktionsberichts vom 12.12.2026.
- Vollständige CI: Selbsttests, Testlistenabgleich, Chromium/Firefox/WebKit. Erwartet 232/274 bestanden, 42 rot (B-08 30, R-01 6, R-02 6), Gesamtstatus rot, CI-Gate bei regulären Testfehlern grün. Abweichungen untersuchen und erklären. Keine Prüfungen abschwächen, überspringen, umdeklarieren oder entfernen.
- Acht Anwendungsdateien, Testmanifest, fachliche Anwendungstests und AB-001 unverändert (Blob-SHA-Nachweis). Ausschließlich synthetische Testdaten (D-008), keine Geheimnisse.

### 7. Übergabebericht docs/handover/WO-003-INTEGRATION-QS-02.md
Ausgangs- und Abschlusscommit; Prozessvorprüfungen; vollständiger Dateidiff; Kanonisierungsspezifikation B01 und Hashwerte MC-001–018; Formatgrundlage B02; Toleranzbegründung B03; Einzelbewertung B01–B03; Reproduktion vorher/nachher; Selbsttests mit Einzelfallzuordnung; Befehle und Rohprotokolle; Skripte mit SHA-256; CI-Lauf-/Job-/Artefakt-IDs und Metadaten; Nachweis unveränderter Dateien; Abweichungen, eigene Fehler, Einschränkungen; nicht ausgeführte Prüfungen; offene Punkte (QS-INT-005/006); Übergabeempfehlung. Nachgewiesenes, Annahmen und Offenes getrennt kennzeichnen.

### 8. Nicht freigegeben
WO-004, R-01/R-02, QS-INT-005/006, Anwendungsquellcode, Testmanifest, fachliche Anwendungstests, AB-001, Challenge-/Bewertungs-/Freischaltregeln, Repository-Einstellungen, Branch-Schutz, Merge nach main, Produktivsetzung, selbst erteilte Abnahme.

### 9. Abschluss
Nur auf integration/wo-002-wo-003 committen und pushen. Rückmeldung an Nilesh und Kim mit Abschlusscommit, CI-Lauf-IDs, Ergebnissen B01–B03, Anzahl bestandener/fehlgeschlagener Prüfungen, Risiken und Speicherort des Berichts. Danach unabhängige QS durch Kim (NP-01 bis NP-12 erneut bewerten); Abnahme ausschließlich durch Nilesh.

## Verbindliche Klarstellung D-049 (13.12.2026)
B01: Alle historischen Referenz- und Belegcommits als vollständige 40-stellige Commit-SHAs führen; fehlende oder nicht eindeutig auflösbare Referenzen kontrolliert ablehnen. B02: Exakte Playwright-Version aus qa/package-lock.json bestimmen und dokumentieren; Formatvalidierung anhand der offiziellen Typdefinitionen genau dieser Version und realer CI-Berichte aller drei Browser. B03: Zeittoleranz vorab als feste, begründete Obergrenze im Werkzeug festlegen; keine dynamische Erweiterung anhand des zu prüfenden Berichts; Grenzwerttests genau an und knapp über der Grenze.
Alle bisherigen Abnahmekriterien und Grenzen gelten unverändert. Vor Arbeitsbeginn Referenzen tatsächlich auflösen und prüfen; bei Abweichungen stoppen. Start erst nach ausdrücklichem Startsignal von Nilesh.
