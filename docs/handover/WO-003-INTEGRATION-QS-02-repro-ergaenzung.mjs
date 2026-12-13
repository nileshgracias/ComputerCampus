#!/usr/bin/env node
// WO-003-INTEGRATION-QS-02 – ergänzende Reproduktion vor/nach der Korrektur (nur lesend, synthetische Daten gemäß D-008).
// Ergänzt die unveränderten Skripte des Reproduktionsberichts vom 12.12.2026 (b01.mjs, b02.mjs, b02b.mjs) um
//  (1) QS-NP-B03: Reproduktionsfall aus WO-003-INTEGRATION-QS-02 (Jobbeginn 10:00, Berichtsbeginn 10:00:30, Dauer 60 min,
//      Metadaten 10:05), gültigen Kontrollbericht und Grenzwerte (Ende genau Metadaten + 2000 ms bzw. + 2001 ms),
//  (2) QS-NP-B01-T03 mit gebundenem Beleg: derselbe synthetische Datensatz wie b01.mjs (F-02 → F-09), dessen Prüfbericht
//      den kanonischen Datensatzhash nennt (Regel D-048 für künftige Bestätigungen). Vor der Korrektur gibt es keinen
//      kanonischen Hash; der Fall wird dort mit dem ungebundenen Beleg ausgeführt.
// Aufruf: node docs/handover/WO-003-INTEGRATION-QS-02-repro-ergaenzung.mjs <klon-verzeichnis>
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const CLONE = path.resolve(process.argv[2] || '.');
const TOOLS = path.join(CLONE, 'qa', 'tools');
const SHA = '9060168564171837e5781b3db96fe7ee4e7a3b1e';
console.log(`Werkzeugstand: ${CLONE}`);

// (1) B03
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qs02-b03-'));
fs.mkdirSync(path.join(tmp, 'tools'));
for (const f of ['ci-gate.mjs', 'report-lib.mjs', 'manifest-lib.mjs']) fs.copyFileSync(path.join(TOOLS, f), path.join(tmp, 'tools', f));
const T0 = '2026-12-12T10:00:30.000Z';
const report = (p, statsDuration) => JSON.stringify({ config: { version: '1.63.0', projects: [{ outputDir: '/fiktiv/out', repeatEach: 1, retries: 0, metadata: {}, id: p, name: p, testDir: '/fiktiv/tests', testIgnore: [], testMatch: ['**/*.spec.mjs'], timeout: 30000 }] },
  suites: [{ title: 'x.spec.mjs', file: 'x.spec.mjs', line: 0, column: 0, specs: [{ title: 'F-01 Fiktive Funktion', ok: false, tags: [], id: 'a1', file: 'x.spec.mjs', line: 1, column: 1,
    tests: [{ timeout: 30000, annotations: [], expectedStatus: 'passed', projectId: p, projectName: p, status: 'unexpected',
      results: [{ workerIndex: 0, parallelIndex: 0, status: 'failed', duration: 5, error: { message: 'Fiktiver Fehler' }, errors: [{ message: 'Fiktiver Fehler' }], stdout: [], stderr: [], retry: 0, startTime: T0, annotations: [], attachments: [] }] }] }] }],
  errors: [], stats: { startTime: T0, duration: statsDuration, expected: 0, unexpected: 1, flaky: 0, skipped: 0 } });
const gate = (id, name, firefoxDuration) => {
  const dir = path.join(tmp, id); const metas = [];
  for (const p of ['chromium', 'firefox', 'webkit']) {
    const d = path.join(dir, p); fs.mkdirSync(d, { recursive: true });
    const txt = report(p, p === 'firefox' ? firefoxDuration : 10); fs.writeFileSync(path.join(d, `results-${p}.json`), txt);
    const mf = path.join(d, `run-meta-${p}.json`);
    fs.writeFileSync(mf, JSON.stringify({ schema: 'cc.run-meta/2', project: p, sha: SHA, runId: '1', runAttempt: '1', playwrightExitCode: 1, processSignal: null, processCompleted: true,
      jobStartedAt: '2026-12-12T10:00:00.000Z', metaWrittenAt: '2026-12-12T10:05:00.000Z', reportFile: `results-${p}.json`, reportSha256: crypto.createHash('sha256').update(txt).digest('hex') }));
    metas.push(mf);
  }
  const r = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...metas], { cwd: tmp, encoding: 'utf8',
    env: { ...process.env, GITHUB_STEP_SUMMARY: '', NEEDS_JSON: JSON.stringify({ selftest: { result: 'success' }, 'browser-tests': { result: 'success' } }), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: '1', EXPECTED_RUN_ATTEMPT: '1' } });
  const lines = (r.stdout + r.stderr).split('\n').filter((l) => /^# CI-Gate|Browser firefox/.test(l));
  console.log(`--- ${id} ${name} (firefox stats.duration = ${firefoxDuration} ms)\n$ node tools/ci-gate.mjs <3 Metadateien> → Exit ${r.status}\n${lines.join('\n')}`);
  return r.status;
};
console.log('=== QS-NP-B03 (Jobbeginn 10:00:00.000, Berichtsbeginn 10:00:30.000, Metadaten 10:05:00.000) ===');
const b03 = {
  repro: gate('B03-R', 'Reproduktionsfall: Dauer 60 min', 3600000),
  control: gate('B03-K', 'Kontrollbericht: Dauer 10 ms', 10),
  edge: gate('B03-G1', 'Grenzwert: Ende = Metadaten + 2000 ms', 272000),
  over: gate('B03-G2', 'Grenzwert: Ende = Metadaten + 2001 ms', 272001),
};

// (2) B01-T03 mit gebundenem Beleg
console.log('\n=== QS-NP-B01-T03 mit gebundenem Beleg (isoliert, synthetisch) ===');
const lib = await import(path.join(TOOLS, 'manifest-lib.mjs'));
const P = ['chromium', 'firefox', 'webkit'];
const LOG = '- D-901 (fiktiv): Die Prüfung F-02 Zwei wird durch eine andere Pflichtprüfung ersetzt.\n- D-950 (fiktiv, Nilesh): Änderung MC-001 inhaltlich bestätigt.\n';
const MAIN_C = 'c'.repeat(40);
const base = { requiredProjects: P, tests: [{ title: 'F-01 Eins' }, { title: 'F-02 Zwei' }, { title: 'F-03 Drei' }, { title: 'I-01 Info' }] };
const cur = { requiredProjects: P, tests: [{ title: 'F-01 Eins' }, { title: 'F-03 Drei' }, { title: 'I-01 Info' }, { title: 'F-09 Ersatz geprüft' }] };
const ch = { id: 'MC-001', type: 'reclassified', before: { title: 'F-02 Zwei' }, after: { title: 'F-09 Ersatz geprüft' }, decision: 'D-901', decisionExcerpt: 'wird durch eine andere Pflichtprüfung ersetzt', authorization: null, rationale: 'Fiktive Begründung für den Reproduktionsfall (D-008).' };
let excerpt = 'MC-001 einzeln geprüft und inhaltlich als gleichwertig bestätigt';
let hash = null;
if (typeof lib.canonicalRecord === 'function') {
  hash = lib.recordSha256(lib.canonicalRecord(ch, { baseManifest: base, stateManifest: cur, baseRef: lib.BINDING_MANIFEST_REF }));
  excerpt = `MC-001 Datensatz-SHA-256 ${hash} einzeln geprüft und inhaltlich als gleichwertig bestätigt`;
}
const files = { 'docs/reviews/REVIEW-FIKTIV.md': `Fiktiver Prüfbericht. ${excerpt}.`, 'docs/DECISION_LOG.md': LOG };
const evidenceReader = ({ commit, path: f }) => commit !== MAIN_C ? { ok: false, reason: 'nicht auf main' } : (f in files ? { ok: true, text: files[f] } : { ok: false, reason: `${f} fehlt` });
ch.review = { status: 'bestätigt', by: 'Kim', reference: 'docs/reviews/REVIEW-FIKTIV.md', evidence: { commit: MAIN_C, path: 'docs/reviews/REVIEW-FIKTIV.md', excerpt, decision: 'D-950', decisionExcerpt: 'Änderung MC-001 inhaltlich bestätigt' } };
const r = lib.checkChangeRegistry({ base, cur, registry: { changes: [ch] }, decisionLog: LOG, evidenceReader, refLabel: 'Basis' });
console.log(`kanonischer Datensatzhash: ${hash ?? '(Werkzeugstand ohne Kanonisierung)'}\nBeleg-Auszug: ${excerpt}\ncheckChangeRegistry → violations: ${JSON.stringify(r.violations)}`);
const ch2 = { ...ch, after: { title: 'F-08 Anderer Ersatz' } };
const cur2 = { ...cur, tests: [...cur.tests.filter((t) => t.title !== 'F-09 Ersatz geprüft'), { title: 'F-08 Anderer Ersatz' }] };
const r2 = lib.checkChangeRegistry({ base, cur: cur2, registry: { changes: [ch2] }, decisionLog: LOG, evidenceReader, refLabel: 'Basis' });
console.log(`Kontrolle B01-T01a mit demselben gebundenen Beleg (Nachfolger F-08) → violations: ${JSON.stringify(r2.violations)}`);

console.log('\n=== Zusammenfassung ===');
console.log(`B03 Reproduktionsfall: Exit ${b03.repro} (erwartet 1 = rot) · Kontrollbericht: Exit ${b03.control} (erwartet 0) · Grenzwert +2000 ms: Exit ${b03.edge} (erwartet 0) · Grenzwert +2001 ms: Exit ${b03.over} (erwartet 1)`);
console.log(`B01-T03 gebunden: ${r.violations.length ? 'ABGELEHNT' : 'angenommen'} (erwartet: Annahme) · Kontrolle T01a: ${r2.violations.length ? 'abgelehnt' : 'ANGENOMMEN'} (erwartet: Ablehnung)`);
