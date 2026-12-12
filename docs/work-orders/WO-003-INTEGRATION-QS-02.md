# WO-003-INTEGRATION-QS-02
Status: Fachlich freigegeben gemäß D-048; technische Arbeitsfreigabe ausstehend.
Grundlage: D-046/D-047/D-048, docs/reviews/WO-003-INTEGRATION-QS-KIM.md, konsolidierte negative Abnahmeempfehlung.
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
