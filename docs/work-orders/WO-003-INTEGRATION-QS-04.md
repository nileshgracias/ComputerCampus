# WO-003-INTEGRATION-QS-04

**ComputerCampus – Gezielte Nachbesserung der Prüfwerkzeuge**

**Status:** Fachlich und technisch arbeitsfreigegebene Fassung (D-055), 13.12.2026
**Technische Arbeitsfreigabe:** Erteilt durch Nilesh am 13.12.2026 (D-055).

## 1. Verbindliche Grundlagen

Repository: https://github.com/nileshgracias/ComputerCampus

Arbeitsbranch: `integration/wo-002-wo-003`

Ausgangscommit: `642ab1a59cf8544fdc1a479d8614897d69a7094c`
(Stand 13.12.2026 unverändert Branchkopf; main zum Zeitpunkt der Auftragsfassung `1167a09d4f088e120476c195ab56a036492f225d`)

Maßgebliche Entscheidungen:

- D-008 – Synthetische Testdaten
- D-045 – Prozesssicherheit (PS-01–15)
- D-046 – Bestehende Teilabnahme (bleibt erhalten)
- D-050 – Abhängigkeiten und Prüfprozesse einschließlich Klarstellung
- D-051 und D-052 – B02-Korrektur
- D-054 – Formatvalidierung und projektspezifische Qualitätsregeln (Variante C, RE-01 bis RE-08)

Unabhängiger QS-03-Bericht und Nachweisarchiv (von Work, über Kim bereitgestellt):

| Unterlage | Größe | SHA-256 |
|---|---:|---|
| `ComputerCampus-QS-03.md` | – | `a9cbee17f4249b7209f8b3e1df212aae42df71045f4732cdfda733921b42d1d3` |
| `ComputerCampus-QS-03-Nachweise.zip` | 480 522 B | `35029cee80e8e66a11d2372ce201284211a28ab616e6549df4f843751a2eaa5f` |

Eingangsprüfung (Claude, 13.12.2026, nur lesend): ZIP fehlerfrei (`unzip -t`), 269 Dateien, alle 268 Einträge in `SHA256SUMS` mit `sha256sum -c` bestätigt. Beide Unterlagen werden unverändert verwendet und nicht in das Repository übernommen, sofern Kim oder Nilesh nichts anderes festlegen.

## 2. Auftragsziel

Ausschließlich RE-01 bis RE-08 gemäß D-054 umsetzen und die damit verbundenen offenen Befunde aus QS-03 beheben (NK-03, Beschriftung Gate-Fälle 57–64, NK-06-Dokumentationshinweis, NK-10/NK-12-Dokumentationskorrekturen).

Die nachgewiesene Korrektur der acht fehlenden Pflichtfelder (QS-03, NK-02) bleibt erhalten.

## 3. Fachliche Präzisierungen (Kim, verbindlich für diesen Auftrag)

| ID | Festlegung |
|---|---|
| K-01 | Reguläre Pflichtläufe erwarten ausschließlich `repeatEach = 1`. Stabilitätsläufe müssen ausdrücklich aktiviert werden und eine **unabhängig vom auszuwertenden Bericht** vorgegebene positive Ganzzahl größer als 1 erwarten. Der Bericht darf seine eigenen Qualitätsanforderungen nicht bestimmen. Stabilitätsläufe werden gesondert ausgewiesen. |
| K-02 | Flaky-Tests gelten als nicht bestanden und werden gesondert gekennzeichnet. Retries zählen nicht als geplante Wiederholungen. |
| K-03 | Übersprungene Pflichtwiederholungen gelten als unvollständig und nicht bestanden. |
| K-04 | Die tatsächlichen Typdefinitionen und Laufzeitregeln von Playwright 1.63.0 sind nachzuweisen. Negative Werte, 0 und gebrochene Werte sind entsprechend der nachgewiesenen Format-, Laufzeit- und Projektregeln einzuordnen. |
| K-05 | Die eindeutige Identifikation geplanter Wiederholungen ist anhand tatsächlicher Playwright-Berichte nachzuweisen. Eine reine Anzahlprüfung reicht nicht aus. Ist keine belastbare Identifikation möglich, wird das betroffene Arbeitspaket unterbrochen und es werden Lösungsalternativen zur Entscheidung vorgelegt. |
| K-06 | Synthetische Runner-Berichte werden lokal erzeugt. Generatorskript, Testdefinitionen, Paketversionen, Generierungsbefehle, Rohprotokolle und SHA-256-Prüfsummen werden bereitgestellt. Keine Workflow-Änderung, keine Aufnahme synthetischer Tests in das fachliche Manifest. |

Folgerungen für die Umsetzung:

- Ohne ausdrückliche Aktivierung gilt für jeden Bericht der Erwartungswert 1, gleichgültig, welchen Wert der Bericht in `config.projects[].repeatEach` deklariert. Ein deklarierter Wert ungleich dem vorgegebenen Erwartungswert ist ein Projektregelverstoß.
- Die Aktivierung eines Stabilitätslaufs erfolgt über einen ausdrücklichen Aufrufparameter der Prüfwerkzeuge (Bezeichnung wird in AP-03 festgelegt und dokumentiert). Da Workflow-Dateien geschützt sind, läuft die bestehende CI unverändert im regulären Modus.
- Der Stabilitätsmodus wird in Ausgabe und Summary eindeutig als solcher ausgewiesen; ein Stabilitätslauf ersetzt keinen regulären Pflichtlauf.

## 4. Geschützte Dateien und zulässige Änderungen

**Geschützt (keine Änderung):**

- Sämtliche Anwendungsdateien.
- Fachliche Anwendungstests.
- Testmanifest und fachliche Prüfanforderungen.
- Änderungsregister.
- AB-001.
- GitHub-Workflow-Dateien.
- Bestehende Paket- und Lockdateien.
- Historische Prüfberichte und Nachweise.

**Zulässig nach technischer Freigabe, ausschließlich auftragsbezogen:**

- QA-Werkzeuge (`qa/tools`).
- Selbsttests.
- Synthetische Fixtures einschließlich lokal erzeugter Runner-Berichte nach K-06.
- Ergänzende Übergabedokumente.

Die Unverändertheit der geschützten Dateien wird blobgenau gegen den Ausgangscommit nachgewiesen (Erweiterung der QS-03-Liste von 20 Blobs um Paket- und Lockdateien sowie historische Berichte und Nachweise).

## 5. Arbeitspakete

### AP-01 – Prozessvorprüfung

Repository, Remote, Branch, Ausgangscommit, sauberes Arbeitsverzeichnis, Freigaben, Abhängigkeiten und Paketversionen prüfen (Node, npm, Playwright, @playwright/test, playwright-core gemäß Lockfile; Installation mit `npm ci`).

Paketversionen in jeder verwendeten Arbeitskopie **vor** dem ersten Test prüfen (QS-03, Empfehlung 3).

Abhängigkeitstabelle gemäß D-050 bestätigen (Abschnitt 7).

Sämtliche Protokolle sichern, einschließlich fehlgeschlagener Vorprüfungen und Testläufe, jeweils mit Zeitpunkt, Befehl, Exitcode und Wiederholungsbezug.

Keine technische Bearbeitung ohne ausdrückliche technische Arbeitsfreigabe.

### AP-02 – Bestandsaufnahme und Reproduktion

Bestehende Prüfwerkzeuge untersuchen hinsichtlich:

- Formatvalidierung.
- Projektspezifischer Validierung.
- Ergebnisvalidierung.
- Behandlung mehrfacher Testausführungen.
- Zählung unterschiedlicher Pflichtprüfungen.
- Konsistenz zwischen qa-summary und ci-gate.

Den von Work festgestellten Unterschied mit einem tatsächlichen Playwright-Lauf mit `repeatEach = 2` reproduzieren (QS-03: Summary 1 / Gate 0).

Nachweis nach K-04: Typdefinitionen (`types/testReporter.d.ts`) und Laufzeitregeln (Konfigurationsprüfung und Erzeugung der Wiederholungen im Runner) von Playwright 1.63.0 mit Datei, Zeilen und SHA-256 der installierten Paketdateien belegen; Verhalten für 0, 0,5, 1, 1,5, 2 und negative Werte mit echten Runner-Läufen bestätigen.

Nachweis nach K-05: An echten Runner-Berichten belegen, ob und wie geplante Wiederholungen eindeutig identifiziert werden können (Berichtsfelder, Reihenfolge, Projekt-/Datei-/Zeilen-/Titelbezug, Abgrenzung zu Retries in `results[].retry`). Bei fehlender belastbarer Identifikation: AP-04 unterbrechen und Alternativen zur Entscheidung vorlegen.

Prüfen, welche weiteren bestehenden Validierungsregeln projektspezifische Einschränkungen darstellen. Diese dokumentieren, ohne sie eigenmächtig zu verändern oder den Auftragsumfang auszuweiten.

### AP-03 – Getrennte Validierungsebenen

Nachvollziehbare Trennung implementieren zwischen:

A. Playwright-Formatvalidierung.
B. ComputerCampus-Projektvalidierung.
C. Ergebnisvalidierung.

Einordnung von `repeatEach` (vorbehaltlich des Nachweises in AP-02 nach K-04):

| Wert | Ebene A (Format/Laufzeit 1.63.0) | Ebene B (Projektregel) |
|---|---|---|
| fehlend, `null`, Text, Boolean, Objekt, Liste | Formatfehler | – |
| negative Zahl | Formatfehler, sofern AP-02 die Ablehnung durch die Laufzeit bestätigt | – |
| 0, 0,5, 1,5 und andere gebrochene Werte | formal zulässig, sofern AP-02 bestätigt | unzulässig |
| 1 | zulässig | regulärer Standardwert; im regulären Modus einzig zulässiger Wert (K-01) |
| Ganzzahl > 1 | zulässig | nur im ausdrücklich aktivierten Stabilitätsmodus und nur bei Übereinstimmung mit dem vorgegebenen Erwartungswert (K-01) |

Formatfehler, Projektregelverstöße und fehlerhafte beziehungsweise unvollständige Testausführungen werden unterscheidbar gemeldet (Meldungskategorie und Exitcode-Verhalten dokumentiert).

Die Trennung darf keine bestehenden Schutzmechanismen abschwächen. Insbesondere bleiben alle zehn Pflichtfelder (D-051) und die B01-/B03-Schutzmechanismen unverändert wirksam.

### AP-04 – Wiederholungs- und Ergebnisvalidierung

Fachliche Auswertungslogik:

| Erwartete Ausführungen | Tatsächliche Ergebnisse | Bewertung |
|---|---|---|
| 1 | Einmal bestanden | Eine bestandene Pflichtprüfung |
| 2 | Zweimal bestanden | Eine bestandene Pflichtprüfung |
| 2 | Einmal bestanden, einmal fehlgeschlagen | Eine nicht bestandene Pflichtprüfung |
| 2 | Nur einmal ausgeführt | Unvollständig |
| 1 | Zweimal ausgeführt | Unzulässiges Duplikat |
| 2 | Dreimal ausgeführt | Unzulässige zusätzliche Ausführung |
| n | Eine Ausführung flaky (nach Retry bestanden) | Nicht bestanden, gesondert als flaky gekennzeichnet (K-02) |
| n | Eine Wiederholung übersprungen | Unvollständig und nicht bestanden (K-03) |

Die erwartete Anzahl stammt ausschließlich aus dem regulären Modus (1) oder dem ausdrücklich vorgegebenen Stabilitätswert, nie aus dem Bericht selbst (K-01).

Belastbare Identifikation der Testfälle und ihrer Wiederholungen gemäß Nachweis aus AP-02 (K-05). Unterscheidung zwischen geplanten Wiederholungen, Retries nach Fehlern, regulären Testfehlern, übersprungenen Tests und unzulässigen Duplikaten.

Die Anzahl unterschiedlicher Pflichtprüfungen darf sich durch Mehrfachausführungen nicht erhöhen.

Fehlende, zusätzliche oder widersprüchliche Ergebnisse führen nie zu einem erfolgreichen Prüfstatus.

Die bestehende Unterscheidung zwischen regulären Anwendungsfehlern und ungültigen Prüfberichten bleibt erhalten. Ein gültiger Bericht mit erwarteten Anwendungsfehlern wird weiterhin ordnungsgemäß durch das CI-Gate verarbeitet.

Ermöglichen die Playwright-Berichtsdaten keine eindeutige Identifikation oder belastbare Umsetzung: Befund dokumentieren, Arbeitspaket unterbrechen, Alternativen zur Entscheidung vorlegen. Keine eigenmächtige Abschwächung.

### AP-05 – Korrektur der acht Gate-Selbsttests

Betroffen: Gate-Fälle 57–64 des Ausgangsstands (QS-03: Beschriftungsfehler in `selftest-ci-gate.mjs`, Zeilen 20, 37–39 und 119; nur Firefox setzt `failed` auf `false`, Chromium und WebKit simulieren reguläre Fehler).

Für jeden Fall:

1. Vollständigen, gültigen Berichtssatz mit ausschließlich bestandenen Tests erzeugen.
2. Positive Kontrolle prüfen.
3. Genau eines der acht untersuchten Pflichtfelder entfernen.
4. Ausschließlich notwendige abhängige Metadaten und Prüfsummen aktualisieren.
5. Kontrollierte Ablehnung durch die Prüfwerkzeuge nachweisen.

Testbeschreibungen an den tatsächlichen Prüfgegenstand anpassen.

Die bisherigen Prüfziele für reguläre Anwendungsfehler bleiben zusätzlich erhalten (bestehende Fälle mit regulären Fehlern werden nicht ersetzt, sondern ergänzt).

### AP-06 – Dokumentationskorrekturen

Folgende Befunde nachvollziehbar richtigstellen:

1. Die bisherige repeatEach-Ganzzahlregel wurde mit QS-02 unter D-048/D-049 eingeführt (erstmals `1531b00701cc9c294310edf0e3aab9e7f819dbfc`), nicht bereits mit D-047 (`9060168` ohne repeatEach-Prüfung).
2. D-052 war am untersuchten main-Stand nicht doppelt vorhanden (QS-03: `e3736f2` und `231d36f` mit byteidentischem Entscheidungsprotokoll, genau ein D-052).
3. Die Beschreibung der Fixture-Vollständigkeit war zu weit gefasst (QS-03, NK-06).
4. Die ursprüngliche Aufzeichnung des zunächst ohne Abhängigkeiten gestarteten Regressionslaufs fehlt (QS-03, NK-10/NK-12).

Ablage ausschließlich als eindeutig referenzierte Ergänzung in einem neuen Übergabedokument auf dem Arbeitsbranch. Historische Originalberichte und Nachweise werden nicht überschrieben oder nachträglich als vollständig dargestellt. Kein vermeintlich historischer Erstbeleg wird erfunden oder rekonstruiert. Dokumente auf main (DECISION_LOG, PROJECT_STATUS) bleiben unberührt.

### AP-07 – Lokale Qualitätssicherung

Ergänzung D-055: Bezeichnung der Summary-Fälle 124–145 von „22 falsche Typen“ in „22 ungültige Typen und Werte“ ändern. Einzelbeschreibungen nach Möglichkeit nach Formatfehlern und Projektregelverstößen differenzieren; sämtliche Prüfziele erhalten und Umbenennungen in der Selbsttest-Zuordnung dokumentieren.

Sämtliche RE-AK-01 bis RE-AK-12 prüfen.

Die 344 bisherigen Selbsttest-Prüfziele erhalten. Notwendige Erwartungsänderungen aufgrund D-054 und K-01 bis K-06 einzeln begründen und dokumentieren.

Gezielte Tests ergänzen für:

- Fehlende und ungültige repeatEach-Werte.
- Formatgültige, aber projektspezifisch unzulässige Werte (0, 0,5, gebrochene Werte).
- Deklariertes repeatEach > 1 im regulären Modus (Ablehnung nach K-01).
- Stabilitätsmodus: übereinstimmender, abweichender und fehlender Erwartungswert.
- Reguläre Einzelprüfungen.
- Erfolgreiche Mehrfachausführungen.
- Gemischte Ergebnisse.
- Flaky-Ergebnisse und Retries (K-02).
- Übersprungene Wiederholungen (K-03).
- Fehlende und zusätzliche Ausführungen.
- Unzulässige Duplikate.
- Unterschiedliche Testfälle mit ähnlichen Bezeichnungen.
- Konsistente Auswertung durch Summary und Gate.
- Unveränderte B01- und B03-Schutzmechanismen.
- Die acht korrigierten Gate-Selbsttests.

Zusätzlich tatsächliche Playwright-Runner-Berichte mit synthetischen Testfunktionen verwenden (K-06: lokal erzeugt, ohne Anwendung, ohne Browserzugriff soweit möglich). Ein isoliert verändertes repeatEach-Feld allein reicht als Nachweis einer korrekten Mehrfachauswertung nicht aus.

### AP-08 – CI und Regression

Vollständige bestehende CI ausführen (unveränderter Workflow, regulärer Modus).

Erwartung für den regulären Prüflauf:

- F: 222/222.
- L: 10/10.
- B-08: 0/30.
- R-01: 0/6.
- R-02: 0/6.
- Insgesamt 232/274 bestandene Pflichtprüfungen.
- 42 bekannte offene Pflichtprüfungen.
- Gesamtstatus rot, CI-Gate grün.
- 80/80 und 98/98 Pflichtprüfungen erhalten.
- Sämtliche Selbsttests erfolgreich.

Keine konkurrierenden Pushes, die maßgebliche CI-Läufe abbrechen könnten. Abgebrochene Läufe werden als abgebrochen dokumentiert.

### AP-09 – Übergabe

Vollständiger Übergabebericht mit:

- Einzelbewertung RE-01 bis RE-08.
- Einzelbewertung RE-AK-01 bis RE-AK-12.
- Umsetzung K-01 bis K-06.
- Abhängigkeitstabelle mit tatsächlicher Ausführungsreihenfolge.
- Commit-Referenzen und Änderungsübersicht.
- Tatsächlich ausgeführte Befehle.
- Vollständige Rohprotokolle.
- Fehler, Wiederholungen und nicht ausgeführte Prüfungen.
- Zuordnung alter, geänderter und neuer Selbsttests.
- CI-Lauf-, Job- und Artefaktreferenzen.
- Reproduktionsskripte, Generatorskript und Testdefinitionen nach K-06 sowie SHA-256-Prüfsummen.
- Blobnachweis der geschützten Dateien.
- Verbleibende Risiken und Nachweislücken.

### AP-10 – Unabhängige Qualitätssicherung

Nach der technischen Übergabe unabhängige Nachprüfung durch ChatGPT Work. Fachliche Bewertung durch Kim. Abschließende Abnahme ausschließlich durch Nilesh.

## 6. Abnahmekriterien

- RE-AK-01: Getrennte Validierungsebenen.
- RE-AK-02: Korrekte Playwright-Formatvalidierung (nachgewiesen nach K-04).
- RE-AK-03: Durchsetzung der ComputerCampus-Regeln einschließlich K-01.
- RE-AK-04: Korrekte Mehrfachauswertung einschließlich K-02, K-03 und K-05.
- RE-AK-05: Erkennung fehlender und zusätzlicher Ausführungen.
- RE-AK-06: Keine künstliche Erhöhung der Pflichtprüfungsanzahl.
- RE-AK-07: Konsistente Ergebnisinterpretation durch Summary und Gate.
- RE-AK-08: Acht korrigierte Gate-Selbsttests.
- RE-AK-09: Erhalt der bisherigen Selbsttest-Prüfziele.
- RE-AK-10: Dokumentarische Richtigstellungen.
- RE-AK-11: Unverändertheit geschützter Dateien (Abschnitt 4).
- RE-AK-12: Vollständige Nachweise (einschließlich K-06) und unabhängige Nachprüfung.

## 7. Abhängigkeiten und Ausführungsreihenfolge (D-050)

| Schritt | Voraussetzung | Ausführung |
|---|---|---|
| AP-01 | Technische Arbeitsfreigabe Nilesh; K-01 bis K-06 festgelegt (erfüllt) | sequenziell, zuerst |
| AP-02 | AP-01; QS-03-Bericht und Nachweisarchiv (bereitgestellt) | sequenziell nach AP-01 |
| AP-06 | AP-01; QS-03-Bericht | nachweislich unabhängig von AP-02 bis AP-05: reine Dokumentation, eigene Datei, kein gemeinsames Schreibziel mit Werkzeugen oder Selbsttests |
| AP-03 | AP-02 (Nachweis K-04) | sequenziell nach AP-02 |
| AP-04 | AP-02 (Nachweis K-05) und AP-03 | sequenziell nach AP-03; bei negativem K-05-Nachweis Unterbrechung und Entscheidung |
| AP-05 | AP-02 | nach AP-02 inhaltlich unabhängig von AP-03/04, aber **sequenziell** ausgeführt, weil dieselbe Selbsttestdatei des Gates betroffen ist und die Fälle an die neue Ebenentrennung angepasst werden müssen |
| AP-07 | AP-03, AP-04, AP-05, AP-06 | sequenziell |
| AP-08 | AP-07 vollständig grün; kein paralleler Push | sequenziell; während maßgeblicher CI-Läufe keine Pushes |
| AP-09 | AP-08 | sequenziell |
| AP-10 | AP-09 | durch Work, Kim, Nilesh |

Die Erzeugung der synthetischen Runner-Berichte (K-06) erfolgt in eigenen Verzeichnissen mit eigenen Ausgabepfaden und ohne gemeinsame Schreibziele mit der Werkzeugentwicklung; sie gehört zu AP-02 (Nachweise) und AP-07 (Fixtures).

## 8. Freigabegrenzen

Nicht Bestandteil dieses Auftrags:

- Änderungen an der Spielanwendung.
- WO-004.
- R-01 und R-02.
- QS-INT-005 und QS-INT-006.
- Änderungen an fachlichen Anwendungstests oder Testmanifesten.
- Änderungen am Änderungsregister oder AB-001.
- Änderungen an Workflow-, Paket- oder Lockdateien.
- Änderungen an Repository-Einstellungen.
- Änderungen auf main.
- Merge oder Produktivsetzung.
- Arbeiten am Campus-Editor.

D-046 bleibt erhalten. Die bestehende Unterscheidung zwischen regulären Anwendungsfehlern und ungültigen Prüfberichten bleibt erhalten. Sämtliche bisherigen Schutzanforderungen bleiben bestehen.

Die historischen Prozessnachweislücken bleiben ausdrücklich dokumentiert.

Die technische Arbeitsfreigabe ist ausschließlich im Umfang dieses Auftrags durch D-055 erteilt. Keine Merge- oder Produktivfreigabe.
