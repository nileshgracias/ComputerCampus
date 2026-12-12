# ComputerCampus – Automatisierte Qualitätssicherung (WO-003)

Prüfwerkzeuge, kein Anwendungscode. Testdaten sind ausschließlich fiktiv (D-008 / AK-16-001).

## Voraussetzungen
- Node.js ≥ 20 (CI: 22), npm
- Browser über Playwright: `npx playwright install --with-deps chromium firefox webkit`

## Befehle (im Verzeichnis `qa/`)
| Befehl | Zweck |
|---|---|
| `npm ci` | Abhängigkeiten exakt nach `package-lock.json` |
| `npm run qa:local` | Selbsttest, alle drei Browser, Auswertung (Exit ≠ 0 bei rotem Gesamtstatus) |
| `npx playwright test --project=chromium` | einzelnes Browserprojekt |
| `node tools/qa-summary.mjs reports/results-*.json` | Auswertung vorhandener Berichte |
| `QA_REQUIRED_PROJECTS=chromium node tools/qa-summary.mjs reports/results-chromium.json` | Auswertung nur gegen Chromium (lokale Teilprüfung, im Bericht kennzeichnen) |
| `node tools/selftest-summary.mjs` | Selbsttest der Statuslogik mit synthetischen Berichten |
| `node tools/make-manifest.mjs` | Manifest der erwarteten Prüfungen neu erzeugen (Änderung im Review prüfen) |
| `npm run secrets` | Secret-Scan (secretlint) über das Repository |

## Kategorien und Statusregeln
| Präfix | Kategorie | Pflicht | Bedeutung von Rot |
|---|---|---|---|
| F | Funktionsprüfung | ja | spezifizierte Funktion verletzt |
| B | Bekannter Anwendungsfehler | ja | Fehler weiterhin reproduzierbar (Test prüft das Sollverhalten) |
| R | Nicht erfüllte Anforderung | ja | Anforderung im Ist-Stand nicht erfüllt |
| L | Repository-Prüfung (Lizenz, Secrets, Testdaten) | ja (nur einmal, Chromium) | Verstoß gefunden oder Prüfung nicht ausführbar |
| I | Informativ | nein | – (Ergebnisse als Annotation, Warnung bei Fehlern) |

Gesamtstatus „BESTANDEN“ nur, wenn **jede** Pflichtprüfung des Manifests (`qa-manifest.json`) in **jedem** geforderten Browser ausgeführt und bestanden wurde. Nicht ausgeführt, übersprungen, Zeitüberschreitung, „flaky“, `test.fail()` oder nicht registrierte Tests → „NICHT BESTANDEN“. Wiederholungen (`retries`) sind abgeschaltet.

## Ablage
- `tests/` – Testfälle, `tests/helpers.mjs` – gemeinsame Schritte
- `tools/` – Webserver, Auswertung, Selbsttest, Manifest, lokaler Lauf
- `legacy/WO-001-browsertests.py` – Ausgangsskript aus `audit/wo-001` (`f7b98ce`), nur zur Nachvollziehbarkeit
- `.github/workflows/qa.yml` – CI für Pull Requests und Arbeitsbranches
