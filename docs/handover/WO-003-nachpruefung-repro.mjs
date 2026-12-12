#!/usr/bin/env node
// WO-003 Nachprüfung (D-031): Reproduktion der Befunde an der alten Auswertung (0d288bf) und Gegenprobe mit der neuen.
// Aufruf aus dem Repository-Wurzelverzeichnis: node docs/handover/WO-003-nachpruefung-repro.mjs
// Synthetische, fiktive Berichte (D-008). Benötigt git-Zugriff auf Commit 0d288bf.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const P = ['chromium', 'firefox', 'webkit'];
const TESTS = ['F-01 Funktion', 'B-01 Bekannter Fehler'];
const MANIFEST = { requiredProjects: P, tests: TESTS.map((title) => ({ title })) };
const rep = (project, entries, statsOverride) => {
  const specs = entries.map(([t, s, proj]) => ({ title: t, tests: [{ projectName: proj || project, expectedStatus: 'passed', annotations: [], results: [{ status: s }] }] }));
  const st = { expected: specs.filter((x) => x.tests[0].results[0].status === 'passed').length, unexpected: specs.filter((x) => x.tests[0].results[0].status !== 'passed').length, flaky: 0, skipped: 0 };
  return { config: {}, suites: [{ title: 'x', specs }], stats: statsOverride || st, errors: [] };
};
const green = (p) => rep(p, TESTS.map((t) => [t, 'passed']));

function setup(version) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), `repro-${version}-`));
  fs.mkdirSync(path.join(d, 'tools'));
  if (version === 'alt') fs.writeFileSync(path.join(d, 'tools', 'qa-summary.mjs'), execFileSync('git', ['show', '0d288bf:qa/tools/qa-summary.mjs'], { cwd: ROOT }));
  else for (const f of ['qa-summary.mjs', 'manifest-lib.mjs']) fs.copyFileSync(path.join(ROOT, 'qa', 'tools', f), path.join(d, 'tools', f));
  return d;
}
const CASES = [
  ['R1 Widersprüchliches Duplikat (B-01 failed, zweiter Eintrag passed) im Freigabelauf', () => {
    const c = rep('chromium', [['F-01 Funktion', 'passed'], ['B-01 Bekannter Fehler', 'failed']]);
    c.suites.push({ title: 'y', specs: [{ title: 'B-01 Bekannter Fehler', tests: [{ projectName: 'chromium', expectedStatus: 'passed', annotations: [], results: [{ status: 'passed' }] }] }] }); c.stats.expected++;
    return { files: { 'results-chromium.json': c, 'results-firefox.json': green('firefox'), 'results-webkit.json': green('webkit') } }; }],
  ['R2 QA_REQUIRED_PROJECTS=chromium mit nur einem Browserbericht', () => ({ files: { 'results-chromium.json': green('chromium') }, env: { QA_REQUIRED_PROJECTS: 'chromium' } })],
  ['R3 QA_REQUIRED_PROJECTS="," mit fehlgeschlagener Pflichtprüfung', () => ({ files: { 'results-chromium.json': rep('chromium', [['F-01 Funktion', 'failed']]) }, env: { QA_REQUIRED_PROJECTS: ',' } })],
  ['R4 Angegebene Berichtsdatei fehlt (webkit)', () => ({ files: { 'results-chromium.json': green('chromium'), 'results-firefox.json': green('firefox') }, extra: ['results-webkit.json'] })],
  ['R5 Manifest auf chromium verkürzt, B-01 gestrichen', () => ({ files: { 'results-chromium.json': rep('chromium', [['F-01 Funktion', 'passed']]) }, manifest: { requiredProjects: ['chromium'], tests: [{ title: 'F-01 Funktion' }] } })],
  ['R7 results-firefox.json enthält chromium-Ergebnisse (Zusammenführungsfehler)', () => ({ files: { 'results-chromium.json': green('chromium'), 'results-firefox.json': rep('firefox', TESTS.map((t) => [t, 'passed', 'chromium'])), 'results-webkit.json': green('webkit') }, env: {} })],
  ['R8 Beschädigte Berichtsdatei', () => ({ files: { 'results-chromium.json': green('chromium'), 'results-firefox.json': green('firefox'), 'results-webkit.json': '{"suites": [' } })],
  ['R9 Unvollständiger Bericht (Statistik nennt 5 Tests, enthalten 2)', () => ({ files: { 'results-chromium.json': green('chromium'), 'results-firefox.json': green('firefox'), 'results-webkit.json': rep('webkit', TESTS.map((t) => [t, 'passed']), { expected: 5, unexpected: 0, flaky: 0, skipped: 0 }) } })],
  ['P1 Positivfall: alle drei Browser grün', () => ({ files: Object.fromEntries(P.map((p) => [`results-${p}.json`, green(p)])) })],
];
const rows = [];
for (const [name, mk] of CASES) {
  const row = [name];
  for (const v of ['alt', 'neu']) {
    const d = setup(v);
    const c = mk();
    fs.writeFileSync(path.join(d, 'qa-manifest.json'), JSON.stringify(c.manifest || MANIFEST));
    const rd = path.join(d, 'reports'); fs.mkdirSync(rd);
    const files = Object.entries(c.files).map(([f, x]) => { fs.writeFileSync(path.join(rd, f), typeof x === 'string' ? x : JSON.stringify(x)); return path.join(rd, f); });
    for (const e of c.extra || []) files.push(path.join(rd, e));
    const env = { ...process.env, GITHUB_STEP_SUMMARY: '' }; delete env.QA_REQUIRED_PROJECTS;
    const r = spawnSync('node', [path.join(d, 'tools', 'qa-summary.mjs'), ...files], { encoding: 'utf8', env: { ...env, ...(c.env || {}) } });
    row.push(r.status);
    fs.rmSync(d, { recursive: true, force: true });
  }
  rows.push(row);
}
// R6: CI-Zusammenführung per cp (alt) vs. direkte Übergabe (neu)
{
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'repro-cp-'));
  for (const a of ['x', 'y']) { fs.mkdirSync(path.join(d, `dl/qa-report-${a}/reports`), { recursive: true }); fs.writeFileSync(path.join(d, `dl/qa-report-${a}/reports/results-chromium.json`), a); }
  fs.mkdirSync(path.join(d, 'out'));
  execFileSync('find', ['dl', '-name', 'results-*.json', '-exec', 'cp', '{}', 'out/', ';'], { cwd: d }); // wie im alten Workflow
  rows.push(['R6 CI alt: cp aus 2 Artefakten mit gleichem Dateinamen', `${fs.readdirSync(path.join(d, 'out')).length} Datei (eine still überschrieben)`, 'neu: Dateien werden direkt übergeben, Duplikat → Exit 1 (Selbsttest Fall 17)']);
  fs.rmSync(d, { recursive: true, force: true });
}
console.log('| Fall | Exit alt (0d288bf) | Exit neu |');
console.log('|---|---|---|');
for (const r of rows) console.log(`| ${r.join(' | ')} |`);
