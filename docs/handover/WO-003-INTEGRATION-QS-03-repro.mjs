#!/usr/bin/env node
// WO-003-INTEGRATION-QS-03 (D-051/D-052) – Reproduktion B02-Restbefund vor/nach der Korrektur (NK-02, NK-03, NK-05).
// Nur lesend gegenüber dem Repository; arbeitet mit Kopien der Werkzeuge in einem temporären Verzeichnis.
// Synthetische Daten gemäß D-008. Aufruf: node docs/handover/WO-003-INTEGRATION-QS-03-repro.mjs <klon-verzeichnis>
//
// Ausgangslage je Fall (AP-R04, ein Merkmal je Fall): drei vollständige, gültige Berichte (chromium, firefox, webkit),
// alle Tests bestanden (Playwright-Exitcode 0). Verändert wird ausschließlich der firefox-Eintrag in config.projects des firefox-Berichts;
// chromium und webkit bleiben byte-identisch. Die Prüfsumme in run-meta-firefox.json wird aus dem veränderten Bericht
// neu berechnet (abgeleitete Prüfsumme korrekt aktualisiert), sodass nur das untersuchte Merkmal wirkt.
// Teil 1 (NK-02): jedes der acht Felder einzeln entfernt. Teil 2 (NK-03): falsche Typen/Strukturen und gültige Varianten.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const CLONE = path.resolve(process.argv[2] || '.');
const TOOLS = path.join(CLONE, 'qa', 'tools');
const SHA = '3aa2cf01e1de53c94e71818b7efeaf6d720698dd';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qs03-repro-'));
fs.mkdirSync(path.join(tmp, 'tools'));
for (const f of ['qa-summary.mjs', 'report-lib.mjs', 'manifest-lib.mjs', 'ci-gate.mjs']) fs.copyFileSync(path.join(TOOLS, f), path.join(tmp, 'tools', f));
fs.writeFileSync(path.join(tmp, 'qa-manifest.json'), JSON.stringify({ requiredProjects: ['chromium', 'firefox', 'webkit'], tests: [{ title: 'F-01 Fiktive Funktion' }, { title: 'F-02 Fiktive Funktion' }] }));
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
console.log(`Werkzeugstand: ${CLONE}\nWerkzeug-SHA-256: ${['report-lib.mjs', 'qa-summary.mjs', 'ci-gate.mjs'].map((f) => `${f} ${sha256(fs.readFileSync(path.join(TOOLS, f)))}`).join(' · ')}\n`);

const T0 = '2026-12-13T10:00:30.000Z';
const project = (p) => ({ outputDir: '/fiktiv/qa/test-results', repeatEach: 1, retries: 0, metadata: {}, id: p, name: p, testDir: '/fiktiv/qa/tests',
  testIgnore: [], testMatch: ['**/*.@(spec|test).?(c|m)[jt]s?(x)'], timeout: 30000 });
// Wie in realen Berichten enthält config.projects alle drei Projekte der Konfiguration.
const report = (p) => ({ config: { version: '1.63.0', projects: [project('chromium'), project('firefox'), project('webkit')] },
  suites: [{ title: 'x.spec.mjs', file: 'x.spec.mjs', line: 0, column: 0, specs: ['F-01 Fiktive Funktion', 'F-02 Fiktive Funktion'].map((title, i) => ({ title, ok: true, tags: [], id: `id-${i}`, file: 'x.spec.mjs', line: 5 + i, column: 1,
    tests: [{ timeout: 30000, annotations: [], expectedStatus: 'passed', projectId: p, projectName: p, status: 'expected',
      results: [{ workerIndex: 0, parallelIndex: 0, status: 'passed', duration: 5, errors: [], stdout: [], stderr: [], retry: 0, startTime: T0, annotations: [], attachments: [] }] }] })) }],
  errors: [], stats: { startTime: T0, duration: 40, expected: 2, unexpected: 0, flaky: 0, skipped: 0 } });

const results = [];
function runCase(group, id, desc, mutate, expect) {
  const dir = path.join(tmp, id); const metas = []; const reps = [];
  let changed = '(keine Veränderung)';
  for (const p of ['chromium', 'firefox', 'webkit']) {
    const d = path.join(dir, p); fs.mkdirSync(d, { recursive: true });
    const r = report(p);
    if (p === 'firefox' && mutate) { const e = r.config.projects.find((x) => x.name === 'firefox'); mutate(e); changed = JSON.stringify(e); }
    const txt = JSON.stringify(r); const rf = path.join(d, `results-${p}.json`); fs.writeFileSync(rf, txt); reps.push(rf);
    const mf = path.join(d, `run-meta-${p}.json`);
    fs.writeFileSync(mf, JSON.stringify({ schema: 'cc.run-meta/2', project: p, sha: SHA, runId: '1', runAttempt: '1', playwrightExitCode: 0, processSignal: null, processCompleted: true,
      jobStartedAt: '2026-12-13T10:00:00.000Z', metaWrittenAt: '2026-12-13T10:05:00.000Z', reportFile: `results-${p}.json`, reportSha256: sha256(txt) }));
    metas.push(mf);
  }
  const env = { ...process.env, GITHUB_STEP_SUMMARY: '' };
  const qs = spawnSync('node', [path.join(tmp, 'tools', 'qa-summary.mjs'), ...reps], { cwd: tmp, encoding: 'utf8', env });
  const gate = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...metas], { cwd: tmp, encoding: 'utf8',
    env: { ...env, NEEDS_JSON: JSON.stringify({ selftest: { result: 'success' }, 'browser-tests': { result: 'success' } }), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: '1', EXPECTED_RUN_ATTEMPT: '1' } });
  const stack = /\n\s+at /.test(qs.stderr + gate.stderr);
  const pick = (s) => s.split('\n').filter((l) => /^# |Bericht abgelehnt|firefox.*(fehlt|ist kein|ungültig|≠)|Browser firefox/.test(l)).slice(0, 4).map((l) => `    ${l}`).join('\n');
  const ok = expect === 'ablehnen' ? qs.status !== 0 && gate.status !== 0 && !stack : qs.status === 0 && gate.status === 0;
  results.push({ group, id, desc, qs: qs.status, gate: gate.status, stack, expect, ok });
  console.log(`--- ${id} ${desc}\n    config.projects[firefox] (firefox-Bericht): ${changed}\n    $ node tools/qa-summary.mjs <3 Berichte> → Exit ${qs.status} · $ node tools/ci-gate.mjs <3 Metadateien> → Exit ${gate.status} · Stacktrace: ${stack ? 'ja' : 'nein'}\n${pick(qs.stdout + qs.stderr + '\n' + gate.stdout + gate.stderr)}`);
}

console.log('=== Kontrolle (NK-05): vollständige gültige Berichte, alle Tests bestanden ===');
runCase('Kontrolle', 'K-00', 'unveränderter Kontrollbericht', null, 'annehmen');
console.log('\n=== Teil 1 (NK-02): je ein Pflichtfeld entfernt ===');
const FIELDS = ['id', 'outputDir', 'repeatEach', 'metadata', 'testDir', 'testIgnore', 'testMatch', 'timeout'];
FIELDS.forEach((f, i) => runCase('Entfernt', `R-0${i + 1}`, `config.projects[firefox].${f} fehlt`, (p) => { delete p[f]; }, 'ablehnen'));
console.log('\n=== Teil 2 (NK-03): falsche Typen/Strukturen (ablehnen) und gültige Varianten laut Typdefinition (annehmen) ===');
const T = [
  ['id', 5, 'ablehnen'], ['id', null, 'ablehnen'], ['id', 'webkit', 'ablehnen'],
  ['outputDir', 5, 'ablehnen'], ['outputDir', null, 'ablehnen'], ['outputDir', ['/x'], 'ablehnen'],
  ['repeatEach', '1', 'ablehnen'], ['repeatEach', -1, 'ablehnen'], ['repeatEach', null, 'ablehnen'],
  ['metadata', [], 'ablehnen'], ['metadata', null, 'ablehnen'], ['metadata', 'x', 'ablehnen'],
  ['testDir', 5, 'ablehnen'], ['testDir', {}, 'ablehnen'],
  ['testIgnore', '**/x', 'ablehnen'], ['testIgnore', [1], 'ablehnen'], ['testIgnore', [{}], 'ablehnen'], ['testIgnore', null, 'ablehnen'],
  ['testMatch', '**/*.spec.mjs', 'ablehnen'], ['testMatch', [null], 'ablehnen'], ['testMatch', {}, 'ablehnen'],
  ['timeout', '30000', 'ablehnen'], ['timeout', -1, 'ablehnen'], ['timeout', null, 'ablehnen'],
  // begründete Einschränkung (report-lib, unverändert seit D-047): repeatEach Ganzzahl ≥ 1, obwohl Playwright jede Zahl ≥ 0 annimmt
  ['repeatEach', 0, 'ablehnen'], ['repeatEach', 0.5, 'ablehnen'],
  ['repeatEach', 2, 'annehmen'], ['timeout', 0, 'annehmen'],
  ['metadata', { fiktiv: { verschachtelt: [1, 'a'] } }, 'annehmen'],
  ['testIgnore', ['/fiktiv-regex/i', '**/node_modules/**'], 'annehmen'], ['testMatch', [], 'annehmen'],
  ['outputDir', '', 'annehmen'],
];
T.forEach(([f, v, e], i) => runCase(e === 'ablehnen' ? 'Typ' : 'Gültig', `T-${String(i + 1).padStart(2, '0')}`, `config.projects[firefox].${f} = ${JSON.stringify(v)}`, (p) => { p[f] = v; }, e));

console.log('\n=== Zusammenfassung ===');
console.log('| Fall | Veränderung | erwartet | qa-summary | ci-gate | Stacktrace | Erwartung erfüllt |\n|---|---|---|---|---|---|---|');
for (const r of results) console.log(`| ${r.id} | ${r.desc} | ${r.expect} | ${r.qs} | ${r.gate} | ${r.stack ? 'ja' : 'nein'} | ${r.ok ? 'ja' : 'NEIN'} |`);
const bad = results.filter((r) => !r.ok);
console.log(`\nErfüllt: ${results.length - bad.length}/${results.length}${bad.length ? ` · nicht erfüllt: ${bad.map((r) => r.id).join(', ')}` : ''}`);
