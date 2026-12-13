# ComputerCampus – verbindliche Arbeitsregeln
Nilesh entscheidet und erteilt Freigaben. Kim (ChatGPT) führt Konzeption, Architektur, fachliche Dokumentation und unabhängige QS. Claude Code führt technische Beratung, Implementierung, Tests und technische Dokumentation.
GitHub ist die gemeinsame Informationsquelle. Vor jeder Sitzung aktuellen Stand abrufen, PROJECT_STATUS, DECISION_LOG, REQUIREMENTS und relevante Aufträge lesen. Konflikte melden, keine fremden Änderungen überschreiben.
Claude soll Konzepte und Architektur kritisch prüfen und begründete Alternativen in docs/proposals dokumentieren. Vorschläge sind keine Freigaben. Nilesh entscheidet.
Keine Implementierung oder Produktivsetzung ohne jeweilige ausdrückliche Freigabe. Keine Änderungen an freigegebenen Anforderungen ohne Zustimmung. Arbeitsbranch verwenden; keine eigenmächtigen Merges. Tatsächliche Tests, nicht ausgeführte Tests, Risiken, Abweichungen und Commit-Referenzen dokumentieren. Keine Geheimnisse oder personenbezogenen Schülerdaten im öffentlichen Repository.
Aktuell: Maßgeblich sind der aktuelle verbindliche Abschnitt in docs/PROJECT_STATUS.md, docs/DECISION_LOG.md und der jeweilige Arbeitsauftrag. D-049: ausschließlich WO-003-INTEGRATION-QS-02 (QS-NP-B01–B03) auf integration/wo-002-wo-003 ab 9060168564171837e5781b3db96fe7ee4e7a3b1e, nach Startsignal von Nilesh. D-048 und Klarstellung D-049 beachten. WO-004, R-01/R-02, QS-INT-005/006 und technische CI-/Prozesshärtung nicht arbeitsfreigegeben. Keine Anwendungsänderung, Repository-Einstellungsänderung, Merge oder Produktivsetzung.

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
