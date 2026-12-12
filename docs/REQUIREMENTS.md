# Anforderungskatalog – Entwurf 0.1
AK-01 abschließend fachlich freigegeben (D-023); 2/20 Bereiche mit Gesamtfreigabe (AK-01 D-023, AK-02 D-038). Bestehende Einzelentscheidungen siehe DECISION_LOG; GitHub-Issues #1–7 als weitere Konzeptquellen. Akzeptanzkriterien und Prioritäten folgen.
- AK-01: Projektziele und Produktumfang
- AK-02: Benutzerrollen und Berechtigungen
- AK-03: Campus-Spielwelt und Navigation
- AK-04: Gebäude, Räume und 3D-Umgebungen
- AK-05: Pädagogisches Konzept und Lernwelten
- AK-06: Lernspiele, Challenges und Bewertung
- AK-07: Charaktere und Campus-Hund
- AK-08: Entwickler-Backend
- AK-09: Lehrkräfte-Backend
- AK-10: Lehrplan- und Kompetenzverwaltung
- AK-11: Differenzierung und Nachteilsausgleich
- AK-12: Analoge Unterrichtsmaterialien
- AK-13: Lernentwicklung und historische Dokumentation
- AK-14: Benutzerkonten und Spielstände
- AK-15: Online-, Offline- und Schulnetzwerkbetrieb
- AK-16: Datenschutz und Informationssicherheit
- AK-17: Schnittstellen und Erweiterbarkeit
- AK-18: Barrierefreiheit, Bedienbarkeit und Performance
- AK-19: Systemverwaltung, Wartung und Lizenzierung
- AK-20: Qualitätssicherung, Abnahme und Freigabe

## Freigegebene übergreifende Entwicklungsstrategie
D-015 (ersetzt Reihenfolge D-006): Mini-Campus mit Referenzgebäude Maus & Tastatur, zweites Referenzgebäude, modularer Baukasten, vollständige Außenwelt und parallele Gebäudeentwicklung. Backend-Architektur, Datenmodell und Schnittstellen früh berücksichtigen. Detailanforderungen und Akzeptanzkriterien bleiben offen; keine Implementierungsfreigabe.

## AK-16 – Datenschutz und Informationssicherheit (Teilfreigabe)
### AK-16-001 – Ausschließlich fiktive Testdaten
Priorität: MUST. Status: fachlich freigegeben (D-008); Umsetzung nicht geprüft.
Während Entwicklung und Test ausschließlich synthetische bzw. fiktive Testdaten verwenden, insbesondere für Schulen, Klassen, Schüler, Lehrkräfte, Konten, Berechtigungen, Lernstände, Bewertungen, Fördermaßnahmen und Spielstände. Keine Rückschlüsse auf reale Personen ermöglichen. Reale personenbezogene Daten erst nach gesonderter ausdrücklicher Freigabe und vorheriger datenschutzrechtlicher und technischer Prüfung. Keine personenbezogenen Schülerdaten oder Geheimnisse im öffentlichen Repository.
Akzeptanzkriterium (zur späteren Detailprüfung): Testdatenbestände, Fixtures, Demos und Testberichte enthalten keine realen personenbezogenen Daten. AK-16 insgesamt bleibt offen.

## Weitere fachlich freigegebene Einzelentscheidungen (D-009 bis D-011)
- AK-06: 8 Minuten Gesamtlimit für Maus-/Touchpad-Challenge; Tipp-Rennen nach bestandener Tastatur-Challenge; eigene Touch-Lernstation.
- AK-09 / AK-06: Lehrkraft konfiguriert pro Lerngruppe Maus, Touchpad und/oder Touchscreen; Touchpad-Nutzung auf Vertrauensbasis bis zuverlässige Erkennung möglich ist.
- AK-09 / AK-14 / AK-16: Klarnamen in berechtigter Lehrkräfteverwaltung; Lernende wählen Pseudonyme und Avatare. Optionale Bestenlisten nur mit Pseudonymen oder Avataren. D-008 bleibt verbindlich; keine realen personenbezogenen Testdaten.
- AK-07: Vorgegebene Startavatare und weitere erspielbare Avatare; Anzahl und Freischaltbedingungen offen.
- AK-01 / AK-10: zunächst NRW, später weitere Bundesländer.
- AK-18: Gerätemindestanforderungen durch Machbarkeitsprototyp ermitteln.
- AK-19: Lizenzklärung mit Alexander Trapp durch Nilesh; endgültige Lizenzentscheidung offen.
Detailanforderungen, Akzeptanzkriterien und vollständige Bereichsfreigaben folgen. Keine Implementierungsfreigabe.

## Ergänzung Belohnungssysteme (D-012)
- AK-07 / AK-09: ComputerCampus stellt zusätzliche optionale Belohnungssysteme bereit, die Lehrkräfte aktivieren können. Lehrkräfte können eigene Belohnungssysteme und aufgabenbezogene Bedingungen einpflegen, auch für reale Belohnungen. Fachliche Grundsatzentscheidung freigegeben; konkrete Systeme, Berechtigungen, Ausgabeverfahren und Akzeptanzkriterien noch abzustimmen. D-008 gilt weiterhin. Keine Implementierungsfreigabe.

## Konzeptionelle Leitlinien D-014
Siehe docs/reviews/WO-001-KIM.md für alle neun Vorschläge einschließlich Vorbehalten. AK-17 versionierte Modulschnittstelle; AK-18 WCAG 2.2 AA als technisches Ziel und Vergleich 3D/2,5D; AK-20 automatisierte Pflichtprüfungen mit Freigabesperre, unabhängige QS und manuelle Abnahme. Detailanforderungen bleiben offen.

## AK-01 – Projektziele und Produktumfang (fachlich freigegeben, D-023)
### AK-01-001 – Übergeordnetes Projektziel
Status: fachlich freigegeben (D-018).

ComputerCampus ist eine modulare, spielbasierte Bildungsplattform zur Vermittlung von Fachwissen und zum digitalen Erwerb von Kompetenzen.

Sie verbindet eine motivierende, virtuelle und interaktive Campus-Spielwelt mit individuellen und handlungsorientierten Lernpfaden, kompetenzorientierten Aufgaben und professionellen pädagogischen Verwaltungswerkzeugen.

Die Plattform ermöglicht sowohl den Einsatz im regulären Schulunterricht als auch das selbstständige Lernen. Sie unterstützt Lehrkräfte bei der Unterrichtsplanung, Differenzierung, Lernstandserhebung und Dokumentation der individuellen Kompetenzentwicklung.

ComputerCampus soll langfristig schulform-, jahrgangsstufen- und bundeslandübergreifend einsetzbar sein.

Weitere Detailanforderungen, Prioritäten und Akzeptanzkriterien offen.

### AK-01-002 – Fachliche Ausrichtung
Status: fachlich freigegeben (D-019); technische Akzeptanzkriterien noch auszuarbeiten.

ComputerCampus konzentriert sich in seiner ersten Entwicklungsphase auf die Vermittlung von Fachwissen und den digitalen Kompetenzerwerb im Unterrichtsfach Informatik. Die Plattform wird so konzipiert, dass sie langfristig auch um Lerninhalte, Lernwelten, Aufgaben und Kompetenzmodelle weiterer Unterrichtsfächer erweitert werden kann, ohne die grundlegende Systemarchitektur neu entwickeln zu müssen. Die Entwicklung weiterer Unterrichtsfächer ist zunächst nicht Bestandteil des Projektumfangs und bedarf einer gesonderten Freigabe.

### AK-01-003 – Zielgruppen
Status: fachlich freigegeben (D-020).

| Zielgruppe | Einordnung | Nutzen |
|---|---|---|
| Schülerinnen und Schüler | Primär | Fachwissen und Kompetenzerwerb |
| Lehrkräfte | Primär | Unterricht und individuelle Förderung |
| Entwickler | Primär | Weiterentwicklung und Inhaltsverwaltung |
| Fachschaften | Sekundär | Schulinterne Lehrpläne und Lernangebote |
| Schulleitungen | Sekundär | Schulweite Organisation |
| Schulträger | Sekundär | Technische Bereitstellung |
| Private Lernende | Ergänzend | Selbstständiges Lernen |

Benutzerrollen und Zugriffsberechtigungen werden in AK-02 definiert.

### AK-01-004 – Produktumfang
Status: fachlich freigegeben (D-021).

Gemeinsamer modularer Anwendungskern; Game, Teacher und Studio sind Benutzeroberflächen eines gemeinsamen Systems, Local ist eine alternative Betriebsform.
- ComputerCampus Game: Campus-Spielwelt, Gebäude, Lernräume, Lernstationen, Lernspiele, Aufgaben, Challenges, individuelle Lernpfade, Avatare, Charaktere, Campus-Hund, Belohnungssysteme, persönliche Lernfortschritte und differenzierte Lernangebote.
- ComputerCampus Teacher: Klassen und Lerngruppen, Unterrichtsplanung, Freischaltungen, Lernstandserhebung, historische Kompetenzdokumentation, individuelle Förderung, Nachteilsausgleich, eigene Belohnungssysteme, analoge Arbeitsblätter, Tests und Klassenarbeiten, schulinterne Lehrpläne, Auswertungen und Exporte.
- ComputerCampus Studio: Lernwelten, Gebäude und Räume, Charaktere und Dialoge, Aufgaben, Kernlehrpläne und Kompetenzmodelle, Funktionserweiterungen, Versionsverwaltung, Vorschau/Test und Verwaltung von Softwarefreigaben.
- ComputerCampus Local: lokaler Schulserver, Schulnetzwerkbetrieb, lokale Spielstände, Datensicherung/Wiederherstellung, Import/Export, optionale Synchronisierung, Installations- und Bedienungsassistent.

Detailanforderungen und technische Umsetzung bleiben separat zu definieren und freizugeben.

### AK-01-005 – Jahrgangsstufenbezogene Entwicklungsstrategie
Status: fachliche Grundsatzentscheidung freigegeben (D-021).

ComputerCampus wird zunächst für den Informatikunterricht der Jahrgangsstufe 5 in NRW konzipiert und entwickelt. Nach erfolgreicher technischer und pädagogischer Erprobung sowie Abnahme soll die Plattform schrittweise auf weitere Jahrgangsstufen erweitert werden. Architektur, Lernwelten, Kompetenzmodelle und Verwaltungswerkzeuge sollen von Beginn an jahrgangsstufenübergreifend erweiterbar sein. Konkrete Kriterien für den einwandfreien Betrieb sind in AK-20 noch festzulegen; Erweiterungen bedürfen gesonderter Freigabe. Keine Implementierungsfreigabe.

### AK-01-006 – Grundlegende Qualitätsziele
Status: fachlich freigegeben (D-022).

| Nr. | Qualitätsziel | Beschreibung |
|---|---|---|
| QZ-01 | Pädagogischer Mehrwert | Der Lernerfolg steht im Vordergrund. Spielelemente unterstützen den Kompetenzerwerb und sind kein Selbstzweck. |
| QZ-02 | Curriculare Orientierung | Lernangebote orientieren sich an den jeweiligen Kernlehrplänen und schulinternen Lehrplänen. |
| QZ-03 | Handlungsorientierung | Kompetenzen werden durch eigenständiges Handeln, Ausprobieren und Problemlösen erworben. |
| QZ-04 | Individualisierung | Unterschiedliche Lernstände, Lerngeschwindigkeiten, Förderbedarfe und Nachteilsausgleiche werden berücksichtigt. |
| QZ-05 | Motivation | Die Spielwelt und ihre Belohnungssysteme fördern die Lernbereitschaft und langfristige Motivation. |
| QZ-06 | Benutzerfreundlichkeit | Alle Benutzeroberflächen sind intuitiv, verständlich und zielgruppengerecht gestaltet. |
| QZ-07 | Barrierefreiheit | Möglichst alle Lernenden erhalten einen gleichberechtigten Zugang zur Plattform. |
| QZ-08 | Datenschutz und Informationssicherheit | Personenbezogene Daten werden geschützt und nur im erforderlichen Umfang verarbeitet. |
| QZ-09 | Zuverlässigkeit | Die Plattform arbeitet stabil. Lernfortschritte und Arbeitsergebnisse werden zuverlässig gespeichert. |
| QZ-10 | Performance und Kompatibilität | ComputerCampus soll auch auf leistungsschwächeren schulischen Endgeräten zuverlässig nutzbar sein. |
| QZ-11 | Modularität und Erweiterbarkeit | Neue Lernwelten, Funktionen, Jahrgangsstufen, Unterrichtsfächer und Lehrpläne lassen sich langfristig integrieren. |
| QZ-12 | Wartbarkeit und Qualitätssicherung | Der Quellcode ist strukturiert, nachvollziehbar, dokumentiert und überprüfbar. Änderungen unterliegen geregelten Prüf- und Freigabeprozessen. |

#### Entwicklungsgrundsätze
- Pädagogik vor Unterhaltung: Der Lernerfolg hat Vorrang vor reinen Spielelementen.
- Qualität vor Quantität: Bestehende Lernangebote werden zuverlässig fertiggestellt, bevor weitere hinzukommen.
- Datenschutz von Anfang an: Datenschutz und Informationssicherheit sind Bestandteil der Architektur und keine nachträgliche Ergänzung.
- Wiederverwendbarkeit vor Mehrfachentwicklung: Gemeinsame Funktionen und Komponenten werden möglichst zentral entwickelt.
- Prüfung vor Freigabe: Keine Produktivsetzung ohne die erforderlichen Prüfungen, Abnahmen und Freigaben.

#### Prüf- und Abnahmeprozess
Qualitätsziel → konkrete Anforderung → messbares Akzeptanzkriterium → technische und pädagogische Prüfung → Abnahme durch Nilesh.
Konkrete Messwerte und Akzeptanzkriterien werden in den jeweiligen Anforderungsbereichen ausgearbeitet. Ladezeiten und Gerätemindestanforderungen nicht vor der Machbarkeitsstudie pauschal festlegen. Bestehende Entscheidungen, insbesondere D-008, D-014 und D-017, bleiben gültig. Keine Implementierungsfreigabe.

AK-01: Alle sechs Planungspunkte einzeln freigegeben (D-018 bis D-022); abschließende fachliche Bereichsfreigabe D-023. Keine Implementierungs- oder Produktivfreigabe.

## AK-02 – Benutzerrollen und Berechtigungen (abschließend fachlich freigegeben, D-038)

Verbindlicher Stand D-037: acht Planungspunkte und QS-02-001–012 einschließlich LOG-31–34 fachlich freigegeben. Gesamtfreigabe erteilt durch D-038. Die nachfolgenden QS-Konkretisierungen gelten bei Auslegungsunterschieden vorrangig.
### AK-02-001 – Definition der Benutzerrollen
Status: fachlich freigegeben (D-024).

| Rolle | Aufgaben | Game | Teacher | Studio | Local-Verwaltung |
|---|---|---|---|---|---|
| Systemadministrator | Gesamtplattform, Systemeinstellungen, Berechtigungen, Sicherungen und Betrieb | Ja | Ja | Ja | Ja |
| Entwickler | Funktionen, Lernwelten, Gebäude, Spiele und Systemkomponenten entwickeln | Ja | Nein | Ja | Nein |
| Redakteur | Lerninhalte, Aufgaben, Dialoge, Lehrpläne und Kompetenzmodelle ohne Programmierung bearbeiten | Ja | Nein | Ja | Nein |
| Schuladministrator | Eigene Schule, Lehrkräfte, Klassen, Schuljahre und Einstellungen verwalten | Ja | Ja | Nein | Ja |
| Fachschaftsleitung | Schulinterne Lehrpläne, fachbezogene Angebote und Materialien koordinieren | Ja | Ja | Nein | Nein |
| Lehrkraft | Eigene Lerngruppen, Lernpfade, Aufgaben, Lernfortschritte, Förderung und Bewertungen verwalten | Ja | Ja | Nein | Ja |
| Schülerin / Schüler | Fachwissen und Kompetenzen erwerben, Aufgaben und Challenges bearbeiten, eigenen Fortschritt entwickeln | Ja | Nein | Nein | Nein |
| Privater Lernender | Selbstständig ohne schulische Organisation lernen | Ja | Nein | Nein | Nein |
| Gast | Ausgewählte Lernangebote ohne Konto ausprobieren | Ja | Nein | Nein | Nein |

Die Produktzuordnung ist keine konkrete Datenzugriffsberechtigung. Local bezeichnet hier die Betriebsverwaltung; Lernangebote im lokalen Netz bleiben für Lernende nutzbar. Mehrere Schulen mit getrennten Datenbeständen, schulbezogenen Fachschaften, Lehrkräften und Lerngruppen vorsehen; private Lernende und Gäste unabhängig davon. Organisatorische Zuordnung begründet keine automatische Rechtehierarchie. Mehrere Rollen je Konto und organisationsbezogene Rollen ermöglichen.

Sicherheitsgrundsätze: minimale Berechtigungen; Datentrennung zwischen Schulen; Entwickler und Redakteure ohne automatischen Zugriff auf personenbezogene Schülerdaten; organisationsbezogene Rollen auch bei Tätigkeit an mehreren Schulen; Nutzung durch einzelne Lehrkräfte ohne Schuladministrator oder Fachschaftsleitung ermöglichen; keine eigenmächtige administrative Rechtevergabe.

Alle neun Rollen konzeptionell berücksichtigen; technische Einführungsreihenfolge und konkrete Rechte, Akzeptanzkriterien sowie Implementierungsfreigabe bleiben offen. D-008 gilt weiterhin.

### AK-02-002 – Rollen- und Berechtigungsmatrix
Status: fachliches Konzept freigegeben (D-025); detaillierte Einzelrechte und technische Akzeptanzkriterien offen.

Hybrides Berechtigungssystem: rollenbasierte Rechte (RBAC), individuelle Berechtigungen und abgegrenzte Zuständigkeitsbereiche. Berechtigungsarten: Anzeigen, Erstellen, Bearbeiten, Löschen, Archivieren, Exportieren, Importieren, Prüfen, Freigeben, Veröffentlichen, Verwalten, Berechtigungen vergeben. Prüfung, Freigabe und Veröffentlichung getrennt behandeln.

Konzeptionelle Matrix: V = Verwaltung, E = eingeschränkt, – = kein Zugriff. Alle Rechte gelten nur im zugewiesenen Zuständigkeitsbereich; keine pauschalen Datenzugriffsrechte.

| Rolle | Gesamtplattform | Schulverwaltung | Lehrkräfteverwaltung | Lerngruppen | Lernangebote | Lernfortschritte/Bewertungen | Lehrpläne | Softwareentwicklung | Inhaltsverwaltung | Lokaler Betrieb | Produktivfreigaben |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Systemadministrator | V | V | V | – | – | – | – | – | V | V | V |
| Entwickler | E | – | – | – | – | – | – | V | E | – | E |
| Redakteur | – | – | – | – | – | – | – | – | V | – | – |
| Schuladministrator | – | V | V | V | – | – | E | – | – | V | – |
| Fachschaftsleitung | – | – | – | E | E | – | V | – | E | – | – |
| Lehrkraft | – | – | – | V | V | V | V | – | – | E | – |
| Schülerin/Schüler | – | – | – | – | E | E | – | – | – | – | – |
| Privater Lernender | – | – | – | – | E | E | – | – | – | – | – |
| Gast | – | – | – | – | E | – | – | – | – | – | – |

Matrix beschreibt Verwaltungsfunktionen, nicht die bereits in AK-02-001 vorgesehene Nutzung/Vorschau von Game. Produktivfreigaben erfordern weiterhin ausdrückliche Zustimmung von Nilesh; Matrix ersetzt diese nicht. Autorisierte Administratoren können Einzelrechte vergeben und entziehen; keine Umgehung von Datenschutzgrenzen, keine Selbstprivilegierung, ausdrückliche Sperren haben Vorrang. Schutzbereiche: personenbezogene Schülerdaten nur ausdrücklich Berechtigte; Bewertungen nur zuständige Lehrkräfte und ausdrücklich Autorisierte; historische Dokumentation keine unkontrollierten Änderungen; Nachteilsausgleich nur bei pädagogischer Zuständigkeit; Systemadministration kein automatischer Zugriff auf pädagogische Daten; Produktivsetzung gesonderte Freigabe; Berechtigungsänderungen nachvollziehbar protokollieren. D-008 gilt weiterhin. Keine Implementierungsfreigabe.

### AK-02-003 – Organisations- und Verwaltungsstruktur
Status: fachlich freigegeben (D-026).

Drei Nutzungsmodelle: eigenständige Lehrkraft ohne vorherige Schulregistrierung (erforderliche schulische/datenschutzrechtliche Genehmigungen bleiben unberührt), Schulorganisation mit zentraler Verwaltung, private Nutzung ohne Schulzugehörigkeit.

| ID | Anforderung |
|---|---|
| ORG-01 | Eigenständige Nutzung durch einzelne Lehrkräfte |
| ORG-02 | Verwaltung mehrerer unabhängiger Schulen |
| ORG-03 | Private Nutzung ohne Schulzugehörigkeit |
| ORG-04 | Verwaltung von Schuljahren und Jahrgangsstufen |
| ORG-05 | Eigenständige Verwaltung von Klassen und Lerngruppen |
| ORG-06 | Gleichzeitige Zugehörigkeit zu mehreren Lerngruppen |
| ORG-07 | Schuljahreswechsel und Versetzung |
| ORG-08 | Historische Dokumentation |
| ORG-09 | Klassen- und Schulwechsel |
| ORG-10 | Nachträgliche Integration in Schulorganisationen |
| ORG-11 | Jahrgangsübergreifende Lerngruppen |
| ORG-12 | Strikte organisatorische Datentrennung |
| ORG-13 | Klassenübergreifende Lerngruppen |
| ORG-14 | Zuordnung mehrerer Lehrkräfte zu einer Lerngruppe |

Klassen und Lerngruppen sind eigenständige Organisationseinheiten. Lerngruppen können klassenbezogen, klassenübergreifend, jahrgangsübergreifend, individuell zusammengestellt oder zeitlich begrenzt sein. Jeder Schüler grundsätzlich ein Konto; mehrere gleichzeitige Lerngruppenzugehörigkeiten möglich. Lernfortschritte personenbezogen mit Aufgabe, Kompetenz und gegebenenfalls Lerngruppe verknüpfen. Änderungen der Zugehörigkeit dürfen bisherige Fortschritte nicht vernichten. Schuljahreswechsel mit Prüfung und Bestätigung der Zuordnungen; Konten, Avatare und Fortschritte erhalten, historische Einträge innerhalb zulässiger Aufbewahrungsfristen bewahren. Klassenwechsel, Wiederholung und Schulwechsel berücksichtigen; keine automatische personenbezogene Datenübertragung bei Schulwechsel ohne Berechtigung. Eigenständige Lehrkräfte können später nach Prüfung und autorisierter Übernahme einer Schulorganisation beitreten, ohne vollständige Neuanlage. Konkrete Datenmodelle, Aufbewahrungsfristen, Übernahmeverfahren, Zugriffsrechte bei Teamteaching und technische Akzeptanzkriterien offen. D-008 gilt weiterhin. Keine Implementierungsfreigabe.

### AK-02-004 – Benutzer- und Kontenverwaltung (D-032, fachlich freigegeben)
- USR-01: Rollenabhängige Kontoerstellung
- USR-02: Manuelle Erstellung von Schülerkonten
- USR-03: Excel- und CSV-Import mit Vorschau
- USR-04: Einladungssystem
- USR-05: Schülerkonten ohne eigene E-Mail-Adresse
- USR-06: Erkennung und kontrollierte Behandlung von Doppelkonten
- USR-07: Trennung von Verwaltungs- und Spielprofil
- USR-08: Selbstständige Anpassung von Avatar und Pseudonym
- USR-09: Zielgruppengerechte Anmeldeverfahren
- USR-10: Zwei-Faktor-Authentifizierung
- USR-11: Erweiterbarkeit um schulisches Single Sign-on
- USR-12: Passwort- und Zugangswiederherstellung
- USR-13: Deaktivierung und Reaktivierung
- USR-14: Archivierung und datenschutzkonforme Löschung
- USR-15: Dauerhafte eindeutige Benutzer-ID
- USR-16: Druckbare persönliche Zugangskarten als PDF
- USR-17: Gemeinsame Kontenerstellung für mehrere SuS
- USR-18: Widerruf und Neuerstellung persönlicher Zugangscodes ohne Verlust des Lernfortschritts
- USR-19: Standard-Anmeldename Vorname.Nachname
- USR-20: Alternative Anmeldung über Alias nach Erstanmeldung
- USR-21: Kontrollierte Behandlung identischer Anmeldenamen und Aliase
- USR-22: Trennung unveränderlicher interner ID von veränderbaren Anmeldenamen
- USR-23: Verbindliche Aliasvergabe bei Erstanmeldung
- USR-24: Prüfung auf eigenen Klarnamen und erkennbare Abwandlungen
- USR-25: Prüfung auf nicht jugendfreie, beleidigende und diskriminierende Bezeichnungen einschließlich erkennbarer Umgehungsversuche
- USR-26: Automatische zulässige Aliasvorschläge
- USR-27: Ausschließlich Alias als sichtbarer Benutzername in der Spielwelt
- USR-28: Verbindlicher pädagogischer Infotext zur Bedeutung eines Alias
- USR-29: Zentral verwaltbarer mehrsprachiger Wortfilter
- USR-30: Schulinterne zusätzliche Sperrbegriffe
- USR-31: Rollenabhängiges Zurücksetzen unangemessener Aliase ohne Fortschrittsverlust
- USR-32: Aliasprüfung online, offline und im Schulnetzwerk

Konten: Systemadministratoren durch autorisierte Plattformverwaltung; Entwickler/Redakteure per Einladung; Schuladministratoren per Einladung oder verifizierter Schulregistrierung; Fachschaftsleitung durch autorisierte Schulverwaltung; Lehrkräfte per Selbstregistrierung oder Einladung; SuS durch Lehrkraft/Schuladministrator; private Lernende per Selbstregistrierung; Gäste ohne Konto. Import mit Vorschau und Dublettenprüfung, persönliche Einladungscodes. Erwachsene E-Mail/Passwort, SuS Benutzername/Passwort oder persönliche QR-/Zugangscodes, 2FA für administrative und besonders geschützte Konten; Codes widerrufbar und gegebenenfalls zeitlich begrenzt, kein Fremdkontozugriff allein über Gruppencode. Lebenszyklus Erstellung, Aktivierung, Nutzung, Sperrung/Deaktivierung, Reaktivierung, Archivierung und rechtmäßige Löschung. Verwaltungsdaten nur autorisierte Personen, Spielprofil selbst gestaltbar. Klarname als Standard-Anmeldename, Alias alternativ nach Erstanmeldung, Groß-/Kleinschreibung unerheblich, eindeutige Zuordnung. Erstanmeldung mit Passwortwechsel bei vorläufigem Passwort, verbindlicher Alias und Avatar vor Spielzugang. Infotext erklärt Fantasienamen, Schutz persönlicher Daten, keine echten Namen oder persönlichen Informationen, keine Schimpfwörter, respektvolle Auswahl. Filter lokal verfügbar, Deutsch/Englisch mindestens, erkennt offensichtliche Abwandlungen, vulgäre, sexualisierte, diskriminierende und menschenverachtende Inhalte. Systemadministrator verwaltet globalen Filter; Schuladministrator ergänzt schulinterne Sperren; Lehrkraft meldet Begriffe und setzt unangemessene Aliase im Zuständigkeitsbereich zurück; keine Aufhebung globaler Sperren durch Schule. Nach Rücksetzung neuer zulässiger Alias bei nächster Anmeldung. Kontrollierte menschliche Prüfung bei Fehlentscheidungen; Filter garantiert keine Anonymität oder vollständige Erkennung. Verbindliche Prüfung serverseitig bzw. lokaler Schulserver; konkrete Offline-Standalone-Absicherung, Namensräume, Zeichen-/Längengrenzen, Sicherheitsmechanismen, Aufbewahrung und Abnahmekriterien später konkretisieren. Keine technische Arbeits- oder Produktivfreigabe.

### AK-02-005 – Rollenübergreifende Zusammenarbeit und Vertretungsregelungen (D-033, fachlich freigegeben)
- COL-01: Gemeinsame Betreuung einer Lerngruppe durch mehrere Lehrkräfte
- COL-02: Zuordnung einer verantwortlichen Lehrkraft
- COL-03: Zuordnung mitbetreuender Lehrkräfte
- COL-04: Einbindung pädagogischer Unterstützungskräfte
- COL-05: Individuelle gruppenbezogene Berechtigungen
- COL-06: Digitaler Vertretungsassistent
- COL-07: Kurzfristige Vertretungsregelungen
- COL-08: Langfristige Vertretungsregelungen
- COL-09: Zeitlich begrenzte Berechtigungen
- COL-10: Automatischer Entzug abgelaufener Vertretungsberechtigungen
- COL-11: Vorzeitige Beendigung und Verlängerung einer Vertretung
- COL-12: Vertretungseinrichtung durch autorisierte Dritte
- COL-13: Benachrichtigung über neue oder geänderte Zuständigkeiten
- COL-14: Übergabe von Unterrichtshinweisen und Materialien
- COL-15: Fortführung gültiger Differenzierungsmaßnahmen und Nachteilsausgleiche
- COL-16: Dauerhafte Übergabe einer Lerngruppe
- COL-17: Erhalt sämtlicher rechtmäßig gespeicherter Lern- und Verlaufsdaten
- COL-18: Eindeutige Zuordnung von Eintragungen zur handelnden Person
- COL-19: Erkennung und kontrollierte Auflösung von Bearbeitungskonflikten
- COL-20: Vermeidung unberechtigter Weitergabe von Zugriffsrechten

Fünf Formen: gemeinsame Betreuung, kurzfristige und langfristige Vertretung, dauerhafte Übergabe, pädagogische Zusammenarbeit. Eine verantwortliche Lehrkraft und mehrere mitbetreuende Lehrkräfte; gruppenbezogene Funktionen statt neuer systemweiter Rollen. Mitbetreuende können bei entsprechender Berechtigung gleichberechtigt unterrichten, freischalten und bewerten. Standardmatrix (S = Standardberechtigung, E = gesonderte Berechtigung, – = kein Standardzugriff; alle Rechte an autorisierte organisatorische und pädagogische Zuständigkeit gebunden):

| Berechtigung | VL | ML | KV | LV | PU |
|---|---|---|---|---|---|
| Lerngruppe einsehen | S | S | S | S | E |
| Unterrichtsmaterial einsehen | S | S | S | S | E |
| Aufgaben freischalten | S | S | S | S | E |
| Lernfortschritte einsehen | S | S | E | S | E |
| Leistungen bewerten | S | S | – | E | E |
| Nachteilsausgleich anwenden | S | S | S | S | E |
| Nachteilsausgleich ändern | S | E | – | E | E |
| Schülerkonten verwalten | S | E | – | E | – |
| Historische Bewertungen einsehen | S | S | – | E | E |
| Lerngruppe exportieren | S | E | – | E | – |
| Weitere Lehrkräfte zuordnen | S | – | – | – | – |
| Lerngruppe archivieren | S | – | – | – | – |

VL verantwortliche Lehrkraft, ML mitbetreuende Lehrkraft, KV kurzfristige Vertretung, LV langfristige Vertretung, PU pädagogische Unterstützung. Keine Vergabe von Rechten ohne eigene ausdrückliche Vergabebefugnis. Vertretungsassistent mit Lerngruppe, Lehrkraft, Art, Gültigkeitszeitraum, zulässigen Berechtigungen und Unterrichtshinweisen; kurzfristige Vertretung standardmäßig ohne individuelle Fortschrittseinsicht und ohne Leistungsbewertung; bestehende Nachteilsausgleiche weiter anwenden. Automatischer Entzug nur zusätzlicher Vertretungsrechte bei Ablauf, vorzeitige Beendigung und autorisierte Verlängerung möglich. Schuladministrator oder ausdrücklich berechtigte Vertretungsorganisation kann bei Abwesenheit einrichten; kein Abwesenheitsgrund erforderlich. Dauerhafte Übergabe sofort oder terminiert, Übersicht prüfen und autorisieren; Konten, Profile, Lernfortschritte, Kompetenzen, Leistungen, historische Bewertungen, Freischaltungen, Lernpfade, gültige Differenzierung/Nachteilsausgleiche und Materialien erhalten. Alte gruppenbezogene Rechte entziehen, soweit keine weitere autorisierte Zuständigkeit besteht. Eintragungen bleiben tatsächlicher handelnder Person zugeordnet; keine stillschweigende Überschreibung konkurrierender Änderungen, Konflikte kontrolliert klären. Historische Detailregeln in AK-13; Datenschutzgrenzen insbesondere für pädagogische Unterstützung in AK-02-006/AK-16 konkretisieren. Keine technische Arbeits- oder Produktivfreigabe.

### AK-02-006 – Datenschutzbezogene Zugriffsbeschränkungen (D-034, fachlich freigegeben)
- PRIV-01: Privacy by Design
- PRIV-02: Privacy by Default
- PRIV-03: Aufgabenbezogene Zugriffsbeschränkung nach Need-to-know und Least Privilege
- PRIV-04: Zweckgebundene und datensparsame Datenverarbeitung
- PRIV-05: Interne Klassifizierung nach Schutzbedarf
- PRIV-06: Logische Trennung unterschiedlicher personenbezogener Datenbereiche
- PRIV-07: Rollenabhängige Sichtbarkeit personenbezogener Daten
- PRIV-08: Zuständigkeitsbezogene Zugriffsbeschränkung
- PRIV-09: Strikte Datentrennung zwischen Schulen
- PRIV-10: Trennung schulischer und privater Nutzungsbereiche
- PRIV-11: Geschützte Zuordnung von Klarname und Alias
- PRIV-12: Gesonderter Schutz von Leistungs- und Kompetenzdaten
- PRIV-13: Gesonderter Schutz historischer Bewertungen
- PRIV-14: Gesonderter Schutz individueller Fördermaßnahmen
- PRIV-15: Verzicht auf die Erhebung medizinischer Diagnosen und Begründungen
- PRIV-16: Anwendung von Nachteilsausgleichen ohne unnötige Offenlegung geschützter Daten
- PRIV-17: Kein regulärer Zugriff von Entwicklern und Redakteuren auf reale Schülerdaten
- PRIV-18: Beschränkung administrativer Zugriffe auf erforderliche Daten
- PRIV-19: Kontrolliertes Ausnahmezugriffsverfahren
- PRIV-20: Zeitliche und inhaltliche Begrenzung von Ausnahmezugriffen
- PRIV-21: Nachvollziehbare Dokumentation datenschutzrelevanter Zugriffe
- PRIV-22: Anonymisierte Auswertungen einschließlich Schutz vor Reidentifikation
- PRIV-23: Berechtigungsabhängige und datensparsame Exporte
- PRIV-24: Verbindliche Zugriffskontrolle auf Server- und Datenbankebene
- PRIV-25: Gleichwertige Datenschutzanforderungen im Online-, Offline- und Schulnetzwerkbetrieb

Sieben Grundprinzipien: Privacy by Design, Privacy by Default, Need-to-know, Least Privilege, Zweckbindung, Datensparsamkeit, Nachvollziehbarkeit. Interne Schutzklassen: 1 öffentlich, 2 intern, 3 personenbezogen, 4 besonders schutzbedürftige pädagogische Daten, 5 höchster Schutzbedarf (Zugangsdaten, Sicherheitsinformationen, ggf. gesundheitsbezogene Angaben). Keine gesetzlichen Kategorien; Art. 9 DSGVO gesondert prüfen. Logische Trennung Spielprofil, Verwaltungsprofil, pädagogisches Profil und geschütztes Förderprofil mittels interner ID. Lernspiele erhalten nur notwendige Maßnahmenparameter, keine Diagnosen oder unnötigen Identitätsdaten.

| Rolle | KD | SP | LF | LB | NA | SD |
|---|---|---|---|---|---|---|
| Systemadministrator | E | E | – | – | – | S |
| Entwickler | – | – | – | – | – | E |
| Redakteur | – | – | – | – | – | – |
| Schuladministrator | S | S | – | – | – | E |
| Fachschaftsleitung | – | E | E | E | – | – |
| Lehrkraft | S | S | S | S | S | – |
| Schüler | S | S | S | S | E | – |
| Privater Lernender | S | S | S | S | E | – |
| Gast | – | – | – | – | – | – |

S = aufgabenbezogener Zugriff, E = gesondert autorisierter Zugriff, – = kein regulärer Zugriff. KD Konten/Stammdaten, SP Spielprofil, LF Lernfortschritte, LB Leistungsbewertungen, NA Nachteilsausgleich, SD System-/Sicherheitsdaten. Maximal vorgesehene reguläre Zugriffsmöglichkeiten, keine pauschalen Lese-/Schreibrechte; Schüler/private Lernende nur eigene personenbezogene Daten und vorgesehene Ergebnisse, freigegebene fremde Spielprofile getrennt. Keine automatische pädagogische Dateneinsicht durch administrative Hierarchie. Vertretungen wenden bestehende Maßnahmen ohne unnötige Offenlegung an. Keine medizinischen Diagnosen, Gutachten, Therapieberichte, Medikamentenlisten oder medizinischen Begründungen erheben. Mehrschul-Lehrkräfte wechseln autorisierte Arbeitsbereiche ohne Datenvermischung; schulübergreifende Materialien ohne unzulässige personenbezogene Weitergabe. Ausnahmezugriff: Zweck und Umfang dokumentieren, zunächst anonymisierte/fiktive Daten, Erforderlichkeit und Rechtsgrundlage prüfen, ausdrückliche Autorisierung; bei besonders geschütztem Ausnahmezugriff verbindlich zwei unabhängig autorisierte Genehmigungen (D-035/D-037), sonst möglichst Vier-Augen-Prinzip, zeitlich und sachlich begrenzt möglichst lesend, automatischer Entzug und Protokollierung. D-008 unverändert: nur fiktive Testdaten in Entwicklung, keine realen Schülerdaten in KI-Prompts oder GitHub. Auswertungen: Lehrkraft zuständige SuS; Fachschaftsleitung/Schulleitung vorrangig anonymisierte fach-/schulbezogene Auswertungen; Schulträger notwendige technische/statistische Daten; Entwickler technische Fehlerberichte ohne reale Schülerdaten; Redakteure anonymisierte Qualitätsinformationen; Mitschüler freigegebene Spielinformationen unter Alias. Schutz vor Reidentifikation insbesondere bei kleinen Gruppen; Exporte ausdrücklich autorisiert und datensparsam. AK-02 regelt Zugriff, AK-16 Rechtsgrundlagen, Verantwortlichkeiten, Verschlüsselung, Löschkonzept, TOM, Betroffenenrechte, DSFA und Sicherheitsmaßnahmen. Katalog bei Bedarf erweiterbar mit gesonderter fachlicher Freigabe. Technische Detailkriterien und abschließende datenschutzrechtliche Prüfung offen. Keine technische Arbeits- oder Produktivfreigabe.

### AK-02-007 – Berechtigungsvergabe, Änderungen und Entzug (D-035, fachlich freigegeben)
- PERM-01: Rollenabhängige Standardberechtigungen
- PERM-02: Individuelle zusätzliche Berechtigungen
- PERM-03: Gesonderte Vergabebefugnisse
- PERM-04: Organisations- und zuständigkeitsbezogene Berechtigungsvergabe
- PERM-05: Verhinderung eigenmächtiger Rechteerweiterungen
- PERM-06: Vorrang verbindlicher Zugriffsbeschränkungen
- PERM-07: Klassifizierung von Berechtigungsänderungen nach Sicherheitsstufen
- PERM-08: Digitaler Berechtigungsassistent
- PERM-09: Antragssystem für zusätzliche Berechtigungen
- PERM-10: Rollenabhängige Genehmigungsverfahren
- PERM-11: Verbindliches Vier-Augen-Prinzip bei sicherheitskritischen Berechtigungen
- PERM-12: Begründungspflicht bei erweiterten und sicherheitskritischen Berechtigungen
- PERM-13: Zeitlich begrenzte Berechtigungsvergabe
- PERM-14: Berechtigungsvergabe bis zum Widerruf
- PERM-15: Automatischer Entzug abgelaufener Berechtigungen
- PERM-16: Manueller Entzug durch autorisierte Personen
- PERM-17: Überprüfung der Berechtigungen bei Zuständigkeitsänderungen
- PERM-18: Unverzügliche Sicherheitssperren
- PERM-19: Berücksichtigung von Rechteänderungen in laufenden Benutzersitzungen
- PERM-20: Regelmäßige Rezertifizierung bestehender Berechtigungen
- PERM-21: Konfigurierbare Prüfintervalle und Erinnerungen
- PERM-22: Zentrale Übersicht über Berechtigungen und Anträge
- PERM-23: Benachrichtigung bei Vergabe, Änderung und Entzug
- PERM-24: Nachvollziehbare Historie der Berechtigungsänderungen
- PERM-25: Sichere Gültigkeits- und Widerrufsregeln im Offlinebetrieb

Hybrides Modell: Rollenstandardrechte plus autorisierte individuelle Rechte, gebunden an Organisation, Zuständigkeit, Datenschutz, Gültigkeit und vorrangige Zugriffssperren; Prüfung bei jedem geschützten Zugriff. Keine Selbstberechtigung. Besitz eines Rechts begründet keine Vergabebefugnis. Systemadministrator vergibt autorisierte plattformbezogene/technische Rechte; Schuladministrator schulbezogene organisatorische Rechte; Fachschaftsleitung autorisierte fachbezogene Rechte; Lehrkraft zulässige gruppenbezogene Rechte, jeweils nur mit ausdrücklicher Vergabebefugnis. Entwickler, Redakteure, Schüler, private Lernende und Gäste keine reguläre Vergabebefugnis.

Sicherheitsstufe 1: direkte autorisierte Vergabe, z.B. Lernstationsfreischaltung, Gruppenzuordnung, reguläre kurzfristige Vertretung. Stufe 2: ausdrückliche Genehmigung und dokumentierte Begründung, z.B. zusätzliche Bewertungsrechte, dauerhafte Gruppenübernahme, erweiterte personenbezogene Exportrechte. Stufe 3: verbindliches Vier-Augen-Prinzip mit zwei unabhängig autorisierten Personen und Begründung, z.B. Schul-/Systemadministratorrechte, besonders geschützter Ausnahmezugriff, zentrale Vergabebefugnisse. Aktivierung erst nach erforderlichen Genehmigungen; Antragsteller genehmigen eigene Anträge nicht. Eigenständig arbeitende Lehrkräfte können reguläre pädagogische Tätigkeiten ohne zweite Person ausüben; keine Selbstgenehmigung kritischer Rechte. Assistent mit Person, Recht, Geltungsbereich, Sicherheitsstufe, Gültigkeit und Begründung; Übersicht mit aktiven, ausstehenden, abgelaufenen und entzogenen Rechten; Anträge einschließlich abgelehnter/zurückgezogener innerhalb Aufbewahrungsfristen nachvollziehbar. Ablauf automatisch, manueller Entzug sofort durch Autorisierte, Zuständigkeitsänderung löst Prüfung aus, Sicherheitsvorfall unverzügliche Sperrung; rechtmäßig erstellte Eintragungen und historische Bewertungen bleiben erhalten. Laufende Sitzungen berücksichtigen Rechteentzug; getrennte Offlinegeräte benötigen gesonderte Gültigkeits-/Synchronisationsregeln. Vorgeschlagene konfigurierbare Prüfintervalle: Systemadministratoren vierteljährlich, Schuladministratoren halbjährlich, Fachschaftsleitungen und Lehrkräfte/Gruppenzuordnungen zum Schuljahreswechsel, Sonderrechte halbjährlich oder bei Fristablauf, Vertretungen automatisch bei Ende. Initiale Plattformadministration, sichere Wiederherstellung administrativer Zugänge, konkrete Offline-Sicherheitsmechanismen und technische Abnahmekriterien offen. Protokollierungsdetails AK-02-008. Keine technische Arbeits- oder Produktivfreigabe.

### AK-02-008 – Protokollierung und Nachvollziehbarkeit (D-036, fachlich freigegeben)
- LOG-01: Zweckgebundene und datensparsame Protokollierung
- LOG-02: Trennung unterschiedlicher Protokollkategorien
- LOG-03: Protokollierung relevanter Anmeldeereignisse
- LOG-04: Protokollierung sicherheitsrelevanter Ereignisse
- LOG-05: Protokollierung von Berechtigungsänderungen
- LOG-06: Protokollierung von Genehmigungsentscheidungen
- LOG-07: Protokollierung organisatorischer Änderungen
- LOG-08: Nachvollziehbarkeit pädagogischer Änderungen
- LOG-09: Protokollierung besonders schutzbedürftiger Datenzugriffe
- LOG-10: Protokollierung personenbezogener Datenexporte
- LOG-11: Protokollierung kontrollierter Ausnahmezugriffe
- LOG-12: Protokollierung technischer Systemereignisse
- LOG-13: Einheitlicher Aufbau von Protokolleinträgen
- LOG-14: Eindeutige Ereignis-IDs
- LOG-15: Eindeutige Zuordnung zur handelnden Person oder zum System
- LOG-16: Nachvollziehbare Zeitangaben
- LOG-17: Rollen- und zuständigkeitsabhängiger Protokollzugriff
- LOG-18: Schutz vor indirekter Umgehung von Datenschutzbeschränkungen
- LOG-19: Schutz vor unberechtigten Änderungen und Löschungen
- LOG-20: Erkennung von Manipulationsversuchen
- LOG-21: Nachvollziehbare Korrekturen durch ergänzende Einträge
- LOG-22: Zentrale Protokollübersicht mit Such- und Filterfunktionen
- LOG-23: Kontrollierter und protokollierter Export von Protokolldaten
- LOG-24: Kategoriespezifische Aufbewahrungsfristen
- LOG-25: Automatisierte und kontrollierte Löschung
- LOG-26: Automatische Sicherheitsbenachrichtigungen
- LOG-27: Geschützte lokale Protokollierung im Offlinebetrieb
- LOG-28: Kontrollierte Synchronisation ohne doppelte Ereigniseinträge
- LOG-29: Verbot zweckfremder Personen- und Verhaltensüberwachung
- LOG-30: Erkennung und Behandlung von Ausfällen der Protokollierung
- LOG-31: Transparente Dokumentation der Aufbewahrungsfristen bzw. Kriterien in der Datenschutzerklärung
- LOG-32: Anpassbarkeit der Aufbewahrungsfristen an veränderte rechtliche Anforderungen
- LOG-33: Versionierung der Datenschutzerklärung
- LOG-34: Nachvollziehbarkeit und autorisierte Freigabe von Änderungen der Aufbewahrungsfristen

Ziele: Nachvollziehbarkeit, Revisionsfähigkeit, Informationssicherheit, Datenschutz, Fehleranalyse, Verantwortlichkeit. Sechs logisch getrennte Kategorien: BP Berechtigungen, SP Sicherheit, PP pädagogische Änderungen, DP Datenschutz, AP Administration, TP Technik. Ereignisse: erfolgreiche/fehlgeschlagene Anmeldungen, Kontoerstellung/Sperrung/Löschung, Rollen-/Rechteänderungen, Genehmigung/Ablehnung, Vertretung, Gruppenübergabe, Bewertungs-/Nachteilsausgleichsänderung, Stationsfreischaltung, besonders geschützte Zugriffe, personenbezogene Exporte, Ausnahmezugriffe, Systemeinstellungen, Sicherung/Wiederherstellung, Softwareveröffentlichung. Keine allgemeinen Klick-, Tastatur-, Bildschirm- oder Bewegungsprofile; erforderliche Lernspielresultate getrennt. Keine zweckfremde Mitarbeiter-/Verhaltensüberwachung. Einheitlicher Eintrag: Ereignis-ID, Zeit, handelnde Person/System, aktive Rolle, Organisation, Geltungsbereich, Aktion, Objekt, Betriebsmodus, Ergebnis; ggf. Gültigkeit, Genehmigung, Begründung und erforderliche zulässige Vorher-/Nachher-Zustände. Keine unnötige Duplizierung sensibler Inhalte; keine Klartextpasswörter, Sitzungstoken, geheime Schlüssel oder Zugangscodes.

| Rolle | BP | SP | PP | DP | AP | TP |
|---|---|---|---|---|---|---|
| Systemadministrator | S | S | – | E | S | S |
| Entwickler | – | E | – | – | – | E |
| Redakteur | – | – | – | – | – | – |
| Schuladministrator | S | E | – | E | S | E |
| Fachschaftsleitung | E | – | E | – | E | – |
| Lehrkraft | S | – | S | E | E | – |
| Schüler | – | – | – | – | – | – |
| Privater Lernender | – | – | – | – | – | – |
| Gast | – | – | – | – | – | – |

S aufgabenbezogen, E gesondert autorisiert, – kein regulärer Zugriff; Zuständigkeit und D-034 gelten, keine indirekte Datenschutzumgehung; eigene Lernhistorie und Betroffenenrechte unberührt. Append-only im gewöhnlichen Betrieb auch für Administratoren, Korrekturen durch ergänzende Einträge, Manipulationserkennung, geschützte Sicherung, Protokollierung kritischer Änderungen an Protokollierung, kontrollierte rechtlich erforderliche Löschung. Audit Viewer mit Suche und Filtern (Zeitraum, Organisation, Rolle, Ereignis-ID, Kategorie, Ergebnis); personenbezogene Exporte gesondert autorisiert und protokolliert. Vorläufige nicht rechtlich geprüfte Richtwerte: technische Fehler 30 Tage, Anmeldung/Sicherheit 90 Tage, Berechtigungen/Administration/Datenschutzzugriffe/Ausnahmezugriffe 12 Monate, pädagogische Historie nach schulrechtlichem Aufbewahrungs-/Löschkonzept. Fristen in AK-16 rechtlich prüfen; tatsächliche Fristen und gültige Datenschutzerklärung müssen übereinstimmen; konfigurierbar, versioniert und Änderungen autorisiert nachvollziehbar. Kontrollierte begründete überprüfbare Löschsperren bei rechtlicher Pflicht oder laufender Sicherheitsuntersuchung. Benachrichtigungen an zuständige Stellen bei wiederholten Anmeldefehlern, auffälligen Zugriffen, Adminrechtevergabe, Ausnahmezugriff, Manipulationsverdacht, Sicherungs-/Protokollierungsfehlern; datensparsam, Schwellen/Eskalation später. Offline/LAN geschützter lokaler Speicher, eindeutige IDs, lokale Ereigniszeit und zentraler Empfang unterscheidbar, optionale autorisierte Synchronisation mit Integritäts-/Dublettenprüfung, Zeitabweichungen, lokale Manipulation und zwischenzeitlicher Rechteentzug berücksichtigen; lokale Installation ohne Sync nachvollziehbar. Pflichtprotokollierte kritische Aktionen dürfen nicht unbemerkt ohne Protokoll stattfinden; Ausfall darf Schutz nicht umgehen. AK-13 pädagogische Historie, AK-15 Offline/Sync, AK-16 rechtliche/technische Schutzmaßnahmen, AK-19 Betrieb/Sicherung, AK-20 Abnahme. Technische Verfahren, Schwellen, rechtliche Fristen und Abnahmekriterien offen. LOG-31–34 konkretisieren Nutzerergänzung zur Datenschutzerklärung und sind durch D-037 fachlich freigegeben. Keine technische Arbeits-/Produktivfreigabe.

### Verbindliche QS-Konkretisierungen (D-037)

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

Matrixlegenden: fehlendes Standardrecht ist keine automatische absolute Sperre; gesonderte Rechte nur bei ausdrücklich zulässiger Aktion, genehmigter Vergabe und Einhaltung sämtlicher relevanter Schutzgrenzen. Verbindliche Sperren haben stets Vorrang; unklare Rechte werden verweigert. Datentrennung umfasst auch eigenständige Lehrkraftbereiche und private Bereiche. D-008 bleibt unverändert. QS-02-012 betrifft die Dokumentation, keine neue Anwendungsfunktion.

## Zukunftsfeature – moderiertes Schülerfeedback (D-036)
Vom Projektinhaber ausdrücklich zur späteren Umsetzung vorgemerkt: SuS können Feedback abgeben; zuständige Lehrkraft erhält es, prüft es und kann es anschließend zur weiteren Bearbeitung an das ComputerCampus-Team weiterleiten. Keine automatische Weiterleitung. Datenschutzgerechte Prüfung und Entfernung unnötiger personenbezogener Angaben vor Weitergabe als Konzeptleitlinie. Vorläufiger Name ComputerCampus Feedback; mögliche Kategorien Verbesserung, technischer Fehler, Verständlichkeit, fachlicher Fehler, Spielidee, allgemeines Feedback; mögliche Statusrückmeldung und Integration Game/Teacher/Studio sind noch nicht freigegebene Detailvorschläge. Fachliche Detailplanung später insbesondere AK-08/09/20, Zuordnung und Priorität noch offen. Keine technische Arbeitsfreigabe.

## Ergänzende fachliche Entscheidungen D-028/D-029
- D-028 (12.12.2026, Nilesh, freigegeben): P-CL-010 Namensnennung konzeptionell, Umsetzung nach Rückmeldung Alexander Trapp; einheitliche Herkunfts-/Lizenzanzeige langfristig. P-CL-011 standardisierte versionierte Testschnittstelle in AK-17, manipulierende Testfunktionen nicht im Produktivsystem, automatisiert prüfen. P-CL-012 Branch-Schutz, verbindlicher QA-Status, keine direkten Pushes, Actions auf Commit-SHA pinnen, automatische Updatevorschläge ohne automatische Übernahme, Vorschauartefakt behalten, Vorschau-URL später; Branch-Schutz erst nach Integrationsplanung.
- D-029 (12.12.2026, Nilesh, freigegeben): Direktzugriff auf gesperrte Stationen zuverlässig unterbinden, autorisierte individuelle Freischaltung durch Lehrkraft ermöglichen; nicht nur UI-Sperre. Barrierefreiheit: Altbestand dokumentieren, keine neuen schwerwiegenden Verstöße, Mini-Campus automatisiert und manuell prüfen, WCAG 2.2 AA als Ziel mit später konkretisierten Kriterien. Doppelklick nicht als erfolgreicher Einfachklick werten. Tastatur-Challenge-Bestehensregel in AK-06. CI auch bei Änderungen an main, keine automatische Produktivsetzung.
Zuordnung: AK-06 Klickbewertung/Tastatur-Challenge; AK-09/11 individuelle Freischaltung; AK-14/16 Zugriffsschutz; AK-17 Testschnittstelle; AK-18 Barrierefreiheit; AK-19 Attribution; AK-20 CI und Abnahme. Detailkriterien offen.



D-038 (12.12.2026, Nilesh): Abschließende fachliche Gesamtfreigabe AK-02 einschließlich aller Ergänzungen und QS-Korrekturen (D-037, LOG-31–34). Keine technische Arbeits-, Implementierungs-, Merge- oder Produktivfreigabe. Offene technische und rechtliche Detailprüfungen bleiben bestehen.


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
