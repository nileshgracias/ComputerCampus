# Unabhängige Nachprüfung WO-003-INTEGRATION-QS – 12.12.2026
Prüfstand 9060168564171837e5781b3db96fe7ee4e7a3b1e, Basis 76575b053cf01b6e53b2c2ff84a6ddc779d09823, D-047. Zwischenbericht über alle zwölf Prüfpunkte, keine abschließende Abnahme. 
## Ergebnisse
| ID | Bewertung | Nachweis/Grenze |
|---|---|---|
| QS-NP-01 | Dateiumfang konform | Git-Bäume: 15 geänderte/neue Dateien, keine Löschung; QA-Workflow, Register, 9 Werkzeug-/Selbsttestdateien, 4 Übergabedateien. Keine Anwendung. Lokale Prozesshistorie und Repository-Einstellungen nicht unabhängig verifiziert. |
| QS-NP-02 | Bestanden | Alle acht Anwendungsblobs identisch. |
| QS-NP-03 | Bestanden im Dateivergleich | Manifest und sämtliche qa/tests unverändert; finaler CI-Log 80/80 und 98/98. |
| QS-NP-04 | Teilgeprüft | check-manifest lädt feste ursprüngliche und Integrationsreferenz; Belegreader prüft Commit-Abstammung von main und liest Belegdatei. Vollständige Prüfung verifyConfirmation und Registereinträge sowie eigene Negativreproduktion offen. Testkörper bei gleichem Titel bleiben Reviewpflicht. |
| QS-NP-05 | Herkunft weitgehend bestätigt | Drei Original-ZIPs 16599855807, 16599945499, 16599043330 aus Lauf 48933683990 heruntergeladen und JSON lokal gelesen. Je 16 Zustände, 32 konkrete serious-Befunde, keine critical; visuell abgeglichene Selektoren entsprechen gelesener Referenz. Metadaten: SHA 2895359cdf9c92265484322c925f23cf23063cc4, Lauf 48933683990, Versuch 1, Exit 1. Eigene SHA256 der JSONs stimmen mit Metadaten überein: chromium f1670f0bf5e2e5123097bd32b506f95cc4a52ee6428022d1e1f7542dc4e3e8ef; firefox 397022f8633bced6ccb9daa9d43e8041390e1edaeff988afcc525e6648092789; webkit 9f07d1b7253337c19f362ad607f142f9b15601beed2953c3fc1ce9c8e010d1ca. Automatisierter exakter Mengenvergleich mit Referenzdatei und deren eigener SHA256 sowie ZIP-Digests noch offen. Keine WCAG-Konformitätsaussage. |
| QS-NP-06 | Teilgeprüft | check-manifest lädt AB-001 aus festem Commit, prüft Hash und zusätzliche konkrete Fingerprints. Gemeinsame Manipulation von Werkzeug/Anker bleibt QS-INT-006. Eigene Negativtests offen. |
| QS-NP-07 | Offen | Claude beschreibt erweiterte Struktur-/Semantikprüfung; vollständiger unabhängiger Code- und Fixture-Review noch nicht abgeschlossen. |
| QS-NP-08 | Teilgeprüft | Original-Logs bestätigen Gate grün bei regulären Fehlern und rot bei fehlgeschlagenem Firefox-Job. Weitere Exitcode-/Prozessfälle noch nicht unabhängig reproduziert. |
| QS-NP-09 | Offen | 213 PASS-Zeilen im finalen Selbsttest-Log gezählt; Erhalt der Aussagekraft aller 132 alten Fälle noch nicht einzeln verglichen. |
| QS-NP-10 | Offen | 81 zusätzliche Fälle laut Claude, vollständige inhaltliche Bewertung offen. |
| QS-NP-11 | Teilgeprüft | GitHub-API bestätigt drei abgeschlossene Läufe. 49024534764: drei Browser und Selbsttests erfolgreich, Gesamt failure. 49025749377: Firefox failure, Gate rot laut Original-Log 150800740159. 49027169306: drei Browser und Selbsttests erfolgreich, Gesamt failure, Gate grün laut Original-Log 150805455427; 222 F +10 L bestanden, 30 B +12 R rot, 0 nicht ausgeführt. 232/274. Selbsttest-Log 150802326401: 213 PASS. Aktuelle Rohberichte noch nicht separat ausgewertet. |
| QS-NP-12 | Teilgeprüft | Übergabebericht gelesen, 17 Abschnitte, dokumentierte Einschränkungen und korrigierter Workflow-Schritt. Reproduktionsskript und Ergebnisdatei noch nicht vollständig geprüft. |
## Empfehlung
Keine abschließende Abnahme bis offene Prüfungen abgeschlossen sind. Kein neuer technischer Mangel abschließend festgestellt; offene Nachweise nicht mit Fehlern gleichsetzen. QS-INT-005/006, WO-004, R-01/R-02 bleiben gesperrt. Keine eigene Ausführung der Projekt-Selbsttests oder Browser, keine technischen Änderungen, kein Merge, keine Produktivsetzung. Konzeptdokument separat auf main erstellt. 

## Fortsetzung und aktualisierte Abnahmeempfehlung
Statische Prüfung der vollständigen manifest-lib, report-lib und ci-gate sowie Stichproben alter/neuer Selbsttests.
- QS-NP-B01 (NP-04): checkMandatoryKept prüft before.title und Bestätigungs-ID, verifyConfirmation bindet Belege nicht an einen unveränderlichen vollständigen Vorher-Nachher-Datensatz. Risiko der Wiederverwendung einer Bestätigung für veränderte Zuordnung. Gezielt reproduzieren.
- QS-NP-B02 (NP-07): attachments/stdout/stderr nur als Arrays geprüft, location nur als Objekt, errorLocation und cause nicht vollständig geprüft. stdout:[null] wird durch sichtbare Regeln nicht beanstandet. Verschachtelte Typprüfung ergänzen und gezielt reproduzieren.
- NP-08: Exit 0/1, Abschluss, Signal, Jobstatus, Hash und Startzeit sowie Konsistenz im Code bestätigt. Zeitfenster prüft nicht das Ende. Keine eigene Ausführung aller Negativfälle.
- NP-09/10: Stichproben bestätigen sinnvolle Exitcode- und Meldungsprüfungen. 213 PASS im Original-Log bestätigt; vollständiger 132/81-Einzelfallvergleich offen.
- Register enthält 18 MC-Einträge; AB-001 weiterhin offen. NP-05/06/11/12: exakter automatisierter Rohdatenvergleich, aktuelle Rohberichte, eigene Reproduktion und vollständiger Prozessnachweis nicht abgeschlossen.
Empfehlung: Teilabnahme der nachgewiesenen unveränderten Anwendungs-/Testdateien, des Manifests und beobachteter CI-Ergebnisse. Keine abschließende Abnahme WO-003-INTEGRATION-QS. B01/B02 sind statische Befunde, keine reproduzierten falschen Grünbewertungen. Dieser Bericht bleibt ein fortgeschriebener Zwischenbericht. Keine technische Arbeitsfreigabe, kein Merge, keine Produktivsetzung.


## Konsolidierter Abschluss der Bewertungsphase – negative Abnahmeempfehlung
Die nachstehenden Bewertungen ersetzen die Zwischenbewertungen, nicht deren historische Nachweise. Bewertungsphase beendet, vollständiger unabhängiger Prüfnachweis ausdrücklich nicht erreicht.
| Prüfpunkt | Ergebnis |
|---|---|
| NP-01 | Dateiumfang konform; Prozesshistorie und Einstellungen nicht vollständig unabhängig nachgewiesen |
| NP-02 | Acht Anwendungsdateien unverändert |
| NP-03 | Manifest und Testdateien unverändert; vollständiger Playwright-Testlistenabgleich offen |
| NP-04 | Nicht bestanden: B01 |
| NP-05 | Herkunft AB-001: bisheriger lokaler Abgleich berichtet 96/96 Fingerprints, 48 Zustände, passende Berichts- und Referenzhashes |
| NP-06 | Geprüfte Schutzfälle positiv; Werkzeugschutz bleibt QS-INT-006 |
| NP-07 | Nicht bestanden: B02 |
| NP-08 | Nicht bestanden: B03 |
| NP-09 | Teilgeprüft: 132 bisherige Fälle, vollständige Einzelfallzuordnung offen |
| NP-10 | Teilgeprüft: 81 zusätzliche Fälle; Lücken B01–B03 |
| NP-11 | CI-Logs 213 PASS und 232/274 Pflichtausführungen bestanden, 42 rot; aktuelle Rohberichte noch nicht vollständig ausgewertet |
| NP-12 | Teilgeprüft; Abschlussbehauptung vollständiger Schließung der Lücken nicht haltbar |

### Restmängel
- B01 (kritisch): Claude reproduzierte am Prüfcommit die Wiederverwendung einer Bestätigung für geänderte before/after-Daten. Integrierter T02: F-13 maus entfällt aus Manifest und Testliste, MC-003 wird umgewidmet, check-manifest Exit 0 trotz 79/80 bzw. 97/98. T03 unverändert korrekt angenommen. Isolierte eigene Reproduktion wurde im Gespräch berichtet; integrierte Reproduktion durch Claude, kein echter manipulierter CI-Push.
- B02 (hoch): Claude reproduzierte Annahme von stdout:[null], ungültigen attachments, error.location und result.errorLocation. T01/T02 mit bestandenen synthetischen Tests: summary und gate Exit 0. Reguläre Testfehler bleiben rot. Gültige Positivkontrolle und fehlendes stdout als Negativkontrolle vorhanden. Eigene Wiederholung wurde im Gespräch berichtet.
- B03 (mittel, vorgeschlagene Einstufung): Im Gespräch berichteter synthetischer Test: Jobbeginn 10:00, Berichtsbeginn 10:00:30, Dauer 60 min, Metadaten 10:05, Gate Exit 0 statt 1. Endzeitprüfung fehlt. Reproduktionsskript und Rohoutput noch als Nachweis zu sichern.

### Nachweisgrenzen
Im Gespräch wurden nach ZIP und Git-Bundle 210/213 lokal bestandene Selftests berichtet (101 Summary, 55 Manifest, 40 Gate, 14 a11y); drei Playwright-abhängige Fälle offen. Bundle SHA256 laut Claude 08d6139c6be810b7f718977e32fee1f15dc970a3e0831ec95ae34da84978b6ed. Die früher berichteten lokalen Ausführungen sind hier als Gesprächsstand dokumentiert; in diesem Dokumentationsschritt wurden deren Rohprotokolle nicht erneut verifiziert. Vollständige eigene Geheimnisprüfung des Bundles fehlt. Keine Aussage über WCAG-Konformität.

### Entscheidungsempfehlung
Bisherige Teilabnahme gemäß D-046 aufrechterhalten; keine abschließende Abnahme, kein Merge, keine Produktivsetzung. Gemeinsamer Nachbesserungsentwurf WO-003-INTEGRATION-QS-02 für B01–B03, gesonderte fachliche und technische Freigaben erforderlich. Offene Nachweise verbindlich in nächste unabhängige Prüfung übernehmen. Keine Freigabe von WO-004, R-01/R-02 oder QS-INT-005/006. Dieser Dokumentationsschritt ändert keinen Anwendungscode.
