#!/usr/bin/env node
// Selbsttest der Manifest-Integrität (QS-WO003-003/004, nachgebessert QS-INT-001/-002 gemäß D-047).
// Teil A: Logik des Änderungsregisters (checkChangeRegistry) mit synthetischen Manifesten.
// Teil B: echtes check-manifest.mjs in einer lokalen Kopie dieses Repositorys (enthält die verbindliche Referenz 0d288bf):
//         schrittweise Entfernung über mehrere Commits/Pushes, fehlende Referenz (flacher Klon), beliebige Entscheidungs-ID,
//         Abgleich mit der Testliste, belegte Bestätigungen (nur Commits auf main), Schutz der Barrierefreiheits-Referenz
//         (feste Referenz 76575b0, verbindliche Negativtests 1–6 aus QS-INT-002). Nur fiktive Daten (D-008).
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { checkChangeRegistry, checkMandatoryKept, verifyConfirmation, canonicalRecord, recordSha256, BINDING_MANIFEST_REF, BINDING_INTEGRATION_REF, A11Y_BASELINE_SHA256, CONFIRMED_RECORDS_EVIDENCE } from './manifest-lib.mjs';

const QA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(QA, '..');
const res = []; let n = 0;
const pass = (name, ok, detail = '') => { res.push(ok); console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(++n).padStart(2)} ${name}${detail ? ` – ${detail}` : ''}`); };

// ---- Teil A
const P = ['chromium', 'firefox', 'webkit'];
const LOG = '- D-901 (fiktiv): Die Prüfung F-02 Zwei entfällt, weil die Funktion entfernt wurde.\n- D-902 (fiktiv): Ein ganz anderes Thema, Layout der Startseite.\n- D-903 (fiktiv): Info-Prüfung I-01 wird verbindliche Pflichtprüfung.\n- D-904 (fiktiv): Die Prüfung F-02 Zwei wird durch eine andere Pflichtprüfung ersetzt.\n';
const B = { requiredProjects: P, tests: [{ title: 'F-01 Eins' }, { title: 'F-02 Zwei' }, { title: 'B-01 Fehler' }, { title: 'I-01 Info' }, { title: 'L-01 Repo', projects: 'chromium-only' }] };
const without = (t) => ({ ...B, tests: B.tests.filter((x) => x.title !== t) });
const entry = (o) => ({ id: 'MC-001', type: 'removed', before: { title: 'F-02 Zwei' }, after: null, decision: 'D-901', decisionExcerpt: 'Die Prüfung F-02 Zwei entfällt', authorization: null, rationale: 'Fiktiver Selbsttest: Funktion entfernt, Prüfung entfällt.', review: { status: 'offen', by: 'Kim', reference: null }, ...o });
// Fiktiver Bestand an main-Commits: Prüfbericht und DECISION_LOG am Beleg-Commit (nur fiktive Inhalte, D-008)
const MAIN_C = 'c'.repeat(40); const OTHER_C = 'd'.repeat(40);
const mainFiles = { 'docs/reviews/REVIEW-OK.md': 'Fiktiver Prüfbericht. MC-001 einzeln geprüft und inhaltlich als gleichwertig bestätigt.',
  'docs/DECISION_LOG.md': '- D-950 (fiktiv, Nilesh): Änderung MC-001 inhaltlich bestätigt und freigegeben.\n- D-951 (fiktiv): Allgemeiner Beschluss ohne Bezug auf eine Änderungs-ID.\n' };
const evidenceReader = ({ commit, path: f }) => commit !== MAIN_C ? { ok: false, reason: `Commit ${commit.slice(0, 7)} gehört nicht zu main` } : (f in mainFiles ? { ok: true, text: mainFiles[f] } : { ok: false, reason: `${f} nicht vorhanden` });
const EV = { commit: MAIN_C, path: 'docs/reviews/REVIEW-OK.md', excerpt: 'MC-001 einzeln geprüft und inhaltlich als gleichwertig bestätigt', decision: 'D-950', decisionExcerpt: 'Änderung MC-001 inhaltlich bestätigt' };
const conf = (o = {}, by = 'Kim') => ({ status: 'bestätigt', by, reference: 'docs/reviews/REVIEW-OK.md', evidence: { ...EV, ...o } });
// QS-NP-B01: Künftige Bestätigungen müssen den kanonischen Datensatzhash nennen. bind: true ergänzt den fiktiven
// Prüfbericht um eine Zeile mit dem Hash des jeweils bestätigten Datensatzes und verwendet sie als Auszug.
const hashOf = (ch, cur) => recordSha256(canonicalRecord(ch, { baseManifest: B, stateManifest: cur, baseRef: BINDING_MANIFEST_REF }));
const bindTo = (ch, cur) => { const line = `${ch.id} Datensatz-SHA-256 ${hashOf(ch, cur)} inhaltlich geprüft und bestätigt.`;
  mainFiles['docs/reviews/REVIEW-OK.md'] += `\n${line}`; ch.review = { ...ch.review, evidence: { ...ch.review.evidence, excerpt: line } }; return ch; };
const A = (name, { cur = B, changes = [], expectOk, needle, bind = false, historical = new Map() }) => {
  if (bind) for (const ch of changes) if (ch.review?.status === 'bestätigt') bindTo(ch, cur);
  const r = checkChangeRegistry({ base: B, cur, registry: { changes }, decisionLog: LOG, evidenceReader, refLabel: 'Referenz', historical });
  const ok = expectOk ? r.violations.length === 0 : r.violations.some((v) => !needle || v.includes(needle));
  pass(`A ${name}`, ok, r.violations[0] || 'keine Verstöße');
};
const REPL = (after, o = {}) => ({ cur: { ...B, tests: [...without('F-02 Zwei').tests, { title: after }] }, changes: [entry({ type: 'reclassified', after: { title: after }, decision: 'D-904', decisionExcerpt: 'wird durch eine andere Pflichtprüfung ersetzt', ...o })] });
A('Keine Abweichung, leeres Register → gültig', { expectOk: true });
A('Pflichtprüfung entfernt ohne Registereintrag → Verstoß', { cur: without('F-02 Zwei'), needle: 'nicht im Änderungsregister dokumentiert: "F-02 Zwei"' });
A('Pflichtprüfung entfernt, Eintrag vollständig, aber Prüfung offen → Verstoß', { cur: without('F-02 Zwei'), changes: [entry()], needle: 'erfordert eine belegte bestätigte inhaltliche Prüfung' });
A('Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (belegter Prüfbericht und Entscheidung auf main nennen ID) → gültig', { cur: without('F-02 Zwei'), changes: [entry({ review: conf() })], expectOk: true, bind: true });
A('Bestätigung verweist auf Prüfbericht/Entscheidung ohne diese Änderungs-ID → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ id: 'MC-002', review: conf() })], needle: 'nennt MC-002 ausdrücklich' });
A('Beliebige vorhandene Entscheidungs-ID (D-902) mit Auszug aus D-901 → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ decision: 'D-902', review: conf() })], needle: 'steht nicht wörtlich in D-902' });
A('Auszug zu kurz → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ decisionExcerpt: 'F-02' })], needle: 'decisionExcerpt' });
A('Bestätigung durch nicht berechtigte Person → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf({}, 'Claude') })], needle: 'nicht freigabeberechtigte Person' });
A('Hochstufung I→R (Verschärfung) mit offener Prüfung → formal gültig', { cur: { ...B, tests: [...without('I-01 Info').tests, { title: 'R-09 Info jetzt Pflicht' }] }, changes: [entry({ type: 'reclassified', before: { title: 'I-01 Info' }, after: { title: 'R-09 Info jetzt Pflicht' }, decision: 'D-903', decisionExcerpt: 'Info-Prüfung I-01 wird verbindliche Pflichtprüfung' })], expectOk: true });
A('Herabstufung F→I mit offener Prüfung → Verstoß', { cur: { ...B, tests: [...without('F-02 Zwei').tests, { title: 'I-02 Zwei' }] }, changes: [entry({ type: 'reclassified', after: { title: 'I-02 Zwei' } })], needle: 'erfordert eine belegte bestätigte' });
A('Einschränkung auf chromium-only mit offener Prüfung → Verstoß', { cur: { ...B, tests: B.tests.map((t) => (t.title === 'F-01 Eins' ? { ...t, projects: 'chromium-only' } : t)) }, changes: [entry({ type: 'scope', before: { title: 'F-01 Eins' }, after: { title: 'F-01 Eins', projects: 'chromium-only' } })], needle: 'erfordert eine belegte bestätigte' });
A('Neue Pflichtprüfung nicht dokumentiert → Verstoß', { cur: { ...B, tests: [...B.tests, { title: 'F-03 Neu' }] }, needle: 'Ergänzung gegenüber Referenz nicht im Änderungsregister' });
A('Registereintrag ohne tatsächliche Änderung → Verstoß', { changes: [entry()], needle: 'entspricht keiner tatsächlichen Entfernung' });
A('Zwei Einträge für dieselbe Entfernung → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf() }), entry({ id: 'MC-002', review: conf() })], needle: 'mehrfach' });
A('Abgelehnte Änderung → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: { status: 'abgelehnt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } })], needle: 'abgelehnt' });

// QS-INT-001: Ersetzung einer Pflichtprüfung durch eine andere Pflichtprüfung
A('INT-001 Ersetzung Pflicht→Pflicht (F-02 → F-09) mit offener Prüfung → Verstoß (Lücke vor Korrektur)', { ...REPL('F-09 Ersatz'), needle: 'erfordert eine belegte bestätigte inhaltliche Prüfung' });
A('INT-001 Ersetzung anspruchsvoll → weniger anspruchsvoll (F-02 → L-09 chromium-only) offen → Verstoß', { ...REPL('L-09 Nur Dateiprüfung'), needle: 'auch wenn der Nachfolger Kategorie L hat' });
A('INT-001 Ersetzung Pflicht→Pflicht mit belegter Bestätigung → gültig', { ...(() => { const r = REPL('F-09 Ersatz'); r.changes[0].review = conf(); return r; })(), expectOk: true, bind: true });
A('INT-001 Umbenennung einer Pflichtprüfung (F-02 → F-02 Zwei neu) offen → Verstoß', { ...REPL('F-02 Zwei neu'), needle: 'erfordert eine belegte' });
A('INT-001 Bestätigung behauptet, Beleg fehlt → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-OK.md' } })], needle: 'Beleg (review.evidence) fehlt' });
A('INT-001 Beleg-Commit gehört nicht zu main → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf({ commit: OTHER_C }) })], needle: 'gehört nicht zu main' });
A('INT-001 Auszug steht nicht im Prüfbericht → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf({ excerpt: 'MC-001 ohne Einwände durchgewunken, keine Prüfung nötig' }) })], needle: 'Auszug steht nicht wörtlich in docs/reviews/REVIEW-OK.md' });
A('INT-001 Weder Entscheidung noch Prüfberichtsauszug nennen die ID → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf({ excerpt: 'einzeln geprüft und inhaltlich als gleichwertig bestätigt', decision: 'D-951', decisionExcerpt: 'Allgemeiner Beschluss ohne Bezug' }) })], needle: 'nennt MC-001 ausdrücklich' });
A('INT-001 Bestätigende Entscheidung nicht im DECISION_LOG des Beleg-Commits → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf({ decision: 'D-999' }) })], needle: 'D-999 nicht im DECISION_LOG' });
A('INT-001 Prüfbericht außerhalb docs/reviews → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf({ path: 'qa/README.md' }) })], needle: 'docs/reviews/*.md' });
A('INT-001 Verschärfung mit unbelegter behaupteter Bestätigung → Verstoß', { cur: { ...B, tests: [...without('I-01 Info').tests, { title: 'R-09 Info jetzt Pflicht' }] }, changes: [entry({ type: 'reclassified', before: { title: 'I-01 Info' }, after: { title: 'R-09 Info jetzt Pflicht' }, decision: 'D-903', decisionExcerpt: 'Info-Prüfung I-01 wird verbindliche Pflichtprüfung', review: { status: 'bestätigt', by: 'Kim', reference: 'x' } })], needle: 'behauptete Bestätigung nicht belegt' });

// ---- QS-NP-B01 (D-048/D-049): Bindung der Bestätigung an den kanonischen Datensatz (isoliert, synthetisch)
{
  const curRepl = (after) => ({ ...B, tests: [...without('F-02 Zwei').tests, { title: after }] });
  const repl = (after, o = {}) => entry({ type: 'reclassified', after: { title: after }, decision: 'D-904', decisionExcerpt: 'wird durch eine andere Pflichtprüfung ersetzt', review: conf(), ...o });
  // T03: bestätigter, gebundener Datensatz unverändert → angenommen
  const bound = bindTo(repl('F-09 Ersatz'), curRepl('F-09 Ersatz'));
  A('B01-T03 Gebundener Datensatz (Hash im Beleg) unverändert → gültig', { cur: curRepl('F-09 Ersatz'), changes: [bound], expectOk: true });
  // T01a/b: Datensatz nach der Bestätigung verändert, Beleg unverändert
  A('B01-T01a Nachfolger nachträglich geändert (F-09 → F-08), Beleg unverändert → Verstoß', { cur: curRepl('F-08 Anderer Ersatz'), changes: [{ ...bound, after: { title: 'F-08 Anderer Ersatz' } }], needle: 'nennt den kanonischen Datensatzhash' });
  A('B01-T01b Vorgänger nachträglich geändert (F-02 → F-01), Beleg unverändert → Verstoß', { cur: { ...B, tests: [...B.tests.filter((x) => x.title !== 'F-01 Eins'), { title: 'F-09 Ersatz' }] }, changes: [{ ...bound, before: { title: 'F-01 Eins' } }], needle: 'nennt den kanonischen Datensatzhash' });
  A('B01 Typ nachträglich geändert (reclassified → removed + F-09 ungeprüft) → Verstoß', { cur: curRepl('F-09 Ersatz'), changes: [{ ...bound, type: 'removed', after: null }], needle: 'nennt den kanonischen Datensatzhash' });
  A('B01 Entscheidungsbezug nachträglich geändert (D-901 statt D-904) → Verstoß', { cur: curRepl('F-09 Ersatz'), changes: [{ ...bound, decision: 'D-901', decisionExcerpt: 'Die Prüfung F-02 Zwei entfällt' }], needle: 'nennt den kanonischen Datensatzhash' });
  A('B01 Register und Hash gleichzeitig geändert (neuer Hash nur im Auszug, nicht im Prüfbericht) → Verstoß', { cur: curRepl('F-08 Anderer Ersatz'), changes: [(() => { const c = { ...bound, after: { title: 'F-08 Anderer Ersatz' } }; c.review = { ...c.review, evidence: { ...c.review.evidence, excerpt: `MC-001 Datensatz-SHA-256 ${hashOf(c, curRepl('F-08 Anderer Ersatz'))} inhaltlich geprüft und bestätigt.` } }; return c; })()], needle: 'Auszug steht nicht wörtlich' });
  // T02: Bestätigungen über einen Bereich (MC-001–003, reine Ergänzungen) gebunden; MC-003 umgewidmet für den Wegfall von F-02
  const add = (id, t) => ({ id, type: 'added', before: null, after: { title: t }, decision: 'D-903', decisionExcerpt: 'Info-Prüfung I-01 wird verbindliche Pflichtprüfung', authorization: null, rationale: 'Fiktive Ergänzung für den Selbsttest (D-008).', review: conf() });
  const curAdd = { ...B, tests: [...B.tests, { title: 'F-10 Neu' }, { title: 'F-11 Neu' }, { title: 'F-12 Neu' }] };
  const regAdd = [add('MC-001', 'F-10 Neu'), add('MC-002', 'F-11 Neu'), add('MC-003', 'F-12 Neu')].map((c) => bindTo(c, curAdd));
  A('B01-T02 Ausgangslage: drei gebundene Ergänzungen → gültig', { cur: curAdd, changes: regAdd, expectOk: true });
  const curReuse = { ...curAdd, tests: curAdd.tests.filter((x) => x.title !== 'F-02 Zwei') };
  const regReuse = [regAdd[0], regAdd[1], { ...regAdd[2], type: 'reclassified', before: { title: 'F-02 Zwei' } }];
  A('B01-T02 Bestätigung von MC-003 für den Wegfall der Pflichtprüfung F-02 wiederverwendet → Verstoß', { cur: curReuse, changes: regReuse, needle: 'MC-003: behauptete Bestätigung nicht belegt' });
  const kept = checkMandatoryKept({ ref: B, refLabel: 'Referenz', cur: curReuse, registry: { changes: regReuse }, evidenceReader, bindBase: B });
  pass('A B01-T02 checkMandatoryKept: Wiederverwendung → Verstoß', kept.violations.some((v) => v.includes('"F-02 Zwei"') && v.includes('nennt den kanonischen Datensatzhash')), kept.violations[0] || 'keine Verstöße');
  const keptOk = checkMandatoryKept({ ref: B, refLabel: 'Referenz', cur: curRepl('F-09 Ersatz'), registry: { changes: [bound] }, evidenceReader, bindBase: B });
  pass('A B01-T03 checkMandatoryKept: gebundene Ersetzung → gültig', keptOk.violations.length === 0, keptOk.violations[0] || 'keine Verstöße');
  // Historischer Beleg (Stand 76575b0 / D-046): synthetischer historischer Bestand, Beleg-Commit wie CONFIRMED_RECORDS_EVIDENCE
  const H = CONFIRMED_RECORDS_EVIDENCE;
  mainFiles.hist = { [H.path]: 'Fiktiver historischer Prüfbericht. Alle Einträge MC-001–003 einzeln geprüft und inhaltlich bestätigt.', 'docs/DECISION_LOG.md': `- ${H.decision} (fiktiv): MC-001–003 inhaltlich bestätigt\n` };
  const histReader = ({ commit, path: f }) => commit === H.commit ? (f in mainFiles.hist ? { ok: true, text: mainFiles.hist[f] } : { ok: false, reason: 'fehlt' }) : evidenceReader({ commit, path: f });
  const histRev = { status: 'bestätigt', by: 'Kim', reference: H.path, evidence: { commit: H.commit, path: H.path, excerpt: 'Alle Einträge MC-001–003 einzeln geprüft und inhaltlich bestätigt.', decision: H.decision, decisionExcerpt: 'MC-001–003 inhaltlich bestätigt' } };
  const hEntry = repl('F-09 Ersatz', { review: histRev });
  const hRec = canonicalRecord(hEntry, { baseManifest: B, stateManifest: curRepl('F-09 Ersatz'), baseRef: BINDING_MANIFEST_REF });
  const historical = new Map([['MC-001', { record: hRec, hash: recordSha256(hRec) }]]);
  const H_ = (name, cur, ch, expectOk, needle) => { const r = checkChangeRegistry({ base: B, cur, registry: { changes: [ch] }, decisionLog: LOG, evidenceReader: histReader, refLabel: 'Referenz', historical });
    pass(`A ${name}`, expectOk ? r.violations.length === 0 : r.violations.some((v) => v.includes(needle)), r.violations[0] || 'keine Verstöße'); };
  H_('B01 Historischer Beleg, Datensatz exakt wie bestätigter Stand → gültig', curRepl('F-09 Ersatz'), hEntry, true);
  H_('B01 Historischer Beleg, Nachfolger geändert → Verstoß', curRepl('F-08 Anderer Ersatz'), { ...hEntry, after: { title: 'F-08 Anderer Ersatz' } }, false, 'weicht vom bestätigten Stand');
  H_('B01 Historischer Beleg, Geltung eingeschränkt (chromium-only) → Verstoß', { ...B, tests: [...without('F-02 Zwei').tests, { title: 'F-09 Ersatz', projects: 'chromium-only' }] }, { ...hEntry, after: { title: 'F-09 Ersatz', projects: 'chromium-only' } }, false, 'abweichend: after');
  H_('B01 Historischer Beleg, Kategorie geändert (F-09 → I-09) → Verstoß', curRepl('I-09 Ersatz'), { ...hEntry, after: { title: 'I-09 Ersatz' } }, false, 'weicht vom bestätigten Stand');
  H_('B01 Historischer Beleg, Entscheidungsauszug geändert → Verstoß', curRepl('F-09 Ersatz'), { ...hEntry, decisionExcerpt: 'eine andere Pflichtprüfung ersetzt' }, false, 'abweichend: decisionExcerpt');
  H_('B01 Historischer Beleg für ID außerhalb des bestätigten Stands (MC-002) → Verstoß', curRepl('F-09 Ersatz'), { ...hEntry, id: 'MC-002' }, false, 'ist dort nicht enthalten');
  // Klarstellung D-049: vollständige SHA
  A('B01 Beleg-Commit als Kurzform (7 Zeichen) → Verstoß', { cur: without('F-02 Zwei'), changes: [entry({ review: conf({ commit: 'ccccccc' }) })], needle: 'vollständige Commit-SHA (40 Zeichen) erforderlich' });
  const vc = verifyConfirmation('MC-001', conf(), evidenceReader, {});
  pass('A B01 Bindung ohne ermittelbaren Datensatzhash → kontrolliert abgelehnt', vc.some((e) => e.includes('Datensatzhash nicht ermittelbar')), vc[0] || 'keine Mängel');
}

// ---- Teil B
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-manifest-selftest-'));
const clone = path.join(tmp, 'repo');
try { execFileSync('git', ['clone', '-q', ROOT, clone], { stdio: 'pipe' }); }
catch (e) { pass('B Lokale Kopie des Repositorys erstellen', false, String(e.stderr || e.message).split('\n')[0]); }
if (fs.existsSync(clone)) {
  const g = (...a) => execFileSync('git', a, { cwd: clone, encoding: 'utf8', stdio: 'pipe' });
  g('config', 'user.email', ''); g('config', 'user.name', 'Selbsttest');
  // origin/main der Arbeitskopie (Quelle der Belege) als origin/main in den Klon übernehmen; ohne main gelten Bestätigungen als nicht belegt.
  let mainOk = true; try { g('fetch', '-q', ROOT, '+refs/remotes/origin/main:refs/remotes/origin/main'); } catch { mainOk = false; }
  pass('B origin/main (Belegquelle) in der lokalen Kopie verfügbar', mainOk, mainOk ? g('rev-parse', 'refs/remotes/origin/main').trim().slice(0, 12) : 'refs/remotes/origin/main fehlt in der Arbeitskopie (fetch-depth: 0 / git fetch origin main)');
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

  expect('Arbeitsstand gegenüber verbindlicher Referenz formal gültig (ohne Testliste)', runCM(['--no-list']), 0, 'Pflichtprüfungen der Referenz 0d288bf unverändert vorhanden: 80 von 80');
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
  pass('B Push 2: Vergleich mit Push 1 allein meldet keine Abschwächung (Nachweis der früheren Lücke)', r2.stdout.includes(`Referenz ${push1.slice(0, 12)}: 0 entfallene/eingeschränkte Pflichtprüfungen`));
  expect('Push 2: auch die Integrationsreferenz 76575b0 meldet den Wegfall', r2, 1, `gegenüber Integrationsreferenz 76575b0 entfernt/eingeschränkt ohne belegte, an den Datensatz gebundene Bestätigung: "${victim}"`);
  // Legitimierung durch beliebige vorhandene Entscheidungs-ID
  const reg = JSON.parse(fs.readFileSync(path.join(clone, 'qa', 'manifest-changes.json'), 'utf8'));
  const log = fs.readFileSync(path.join(clone, 'docs', 'DECISION_LOG.md'), 'utf8');
  const d001 = (log.match(/D-001:? ([^\n]{20,60})/) || [])[1];
  reg.changes.push({ id: 'MC-099', type: 'removed', before: { title: victim }, after: null, decision: 'D-001', decisionExcerpt: d001, authorization: 'D-040', rationale: 'Versuch der Legitimierung mit beliebiger vorhandener Entscheidung.', review: { status: 'offen', by: 'Kim', reference: null } });
  fs.writeFileSync(path.join(clone, 'qa', 'manifest-changes.json'), JSON.stringify(reg, null, 1));
  expect('Entfernung mit beliebiger vorhandener Entscheidung (D-001, wörtlicher Auszug) und offener Prüfung → Verstoß', runCM(['--no-list']), 1, `MC-099: Entfernung/Ersetzung/Einschränkung der Pflichtprüfung "${victim}" erfordert eine belegte bestätigte inhaltliche Prüfung`);
  reg.changes[reg.changes.length - 1].review = { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/GIBT-ES-NICHT.md' };
  fs.writeFileSync(path.join(clone, 'qa', 'manifest-changes.json'), JSON.stringify(reg, null, 1));
  expect('… mit behaupteter Bestätigung ohne vorhandene Prüfdatei → Verstoß', runCM(['--no-list']), 1, 'MC-099: behauptete Bestätigung nicht belegt');
  g('checkout', '-q', '--', '.'); g('reset', '-q', '--hard', startCommit);

  // QS-INT-001 am echten Register: Belege der Bestätigungen MC-001–018 (Kim, D-046) und deren Manipulation
  const regPath = path.join(clone, 'qa', 'manifest-changes.json');
  const regOrig = fs.readFileSync(regPath, 'utf8');
  const withReg = (fn) => { const r = JSON.parse(regOrig); fn(r); fs.writeFileSync(regPath, JSON.stringify(r, null, 1)); };
  expect('Echte Bestätigungen MC-001–018 sind auf main belegt (Prüfbericht Kim, D-046)', runCM(['--no-list']), 0, 'Beleg docs/reviews/WO-003-INTEGRATION-KIM.md@d506281, D-046');
  withReg((r) => { r.changes[0].review.evidence.commit = BINDING_INTEGRATION_REF; });
  expect('Beleg-Commit nicht auf main (Integrationsbranch) → Verstoß', runCM(['--no-list']), 1, `MC-001: behauptete Bestätigung nicht belegt: Beleg nicht prüfbar: Commit ${BINDING_INTEGRATION_REF} gehört nicht zu main`);
  withReg((r) => { r.changes[4].review.evidence.excerpt = 'Alle 18 Einträge ohne Prüfung pauschal als gleichwertig übernommen.'; });
  expect('Manipulierter Prüfberichtsauszug → Verstoß', runCM(['--no-list']), 1, 'MC-005: behauptete Bestätigung nicht belegt: Auszug steht nicht wörtlich');
  withReg((r) => { r.changes[2].review.by = 'Claude'; });
  expect('Bestätigung Claude statt freigabeberechtigter Person → Verstoß', runCM(['--no-list']), 1, 'MC-003: behauptete Bestätigung nicht belegt: Bestätigung durch nicht freigabeberechtigte Person');
  fs.writeFileSync(regPath, regOrig);
  expect('main-Referenz nicht verfügbar → Bestätigungen nicht belegbar → Verstoß', runCM(['--no-list', '--main-ref=refs/remotes/origin/gibt-es-nicht']), 1, 'Beleg nicht prüfbar: main-Referenz');
  // Ersetzung einer Pflichtprüfung durch eine andere Pflichtprüfung im echten Manifest
  { const m = JSON.parse(fs.readFileSync(mPath, 'utf8')); const k = m.tests.findIndex((t) => t.title === victim); m.tests[k] = { ...m.tests[k], title: 'F-99 maus: fiktiver, schwächerer Ersatz' }; fs.writeFileSync(mPath, JSON.stringify(m, null, 1));
    withReg((r) => r.changes.push({ id: 'MC-098', type: 'reclassified', before: { title: victim }, after: { title: 'F-99 maus: fiktiver, schwächerer Ersatz' }, decision: 'D-046', decisionExcerpt: 'MC-001–018 inhaltlich bestätigt', authorization: 'D-047', rationale: 'Fiktiver Selbsttest: Ersetzung einer Pflichtprüfung durch eine andere Pflichtprüfung.', review: { status: 'offen', by: 'Kim', reference: null } }));
    expect('Ersetzung Pflicht→Pflicht im echten Manifest, Prüfung offen → Verstoß', runCM(['--no-list']), 1, `MC-098: Entfernung/Ersetzung/Einschränkung der Pflichtprüfung "${victim}" erfordert eine belegte bestätigte inhaltliche Prüfung (auch wenn der Nachfolger Kategorie F hat)`);
    g('checkout', '-q', '--', '.'); }
  // Entfernung einer erst bei der Integration ergänzten Pflichtprüfung (nur durch Integrationsreferenz 76575b0 geschützt)
  { const intVictim = 'R-02 maus: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029)';
    const m = JSON.parse(fs.readFileSync(mPath, 'utf8')); fs.writeFileSync(mPath, JSON.stringify({ ...m, tests: m.tests.filter((t) => t.title !== intVictim) }, null, 1));
    expect('Wegfall einer bei der Integration ergänzten Pflichtprüfung → Verstoß gegenüber 76575b0', runCM(['--no-list']), 1, `gegenüber Integrationsreferenz 76575b0 entfernt/eingeschränkt ohne belegte, an den Datensatz gebundene Bestätigung: "${intVictim}"`);
    g('checkout', '-q', '--', '.'); }

  // QS-NP-B01 integriert (echtes Register, Bezugsstand 76575b0)
  withReg((r) => { const a1 = r.changes[0].after; r.changes[0].after = r.changes[1].after; r.changes[1].after = a1; });
  expect('B01-T01 MC-001/MC-002 Nachfolger vertauscht, Bestätigung unverändert → Verstoß', runCM(['--no-list']), 1, `MC-001: behauptete Bestätigung nicht belegt: Datensatz weicht vom bestätigten Stand ${BINDING_INTEGRATION_REF} ab`);
  fs.writeFileSync(regPath, regOrig);
  { const m = JSON.parse(fs.readFileSync(mPath, 'utf8')); fs.writeFileSync(mPath, JSON.stringify({ ...m, tests: m.tests.filter((t) => t.title !== victim) }, null, 1));
    withReg((r) => { const e = r.changes[2]; e.type = 'reclassified'; e.before = { title: victim }; });
    const r = runCM(['--no-list', `--base=${startCommit}`]);
    expect('B01-T02 Bestätigung von MC-003 für Wegfall von F-13 maus wiederverwendet → Verstoß', r, 1, 'MC-003: behauptete Bestätigung nicht belegt: Datensatz weicht vom bestätigten Stand');
    pass('B B01-T02 … auch Integrationsreferenz und --base melden den Wegfall', r.stdout.includes(`gegenüber Integrationsreferenz 76575b0 entfernt/eingeschränkt ohne belegte, an den Datensatz gebundene Bestätigung: "${victim}"`) && r.stdout.includes(`gegenüber ${startCommit.slice(0, 12)} entfernt/eingeschränkt`));
    g('checkout', '-q', '--', '.'); fs.writeFileSync(regPath, regOrig); }
  withReg((r) => { r.changes[3].decisionExcerpt = r.changes[2].decisionExcerpt === r.changes[3].decisionExcerpt ? 'Doppelklick nicht als erfolgreicher Einfachklick werten' : r.changes[2].decisionExcerpt; });
  expect('B01 Entscheidungsauszug eines bestätigten Eintrags geändert → Verstoß', runCM(['--no-list']), 1, 'MC-004: behauptete Bestätigung nicht belegt: Datensatz weicht vom bestätigten Stand');
  fs.writeFileSync(regPath, regOrig);
  { const libP = path.join(clone, 'qa', 'tools', 'manifest-lib.mjs'); const libO = fs.readFileSync(libP, 'utf8');
    fs.writeFileSync(libP, libO.replace(/export const CONFIRMED_RECORDS_SET_SHA256 = '[0-9a-f]{64}'/, `export const CONFIRMED_RECORDS_SET_SHA256 = '${'0'.repeat(64)}'`));
    expect('B01 Gegenprobe des bestätigten Stands manipuliert → kein Freigabelauf (Exit 2)', runCM(['--no-list']), 2, 'Gegenprobe des bestätigten Stands');
    fs.writeFileSync(libP, libO); }
  withReg((r) => { r.changes[0].review.evidence.commit = r.changes[0].review.evidence.commit.slice(0, 12); });
  expect('B01 Beleg-Commit als Kurzform → Verstoß', runCM(['--no-list']), 1, 'MC-001: behauptete Bestätigung nicht belegt: Beleg: vollständige Commit-SHA');
  withReg((r) => { r.changes[0].review.evidence.commit = 'e'.repeat(40); });
  expect('B01 Beleg-Commit vollständig, aber nicht vorhanden → Verstoß', runCM(['--no-list']), 1, 'nicht als vollständige SHA eindeutig auflösbar');
  fs.writeFileSync(regPath, regOrig);
  expect('B01 --base als Kurzform → kein Freigabelauf (Exit 2)', runCM(['--no-list', `--base=${startCommit.slice(0, 7)}`]), 2, '--base erfordert eine vollständige 40-stellige Commit-SHA');
  expect('B01 --base als symbolischer Name → kein Freigabelauf (Exit 2)', runCM(['--no-list', '--base=HEAD']), 2, '--base erfordert eine vollständige 40-stellige Commit-SHA');
  expect('B01 --base vollständig, aber nicht vorhanden → kein Freigabelauf (Exit 2)', runCM(['--no-list', `--base=${'f'.repeat(40)}`]), 2, 'nicht verfügbar');

  // QS-INT-002: Barrierefreiheits-Altbestand AB-001 gegen feste Referenz 76575b0 (verbindliche Negativtests 1–6)
  const blp = path.join(clone, 'qa', 'a11y-baseline.json');
  const libp = path.join(clone, 'qa', 'tools', 'manifest-lib.mjs');
  const blOrig = fs.readFileSync(blp, 'utf8'); const libOrig = fs.readFileSync(libp, 'utf8');
  const shaOf = (t) => crypto.createHash('sha256').update(t).digest('hex');
  const writeBl = (fn, { fixConst = false } = {}) => { const bl = JSON.parse(blOrig); fn(bl); const t = JSON.stringify(bl, null, 1) + '\n'; fs.writeFileSync(blp, t);
    if (fixConst) fs.writeFileSync(libp, libOrig.replace(`export const A11Y_BASELINE_SHA256 = '${A11Y_BASELINE_SHA256}'`, `export const A11Y_BASELINE_SHA256 = '${shaOf(t)}'`)); return t; };
  const restoreBl = () => { fs.writeFileSync(blp, blOrig); fs.writeFileSync(libp, libOrig); };
  const first = Object.keys(JSON.parse(blOrig).entries.chromium)[0];
  const f0 = JSON.parse(blOrig).entries.chromium[first][0];
  const blE = JSON.parse(blOrig).entries; const P2 = Object.keys(blE);
  // Kandidat: Befund, der in Browser A vorkommt, im selben Zustand in Browser B aber nicht (Verschiebung = neue Zuordnung)
  const moveCand = (() => { for (const a of P2) for (const b of P2) if (a !== b) for (const [st, l] of Object.entries(blE[a])) for (const x of l) if (Array.isArray(blE[b][st]) && !blE[b][st].includes(x)) return [a, b, st, x]; return null; })();
  writeBl((bl) => bl.entries.chromium['start:/'].push('link-name|serious|footer > a'));
  expect('A11Y-1 Unautorisierte Erweiterung (nur Datei) → Verstoß', runCM(['--no-list']), 1, 'um 1 Befundkennung(en) erweitert bzw. umgeordnet ohne belegte Bestätigung');
  restoreBl();
  writeBl((bl) => bl.entries.chromium['start:/'].push('link-name|serious|footer > a'), { fixConst: true });
  { const r = runCM(['--no-list']); expect('A11Y-2 Gleichzeitige Manipulation von Datei und Prüfsummen-Konstante → Verstoß (feste Referenz)', r, 1, 'erweitert bzw. umgeordnet ohne belegte Bestätigung: chromium|start:/|link-name|serious|footer > a');
    pass('B A11Y-2 … Prüfsummenvergleich allein wäre unauffällig (Nachweis der früheren Lücke)', !r.stdout.includes('entspricht nicht A11Y_BASELINE_SHA256')); }
  g('commit', '-qam', 'Push A: Altbestand und Konstante erweitert');
  fs.appendFileSync(path.join(clone, 'qa', 'README.md'), '\nunverfänglich\n'); g('commit', '-qam', 'Push B: unverfänglich');
  expect('A11Y-3 Schrittweise Erweiterung über mehrere Pushes → Verstoß', runCM(['--no-list', `--base=${g('rev-parse', 'HEAD~1').trim()}`]), 1, 'erweitert bzw. umgeordnet ohne belegte Bestätigung');
  g('reset', '-q', '--hard', startCommit);
  fs.writeFileSync(libp, libOrig.replace(/export const BINDING_INTEGRATION_REF = '[0-9a-f]{40}'/, `export const BINDING_INTEGRATION_REF = '${'f'.repeat(40)}'`));
  expect('A11Y-4 Referenzcommit nicht abrufbar → kein Freigabelauf (Exit 2)', runCM(['--no-list']), 2, 'nicht verfügbar');
  restoreBl();
  writeBl((bl) => { bl.entries.chromium[first][0] = 'aria-allowed-role|serious|#fiktiv-neu'; }, { fixConst: true });
  expect('A11Y-5 Gleiche Anzahl, aber neuer konkreter Befund → Verstoß', runCM(['--no-list']), 1, 'chromium|' + first + '|aria-allowed-role|serious|#fiktiv-neu');
  restoreBl();
  for (const [lbl, fn, needle] of [
    ...(moveCand ? [['Browser', (bl) => { const [a, b, st, fx] = moveCand; bl.entries[a][st] = bl.entries[a][st].filter((x) => x !== fx); bl.entries[b][st].push(fx); }, `${moveCand[1]}|${moveCand[2]}|${moveCand[3]}`]]
      : [['Browser', (bl) => { const st = Object.keys(bl.entries.firefox).find((k) => !bl.entries.firefox[k].includes(f0)); bl.entries.chromium[first].shift(); bl.entries.firefox[st].push(f0); }, null]]),
    ['Zustand', (bl) => { bl.entries.chromium[first].shift(); bl.entries.chromium['start:/fiktiv/'] = [f0]; }, `chromium|start:/fiktiv/|${f0}`],
    ['Regel', (bl) => { bl.entries.chromium[first][0] = f0.replace(/^[^|]+/, 'image-alt'); }, `chromium|${first}|${f0.replace(/^[^|]+/, 'image-alt')}`],
    ['Schweregrad', (bl) => { bl.entries.chromium[first][0] = f0.replace('|serious|', '|critical|'); }, `chromium|${first}|${f0.replace('|serious|', '|critical|')}`],
  ]) {
    writeBl(fn, { fixConst: true });
    const r = runCM(['--no-list']);
    const ok = r.status === 1 && r.stdout.includes('erweitert bzw. umgeordnet ohne belegte Bestätigung') && (!needle || r.stdout.includes(needle));
    pass(`B A11Y-6 Veränderte Zuordnung (${lbl}) → Verstoß`, ok, `Exit ${r.status}`);
    restoreBl();
  }
  writeBl((bl) => { bl.entries.chromium[first].shift(); }, { fixConst: true });
  expect('A11Y Positiv: behobener Altbefund (Wegfall) ist kein Verstoß', runCM(['--no-list']), 0, '1 entfallen (behoben/entfernt)');
  restoreBl();
  withReg((r) => { r.a11yBaseline[0].referenceCommit = null; });
  expect('A11Y AB-001 ohne Referenzcommit → Verstoß', runCM(['--no-list']), 1, 'AB-001 muss auf die feste Referenz verweisen');
  fs.writeFileSync(regPath, regOrig);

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
