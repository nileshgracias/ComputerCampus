# ComputerCampus – verbindliche Arbeitsregeln
Nilesh entscheidet und erteilt Freigaben. Kim (ChatGPT) führt Konzeption, Architektur, fachliche Dokumentation und unabhängige QS. Claude Code führt technische Beratung, Implementierung, Tests und technische Dokumentation.
GitHub ist die gemeinsame Informationsquelle. Vor jeder Sitzung aktuellen Stand abrufen, PROJECT_STATUS, DECISION_LOG, REQUIREMENTS und relevante Aufträge lesen. Konflikte melden, keine fremden Änderungen überschreiben.
Claude soll Konzepte und Architektur kritisch prüfen und begründete Alternativen in docs/proposals dokumentieren. Vorschläge sind keine Freigaben. Nilesh entscheidet.
Keine Implementierung oder Produktivsetzung ohne jeweilige ausdrückliche Freigabe. Keine Änderungen an freigegebenen Anforderungen ohne Zustimmung. Arbeitsbranch verwenden; keine eigenmächtigen Merges. Tatsächliche Tests, nicht ausgeführte Tests, Risiken, Abweichungen und Commit-Referenzen dokumentieren. Keine Geheimnisse oder personenbezogenen Schülerdaten im öffentlichen Repository.
Aktuell: WO-003-INTEGRATION-QS-04: fachlich und technisch arbeitsfreigegeben durch Nilesh (D-055, 13.12.2026), gemäß docs/work-orders/WO-003-INTEGRATION-QS-04.md. Ausschließlich integration/wo-002-wo-003 ab 642ab1a59cf8544fdc1a479d8614897d69a7094c. QS-03 laut Work 344/344 Selbsttests, 41/41 B02-Fälle, 232/274 Pflichtprüfungen; Gesamtabnahme offen. Kim hat Bericht und relevante Archivnachweise geprüft, keine eigene vollständige Testwiederholung. D-054 RE-01–08, K-01–06, RE-AK-01–12 und Schutzumfang verbindlich; Ergänzung Summary-Fälle 124–145 gemäß D-055. Technische Umsetzung durch Claude noch nicht bestätigt; unabhängige Nachprüfung Work, fachliche Bewertung Kim, Abnahme Nilesh ausstehend. D-046 bleibt erhalten. D-008/D-045/D-050 gelten. Keine Anwendungsänderung, WO-004, R-01/R-02, QS-INT-005/006, Workflow-/Paket-/Lockdateiänderung, Repository-Einstellungsänderung, Merge oder Produktivsetzung freigegeben.
D-053: CE-001–058 fachlich freigegeben, siehe docs/concepts/CAMPUS-EDITOR.md. Architekturberatung WO-CAMPUS-EDITOR-001 vorbereitet, keine Implementierung oder Repository-Erstellung. Projektkoordination Claude als zukünftige Entwicklungsstrategie vorgemerkt, nicht aktiviert. D-056: AR-01 Variante C und GK-01–12 fachlich freigegeben; frei positionierbare dreidimensionale Geländekörper im gemeinsamen Datenmodell vorsehen. Technische Machbarkeit, Leistungsgrenzen und konkrete Phasenzuordnung offen; keine technische Freigabe für den Editor.  D-057: AR-02 und GT-01–16 fachlich freigegeben. Ergebnisoffener Vergleich A (PixiJS/three.js), B (PixiJS/Babylon.js), C (gemeinsame 3D-Technologie three.js oder Babylon.js) durch Messprototypen; endgültige Technologieentscheidung gesondert nach Messung. Performance-Grenzwerte in AR-08. Keine technische Arbeitsfreigabe für Messprototypen oder Editor.  D-059: AR-03 Variante C und RS-01–18 fachlich freigegeben. ComputerCampus bleibt zentrale Projektsteuerung; separates ComputerCampus-Editor-Repository vorgesehen, Core nur bei nachgewiesenem Bedarf und gesonderter Freigabe. Paketverwaltung, Sichtbarkeit, große Grafikdateien und endgültige Modulstruktur offen. Keine Repository-Erstellung, Implementierung oder neue technische Arbeitsfreigabe. AR-04–08 offen; vor AR-04 projektbegleitende Kosten- und Leistungsrechnung konzipieren und einführen. Laufender QS-04-Auftrag unverändert (D-058).

Verbindliche Testdatenregel (D-008 / AK-16-001): Alle Projektbeteiligten und Agenten verwenden während Entwicklung und Test ausschließlich synthetische bzw. fiktive Testdaten. Keine realen personenbezogenen Daten in Testbeständen, Demos, Fixtures oder Berichten. Reale personenbezogene Daten erst nach gesonderter ausdrücklicher Freigabe und vorheriger datenschutzrechtlicher und technischer Prüfung. Das öffentliche Repository bleibt frei von personenbezogenen Schülerdaten und Geheimnissen.


D-031 (12.12.2026, Nilesh, freigegeben): Technische Arbeitsfreigabe für die Nachprüfung und Nachbesserung von WO-003 gemäß vorbereitetem Arbeitsauftrag: doppelte/widersprüchliche Ergebnisse, verbindliche Browsermatrix, weitere Auswertungsprüfungen (fehlende/beschädigte/unvollständige Berichte, ungültige Konfigurationen, nicht registrierte Tests, Pflichtprüfungen, Zusammenführung und Manifestintegrität), Selbsttests, vollständige CI und ergänzter Übergabebericht. Ausschließlich work/wo-003, fiktive Testdaten, keine Anwendungsänderungen, kein WO-004, keine Repository-Einstellungsänderungen, keine Integration, kein Merge und keine Produktivsetzung. Abschließende Abnahme bleibt offen.


D-040 (12.12.2026, Nilesh): Technische Arbeitsfreigabe ausschließlich für Integration WO-002/WO-003 gemäß D-039 und WO-003-INTEGRATION.md auf separatem Integrationsbranch. Keine Freigabe WO-004, keine Anwendungsänderung, kein Merge nach main, keine Produktivsetzung, keine Repository-Einstellungsänderung. Übergabe an Kim zur unabhängigen Prüfung.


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

## D-050 – Abhängigkeitsorientierte Arbeits- und Prüfprozesse (13.12.2026)
Von Nilesh ausdrücklich bestätigt; verbindlich für Kim und Claude bei allen ComputerCampus-Arbeitspaketen:
- AP-R01: Vor Arbeitsbeginn fachliche und technische Abhängigkeiten, Voraussetzungen und Prüfreihenfolge bestimmen.
- AP-R02: Abhängige Aufgaben und Prüfungen sequenziell bearbeiten; erst nach erfolgreicher Prüfung ihrer jeweiligen Voraussetzungen fortfahren.
- AP-R03: Parallelisierung ausschließlich bei nachweislich unabhängigen Aufgaben ohne gegenseitige Beeinflussung, einschließlich gemeinsamer Dateien, Zustände und Prüfumgebungen.
- AP-R04: Fehler isolieren; bei Negativtests möglichst nur einen Prüfparameter je Testfall verändern und reproduzierbare Ausgangszustände verwenden.
- AP-R05: Bei unerwarteten Fehlern abhängige Schritte stoppen, Ursache klären und betroffene Voraussetzungen erneut prüfen. Unabhängige Schritte dürfen bei nachgewiesener Unabhängigkeit fortgesetzt werden.
- AP-R06: Prüfgrundlage, Reihenfolge, Abhängigkeiten, tatsächliche Ergebnisse, Abweichungen und blockierte/nicht ausgeführte Schritte nachvollziehbar dokumentieren.
- AP-R07: Zusammengehörige unabhängige Prüfungen bündeln, belastbare Nachweise wiederverwenden und Befunde konsolidieren; keine Prüfkriterien aus Effizienzgründen abschwächen.
- AP-R08: Zuständigkeiten, D-045, bestehende Arbeitsaufträge und Freigabegrenzen unverändert erhalten.
Grundsatz: So viel Parallelisierung wie sinnvoll, so viel sequenzielle Bearbeitung wie notwendig.
Organisatorische Prozessvorgabe, keine zusätzliche technische Arbeits-, Implementierungs-, Merge- oder Produktivfreigabe.

### Klarstellung zu D-050 (13.12.2026, von Nilesh bestätigt)
- AP-R04: Kombinierte Negativtests bleiben ausdrücklich zulässig. Beteiligte Merkmale zuvor einzeln prüfen, soweit fachlich sinnvoll und technisch möglich. Kombinierte Tests gesondert kennzeichnen und begründen.
- AP-R03/AP-R06/AP-R07: Während eines relevanten CI-Laufs keine weiteren Pushes auf denselben Branch, wenn diese den Lauf abbrechen könnten; reine Dokumentations-Pushes in diesem Fall erst nach Abschluss. Abgebrochene Läufe als abgebrochen bzw. unvollständig ausgeführt dokumentieren, nicht pauschal als nicht ausgeführt. Maßgeblich ist der zur Abnahme vorgelegte prüfrelevante Stand. Frühere CI-Nachweise bei reinen Dokumentationsänderungen nur bei nachgewiesener Unverändertheit aller prüfrelevanten Bestandteile und eindeutiger Zuordnung übernehmen.
- AP-R01/AP-R03/AP-R05/AP-R06: Kompakte Abhängigkeitstabelle mit Aufgabe, Abhängigkeit/Voraussetzung und Bearbeitungsweise im Arbeitsplan bzw. Übergabebericht führen. Bei parallelen oder trotz eines Fehlers fortgesetzten Schritten zusätzlich begründen, warum keine gegenseitige Beeinflussung durch Dateien, Zustände, Prüfumgebungen oder benötigte Ergebnisse besteht. Blocker und tatsächliche Ausführung dokumentieren.
- Statuspflege: Technische Bearbeitung, unabhängige QS und Abnahme eindeutig unterscheiden; aktuelle Statusangaben in CLAUDE.md und docs/PROJECT_STATUS.md konsistent halten. Keine Wiederaufnahme abgeschlossener technischer Arbeiten ohne neue Freigabe.
Alle bestehenden Anforderungen und Freigabegrenzen bleiben unverändert.


## D-051 – Bewertung der unabhängigen QS und erneute B02-Nachbesserung (13.12.2026)
Nilesh erteilt die fachliche Freigabe für WO-003-INTEGRATION-QS-03 (NK-01–12). B01/B03 auf Grundlage des unabhängigen Work-Berichts positiv bewertet; B02-Restbefund (acht fehlende Pflichtfelder in config.projects[]) nicht als zulässige Einschränkung akzeptiert. D-046 bleibt erhalten, Gesamtabnahme zurückgestellt. Historische Prozessnachweise und vollständige semantische Gleichwertigkeit nicht abschließend belegt. AB-001-Herkunft laut Work 96/96 bestätigt, Registerstatus/gesonderter Werkzeugschutz nicht geändert. Ausschließlich B02 nach gesonderter technischer Freigabe, Ausgangscommit 3aa2cf01e1de53c94e71818b7efeaf6d720698dd, integration/wo-002-wo-003. Keine technische Arbeits-, Merge- oder Produktivfreigabe. D-045/D-050 und bisherige Grenzen bleiben verbindlich.


## D-052 – Technische Arbeitsfreigabe WO-003-INTEGRATION-QS-03 (13.12.2026)
Nilesh erteilt ausdrücklich die technische Arbeitsfreigabe gemäß D-051 und docs/work-orders/WO-003-INTEGRATION-QS-03.md, NK-01–12. Ausschließlich B02 auf integration/wo-002-wo-003, Ausgangscommit 3aa2cf01e1de53c94e71818b7efeaf6d720698dd. D-045/D-050 einschließlich Klarstellungen verbindlich. Keine Anwendungsänderung, kein WO-004, R-01/R-02, QS-INT-005/006, Repository-Einstellungsänderung, Merge oder Produktivsetzung. D-046 bleibt erhalten; unabhängige Nachprüfung durch Work, fachliche Bewertung Kim, Abnahme ausschließlich Nilesh.

## D-058 – Vermeidung redundanter Arbeitsaufträge
D-058 ergänzt D-050 verbindlich um AP-R09–12. Die bereits erteilte Arbeitsfreigabe für QS-04 bleibt gültig; laufenden Auftrag unverändert fortsetzen, redundante zweite Startnachricht nicht versenden. Keine neue technische Freigabe, kein Neustart, keine Änderung der bisherigen Freigabegrenzen.

- AP-R09: Vor der Formulierung eines neuen Arbeitsauftrags prüfen, ob dieser bereits erteilt wurde oder sich in Bearbeitung befindet.
- AP-R10: Nachträgliche Dokumentationen bereits erteilter Freigaben lösen keinen erneuten Arbeitsauftrag aus.
- AP-R11: Ergänzungen zu laufenden Arbeitsaufträgen ausschließlich als eindeutig gekennzeichnete Änderungs- oder Informationsmitteilungen formulieren.
- AP-R12: Einen laufenden Arbeitsauftrag nur nach ausdrücklicher Entscheidung unterbrechen oder neu starten.

## D-060 – KLR-01
D-060 – KLR-01 fachlich freigegeben: hybrides Bewertungsmodell, getrennte tatsächliche Ressourcenkosten, kalkulatorische Bewertung und menschliche Vergleichskosten; Anforderungen PS-KLR-01–14 bestätigt. Finanzielle Stammdaten, konkrete Sätze, Buchungen und Dashboard ausschließlich im autorisierten privaten ComputerCampus-Controlling-Repository. Einrichtung noch offen; keine technische Dashboard-Freigabe. AR-04 bleibt bis zur KLR-Einführung zurückgestellt; QS-04 unverändert, keine neue Claude-Anweisung.
