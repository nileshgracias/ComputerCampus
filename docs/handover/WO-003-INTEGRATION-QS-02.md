# Übergabebericht WO-003-INTEGRATION-QS-02 (D-048, D-049 mit Klarstellung)

Verfasser: Claude Code · Datum: 13.12.2026 · Branch: `integration/wo-002-wo-003`
Zur unabhängigen Qualitätsprüfung durch Kim. Die Abnahme liegt ausschließlich bei Nilesh. Dieser Bericht enthält keine Freigabe.

Kennzeichnung: **[N]** nachgewiesen (ausgeführt, Ergebnis liegt vor) · **[A]** Annahme / nicht unabhängig nachgewiesen · **[O]** offen.
Alle Belege liegen in `docs/handover/WO-003-INTEGRATION-QS-02-belege/`.

## 1. Auftrag und Grundlage

- Freigaben: fachlich D-048, technisch D-049 mit verbindlicher Klarstellung (main `1dfd1054cc978d27a1c145c379d39944b0c1ae5e`), Startsignal von Nilesh am 13.12.2026.
- Umfang: ausschließlich QS-NP-B01 bis QS-NP-B03.
- Gelesen vor Arbeitsbeginn: CLAUDE.md, PROJECT_STATUS, DECISION_LOG, REQUIREMENTS, `docs/work-orders/WO-003-INTEGRATION-QS-02.md` (alle auf `1dfd105`) sowie `docs/reviews/WO-003-INTEGRATION-QS-KIM.md`.
- Nicht bearbeitet: WO-004, R-01/R-02, QS-INT-005/006, Anwendungscode, Testmanifest, fachliche Anwendungstests, Register (`qa/manifest-changes.json`), AB-001, Workflow, Repository-Einstellungen, Merge, Produktivsetzung.

## 2. Commits

| | Commit |
|---|---|
| Ausgangscommit (verbindlich) | `9060168564171837e5781b3db96fe7ee4e7a3b1e` |
| Korrekturcommit (Werkzeuge, Selbsttests, Belege) | `1531b00701cc9c294310edf0e3aab9e7f819dbfc` |
| Berichtscommits | `4467dd17fde3df81a252867f4d56d58773f1f71f` (dieser Bericht) und der unmittelbar folgende Commit (CI-Auszug `belege/ci-lauf-49045086153.txt`, beim ersten Commit versehentlich nicht aufgenommen, sowie diese Korrektur). Beide ändern nur `docs/handover/`. Werkzeugstand und CI-Nachweis beziehen sich auf `1531b00`. |
| main zum Prüfzeitpunkt (unverändert durch mich) | `1dfd1054cc978d27a1c145c379d39944b0c1ae5e` |

## 3. Prozessvorprüfungen [N]

Beleg: `prozessvorpruefung.txt`.

- **Repository und Arbeitsstand:**
  - Remote `https://github.com/nileshgracias/computercampus`, Worktree `/home/claude/wt-int`, Branch `integration/wo-002-wo-003`.
  - HEAD war `9060168…` und entsprach dem Branch-Kopf auf GitHub.
  - Arbeitsbaum sauber (nur ignorierte Verzeichnisse `qa/node_modules`, `qa/reports`, `qa/test-results`), kein Stash.
- **Referenzen aufgelöst (Klarstellung D-049):** `9060168…`, `76575b053cf01b6e53b2c2ff84a6ddc779d09823`, `0d288bf13346e39e41b8c8e2efce62c54100c4ed`, `d5062817480c4ffa94b25e251f9f18e27d00b3c2` und `1dfd105…`.
  - Jede SHA löst als Commit exakt auf sich selbst auf.
  - `d506281` ist Vorfahre von main.
  - `76575b0` und `0d288bf` sind Vorfahren des Prüfstands.
- **Playwright-Version aus `qa/package-lock.json`:**
  - `@playwright/test`, `playwright` und `playwright-core` jeweils **1.63.0**; die installierte Version ist identisch.
  - Integrität (lockfile): `playwright` `sha512-+7ziBLidS4NaNCdt57SUDT+wYmmd5fmiQejUic/kb+YsYSCPyOOE9sebzMjNmQrsnNpDJqd4WHvV/8lfKfUDUg==`.
- **Commit und Push:**
  - Vor dem Commit Branch geprüft.
  - Vor dem Push Branch, Ziel-Remote und Remote-Kopf geprüft (Remote `9060168…`, Push `9060168..1531b00`, kein Force-Push).
  - Kein Hard-Reset, keine Löschung und kein Branchwechsel im Repository.
  - Temporäre Klone lagen nur unter `/tmp`.
- **main:** In dieser Bearbeitung habe ich nichts auf main geändert.

## 4. Geänderte und neue Dateien (`9060168..1531b00`: 30 Dateien; danach nur Berichtsdateien)

| Datei | Art | Bezug |
|---|---|---|
| `qa/tools/manifest-lib.mjs` | geändert | B01: Kanonisierung, Bindung, historischer Stand, volle SHAs |
| `qa/tools/check-manifest.mjs` | geändert | B01: historischer Stand und Gegenprobe, `--base`/Belege nur als exakt auflösbare volle SHA, Hash-Spalte |
| `qa/tools/report-lib.mjs` | geändert | B02: Validierung nach Typdefinitionen 1.63.0; `reportFigures` liefert Dauer und Ergebniszeiten (B03) |
| `qa/tools/ci-gate.mjs` | geändert | B03: Zeitkonsistenz mit fester Toleranz |
| `qa/tools/selftest-summary.mjs`, `selftest-ci-gate.mjs`, `selftest-manifest.mjs` | erweitert | Fixtures an das Typformat angepasst, neue Fälle |
| `docs/handover/WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs` | neu | Reproduktion B03 und B01-T03 mit gebundenem Beleg |
| `docs/handover/WO-003-INTEGRATION-QS-02-selftest-zuordnung.md` | neu | Einzelfallzuordnung 132/81/neu |
| `docs/handover/WO-003-INTEGRATION-QS-02-belege/` | neu (21 Dateien in `1531b00`, dazu `ci-lauf-49045086153.txt` im Berichtscommit) | unveränderte Skripte vom 12.12.2026, Rohprotokolle vorher/nachher, Selbsttestprotokolle, Zuordnungsskripte, Validierung realer Berichte, Typdefinitions-Prüfsummen, CI-Auszug |
| `docs/handover/WO-003-INTEGRATION-QS-02.md` | neu | dieser Bericht |

Unverändert gegenüber `9060168` [N]: die acht Anwendungsdateien (Abschnitt 13), `qa/qa-manifest.json`, `qa/tests/**`, `qa/manifest-changes.json`, `qa/a11y-baseline.json` und `.github/workflows/qa.yml`.

## 5. QS-NP-B01: Bindung der Bestätigung an den Änderungsdatensatz [N]

### Kanonisierung (`cc.mc-record/1`, `manifest-lib.mjs`)

- **Datensatz:** `{ v, id, type, base, before, after, decision, decisionExcerpt, authorization }`.
  - `before`/`after`: `null` oder `{ title, category, scope, inManifest }`.
  - `category` ist das Präfix des Titels (F/B/R/L/I).
  - `scope` ist die **effektive** Browsergeltung („alle Browser“ oder „chromium-only“) aus dem zugehörigen Manifest. Für `before` ist das das Referenzmanifest `0d288bf`, für `after` das Manifest des jeweiligen Stands.
  - `base` ist die vollständige SHA des Referenzstands `0d288bf13346e39e41b8c8e2efce62c54100c4ed`.
  - `decisionExcerpt` wird mit zusammengefassten Leerzeichen geführt, `authorization` als Text oder `null`.
  - `rationale` und `review` gehören nicht zum Datensatz: Sie beschreiben bzw. bestätigen ihn.
- **Serialisierung:** JSON ohne Leerraum, Objektschlüssel rekursiv nach Codepunkten sortiert, Texte in Unicode-NFC, UTF-8. `recordSha256` ist der SHA-256-Wert (hex) dieser Serialisierung.

### Bindungsregeln

1. **Historischer Beleg** (`CONFIRMED_RECORDS_EVIDENCE` = Kims Prüfbericht `docs/reviews/WO-003-INTEGRATION-KIM.md` @ `d5062817480c4ffa94b25e251f9f18e27d00b3c2`, D-046):
   - Er trägt nur Datensätze des bestätigten Stands `CONFIRMED_RECORDS_REF` = `76575b053cf01b6e53b2c2ff84a6ddc779d09823`.
   - Der kanonische Hash des aktuellen Datensatzes muss exakt dem historischen entsprechen.
   - Der historische Datensatz wird bei jedem Lauf aus `76575b0:qa/manifest-changes.json` gebildet, mit `0d288bf:qa/qa-manifest.json` (before) und `76575b0:qa/qa-manifest.json` (after).
2. **Jeder andere Beleg:** Der wörtlich belegte Auszug aus Prüfbericht oder Entscheidung muss den kanonischen Datensatzhash nennen (D-048: „Künftige Bestätigungsnachweise müssen den kanonischen Datensatzhash nennen“). Ein Hash nur im veränderlichen Register genügt nicht.
3. **Gegenprobe:** SHA-256 über die sortierte Liste `{id, recordSha256}` des bestätigten Stands = `9c5721aed3e6b793d8793f2e11f717ff0f8903b205a3ed36036ce3e2eba2469b` (Konstante `CONFIRMED_RECORDS_SET_SHA256`). Bei Abweichung oder nicht verfügbarem Stand endet der Lauf mit Exit 2 (kein Freigabelauf).
4. **Geltungsbereich:**
   - Die Regeln gelten in `checkChangeRegistry`, in `checkMandatoryKept` (Integrationsreferenz `76575b0` und jede `--base`) und sinngemäß für AB- und Anker-Einträge (`cc.register-record/1`).
   - Jede Abweichung wird mit den abweichenden Feldern gemeldet: Zuordnung, Typ, Scope, Kategorie, Referenz oder Entscheidungsbezug.
5. **Vollständige SHAs (Klarstellung D-049):**
   - Beleg-Commits müssen eine 40-stellige SHA sein, die exakt auflöst und Vorfahre von main ist; sonst gilt die Bestätigung als nicht belegt.
   - Anker und `--base` müssen ebenfalls eine 40-stellige, exakt auflösbare SHA sein; sonst Exit 2.
   - Die CI übergibt `--base` bereits als volle SHA (vorheriger Push-Kopf, Merge-Basis).

### Hashwerte MC-001 bis MC-018 am bestätigten Stand 76575b0 [N]

Gleich im Abschlussstand und in der CI (Hash-Spalte in `check-manifest-mit-testliste.txt` bzw. im CI-Auszug):

| ID | recordSha256 |
|---|---|
| MC-001 | `0556e26838006b2bd9dce25c2ab0c35a10dc31edcdd6350b01736f8263a62217` |
| MC-002 | `43a47b08b946aabd30651f599f282a18dd9957b2e068d36fe89142658712cdbe` |
| MC-003 | `07a83d5725a435b747f26c30c0e61b53b7f0c4979b6e1f76e2b222306425cca1` |
| MC-004 | `01b186ab4c59687a8dfeab3ae0b47dcf94d32100955cc1a74a41a428dd69a8b8` |
| MC-005 | `57d164cea8a3306e06f40b3a094ea4ac234e7ae7ae7c0a9135e5efbfbb2eadcb` |
| MC-006 | `892d1af40df099d5f9b6a081ff0057d28ceb19ef8c45165a11fc73a48e9f9423` |
| MC-007 | `c75c7e919c58ef0b414cee45d82e135aa8509ebef2c8ef4e5868d7a554bf316f` |
| MC-008 | `4462a535edb924f4b6f726018f799f45e788a51d9d5eab372c0c5b6e310dedbb` |
| MC-009 | `27b5be31a17a0eb9c4ec4d5c493e4e7642d5c1b1e67fcd61029fcdaf6a867b2b` |
| MC-010 | `0a0c46c798fb1163b8f2766e5f1085beddb1c11b0581db7f747b50d2bf69935d` |
| MC-011 | `dba7226090d7f2b1eee6b7ae7d93836d50649453c48bdf6efa481e03c99111a0` |
| MC-012 | `6ca6239be00d66f23942932c883bcf4cb0e3c383f5f13c1338bb277566ddc461` |
| MC-013 | `f84eb7fd88052067d72c555eada3dff5703fc3133399287281e78d63c4f58391` |
| MC-014 | `c2f353cc4b832e8b0cbf4a25bc7e4ce04fe804b1452153515194df0b3a6950e8` |
| MC-015 | `bc36cc3fd47aaa272dc80027397fd8bf4af8e602b1aa05c983ab618a71d310f4` |
| MC-016 | `8a43e2747384091bc904ca64b712ae7feffb32e0013a36e548373125e755e877` |
| MC-017 | `c0cf4c17031557dd65f5eefabebbef2c400da50dd14c5b3aabe4966b33bdc907` |
| MC-018 | `89ef1c8a777ad6d8ac684ca6779cf057ffa741ab721dfec96f24897d02f18781` |

Ich habe keine neue Bestätigung konstruiert. MC-001 bis MC-018 werden weiterhin ausschließlich durch Kims historischen Beleg getragen.

### Bewertung B01

| Test | Erwartung | vorher (9060168) | nachher |
|---|---|---|---|
| B01-T01a/b isoliert (12.12-Skript) | Ablehnung | angenommen | **abgelehnt** |
| B01-T01 integriert (Nachfolger MC-001/002 vertauscht) | Ablehnung | Exit 0 | **Exit 1** („Datensatz weicht vom bestätigten Stand … ab; abweichend: after“) |
| B01-T02 isoliert | Ablehnung | angenommen | **abgelehnt** (auch `checkMandatoryKept`) |
| B01-T02 integriert (MC-003 für Wegfall von F-13 maus umgewidmet, inkl. Testlistenabgleich) | Ablehnung | Exit 0 | **Exit 1** (Register, Integrationsreferenz und `--base` melden den Wegfall) |
| B01-T03 integriert (unveränderter Stand) | Annahme | Exit 0 | **Exit 0** |
| B01-T03 isoliert, gebundener Beleg (Ergänzungsskript) | Annahme | angenommen | **angenommen** |
| B01-T03 isoliert, ungebundener Beleg (unverändertes 12.12-Skript) | – | angenommen | **abgelehnt**, siehe unten |

**Wichtig zur Einordnung [N]:** Das unveränderte Skript `b01.mjs` vom 12.12.2026 baut für T03 eine *synthetische künftige* Bestätigung, deren Beleg keinen Datensatzhash nennt. Nach der verbindlichen Regel aus D-048 muss eine solche Bestätigung abgelehnt werden. Deshalb meldet das Skript nachher für isoliert T03 „ABGELEHNT (erwartet: Annahme)“.

- Derselbe Datensatz mit einem Beleg, der den Hash nennt, wird angenommen: `ergaenzung-nachher.txt` und Selbsttest „B01-T03 Gebundener Datensatz (Hash im Beleg) unverändert → gültig“.
- Der echte, historisch bestätigte Bestand (integriert T03) wird angenommen.

Ich werte das als regelkonform und nicht als Abweichung von den Abnahmekriterien. **Kim bitte ausdrücklich prüfen, ob diese Lesart des Kriteriums „T03 annehmen“ zutrifft.**

## 6. QS-NP-B02: Vollständige Berichtsvalidierung [N]

### Formatgrundlage

- Playwright 1.63.0 laut `qa/package-lock.json`.
- Offizielle Typdefinitionen `node_modules/playwright/types/testReporter.d.ts` (SHA-256 `0304f69294f8221b82ec6b4c75511dd6d824f04b1a0999409c79931cd33219e3`) und `test.d.ts` (`0c45393d79498d440f99e8eb10d93609742f073dfc631feab5ab0f1a6b21c056`).
- Maßgebliche Typen: JSONReport, JSONReportSuite, JSONReportSpec, JSONReportTest, JSONReportError, JSONReportTestResult, JSONReportTestStep, JSONReportSTDIOEntry, TestError, Location, TestAnnotation, TestStatus.

### Abgleich mit realen Berichten

- Im neuen CI-Lauf `49045086153` haben qa-summary und ci-gate die realen Berichte aller drei Browser mit der neuen Validierung geprüft: alle gültig, keine Ablehnung.
- Lokal liegen zwei reale 1.63-Berichte vor (`reale-lokale-berichte-validierung.txt`): 0 Befunde.
- Feldinventar der realen Berichte, darunter `error.location`, `errors[].location`, `errorLocation`, Anhänge mit `path` und Annotationen mit `location`: alles entspricht den Typen.

### Prüfumfang (`report-lib.mjs`, Kopfkommentar)

- **Pflichtfelder nach Typdefinition:** Suite, Spec, Test, Result und stats.
- **Elementweise Prüfung:**
  - `stdout`/`stderr` (genau `{text}` oder `{buffer}` als Text)
  - `attachments` (`name` und `contentType` als Text, `path`/`body` optional als Text)
  - `result.errors[]` als JSONReportError (`message` Pflicht)
  - `error`/Wurzel-`errors` als TestError mit rekursivem `cause` (Tiefe höchstens 20)
  - `location`/`errorLocation`/Annotation-`location` als Location (`file` Text, `line`/`column` nichtnegative Ganzzahl)
  - `steps` rekursiv, `shardIndex`
- **Kein pauschales Ablehnen:** Zusätzliche, nicht typisierte Felder führen nicht zur Ablehnung.

**Bewusste Grenze [N]:** Bei `config.projects[]` sind nur `name` und `retries` erforderlich. Die übrigen Konfigurationsangaben laut Typ (`outputDir`, `repeatEach`, `metadata`, `id`, `testDir`, `testIgnore`, `testMatch`, `timeout`) beeinflussen die Auswertung nicht. Sie werden geprüft, wenn sie vorhanden sind (`id` muss dem Namen entsprechen); ihr Fehlen allein führt nicht zur Ablehnung. Die übrigen FullConfig-Felder werden nicht ausgewertet. Mit dieser Abgrenzung bleibt der gültige Ausgangsbericht B02-T04 des 12.12-Skripts angenommen.

### Bewertung B02 (unveränderte Skripte `b02.mjs`, `b02b.mjs`)

| Test | Erwartung | vorher | nachher |
|---|---|---|---|
| B02-T01 `stdout: [null]` | Ablehnung | angenommen; summary/gate konnten grün werden | **abgelehnt**; summary Exit 1, gate Exit 1 |
| B02-T02 ungültiger Anhang | Ablehnung | angenommen | **abgelehnt**; summary Exit 1, gate Exit 1 |
| B02-T03a `error.location` falsche Typen | Ablehnung | angenommen | **abgelehnt**; gate Exit 1 |
| B02-T03b `errorLocation` falsche Typen | Ablehnung | angenommen | **abgelehnt**; gate Exit 1 |
| B02-T04 gültiger Bericht | Annahme | angenommen | **angenommen**; gate grün, reguläre Testfehler ausgewertet |

Bei ungültigen Eingaben gab es keine Stacktraces. Weitere Varianten (fehlende Felder, falsche Typen, Verschachtelung, gültige Alternativen) decken 35 neue Fälle in `selftest-summary` und 3 in `selftest-ci-gate` ab.

## 7. QS-NP-B03: Zeitkonsistenz [N]

### Regel (`ci-gate.mjs`)

- Für jeden Browser gilt:
  - `jobStartedAt − T ≤ stats.startTime`
  - `stats.startTime + stats.duration ≤ metaWrittenAt + T`
  - Der Berichtsbeginn liegt nicht nach `metaWrittenAt + T`.
- Jedes Ergebnis muss nach Job- und Berichtsbeginn beginnen und vor Berichtsende bzw. dem Schreiben der Metadaten enden (je ± T).
- Einheiten und Typen:
  - Zeitstempel als ISO 8601 **mit Zeitzone**
  - Dauer in Millisekunden, endlich und ≥ 0; die Typprüfung der Dauer erfolgt bereits in `report-lib`
  - `jobStartedAt ≤ metaWrittenAt`

### Toleranz `TIME_TOLERANCE_MS = 2000` (fest im Werkzeug, vorab festgelegt)

- **Begründung:**
  - Alle verglichenen Zeitstempel stammen aus demselben Job auf demselben Runner, also von einer Uhr ohne Abweichung zwischen Rechnern.
  - Die Reihenfolge ist kausal: Jobbeginn → Playwright-Start → Playwright-Ende → Metadaten.
  - Die Toleranz deckt nur Rundung, Millisekundenauflösung und die Abweichung zwischen monotoner und Wanduhr ab.
- **Beobachtet vor der Festlegung:** Lauf `49027169306` (Job-Logs): Playwright-Ende → Metadaten ≈ 0,3 s.
- **Bestätigt im neuen Lauf `49045086153`** (ausgegeben vom Gate):

| Browser | Beginn nach Jobbeginn | Ende vor Metadaten |
|---|---|---|
| chromium | 45,725 s | 0,274 s |
| firefox | 23,560 s | 0,375 s |
| webkit | 53,381 s | 0,268 s |

- Die Toleranz wird nie anhand des geprüften Berichts erweitert. Eine Toleranzangabe im Bericht wird ignoriert; das deckt ein eigener Selbsttest ab.
- Die frühere Toleranz von 60 s (nur Berichtsbeginn geprüft) ist ersetzt.

### Bewertung B03 (`WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs`)

| Fall | Erwartung | vorher | nachher |
|---|---|---|---|
| Reproduktion: Jobbeginn 10:00, Berichtsbeginn 10:00:30, Dauer 60 min, Metadaten 10:05 | rot | Exit 0 (grün, Lücke reproduziert) | **Exit 1** |
| Gültiger Kontrollbericht | grün | Exit 0 | **Exit 0** |
| Ende = Metadaten + 2000 ms | grün | Exit 0 | **Exit 0** |
| Ende = Metadaten + 2001 ms | rot | Exit 0 | **Exit 1** |

Zusätzlich in `selftest-ci-gate` (16 neue Fälle):
- Beginn genau 2000 ms bzw. 2001 ms vor Jobbeginn
- Beginn nach den Metadaten
- ungültige Dauer (negativ, nicht endlich, Text)
- Ergebnis endet nach den Metadaten, beginnt vor dem Jobbeginn oder endet nach dem Berichtsende
- Zeitstempel ohne Zeitzone (Metadaten und Bericht)
- Toleranzangabe im Bericht wird ignoriert

## 8. Reproduktion vor und nach der Korrektur [N]

- **Skripte vom 12.12.2026, unverändert** (SHA-256 identisch mit dem Reproduktionsbericht):
  - `b01.mjs` `038695f29d6f864c8d480339459f3a27c9e8e00b3acd137a96725a7af590b3a0`
  - `b02.mjs` `56e9ef63133f96726e53a2b1ecfb32ad2e8ed10660dde7a7f1ff75ad4553a413`
  - `b02b.mjs` `1b9fb62904d15e0b9e74f3cf3848bdc37e92b7ca1a909192132be52f63cd8ecd`
- **Ergänzungsskript:** `WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs` `eb3a7c267b829ec379456c14dca6f1940e10a78ea45cef1db97ce438ea9be1c1`.
- **„vorher“:** frischer Klon von GitHub, Stand `9060168`.
- **„nachher“:** frischer Klon `9060168` mit dem Werkzeugstand von `1531b00` (`qa/tools/*.mjs` kopiert und lokal committet; dabei wurde nichts gepusht).
- **Rohprotokolle:** `b01-|b02-|b02b-|ergaenzung-` jeweils `vorher-9060168.txt` und `nachher.txt`.

```
node b01.mjs <klon>   node b02.mjs <klon>   node b02b.mjs <klon>
node docs/handover/WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs <klon>
```

## 9. Selbsttests [N]

| Werkzeug | an 76575b0 | an 9060168 | jetzt | davon neu (B01/B02/B03) | lokal | CI (Job `150860412537`) |
|---|---|---|---|---|---|---|
| selftest-summary | 74 | 101 | 136 | 35 (B02) | bestanden | bestanden |
| selftest-ci-gate | 20 | 40 | 59 | 19 (16 B03, 3 B02) | bestanden | bestanden |
| selftest-manifest | 27 | 58 | 86 | 28 (B01) | bestanden | bestanden |
| selftest-a11y | 11 | 14 | 14 | 0 | bestanden | bestanden |
| **Summe** | **132** | **213** | **295** | **82** | | |

- Alle 213 Fälle aus `9060168` sind namensgleich erhalten. Die 132 ursprünglichen sind enthalten; drei davon wurden bereits in der Nachbesserung D-047 umbenannt, die Zuordnung ist ausgewiesen.
- Einzelfallzuordnung mit Herkunft und Änderung je Fall: `WO-003-INTEGRATION-QS-02-selftest-zuordnung.md`. Erzeugt mit `belege/extract.mjs` und `belege/mapping.mjs` aus den Protokollen an `76575b0`, `9060168` und jetzt.
- Angepasst habe ich nur Fixtures und Meldungen, ohne die erwarteten Exitcodes zu ändern:
  - Fixtures an die Pflichtfelder der Typdefinition vervollständigt.
  - Zwei Positivfälle in `selftest-manifest` nennen nun den Datensatzhash im Beleg (Regel D-048).
  - Vier erwartete Meldungen präzisiert: „vor dem Jobbeginn“, „an den Datensatz gebundene“ (zwei Fälle), vollständige SHA.
- `check-manifest.mjs` mit Testlistenabgleich lokal: Exit 0, formal gültig (`check-manifest-mit-testliste.txt`).
- secretlint über die geänderten Werkzeuge und Belege: ohne Befund.

## 10. CI-Lauf [N]

Beleg: `ci-lauf-49045086153.txt`.

**Lauf `49045086153`** (Commit `1531b00701cc9c294310edf0e3aab9e7f819dbfc`, push, Versuch 1):

- **Jobs:** Selbsttests `150860412537` ✅, chromium `150860412898` ✅, firefox `150860412779` ✅, webkit `150860412738` ✅, Vorschau `150860412688` ✅, Gesamtstatus `150863110051` (❌, wie erwartet).
- **Ergebnisse:** F 222/222, L 10/10, B 0/30, R 0/12 (R-01 0/6, R-02 0/6), I 48 informativ.
  - **232 von 274** Pflichtausführungen bestanden, 42 rot, 0 nicht ausgeführt.
  - Gesamtstatus **rot** (qa-summary Exit 1), CI-Gate **grün** (Exit 0, reguläre Testfehler).
  - Das entspricht exakt der Erwartung; es gab keine Abweichung.
- **Manifestprüfung in der CI:**
  - Gegenprobe `9c5721ae…` ✓
  - 80/80 (`0d288bf`) und 98/98 (`76575b0`) Pflichtprüfungen erhalten
  - AB-001 mit 96 Kennungen, 0 zusätzlich
- **Laufmetadaten** (`cc.run-meta/2`):

| Browser | jobStartedAt | metaWrittenAt | reportSha256 |
|---|---|---|---|
| chromium | 00:20:34.111Z | 00:27:11.570Z | `0b72eb3e…` |
| firefox | 00:20:28.684Z | 00:27:21.127Z | `afa3ed1c…` |
| webkit | 00:20:33.641Z | 00:29:16.800Z | `e80abe42…` |

- **Artefakte** (Digest laut GitHub): qa-report-chromium `16646962657` `sha256:131b843f6378f21cbc3c3f6076df7006528ed76d988d8dc73f7b13f87c211d79`, qa-report-firefox `16647177283` `sha256:69bb7a53648a738749925d10c402641ebd170253f0fded43e7eb83fd6b7512b2`, qa-report-webkit `16647211353` `sha256:a9ebd4b4a413a21aaf41b56fd2d455c1c68b6302aa66eb8b960f29dce05c8b56`.

Der Push dieses Berichts (nur Dokumentation) löst einen weiteren CI-Lauf aus. Dessen Ergebnis melde ich gesondert.

## 11. Ausgeführte Befehle (Auswahl)

```
git fetch origin; git rev-parse --verify <sha>^{commit}; git merge-base --is-ancestor …
node tools/selftest-summary.mjs | selftest-ci-gate.mjs | selftest-manifest.mjs | selftest-a11y.mjs   (in qa/)
node tools/check-manifest.mjs            (mit Testliste, in qa/)
node <belege>/b01.mjs|b02.mjs|b02b.mjs <klon>; node docs/handover/WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs <klon>
node <belege>/extract.mjs; node <belege>/mapping.mjs <ausgabe.md>
qa/node_modules/.bin/secretlint --secretlintrc qa/.secretlintrc.json …
gh run view 49045086153; gh api repos/nileshgracias/ComputerCampus/actions/jobs/<id>/logs
```

## 12. Prüfsummen (SHA-256) der Werkzeuge am Korrekturcommit

| Datei | SHA-256 |
|---|---|
| `qa/tools/manifest-lib.mjs` | `1f32ddfb017ed37467ed21980286ea4a668998c1fec5ebb6d8b03389142b01ce` |
| `qa/tools/check-manifest.mjs` | `e622aff66759e1fb13054c667bad472361817a12055e7c972a64542782aeba94` |
| `qa/tools/report-lib.mjs` | `3468f0f4aa520519cd8642536c59e6752499d0ac12150546348310cbd50b0f3c` |
| `qa/tools/ci-gate.mjs` | `47d1f46c61516597efe9edd3db215dc7bf5db5d2496dbf9c27266db08216b3d6` |
| `belege/extract.mjs` | `da5e60d857dbcc264430ccf2b430b939eb35d51e91fbdad5450f960a4a583010` |
| `belege/mapping.mjs` | `2022044d108b6bcc12172f4b3d703d989851a61e33ce30ef3d66c491011a8be2` |

## 13. Unveränderte Anwendungsdateien [N]

Die Blob-SHAs sind in `9060168` und `1531b00` identisch:

| Datei | Blob-SHA |
|---|---|
| index.html | `311a4e4f4606eaa81627825196b6458028210a0b` |
| js/app.js | `528f94ce6fbdf8d82c2bd5855ebae2977265f93e` |
| css/style.css | `0e507b76748e0cb0b8db1bcdd8328fbf4af85113` |
| games/index.html | `498dbe532c0ea1cb4cd8550d5c05fb495f56efa2` |
| games/maus/index.html | `aa717a7736a5e1d0f51c3754c56aa2b4361263d2` |
| games/touchpad/index.html | `c414727d42b6ea3eb55eb55964160b839d40da7b` |
| games/tastatur/index.html | `f179d59fef12b817c02708a5ae0ee69663745328` |
| games/tipp-rennen/index.html | `206c3102898e4377a01082a394d9dd268fee6ee8` |

Ebenfalls unverändert: Manifest (114 Einträge, 98 Pflicht), Testfälle, Register und AB-001 (`git diff --quiet 9060168 -- …`).

## 14. Abweichungen, eigene Fehler und Einschränkungen

- **Eigener Fehler (behoben):** Den CI-Auszug `belege/ci-lauf-49045086153.txt` hatte ich im ersten Berichtscommit `4467dd1` nicht aufgenommen; er folgt im nächsten Commit.
- **Eigener Fehler (vor dem Commit behoben):** Die Hash-Formatprüfung der Bindung hatte zunächst das 40-stellige SHA-Muster statt 64 Hexzeichen verwendet. Dadurch wurden alle Bestätigungen abgelehnt (rot, nicht grün). Ich habe das vor dem Commit korrigiert.
- **Lesart von B01-T03 isoliert:** siehe Abschnitt 5, **Prüfung durch Kim erbeten**.
- **Grenze bei `config.projects[]`:** siehe Abschnitt 6.
- **[A] Vertrauensgrenze (unverändert, QS-INT-006):** Bezugsstand, Gegenprobe und Toleranz sind Konstanten im Werkzeug desselben Repositorys. Wer Werkzeug und Konstanten gemeinsam ändert, kann die Prüfung umgehen; zum Beispiel könnte `CONFIRMED_RECORDS_REF` auf einen neuen Commit mit verändertem Register und neuer Gegenprobe zeigen. Schutz bieten erst serverseitige Maßnahmen.
- **[A] Zeitstempel:** Die SHA-256 und die Zeitstempel der Metadaten sind keine unabhängige kryptografische Herkunftsbestätigung. Sie stammen aus demselben Job.
- **[A] Rohartefakte:** Artefakt-ZIPs konnte ich in dieser Umgebung nicht herunterladen. Die Gültigkeit der realen Berichte aller drei Browser ist über die Validierung im CI-Lauf belegt, die lokale Nachvalidierung über zwei lokal vorhandene reale 1.63-Berichte.
- **Älteres Reproduktionsskript:** `docs/handover/WO-003-INTEGRATION-QS-repro.mjs` (D-047) habe ich nicht angepasst. Seine Fixtures entsprechen nicht dem jetzt geforderten Typformat; seine Positivfälle wären mit dem neuen Werkzeugstand rot. Das historische Ergebnis bleibt in `WO-003-INTEGRATION-QS-repro-results.md` dokumentiert.
- **Lokale Playwright-Läufe:** Playwright-Browser sind lokal nicht installiert. Die Browserausführung ist durch die CI belegt.

## 15. Nicht ausgeführte Prüfungen

- Lokaler Browserlauf (keine Browser installiert)
- Herunterladen der Artefakt-ZIPs (blockiert)
- Negativlauf per workflow_dispatch: nicht erforderlich, weil der Workflow unverändert ist und der Nachweis aus D-047 (Lauf `49025749377`) weiter gilt
- Inhaltliche Gleichwertigkeitsprüfung (Rolle Kim)

## 16. Offene Punkte [O]

- QS-INT-005: R-02, verzögerte Doppelklickwertung
- QS-INT-006: serverseitige Absicherung von Werkzeug und Konstanten, Branch-Schutz, CODEOWNERS, Pflichtstatusprüfungen
- AB-001: abschließende Bestätigung (Kim)
- Lesart B01-T03 isoliert (Abschnitt 5)
- WO-004, R-01

## 17. Übergabeempfehlung

QS-NP-B01 bis QS-NP-B03 sind nach meiner technischen Prüfung umgesetzt:
- Alle drei Lücken waren vor der Korrektur reproduzierbar und sind danach geschlossen.
- Gültige Fälle und reale Berichte aller drei Browser werden weiter korrekt bewertet.
- Alle 213 bestehenden Selbsttests bleiben bestanden, 82 sind ergänzt.
- Die CI liefert exakt die erwarteten Werte (232/274, Gesamtstatus rot, CI-Gate grün).
- Anwendung, Manifest, Testfälle, Register, AB-001 und Workflow sind unverändert.

Ich empfehle die Übergabe an Kim zur unabhängigen QS (NP-01 bis NP-12 erneut bewerten), insbesondere:
- die Kanonisierung und Bindung (Abschnitt 5) einschließlich der Lesart von B01-T03 isoliert
- die Abgrenzung bei `config.projects[]` (Abschnitt 6)
- die Toleranzbegründung (Abschnitt 7)

Die Abnahme liegt bei Nilesh. Ein Merge nach main ist nicht Teil dieses Auftrags.
