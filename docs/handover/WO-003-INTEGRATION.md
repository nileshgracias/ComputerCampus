# Übergabebericht – Integration WO-002 / WO-003 (D-039, Arbeitsfreigabe D-040)

| Feld | Wert |
|---|---|
| Arbeitsauftrag | `docs/work-orders/WO-003-INTEGRATION.md`, D-039, D-040 |
| Bearbeitung / QS | Claude Code / Kim (unabhängige Prüfung ausstehend) |
| Ausgangscommit `main` | `a230e79ad8d6ad92a15d00afd78ba2ffded12ef5` (D-040) |
| Integrierter Stand WO-002 | `work/wo-002` @ `706a600` (dokumentarisch abgenommen, D-027) |
| Integrierter Stand WO-003 | `work/wo-003` @ `4538503` (Teilabnahme D-039) |
| Integrationsbranch | `integration/wo-002-wo-003` |
| Code-Endstand (geprüft) | `69d6a60` – abschließender CI-Lauf **48934820775** |
| Ergebniscommit | Commit dieses Berichts (nur Dokumentation; zugehöriger CI-Lauf wird in der Übergabemeldung genannt) |
| Anwendungsdateien | **unverändert** (Blob-Nachweis Abschnitt 3) |
| Merge nach `main` / Produktivsetzung | **nein** |

Kennzeichnung: **[T]** ausgeführt · **[C]** Datei-/Historienprüfung · **[A]** Annahme · **[E]** Empfehlung. Synthetische Testdaten (D-008).

## 1. Ergebnis in Kürze

| Kategorie | Ergebnis (abschließender CI-Lauf 48934820775, Commit `69d6a60`) |
|---|---|
| **Prüfwerkzeuge** | ✅ Selbsttests 132/132 (Auswertung 74, Manifest 27, CI-Gate 20, Barrierefreiheit 11); Manifestprüfung formal gültig; CI-Gate grün (alle Jobs erfolgreich, Berichte echt) |
| **Bestandene Anwendungstests** | ✅ F 222/222 (58 bisherige + 16 neue F-40, je × 3 Browser) · L 10/10 (Lizenz-/Repository-Prüfungen nach WO-002) · I 48/48 |
| **Reproduzierte Anwendungsfehler / nicht erfüllte Anforderungen** | ❌ B-08 30 (10 je Browser) · R-01 6 · **R-02 6 (neu, D-029 Doppelklick)** |
| **Gesamtstatus** | ❌ **NICHT BESTANDEN** – ausschließlich wegen der genannten Anwendungsbefunde. Korrekt und beabsichtigt. |
| **Nicht ausgeführt** | keine Pflichtprüfung; Grenzen siehe Abschnitt 13 |

## 2. Integration und Konflikte [T]

| Schritt | Commit | Ergebnis |
|---|---|---|
| Integrationsbranch auf `main` `a230e79` | – | angelegt |
| Merge WO-003 (`4538503`) | `6d3db2f` | konfliktfrei |
| Merge WO-002 (`706a600`) | `7b5d3b3` | konfliktfrei |
| QS-WO003-003 bis -006, R-02, F-40 (Zwischenstand) | `4f4977e` | |
| Befundprotokoll Barrierefreiheit, Vorschlagsübersicht | `d459342` | |
| Korrektur Gesamtstatus-Schritt (`set +e`) | `2895359` | Befund aus CI-Lauf 48931892613 |
| Barrierefreiheits-Altbestand + Prüfsumme | `69d6a60` | Code-Endstand |

**Integrationskonflikte: keine.** Beide Arbeitsstände zweigten von `c1a65c2` ab und änderten keine der Dateien, die `main` seitdem geändert hat (`DECISION_LOG`, `PROJECT_STATUS`, `REQUIREMENTS`, Arbeitsaufträge, Reviews). Alle Projektdokumente und Entscheidungen auf `main` (einschließlich D-033 bis D-040, D-038) sind unverändert erhalten. Gegenüber `main` geändert sind nur `ATTRIBUTION.md` (WO-002) und `docs/proposals/README.md` (Tabellen für P-CL-010 aus WO-002 und P-CL-011/012 ergänzt, bestehender Text unverändert).

**Abweichung im Ablauf (offen dokumentiert):** Der erste Befehl zum Anlegen des Arbeitsverzeichnisses scheiterte an einem falschen Referenznamen. Die beiden Merges liefen deshalb zunächst im lokalen `main` des Arbeitsrechners. Das wurde sofort bemerkt: Branch `integration/wo-002-wo-003` auf genau diese Merge-Commits gesetzt, lokales `main` auf `origin/main` (`a230e79`) zurückgesetzt. **Nichts davon wurde nach `main` gepusht.** Die Merge-Commits sind inhaltlich identisch mit einer Durchführung im vorgesehenen Arbeitsverzeichnis.

## 3. Nachweis unveränderter Anwendungsdateien [T]

Git-Blob-Hashes (erste 12 Zeichen) der acht Anwendungsdateien:

| Datei | `dec3fba` (Ausgang WO-001) | `a230e79` (main) | `706a600` | `4538503` | `69d6a60` | gleich |
|---|---|---|---|---|---|---|
| `index.html` | 311a4e4f4606 | 311a4e4f4606 | 311a4e4f4606 | 311a4e4f4606 | 311a4e4f4606 | ja |
| `js/app.js` | 528f94ce6fbd | 528f94ce6fbd | 528f94ce6fbd | 528f94ce6fbd | 528f94ce6fbd | ja |
| `css/style.css` | 0e507b76748e | 0e507b76748e | 0e507b76748e | 0e507b76748e | 0e507b76748e | ja |
| `games/index.html` | 498dbe532c0e | 498dbe532c0e | 498dbe532c0e | 498dbe532c0e | 498dbe532c0e | ja |
| `games/maus/index.html` | aa717a7736a5 | aa717a7736a5 | aa717a7736a5 | aa717a7736a5 | aa717a7736a5 | ja |
| `games/touchpad/index.html` | c414727d42b6 | c414727d42b6 | c414727d42b6 | c414727d42b6 | c414727d42b6 | ja |
| `games/tastatur/index.html` | f179d59fef12 | f179d59fef12 | f179d59fef12 | f179d59fef12 | f179d59fef12 | ja |
| `games/tipp-rennen/index.html` | 206c3102898e | 206c3102898e | 206c3102898e | 206c3102898e | 206c3102898e | ja |

Reproduzierbar mit: `git rev-parse <commit>:<datei>`. Zusätzlich gilt `git diff a230e79 69d6a60 -- '*.html' '*.css' 'js/'` ohne Änderungen an Anwendungsdateien. Neu hinzugekommene `games/*/LICENSE` und `games/*/NOTICE.md` (WO-002) sind keine Anwendungsdateien und werden von der Website nicht geladen.

## 4. Geänderte Dateien gegenüber `main` `a230e79` (Stand `69d6a60`) [T]

| Status | Datei |
|---|---|
| neu | `.github/workflows/qa.yml` |
| geändert | `ATTRIBUTION.md` |
| neu | `docs/handover/WO-002-verify-result.txt` |
| neu | `docs/handover/WO-002-verify.sh` |
| neu | `docs/handover/WO-002.md` |
| neu | `docs/handover/WO-003-ci-run-48928190158-summary.md` |
| neu | `docs/handover/WO-003-ci-run2-summary.md` |
| neu | `docs/handover/WO-003-nachpruefung-repro-result.md` |
| neu | `docs/handover/WO-003-nachpruefung-repro.mjs` |
| neu | `docs/handover/WO-003.md` |
| neu | `docs/proposals/P-CL-010-namensnennung-in-spieloberflaechen.md` |
| neu | `docs/proposals/P-CL-011-testschnittstelle.md` |
| neu | `docs/proposals/P-CL-012-ci-haertung.md` |
| geändert | `docs/proposals/README.md` |
| neu | `games/maus/LICENSE` |
| neu | `games/maus/NOTICE.md` |
| neu | `games/tastatur/LICENSE` |
| neu | `games/tastatur/NOTICE.md` |
| neu | `games/tipp-rennen/LICENSE` |
| neu | `games/tipp-rennen/NOTICE.md` |
| neu | `games/touchpad/LICENSE` |
| neu | `games/touchpad/NOTICE.md` |
| neu | `qa/.gitignore` |
| neu | `qa/.secretlintrc.json` |
| neu | `qa/README.md` |
| neu | `qa/a11y-baseline.json` |
| neu | `qa/legacy/WO-001-browsertests.py` |
| neu | `qa/manifest-changes.json` |
| neu | `qa/package-lock.json` |
| neu | `qa/package.json` |
| neu | `qa/playwright.config.mjs` |
| neu | `qa/qa-manifest.json` |
| neu | `qa/tests/01-pages.spec.mjs` |
| neu | `qa/tests/02-unlock.spec.mjs` |
| neu | `qa/tests/03-mouse-challenge.spec.mjs` |
| neu | `qa/tests/04-keyboard-games.spec.mjs` |
| neu | `qa/tests/05-info.spec.mjs` |
| neu | `qa/tests/06-repo.spec.mjs` |
| neu | `qa/tests/07-a11y-regression.spec.mjs` |
| neu | `qa/tests/helpers.mjs` |
| neu | `qa/tools/a11y-lib.mjs` |
| neu | `qa/tools/build-a11y-baseline.mjs` |
| neu | `qa/tools/check-manifest.mjs` |
| neu | `qa/tools/ci-gate.mjs` |
| neu | `qa/tools/make-manifest.mjs` |
| neu | `qa/tools/manifest-lib.mjs` |
| neu | `qa/tools/print-a11y-captures.mjs` |
| neu | `qa/tools/qa-summary.mjs` |
| neu | `qa/tools/report-lib.mjs` |
| neu | `qa/tools/run-local.mjs` |
| neu | `qa/tools/selftest-a11y.mjs` |
| neu | `qa/tools/selftest-ci-gate.mjs` |
| neu | `qa/tools/selftest-manifest.mjs` |
| neu | `qa/tools/selftest-summary.mjs` |
| neu | `qa/tools/static-server.mjs` |

Hinzu kommt dieser Bericht (`docs/handover/WO-003-INTEGRATION.md`) mit drei CI-Auszügen (`…-ci-run-48934820775-summary.md`, `…-selbsttests.md`, `…-ci-run-48935704940-negativnachweis.md`).

## 5. QS-WO003-003 – Verbindliche Manifestreferenz

**Umsetzung** (`qa/tools/manifest-lib.mjs`, `qa/tools/check-manifest.mjs`):
- `BINDING_MANIFEST_REF = 0d288bf13346e39e41b8c8e2efce62c54100c4ed` ist fest im Code. Das aktuelle Manifest wird **bei jedem Lauf** damit verglichen, zusätzlich zu PR-Basis, vorherigem Push und Verzweigungspunkt von `main`.
- Referenz fehlt (flacher Klon, ungültig) oder ist nicht lesbar bzw. ungültig → **Exit 2**, kein Freigabelauf.
- Jede Abweichung gegenüber der Referenz (entfernt, ergänzt, umgestuft, Geltungsbereich) muss im Änderungsregister `qa/manifest-changes.json` **genau einmal** dokumentiert sein. Fehlende, mehrfache oder gegenstandslose Einträge sind Verstöße.
- Weil immer gegen `0d288bf` verglichen wird, lässt sich eine Abschwächung **nicht durch mehrere aufeinanderfolgende Pushes legitimieren**.

**Nachweise [T]** (Selbsttest Manifest, Teil B, echtes Werkzeug in einer lokalen Kopie dieses Repositorys):

| Fall | Ergebnis |
|---|---|
| Arbeitsstand gegenüber Referenz | gültig, 80 von 80 Pflichtprüfungen der Referenz unverändert vorhanden |
| Push 1 entfernt Pflichtprüfung F-13 maus | Exit 1, „Entfernung gegenüber Referenz 0d288bf nicht im Änderungsregister dokumentiert“ |
| Push 2 (unverfänglich), Vergleich mit Push 1 | Vergleich mit Push 1 allein: 0 Abschwächungen (frühere Lücke reproduziert); **verbindliche Referenz: weiterhin Exit 1** |
| Flacher Klon ohne `0d288bf` | Exit 2, „Verbindliche Manifestreferenz … nicht verfügbar“ |

**Grenzen:**
- Wer `manifest-lib.mjs` (Referenz-SHA, Regeln) und das Manifest gemeinsam ändert, kann den Schutz aushebeln. Das ist nur im Review sichtbar. Ohne Branch-Schutz (D-028, gesondert) erzwingt der rote Status keinen Merge-Stopp.
- Der Schutz bezieht sich auf das Manifest. Wird ein Test inhaltlich ausgehöhlt (gleicher Titel, schwächere Prüfung), erkennt das nur der Code-Review.
- Die CI braucht die vollständige Historie (`fetch-depth: 0`). Lokal genügt ein normaler Klon, ein flacher Klon führt zu Exit 2.

## 6. QS-WO003-004 – Inhaltliche Freigabeprüfung

**Umsetzung:** Jeder Registereintrag enthält `id`, `type`, **`before`/`after` (bisheriger/neuer Zustand)**, `decision`, einen **wörtlichen Auszug (`decisionExcerpt`) aus genau dieser Entscheidung**, `authorization` (Arbeitsfreigabe), `rationale` und `review` (`offen`/`bestätigt`/`abgelehnt`, `by`, `reference`).

Automatisch geprüft:
- Der Auszug muss wörtlich im Text **der genannten** Entscheidung stehen. Eine beliebige vorhandene ID mit einem Auszug aus einer anderen Entscheidung → Verstoß.
- **Abschwächungen** (Entfernung, Herabstufung, Einschränkung auf chromium-only einer Pflichtprüfung) sind nur gültig mit `review.status = bestätigt`, `by` = Kim oder Nilesh und einer vorhandenen Prüfdatei unter `docs/reviews/`, die die Änderungs-ID nennt.
- Abgelehnte Änderungen → Verstoß.

**Nicht automatisch prüfbar:** ob die zitierte Entscheidung die Änderung **inhaltlich** trägt. Das Werkzeug weist darauf in jeder Ausgabe hin. **Die automatisierte Prüfung ersetzt die inhaltliche Freigabe durch Kim bzw. die Projektleitung nicht.** Auch ein Eintrag „bestätigt“ mit Prüfdatei lässt sich technisch fälschen. Er macht die Behauptung aber explizit und im Review prüfbar.

**Nachweise [T]:** Selbsttest Manifest Teil A (15 Fälle) und Teil B, unter anderem: beliebige vorhandene Entscheidung D-001 mit wörtlichem Auszug und offener Prüfung → Verstoß; behauptete Bestätigung ohne Prüfdatei → Verstoß; Bestätigung durch nicht berechtigte Person → Verstoß.

**Zur inhaltlichen Prüfung durch Kim – alle Manifeständerungen gegenüber `0d288bf`** (Register `qa/manifest-changes.json`, Protokoll auch im CI-Job „Selbsttests und Manifestprüfung“):

| ID | Art | vorher | nachher | Entscheidung (wörtlicher Auszug) | Freigabe | Abschwächung | Prüfstatus |
|---|---|---|---|---|---|---|---|
| MC-001 | umgestuft | `I-01 maus: Doppelklick auf Einfachklick-Ziel (Kriterium offen, B-03)` [I, alle Browser] | `R-02 maus: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029)` [R, alle Browser] | D-029: „Doppelklick nicht als erfolgreicher Einfachklick werten“ | D-040 | nein (Verschärfung) | offen (Kim) |
| MC-002 | umgestuft | `I-01 touchpad: …` [I] | `R-02 touchpad: …` [R] | D-029, wie oben | D-040 | nein | offen (Kim) |
| MC-003 – MC-018 | ergänzt | – | 16 × `F-40 Barrierefreiheit <Seite/Zustand>: keine neuen serious/critical-Verstöße gegenüber Altbestand` [F, alle Browser] | D-029: „Barrierefreiheit: Altbestand dokumentieren, keine neuen schwerwiegenden Verstöße“ | D-040 | nein | offen (Kim) |
| AB-001 | Altbestand erstellt | – | `qa/a11y-baseline.json`, SHA-256 `cef461e3…19f5` | D-029, wie oben | D-040 | nein | offen (Kim) |

Es gibt **keine Abschwächung**: Alle 80 Pflichtprüfungen von `0d288bf` sind unverändert vorhanden. Entfernt wurden nur die zwei informativen I-01-Prüfungen, die als R-02 mit gleicher Bedienhandlung und verbindlicher Erwartung weitergeführt werden.

**Vergleich der Pflichtprüfungen:**

| | `0d288bf` | Integrationsstand |
|---|---|---|
| Manifesteinträge | 98 | 114 |
| davon Pflicht (F/B/R/L) | 80 (F 58, B 10, R 2, L 10) | 98 (F 74, B 10, R 4, L 10) |
| informativ | 18 | 16 |
| Pflicht-Ausführungen je Lauf (L nur chromium) | 220 | 274 |
| neu | – | R-02 × 2, F-40 × 16 |

## 7. QS-WO003-005 – Erweiterte Berichtsvalidierung

**Umsetzung** (`qa/tools/report-lib.mjs`, eingebunden in `qa-summary.mjs`), entsprechend der Semantik des Playwright-JSON-Formats (1.63):
- Pflichtfelder und Datentypen: `config`, `suites`, `stats` (`expected`/`unexpected`/`flaky`/`skipped` als nichtnegative Ganzzahlen), `errors[].message`.
- Verschachtelte Struktur: Suite, Spec und Test sind Objekte, `suites`/`specs`/`tests`/`results` sind Arrays, `title` und `projectName` sind vorhanden.
- Erlaubte Zustände: `expectedStatus`/`result.status` ∈ passed|failed|timedOut|skipped|interrupted, `test.status` ∈ expected|unexpected|flaky|skipped.
- Semantische Konsistenz: `test.status` muss aus den Ergebnissen ableitbar sein (übersprungen, erwartet, flaky, unerwartet), `result.retry` entspricht der Reihenfolge, `spec.ok` passt zu den Teststatus. **Statistik je Kategorie** muss den tatsächlichen Teststatus entsprechen, nicht nur in der Summe.
- Wiederholungen: `config.projects[].retries` muss 0 sein; mehrere Ergebnisse je Test → Befund.
- Projektzuordnung, Dateiname, Doppelungen, fehlende, beschädigte und unvollständige Berichte (aus der Nachprüfung D-031).
- Fehlerhafte Berichte werden **kontrolliert abgelehnt**: Meldung, keine Verwendung ihrer Ergebnisse, Gesamtstatus rot.

**Nachweise [T]:** Selbsttest Auswertung **74/74**, darunter 23 neue Fälle zur Berichtsvalidierung mit Prüfung der konkreten Befundmeldung (z. B. „stats.unexpected=1, enthalten sind 0“ bei gleicher Summe, „Teststatus widerspricht den Ergebnissen“, „unbekannter Ergebniszustand“, „retries=2 (erwartet 0)“). Positivfälle: vollständig grüner Freigabelauf (Exit 0) und übersprungene Repository-Prüfungen in Firefox/WebKit gültig. Die echten Berichte aller CI-Läufe wurden ohne Validierungsbefund angenommen.

## 8. QS-WO003-006 – Absicherung des CI-Gesamtstatus

**Umsetzung:**
- Der Playwright-Schritt zeichnet seinen Exitcode auf, statt `continue-on-error` zu verwenden. Danach schreibt jeder Browser-Job Laufmetadaten `run-meta-<projekt>.json` (Commit, Lauf-ID, Versuch, Playwright-Exitcode, SHA-256 des Berichts). Fehlt der Bericht, schlägt der Job fehl.
- `qa/tools/ci-gate.mjs` im Job „Gesamtstatus“ ist **rot**, wenn `selftest` oder `browser-tests` nicht `success` sind (failure/cancelled/skipped/fehlend), wenn Metadaten für einen der drei Browser fehlen, doppelt vorhanden sind oder zu einem anderen Commit, Lauf oder Versuch gehören, wenn der Bericht fehlt oder seine Prüfsumme abweicht oder wenn kein gültiger Exitcode vorliegt.
- **Fehlgeschlagene Anwendungstests machen das Gate nicht rot.** Sie werden vollständig von `qa-summary.mjs` ausgewertet und dokumentiert. Der Gesamtstatus ist nur grün, wenn Auswertung **und** Gate grün sind.

**Nachweise:**
- Selbsttest CI-Gate **20/20** [T].
- **Echter Negativnachweis, CI-Lauf 48935704940** (manuell ausgelöst, Commit `69d6a60`, WebKit-Job nach dem Hochladen absichtlich fehlgeschlagen): Alle drei Berichte lagen vollständig und gültig vor (Auswertung F 222/222), dennoch CI-Gate **rot**: „Erforderlicher Job "browser-tests" nicht erfolgreich abgeschlossen: failure“ → Gesamtstatus rot [T]. Auszug: `docs/handover/WO-003-INTEGRATION-ci-run-48935704940-negativnachweis.md`.
- **Ungeplanter echter Negativfall, CI-Lauf 48932879857:** Der WebKit-Job scheiterte an der Browserinstallation auf dem CI-Rechner (`playwright install --with-deps`, Exit 100). Die Auswertung meldete „Kein Bericht für gefordertes Browserprojekt webkit“ → rot [T].

**Selbst gefundener und behobener Fehler [T]:** In CI-Lauf 48931892613 lief `ci-gate.mjs` nicht, weil GitHub `bash -e` verwendet und mein Schritt nach dem Exit 1 der Auswertung abbrach. Der Status war trotzdem rot, die Gate-Prüfung fehlte aber. Behoben in `2895359` (`set +e`). Seitdem laufen beide Prüfungen immer (nachgewiesen in Läufen 48934820775 und 48935704940).

## 9. Neue Pflichtprüfung R-02 – Doppelklick auf Einfachklick-Ziel (D-029)

- `R-02 maus: …` und `R-02 touchpad: …` in `qa/tests/03-mouse-challenge.spec.mjs` ersetzen I-01. Gleiche Bedienhandlung (echter Doppelklick auf ein Einfachklick-Ziel), jetzt mit verbindlicher Erwartung „nicht gezählt“. Ausführung in allen drei Browsern.
- Ergebnis [T]: **rot in Chromium, Firefox und WebKit (6/6)**: „Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt)“. Der Anwendungsfehler wurde nicht behoben.

## 10. Neue Pflichtprüfung F-40 – Barrierefreiheits-Regression (D-029)

**Altbestand** (`qa/a11y-baseline.json`, SHA-256 `cef461e351d590c0603efecd49e68848bdee7df7b4718a631d47d36c0b4419f5`, fest in `manifest-lib.mjs`):
- 16 Seiten bzw. Zustände je Browser: 6 Startzustände sowie für Maus und Touchpad je ein deterministischer Challenge-Zustand pro Aufgabenart (Einfach-, Doppel-, Rechtsklick, Schließen, Ziehen). Ein Zustand „laufende Challenge“ mit zufälliger Aufgabe war nachweislich instabil (lokal [T]) und wurde deshalb aufgeteilt.
- Identifikation je Befund: **Browser | Zustand | axe-Regel | Schweregrad | CSS-Selektor**, nicht die Anzahl.
- Ermittelt auf dem unveränderten Anwendungsstand in CI-Lauf **48933683990** (alle drei Browser). Chromium und Firefox waren in Lauf **48932879857** identisch, Chromium zusätzlich lokal dreifach identisch. Übernahme aus den CI-Protokollen (`tools/print-a11y-captures.mjs`), weil der Artefakt-Download in meiner Arbeitsumgebung gesperrt ist.
- Inhalt: **32 Befunde je Browser, alle `color-contrast` (serious), keine critical**:

| Zustand | Befunde je Browser (chromium/firefox/webkit) | Elemente |
|---|---|---|
| `start:/` (Startseite) | 15 / 15 / 15 | Texte der gesperrten Lernwelt-Karten (`.locked … > .number/.status/p`) |
| `start:/games/` | 5 / 5 / 5 | `#keyboard-card > p`, `#keyboard-link`, `#keyboard-status`, `#race-card > .status`, `#race-card > p` |
| `start:/games/maus/`, `…/touchpad/` | je 2 | `.b-blue`, `.b-green` |
| `start:/games/tipp-rennen/` | 2 | `.b-v`, `.b-y` |
| `start:/games/tastatur/` | 0 | – |
| `challenge:<maus/touchpad>:close` | je 1 | `.win-body` |
| `challenge:<maus/touchpad>:drag` | je 2 | `.win-body`, `.win-titlebar > span:nth-child(2)` |
| übrige Challenge-Zustände | 0 | – |

**Regel:** Neue serious/critical-Befunde gegenüber dem Altbestand → rot. Behobene Altbefunde → nur Hinweis. Fehlende, beschädigte, unvollständige oder unautorisiert veränderte Referenz → rot. Änderungen am Altbestand erfordern eine neue Prüfsumme im Code und einen Registereintrag (Erweiterungen nur mit bestätigter Prüfung).

**Nachweise [T]:**
- Selbsttest Barrierefreiheit **11/11**: (1) unveränderter Altbestand → grün; (2) reduzierter Altbestand → grün, behobene nur als Hinweis; (3) zusätzlicher Verstoß → rot; (4) **neuer Verstoß bei unveränderter Gesamtanzahl** (ein anderer behoben) → rot; (5) fehlende, beschädigte, unvollständige oder per Prüfsumme veränderte Referenz → rot; dazu Formatprüfungen.
- Manifest-Selbsttest: unautorisiert erweiterte Referenz → Verstoß.
- CI-Lauf 48934820775: F-40 **48/48 grün** (16 × 3).

**Keine Aussage über WCAG-Konformität:** axe deckt nur einen Teil der WCAG-Kriterien automatisiert ab. Manuelle Prüfungen (Tastatur, Screenreader, Zoom, Bewegung, Zeitlimits) sind nicht erfolgt. Die 32 Altbefunde sind bekannte, nicht behobene Kontrastmängel.

## 11. Prüfung der integrierten Lizenzdokumentation (WO-002) [T]

| Prüfung | Ergebnis |
|---|---|
| `docs/handover/WO-002-verify.sh` (gegen die Originalrepositorys, `BASE=a230e79`) | **41/41, GESAMT: BESTANDEN** |
| `games/{maus,touchpad,tastatur,tipp-rennen}/LICENSE` | vorhanden, identisch mit Original-LICENSE (SHA-256 `28a9529c…1cf5`) |
| `games/*/NOTICE.md` | vier Dateien vollständig (Original, Urheber, Status, Lizenz, Gewähr, Verweis) |
| `ATTRIBUTION.md` | alle vier Spiele mit Commit, Prüfsumme und Status zugeordnet; tastatur/tipp-rennen byte-identisch mit Original, maus/touchpad als Bearbeitung |
| Repository-Prüfungen L-01 bis L-04 | **10/10 grün** (lokal und CI) – vor der Integration waren L-01/L-02 erwartungsgemäß rot |

Die technische Prüfung ersetzt keine rechtliche Bewertung. Die Rückmeldung von Alexander Trapp (D-011) und P-CL-010 bleiben unberührt.

## 12. Ausgeführte Prüfungen und CI-Läufe

**Lokal [T]** (Linux-Container, Chromium 1243): alle vier Selbsttests (132/132), `check-manifest.mjs` (mit Testliste) gültig, WO-002-Prüfskript 41/41, L-01 bis L-04 10/10, F-40 16/16 und R-02 rot (Chromium). Firefox und WebKit sind lokal nicht installierbar (Download-Hosts gesperrt).

**GitHub Actions [T]** – Workflow `QA`, Branch `integration/wo-002-wo-003`:

| Lauf | Commit | Zweck | Ergebnis |
|---|---|---|---|
| 48931892613 | `4f4977e` | Zwischenstand | Selbsttest-Job rot (Altbestand fehlte, erwartet); F-40 rot; Fehler im Gesamtstatus-Schritt entdeckt (Gate lief nicht) |
| 48932879857 | `d459342` | Erfassung Altbestand | WebKit-Installation fehlgeschlagen (Infrastruktur) → rot; Chromium/Firefox erfasst |
| 48933683990 | `2895359` | Erfassung Altbestand | alle drei Browser erfasst; Grundlage des Altbestands |
| **48934820775** | **`69d6a60`** | **abschließender Prüflauf** | Selbsttests 132/132, Manifest gültig, Gate grün, F 222/222, L 10/10, I 48/48; B 30 rot, R 12 rot → **Gesamtstatus rot** |
| 48935704940 | `69d6a60` | Negativnachweis QS-006 (manuell) | WebKit-Job absichtlich fehlgeschlagen → Gate rot → Gesamtstatus rot |

**Ergebnisse je Browser und Kategorie (Lauf 48934820775):**

| Kategorie | chromium | firefox | webkit |
|---|---|---|---|
| F – Funktionsprüfung (inkl. F-40) | 74/74 | 74/74 | 74/74 |
| B – bekannter Fehler (B-08a/b) | 0/10 (reproduziert) | 0/10 | 0/10 |
| R – nicht erfüllte Anforderung (R-01 ×2, R-02 ×2) | 0/4 | 0/4 | 0/4 |
| L – Repository (nur chromium) | 10/10 | – | – |
| I – informativ | 16/16 | 16/16 | 16/16 |

**Protokolle und Rohberichte:** In GitHub unter Actions → QA → Lauf-ID: Job-Protokolle sowie Artefakte `qa-report-<browser>` (Rohberichte `results-*.json`, `run-meta-*.json`, HTML-Berichte, Traces bei Fehlern, 14 Tage), `qa-manifest-check` (Änderungsprotokoll) und `vorschau-<sha>`. Auszüge im Repository: `docs/handover/WO-003-INTEGRATION-ci-run-48934820775-summary.md` (Gesamtstatus), `…-selbsttests.md` (Selbsttests und Manifestprüfung), `…-ci-run-48935704940-negativnachweis.md`. **Hinweis:** Die Rohberichte konnte ich wegen des gesperrten Artefakt-Downloads nicht selbst herunterladen. Meine Angaben stützen sich auf die Job-Protokolle, die die Werkzeuge über die Rohberichte schreiben. Kim kann die Artefakte direkt in GitHub einsehen.

## 13. Verbleibende Fehler, Risiken, Einschränkungen und nicht durchgeführte Prüfungen

**Anwendungsbefunde (nicht behoben, außerhalb des Auftrags):** B-08 (WO-004, nicht freigegeben), R-01 Direktzugriff (D-029), R-02 Doppelklick (D-029), 32 Kontrast-Altbefunde je Browser.

**Grenzen der Prüfwerkzeuge:**
1. Die Schutzmechanismen (Referenz-SHA, Altbestands-Prüfsumme, Register, Gate) liegen im selben Repository. Wer Regeln und Daten gemeinsam ändert, kann sie aushebeln. Das ist nur im Review und mit Branch-Schutz beherrschbar (D-028, nicht Teil dieses Auftrags).
2. Inhaltliche Freigaben kann kein Skript prüfen (Abschnitt 6).
3. Die Stabilität des Altbestands für WebKit ist in einem Erfassungs- und einem Prüflauf belegt, für Chromium/Firefox in drei Läufen. Künftige Abweichungen durch Browser-Updates sind möglich [A]. Sie würden als neue Befunde rot und müssten dann geprüft werden.
4. Die Selektor-basierte Identifikation (axe `target`) ist stabil, solange sich die DOM-Struktur nicht ändert. Bei Umbauten der Anwendung ist der Altbestand bewusst neu zu bewerten.
5. Die Tests lesen weiterhin interne Spielvariablen (P-CL-011). Nicht-ASCII-Tasten werden synthetisch erzeugt, Touch nur in Chromium emuliert.
6. GitHub-Actions sind weiterhin per Versions-Tag eingebunden (Pinning auf Commit-SHAs ausdrücklich nicht Teil des Auftrags). Die Actions-Laufzeit Node 20 ist laut GitHub-Hinweis veraltet (Warnung in den Protokollen).
7. Der manuelle Auslöser `negativnachweis` kann einen Lauf nur rot machen, nie grün. Er dient ausschließlich Nachweisen.

**Nicht durchgeführt:** echte Geräte (Touchpad, Tablet, Chromebook), Screenreader und manuelle WCAG-Prüfung, rechtliche Lizenzbewertung, Branch-Schutz und Action-Pinning (nicht freigegeben), Download und lokale Auswertung der Rohartefakte (Umgebungssperre), Firefox/WebKit lokal (Umgebungssperre).

## 14. Entscheidungen bzw. Prüfungen durch Kim oder Nilesh

1. **Inhaltliche Prüfung der Registereinträge MC-001 bis MC-018 und AB-001** (derzeit „offen“) und Bestätigung des Altbestands als verbindliche Vergleichsbasis.
2. Die Zuordnung von R-02 zur Kategorie R (nicht erfüllte Anforderung) statt B (bekannter Anwendungsfehler) ist zu bestätigen.
3. Branch-Schutz mit erforderlichem Status „Gesamtstatus“ und Action-Pinning gemäß D-028 gesondert beauftragen. Erst damit wird die Freigabesperre technisch erzwungen.
4. Weiteres Vorgehen für B-08 (WO-004), R-01 und R-02. Solange diese bestehen, bleibt der Gesamtstatus rot.
5. Merge des Integrationsbranches nach `main` nur nach Kims Prüfung und gesonderter Freigabe.
