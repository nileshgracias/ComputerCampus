# Integrationsauftrag WO-002 / WO-003
Status: technisch arbeitsfreigegeben gemäß D-040. Grundlage D-028–031, D-039; aktuelle Entscheidungen auf main lesen und erhalten.
## Auftrag
Nach ausdrücklicher technischer Arbeitsfreigabe separaten Integrationsbranch auf aktuellem main erstellen. WO-002 und WO-003 (geprüfter Stand 4538503) kontrolliert integrieren, Konflikte dokumentieren; keine Änderungen an Anwendungsdateien. WO-004 bleibt gesondert freizugeben.
## Prüfwerkzeuge
- Manifestreferenz 0d288bf13346e39e41b8c8e2efce62c54100c4ed verbindlich zusätzlich zu aktuellen Referenzen prüfen; fehlende Referenz darf nicht grün sein. Negativtest über mehrere Pushes.
- Änderungen an Pflichtprüfungen exakt dokumentieren und inhaltlich durch Kim prüfen lassen; Entscheidungs-ID allein reicht nicht.
- Berichtsstruktur einschließlich verschachtelter Felder, Statistik je Kategorie und Projektzuordnung prüfen; gezielte positive und negative Selbsttests, kontrollierte Fehlerausgabe. Gesamtstatus muss auch bei nicht erfolgreich abgeschlossenen erforderlichen Browser-Jobs rot sein; Playwright-Testfehler weiterhin auswerten.
- D-029: I-01 Maus und Touchpad als verbindliche Pflichtprüfung, Doppelklick darf nicht als erfolgreicher Einfachklick zählen. Bestehende Testabdeckung erhalten.
- D-029: dokumentierte konkrete serious/critical Altbefunde je relevanter Seite/Zustand/Browser als unveränderliche Vergleichsbasis, nicht bloß Anzahl; neue Verstöße rot, behobene nicht als Fehler werten; Negativtest gleicher Anzahl bei neuem Befund. Keine Behauptung vollständiger WCAG-Konformität.
## Abnahme
Alle bisherigen Pflichtprüfungen erhalten, Änderungen nachvollziehbar. Vollständige Chromium/Firefox/WebKit CI, Selbsttests und Negativnachweise. Lizenzprüfungen nach WO-002 Integration prüfen; bekannte B-08/R-01 und neue nicht erfüllte Kriterien bleiben rot. Übergabe mit Commit-SHAs, CI-ID, tatsächlichen Ergebnissen, Rohberichten, Abweichungen und offenen Punkten. Kim prüft unabhängig. Nur synthetische Daten D-008.
## Grenzen
Kein WO-004, keine Anwendungsänderung, kein Merge nach main, keine Produktivsetzung, keine Repository-Einstellungsänderung. Branch-Schutz und gepinnte Actions gesondert gemäß D-028. Arbeitsfreigabe ausschließlich gemäß D-040.

D-040 (12.12.2026, Nilesh): Technische Arbeitsfreigabe ausschließlich für Integration WO-002/WO-003 gemäß D-039 und WO-003-INTEGRATION.md auf separatem Integrationsbranch. Keine Freigabe WO-004, keine Anwendungsänderung, kein Merge nach main, keine Produktivsetzung, keine Repository-Einstellungsänderung. Übergabe an Kim zur unabhängigen Prüfung.
