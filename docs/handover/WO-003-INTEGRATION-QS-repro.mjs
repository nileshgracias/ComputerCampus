#!/usr/bin/env node
// WO-003-INTEGRATION-QS (D-047): Reproduktion der Prüflücken QS-INT-001 bis -004.
// Läuft dieselben synthetischen Fälle gegen eine Werkzeugversion aus Git (--ref=<commit>) oder den Arbeitsstand (--ref=working).
// Aufruf aus dem Repository-Wurzelverzeichnis: node docs/handover/WO-003-INTEGRATION-QS-repro.mjs --ref=76575b0
// Benötigt: vollständige Git-Historie (Referenzen 0d288bf, 76575b0). Nur fiktive Daten (D-008).
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const ref = (process.argv.find((a) => a.startsWith('--ref=')) || '--ref=working').slice(6);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `qsint-repro-${ref}-`));
const rows = [];
const row = (id, name, r, note = '') => rows.push([id, name, r.status, (r.stdout + r.stderr).includes('    at ') ? 'Stacktrace (unkontrolliert)' : note]);

// Arbeitskopie des Repositorys auf dem gewünschten Stand der Prüfwerkzeuge
const clone = path.join(tmp, 'repo');
execFileSync('git', ['clone', '-q', ROOT, clone]);
const g = (...a) => execFileSync('git', a, { cwd: clone, encoding: 'utf8', stdio: 'pipe' });
g('config', 'user.email', ''); g('config', 'user.name', 'Repro');
// main-Stand als Belegquelle (wie in der CI: origin/main)
try { g('fetch', '-q', ROOT, '+refs/remotes/origin/main:refs/remotes/origin/main'); } catch { /* ältere Werkzeuge benötigen main nicht */ }
if (ref === 'working') {
  fs.rmSync(path.join(clone, 'qa'), { recursive: true, force: true });
  fs.cpSync(path.join(ROOT, 'qa'), path.join(clone, 'qa'), { recursive: true, filter: (s) => !/\/(node_modules|reports|test-results)(\/|$)/.test(s) });
  for (const f of ['docs/DECISION_LOG.md']) if (fs.existsSync(path.join(ROOT, f))) fs.copyFileSync(path.join(ROOT, f), path.join(clone, f));
  g('add', '-A'); try { g('commit', '-qm', 'Arbeitsstand'); } catch { /* unverändert */ }
} else g('checkout', '-q', ref);
const start = g('rev-parse', 'HEAD').trim();
const QA = path.join(clone, 'qa');
const cm = (args) => spawnSync('node', [path.join(QA, 'tools', 'check-manifest.mjs'), '--no-list', ...args], { cwd: QA, encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '' } });
const reset = () => { g('checkout', '-q', '--', '.'); g('reset', '-q', '--hard', start); };

// ---- QS-INT-001: Pflicht→Pflicht-Ersetzung ohne bestätigte inhaltliche Prüfung
{
  const mp = path.join(QA, 'qa-manifest.json'); const m = JSON.parse(fs.readFileSync(mp, 'utf8'));
  const victim = 'F-13 maus: Nicht-Bestehen bei 11/15 in einem Bereich, Fortschritt bleibt unverändert';
  const repl = 'F-99 maus: Seite lädt';
  m.tests = m.tests.filter((t) => t.title !== victim).concat([{ title: repl }]);
  fs.writeFileSync(mp, JSON.stringify(m, null, 1));
  const rp = path.join(QA, 'manifest-changes.json'); const reg = JSON.parse(fs.readFileSync(rp, 'utf8'));
  reg.changes.push({ id: 'MC-090', type: 'reclassified', before: { title: victim }, after: { title: repl }, decision: 'D-029',
    decisionExcerpt: 'Doppelklick nicht als erfolgreicher Einfachklick werten', authorization: 'D-040',
    rationale: 'Fiktiv: anspruchsvolle Pflichtprüfung durch triviale Pflichtprüfung ersetzt.', review: { status: 'offen', by: 'Kim', reference: null } });
  fs.writeFileSync(rp, JSON.stringify(reg, null, 1));
  row('QS-INT-001/a', 'F-13 (anspruchsvoll) durch F-99 (trivial) ersetzt, Prüfung offen', cm([]));
  reset();
}
// ---- QS-INT-002: Altbestand erweitern, Prüfsumme und Registereintrag mitändern; schrittweise über zwei Pushes
{
  const blp = path.join(QA, 'a11y-baseline.json'); const bl = JSON.parse(fs.readFileSync(blp, 'utf8'));
  bl.entries.chromium['start:/'].push('link-name|serious|footer > a');
  const text = JSON.stringify(bl, null, 1) + '\n'; fs.writeFileSync(blp, text);
  const lib = path.join(QA, 'tools', 'manifest-lib.mjs');
  fs.writeFileSync(lib, fs.readFileSync(lib, 'utf8').replace(/A11Y_BASELINE_SHA256 = '[0-9a-f]{64}'/, `A11Y_BASELINE_SHA256 = '${sha(text)}'`));
  const rp = path.join(QA, 'manifest-changes.json'); const reg = JSON.parse(fs.readFileSync(rp, 'utf8'));
  for (const e of reg.a11yBaseline || []) if (e.type === 'created') e.sha256 = sha(text);
  fs.writeFileSync(rp, JSON.stringify(reg, null, 1));
  row('QS-INT-002/a', 'Altbestand + Prüfsumme + Register gemeinsam erweitert (ohne --base)', cm([]));
  g('commit', '-qam', 'Push 1: Altbestand erweitert');
  const push1 = g('rev-parse', 'HEAD').trim();
  row('QS-INT-002/b1', 'Push 1, Vergleich mit vorherigem Push', cm([`--base=${start}`]));
  fs.appendFileSync(path.join(QA, 'README.md'), '\nunverfänglich\n'); g('commit', '-qam', 'Push 2');
  row('QS-INT-002/b2', 'Push 2, Vergleich nur mit Push 1 (schrittweise Umgehung)', cm([`--base=${push1}`]));
  reset();
}
// ---- QS-INT-003: Berichtsvalidierung (Teilprüfung chromium, synthetischer Bericht)
{
  const d = path.join(tmp, 'sum'); fs.mkdirSync(path.join(d, 'tools'), { recursive: true });
  for (const f of fs.readdirSync(path.join(QA, 'tools'))) if (f.endsWith('.mjs')) fs.copyFileSync(path.join(QA, 'tools', f), path.join(d, 'tools', f));
  fs.writeFileSync(path.join(d, 'qa-manifest.json'), JSON.stringify({ requiredProjects: ['chromium', 'firefox', 'webkit'], tests: [{ title: 'F-01 Funktion' }] }));
  const base = () => ({ config: { version: '1.63.0', projects: [{ name: 'chromium', retries: 0 }] }, errors: [],
    stats: { startTime: '2026-12-12T10:00:00.000Z', duration: 10, expected: 1, unexpected: 0, flaky: 0, skipped: 0 },
    suites: [{ title: 'a.spec.mjs', file: 'a.spec.mjs', specs: [{ title: 'F-01 Funktion', ok: true, tags: [], tests: [{ projectName: 'chromium', projectId: 'chromium', expectedStatus: 'passed', status: 'expected', timeout: 1000, annotations: [],
      results: [{ workerIndex: 0, parallelIndex: 0, status: 'passed', duration: 5, errors: [], stdout: [], stderr: [], retry: 0, startTime: '2026-12-12T10:00:01.000Z', annotations: [], attachments: [] }] }] }] }] });
  const runS = (id, name, mut) => { const j = base(); mut(j); const f = path.join(d, 'results-chromium.json'); fs.writeFileSync(f, JSON.stringify(j));
    row(id, name, spawnSync('node', [path.join(d, 'tools', 'qa-summary.mjs'), '--partial=chromium', f], { encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '' } }), '(3 = angenommen)'); };
  const r0 = (j) => j.suites[0].specs[0].tests[0].results[0];
  runS('QS-INT-003/0', 'Gültiger Bericht (Positivfall)', () => {});
  runS('QS-INT-003/a', 'Annotation ist eine Zahl statt Objekt', (j) => { r0(j).annotations = [5]; });
  runS('QS-INT-003/b', 'Fehlerobjekt mit message als Zahl (Ergebnis failed)', (j) => { const r = r0(j); r.status = 'failed'; r.error = { message: 5 }; r.errors = [{ message: 5 }]; const t = j.suites[0].specs[0].tests[0]; t.status = 'unexpected'; j.suites[0].specs[0].ok = false; j.stats.expected = 0; j.stats.unexpected = 1; });
  runS('QS-INT-003/c', 'Ergebnis passed, aber mit Fehlerliste', (j) => { r0(j).errors = [{ message: 'Assertion failed' }]; });
  runS('QS-INT-003/d', 'duration als Text', (j) => { r0(j).duration = 'fünf'; });
  runS('QS-INT-003/e', 'config.version fehlt', (j) => { delete j.config.version; });
  runS('QS-INT-003/f', 'Ergebnis failed ohne jede Fehlerangabe', (j) => { const r = r0(j); r.status = 'failed'; const t = j.suites[0].specs[0].tests[0]; t.status = 'unexpected'; j.suites[0].specs[0].ok = false; j.stats.expected = 0; j.stats.unexpected = 1; });
  runS('QS-INT-003/g', 'Übersprungenes Ergebnis bei expectedStatus passed', (j) => { r0(j).status = 'skipped'; const t = j.suites[0].specs[0].tests[0]; t.status = 'skipped'; j.stats.expected = 0; j.stats.skipped = 1; });
}
// ---- QS-INT-004: CI-Gate
{
  const d = path.join(tmp, 'gate'); fs.mkdirSync(path.join(d, 'tools'), { recursive: true });
  for (const f of fs.readdirSync(path.join(QA, 'tools'))) if (f.endsWith('.mjs')) fs.copyFileSync(path.join(QA, 'tools', f), path.join(d, 'tools', f));
  const S = 'c'.repeat(40);
  const mkReport = (p, unexpected) => JSON.stringify({ config: { version: '1.63.0', projects: [{ name: p, retries: 0 }] }, errors: [],
    stats: { startTime: '2026-12-12T10:00:00.000Z', duration: 10, expected: unexpected ? 0 : 1, unexpected: unexpected ? 1 : 0, flaky: 0, skipped: 0 },
    suites: [{ title: 'a', file: 'a', specs: [{ title: 'F-01 Funktion', ok: !unexpected, tags: [], tests: [{ projectName: p, projectId: p, timeout: 1000, expectedStatus: 'passed', status: unexpected ? 'unexpected' : 'expected', annotations: [],
      results: [{ workerIndex: 0, parallelIndex: 0, status: unexpected ? 'failed' : 'passed', duration: 1, errors: unexpected ? [{ message: 'x' }] : [], stdout: [], stderr: [], retry: 0, startTime: '2026-12-12T10:00:01.000Z', annotations: [], attachments: [], ...(unexpected ? { error: { message: 'x' } } : {}) }] }] }] }] });
  const v2 = fs.readFileSync(path.join(d, 'tools', 'ci-gate.mjs'), 'utf8').includes('cc.run-meta/2');
  const runG = (id, name, { code = {}, unexpected = {}, extraMeta = {}, skip = [], needs = { selftest: { result: 'success' }, 'browser-tests': { result: 'success' } } }) => {
    const dir = path.join(d, id.replace(/\W/g, '_')); const metas = [];
    for (const p of ['chromium', 'firefox', 'webkit']) {
      if (skip.includes(p)) continue;
      fs.mkdirSync(path.join(dir, p), { recursive: true }); const rep = mkReport(p, unexpected[p] ?? true);
      fs.writeFileSync(path.join(dir, p, `results-${p}.json`), rep);
      const c = code[p] ?? 1;
      const meta = { schema: v2 ? 'cc.run-meta/2' : 'cc.run-meta/1', project: p, sha: S, runId: '1', runAttempt: '1', playwrightExitCode: c, processSignal: c >= 128 ? c - 128 : null, processCompleted: true,
        jobStartedAt: '2026-12-12T09:59:00.000Z', metaWrittenAt: '2026-12-12T10:05:00.000Z', reportFile: `results-${p}.json`, reportSha256: sha(rep), ...(extraMeta[p] || {}) };
      fs.writeFileSync(path.join(dir, p, `run-meta-${p}.json`), JSON.stringify(meta)); metas.push(path.join(dir, p, `run-meta-${p}.json`));
    }
    row(id, name, spawnSync('node', [path.join(d, 'tools', 'ci-gate.mjs'), ...metas], { encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '', NEEDS_JSON: JSON.stringify(needs), EXPECTED_SHA: S, EXPECTED_RUN_ID: '1', EXPECTED_RUN_ATTEMPT: '1' } }), '(0 = Gate grün)');
  };
  runG('QS-INT-004/0', 'Regulärer Testfehler (Exit 1, Bericht mit Fehlern) – Positivfall', {});
  runG('QS-INT-004/a', 'Exitcode 137 (Prozess abgebrochen), Bericht vollständig', { code: { webkit: 137 } });
  runG('QS-INT-004/b', 'Exitcode 0, aber Bericht enthält fehlgeschlagene Tests', { code: { firefox: 0 } });
  runG('QS-INT-004/c', 'Exitcode 1, aber Bericht vollständig bestanden', { unexpected: { chromium: false } });
  runG('QS-INT-004/d', 'Exitcode 2 (Konfigurations-/Ausführungsfehler), Bericht vorhanden', { code: { chromium: 2 } });
  runG('QS-INT-004/e', 'Browser-Job fehlgeschlagen, Berichte vorhanden', { needs: { selftest: { result: 'success' }, 'browser-tests': { result: 'failure' } } });
  runG('QS-INT-004/f', 'Metadaten ohne Prozessabschluss/Zeitstempel', { extraMeta: { firefox: { processCompleted: undefined, jobStartedAt: undefined } } });
  runG('QS-INT-004/g', 'Browserbericht und Metadaten für webkit fehlen', { skip: ['webkit'] });
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Werkzeugstand: ${ref}`);
console.log('| Fall | Beschreibung | Exit | Hinweis |');
console.log('|---|---|---|---|');
for (const r of rows) console.log(`| ${r.join(' | ')} |`);
