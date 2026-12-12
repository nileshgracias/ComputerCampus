#!/usr/bin/env node
// Selbsttest des CI-Gates (QS-WO003-006, erweitert QS-INT-004) mit synthetischen Job-Ergebnissen, Laufmetadaten
// (cc.run-meta/2) und vollständig gültigen, fiktiven Playwright-Berichten (D-008).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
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
function mkReport(p, { failed = true, globalErrors = [], otherProject = false } = {}) {
  const spec = (title, status, proj = p) => ({ title, ok: status === 'passed', tags: [], tests: [{ projectName: proj, projectId: proj, expectedStatus: 'passed', timeout: 1000, annotations: [], results: [mkRes(status)], status: status === 'passed' ? 'expected' : 'unexpected' }] });
  const specs = [spec('F-01 Fiktive Funktion', failed ? 'failed' : 'passed'), spec('F-02 Fiktive Funktion', 'passed', otherProject ? (p === 'chromium' ? 'firefox' : 'chromium') : p)];
  const projects = [{ name: p, retries: 0 }]; if (otherProject) projects.push({ name: p === 'chromium' ? 'firefox' : 'chromium', retries: 0 });
  return JSON.stringify({ config: { version: '1.63.0', projects }, suites: [{ title: 'x.spec.mjs', file: 'x.spec.mjs', specs }], errors: globalErrors,
    stats: { startTime: T0, duration: 10, expected: failed ? 1 : 2, unexpected: failed ? 1 : 0, flaky: 0, skipped: 0 } });
}
const START = '2026-12-12T10:00:00.000Z'; const WRITTEN = '2026-12-12T10:05:00.000Z';
let n = 0; const res = [];
function run(name, expected, { needs = okNeeds, metaOver = {}, skip = [], extra = [], env = {}, reportOver = {}, reportOpts = {}, msg = null } = {}) {
  const dir = path.join(tmp, `c${++n}`); const files = [];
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
  const r = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...files], { encoding: 'utf8', env: e });
  const msgOk = !msg || r.stdout.includes(msg); const ok = r.status === expected && msgOk && !/\n\s+at /.test(r.stderr); res.push(ok);
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(n).padStart(2)} ${name}: Exit ${r.status} (erwartet ${expected})${msg ? (msgOk ? ' · Meldung ✓' : ` · Meldung fehlt: "${msg}"`) : ''}`);
  if (!ok) console.log((r.stdout + r.stderr).split('\n').slice(0, 14).map((l) => '      ' + l).join('\n'));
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
run('INT-004 N5d Bericht außerhalb des Job-Zeitfensters (aus anderem Lauf)', 1, { metaOver: { webkit: { jobStartedAt: '2026-12-13T09:00:00.000Z', metaWrittenAt: '2026-12-13T09:05:00.000Z' } }, msg: 'außerhalb des Job-Zeitfensters' });
run('INT-004 N5e Bericht enthält Ergebnisse anderer Projekte', 1, { reportOpts: { chromium: { otherProject: true } }, msg: 'Bericht enthält Ergebnisse anderer Projekte' });
run('INT-004 N5f Bericht formal ungültig (passende Prüfsumme)', 1, { reportOver: { firefox: '{"config":{},"suites":[]}' }, metaOver: { firefox: { hashActual: true } }, msg: 'Bericht ungültig' });
run('INT-004 N5g Bericht beschädigt (passende Prüfsumme)', 1, { reportOver: { firefox: '{"config":' }, metaOver: { firefox: { hashActual: true } }, msg: 'Bericht beschädigt' });
run('INT-004 N6 Fehlender Browserbericht und Metadaten', 1, { skip: ['firefox'], msg: 'Laufmetadaten für firefox fehlen' });
run('INT-004 Metadaten sind ein Array (kontrolliert, kein Absturz)', 1, { skip: ['webkit'], extra: [['qa-report-webkit/run-meta-webkit.json', '[1,2]']], msg: 'Laufmetadaten webkit sind kein Objekt' });
run('NEEDS_JSON fehlt', 2, { needs: 'FEHLT', msg: 'Umgebung unvollständig' });
run('NEEDS_JSON beschädigt', 2, { needs: '{"selftest":', msg: 'nicht lesbar' });
run('EXPECTED_SHA fehlt', 2, { env: { EXPECTED_SHA: undefined }, msg: 'EXPECTED_SHA' });
fs.rmSync(tmp, { recursive: true, force: true });
const bad = res.filter((x) => !x).length;
console.log(bad ? `SELBSTTEST CI-GATE NICHT BESTANDEN (${bad} von ${res.length})` : `SELBSTTEST CI-GATE BESTANDEN (${res.length} Fälle)`);
process.exit(bad ? 1 : 0);
