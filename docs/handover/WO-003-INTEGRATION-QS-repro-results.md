# WO-003-INTEGRATION-QS – Reproduktion vor und nach der Korrektur

Erzeugt mit `node docs/handover/WO-003-INTEGRATION-QS-repro.mjs --ref=<stand>` (synthetische Daten, D-008). Exit-Bedeutung: check-manifest 0 gültig/1 Verstoß/2 Referenz fehlt; qa-summary --partial 3 Teilprüfung bestanden/1 nicht bestanden; ci-gate 0 grün/1 rot. Die Spalte „Hinweis“ ist die Legende des jeweiligen Werkzeugs, keine Bewertung.


## Werkzeugstand: 76575b053cf01b6e53b2c2ff84a6ddc779d09823

| Fall | Beschreibung | Exit | Hinweis |
|---|---|---|---|
| QS-INT-001/a | F-13 (anspruchsvoll) durch F-99 (trivial) ersetzt, Prüfung offen | 0 |  |
| QS-INT-002/a | Altbestand + Prüfsumme + Register gemeinsam erweitert (ohne --base) | 0 |  |
| QS-INT-002/b1 | Push 1, Vergleich mit vorherigem Push | 1 |  |
| QS-INT-002/b2 | Push 2, Vergleich nur mit Push 1 (schrittweise Umgehung) | 0 |  |
| QS-INT-003/0 | Gültiger Bericht (Positivfall) | 3 | (3 = angenommen) |
| QS-INT-003/a | Annotation ist eine Zahl statt Objekt | 3 | (3 = angenommen) |
| QS-INT-003/b | Fehlerobjekt mit message als Zahl (Ergebnis failed) | 1 | Stacktrace (unkontrolliert) |
| QS-INT-003/c | Ergebnis passed, aber mit Fehlerliste | 3 | (3 = angenommen) |
| QS-INT-003/d | duration als Text | 3 | (3 = angenommen) |
| QS-INT-003/e | config.version fehlt | 3 | (3 = angenommen) |
| QS-INT-003/f | Ergebnis failed ohne jede Fehlerangabe | 1 | (3 = angenommen) |
| QS-INT-003/g | Übersprungenes Ergebnis bei expectedStatus passed | 1 | (3 = angenommen) |
| QS-INT-004/0 | Regulärer Testfehler (Exit 1, Bericht mit Fehlern) – Positivfall | 0 | (0 = Gate grün) |
| QS-INT-004/a | Exitcode 137 (Prozess abgebrochen), Bericht vollständig | 0 | (0 = Gate grün) |
| QS-INT-004/b | Exitcode 0, aber Bericht enthält fehlgeschlagene Tests | 0 | (0 = Gate grün) |
| QS-INT-004/c | Exitcode 1, aber Bericht vollständig bestanden | 0 | (0 = Gate grün) |
| QS-INT-004/d | Exitcode 2 (Konfigurations-/Ausführungsfehler), Bericht vorhanden | 0 | (0 = Gate grün) |
| QS-INT-004/e | Browser-Job fehlgeschlagen, Berichte vorhanden | 1 | (0 = Gate grün) |
| QS-INT-004/f | Metadaten ohne Prozessabschluss/Zeitstempel | 0 | (0 = Gate grün) |
| QS-INT-004/g | Browserbericht und Metadaten für webkit fehlen | 1 | (0 = Gate grün) |

## Werkzeugstand: working

| Fall | Beschreibung | Exit | Hinweis |
|---|---|---|---|
| QS-INT-001/a | F-13 (anspruchsvoll) durch F-99 (trivial) ersetzt, Prüfung offen | 1 |  |
| QS-INT-002/a | Altbestand + Prüfsumme + Register gemeinsam erweitert (ohne --base) | 1 |  |
| QS-INT-002/b1 | Push 1, Vergleich mit vorherigem Push | 1 |  |
| QS-INT-002/b2 | Push 2, Vergleich nur mit Push 1 (schrittweise Umgehung) | 1 |  |
| QS-INT-003/0 | Gültiger Bericht (Positivfall) | 3 | (3 = angenommen) |
| QS-INT-003/a | Annotation ist eine Zahl statt Objekt | 1 | (3 = angenommen) |
| QS-INT-003/b | Fehlerobjekt mit message als Zahl (Ergebnis failed) | 1 | (3 = angenommen) |
| QS-INT-003/c | Ergebnis passed, aber mit Fehlerliste | 1 | (3 = angenommen) |
| QS-INT-003/d | duration als Text | 1 | (3 = angenommen) |
| QS-INT-003/e | config.version fehlt | 1 | (3 = angenommen) |
| QS-INT-003/f | Ergebnis failed ohne jede Fehlerangabe | 1 | (3 = angenommen) |
| QS-INT-003/g | Übersprungenes Ergebnis bei expectedStatus passed | 1 | (3 = angenommen) |
| QS-INT-004/0 | Regulärer Testfehler (Exit 1, Bericht mit Fehlern) – Positivfall | 0 | (0 = Gate grün) |
| QS-INT-004/a | Exitcode 137 (Prozess abgebrochen), Bericht vollständig | 1 | (0 = Gate grün) |
| QS-INT-004/b | Exitcode 0, aber Bericht enthält fehlgeschlagene Tests | 1 | (0 = Gate grün) |
| QS-INT-004/c | Exitcode 1, aber Bericht vollständig bestanden | 1 | (0 = Gate grün) |
| QS-INT-004/d | Exitcode 2 (Konfigurations-/Ausführungsfehler), Bericht vorhanden | 1 | (0 = Gate grün) |
| QS-INT-004/e | Browser-Job fehlgeschlagen, Berichte vorhanden | 1 | (0 = Gate grün) |
| QS-INT-004/f | Metadaten ohne Prozessabschluss/Zeitstempel | 1 | (0 = Gate grün) |
| QS-INT-004/g | Browserbericht und Metadaten für webkit fehlen | 1 | (0 = Gate grün) |
