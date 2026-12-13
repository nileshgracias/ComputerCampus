#!/usr/bin/env node
// Selbsttest der Auswertung (qa-summary.mjs) mit synthetischen Playwright-Berichten. Keine Browser nötig.
// Jeder Fall nennt den erwarteten Exit-Code: 0 Freigabelauf bestanden, 1 nicht bestanden, 2 Aufruf-/Konfigurationsfehler,
// 3 Teilprüfung ohne Befund (kein Freigabelauf). Fiktive Testdaten (D-008).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// QS-04 (K-05): Fixtures tragen echte Playwright-1.63.0-Test-IDs (spec.id), damit jede Ausführung identifizierbar ist.
import { playwrightTestId } from './report-lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-selftest-'));
fs.mkdirSync(path.join(tmp, 'tools'));
for (const f of ['qa-summary.mjs', 'manifest-lib.mjs', 'report-lib.mjs']) fs.copyFileSync(path.join(HERE, f), path.join(tmp, 'tools', f));
const PROJECTS = ['chromium', 'firefox', 'webkit'];
const TESTS = ['F-01 Funktion', 'B-01 Bekannter Fehler', 'R-01 Anforderung', 'I-01 Info', 'L-01 Repo'];
const GOOD_MANIFEST = { requiredProjects: PROJECTS, tests: TESTS.map((t) => (t.startsWith('L-') ? { title: t, projects: 'chromium-only' } : { title: t })) };

// Bericht wie Playwright 1.63: suites/specs/tests mit status, expectedStatus, results[].retry, spec.ok,
// stats je Kategorie und config.projects[].retries – alles passend berechnet (gezielt überschreibbar).
const derive = (exp, rs) => (!rs.length || rs.every((r) => r.status === 'skipped')) ? 'skipped' : (rs[rs.length - 1].status === exp ? (rs.length > 1 ? 'flaky' : 'expected') : 'unexpected');
// Ergebnis im vollständigen Playwright-1.63-Format (wie gültige Originalberichte); fehlgeschlagene Ergebnisse mit Fehlerobjekt.
const mkResult = (status, i = 0) => ({ workerIndex: status === 'skipped' ? -1 : 0, parallelIndex: 0, status, duration: 5, errors: ['failed', 'timedOut'].includes(status) ? [{ message: 'Fiktiver Fehler' }] : [],
  stdout: [], stderr: [], retry: i, startTime: '2026-12-12T10:00:01.000Z', annotations: [], attachments: [], ...(['failed', 'timedOut'].includes(status) ? { error: { message: 'Fiktiver Fehler', stack: 'Fiktiver Fehler' } } : {}) });
// Projekt im vollständigen Format laut Typdefinition (JSONReport.config.projects[], Playwright 1.63; QS-NP-B02).
const mkProject = (name, retries = 0) => ({ outputDir: '/fiktiv/test-results', repeatEach: 1, retries, metadata: {}, id: name, name, testDir: '/fiktiv/tests', testIgnore: [], testMatch: ['**/*.spec.mjs'], timeout: 30000 });
function report(project, entries, { stats, errors = [], omit = [], retries = 0, mutate } = {}) {
  const specs = entries.map(([title, status, opts = {}]) => {
    const expectedStatus = opts.expected || (status === 'skipped' ? 'skipped' : 'passed');
    const results = (opts.results ? opts.results : status === 'nicht ausgeführt' ? [] : [status]).map((s, i) => mkResult(s, i));
    const t = { projectName: opts.project || project, projectId: opts.project || project, expectedStatus, timeout: 1000,
      annotations: expectedStatus === 'skipped' ? [{ type: 'skip', description: 'Fiktiv übersprungen' }] : [], results, status: opts.testStatus || derive(expectedStatus, results) };
    return { title, ok: t.status !== 'unexpected', tags: [], tests: [t], id: playwrightTestId(t.projectId, 'x.spec.mjs', 'x.spec.mjs', [title]), file: 'x.spec.mjs', line: 1, column: 1 };
  });
  const st = { expected: 0, unexpected: 0, flaky: 0, skipped: 0 };
  for (const sp of specs) st[sp.tests[0].status]++;
  const rep = { config: { version: '1.63.0', projects: [mkProject(project, retries)] }, suites: [{ title: 'x.spec.mjs', file: 'x.spec.mjs', line: 0, column: 0, specs }], stats: stats || { startTime: '2026-12-12T10:00:00.000Z', duration: 1, ...st }, errors };
  for (const k of omit) delete rep[k];
  if (mutate) mutate(rep);
  return rep;
}
const fullEntries = (project, over = {}) => TESTS.flatMap((t) => {
  const k = `${t}|${project}`;
  if (k in over) return over[k] === null ? [] : [over[k]];
  if (t.startsWith('L-') && project !== 'chromium') return [[t, 'skipped']];
  return [[t, 'passed']];
});

let caseNo = 0;
function run(name, expected, { reports = {}, extraFiles = [], args = [], env = {}, manifest = GOOD_MANIFEST, rawManifest = null, msg = null } = {}) {
  const dir = path.join(tmp, `c${++caseNo}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(tmp, 'qa-manifest.json'), rawManifest ?? JSON.stringify(manifest));
  const files = [];
  for (const [fname, content] of Object.entries(reports)) {
    const p = path.join(dir, fname); fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, typeof content === 'string' ? content : JSON.stringify(content)); files.push(p);
  }
  const cleanEnv = { ...process.env, GITHUB_STEP_SUMMARY: '' };
  delete cleanEnv.QA_REQUIRED_PROJECTS;
  const r = spawnSync('node', [path.join(tmp, 'tools', 'qa-summary.mjs'), ...args, ...files, ...extraFiles], { encoding: 'utf8', env: { ...cleanEnv, ...env } });
  const msgOk = !msg || r.stdout.includes(msg);
  const ok = r.status === expected && msgOk;
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(caseNo).padStart(2)} ${name}: Exit ${r.status} (erwartet ${expected})${msg ? (msgOk ? ' · Meldung ✓' : ` · Meldung fehlt: "${msg}"`) : ''}`);
  if (!ok) console.log(r.stdout.split('\n').slice(0, 12).map((l) => '      ' + l).join('\n'));
  return ok;
}
const all = (over = {}, opt = {}) => Object.fromEntries(PROJECTS.map((p) => [`results-${p}.json`, report(p, fullEntries(p, over), opt[p] || {})]));
const res = [];
const t = (...a) => res.push(run(...a));

// --- Positivfälle
t('Freigabelauf: alle Pflichtprüfungen in allen drei Browsern bestanden', 0, { reports: all(), msg: 'verbindlicher Freigabelauf' });
t('Info-Prüfung fehlgeschlagen (ohne Einfluss)', 0, { reports: all({ 'I-01 Info|webkit': ['I-01 Info', 'failed'] }) });
// --- Pflichtprüfungen
t('Funktionsprüfung fehlgeschlagen (firefox)', 1, { reports: all({ 'F-01 Funktion|firefox': ['F-01 Funktion', 'failed'] }) });
t('Bekannter Fehler reproduziert', 1, { reports: all({ 'B-01 Bekannter Fehler|chromium': ['B-01 Bekannter Fehler', 'failed'] }) });
t('Nicht erfüllte Anforderung', 1, { reports: all({ 'R-01 Anforderung|webkit': ['R-01 Anforderung', 'failed'] }) });
t('Repository-Prüfung fehlgeschlagen', 1, { reports: all({ 'L-01 Repo|chromium': ['L-01 Repo', 'failed'] }) });
t('Pflichtprüfung fehlt im Bericht (nicht ausgeführt)', 1, { reports: all({ 'F-01 Funktion|webkit': null }) });
t('Pflichtprüfung ohne Ergebnis (results leer)', 1, { reports: all({ 'F-01 Funktion|webkit': ['F-01 Funktion', 'nicht ausgeführt'] }) });
t('Pflichtprüfung übersprungen', 1, { reports: all({ 'F-01 Funktion|chromium': ['F-01 Funktion', 'skipped'] }) });
t('Repository-Prüfung in chromium übersprungen', 1, { reports: all({ 'L-01 Repo|chromium': ['L-01 Repo', 'skipped'] }) });
t('Zeitüberschreitung', 1, { reports: all({ 'F-01 Funktion|chromium': ['F-01 Funktion', 'timedOut'] }) });
t('Abgebrochen (interrupted)', 1, { reports: all({ 'F-01 Funktion|chromium': ['F-01 Funktion', 'interrupted'] }) });
t('Erst im Wiederholungsversuch bestanden (flaky)', 1, { reports: all({ 'F-01 Funktion|chromium': ['F-01 Funktion', 'passed', { results: ['failed', 'passed'] }] }) });
t('test.fail()-Markierung', 1, { reports: all({ 'B-01 Bekannter Fehler|chromium': ['B-01 Bekannter Fehler', 'passed', { expected: 'failed' }] }) });
// --- Doppelte und widersprüchliche Ergebnisse (Befund Kim)
const extraSpec = (title, project, status) => ({ title: 'y.spec.mjs', file: 'y.spec.mjs', line: 0, column: 0, specs: [{ title, ok: status === 'passed', tags: [], id: playwrightTestId(project, 'y.spec.mjs', 'y.spec.mjs', [title]), file: 'y.spec.mjs', line: 1, column: 1, tests: [{ projectName: project, projectId: project, timeout: 1000, expectedStatus: 'passed', annotations: [], status: status === 'passed' ? 'expected' : 'unexpected', results: [mkResult(status)] }] }] });
{ const r = all(); r['results-chromium.json'].suites.push(extraSpec('B-01 Bekannter Fehler', 'chromium', 'passed')); r['results-chromium.json'].stats.expected++;
  t('Doppeltes Ergebnis (gleicher Status) im selben Bericht', 1, { reports: r, msg: 'Doppeltes Ergebnis für "B-01' }); }
{ const r = all({ 'B-01 Bekannter Fehler|chromium': ['B-01 Bekannter Fehler', 'failed'] }); r['results-chromium.json'].suites.push(extraSpec('B-01 Bekannter Fehler', 'chromium', 'passed')); r['results-chromium.json'].stats.expected++;
  t('Widersprüchliche Ergebnisse (failed, danach passed) – früher falsch-grün', 1, { reports: r, msg: 'Widersprüchliche Ergebnisse für "B-01' }); }
{ const r = all(); const dupI = report('chromium', [['I-01 Info', 'passed']]); r['x/results-chromium.json'] = dupI;
  t('Zweite Berichtsdatei für chromium (Zusammenführungsfehler)', 1, { reports: r, msg: 'Mehrere Berichtsdateien für Projekt "chromium"' }); }
t('Doppeltes Info-Ergebnis', 1, { msg: 'Doppeltes Ergebnis für "I-01', reports: (() => { const r = all(); r['results-webkit.json'].suites.push(extraSpec('I-01 Info', 'webkit', 'passed')); r['results-webkit.json'].stats.expected++; return r; })() });
// --- Berichtsdateien
t('Bericht für webkit fehlt', 1, { msg: 'Kein Bericht für gefordertes Browserprojekt "webkit"', reports: (() => { const r = all(); delete r['results-webkit.json']; return r; })() });
t('Übergebene Berichtsdatei existiert nicht', 1, { msg: 'Berichtsdatei fehlt', reports: all(), extraFiles: [path.join(tmp, 'gibt-es-nicht', 'results-webkit.json')] });
t('Berichtsdatei beschädigt (kein JSON)', 1, { msg: 'beschädigt', reports: { ...all(), 'results-webkit.json': '{"suites": [' } });
t('Bericht unvollständig: Statistik passt nicht zur Anzahl der Ergebnisse', 1, { msg: 'stats.expected=9, enthalten sind', reports: all({}, { firefox: { stats: { startTime: '2026-12-12T10:00:00.000Z', duration: 1, expected: 9, unexpected: 0, flaky: 0, skipped: 1 } } }) });
t('Bericht unvollständig: stats fehlt', 1, { msg: 'stats fehlt', reports: all({}, { firefox: { omit: ['stats'] } }) });
t('Bericht unvollständig: suites fehlt', 1, { msg: 'suites fehlt', reports: all({}, { firefox: { omit: ['suites'] } }) });
t('Bericht ohne Testergebnisse', 1, { msg: 'keine Testergebnisse', reports: { ...all(), 'results-webkit.json': report('webkit', []) } });
t('Globaler Fehler im Bericht (z. B. Ladefehler einer Testdatei)', 1, { reports: all({}, { chromium: { errors: [{ message: 'SyntaxError in tests/x.spec.mjs' }] } }) });
t('Zusammenführungsfehler: results-firefox.json enthält chromium-Ergebnisse', 1, { msg: 'Zusammenführungsfehler', reports: { ...all(), 'results-firefox.json': report('firefox', fullEntries('chromium').map(([a, b]) => [a, b, { project: 'chromium' }])) } });
t('Unzulässiges Browserprojekt (results-mobile.json)', 1, { reports: { ...all(), 'results-mobile.json': report('mobile', [['F-01 Funktion', 'passed']]) } });
t('Unzulässiger Dateiname', 1, { reports: { ...all(), 'bericht.json': report('chromium', [['I-01 Info', 'passed']]) } });
t('Nicht registrierter Test', 1, { msg: 'Nicht im Manifest registriert', reports: (() => { const r = all(); r['results-chromium.json'] = report('chromium', [...fullEntries('chromium'), ['F-99 Unbekannt', 'passed']]); return r; })() });
// --- Erweiterte Berichtsvalidierung (QS-WO003-005)
const mut = (proj, fn, over = {}) => { const r = all(over); fn(r[`results-${proj}.json`]); return r; };
const firstTest = (rep) => rep.suites[0].specs[0].tests[0];
t('Positiv: übersprungene Repository-Prüfungen in firefox/webkit sind gültig', 0, { reports: all() });
t('Verschachtelt: Suite ist kein Objekt', 1, { msg: 'Suite ist kein Objekt', reports: mut('firefox', (r) => { r.suites.push('kaputt'); }) });
t('Verschachtelt: suites einer Suite ist kein Array', 1, { msg: 'suites ist kein Array', reports: mut('firefox', (r) => { r.suites[0].suites = {}; }) });
t('Verschachtelt: Spec ohne tests', 1, { msg: 'tests fehlt oder ist leer', reports: mut('firefox', (r) => { r.suites[0].specs[0].tests = []; }) });
t('Verschachtelt: Test ohne projectName', 1, { msg: 'projectName fehlt', reports: mut('firefox', (r) => { delete firstTest(r).projectName; }) });
t('Verschachtelt: results ist kein Array', 1, { msg: 'results ist kein Array', reports: mut('firefox', (r) => { firstTest(r).results = 'passed'; }) });
t('Verschachtelt: Ergebnis ist kein Objekt', 1, { msg: 'kein Objekt', reports: mut('firefox', (r) => { firstTest(r).results = ['passed']; }) });
t('Pflichtfeld fehlt: config', 1, { msg: 'config fehlt', reports: all({}, { firefox: { omit: ['config'] } }) });
t('Pflichtfeld fehlt: stats.unexpected', 1, { msg: 'stats.unexpected fehlt', reports: mut('firefox', (r) => { delete r.stats.unexpected; }) });
t('Ungültiger Datentyp: stats.expected als Text', 1, { msg: 'stats.expected fehlt oder ist keine nichtnegative Ganzzahl', reports: mut('firefox', (r) => { r.stats.expected = String(r.stats.expected); }) });
t('Ungültiger Datentyp: spec.ok als Text', 1, { msg: 'ok fehlt oder ist kein Boolean', reports: mut('firefox', (r) => { r.suites[0].specs[0].ok = 'ja'; }) });
t('Ungültiger Datentyp: errors ist kein Array', 1, { msg: 'errors fehlt oder ist kein Array', reports: mut('firefox', (r) => { r.errors = 'keine'; }) });
t('Unbekannter Ergebniszustand', 1, { msg: 'unbekannter Ergebniszustand "bestanden"', reports: mut('firefox', (r) => { firstTest(r).results[0].status = 'bestanden'; }) });
t('Unbekannter Teststatus', 1, { msg: 'ungültiger Teststatus "ok"', reports: mut('firefox', (r) => { firstTest(r).status = 'ok'; }) });
t('Ungültiger expectedStatus', 1, { msg: 'ungültiger expectedStatus', reports: mut('firefox', (r) => { firstTest(r).expectedStatus = 'grün'; }) });
t('Teststatus widerspricht Ergebnissen (expected, aber failed)', 1, { msg: 'widerspricht den Ergebnissen', reports: mut('firefox', (r) => { const t0 = firstTest(r); t0.results[0].status = 'failed'; }) });
t('Statistik je Kategorie widersprüchlich bei gleicher Summe', 1, { msg: 'stats.unexpected=1, enthalten sind 0', reports: mut('firefox', (r) => { r.stats.expected -= 1; r.stats.unexpected += 1; }) });
t('spec.ok widerspricht Teststatus', 1, { msg: 'spec.ok=false widerspricht', reports: mut('firefox', (r) => { r.suites[0].specs[0].ok = false; }) });
t('retry-Index passt nicht zur Reihenfolge', 1, { msg: 'passt nicht zur Reihenfolge', reports: mut('firefox', (r) => { firstTest(r).results[0].retry = 3; }) });
t('Wiederholungsversuche in der Konfiguration (retries=2)', 1, { msg: 'retries=2 (erwartet 0)', reports: all({}, { webkit: { retries: 2 } }) });
t('Mehrere Ergebnisse trotz retries=0 (flaky, strukturell gültig)', 1, { msg: 'Ergebnisse trotz retries=0', reports: all({ 'F-01 Funktion|webkit': ['F-01 Funktion', 'passed', { results: ['failed', 'passed'] }] }) });
t('errors-Eintrag ohne message', 1, { msg: 'errors[0]: Fehlerobjekt ohne message/stack/value', reports: all({}, { chromium: { errors: [{ text: 'x' }] } }) });
t('Abgelehnter Bericht liefert keine Ergebnisse (Pflichtprüfungen fehlen)', 1, { msg: 'Bericht abgelehnt', reports: mut('webkit', (r) => { r.stats.flaky = -1; }) });
// --- QS-INT-003: vollständige Berichtsvalidierung (Annotationen, Fehlerobjekte, Statuskombinationen, Pflichtfelder/Typen)
const ft = (rep) => rep.suites[0].specs[0].tests[0];
const fr = (rep) => ft(rep).results[0];
const failFirst = (rep) => { const t = ft(rep); t.results[0] = mkResult('failed'); t.status = 'unexpected'; rep.suites[0].specs[0].ok = false; rep.stats.expected -= 1; rep.stats.unexpected += 1; };
t('INT-003 Positiv: info- und a11y-capture-Annotationen gültig', 0, { reports: mut('firefox', (r) => { fr(r).annotations.push({ type: 'info', description: 'Hinweis' }, { type: 'a11y-capture', description: JSON.stringify({ browser: 'firefox', state: 'start:/', findings: [] }) }); }) });
t('INT-003 Annotation ist eine Zahl', 1, { msg: 'Annotation ist kein Objekt', reports: mut('firefox', (r) => { fr(r).annotations = [5]; }) });
t('INT-003 Bericht mit einem ungültigen Test fließt nicht teilweise ein', 1, { msg: 'Kein Bericht für gefordertes Browserprojekt "firefox"', reports: mut('firefox', (r) => { fr(r).annotations = [5]; }) });
t('INT-003 Annotation ohne type', 1, { msg: 'Annotation ohne type', reports: mut('firefox', (r) => { ft(r).annotations = [{ description: 'x' }]; }) });
t('INT-003 Annotation-description als Zahl', 1, { msg: 'Annotation-description ist kein Text', reports: mut('firefox', (r) => { fr(r).annotations = [{ type: 'issue', description: 7 }]; }) });
t('INT-003 info-Annotation ohne Text', 1, { msg: 'info-Annotation ohne Text', reports: mut('firefox', (r) => { fr(r).annotations = [{ type: 'info' }]; }) });
t('INT-003 a11y-capture kein JSON', 1, { msg: 'a11y-capture ist kein gültiges JSON', reports: mut('firefox', (r) => { fr(r).annotations = [{ type: 'a11y-capture', description: '{kaputt' }]; }) });
t('INT-003 a11y-capture anderem Projekt zugeordnet', 1, { msg: 'anderem Projekt zugeordnet', reports: mut('firefox', (r) => { fr(r).annotations = [{ type: 'a11y-capture', description: JSON.stringify({ browser: 'webkit', state: 's', findings: [] }) }]; }) });
t('INT-003 Fehlermeldung als Zahl (früher Absturz)', 1, { msg: 'message ist kein Text', reports: mut('firefox', (r) => { failFirst(r); fr(r).error = { message: 5 }; fr(r).errors = [{ message: 5 }]; }) });
t('INT-003 Fehlerobjekt ist ein Text', 1, { msg: 'Fehlerobjekt ist kein Objekt', reports: mut('firefox', (r) => { failFirst(r); fr(r).error = 'kaputt'; }) });
t('INT-003 Ergebnis passed mit Fehlerliste', 1, { msg: 'Ergebnis "passed" enthält Fehlerangaben', reports: mut('firefox', (r) => { fr(r).errors = [{ message: 'x' }]; }) });
t('INT-003 Ergebnis failed ohne Fehlerangabe', 1, { msg: 'Ergebnis "failed" ohne Fehlerangabe', reports: mut('firefox', (r) => { failFirst(r); delete fr(r).error; fr(r).errors = []; }) });
t('INT-003 Übersprungenes Ergebnis bei expectedStatus passed', 1, { msg: 'übersprungenes Ergebnis bei expectedStatus "passed"', reports: mut('firefox', (r) => { const t0 = ft(r); t0.results = [mkResult('skipped')]; t0.status = 'skipped'; r.stats.expected -= 1; r.stats.skipped += 1; }) });
t('INT-003 expectedStatus skipped ohne skip-Annotation', 1, { msg: 'ohne skip/fixme-Annotation', reports: mut('webkit', (r) => { const sp = r.suites[0].specs.find((x) => x.title.startsWith('L-')); sp.tests[0].annotations = []; }) });
t('INT-003 expectedStatus skipped, aber Ergebnis passed', 1, { msg: 'nicht übersprungene Ergebnisse', reports: mut('webkit', (r) => { const sp = r.suites[0].specs.find((x) => x.title.startsWith('L-')); sp.tests[0].results = [mkResult('passed')]; }) });
t('INT-003 duration als Text', 1, { msg: 'duration fehlt oder ist keine nichtnegative Zahl', reports: mut('firefox', (r) => { fr(r).duration = 'fünf'; }) });
t('INT-003 Ergebnis ohne startTime', 1, { msg: 'startTime fehlt oder ist kein Zeitstempel', reports: mut('firefox', (r) => { delete fr(r).startTime; }) });
t('INT-003 Ergebnis ohne workerIndex', 1, { msg: 'workerIndex ungültig', reports: mut('firefox', (r) => { delete fr(r).workerIndex; }) });
t('INT-003 Ergebnis ohne stdout', 1, { msg: 'stdout fehlt oder ist kein Array', reports: mut('firefox', (r) => { delete fr(r).stdout; }) });
t('INT-003 config.version fehlt', 1, { msg: 'config.version fehlt', reports: mut('firefox', (r) => { delete r.config.version; }) });
t('INT-003 stats.startTime kein Zeitstempel', 1, { msg: 'stats.startTime fehlt oder ist kein Zeitstempel', reports: mut('firefox', (r) => { r.stats.startTime = 'gestern'; }) });
t('INT-003 stats.duration negativ', 1, { msg: 'stats.duration fehlt oder ist keine nichtnegative Zahl', reports: mut('firefox', (r) => { r.stats.duration = -1; }) });
t('INT-003 projectId ≠ projectName', 1, { msg: 'projectId "webkit" ≠ projectName firefox', reports: mut('firefox', (r) => { ft(r).projectId = 'webkit'; }) });
t('INT-003 test.annotations fehlt', 1, { msg: 'annotations fehlt oder ist kein Array', reports: mut('firefox', (r) => { delete ft(r).annotations; }) });
t('INT-003 spec.ok fehlt', 1, { msg: 'ok fehlt oder ist kein Boolean', reports: mut('firefox', (r) => { delete r.suites[0].specs[0].ok; }) });
t('INT-003 spec.tags keine Texte', 1, { msg: 'tags ungültig', reports: mut('firefox', (r) => { r.suites[0].specs[0].tags = [1]; }) });
t('INT-003 Berichtsdatei ist ein Verzeichnis (kontrolliert, kein Absturz)', 1, { msg: 'beschädigt', reports: (() => { const r = all(); delete r['results-webkit.json']; return r; })(), extraFiles: [(() => { const d = path.join(tmp, 'verz', 'results-webkit.json'); fs.mkdirSync(d, { recursive: true }); return d; })()] });

// --- QS-NP-B02 (D-048/D-049): verschachtelte Typprüfung laut Typdefinitionen Playwright 1.63 (JSONReport*)
const deepCause = (n) => { let e = { message: 'Fiktive Ursache' }; for (let k = 0; k < n; k++) e = { message: `Fiktive Ebene ${k}`, cause: e }; return e; };
t('B02-T01 stdout enthält null', 1, { msg: 'stdout[0]: Ausgabeeintrag ist kein Objekt', reports: mut('firefox', (r) => { fr(r).stdout = [null]; }) });
t('B02 stdout-Eintrag text ist eine Zahl', 1, { msg: 'stdout[0]: text ist kein Text', reports: mut('firefox', (r) => { fr(r).stdout = [{ text: 5 }]; }) });
t('B02 stdout-Eintrag mit text und buffer', 1, { msg: 'stdout[0]: Ausgabeeintrag muss genau eines von text/buffer enthalten', reports: mut('firefox', (r) => { fr(r).stdout = [{ text: 'a', buffer: 'YQ==' }]; }) });
t('B02 stdout-Eintrag leer', 1, { msg: 'stdout[0]: Ausgabeeintrag muss genau eines von text/buffer enthalten', reports: mut('firefox', (r) => { fr(r).stdout = [{}]; }) });
t('B02 stderr-Eintrag buffer ist eine Zahl', 1, { msg: 'stderr[0]: buffer ist kein Text', reports: mut('firefox', (r) => { fr(r).stderr = [{ buffer: 1 }]; }) });
t('B02 Positiv: gültige stdout-/stderr-Varianten (text, buffer)', 0, { reports: mut('firefox', (r) => { fr(r).stdout = [{ text: 'Fiktive Ausgabe' }]; fr(r).stderr = [{ buffer: 'ZmlrdGl2' }]; }) });
t('B02-T02 Ungültiges Objekt in attachments', 1, { msg: 'attachments[0]: Anhang-name fehlt oder ist kein Text', reports: mut('firefox', (r) => { fr(r).attachments = [{ name: 5, contentType: null, path: {} }]; }) });
t('B02 Anhang ist null', 1, { msg: 'attachments[0]: Anhang ist kein Objekt', reports: mut('firefox', (r) => { fr(r).attachments = [null]; }) });
t('B02 Anhang ohne contentType', 1, { msg: 'Anhang-contentType fehlt oder ist kein Text', reports: mut('firefox', (r) => { fr(r).attachments = [{ name: 'x', path: '/fiktiv/x.png' }]; }) });
t('B02 Anhang-body ist eine Zahl', 1, { msg: 'Anhang-body ist kein Text', reports: mut('firefox', (r) => { fr(r).attachments = [{ name: 'x', contentType: 'text/plain', body: 7 }]; }) });
t('B02 Positiv: gültige Anhänge (path, body)', 0, { reports: mut('firefox', (r) => { fr(r).attachments = [{ name: 'bild', contentType: 'image/png', path: '/fiktiv/bild.png' }, { name: 'text', contentType: 'text/plain', body: 'ZmlrdGl2' }]; }) });
t('B02-T03a error.location mit ungültigen Typen', 1, { msg: 'error location: Location.file fehlt oder ist kein Text', reports: mut('firefox', (r) => { failFirst(r); fr(r).error.location = { file: 5, line: 'zwölf', column: null }; }) });
t('B02-T03b errorLocation mit ungültigen Typen', 1, { msg: 'errorLocation: Location.file fehlt oder ist kein Text', reports: mut('firefox', (r) => { failFirst(r); fr(r).errorLocation = { file: 5, line: 'zwölf', column: null }; }) });
t('B02 errors[0].location.line negativ', 1, { msg: 'errors[0] location: Location.line', reports: mut('firefox', (r) => { failFirst(r); fr(r).errors[0].location = { file: '/fiktiv/x.spec.mjs', line: -1, column: 1 }; }) });
t('B02 errorLocation ist ein Text', 1, { msg: 'errorLocation: Location ist kein Objekt', reports: mut('firefox', (r) => { failFirst(r); fr(r).errorLocation = 'x.spec.mjs:1:1'; }) });
t('B02 result.errors[0] ohne message (JSONReportError)', 1, { msg: 'errors[0]: message fehlt oder ist kein Text', reports: mut('firefox', (r) => { failFirst(r); fr(r).errors = [{ stack: 'nur Stack' }]; }) });
t('B02 error.cause mit ungültigem Typ', 1, { msg: 'error cause: message ist kein Text', reports: mut('firefox', (r) => { failFirst(r); fr(r).error.cause = { message: 5 }; }) });
t('B02 error.cause-Kette zu tief', 1, { msg: 'cause-Kette tiefer als 20', reports: mut('firefox', (r) => { failFirst(r); fr(r).error.cause = deepCause(25); }) });
t('B02 Positiv: gültige Fehlerposition, errorLocation und cause werden als regulärer Testfehler ausgewertet', 1, { msg: 'ROT – failed', reports: mut('firefox', (r) => { failFirst(r); const loc = { file: '/fiktiv/x.spec.mjs', line: 12, column: 5 }; fr(r).error.location = loc; fr(r).errors[0].location = loc; fr(r).errorLocation = loc; fr(r).error.cause = deepCause(3); }) });
t('B02 Annotation-location mit ungültigen Typen', 1, { msg: 'Annotation-location: Location.line', reports: mut('firefox', (r) => { ft(r).annotations = [{ type: 'issue', description: 'fiktiv', location: { file: '/fiktiv/x', line: '3', column: 1 } }]; }) });
t('B02 Schritt (steps) mit ungültigen Typen', 1, { msg: 'steps[0]: Schritt-title fehlt oder ist kein Text', reports: mut('firefox', (r) => { fr(r).steps = [{ title: 5, duration: 'x' }]; }) });
t('B02 Positiv: gültige verschachtelte Schritte', 0, { reports: mut('firefox', (r) => { fr(r).steps = [{ title: 'Fiktiver Schritt', duration: 3, steps: [{ title: 'Unterschritt', subtitle: 'fiktiv', duration: 1 }] }]; }) });
t('B02 shardIndex negativ', 1, { msg: 'shardIndex ist keine nichtnegative Ganzzahl', reports: mut('firefox', (r) => { fr(r).shardIndex = -1; }) });
t('B02 Pflichtfeld spec.id fehlt', 1, { msg: 'id fehlt oder ist kein Text', reports: mut('firefox', (r) => { delete r.suites[0].specs[0].id; }) });
t('B02 Pflichtfeld spec.line fehlt', 1, { msg: 'line fehlt oder ist keine Ganzzahl', reports: mut('firefox', (r) => { delete r.suites[0].specs[0].line; }) });
t('B02 Pflichtfeld suite.file fehlt', 1, { msg: 'suites[0]: file fehlt oder ist kein Text', reports: mut('firefox', (r) => { delete r.suites[0].file; }) });
t('B02 Pflichtfeld test.projectId fehlt', 1, { msg: 'projectId undefined ≠ projectName firefox', reports: mut('firefox', (r) => { delete ft(r).projectId; }) });
t('B02 Pflichtfeld test.timeout fehlt', 1, { msg: 'timeout fehlt oder ist ungültig', reports: mut('firefox', (r) => { delete ft(r).timeout; }) });
t('B02 Pflichtfeld result.parallelIndex fehlt', 1, { msg: 'parallelIndex fehlt oder ist ungültig', reports: mut('firefox', (r) => { delete fr(r).parallelIndex; }) });
t('B02 config.projects[].outputDir mit falschem Typ', 1, { msg: 'Projekt firefox: outputDir ist kein Text', reports: mut('firefox', (r) => { r.config.projects[0].outputDir = 5; }) });
t('B02 config.projects[] nur mit name/retries (Restbefund D-051) → abgelehnt', 1, { msg: 'Projekt firefox: Pflichtfeld outputDir fehlt', reports: mut('firefox', (r) => { r.config.projects[0] = { name: 'firefox', retries: 0 }; }) });
t('B02 config.projects[].id ≠ name', 1, { msg: 'Projekt firefox: id "webkit" ≠ name', reports: mut('firefox', (r) => { r.config.projects[0].id = 'webkit'; }) });
t('B02 config.projects[].testMatch keine Textliste', 1, { msg: 'Projekt firefox: testMatch ist keine Textliste', reports: mut('firefox', (r) => { r.config.projects[0].testMatch = [{}]; }) });
t('B02 config.projects[].repeatEach 0', 1, { msg: 'Projekt firefox: repeatEach ist keine positive Ganzzahl', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = 0; }) });

// --- QS-NP-B02 Restbefund (D-051/D-052, NK-01–NK-05): Pflichtfelder von config.projects[] laut Typdefinition 1.63.0
const PF = ['id', 'outputDir', 'repeatEach', 'metadata', 'testDir', 'testIgnore', 'testMatch', 'timeout'];
for (const f of PF) t(`B02-NK02 config.projects[].${f} fehlt`, 1, { msg: `Projekt firefox: Pflichtfeld ${f} fehlt`, reports: mut('firefox', (r) => { delete r.config.projects[0][f]; }) });
t('B02-NK02 config.projects[].retries fehlt', 1, { msg: 'Projekt firefox: Pflichtfeld retries fehlt', reports: mut('firefox', (r) => { delete r.config.projects[0].retries; }) });
// QS-04 (D-055, Ergänzung AP-07): Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, Fälle 124–145).
// Jeder Fall prüft zusätzlich die Ebene der Meldung (RE-07): [Format] = Typdefinition bzw. Laufzeitregel von
// Playwright 1.63.0, [Projektregel] = formal zulässig, für verbindliche ComputerCampus-Prüfläufe unzulässig.
const F_ = 'Format'; const P_ = 'Projektregel';
const PT = [
  ['id', 5, 'id ist kein Text', F_], ['id', null, 'id ist kein Text', F_],
  ['outputDir', null, 'outputDir ist kein Text', F_], ['outputDir', ['/x'], 'outputDir ist kein Text', F_],
  ['testDir', 5, 'testDir ist kein Text', F_], ['testDir', {}, 'testDir ist kein Text', F_],
  ['repeatEach', '1', 'repeatEach ist keine Zahl', F_], ['repeatEach', -1, 'repeatEach ist negativ', F_], ['repeatEach', 0.5, 'repeatEach ist keine positive Ganzzahl', P_], ['repeatEach', null, 'repeatEach ist keine Zahl', F_],
  ['metadata', [], 'metadata ist kein Objekt', F_], ['metadata', null, 'metadata ist kein Objekt', F_], ['metadata', 'x', 'metadata ist kein Objekt', F_],
  ['testIgnore', '**/x', 'testIgnore ist keine Textliste', F_], ['testIgnore', [1], 'testIgnore ist keine Textliste', F_], ['testIgnore', null, 'testIgnore ist keine Textliste', F_],
  ['testMatch', '**/*.spec.mjs', 'testMatch ist keine Textliste', F_], ['testMatch', [null], 'testMatch ist keine Textliste', F_], ['testMatch', {}, 'testMatch ist keine Textliste', F_],
  ['timeout', '30000', 'timeout ist keine nichtnegative Zahl', F_], ['timeout', -1, 'timeout ist keine nichtnegative Zahl', F_], ['timeout', null, 'timeout ist keine nichtnegative Zahl', F_],
];
for (const [f, v, m, lvl] of PT) t(`B02-NK03 ${lvl === F_ ? 'Formatfehler' : 'Projektregelverstoß'}: config.projects[].${f} = ${JSON.stringify(v)}`, 1, { msg: `[${lvl}] Projekt firefox: ${m}`, reports: mut('firefox', (r) => { r.config.projects[0][f] = v; }) });
// QS-04 (K-01): repeatEach = 2 ist formal gültig, im regulären Pflichtlauf aber ein Projektregelverstoß (Fall 146,
// Erwartung 0 → 1); die positive Variante für Stabilitätsläufe prüfen die Fälle ab QS-04 (--stability-repeat-each=2).
t('B02-NK03 → K-01 Projektregelverstoß: config.projects[].repeatEach = 2 im regulären Pflichtlauf (formal gültig)', 1, { msg: '[Projektregel] Projekt firefox: repeatEach=2 ≠ erwarteter Wert 1', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = 2; }) });
const PV = [['timeout', 0], ['metadata', { fiktiv: { verschachtelt: [1, 'a'] } }], ['testIgnore', ['/fiktiv-regex/i', '**/node_modules/**']], ['testMatch', []], ['outputDir', ''], ['testDir', '']];
for (const [f, v] of PV) t(`B02-NK03 Positiv: gültige Variante config.projects[].${f} = ${JSON.stringify(v)}`, 0, { reports: mut('firefox', (r) => { r.config.projects[0][f] = v; }) });
t('B02-NK04 Positiv: config.projects[] mit allen drei Projekten (wie reale Berichte)', 0, { reports: mut('firefox', (r) => { r.config.projects = ['chromium', 'firefox', 'webkit'].map((n) => ({ ...r.config.projects[0], id: n, name: n })); }) });
t('B02-NK04 Fremdes Projekt in config.projects[] unvollständig → abgelehnt', 1, { msg: 'Projekt webkit: Pflichtfeld metadata fehlt', reports: mut('firefox', (r) => { const w = { ...r.config.projects[0], id: 'webkit', name: 'webkit' }; delete w.metadata; r.config.projects.push(w); }) });t('B02 Positiv: zusätzliche, nicht typisierte Felder werden nicht pauschal abgelehnt', 0, { reports: mut('firefox', (r) => { fr(r).fiktivesZusatzfeld = { a: 1 }; r.config.fiktiv = true; ft(r).zusatz = 'x'; }) });
// --- Verbindliche Browsermatrix (Befund Kim)
t('QA_REQUIRED_PROJECTS=chromium wird abgelehnt (früher falsch-grün)', 2, { msg: 'QA_REQUIRED_PROJECTS wird nicht mehr unterstützt', reports: { 'results-chromium.json': report('chromium', fullEntries('chromium')) }, env: { QA_REQUIRED_PROJECTS: 'chromium' } });
t('QA_REQUIRED_PROJECTS="," wird abgelehnt (früher grün trotz Fehler)', 2, { reports: all({ 'F-01 Funktion|chromium': ['F-01 Funktion', 'failed'] }), env: { QA_REQUIRED_PROJECTS: ',' } });
t('QA_REQUIRED_PROJECTS leer gesetzt wird abgelehnt', 2, { reports: all(), env: { QA_REQUIRED_PROJECTS: '' } });
t('Nur chromium-Bericht ohne --partial (Freigabelauf) → nicht bestanden', 1, { msg: 'Kein Bericht für gefordertes Browserprojekt "firefox"', reports: { 'results-chromium.json': report('chromium', fullEntries('chromium')) } });
t('--partial=chromium ohne Befund → Teilprüfung, kein Freigabelauf (Exit 3)', 3, { msg: 'KEIN FREIGABELAUF', reports: { 'results-chromium.json': report('chromium', fullEntries('chromium')) }, args: ['--partial=chromium'] });
t('--partial mit allen drei Projekten bleibt Teilprüfung (Exit 3)', 3, { reports: all(), args: ['--partial=chromium,firefox,webkit'] });
t('--partial=chromium mit Fehlschlag', 1, { reports: { 'results-chromium.json': report('chromium', fullEntries('chromium', { 'F-01 Funktion|chromium': ['F-01 Funktion', 'failed'] })) }, args: ['--partial=chromium'] });
t('--partial=chromium, aber zusätzlich firefox-Bericht übergeben', 1, { reports: { 'results-chromium.json': report('chromium', fullEntries('chromium')), 'results-firefox.json': report('firefox', fullEntries('firefox')) }, args: ['--partial=chromium'] });
t('--partial= (leer)', 2, { reports: all(), args: ['--partial='] });
t('--partial=edge (unbekannt)', 2, { reports: all(), args: ['--partial=edge'] });
t('--partial=chromium,chromium (doppelt)', 2, { reports: all(), args: ['--partial=chromium,chromium'] });
t('Unbekannte Option', 2, { reports: all(), args: ['--alles-gruen'] });
t('Keine Berichtsdatei angegeben', 2, {});
// --- Manifest
t('Manifest: Browsermatrix auf chromium verkürzt', 2, { msg: 'requiredProjects muss exakt', reports: all(), manifest: { ...GOOD_MANIFEST, requiredProjects: ['chromium'] } });
t('Manifest: doppelter Titel', 2, { reports: all(), manifest: { ...GOOD_MANIFEST, tests: [...GOOD_MANIFEST.tests, { title: 'F-01 Funktion' }] } });
t('Manifest: Funktionsprüfung als chromium-only eingeschränkt', 2, { reports: all(), manifest: { ...GOOD_MANIFEST, tests: GOOD_MANIFEST.tests.map((x) => (x.title.startsWith('F-') ? { ...x, projects: 'chromium-only' } : x)) } });
t('Manifest: Repository-Prüfung nicht chromium-only', 2, { reports: all(), manifest: { ...GOOD_MANIFEST, tests: GOOD_MANIFEST.tests.map((x) => (x.title.startsWith('L-') ? { title: x.title } : x)) } });
t('Manifest: ungültiger Titel ohne Präfix', 2, { reports: all(), manifest: { ...GOOD_MANIFEST, tests: [...GOOD_MANIFEST.tests, { title: 'Irgendein Test' }] } });
t('Manifest: leere Testliste', 2, { reports: all(), manifest: { ...GOOD_MANIFEST, tests: [] } });
t('Manifest: beschädigt', 2, { reports: all(), rawManifest: '{"tests": [' });
t('Manifest: unbekanntes Feld (z. B. optional:true)', 2, { reports: all(), manifest: { ...GOOD_MANIFEST, tests: GOOD_MANIFEST.tests.map((x) => (x.title.startsWith('F-') ? { ...x, optional: true } : x)) } });

// ===== QS-04 (D-054/D-055) – ergänzende Fälle; bisherige Nummern 1–176 bleiben unverändert =====
// Ebenen (RE-01/RE-07), K-01: regulärer Pflichtlauf erwartet repeatEach 1, Stabilitätslauf nur ausdrücklich
t('QS04-S01 Formatfehler: repeatEach fehlt → Ebene [Format]', 1, { msg: '[Format] Projekt firefox: Pflichtfeld repeatEach fehlt', reports: mut('firefox', (r) => { delete r.config.projects[0].repeatEach; }) });
t('QS04-S02 Formatfehler: repeatEach Boolean → Ebene [Format]', 1, { msg: '[Format] Projekt firefox: repeatEach ist keine Zahl', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = true; }) });
t('QS04-S03 Formatfehler: repeatEach Objekt → Ebene [Format]', 1, { msg: '[Format] Projekt firefox: repeatEach ist keine Zahl', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = {}; }) });
t('QS04-S04 Formatfehler: repeatEach Liste → Ebene [Format]', 1, { msg: '[Format] Projekt firefox: repeatEach ist keine Zahl', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = [1]; }) });
t('QS04-S05 Projektregelverstoß: repeatEach 0 → Ebene [Projektregel]', 1, { msg: '[Projektregel] Projekt firefox: repeatEach ist keine positive Ganzzahl (0;', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = 0; }) });
t('QS04-S06 Projektregelverstoß: repeatEach 1,5 → Ebene [Projektregel]', 1, { msg: '[Projektregel] Projekt firefox: repeatEach ist keine positive Ganzzahl (1.5;', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = 1.5; }) });
t('QS04-S07 Projektregelverstoß: repeatEach 3 im Stabilitätslauf 2 (≠ vorgegebener Wert)', 1, { args: ['--stability-repeat-each=2'], msg: '[Projektregel] Projekt firefox: repeatEach=3 ≠ erwarteter Wert 2', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = 3; }) });
t('QS04-S08 Formatfehler und Projektregelverstoß werden getrennt gezählt', 1, { msg: 'Format 1 · Projektregel 1 · Ausführung 0', reports: mut('firefox', (r) => { r.config.projects[0].repeatEach = 0; r.config.projects[0].timeout = '1'; }) });
t('QS04-S09 Projektregel: retries=1 bleibt unzulässig (Ebene [Projektregel])', 1, { msg: '[Projektregel] Projekt webkit: retries=1 (erwartet 0)', reports: all({}, { webkit: { retries: 1 } }) });
t('QS04-S10 Formatfehler: retries negativ', 1, { msg: '[Format] Projekt webkit: retries ist negativ', reports: all({}, { webkit: { retries: -1 } }) });
t('QS04-S11 K-02: flaky gesondert gekennzeichnet und nicht bestanden', 1, { msg: 'Flaky (nicht bestanden, K-02): "F-01 Funktion" [chromium]', reports: all({ 'F-01 Funktion|chromium': ['F-01 Funktion', 'passed', { results: ['failed', 'passed'] }] }) });
t('QS04-S12 K-05: spec.id ohne passende Test-ID → Ebene [Ausführung]', 1, { msg: '[Ausführung]', reports: mut('firefox', (r) => { r.suites[0].specs[0].id = '0123456789abcdef0123-0123456789abcdef0123'; }) });
t('QS04-S13 Unzulässiges Duplikat: identische Spec doppelt (Wiederholungsindex 0 mehrfach)', 1, { msg: 'unzulässiges Duplikat – Wiederholungsindex 0 mehrfach ausgeführt', reports: mut('firefox', (r) => { r.suites[0].specs.push(structuredClone(r.suites[0].specs[0])); r.stats.expected++; }) });
// Aufruf des Stabilitätslaufs
t('QS04-S14 --stability-repeat-each=1 → Aufruffehler', 2, { msg: 'keine positive Ganzzahl größer als 1', reports: all(), args: ['--stability-repeat-each=1'] });
t('QS04-S15 --stability-repeat-each=0 → Aufruffehler', 2, { reports: all(), args: ['--stability-repeat-each=0'] });
t('QS04-S16 --stability-repeat-each=2.5 → Aufruffehler', 2, { reports: all(), args: ['--stability-repeat-each=2.5'] });
t('QS04-S17 --stability-repeat-each= (leer) → Aufruffehler', 2, { reports: all(), args: ['--stability-repeat-each='] });
t('QS04-S18 --stability-repeat-each doppelt → Aufruffehler', 2, { msg: 'mehrfach angegeben', reports: all(), args: ['--stability-repeat-each=2', '--stability-repeat-each=2'] });
t('QS04-S19 Stabilitätslauf 2 mit Berichten repeatEach 1 → nicht bestanden (unvollständig)', 1, { msg: 'unvollständig – 1 von 2 geplanten Ausführungen vorhanden', reports: all(), args: ['--stability-repeat-each=2'] });

// ===== QS-04 (K-06): echte Playwright-1.63.0-Berichte synthetischer Testfunktionen (tools/fixtures/runner) =====
const RUNNER = path.join(HERE, 'fixtures', 'runner', 'berichte');
const RUNNER_MANIFEST = { requiredProjects: PROJECTS, tests: ['F-01 Funktion', 'F-02 Ähnlich', 'F-02a Ähnlich', 'F-03 Verschachtelt', 'B-01 Bekannter Fehler', 'R-01 Anforderung', 'I-01 Info', 'L-01 Repo'].map((x) => (x.startsWith('L-') ? { title: x, projects: 'chromium-only' } : { title: x })) };
const real = (c, f = c, w = c, mutate = {}) => Object.fromEntries([['chromium', c], ['firefox', f], ['webkit', w]].map(([p, scen]) => {
  const j = JSON.parse(fs.readFileSync(path.join(RUNNER, scen, `results-${p}.json`), 'utf8')); if (mutate[p]) mutate[p](j); return [`results-${p}.json`, j]; }));
const tr = (name, exp, reports, o = {}) => t(name, exp, { manifest: RUNNER_MANIFEST, reports, ...o });
const S2 = ['--stability-repeat-each=2'];
tr('QS04-R01 Runner: regulär repeatEach 1, alle bestanden → bestanden; 12 Funktionsprüfungen', 0, real('regulaer-r1'), { msg: '| F – Funktionsprüfung (Pflicht) | 12 | 0 | 0 |' });
tr('QS04-R02 Runner: regulärer Anwendungsfehler wird als ROT – failed ausgewertet', 1, real('fehler-r1'), { msg: '| F | chromium | F-01 Funktion | ROT – failed |' });
tr('QS04-R03 Runner: echter Lauf repeatEach 2 im regulären Pflichtlauf → nicht bestanden (Projektregel + Duplikat)', 1, real('regulaer-r2'), { msg: 'unzulässiges Duplikat – 2 Ausführungen, erwartet 1' });
tr('QS04-R04 Runner: repeatEach 0 → nicht bestanden (Projektregel)', 1, real('laufzeit-r0', 'regulaer-r1', 'regulaer-r1'), { msg: '[Projektregel] Projekt chromium: repeatEach ist keine positive Ganzzahl (0;' });
tr('QS04-R05 Runner: repeatEach 0,5 → nicht bestanden (Projektregel)', 1, real('laufzeit-r0.5', 'regulaer-r1', 'regulaer-r1'), { msg: '[Projektregel] Projekt chromium: repeatEach ist keine positive Ganzzahl (0.5;' });
tr('QS04-R06 Runner: repeatEach 1,5 (zwei Ausführungen) → nicht bestanden (Projektregel)', 1, real('laufzeit-r1.5', 'regulaer-r1', 'regulaer-r1'), { msg: 'repeatEach ist keine positive Ganzzahl (1.5;' });
tr('QS04-R07 Runner: flaky (retries 1) → nicht bestanden, gesondert gekennzeichnet (K-02)', 1, real('flaky-retry1', 'regulaer-r1', 'regulaer-r1'), { msg: 'Flaky (nicht bestanden, K-02): "F-01 Funktion" [chromium]' });
tr('QS04-R08 Runner: Stabilitätslauf 2, zweimal bestanden → je eine bestandene Pflichtprüfung (12, nicht 24), Exit 4', 4, real('regulaer-r2'), { args: S2, msg: '| F – Funktionsprüfung (Pflicht) | 12 | 0 | 0 |' });
tr('QS04-R09 Runner: Stabilitätslauf 2, einmal bestanden + einmal fehlgeschlagen → eine nicht bestandene Pflichtprüfung', 1, real('gemischt-r2', 'regulaer-r2', 'regulaer-r2'), { args: S2, msg: '| F | chromium | F-01 Funktion | ROT – failed (Wiederholung 1) |' });
tr('QS04-R10 Runner: Stabilitätslauf 2, Wiederholung übersprungen → unvollständig, nicht bestanden (K-03)', 1, real('skipwdh-r2', 'regulaer-r2', 'regulaer-r2'), { args: S2, msg: 'ROT – unvollständig – Wiederholung 1 übersprungen' });
tr('QS04-R11 Runner: Stabilitätslauf 2, dreimal ausgeführt → unzulässige zusätzliche Ausführung', 1, real('regulaer-r3', 'regulaer-r2', 'regulaer-r2'), { args: S2, msg: 'unzulässige zusätzliche Ausführung – 3 Ausführungen, erwartet 2' });
tr('QS04-R12 Runner: Stabilitätslauf 2, nur einmal ausgeführt → unvollständig', 1, real('regulaer-r1', 'regulaer-r2', 'regulaer-r2'), { args: S2, msg: 'unvollständig – 1 von 2 geplanten Ausführungen vorhanden' });
tr('QS04-R13 Runner: Stabilitätslauf 2, zusammengeführte Form (cwd = rootDir) → gleiche Bewertung, Exit 4', 4, real('regulaer-r2-zusammengefuehrt', 'regulaer-r2', 'regulaer-r2'), { args: S2, msg: '| F – Funktionsprüfung (Pflicht) | 12 | 0 | 0 |' });
tr('QS04-R14 Runner: Stabilitätslauf 2, Wiederholung 1 entfernt → unvollständig', 1, real('regulaer-r2', 'regulaer-r2', 'regulaer-r2', { chromium: (j) => { const sp = j.suites[0].specs; const i = sp.findIndex((x, k) => k > 0 && x.title === 'F-01 Funktion'); sp.splice(i, 1); j.stats.expected--; } }), { args: S2, msg: '"F-01 Funktion" [chromium]: unvollständig – 1 von 2' });
tr('QS04-R15 Runner: regulär, ähnliche Titel F-02/F-02a als getrennte Pflichtprüfungen bestanden', 0, real('regulaer-r1'), { msg: '| F – Funktionsprüfung (Pflicht) | 12 | 0 | 0 |' });
tr('QS04-R16 Runner: verschiedener Testfall mit gleichem Titel (andere Zeile) → Doppeltes Ergebnis, kein Wiederholungsfall', 1, real('regulaer-r1', 'regulaer-r1', 'regulaer-r1', { chromium: (j) => { const c = structuredClone(j.suites[0].specs.find((x) => x.title === 'F-02 Ähnlich')); c.line = 99; j.suites[0].specs.push(c); j.stats.expected++; } }), { msg: 'Doppeltes Ergebnis für "F-02 Ähnlich" [chromium]' });
tr('QS04-R17 Runner: fehlende Pflichtprüfung (Spec entfernt) → nicht ausgeführt', 1, real('regulaer-r1', 'regulaer-r1', 'regulaer-r1', { webkit: (j) => { j.suites[0].specs = j.suites[0].specs.filter((x) => x.title !== 'R-01 Anforderung'); j.stats.expected--; } }), { msg: '| R | webkit | R-01 Anforderung | ROT – nicht ausgeführt |' });

fs.rmSync(tmp, { recursive: true, force: true });
const bad = res.filter((x) => !x).length;
console.log(bad ? `SELBSTTEST AUSWERTUNG NICHT BESTANDEN (${bad} von ${res.length})` : `SELBSTTEST AUSWERTUNG BESTANDEN (${res.length} Fälle)`);
process.exit(bad ? 1 : 0);
