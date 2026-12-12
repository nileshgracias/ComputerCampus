# ComputerCampus – Automatisierte Qualitätssicherung (WO-003)

Prüfwerkzeuge, kein Anwendungscode. Testdaten sind ausschließlich fiktiv (D-008 / AK-16-001).

## Voraussetzungen
- Node.js ≥ 20 (CI: 22), npm
- Browser über Playwright: `npx playwright install --with-deps chromium firefox webkit`

## Befehle (im Verzeichnis `qa/`)
| Befehl | Zweck |
|---|---|
| `npm ci` | Abhängigkeiten exakt nach `package-lock.json` |
| `npm run qa:local` | Selbsttests, Manifestprüfung, alle drei Browser, verbindliche Auswertung |
| `QA_PROJECTS=chromium npm run qa:local` | lokale **Teilprüfung** (Auswertung mit `--partial`, Exit 3 statt 0 – kein Freigabelauf) |
| `npx playwright test --project=chromium` | einzelnes Browserprojekt |
| `npm run summary` | verbindliche Auswertung der drei Berichte `reports/results-{chromium,firefox,webkit}.json` |
| `node tools/qa-summary.mjs --partial=chromium reports/results-chromium.json` | Teilprüfung einzelner Browser |
| `npm run selftest` | Selbsttests Auswertung (51 Fälle) und Manifestprüfung (17 Fälle) |
| `npm run manifest:check` | Manifest: Schema und Abgleich mit der tatsächlichen Testliste |
| `node tools/check-manifest.mjs --base=<ref>` | zusätzlich Vergleich mit Referenzstand (entfernte/herabgestufte Pflichtprüfungen) |
| `node tools/make-manifest.mjs` | Manifest neu erzeugen (Änderung im Review prüfen) |
| `npm run secrets` | Secret-Scan (secretlint) über versionierte und neue Dateien |

## Kategorien und Statusregeln
| Präfix | Kategorie | Pflicht | Bedeutung von Rot |
|---|---|---|---|
| F | Funktionsprüfung | ja | spezifizierte Funktion verletzt |
| B | Bekannter Anwendungsfehler | ja | Fehler weiterhin reproduzierbar (Test prüft das Sollverhalten) |
| R | Nicht erfüllte Anforderung | ja | Anforderung im Ist-Stand nicht erfüllt |
| L | Repository-Prüfung (Lizenz, Secrets, Testdaten) | ja (nur einmal, Chromium) | Verstoß gefunden oder Prüfung nicht ausführbar |
| I | Informativ | nein | – (Ergebnisse als Annotation, Warnung bei Fehlern) |

**Verbindliche Browsermatrix:** chromium, firefox, webkit – fest im Code (`tools/manifest-lib.mjs`) und im Manifest; nicht per Umgebung änderbar. `QA_REQUIRED_PROJECTS` wird abgelehnt (Exit 2).

**Exit-Codes der Auswertung:** `0` Freigabelauf bestanden · `1` nicht bestanden · `2` Aufruf-/Konfigurationsfehler · `3` Teilprüfung ohne Befund (kein Freigabelauf).

**„BESTANDEN“** nur, wenn jede Pflichtprüfung des Manifests in jedem der drei Browser genau einmal ausgeführt und bestanden wurde. Rot sind u. a.: nicht ausgeführt, übersprungen, Zeitüberschreitung, flaky, `test.fail()`, doppelte oder widersprüchliche Ergebnisse, nicht registrierte Tests, fehlende/beschädigte/unvollständige Berichte (Zählstatistik), falsch zugeordnete oder mehrfache Berichtsdateien, unzulässige Browserprojekte, globale Berichtsfehler, ungültiges Manifest.

**Manifest-Integrität:** Entfernen, Umbenennen oder Herabstufen von Pflichtprüfungen sowie Einschränken auf chromium-only gegenüber dem Referenzstand nur mit Eintrag in `qa/manifest-changes.json` (`{"approvals":[{"title":…, "decision":"D-0xx", "reason":…}]}`); die Entscheidung muss in `docs/DECISION_LOG.md` stehen. In der CI wird gegen PR-Basis, vorherigen Push und Verzweigungspunkt von `main` verglichen.

## Ablage
- `tests/` – Testfälle, `tests/helpers.mjs` – gemeinsame Schritte
- `tools/` – Webserver, Auswertung (`qa-summary.mjs`), Manifestregeln (`manifest-lib.mjs`), Manifestprüfung (`check-manifest.mjs`), Selbsttests, Manifest-Erzeugung, lokaler Lauf
- `legacy/WO-001-browsertests.py` – Ausgangsskript aus `audit/wo-001` (`f7b98ce`), nur zur Nachvollziehbarkeit
- `.github/workflows/qa.yml` – CI für Pull Requests und Arbeitsbranches
