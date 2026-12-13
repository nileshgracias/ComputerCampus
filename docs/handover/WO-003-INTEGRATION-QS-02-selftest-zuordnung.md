# WO-003-INTEGRATION-QS-02 – Einzelfallzuordnung der Selbsttests

Erzeugt aus den Konsolenausgaben der vier Selbsttests an 76575b0 (Ausgangsbestand 132), 9060168 (213 = 132 + 81) und am Abschlussstand. Herkunft: **132** = bereits an 76575b0 vorhanden; **81** = in der Nachbesserung D-047 (8e44d82) ergänzt; **neu (B01/B02/B03)** = in diesem Auftrag ergänzt. Alle Fälle bestanden.

**Gesamt:** 295 Fälle = 132 (ursprünglich) + 81 (D-047) + 82 (neu); entfernt: 0.

## selftest-summary (74 → 101 → 136)

| Nr | Fall | Herkunft | Änderung in diesem Auftrag |
|---|---|---|---|
| 1 | Freigabelauf: alle Pflichtprüfungen in allen drei Browsern bestanden | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 2 | Info-Prüfung fehlgeschlagen (ohne Einfluss) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 3 | Funktionsprüfung fehlgeschlagen (firefox) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 4 | Bekannter Fehler reproduziert | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 5 | Nicht erfüllte Anforderung | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 6 | Repository-Prüfung fehlgeschlagen | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 7 | Pflichtprüfung fehlt im Bericht (nicht ausgeführt) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 8 | Pflichtprüfung ohne Ergebnis (results leer) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 9 | Pflichtprüfung übersprungen | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 10 | Repository-Prüfung in chromium übersprungen | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 11 | Zeitüberschreitung | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 12 | Abgebrochen (interrupted) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 13 | Erst im Wiederholungsversuch bestanden (flaky) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 14 | test.fail()-Markierung | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 15 | Doppeltes Ergebnis (gleicher Status) im selben Bericht | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 16 | Widersprüchliche Ergebnisse (failed, danach passed) – früher falsch-grün | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 17 | Zweite Berichtsdatei für chromium (Zusammenführungsfehler) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 18 | Doppeltes Info-Ergebnis | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 19 | Bericht für webkit fehlt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 20 | Übergebene Berichtsdatei existiert nicht | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 21 | Berichtsdatei beschädigt (kein JSON) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 22 | Bericht unvollständig: Statistik passt nicht zur Anzahl der Ergebnisse | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 23 | Bericht unvollständig: stats fehlt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 24 | Bericht unvollständig: suites fehlt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 25 | Bericht ohne Testergebnisse | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 26 | Globaler Fehler im Bericht (z. B. Ladefehler einer Testdatei) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 27 | Zusammenführungsfehler: results-firefox.json enthält chromium-Ergebnisse | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 28 | Unzulässiges Browserprojekt (results-mobile.json) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 29 | Unzulässiger Dateiname | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 30 | Nicht registrierter Test | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 31 | Positiv: übersprungene Repository-Prüfungen in firefox/webkit sind gültig | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 32 | Verschachtelt: Suite ist kein Objekt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 33 | Verschachtelt: suites einer Suite ist kein Array | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 34 | Verschachtelt: Spec ohne tests | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 35 | Verschachtelt: Test ohne projectName | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 36 | Verschachtelt: results ist kein Array | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 37 | Verschachtelt: Ergebnis ist kein Objekt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 38 | Pflichtfeld fehlt: config | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 39 | Pflichtfeld fehlt: stats.unexpected | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 40 | Ungültiger Datentyp: stats.expected als Text | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 41 | Ungültiger Datentyp: spec.ok als Text | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 42 | Ungültiger Datentyp: errors ist kein Array | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 43 | Unbekannter Ergebniszustand | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 44 | Unbekannter Teststatus | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 45 | Ungültiger expectedStatus | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 46 | Teststatus widerspricht Ergebnissen (expected, aber failed) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 47 | Statistik je Kategorie widersprüchlich bei gleicher Summe | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 48 | spec.ok widerspricht Teststatus | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 49 | retry-Index passt nicht zur Reihenfolge | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 50 | Wiederholungsversuche in der Konfiguration (retries=2) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 51 | Mehrere Ergebnisse trotz retries=0 (flaky, strukturell gültig) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 52 | errors-Eintrag ohne message | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 53 | Abgelehnter Bericht liefert keine Ergebnisse (Pflichtprüfungen fehlen) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 54 | INT-003 Positiv: info- und a11y-capture-Annotationen gültig | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 55 | INT-003 Annotation ist eine Zahl | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 56 | INT-003 Bericht mit einem ungültigen Test fließt nicht teilweise ein | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 57 | INT-003 Annotation ohne type | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 58 | INT-003 Annotation-description als Zahl | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 59 | INT-003 info-Annotation ohne Text | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 60 | INT-003 a11y-capture kein JSON | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 61 | INT-003 a11y-capture anderem Projekt zugeordnet | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 62 | INT-003 Fehlermeldung als Zahl (früher Absturz) | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 63 | INT-003 Fehlerobjekt ist ein Text | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 64 | INT-003 Ergebnis passed mit Fehlerliste | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 65 | INT-003 Ergebnis failed ohne Fehlerangabe | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 66 | INT-003 Übersprungenes Ergebnis bei expectedStatus passed | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 67 | INT-003 expectedStatus skipped ohne skip-Annotation | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 68 | INT-003 expectedStatus skipped, aber Ergebnis passed | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 69 | INT-003 duration als Text | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 70 | INT-003 Ergebnis ohne startTime | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 71 | INT-003 Ergebnis ohne workerIndex | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 72 | INT-003 Ergebnis ohne stdout | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 73 | INT-003 config.version fehlt | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 74 | INT-003 stats.startTime kein Zeitstempel | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 75 | INT-003 stats.duration negativ | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 76 | INT-003 projectId ≠ projectName | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 77 | INT-003 test.annotations fehlt | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 78 | INT-003 spec.ok fehlt | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 79 | INT-003 spec.tags keine Texte | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 80 | INT-003 Berichtsdatei ist ein Verzeichnis (kontrolliert, kein Absturz) | 81 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 81 | B02-T01 stdout enthält null | neu (B02) | – |
| 82 | B02 stdout-Eintrag text ist eine Zahl | neu (B02) | – |
| 83 | B02 stdout-Eintrag mit text und buffer | neu (B02) | – |
| 84 | B02 stdout-Eintrag leer | neu (B02) | – |
| 85 | B02 stderr-Eintrag buffer ist eine Zahl | neu (B02) | – |
| 86 | B02 Positiv: gültige stdout-/stderr-Varianten (text, buffer) | neu (B02) | – |
| 87 | B02-T02 Ungültiges Objekt in attachments | neu (B02) | – |
| 88 | B02 Anhang ist null | neu (B02) | – |
| 89 | B02 Anhang ohne contentType | neu (B02) | – |
| 90 | B02 Anhang-body ist eine Zahl | neu (B02) | – |
| 91 | B02 Positiv: gültige Anhänge (path, body) | neu (B02) | – |
| 92 | B02-T03a error.location mit ungültigen Typen | neu (B02) | – |
| 93 | B02-T03b errorLocation mit ungültigen Typen | neu (B02) | – |
| 94 | B02 errors[0].location.line negativ | neu (B02) | – |
| 95 | B02 errorLocation ist ein Text | neu (B02) | – |
| 96 | B02 result.errors[0] ohne message (JSONReportError) | neu (B02) | – |
| 97 | B02 error.cause mit ungültigem Typ | neu (B02) | – |
| 98 | B02 error.cause-Kette zu tief | neu (B02) | – |
| 99 | B02 Positiv: gültige Fehlerposition, errorLocation und cause werden als regulärer Testfehler ausgewertet | neu (B02) | – |
| 100 | B02 Annotation-location mit ungültigen Typen | neu (B02) | – |
| 101 | B02 Schritt (steps) mit ungültigen Typen | neu (B02) | – |
| 102 | B02 Positiv: gültige verschachtelte Schritte | neu (B02) | – |
| 103 | B02 shardIndex negativ | neu (B02) | – |
| 104 | B02 Pflichtfeld spec.id fehlt | neu (B02) | – |
| 105 | B02 Pflichtfeld spec.line fehlt | neu (B02) | – |
| 106 | B02 Pflichtfeld suite.file fehlt | neu (B02) | – |
| 107 | B02 Pflichtfeld test.projectId fehlt | neu (B02) | – |
| 108 | B02 Pflichtfeld test.timeout fehlt | neu (B02) | – |
| 109 | B02 Pflichtfeld result.parallelIndex fehlt | neu (B02) | – |
| 110 | B02 config.projects[].outputDir mit falschem Typ | neu (B02) | – |
| 111 | B02 Positiv: Konfigurationsangaben der Projekte ohne Auswertungseinfluss dürfen fehlen (nur name/retries erforderlich) | neu (B02) | – |
| 112 | B02 config.projects[].id ≠ name | neu (B02) | – |
| 113 | B02 config.projects[].testMatch keine Textliste | neu (B02) | – |
| 114 | B02 config.projects[].repeatEach 0 | neu (B02) | – |
| 115 | B02 Positiv: zusätzliche, nicht typisierte Felder werden nicht pauschal abgelehnt | neu (B02) | – |
| 116 | QA_REQUIRED_PROJECTS=chromium wird abgelehnt (früher falsch-grün) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 117 | QA_REQUIRED_PROJECTS="," wird abgelehnt (früher grün trotz Fehler) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 118 | QA_REQUIRED_PROJECTS leer gesetzt wird abgelehnt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 119 | Nur chromium-Bericht ohne --partial (Freigabelauf) → nicht bestanden | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 120 | --partial=chromium ohne Befund → Teilprüfung, kein Freigabelauf (Exit 3) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 121 | --partial mit allen drei Projekten bleibt Teilprüfung (Exit 3) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 122 | --partial=chromium mit Fehlschlag | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 123 | --partial=chromium, aber zusätzlich firefox-Bericht übergeben | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 124 | --partial= (leer) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 125 | --partial=edge (unbekannt) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 126 | --partial=chromium,chromium (doppelt) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 127 | Unbekannte Option | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 128 | Keine Berichtsdatei angegeben | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 129 | Manifest: Browsermatrix auf chromium verkürzt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 130 | Manifest: doppelter Titel | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 131 | Manifest: Funktionsprüfung als chromium-only eingeschränkt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 132 | Manifest: Repository-Prüfung nicht chromium-only | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 133 | Manifest: ungültiger Titel ohne Präfix | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 134 | Manifest: leere Testliste | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 135 | Manifest: beschädigt | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |
| 136 | Manifest: unbekanntes Feld (z. B. optional:true) | 132 | Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert) |

Summe: 132er 74, 81er 27, neu 35; aus 9060168 entfernt: 0.

## selftest-ci-gate (20 → 40 → 59)

| Nr | Fall | Herkunft | Änderung in diesem Auftrag |
|---|---|---|---|
| 1 | Alle Jobs erfolgreich, Metadaten gültig (Testfehler ausgewertet durch qa-summary) | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 2 | Browser-Job fehlgeschlagen | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 3 | Browser-Job abgebrochen | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 4 | Browser-Job übersprungen | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 5 | Browser-Job fehlt in needs | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 6 | Selbsttest-Job fehlgeschlagen | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 7 | Laufmetadaten für webkit fehlen (nur Berichte vorhanden) | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 8 | Bericht aus anderem Commit | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 9 | Bericht aus anderem Workflow-Lauf | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 10 | Bericht aus anderem Versuch | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 11 | Metadaten mit falschem Projekt | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 12 | Doppelte Metadaten für chromium | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 13 | Metadaten beschädigt | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 14 | Bericht fehlt trotz Metadaten | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 15 | Bericht nachträglich verändert (Prüfsumme) | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 16 | Playwright-Exitcode fehlt (Testschritt nicht gelaufen) | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 17 | Metadaten für unzulässiges Projekt | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 18 | INT-004 Positiv: alle Tests erwartungsgemäß, Exit 0 | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 19 | INT-004 Positiv: reguläre Testfehler in einem Browser bleiben auswertbar | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 20 | INT-004 N1 Unerwarteter Exitcode 2 trotz vollständig aussehendem Bericht | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 21 | INT-004 N1b Exitcode 3 trotz Bericht | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 22 | INT-004 N2 Prozessabbruch (Exit 137/SIGKILL) trotz Berichtsdatei | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 23 | INT-004 N2b Abbruch durch Signal ohne Exitcode | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 24 | INT-004 N2c Prozessabschluss nicht belegt | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 25 | INT-004 N3 Exit 0, aber Bericht mit Testfehlern | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 26 | INT-004 N3b Exit 1, aber Bericht vollständig bestanden | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 27 | INT-004 N3c Exit 0, aber globaler Fehler im Bericht | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 28 | INT-004 N4 Fehlgeschlagener Browser-Job trotz vollständiger Berichte | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 29 | INT-004 N5 Metadaten mit altem Schema v1 | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 30 | INT-004 N5b Zeitstempel fehlen | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 31 | INT-004 N5c Widersprüchliche Zeitstempel | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 32 | INT-004 N5d Bericht außerhalb des Job-Zeitfensters (aus anderem Lauf) | 81 | Fixture angepasst; erwartete Meldung „vor dem Jobbeginn“ statt „außerhalb des Job-Zeitfensters“ (genauere B03-Meldung, Exit unverändert 1) |
| 33 | INT-004 N5e Bericht enthält Ergebnisse anderer Projekte | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 34 | INT-004 N5f Bericht formal ungültig (passende Prüfsumme) | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 35 | INT-004 N5g Bericht beschädigt (passende Prüfsumme) | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 36 | INT-004 N6 Fehlender Browserbericht und Metadaten | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 37 | INT-004 Metadaten sind ein Array (kontrolliert, kein Absturz) | 81 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 38 | B03 Kontrollbericht gültig (Beginn 30 s nach Jobbeginn, Ende vor Metadaten) → grün | neu (B03) | – |
| 39 | B03 Reproduktion: Dauer 60 min, Metadaten nach 5 min → rot | neu (B03) | – |
| 40 | B03 Grenzwert: Berichtsende genau Metadaten + 2000 ms → grün | neu (B03) | – |
| 41 | B03 Grenzwert: Berichtsende Metadaten + 2001 ms → rot | neu (B03) | – |
| 42 | B03 Grenzwert: Berichtsbeginn genau 2000 ms vor Jobbeginn → grün | neu (B03) | – |
| 43 | B03 Grenzwert: Berichtsbeginn 2001 ms vor Jobbeginn → rot | neu (B03) | – |
| 44 | B03 Berichtsbeginn nach dem Schreiben der Metadaten → rot | neu (B03) | – |
| 45 | B03 Ungültige Dauer: negativ → rot (Bericht ungültig) | neu (B03) | – |
| 46 | B03 Ungültige Dauer: nicht endlich (JSON null) → rot | neu (B03) | – |
| 47 | B03 Ungültige Dauer: Text → rot | neu (B03) | – |
| 48 | B03 Ergebnis endet nach den Metadaten (Ergebnisdauer 60 min) → rot | neu (B03) | – |
| 49 | B03 Ergebnis beginnt vor dem Jobbeginn → rot | neu (B03) | – |
| 50 | B03 Ergebnis endet nach dem Berichtsende (Start-/Endzeitwiderspruch) → rot | neu (B03) | – |
| 51 | B03 Metadaten-Zeitstempel ohne Zeitzone → rot | neu (B03) | – |
| 52 | B03 Berichtsbeginn ohne Zeitzone → rot | neu (B03) | – |
| 53 | B03 Toleranz nicht durch den Bericht erweiterbar (Angabe im Bericht wird ignoriert) → rot | neu (B03) | – |
| 54 | B02 stdout enthält null (Prüfsumme passt) → rot | neu (B02) | – |
| 55 | B02 Ungültiger Anhang (Prüfsumme passt) → rot | neu (B02) | – |
| 56 | B02 Ungültige errorLocation (Prüfsumme passt) → rot | neu (B02) | – |
| 57 | NEEDS_JSON fehlt | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 58 | NEEDS_JSON beschädigt | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |
| 59 | EXPECTED_SHA fehlt | 132 | Fixture an Typdefinition angepasst (Erwartung unverändert) |

Summe: 132er 20, 81er 20, neu 19; aus 9060168 entfernt: 0.

## selftest-manifest (27 → 58 → 86)

| Nr | Fall | Herkunft | Änderung in diesem Auftrag |
|---|---|---|---|
| 1 | A Keine Abweichung, leeres Register → gültig | 132 | unverändert |
| 2 | A Pflichtprüfung entfernt ohne Registereintrag → Verstoß | 132 | unverändert |
| 3 | A Pflichtprüfung entfernt, Eintrag vollständig, aber Prüfung offen → Verstoß | 132 | unverändert |
| 4 | A Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (belegter Prüfbericht und Entscheidung auf main nennen ID) → gültig | 132 (an 76575b0: „A Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (Prüfdatei nennt ID) → gültig“) | Beleg nennt nun den kanonischen Datensatzhash (bind: true, Regel D-048); Erwartung unverändert gültig |
| 5 | A Bestätigung verweist auf Prüfbericht/Entscheidung ohne diese Änderungs-ID → Verstoß | 132 (an 76575b0: „A Bestätigung verweist auf Prüfdatei ohne Änderungs-ID → Verstoß“) | unverändert |
| 6 | A Beliebige vorhandene Entscheidungs-ID (D-902) mit Auszug aus D-901 → Verstoß | 132 | unverändert |
| 7 | A Auszug zu kurz → Verstoß | 132 | unverändert |
| 8 | A Bestätigung durch nicht berechtigte Person → Verstoß | 132 | unverändert |
| 9 | A Hochstufung I→R (Verschärfung) mit offener Prüfung → formal gültig | 132 | unverändert |
| 10 | A Herabstufung F→I mit offener Prüfung → Verstoß | 132 | unverändert |
| 11 | A Einschränkung auf chromium-only mit offener Prüfung → Verstoß | 132 | unverändert |
| 12 | A Neue Pflichtprüfung nicht dokumentiert → Verstoß | 132 | unverändert |
| 13 | A Registereintrag ohne tatsächliche Änderung → Verstoß | 132 | unverändert |
| 14 | A Zwei Einträge für dieselbe Entfernung → Verstoß | 132 | unverändert |
| 15 | A Abgelehnte Änderung → Verstoß | 132 | unverändert |
| 16 | A INT-001 Ersetzung Pflicht→Pflicht (F-02 → F-09) mit offener Prüfung → Verstoß (Lücke vor Korrektur) | 81 | unverändert |
| 17 | A INT-001 Ersetzung anspruchsvoll → weniger anspruchsvoll (F-02 → L-09 chromium-only) offen → Verstoß | 81 | unverändert |
| 18 | A INT-001 Ersetzung Pflicht→Pflicht mit belegter Bestätigung → gültig | 81 | Beleg nennt nun den kanonischen Datensatzhash (bind: true, Regel D-048); Erwartung unverändert gültig |
| 19 | A INT-001 Umbenennung einer Pflichtprüfung (F-02 → F-02 Zwei neu) offen → Verstoß | 81 | unverändert |
| 20 | A INT-001 Bestätigung behauptet, Beleg fehlt → Verstoß | 81 | unverändert |
| 21 | A INT-001 Beleg-Commit gehört nicht zu main → Verstoß | 81 | unverändert |
| 22 | A INT-001 Auszug steht nicht im Prüfbericht → Verstoß | 81 | unverändert |
| 23 | A INT-001 Weder Entscheidung noch Prüfberichtsauszug nennen die ID → Verstoß | 81 | unverändert |
| 24 | A INT-001 Bestätigende Entscheidung nicht im DECISION_LOG des Beleg-Commits → Verstoß | 81 | unverändert |
| 25 | A INT-001 Prüfbericht außerhalb docs/reviews → Verstoß | 81 | unverändert |
| 26 | A INT-001 Verschärfung mit unbelegter behaupteter Bestätigung → Verstoß | 81 | unverändert |
| 27 | A B01-T03 Gebundener Datensatz (Hash im Beleg) unverändert → gültig | neu (B01) | – |
| 28 | A B01-T01a Nachfolger nachträglich geändert (F-09 → F-08), Beleg unverändert → Verstoß | neu (B01) | – |
| 29 | A B01-T01b Vorgänger nachträglich geändert (F-02 → F-01), Beleg unverändert → Verstoß | neu (B01) | – |
| 30 | A B01 Typ nachträglich geändert (reclassified → removed + F-09 ungeprüft) → Verstoß | neu (B01) | – |
| 31 | A B01 Entscheidungsbezug nachträglich geändert (D-901 statt D-904) → Verstoß | neu (B01) | – |
| 32 | A B01 Register und Hash gleichzeitig geändert (neuer Hash nur im Auszug, nicht im Prüfbericht) → Verstoß | neu (B01) | – |
| 33 | A B01-T02 Ausgangslage: drei gebundene Ergänzungen → gültig | neu (B01) | – |
| 34 | A B01-T02 Bestätigung von MC-003 für den Wegfall der Pflichtprüfung F-02 wiederverwendet → Verstoß | neu (B01) | – |
| 35 | A B01-T02 checkMandatoryKept: Wiederverwendung → Verstoß | neu (B01) | – |
| 36 | A B01-T03 checkMandatoryKept: gebundene Ersetzung → gültig | neu (B01) | – |
| 37 | A B01 Historischer Beleg, Datensatz exakt wie bestätigter Stand → gültig | neu (B01) | – |
| 38 | A B01 Historischer Beleg, Nachfolger geändert → Verstoß | neu (B01) | – |
| 39 | A B01 Historischer Beleg, Geltung eingeschränkt (chromium-only) → Verstoß | neu (B01) | – |
| 40 | A B01 Historischer Beleg, Kategorie geändert (F-09 → I-09) → Verstoß | neu (B01) | – |
| 41 | A B01 Historischer Beleg, Entscheidungsauszug geändert → Verstoß | neu (B01) | – |
| 42 | A B01 Historischer Beleg für ID außerhalb des bestätigten Stands (MC-002) → Verstoß | neu (B01) | – |
| 43 | A B01 Beleg-Commit als Kurzform (7 Zeichen) → Verstoß | neu (B01) | – |
| 44 | A B01 Bindung ohne ermittelbaren Datensatzhash → kontrolliert abgelehnt | neu (B01) | – |
| 45 | B origin/main (Belegquelle) in der lokalen Kopie verfügbar | 81 | unverändert |
| 46 | B Arbeitsstand gegenüber verbindlicher Referenz formal gültig (ohne Testliste) | 132 | unverändert |
| 47 | B Arbeitsstand: Manifest stimmt exakt mit Testliste überein | 132 | unverändert |
| 48 | B Push 1 (Entfernung, Vergleich mit vorherigem Push) → Verstoß | 132 | unverändert |
| 49 | B Push 2 (Vergleich nur mit Push 1 wäre unauffällig) → verbindliche Referenz bleibt Verstoß | 132 | unverändert |
| 50 | B Push 2: Vergleich mit Push 1 allein meldet keine Abschwächung (Nachweis der früheren Lücke) | 132 | unverändert |
| 51 | B Push 2: auch die Integrationsreferenz 76575b0 meldet den Wegfall | 81 | erwartete Meldung ergänzt um „an den Datensatz gebundene“ (Exit unverändert 1) |
| 52 | B Entfernung mit beliebiger vorhandener Entscheidung (D-001, wörtlicher Auszug) und offener Prüfung → Verstoß | 132 | unverändert |
| 53 | B … mit behaupteter Bestätigung ohne vorhandene Prüfdatei → Verstoß | 132 | unverändert |
| 54 | B Echte Bestätigungen MC-001–018 sind auf main belegt (Prüfbericht Kim, D-046) | 81 | unverändert |
| 55 | B Beleg-Commit nicht auf main (Integrationsbranch) → Verstoß | 81 | erwartete Meldung nennt die vollständige SHA (Klarstellung D-049; Exit unverändert 1) |
| 56 | B Manipulierter Prüfberichtsauszug → Verstoß | 81 | unverändert |
| 57 | B Bestätigung Claude statt freigabeberechtigter Person → Verstoß | 81 | unverändert |
| 58 | B main-Referenz nicht verfügbar → Bestätigungen nicht belegbar → Verstoß | 81 | unverändert |
| 59 | B Ersetzung Pflicht→Pflicht im echten Manifest, Prüfung offen → Verstoß | 81 | unverändert |
| 60 | B Wegfall einer bei der Integration ergänzten Pflichtprüfung → Verstoß gegenüber 76575b0 | 81 | erwartete Meldung ergänzt um „an den Datensatz gebundene“ (Exit unverändert 1) |
| 61 | B B01-T01 MC-001/MC-002 Nachfolger vertauscht, Bestätigung unverändert → Verstoß | neu (B01) | – |
| 62 | B B01-T02 Bestätigung von MC-003 für Wegfall von F-13 maus wiederverwendet → Verstoß | neu (B01) | – |
| 63 | B B01-T02 … auch Integrationsreferenz und --base melden den Wegfall | neu (B01) | – |
| 64 | B B01 Entscheidungsauszug eines bestätigten Eintrags geändert → Verstoß | neu (B01) | – |
| 65 | B B01 Gegenprobe des bestätigten Stands manipuliert → kein Freigabelauf (Exit 2) | neu (B01) | – |
| 66 | B B01 Beleg-Commit als Kurzform → Verstoß | neu (B01) | – |
| 67 | B B01 Beleg-Commit vollständig, aber nicht vorhanden → Verstoß | neu (B01) | – |
| 68 | B B01 --base als Kurzform → kein Freigabelauf (Exit 2) | neu (B01) | – |
| 69 | B B01 --base als symbolischer Name → kein Freigabelauf (Exit 2) | neu (B01) | – |
| 70 | B B01 --base vollständig, aber nicht vorhanden → kein Freigabelauf (Exit 2) | neu (B01) | – |
| 71 | B A11Y-1 Unautorisierte Erweiterung (nur Datei) → Verstoß | 132 (an 76575b0: „B Barrierefreiheits-Referenz unautorisiert erweitert → Verstoß (Prüfsumme)“) | unverändert |
| 72 | B A11Y-2 Gleichzeitige Manipulation von Datei und Prüfsummen-Konstante → Verstoß (feste Referenz) | 81 | unverändert |
| 73 | B A11Y-2 … Prüfsummenvergleich allein wäre unauffällig (Nachweis der früheren Lücke) | 81 | unverändert |
| 74 | B A11Y-3 Schrittweise Erweiterung über mehrere Pushes → Verstoß | 81 | unverändert |
| 75 | B A11Y-4 Referenzcommit nicht abrufbar → kein Freigabelauf (Exit 2) | 81 | unverändert |
| 76 | B A11Y-5 Gleiche Anzahl, aber neuer konkreter Befund → Verstoß | 81 | unverändert |
| 77 | B A11Y-6 Veränderte Zuordnung (Browser) → Verstoß | 81 | unverändert |
| 78 | B A11Y-6 Veränderte Zuordnung (Zustand) → Verstoß | 81 | unverändert |
| 79 | B A11Y-6 Veränderte Zuordnung (Regel) → Verstoß | 81 | unverändert |
| 80 | B A11Y-6 Veränderte Zuordnung (Schweregrad) → Verstoß | 81 | unverändert |
| 81 | B A11Y Positiv: behobener Altbefund (Wegfall) ist kein Verstoß | 81 | unverändert |
| 82 | B A11Y AB-001 ohne Referenzcommit → Verstoß | 81 | unverändert |
| 83 | B Testfall ohne Manifesteintrag → Verstoß | 132 | unverändert |
| 84 | B Manifesteintrag ohne Testfall → Verstoß | 132 | unverändert |
| 85 | B Flacher Klon enthält die verbindliche Referenz nicht | 132 | unverändert |
| 86 | B Flacher Klon: verbindliche Referenz fehlt → kein Freigabelauf (Exit 2) | 132 | unverändert |

Summe: 132er 27, 81er 31, neu 28; aus 9060168 entfernt: 0.

## selftest-a11y (11 → 14 → 14)

| Nr | Fall | Herkunft | Änderung in diesem Auftrag |
|---|---|---|---|
| 1 | 1 Unveränderter Altbestand → keine neuen Befunde (bestanden) | 132 | unverändert |
| 2 | 2 Reduzierter Altbestand ohne neue Verstöße → bestanden, behobene nur als Hinweis | 132 | unverändert |
| 3 | 3 Zusätzlicher schwerwiegender Verstoß → rot | 132 | unverändert |
| 4 | 4 Neuer Verstoß bei unveränderter Gesamtanzahl (anderer behoben) → rot | 132 | unverändert |
| 5 | 6a Veränderter Schweregrad bei gleicher Anzahl → neuer Befund (rot) | 81 | unverändert |
| 6 | 6b Veränderte Regel bei gleicher Anzahl → neuer Befund (rot) | 81 | unverändert |
| 7 | 6c Verschobene Zuordnung (Browser/Zustand) bei gleicher Anzahl → neue Kennung erkannt | 81 | unverändert |
| 8 | Gültige Referenz wird geladen | 132 | unverändert |
| 9 | 5a Fehlende Referenz → Fehler (rot) | 132 | unverändert |
| 10 | 5b Beschädigte Referenz (Prüfsumme passt) → Fehler (rot) | 132 | unverändert |
| 11 | 5c Unautorisiert erweiterte Referenz (Prüfsumme weicht ab) → Fehler (rot) | 132 | unverändert |
| 12 | 5d Unvollständige Referenz (Zustand fehlt) → Fehler (rot) | 132 | unverändert |
| 13 | Ungültige Befundkennung wird erkannt | 132 | unverändert |
| 14 | Unbekanntes Browserprojekt in der Referenz wird erkannt | 132 | unverändert |

Summe: 132er 11, 81er 3, neu 0; aus 9060168 entfernt: 0.

