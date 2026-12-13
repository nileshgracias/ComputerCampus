# Übergabebericht WO-003-INTEGRATION-QS-04 (D-054, D-055)

**Gezielte Nachbesserung der Prüfwerkzeuge: getrennte Validierungsebenen und Wiederholungsauswertung**

- **Freigaben:** fachlich D-054 (RE-01–08), fachliche und technische Arbeitsfreigabe D-055 (Auftrag `docs/work-orders/WO-003-INTEGRATION-QS-04.md` einschließlich K-01–K-06 und Ergänzung zu AP-07). D-058 (AP-R09–12) ist während der Bearbeitung auf main erschienen. Es bestätigt die Fortsetzung des laufenden Auftrags ohne Neustart.
- **Branch:** `integration/wo-002-wo-003`, Ausgangscommit `642ab1a59cf8544fdc1a479d8614897d69a7094c`
- **Prüfstand (technische Änderungen):** `05b775d793fa1b6d618667bc5255edec633709ef`. Er besteht aus zwei Commits:
  - `12836a13b28db7979d5e20bb5740af2dfd5823c8`: Werkzeuge, Selbsttests und Runner-Fixtures.
  - `05b775d`: Fixtures neu erzeugt, ohne L-04-Fehlalarm (Abschnitt 11).
- **Übergabecommit:** enthält nur diesen Bericht und die Nachweise; die Referenz steht in der Nachricht an Nilesh und Kim.
- **Bearbeitung:** Claude Code. Unabhängige Nachprüfung: Work. Fachliche Bewertung: Kim. Abnahme: ausschließlich Nilesh. D-046 bleibt erhalten.
- **Kennzeichnung:** [N] = durch Ausführung nachgewiesen, [Q] = aus Quelltext belegt, [B] = Bewertung/Einordnung.

## 1. Ergebnis in Kürze

1. **Befund von Work reproduziert und behoben [N].** Ein echter Playwright-Lauf mit `repeatEach = 2` wurde bisher von qa-summary abgelehnt (Exit 1), vom CI-Gate aber grün gewertet (Exit 0). Jetzt lehnen beide ihn im regulären Pflichtlauf ab (1/1), siehe Abschnitt 8, Fall RP-03.
2. **Drei Ebenen [N][Q].** Jeder Berichtsbefund trägt genau eine Ebene: `[Format]` (Typdefinitionen und Laufzeitregeln Playwright 1.63.0), `[Projektregel]` (ComputerCampus) oder `[Ausführung]` (Identifikation und Vollständigkeit der Ausführungen). Abgelehnte Berichte zählen die Befunde je Ebene aus.
3. **K-05 belastbar nachgewiesen [N][Q].** Playwright 1.63.0 vergibt jeder Ausführung eine Test-ID. Für Wiederholungen hängt Playwright „ (repeat:k)“ an den gehashten Ausdruck an. Daraus lässt sich der Wiederholungsindex jeder Ausführung aus dem Bericht selbst nachrechnen. An echten Runner-Berichten und allen 684 Ausführungen der beiden echten CI-Läufe aus QS-03 bestätigt. Keine Unterbrechung von AP-04 nötig.
4. **Auswertung nach AP-04 einschließlich K-01 bis K-03 [N].** Geplante Wiederholungen eines Testfalls werden zu einer Pflichtprüfung gebündelt. Fehlende, zusätzliche und doppelte Ausführungen sowie Flaky-Ergebnisse führen nie zu einem erfolgreichen Status.
5. **Stabilitätslauf nur ausdrücklich [N].** Aufruf mit `--stability-repeat-each=N` (N > 1, vorgegeben, nie aus dem Bericht). Ein Stabilitätslauf ohne Befund endet mit Exit 4 und zählt weder als regulärer Pflichtlauf noch als Freigabelauf.
6. **Selbsttests [N]:** 417 Fälle bestanden (212 Summary, 105 Gate, 86 Manifest, 14 A11y).
   - Alle 344 bisherigen Prüfziele sind erhalten: 313 unverändert, 19 nur umbenannt bzw. mit verschärfter Meldungsprüfung, 12 mit begründet geänderter Erwartung, Meldung oder Ausgangslage.
   - 73 Fälle sind neu.
7. **Regulärer Pflichtlauf [N].**
   - Die Neuauswertung der echten CI-Berichte aus QS-03 mit dem Prüfstand ergibt unverändert 232/274, 42 bekannte offene Pflichtprüfungen, Gesamtstatus rot und Gate grün.
   - Im CI-Lauf des Prüfstands (49174219164) sind Selbsttests, 80/80, 98/98, L 10/10, B-08 0/30, R-01/R-02 jeweils 0/6 und das grüne Gate wie erwartet. **F steht aber bei 221/222:** F-40 „Barrierefreiheit challenge:maus:drag“ in firefox meldete einen color-contrast-Verstoß an `.score-popup`. Gesamt 231/274.
   - Dieser Anwendungstest lief mit byte-identischer Anwendung und byte-identischen Tests im vorigen Lauf 49172901691 grün. Er ist von den QS-04-Änderungen unabhängig, siehe Abschnitt 11. **Die Erwartung F 222/222 aus AP-08 ist in diesem Lauf nicht erfüllt.** Ich lege das zur Bewertung vor.
8. **Abweichung im ersten CI-Lauf, behoben [N].** CI-Lauf 49172901691 (`12836a1`) ergab L 9/10. Die unveränderte Repository-Prüfung L-04 („keine Telefonnummern in Prüfwerkzeugen“) erkannte in der Gleitkomma-Dauer eines echten Runner-Berichts eine Ziffernfolge mit führender Null. Ich habe die Fixtures ohne Nachbearbeitung neu erzeugt; der Generator verwirft jetzt solche Läufe. L-04 ist unverändert. Nachweis in Abschnitt 11.

## 2. Abhängigkeiten und tatsächliche Ausführung (D-050)

| Schritt | Voraussetzung | Ausführung | Tatsächlich |
|---|---|---|---|
| AP-01 | D-055; K-01–K-06 festgelegt | sequenziell, zuerst | 22:10 UTC, Protokolle 01–06 |
| AP-02 | AP-01; QS-03-Bericht und Archiv | sequenziell | Protokolle 07–10; Ergebnis K-04/K-05 positiv |
| AP-03/AP-04 | AP-02 | sequenziell, gemeinsam in `report-lib.mjs` | Code im Prüfstand `12836a1` |
| AP-05 | AP-02 | nach AP-03/04, weil dieselbe Datei `selftest-ci-gate.mjs` betroffen ist | im Prüfstand |
| AP-06 | AP-01; QS-03-Bericht | unabhängig (eigene Datei, kein gemeinsames Schreibziel) | nach AP-05 geschrieben, im Übergabecommit |
| AP-07 | AP-03–AP-06 | sequenziell | Protokolle 11–20 (Klon `12836a1`), nach der Korrektur 21–32 (Klon `05b775d`) |
| AP-08 | AP-07 grün; kein paralleler Push | je Push genau ein Lauf; der nächste Push erst nach Abschluss des vorigen Laufs | Lauf 49172901691 (`12836a1`, L-04 rot) → Korrektur → Lauf 49174219164 (`05b775d`) (Abschnitt 11) |
| AP-09 | AP-08 | sequenziell | dieser Bericht |

Die synthetischen Runner-Berichte nach K-06 wurden in eigenen temporären Ausgabeverzeichnissen erzeugt. Sie hatten kein gemeinsames Schreibziel mit der Werkzeugentwicklung.

## 3. AP-01 – Prozessvorprüfung [N]

- Remote `nileshgracias/computercampus`, Branch `integration/wo-002-wo-003`, Branchkopf lokal und auf GitHub `642ab1a…` (= Ausgangscommit), Arbeitsverzeichnis sauber.
- Auftrag auf main (`ce5bbbb`) gegen meine finale Fassung abgeglichen. Er unterscheidet sich nur in Status, Freigabesatz und Ergänzung D-055 (Protokoll 03).
- Node v22.23.5 lokal (CI: Node 22). Installation mit `npm ci --ignore-scripts` nach Lockfile: `@playwright/test`, `playwright`, `playwright-core` jeweils 1.63.0, ohne Abweichung.
- Grundlage des Schutznachweises: Liste aller 124 Blobs außerhalb von `qa/tools/` am Ausgangscommit (`schutz-basis-642ab1a.txt`).
- Selbsttests am Ausgangscommit: 176 + 68 + 86 + 14 = 344 bestanden (Protokolle 06-*).
- QS-03-Bericht (`a9cbee17…d1b3`) und Nachweisarchiv (`35029cee…aa5f`, 268/268 Prüfsummen bestätigt) wurden unverändert verwendet und nicht ins Repository übernommen.
- Während der Bearbeitung kamen auf main D-056, D-057 (Campus-Editor) und D-058 (AP-R09–12) hinzu. D-058 bestätigt die Fortsetzung. Für diesen Auftrag ergab sich keine Änderung.

## 4. AP-02 – Bestandsaufnahme, Reproduktion, Nachweis K-04 und K-05

### 4.1 Reproduktion des Befunds von Work [N]

Ich habe echte Playwright-Berichte mit synthetischen Testfunktionen erzeugt (Abschnitt 4.4) und mit den Werkzeugen des Ausgangscommits ausgewertet (`WO-003-INTEGRATION-QS-04-repro.mjs`, Protokoll 08):

| Fall | qa-summary | ci-gate |
|---|---:|---:|
| RP-01 regulär, `repeatEach` 1, alle bestanden | 0 | 0 |
| RP-02 regulär, regulärer Anwendungsfehler | 1 | 0 |
| **RP-03 echter Lauf `repeatEach` 2 im regulären Pflichtlauf** | **1** („Doppeltes Ergebnis“) | **0 (grün)** |

Das Gate prüfte keine Wiederholungen. Damit war der Unterschied zur Summary bestätigt.

### 4.2 K-04: Typdefinition und Laufzeitregeln von Playwright 1.63.0 [Q][N]

Quellen (installierte Pakete, Protokoll 09 mit Zeilenauszügen):

- `types/testReporter.d.ts` (SHA-256 `0304f692…19e3`), Zeilen 267–282: `repeatEach: number` ohne Ganzzahl- oder Untergrenze.
- `lib/common/index.js` (`f4a6b14f…24a4`), Zeilen 1413–1418: `repeatEach must be a non-negative number`. Dort auch `retries` und `timeout` jeweils nichtnegativ, Protokoll 10.
- `lib/runner/index.js` (`7a2e4e11…2a5e`), Zeilen 2667–2678: Die Originalsuite wird immer aufgenommen, Kopien für `repeatEachIndex` 1 … < `repeatEach`.

Echte Runner-Läufe (`fixtures/runner/berichte`, Protokoll 13):

| `repeatEach` | Ausführungen je Test | Bericht |
|---|---:|---|
| 0 | 1 | erzeugt |
| 0,5 | 1 | erzeugt |
| 1 | 1 | erzeugt |
| 1,5 | 2 | erzeugt |
| 2 | 2 | erzeugt |
| 3 | 3 | erzeugt |
| −1 | – | **nicht erzeugt**, Exit 1: „config.projects[0].repeatEach must be a non-negative number“ |

Daraus folgt die Einordnung:

| Wert | Ebene |
|---|---|
| fehlend, Text, `null`, Boolean, Objekt, Liste | Format (Typdefinition) |
| negativ | Format (Laufzeitregel) |
| 0, gebrochene Werte | Projektregel |
| Ganzzahl ≠ erwarteter Wert | Projektregel |

Die CLI-Option `--repeat-each` wird mit `parseInt` gelesen und liefert nur Ganzzahlen (`lib/cli/testActions.js` Zeile 128). Die Workflow-Datei nutzt sie nicht.

### 4.3 K-05: Identifikation der Wiederholungen [Q][N]

- **Test-ID je Ausführung [Q].** Playwright bildet die Test-ID als `<fileId>-<sha1(Ausdruck)[0..20]>` (`lib/common/index.js`, Zeilen 2023–2033 und 2058–2066):
  - Normale Ausführung: Ausdruck = `[project=<Projekt-ID>]<Dateisuite-Titel>\x1e<describe-Titel …\x1e><Testtitel>`.
  - Wiederholung: zusätzlich ` (repeat:<Index>)`.
  - Der JSON-Reporter schreibt diese ID als `spec.id`.
- **Nachrechnung [N].** Der Wiederholungsindex jeder Ausführung lässt sich ausschließlich aus Angaben des Berichts nachrechnen (Projekt-ID, Titel der Dateisuite, describe-Titel, Testtitel). Pfade werden dafür nicht benötigt. Geprüft habe ich das an folgenden Berichten:
  - an allen synthetischen Runner-Berichten, darunter ein Test in einem `describe`-Block (F-03);
  - an allen 6 × 114 Ausführungen der echten CI-Läufe 49157983054 und 49159238520 (jeweils Index 0).
- **Zwei Berichtsformen derselben Version [N][Q]:**
  - **Form A** (Arbeitsverzeichnis ≠ rootDir, so läuft die CI: Arbeitsverzeichnis `qa/`, rootDir `qa/tests`): Jede Wiederholung ist eine eigene Spec mit eigener ID.
  - **Form B** (Arbeitsverzeichnis = rootDir): Der JSON-Reporter führt Specs gleichen Titels und gleicher Position in `spec.tests[]` zusammen (`lib/runner/index.js`, Zeilen 4141–4158; der Dateivergleich verwendet einen relativ aufgelösten Pfad). `spec.id` belegt dann nur Index 0, die weiteren Einträge folgen in aufsteigender Reihenfolge.
  - Beide Formen sind als echte Berichte erzeugt und werden gleich bewertet (Fälle RP-13, QS04-R12/R13).
- **Grenze [B].** In Form B ist der Index ab der zweiten Ausführung nur aus der Reihenfolge ableitbar, die der Playwright-Quelltext festlegt. Die CI erzeugt Form A, dort ist jeder Index aus der ID belegt.
- **Retries [Q][N].** Wiederholungsversuche stehen als `results[]` eines einzelnen Tests im Bericht und haben keine eigene ID. Deshalb zählen sie nie als geplante Wiederholung (K-02). Nachgewiesen mit `flaky-retry1`.

**Bewertung:** Eine belastbare Identifikation ist möglich. Die Abbruchbedingung von K-05 (AP-04 unterbrechen) ist deshalb nicht eingetreten.

### 4.4 K-06: synthetische Runner-Berichte

Alles liegt unter `qa/tools/fixtures/runner/`:

| Datei | Inhalt |
|---|---|
| `tests/synthetisch.spec.mjs` | 8 Testfunktionen (eine davon in einem `describe`-Block) ohne Browser und ohne Anwendung, Szenario über `SYN_SCENARIO` |
| `playwright.synthetic.config.mjs` | eigene Konfiguration; Ausgaben in ein temporäres Verzeichnis |
| `generate.mjs` | prüft die Paketversionen vor dem ersten Lauf und bricht bei Abweichung ab; protokolliert je Lauf Befehl, Umgebung, Exitcode, stdout und stderr (`<projekt>.run.json`) |
| `berichte/` | 12 Szenarien, 17 Berichte; `generate.log`; `SHA256SUMS` (38 Einträge; Datei-SHA-256 siehe Abschnitt 12) |

- Erzeugungsbefehl: `cd qa && node tools/fixtures/runner/generate.mjs`. Maßgeblich ist die Erzeugung aus Protokoll 24. Zwei Läufe wurden dort wegen eines L-04-Musters verworfen und neu erzeugt (siehe `generate.log`). Die Abschlusskontrolle über alle erzeugten Dateien und Quellen ergab keinen Treffer.
- Das Ausgabeverzeichnis heißt `berichte/` statt `reports/`, weil die geschützte `qa/.gitignore` `reports/` ausschließt.
- Die synthetischen Tests stehen nicht im fachlichen Manifest und laufen nicht in der CI-Testmatrix, denn deren `testDir` ist `qa/tests`.
- Es gab keine Workflow-, Paket- oder Lockdatei-Änderung.

### 4.5 Bestehende projektspezifische Einschränkungen (dokumentiert, nicht verändert)

Die folgenden Regeln gehen über Playwright hinaus. Sie wurden in QS-04 nicht gelockert oder verschärft, nur der Ebene `[Projektregel]` zugeordnet:

- `retries` = 0 und `results.length` ≤ 1 + `retries`
- `config.projects[].id` = `name` (schließt doppelte Projektnamen aus)
- `projectId` = `projectName`
- Annotationsinhalte `info` (Text) und `a11y-capture` (JSON zum Projekt)
- „Bericht enthält keine Testergebnisse“

Weiter unverändert und ebenfalls projektspezifisch, aber außerhalb von `report-lib`:

- in qa-summary: feste Browsermatrix, Dateiname `results-<projekt>.json`, ein Bericht je Projekt, `test.fail()` und flaky nicht bestanden
- im CI-Gate: Exitcode-Konsistenz, Laufmetadaten, Zeitfenster (B03), Prüfsumme

Weitere Konsistenzprüfungen bleiben `[Format]`, weil Playwright sie selbst garantiert: Status gegenüber Ergebnissen, Statistik, `spec.ok`, Skip-Annotation. Neu als Projektregel ist nur die Anforderung K-01 (erwarteter Wert von `repeatEach`).

## 5. AP-03 und AP-04 – Umsetzung

Geänderte Werkzeuge: `report-lib.mjs`, `qa-summary.mjs`, `ci-gate.mjs`. Gemeinsame Bibliothek, damit Summary und Gate dieselben Befunde erheben (RE-AK-07).

- **Ebenen (RE-01, RE-07).** Meldungen lauten `<Bericht>: [Format] …`, `[Projektregel] …` oder `[Ausführung] …`. Abgelehnte Berichte nennen die Anzahl je Ebene.
  - Summary: „Bericht abgelehnt (n Strukturfehler; Format a · Projektregel b · Ausführung c)“
  - Gate: „Bericht ungültig (n Befunde; …)“ und listet zusätzlich bis zu fünf Ausführungsbefunde einzeln.
  - Reguläre Anwendungsfehler sind weiterhin keine Berichtsbefunde. Gültige Berichte mit Testfehlern bleiben im Gate grün (Fälle RP-02, QS04-R02).
- **K-01.** `validateReport(…, { expectedRepeatEach })`: regulär 1. Ein Stabilitätslauf übernimmt den vorgegebenen Wert aus `--stability-repeat-each=N`.
  - Zulässig ist nur eine Ganzzahl > 1. Sonst Exit 2 (0, 1, 2.5, Text, leer, doppelte Angabe).
  - Jedes in `config.projects[]` aufgeführte Projekt muss den erwarteten Wert deklarieren.
  - Der Bericht kann die Erwartung nicht verändern.
- **AP-04.** Je Testfall (Projekt, Dateisuite, describe-Titel, Titel, Zeile:Spalte) werden die Ausführungen anhand ihres Wiederholungsindex gebündelt.

| Erwartet | Ergebnis | Bewertung (Meldung) | Nachweis |
|---|---|---|---|
| 1 | einmal bestanden | eine bestandene Pflichtprüfung | RP-01, QS04-R01 |
| 2 | zweimal bestanden | eine bestandene Pflichtprüfung (12 F-Zeilen, nicht 24) | RP-08, QS04-R08, R13 |
| 2 | bestanden + fehlgeschlagen | eine nicht bestandene Pflichtprüfung („ROT – failed (Wiederholung 1)“); Gate gültig | RP-09, QS04-R09 |
| 2 | nur einmal ausgeführt | „unvollständig – 1 von 2 geplanten Ausführungen vorhanden“ | RP-12, QS04-R12, R14, Gate-R11, R13 |
| 1 | zweimal ausgeführt | „unzulässiges Duplikat – 2 Ausführungen, erwartet 1“ | RP-03, QS04-R03, Gate-R03 |
| 2 | dreimal ausgeführt | „unzulässige zusätzliche Ausführung – 3 Ausführungen, erwartet 2“ | RP-11, QS04-R11, Gate-R10, R14 |
| n | flaky | „Flaky (nicht bestanden, K-02)“ und Projektregel `retries` | RP-07, QS04-S11, R07, Gate-R07 |
| 2 | Wiederholung übersprungen | „unvollständig – Wiederholung 1 übersprungen“, nicht bestanden (K-03) | RP-10, QS04-R10 |
| – | dieselbe Ausführung doppelt (gleicher Index) | „unzulässiges Duplikat – Wiederholungsindex 0 mehrfach ausgeführt“ | QS04-S13, Gate-E7 |
| – | ID passt zu keiner Ausführung | „[Ausführung] … nicht eindeutig identifizierbar“ | QS04-S12, Gate-E6 |
| – | verschiedene Testfälle mit gleichem Titel | Summary „Doppeltes Ergebnis“, Gate „Doppeltes Ergebnis: 2 verschiedene Testfälle …“ (neu im Gate) | QS04-R16, Gate-E8 |
| – | ähnliche Titel (F-02 / F-02a) | getrennte Pflichtprüfungen | QS04-R15, Gate-R15 |

- Fehlende, zusätzliche, doppelte oder nicht identifizierbare Ausführungen machen den Bericht ungültig. Damit sind Summary und Gate beide rot.
- Gemischte und übersprungene Wiederholungen sind Anwendungsergebnisse in einem gültigen Bericht. Die Summary ist rot, das Gate gültig. Das entspricht der bestehenden Trennung von regulären Anwendungsfehlern und Berichtsfehlern.
- **Exitcodes (neu nur 4):** Stabilitätslauf ohne Befund ergibt Summary 4 und Gate 4, Überschrift „Kein regulärer Pflichtlauf“. Der CI-Workflow ruft beide ohne die Option auf. Der reguläre Lauf ist daher unverändert.

## 6. AP-05 – Gate-Fälle 57–64 [N]

- **Ausgangslage:** Die Fälle 57–64 starten jetzt mit einem vollständig grünen Berichtssatz (alle drei Browser bestanden, Exitcode 0).
- **Positive Kontrolle:** Zuerst läuft je Fall die positive Kontrolle mit demselben Satz ohne Mutation. Sie muss Exit 0 liefern, sonst schlägt der Fall fehl.
- **Mutation:** Danach wird genau ein Pflichtfeld im firefox-Bericht entfernt, die Prüfsumme der Metadaten wird nachgezogen. Es wird ausschließlich dieser Berichtssatz neu erzeugt.
- **Erwartung:** Exit 1 mit „[Format] Projekt firefox: Pflichtfeld … fehlt“.
- **Titel:** „… fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot“.
- **Bisheriges Prüfziel:** Die Variante mit regulären Anwendungsfehlern in chromium/webkit bleibt als Fälle 69–76 zusätzlich erhalten, jetzt zutreffend beschriftet.

## 7. AP-06 – Richtigstellungen

Siehe `WO-003-INTEGRATION-QS-04-richtigstellungen.md`. Darin:

- RS-01: Herkunft der Ganzzahlregel ist QS-02 (`1531b00`), nicht D-047. Auch im Kopfkommentar von `report-lib.mjs` berichtigt.
- RS-02: D-052 war nicht doppelt vorhanden.
- RS-03: Die Aussage zur Vollständigkeit der Fixtures war zu weit gefasst.
- RS-04: Der Erstbeleg des Regressionslaufs fehlt und bleibt offen.
- RS-05: Umbenennung der Gruppe in „22 ungültige Typen und Werte“.

Die historischen Dokumente sind unverändert.

## 8. AP-07 – Lokale Qualitätssicherung

Maßgeblich sind die Läufe im frischen GitHub-Klon `/tmp/k05` am Prüfstand `05b775d` mit `npm ci` und vorhandenem `origin/main` (Protokolle 28–32). Die Läufe am Zwischenstand `12836a1` (Klon `/tmp/k04`, Protokolle 16–20) lieferten dieselben Fallnamen und Ergebnisse.

### 8.1 Selbsttests [N]

| Suite | Ausgang 642ab1a | Prüfstand 05b775d | davon neu |
|---|---:|---:|---:|
| Summary | 176 | 212 | 36 |
| CI-Gate | 68 | 105 | 37 |
| Manifest | 86 | 86 | 0 |
| A11y | 14 | 14 | 0 |
| **Gesamt** | **344** | **417** | **73** |

Die Einzelzuordnung steht in `WO-003-INTEGRATION-QS-04-selftest-zuordnung.md` (erzeugt mit `belege/mapping.mjs`): 313 unverändert, 19 umbenannt, 12 geändert, 73 neu, 0 entfernt, 0 nicht bestanden.

Begründete Erwartungsänderungen:

- **Summary 124–145 (Ergänzung D-055):** Gruppe „22 ungültige Typen und Werte“. Die Titel unterscheiden Formatfehler und Projektregelverstoß, die Meldungsprüfung umfasst jetzt die Ebene. Exit 1 bleibt.
- **Summary 130, 131, 133:** Erwartete Meldung nach K-04 neu eingeordnet. Text "1" und `null` ergeben „[Format] … keine Zahl“, −1 ergibt „[Format] … negativ“. Exit 1 bleibt.
- **Summary 146 (K-01):** `repeatEach` = 2 im regulären Pflichtlauf, Exit 0 → 1. Die positive Variante prüfen jetzt Stabilitätsfälle mit Exit 4.
- **Gate 57–64:** siehe Abschnitt 6.
- **Fixtures (ohne Erwartungsänderung):** Die Platzhalter-IDs (`id-F-01` …) sind durch echte Playwright-Test-IDs ersetzt (`playwrightTestId`). Ohne diese Anpassung würden alle positiven Fälle zu Recht als nicht identifizierbar abgelehnt.

Neue Fälle decken jeden Punkt der Liste in AP-07 ab:

| Punkt aus AP-07 | Fälle |
|---|---|
| fehlende oder ungültige Werte | S01–S04, S10, Gate-E1/E2 |
| formatgültig, aber projektregelwidrig | S05–S07, S09, Gate-E3–E5, R04–R06 |
| Ebenen getrennt gezählt | S08 |
| reguläre Einzelprüfungen | R01, R02 |
| Mehrfachausführungen | R08, R13 |
| gemischte Ergebnisse | R09 |
| fehlende Ausführungen | R12, R14, Gate-R11/R13, A6, S19 |
| zusätzliche Ausführungen | R11, Gate-R10/R14 |
| Duplikate | R03, S13, Gate-E7, R03 |
| ähnliche bzw. gleiche Titel | R15, R16, Gate-E8, R15 |
| flaky | S11, R07, Gate-R07 |
| Identifikation | S12, Gate-E6 |
| Aufruf mit `--stability-repeat-each` | S14–S18, Gate-A1–A5 |
| acht Gate-Fälle | 57–64 und 69–76 |
| fehlende Pflichtprüfung | R17 |

Davon verwenden 32 Fälle echte Runner-Berichte (Summary QS04-R01–R17, Gate QS04-R01–R15).

### 8.2 Reproduktion vorher/nachher und Konsistenz von Summary und Gate [N]

`node docs/handover/WO-003-INTEGRATION-QS-04-repro.mjs <ref> <qa-Verzeichnis>`. Belege: Protokolle 08 (vorher) und 30 (nachher, `05b775d`), `repro-vorher-642ab1a.json`, `repro-nachher-05b775d.json`. Zwischenstand `12836a1` in Protokoll 18 mit identischen Ergebnissen.

| Fall | vorher S/G | nachher S/G |
|---|---|---|
| RP-01 regulär `repeatEach` 1, alle bestanden | 0/0 | 0/0 |
| RP-02 regulärer Anwendungsfehler | 1/0 | 1/0 |
| **RP-03 echter Lauf `repeatEach` 2, regulär** | **1/0** | **1/1** |
| RP-04 `repeatEach` 1,5 (zwei Ausführungen) | 1/1 | 1/1 |
| RP-05 `repeatEach` 0 | 1/1 | 1/1 |
| RP-06 `repeatEach` 0,5 | 1/1 | 1/1 |
| RP-07 flaky, `retries` 1 | 1/1 | 1/1 |
| RP-08 Stabilitätslauf 2, alle bestanden | 2/1 (Option unbekannt) | 4/4 |
| RP-09 Stabilitätslauf 2, Wiederholung 1 fehlgeschlagen | 2/1 | 1/4 |
| RP-10 Stabilitätslauf 2, Wiederholung 1 übersprungen | 2/1 | 1/4 |
| RP-11 Stabilitätslauf 2, dreimal ausgeführt | 2/1 | 1/1 |
| RP-12 Stabilitätslauf 2, nur einmal ausgeführt | 2/1 | 1/1 |
| RP-13 Stabilitätslauf 2, Form B | 2/1 | 4/4 |
| RP-14 Stabilitätslauf 2, `repeatEach` 1,5 | 2/1 | 1/1 |

Konsistenzregel (RE-AK-07):

- Ist ein Bericht ungültig (Format, Projektregel, Ausführung), sind beide rot.
- Ist ein Bericht gültig, bewertet das Gate ihn als gültig, und die Summary bewertet die Anwendungsergebnisse.
- Nachher gibt es keinen Fall mehr, in dem das Gate einen von der Summary als ungültig abgelehnten Bericht grün wertet.

### 8.3 Neuauswertung der echten CI-Berichte aus QS-03 [N]

Protokoll 31 (`05b775d`; ebenso Protokoll 19 für `12836a1`), Läufe 49157983054 und 49159238520:

| Prüfung | Ergebnis |
|---|---|
| qa-summary | Exit 1 |
| F | 222/222 |
| L | 10/10 |
| B-08 | 0/30 |
| R | 0/12 (R-01 0/6, R-02 0/6) |
| rote Pflichtzeilen | 42 |
| ci-gate | Exit 0, je Browser „gültig, Exitcode 1: regulärer Testfehler (14 unerwartet)“ |

Das Ergebnis ist unverändert gegenüber QS-03.

### 8.4 Historische Reproduktionsskripte (unverändert, Protokolle 20-* und 32-*)

- `WO-003-INTEGRATION-QS-03-repro.mjs`:
  - Am Ausgangsstand: 41/41.
  - Am Prüfstand: 34/41. Nicht erfüllt sind die Positivfälle K-00 und T-27–T-32.
- `WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs`, Teil B03:
  - Am Prüfstand werden der Kontrollbericht und der Grenzwert +2000 ms abgelehnt.
  - Die Negativfälle (Reproduktion 60 min, +2001 ms) bleiben rot.
- **Ursache [B]:** Die historischen Fixtures tragen Platzhalter-IDs (`id`, `id-F-01`) und werden nach K-05 als „[Ausführung] nicht eindeutig identifizierbar“ abgelehnt. T-27 (`repeatEach` 2 regulär) ist zusätzlich nach K-01 jetzt ein Projektregelverstoß.
- **Bewertung [B]:** Das ist keine Abschwächung. Kein zuvor abgelehnter Fall wird angenommen.
- **Gleichwertige Positivnachweise mit Playwright-konformen IDs:**
  - Summary 1 und 147–152 (gültige Varianten, Kontrolle)
  - Gate 38, 40 und 42 (B03-Kontrolle und Grenzwerte ±2000 ms)
  - Gate 65 und 57–64 (positive Kontrollen)
- Die historischen Skripte bleiben als Belege unverändert.

### 8.5 Weitere lokale Prüfungen [N]

- **Geheimnisprüfung:** `npm run secrets` ohne Befund.
- **Repository-Prüfungen lokal:** `tests/06-repo.spec.mjs` (Projekt chromium), Protokolle 22/23 vor und 25 nach der Korrektur: vorher 9/10 (L-04), nachher 10/10.
- **Manifest:** `check-manifest` Exit 0.
- **Geschützte Dateien:**
  - Alle 124 Blobs außerhalb von `qa/tools/` sind am Prüfstand identisch zum Ausgangscommit (Protokolle 15 und 26). Das umfasst Anwendungsdateien, fachliche Tests, Manifest, Änderungsregister (`qa/manifest-changes.json`) mit AB-001, `a11y-baseline.json`, Workflow, `package.json`, `package-lock.json`, `.gitignore`, Playwright-Konfiguration und alle historischen Übergabeberichte und Belege.
  - Von den bisherigen Dateien in `qa/tools/` wurden nur `report-lib.mjs`, `qa-summary.mjs`, `ci-gate.mjs`, `selftest-summary.mjs` und `selftest-ci-gate.mjs` geändert. Neu ist `qa/tools/fixtures/runner/`.

## 9. RE-01 bis RE-08

| Nr | Bewertung | Nachweis |
|---|---|---|
| RE-01 Format- und Projektvalidierung unterscheiden | erfüllt | Ebenen-Tags, S01–S08, Gate-E1–E5 |
| RE-02 positive Ganzzahl für verbindliche Läufe | erfüllt | 0, 0,5, 1,5 → [Projektregel]; R04–R06 |
| RE-03 Standardwert 1 | erfüllt | regulärer Modus erwartet 1; Fall 146, E5, R03 |
| RE-04 höhere Werte für Stabilitätsläufe | erfüllt, nur ausdrücklich (K-01) | R08, R13, Gate-R08, R12; A1–A5, S14–S18 |
| RE-05 keine Verschleierung fehlender Pflichtprüfungen | erfüllt | R12, R14, R17, S19, Gate-R11, R13 |
| RE-06 keine künstliche Erhöhung | erfüllt | R08/R13: 12 statt 24 F-Zeilen |
| RE-07 unterscheidbare Meldungen | erfüllt | Ebenen-Tags und Zählung je Ebene; S08 |
| RE-08 alle Prüfkriterien und Schutzmechanismen erhalten | erfüllt, mit Hinweis 8.4 | 344 Ziele erhalten; B01/B03-Selbsttests unverändert grün; Schutz-Blobs identisch |

## 10. RE-AK-01 bis RE-AK-12

| Kriterium | Bewertung | Begründung |
|---|---|---|
| RE-AK-01 getrennte Validierungsebenen | erfüllt | Abschnitt 5 |
| RE-AK-02 Playwright-Formatvalidierung | erfüllt | K-04 an Quellen und Runner belegt (4.2) |
| RE-AK-03 ComputerCampus-Regeln | erfüllt | K-01; bestehende Projektregeln unverändert (4.5) |
| RE-AK-04 Mehrfachauswertung | erfüllt | K-02, K-03, K-05; Tabelle in Abschnitt 5 |
| RE-AK-05 fehlende und zusätzliche Ausführungen | erfüllt | R11, R12, R14, Gate-R10, R11, R13, R14 |
| RE-AK-06 keine künstliche Erhöhung | erfüllt | R08, R13 |
| RE-AK-07 Summary und Gate konsistent | erfüllt | 8.2; Gate prüft jetzt Wiederholungen und gleiche Titel |
| RE-AK-08 acht Gate-Selbsttests | erfüllt | Abschnitt 6 |
| RE-AK-09 bisherige Prüfziele erhalten | erfüllt | 344/344 zugeordnet, 0 entfernt; Änderungen einzeln begründet |
| RE-AK-10 Richtigstellungen | erfüllt | RS-01–RS-05 |
| RE-AK-11 geschützte Dateien | erfüllt | 8.5 |
| RE-AK-12 Nachweise und unabhängige Nachprüfung | Nachweise vollständig bis auf die in 13 genannten Lücken; CI-Abweichung F-40 (Abschnitt 11) zur Bewertung; Nachprüfung durch Work offen | Abschnitte 11–14 |

## 11. AP-08 – CI-Lauf des Prüfstands

Gefilterter Auszug: `belege/ci-auszug.txt`. Workflow unverändert. Vor jedem Push war der vorherige Lauf abgeschlossen. Abgebrochene Läufe gab es nicht.

| | Lauf 49172901691 | Lauf 49174219164 (maßgeblich) |
|---|---|---|
| Commit | `12836a1` | `05b775d` |
| Selbsttests (Job) | 212/105/86/14 bestanden (151267610980) | 212/105/86/14 bestanden (151271858427) |
| Manifest | formal gültig, 80/80, 98/98 | formal gültig, 80/80, 98/98 |
| Browser-Jobs chromium/firefox/webkit | 151267610991 / 151267610916 / 151267611127, je Exitcode 1, Job erfolgreich | 151271858165 / 151271858460 / 151271858483, je Exitcode 1, Job erfolgreich |
| F | 222/222 | **221/222** (F-40 firefox challenge:maus:drag) |
| L | **9/10** (L-04, Fixture) | 10/10 |
| B-08 | 0/30 | 0/30 |
| R-01 | 0/6 | 0/6 |
| R-02 | 0/6 | 0/6 |
| Pflicht gesamt | 231/274 | 231/274 |
| Informativ | 48 | 48 |
| qa-summary / ci-gate | 1 / 0 | 1 / 0 |
| Gesamtstatus-Job | 151270511948, rot | 151274747324, rot |
| Artefakte (ID, SHA-256-Digest) | Manifest 16700009899 (`949f8ac8…`); chromium 16701320631 (`e1a2b232…`); firefox 16700829006 (`08589e9c…`); webkit 16700353737 (`e5d8c8f9…`); Vorschau 16701145979 | Manifest 16701371904 (`1222038f…`); chromium 16700559491 (`91972281…`); firefox 16701119923 (`fa88fec1…`); webkit 16701094104 (`5cb4066b…`); Vorschau 16701481096 |

**Lauf 49172901691, L-04.** Die Ursache lag in meinen Fixtures. Die Repository-Prüfung L-04 erkennt in einer echten Gleitkomma-Dauer eines Runner-Berichts eine Ziffernfolge mit führender Null als Telefonnummer.

- Korrektur in `05b775d`: neue Erzeugung ohne Nachbearbeitung der Berichte. Der Generator verwirft Läufe mit L-04-Muster und kontrolliert abschließend alle Dateien.
- L-04 selbst ist unverändert. Lokal vorher 9/10, nachher 10/10 (Protokolle 22/23, 25). Im CI-Lauf 49174219164 10/10.

**Lauf 49174219164, F-40 firefox challenge:maus:drag.**

- **Meldung [N]:** „Neue serious/critical-Verstöße in firefox/challenge:maus:drag: color-contrast|serious|.score-popup“.
- **Bewertung [B]:** Ein zeitabhängiger Anwendungs- bzw. Testbefund, nicht durch QS-04 verursacht. Gründe:
  1. Anwendungsdateien, fachliche Tests, Altbestand AB-001 und Playwright-Konfiguration sind blobgleich zum Ausgangscommit (Protokolle 15, 26).
  2. Derselbe Test war im Lauf 49172901691 mit identischer Anwendung und identischen Tests grün.
  3. Die QS-04-Änderungen betreffen nur die Auswertung von Berichten, nicht die Testausführung.
  4. `.score-popup` ist ein kurzzeitig eingeblendetes Element. Die Barrierefreiheitsprüfung kann es je nach Zeitpunkt erfassen oder nicht.
- **Auswertung korrekt [N]:** qa-summary führt den Fall als rote Pflichtprüfung, das Gate wertet den gültigen Bericht als regulären Testfehler (grün).
- **Nicht durchgeführt:** Ich habe weder Anwendung noch Tests oder Altbestand geändert und den Lauf nicht manuell wiederholt. Ob der Befund als instabil einzustufen ist (Bezug D-029/AB-001, außerhalb dieses Auftrags), ist fachlich zu entscheiden.
- **Übergabecommit:** Er löst einen weiteren CI-Lauf mit unveränderten Werkzeugen aus. Dessen Ergebnis melde ich gesondert.

## 12. Geänderte und neue Dateien

**Prüfstand `05b775d` (Commits `12836a1` und `05b775d`):**

| Datei | Änderung |
|---|---|
| `qa/tools/report-lib.mjs` | Ebenen, K-01/K-04/K-05, Bündelung, `groupStatus`, `playwrightTestId` |
| `qa/tools/qa-summary.mjs` | Option `--stability-repeat-each`, Exit 4, Bündelung, Flaky-Kennzeichnung, Zählung je Ebene |
| `qa/tools/ci-gate.mjs` | Optionen (Stabilitätslauf, unbekannte Option → Exit 2), gemeinsame Validierung, Ausführungs- und Titelduplikate, Exit 4 |
| `qa/tools/selftest-summary.mjs`, `qa/tools/selftest-ci-gate.mjs` | echte Test-IDs, Umbenennungen, AP-05, neue Fälle |
| `qa/tools/fixtures/runner/**` | neu, Abschnitt 4.4; in `05b775d` Generator um L-04-Kontrolle ergänzt und Berichte neu erzeugt |

SHA-256 am Prüfstand `05b775d`:

| Datei | SHA-256 |
|---|---|
| `report-lib.mjs` | `b5e467d7…65fe` |
| `qa-summary.mjs` | `92125490…2903` |
| `ci-gate.mjs` | `8a643238…5787` |
| `selftest-summary.mjs` | `24e2fcb3…6011` |
| `selftest-ci-gate.mjs` | `92c35589…33e4` |
| `generate.mjs` | `14093531…9c93` |
| `playwright.synthetic.config.mjs` | `a8ef0187…20c0` |
| `synthetisch.spec.mjs` | `2a7eea98…12b1` |
| `berichte/SHA256SUMS` | `4d98e91a…2158` |

Die vollständigen Werte stehen in `belege/SHA256SUMS`.

**Übergabecommit (nur Dokumentation und Belege):**

- dieser Bericht
- `WO-003-INTEGRATION-QS-04-richtigstellungen.md`
- `WO-003-INTEGRATION-QS-04-selftest-zuordnung.md`
- `WO-003-INTEGRATION-QS-04-repro.mjs`
- `WO-003-INTEGRATION-QS-04-belege/` (Protokolle 01–20 mit `.exit`, Hinweisdateien, `mapping.mjs`, `run.sh`, `ci-berichte.sh`, Repro-JSON, Schutzbasis, CI-Auszug, `SHA256SUMS`)

## 13. Fehler, Wiederholungen, nicht ausgeführte Prüfungen, Risiken

- **Überschriebene Erstprotokolle (eigener Fehler).** Zwei fehlgeschlagene Erstläufe wurden von Wiederholungen unter derselben Protokoll-ID überschrieben. Es gibt dazu nur Hinweisdateien, keine Originalprotokolle. Das Protokollskript überschreibt seitdem nicht mehr; im Beleg liegt die neue Fassung `run.sh`.
  - `08-repro-vorher`: Fehler im Reproduktionsskript, Werkzeuge wurden mangels `--full-tree` nicht kopiert.
  - `17-nachher-selftest-manifest`: `origin/main` fehlte im frischen Klon, Ergebnis 78/86, Fälle 46, 47, 54, 56, 61, 62, 64, 81.
- **Abweichung AP-08 (eigener Fehler, behoben).** Im ersten CI-Lauf 49172901691 war L-04 rot (L 9/10), ausgelöst durch die Runner-Fixtures (Abschnitt 11). Lokal hatte ich die Repository-Prüfungen vor dem ersten Push nicht ausgeführt. Bei der Korrektur meldete der lokale Lauf 23 zunächst noch zwei Treffer in `generate.log` und einen im Kommentar von `generate.mjs`, weil dort Beispielwerte standen. Diese Werte werden jetzt nicht mehr protokolliert. Lauf 25 ergab 10/10.
- **Ersetzte Erzeugungsläufe.** Die Runner-Berichte wurden fünfmal erzeugt. Maßgeblich ist 24. Überholt sind:
  - 07: noch mit Verzeichnis `reports/`
  - 11: vor Ergänzung des describe-Tests F-03
  - 13: Stand `12836a1`, L-04-Treffer
  - 21: Treffer mit Wert im Protokoll Ein erster Probelauf schrieb `.tmp-output/.last-run.json` in das Fixture-Verzeichnis. Die Datei wurde vor dem Commit entfernt und ist nicht Teil des Prüfstands.
- **Entwicklungsläufe.** Direkte Selbsttest- und Repro-Aufrufe gegen den Arbeitsbaum sind nicht als Originalprotokolle archiviert. Maßgeblich sind die Läufe gegen `12836a1`.
- **Nicht ausgeführt:**
  - keine lokalen Browserläufe der Anwendung (nur über die CI)
  - keine Anwendung des Stabilitätsmodus in der CI, weil die Workflow-Datei geschützt ist
  - keine Ausführung auf Windows oder macOS
  - historische Skripte `b01.mjs`, `b02.mjs`, `b02b.mjs` aus dem Reproduktionsbericht vom 12.12. nicht erneut ausgeführt; B01/B03 sind über die unveränderten Selbsttests abgedeckt
- **Risiken [B]:**
  1. Die Identifikation hängt am ID-Schema von Playwright 1.63.0. Bei einem Versionswechsel sind die Runner-Fixtures neu zu erzeugen. Die Selbsttests mit echten Berichten schlagen dann sichtbar fehl, nicht still.
  2. In Form B ist der Index ab der zweiten Ausführung nur aus der Reihenfolge belegt (4.3).
  3. Die Suche nach dem Wiederholungsindex ist auf `max(erwartet, deklariert) + 2`, höchstens 1000, begrenzt. Höhere Indizes gelten als nicht identifizierbar, also als ungültig.
  4. Die Fixtures enthalten lokale absolute Pfade der Erzeugungsumgebung (`/home/claude/...`). Das sind keine Geheimnisse und keine personenbezogenen Daten.
  5. Die historischen Reproduktionsskripte sind für Positivfälle nur noch eingeschränkt aussagekräftig (8.4).
- **Abweichung AP-08 (nicht durch QS-04 verursacht).** F-40 firefox challenge:maus:drag war im maßgeblichen CI-Lauf rot, daher F 221/222 statt 222/222 (Abschnitt 11). Die Entscheidung liegt bei Kim und Nilesh.
- **Offen:** unabhängige Nachprüfung durch Work, fachliche Bewertung durch Kim, Abnahme durch Nilesh. Kein Merge, keine Produktivsetzung. D-046 bleibt erhalten.

## 14. Tatsächlich ausgeführte Befehle (Auszug)

Vollständig in `belege/protokolle/*.log`; jedes Protokoll enthält Befehl, Arbeitsverzeichnis, Zeit und Exitcode.

```
git fetch origin; git ls-remote origin refs/heads/integration/wo-002-wo-003            (01, 02)
cd qa && rm -rf node_modules && npm ci --ignore-scripts --no-audit --no-fund; npm ls … (03)
node tools/selftest-{summary,ci-gate,manifest,a11y}.mjs                                (06 am Ausgang)
node tools/fixtures/runner/generate.mjs                                                (07, 11, 13, 21, 24 – maßgeblich 24)
npx playwright test tests/06-repo.spec.mjs --project=chromium                           (22, 23, 25 – lokale L-Prüfungen)
node WO-003-INTEGRATION-QS-04-repro.mjs 642ab1a… qa                                     (08)
git commit …; git -c push.negotiate=true push origin integration/wo-002-wo-003          (14, 15)
git clone …; git checkout 12836a1… bzw. 05b775d…; npm ci …                            (16, 28)
node tools/selftest-*.mjs                                                               (17, 29 – frische Klone)
node WO-003-INTEGRATION-QS-04-repro.mjs <ref> <klon>/qa                                 (18, 30)
bash ci-berichte.sh                                                                     (12, 19, 31)
node docs/handover/WO-003-INTEGRATION-QS-0{3-repro,2-repro-ergaenzung}.mjs <klon>       (20, 32)
git commit …; git push …                                                                (26, 27 – Korrektur)
```
