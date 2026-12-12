#!/usr/bin/env node
// Selbsttest der Manifest-Integrität (QS-WO003-003/004).
// Teil A: Logik des Änderungsregisters (checkChangeRegistry) mit synthetischen Manifesten.
// Teil B: echtes check-manifest.mjs in einer lokalen Kopie dieses Repositorys (enthält die verbindliche Referenz 0d288bf):
//         schrittweise Entfernung über mehrere Commits/Pushes, fehlende Referenz (flacher Klon), beliebige Entscheidungs-ID,
//         Abgleich mit der Testliste, Schutz der Barrierefreiheits-Referenz.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkChangeRegistry, BINDING_MANIFEST_REF } from './manifest-lib.mjs';

const QA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(QA, '..');
const res = []; let n = 0;
const pass = (name, ok, detail = '') => { res.push(ok); console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(++n).padStart(2)} ${name}${detail ? ` – ${detail}` : ''}`); };

// ---- Teil A
const P = ['chromium', 'firefox', 'webkit'];
const LOG = '- D-901 (fiktiv): Die Prüfung F-02 Zwei entfällt, weil die Funktion entfernt wurde.\n- D-902 (fiktiv): Ein ganz anderes Thema, Layout der Startseite.\n- D-903 (fiktiv): Info-Prüfung I-01 wird verbindliche Pflichtprüfung.\n';
const B = { requiredProjects: P, tests: [{ title: 'F-01 Eins' }, { title: 'F-02 Zwei' }, { title: 'B-01 Fehler' }, { title: 'I-01 Info' }, { title: 'L-01 Repo', projects: 'chromium-only' }] };
const without = (t) => ({ ...B, tests: B.tests.filter((x) => x.title !== t) });
const entry = (o) => ({ id: 'MC-001', type: 'removed', before: { title: 'F-02 Zwei' }, after: null, decision: 'D-901', decisionExcerpt: 'Die Prüfung F-02 Zwei entfällt', authorization: null, rationale: 'Fiktiver Selbsttest: Funktion entfernt, Prüfung entfällt.', review: { status: 'offen', by: 'Kim', reference: null }, ...o });
const reviewFiles = { 'docs/reviews/REVIEW-OK.md': 'Bestätigt: MC-001' };
const rfe = (ref, id) => ref in reviewFiles && reviewFiles[ref].includes(id);
const A = (name, { cur = B, changes = [], expectOk, needle }) => {
  const r = checkChangeRegistry({ base: B, cur, registry: { changes }, decisionLog: LOG, reviewFileExists: rfe, refLabel: 'Referenz' });
  const ok = expectOk ? r.violations.length === 0 : r.violations.some((v) => !needle || v.includes(needle));
  pass(`A ${name}`, ok, r.violations[0] || 'keine Verstöße');
};
A('Keine Abweichung, leeres Register → gültig', { expectOk: true });
A('Pflichtprüfung entfernt ohne Registereintrag → Verstoß', { cur: without('F-02 Zwei'), needle: 'nicht im Änderungsregister dokumentiert: "F-02 Zwei"' });
A('Pflichtprüfung entfernt, Eintrag vollständig, aber Prüfung offen → Verstoß', { cur: without('F-02 Zwei'), changes: [entry()], needle: 'erfordert bestätigte inhaltliche Prüfung' });
A('Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (Prüfdatei nennt ID) → gültig', { cur: without('F-02 Zwei'), changes: [entry({ review: { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } })], expectOk: true });
A('Bestätigung verweist auf Prüfdatei ohne Änderungs-ID → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ id: 'MC-002', review: { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } })], needle: 'erfordert bestätigte inhaltliche Prüfung' });
A('Beliebige vorhandene Entscheidungs-ID (D-902) mit Auszug aus D-901 → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ decision: 'D-902', review: { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } })], needle: 'steht nicht wörtlich in D-902' });
A('Auszug zu kurz → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ decisionExcerpt: 'F-02' })], needle: 'decisionExcerpt' });
A('Bestätigung durch nicht berechtigte Person → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: { status: 'bestätigt', by: 'Claude', reference: 'docs/reviews/REVIEW-OK.md' } })], needle: 'erfordert bestätigte inhaltliche Prüfung' });
A('Hochstufung I→R (Verschärfung) mit offener Prüfung → formal gültig', { cur: { ...B, tests: [...without('I-01 Info').tests, { title: 'R-09 Info jetzt Pflicht' }] }, changes: [entry({ type: 'reclassified', before: { title: 'I-01 Info' }, after: { title: 'R-09 Info jetzt Pflicht' }, decision: 'D-903', decisionExcerpt: 'Info-Prüfung I-01 wird verbindliche Pflichtprüfung' })], expectOk: true });
A('Herabstufung F→I mit offener Prüfung → Verstoß', { cur: { ...B, tests: [...without('F-02 Zwei').tests, { title: 'I-02 Zwei' }] }, changes: [entry({ type: 'reclassified', after: { title: 'I-02 Zwei' } })], needle: 'Abschwächung' });
A('Einschränkung auf chromium-only mit offener Prüfung → Verstoß', { cur: { ...B, tests: B.tests.map((t) => (t.title === 'F-01 Eins' ? { ...t, projects: 'chromium-only' } : t)) }, changes: [entry({ type: 'scope', before: { title: 'F-01 Eins' }, after: { title: 'F-01 Eins', projects: 'chromium-only' } })], needle: 'Abschwächung' });
A('Neue Pflichtprüfung nicht dokumentiert → Verstoß', { cur: { ...B, tests: [...B.tests, { title: 'F-03 Neu' }] }, needle: 'Ergänzung gegenüber Referenz nicht im Änderungsregister' });
A('Registereintrag ohne tatsächliche Änderung → Verstoß', { changes: [entry()], needle: 'entspricht keiner tatsächlichen Entfernung' });
A('Zwei Einträge für dieselbe Entfernung → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } }), entry({ id: 'MC-002', review: { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } })], needle: 'mehrfach' });
A('Abgelehnte Änderung → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: { status: 'abgelehnt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } })], needle: 'abgelehnt' });

// ---- Teil B
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-manifest-selftest-'));
const clone = path.join(tmp, 'repo');
try { execFileSync('git', ['clone', '-q', ROOT, clone], { stdio: 'pipe' }); }
catch (e) { pass('B Lokale Kopie des Repositorys erstellen', false, String(e.stderr || e.message).split('\n')[0]); }
if (fs.existsSync(clone)) {
  const g = (...a) => execFileSync('git', a, { cwd: clone, encoding: 'utf8', stdio: 'pipe' });
  g('config', 'user.email', ''); g('config', 'user.name', 'Selbsttest');
  // Arbeitsstand (auch nicht committete Prüfwerkzeuge) übernehmen und als Basis committen
  fs.rmSync(path.join(clone, 'qa'), { recursive: true, force: true });
  fs.cpSync(QA, path.join(clone, 'qa'), { recursive: true, filter: (s) => !/\/(node_modules|reports|test-results)(\/|$)/.test(s) });
  fs.copyFileSync(path.join(ROOT, 'docs', 'DECISION_LOG.md'), path.join(clone, 'docs', 'DECISION_LOG.md'));
  g('add', '-A'); try { g('commit', '-qm', 'Selbsttest: Arbeitsstand'); } catch { /* nichts zu committen */ }
  const startCommit = g('rev-parse', 'HEAD').trim();
  const hasNm = fs.existsSync(path.join(QA, 'node_modules', '@playwright', 'test'));
  if (hasNm) fs.symlinkSync(path.join(QA, 'node_modules'), path.join(clone, 'qa', 'node_modules'));
  const runCM = (args, cwd = clone) => spawnSync('node', [path.join(cwd, 'qa', 'tools', 'check-manifest.mjs'), ...args], { cwd: path.join(cwd, 'qa'), encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '' } });
  const expect = (name, r, code, needle) => pass(`B ${name}`, r.status === code && (!needle || r.stdout.includes(needle)), `Exit ${r.status} (erwartet ${code})${needle && !r.stdout.includes(needle) ? ` · Meldung fehlt: "${needle}"` : ''}`);
  const mPath = path.join(clone, 'qa', 'qa-manifest.json');
  const orig = JSON.parse(fs.readFileSync(mPath, 'utf8'));

  expect('Arbeitsstand gegenüber verbindlicher Referenz formal gültig (ohne Testliste)', runCM(['--no-list']), 0, 'Pflichtprüfungen der Referenz unverändert vorhanden: 80 von 80');
  if (hasNm) expect('Arbeitsstand: Manifest stimmt exakt mit Testliste überein', runCM([]), 0, 'formal gültig');
  else pass('B Testlisten-Abgleich', false, 'npm-Abhängigkeiten fehlen (npm ci in qa/)');

  // Schrittweise Entfernung über zwei Pushes
  const victim = 'F-13 maus: Nicht-Bestehen bei 11/15 in einem Bereich, Fortschritt bleibt unverändert';
  fs.writeFileSync(mPath, JSON.stringify({ ...orig, tests: orig.tests.filter((t) => t.title !== victim) }, null, 1));
  g('commit', '-qam', 'Push 1: Pflichtprüfung entfernt');
  const push1 = g('rev-parse', 'HEAD').trim();
  expect('Push 1 (Entfernung, Vergleich mit vorherigem Push) → Verstoß', runCM(['--no-list', `--base=${startCommit}`]), 1, `Entfernung gegenüber Referenz 0d288bf nicht im Änderungsregister dokumentiert: "${victim}"`);
  fs.appendFileSync(path.join(clone, 'qa', 'README.md'), '\nunverfänglich\n');
  g('commit', '-qam', 'Push 2: unverfängliche Änderung');
  const r2 = runCM(['--no-list', `--base=${push1}`]);
  expect('Push 2 (Vergleich nur mit Push 1 wäre unauffällig) → verbindliche Referenz bleibt Verstoß', r2, 1, `nicht im Änderungsregister dokumentiert: "${victim}"`);
  pass('B Push 2: Vergleich mit Push 1 allein meldet keine Abschwächung (Nachweis der früheren Lücke)', r2.stdout.includes(`Referenz ${push1.slice(0, 12)}: 0 undokumentierte Abschwächungen`));
  // Legitimierung durch beliebige vorhandene Entscheidungs-ID
  const reg = JSON.parse(fs.readFileSync(path.join(clone, 'qa', 'manifest-changes.json'), 'utf8'));
  const log = fs.readFileSync(path.join(clone, 'docs', 'DECISION_LOG.md'), 'utf8');
  const d001 = (log.match(/D-001:? ([^\n]{20,60})/) || [])[1];
  reg.changes.push({ id: 'MC-099', type: 'removed', before: { title: victim }, after: null, decision: 'D-001', decisionExcerpt: d001, authorization: 'D-040', rationale: 'Versuch der Legitimierung mit beliebiger vorhandener Entscheidung.', review: { status: 'offen', by: 'Kim', reference: null } });
  fs.writeFileSync(path.join(clone, 'qa', 'manifest-changes.json'), JSON.stringify(reg, null, 1));
  expect('Entfernung mit beliebiger vorhandener Entscheidung (D-001, wörtlicher Auszug) und offener Prüfung → Verstoß', runCM(['--no-list']), 1, 'MC-099: Abschwächung einer Pflichtprüfung: erfordert bestätigte inhaltliche Prüfung');
  reg.changes[reg.changes.length - 1].review = { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/GIBT-ES-NICHT.md' };
  fs.writeFileSync(path.join(clone, 'qa', 'manifest-changes.json'), JSON.stringify(reg, null, 1));
  expect('… mit behaupteter Bestätigung ohne vorhandene Prüfdatei → Verstoß', runCM(['--no-list']), 1, 'MC-099: Abschwächung');
  g('checkout', '-q', '--', '.'); g('reset', '-q', '--hard', startCommit);

  // Barrierefreiheits-Referenz unautorisiert erweitert
  const blp = path.join(clone, 'qa', 'a11y-baseline.json');
  if (fs.existsSync(blp)) {
    const bl = JSON.parse(fs.readFileSync(blp, 'utf8'));
    bl.entries.chromium['start:/'].push('link-name|serious|footer > a');
    fs.writeFileSync(blp, JSON.stringify(bl, null, 1) + '\n');
    expect('Barrierefreiheits-Referenz unautorisiert erweitert → Verstoß (Prüfsumme)', runCM(['--no-list']), 1, 'entspricht nicht der verbindlichen Prüfsumme');
    g('checkout', '-q', '--', '.');
  } else pass('B Barrierefreiheits-Referenz vorhanden', false, 'qa/a11y-baseline.json fehlt');

  // Testliste
  if (hasNm) {
    const v = orig.tests.find((t) => t.title.startsWith('B-08a'));
    fs.writeFileSync(mPath, JSON.stringify({ ...orig, tests: orig.tests.filter((t) => t !== v) }));
    expect('Testfall ohne Manifesteintrag → Verstoß', runCM([]), 1, 'Test ohne Manifesteintrag');
    fs.writeFileSync(mPath, JSON.stringify({ ...orig, tests: [...orig.tests, { title: 'F-98 Erfundener Eintrag' }] }));
    expect('Manifesteintrag ohne Testfall → Verstoß', runCM([]), 1, 'Manifesteintrag ohne Test');
    g('checkout', '-q', '--', '.');
  }

  // Flacher Klon ohne verbindliche Referenz
  const shallow = path.join(tmp, 'flach');
  try {
    execFileSync('git', ['clone', '-q', '--depth', '1', `file://${clone}`, shallow], { stdio: 'pipe' });
    fs.rmSync(path.join(shallow, 'qa'), { recursive: true, force: true });
    fs.cpSync(path.join(clone, 'qa'), path.join(shallow, 'qa'), { recursive: true, filter: (s) => !/node_modules/.test(s) });
    let hasRef = true; try { execFileSync('git', ['cat-file', '-e', `${BINDING_MANIFEST_REF}^{commit}`], { cwd: shallow, stdio: 'pipe' }); } catch { hasRef = false; }
    pass('B Flacher Klon enthält die verbindliche Referenz nicht', !hasRef);
    expect('Flacher Klon: verbindliche Referenz fehlt → kein Freigabelauf (Exit 2)', runCM(['--no-list'], shallow), 2, 'nicht verfügbar');
  } catch (e) { pass('B Flacher Klon', false, String(e.stderr || e.message).split('\n')[0]); }
}
fs.rmSync(tmp, { recursive: true, force: true });
const bad = res.filter((x) => !x).length;
console.log(bad ? `SELBSTTEST MANIFEST NICHT BESTANDEN (${bad} von ${res.length})` : `SELBSTTEST MANIFEST BESTANDEN (${res.length} Fälle)`);
process.exit(bad ? 1 : 0);
