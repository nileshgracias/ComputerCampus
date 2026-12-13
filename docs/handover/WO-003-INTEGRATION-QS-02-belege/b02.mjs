#!/usr/bin/env node
// QS-NP-B02 – Reproduktion (nur lesend). Temporäres Prüfskript außerhalb des Repository-Arbeitsverzeichnisses.
// Aufruf: node /tmp/qsnp-scripts/b02.mjs <pfad-zum-temporären-klon>
// Gültiger synthetischer Ausgangsbericht (Playwright-1.63-Struktur, fiktive Inhalte gemäß D-008); jeder Negativfall
// verändert ausschließlich das untersuchte Merkmal. Anschließend Auswirkung auf qa-summary.mjs und ci-gate.mjs
// (Werkzeugkopien des Prüfstands in einem temporären Verzeichnis, minimales fiktives Manifest).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const CLONE = path.resolve(process.argv[2] || '/tmp/qsnp-work/clone');
const TOOLS = path.join(CLONE, 'qa', 'tools');
const { validateReport } = await import(path.join(TOOLS, 'report-lib.mjs'));

const T0 = '2026-12-12T10:00:30.000Z';
function baseReport(project) {
  const passRes = { workerIndex: 0, parallelIndex: 0, status: 'passed', duration: 12, errors: [], stdout: [{ text: 'Fiktive Ausgabe\n' }], stderr: [],
    retry: 0, startTime: T0, annotations: [], attachments: [{ name: 'fiktiver-anhang', contentType: 'text/plain', body: 'ZmlrdGl2' }] };
  const loc = { file: '/fiktiv/x.spec.mjs', line: 12, column: 5 };
  const failRes = { workerIndex: 0, parallelIndex: 0, status: 'failed', duration: 20,
    error: { message: 'Error: Fiktiver Fehler', stack: 'Error: Fiktiver Fehler\n    at /fiktiv/x.spec.mjs:12:5', location: { ...loc }, snippet: '> 12 | expect(1).toBe(2);' },
    errors: [{ message: 'Error: Fiktiver Fehler', location: { ...loc } }], stdout: [], stderr: [], retry: 0, startTime: T0, annotations: [], attachments: [],
    errorLocation: { ...loc } };
  const test = (results, status) => ({ timeout: 30000, annotations: [], expectedStatus: 'passed', projectId: project, projectName: project, results, status });
  return { config: { version: '1.63.0', projects: [{ name: project, retries: 0 }] },
    suites: [{ title: 'x.spec.mjs', file: 'x.spec.mjs', column: 0, line: 0, specs: [
      { title: 'F-01 Fiktive Funktion', ok: true, tags: [], tests: [test([passRes], 'expected')], id: 'a1', file: 'x.spec.mjs', line: 5, column: 1 },
      { title: 'F-02 Fiktive Funktion', ok: false, tags: [], tests: [test([failRes], 'unexpected')], id: 'a2', file: 'x.spec.mjs', line: 10, column: 1 },
    ] }], errors: [], stats: { startTime: T0, duration: 40, expected: 1, unexpected: 1, flaky: 0, skipped: 0 } };
}
const res = (r, i) => r.suites[0].specs[i].tests[0].results[0];
const cases = [
  ['B02-T01', 'stdout enthält null als Arrayelement', (r) => { res(r, 0).stdout = [null]; }],
  ['B02-T02', 'Ungültiges Objekt innerhalb von attachments', (r) => { res(r, 0).attachments = [{ name: 5, contentType: null, path: {} }]; }],
  ['B02-T03a', 'Fehlerposition error.location mit ungültigen Datentypen', (r) => { res(r, 1).error.location = { file: 5, line: 'zwölf', column: null }; }],
  ['B02-T03b', 'Fehlerposition result.errorLocation mit ungültigen Datentypen', (r) => { res(r, 1).errorLocation = { file: 5, line: 'zwölf', column: null }; }],
  ['B02-T04', 'Gültiger vollständiger Bericht (unverändert)', () => {}],
];

console.log('=== Teil 1: validateReport isoliert ===');
console.log('Ausgangsbericht (chromium):'); console.log(JSON.stringify(baseReport('chromium')));
const out = {};
for (const [id, name, mut] of cases) {
  const r = baseReport('chromium'); mut(r);
  const v = validateReport(r, 'results-chromium.json');
  out[id] = v.errors;
  console.log(`--- ${id} ${name}\nveränderter Teil: ${JSON.stringify(id.startsWith('B02-T03') ? (id === 'B02-T03a' ? res(r, 1).error.location : res(r, 1).errorLocation) : id === 'B02-T04' ? '(keiner)' : id === 'B02-T01' ? res(r, 0).stdout : res(r, 0).attachments)}\nvalidateReport.errors (${v.errors.length}): ${JSON.stringify(v.errors)} · tests erkannt: ${v.tests.length}`);
}

console.log('\n=== Teil 2: Auswirkung auf qa-summary.mjs und ci-gate.mjs ===');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qsnp-b02-'));
fs.mkdirSync(path.join(tmp, 'tools'));
for (const f of ['qa-summary.mjs', 'report-lib.mjs', 'manifest-lib.mjs', 'ci-gate.mjs']) fs.copyFileSync(path.join(TOOLS, f), path.join(tmp, 'tools', f));
fs.writeFileSync(path.join(tmp, 'qa-manifest.json'), JSON.stringify({ requiredProjects: ['chromium', 'firefox', 'webkit'], tests: [{ title: 'F-01 Fiktive Funktion' }, { title: 'F-02 Fiktive Funktion' }] }));
console.log(`Werkzeugkopien in ${tmp} (qa-summary, report-lib, manifest-lib, ci-gate aus 9060168), fiktives Manifest mit F-01/F-02.`);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const SHA = '9060168564171837e5781b3db96fe7ee4e7a3b1e';
const impact = {};
for (const [id, name, mut] of cases) {
  const dir = path.join(tmp, id); const metas = [];
  for (const p of ['chromium', 'firefox', 'webkit']) {
    const d = path.join(dir, `qa-report-${p}`); fs.mkdirSync(d, { recursive: true });
    const r = baseReport(p); if (p === 'chromium') mut(r);
    const txt = JSON.stringify(r); fs.writeFileSync(path.join(d, `results-${p}.json`), txt);
    const meta = { schema: 'cc.run-meta/2', project: p, sha: SHA, runId: '1', runAttempt: '1', playwrightExitCode: 1, processSignal: null, processCompleted: true,
      jobStartedAt: '2026-12-12T10:00:00.000Z', metaWrittenAt: '2026-12-12T10:05:00.000Z', reportFile: `results-${p}.json`, reportSha256: sha(txt) };
    const mf = path.join(d, `run-meta-${p}.json`); fs.writeFileSync(mf, JSON.stringify(meta)); metas.push(mf);
  }
  const env = { ...process.env, GITHUB_STEP_SUMMARY: '' };
  const qs = spawnSync('node', [path.join(tmp, 'tools', 'qa-summary.mjs'), ...['chromium', 'firefox', 'webkit'].map((p) => path.join(dir, `qa-report-${p}`, `results-${p}.json`))], { cwd: tmp, encoding: 'utf8', env });
  const qsPart = spawnSync('node', [path.join(tmp, 'tools', 'qa-summary.mjs'), '--partial=chromium', path.join(dir, 'qa-report-chromium', 'results-chromium.json')], { cwd: tmp, encoding: 'utf8', env });
  const gate = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...metas], { cwd: tmp, encoding: 'utf8',
    env: { ...env, NEEDS_JSON: JSON.stringify({ selftest: { result: 'success' }, 'browser-tests': { result: 'success' } }), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: '1', EXPECTED_RUN_ATTEMPT: '1' } });
  const pick = (s) => s.split('\n').filter((l) => /^# |chromium|Bericht|ungültig|INTERN|at /.test(l)).slice(0, 8).join('\n');
  impact[id] = { qs: qs.status, part: qsPart.status, gate: gate.status, stack: /\n\s+at /.test(qs.stderr + qsPart.stderr + gate.stderr) };
  console.log(`--- ${id} ${name}\n$ node tools/qa-summary.mjs <3 Berichte> → Exit ${qs.status}\n${pick(qs.stdout + qs.stderr)}\n$ node tools/qa-summary.mjs --partial=chromium <chromium> → Exit ${qsPart.status}\n${pick(qsPart.stdout + qsPart.stderr)}\n$ node tools/ci-gate.mjs <3 Metadateien> → Exit ${gate.status}\n${pick(gate.stdout + gate.stderr)}`);
}

console.log('\n=== Zusammenfassung ===');
for (const [id] of cases) {
  const accepted = out[id].length === 0; const expectAccept = id === 'B02-T04';
  console.log(`${id}: validateReport ${accepted ? 'ANGENOMMEN' : 'abgelehnt'} (erwartet: ${expectAccept ? 'Annahme' : 'Ablehnung'}) · qa-summary voll Exit ${impact[id].qs} (1 = nicht bestanden, 2 = Konfiguration/Bericht), partiell Exit ${impact[id].part} (1 = nicht bestanden; 3 wäre Teilprüfung bestanden), ci-gate Exit ${impact[id].gate} (0 = grün) · Stacktrace: ${impact[id].stack ? 'ja' : 'nein'}`);
}
