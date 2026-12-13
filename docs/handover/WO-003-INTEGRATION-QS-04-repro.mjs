#!/usr/bin/env node
// WO-003-INTEGRATION-QS-04 – Reproduktion: Auswertung echter synthetischer Runner-Berichte durch qa-summary und ci-gate
// eines bestimmten Werkzeugstands. Fiktive Daten (D-008). Keine Netz- oder Browserzugriffe.
// Aufruf: node repro.mjs <git-ref> <qa-Verzeichnis des Klons/Arbeitsbaums> [--json]
//   Die Werkzeuge werden mit `git show <ref>:qa/tools/<datei>` in ein temporäres Verzeichnis kopiert; die Berichte
//   stammen aus qa/tools/fixtures/runner/berichte des angegebenen Arbeitsbaums. Manifest: synthetisch (wie Selbsttests).
import { spawnSync, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

const [ref, qaDir] = process.argv.slice(2);
if (!ref || !qaDir) { console.error('Aufruf: node repro.mjs <git-ref> <qa-Verzeichnis>'); process.exit(2); }
const R = path.join(qaDir, 'tools', 'fixtures', 'runner', 'berichte');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qs04-repro-'));
fs.mkdirSync(path.join(tmp, 'tools'));
// ref "ARBEITSBAUM" = unveränderte Dateien des Arbeitsbaums (nur für Entwicklungsläufe; maßgeblich sind Commit-Läufe)
const WT = ref === 'ARBEITSBAUM';
const toolFiles = WT ? fs.readdirSync(path.join(qaDir, 'tools')).filter((f) => f.endsWith('.mjs'))
  : execFileSync('git', ['-C', qaDir, 'ls-tree', '--full-tree', '--name-only', `${ref}:qa/tools`], { encoding: 'utf8' }).split('\n').filter((f) => f.endsWith('.mjs'));
for (const f of toolFiles) fs.writeFileSync(path.join(tmp, 'tools', f), WT ? fs.readFileSync(path.join(qaDir, 'tools', f)) : execFileSync('git', ['-C', qaDir, 'show', `${ref}:qa/tools/${f}`]));
const MANIFEST = { requiredProjects: ['chromium', 'firefox', 'webkit'], tests: ['F-01 Funktion', 'F-02 Ähnlich', 'F-02a Ähnlich', 'F-03 Verschachtelt', 'B-01 Bekannter Fehler', 'R-01 Anforderung', 'I-01 Info', 'L-01 Repo'].map((t) => (t.startsWith('L-') ? { title: t, projects: 'chromium-only' } : { title: t })) };
fs.writeFileSync(path.join(tmp, 'qa-manifest.json'), JSON.stringify(MANIFEST));
const SHA = 'a'.repeat(40);
let n = 0;
const rows = [];
function evalCase(name, sets, args = []) {
  const dir = path.join(tmp, `c${++n}`); fs.mkdirSync(dir);
  const metas = [];
  for (const [p, scen] of Object.entries(sets)) {
    const src = path.join(R, scen, `results-${p}.json`);
    const raw = fs.readFileSync(src); fs.writeFileSync(path.join(dir, `results-${p}.json`), raw);
    const rep = JSON.parse(raw); const run = JSON.parse(fs.readFileSync(path.join(R, scen, `${p}.run.json`), 'utf8'));
    const s = Date.parse(rep.stats.startTime); const e = s + rep.stats.duration;
    const meta = { schema: 'cc.run-meta/2', project: p, sha: SHA, runId: '1', runAttempt: '1', playwrightExitCode: run.exitCode, processSignal: null, processCompleted: true,
      jobStartedAt: new Date(s - 1000).toISOString(), metaWrittenAt: new Date(e + 500).toISOString(), reportFile: `results-${p}.json`, reportSha256: crypto.createHash('sha256').update(raw).digest('hex') };
    const mf = path.join(dir, `run-meta-${p}.json`); fs.writeFileSync(mf, JSON.stringify(meta)); metas.push(mf);
  }
  const env = { ...process.env, GITHUB_STEP_SUMMARY: '', NEEDS_JSON: JSON.stringify({ selftest: { result: 'success' }, 'browser-tests': { result: 'success' } }), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: '1', EXPECTED_RUN_ATTEMPT: '1' };
  const s = spawnSync('node', [path.join(tmp, 'tools', 'qa-summary.mjs'), ...args, ...Object.keys(sets).map((p) => path.join(dir, `results-${p}.json`))], { encoding: 'utf8', env });
  const g = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...args, ...metas], { encoding: 'utf8', env });
  const pick = (o) => (o || "").split('\n').filter((l) => /^- |^# |Rote|ROT/.test(l)).slice(0, 8).join(' ⏎ ');
  rows.push({ name, args: args.join(' '), summary: s.status, gate: g.status, summaryOut: s.stdout, gateOut: g.stdout });
  if (s.stderr || g.stderr) console.log('STDERR', (s.stderr + g.stderr).slice(0, 600));
  console.log(`## ${name}${args.length ? ` [${args.join(' ')}]` : ''}\nqa-summary Exit ${s.status} · ci-gate Exit ${g.status}\n  Summary: ${pick(s.stdout)}\n  Gate:    ${pick(g.stdout)}\n`);
}
const tri = (c, f = c, w = c) => ({ chromium: c, firefox: f, webkit: w });
console.log(`# Reproduktion WO-003-INTEGRATION-QS-04 · Werkzeugstand ${WT ? 'Arbeitsbaum (nicht maßgeblich)' : execFileSync('git', ['-C', qaDir, 'rev-parse', ref], { encoding: 'utf8' }).trim()}\n`);
evalCase('RP-01 regulär repeatEach 1, alle bestanden', tri('regulaer-r1'));
evalCase('RP-02 regulär repeatEach 1, regulärer Anwendungsfehler F-01', tri('fehler-r1'));
evalCase('RP-03 echter Lauf repeatEach 2 im regulären Pflichtlauf (Befund Work)', tri('regulaer-r2'));
evalCase('RP-04 chromium repeatEach 1,5 (zwei Ausführungen) im regulären Pflichtlauf', tri('laufzeit-r1.5', 'regulaer-r1', 'regulaer-r1'));
evalCase('RP-05 chromium repeatEach 0 im regulären Pflichtlauf', tri('laufzeit-r0', 'regulaer-r1', 'regulaer-r1'));
evalCase('RP-06 chromium repeatEach 0,5 im regulären Pflichtlauf', tri('laufzeit-r0.5', 'regulaer-r1', 'regulaer-r1'));
evalCase('RP-07 chromium flaky (retries 1)', tri('flaky-retry1', 'regulaer-r1', 'regulaer-r1'));
evalCase('RP-08 Stabilitätslauf 2, alle bestanden', tri('regulaer-r2'), ['--stability-repeat-each=2']);
evalCase('RP-09 Stabilitätslauf 2, chromium Wiederholung 1 fehlgeschlagen', tri('gemischt-r2', 'regulaer-r2', 'regulaer-r2'), ['--stability-repeat-each=2']);
evalCase('RP-10 Stabilitätslauf 2, chromium Wiederholung 1 übersprungen', tri('skipwdh-r2', 'regulaer-r2', 'regulaer-r2'), ['--stability-repeat-each=2']);
evalCase('RP-11 Stabilitätslauf 2, chromium dreimal ausgeführt', tri('regulaer-r3', 'regulaer-r2', 'regulaer-r2'), ['--stability-repeat-each=2']);
evalCase('RP-12 Stabilitätslauf 2, chromium nur einmal ausgeführt (repeatEach 1)', tri('regulaer-r1', 'regulaer-r2', 'regulaer-r2'), ['--stability-repeat-each=2']);
evalCase('RP-13 Stabilitätslauf 2, chromium zusammengeführte Form (cwd = rootDir)', tri('regulaer-r2-zusammengefuehrt', 'regulaer-r2', 'regulaer-r2'), ['--stability-repeat-each=2']);
evalCase('RP-14 Stabilitätslauf 2, chromium repeatEach 1,5 (zwei Ausführungen, gebrochen)', tri('laufzeit-r1.5', 'regulaer-r2', 'regulaer-r2'), ['--stability-repeat-each=2']);
fs.writeFileSync(path.join(process.cwd(), `repro-${ref.replace(/[^\w.-]/g, '_')}.json`), JSON.stringify(rows.map(({ name, args, summary, gate }) => ({ name, args, summary, gate })), null, 1));
fs.rmSync(tmp, { recursive: true, force: true });
