# Übergabebericht WO-003-INTEGRATION-QS (D-047)

Verfasser: Claude Code · Datum: 12.12.2026 · Branch: `integration/wo-002-wo-003`
Zur unabhängigen Nachprüfung durch Kim. Die Abnahme liegt ausschließlich bei Nilesh. Dieser Bericht enthält keine Freigabe.

Kennzeichnung: **[N]** = nachgewiesen (ausgeführt, Ergebnis liegt vor) · **[A]** = Annahme / nicht unabhängig nachgewiesen · **[O]** = offen.

## 1. Auftrag und Entscheidung

Technischer Arbeitsauftrag WO-003-INTEGRATION-QS gemäß D-047: ausschließlich QS-INT-001 bis QS-INT-004 auf `integration/wo-002-wo-003`, verbindlicher Ausgangscommit `76575b053cf01b6e53b2c2ff84a6ddc779d09823`. Berücksichtigt: D-008, D-028, D-029, D-039 bis D-047, die Prozessregeln PS-01 bis PS-15 (D-045) und Kims Prüfbericht `docs/reviews/WO-003-INTEGRATION-KIM.md` (auf main, Commit `d5062817480c4ffa94b25e251f9f18e27d00b3c2`).

Nicht bearbeitet, weil nicht freigegeben: QS-INT-005 (R-02 verzögerte Doppelklickwertung), QS-INT-006 (CI-Härtung), WO-004, R-01/R-02-Implementierung, Anwendungsquellcode, Challenge-/Bewertungs-/Freischaltregeln, Repository-Einstellungen, Branch-Schutz, allgemeine Prozessschutzskripte, Merge nach main und Produktivsetzung.

## 2. Ausgangs- und Prüfcommit

| | Commit |
|---|---|
| Ausgangscommit (verbindlich) | `76575b053cf01b6e53b2c2ff84a6ddc779d09823` |
| Korrekturcommit | `8e44d82cba364f7c28134f9d88ea16197d6d56ac` |
| Abschließender Prüfcommit | der Commit, der diesen Bericht hinzufügt (er ändert nur `docs/handover/`); die CI-Läufe in Abschnitt 10 beziehen sich auf `8e44d82`, eine Werkzeugänderung danach gab es nicht |
| main (unverändert) | `d5062817480c4ffa94b25e251f9f18e27d00b3c2` |

## 3. Prozessvorprüfungen (PS-01 bis PS-15) [N]

Vor der ersten Änderung geprüft und protokolliert:

- Repository/Remote: `https://github.com/nileshgracias/computercampus`; Arbeitsverzeichnis: separater Worktree `/home/claude/wt-int`
- Aktiver Branch: `integration/wo-002-wo-003`; HEAD `76575b0…` = Branch-Kopf auf GitHub (über `git ls-remote` und die GitHub-API geprüft, weil der flache Klon keinen Remote-Tracking-Ref hatte)
- Arbeitsbaum sauber (nur ignorierte Verzeichnisse `qa/node_modules`, `qa/reports`, `qa/test-results`), kein Stash, keine ungesicherten Änderungen
- main auf GitHub `d506281`; den Primärklon (lokales main `a230e79`) habe ich nicht benutzt
- Umfang: ausschließlich `qa/tools`, `qa/manifest-changes.json`, `.github/workflows/qa.yml` (nur Laufmetadaten des Browser-Jobs, QS-INT-004) und `docs/handover`
- Vor dem Commit: Branch geprüft (`integration/wo-002-wo-003`). Vor dem Push: Branch, Ziel-Remote und Remote-Kopf geprüft (`76575b0` → Push `76575b0..8e44d82`, kein Force-Push)
- Kein Löschen, kein Hard-Reset und kein Force-Push im Repository; keine Branchwechsel
- Lokale Hilfsreferenz `refs/remotes/origin/main` = `d506281`: nur ein lesender Spiegel von main als Belegquelle, kein Branch, nicht gepusht

## 4. Geänderte und neue Dateien (`76575b0..8e44d82`)

| Datei | Art | Bezug |
|---|---|---|
| `qa/tools/manifest-lib.mjs` | geändert | QS-INT-001/-002: Anker, Belegprüfung, Pflichtschutz |
| `qa/tools/check-manifest.mjs` | neu geschrieben | QS-INT-001/-002 |
| `qa/manifest-changes.json` | geändert | Belege MC-001 bis MC-018 (D-046), AB-001 `referenceCommit` |
| `qa/tools/report-lib.mjs` | neu geschrieben | QS-INT-003 |
| `qa/tools/qa-summary.mjs` | geändert | QS-INT-003: kontrollierter Abbruch, Texthilfe |
| `qa/tools/ci-gate.mjs` | neu geschrieben | QS-INT-004 |
| `.github/workflows/qa.yml` | geändert | QS-INT-004: Jobbeginn, Prozessabschluss, Metadaten `cc.run-meta/2` |
| `qa/tools/selftest-summary.mjs`, `selftest-manifest.mjs`, `selftest-ci-gate.mjs`, `selftest-a11y.mjs` | erweitert | Selbsttests |
| `docs/handover/WO-003-INTEGRATION-QS-repro.mjs` | neu | Reproduktion vorher/nachher |
| `docs/handover/WO-003-INTEGRATION-QS-repro-results.md` | neu | Ergebnisse der Reproduktion |
| `docs/handover/WO-003-INTEGRATION-QS-ab001-provenance.mjs` | neu | Herkunftsprüfung AB-001 |
| `docs/handover/WO-003-INTEGRATION-QS.md` | neu | dieser Bericht |

Unverändert gegenüber `76575b0` [N]: alle Anwendungsdateien, `qa/qa-manifest.json`, `qa/a11y-baseline.json` und `qa/tests/**`.

## 5. Einzelbewertung

### QS-INT-001: Ersetzung von Pflichtprüfungen [N]

- **Lücke:** Wurde eine Pflichtprüfung durch eine andere Pflichtprüfung ersetzt, galt das nicht als Abschwächung. Ein Registereintrag mit offener Prüfung reichte aus (Reproduktion 001/a: Exit 0).
- **Korrektur:** Jeder Registereintrag, dessen `before` eine Pflichtprüfung der Referenz ist, verlangt eine **belegte** Bestätigung. Das gilt für Entfernung, Ersetzung (auch Pflicht→Pflicht), Umbenennung und die Einschränkung auf chromium-only. Die Pflichtklassifizierung des Nachfolgers gilt nicht als Nachweis der Gleichwertigkeit. Der Beleg (`review.evidence`) muss enthalten:
  - eine bestätigende Person aus {Kim, Nilesh}
  - die volle Commit-SHA eines Commits, der **zu main gehört** (`git merge-base --is-ancestor`)
  - einen Prüfbericht unter `docs/reviews/*.md` mit einem wörtlichen Auszug
  - eine bestätigende Entscheidung (D-xxx) mit einem wörtlichen Auszug aus dem DECISION_LOG desselben Commits
  - die ausdrückliche Nennung der Änderungs-ID im Auszug der Entscheidung oder des Prüfberichts (auch als Bereich, z. B. „MC-001–018“)

  Auch jede behauptete Bestätigung bei Verschärfungen muss belegbar sein.
- **Feste Anker:** `0d288bf` (80 ursprüngliche Pflichtprüfungen, vollständige Registerprüfung) und neu `76575b0` (98 Pflichtprüfungen, Wegfall oder Einschränkung nur mit Beleg). Beide gelten unabhängig von der Push-Folge; ein fehlender Anker führt zu Exit 2.
- **MC-001 bis MC-018:** mit Kims Bestätigung belegt. Prüfbericht `docs/reviews/WO-003-INTEGRATION-KIM.md@d506281`, Auszug „Alle 18 Einträge einzeln gegen Manifest und D-029/039/040 geprüft und inhaltlich bestätigt.“, Entscheidung D-046 „MC-001–018 inhaltlich bestätigt“. Ich habe keine eigene Freigabe eingetragen.
- **Ergebnis im CI-Lauf:** 80 von 80 (`0d288bf`) und 98 von 98 (`76575b0`) Pflichtprüfungen unverändert; alle 18 Einträge „vollständig“ mit Beleg.
- **Automatisch geprüft:** exakte Vorher-Nachher-Zuordnung zu den tatsächlichen Unterschieden, Vollständigkeit, wörtliche Auszüge, berechtigte Person, Belegcommit auf main, Nennung der ID.
- **Nur inhaltlich prüfbar (Kim/Nilesh):** ob eine Ersetzung fachlich gleichwertig ist, ob die zitierte Entscheidung die Änderung trägt, und Abschwächungen eines Testkörpers bei gleichem Titel (siehe Abschnitt 14).

### QS-INT-002: Schutz des Altbestands AB-001 [N, Einschränkung bei Rohdaten]

- **Lücke:** Wurden Datei, Prüfsummen-Konstante und Register gemeinsam erweitert, blieb das unentdeckt (002/a: Exit 0). Über zwei Pushes war es ebenfalls unentdeckt (002/b2: Exit 0).
- **Herkunft:** Lauf `48933683990` (Commit `2895359cdf9c92265484322c925f23cf23063cc4`, push, Versuch 1). Job-IDs chromium `150501810786`, firefox `150501810718`, webkit `150501810760`. Aus den Job-Logs (je 16 A11Y-CAPTURE-Zeilen) habe ich 48 Einträge bzw. 96 Befundkennungen abgeleitet; sie stimmen vollständig mit `76575b0:qa/a11y-baseline.json` überein. Die 8 Anwendungsdateien sind zwischen `2895359` und `76575b0` identisch. Skript: `WO-003-INTEGRATION-QS-ab001-provenance.mjs`.
  - Log-SHA-256: chromium `bc65cf5bb0bdf96406262a5ed2435a9d1e06587d0631073e302b36ee32605acd`, firefox `d99f4f2ae69c195afb500bd40873f9542401b2f2afa04c16deb245ff61117f44`, webkit `2cf144eeffe37e83c4e493dbfb20e0560da4c8ee22b989908fbe5dd07fc108cb`
  - Artefakte (Digest laut GitHub): qa-report-chromium `16599855807` (`sha256:8219506d…84ba1`), qa-report-firefox `16599945499` (`sha256:379f150c…8217`), qa-report-webkit `16599043330` (`sha256:6defb44f…14fa`)
- **Bindung:** AB-001 verweist auf `referenceCommit` `76575b053cf01b6e53b2c2ff84a6ddc779d09823` und die Datei-Prüfsumme `cef461e351d590c0603efecd49e68848bdee7df7b4718a631d47d36c0b4419f5`. check-manifest lädt die Referenzdatei aus diesem Commit und prüft ihre Prüfsumme gegen die Konstante `A11Y_BASELINE_REF_SHA256` (bei Abweichung Exit 2). Danach vergleicht es **jede Befundkennung** (Browser|Zustand|Regel|Schweregrad|Selektor) der aktuellen Datei mit der Referenz. Zusätzliche oder umgeordnete Kennungen sind ein Verstoß, es sei denn, ein belegter Eintrag vom Typ `extended` liegt vor. Entfallene (behobene) Altbefunde sind kein Verstoß. Die Befundkennungen sind unverändert erhalten (96).
- **Negativtests 1 bis 6:** alle bestanden (Selbsttest Manifest, Teil B):
  1. unautorisierte Erweiterung
  2. gleichzeitige Manipulation von Datei und Konstante
  3. schrittweise über mehrere Pushes
  4. Referenzcommit nicht abrufbar (Exit 2)
  5. gleiche Anzahl, aber neuer konkreter Befund
  6. veränderte Zuordnung nach Browser, Zustand, Regel und Schweregrad (zusätzlich auf Vergleichsebene in selftest-a11y 6a bis 6c)

  Positiv: Ein behobener Altbefund ist kein Verstoß. Negativ: AB-001 ohne Referenzcommit ist ein Verstoß.
- **Einschränkung [A]:** Die Rohartefakte (Berichts-ZIPs) ließen sich in dieser Umgebung nicht herunterladen. Die Herkunft beruht auf den Job-Logs und den Artefakt-Digests der GitHub-API. Bei webkit sind alle Kennungen der Logs mit den beiden anderen Browsern identisch. Dass das real so war, belegen die Logs, nicht die Artefakte. **Die abschließende Bestätigung von AB-001 bleibt bei Kim (Status `offen`).** Ich behaupte keine WCAG-Konformität; der Altbestand dokumentiert bekannte Befunde.

### QS-INT-003: Berichtsvalidierung [N]

- **Lücke:** Typ- und Strukturfehler wurden teilweise übernommen (003/a, c, d, e: Exit 3 = Teilprüfung bestanden). Ein Fehlerobjekt mit numerischer message führte zu einem unkontrollierten Absturz mit Stacktrace (003/b). Bei 003/f und g war das Ergebnis nur wegen des Testausgangs rot, es gab keinen Validierungsbefund.
- **Korrektur (`report-lib.mjs`), am tatsächlichen Playwright-1.63-Format ausgerichtet** (geprüft an den Originalberichten `results-chromium.json` und `results-formatprobe.json`; beide ohne Befund):
  - Pflichtfelder und Typen auf allen Ebenen (root, config, suite, spec, test, result, stats); optionale Felder (`errorLocation`, `parallelIndex`, `tags`, `file` u. a.) werden typgeprüft, wenn vorhanden
  - Fehlerobjekte (message/stack/snippet/value als Text, location als Objekt) und Annotationen (type/description, `info` mit Text, `a11y-capture` als JSON mit passendem Browser)
  - Semantik:
    - passed ohne Fehler, failed/timedOut mit Fehler
    - skipped nur bei expectedStatus „skipped“ mit skip/fixme-Annotation
    - retry gleich Index, retries gleich 0
    - abgeleiteter Teststatus und `spec.ok`
    - `projectId` gleich `projectName`
    - Statistik je Kategorie, Zeitstempel und Dauer
    - Duplikate, Browserzuordnung, fehlende/beschädigte/unvollständige Berichte (wie bisher)
  - Ungültige Berichte fließen nie teilweise ein: Der ganze Bericht wird verworfen, und der Browser zählt als fehlend.
  - Die Validierung läuft vollständig in try/catch. qa-summary fängt zusätzlich unerwartete Ausnahmen ab und meldet „INTERNER FEHLER DER AUSWERTUNG“ mit Exit 2.
- **Nachher:** 003/a bis g alle Exit 1 mit nachvollziehbarer Meldung, ohne Stacktrace; der gültige Bericht bleibt Exit 3. Im echten CI-Lauf wurden alle drei Berichte als gültig gewertet (Abschnitt 10).

### QS-INT-004: Exitcode, Prozessabschluss und Konsistenz [N]

- **Lücke:** Das Gate wertete nur aus, ob ein ganzzahliger Exitcode vorlag. Exit 137 (Abbruch), Exit 2, Exit 0 trotz Fehlern und Exit 1 trotz vollständig bestandenem Bericht waren alle grün (004/a bis d: Exit 0).
- **Korrektur (`ci-gate.mjs`, Metadaten `cc.run-meta/2`):**
  - Exitcode nur 0 oder 1; ≥128 gilt als Signalabbruch; jeder andere Wert ist ein Ausführungsfehler
  - `processCompleted` muss true und `processSignal` muss null sein
  - Der Bericht muss nach report-lib gültig sein
  - Konsistenz: Exit 0 ⇔ keine unerwarteten/flaky Tests und keine globalen Fehler; Exit 1 ⇔ mindestens eines davon
  - Der Bericht darf nur Ergebnisse des eigenen Projekts enthalten
  - Die Startzeit des Berichts muss im Job-Zeitfenster liegen (`jobStartedAt` bis `metaWrittenAt`, Toleranz 60 s)
  - Herkunft: Commit, Lauf und Versuch (wie bisher); alle drei Browser-Jobs und der Selbsttest-Job müssen `success` sein
  - Reguläre Anwendungstestfehler (Exit 1, konsistenter Bericht) bleiben auswertbar und werden durch qa-summary rot gewertet
  - Kontrollierter Abbruch mit Exit 2 bei internen Fehlern
- **Workflow:** Im Browser-Job habe ich nur den Schritt „Jobbeginn festhalten“ ergänzt (nach dem Checkout) sowie `completed` und die neuen Metadatenfelder. Sonst keine Workflow-Härtung (QS-INT-006).
- **Verbindliche Negativtests 1 bis 6:** alle bestanden (selftest-ci-gate INT-004 N1 bis N6 mit Varianten), im echten CI zusätzlich N4 (Abschnitt 10).
- **Vertrauensgrenze:** Die SHA-256 verknüpft Bericht und Metadaten innerhalb desselben Artefakts. **Sie ist keine unabhängige kryptografische Herkunftsbestätigung:** Wer Workflow oder Job verändern kann, kann beides konsistent erzeugen. Auch die Zeitstempel stammen aus demselben Job.

## 6. Reproduktionsnachweise vor der Korrektur [N]

Vollständige Tabelle vorher/nachher: `docs/handover/WO-003-INTEGRATION-QS-repro-results.md` (Aufruf `node docs/handover/WO-003-INTEGRATION-QS-repro.mjs --ref=76575b053cf01b6e53b2c2ff84a6ddc779d09823` bzw. `--ref=working`).

| Fall | vor Korrektur (76575b0) | nach Korrektur |
|---|---|---|
| 001/a Pflicht→Pflicht-Ersetzung, Prüfung offen | 0 (Lücke) | 1 |
| 002/a Datei + Prüfsumme + Register erweitert | 0 (Lücke) | 1 |
| 002/b2 schrittweise über 2 Pushes | 0 (Lücke) | 1 |
| 003/a, c, d, e ungültige Berichte | 3 (übernommen) | 1 |
| 003/b message als Zahl | 1 mit Stacktrace | 1 kontrolliert |
| 004/a Exit 137 | 0 (grün) | 1 |
| 004/b Exit 0 mit Fehlern | 0 (grün) | 1 |
| 004/c Exit 1 ohne Fehler | 0 (grün) | 1 |
| 004/d Exit 2 | 0 (grün) | 1 |
| 004/f Metadaten ohne Prozessabschluss | 0 (grün) | 1 |
| Positivfälle 003/0, 004/0 | 3 / 0 | 3 / 0 (unverändert korrekt) |

## 7. Korrekturen

Die Korrekturen sind in Abschnitt 5 beschrieben (Korrekturcommit `8e44d82`). Bei der Konfiguration bleibt die Stelle unverändert, an der festgelegt ist, was als Pflichtprüfung zählt (`qa/qa-manifest.json`).

## 8. Positiv- und Negativtests (Auswahl; vollständig in den Selbsttests)

- **QS-INT-001 (Teil A, synthetisch, 11 neue Fälle):**
  - Negativ: Pflicht→Pflicht offen; anspruchsvoll → weniger anspruchsvoll (F → L chromium-only); Umbenennung; Beleg fehlt; Beleg nicht auf main; Auszug manipuliert; ID nicht genannt; Entscheidung nicht im Log; Prüfbericht außerhalb `docs/reviews`; unbelegte Bestätigung bei Verschärfung
  - Positiv: Ersetzung mit Beleg

  **Teil B (echtes Repository):**
  - echte Belege MC-001 bis MC-018 gültig
  - Beleg-Commit `76575b0` (nicht auf main), manipulierter Auszug und Bestätigung durch „Claude“ sind Verstöße
  - main nicht verfügbar → nicht belegbar
  - Ersetzung Pflicht→Pflicht im echten Manifest ist ein Verstoß
  - Wegfall einer erst bei der Integration ergänzten R-02-Prüfung ist ein Verstoß gegenüber `76575b0`
  - mehrstufiger Wegfall auch gegenüber `76575b0`
- **QS-INT-002:** siehe Abschnitt 5 (Negativtests 1 bis 6, Positivfall „behoben“).
- **QS-INT-003:** 27 neue Fälle (Annotationen, Fehlerobjekte, Statuskombinationen, Pflichtfelder, Typen, Verzeichnis statt Datei; kein Teilübernehmen ungültiger Berichte), dazu 2 Positivfälle (gültige info-/a11y-capture-Annotationen).
- **QS-INT-004:** 20 neue Fälle (N1 bis N6 mit Varianten, Positivfälle Exit 0 und reguläre Testfehler).

## 9. Selbsttests [N]

| Werkzeug | bestehend (vorher) | ergänzt | gesamt | Ergebnis lokal | Ergebnis CI (Job `150793837514`) |
|---|---|---|---|---|---|
| selftest-summary | 74 | 27 | 101 | bestanden | bestanden |
| selftest-ci-gate | 20 | 20 | 40 | bestanden | bestanden |
| selftest-manifest | 27 | 31 | 58 | bestanden | bestanden |
| selftest-a11y | 11 | 3 | 14 | bestanden | bestanden |
| **Summe** | **132** | **81** | **213** | | |

Alle 132 bestehenden Fälle sind erhalten. Ihre Fixtures habe ich an das vollständige Berichts- und Metadatenformat angepasst (z. B. vollständige Ergebnisfelder, skip-Annotation, `cc.run-meta/2`). Bei vier bestehenden Fällen habe ich den erwarteten Meldungstext an die neue, genauere Meldung angepasst, ohne den erwarteten Exitcode zu ändern. Zusätzlich lief `check-manifest.mjs` mit Testlisten-Abgleich lokal: formal gültig. secretlint über die geänderten Dateien: ohne Befund.

## 10. CI-Läufe

| Lauf | Commit | Anlass | Ergebnis |
|---|---|---|---|
| `49024534764` | `8e44d82cba364f7c28134f9d88ea16197d6d56ac` | push | Selbsttests ✅, chromium/firefox/webkit ✅, CI-Gate ✅ GRÜN, Gesamtstatus ❌ (erwartet) |
| `49025749377` | `8e44d82…` | workflow_dispatch, negativnachweis=firefox | firefox-Job absichtlich fehlgeschlagen, CI-Gate ❌ ROT (erwartet) |

**Lauf `49024534764` [N]:**
- Ergebnisse: F 222/222, L 10/10, B 0/30, R 0/12 (R-01 0/6, R-02 0/6), I 48 informativ. Pflichtprüfungen gesamt **232 von 274** bestanden, 42 rot, 0 nicht ausgeführt. Gesamtstatus **rot** (qa-summary Exit 1), CI-Gate Exit 0. Das entspricht exakt den erwarteten Werten; es gab keine Abweichung.
- Job-IDs: Selbsttests `150793837514`, chromium `150793838026`, firefox `150793837820`, webkit `150793837921`, Gesamtstatus `150796690765`.
- Alle drei Browser: Playwright-Exitcode 1, Bericht gültig, „regulärer Testfehler (14 unerwartet)“, Metadaten `cc.run-meta/2` mit `processCompleted: true` und `processSignal: null`.
- Artefakt-Digests: qa-report-chromium `16638377927` `sha256:3cb400cc5a15d29215c75871b7f143f860e1c0a7874fea7edda320adff0060b2`, qa-report-firefox `16638402290` `sha256:07426ae5cfe893f936df346d0b607653120070fbc8b5a88ae4fee7789a86bfa3`, qa-report-webkit `16638278193` `sha256:6a41359ad8e15621a4aa3844798777b76c0cc1fabd2da4b68746ab6b5989f130`.

**Lauf `49025749377` (Negativnachweis N4) [N]:** Der firefox-Job (`150797715900`) ist nach dem Hochladen von Bericht und Metadaten absichtlich fehlgeschlagen. Alle drei Berichte lagen vor und waren gültig, trotzdem meldet das CI-Gate (Job `150800740159`) **ROT**: „Erforderlicher Job "browser-tests" nicht erfolgreich abgeschlossen: failure“ (ci-gate Exit 1, qa-summary Exit 1). Damit ist belegt, dass ein fehlgeschlagener Browser-Job trotz vorhandener Berichte nie grün wird.

## 11. Verweise auf Originalberichte, Artefakte und Metadaten

- Prüfbericht Kim: `docs/reviews/WO-003-INTEGRATION-KIM.md` auf main `d506281`
- AB-001-Herkunft: Lauf `48933683990` (Abschnitt 5); Rohartefakte dort nicht heruntergeladen (Einschränkung)
- Berichte und Laufmetadaten des aktuellen Laufs: Artefakte `qa-report-<browser>` des Laufs `49024534764` (`results-<browser>.json`, `run-meta-<browser>.json`), Gesamtstatus in der Step-Summary des Jobs `150796690765`
- Reproduktion: `docs/handover/WO-003-INTEGRATION-QS-repro.mjs` und `-repro-results.md`

## 12. Unveränderte Anwendungsdateien [N]

Blob-SHAs (12 Zeichen) identisch in `76575b0` und `8e44d82`:

| Datei | Blob |
|---|---|
| index.html | 311a4e4f4606 |
| js/app.js | 528f94ce6fbd |
| css/style.css | 0e507b76748e |
| games/index.html | 498dbe532c0e |
| games/maus/index.html | aa717a7736a5 |
| games/touchpad/index.html | c414727d42b6 |
| games/tastatur/index.html | f179d59fef12 |
| games/tipp-rennen/index.html | 206c3102898e |

## 13. Erhaltene Pflichtprüfungen [N]

`qa/qa-manifest.json` ist unverändert (114 Einträge, 98 Pflicht: F 74, B 10, R 4, L 10; I 16), ebenso `qa/tests/**`. check-manifest im CI: 80 von 80 Pflichtprüfungen der Referenz `0d288bf` und 98 von 98 der Integrationsreferenz `76575b0` unverändert vorhanden. Ich habe keine Prüfung abgeschwächt, übersprungen, umdeklariert oder entfernt.

## 14. Abweichungen, eigene Fehler und Einschränkungen

- **Eigener Fehler (behoben vor dem Commit):** Den neuen Workflow-Schritt „Jobbeginn festhalten“ hatte ich zunächst vor den Checkout gesetzt. Dort existiert das Standardarbeitsverzeichnis `qa` noch nicht. Ich habe ihn vor dem Commit hinter den Checkout verschoben. Folge: `jobStartedAt` liegt einige Sekunden nach dem tatsächlichen Jobbeginn (unkritisch; Toleranz 60 s).
- **Abweichung:** Kein Werkzeug prüft, ob eine Ersetzung inhaltlich gleichwertig ist und ob die Entscheidung die Änderung trägt. Das bleibt eine inhaltliche Prüfung.
- **Einschränkung:** Wird ein Testkörper unter gleichem Titel abgeschwächt, erkennt das das Manifest nicht. Das ist nur durch Review des Testcodes zu erkennen.
- **Einschränkung:** Anker und Prüfwerkzeuge liegen im selben Repository. Wer Werkzeuge und Konstanten gemeinsam ändert, umgeht die Prüfung. Die Belegpflicht auf main erschwert das, der wirksame Schutz hängt aber an QS-INT-006 (Branch-Schutz/CODEOWNERS/Pflichtprüfungen). Der Vergleich der Anker-Konstanten mit main greift erst, wenn main die Prüfwerkzeuge enthält.
- **Einschränkung:** Belege werden nur akzeptiert, wenn `origin/main` vorhanden ist (CI: `fetch-depth: 0`). Fehlt main, gelten Bestätigungen als nicht belegt; das Ergebnis ist rot, nicht grün.
- **Einschränkung:** Die Rohartefakte ließen sich in dieser Umgebung nicht herunterladen. Die Herkunft von AB-001 beruht auf Job-Logs und GitHub-Digests.
- **Einschränkung:** Prüfsummen und Zeitstempel sind keine unabhängige kryptografische Herkunftsbestätigung (Abschnitt 5, QS-INT-004).
- **Einschränkung:** Lokal waren keine Playwright-Browser installiert. Die Kompatibilität der strengen Berichtsvalidierung mit echten Berichten ist durch die Originalberichte und den CI-Lauf nachgewiesen, nicht durch einen lokalen Lauf.
- **Aus früheren Sitzungen (bekannt, dokumentiert):** versehentliche lokale Merges auf main, nicht gepusht, bereinigt (siehe `WO-003-INTEGRATION.md`).

## 15. Offene Folgemaßnahmen (nicht freigegeben, nicht bearbeitet) [O]

- **QS-INT-005:** R-02, verzögerte Doppelklickwertung (fachliche Klärung und Freigabe erforderlich)
- **QS-INT-006:** CI-Härtung: SHA-Pinning der Actions, Branch-Schutz/Rulesets, CODEOWNERS für `qa/tools` und Anker, verpflichtende Statusprüfungen, Schutz vor Umgehung durch gemeinsame Änderung von Werkzeug und Anker
- Abschließende Bestätigung von AB-001 durch Kim
- WO-004 (B-08), R-01

## 16. Durchgeführte und nicht durchgeführte Prüfungen

Durchgeführt:
- Prozessvorprüfungen
- Reproduktion vorher und nachher
- 4 Selbsttests (213 Fälle) lokal und in der CI
- check-manifest mit und ohne Testliste
- Validierung der Originalberichte
- Herkunftsprüfung AB-001 über Logs und Digests
- Blob-Vergleich der Anwendungsdateien
- secretlint
- vollständiger CI-Lauf auf drei Browsern
- Negativnachweis per workflow_dispatch

Nicht durchgeführt:
- lokaler Playwright-Lauf (keine Browser installiert)
- Herunterladen der Rohartefakte (in dieser Umgebung blockiert)
- inhaltliche Gleichwertigkeitsprüfung (nicht meine Rolle)
- jede Form von Merge, Produktivsetzung oder Einstellungsänderung (nicht freigegeben)

## 17. Abschließende Bewertung und Übergabeempfehlung

QS-INT-001 bis QS-INT-004 sind nach meiner technischen Prüfung umgesetzt. Alle Lücken waren vor der Korrektur reproduzierbar und sind danach geschlossen. Die gültigen Fälle werden weiter korrekt bewertet. Alle 132 bestehenden Selbsttests bleiben bestanden, 81 sind ergänzt. Die CI liefert exakt die erwarteten Werte (232/274, Gesamtstatus rot, CI-Gate grün). Anwendung, Manifest, Testfälle und Altbestand sind unverändert.

Empfehlung: Übergabe an Kim zur unabhängigen Nachprüfung, insbesondere:
1. die Belegregel (Abschnitt 5, QS-INT-001)
2. AB-001 einschließlich der Rohdaten-Einschränkung
3. die dokumentierten Vertrauensgrenzen (Abschnitt 14)

Die Abnahme liegt bei Nilesh. Ein Merge nach main ist nicht Teil dieses Auftrags.
