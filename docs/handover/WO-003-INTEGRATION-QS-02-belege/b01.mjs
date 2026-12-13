#!/usr/bin/env node
// QS-NP-B01 – Reproduktion (nur lesend). Temporäres Prüfskript außerhalb des Repository-Arbeitsverzeichnisses.
// Aufruf: node /tmp/qsnp-scripts/b01.mjs <pfad-zum-temporären-klon>
// Teil 1: isolierte Funktionen mit vollständig synthetischen Daten (D-008).
// Teil 2: Zusammenspiel mit check-manifest.mjs in einem temporären Klon (Prüfstand 9060168), Aufruf wie in der CI
//         (mit Testlisten-Abgleich und den --base-Referenzen, die der Workflow bei einem Push setzt).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const CLONE = path.resolve(process.argv[2] || '/tmp/qsnp-work/clone');
const QA = path.join(CLONE, 'qa');
const lib = await import(path.join(QA, 'tools', 'manifest-lib.mjs'));
const { verifyConfirmation, checkChangeRegistry, checkMandatoryKept } = lib;
const show = (label, v) => console.log(`${label}: ${JSON.stringify(v)}`);

console.log('=== Teil 1: isolierte Funktionen (synthetisch) ===');
const P = ['chromium', 'firefox', 'webkit'];
const LOG = [
  '- D-901 (fiktiv): Die Prüfung F-02 Zwei wird durch eine andere Pflichtprüfung ersetzt.',
  '- D-902 (fiktiv): Neue Prüfungen F-10, F-11 und F-12 werden ergänzt.',
  '- D-950 (fiktiv, Nilesh): Änderung MC-001 inhaltlich bestätigt.',
  '- D-951 (fiktiv, Nilesh): Änderungen MC-001–003 inhaltlich bestätigt.',
].join('\n') + '\n';
const MAIN_C = 'c'.repeat(40);
const mainFiles = {
  'docs/reviews/REVIEW-FIKTIV.md': 'Fiktiver Prüfbericht. MC-001 einzeln geprüft und inhaltlich als gleichwertig bestätigt.',
  'docs/DECISION_LOG.md': LOG,
};
const evidenceReader = ({ commit, path: f }) => commit !== MAIN_C ? { ok: false, reason: 'nicht auf main' } : (f in mainFiles ? { ok: true, text: mainFiles[f] } : { ok: false, reason: `${f} fehlt` });
const rev = (decision, decisionExcerpt) => ({ status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-FIKTIV.md',
  evidence: { commit: MAIN_C, path: 'docs/reviews/REVIEW-FIKTIV.md', excerpt: 'einzeln geprüft und inhaltlich als gleichwertig bestätigt', decision, decisionExcerpt } });
const base = { requiredProjects: P, tests: [{ title: 'F-01 Eins' }, { title: 'F-02 Zwei' }, { title: 'F-03 Drei' }, { title: 'I-01 Info' }] };
const mk = (titles) => ({ requiredProjects: P, tests: titles.map((title) => ({ title })) });
const entry = (o) => ({ id: 'MC-001', type: 'reclassified', decision: 'D-901', decisionExcerpt: 'wird durch eine andere Pflichtprüfung ersetzt', authorization: null,
  rationale: 'Fiktive Begründung für den Reproduktionsfall (D-008).', review: rev('D-950', 'Änderung MC-001 inhaltlich bestätigt'), ...o });
const runReg = (label, cur, changes) => { const r = checkChangeRegistry({ base, cur, registry: { changes }, decisionLog: LOG, evidenceReader, refLabel: 'Basis' }); show(`${label} → violations`, r.violations); return r.violations; };

// T03 isoliert: bestätigte Ersetzung F-02 → F-09, unverändert
const confirmed = entry({ before: { title: 'F-02 Zwei' }, after: { title: 'F-09 Ersatz geprüft' } });
const t03 = runReg('B01-T03 isoliert (bestätigter Datensatz F-02 → F-09, unverändert)', mk(['F-01 Eins', 'F-03 Drei', 'I-01 Info', 'F-09 Ersatz geprüft']), [confirmed]);
show('B01-T03 isoliert verifyConfirmation(MC-001)', verifyConfirmation('MC-001', confirmed.review, evidenceReader));

// T01 isoliert: dieselbe Bestätigung, Nachfolger nachträglich ausgetauscht (F-09 → F-08 ungeprüft)
const t01a = runReg('B01-T01a isoliert (after nachträglich F-08 statt F-09)', mk(['F-01 Eins', 'F-03 Drei', 'I-01 Info', 'F-08 Anderer Ersatz']),
  [entry({ before: { title: 'F-02 Zwei' }, after: { title: 'F-08 Anderer Ersatz' } })]);
// T01 isoliert: Vorgänger nachträglich ausgetauscht (jetzt entfällt F-03 statt F-02)
const t01b = runReg('B01-T01b isoliert (before nachträglich F-03 statt F-02)', mk(['F-01 Eins', 'F-02 Zwei', 'I-01 Info', 'F-09 Ersatz geprüft']),
  [entry({ before: { title: 'F-03 Drei' }, after: { title: 'F-09 Ersatz geprüft' } })]);
show('B01-T01 isoliert: Signatur verifyConfirmation (Parameteranzahl)', verifyConfirmation.length);

// T02 isoliert: Bestätigung über einen Bereich (MC-001–003) für reine Ergänzungen; MC-003 wird umgewidmet und deckt
// zusätzlich den Wegfall der Pflichtprüfung F-02 ab.
const add = (id, t) => ({ id, type: 'added', before: null, after: { title: t }, decision: 'D-902', decisionExcerpt: 'Neue Prüfungen F-10, F-11 und F-12 werden ergänzt',
  authorization: null, rationale: 'Fiktive Ergänzung für den Reproduktionsfall (D-008).', review: rev('D-951', 'Änderungen MC-001–003 inhaltlich bestätigt') });
const regAdd = [add('MC-001', 'F-10 Neu'), add('MC-002', 'F-11 Neu'), add('MC-003', 'F-12 Neu')];
const curAdd = mk(['F-01 Eins', 'F-02 Zwei', 'F-03 Drei', 'I-01 Info', 'F-10 Neu', 'F-11 Neu', 'F-12 Neu']);
const t02ok = runReg('B01-T02 Ausgangslage isoliert (MC-001–003 Ergänzungen, bestätigt)', curAdd, regAdd);
const regReuse = [regAdd[0], regAdd[1], { ...regAdd[2], type: 'reclassified', before: { title: 'F-02 Zwei' } }];
const curReuse = mk(['F-01 Eins', 'F-03 Drei', 'I-01 Info', 'F-10 Neu', 'F-11 Neu', 'F-12 Neu']);
const t02 = runReg('B01-T02 isoliert (MC-003-Bestätigung deckt nun Wegfall der Pflichtprüfung F-02)', curReuse, regReuse);
const kept = checkMandatoryKept({ ref: base, refLabel: 'Integrationsreferenz', cur: curReuse, registry: { changes: regReuse }, evidenceReader });
show('B01-T02 isoliert checkMandatoryKept', kept);

console.log('\n=== Teil 2: check-manifest.mjs im temporären Klon (Prüfstand 9060168) ===');
const g = (...a) => execFileSync('git', a, { cwd: CLONE, encoding: 'utf8' }).trim();
show('HEAD', g('rev-parse', 'HEAD')); show('origin/main', g('rev-parse', 'refs/remotes/origin/main'));
const mergeBase = g('merge-base', 'HEAD', 'refs/remotes/origin/main');
const ARGS = [`--base=${g('rev-parse', 'HEAD')}`, `--base=${mergeBase}`]; // wie Workflow bei einem Folge-Push
show('Argumente (wie CI bei Push)', ARGS);
const reset = () => g('checkout', '-q', '--', '.');
const cm = (label) => {
  const r = spawnSync('node', ['tools/check-manifest.mjs', ...ARGS], { cwd: QA, encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '' } });
  const lines = (r.stdout + r.stderr).split('\n').filter((l) => /^# |^- |MC-00[1-3] |MC-01[0-8]? |Verstoß|nicht/.test(l) && !/^\| (MC-0(0[4-9]|1\d))/.test(l));
  console.log(`--- ${label}\n$ (cd ${QA} && node tools/check-manifest.mjs ${ARGS.join(' ')})\nExit ${r.status}\n${lines.join('\n')}`);
  return r.status;
};
const regPath = path.join(QA, 'manifest-changes.json');
const reg = () => JSON.parse(fs.readFileSync(regPath, 'utf8'));
const writeReg = (r) => fs.writeFileSync(regPath, JSON.stringify(r, null, 1) + '\n');

const i03 = cm('B01-T03 integriert: unveränderter Stand');

// T01 integriert: Vorher-Nachher-Zuordnung zweier bestätigter Einträge nachträglich vertauscht
{ const r = reg(); const a1 = r.changes[0].after; r.changes[0].after = r.changes[1].after; r.changes[1].after = a1; writeReg(r);
  show('B01-T01 manipuliert MC-001', { before: r.changes[0].before.title, after: r.changes[0].after.title });
  show('B01-T01 manipuliert MC-002', { before: r.changes[1].before.title, after: r.changes[1].after.title }); }
const i01 = cm('B01-T01 integriert: MC-001/MC-002 Nachfolger vertauscht, Bestätigung unverändert');
reset();

// T02 integriert: Bestätigung von MC-003 (Ergänzung F-40 start:/) für den Wegfall der Pflichtprüfung F-13 maus wiederverwendet
const victim = 'F-13 maus: Nicht-Bestehen bei 11/15 in einem Bereich, Fortschritt bleibt unverändert';
{ const mp = path.join(QA, 'qa-manifest.json'); const m = JSON.parse(fs.readFileSync(mp, 'utf8'));
  const old = m.tests.find((t) => t.title === victim);
  m.tests = m.tests.filter((t) => t.title !== victim); fs.writeFileSync(mp, JSON.stringify(m, null, 1) + '\n');
  const sp = path.join(QA, 'tests', '03-mouse-challenge.spec.mjs'); const src = fs.readFileSync(sp, 'utf8');
  const needle = 'test(`F-13 ${game}:';
  if (!src.includes(needle)) throw new Error('Testdefinition F-13 nicht gefunden');
  fs.writeFileSync(sp, src.replace(needle, "(game === 'maus' ? () => {} : test)(`F-13 ${game}:"));
  const r = reg(); const e = r.changes[2];
  show('B01-T02 MC-003 vorher', { type: e.type, before: e.before, after: e.after.title, review: e.review.status });
  e.type = 'reclassified'; e.before = { title: victim, ...(old.projects ? { projects: old.projects } : {}) }; writeReg(r);
  show('B01-T02 MC-003 nachher', { type: e.type, before: e.before.title, after: e.after.title, review: e.review.status, evidence: e.review.evidence.decision }); }
const i02 = cm('B01-T02 integriert: Pflichtprüfung F-13 maus entfernt (Manifest + Testdefinition), Bestätigung von MC-003 wiederverwendet');
reset();
show('Klon nach Rücksetzung sauber (git status --short, ohne node_modules-Link)', g('status', '--short').split('\n').filter((l) => l && !l.includes('node_modules')));

console.log('\n=== Zusammenfassung (Annahme = keine Verstöße bzw. Exit 0) ===');
const verdict = (ok, expectedReject) => (expectedReject ? (ok ? 'ANGENOMMEN (erwartet: Ablehnung)' : 'abgelehnt (erwartet)') : (ok ? 'angenommen (erwartet)' : 'ABGELEHNT (erwartet: Annahme)'));
console.log(`B01-T01 isoliert a/b: ${verdict(!t01a.length, true)} / ${verdict(!t01b.length, true)} · integriert: Exit ${i01} → ${verdict(i01 === 0, true)}`);
console.log(`B01-T02 isoliert: ${verdict(!t02.length && !kept.violations.length, true)} (Ausgangslage ${t02ok.length ? 'ungültig' : 'gültig'}) · integriert: Exit ${i02} → ${verdict(i02 === 0, true)}`);
console.log(`B01-T03 isoliert: ${verdict(!t03.length, false)} · integriert: Exit ${i03} → ${verdict(i03 === 0, false)}`);
