#!/usr/bin/env node
// CI-Gate (QS-WO003-006, nachgebessert QS-INT-004 gemäß D-047, QS-NP-B03 gemäß D-048/D-049): Job-Abschluss, Prozessabschluss, Konsistenz von
// Playwright-Exitcode und Bericht sowie Zugehörigkeit der Berichte zu diesem Lauf.
// Grün nur, wenn
//  - die Jobs "selftest" und "browser-tests" (Matrix chromium/firefox/webkit) mit "success" abgeschlossen sind,
//  - für jedes verbindliche Projekt genau eine Laufmetadatei run-meta-<projekt>.json (Schema cc.run-meta/2) vorliegt,
//    die zu diesem Workflow-Lauf gehört (Commit, Lauf-ID, Versuch) und einen regulären Prozessabschluss belegt
//    (processCompleted true, kein Signal),
//  - der Playwright-Exitcode 0 oder 1 ist (Playwright: 0 = alle Tests erwartungsgemäß, 1 = Testfehler) und zum Bericht
//    passt: 0 ⇔ keine unerwarteten/flaky Tests und keine globalen Fehler; 1 ⇔ mindestens eines davon,
//  - der Bericht existiert, die notierte SHA-256 hat, vollständig validiert (report-lib) und nur Ergebnisse dieses
//    Projekts enthält,
//  - QS-NP-B03: Berichtsbeginn und Berichtsende (stats.startTime + stats.duration) sowie Beginn und Ende jedes
//    Ergebnisses im durch die Metadaten belegten Zeitfenster [jobStartedAt, metaWrittenAt] liegen (feste Toleranz
//    TIME_TOLERANCE_MS, siehe unten); Zeitstempel als ISO 8601 mit Zeitzone, Dauer in Millisekunden (endlich, ≥ 0).
//  - QS-04 (D-054/D-055): der Bericht dieselben Ebenen [Format] / [Projektregel] / [Ausführung] erfüllt wie in
//    qa-summary (gemeinsame report-lib): regulärer Pflichtlauf erwartet repeatEach = 1; jede Ausführung identifizierbar;
//    keine fehlenden, zusätzlichen oder doppelten geplanten Wiederholungen (konsistent mit qa-summary, RE-AK-07).
// Reguläre Anwendungstestfehler (Exit 1, konsistenter Bericht) machen das Gate NICHT rot; sie wertet qa-summary aus.
// Unerwartete Exitcodes (z. B. 2, 130, 137), Abbrüche und Widersprüche sind Ausführungs-/Infrastrukturfehler → rot.
// Vertrauensgrenze: Die SHA-256 verknüpft Bericht und Metadaten innerhalb desselben Artefakts. Sie ist keine unabhängige
// kryptografische Herkunftsbestätigung – wer den Workflow oder den Job manipulieren kann, kann beides erzeugen.
// Aufruf: NEEDS_JSON='${{ toJSON(needs) }}' EXPECTED_SHA=… EXPECTED_RUN_ID=… EXPECTED_RUN_ATTEMPT=… node tools/ci-gate.mjs <run-meta-*.json …>
//         Stabilitätslauf (K-01, nur ausdrücklich): … node tools/ci-gate.mjs --stability-repeat-each=<N> <run-meta-*.json …>
// Exit: 0 grün · 1 rot · 2 Aufruf-/Umgebungsfehler oder interner Fehler (nie grün)
//       4 Stabilitätslauf ohne Befund (ausdrücklich kein regulärer Pflichtlauf; nie als grün zu werten)
import fs from 'node:fs';
import path from 'node:path';
import { BINDING_PROJECTS, sha256 } from './manifest-lib.mjs';
import { validateReport, reportFigures, REGULAR_REPEAT_EACH, LEVELS } from './report-lib.mjs';

const fatal = (msg) => {
  const t = `# CI-Gate: ⛔ ${msg}`;
  try { console.log(t); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, t + '\n'); } catch { /* optional */ }
  process.exit(2);
};
process.on('uncaughtException', (e) => fatal(`Interner Fehler (kontrolliert abgebrochen): ${String(e?.message ?? e).split('\n')[0]}`));

const REQUIRED_JOBS = ['selftest', 'browser-tests'];
/**
 * QS-NP-B03 (Klarstellung D-049): feste, vorab festgelegte Obergrenze der zeitlichen Toleranz in Millisekunden.
 * Begründung: Alle verglichenen Zeitstempel stammen aus demselben Job auf demselben Runner (eine Uhr, keine
 * Uhrenabweichung zwischen Rechnern); die Reihenfolge ist kausal festgelegt (Jobbeginn → Playwright-Start →
 * Playwright-Ende → Schreiben der Metadaten). Die Toleranz deckt nur Rundung und Auflösung (Millisekunden,
 * Gleitkomma-Dauer) sowie geringe Abweichungen zwischen monotoner und Wanduhr ab. Beobachtet (Lauf 49027169306):
 * Playwright-Ende → Metadaten ≈ 0,3 s, Jobbeginn → Playwright-Start ≈ 24–38 s, also ohne Toleranzbedarf; 2 s sind
 * damit eine großzügige, aber enge Obergrenze. Die Toleranz wird nie anhand des geprüften Berichts erweitert.
 */
export const TIME_TOLERANCE_MS = 2000;
const ISO_TS = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/;
const isTs = (s) => typeof s === 'string' && ISO_TS.test(s) && Number.isFinite(Date.parse(s));
const fmtS = (ms) => `${(ms / 1000).toFixed(3)} s`;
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

const STAB = '--stability-repeat-each=';
let stability = null;
const metaArgs = [];
for (const a of process.argv.slice(2)) {
  if (a.startsWith(STAB)) {
    const v = a.slice(STAB.length);
    if (stability !== null) fatal(`${STAB.slice(0, -1)} mehrfach angegeben`);
    if (!/^[0-9]+$/.test(v) || Number(v) < 2 || !Number.isSafeInteger(Number(v))) fatal(`${STAB.slice(0, -1)}: "${v}" ist keine positive Ganzzahl größer als 1`);
    stability = Number(v);
  } else if (a.startsWith('--')) fatal(`Unbekannte Option ${a}`);
  else metaArgs.push(a);
}
const expectedRepeatEach = stability ?? REGULAR_REPEAT_EACH;
if (stability) out.push(`| Lauf | Stabilitätslauf, erwartet repeatEach = ${stability} (ausdrücklich aktiviert; kein regulärer Pflichtlauf) |`);

const metas = new Map();
for (const f of metaArgs) {
  const m = path.basename(f).match(/^run-meta-([a-z0-9-]+)\.json$/);
  if (!m) { red.push(`Unzulässiger Metadatei-Name: ${f}`); continue; }
  if (!metas.has(m[1])) metas.set(m[1], []);
  metas.get(m[1]).push(f);
}
for (const p of metas.keys()) if (!BINDING_PROJECTS.includes(p)) red.push(`Laufmetadaten für unzulässiges Projekt "${p}"`);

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
  if (!isTs(meta.jobStartedAt) || !isTs(meta.metaWrittenAt)) errs.push('jobStartedAt/metaWrittenAt fehlen oder sind keine Zeitstempel (ISO 8601 mit Zeitzone)');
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
      const v = validateReport(rep, `results-${p}.json`, { expectedRepeatEach });
      if (v.errors.length) {
        const byLevel = Object.values(LEVELS).map((l) => `${l} ${v.issues.filter((i) => i.level === l).length}`).join(' · ');
        errs.push(`Bericht ungültig (${v.errors.length} Befunde; ${byLevel}; z. B. ${v.errors[0]})`);
        for (const e of v.issues.filter((i) => i.level === LEVELS.EXECUTION).slice(0, 5)) errs.push(`Ausführungsbefund: ${e.message}`);
        for (const f of v.flaky.slice(0, 5)) errs.push(`Flaky (nicht bestanden, K-02): "${f.title}" [${f.project}]`);
      }
      else {
        if (v.tests.some((t) => t.project !== p)) errs.push('Bericht enthält Ergebnisse anderer Projekte');
        // QS-04 (RE-AK-07): verschiedene Testfälle mit identischem Titel sind für die Zuordnung zum Manifest mehrdeutig;
        // qa-summary meldet sie als doppeltes Ergebnis – das Gate wertet sie ebenso als ungültig (keine Wiederholungen).
        const seen = new Map();
        for (const g of v.groups) { const k = `${g.project}\u241f${g.title}`; seen.set(k, (seen.get(k) || 0) + 1); }
        for (const [k, c] of seen) if (c > 1) errs.push(`Doppeltes Ergebnis: ${c} verschiedene Testfälle mit dem Titel "${k.split('\u241f')[1]}" (keine geplanten Wiederholungen; Zuordnung mehrdeutig)`);
        const fig = reportFigures(rep);
        const failing = fig.unexpected > 0 || fig.flaky > 0 || fig.globalErrors > 0;
        if (code === 0 && failing) errs.push(`Widerspruch: Exitcode 0, aber Bericht mit ${fig.unexpected} unerwarteten, ${fig.flaky} flaky Tests, ${fig.globalErrors} globalen Fehlern`);
        if (code === 1 && !failing) errs.push('Widerspruch: Exitcode 1, aber Bericht ohne unerwartete Tests und ohne globale Fehler');
        let timing = '';
        if (isTs(meta.jobStartedAt) && isTs(meta.metaWrittenAt)) {
          const t0 = Date.parse(meta.jobStartedAt); const t1 = Date.parse(meta.metaWrittenAt); const T = TIME_TOLERANCE_MS;
          if (!isTs(fig.startTime)) errs.push(`Bericht-Startzeit ${JSON.stringify(fig.startTime)} ist kein Zeitstempel mit Zeitzone`);
          else if (typeof fig.duration !== 'number' || !Number.isFinite(fig.duration) || fig.duration < 0) errs.push(`Berichtsdauer ${JSON.stringify(fig.duration)} ist keine endliche nichtnegative Zahl (Millisekunden)`);
          else {
            const rs = Date.parse(fig.startTime); const re = rs + fig.duration;
            if (rs < t0 - T) errs.push(`Berichtsbeginn ${fig.startTime} liegt ${fmtS(t0 - rs)} vor dem Jobbeginn ${meta.jobStartedAt} (Toleranz ${fmtS(T)}; Bericht aus anderem Lauf?)`);
            if (rs > t1 + T) errs.push(`Berichtsbeginn ${fig.startTime} liegt nach dem Schreiben der Metadaten ${meta.metaWrittenAt} (widersprüchlich)`);
            if (re > t1 + T) errs.push(`Berichtsende (Beginn + Dauer ${fig.duration} ms = ${new Date(re).toISOString()}) liegt ${fmtS(re - t1)} nach dem Schreiben der Metadaten ${meta.metaWrittenAt} (Toleranz ${fmtS(T)}; Start-/Endzeitwiderspruch)`);
            let bad = 0; let firstBad = '';
            for (const r of fig.results) {
              const ok = isTs(r.startTime) && Number.isFinite(r.duration) && r.duration >= 0;
              const s0 = ok ? Date.parse(r.startTime) : NaN; const e0 = s0 + r.duration;
              const why = !ok ? 'Zeitangaben ungültig' : s0 < Math.max(t0, rs) - T ? 'beginnt vor Job-/Berichtsbeginn' : e0 > Math.min(t1, re) + T ? 'endet nach Berichtsende bzw. Metadaten' : '';
              if (why) { bad++; if (!firstBad) firstBad = `"${r.title}" (${why})`; }
            }
            if (bad) errs.push(`${bad} Ergebnis(se) außerhalb des Zeitfensters von Bericht und Job, z. B. ${firstBad} (Toleranz ${fmtS(T)})`);
            timing = ` · Zeitfenster: Beginn ${fmtS(rs - t0)} nach Jobbeginn, Ende ${fmtS(t1 - re)} vor Metadaten`;
          }
        }
        if (!errs.length) kind = (code === 0 ? 'alle Tests erwartungsgemäß' : `regulärer Testfehler (${fig.unexpected} unerwartet) – Auswertung durch qa-summary`) + timing;
      }
    }
  }
  for (const e of errs) red.push(`Browser ${p}: ${e}`);
  out.push(`| Browser ${p} | ${errs.length ? 'ungültig (Ausführungs-/Nachweisfehler)' : `gültig, Exitcode ${code}: ${kind}`} |`);
}
const head = red.length ? '❌ ROT' : stability ? '⚠️ STABILITÄTSLAUF GÜLTIG – KEIN REGULÄRER PFLICHTLAUF' : '✅ GRÜN';
const text = [`# CI-Gate: ${head}`, '', '| Prüfung | Ergebnis |', '|---|---|', ...out, '', ...red.map((r) => `- ${r}`)].join('\n');
console.log(text);
try { if (env.GITHUB_STEP_SUMMARY) fs.appendFileSync(env.GITHUB_STEP_SUMMARY, text + '\n'); } catch { /* optional */ }
process.exit(red.length ? 1 : stability ? 4 : 0);
