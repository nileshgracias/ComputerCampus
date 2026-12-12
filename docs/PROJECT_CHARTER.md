# Projektauftrag – Entwurf mit freigegebenem Projektziel

## Übergeordnetes Projektziel (D-018)

ComputerCampus ist eine modulare, spielbasierte Bildungsplattform zur Vermittlung von Fachwissen und zum digitalen Erwerb von Kompetenzen.

Sie verbindet eine motivierende, virtuelle und interaktive Campus-Spielwelt mit individuellen und handlungsorientierten Lernpfaden, kompetenzorientierten Aufgaben und professionellen pädagogischen Verwaltungswerkzeugen.

Die Plattform ermöglicht sowohl den Einsatz im regulären Schulunterricht als auch das selbstständige Lernen. Sie unterstützt Lehrkräfte bei der Unterrichtsplanung, Differenzierung, Lernstandserhebung und Dokumentation der individuellen Kompetenzentwicklung.

ComputerCampus soll langfristig schulform-, jahrgangsstufen- und bundeslandübergreifend einsetzbar sein.

## Bisheriger Entwicklungsschwerpunkt
Zehn informatische Lernwelten, pädagogische Begleitung und modulare Lehrpläne. Entwickler- und Lehrkräfte-Backend sowie Schüleroberfläche; Online- und Offlinebetrieb. Rollen und Freigaben siehe CLAUDE.md. Detailumfang im Anforderungskatalog; keine darüber hinausgehende technische Umsetzung freigegeben.

## Fachliche Ausrichtung (D-019)

ComputerCampus konzentriert sich in seiner ersten Entwicklungsphase auf die Vermittlung von Fachwissen und den digitalen Kompetenzerwerb im Unterrichtsfach Informatik. Die Plattform wird so konzipiert, dass sie langfristig auch um Lerninhalte, Lernwelten, Aufgaben und Kompetenzmodelle weiterer Unterrichtsfächer erweitert werden kann, ohne die grundlegende Systemarchitektur neu entwickeln zu müssen. Die Entwicklung weiterer Unterrichtsfächer ist zunächst nicht Bestandteil des Projektumfangs und bedarf einer gesonderten Freigabe.

## Zielgruppen (D-020)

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

## Produktumfang und jahrgangsstufenbezogene Entwicklungsstrategie (D-021)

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

## Grundlegende Qualitätsziele (D-022)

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

## Fachliche Bereichsfreigabe AK-01 (D-023)
Nilesh hat AK-01 einschließlich aller sechs Planungspunkte abschließend fachlich freigegeben. Keine technische Implementierungsfreigabe oder Produktivfreigabe.
