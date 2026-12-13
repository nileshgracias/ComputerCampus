# WO-003-INTEGRATION-QS-03 – Einzelfallzuordnung der Selbsttests

Grundlage: Konsolenausgaben der vier Selbsttests am Ausgangscommit 3aa2cf01e1de53c94e71818b7efeaf6d720698dd (295 Fälle) und am Abschlussstand. Herkunft: **295** = am Ausgangscommit vorhanden (Name gleich); **295, geändert** = Assertion in diesem Auftrag geändert (Begründung angegeben); **neu (QS-03)** = in diesem Auftrag ergänzt. Fixture-Änderungen waren nicht erforderlich (alle Fixtures enthielten seit QS-02 die zehn Projektfelder).

**Gesamt:** 344 Fälle = 294 unverändert + 1 geändert + 49 neu; entfernt: 0; nicht bestanden: 0.

## selftest-summary (136 → 176)

| Nr | Fall | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | Freigabelauf: alle Pflichtprüfungen in allen drei Browsern bestanden | 295 | unverändert | bestanden |
| 2 | Info-Prüfung fehlgeschlagen (ohne Einfluss) | 295 | unverändert | bestanden |
| 3 | Funktionsprüfung fehlgeschlagen (firefox) | 295 | unverändert | bestanden |
| 4 | Bekannter Fehler reproduziert | 295 | unverändert | bestanden |
| 5 | Nicht erfüllte Anforderung | 295 | unverändert | bestanden |
| 6 | Repository-Prüfung fehlgeschlagen | 295 | unverändert | bestanden |
| 7 | Pflichtprüfung fehlt im Bericht (nicht ausgeführt) | 295 | unverändert | bestanden |
| 8 | Pflichtprüfung ohne Ergebnis (results leer) | 295 | unverändert | bestanden |
| 9 | Pflichtprüfung übersprungen | 295 | unverändert | bestanden |
| 10 | Repository-Prüfung in chromium übersprungen | 295 | unverändert | bestanden |
| 11 | Zeitüberschreitung | 295 | unverändert | bestanden |
| 12 | Abgebrochen (interrupted) | 295 | unverändert | bestanden |
| 13 | Erst im Wiederholungsversuch bestanden (flaky) | 295 | unverändert | bestanden |
| 14 | test.fail()-Markierung | 295 | unverändert | bestanden |
| 15 | Doppeltes Ergebnis (gleicher Status) im selben Bericht | 295 | unverändert | bestanden |
| 16 | Widersprüchliche Ergebnisse (failed, danach passed) – früher falsch-grün | 295 | unverändert | bestanden |
| 17 | Zweite Berichtsdatei für chromium (Zusammenführungsfehler) | 295 | unverändert | bestanden |
| 18 | Doppeltes Info-Ergebnis | 295 | unverändert | bestanden |
| 19 | Bericht für webkit fehlt | 295 | unverändert | bestanden |
| 20 | Übergebene Berichtsdatei existiert nicht | 295 | unverändert | bestanden |
| 21 | Berichtsdatei beschädigt (kein JSON) | 295 | unverändert | bestanden |
| 22 | Bericht unvollständig: Statistik passt nicht zur Anzahl der Ergebnisse | 295 | unverändert | bestanden |
| 23 | Bericht unvollständig: stats fehlt | 295 | unverändert | bestanden |
| 24 | Bericht unvollständig: suites fehlt | 295 | unverändert | bestanden |
| 25 | Bericht ohne Testergebnisse | 295 | unverändert | bestanden |
| 26 | Globaler Fehler im Bericht (z. B. Ladefehler einer Testdatei) | 295 | unverändert | bestanden |
| 27 | Zusammenführungsfehler: results-firefox.json enthält chromium-Ergebnisse | 295 | unverändert | bestanden |
| 28 | Unzulässiges Browserprojekt (results-mobile.json) | 295 | unverändert | bestanden |
| 29 | Unzulässiger Dateiname | 295 | unverändert | bestanden |
| 30 | Nicht registrierter Test | 295 | unverändert | bestanden |
| 31 | Positiv: übersprungene Repository-Prüfungen in firefox/webkit sind gültig | 295 | unverändert | bestanden |
| 32 | Verschachtelt: Suite ist kein Objekt | 295 | unverändert | bestanden |
| 33 | Verschachtelt: suites einer Suite ist kein Array | 295 | unverändert | bestanden |
| 34 | Verschachtelt: Spec ohne tests | 295 | unverändert | bestanden |
| 35 | Verschachtelt: Test ohne projectName | 295 | unverändert | bestanden |
| 36 | Verschachtelt: results ist kein Array | 295 | unverändert | bestanden |
| 37 | Verschachtelt: Ergebnis ist kein Objekt | 295 | unverändert | bestanden |
| 38 | Pflichtfeld fehlt: config | 295 | unverändert | bestanden |
| 39 | Pflichtfeld fehlt: stats.unexpected | 295 | unverändert | bestanden |
| 40 | Ungültiger Datentyp: stats.expected als Text | 295 | unverändert | bestanden |
| 41 | Ungültiger Datentyp: spec.ok als Text | 295 | unverändert | bestanden |
| 42 | Ungültiger Datentyp: errors ist kein Array | 295 | unverändert | bestanden |
| 43 | Unbekannter Ergebniszustand | 295 | unverändert | bestanden |
| 44 | Unbekannter Teststatus | 295 | unverändert | bestanden |
| 45 | Ungültiger expectedStatus | 295 | unverändert | bestanden |
| 46 | Teststatus widerspricht Ergebnissen (expected, aber failed) | 295 | unverändert | bestanden |
| 47 | Statistik je Kategorie widersprüchlich bei gleicher Summe | 295 | unverändert | bestanden |
| 48 | spec.ok widerspricht Teststatus | 295 | unverändert | bestanden |
| 49 | retry-Index passt nicht zur Reihenfolge | 295 | unverändert | bestanden |
| 50 | Wiederholungsversuche in der Konfiguration (retries=2) | 295 | unverändert | bestanden |
| 51 | Mehrere Ergebnisse trotz retries=0 (flaky, strukturell gültig) | 295 | unverändert | bestanden |
| 52 | errors-Eintrag ohne message | 295 | unverändert | bestanden |
| 53 | Abgelehnter Bericht liefert keine Ergebnisse (Pflichtprüfungen fehlen) | 295 | unverändert | bestanden |
| 54 | INT-003 Positiv: info- und a11y-capture-Annotationen gültig | 295 | unverändert | bestanden |
| 55 | INT-003 Annotation ist eine Zahl | 295 | unverändert | bestanden |
| 56 | INT-003 Bericht mit einem ungültigen Test fließt nicht teilweise ein | 295 | unverändert | bestanden |
| 57 | INT-003 Annotation ohne type | 295 | unverändert | bestanden |
| 58 | INT-003 Annotation-description als Zahl | 295 | unverändert | bestanden |
| 59 | INT-003 info-Annotation ohne Text | 295 | unverändert | bestanden |
| 60 | INT-003 a11y-capture kein JSON | 295 | unverändert | bestanden |
| 61 | INT-003 a11y-capture anderem Projekt zugeordnet | 295 | unverändert | bestanden |
| 62 | INT-003 Fehlermeldung als Zahl (früher Absturz) | 295 | unverändert | bestanden |
| 63 | INT-003 Fehlerobjekt ist ein Text | 295 | unverändert | bestanden |
| 64 | INT-003 Ergebnis passed mit Fehlerliste | 295 | unverändert | bestanden |
| 65 | INT-003 Ergebnis failed ohne Fehlerangabe | 295 | unverändert | bestanden |
| 66 | INT-003 Übersprungenes Ergebnis bei expectedStatus passed | 295 | unverändert | bestanden |
| 67 | INT-003 expectedStatus skipped ohne skip-Annotation | 295 | unverändert | bestanden |
| 68 | INT-003 expectedStatus skipped, aber Ergebnis passed | 295 | unverändert | bestanden |
| 69 | INT-003 duration als Text | 295 | unverändert | bestanden |
| 70 | INT-003 Ergebnis ohne startTime | 295 | unverändert | bestanden |
| 71 | INT-003 Ergebnis ohne workerIndex | 295 | unverändert | bestanden |
| 72 | INT-003 Ergebnis ohne stdout | 295 | unverändert | bestanden |
| 73 | INT-003 config.version fehlt | 295 | unverändert | bestanden |
| 74 | INT-003 stats.startTime kein Zeitstempel | 295 | unverändert | bestanden |
| 75 | INT-003 stats.duration negativ | 295 | unverändert | bestanden |
| 76 | INT-003 projectId ≠ projectName | 295 | unverändert | bestanden |
| 77 | INT-003 test.annotations fehlt | 295 | unverändert | bestanden |
| 78 | INT-003 spec.ok fehlt | 295 | unverändert | bestanden |
| 79 | INT-003 spec.tags keine Texte | 295 | unverändert | bestanden |
| 80 | INT-003 Berichtsdatei ist ein Verzeichnis (kontrolliert, kein Absturz) | 295 | unverändert | bestanden |
| 81 | B02-T01 stdout enthält null | 295 | unverändert | bestanden |
| 82 | B02 stdout-Eintrag text ist eine Zahl | 295 | unverändert | bestanden |
| 83 | B02 stdout-Eintrag mit text und buffer | 295 | unverändert | bestanden |
| 84 | B02 stdout-Eintrag leer | 295 | unverändert | bestanden |
| 85 | B02 stderr-Eintrag buffer ist eine Zahl | 295 | unverändert | bestanden |
| 86 | B02 Positiv: gültige stdout-/stderr-Varianten (text, buffer) | 295 | unverändert | bestanden |
| 87 | B02-T02 Ungültiges Objekt in attachments | 295 | unverändert | bestanden |
| 88 | B02 Anhang ist null | 295 | unverändert | bestanden |
| 89 | B02 Anhang ohne contentType | 295 | unverändert | bestanden |
| 90 | B02 Anhang-body ist eine Zahl | 295 | unverändert | bestanden |
| 91 | B02 Positiv: gültige Anhänge (path, body) | 295 | unverändert | bestanden |
| 92 | B02-T03a error.location mit ungültigen Typen | 295 | unverändert | bestanden |
| 93 | B02-T03b errorLocation mit ungültigen Typen | 295 | unverändert | bestanden |
| 94 | B02 errors[0].location.line negativ | 295 | unverändert | bestanden |
| 95 | B02 errorLocation ist ein Text | 295 | unverändert | bestanden |
| 96 | B02 result.errors[0] ohne message (JSONReportError) | 295 | unverändert | bestanden |
| 97 | B02 error.cause mit ungültigem Typ | 295 | unverändert | bestanden |
| 98 | B02 error.cause-Kette zu tief | 295 | unverändert | bestanden |
| 99 | B02 Positiv: gültige Fehlerposition, errorLocation und cause werden als regulärer Testfehler ausgewertet | 295 | unverändert | bestanden |
| 100 | B02 Annotation-location mit ungültigen Typen | 295 | unverändert | bestanden |
| 101 | B02 Schritt (steps) mit ungültigen Typen | 295 | unverändert | bestanden |
| 102 | B02 Positiv: gültige verschachtelte Schritte | 295 | unverändert | bestanden |
| 103 | B02 shardIndex negativ | 295 | unverändert | bestanden |
| 104 | B02 Pflichtfeld spec.id fehlt | 295 | unverändert | bestanden |
| 105 | B02 Pflichtfeld spec.line fehlt | 295 | unverändert | bestanden |
| 106 | B02 Pflichtfeld suite.file fehlt | 295 | unverändert | bestanden |
| 107 | B02 Pflichtfeld test.projectId fehlt | 295 | unverändert | bestanden |
| 108 | B02 Pflichtfeld test.timeout fehlt | 295 | unverändert | bestanden |
| 109 | B02 Pflichtfeld result.parallelIndex fehlt | 295 | unverändert | bestanden |
| 110 | B02 config.projects[].outputDir mit falschem Typ | 295 | unverändert | bestanden |
| 111 | B02 config.projects[] nur mit name/retries (Restbefund D-051) → abgelehnt | 295, geändert (vorher: „B02 Positiv: Konfigurationsangaben der Projekte ohne Auswertungseinfluss dürfen fehlen (nur name/retries erforderlich)“) | Erwartung umgekehrt (Exit 0 → 1): Der Fall bildete genau die mit D-051 verworfene Abgrenzung ab; Eingabe unverändert (Projekt nur mit name/retries). | bestanden |
| 112 | B02 config.projects[].id ≠ name | 295 | unverändert | bestanden |
| 113 | B02 config.projects[].testMatch keine Textliste | 295 | unverändert | bestanden |
| 114 | B02 config.projects[].repeatEach 0 | 295 | unverändert | bestanden |
| 115 | B02-NK02 config.projects[].id fehlt | neu (QS-03) | – | bestanden |
| 116 | B02-NK02 config.projects[].outputDir fehlt | neu (QS-03) | – | bestanden |
| 117 | B02-NK02 config.projects[].repeatEach fehlt | neu (QS-03) | – | bestanden |
| 118 | B02-NK02 config.projects[].metadata fehlt | neu (QS-03) | – | bestanden |
| 119 | B02-NK02 config.projects[].testDir fehlt | neu (QS-03) | – | bestanden |
| 120 | B02-NK02 config.projects[].testIgnore fehlt | neu (QS-03) | – | bestanden |
| 121 | B02-NK02 config.projects[].testMatch fehlt | neu (QS-03) | – | bestanden |
| 122 | B02-NK02 config.projects[].timeout fehlt | neu (QS-03) | – | bestanden |
| 123 | B02-NK02 config.projects[].retries fehlt | neu (QS-03) | – | bestanden |
| 124 | B02-NK03 config.projects[].id = 5 | neu (QS-03) | – | bestanden |
| 125 | B02-NK03 config.projects[].id = null | neu (QS-03) | – | bestanden |
| 126 | B02-NK03 config.projects[].outputDir = null | neu (QS-03) | – | bestanden |
| 127 | B02-NK03 config.projects[].outputDir = ["/x"] | neu (QS-03) | – | bestanden |
| 128 | B02-NK03 config.projects[].testDir = 5 | neu (QS-03) | – | bestanden |
| 129 | B02-NK03 config.projects[].testDir = {} | neu (QS-03) | – | bestanden |
| 130 | B02-NK03 config.projects[].repeatEach = "1" | neu (QS-03) | – | bestanden |
| 131 | B02-NK03 config.projects[].repeatEach = -1 | neu (QS-03) | – | bestanden |
| 132 | B02-NK03 config.projects[].repeatEach = 0.5 | neu (QS-03) | – | bestanden |
| 133 | B02-NK03 config.projects[].repeatEach = null | neu (QS-03) | – | bestanden |
| 134 | B02-NK03 config.projects[].metadata = [] | neu (QS-03) | – | bestanden |
| 135 | B02-NK03 config.projects[].metadata = null | neu (QS-03) | – | bestanden |
| 136 | B02-NK03 config.projects[].metadata = "x" | neu (QS-03) | – | bestanden |
| 137 | B02-NK03 config.projects[].testIgnore = "**/x" | neu (QS-03) | – | bestanden |
| 138 | B02-NK03 config.projects[].testIgnore = [1] | neu (QS-03) | – | bestanden |
| 139 | B02-NK03 config.projects[].testIgnore = null | neu (QS-03) | – | bestanden |
| 140 | B02-NK03 config.projects[].testMatch = "**/*.spec.mjs" | neu (QS-03) | – | bestanden |
| 141 | B02-NK03 config.projects[].testMatch = [null] | neu (QS-03) | – | bestanden |
| 142 | B02-NK03 config.projects[].testMatch = {} | neu (QS-03) | – | bestanden |
| 143 | B02-NK03 config.projects[].timeout = "30000" | neu (QS-03) | – | bestanden |
| 144 | B02-NK03 config.projects[].timeout = -1 | neu (QS-03) | – | bestanden |
| 145 | B02-NK03 config.projects[].timeout = null | neu (QS-03) | – | bestanden |
| 146 | B02-NK03 Positiv: gültige Variante config.projects[].repeatEach = 2 | neu (QS-03) | – | bestanden |
| 147 | B02-NK03 Positiv: gültige Variante config.projects[].timeout = 0 | neu (QS-03) | – | bestanden |
| 148 | B02-NK03 Positiv: gültige Variante config.projects[].metadata = {"fiktiv":{"verschachtelt":[1,"a"]}} | neu (QS-03) | – | bestanden |
| 149 | B02-NK03 Positiv: gültige Variante config.projects[].testIgnore = ["/fiktiv-regex/i","**/node_modules/**"] | neu (QS-03) | – | bestanden |
| 150 | B02-NK03 Positiv: gültige Variante config.projects[].testMatch = [] | neu (QS-03) | – | bestanden |
| 151 | B02-NK03 Positiv: gültige Variante config.projects[].outputDir = "" | neu (QS-03) | – | bestanden |
| 152 | B02-NK03 Positiv: gültige Variante config.projects[].testDir = "" | neu (QS-03) | – | bestanden |
| 153 | B02-NK04 Positiv: config.projects[] mit allen drei Projekten (wie reale Berichte) | neu (QS-03) | – | bestanden |
| 154 | B02-NK04 Fremdes Projekt in config.projects[] unvollständig → abgelehnt | neu (QS-03) | – | bestanden |
| 155 | B02 Positiv: zusätzliche, nicht typisierte Felder werden nicht pauschal abgelehnt | 295 | unverändert | bestanden |
| 156 | QA_REQUIRED_PROJECTS=chromium wird abgelehnt (früher falsch-grün) | 295 | unverändert | bestanden |
| 157 | QA_REQUIRED_PROJECTS="," wird abgelehnt (früher grün trotz Fehler) | 295 | unverändert | bestanden |
| 158 | QA_REQUIRED_PROJECTS leer gesetzt wird abgelehnt | 295 | unverändert | bestanden |
| 159 | Nur chromium-Bericht ohne --partial (Freigabelauf) → nicht bestanden | 295 | unverändert | bestanden |
| 160 | --partial=chromium ohne Befund → Teilprüfung, kein Freigabelauf (Exit 3) | 295 | unverändert | bestanden |
| 161 | --partial mit allen drei Projekten bleibt Teilprüfung (Exit 3) | 295 | unverändert | bestanden |
| 162 | --partial=chromium mit Fehlschlag | 295 | unverändert | bestanden |
| 163 | --partial=chromium, aber zusätzlich firefox-Bericht übergeben | 295 | unverändert | bestanden |
| 164 | --partial= (leer) | 295 | unverändert | bestanden |
| 165 | --partial=edge (unbekannt) | 295 | unverändert | bestanden |
| 166 | --partial=chromium,chromium (doppelt) | 295 | unverändert | bestanden |
| 167 | Unbekannte Option | 295 | unverändert | bestanden |
| 168 | Keine Berichtsdatei angegeben | 295 | unverändert | bestanden |
| 169 | Manifest: Browsermatrix auf chromium verkürzt | 295 | unverändert | bestanden |
| 170 | Manifest: doppelter Titel | 295 | unverändert | bestanden |
| 171 | Manifest: Funktionsprüfung als chromium-only eingeschränkt | 295 | unverändert | bestanden |
| 172 | Manifest: Repository-Prüfung nicht chromium-only | 295 | unverändert | bestanden |
| 173 | Manifest: ungültiger Titel ohne Präfix | 295 | unverändert | bestanden |
| 174 | Manifest: leere Testliste | 295 | unverändert | bestanden |
| 175 | Manifest: beschädigt | 295 | unverändert | bestanden |
| 176 | Manifest: unbekanntes Feld (z. B. optional:true) | 295 | unverändert | bestanden |

Entfernt ohne Nachfolger: keine.

## selftest-ci-gate (59 → 68)

| Nr | Fall | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | Alle Jobs erfolgreich, Metadaten gültig (Testfehler ausgewertet durch qa-summary) | 295 | unverändert | bestanden |
| 2 | Browser-Job fehlgeschlagen | 295 | unverändert | bestanden |
| 3 | Browser-Job abgebrochen | 295 | unverändert | bestanden |
| 4 | Browser-Job übersprungen | 295 | unverändert | bestanden |
| 5 | Browser-Job fehlt in needs | 295 | unverändert | bestanden |
| 6 | Selbsttest-Job fehlgeschlagen | 295 | unverändert | bestanden |
| 7 | Laufmetadaten für webkit fehlen (nur Berichte vorhanden) | 295 | unverändert | bestanden |
| 8 | Bericht aus anderem Commit | 295 | unverändert | bestanden |
| 9 | Bericht aus anderem Workflow-Lauf | 295 | unverändert | bestanden |
| 10 | Bericht aus anderem Versuch | 295 | unverändert | bestanden |
| 11 | Metadaten mit falschem Projekt | 295 | unverändert | bestanden |
| 12 | Doppelte Metadaten für chromium | 295 | unverändert | bestanden |
| 13 | Metadaten beschädigt | 295 | unverändert | bestanden |
| 14 | Bericht fehlt trotz Metadaten | 295 | unverändert | bestanden |
| 15 | Bericht nachträglich verändert (Prüfsumme) | 295 | unverändert | bestanden |
| 16 | Playwright-Exitcode fehlt (Testschritt nicht gelaufen) | 295 | unverändert | bestanden |
| 17 | Metadaten für unzulässiges Projekt | 295 | unverändert | bestanden |
| 18 | INT-004 Positiv: alle Tests erwartungsgemäß, Exit 0 | 295 | unverändert | bestanden |
| 19 | INT-004 Positiv: reguläre Testfehler in einem Browser bleiben auswertbar | 295 | unverändert | bestanden |
| 20 | INT-004 N1 Unerwarteter Exitcode 2 trotz vollständig aussehendem Bericht | 295 | unverändert | bestanden |
| 21 | INT-004 N1b Exitcode 3 trotz Bericht | 295 | unverändert | bestanden |
| 22 | INT-004 N2 Prozessabbruch (Exit 137/SIGKILL) trotz Berichtsdatei | 295 | unverändert | bestanden |
| 23 | INT-004 N2b Abbruch durch Signal ohne Exitcode | 295 | unverändert | bestanden |
| 24 | INT-004 N2c Prozessabschluss nicht belegt | 295 | unverändert | bestanden |
| 25 | INT-004 N3 Exit 0, aber Bericht mit Testfehlern | 295 | unverändert | bestanden |
| 26 | INT-004 N3b Exit 1, aber Bericht vollständig bestanden | 295 | unverändert | bestanden |
| 27 | INT-004 N3c Exit 0, aber globaler Fehler im Bericht | 295 | unverändert | bestanden |
| 28 | INT-004 N4 Fehlgeschlagener Browser-Job trotz vollständiger Berichte | 295 | unverändert | bestanden |
| 29 | INT-004 N5 Metadaten mit altem Schema v1 | 295 | unverändert | bestanden |
| 30 | INT-004 N5b Zeitstempel fehlen | 295 | unverändert | bestanden |
| 31 | INT-004 N5c Widersprüchliche Zeitstempel | 295 | unverändert | bestanden |
| 32 | INT-004 N5d Bericht außerhalb des Job-Zeitfensters (aus anderem Lauf) | 295 | unverändert | bestanden |
| 33 | INT-004 N5e Bericht enthält Ergebnisse anderer Projekte | 295 | unverändert | bestanden |
| 34 | INT-004 N5f Bericht formal ungültig (passende Prüfsumme) | 295 | unverändert | bestanden |
| 35 | INT-004 N5g Bericht beschädigt (passende Prüfsumme) | 295 | unverändert | bestanden |
| 36 | INT-004 N6 Fehlender Browserbericht und Metadaten | 295 | unverändert | bestanden |
| 37 | INT-004 Metadaten sind ein Array (kontrolliert, kein Absturz) | 295 | unverändert | bestanden |
| 38 | B03 Kontrollbericht gültig (Beginn 30 s nach Jobbeginn, Ende vor Metadaten) → grün | 295 | unverändert | bestanden |
| 39 | B03 Reproduktion: Dauer 60 min, Metadaten nach 5 min → rot | 295 | unverändert | bestanden |
| 40 | B03 Grenzwert: Berichtsende genau Metadaten + 2000 ms → grün | 295 | unverändert | bestanden |
| 41 | B03 Grenzwert: Berichtsende Metadaten + 2001 ms → rot | 295 | unverändert | bestanden |
| 42 | B03 Grenzwert: Berichtsbeginn genau 2000 ms vor Jobbeginn → grün | 295 | unverändert | bestanden |
| 43 | B03 Grenzwert: Berichtsbeginn 2001 ms vor Jobbeginn → rot | 295 | unverändert | bestanden |
| 44 | B03 Berichtsbeginn nach dem Schreiben der Metadaten → rot | 295 | unverändert | bestanden |
| 45 | B03 Ungültige Dauer: negativ → rot (Bericht ungültig) | 295 | unverändert | bestanden |
| 46 | B03 Ungültige Dauer: nicht endlich (JSON null) → rot | 295 | unverändert | bestanden |
| 47 | B03 Ungültige Dauer: Text → rot | 295 | unverändert | bestanden |
| 48 | B03 Ergebnis endet nach den Metadaten (Ergebnisdauer 60 min) → rot | 295 | unverändert | bestanden |
| 49 | B03 Ergebnis beginnt vor dem Jobbeginn → rot | 295 | unverändert | bestanden |
| 50 | B03 Ergebnis endet nach dem Berichtsende (Start-/Endzeitwiderspruch) → rot | 295 | unverändert | bestanden |
| 51 | B03 Metadaten-Zeitstempel ohne Zeitzone → rot | 295 | unverändert | bestanden |
| 52 | B03 Berichtsbeginn ohne Zeitzone → rot | 295 | unverändert | bestanden |
| 53 | B03 Toleranz nicht durch den Bericht erweiterbar (Angabe im Bericht wird ignoriert) → rot | 295 | unverändert | bestanden |
| 54 | B02 stdout enthält null (Prüfsumme passt) → rot | 295 | unverändert | bestanden |
| 55 | B02 Ungültiger Anhang (Prüfsumme passt) → rot | 295 | unverändert | bestanden |
| 56 | B02 Ungültige errorLocation (Prüfsumme passt) → rot | 295 | unverändert | bestanden |
| 57 | B02-NK05 config.projects[].id fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 58 | B02-NK05 config.projects[].outputDir fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 59 | B02-NK05 config.projects[].repeatEach fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 60 | B02-NK05 config.projects[].metadata fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 61 | B02-NK05 config.projects[].testDir fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 62 | B02-NK05 config.projects[].testIgnore fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 63 | B02-NK05 config.projects[].testMatch fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 64 | B02-NK05 config.projects[].timeout fehlt (Prüfsumme passt, alle Tests bestanden) → rot | neu (QS-03) | – | bestanden |
| 65 | B02-NK05 Positive Kontrolle: vollständige Berichte, alle Tests bestanden → grün | neu (QS-03) | – | bestanden |
| 66 | NEEDS_JSON fehlt | 295 | unverändert | bestanden |
| 67 | NEEDS_JSON beschädigt | 295 | unverändert | bestanden |
| 68 | EXPECTED_SHA fehlt | 295 | unverändert | bestanden |

Entfernt ohne Nachfolger: keine.

## selftest-manifest (86 → 86)

| Nr | Fall | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | A Keine Abweichung, leeres Register → gültig | 295 | unverändert | bestanden |
| 2 | A Pflichtprüfung entfernt ohne Registereintrag → Verstoß | 295 | unverändert | bestanden |
| 3 | A Pflichtprüfung entfernt, Eintrag vollständig, aber Prüfung offen → Verstoß | 295 | unverändert | bestanden |
| 4 | A Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (belegter Prüfbericht und Entscheidung auf main nennen ID) → gültig | 295 | unverändert | bestanden |
| 5 | A Bestätigung verweist auf Prüfbericht/Entscheidung ohne diese Änderungs-ID → Verstoß | 295 | unverändert | bestanden |
| 6 | A Beliebige vorhandene Entscheidungs-ID (D-902) mit Auszug aus D-901 → Verstoß | 295 | unverändert | bestanden |
| 7 | A Auszug zu kurz → Verstoß | 295 | unverändert | bestanden |
| 8 | A Bestätigung durch nicht berechtigte Person → Verstoß | 295 | unverändert | bestanden |
| 9 | A Hochstufung I→R (Verschärfung) mit offener Prüfung → formal gültig | 295 | unverändert | bestanden |
| 10 | A Herabstufung F→I mit offener Prüfung → Verstoß | 295 | unverändert | bestanden |
| 11 | A Einschränkung auf chromium-only mit offener Prüfung → Verstoß | 295 | unverändert | bestanden |
| 12 | A Neue Pflichtprüfung nicht dokumentiert → Verstoß | 295 | unverändert | bestanden |
| 13 | A Registereintrag ohne tatsächliche Änderung → Verstoß | 295 | unverändert | bestanden |
| 14 | A Zwei Einträge für dieselbe Entfernung → Verstoß | 295 | unverändert | bestanden |
| 15 | A Abgelehnte Änderung → Verstoß | 295 | unverändert | bestanden |
| 16 | A INT-001 Ersetzung Pflicht→Pflicht (F-02 → F-09) mit offener Prüfung → Verstoß (Lücke vor Korrektur) | 295 | unverändert | bestanden |
| 17 | A INT-001 Ersetzung anspruchsvoll → weniger anspruchsvoll (F-02 → L-09 chromium-only) offen → Verstoß | 295 | unverändert | bestanden |
| 18 | A INT-001 Ersetzung Pflicht→Pflicht mit belegter Bestätigung → gültig | 295 | unverändert | bestanden |
| 19 | A INT-001 Umbenennung einer Pflichtprüfung (F-02 → F-02 Zwei neu) offen → Verstoß | 295 | unverändert | bestanden |
| 20 | A INT-001 Bestätigung behauptet, Beleg fehlt → Verstoß | 295 | unverändert | bestanden |
| 21 | A INT-001 Beleg-Commit gehört nicht zu main → Verstoß | 295 | unverändert | bestanden |
| 22 | A INT-001 Auszug steht nicht im Prüfbericht → Verstoß | 295 | unverändert | bestanden |
| 23 | A INT-001 Weder Entscheidung noch Prüfberichtsauszug nennen die ID → Verstoß | 295 | unverändert | bestanden |
| 24 | A INT-001 Bestätigende Entscheidung nicht im DECISION_LOG des Beleg-Commits → Verstoß | 295 | unverändert | bestanden |
| 25 | A INT-001 Prüfbericht außerhalb docs/reviews → Verstoß | 295 | unverändert | bestanden |
| 26 | A INT-001 Verschärfung mit unbelegter behaupteter Bestätigung → Verstoß | 295 | unverändert | bestanden |
| 27 | A B01-T03 Gebundener Datensatz (Hash im Beleg) unverändert → gültig | 295 | unverändert | bestanden |
| 28 | A B01-T01a Nachfolger nachträglich geändert (F-09 → F-08), Beleg unverändert → Verstoß | 295 | unverändert | bestanden |
| 29 | A B01-T01b Vorgänger nachträglich geändert (F-02 → F-01), Beleg unverändert → Verstoß | 295 | unverändert | bestanden |
| 30 | A B01 Typ nachträglich geändert (reclassified → removed + F-09 ungeprüft) → Verstoß | 295 | unverändert | bestanden |
| 31 | A B01 Entscheidungsbezug nachträglich geändert (D-901 statt D-904) → Verstoß | 295 | unverändert | bestanden |
| 32 | A B01 Register und Hash gleichzeitig geändert (neuer Hash nur im Auszug, nicht im Prüfbericht) → Verstoß | 295 | unverändert | bestanden |
| 33 | A B01-T02 Ausgangslage: drei gebundene Ergänzungen → gültig | 295 | unverändert | bestanden |
| 34 | A B01-T02 Bestätigung von MC-003 für den Wegfall der Pflichtprüfung F-02 wiederverwendet → Verstoß | 295 | unverändert | bestanden |
| 35 | A B01-T02 checkMandatoryKept: Wiederverwendung → Verstoß | 295 | unverändert | bestanden |
| 36 | A B01-T03 checkMandatoryKept: gebundene Ersetzung → gültig | 295 | unverändert | bestanden |
| 37 | A B01 Historischer Beleg, Datensatz exakt wie bestätigter Stand → gültig | 295 | unverändert | bestanden |
| 38 | A B01 Historischer Beleg, Nachfolger geändert → Verstoß | 295 | unverändert | bestanden |
| 39 | A B01 Historischer Beleg, Geltung eingeschränkt (chromium-only) → Verstoß | 295 | unverändert | bestanden |
| 40 | A B01 Historischer Beleg, Kategorie geändert (F-09 → I-09) → Verstoß | 295 | unverändert | bestanden |
| 41 | A B01 Historischer Beleg, Entscheidungsauszug geändert → Verstoß | 295 | unverändert | bestanden |
| 42 | A B01 Historischer Beleg für ID außerhalb des bestätigten Stands (MC-002) → Verstoß | 295 | unverändert | bestanden |
| 43 | A B01 Beleg-Commit als Kurzform (7 Zeichen) → Verstoß | 295 | unverändert | bestanden |
| 44 | A B01 Bindung ohne ermittelbaren Datensatzhash → kontrolliert abgelehnt | 295 | unverändert | bestanden |
| 45 | B origin/main (Belegquelle) in der lokalen Kopie verfügbar | 295 | unverändert | bestanden |
| 46 | B Arbeitsstand gegenüber verbindlicher Referenz formal gültig (ohne Testliste) | 295 | unverändert | bestanden |
| 47 | B Arbeitsstand: Manifest stimmt exakt mit Testliste überein | 295 | unverändert | bestanden |
| 48 | B Push 1 (Entfernung, Vergleich mit vorherigem Push) → Verstoß | 295 | unverändert | bestanden |
| 49 | B Push 2 (Vergleich nur mit Push 1 wäre unauffällig) → verbindliche Referenz bleibt Verstoß | 295 | unverändert | bestanden |
| 50 | B Push 2: Vergleich mit Push 1 allein meldet keine Abschwächung (Nachweis der früheren Lücke) | 295 | unverändert | bestanden |
| 51 | B Push 2: auch die Integrationsreferenz 76575b0 meldet den Wegfall | 295 | unverändert | bestanden |
| 52 | B Entfernung mit beliebiger vorhandener Entscheidung (D-001, wörtlicher Auszug) und offener Prüfung → Verstoß | 295 | unverändert | bestanden |
| 53 | B … mit behaupteter Bestätigung ohne vorhandene Prüfdatei → Verstoß | 295 | unverändert | bestanden |
| 54 | B Echte Bestätigungen MC-001–018 sind auf main belegt (Prüfbericht Kim, D-046) | 295 | unverändert | bestanden |
| 55 | B Beleg-Commit nicht auf main (Integrationsbranch) → Verstoß | 295 | unverändert | bestanden |
| 56 | B Manipulierter Prüfberichtsauszug → Verstoß | 295 | unverändert | bestanden |
| 57 | B Bestätigung Claude statt freigabeberechtigter Person → Verstoß | 295 | unverändert | bestanden |
| 58 | B main-Referenz nicht verfügbar → Bestätigungen nicht belegbar → Verstoß | 295 | unverändert | bestanden |
| 59 | B Ersetzung Pflicht→Pflicht im echten Manifest, Prüfung offen → Verstoß | 295 | unverändert | bestanden |
| 60 | B Wegfall einer bei der Integration ergänzten Pflichtprüfung → Verstoß gegenüber 76575b0 | 295 | unverändert | bestanden |
| 61 | B B01-T01 MC-001/MC-002 Nachfolger vertauscht, Bestätigung unverändert → Verstoß | 295 | unverändert | bestanden |
| 62 | B B01-T02 Bestätigung von MC-003 für Wegfall von F-13 maus wiederverwendet → Verstoß | 295 | unverändert | bestanden |
| 63 | B B01-T02 … auch Integrationsreferenz und --base melden den Wegfall | 295 | unverändert | bestanden |
| 64 | B B01 Entscheidungsauszug eines bestätigten Eintrags geändert → Verstoß | 295 | unverändert | bestanden |
| 65 | B B01 Gegenprobe des bestätigten Stands manipuliert → kein Freigabelauf (Exit 2) | 295 | unverändert | bestanden |
| 66 | B B01 Beleg-Commit als Kurzform → Verstoß | 295 | unverändert | bestanden |
| 67 | B B01 Beleg-Commit vollständig, aber nicht vorhanden → Verstoß | 295 | unverändert | bestanden |
| 68 | B B01 --base als Kurzform → kein Freigabelauf (Exit 2) | 295 | unverändert | bestanden |
| 69 | B B01 --base als symbolischer Name → kein Freigabelauf (Exit 2) | 295 | unverändert | bestanden |
| 70 | B B01 --base vollständig, aber nicht vorhanden → kein Freigabelauf (Exit 2) | 295 | unverändert | bestanden |
| 71 | B A11Y-1 Unautorisierte Erweiterung (nur Datei) → Verstoß | 295 | unverändert | bestanden |
| 72 | B A11Y-2 Gleichzeitige Manipulation von Datei und Prüfsummen-Konstante → Verstoß (feste Referenz) | 295 | unverändert | bestanden |
| 73 | B A11Y-2 … Prüfsummenvergleich allein wäre unauffällig (Nachweis der früheren Lücke) | 295 | unverändert | bestanden |
| 74 | B A11Y-3 Schrittweise Erweiterung über mehrere Pushes → Verstoß | 295 | unverändert | bestanden |
| 75 | B A11Y-4 Referenzcommit nicht abrufbar → kein Freigabelauf (Exit 2) | 295 | unverändert | bestanden |
| 76 | B A11Y-5 Gleiche Anzahl, aber neuer konkreter Befund → Verstoß | 295 | unverändert | bestanden |
| 77 | B A11Y-6 Veränderte Zuordnung (Browser) → Verstoß | 295 | unverändert | bestanden |
| 78 | B A11Y-6 Veränderte Zuordnung (Zustand) → Verstoß | 295 | unverändert | bestanden |
| 79 | B A11Y-6 Veränderte Zuordnung (Regel) → Verstoß | 295 | unverändert | bestanden |
| 80 | B A11Y-6 Veränderte Zuordnung (Schweregrad) → Verstoß | 295 | unverändert | bestanden |
| 81 | B A11Y Positiv: behobener Altbefund (Wegfall) ist kein Verstoß | 295 | unverändert | bestanden |
| 82 | B A11Y AB-001 ohne Referenzcommit → Verstoß | 295 | unverändert | bestanden |
| 83 | B Testfall ohne Manifesteintrag → Verstoß | 295 | unverändert | bestanden |
| 84 | B Manifesteintrag ohne Testfall → Verstoß | 295 | unverändert | bestanden |
| 85 | B Flacher Klon enthält die verbindliche Referenz nicht | 295 | unverändert | bestanden |
| 86 | B Flacher Klon: verbindliche Referenz fehlt → kein Freigabelauf (Exit 2) | 295 | unverändert | bestanden |

Entfernt ohne Nachfolger: keine.

## selftest-a11y (14 → 14)

| Nr | Fall | Herkunft | Änderung / Begründung | Ergebnis |
|---|---|---|---|---|
| 1 | 1 Unveränderter Altbestand → keine neuen Befunde (bestanden) | 295 | unverändert | bestanden |
| 2 | 2 Reduzierter Altbestand ohne neue Verstöße → bestanden, behobene nur als Hinweis | 295 | unverändert | bestanden |
| 3 | 3 Zusätzlicher schwerwiegender Verstoß → rot | 295 | unverändert | bestanden |
| 4 | 4 Neuer Verstoß bei unveränderter Gesamtanzahl (anderer behoben) → rot | 295 | unverändert | bestanden |
| 5 | 6a Veränderter Schweregrad bei gleicher Anzahl → neuer Befund (rot) | 295 | unverändert | bestanden |
| 6 | 6b Veränderte Regel bei gleicher Anzahl → neuer Befund (rot) | 295 | unverändert | bestanden |
| 7 | 6c Verschobene Zuordnung (Browser/Zustand) bei gleicher Anzahl → neue Kennung erkannt | 295 | unverändert | bestanden |
| 8 | Gültige Referenz wird geladen | 295 | unverändert | bestanden |
| 9 | 5a Fehlende Referenz → Fehler (rot) | 295 | unverändert | bestanden |
| 10 | 5b Beschädigte Referenz (Prüfsumme passt) → Fehler (rot) | 295 | unverändert | bestanden |
| 11 | 5c Unautorisiert erweiterte Referenz (Prüfsumme weicht ab) → Fehler (rot) | 295 | unverändert | bestanden |
| 12 | 5d Unvollständige Referenz (Zustand fehlt) → Fehler (rot) | 295 | unverändert | bestanden |
| 13 | Ungültige Befundkennung wird erkannt | 295 | unverändert | bestanden |
| 14 | Unbekanntes Browserprojekt in der Referenz wird erkannt | 295 | unverändert | bestanden |

Entfernt ohne Nachfolger: keine.

