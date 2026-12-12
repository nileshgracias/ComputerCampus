#!/usr/bin/env node
// Selbsttest des Auswertungswerkzeugs mit synthetischen Berichten (keine Browser nötig).
// Nachweis: Positivfall → Exit 0; Negativfälle (Fehlschlag, nicht ausgeführt, übersprungen, nicht registriert,
// test.fail, fehlendes Browserprojekt, Info-Fehler ohne Einfluss) → erwarteter Exit-Code.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-selftest-'));
fs.mkdirSync(path.join(tmp, 'tools')); fs.mkdirSync(path.join(tmp, 'reports'));
fs.copyFileSync(path.join(HERE, 'qa-summary.mjs'), path.join(tmp, 'tools', 'qa-summary.mjs'));
fs.writeFileSync(path.join(tmp, 'qa-manifest.json'), JSON.stringify({ requiredProjects: ['chromium', 'firefox'], tests: [
  { title: 'F-01 Funktion' }, { title: 'B-01 Bekannter Fehler' }, { title: 'I-01 Info' }, { title: 'L-01 Repo', projects: 'chromium-only' } ] }));

const spec = (title, project, status, extra = {}) => ({ title, tests: [{ projectName: project, expectedStatus: extra.expected || 'passed', annotations: [], results: (extra.results || [status]).map((s) => ({ status: s })) }] });
const report = (specs) => ({ suites: [{ title: 'x', specs }], errors: [] });
const all = (over = {}) => {
  const base = [];
  for (const p of ['chromium', 'firefox']) for (const t of ['F-01 Funktion', 'B-01 Bekannter Fehler', 'I-01 Info']) base.push([t, p, 'passed']);
  base.push(['L-01 Repo', 'chromium', 'passed'], ['L-01 Repo', 'firefox', 'skipped']);
  return base.map(([t, p, s]) => { const k = `${t}|${p}`; return k in over ? over[k] : spec(t, p, s); }).filter(Boolean);
};
const CASES = [
  ['Positivfall: alle Pflichtprüfungen bestanden', all(), 0],
  ['Funktionsprüfung fehlgeschlagen', all({ 'F-01 Funktion|firefox': spec('F-01 Funktion', 'firefox', 'failed') }), 1],
  ['Bekannter Fehler reproduziert (rot)', all({ 'B-01 Bekannter Fehler|chromium': spec('B-01 Bekannter Fehler', 'chromium', 'failed') }), 1],
  ['Pflichtprüfung nicht ausgeführt', all({ 'F-01 Funktion|chromium': null }), 1],
  ['Pflichtprüfung übersprungen', all({ 'F-01 Funktion|chromium': spec('F-01 Funktion', 'chromium', 'skipped') }), 1],
  ['Pflichtprüfung erst im Wiederholungsversuch bestanden (flaky)', all({ 'F-01 Funktion|chromium': spec('F-01 Funktion', 'chromium', '', { results: ['failed', 'passed'] }) }), 1],
  ['test.fail()-Markierung', all({ 'B-01 Bekannter Fehler|chromium': spec('B-01 Bekannter Fehler', 'chromium', 'passed', { expected: 'failed' }) }), 1],
  ['Nicht registrierter Test', [...all(), spec('F-99 Unbekannt', 'chromium', 'passed')], 1],
  ['Browserprojekt fehlt vollständig', all({ 'F-01 Funktion|firefox': null, 'B-01 Bekannter Fehler|firefox': null, 'I-01 Info|firefox': null, 'L-01 Repo|firefox': null }), 1],
  ['Info-Prüfung fehlgeschlagen (ohne Einfluss)', all({ 'I-01 Info|chromium': spec('I-01 Info', 'chromium', 'failed') }), 0],
  ['Repository-Prüfung fehlgeschlagen', all({ 'L-01 Repo|chromium': spec('L-01 Repo', 'chromium', 'failed') }), 1],
];
let bad = 0;
for (const [name, specs, expected] of CASES) {
  const f = path.join(tmp, 'reports', 'r.json');
  fs.writeFileSync(f, JSON.stringify(report(specs)));
  let code = 0;
  try { execFileSync('node', [path.join(tmp, 'tools', 'qa-summary.mjs'), f], { stdio: 'pipe', env: { ...process.env, GITHUB_STEP_SUMMARY: '' } }); } catch (e) { code = e.status; }
  const ok = code === expected;
  if (!ok) bad++;
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}: Exit ${code} (erwartet ${expected})`);
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(bad ? `SELBSTTEST NICHT BESTANDEN (${bad})` : 'SELBSTTEST BESTANDEN');
process.exit(bad ? 1 : 0);
