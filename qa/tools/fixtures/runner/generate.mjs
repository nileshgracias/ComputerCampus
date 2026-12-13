#!/usr/bin/env node
// WO-003-INTEGRATION-QS-04 (K-06): erzeugt echte Playwright-1.63.0-JSON-Berichte mit synthetischen Testfunktionen
// (tests/synthetisch.spec.mjs, ohne Browser und ohne Anwendung, fiktive Daten nach D-008).
// Die Berichte dienen als Fixtures der Selbsttests (selftest-runner.mjs) und als Nachweis für K-04/K-05.
// Aufruf (aus qa/):  node tools/fixtures/runner/generate.mjs
// Ergebnis: berichte/<szenario>/results-<projekt>.json, berichte/<szenario>/<projekt>.run.json (Befehl, Umgebung,
// Exitcode, stdout/stderr), berichte/generate.log, berichte/SHA256SUMS. Vorhandene Berichte werden ersetzt.
// Verwendet ausschließlich die über qa/package-lock.json installierte Playwright-Version (Prüfung vor dem ersten Lauf).
// Repository-Prüfung L-04 (qa/tests/06-repo.spec.mjs, unverändert): Echte Berichte enthalten Gleitkomma-Dauern, deren
// Nachkommastellen mit führender Null und langer Ziffernfolge das Telefonnummernmuster von L-04 auslösen können
// (Fehlalarm, Befund CI-Lauf 49172901691). Treffer werden nur mit ihrer Länge protokolliert, nie mit ihrem Wert. Berichte werden NICHT verändert; ein Lauf, dessen Bericht oder Laufprotokoll ein L-04-Muster enthält,
// wird verworfen und neu erzeugt (höchstens MAX_ATTEMPTS Versuche, jeder Versuch protokolliert). Abschließend werden alle
// erzeugten Dateien mit den L-04-Mustern geprüft; bei einem Treffer bricht die Erzeugung mit Exit 2 ab.
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const QA = path.resolve(HERE, '..', '..', '..');
const CLI = path.join(QA, 'node_modules', 'playwright', 'cli.js');
const OUT = path.join(HERE, 'berichte'); // nicht „reports/“: durch qa/.gitignore (geschützt) ausgeschlossen
const PROJECTS = ['chromium', 'firefox', 'webkit'];
const EXPECTED_VERSION = '1.63.0';
const MAX_ATTEMPTS = 10;
// Muster identisch zu L-04 (qa/tests/06-repo.spec.mjs, Zeilen 50–51)
const l04 = (t) => [...[...t.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)].map((m) => m[0]).filter((x) => !/noreply@anthropic\.com/.test(x)),
  ...[...t.matchAll(/\+49[\d\s/-]{6,}|\b0\d{3,4}[\s/-]?\d{5,}\b/g)].map((m) => m[0])];

const log = [];
const L = (s) => { log.push(s); console.log(s); };
const pkgVersion = (name) => JSON.parse(fs.readFileSync(path.join(QA, 'node_modules', name, 'package.json'), 'utf8')).version;
const versions = { node: process.version, '@playwright/test': pkgVersion('@playwright/test'), playwright: pkgVersion('playwright'), 'playwright-core': pkgVersion('playwright-core') };
L(`# Erzeugung synthetischer Runner-Berichte · ${new Date().toISOString()}`);
L(`Versionen: ${JSON.stringify(versions)}`);
for (const k of ['@playwright/test', 'playwright', 'playwright-core']) if (versions[k] !== EXPECTED_VERSION) { L(`ABBRUCH: ${k} ${versions[k]} ≠ ${EXPECTED_VERSION}`); process.exit(2); }

// Szenarien: name, Testszenario, repeatEach (wie in der Konfiguration), retries, Projekte, Arbeitsverzeichnis
//   cwd 'qa'    → wie in der CI (Arbeitsverzeichnis ≠ rootDir; jede Wiederholung als eigene Spec mit eigener ID)
//   cwd 'tests' → Arbeitsverzeichnis = rootDir (Playwright führt Wiederholungen in spec.tests[] zusammen)
const S = [
  ['regulaer-r1', 'regulaer', '1', '0', PROJECTS, 'qa'],
  ['fehler-r1', 'fehler', '1', '0', PROJECTS, 'qa'],
  ['regulaer-r2', 'regulaer', '2', '0', PROJECTS, 'qa'],
  ['regulaer-r3', 'regulaer', '3', '0', ['chromium'], 'qa'],
  ['gemischt-r2', 'gemischt', '2', '0', ['chromium'], 'qa'],
  ['skipwdh-r2', 'skipwdh', '2', '0', ['chromium'], 'qa'],
  ['flaky-retry1', 'flaky', '1', '1', ['chromium'], 'qa'],
  ['regulaer-r2-zusammengefuehrt', 'regulaer', '2', '0', ['chromium'], 'tests'],
  ['laufzeit-r0', 'regulaer', '0', '0', ['chromium'], 'qa'],
  ['laufzeit-r0.5', 'regulaer', '0.5', '0', ['chromium'], 'qa'],
  ['laufzeit-r1.5', 'regulaer', '1.5', '0', ['chromium'], 'qa'],
  ['laufzeit-r-1', 'regulaer', '-1', '0', ['chromium'], 'qa'],
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), 'qs04-runner-'));
for (const [name, scenario, repeat, retries, projects, cwdKind] of S) {
  const dir = path.join(OUT, name);
  fs.mkdirSync(dir, { recursive: true });
  for (const p of projects) {
    const outFile = path.join(dir, `results-${p}.json`);
    const cwd = cwdKind === 'tests' ? path.join(HERE, 'tests') : QA;
    const args = [CLI, 'test', '-c', path.join(HERE, 'playwright.synthetic.config.mjs'), `--project=${p}`];
    const env = { SYN_SCENARIO: scenario, SYN_REPEAT: repeat, SYN_RETRIES: retries, SYN_OUT: outFile, SYN_TMP: path.join(tmpOut, name, p) };
    const rel = (x) => path.relative(QA, x) || '.';
    for (let attempt = 1; ; attempt++) {
      fs.rmSync(outFile, { force: true });
      const t0 = new Date().toISOString();
      const r = spawnSync(process.execPath, args, { cwd, encoding: 'utf8', env: { ...process.env, ...env, CI: '', FORCE_COLOR: '0' } });
      const run = { start: t0, end: new Date().toISOString(), attempt, cwd: rel(cwd), command: `node ${['node_modules/playwright/cli.js', ...args.slice(1).map((a) => (path.isAbsolute(a) ? rel(a) : a))].join(' ')}`,
        env: { ...env, SYN_OUT: rel(outFile), SYN_TMP: '<temporär>' }, exitCode: r.status, signal: r.signal, stdout: r.stdout, stderr: r.stderr, reportWritten: fs.existsSync(outFile) };
      const runText = JSON.stringify(run, null, 1);
      const hits = [...l04(runText), ...(run.reportWritten ? l04(fs.readFileSync(outFile, 'utf8')) : [])];
      L(`${name} ${p} (Versuch ${attempt}): Exit ${r.status} · Bericht ${run.reportWritten ? 'erzeugt' : 'nicht erzeugt'} · cwd ${run.cwd} · SYN_REPEAT=${repeat} SYN_RETRIES=${retries} SYN_SCENARIO=${scenario}${hits.length ? ` · ${hits.length} L-04-Muster (Längen ${hits.map((h) => h.length).join(', ')}; Wert nicht protokolliert) → verworfen` : ''}`);
      if (!run.reportWritten) L(`  stderr: ${(r.stderr || '').trim().split('\n').slice(0, 3).join(' | ')}`);
      if (hits.length && attempt < MAX_ATTEMPTS) continue;
      if (hits.length) { L(`ABBRUCH: ${name} ${p} nach ${attempt} Versuchen weiterhin mit L-04-Muster`); fs.writeFileSync(path.join(OUT, 'generate.log'), log.join('\n') + '\n'); process.exit(2); }
      fs.writeFileSync(path.join(dir, `${p}.run.json`), runText);
      break;
    }
  }
}
fs.rmSync(tmpOut, { recursive: true, force: true });
const sums = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.json')) sums.push(`${crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')}  ${path.relative(OUT, f).split(path.sep).join('/')}`); } };
walk(OUT);
for (const f of [path.join(HERE, 'generate.mjs'), path.join(HERE, 'playwright.synthetic.config.mjs'), path.join(HERE, 'tests', 'synthetisch.spec.mjs')]) sums.push(`${crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')}  ../${path.relative(HERE, f).split(path.sep).join('/')}`);
fs.writeFileSync(path.join(OUT, 'SHA256SUMS'), sums.join('\n') + '\n');
// Abschlusskontrolle: keine L-04-Muster in den erzeugten Dateien (einschließlich SHA256SUMS und generate.log)
fs.writeFileSync(path.join(OUT, 'generate.log'), log.join('\n') + '\n');
const finalHits = [];
const scan = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) scan(f); else for (const h of l04(fs.readFileSync(f, 'utf8'))) finalHits.push(`${path.relative(OUT, f)} (Länge ${h.length})`); } };
scan(OUT);
for (const f of ['generate.mjs', 'playwright.synthetic.config.mjs', path.join('tests', 'synthetisch.spec.mjs')]) for (const h of l04(fs.readFileSync(path.join(HERE, f), 'utf8'))) finalHits.push(`../${f} (Länge ${h.length})`);
L(finalHits.length ? `ABBRUCH: L-04-Muster in erzeugten Dateien: ${finalHits.join('; ')}` : 'Abschlusskontrolle L-04-Muster (Berichte, Laufprotokolle, SHA256SUMS, generate.log, Quellen): keine Treffer.');
fs.writeFileSync(path.join(OUT, 'generate.log'), log.join('\n') + '\n');
if (finalHits.length) process.exit(2);
