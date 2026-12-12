#!/usr/bin/env node
// Selbsttest der Manifest-Integritätsprüfung (check-manifest.mjs).
// Teil A: temporäres Git-Repository mit Referenzstand (Schema- und Referenzvergleich, ohne Testliste).
// Teil B: Abgleich mit der echten Testliste in einer temporären Kopie von qa/ (benötigt npm-Abhängigkeiten).
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const QA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const res = [];
let n = 0;
const check = (name, expected, r, msg) => {
  const msgOk = !msg || r.stdout.includes(msg);
  const ok = r.status === expected && msgOk;
  res.push(ok);
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(++n).padStart(2)} ${name}: Exit ${r.status} (erwartet ${expected})${msg ? (msgOk ? ' · Meldung ✓' : ` · Meldung fehlt: "${msg}"`) : ''}`);
  if (!ok) console.log(r.stdout.split('\n').slice(0, 8).map((l) => '      ' + l).join('\n'));
};

// ---- Teil A
const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-manifest-selftest-'));
const g = (...a) => execFileSync('git', a, { cwd: repo, stdio: 'pipe', encoding: 'utf8' });
fs.mkdirSync(path.join(repo, 'qa', 'tools'), { recursive: true });
fs.mkdirSync(path.join(repo, 'docs'));
for (const f of ['check-manifest.mjs', 'manifest-lib.mjs']) fs.copyFileSync(path.join(QA, 'tools', f), path.join(repo, 'qa', 'tools', f));
fs.writeFileSync(path.join(repo, 'docs', 'DECISION_LOG.md'), '- D-901 (fiktiv): Prüfung F-02 entfällt.\n');
const P = ['chromium', 'firefox', 'webkit'];
const BASE = { requiredProjects: P, tests: [{ title: 'F-01 Eins' }, { title: 'F-02 Zwei' }, { title: 'B-01 Fehler' }, { title: 'I-01 Info' }, { title: 'L-01 Repo', projects: 'chromium-only' }] };
const writeM = (m) => fs.writeFileSync(path.join(repo, 'qa', 'qa-manifest.json'), JSON.stringify(m));
const writeA = (a) => (a === null ? fs.rmSync(path.join(repo, 'qa', 'manifest-changes.json'), { force: true }) : fs.writeFileSync(path.join(repo, 'qa', 'manifest-changes.json'), JSON.stringify(a)));
g('init', '-q');
g('config', 'user.email', ''); // bewusst leer: keine E-Mail-Adressen in Prüfwerkzeugen (L-04)
g('config', 'user.name', 'Selbsttest');
fs.writeFileSync(path.join(repo, 'README'), 'x'); g('add', '-A'); g('commit', '-qm', 'ohne Manifest');
const noManifestRef = g('rev-parse', 'HEAD').trim();
writeM(BASE); g('add', '-A'); g('commit', '-qm', 'Referenz');
const run = (args) => spawnSync('node', [path.join(repo, 'qa', 'tools', 'check-manifest.mjs'), '--no-list', ...args], { cwd: repo, encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '' } });
const without = (title) => ({ ...BASE, tests: BASE.tests.filter((t) => t.title !== title) });

writeM(BASE); writeA(null); check('Unverändert gegenüber Referenz', 0, run(['--base=HEAD']), '0 hinzugefügt, 0 entfernt');
writeM({ ...BASE, tests: [...BASE.tests, { title: 'F-03 Neu' }] }); check('Prüfung hinzugefügt', 0, run(['--base=HEAD']), '1 hinzugefügt');
writeM(without('F-02 Zwei')); check('Pflichtprüfung entfernt ohne Freigabe', 1, run(['--base=HEAD']), 'Pflichtprüfung entfernt oder umbenannt ohne dokumentierte Freigabe: "F-02 Zwei"');
writeM({ ...BASE, tests: BASE.tests.map((t) => (t.title === 'B-01 Fehler' ? { title: 'I-09 Fehler' } : t)) }); check('Bekannter Fehler zu Info herabgestuft', 1, run(['--base=HEAD']), '"B-01 Fehler"');
writeM(without('I-01 Info')); check('Info-Prüfung entfernt (zulässig)', 0, run(['--base=HEAD']));
writeM(without('F-02 Zwei')); writeA({ approvals: [{ title: 'F-02 Zwei', decision: 'D-901', reason: 'Fiktive Freigabe für den Selbsttest' }] });
check('Pflichtprüfung entfernt mit dokumentierter Freigabe (Entscheidung im Log)', 0, run(['--base=HEAD']));
writeA({ approvals: [{ title: 'F-02 Zwei', decision: 'D-999', reason: 'Entscheidung existiert nicht im Log' }] });
check('Freigabe verweist auf nicht vorhandene Entscheidung', 1, run(['--base=HEAD']), 'verweist auf keine Entscheidung');
writeA({ approvals: [{ title: 'F-02 Zwei', decision: 'D-901', reason: 'kurz' }] });
check('Freigabe ohne ausreichende Begründung', 1, run(['--base=HEAD']), 'Pflichtprüfung entfernt');
writeA(null);
writeM({ ...BASE, requiredProjects: ['chromium'] }); check('Browsermatrix verkürzt', 1, run(['--base=HEAD']), 'requiredProjects muss exakt');
writeM({ ...BASE, tests: BASE.tests.map((t) => (t.title === 'F-01 Eins' ? { ...t, projects: 'chromium-only' } : t)) }); check('Funktionsprüfung auf chromium-only eingeschränkt', 1, run(['--base=HEAD']), 'chromium-only');
writeM({ ...BASE, tests: [...BASE.tests, { title: 'F-01 Eins' }] }); check('Doppelter Titel', 1, run(['--base=HEAD']), 'Doppelter Titel');
writeM(BASE); check('Referenz ohne Manifest (nur Schema)', 0, run([`--base=${noManifestRef}`]), 'enthält kein Manifest');
check('Referenz nicht vorhanden', 2, run(['--base=gibt-es-nicht']), 'nicht verfügbar');
fs.writeFileSync(path.join(repo, 'qa', 'qa-manifest.json'), '{"tests": ['); check('Manifest beschädigt', 2, run(['--base=HEAD']), 'nicht lesbar');
fs.rmSync(repo, { recursive: true, force: true });

// ---- Teil B: Abgleich mit echter Testliste (temporäre Kopie, node_modules verlinkt)
if (!fs.existsSync(path.join(QA, 'node_modules', '@playwright', 'test'))) {
  console.log('[FAIL] Teil B nicht ausführbar: npm-Abhängigkeiten fehlen (npm ci in qa/)'); res.push(false);
} else {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-list-selftest-'));
  const copy = path.join(root, 'qa');
  fs.cpSync(QA, copy, { recursive: true, filter: (s) => !/\/(node_modules|reports|test-results)(\/|$)/.test(s) });
  fs.symlinkSync(path.join(QA, 'node_modules'), path.join(copy, 'node_modules'));
  fs.symlinkSync(path.join(QA, '..', 'games'), path.join(root, 'games')); // Testsammlung liest games/
  const runL = () => spawnSync('node', [path.join(copy, 'tools', 'check-manifest.mjs')], { cwd: copy, encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '' } });
  const mPath = path.join(copy, 'qa-manifest.json');
  const orig = JSON.parse(fs.readFileSync(mPath, 'utf8'));
  check('Echtes Manifest stimmt mit Testliste überein', 0, runL(), 'gültig');
  const victim = orig.tests.find((t) => t.title.startsWith('B-08a'));
  fs.writeFileSync(mPath, JSON.stringify({ ...orig, tests: orig.tests.filter((t) => t !== victim) }));
  check('Testfall ohne Manifesteintrag', 1, runL(), 'Test ohne Manifesteintrag');
  fs.writeFileSync(mPath, JSON.stringify({ ...orig, tests: [...orig.tests, { title: 'F-98 Erfundener Eintrag' }] }));
  check('Manifesteintrag ohne Testfall', 1, runL(), 'Manifesteintrag ohne Test');
  fs.rmSync(root, { recursive: true, force: true });
}

const bad = res.filter((x) => !x).length;
console.log(bad ? `SELBSTTEST MANIFEST NICHT BESTANDEN (${bad} von ${res.length})` : `SELBSTTEST MANIFEST BESTANDEN (${res.length} Fälle)`);
process.exit(bad ? 1 : 0);
