# Projektstatus – 13.12.2026

## Aktueller verbindlicher Stand (13.12.2026)
Phase M-00; AK-01/02 fachlich abgeschlossen (2/20), AK-03 in Konzeption. WO-003-INTEGRATION-QS-04: fachlich und technisch arbeitsfreigegeben durch Nilesh (D-055, 13.12.2026), gemäß docs/work-orders/WO-003-INTEGRATION-QS-04.md. Ausschließlich integration/wo-002-wo-003 ab 642ab1a59cf8544fdc1a479d8614897d69a7094c. QS-03 laut Work 344/344 Selbsttests, 41/41 B02-Fälle, 232/274 Pflichtprüfungen; Gesamtabnahme offen. Kim hat Bericht und relevante Archivnachweise geprüft, keine eigene vollständige Testwiederholung. D-054 RE-01–08, K-01–06, RE-AK-01–12 und Schutzumfang verbindlich; Ergänzung Summary-Fälle 124–145 gemäß D-055. Technische Umsetzung durch Claude noch nicht bestätigt; unabhängige Nachprüfung Work, fachliche Bewertung Kim, Abnahme Nilesh ausstehend. D-046 bleibt erhalten. D-008/D-045/D-050 gelten. Keine Anwendungsänderung, WO-004, R-01/R-02, QS-INT-005/006, Workflow-/Paket-/Lockdateiänderung, Repository-Einstellungsänderung, Merge oder Produktivsetzung freigegeben.

AK-03: D-053, CE-001–058 fachlich freigegeben (docs/concepts/CAMPUS-EDITOR.md); Architekturberatung vorbereitet, keine Implementierung. Projektkoordination Claude als zukünftige Entwicklungsstrategie vorgemerkt, nicht aktiviert. D-056: AR-01 Variante C und GK-01–12 fachlich freigegeben; frei positionierbare dreidimensionale Geländekörper im gemeinsamen Datenmodell vorsehen. Technische Machbarkeit, Leistungsgrenzen und konkrete Phasenzuordnung offen; keine technische Freigabe für den Editor.  D-057: AR-02 und GT-01–16 fachlich freigegeben. Ergebnisoffener Vergleich A (PixiJS/three.js), B (PixiJS/Babylon.js), C (gemeinsame 3D-Technologie three.js oder Babylon.js) durch Messprototypen; endgültige Technologieentscheidung gesondert nach Messung. Performance-Grenzwerte in AR-08. Keine technische Arbeitsfreigabe für Messprototypen oder Editor.  D-059: AR-03 Variante C und RS-01–18 fachlich freigegeben. ComputerCampus bleibt zentrale Projektsteuerung; separates ComputerCampus-Editor-Repository vorgesehen, Core nur bei nachgewiesenem Bedarf und gesonderter Freigabe. Paketverwaltung, Sichtbarkeit, große Grafikdateien und endgültige Modulstruktur offen. Keine Repository-Erstellung, Implementierung oder neue technische Arbeitsfreigabe. AR-04–08 offen; vor AR-04 projektbegleitende Kosten- und Leistungsrechnung konzipieren und einführen. Laufender QS-04-Auftrag unverändert (D-058).

D-058 ergänzt D-050 verbindlich um AP-R09–12. Die bereits erteilte Arbeitsfreigabe für QS-04 bleibt gültig; laufenden Auftrag unverändert fortsetzen, redundante zweite Startnachricht nicht versenden. Keine neue technische Freigabe, kein Neustart, keine Änderung der bisherigen Freigabegrenzen.

## Historische Statusmeldungen (nicht als aktueller Stand interpretieren)
Phase: M-00 / Anforderungsdefinition und Vorbereitung Stabilisierung.
Ausgangscommit: dec3fbaf211bc92749d2b4ad0c30edc3346861af. Vier Lernspiele; Maus und Touchpad angepasst, Tastatur und Tipp-Rennen nicht vollständig integriert. Kein Backend im Ausgangsstand.
Anforderungskatalog Entwurf 0.1: 1/20 Bereiche vollständig freigegeben. Einzelentscheidungen D-008 bis D-026 beachten.
WO-001 fachlich abgenommen (D-013), audit/wo-001 @ f7b98ce; unabhängige Dokumenten-/Codeprüfung siehe docs/reviews/WO-001-KIM.md. Keine unabhängige Browserwiederholung oder technische Anwendungsabnahme. Auditbranch nicht gemergt.
P-CL-001 bis P-CL-009 konzeptionell mit Vorbehalten übernommen (D-014). D-015 ersetzt Reihenfolge von D-006.
WO-002 und WO-003 arbeitsfreigegeben (D-017), Bearbeitung durch Claude laut Nilesh gestartet. WO-004 vorbereitet, nicht arbeitsfreigegeben. Nächste Schritte: Bearbeitung WO-002/003 und AK-02. Keine Anwendungsquellcodeänderungen, kein Merge, keine Produktivsetzung freigegeben.

AK-01: Übergeordnetes Projektziel (D-018) und fachliche Ausrichtung (D-019) freigegeben; Zielgruppen (D-020) ebenfalls freigegeben; Produktumfang und Qualitätsziele siehe nachfolgende Entscheidungen.

AK-01: Produktumfang und jahrgangsstufenbezogene Entwicklungsstrategie freigegeben (D-021). Zunächst Informatik Jahrgangsstufe 5 NRW; Erweiterung nach erfolgreicher Abnahme. Grundlegende Qualitätsziele freigegeben (D-022). Alle sechs Planungspunkte einzeln freigegeben; abschließende fachliche Bereichsfreigabe AK-01 erteilt (D-023).

AK-01 abschließend fachlich freigegeben (D-023). Nächster Anforderungsbereich: AK-02 Benutzerrollen und Berechtigungen. Keine zusätzliche technische Arbeits- oder Produktivfreigabe.

AK-02-001 fachlich freigegeben (D-024); nächster Planungspunkt AK-02-002 Rollen- und Berechtigungsmatrix. AK-02 insgesamt offen.

AK-02-002 fachliches Berechtigungskonzept freigegeben (D-025); nächster Planungspunkt AK-02-003 Organisations- und Verwaltungsstruktur. AK-02 insgesamt offen.

AK-02-003 fachlich freigegeben (D-026); nächster Planungspunkt AK-02-004 Benutzer- und Kontenverwaltung. AK-02 insgesamt offen.

D-027 bis D-030: WO-002 dokumentarisch abgenommen, WO-003 Nachprüfung ausstehend; P-CL-010–012 fachlich entschieden. Separater Integrationsbranch vorgesehen, keine neue technische Arbeits-, Merge- oder Produktivfreigabe. AK-02-004 weiterhin nächster fachlicher Planungspunkt.


D-031 (12.12.2026, Nilesh, freigegeben): Technische Arbeitsfreigabe für die Nachprüfung und Nachbesserung von WO-003 gemäß vorbereitetem Arbeitsauftrag: doppelte/widersprüchliche Ergebnisse, verbindliche Browsermatrix, weitere Auswertungsprüfungen (fehlende/beschädigte/unvollständige Berichte, ungültige Konfigurationen, nicht registrierte Tests, Pflichtprüfungen, Zusammenführung und Manifestintegrität), Selbsttests, vollständige CI und ergänzter Übergabebericht. Ausschließlich work/wo-003, fiktive Testdaten, keine Anwendungsänderungen, kein WO-004, keine Repository-Einstellungsänderungen, keine Integration, kein Merge und keine Produktivsetzung. Abschließende Abnahme bleibt offen.

D-032: AK-02-004 fachlich freigegeben (USR-01–32). AK-02: 4/8 Planungspunkte = 50 %. Nächster Punkt AK-02-005 – Rollenübergreifende Zusammenarbeit und Vertretungsregelungen. WO-003 Nachprüfung separat in Arbeit, keine weitere technische Freigabe.

D-033: AK-02-005 fachlich freigegeben (COL-01–20). AK-02: 5/8 Planungspunkte = 62,5 %. Nächster Punkt AK-02-006 – Datenschutzbezogene Zugriffsbeschränkungen. WO-003 Nachprüfung separat freigegeben; keine weitere technische Freigabe.

D-034: AK-02-006 fachlich freigegeben (PRIV-01–25), bei Bedarf erweiterbar. AK-02: 6/8 Planungspunkte = 75 %. Nächster Punkt AK-02-007 – Berechtigungsvergabe, Änderungen und Entzug. Keine weitere technische Freigabe.

D-035: AK-02-007 fachlich freigegeben (PERM-01–25). AK-02: 7/8 Planungspunkte = 87,5 %. Nächster Punkt AK-02-008 – Protokollierung und Nachvollziehbarkeit. Keine weitere technische Freigabe.

D-036: AK-02-008 fachlich freigegeben mit Nutzerergänzung Datenschutzerklärung (LOG-01–34, Konkretisierung zur Abschlussprüfung). Alle acht Planungspunkte bearbeitet; AK-02 Gesamtfreigabe nach Abschlussprüfung noch offen. Zukunftsfeature moderiertes Schülerfeedback vorgemerkt. Keine weitere technische Freigabe.


D-038 (12.12.2026, Nilesh): Abschließende fachliche Gesamtfreigabe AK-02 einschließlich aller Ergänzungen und QS-Korrekturen (D-037, LOG-31–34). Keine technische Arbeits-, Implementierungs-, Merge- oder Produktivfreigabe. Offene technische und rechtliche Detailprüfungen bleiben bestehen.


D-039 (12.12.2026, Nilesh): Teilabnahme WO-003 Nachbesserung (Commit 4538503) mit Restpunkten QS-WO003-003–006. Integration gemäß D-030 vorbereiten: feste Manifestreferenz 0d288bf, inhaltliche unabhängige Freigabeprüfung, erweiterte Berichtsvalidierung mit Negativtests, erfolgreiche Browser-Jobs als zusätzliche Gate-Bedingung; D-029 Doppelklick Maus/Touchpad als Pflichtprüfung und konkrete serious/critical Altbefunde als Vergleichsbasis. Branch-Schutz und gepinnte Actions gemäß D-028 gesondert absichern. Keine technische Arbeits-, Merge- oder Produktivfreigabe. Quellcode-/Blobprüfung bestätigt unveränderte acht Anwendungsdateien, sieben Testdateien und Manifest; CI-Zusammenfassung gelesen, Rohberichte und Actions-Protokolle nicht unabhängig verifiziert, keine eigene Testausführung.


D-040 (12.12.2026, Nilesh): Technische Arbeitsfreigabe ausschließlich für Integration WO-002/WO-003 gemäß D-039 und WO-003-INTEGRATION.md auf separatem Integrationsbranch. Keine Freigabe WO-004, keine Anwendungsänderung, kein Merge nach main, keine Produktivsetzung, keine Repository-Einstellungsänderung. Übergabe an Kim zur unabhängigen Prüfung.


D-041 (12.12.2026, Nilesh): Fachliche Planungsfreigabe R-02: native Browser-/Betriebssystem-Doppelklickerkennung als Ziel, 450 ms nur Testwert, kein individuelles spielinternes Doppelklickintervall als Nachteilsausgleich, ggf. zusätzliche Bearbeitungszeit; falscher Doppelklick kein Treffer, erneuter Versuch möglich; Standardzeiten 10 s/8 min unverändert, Pflichtprüfungen Maus/Touchpad. Technische Machbarkeit und unterschiedliche Systemeinstellungen prüfen.
D-042 (12.12.2026, Nilesh): Fachliche Planungsfreigabe CI-Härtung: Entwicklung/Integration/main/Veröffentlichung technisch trennen; geschütztes main, verbindliche Prüfungen, feste Action-SHAs, kontrollierte Abhängigkeitsupdates, Schutz der Prüfwerkzeuge und Referenzen; keine reguläre Umgehung roter Pflichtprüfungen, ausdrückliche Produktivfreigabe Nilesh. Konkrete GitHub-Konfiguration und Machbarkeit offen. Beide Entscheidungen ohne technische Arbeits-, Merge- oder Produktivfreigabe; unabhängige Integrationsprüfung ausstehend.


## D-043 – Fachliche Freigabe WO-004 (12.12.2026)
Nilesh erteilt die fachliche Freigabe WO004-01 bis WO004-10:
- WO004-01: Gesperrte Lernstationen zeigen keinen sichtbaren Zugangslink.
- WO004-02: Gesperrte Zugangslinks sind nicht über die Tastatur erreichbar.
- WO004-03: Nach erfolgreicher Freischaltung erscheint der Zugangslink.
- WO004-04: Nach der Freischaltung verschwindet der Sperrhinweis.
- WO004-05: Bestehende Freischaltbedingungen bleiben unverändert.
- WO004-06: Bestehende Spielstände bleiben erhalten.
- WO004-07: Challenge- und Bewertungsregeln bleiben unverändert.
- WO004-08: Alle 30 B-08-Prüfungen müssen bestehen.
- WO004-09: Keine Verschlechterung bestehender Funktionen.
- WO004-10: Keine neuen schwerwiegenden Barrierefreiheitsverstöße.
Gezielte lokale CSS-Korrektur in games/index.html; R-01 und R-02 bleiben getrennt. Umsetzung erst nach unabhängiger Prüfung und Abnahme der Integration sowie gesonderter technischer Arbeitsfreigabe. Keine technische Arbeits-, Merge- oder Produktivfreigabe.


## D-044 – Fachliche Freigabe R-01 (12.12.2026)
Nilesh erteilt die fachliche Freigabe:
- R01-01: Jede geschützte Lernstation besitzt eine verbindliche Zugriffskontrolle.
- R01-02: Direkte URL-Eingabe darf eine Sperre nicht umgehen.
- R01-03: Freischaltung durch erfolgreich absolvierte Challenges.
- R01-04: Individuelle Freischaltung durch Lehrkräfte.
- R01-05: Freischaltung ganzer Lerngruppen durch Lehrkräfte.
- R01-06: Individuelle Lernpfade und Differenzierung berücksichtigen.
- R01-07: Freischaltungen benutzerbezogen speichern.
- R01-08: Änderungen am lokalen Browserspeicher dürfen keine autorisierten Freischaltungen vortäuschen.
- R01-09: Online-, Offline- und Schulnetzwerkbetrieb berücksichtigen.
- R01-10: Bisherige R-01-Pflichtprüfungen erhalten und um Sicherheitsprüfungen ergänzen.
Phase A: clientseitige Prüfung gegen versehentlichen Direktzugriff, keine belastbare Sicherheitsgrenze. Phase B: verbindliche Autorisierung durch Backend bzw. lokalen Schulserver, vollständig getrennten Offline-Betrieb und dessen Schutzgrenzen gesondert definieren. R-01-Sicherheitsprüfungen erst bei Nachweis der jeweils geforderten Sicherheit bestanden. AK-02 und D-029 bleiben verbindlich. Keine technische Arbeits-, Merge- oder Produktivfreigabe.


## D-045 – Fachliche Freigabe Prozesssicherheit (12.12.2026)
Nilesh erteilt die fachliche Freigabe PS-01 bis PS-15:
- PS-01: Eindeutige Arbeitsauftrags-ID.
- PS-02: Zulässigen Arbeitsbranch je Auftrag definieren.
- PS-03: Repository vor Arbeitsbeginn prüfen.
- PS-04: Aktiven Branch vor Arbeitsbeginn prüfen.
- PS-05: Ausgangscommit dokumentieren.
- PS-06: Ungesicherte Änderungen vor Arbeitsbeginn erkennen.
- PS-07: Zulässigen Branch vor jedem Commit prüfen.
- PS-08: Branch und Zielrepository vor jedem Push prüfen.
- PS-09: Unautorisierte technische Änderungen auf main blockieren.
- PS-10: Bei fehlgeschlagener Vorprüfung betreffende Aktion abbrechen.
- PS-11: Versehentliche Änderungen dokumentieren und melden.
- PS-12: Bestehende Änderungen nicht eigenmächtig löschen oder überschreiben.
- PS-13: Schutzmechanismen durch automatisierte Positiv- und Negativtests prüfen.
- PS-14: Verbindliche Freigabeprozesse unverändert erhalten.
- PS-15: Lokale Schutzmechanismen durch serverseitige GitHub-Schutzmaßnahmen ergänzen.
Grundregeln: (1) Bei versehentlichem Branchwechsel Änderungen zunächst sichern und bewerten, kein eigenmächtiges Löschen. (2) Sauberer Arbeitsbaum grundsätzlich vor Arbeitsbeginn; reguläre ungesicherte Änderungen während der Implementierung dürfen einen zulässigen Commit nicht verhindern. (3) Lokale Schutzskripte sind keine alleinige Sicherheitsgrenze; serverseitige Absicherung gemäß D-042 ergänzen.
Fachliche Richtlinien verbindlich; technische Umsetzung und konkrete Schutzmechanismen nicht arbeitsfreigegeben. Keine technische Arbeits-, Merge- oder Produktivfreigabe. Alle fünf konzeptionellen Themen D-041 bis D-045 abgestimmt; unabhängige Integrationsprüfung weiterhin ausstehend.


D-046 (12.12.2026, Nilesh): Fachliche Freigabe QS-INT-001–006 und Teilabnahme Integration WO-002/003 @ 76575b0. MC-001–018 inhaltlich bestätigt; AB-001 abschließende Herkunftsprüfung und Absicherung offen. QS-Bericht docs/reviews/WO-003-INTEGRATION-KIM.md; Nachbesserungsauftrag docs/work-orders/WO-003-INTEGRATION-QS.md vorbereitet, nicht arbeitsfreigegeben. QS-INT-001–004 im Nachbesserungsauftrag, 005 bei R-02 D-041, 006 bei CI-Härtung D-042/D-045. Keine technische Arbeits-, Merge- oder Produktivfreigabe. WO-004 weiterhin nicht arbeitsfreigegeben.


D-047 (12.12.2026, Nilesh): Technische Arbeitsfreigabe WO-003-INTEGRATION-QS gemäß D-046 und vorbereitetem Arbeitsauftrag. Ausschließlich QS-INT-001–004 auf integration/wo-002-wo-003, Ausgangscommit 76575b053cf01b6e53b2c2ff84a6ddc779d09823. Keine Anwendungsänderung, kein WO-004, keine Repository-Einstellungsänderung, kein Merge und keine Produktivsetzung. QS-INT-005/006 bleiben gesonderten Aufträgen vorbehalten. Unabhängige Nachprüfung und abschließende Abnahme ausstehend.


D-048 (Nilesh, ausdrücklich bestätigt): Fachliche Freigabe QS-NP-B01–B03 einschließlich Abnahmekriterien gemäß WO-003-INTEGRATION-QS-02. Verbindlicher historischer Bezugsstand für MC-001–018: 76575b053cf01b6e53b2c2ff84a6ddc779d09823. Vollständige Änderungsdatensätze aus qa/manifest-changes.json samt effektiver Kategorie und Browsergeltung aus den zugehörigen historischen Manifesten und Entscheidungsbezug binden; keine neuen Bestätigungen konstruieren. Künftige Bestätigungsnachweise müssen den kanonischen Datensatzhash nennen. B02: reale CI-Berichte aller drei Browser und offizielle Typdefinitionen der verwendeten Playwright-Version berücksichtigen. B03: begründete begrenzte Zeittoleranz und Grenzwerttests. Bisherige Teilabnahme D-046 bleibt bestehen; negative abschließende Abnahmeempfehlung. Keine technische Arbeits-, Merge- oder Produktivfreigabe.

## Historischer Status – D-051 (13.12.2026; ersetzt ältere Statusangaben)
WO-003-INTEGRATION-QS-02 technisch abgeschlossen; unabhängige QS durch Work berichtet abgeschlossen. B01/B03 positiv, B02 Nachbesserungsbedarf; 295/295 Selbsttests und 232/274 Pflichtausführungen laut Work. Historische Prozessnachweise und vollständige semantische Gleichwertigkeit teilweise offen. D-046 bleibt erhalten; Gesamtabnahme zurückgestellt. WO-003-INTEGRATION-QS-03 fachlich freigegeben, technisch nicht arbeitsfreigegeben. Keine Wiederaufnahme ohne ausdrückliche Freigabe Nilesh. Integrationsstand 3aa2cf01e1de53c94e71818b7efeaf6d720698dd unverändert vorgesehen. Alle bisherigen Ausschlüsse gelten.


## D-052 – Technische Arbeitsfreigabe WO-003-INTEGRATION-QS-03 (13.12.2026)
Nilesh erteilt ausdrücklich die technische Arbeitsfreigabe gemäß D-051 und docs/work-orders/WO-003-INTEGRATION-QS-03.md, NK-01–12. Ausschließlich B02 auf integration/wo-002-wo-003, Ausgangscommit 3aa2cf01e1de53c94e71818b7efeaf6d720698dd. D-045/D-050 einschließlich Klarstellungen verbindlich. Keine Anwendungsänderung, kein WO-004, R-01/R-02, QS-INT-005/006, Repository-Einstellungsänderung, Merge oder Produktivsetzung. D-046 bleibt erhalten; unabhängige Nachprüfung durch Work, fachliche Bewertung Kim, Abnahme ausschließlich Nilesh.

## Historischer Stand D-049/D-050
Phase M-00. AK-01/02 fachlich abgeschlossen (2/20 = 10 %), AK-03 nächster fachlicher Bereich. Integration WO-002/003 teilweise abgenommen D-046; Nachprüfung D-047 mit negativer Abnahmeempfehlung abgeschlossen. WO-003-INTEGRATION-QS-02 gemäß D-048/D-049: technische Bearbeitung durch Claude laut Übergabe abgeschlossen; vorgelegter Integrationsstand 3aa2cf01e1de53c94e71818b7efeaf6d720698dd auf integration/wo-002-wo-003. Unabhängige QS NP-01–NP-12 durch Kim läuft; abschließende Abnahme durch Nilesh ausstehend. D-046 bleibt bestehen. Keine weiteren technischen Arbeiten freigegeben. D-050 einschließlich Klarstellung gilt. WO-004, R-01/R-02, QS-INT-005/006, CI-Härtung und Prozessschutz nicht technisch arbeitsfreigegeben. Kein Merge, keine Produktivsetzung. D-008 gilt.

## D-060 – KLR-01
D-060 – KLR-01 fachlich freigegeben: hybrides Bewertungsmodell, getrennte tatsächliche Ressourcenkosten, kalkulatorische Bewertung und menschliche Vergleichskosten; Anforderungen PS-KLR-01–14 bestätigt. Finanzielle Stammdaten, konkrete Sätze, Buchungen und Dashboard ausschließlich im autorisierten privaten ComputerCampus-Controlling-Repository. Einrichtung noch offen; keine technische Dashboard-Freigabe. AR-04 bleibt bis zur KLR-Einführung zurückgestellt; QS-04 unverändert, keine neue Claude-Anweisung.
