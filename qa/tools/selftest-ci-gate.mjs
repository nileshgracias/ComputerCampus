#!/usr/bin/env node
// Selbsttest des CI-Gates (QS-WO003-006, erweitert QS-INT-004) mit synthetischen Job-Ergebnissen, Laufmetadaten
// (cc.run-meta/2) und vollständig gültigen, fiktiven Playwright-Berichten (D-008).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
// QS-04 (K-05): Fixtures tragen echte Playwright-1.63.0-Test-IDs (spec.id), damit jede Ausführung identifizierbar ist.
import { playwrightTestId } from './report-lib.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-gate-selftest-'));
fs.mkdirSync(path.join(tmp, 'tools'));
for (const f of ['ci-gate.mjs', 'manifest-lib.mjs', 'report-lib.mjs']) fs.copyFileSync(path.join(HERE, f), path.join(tmp, 'tools', f));
const SHA = 'a'.repeat(40); const RUN = '424242'; const ATT = '1';
const P = ['chromium', 'firefox', 'webkit'];
const okNeeds = { selftest: { result: 'success' }, 'browser-tests': { result: 'success' } };
// Fiktiver, formal gültiger Playwright-Bericht: zwei Tests je Projekt; failed=true → ein regulärer Testfehler (F-01).
const T0 = '2026-12-12T10:00:30.000Z';
const mkRes = (status) => ({ workerIndex: 0, parallelIndex: 0, status, duration: 5, errors: status === 'failed' ? [{ message: 'Fiktiver Fehler' }] : [], stdout: [], stderr: [], retry: 0, startTime: T0, annotations: [], attachments: [], ...(status === 'failed' ? { error: { message: 'Fiktiver Fehler' } } : {}) });
function mkReport(p, { failed = true, globalErrors = [], otherProject = false, statsStart = T0, statsDuration = 10, mutate = null } = {}) {
  const spec = (title, status, proj = p) => ({ title, ok: status === 'passed', tags: [], id: playwrightTestId(proj, 'x.spec.mjs', 'x.spec.mjs', [title]), file: 'x.spec.mjs', line: 1, column: 1, tests: [{ projectName: proj, projectId: proj, expectedStatus: 'passed', timeout: 1000, annotations: [], results: [mkRes(status)], status: status === 'passed' ? 'expected' : 'unexpected' }] });
  const specs = [spec('F-01 Fiktive Funktion', failed ? 'failed' : 'passed'), spec('F-02 Fiktive Funktion', 'passed', otherProject ? (p === 'chromium' ? 'firefox' : 'chromium') : p)];
  const mkProject = (name) => ({ outputDir: '/fiktiv/test-results', repeatEach: 1, retries: 0, metadata: {}, id: name, name, testDir: '/fiktiv/tests', testIgnore: [], testMatch: ['**/*.spec.mjs'], timeout: 30000 });
  const projects = [mkProject(p)]; if (otherProject) projects.push(mkProject(p === 'chromium' ? 'firefox' : 'chromium'));
  const rep = { config: { version: '1.63.0', projects }, suites: [{ title: 'x.spec.mjs', file: 'x.spec.mjs', line: 0, column: 0, specs }], errors: globalErrors,
    stats: { startTime: statsStart, duration: statsDuration, expected: failed ? 1 : 2, unexpected: failed ? 1 : 0, flaky: 0, skipped: 0 } };
  if (mutate) mutate(rep);
  return JSON.stringify(rep);
}
const START = '2026-12-12T10:00:00.000Z'; const WRITTEN = '2026-12-12T10:05:00.000Z';
let n = 0; const res = [];
function run(name, expected, { needs = okNeeds, metaOver = {}, skip = [], extra = [], env = {}, reportOver = {}, reportOpts = {}, msg = null, args = [], control = false } = {}) {
  // QS-04 AP-05: control=true prüft zuerst denselben Berichtssatz ohne Mutation (positive Kontrolle, Exit 0 erforderlich).
  let controlInfo = '';
  if (control) {
    const plain = Object.fromEntries(Object.entries(reportOpts).map(([p, o]) => [p, { ...o, mutate: null }]));
    const c = gateRun(`c${n + 1}-kontrolle`, { needs, metaOver, skip, extra, env, reportOver, reportOpts: plain, args });
    if (c.status !== 0) { res.push(false); console.log(`[FAIL] ${String(++n).padStart(2)} ${name}: positive Kontrolle Exit ${c.status} (erwartet 0)`); console.log(c.stdout.split('\n').slice(0, 10).map((l) => '      ' + l).join('\n')); return; }
    controlInfo = ' · Kontrolle Exit 0 ✓';
  }
  const r = gateRun(`c${++n}`, { needs, metaOver, skip, extra, env, reportOver, reportOpts, args });
  const msgOk = !msg || r.stdout.includes(msg); const ok = r.status === expected && msgOk && !/\n\s+at /.test(r.stderr); res.push(ok);
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(n).padStart(2)} ${name}: Exit ${r.status} (erwartet ${expected})${controlInfo}${msg ? (msgOk ? ' · Meldung ✓' : ` · Meldung fehlt: "${msg}"`) : ''}`);
  if (!ok) console.log((r.stdout + r.stderr).split('\n').slice(0, 14).map((l) => '      ' + l).join('\n'));
}
function gateRun(dirName, { needs, metaOver, skip, extra, env, reportOver, reportOpts, args }) {
  const dir = path.join(tmp, dirName); const files = [];
  for (const p of P) {
    if (skip.includes(p)) continue;
    const d = path.join(dir, `qa-report-${p}`); fs.mkdirSync(d, { recursive: true });
    const genuine = mkReport(p, reportOpts[p] || {});
    const report = p in reportOver ? reportOver[p] : genuine;
    const code = (reportOpts[p]?.failed === false && !reportOpts[p]?.globalErrors?.length) ? 0 : 1;
    const meta = { schema: 'cc.run-meta/2', project: p, sha: SHA, runId: RUN, runAttempt: ATT, playwrightExitCode: code, processSignal: null, processCompleted: true,
      jobStartedAt: START, metaWrittenAt: WRITTEN, reportFile: `results-${p}.json`, reportSha256: crypto.createHash('sha256').update(p in reportOver && reportOver[p] !== null && metaOver[p]?.hashActual ? reportOver[p] : genuine).digest('hex'), ...(typeof metaOver[p] === 'object' ? metaOver[p] : {}) };
    delete meta.hashActual;
    if (report !== null) fs.writeFileSync(path.join(d, `results-${p}.json`), report);
    const mf = path.join(d, `run-meta-${p}.json`);
    fs.writeFileSync(mf, metaOver[p] === 'kaputt' ? '{"schema":' : JSON.stringify(meta));
    files.push(mf);
  }
  for (const [rel, content] of extra) { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); files.push(f); }
  const e = { ...process.env, GITHUB_STEP_SUMMARY: '', NEEDS_JSON: needs === 'FEHLT' ? undefined : (typeof needs === 'string' ? needs : JSON.stringify(needs)), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: RUN, EXPECTED_RUN_ATTEMPT: ATT, ...env };
  for (const k of Object.keys(e)) if (e[k] === undefined) delete e[k];
  return spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...args, ...files], { encoding: 'utf8', env: e });
}
run('Alle Jobs erfolgreich, Metadaten gültig (Testfehler ausgewertet durch qa-summary)', 0, { msg: 'regulärer Testfehler (1 unerwartet) – Auswertung durch qa-summary' });
run('Browser-Job fehlgeschlagen', 1, { needs: { ...okNeeds, 'browser-tests': { result: 'failure' } }, msg: 'Erforderlicher Job "browser-tests" nicht erfolgreich abgeschlossen: failure' });
run('Browser-Job abgebrochen', 1, { needs: { ...okNeeds, 'browser-tests': { result: 'cancelled' } }, msg: 'cancelled' });
run('Browser-Job übersprungen', 1, { needs: { ...okNeeds, 'browser-tests': { result: 'skipped' } }, msg: 'skipped' });
run('Browser-Job fehlt in needs', 1, { needs: { selftest: { result: 'success' } }, msg: '"browser-tests" nicht erfolgreich abgeschlossen: fehlt' });
run('Selbsttest-Job fehlgeschlagen', 1, { needs: { ...okNeeds, selftest: { result: 'failure' } }, msg: '"selftest" nicht erfolgreich' });
run('Laufmetadaten für webkit fehlen (nur Berichte vorhanden)', 1, { skip: ['webkit'], extra: [['qa-report-webkit/results-webkit.json', '{}']], msg: 'Laufmetadaten für webkit fehlen' });
run('Bericht aus anderem Commit', 1, { metaOver: { firefox: { sha: 'b'.repeat(40) } }, msg: 'Bericht aus anderem Stand' });
run('Bericht aus anderem Workflow-Lauf', 1, { metaOver: { chromium: { runId: '1' } }, msg: 'Bericht aus anderem Lauf' });
run('Bericht aus anderem Versuch', 1, { metaOver: { chromium: { runAttempt: '2' } }, msg: 'Versuch 2' });
run('Metadaten mit falschem Projekt', 1, { metaOver: { webkit: { project: 'chromium' } }, msg: 'project="chromium"' });
run('Doppelte Metadaten für chromium', 1, { extra: [['zweit/run-meta-chromium.json', '{}']], msg: 'Mehrere Laufmetadateien für chromium' });
run('Metadaten beschädigt', 1, { metaOver: { firefox: 'kaputt' }, msg: 'Laufmetadaten firefox nicht lesbar' });
run('Bericht fehlt trotz Metadaten', 1, { reportOver: { webkit: null }, msg: 'Bericht results-webkit.json fehlt' });
run('Bericht nachträglich verändert (Prüfsumme)', 1, { reportOver: { firefox: mkReport('firefox', { failed: false }) }, msg: 'Prüfsumme des Berichts weicht' });
run('Playwright-Exitcode fehlt (Testschritt nicht gelaufen)', 1, { metaOver: { chromium: { playwrightExitCode: null } }, msg: 'Playwright-Exitcode fehlt' });
run('Metadaten für unzulässiges Projekt', 1, { extra: [['x/run-meta-edge.json', '{}']], msg: 'unzulässiges Projekt "edge"' });
// --- QS-INT-004: Exitcode, Prozessabschluss, Konsistenz mit Bericht, Herkunft (verbindliche Negativtests 1–6)
run('INT-004 Positiv: alle Tests erwartungsgemäß, Exit 0', 0, { reportOpts: { chromium: { failed: false }, firefox: { failed: false }, webkit: { failed: false } }, msg: 'gültig, Exitcode 0: alle Tests erwartungsgemäß' });
run('INT-004 Positiv: reguläre Testfehler in einem Browser bleiben auswertbar', 0, { reportOpts: { chromium: { failed: false }, webkit: { failed: false } }, msg: 'Browser firefox | gültig, Exitcode 1: regulärer Testfehler' });
run('INT-004 N1 Unerwarteter Exitcode 2 trotz vollständig aussehendem Bericht', 1, { metaOver: { firefox: { playwrightExitCode: 2 } }, msg: 'Unerwarteter Playwright-Exitcode 2' });
run('INT-004 N1b Exitcode 3 trotz Bericht', 1, { metaOver: { webkit: { playwrightExitCode: 3 } }, msg: 'Unerwarteter Playwright-Exitcode 3' });
run('INT-004 N2 Prozessabbruch (Exit 137/SIGKILL) trotz Berichtsdatei', 1, { metaOver: { chromium: { playwrightExitCode: 137, processSignal: 9 } }, msg: 'Prozessabbruch durch Signal 9' });
run('INT-004 N2b Abbruch durch Signal ohne Exitcode', 1, { metaOver: { chromium: { playwrightExitCode: null, processSignal: 15 } }, msg: 'durch Signal 15 beendet' });
run('INT-004 N2c Prozessabschluss nicht belegt', 1, { metaOver: { webkit: { processCompleted: false } }, msg: 'Prozessabschluss nicht belegt' });
run('INT-004 N3 Exit 0, aber Bericht mit Testfehlern', 1, { metaOver: { firefox: { playwrightExitCode: 0 } }, msg: 'Widerspruch: Exitcode 0, aber Bericht mit 1 unerwarteten' });
run('INT-004 N3b Exit 1, aber Bericht vollständig bestanden', 1, { reportOpts: { webkit: { failed: false } }, metaOver: { webkit: { playwrightExitCode: 1 } }, msg: 'Widerspruch: Exitcode 1, aber Bericht ohne unerwartete Tests' });
run('INT-004 N3c Exit 0, aber globaler Fehler im Bericht', 1, { reportOpts: { chromium: { failed: false, globalErrors: [{ message: 'Fiktiver Setup-Fehler' }] } }, metaOver: { chromium: { playwrightExitCode: 0 } }, msg: '1 globalen Fehlern' });
run('INT-004 N4 Fehlgeschlagener Browser-Job trotz vollständiger Berichte', 1, { needs: { ...okNeeds, 'browser-tests': { result: 'failure' } }, msg: '"browser-tests" nicht erfolgreich abgeschlossen: failure' });
run('INT-004 N5 Metadaten mit altem Schema v1', 1, { metaOver: { chromium: { schema: 'cc.run-meta/1' } }, msg: 'schema "cc.run-meta/1" ≠ cc.run-meta/2' });
run('INT-004 N5b Zeitstempel fehlen', 1, { metaOver: { firefox: { jobStartedAt: null } }, msg: 'jobStartedAt/metaWrittenAt fehlen' });
run('INT-004 N5c Widersprüchliche Zeitstempel', 1, { metaOver: { firefox: { jobStartedAt: '2026-12-12T11:00:00.000Z' } }, msg: 'jobStartedAt liegt nach metaWrittenAt' });
run('INT-004 N5d Bericht außerhalb des Job-Zeitfensters (aus anderem Lauf)', 1, { metaOver: { webkit: { jobStartedAt: '2026-12-13T09:00:00.000Z', metaWrittenAt: '2026-12-13T09:05:00.000Z' } }, msg: 'vor dem Jobbeginn' });
run('INT-004 N5e Bericht enthält Ergebnisse anderer Projekte', 1, { reportOpts: { chromium: { otherProject: true } }, msg: 'Bericht enthält Ergebnisse anderer Projekte' });
run('INT-004 N5f Bericht formal ungültig (passende Prüfsumme)', 1, { reportOver: { firefox: '{"config":{},"suites":[]}' }, metaOver: { firefox: { hashActual: true } }, msg: 'Bericht ungültig' });
run('INT-004 N5g Bericht beschädigt (passende Prüfsumme)', 1, { reportOver: { firefox: '{"config":' }, metaOver: { firefox: { hashActual: true } }, msg: 'Bericht beschädigt' });
run('INT-004 N6 Fehlender Browserbericht und Metadaten', 1, { skip: ['firefox'], msg: 'Laufmetadaten für firefox fehlen' });
run('INT-004 Metadaten sind ein Array (kontrolliert, kein Absturz)', 1, { skip: ['webkit'], extra: [['qa-report-webkit/run-meta-webkit.json', '[1,2]']], msg: 'Laufmetadaten webkit sind kein Objekt' });
// --- QS-NP-B03 (D-048/D-049): Zeitkonsistenz Berichtsbeginn + Dauer im Metadaten-Zeitfenster, feste Toleranz 2000 ms
// Zeitfenster der Fixtures: Jobbeginn 10:00:00.000, Berichtsbeginn 10:00:30.000, Metadaten 10:05:00.000 (Abstand 270 000 ms).
const r0 = (rep) => rep.suites[0].specs[0].tests[0].results[0];
run('B03 Kontrollbericht gültig (Beginn 30 s nach Jobbeginn, Ende vor Metadaten) → grün', 0, { msg: 'Zeitfenster: Beginn 30.000 s nach Jobbeginn' });
run('B03 Reproduktion: Dauer 60 min, Metadaten nach 5 min → rot', 1, { reportOpts: { firefox: { statsDuration: 3600000 } }, msg: 'Browser firefox: Berichtsende (Beginn + Dauer 3600000 ms' });
run('B03 Grenzwert: Berichtsende genau Metadaten + 2000 ms → grün', 0, { reportOpts: { firefox: { statsDuration: 272000 } } });
run('B03 Grenzwert: Berichtsende Metadaten + 2001 ms → rot', 1, { reportOpts: { firefox: { statsDuration: 272001 } }, msg: 'liegt 2.001 s nach dem Schreiben der Metadaten' });
run('B03 Grenzwert: Berichtsbeginn genau 2000 ms vor Jobbeginn → grün', 0, { metaOver: { webkit: { jobStartedAt: '2026-12-12T10:00:32.000Z' } } });
run('B03 Grenzwert: Berichtsbeginn 2001 ms vor Jobbeginn → rot', 1, { metaOver: { webkit: { jobStartedAt: '2026-12-12T10:00:32.001Z' } }, msg: 'liegt 2.001 s vor dem Jobbeginn' });
run('B03 Berichtsbeginn nach dem Schreiben der Metadaten → rot', 1, { reportOpts: { chromium: { statsStart: '2026-12-12T10:06:00.000Z', mutate: (rep) => { for (const sp of rep.suites[0].specs) sp.tests[0].results[0].startTime = '2026-12-12T10:06:00.000Z'; } } }, msg: 'liegt nach dem Schreiben der Metadaten' });
run('B03 Ungültige Dauer: negativ → rot (Bericht ungültig)', 1, { reportOpts: { chromium: { statsDuration: -1 } }, msg: 'stats.duration fehlt oder ist keine nichtnegative Zahl' });
run('B03 Ungültige Dauer: nicht endlich (JSON null) → rot', 1, { reportOpts: { chromium: { statsDuration: Infinity } }, msg: 'stats.duration fehlt oder ist keine nichtnegative Zahl' });
run('B03 Ungültige Dauer: Text → rot', 1, { reportOpts: { chromium: { statsDuration: '10' } }, msg: 'stats.duration fehlt oder ist keine nichtnegative Zahl' });
run('B03 Ergebnis endet nach den Metadaten (Ergebnisdauer 60 min) → rot', 1, { reportOpts: { firefox: { mutate: (rep) => { r0(rep).duration = 3600000; } } }, msg: 'Ergebnis(se) außerhalb des Zeitfensters von Bericht und Job' });
run('B03 Ergebnis beginnt vor dem Jobbeginn → rot', 1, { reportOpts: { firefox: { mutate: (rep) => { r0(rep).startTime = '2026-12-12T09:00:00.000Z'; } } }, msg: 'beginnt vor Job-/Berichtsbeginn' });
run('B03 Ergebnis endet nach dem Berichtsende (Start-/Endzeitwiderspruch) → rot', 1, { reportOpts: { firefox: { mutate: (rep) => { r0(rep).duration = 60000; } } }, msg: 'endet nach Berichtsende bzw. Metadaten' });
run('B03 Metadaten-Zeitstempel ohne Zeitzone → rot', 1, { metaOver: { chromium: { jobStartedAt: '2026-12-12T10:00:00' } }, msg: 'ISO 8601 mit Zeitzone' });
run('B03 Berichtsbeginn ohne Zeitzone → rot', 1, { reportOpts: { chromium: { statsStart: '2026-12-12T10:00:30' } }, msg: 'ist kein Zeitstempel mit Zeitzone' });
run('B03 Toleranz nicht durch den Bericht erweiterbar (Angabe im Bericht wird ignoriert) → rot', 1, { reportOpts: { firefox: { statsDuration: 3600000, mutate: (rep) => { rep.config.projects[0].metadata = { timeToleranceMs: 7200000 }; rep.timeToleranceMs = 7200000; } } }, msg: 'Toleranz 2.000 s' });
// --- QS-NP-B02: ungültiger Bericht mit passender Prüfsumme wird vom Gate nie als gültig gewertet
run('B02 stdout enthält null (Prüfsumme passt) → rot', 1, { reportOpts: { firefox: { mutate: (rep) => { r0(rep).stdout = [null]; } } }, msg: 'Browser firefox: Bericht ungültig' });
run('B02 Ungültiger Anhang (Prüfsumme passt) → rot', 1, { reportOpts: { firefox: { mutate: (rep) => { r0(rep).attachments = [{ name: 5, contentType: null, path: {} }]; } } }, msg: 'Anhang-name fehlt oder ist kein Text' });
run('B02 Ungültige errorLocation (Prüfsumme passt) → rot', 1, { reportOpts: { firefox: { mutate: (rep) => { r0(rep).errorLocation = { file: 5, line: 'zwölf', column: null }; } } }, msg: 'errorLocation: Location.file' });
// --- QS-NP-B02 Restbefund (D-051/D-052): fehlende Pflichtfelder in config.projects[] (Prüfsumme neu berechnet) → rot
// QS-04 AP-05 (Befund Work QS-03): Ausgangslage ist ein vollständig grüner, gültiger Berichtssatz (alle drei Browser,
// ausschließlich bestandene Tests, Exitcode 0); zuerst positive Kontrolle (Exit 0), dann genau ein Pflichtfeld im
// firefox-Bericht entfernt, Prüfsumme der Metadaten nachgezogen → kontrollierte Ablehnung.
const GREEN = { chromium: { failed: false }, firefox: { failed: false }, webkit: { failed: false } };
const PF8 = ['id', 'outputDir', 'repeatEach', 'metadata', 'testDir', 'testIgnore', 'testMatch', 'timeout'];
for (const f of PF8)
  run(`B02-NK05 config.projects[].${f} fehlt (vollständig grüner Berichtssatz, positive Kontrolle, Prüfsumme nachgezogen) → rot`, 1, { control: true, reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { delete rep.config.projects[0][f]; } } }, msg: `[Format] Projekt firefox: Pflichtfeld ${f} fehlt` });
run('B02-NK05 Positive Kontrolle: vollständige Berichte, alle Tests bestanden → grün', 0, { reportOpts: { chromium: { failed: false }, firefox: { failed: false }, webkit: { failed: false } }, msg: 'Browser firefox | gültig, Exitcode 0' });
run('NEEDS_JSON fehlt', 2, { needs: 'FEHLT', msg: 'Umgebung unvollständig' });
run('NEEDS_JSON beschädigt', 2, { needs: '{"selftest":', msg: 'nicht lesbar' });
run('EXPECTED_SHA fehlt', 2, { env: { EXPECTED_SHA: undefined }, msg: 'EXPECTED_SHA' });

// ===== QS-04 (D-054/D-055) – ergänzende Fälle; bisherige Nummern 1–68 bleiben unverändert =====
// AP-05: bisheriges Prüfziel der Fälle 57–64 zusätzlich erhalten (reguläre Anwendungsfehler in chromium/webkit, firefox
// vollständig bestanden, ein Pflichtfeld im firefox-Bericht entfernt) – jetzt zutreffend beschriftet.
for (const f of PF8)
  run(`B02-NK05 (bisheriges Prüfziel) config.projects[].${f} fehlt, chromium/webkit mit regulärem Anwendungsfehler → rot`, 1, { reportOpts: { firefox: { failed: false, mutate: (rep) => { delete rep.config.projects[0][f]; } } }, msg: `Pflichtfeld ${f} fehlt` });
// Ebenen der Meldungen (RE-07)
run('QS04-E1 Formatfehler: repeatEach als Text → rot, Ebene [Format]', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { rep.config.projects[0].repeatEach = '1'; } } }, msg: '[Format] Projekt firefox: repeatEach ist keine Zahl' });
run('QS04-E2 Formatfehler (Laufzeitregel): repeatEach negativ → rot, Ebene [Format]', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { rep.config.projects[0].repeatEach = -1; } } }, msg: '[Format] Projekt firefox: repeatEach ist negativ' });
run('QS04-E3 Projektregel: repeatEach 0 → rot, Ebene [Projektregel]', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { rep.config.projects[0].repeatEach = 0; } } }, msg: '[Projektregel] Projekt firefox: repeatEach ist keine positive Ganzzahl' });
run('QS04-E4 Projektregel: repeatEach 0,5 → rot, Ebene [Projektregel]', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { rep.config.projects[0].repeatEach = 0.5; } } }, msg: '[Projektregel] Projekt firefox: repeatEach ist keine positive Ganzzahl' });
run('QS04-E5 K-01: repeatEach 2 im regulären Pflichtlauf → rot, Ebene [Projektregel]', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { rep.config.projects[0].repeatEach = 2; } } }, msg: '[Projektregel] Projekt firefox: repeatEach=2 ≠ erwarteter Wert 1' });
run('QS04-E6 K-05: spec.id ohne passende Playwright-Test-ID → rot, Ebene [Ausführung]', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { rep.suites[0].specs[0].id = '0123456789abcdef0123-0123456789abcdef0123'; } } }, msg: 'Ausführung nicht eindeutig identifizierbar' });
run('QS04-E7 Unzulässiges Duplikat: identische Spec doppelt (gleicher Wiederholungsindex) → rot', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { rep.suites[0].specs.push(structuredClone(rep.suites[0].specs[0])); rep.stats.expected++; } } }, msg: 'unzulässiges Duplikat – Wiederholungsindex 0 mehrfach ausgeführt' });
run('QS04-E8 Verschiedene Testfälle mit gleichem Titel (andere Zeile) → rot, konsistent mit qa-summary', 1, { reportOpts: { ...GREEN, firefox: { failed: false, mutate: (rep) => { const c = structuredClone(rep.suites[0].specs[1]); c.line = 7; rep.suites[0].specs.push(c); rep.stats.expected++; } } }, msg: 'Doppeltes Ergebnis: 2 verschiedene Testfälle mit dem Titel "F-02 Fiktive Funktion"' });
// Aufruf: Stabilitätslauf nur ausdrücklich mit Ganzzahl > 1 (K-01)
run('QS04-A1 --stability-repeat-each=1 → Aufruffehler', 2, { reportOpts: GREEN, args: ['--stability-repeat-each=1'], msg: 'keine positive Ganzzahl größer als 1' });
run('QS04-A2 --stability-repeat-each=2.5 → Aufruffehler', 2, { reportOpts: GREEN, args: ['--stability-repeat-each=2.5'], msg: 'keine positive Ganzzahl größer als 1' });
run('QS04-A3 --stability-repeat-each=abc → Aufruffehler', 2, { reportOpts: GREEN, args: ['--stability-repeat-each=abc'] });
run('QS04-A4 --stability-repeat-each doppelt → Aufruffehler', 2, { reportOpts: GREEN, args: ['--stability-repeat-each=2', '--stability-repeat-each=3'], msg: 'mehrfach angegeben' });
run('QS04-A5 Unbekannte Option → Aufruffehler', 2, { reportOpts: GREEN, args: ['--alles-gruen'], msg: 'Unbekannte Option --alles-gruen' });
run('QS04-A6 Stabilitätslauf 2 mit Berichten repeatEach 1 (je eine Ausführung) → rot (Projektregel + unvollständig)', 1, { reportOpts: GREEN, args: ['--stability-repeat-each=2'], msg: 'unvollständig – 1 von 2 geplanten Ausführungen vorhanden' });

// ===== QS-04 (K-06): echte Playwright-1.63.0-Berichte synthetischer Testfunktionen (tools/fixtures/runner) =====
const RUNNER = path.join(HERE, 'fixtures', 'runner', 'berichte');
function runReal(name, expected, sets, { args = [], msg = null, mutate = {} } = {}) {
  const dir = path.join(tmp, `c${++n}`); fs.mkdirSync(dir, { recursive: true }); const files = [];
  for (const [p, scen] of Object.entries(sets)) {
    const d = path.join(dir, `qa-report-${p}`); fs.mkdirSync(d, { recursive: true });
    let raw = fs.readFileSync(path.join(RUNNER, scen, `results-${p}.json`), 'utf8');
    if (mutate[p]) { const j = JSON.parse(raw); mutate[p](j); raw = JSON.stringify(j); }
    const rep = JSON.parse(raw); const runInfo = JSON.parse(fs.readFileSync(path.join(RUNNER, scen, `${p}.run.json`), 'utf8'));
    const s0 = Date.parse(rep.stats.startTime); const e0 = s0 + rep.stats.duration;
    fs.writeFileSync(path.join(d, `results-${p}.json`), raw);
    const meta = { schema: 'cc.run-meta/2', project: p, sha: SHA, runId: RUN, runAttempt: ATT, playwrightExitCode: runInfo.exitCode, processSignal: null, processCompleted: true,
      jobStartedAt: new Date(s0 - 1000).toISOString(), metaWrittenAt: new Date(e0 + 500).toISOString(), reportFile: `results-${p}.json`, reportSha256: crypto.createHash('sha256').update(raw).digest('hex') };
    const mf = path.join(d, `run-meta-${p}.json`); fs.writeFileSync(mf, JSON.stringify(meta)); files.push(mf);
  }
  const e = { ...process.env, GITHUB_STEP_SUMMARY: '', NEEDS_JSON: JSON.stringify(okNeeds), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: RUN, EXPECTED_RUN_ATTEMPT: ATT };
  const r = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...args, ...files], { encoding: 'utf8', env: e });
  const msgOk = !msg || r.stdout.includes(msg); const ok = r.status === expected && msgOk && !/\n\s+at /.test(r.stderr); res.push(ok);
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(n).padStart(2)} ${name}: Exit ${r.status} (erwartet ${expected})${msg ? (msgOk ? ' · Meldung ✓' : ` · Meldung fehlt: "${msg}"`) : ''}`);
  if (!ok) console.log((r.stdout + r.stderr).split('\n').slice(0, 14).map((l) => '      ' + l).join('\n'));
}
const tri = (c, f = c, w = c) => ({ chromium: c, firefox: f, webkit: w });
const STAB2 = ['--stability-repeat-each=2'];
runReal('QS04-R01 Runner: regulär repeatEach 1, alle bestanden → grün', 0, tri('regulaer-r1'), { msg: 'gültig, Exitcode 0: alle Tests erwartungsgemäß' });
runReal('QS04-R02 Runner: regulärer Anwendungsfehler (Exit 1) bleibt auswertbar → grün', 0, tri('fehler-r1'), { msg: 'regulärer Testfehler (1 unerwartet) – Auswertung durch qa-summary' });
runReal('QS04-R03 Runner: echter Lauf repeatEach 2 im regulären Pflichtlauf → rot (Befund Work: früher grün)', 1, tri('regulaer-r2'), { msg: 'unzulässiges Duplikat – 2 Ausführungen, erwartet 1' });
runReal('QS04-R04 Runner: repeatEach 0 (eine Ausführung) → rot, Projektregel', 1, tri('laufzeit-r0', 'regulaer-r1', 'regulaer-r1'), { msg: '[Projektregel] Projekt chromium: repeatEach ist keine positive Ganzzahl (0;' });
runReal('QS04-R05 Runner: repeatEach 0,5 (eine Ausführung) → rot, Projektregel', 1, tri('laufzeit-r0.5', 'regulaer-r1', 'regulaer-r1'), { msg: '[Projektregel] Projekt chromium: repeatEach ist keine positive Ganzzahl (0.5;' });
runReal('QS04-R06 Runner: repeatEach 1,5 (zwei Ausführungen) → rot, Projektregel', 1, tri('laufzeit-r1.5', 'regulaer-r1', 'regulaer-r1'), { msg: 'repeatEach ist keine positive Ganzzahl (1.5;' });
runReal('QS04-R07 Runner: flaky durch retries 1 → rot, gesondert gekennzeichnet (K-02)', 1, tri('flaky-retry1', 'regulaer-r1', 'regulaer-r1'), { msg: 'Flaky (nicht bestanden, K-02): "F-01 Funktion" [chromium]' });
runReal('QS04-R08 Runner: Stabilitätslauf 2, alle bestanden → gültig, Exit 4 (kein regulärer Pflichtlauf)', 4, tri('regulaer-r2'), { args: STAB2, msg: 'STABILITÄTSLAUF GÜLTIG – KEIN REGULÄRER PFLICHTLAUF' });
runReal('QS04-R09 Runner: Stabilitätslauf 2, Wiederholung 1 fehlgeschlagen → gültig (Auswertung durch qa-summary)', 4, tri('gemischt-r2', 'regulaer-r2', 'regulaer-r2'), { args: STAB2, msg: 'regulärer Testfehler (1 unerwartet)' });
runReal('QS04-R10 Runner: Stabilitätslauf 2, dreimal ausgeführt → rot (zusätzliche Ausführung)', 1, tri('regulaer-r3', 'regulaer-r2', 'regulaer-r2'), { args: STAB2, msg: 'unzulässige zusätzliche Ausführung – 3 Ausführungen, erwartet 2' });
runReal('QS04-R11 Runner: Stabilitätslauf 2, nur einmal ausgeführt → rot (unvollständig)', 1, tri('regulaer-r1', 'regulaer-r2', 'regulaer-r2'), { args: STAB2, msg: 'unvollständig – 1 von 2 geplanten Ausführungen vorhanden' });
runReal('QS04-R12 Runner: Stabilitätslauf 2, zusammengeführte Form (cwd = rootDir) → gültig', 4, tri('regulaer-r2-zusammengefuehrt', 'regulaer-r2', 'regulaer-r2'), { args: STAB2 });
runReal('QS04-R13 Runner: Stabilitätslauf 2, Wiederholung 1 fehlt (Spec entfernt, Prüfsumme nachgezogen) → rot', 1, tri('regulaer-r2'), { args: STAB2, msg: 'unvollständig – 1 von 2', mutate: { chromium: (j) => { const sp = j.suites[0].specs; const i = sp.findIndex((x, k) => k > 0 && x.title === 'F-01 Funktion'); sp.splice(i, 1); j.stats.expected--; } } });
runReal('QS04-R14 Runner: Stabilitätslauf 2, zusammengeführte Form mit dritter Ausführung → rot', 1, tri('regulaer-r2-zusammengefuehrt', 'regulaer-r2', 'regulaer-r2'), { args: STAB2, msg: 'unzulässige zusätzliche Ausführung', mutate: { chromium: (j) => { const sp = j.suites[0].specs[0]; sp.tests.push(structuredClone(sp.tests[0])); j.stats.expected++; } } });
runReal('QS04-R15 Runner: ähnliche Titel (F-02/F-02a) sind verschiedene Testfälle → grün', 0, tri('regulaer-r1'), { msg: 'Browser chromium | gültig, Exitcode 0' });

fs.rmSync(tmp, { recursive: true, force: true });
const bad = res.filter((x) => !x).length;
console.log(bad ? `SELBSTTEST CI-GATE NICHT BESTANDEN (${bad} von ${res.length})` : `SELBSTTEST CI-GATE BESTANDEN (${res.length} Fälle)`);
process.exit(bad ? 1 : 0);
