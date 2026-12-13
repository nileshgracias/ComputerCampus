# WO-003-INTEGRATION-QS-04 – Einzelfallzuordnung der Selbsttests

Grundlage: Konsolenausgaben der vier Selbsttests am Ausgangscommit 642ab1a59cf8544fdc1a479d8614897d69a7094c (344 Fälle) und am Prüfstand 05b775d793fa1b6d618667bc5255edec633709ef (frischer Klon). Bisherige Fälle behalten ihre Nummer; neue Fälle sind angehängt. Herkunft: **344** = am Ausgangscommit vorhanden; **neu (QS-04)** = in diesem Auftrag ergänzt.

Fixture-Änderung ohne Erwartungsänderung: Die synthetischen Berichte in selftest-summary und selftest-ci-gate tragen seit QS-04 echte Playwright-1.63.0-Test-IDs (spec.id über `playwrightTestId`, K-05) statt Platzhaltern wie `id-F-01`. Ohne diese Anpassung wären alle positiven Fälle als „Ausführung nicht eindeutig identifizierbar“ abgelehnt worden; Eingaben und Erwartungen der Fälle bleiben sonst gleich.

**Gesamt:** 417 Fälle = 313 unverändert + 19 nur umbenannt (Meldungsprüfung um Ebene ergänzt) + 12 mit geänderter Erwartung, Meldung oder Fixture + 73 neu; entfernt: 0; nicht bestanden: 0.

## selftest-summary (176 → 212)

| Nr | Fall (Prüfstand) | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | Freigabelauf: alle Pflichtprüfungen in allen drei Browsern bestanden | 344 | unverändert | bestanden |
| 2 | Info-Prüfung fehlgeschlagen (ohne Einfluss) | 344 | unverändert | bestanden |
| 3 | Funktionsprüfung fehlgeschlagen (firefox) | 344 | unverändert | bestanden |
| 4 | Bekannter Fehler reproduziert | 344 | unverändert | bestanden |
| 5 | Nicht erfüllte Anforderung | 344 | unverändert | bestanden |
| 6 | Repository-Prüfung fehlgeschlagen | 344 | unverändert | bestanden |
| 7 | Pflichtprüfung fehlt im Bericht (nicht ausgeführt) | 344 | unverändert | bestanden |
| 8 | Pflichtprüfung ohne Ergebnis (results leer) | 344 | unverändert | bestanden |
| 9 | Pflichtprüfung übersprungen | 344 | unverändert | bestanden |
| 10 | Repository-Prüfung in chromium übersprungen | 344 | unverändert | bestanden |
| 11 | Zeitüberschreitung | 344 | unverändert | bestanden |
| 12 | Abgebrochen (interrupted) | 344 | unverändert | bestanden |
| 13 | Erst im Wiederholungsversuch bestanden (flaky) | 344 | unverändert | bestanden |
| 14 | test.fail()-Markierung | 344 | unverändert | bestanden |
| 15 | Doppeltes Ergebnis (gleicher Status) im selben Bericht | 344 | unverändert | bestanden |
| 16 | Widersprüchliche Ergebnisse (failed, danach passed) – früher falsch-grün | 344 | unverändert | bestanden |
| 17 | Zweite Berichtsdatei für chromium (Zusammenführungsfehler) | 344 | unverändert | bestanden |
| 18 | Doppeltes Info-Ergebnis | 344 | unverändert | bestanden |
| 19 | Bericht für webkit fehlt | 344 | unverändert | bestanden |
| 20 | Übergebene Berichtsdatei existiert nicht | 344 | unverändert | bestanden |
| 21 | Berichtsdatei beschädigt (kein JSON) | 344 | unverändert | bestanden |
| 22 | Bericht unvollständig: Statistik passt nicht zur Anzahl der Ergebnisse | 344 | unverändert | bestanden |
| 23 | Bericht unvollständig: stats fehlt | 344 | unverändert | bestanden |
| 24 | Bericht unvollständig: suites fehlt | 344 | unverändert | bestanden |
| 25 | Bericht ohne Testergebnisse | 344 | unverändert | bestanden |
| 26 | Globaler Fehler im Bericht (z. B. Ladefehler einer Testdatei) | 344 | unverändert | bestanden |
| 27 | Zusammenführungsfehler: results-firefox.json enthält chromium-Ergebnisse | 344 | unverändert | bestanden |
| 28 | Unzulässiges Browserprojekt (results-mobile.json) | 344 | unverändert | bestanden |
| 29 | Unzulässiger Dateiname | 344 | unverändert | bestanden |
| 30 | Nicht registrierter Test | 344 | unverändert | bestanden |
| 31 | Positiv: übersprungene Repository-Prüfungen in firefox/webkit sind gültig | 344 | unverändert | bestanden |
| 32 | Verschachtelt: Suite ist kein Objekt | 344 | unverändert | bestanden |
| 33 | Verschachtelt: suites einer Suite ist kein Array | 344 | unverändert | bestanden |
| 34 | Verschachtelt: Spec ohne tests | 344 | unverändert | bestanden |
| 35 | Verschachtelt: Test ohne projectName | 344 | unverändert | bestanden |
| 36 | Verschachtelt: results ist kein Array | 344 | unverändert | bestanden |
| 37 | Verschachtelt: Ergebnis ist kein Objekt | 344 | unverändert | bestanden |
| 38 | Pflichtfeld fehlt: config | 344 | unverändert | bestanden |
| 39 | Pflichtfeld fehlt: stats.unexpected | 344 | unverändert | bestanden |
| 40 | Ungültiger Datentyp: stats.expected als Text | 344 | unverändert | bestanden |
| 41 | Ungültiger Datentyp: spec.ok als Text | 344 | unverändert | bestanden |
| 42 | Ungültiger Datentyp: errors ist kein Array | 344 | unverändert | bestanden |
| 43 | Unbekannter Ergebniszustand | 344 | unverändert | bestanden |
| 44 | Unbekannter Teststatus | 344 | unverändert | bestanden |
| 45 | Ungültiger expectedStatus | 344 | unverändert | bestanden |
| 46 | Teststatus widerspricht Ergebnissen (expected, aber failed) | 344 | unverändert | bestanden |
| 47 | Statistik je Kategorie widersprüchlich bei gleicher Summe | 344 | unverändert | bestanden |
| 48 | spec.ok widerspricht Teststatus | 344 | unverändert | bestanden |
| 49 | retry-Index passt nicht zur Reihenfolge | 344 | unverändert | bestanden |
| 50 | Wiederholungsversuche in der Konfiguration (retries=2) | 344 | unverändert | bestanden |
| 51 | Mehrere Ergebnisse trotz retries=0 (flaky, strukturell gültig) | 344 | unverändert | bestanden |
| 52 | errors-Eintrag ohne message | 344 | unverändert | bestanden |
| 53 | Abgelehnter Bericht liefert keine Ergebnisse (Pflichtprüfungen fehlen) | 344 | unverändert | bestanden |
| 54 | INT-003 Positiv: info- und a11y-capture-Annotationen gültig | 344 | unverändert | bestanden |
| 55 | INT-003 Annotation ist eine Zahl | 344 | unverändert | bestanden |
| 56 | INT-003 Bericht mit einem ungültigen Test fließt nicht teilweise ein | 344 | unverändert | bestanden |
| 57 | INT-003 Annotation ohne type | 344 | unverändert | bestanden |
| 58 | INT-003 Annotation-description als Zahl | 344 | unverändert | bestanden |
| 59 | INT-003 info-Annotation ohne Text | 344 | unverändert | bestanden |
| 60 | INT-003 a11y-capture kein JSON | 344 | unverändert | bestanden |
| 61 | INT-003 a11y-capture anderem Projekt zugeordnet | 344 | unverändert | bestanden |
| 62 | INT-003 Fehlermeldung als Zahl (früher Absturz) | 344 | unverändert | bestanden |
| 63 | INT-003 Fehlerobjekt ist ein Text | 344 | unverändert | bestanden |
| 64 | INT-003 Ergebnis passed mit Fehlerliste | 344 | unverändert | bestanden |
| 65 | INT-003 Ergebnis failed ohne Fehlerangabe | 344 | unverändert | bestanden |
| 66 | INT-003 Übersprungenes Ergebnis bei expectedStatus passed | 344 | unverändert | bestanden |
| 67 | INT-003 expectedStatus skipped ohne skip-Annotation | 344 | unverändert | bestanden |
| 68 | INT-003 expectedStatus skipped, aber Ergebnis passed | 344 | unverändert | bestanden |
| 69 | INT-003 duration als Text | 344 | unverändert | bestanden |
| 70 | INT-003 Ergebnis ohne startTime | 344 | unverändert | bestanden |
| 71 | INT-003 Ergebnis ohne workerIndex | 344 | unverändert | bestanden |
| 72 | INT-003 Ergebnis ohne stdout | 344 | unverändert | bestanden |
| 73 | INT-003 config.version fehlt | 344 | unverändert | bestanden |
| 74 | INT-003 stats.startTime kein Zeitstempel | 344 | unverändert | bestanden |
| 75 | INT-003 stats.duration negativ | 344 | unverändert | bestanden |
| 76 | INT-003 projectId ≠ projectName | 344 | unverändert | bestanden |
| 77 | INT-003 test.annotations fehlt | 344 | unverändert | bestanden |
| 78 | INT-003 spec.ok fehlt | 344 | unverändert | bestanden |
| 79 | INT-003 spec.tags keine Texte | 344 | unverändert | bestanden |
| 80 | INT-003 Berichtsdatei ist ein Verzeichnis (kontrolliert, kein Absturz) | 344 | unverändert | bestanden |
| 81 | B02-T01 stdout enthält null | 344 | unverändert | bestanden |
| 82 | B02 stdout-Eintrag text ist eine Zahl | 344 | unverändert | bestanden |
| 83 | B02 stdout-Eintrag mit text und buffer | 344 | unverändert | bestanden |
| 84 | B02 stdout-Eintrag leer | 344 | unverändert | bestanden |
| 85 | B02 stderr-Eintrag buffer ist eine Zahl | 344 | unverändert | bestanden |
| 86 | B02 Positiv: gültige stdout-/stderr-Varianten (text, buffer) | 344 | unverändert | bestanden |
| 87 | B02-T02 Ungültiges Objekt in attachments | 344 | unverändert | bestanden |
| 88 | B02 Anhang ist null | 344 | unverändert | bestanden |
| 89 | B02 Anhang ohne contentType | 344 | unverändert | bestanden |
| 90 | B02 Anhang-body ist eine Zahl | 344 | unverändert | bestanden |
| 91 | B02 Positiv: gültige Anhänge (path, body) | 344 | unverändert | bestanden |
| 92 | B02-T03a error.location mit ungültigen Typen | 344 | unverändert | bestanden |
| 93 | B02-T03b errorLocation mit ungültigen Typen | 344 | unverändert | bestanden |
| 94 | B02 errors[0].location.line negativ | 344 | unverändert | bestanden |
| 95 | B02 errorLocation ist ein Text | 344 | unverändert | bestanden |
| 96 | B02 result.errors[0] ohne message (JSONReportError) | 344 | unverändert | bestanden |
| 97 | B02 error.cause mit ungültigem Typ | 344 | unverändert | bestanden |
| 98 | B02 error.cause-Kette zu tief | 344 | unverändert | bestanden |
| 99 | B02 Positiv: gültige Fehlerposition, errorLocation und cause werden als regulärer Testfehler ausgewertet | 344 | unverändert | bestanden |
| 100 | B02 Annotation-location mit ungültigen Typen | 344 | unverändert | bestanden |
| 101 | B02 Schritt (steps) mit ungültigen Typen | 344 | unverändert | bestanden |
| 102 | B02 Positiv: gültige verschachtelte Schritte | 344 | unverändert | bestanden |
| 103 | B02 shardIndex negativ | 344 | unverändert | bestanden |
| 104 | B02 Pflichtfeld spec.id fehlt | 344 | unverändert | bestanden |
| 105 | B02 Pflichtfeld spec.line fehlt | 344 | unverändert | bestanden |
| 106 | B02 Pflichtfeld suite.file fehlt | 344 | unverändert | bestanden |
| 107 | B02 Pflichtfeld test.projectId fehlt | 344 | unverändert | bestanden |
| 108 | B02 Pflichtfeld test.timeout fehlt | 344 | unverändert | bestanden |
| 109 | B02 Pflichtfeld result.parallelIndex fehlt | 344 | unverändert | bestanden |
| 110 | B02 config.projects[].outputDir mit falschem Typ | 344 | unverändert | bestanden |
| 111 | B02 config.projects[] nur mit name/retries (Restbefund D-051) → abgelehnt | 344 | unverändert | bestanden |
| 112 | B02 config.projects[].id ≠ name | 344 | unverändert | bestanden |
| 113 | B02 config.projects[].testMatch keine Textliste | 344 | unverändert | bestanden |
| 114 | B02 config.projects[].repeatEach 0 | 344 | unverändert | bestanden |
| 115 | B02-NK02 config.projects[].id fehlt | 344 | unverändert | bestanden |
| 116 | B02-NK02 config.projects[].outputDir fehlt | 344 | unverändert | bestanden |
| 117 | B02-NK02 config.projects[].repeatEach fehlt | 344 | unverändert | bestanden |
| 118 | B02-NK02 config.projects[].metadata fehlt | 344 | unverändert | bestanden |
| 119 | B02-NK02 config.projects[].testDir fehlt | 344 | unverändert | bestanden |
| 120 | B02-NK02 config.projects[].testIgnore fehlt | 344 | unverändert | bestanden |
| 121 | B02-NK02 config.projects[].testMatch fehlt | 344 | unverändert | bestanden |
| 122 | B02-NK02 config.projects[].timeout fehlt | 344 | unverändert | bestanden |
| 123 | B02-NK02 config.projects[].retries fehlt | 344 | unverändert | bestanden |
| 124 | B02-NK03 Formatfehler: config.projects[].id = 5 | 344, umbenannt (vorher: „B02-NK03 config.projects[].id = 5“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 125 | B02-NK03 Formatfehler: config.projects[].id = null | 344, umbenannt (vorher: „B02-NK03 config.projects[].id = null“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 126 | B02-NK03 Formatfehler: config.projects[].outputDir = null | 344, umbenannt (vorher: „B02-NK03 config.projects[].outputDir = null“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 127 | B02-NK03 Formatfehler: config.projects[].outputDir = ["/x"] | 344, umbenannt (vorher: „B02-NK03 config.projects[].outputDir = ["/x"]“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 128 | B02-NK03 Formatfehler: config.projects[].testDir = 5 | 344, umbenannt (vorher: „B02-NK03 config.projects[].testDir = 5“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 129 | B02-NK03 Formatfehler: config.projects[].testDir = {} | 344, umbenannt (vorher: „B02-NK03 config.projects[].testDir = {}“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 130 | B02-NK03 Formatfehler: config.projects[].repeatEach = "1" | 344, umbenannt, Meldung geändert (vorher: „B02-NK03 config.projects[].repeatEach = "1"“) | Erwartete Meldung nach K-04 neu eingeordnet: „repeatEach ist keine positive Ganzzahl“ → „[Format] … repeatEach ist keine Zahl“ (Text "1" verletzt die Typdefinition number). Exit-Erwartung 1 unverändert, Prüfziel (kontrollierte Ablehnung mit feldbezogener Meldung) erhalten. | bestanden |
| 131 | B02-NK03 Formatfehler: config.projects[].repeatEach = -1 | 344, umbenannt, Meldung geändert (vorher: „B02-NK03 config.projects[].repeatEach = -1“) | Erwartete Meldung nach K-04 neu eingeordnet: „repeatEach ist keine positive Ganzzahl“ → „[Format] … repeatEach ist negativ“ (Laufzeitregel Playwright 1.63.0). Exit-Erwartung 1 unverändert, Prüfziel (kontrollierte Ablehnung mit feldbezogener Meldung) erhalten. | bestanden |
| 132 | B02-NK03 Projektregelverstoß: config.projects[].repeatEach = 0.5 | 344, umbenannt (vorher: „B02-NK03 config.projects[].repeatEach = 0.5“) | Wie 124–145; 0,5 ist formal zulässig und wird als [Projektregel] gemeldet (K-04). Exit-Erwartung 1 unverändert. | bestanden |
| 133 | B02-NK03 Formatfehler: config.projects[].repeatEach = null | 344, umbenannt, Meldung geändert (vorher: „B02-NK03 config.projects[].repeatEach = null“) | Erwartete Meldung nach K-04 neu eingeordnet: „repeatEach ist keine positive Ganzzahl“ → „[Format] … repeatEach ist keine Zahl“ (null verletzt die Typdefinition number). Exit-Erwartung 1 unverändert, Prüfziel (kontrollierte Ablehnung mit feldbezogener Meldung) erhalten. | bestanden |
| 134 | B02-NK03 Formatfehler: config.projects[].metadata = [] | 344, umbenannt (vorher: „B02-NK03 config.projects[].metadata = []“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 135 | B02-NK03 Formatfehler: config.projects[].metadata = null | 344, umbenannt (vorher: „B02-NK03 config.projects[].metadata = null“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 136 | B02-NK03 Formatfehler: config.projects[].metadata = "x" | 344, umbenannt (vorher: „B02-NK03 config.projects[].metadata = "x"“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 137 | B02-NK03 Formatfehler: config.projects[].testIgnore = "**/x" | 344, umbenannt (vorher: „B02-NK03 config.projects[].testIgnore = "**/x"“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 138 | B02-NK03 Formatfehler: config.projects[].testIgnore = [1] | 344, umbenannt (vorher: „B02-NK03 config.projects[].testIgnore = [1]“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 139 | B02-NK03 Formatfehler: config.projects[].testIgnore = null | 344, umbenannt (vorher: „B02-NK03 config.projects[].testIgnore = null“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 140 | B02-NK03 Formatfehler: config.projects[].testMatch = "**/*.spec.mjs" | 344, umbenannt (vorher: „B02-NK03 config.projects[].testMatch = "**/*.spec.mjs"“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 141 | B02-NK03 Formatfehler: config.projects[].testMatch = [null] | 344, umbenannt (vorher: „B02-NK03 config.projects[].testMatch = [null]“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 142 | B02-NK03 Formatfehler: config.projects[].testMatch = {} | 344, umbenannt (vorher: „B02-NK03 config.projects[].testMatch = {}“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 143 | B02-NK03 Formatfehler: config.projects[].timeout = "30000" | 344, umbenannt (vorher: „B02-NK03 config.projects[].timeout = "30000"“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 144 | B02-NK03 Formatfehler: config.projects[].timeout = -1 | 344, umbenannt (vorher: „B02-NK03 config.projects[].timeout = -1“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 145 | B02-NK03 Formatfehler: config.projects[].timeout = null | 344, umbenannt (vorher: „B02-NK03 config.projects[].timeout = null“) | Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert. | bestanden |
| 146 | B02-NK03 → K-01 Projektregelverstoß: config.projects[].repeatEach = 2 im regulären Pflichtlauf (formal gültig) | 344, geändert (Erwartung) (vorher: „B02-NK03 Positiv: gültige Variante config.projects[].repeatEach = 2“) | K-01: repeatEach = 2 ist formal gültig, im regulären Pflichtlauf aber ein Projektregelverstoß; Erwartung Exit 0 → 1 mit Meldung „[Projektregel] … repeatEach=2 ≠ erwarteter Wert 1“. Die positive Variante für ausdrücklich aktivierte Stabilitätsläufe prüfen QS04-R08/R13 (Exit 4). | bestanden |
| 147 | B02-NK03 Positiv: gültige Variante config.projects[].timeout = 0 | 344 | unverändert | bestanden |
| 148 | B02-NK03 Positiv: gültige Variante config.projects[].metadata = {"fiktiv":{"verschachtelt":[1,"a"]}} | 344 | unverändert | bestanden |
| 149 | B02-NK03 Positiv: gültige Variante config.projects[].testIgnore = ["/fiktiv-regex/i","**/node_modules/**"] | 344 | unverändert | bestanden |
| 150 | B02-NK03 Positiv: gültige Variante config.projects[].testMatch = [] | 344 | unverändert | bestanden |
| 151 | B02-NK03 Positiv: gültige Variante config.projects[].outputDir = "" | 344 | unverändert | bestanden |
| 152 | B02-NK03 Positiv: gültige Variante config.projects[].testDir = "" | 344 | unverändert | bestanden |
| 153 | B02-NK04 Positiv: config.projects[] mit allen drei Projekten (wie reale Berichte) | 344 | unverändert | bestanden |
| 154 | B02-NK04 Fremdes Projekt in config.projects[] unvollständig → abgelehnt | 344 | unverändert | bestanden |
| 155 | B02 Positiv: zusätzliche, nicht typisierte Felder werden nicht pauschal abgelehnt | 344 | unverändert | bestanden |
| 156 | QA_REQUIRED_PROJECTS=chromium wird abgelehnt (früher falsch-grün) | 344 | unverändert | bestanden |
| 157 | QA_REQUIRED_PROJECTS="," wird abgelehnt (früher grün trotz Fehler) | 344 | unverändert | bestanden |
| 158 | QA_REQUIRED_PROJECTS leer gesetzt wird abgelehnt | 344 | unverändert | bestanden |
| 159 | Nur chromium-Bericht ohne --partial (Freigabelauf) → nicht bestanden | 344 | unverändert | bestanden |
| 160 | --partial=chromium ohne Befund → Teilprüfung, kein Freigabelauf (Exit 3) | 344 | unverändert | bestanden |
| 161 | --partial mit allen drei Projekten bleibt Teilprüfung (Exit 3) | 344 | unverändert | bestanden |
| 162 | --partial=chromium mit Fehlschlag | 344 | unverändert | bestanden |
| 163 | --partial=chromium, aber zusätzlich firefox-Bericht übergeben | 344 | unverändert | bestanden |
| 164 | --partial= (leer) | 344 | unverändert | bestanden |
| 165 | --partial=edge (unbekannt) | 344 | unverändert | bestanden |
| 166 | --partial=chromium,chromium (doppelt) | 344 | unverändert | bestanden |
| 167 | Unbekannte Option | 344 | unverändert | bestanden |
| 168 | Keine Berichtsdatei angegeben | 344 | unverändert | bestanden |
| 169 | Manifest: Browsermatrix auf chromium verkürzt | 344 | unverändert | bestanden |
| 170 | Manifest: doppelter Titel | 344 | unverändert | bestanden |
| 171 | Manifest: Funktionsprüfung als chromium-only eingeschränkt | 344 | unverändert | bestanden |
| 172 | Manifest: Repository-Prüfung nicht chromium-only | 344 | unverändert | bestanden |
| 173 | Manifest: ungültiger Titel ohne Präfix | 344 | unverändert | bestanden |
| 174 | Manifest: leere Testliste | 344 | unverändert | bestanden |
| 175 | Manifest: beschädigt | 344 | unverändert | bestanden |
| 176 | Manifest: unbekanntes Feld (z. B. optional:true) | 344 | unverändert | bestanden |
| 177 | QS04-S01 Formatfehler: repeatEach fehlt → Ebene [Format] | neu (QS-04) | – | bestanden |
| 178 | QS04-S02 Formatfehler: repeatEach Boolean → Ebene [Format] | neu (QS-04) | – | bestanden |
| 179 | QS04-S03 Formatfehler: repeatEach Objekt → Ebene [Format] | neu (QS-04) | – | bestanden |
| 180 | QS04-S04 Formatfehler: repeatEach Liste → Ebene [Format] | neu (QS-04) | – | bestanden |
| 181 | QS04-S05 Projektregelverstoß: repeatEach 0 → Ebene [Projektregel] | neu (QS-04) | – | bestanden |
| 182 | QS04-S06 Projektregelverstoß: repeatEach 1,5 → Ebene [Projektregel] | neu (QS-04) | – | bestanden |
| 183 | QS04-S07 Projektregelverstoß: repeatEach 3 im Stabilitätslauf 2 (≠ vorgegebener Wert) | neu (QS-04) | – | bestanden |
| 184 | QS04-S08 Formatfehler und Projektregelverstoß werden getrennt gezählt | neu (QS-04) | – | bestanden |
| 185 | QS04-S09 Projektregel: retries=1 bleibt unzulässig (Ebene [Projektregel]) | neu (QS-04) | – | bestanden |
| 186 | QS04-S10 Formatfehler: retries negativ | neu (QS-04) | – | bestanden |
| 187 | QS04-S11 K-02: flaky gesondert gekennzeichnet und nicht bestanden | neu (QS-04) | – | bestanden |
| 188 | QS04-S12 K-05: spec.id ohne passende Test-ID → Ebene [Ausführung] | neu (QS-04) | – | bestanden |
| 189 | QS04-S13 Unzulässiges Duplikat: identische Spec doppelt (Wiederholungsindex 0 mehrfach) | neu (QS-04) | – | bestanden |
| 190 | QS04-S14 --stability-repeat-each=1 → Aufruffehler | neu (QS-04) | – | bestanden |
| 191 | QS04-S15 --stability-repeat-each=0 → Aufruffehler | neu (QS-04) | – | bestanden |
| 192 | QS04-S16 --stability-repeat-each=2.5 → Aufruffehler | neu (QS-04) | – | bestanden |
| 193 | QS04-S17 --stability-repeat-each= (leer) → Aufruffehler | neu (QS-04) | – | bestanden |
| 194 | QS04-S18 --stability-repeat-each doppelt → Aufruffehler | neu (QS-04) | – | bestanden |
| 195 | QS04-S19 Stabilitätslauf 2 mit Berichten repeatEach 1 → nicht bestanden (unvollständig) | neu (QS-04) | – | bestanden |
| 196 | QS04-R01 Runner: regulär repeatEach 1, alle bestanden → bestanden; 12 Funktionsprüfungen | neu (QS-04) | – | bestanden |
| 197 | QS04-R02 Runner: regulärer Anwendungsfehler wird als ROT – failed ausgewertet | neu (QS-04) | – | bestanden |
| 198 | QS04-R03 Runner: echter Lauf repeatEach 2 im regulären Pflichtlauf → nicht bestanden (Projektregel + Duplikat) | neu (QS-04) | – | bestanden |
| 199 | QS04-R04 Runner: repeatEach 0 → nicht bestanden (Projektregel) | neu (QS-04) | – | bestanden |
| 200 | QS04-R05 Runner: repeatEach 0,5 → nicht bestanden (Projektregel) | neu (QS-04) | – | bestanden |
| 201 | QS04-R06 Runner: repeatEach 1,5 (zwei Ausführungen) → nicht bestanden (Projektregel) | neu (QS-04) | – | bestanden |
| 202 | QS04-R07 Runner: flaky (retries 1) → nicht bestanden, gesondert gekennzeichnet (K-02) | neu (QS-04) | – | bestanden |
| 203 | QS04-R08 Runner: Stabilitätslauf 2, zweimal bestanden → je eine bestandene Pflichtprüfung (12, nicht 24), Exit 4 | neu (QS-04) | – | bestanden |
| 204 | QS04-R09 Runner: Stabilitätslauf 2, einmal bestanden + einmal fehlgeschlagen → eine nicht bestandene Pflichtprüfung | neu (QS-04) | – | bestanden |
| 205 | QS04-R10 Runner: Stabilitätslauf 2, Wiederholung übersprungen → unvollständig, nicht bestanden (K-03) | neu (QS-04) | – | bestanden |
| 206 | QS04-R11 Runner: Stabilitätslauf 2, dreimal ausgeführt → unzulässige zusätzliche Ausführung | neu (QS-04) | – | bestanden |
| 207 | QS04-R12 Runner: Stabilitätslauf 2, nur einmal ausgeführt → unvollständig | neu (QS-04) | – | bestanden |
| 208 | QS04-R13 Runner: Stabilitätslauf 2, zusammengeführte Form (cwd = rootDir) → gleiche Bewertung, Exit 4 | neu (QS-04) | – | bestanden |
| 209 | QS04-R14 Runner: Stabilitätslauf 2, Wiederholung 1 entfernt → unvollständig | neu (QS-04) | – | bestanden |
| 210 | QS04-R15 Runner: regulär, ähnliche Titel F-02/F-02a als getrennte Pflichtprüfungen bestanden | neu (QS-04) | – | bestanden |
| 211 | QS04-R16 Runner: verschiedener Testfall mit gleichem Titel (andere Zeile) → Doppeltes Ergebnis, kein Wiederholungsfall | neu (QS-04) | – | bestanden |
| 212 | QS04-R17 Runner: fehlende Pflichtprüfung (Spec entfernt) → nicht ausgeführt | neu (QS-04) | – | bestanden |

Entfernt ohne Nachfolger: keine.

## selftest-ci-gate (68 → 105)

| Nr | Fall (Prüfstand) | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | Alle Jobs erfolgreich, Metadaten gültig (Testfehler ausgewertet durch qa-summary) | 344 | unverändert | bestanden |
| 2 | Browser-Job fehlgeschlagen | 344 | unverändert | bestanden |
| 3 | Browser-Job abgebrochen | 344 | unverändert | bestanden |
| 4 | Browser-Job übersprungen | 344 | unverändert | bestanden |
| 5 | Browser-Job fehlt in needs | 344 | unverändert | bestanden |
| 6 | Selbsttest-Job fehlgeschlagen | 344 | unverändert | bestanden |
| 7 | Laufmetadaten für webkit fehlen (nur Berichte vorhanden) | 344 | unverändert | bestanden |
| 8 | Bericht aus anderem Commit | 344 | unverändert | bestanden |
| 9 | Bericht aus anderem Workflow-Lauf | 344 | unverändert | bestanden |
| 10 | Bericht aus anderem Versuch | 344 | unverändert | bestanden |
| 11 | Metadaten mit falschem Projekt | 344 | unverändert | bestanden |
| 12 | Doppelte Metadaten für chromium | 344 | unverändert | bestanden |
| 13 | Metadaten beschädigt | 344 | unverändert | bestanden |
| 14 | Bericht fehlt trotz Metadaten | 344 | unverändert | bestanden |
| 15 | Bericht nachträglich verändert (Prüfsumme) | 344 | unverändert | bestanden |
| 16 | Playwright-Exitcode fehlt (Testschritt nicht gelaufen) | 344 | unverändert | bestanden |
| 17 | Metadaten für unzulässiges Projekt | 344 | unverändert | bestanden |
| 18 | INT-004 Positiv: alle Tests erwartungsgemäß, Exit 0 | 344 | unverändert | bestanden |
| 19 | INT-004 Positiv: reguläre Testfehler in einem Browser bleiben auswertbar | 344 | unverändert | bestanden |
| 20 | INT-004 N1 Unerwarteter Exitcode 2 trotz vollständig aussehendem Bericht | 344 | unverändert | bestanden |
| 21 | INT-004 N1b Exitcode 3 trotz Bericht | 344 | unverändert | bestanden |
| 22 | INT-004 N2 Prozessabbruch (Exit 137/SIGKILL) trotz Berichtsdatei | 344 | unverändert | bestanden |
| 23 | INT-004 N2b Abbruch durch Signal ohne Exitcode | 344 | unverändert | bestanden |
| 24 | INT-004 N2c Prozessabschluss nicht belegt | 344 | unverändert | bestanden |
| 25 | INT-004 N3 Exit 0, aber Bericht mit Testfehlern | 344 | unverändert | bestanden |
| 26 | INT-004 N3b Exit 1, aber Bericht vollständig bestanden | 344 | unverändert | bestanden |
| 27 | INT-004 N3c Exit 0, aber globaler Fehler im Bericht | 344 | unverändert | bestanden |
| 28 | INT-004 N4 Fehlgeschlagener Browser-Job trotz vollständiger Berichte | 344 | unverändert | bestanden |
| 29 | INT-004 N5 Metadaten mit altem Schema v1 | 344 | unverändert | bestanden |
| 30 | INT-004 N5b Zeitstempel fehlen | 344 | unverändert | bestanden |
| 31 | INT-004 N5c Widersprüchliche Zeitstempel | 344 | unverändert | bestanden |
| 32 | INT-004 N5d Bericht außerhalb des Job-Zeitfensters (aus anderem Lauf) | 344 | unverändert | bestanden |
| 33 | INT-004 N5e Bericht enthält Ergebnisse anderer Projekte | 344 | unverändert | bestanden |
| 34 | INT-004 N5f Bericht formal ungültig (passende Prüfsumme) | 344 | unverändert | bestanden |
| 35 | INT-004 N5g Bericht beschädigt (passende Prüfsumme) | 344 | unverändert | bestanden |
| 36 | INT-004 N6 Fehlender Browserbericht und Metadaten | 344 | unverändert | bestanden |
| 37 | INT-004 Metadaten sind ein Array (kontrolliert, kein Absturz) | 344 | unverändert | bestanden |
| 38 | B03 Kontrollbericht gültig (Beginn 30 s nach Jobbeginn, Ende vor Metadaten) → grün | 344 | unverändert | bestanden |
| 39 | B03 Reproduktion: Dauer 60 min, Metadaten nach 5 min → rot | 344 | unverändert | bestanden |
| 40 | B03 Grenzwert: Berichtsende genau Metadaten + 2000 ms → grün | 344 | unverändert | bestanden |
| 41 | B03 Grenzwert: Berichtsende Metadaten + 2001 ms → rot | 344 | unverändert | bestanden |
| 42 | B03 Grenzwert: Berichtsbeginn genau 2000 ms vor Jobbeginn → grün | 344 | unverändert | bestanden |
| 43 | B03 Grenzwert: Berichtsbeginn 2001 ms vor Jobbeginn → rot | 344 | unverändert | bestanden |
| 44 | B03 Berichtsbeginn nach dem Schreiben der Metadaten → rot | 344 | unverändert | bestanden |
| 45 | B03 Ungültige Dauer: negativ → rot (Bericht ungültig) | 344 | unverändert | bestanden |
| 46 | B03 Ungültige Dauer: nicht endlich (JSON null) → rot | 344 | unverändert | bestanden |
| 47 | B03 Ungültige Dauer: Text → rot | 344 | unverändert | bestanden |
| 48 | B03 Ergebnis endet nach den Metadaten (Ergebnisdauer 60 min) → rot | 344 | unverändert | bestanden |
| 49 | B03 Ergebnis beginnt vor dem Jobbeginn → rot | 344 | unverändert | bestanden |
| 50 | B03 Ergebnis endet nach dem Berichtsende (Start-/Endzeitwiderspruch) → rot | 344 | unverändert | bestanden |
| 51 | B03 Metadaten-Zeitstempel ohne Zeitzone → rot | 344 | unverändert | bestanden |
| 52 | B03 Berichtsbeginn ohne Zeitzone → rot | 344 | unverändert | bestanden |
| 53 | B03 Toleranz nicht durch den Bericht erweiterbar (Angabe im Bericht wird ignoriert) → rot | 344 | unverändert | bestanden |
| 54 | B02 stdout enthält null (Prüfsumme passt) → rot | 344 | unverändert | bestanden |
| 55 | B02 Ungültiger Anhang (Prüfsumme passt) → rot | 344 | unverändert | bestanden |
| 56 | B02 Ungültige errorLocation (Prüfsumme passt) → rot | 344 | unverändert | bestanden |
| 57 | B02-NK05 config.projects[].id fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].id fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 58 | B02-NK05 config.projects[].outputDir fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].outputDir fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 59 | B02-NK05 config.projects[].repeatEach fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].repeatEach fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 60 | B02-NK05 config.projects[].metadata fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].metadata fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 61 | B02-NK05 config.projects[].testDir fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].testDir fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 62 | B02-NK05 config.projects[].testIgnore fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].testIgnore fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 63 | B02-NK05 config.projects[].testMatch fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].testMatch fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 64 | B02-NK05 config.projects[].timeout fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot | 344, geändert (Fixture, Titel) (vorher: „B02-NK05 config.projects[].timeout fehlt (Prüfsumme passt, alle Tests bestanden) → rot“) | AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten. | bestanden |
| 65 | B02-NK05 Positive Kontrolle: vollständige Berichte, alle Tests bestanden → grün | 344 | unverändert | bestanden |
| 66 | NEEDS_JSON fehlt | 344 | unverändert | bestanden |
| 67 | NEEDS_JSON beschädigt | 344 | unverändert | bestanden |
| 68 | EXPECTED_SHA fehlt | 344 | unverändert | bestanden |
| 69 | B02-NK05 (bisheriges Prüfziel) config.projects[].id fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 70 | B02-NK05 (bisheriges Prüfziel) config.projects[].outputDir fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 71 | B02-NK05 (bisheriges Prüfziel) config.projects[].repeatEach fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 72 | B02-NK05 (bisheriges Prüfziel) config.projects[].metadata fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 73 | B02-NK05 (bisheriges Prüfziel) config.projects[].testDir fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 74 | B02-NK05 (bisheriges Prüfziel) config.projects[].testIgnore fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 75 | B02-NK05 (bisheriges Prüfziel) config.projects[].testMatch fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 76 | B02-NK05 (bisheriges Prüfziel) config.projects[].timeout fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot | neu (QS-04) | – | bestanden |
| 77 | QS04-E1 Formatfehler: repeatEach als Text → rot, Ebene [Format] | neu (QS-04) | – | bestanden |
| 78 | QS04-E2 Formatfehler (Laufzeitregel): repeatEach negativ → rot, Ebene [Format] | neu (QS-04) | – | bestanden |
| 79 | QS04-E3 Projektregel: repeatEach 0 → rot, Ebene [Projektregel] | neu (QS-04) | – | bestanden |
| 80 | QS04-E4 Projektregel: repeatEach 0,5 → rot, Ebene [Projektregel] | neu (QS-04) | – | bestanden |
| 81 | QS04-E5 K-01: repeatEach 2 im regulären Pflichtlauf → rot, Ebene [Projektregel] | neu (QS-04) | – | bestanden |
| 82 | QS04-E6 K-05: spec.id ohne passende Playwright-Test-ID → rot, Ebene [Ausführung] | neu (QS-04) | – | bestanden |
| 83 | QS04-E7 Unzulässiges Duplikat: identische Spec doppelt (gleicher Wiederholungsindex) → rot | neu (QS-04) | – | bestanden |
| 84 | QS04-E8 Verschiedene Testfälle mit gleichem Titel (andere Zeile) → rot, konsistent mit qa-summary | neu (QS-04) | – | bestanden |
| 85 | QS04-A1 --stability-repeat-each=1 → Aufruffehler | neu (QS-04) | – | bestanden |
| 86 | QS04-A2 --stability-repeat-each=2.5 → Aufruffehler | neu (QS-04) | – | bestanden |
| 87 | QS04-A3 --stability-repeat-each=abc → Aufruffehler | neu (QS-04) | – | bestanden |
| 88 | QS04-A4 --stability-repeat-each doppelt → Aufruffehler | neu (QS-04) | – | bestanden |
| 89 | QS04-A5 Unbekannte Option → Aufruffehler | neu (QS-04) | – | bestanden |
| 90 | QS04-A6 Stabilitätslauf 2 mit Berichten repeatEach 1 (je eine Ausführung) → rot (Projektregel + unvollständig) | neu (QS-04) | – | bestanden |
| 91 | QS04-R01 Runner: regulär repeatEach 1, alle bestanden → grün | neu (QS-04) | – | bestanden |
| 92 | QS04-R02 Runner: regulärer Anwendungsfehler (Exit 1) bleibt auswertbar → grün | neu (QS-04) | – | bestanden |
| 93 | QS04-R03 Runner: echter Lauf repeatEach 2 im regulären Pflichtlauf → rot (Befund Work: früher grün) | neu (QS-04) | – | bestanden |
| 94 | QS04-R04 Runner: repeatEach 0 (eine Ausführung) → rot, Projektregel | neu (QS-04) | – | bestanden |
| 95 | QS04-R05 Runner: repeatEach 0,5 (eine Ausführung) → rot, Projektregel | neu (QS-04) | – | bestanden |
| 96 | QS04-R06 Runner: repeatEach 1,5 (zwei Ausführungen) → rot, Projektregel | neu (QS-04) | – | bestanden |
| 97 | QS04-R07 Runner: flaky durch retries 1 → rot, gesondert gekennzeichnet (K-02) | neu (QS-04) | – | bestanden |
| 98 | QS04-R08 Runner: Stabilitätslauf 2, alle bestanden → gültig, Exit 4 (kein regulärer Pflichtlauf) | neu (QS-04) | – | bestanden |
| 99 | QS04-R09 Runner: Stabilitätslauf 2, Wiederholung 1 fehlgeschlagen → gültig (Auswertung durch qa-summary) | neu (QS-04) | – | bestanden |
| 100 | QS04-R10 Runner: Stabilitätslauf 2, dreimal ausgeführt → rot (zusätzliche Ausführung) | neu (QS-04) | – | bestanden |
| 101 | QS04-R11 Runner: Stabilitätslauf 2, nur einmal ausgeführt → rot (unvollständig) | neu (QS-04) | – | bestanden |
| 102 | QS04-R12 Runner: Stabilitätslauf 2, zusammengeführte Form (cwd = rootDir) → gültig | neu (QS-04) | – | bestanden |
| 103 | QS04-R13 Runner: Stabilitätslauf 2, Wiederholung 1 fehlt (Spec entfernt, Prüfsumme nachgezogen) → rot | neu (QS-04) | – | bestanden |
| 104 | QS04-R14 Runner: Stabilitätslauf 2, zusammengeführte Form mit dritter Ausführung → rot | neu (QS-04) | – | bestanden |
| 105 | QS04-R15 Runner: ähnliche Titel (F-02/F-02a) sind verschiedene Testfälle → grün | neu (QS-04) | – | bestanden |

Entfernt ohne Nachfolger: keine.

## selftest-manifest (86 → 86)

| Nr | Fall (Prüfstand) | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | A Keine Abweichung, leeres Register → gültig | 344 | unverändert | bestanden |
| 2 | A Pflichtprüfung entfernt ohne Registereintrag → Verstoß | 344 | unverändert | bestanden |
| 3 | A Pflichtprüfung entfernt, Eintrag vollständig, aber Prüfung offen → Verstoß | 344 | unverändert | bestanden |
| 4 | A Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (belegter Prüfbericht und Entscheidung auf main nennen ID) → gültig | 344 | unverändert | bestanden |
| 5 | A Bestätigung verweist auf Prüfbericht/Entscheidung ohne diese Änderungs-ID → Verstoß | 344 | unverändert | bestanden |
| 6 | A Beliebige vorhandene Entscheidungs-ID (D-902) mit Auszug aus D-901 → Verstoß | 344 | unverändert | bestanden |
| 7 | A Auszug zu kurz → Verstoß | 344 | unverändert | bestanden |
| 8 | A Bestätigung durch nicht berechtigte Person → Verstoß | 344 | unverändert | bestanden |
| 9 | A Hochstufung I→R (Verschärfung) mit offener Prüfung → formal gültig | 344 | unverändert | bestanden |
| 10 | A Herabstufung F→I mit offener Prüfung → Verstoß | 344 | unverändert | bestanden |
| 11 | A Einschränkung auf chromium-only mit offener Prüfung → Verstoß | 344 | unverändert | bestanden |
| 12 | A Neue Pflichtprüfung nicht dokumentiert → Verstoß | 344 | unverändert | bestanden |
| 13 | A Registereintrag ohne tatsächliche Änderung → Verstoß | 344 | unverändert | bestanden |
| 14 | A Zwei Einträge für dieselbe Entfernung → Verstoß | 344 | unverändert | bestanden |
| 15 | A Abgelehnte Änderung → Verstoß | 344 | unverändert | bestanden |
| 16 | A INT-001 Ersetzung Pflicht→Pflicht (F-02 → F-09) mit offener Prüfung → Verstoß (Lücke vor Korrektur) | 344 | unverändert | bestanden |
| 17 | A INT-001 Ersetzung anspruchsvoll → weniger anspruchsvoll (F-02 → L-09 chromium-only) offen → Verstoß | 344 | unverändert | bestanden |
| 18 | A INT-001 Ersetzung Pflicht→Pflicht mit belegter Bestätigung → gültig | 344 | unverändert | bestanden |
| 19 | A INT-001 Umbenennung einer Pflichtprüfung (F-02 → F-02 Zwei neu) offen → Verstoß | 344 | unverändert | bestanden |
| 20 | A INT-001 Bestätigung behauptet, Beleg fehlt → Verstoß | 344 | unverändert | bestanden |
| 21 | A INT-001 Beleg-Commit gehört nicht zu main → Verstoß | 344 | unverändert | bestanden |
| 22 | A INT-001 Auszug steht nicht im Prüfbericht → Verstoß | 344 | unverändert | bestanden |
| 23 | A INT-001 Weder Entscheidung noch Prüfberichtsauszug nennen die ID → Verstoß | 344 | unverändert | bestanden |
| 24 | A INT-001 Bestätigende Entscheidung nicht im DECISION_LOG des Beleg-Commits → Verstoß | 344 | unverändert | bestanden |
| 25 | A INT-001 Prüfbericht außerhalb docs/reviews → Verstoß | 344 | unverändert | bestanden |
| 26 | A INT-001 Verschärfung mit unbelegter behaupteter Bestätigung → Verstoß | 344 | unverändert | bestanden |
| 27 | A B01-T03 Gebundener Datensatz (Hash im Beleg) unverändert → gültig | 344 | unverändert | bestanden |
| 28 | A B01-T01a Nachfolger nachträglich geändert (F-09 → F-08), Beleg unverändert → Verstoß | 344 | unverändert | bestanden |
| 29 | A B01-T01b Vorgänger nachträglich geändert (F-02 → F-01), Beleg unverändert → Verstoß | 344 | unverändert | bestanden |
| 30 | A B01 Typ nachträglich geändert (reclassified → removed + F-09 ungeprüft) → Verstoß | 344 | unverändert | bestanden |
| 31 | A B01 Entscheidungsbezug nachträglich geändert (D-901 statt D-904) → Verstoß | 344 | unverändert | bestanden |
| 32 | A B01 Register und Hash gleichzeitig geändert (neuer Hash nur im Auszug, nicht im Prüfbericht) → Verstoß | 344 | unverändert | bestanden |
| 33 | A B01-T02 Ausgangslage: drei gebundene Ergänzungen → gültig | 344 | unverändert | bestanden |
| 34 | A B01-T02 Bestätigung von MC-003 für den Wegfall der Pflichtprüfung F-02 wiederverwendet → Verstoß | 344 | unverändert | bestanden |
| 35 | A B01-T02 checkMandatoryKept: Wiederverwendung → Verstoß | 344 | unverändert | bestanden |
| 36 | A B01-T03 checkMandatoryKept: gebundene Ersetzung → gültig | 344 | unverändert | bestanden |
| 37 | A B01 Historischer Beleg, Datensatz exakt wie bestätigter Stand → gültig | 344 | unverändert | bestanden |
| 38 | A B01 Historischer Beleg, Nachfolger geändert → Verstoß | 344 | unverändert | bestanden |
| 39 | A B01 Historischer Beleg, Geltung eingeschränkt (chromium-only) → Verstoß | 344 | unverändert | bestanden |
| 40 | A B01 Historischer Beleg, Kategorie geändert (F-09 → I-09) → Verstoß | 344 | unverändert | bestanden |
| 41 | A B01 Historischer Beleg, Entscheidungsauszug geändert → Verstoß | 344 | unverändert | bestanden |
| 42 | A B01 Historischer Beleg für ID außerhalb des bestätigten Stands (MC-002) → Verstoß | 344 | unverändert | bestanden |
| 43 | A B01 Beleg-Commit als Kurzform (7 Zeichen) → Verstoß | 344 | unverändert | bestanden |
| 44 | A B01 Bindung ohne ermittelbaren Datensatzhash → kontrolliert abgelehnt | 344 | unverändert | bestanden |
| 45 | B origin/main (Belegquelle) in der lokalen Kopie verfügbar | 344 | unverändert | bestanden |
| 46 | B Arbeitsstand gegenüber verbindlicher Referenz formal gültig (ohne Testliste) | 344 | unverändert | bestanden |
| 47 | B Arbeitsstand: Manifest stimmt exakt mit Testliste überein | 344 | unverändert | bestanden |
| 48 | B Push 1 (Entfernung, Vergleich mit vorherigem Push) → Verstoß | 344 | unverändert | bestanden |
| 49 | B Push 2 (Vergleich nur mit Push 1 wäre unauffällig) → verbindliche Referenz bleibt Verstoß | 344 | unverändert | bestanden |
| 50 | B Push 2: Vergleich mit Push 1 allein meldet keine Abschwächung (Nachweis der früheren Lücke) | 344 | unverändert | bestanden |
| 51 | B Push 2: auch die Integrationsreferenz 76575b0 meldet den Wegfall | 344 | unverändert | bestanden |
| 52 | B Entfernung mit beliebiger vorhandener Entscheidung (D-001, wörtlicher Auszug) und offener Prüfung → Verstoß | 344 | unverändert | bestanden |
| 53 | B … mit behaupteter Bestätigung ohne vorhandene Prüfdatei → Verstoß | 344 | unverändert | bestanden |
| 54 | B Echte Bestätigungen MC-001–018 sind auf main belegt (Prüfbericht Kim, D-046) | 344 | unverändert | bestanden |
| 55 | B Beleg-Commit nicht auf main (Integrationsbranch) → Verstoß | 344 | unverändert | bestanden |
| 56 | B Manipulierter Prüfberichtsauszug → Verstoß | 344 | unverändert | bestanden |
| 57 | B Bestätigung Claude statt freigabeberechtigter Person → Verstoß | 344 | unverändert | bestanden |
| 58 | B main-Referenz nicht verfügbar → Bestätigungen nicht belegbar → Verstoß | 344 | unverändert | bestanden |
| 59 | B Ersetzung Pflicht→Pflicht im echten Manifest, Prüfung offen → Verstoß | 344 | unverändert | bestanden |
| 60 | B Wegfall einer bei der Integration ergänzten Pflichtprüfung → Verstoß gegenüber 76575b0 | 344 | unverändert | bestanden |
| 61 | B B01-T01 MC-001/MC-002 Nachfolger vertauscht, Bestätigung unverändert → Verstoß | 344 | unverändert | bestanden |
| 62 | B B01-T02 Bestätigung von MC-003 für Wegfall von F-13 maus wiederverwendet → Verstoß | 344 | unverändert | bestanden |
| 63 | B B01-T02 … auch Integrationsreferenz und --base melden den Wegfall | 344 | unverändert | bestanden |
| 64 | B B01 Entscheidungsauszug eines bestätigten Eintrags geändert → Verstoß | 344 | unverändert | bestanden |
| 65 | B B01 Gegenprobe des bestätigten Stands manipuliert → kein Freigabelauf (Exit 2) | 344 | unverändert | bestanden |
| 66 | B B01 Beleg-Commit als Kurzform → Verstoß | 344 | unverändert | bestanden |
| 67 | B B01 Beleg-Commit vollständig, aber nicht vorhanden → Verstoß | 344 | unverändert | bestanden |
| 68 | B B01 --base als Kurzform → kein Freigabelauf (Exit 2) | 344 | unverändert | bestanden |
| 69 | B B01 --base als symbolischer Name → kein Freigabelauf (Exit 2) | 344 | unverändert | bestanden |
| 70 | B B01 --base vollständig, aber nicht vorhanden → kein Freigabelauf (Exit 2) | 344 | unverändert | bestanden |
| 71 | B A11Y-1 Unautorisierte Erweiterung (nur Datei) → Verstoß | 344 | unverändert | bestanden |
| 72 | B A11Y-2 Gleichzeitige Manipulation von Datei und Prüfsummen-Konstante → Verstoß (feste Referenz) | 344 | unverändert | bestanden |
| 73 | B A11Y-2 … Prüfsummenvergleich allein wäre unauffällig (Nachweis der früheren Lücke) | 344 | unverändert | bestanden |
| 74 | B A11Y-3 Schrittweise Erweiterung über mehrere Pushes → Verstoß | 344 | unverändert | bestanden |
| 75 | B A11Y-4 Referenzcommit nicht abrufbar → kein Freigabelauf (Exit 2) | 344 | unverändert | bestanden |
| 76 | B A11Y-5 Gleiche Anzahl, aber neuer konkreter Befund → Verstoß | 344 | unverändert | bestanden |
| 77 | B A11Y-6 Veränderte Zuordnung (Browser) → Verstoß | 344 | unverändert | bestanden |
| 78 | B A11Y-6 Veränderte Zuordnung (Zustand) → Verstoß | 344 | unverändert | bestanden |
| 79 | B A11Y-6 Veränderte Zuordnung (Regel) → Verstoß | 344 | unverändert | bestanden |
| 80 | B A11Y-6 Veränderte Zuordnung (Schweregrad) → Verstoß | 344 | unverändert | bestanden |
| 81 | B A11Y Positiv: behobener Altbefund (Wegfall) ist kein Verstoß | 344 | unverändert | bestanden |
| 82 | B A11Y AB-001 ohne Referenzcommit → Verstoß | 344 | unverändert | bestanden |
| 83 | B Testfall ohne Manifesteintrag → Verstoß | 344 | unverändert | bestanden |
| 84 | B Manifesteintrag ohne Testfall → Verstoß | 344 | unverändert | bestanden |
| 85 | B Flacher Klon enthält die verbindliche Referenz nicht | 344 | unverändert | bestanden |
| 86 | B Flacher Klon: verbindliche Referenz fehlt → kein Freigabelauf (Exit 2) | 344 | unverändert | bestanden |

Entfernt ohne Nachfolger: keine.

## selftest-a11y (14 → 14)

| Nr | Fall (Prüfstand) | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | 1 Unveränderter Altbestand → keine neuen Befunde (bestanden) | 344 | unverändert | bestanden |
| 2 | 2 Reduzierter Altbestand ohne neue Verstöße → bestanden, behobene nur als Hinweis | 344 | unverändert | bestanden |
| 3 | 3 Zusätzlicher schwerwiegender Verstoß → rot | 344 | unverändert | bestanden |
| 4 | 4 Neuer Verstoß bei unveränderter Gesamtanzahl (anderer behoben) → rot | 344 | unverändert | bestanden |
| 5 | 6a Veränderter Schweregrad bei gleicher Anzahl → neuer Befund (rot) | 344 | unverändert | bestanden |
| 6 | 6b Veränderte Regel bei gleicher Anzahl → neuer Befund (rot) | 344 | unverändert | bestanden |
| 7 | 6c Verschobene Zuordnung (Browser/Zustand) bei gleicher Anzahl → neue Kennung erkannt | 344 | unverändert | bestanden |
| 8 | Gültige Referenz wird geladen | 344 | unverändert | bestanden |
| 9 | 5a Fehlende Referenz → Fehler (rot) | 344 | unverändert | bestanden |
| 10 | 5b Beschädigte Referenz (Prüfsumme passt) → Fehler (rot) | 344 | unverändert | bestanden |
| 11 | 5c Unautorisiert erweiterte Referenz (Prüfsumme weicht ab) → Fehler (rot) | 344 | unverändert | bestanden |
| 12 | 5d Unvollständige Referenz (Zustand fehlt) → Fehler (rot) | 344 | unverändert | bestanden |
| 13 | Ungültige Befundkennung wird erkannt | 344 | unverändert | bestanden |
| 14 | Unbekanntes Browserprojekt in der Referenz wird erkannt | 344 | unverändert | bestanden |

Entfernt ohne Nachfolger: keine.

