# Prüfbericht AK-02 – Kim
Datum: 12.12.2026. Fachliche Dokumentenprüfung, keine technische oder juristische Abnahme.
Quellen (main, Blob-SHA): REQUIREMENTS.md 2364be7597454199f18ab0fa06ea984cb6acb7c5; DECISION_LOG.md b45034dc646945835cf17a3d84d2807a845ffe51; PROJECT_STATUS.md e58afd62b1162c1a2507df5132ce782f0045f17b. Entscheidungen D-024–026, D-032–036.
## Ergebnis
8/8 Planungspunkte vorhanden; 9 Rollen, 12 Berechtigungsarten; automatisierte Prüfung der nummerierten Definitionen: ORG 14, USR 32, COL 20, PRIV 25, PERM 25, LOG 34 = 150; keine fehlenden oder doppelten IDs in diesen Reihen. LOG-31–34 Konkretisierung zur Gesamtfreigabe. Vollständigkeit auf vereinbarter Planungsebene bestanden; Konsistenz, Datenschutz, Sicherheit und Dokumentation mit Klärungsbedarf; technische Machbarkeit nicht nachgewiesen. Keine Tests der Anwendung, keine abschließende Rechtsprüfung.
## Feststellungen und Vorschläge (noch nicht freigegeben)
- QS-02-001 (hoch): D-034 möglichst Vier-Augen vs. D-035 verbindlich bei besonders geschütztem Ausnahmezugriff. Strengere Regel verbindlich, zwei unabhängige autorisierte Genehmigungen.
- QS-02-002 (hoch): vier Matrizen mit unterschiedlichen Bedeutungen, z.B. Fachschaftsleitung Bewertungen. Alle relevanten Prüfungen kumulativ, Default Deny, fehlendes Standardrecht von verbindlicher Sperre unterscheiden; Identität, Rolle/Einzelrecht, Organisation, Zuständigkeit, Datenschutz, Gültigkeit, Genehmigung, Sperren prüfen.
- QS-02-003 (hoch): Selbstregistrierung von Rechteaktivierung trennen; keine bestehende Schulzugehörigkeit ohne autorisierte Zuordnung; Schuladmin auch bei Schulregistrierung nach Genehmigungsverfahren.
- QS-02-004 (hoch): Initialisierung und Wiederherstellung administrativer Zugänge in AK-19 abgesichert definieren, keine allgemeine Umgehung des Vier-Augen-Prinzips.
- QS-02-005: global eindeutige interne ID, eindeutige Anmeldenamen/Aliase im definierten Anmeldebereich; Namensraum in AK-14; Schutz vor Kontoenumeration.
- QS-02-006: organisatorische Datentrennung auch Suche, Export, API, Anhänge, Logs, Cache, Wiederherstellung; keine Rechteübertragung zwischen Schulen.
- QS-02-007 (hoch): Online-Widerruf bei weiteren geschützten Zugriffen, LAN lokal, getrennte Geräte begrenzte Gültigkeit und spätere Prüfung; kritische Administration getrennt offline grundsätzlich sperren, außer nachgewiesen gleichwertige Sicherheit. AK-15/16.
- QS-02-008: pädagogische Unterstützung als eingeschränkte autorisierte Gruppenfunktion ohne automatische Lehrkraftrechte; Grundrollenzuordnung noch klären, ggf. zusätzliche Rolle später.
- QS-02-009: Entwickler nur bereinigte Fehlerberichte; keine Geheimnisse in Logs; personenbezogene Informationen entfernen, soweit nicht zwingend erforderlich und ausdrücklich autorisiert; D-008 unverändert.
- QS-02-010: zentraler Aufbewahrungs-/Löschkatalog mit Kategorie, Zweck, Frist, Fristbeginn, Ausnahmen und Freigabe; Datenschutzerklärung und technische Regeln konsistent; auch bei Verarbeitungsänderungen aktualisieren. Fristen rechtlich ungeprüft.
- QS-02-011: Pflichtprotokollierung kritischer Aktionen fail closed, normale Lernaktivitäten soweit sicher weiterführen; technische Ausgestaltung offen.
- QS-02-012: alte Statusangaben und uneinheitliche Überschriften konsolidieren, Historie erhalten.
## Offene Folgeplanung
AK-08 Fehlerberichte; AK-09 Assistenten/Feedback; AK-11 Förderrechte; AK-13 Historie/Korrektur; AK-14 Anmeldung/Konten; AK-15 Offline; AK-16 Rechtsgrundlagen, TOM, DSFA, Löschung und Datenschutzerklärung; AK-17 Schnittstellen; AK-19 Administration; AK-20 messbare Abnahmekriterien. MoSCoW und technische Reihenfolge offen.
Moderiertes Schülerfeedback gemäß D-036 vorhanden: Schüler -> Lehrkraft -> Prüfung -> optionale Weiterleitung, keine automatische Weitergabe; Freitexte, Anhänge, Fristen, Identität später prüfen. Keine Implementierungsfreigabe.
## Empfehlung
Vor abschließender fachlicher Gesamtfreigabe die zwölf Vorschläge durch Nilesh entscheiden und dokumentieren; danach Konsistenz nachprüfen. Keine Änderung freigegebener Anforderungen durch diesen Bericht. Keine technische Arbeits-, Merge- oder Produktivfreigabe.

## Nachprüfung nach D-037 (12.12.2026)
Nilesh hat alle zwölf QS-Vorschläge und LOG-31–34 freigegeben. Geprüfte konsolidierte Blobs: docs/REQUIREMENTS.md 8d9008687c9d0a4a443b0fc0f4021f81f8c66bb8; docs/DECISION_LOG.md 296c0ec681d36da49e4319a4bbd568f7c467f6f7; docs/PROJECT_STATUS.md eca3046d2788af1de1b317358824fc06ad9035de.
Automatisierte Dokumentenprüfungen:
- ids: PASS
- qs: PASS
- headings: PASS
- strict: PASS
- log: PASS
- feedback: PASS
- status: PASS
- decision: PASS
Fachliche Nachprüfung: strengere Ausnahmezugriffsregel ausdrücklich im Ursprungstext verankert; alle zwölf QS-Regeln wortgleich übernommen und als vorrangige Konkretisierungen gekennzeichnet; Matrixlegenden erläutert, eigenständige Lehrkraft-/Privatbereiche eingeschlossen; alte Statusmeldungen ausdrücklich historisch, acht Unterüberschriften vereinheitlicht. Keine technische Prüfung der Durchsetzung. Offene Detailentscheidungen insbesondere Grundrolle Unterstützung, Initialisierung/Wiederherstellung, Offline, Rechtsgrundlagen/Fristen, Priorisierung und Abnahmekriterien bleiben bestehen. Die QS-Regeln sind fachlich dokumentiert, nicht implementiert. Empfehlung: fachliche Gesamtfreigabe AK-02 auf Konzeptebene möglich, gesonderte Entscheidung Nilesh erforderlich.
Keine technische Arbeits-, Merge- oder Produktivfreigabe.


D-038 (12.12.2026, Nilesh): Abschließende fachliche Gesamtfreigabe AK-02 einschließlich aller Ergänzungen und QS-Korrekturen (D-037, LOG-31–34). Keine technische Arbeits-, Implementierungs-, Merge- oder Produktivfreigabe. Offene technische und rechtliche Detailprüfungen bleiben bestehen.
