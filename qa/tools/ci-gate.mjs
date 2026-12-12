#!/usr/bin/env node
// CI-Gate (QS-WO003-006, nachgebessert QS-INT-004 gemäß D-047): Job-Abschluss, Prozessabschluss, Konsistenz von
// Playwright-Exitcode und Bericht sowie Zugehörigkeit der Berichte zu diesem Lauf.
// Grün nur, wenn
//  - die Jobs "selftest" und "browser-tests" (Matrix chromium/firefox/webkit) mit "success" abgeschlossen sind,
//  - für jedes verbindliche Projekt genau eine Laufmetadatei run-meta-<projekt>.json (Schema cc.run-meta/2) vorliegt,
//    die zu diesem Workflow-Lauf gehört (Commit, Lauf-ID, Versuch) und einen regulären Prozessabschluss belegt
//    (processCompleted true, kein Signal),
//  - der Playwright-Exitcode 0 oder 1 ist (Playwright: 0 = alle Tests erwartungsgemäß, 1 = Testfehler) und zum Bericht
//    passt: 0 ⇔ keine unerwarteten/flaky Tests und keine globalen Fehler; 1 ⇔ mindestens eines davon,
//  - der Bericht existiert, die notierte SHA-256 hat, vollständig validiert (report-lib) und nur Ergebnisse dieses
//    Projekts enthält, und sein Startzeitpunkt im Zeitfenster des Jobs liegt.
// Reguläre Anwendungstestfehler (Exit 1, konsistenter Bericht) machen das Gate NICHT rot; sie wertet qa-summary aus.
// Unerwartete Exitcodes (z. B. 2, 130, 137), Abbrüche und Widersprüche sind Ausführungs-/Infrastrukturfehler → rot.
// Vertrauensgrenze: Die SHA-256 verknüpft Bericht und Metadaten innerhalb desselben Artefakts. Sie ist keine unabhängige
// kryptografische Herkunftsbestätigung – wer den Workflow oder den Job manipulieren kann, kann beides erzeugen.
// Aufruf: NEEDS_JSON='${{ toJSON(needs) }}' EXPECTED_SHA=… EXPECTED_RUN_ID=… EXPECTED_RUN_ATTEMPT=… node tools/ci-gate.mjs <run-meta-*.json …>
// Exit: 0 grün · 1 rot · 2 Aufruf-/Umgebungsfehler oder interner Fehler (nie grün)
import fs from 'node:fs';
import path from 'node:path';
import { BINDING_PROJECTS, sha256 } from './manifest-lib.mjs';
import { validateReport, reportFigures } from './report-lib.mjs';

const fatal = (msg) => {
  const t = `# CI-Gate: ⛔ ${msg}`;
  try { console.log(t); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, t + '\n'); } catch { /* optional */ }
  process.exit(2);
};
process.on('uncaughtException', (e) => fatal(`Interner Fehler (kontrolliert abgebrochen): ${String(e?.message ?? e).split('\n')[0]}`));

const REQUIRED_JOBS = ['selftest', 'browser-tests'];
const CLOCK_TOLERANCE_MS = 60_000;
const out = []; const red = [];
const env = process.env;
const missingEnv = ['NEEDS_JSON', 'EXPECTED_SHA', 'EXPECTED_RUN_ID', 'EXPECTED_RUN_ATTEMPT'].filter((k) => !env[k]);
if (missingEnv.length) fatal(`Umgebung unvollständig: ${missingEnv.join(', ')}`);
let needs;
try { needs = JSON.parse(env.NEEDS_JSON); } catch (e) { fatal(`NEEDS_JSON nicht lesbar: ${e.message}`); }
if (!needs || typeof needs !== 'object' || Array.isArray(needs)) fatal('NEEDS_JSON ist kein Objekt');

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
const isDate = (s) => typeof s === 'string' && !Number.isNaN(Date.parse(s));

for (const p of BINDING_PROJECTS) {
  const list = metas.get(p) || [];
  if (list.length !== 1) { red.push(list.length ? `Mehrere Laufmetadateien für ${p}: ${list.join(', ')}` : `Laufmetadaten für ${p} fehlen (Browser-Job nicht oder nicht vollständig gelaufen)`); out.push(`| Browser ${p} | Metadaten ${list.length ? 'mehrfach' : 'fehlen'} |`); continue; }
  const f = list[0];
  let meta;
  try { meta = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { red.push(`Laufmetadaten ${p} nicht lesbar: ${e.message}`); out.push(`| Browser ${p} | Metadaten beschädigt |`); continue; }
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) { red.push(`Laufmetadaten ${p} sind kein Objekt`); out.push(`| Browser ${p} | Metadaten ungültig |`); continue; }
  const errs = []; let kind = '';
  if (meta.schema !== 'cc.run-meta/2') errs.push(`schema ${JSON.stringify(meta.schema)} ≠ cc.run-meta/2`);
  if (meta.project !== p) errs.push(`project=${JSON.stringify(meta.project)}`);
  if (meta.sha !== env.EXPECTED_SHA) errs.push(`Commit ${meta.sha} ≠ ${env.EXPECTED_SHA} (Bericht aus anderem Stand)`);
  if (String(meta.runId) !== String(env.EXPECTED_RUN_ID)) errs.push(`Lauf-ID ${meta.runId} ≠ ${env.EXPECTED_RUN_ID} (Bericht aus anderem Lauf)`);
  if (String(meta.runAttempt) !== String(env.EXPECTED_RUN_ATTEMPT)) errs.push(`Versuch ${meta.runAttempt} ≠ ${env.EXPECTED_RUN_ATTEMPT}`);
  // Prozessabschluss
  if (meta.processCompleted !== true) errs.push('Prozessabschluss nicht belegt (processCompleted ≠ true)');
  if (meta.processSignal !== null) errs.push(`Prozess durch Signal ${JSON.stringify(meta.processSignal)} beendet (Abbruch)`);
  const code = meta.playwrightExitCode;
  if (!Number.isInteger(code)) errs.push(`Playwright-Exitcode fehlt/ungültig (${JSON.stringify(code)}) – Testschritt nicht ordnungsgemäß gelaufen`);
  else if (code >= 128) errs.push(`Playwright-Exitcode ${code}: Prozessabbruch durch Signal ${code - 128} (Ausführungs-/Infrastrukturfehler)`);
  else if (code !== 0 && code !== 1) errs.push(`Unerwarteter Playwright-Exitcode ${code} (Ausführungs-/Konfigurationsfehler, kein regulärer Testfehler)`);
  // Zeitfenster
  if (!isDate(meta.jobStartedAt) || !isDate(meta.metaWrittenAt)) errs.push('jobStartedAt/metaWrittenAt fehlen oder sind keine Zeitstempel');
  else if (Date.parse(meta.jobStartedAt) > Date.parse(meta.metaWrittenAt)) errs.push('jobStartedAt liegt nach metaWrittenAt (widersprüchlich)');
  // Bericht
  if (meta.reportFile !== `results-${p}.json`) errs.push(`reportFile=${JSON.stringify(meta.reportFile)}`);
  const rp = path.join(path.dirname(f), String(meta.reportFile || ''));
  if (!fs.existsSync(rp)) errs.push(`Bericht ${meta.reportFile} fehlt neben den Metadaten`);
  else {
    const raw = fs.readFileSync(rp);
    if (sha256(raw) !== meta.reportSha256) errs.push('Prüfsumme des Berichts weicht von den Metadaten ab (Bericht verändert oder vertauscht)');
    let rep = null;
    try { rep = JSON.parse(raw); } catch (e) { errs.push(`Bericht beschädigt: ${e.message}`); }
    if (rep) {
      const v = validateReport(rep, `results-${p}.json`);
      if (v.errors.length) errs.push(`Bericht ungültig (${v.errors.length} Befunde, z. B. ${v.errors[0]})`);
      else {
        if (v.tests.some((t) => t.project !== p)) errs.push('Bericht enthält Ergebnisse anderer Projekte');
        const fig = reportFigures(rep);
        const failing = fig.unexpected > 0 || fig.flaky > 0 || fig.globalErrors > 0;
        if (code === 0 && failing) errs.push(`Widerspruch: Exitcode 0, aber Bericht mit ${fig.unexpected} unerwarteten, ${fig.flaky} flaky Tests, ${fig.globalErrors} globalen Fehlern`);
        if (code === 1 && !failing) errs.push('Widerspruch: Exitcode 1, aber Bericht ohne unerwartete Tests und ohne globale Fehler');
        if (isDate(meta.jobStartedAt) && isDate(meta.metaWrittenAt)) {
          const st = Date.parse(fig.startTime);
          if (st < Date.parse(meta.jobStartedAt) - CLOCK_TOLERANCE_MS || st > Date.parse(meta.metaWrittenAt) + CLOCK_TOLERANCE_MS) errs.push(`Bericht-Startzeit ${fig.startTime} außerhalb des Job-Zeitfensters (Bericht aus anderem Lauf?)`);
        }
        if (!errs.length) kind = code === 0 ? 'alle Tests erwartungsgemäß' : `regulärer Testfehler (${fig.unexpected} unerwartet) – Auswertung durch qa-summary`;
      }
    }
  }
  for (const e of errs) red.push(`Browser ${p}: ${e}`);
  out.push(`| Browser ${p} | ${errs.length ? 'ungültig (Ausführungs-/Nachweisfehler)' : `gültig, Exitcode ${code}: ${kind}`} |`);
}
const text = [`# CI-Gate: ${red.length ? '❌ ROT' : '✅ GRÜN'}`, '', '| Prüfung | Ergebnis |', '|---|---|', ...out, '', ...red.map((r) => `- ${r}`)].join('\n');
console.log(text);
try { if (env.GITHUB_STEP_SUMMARY) fs.appendFileSync(env.GITHUB_STEP_SUMMARY, text + '\n'); } catch { /* optional */ }
process.exit(red.length ? 1 : 0);
