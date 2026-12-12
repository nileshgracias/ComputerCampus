| Fall | Exit alt (0d288bf) | Exit neu |
|---|---|---|
| R1 Widersprüchliches Duplikat (B-01 failed, zweiter Eintrag passed) im Freigabelauf | 0 | 1 |
| R2 QA_REQUIRED_PROJECTS=chromium mit nur einem Browserbericht | 0 | 2 |
| R3 QA_REQUIRED_PROJECTS="," mit fehlgeschlagener Pflichtprüfung | 0 | 2 |
| R4 Angegebene Berichtsdatei fehlt (webkit) | 1 | 1 |
| R5 Manifest auf chromium verkürzt, B-01 gestrichen | 0 | 2 |
| R7 results-firefox.json enthält chromium-Ergebnisse (Zusammenführungsfehler) | 1 | 1 |
| R8 Beschädigte Berichtsdatei | 1 | 1 |
| R9 Unvollständiger Bericht (Statistik nennt 5 Tests, enthalten 2) | 0 | 1 |
| P1 Positivfall: alle drei Browser grün | 0 | 0 |
| R6 CI alt: cp aus 2 Artefakten mit gleichem Dateinamen | 1 Datei (eine still überschrieben) | neu: Dateien werden direkt übergeben, Duplikat → Exit 1 (Selbsttest Fall 17) |
