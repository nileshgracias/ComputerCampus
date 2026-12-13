#!/usr/bin/env node
// QS-NP-B02 – Ergänzung zur Auswirkungsprüfung (nur lesend, außerhalb des Repositorys).
// Wie b02.mjs, aber Ausgangsbericht ohne fehlgeschlagenen Test (F-01 und F-02 bestanden), damit sichtbar wird, ob ein
// formal ungültiger Bericht in qa-summary.mjs zu einer grünen Bewertung führt. T03 ist hier nicht anwendbar, weil eine
// Fehlerposition nur bei einem fehlgeschlagenen Ergebnis vorkommt (dann ist der Status ohnehin rot).
// Aufruf: node /tmp/qsnp-scripts/b02b.mjs <pfad-zum-temporären-klon>
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const CLONE = path.resolve(process.argv[2] || '/tmp/qsnp-work/clone');
const TOOLS = path.join(CLONE, 'qa', 'tools');
const { validateReport } = await import(path.join(TOOLS, 'report-lib.mjs'));
const T0 = '2026-12-12T10:00:30.000Z';
const passRes = () => ({ workerIndex: 0, parallelIndex: 0, status: 'passed', duration: 12, errors: [], stdout: [{ text: 'Fiktive Ausgabe\n' }], stderr: [],
  retry: 0, startTime: T0, annotations: [], attachments: [{ name: 'fiktiver-anhang', contentType: 'text/plain', body: 'ZmlrdGl2' }] });
const report = (p) => ({ config: { version: '1.63.0', projects: [{ name: p, retries: 0 }] },
  suites: [{ title: 'x.spec.mjs', file: 'x.spec.mjs', column: 0, line: 0, specs: ['F-01 Fiktive Funktion', 'F-02 Fiktive Funktion'].map((title, i) => ({ title, ok: true, tags: [], id: `a${i}`, file: 'x.spec.mjs', line: 5 + i, column: 1,
    tests: [{ timeout: 30000, annotations: [], expectedStatus: 'passed', projectId: p, projectName: p, results: [passRes()], status: 'expected' }] })) }],
  errors: [], stats: { startTime: T0, duration: 40, expected: 2, unexpected: 0, flaky: 0, skipped: 0 } });
const r0 = (r) => r.suites[0].specs[0].tests[0].results[0];
const cases = [
  ['B02-T01', 'stdout: [null]', (r) => { r0(r).stdout = [null]; }],
  ['B02-T02', 'attachments: [{name:5, contentType:null, path:{}}]', (r) => { r0(r).attachments = [{ name: 5, contentType: null, path: {} }]; }],
  ['B02-T04', 'unverändert gültig', () => {}],
  ['Kontrolle', 'stdout fehlt (vom Validator erkannt)', (r) => { delete r0(r).stdout; }],
];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qsnp-b02b-'));
fs.mkdirSync(path.join(tmp, 'tools'));
for (const f of ['qa-summary.mjs', 'report-lib.mjs', 'manifest-lib.mjs', 'ci-gate.mjs']) fs.copyFileSync(path.join(TOOLS, f), path.join(tmp, 'tools', f));
fs.writeFileSync(path.join(tmp, 'qa-manifest.json'), JSON.stringify({ requiredProjects: ['chromium', 'firefox', 'webkit'], tests: [{ title: 'F-01 Fiktive Funktion' }, { title: 'F-02 Fiktive Funktion' }] }));
const SHA = '9060168564171837e5781b3db96fe7ee4e7a3b1e';
for (const [id, name, mut] of cases) {
  const dir = path.join(tmp, id); const metas = []; const reps = [];
  for (const p of ['chromium', 'firefox', 'webkit']) {
    const d = path.join(dir, p); fs.mkdirSync(d, { recursive: true });
    const r = report(p); if (p === 'chromium') mut(r);
    const txt = JSON.stringify(r); const rf = path.join(d, `results-${p}.json`); fs.writeFileSync(rf, txt); reps.push(rf);
    const mf = path.join(d, `run-meta-${p}.json`);
    fs.writeFileSync(mf, JSON.stringify({ schema: 'cc.run-meta/2', project: p, sha: SHA, runId: '1', runAttempt: '1', playwrightExitCode: 0, processSignal: null, processCompleted: true,
      jobStartedAt: '2026-12-12T10:00:00.000Z', metaWrittenAt: '2026-12-12T10:05:00.000Z', reportFile: `results-${p}.json`, reportSha256: crypto.createHash('sha256').update(txt).digest('hex') }));
    metas.push(mf);
  }
  const env = { ...process.env, GITHUB_STEP_SUMMARY: '' };
  const v = validateReport(JSON.parse(fs.readFileSync(reps[0], 'utf8')), 'results-chromium.json');
  const qs = spawnSync('node', [path.join(tmp, 'tools', 'qa-summary.mjs'), ...reps], { cwd: tmp, encoding: 'utf8', env });
  const gate = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...metas], { cwd: tmp, encoding: 'utf8',
    env: { ...env, NEEDS_JSON: JSON.stringify({ selftest: { result: 'success' }, 'browser-tests': { result: 'success' } }), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: '1', EXPECTED_RUN_ATTEMPT: '1' } });
  const pick = (s) => s.split('\n').filter((l) => /^# |chromium|ungültig|Bericht/.test(l)).slice(0, 6).join('\n');
  console.log(`--- ${id} (${name})\nvalidateReport.errors: ${JSON.stringify(v.errors.slice(0, 3))}\n$ node tools/qa-summary.mjs <3 Berichte> → Exit ${qs.status}\n${pick(qs.stdout + qs.stderr)}\n$ node tools/ci-gate.mjs <3 Metadateien> → Exit ${gate.status}\n${pick(gate.stdout + gate.stderr)}`);
}
