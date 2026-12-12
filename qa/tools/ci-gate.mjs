#!/usr/bin/env node
// QS-WO003-006 – CI-Gate: erfolgreicher Abschluss aller erforderlichen Jobs und Echtheit der Browserberichte.
// Ergänzt qa-summary.mjs (Testergebnisse) um Job- und Herkunftsprüfungen. Grün nur, wenn
//  - die Jobs "selftest" und "browser-tests" (Matrix chromium/firefox/webkit) mit "success" abgeschlossen sind
//    (failure, cancelled, skipped oder fehlend → rot),
//  - für jedes verbindliche Projekt genau eine Laufmetadatei run-meta-<projekt>.json existiert, die zu diesem
//    Workflow-Lauf (Commit, Lauf-ID, Versuch) gehört,
//  - der zugehörige Bericht existiert und seine SHA-256-Prüfsumme der in den Metadaten notierten entspricht.
// Fehlgeschlagene Anwendungstests (Playwright-Exitcode ≠ 0) machen das Gate NICHT rot – sie werden vollständig
// von qa-summary.mjs ausgewertet; ein fehlender oder ungültiger Exitcode dagegen schon.
// Aufruf: NEEDS_JSON='${{ toJSON(needs) }}' EXPECTED_SHA=… EXPECTED_RUN_ID=… EXPECTED_RUN_ATTEMPT=… node tools/ci-gate.mjs <run-meta-*.json …>
// Exit: 0 grün · 1 rot · 2 Aufruf-/Umgebungsfehler
import fs from 'node:fs';
import path from 'node:path';
import { BINDING_PROJECTS, sha256 } from './manifest-lib.mjs';

const REQUIRED_JOBS = ['selftest', 'browser-tests'];
const out = []; const red = [];
const env = process.env;
const missingEnv = ['NEEDS_JSON', 'EXPECTED_SHA', 'EXPECTED_RUN_ID', 'EXPECTED_RUN_ATTEMPT'].filter((k) => !env[k]);
if (missingEnv.length) { console.log(`# CI-Gate: ⛔ Umgebung unvollständig: ${missingEnv.join(', ')}`); process.exit(2); }
let needs;
try { needs = JSON.parse(env.NEEDS_JSON); } catch (e) { console.log(`# CI-Gate: ⛔ NEEDS_JSON nicht lesbar: ${e.message}`); process.exit(2); }
if (!needs || typeof needs !== 'object') { console.log('# CI-Gate: ⛔ NEEDS_JSON ist kein Objekt'); process.exit(2); }

for (const j of REQUIRED_JOBS) {
  const r = needs[j]?.result;
  out.push(`| Job ${j} | ${r ?? 'fehlt'} |`);
  if (r !== 'success') red.push(`Erforderlicher Job "${j}" nicht erfolgreich abgeschlossen: ${r ?? 'fehlt'}`);
}

const metas = new Map();
for (const f of process.argv.slice(2)) {
  const m = path.basename(f).match(/^run-meta-([a-z0-9-]+)\.json$/);
  if (!m) { red.push(`Unzulässiger Metadatei-Name: ${f}`); continue; }
  if (!metas.has(m[1])) metas.set(m[1], []);
  metas.get(m[1]).push(f);
}
for (const p of metas.keys()) if (!BINDING_PROJECTS.includes(p)) red.push(`Laufmetadaten für unzulässiges Projekt "${p}"`);
for (const p of BINDING_PROJECTS) {
  const fs_ = metas.get(p) || [];
  if (fs_.length !== 1) { red.push(fs_.length ? `Mehrere Laufmetadateien für ${p}: ${fs_.join(', ')}` : `Laufmetadaten für ${p} fehlen (Browser-Job nicht oder nicht vollständig gelaufen)`); out.push(`| Browser ${p} | Metadaten ${fs_.length ? 'mehrfach' : 'fehlen'} |`); continue; }
  const f = fs_[0];
  let meta;
  try { meta = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { red.push(`Laufmetadaten ${p} nicht lesbar: ${e.message}`); out.push(`| Browser ${p} | Metadaten beschädigt |`); continue; }
  const errs = [];
  if (meta.schema !== 'cc.run-meta/1') errs.push('schema ungültig');
  if (meta.project !== p) errs.push(`project=${meta.project}`);
  if (meta.sha !== env.EXPECTED_SHA) errs.push(`Commit ${meta.sha} ≠ ${env.EXPECTED_SHA} (Bericht aus anderem Stand)`);
  if (String(meta.runId) !== String(env.EXPECTED_RUN_ID)) errs.push(`Lauf-ID ${meta.runId} ≠ ${env.EXPECTED_RUN_ID} (Bericht aus anderem Lauf)`);
  if (String(meta.runAttempt) !== String(env.EXPECTED_RUN_ATTEMPT)) errs.push(`Versuch ${meta.runAttempt} ≠ ${env.EXPECTED_RUN_ATTEMPT}`);
  if (!Number.isInteger(meta.playwrightExitCode)) errs.push(`Playwright-Exitcode fehlt/ungültig (${JSON.stringify(meta.playwrightExitCode)}) – Testschritt nicht ordnungsgemäß gelaufen`);
  if (meta.reportFile !== `results-${p}.json`) errs.push(`reportFile=${meta.reportFile}`);
  const rp = path.join(path.dirname(f), String(meta.reportFile || ''));
  if (!fs.existsSync(rp)) errs.push(`Bericht ${meta.reportFile} fehlt neben den Metadaten`);
  else if (sha256(fs.readFileSync(rp)) !== meta.reportSha256) errs.push('Prüfsumme des Berichts weicht von den Metadaten ab (Bericht verändert oder vertauscht)');
  for (const e of errs) red.push(`Browser ${p}: ${e}`);
  out.push(`| Browser ${p} | ${errs.length ? 'ungültig' : `gültig (Playwright-Exitcode ${meta.playwrightExitCode}${meta.playwrightExitCode ? ' – Testfehler, Auswertung durch qa-summary' : ''})`} |`);
}
const text = [`# CI-Gate: ${red.length ? '❌ ROT' : '✅ GRÜN'}`, '', '| Prüfung | Ergebnis |', '|---|---|', ...out, '', ...red.map((r) => `- ${r}`)].join('\n');
console.log(text);
if (env.GITHUB_STEP_SUMMARY) fs.appendFileSync(env.GITHUB_STEP_SUMMARY, text + '\n');
process.exit(red.length ? 1 : 0);
