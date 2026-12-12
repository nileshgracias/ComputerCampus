# Unabhängiger QS-Bericht – Integration WO-002 / WO-003
12.12.2026 · Kim · Prüfstand 76575b053cf01b6e53b2c2ff84a6ddc779d09823
Grundlage D-029, D-039, D-040. Teilabnahme durch Nilesh gemäß D-046; keine technische Arbeits-, Merge- oder Produktivfreigabe.

| ID | Gegenstand | Bewertung |
|---|---|---|
| QS-INT-01 | Arbeitsumfang | Prozessabweichung: versehentliche lokale Integration auf main laut Übergabe; D-045 adressiert dies |
| QS-INT-02 | Anwendung | Acht Anwendungsdateien unverändert gegenüber a230e79 |
| QS-INT-03 | Integration | Dateivergleich bestanden |
| QS-INT-04 | Manifestreferenz | 80 ursprüngliche Pflichtprüfungen erhalten; Schutz nachbessern |
| QS-INT-05 | Änderungsregister | MC-001–018 inhaltlich bestätigt |
| QS-INT-06 | Barrierefreiheit | AB-001 fachlich autorisiert; Herkunft und dauerhafte Absicherung offen |
| QS-INT-07 | Berichtsvalidierung | Nachbesserung |
| QS-INT-08 | CI-Gate | Nachbesserung |
| QS-INT-09 | Doppelklick | Grundanforderung erfüllt; verzögerte Wertung später prüfen |
| QS-INT-10 | Lizenzierung | Dokumentarisch bestanden; keine rechtliche Abnahme |
| QS-INT-11 | CI-Nachweise | Original-Jobprotokolle bestätigen Ergebnisse |
| QS-INT-12 | Übergabe | Bestanden |

## Nachweise
Manifest 0d288bf: 98 Einträge, 80 Pflicht; Integration: 114 Einträge, 98 Pflicht. MC-001/002 ersetzen informative I-01 durch R-02 Maus/Touchpad; MC-003–008 betreffen sechs Startseiten (Campus, Übersicht, Maus, Touchpad, Tastatur, Tipp-Rennen); MC-009–013 und MC-014–018 betreffen jeweils Einfachklick, Doppelklick, Rechtsklick, Schließen, Ziehen für Maus bzw. Touchpad. Alle 18 Einträge einzeln gegen Manifest und D-029/039/040 geprüft und inhaltlich bestätigt. Keine Abschwächung dieser konkreten Änderungen.
AB-001: 32 serious color-contrast Befunde je Browser, keine critical; 16 Zustände je Browser, konkrete Fingerprints. Herkunft laut Referenz CI 48933683990; abschließende unabhängige Herkunftsprüfung offen.
CI 48934820775 (69d6a60): F 222/222, L 10/10, B 0/30, R 0/12, I 48/48; Pflicht 232/274 = 84,7 %, 42 rot. R-01 und R-02 je sechs rot. Selbsttests laut Originalprotokoll 74+27+20+11=132 bestanden. Alle Browserjobs erfolgreich abgeschlossen, qa-summary Exit 1, ci-gate Exit 0, Gesamtstatus rot. CI 48935704940: WebKit-Job failure, ci-gate Exit 1, Gesamtstatus rot. Weitere betrachtete Läufe 48932879857, 48933683990, 48936807795. Berichtskommit ergänzt vier Dokumentationsdateien, keine Codeänderung gegenüber 69d6a60.
Drei Original-Browserartefakte heruntergeladen (IDs 16599654223, 16599937648, 16600445740). Präzisierung der Nachweisgrenze: Download und Original-Jobprotokolle sind belegt; eine reproduzierbare eigene Rohberichtsauswertung samt SHA-256-Abgleich ist in den verfügbaren Prüfschritten nicht dokumentiert und wird daher nicht als unabhängig nachgewiesen gewertet. Keine eigenen Browser-/Selbsttestläufe, keine eigene Reproduktion der neuen Prüflücken, kein vollständiger Upstream-Lizenzvergleich, keine manuellen Geräte-/WCAG-Prüfungen. Schriftliche Rückmeldung Alexander und rechtliche Prüfung offen.

## Freigegebene Verbesserungsvorschläge D-046
- QS-INT-001: Jede Entfernung oder Ersetzung einer Pflichtprüfung erfordert bestätigte inhaltliche Prüfung; bloße Umklassifizierung oder neue Pflichtprüfung beweist keine Gleichwertigkeit.
- QS-INT-002: AB-001 dauerhaft an festen Referenzcommit binden; Herkunft verifizieren, Erweiterungen nicht über wechselnde Push-Referenzen legitimieren.
- QS-INT-003: Vollständige Berichtsstruktur und Semantik prüfen, einschließlich verschachtelter Felder, Annotationen, Fehlermeldungen, widersprüchlicher Status; kontrollierte Fehlerausgabe.
- QS-INT-004: Playwright-Exitcode, Prozessabschluss und Testergebnisse konsistent prüfen; Infrastrukturfehler dürfen nicht als reguläre Testfehler akzeptiert werden.
- QS-INT-005: R-02 bei späterer Umsetzung D-041 gegen verzögerte Fehlwertung absichern; 400-ms-Wartefenster allein nicht ausreichend.
- QS-INT-006: Register und Referenzen durch gesonderte CI-Härtung D-042/D-045 schützen; keine Repository-Einstellungsänderung in diesem Auftrag.
Alle hoch priorisiert. Befunde aus statischer Analyse, neue Negativfälle noch nicht selbst reproduziert.
## Urteil
7 positiv bewertete Bereiche (mit genannten Grenzen), 4 Nachbesserungen, 1 Prozessabweichung. Teilabnahme, keine uneingeschränkte technische Abnahme. WO-004 erst nach abschließender Integrationsabnahme und eigener Arbeitsfreigabe. D-008 gilt.
