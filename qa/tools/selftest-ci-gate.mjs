#!/usr/bin/env node
// Selbsttest des CI-Gates (QS-WO003-006) mit synthetischen Job-Ergebnissen und Laufmetadaten.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-gate-selftest-'));
fs.mkdirSync(path.join(tmp, 'tools'));
for (const f of ['ci-gate.mjs', 'manifest-lib.mjs']) fs.copyFileSync(path.join(HERE, f), path.join(tmp, 'tools', f));
const SHA = 'a'.repeat(40); const RUN = '424242'; const ATT = '1';
const P = ['chromium', 'firefox', 'webkit'];
const okNeeds = { selftest: { result: 'success' }, 'browser-tests': { result: 'success' } };
let n = 0; const res = [];
function run(name, expected, { needs = okNeeds, metaOver = {}, skip = [], extra = [], env = {}, reportOver = {}, msg = null } = {}) {
  const dir = path.join(tmp, `c${++n}`); const files = [];
  for (const p of P) {
    if (skip.includes(p)) continue;
    const d = path.join(dir, `qa-report-${p}`); fs.mkdirSync(d, { recursive: true });
    const report = p in reportOver ? reportOver[p] : `{"bericht":"${p}"}`;
    const meta = { schema: 'cc.run-meta/1', project: p, sha: SHA, runId: RUN, runAttempt: ATT, playwrightExitCode: 1, reportFile: `results-${p}.json`, reportSha256: crypto.createHash('sha256').update(`{"bericht":"${p}"}`).digest('hex'), ...(metaOver[p] || {}) };
    if (report !== null) fs.writeFileSync(path.join(d, `results-${p}.json`), report);
    const mf = path.join(d, `run-meta-${p}.json`);
    fs.writeFileSync(mf, typeof meta === 'string' ? meta : (metaOver[p] === 'kaputt' ? '{"schema":' : JSON.stringify(meta)));
    files.push(mf);
  }
  for (const [rel, content] of extra) { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); files.push(f); }
  const e = { ...process.env, GITHUB_STEP_SUMMARY: '', NEEDS_JSON: needs === 'FEHLT' ? undefined : (typeof needs === 'string' ? needs : JSON.stringify(needs)), EXPECTED_SHA: SHA, EXPECTED_RUN_ID: RUN, EXPECTED_RUN_ATTEMPT: ATT, ...env };
  for (const k of Object.keys(e)) if (e[k] === undefined) delete e[k];
  const r = spawnSync('node', [path.join(tmp, 'tools', 'ci-gate.mjs'), ...files], { encoding: 'utf8', env: e });
  const msgOk = !msg || r.stdout.includes(msg); const ok = r.status === expected && msgOk; res.push(ok);
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(n).padStart(2)} ${name}: Exit ${r.status} (erwartet ${expected})${msg ? (msgOk ? ' · Meldung ✓' : ` · Meldung fehlt: "${msg}"`) : ''}`);
  if (!ok) console.log(r.stdout.split('\n').slice(0, 10).map((l) => '      ' + l).join('\n'));
}
run('Alle Jobs erfolgreich, Metadaten gültig (Testfehler ausgewertet durch qa-summary)', 0, { msg: 'Testfehler, Auswertung durch qa-summary' });
run('Browser-Job fehlgeschlagen', 1, { needs: { ...okNeeds, 'browser-tests': { result: 'failure' } }, msg: 'Erforderlicher Job "browser-tests" nicht erfolgreich abgeschlossen: failure' });
run('Browser-Job abgebrochen', 1, { needs: { ...okNeeds, 'browser-tests': { result: 'cancelled' } }, msg: 'cancelled' });
run('Browser-Job übersprungen', 1, { needs: { ...okNeeds, 'browser-tests': { result: 'skipped' } }, msg: 'skipped' });
run('Browser-Job fehlt in needs', 1, { needs: { selftest: { result: 'success' } }, msg: '"browser-tests" nicht erfolgreich abgeschlossen: fehlt' });
run('Selbsttest-Job fehlgeschlagen', 1, { needs: { ...okNeeds, selftest: { result: 'failure' } }, msg: '"selftest" nicht erfolgreich' });
run('Laufmetadaten für webkit fehlen (nur Berichte vorhanden)', 1, { skip: ['webkit'], extra: [['qa-report-webkit/results-webkit.json', '{}']], msg: 'Laufmetadaten für webkit fehlen' });
run('Bericht aus anderem Commit', 1, { metaOver: { firefox: { sha: 'b'.repeat(40) } }, msg: 'Bericht aus anderem Stand' });
run('Bericht aus anderem Workflow-Lauf', 1, { metaOver: { chromium: { runId: '1' } }, msg: 'Bericht aus anderem Lauf' });
run('Bericht aus anderem Versuch', 1, { metaOver: { chromium: { runAttempt: '2' } }, msg: 'Versuch 2' });
run('Metadaten mit falschem Projekt', 1, { metaOver: { webkit: { project: 'chromium' } }, msg: 'project=chromium' });
run('Doppelte Metadaten für chromium', 1, { extra: [['zweit/run-meta-chromium.json', '{}']], msg: 'Mehrere Laufmetadateien für chromium' });
run('Metadaten beschädigt', 1, { metaOver: { firefox: 'kaputt' }, msg: 'Laufmetadaten firefox nicht lesbar' });
run('Bericht fehlt trotz Metadaten', 1, { reportOver: { webkit: null }, msg: 'Bericht results-webkit.json fehlt' });
run('Bericht nachträglich verändert (Prüfsumme)', 1, { reportOver: { firefox: '{"bericht":"manipuliert"}' }, msg: 'Prüfsumme des Berichts weicht' });
run('Playwright-Exitcode fehlt (Testschritt nicht gelaufen)', 1, { metaOver: { chromium: { playwrightExitCode: null } }, msg: 'Playwright-Exitcode fehlt' });
run('Metadaten für unzulässiges Projekt', 1, { extra: [['x/run-meta-edge.json', '{}']], msg: 'unzulässiges Projekt "edge"' });
run('NEEDS_JSON fehlt', 2, { needs: 'FEHLT', msg: 'Umgebung unvollständig' });
run('NEEDS_JSON beschädigt', 2, { needs: '{"selftest":', msg: 'nicht lesbar' });
run('EXPECTED_SHA fehlt', 2, { env: { EXPECTED_SHA: undefined }, msg: 'EXPECTED_SHA' });
fs.rmSync(tmp, { recursive: true, force: true });
const bad = res.filter((x) => !x).length;
console.log(bad ? `SELBSTTEST CI-GATE NICHT BESTANDEN (${bad} von ${res.length})` : `SELBSTTEST CI-GATE BESTANDEN (${res.length} Fälle)`);
process.exit(bad ? 1 : 0);
