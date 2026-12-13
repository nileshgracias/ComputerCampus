# Übergabebericht WO-003-INTEGRATION-QS-03 (D-051, D-052)

Verfasser: Claude Code · Datum: 13.12.2026 · Branch: `integration/wo-002-wo-003`
Zur unabhängigen QS durch Work und zur fachlichen Bewertung durch Kim; die Abnahme liegt ausschließlich bei Nilesh. Dieser Bericht enthält keine Freigabe.
Kennzeichnung: **[N]** nachgewiesen · **[A]** Annahme / nicht unabhängig nachgewiesen · **[O]** offen. Belege: `docs/handover/WO-003-INTEGRATION-QS-03-belege/`.

## 1. Auftrag, Grundlage, Commits

- **Freigaben:** fachlich D-051, technisch D-052, Startsignal von Nilesh am 13.12.2026.
- **Umfang:** ausschließlich B02 (Restbefund `config.projects[]`), Abnahmekriterien NK-01 bis NK-12.
- **Gelesen (main `e3736f2bf12e4221e8ed21892d96af5c13a57579`):** CLAUDE.md, PROJECT_STATUS, DECISION_LOG, REQUIREMENTS und `docs/work-orders/WO-003-INTEGRATION-QS-03.md`.

| | Commit |
|---|---|
| Ausgangscommit | `3aa2cf01e1de53c94e71818b7efeaf6d720698dd` |
| **Prüfrelevanter Stand** (Werkzeuge, Selbsttests, Belege) | `ba0258b5af91a03316c17a38cd4a5f7af82082ee` |
| Berichtscommit | der Commit, der diesen Bericht und `belege/ci-lauf-49157983054.txt` hinzufügt (nur `docs/handover/`, siehe Abschnitt 10) |
| main (von mir nicht verändert) | `e3736f2bf12e4221e8ed21892d96af5c13a57579` |

**Gemeldete Auffälligkeiten in der Dokumentation (nicht von mir geändert):**
- In `docs/PROJECT_STATUS.md` beschreibt der Abschnitt „Aktueller verbindlicher Stand“ noch den Stand vor D-052. Der Text zu D-052 steht unter „Historische Statusmeldungen“.
- Im DECISION_LOG steht D-052 zweimal.

## 2. Abhängigkeiten und Bearbeitungsweise (D-050)

| Paket | Aufgabe | Voraussetzung | Bearbeitungsweise / Ergebnis |
|---|---|---|---|
| AP-01 | Repository/Remote, Branch, Ausgangscommit, Arbeitsbaum, main-Dokumente, Lockfile | Startsignal | sequenziell, bestanden (`ap01-prozessvorpruefung.txt`) |
| AP-02 | acht isolierte Reproduktionen am Ausgangsstand | AP-01 | sequenziell; Lücke reproduziert: 8/8 Berichte angenommen (`repro-vorher-3aa2cf0.txt`) |
| AP-03 | Validierung in `report-lib.mjs`, notwendige Selbsttest-/Fixture-Anpassungen | AP-02 | sequenziell; Fixtures brauchten keine Ergänzung, eine Assertion umgekehrt (Abschnitt 6) |
| AP-04 | Einzeltests, Regressionen B01/B03, vollständige Selbsttests | AP-03 | sequenziell; Reproduktion nachher 41/41, Selbsttests 344/344, Regressionen unverändert |
| AP-05 | vollständige CI | AP-04, Commit `ba0258b` | ein Push, keine konkurrierenden Pushes während des Laufs; Lauf `49157983054` vollständig ausgeführt |
| AP-06 | Übergabe und Nachweise | AP-05 abgeschlossen | Berichtscommit erst nach Abschluss von AP-05 gepusht |

**Ausführungsdetails:**
- **Reihenfolge innerhalb von AP-04:**
  - Die vier Selbsttests liefen nacheinander; jeder nutzt eigene temporäre Verzeichnisse.
  - Die Vorher-/Nachher-Läufe der Reproduktion liefen in getrennten, frischen Klonen unter `/tmp`.
  - Nichts lief parallel.
- **Blocker:** keine.
- **Unerwartete Fehler:** einer, siehe Abschnitt 11.

## 3. NK-01: Pflichtfelder und Typgrundlage [N]

- **Typgrundlage:**
  - Lockfile `qa/package-lock.json`: `@playwright/test`, `playwright` und `playwright-core` jeweils 1.63.0 (Integrität in `ap01-prozessvorpruefung.txt`), installiert 1.63.0.
  - `node_modules/playwright/types/testReporter.d.ts` (SHA-256 `0304f692…19e3`) definiert `JSONReport.config.projects` als `{ outputDir: string, repeatEach: number, retries: number, metadata: Metadata, id: string, name: string, testDir: string, testIgnore: string[], testMatch: string[], timeout: number }[]`.
  - `test.d.ts` (`0c45393d…c056`) definiert `Metadata = { [key: string]: any }`.
  - Erzeugung im JSON-Reporter (`lib/runner/index.js`, Funktion zum Serialisieren der Projekte):
    - `id` = interne Projekt-ID: Name, bei doppelten Namen Name plus Zahl
    - `testIgnore`/`testMatch` über `serializePatterns` (jedes Muster per `toString()`, reguläre Ausdrücke z. B. als `/x/i`)
- **Umsetzung (`qa/tools/report-lib.mjs`):**
  - `PROJECT_FIELDS` enthält alle zehn Felder.
  - Fehlt eines, meldet die Prüfung „Projekt X: Pflichtfeld F fehlt“, und der Bericht ist ungültig.
  - Die bestehenden Typprüfungen und `name`/`retries` bleiben unverändert.
- **Begründete Einschränkungen (unverändert seit D-047, im Kopfkommentar dokumentiert):**
  - `id` = `name`: entspricht der Playwright-Vergabe bei eindeutigen Namen. Doppelte Projektnamen wären für die Browserzuordnung mehrdeutig.
  - `retries` = 0: verbindliche Wiederholungszahl.
  - `repeatEach` muss Ganzzahl ≥ 1 sein. Playwright selbst akzeptiert jede Zahl ≥ 0; 0 oder Bruchteile haben für die verbindliche einmalige Ausführung jeder Pflichtprüfung keine definierte Bedeutung.

  **Kim/Work bitte bewerten, ob diese Einschränkung bei `repeatEach` begründet bleibt (NK-03).**
- **Zulässige Varianten:**
  - `timeout` 0
  - `metadata` beliebig verschachtelt (kein Array, nicht null)
  - `testIgnore`/`testMatch` als leere Liste, Globmuster oder serialisierte reguläre Ausdrücke
  - `outputDir`/`testDir` als beliebiger Text, auch leer

## 4. NK-02/NK-03/NK-05: Reproduktion vor und nach der Korrektur [N]

**Skript und Aufruf:** `docs/handover/WO-003-INTEGRATION-QS-03-repro.mjs` (SHA-256 `fbae1dc8b5649f4ced964621862b4d2b3865c0a1fc468bb1643ff35c2b18c0a5`):
```
node docs/handover/WO-003-INTEGRATION-QS-03-repro.mjs <klon>
```

**Ausgangslage je Fall (ein Merkmal je Fall):**
- Drei vollständige, gültige Berichte, alle Tests bestanden (Playwright-Exitcode 0). `config.projects` enthält wie in realen Berichten alle drei Projekte.
- Verändert wird nur der firefox-Eintrag im firefox-Bericht. chromium und webkit bleiben byte-identisch.
- Die Prüfsumme in `run-meta-firefox.json` wird aus dem veränderten Bericht neu berechnet.

**Ausgeführt mit:**
- „vorher“: frischer Klon `3aa2cf0`
- „nachher“: frischer Klon `3aa2cf0` mit dem Werkzeugstand von `ba0258b` (nur lokal committet, nichts gepusht)

| Fall | vorher: qa-summary / ci-gate | nachher: qa-summary / ci-gate | Erwartung |
|---|---|---|---|
| K-00 Kontrolle (alle Tests bestanden) | 0 / 0 | **0 / 0** | beide grün ✓ |
| R-01 bis R-08: je eines von `id`, `outputDir`, `repeatEach`, `metadata`, `testDir`, `testIgnore`, `testMatch`, `timeout` entfernt | **0 / 0** (Lücke reproduziert) | **1 / 1** | Ablehnung ✓ |
| T-01 bis T-26: falsche Typen/Strukturen je Feld (u. a. `id` 5/null/`"webkit"`, `outputDir` 5/null/Liste, `repeatEach` `"1"`/−1/null/0/0,5, `metadata` []/null/Text, `testDir` 5/{}, `testIgnore`/`testMatch` Text/[1]/[{}]/[null]/{}/null, `timeout` `"30000"`/−1/null) | 1 / 1 | 1 / 1 | Ablehnung ✓ |
| T-27 bis T-32: gültige Varianten (`repeatEach` 2, `timeout` 0, verschachteltes `metadata`, Regex-Texte in `testIgnore`, leeres `testMatch`, leeres `outputDir`) | 0 / 0 | 0 / 0 | Annahme ✓ |

- **Ergebnis vorher:** 33/41 Fälle erfüllt, nicht erfüllt R-01 bis R-08 (`repro-vorher-3aa2cf0.txt`).
- **Ergebnis nachher:** 41/41 (`repro-nachher.txt`).
- In keinem Fall gab es einen Stacktrace.
- Die Typprüfungen (T-01 bis T-26) griffen schon vorher. Der Befund betraf ausschließlich das Fehlen der Felder.

## 5. NK-04: Gültige synthetische und reale Berichte [N]

- **Synthetisch:** Kontrollbericht K-00 und die gültigen Varianten werden angenommen. Selbsttest „B02-NK04 Positiv: config.projects[] mit allen drei Projekten (wie reale Berichte)“.
- **Real, CI:** Im CI-Lauf `49157983054` haben qa-summary und ci-gate die realen Berichte aller drei Browser angenommen. Reguläre Testfehler wurden korrekt bewertet (je Browser Exitcode 1, 14 unerwartet; CI-Gate grün).
- **Real, lokal:** `results-chromium.json` und `results-formatprobe.json` (Playwright 1.63, je drei Projekte mit 10/10 Feldern) ergeben 0 Befunde (`reale-lokale-berichte-validierung.txt`).

## 6. NK-06/NK-07: Selbsttests und Fixtures [N]

**Fixtures:** Es waren keine Ergänzungen nötig. Alle Bericht-Fixtures (`mkProject` in `selftest-summary`/`selftest-ci-gate`) enthalten seit QS-02 alle zehn Projektfelder.

**Einzige geänderte Assertion:**
- `selftest-summary`: „B02 Positiv: Konfigurationsangaben der Projekte ohne Auswertungseinfluss dürfen fehlen (nur name/retries erforderlich)“ (Erwartung Exit 0) ist jetzt „B02 config.projects[] nur mit name/retries (Restbefund D-051) → abgelehnt“ (Exit 1, Meldung „Pflichtfeld outputDir fehlt“).
- Die Eingabe ist unverändert. Der Fall bildete genau die mit D-051 verworfene Abgrenzung ab.

**Selbsttests:**

| Werkzeug | vorher (3aa2cf0) | nachher | unverändert | geändert | neu |
|---|---|---|---|---|---|
| selftest-summary | 136 | 176 | 135 | 1 | 40 |
| selftest-ci-gate | 59 | 68 | 59 | 0 | 9 |
| selftest-manifest | 86 | 86 | 86 | 0 | 0 |
| selftest-a11y | 14 | 14 | 14 | 0 | 0 |
| **Summe** | **295** | **344** | **294** | **1** | **49** |

- **Neue Fälle:**
  - 9 Fälle mit je einem fehlenden Feld (8 Felder plus `retries`)
  - 22 Fälle mit falschem Typ
  - 7 Fälle mit gültigen Varianten
  - 2 Fälle mit allen drei Projekten (gültig / fremdes Projekt unvollständig)
  - 9 Fälle im CI-Gate: 8 fehlende Felder bei passender Prüfsumme (rot) und eine positive Kontrolle mit allen Tests bestanden (grün)
- **Ergebnis:** Alle 344 Fälle bestehen lokal und in der CI. Entfernt wurde nichts.
- **Einzelfallzuordnung:** `WO-003-INTEGRATION-QS-03-selftest-zuordnung.md`, erzeugt mit `belege/mapping.mjs` (SHA-256 `afcb9e5d5bca7f5b31cb5088888328d063a66c6ac18d2f45dfcdc8e77e92773a`) aus `selftest-*-vorher-3aa2cf0.txt` und `selftest-*-nachher.txt`.

## 7. NK-08: B01/B03 unverändert [N]

- `manifest-lib.mjs`, `check-manifest.mjs`, `ci-gate.mjs` und `qa-summary.mjs` sind byte-identisch mit `3aa2cf0` (`git diff --quiet`, `unveraenderte-dateien.txt`).
- Die Regressionen mit den Skripten aus QS-02 liefern vorher und nachher identische Ergebnisse (`regression-qs02-*`):
  - B01 (`b01.mjs`): T01/T02 abgelehnt, T03 integriert angenommen. Die Bindung an den historisch bestätigten Stand ist unverändert, Gegenprobe `9c5721ae…` ✓.
  - B03 und B01-T03 gebunden (`WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs`): Reproduktion rot, Kontrolle grün, Grenzen +2000 ms grün und +2001 ms rot, T03 gebunden angenommen.
  - Selbsttests `selftest-manifest` (86) und die B03-Fälle in `selftest-ci-gate` bleiben unverändert bestanden.
- **[N] Bekannte Folge von D-051:** Die unveränderten Skripte `b02.mjs`/`b02b.mjs` vom 12.12.2026 nutzen einen Ausgangsbericht, dessen `config.projects` nur `name`/`retries` enthält. Nachher wird dort auch B02-T04 abgelehnt (Befund „Pflichtfeld … fehlt“).
  - Das ist die beabsichtigte Wirkung von D-051, keine Regression.
  - Der gleichwertige vollständige Kontrollbericht (K-00) und reale Berichte werden angenommen.

## 8. NK-09: CI [N]

Lauf `49157983054`: Commit `ba0258b5af91a03316c17a38cd4a5f7af82082ee`, push, Versuch 1, vollständig ausgeführt (`belege/ci-lauf-49157983054.txt`).

- **Jobs:** Selbsttests `151219904435` ✅, chromium `151219904575` ✅, firefox `151219904899` ✅, webkit `151219904653` ✅, Vorschau `151219904824` ✅, Gesamtstatus `151223007475` (❌, wie erwartet).
- **Ergebnisse:** F 222/222, L 10/10, B 0/30, R 0/12 (R-01 0/6, R-02 0/6), I 48 informativ.
  - **232 von 274** Pflichtausführungen bestanden, 42 rot.
  - Gesamtstatus rot (qa-summary Exit 1), CI-Gate grün (Exit 0).
  - Testlistenabgleich formal gültig, 80/80 und 98/98 Pflichtprüfungen erhalten.
  - Das entspricht exakt der Erwartung; es gab keine Abweichung.
- **Laufmetadaten** (`cc.run-meta/2`):

| Browser | jobStartedAt | metaWrittenAt | reportSha256 |
|---|---|---|---|
| chromium | 20:11:42.851Z | 20:18:06.983Z | `022baf3c…` |
| firefox | 20:11:42.814Z | 20:18:30.043Z | `3942eb77…` |
| webkit | 20:11:43.531Z | 20:20:26.221Z | `f857dc83…` |

  Zeitfenster laut Gate: Beginn 23,7 bis 46,6 s nach Jobbeginn, Ende 0,29 bis 0,38 s vor den Metadaten.
- **Artefakte** (Digest laut GitHub): qa-report-chromium `16694618100` `sha256:9de64cc8304f2cffb367324a4bc0963af45aef2fcdcdd29f93986d0ae83b4026`, qa-report-firefox `16695420050` `sha256:0586f98f75bb5bef7f7ba4262566338d5fd9b05675bd633436865bf10997c26b`, qa-report-webkit `16694838006` `sha256:cacf76d401f7cc866f34e59bfdf48945d5e069e29e0c01d2ef524da2306e739d`.

## 9. NK-11: Unveränderte Bestände [N]

- **Anwendungsdateien:** Die acht Dateien sind in `3aa2cf0` und `ba0258b` blob-identisch:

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

- **Weitere Bestände:** `qa/tests/**`, `qa/qa-manifest.json`, `qa/manifest-changes.json`, `qa/a11y-baseline.json` und `.github/workflows/qa.yml` sind unverändert.

## 10. NK-10: Diff, Befehle, Prüfsummen

**Geänderte Werkzeuge und Selbsttests** (`3aa2cf0..ba0258b`; zusammen mit den Belegen 28 Dateien):
- `qa/tools/report-lib.mjs` (SHA-256 `d5bf651aba7c9e236954ecda649ddff4087e376241f5d9b339fbe66fbdd52b84`)
- `qa/tools/selftest-summary.mjs` (`1276b2502e811c23091dc180648d79e1a00d5c9498b3ea0a11448d512f4a6894`)
- `qa/tools/selftest-ci-gate.mjs` (`aed64834928b8484631b3c8b7ff47addcf1d37bbbe9599018e68c20089d40a70`)

**Neue Dokumentation:**
- `docs/handover/WO-003-INTEGRATION-QS-03-repro.mjs`
- `docs/handover/WO-003-INTEGRATION-QS-03-selftest-zuordnung.md`
- `docs/handover/WO-003-INTEGRATION-QS-03-belege/` (23 Dateien)

**Berichtscommit:** Er fügt nur diesen Bericht und `belege/ci-lauf-49157983054.txt` hinzu, beides unter `docs/handover/`. Damit sind alle prüfrelevanten Bestandteile unverändert, und der CI-Nachweis von `ba0258b` gilt fort (Klarstellung D-050). Der Push des Berichts erfolgte erst nach Abschluss von Lauf `49157983054`. Der daraus entstehende CI-Lauf ist ein zusätzlicher Lauf, nicht der maßgebliche Nachweis.

**Ausgeführte Befehle (Auswahl):**
```
git remote get-url origin; git symbolic-ref --short HEAD; git rev-parse HEAD; git ls-remote origin …; git status --short --untracked-files=all
node docs/handover/WO-003-INTEGRATION-QS-03-repro.mjs /tmp/qs03-before | /tmp/qs03-after
node tools/selftest-summary.mjs | selftest-ci-gate.mjs | selftest-manifest.mjs | selftest-a11y.mjs    (in qa/, vorher und nachher)
node tools/check-manifest.mjs    (mit Testlistenabgleich, Exit 0)
node docs/handover/WO-003-INTEGRATION-QS-02-belege/{b01,b02,b02b}.mjs <klon>; node docs/handover/WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs <klon>
node docs/handover/WO-003-INTEGRATION-QS-03-belege/mapping.mjs <protokolle> <ausgabe>
qa/node_modules/.bin/secretlint --secretlintrc qa/.secretlintrc.json …    (ohne Befund)
gh run view 49157983054; gh api repos/nileshgracias/ComputerCampus/actions/jobs/<id>/logs
```

## 11. Abweichungen, eigene Fehler, Einschränkungen, nicht ausgeführte Prüfungen

- **Eigener Fehler (behoben, ohne Auswirkung auf den Prüfstand):** Den ersten Regressionslauf von `b01.mjs` am Vorher-Klon habe ich ohne `qa/node_modules` gestartet. Der Testlistenabgleich brach deshalb mit Exit 2 ab. Ich habe den Lauf mit verknüpften Abhängigkeiten wiederholt; abgelegt ist nur das Ergebnis des wiederholten Laufs.
- **Meine eigene Vorab-Erwartung korrigiert:** In meinem Reproduktionsskript hatte ich `repeatEach` 0,5 zunächst als „annehmen“ eingetragen, weil Playwright es zulässt. Das widerspricht der bestehenden, begründeten Einschränkung (Abschnitt 3). Ich habe die Erwartung vor dem maßgeblichen Vorher-Lauf auf „ablehnen“ korrigiert und 0 ergänzt. Die Bewertung durch Kim/Work ist erbeten.
- **[A] Vertrauensgrenze (unverändert, QS-INT-006):** Werkzeuge und Konstanten liegen im selben Repository. Prüfsummen und Zeitstempel der Laufmetadaten sind keine unabhängige kryptografische Herkunftsbestätigung.
- **Historische Prozessnachweise und vollständige semantische Gleichwertigkeit:** bleiben gemäß D-051 offen und werden hier nicht als nachgewiesen dargestellt.
- **Nicht ausgeführt:**
  - lokaler Browserlauf (keine Browser installiert; durch die CI belegt)
  - Herunterladen der Artefakt-ZIPs (in dieser Umgebung blockiert)
  - Negativlauf per workflow_dispatch (Workflow unverändert)
- **Strikte Versionssperre (0.0.0):** bleibt laut Arbeitsauftrag ein separater Hinweis und wurde nicht bearbeitet.

## 12. NK-12 und Übergabeempfehlung

- **Prozessregeln eingehalten:**
  - D-045 und D-050 mit Klarstellungen: Vorprüfungen, Branchprüfung vor dem Commit, Remote- und Zielkopfprüfung vor jedem Push, keine Force-Pushes, Resets oder Löschungen.
  - Keine konkurrierenden Pushes während des maßgeblichen CI-Laufs.
  - Nur synthetische Daten; main nicht verändert.
- **Ergebnis:** Der B02-Restbefund ist behoben.
  - Alle acht Felder sind einzeln reproduziert und werden jetzt abgelehnt.
  - Gültige synthetische und reale Berichte werden angenommen, reguläre Testfehler korrekt bewertet.
  - B01/B03 sind unverändert, alle 295 bestehenden Selbsttests bleiben erhalten (einer begründet umgekehrt), 49 sind neu.
  - Die CI liefert exakt die erwarteten Werte.
- **Empfehlung:** Übergabe an Work zur unabhängigen QS und an Kim zur fachlichen Bewertung, insbesondere:
  - die begründete Einschränkung bei `repeatEach` (Abschnitt 3)
  - die umgekehrte Assertion (Abschnitt 6)
  - die bekannte Folge für die QS-02-Skripte `b02`/`b02b` (Abschnitt 7)
- **Abnahme:** liegt ausschließlich bei Nilesh. Merge und Produktivsetzung sind nicht Teil dieses Auftrags.
