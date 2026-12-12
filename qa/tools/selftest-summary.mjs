#!/usr/bin/env node
// Selbsttest der Auswertung (qa-summary.mjs) mit synthetischen Playwright-Berichten. Keine Browser nötig.
// Jeder Fall nennt den erwarteten Exit-Code: 0 Freigabelauf bestanden, 1 nicht bestanden, 2 Aufruf-/Konfigurationsfehler,
// 3 Teilprüfung ohne Befund (kein Freigabelauf). Fiktive Testdaten (D-008).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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
function report(project, entries, { stats, errors = [], omit = [], retries = 0, mutate } = {}) {
  const specs = entries.map(([title, status, opts = {}]) => {
    const expectedStatus = opts.expected || (status === 'skipped' ? 'skipped' : 'passed');
    const results = (opts.results ? opts.results : status === 'nicht ausgeführt' ? [] : [status]).map((s, i) => ({ status: s, retry: i, annotations: [] }));
    const t = { projectName: opts.project || project, projectId: opts.project || project, expectedStatus, annotations: [], results, status: opts.testStatus || derive(expectedStatus, results) };
    return { title, ok: t.status !== 'unexpected', tests: [t] };
  });
  const st = { expected: 0, unexpected: 0, flaky: 0, skipped: 0 };
  for (const sp of specs) st[sp.tests[0].status]++;
  const rep = { config: { version: '1.63.0', projects: [{ name: project, retries }] }, suites: [{ title: 'x.spec.mjs', specs }], stats: stats || { ...st, duration: 1, startTime: 'x' }, errors };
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
const extraSpec = (title, project, status) => ({ title: 'y.spec.mjs', specs: [{ title, ok: status === 'passed', tests: [{ projectName: project, expectedStatus: 'passed', annotations: [], status: status === 'passed' ? 'expected' : 'unexpected', results: [{ status, retry: 0 }] }] }] });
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
t('Bericht unvollständig: Statistik passt nicht zur Anzahl der Ergebnisse', 1, { msg: 'stats.expected=9, enthalten sind', reports: all({}, { firefox: { stats: { expected: 9, unexpected: 0, flaky: 0, skipped: 1 } } }) });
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
t('Ungültiger Datentyp: spec.ok als Text', 1, { msg: 'ok ist kein Boolean', reports: mut('firefox', (r) => { r.suites[0].specs[0].ok = 'ja'; }) });
t('Ungültiger Datentyp: errors ist kein Array', 1, { msg: 'errors ist kein Array', reports: mut('firefox', (r) => { r.errors = 'keine'; }) });
t('Unbekannter Ergebniszustand', 1, { msg: 'unbekannter Ergebniszustand "bestanden"', reports: mut('firefox', (r) => { firstTest(r).results[0].status = 'bestanden'; }) });
t('Unbekannter Teststatus', 1, { msg: 'ungültiger Teststatus "ok"', reports: mut('firefox', (r) => { firstTest(r).status = 'ok'; }) });
t('Ungültiger expectedStatus', 1, { msg: 'ungültiger expectedStatus', reports: mut('firefox', (r) => { firstTest(r).expectedStatus = 'grün'; }) });
t('Teststatus widerspricht Ergebnissen (expected, aber failed)', 1, { msg: 'widerspricht den Ergebnissen', reports: mut('firefox', (r) => { const t0 = firstTest(r); t0.results[0].status = 'failed'; }) });
t('Statistik je Kategorie widersprüchlich bei gleicher Summe', 1, { msg: 'stats.unexpected=1, enthalten sind 0', reports: mut('firefox', (r) => { r.stats.expected -= 1; r.stats.unexpected += 1; }) });
t('spec.ok widerspricht Teststatus', 1, { msg: 'spec.ok=false widerspricht', reports: mut('firefox', (r) => { r.suites[0].specs[0].ok = false; }) });
t('retry-Index passt nicht zur Reihenfolge', 1, { msg: 'passt nicht zur Reihenfolge', reports: mut('firefox', (r) => { firstTest(r).results[0].retry = 3; }) });
t('Wiederholungsversuche in der Konfiguration (retries=2)', 1, { msg: 'retries=2 (erwartet 0)', reports: all({}, { webkit: { retries: 2 } }) });
t('Mehrere Ergebnisse trotz retries=0 (flaky, strukturell gültig)', 1, { msg: 'Ergebnisse trotz retries=0', reports: all({ 'F-01 Funktion|webkit': ['F-01 Funktion', 'passed', { results: ['failed', 'passed'] }] }) });
t('errors-Eintrag ohne message', 1, { msg: 'errors[0] ohne message', reports: all({}, { chromium: { errors: [{ text: 'x' }] } }) });
t('Abgelehnter Bericht liefert keine Ergebnisse (Pflichtprüfungen fehlen)', 1, { msg: 'Bericht abgelehnt', reports: mut('webkit', (r) => { r.stats.flaky = -1; }) });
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

fs.rmSync(tmp, { recursive: true, force: true });
const bad = res.filter((x) => !x).length;
console.log(bad ? `SELBSTTEST AUSWERTUNG NICHT BESTANDEN (${bad} von ${res.length})` : `SELBSTTEST AUSWERTUNG BESTANDEN (${res.length} Fälle)`);
process.exit(bad ? 1 : 0);
