#!/usr/bin/env node
// WO-003 – Auswertung der Playwright-JSON-Berichte und verbindlicher Gesamtstatus (überarbeitet, Nachprüfung D-031).
//
// Aufruf:
//   node tools/qa-summary.mjs <reports/results-chromium.json> <…firefox.json> <…webkit.json>    verbindlicher Freigabelauf
//   node tools/qa-summary.mjs --partial=chromium reports/results-chromium.json                 lokale Teilprüfung
//   node tools/qa-summary.mjs --stability-repeat-each=<N> <…chromium.json> <…firefox.json> <…webkit.json>
//                                                         Stabilitätslauf (QS-04, K-01): ausdrücklich aktiviert, N > 1
//                                                         als positive Ganzzahl vorgegeben (nie aus dem Bericht)
//
// Exit-Codes: 0 = Freigabelauf BESTANDEN · 1 = NICHT BESTANDEN · 2 = Aufruf-/Konfigurationsfehler
//             3 = Teilprüfung ohne Befund (ausdrücklich KEIN Freigabelauf; Exit ≠ 0, damit kein Gate sie als grün wertet)
//             4 = Stabilitätslauf ohne Befund (ausdrücklich KEIN regulärer Pflichtlauf und KEIN Freigabelauf)
//
// Regeln (Auszug):
//  - Verbindliche Browsermatrix fest im Code: chromium, firefox, webkit. Die frühere Umgebungsvariable
//    QA_REQUIRED_PROJECTS wird abgelehnt (Exit 2), damit sie die Matrix nicht still verkürzen kann.
//  - Jede Berichtsdatei muss existieren, gültiges Playwright-JSON sein, results-<projekt>.json heißen und nur
//    Ergebnisse dieses Projekts enthalten; je gefordertem Projekt genau eine Datei; Zählstatistik muss stimmen.
//  - Ergebnisse werden nie überschrieben: doppelte Schlüssel (Projekt + Titel) → Fehler, abweichende Status → „widersprüchlich“.
//  - F/B/R/L sind Pflicht; nur „passed“ erfüllt. Nicht ausgeführt, übersprungen, Zeitüberschreitung, flaky,
//    test.fail(), nicht registrierte Tests, unbekannte Projekte → NICHT BESTANDEN. I beeinflusst den Status nie.
//  - QS-04 (D-054/D-055): Berichtsbefunde nach Ebenen [Format] / [Projektregel] / [Ausführung] (report-lib.mjs).
//    Geplante Wiederholungen eines Testfalls werden zu EINER Pflichtprüfung gebündelt (RE-06): bestanden nur, wenn
//    alle erwarteten Wiederholungen bestanden; gemischte, übersprungene (K-03), fehlende, zusätzliche oder doppelte
//    Ausführungen → nicht bestanden. Regulärer Pflichtlauf erwartet repeatEach = 1. Flaky → nicht bestanden (K-02).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BINDING_PROJECTS, MANDATORY, CATEGORIES as CAT, catOf, validateManifest } from './manifest-lib.mjs';
import { validateReport, groupStatus, LEVELS, REGULAR_REPEAT_EACH } from './report-lib.mjs';

// Kontrollierte Fehlerbehandlung (QS-INT-003): Jeder unerwartete Fehler endet mit Meldung und Exit 2, nie mit Exit 0
// und nie mit einem unkommentierten Stacktrace.
const controlledAbort = (e) => {
  const msg = `# QA-Gesamtstatus: ⛔ INTERNER FEHLER DER AUSWERTUNG (nicht bestanden)\n\n- Kontrolliert abgebrochen: ${String(e?.message ?? e).split('\n')[0]}`;
  try { console.log(msg); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, msg + '\n'); } catch { /* Ausgabe nicht möglich */ }
  process.exit(2);
};
process.on('uncaughtException', controlledAbort);
process.on('unhandledRejection', controlledAbort);
const txt = (v) => (typeof v === 'string' ? v : v === undefined || v === null ? '' : String(v));

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MANIFEST_PATH = path.join(HERE, '..', 'qa-manifest.json'); // fest, nicht per Umgebung änderbar
const OUT_DIR = path.join(path.dirname(MANIFEST_PATH), 'reports');

const configErrors = [];
const problems = [];   // führen zu NICHT BESTANDEN
const warnings = [];   // ohne Einfluss

// ---- Aufruf und Matrix --------------------------------------------------------------------------------------------
if (process.env.QA_REQUIRED_PROJECTS !== undefined) {
  configErrors.push('QA_REQUIRED_PROJECTS wird nicht mehr unterstützt (verkürzte Matrix könnte falsch-grün werden). Für lokale Teilprüfungen --partial=<projekte> verwenden.');
}
let partial = null;
let stability = null; // erwarteter repeatEach-Wert eines ausdrücklich aktivierten Stabilitätslaufs (K-01)
const STAB = '--stability-repeat-each=';
const files = [];
for (const a of process.argv.slice(2)) {
  if (a.startsWith(STAB)) {
    if (stability !== null) configErrors.push(`${STAB.slice(0, -1)} mehrfach angegeben`);
    const v = a.slice(STAB.length);
    if (!/^[0-9]+$/.test(v) || Number(v) < 2 || !Number.isSafeInteger(Number(v))) { configErrors.push(`${STAB.slice(0, -1)}: "${v}" ist keine positive Ganzzahl größer als 1 (Stabilitätslauf erfordert einen vorgegebenen Wert > 1)`); stability = -1; }
    else stability = Number(v);
  } else if (a.startsWith('--partial=')) {
    if (partial) configErrors.push('--partial mehrfach angegeben');
    partial = a.slice('--partial='.length).split(',').map((s) => s.trim());
  } else if (a.startsWith('--')) configErrors.push(`Unbekannte Option ${a}`);
  else files.push(a);
}
if (partial) {
  if (partial.length === 0 || partial.some((p) => !p)) configErrors.push('--partial: leere Projektangabe');
  const bad = partial.filter((p) => p && !BINDING_PROJECTS.includes(p));
  if (bad.length) configErrors.push(`--partial: unbekannte Projekte ${bad.join(', ')}`);
  if (new Set(partial).size !== partial.length) configErrors.push('--partial: doppelte Projekte');
  if (partial.length && !bad.length && partial.length === BINDING_PROJECTS.length) warnings.push('--partial mit allen drei Projekten: wird dennoch nur als Teilprüfung gewertet. Für den Freigabelauf --partial weglassen.');
}
const required = partial && !configErrors.length ? [...partial] : [...BINDING_PROJECTS];
const expectedRepeatEach = stability && stability > 1 ? stability : REGULAR_REPEAT_EACH;
if (files.length === 0) configErrors.push('Keine Berichtsdatei angegeben');

// ---- Manifest ------------------------------------------------------------------------------------------------------
let manifest = null;
try { manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')); }
catch (e) { configErrors.push(`Manifest nicht lesbar: ${e.message}`); }
if (manifest) for (const e of validateManifest(manifest)) configErrors.push(`Manifest: ${e}`);

if (configErrors.length) {
  const out = ['# QA-Gesamtstatus: ⛔ AUFRUF- ODER KONFIGURATIONSFEHLER (nicht bestanden)', '', ...configErrors.map((e) => `- ${e}`)].join('\n');
  console.log(out);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n');
  process.exit(2);
}

// ---- Berichte einlesen ---------------------------------------------------------------------------------------------
const results = new Map(); // key → [Ergebnis, …] (niemals überschreiben)
const filesPerProject = new Map();
const unknownProjects = new Set();
const FILE_RE = /(?:^|\/)results-([a-z0-9-]+)\.json$/;

function statusOf(t) {
  const rs = t.results || [];
  const last = rs[rs.length - 1];
  if (t.expectedStatus === 'failed' || t.expectedStatus === 'timedOut' || t.expectedStatus === 'interrupted') return { status: 'test.fail()-Markierung', last };
  if (!last) return { status: 'nicht ausgeführt', last };
  if (t.status === 'flaky' || rs.length > 1) return { status: 'flaky', last };
  if (t.status === 'skipped') return { status: 'skipped', last };
  return { status: last.status, last };
}

for (const f of files) {
  const label = path.basename(f);
  let j;
  try {
    if (!fs.existsSync(f)) { problems.push(`Berichtsdatei fehlt: ${f}`); continue; }
    j = JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch (e) { problems.push(`Berichtsdatei beschädigt (kein gültiges JSON): ${label} – ${e.message}`); continue; }
  const fm = f.replace(/\\/g, '/').match(FILE_RE);
  if (!fm) { problems.push(`Unzulässiger Dateiname (erwartet results-<projekt>.json): ${label}`); continue; }
  const fileProject = fm[1];
  // Vollständige Struktur- und Semantikprüfung (report-lib.mjs); fehlerhafte Berichte werden abgelehnt.
  const v = validateReport(j, label, { expectedRepeatEach });
  // K-02: flaky gesondert kennzeichnen (gilt als nicht bestanden; Retries zählen nicht als geplante Wiederholungen)
  for (const f of v.flaky) problems.push(`Flaky (nicht bestanden, K-02): "${f.title}" [${f.project}] – ${f.results} Ergebnisse durch Wiederholungsversuche in ${label}`);
  if (v.errors.length) {
    const byLevel = Object.values(LEVELS).map((l) => `${l} ${v.issues.filter((i) => i.level === l).length}`).join(' · ');
    problems.push(`Bericht abgelehnt (${v.errors.length} Strukturfehler; ${byLevel}): ${label}`);
    for (const e of v.errors.slice(0, 20)) problems.push(`  ${e}`);
    if (v.errors.length > 20) problems.push(`  … ${v.errors.length - 20} weitere`);
    continue;
  }
  if (!filesPerProject.has(fileProject)) filesPerProject.set(fileProject, []);
  filesPerProject.get(fileProject).push(label);
  for (const e of j.errors || []) problems.push(`Globaler Fehler im Bericht ${label}: ${txt(e?.message || e?.stack).replace(/\u001b\[[0-9;]*m/g, '').split('\n')[0]}`);
  for (const g of v.groups) {
    const { project, title } = g;
    if (project !== fileProject) problems.push(`Zusammenführungsfehler: ${label} enthält Ergebnis für Projekt "${project}" ("${title}")`);
    if (!BINDING_PROJECTS.includes(project)) unknownProjects.add(project);
    const { status, run } = groupStatus(g, statusOf, expectedRepeatEach);
    const t = g.runs.find((r) => r.index === run.index)?.test || g.runs[0].test;
    const last = run.last;
    const key = `${project}\u241f${title}`;
    const entry = { project, title, status, file: label,
      error: txt(last?.error?.message || last?.errors?.[0]?.message).replace(/\u001b\[[0-9;]*m/g, '').split('\n')[0],
      info: [...new Set((t.annotations || []).concat(last?.annotations || []).filter((a) => a.type === 'info').map((a) => a.description))] };
    if (!results.has(key)) results.set(key, []);
    results.get(key).push(entry);
  }
}
for (const p of unknownProjects) problems.push(`Ergebnisse für nicht zulässiges Browserprojekt "${p}"`);
for (const [p, fs_] of filesPerProject) {
  if (fs_.length > 1) problems.push(`Mehrere Berichtsdateien für Projekt "${p}": ${fs_.join(', ')}`);
  if (!required.includes(p) && BINDING_PROJECTS.includes(p)) problems.push(`Bericht für nicht angefordertes Projekt "${p}" übergeben (Teilprüfung ${required.join(', ')})`);
}
for (const p of required) if (!filesPerProject.has(p)) problems.push(`Kein Bericht für gefordertes Browserprojekt "${p}" – alle Pflichtprüfungen dort gelten als nicht ausgeführt.`);

// Doppelte / widersprüchliche Ergebnisse
const resolved = new Map();
for (const [key, list] of results) {
  if (list.length > 1) {
    const statuses = [...new Set(list.map((e) => e.status))];
    const where = list.map((e) => `${e.file}:${e.status}`).join(', ');
    problems.push(statuses.length > 1
      ? `Widersprüchliche Ergebnisse für "${list[0].title}" [${list[0].project}]: ${where}`
      : `Doppeltes Ergebnis für "${list[0].title}" [${list[0].project}]: ${where}`);
    resolved.set(key, { ...list[0], status: statuses.length > 1 ? 'widersprüchlich' : 'doppelt' });
  } else resolved.set(key, list[0]);
}

// ---- Bewertung gegen das Manifest ----------------------------------------------------------------------------------
const rows = [];
const known = new Set(manifest.tests.map((t) => t.title));
for (const entry of manifest.tests) {
  const projects = entry.projects === 'chromium-only' ? ['chromium'] : BINDING_PROJECTS;
  const cat = catOf(entry.title);
  for (const p of projects) {
    if (!required.includes(p)) continue;
    const r = resolved.get(`${p}␟${entry.title}`);
    const status = r ? r.status : 'nicht ausgeführt';
    const mandatory = MANDATORY.has(cat);
    let verdict;
    if (status === 'passed') verdict = cat === 'B' ? 'BESTANDEN – Fehler nicht mehr reproduzierbar' : 'BESTANDEN';
    else if (!mandatory) verdict = `INFO – ${status}`;
    else if (cat === 'B' && status === 'failed') verdict = 'ROT – Fehler reproduziert';
    else if (cat === 'R' && status === 'failed') verdict = 'ROT – Anforderung nicht erfüllt';
    else verdict = `ROT – ${status}`;
    if (mandatory && status !== 'passed') problems.push(null); // Zähler; Details in Tabelle
    if (!mandatory && !['passed', 'skipped', 'nicht ausgeführt'].includes(status)) warnings.push(`Info-Prüfung ${entry.title} [${p}] ${status}`);
    rows.push({ cat, project: p, title: entry.title, status, verdict, error: r?.error || '', info: r?.info || [] });
  }
}
for (const list of results.values()) for (const r of list) {
  if (!known.has(r.title)) problems.push(`Nicht im Manifest registriert: "${r.title}" [${r.project}]`);
}
const failed = problems.length > 0;
const realProblems = [...new Set(problems.filter(Boolean))];

// ---- Ausgabe -------------------------------------------------------------------------------------------------------
let headline, code;
if (partial) { headline = failed ? '❌ TEILPRÜFUNG NICHT BESTANDEN' : '⚠️ TEILPRÜFUNG OHNE BEFUND – KEIN FREIGABELAUF'; code = failed ? 1 : 3; }
else if (stability) { headline = failed ? '❌ STABILITÄTSLAUF NICHT BESTANDEN' : '⚠️ STABILITÄTSLAUF OHNE BEFUND – KEIN REGULÄRER PFLICHTLAUF, KEIN FREIGABELAUF'; code = failed ? 1 : 4; }
else { headline = failed ? '❌ NICHT BESTANDEN' : '✅ BESTANDEN'; code = failed ? 1 : 0; }
const lines = [`# QA-Gesamtstatus: ${headline}`, ''];
lines.push(partial
  ? `Lauf: **Teilprüfung** (${required.join(', ')}) – zählt nicht als verbindlicher Freigabelauf (verbindlich: ${BINDING_PROJECTS.join(', ')}).`
  : stability
    ? `Lauf: **Stabilitätslauf** (${BINDING_PROJECTS.join(', ')}) – zählt nicht als regulärer Pflichtlauf und nicht als Freigabelauf.`
    : `Lauf: **verbindlicher Freigabelauf** (${BINDING_PROJECTS.join(', ')}).`);
if (stability) lines.push(`Stabilitätslauf: **ausdrücklich aktiviert**, erwartet repeatEach = ${stability} je Testfall (vorgegeben, nicht aus dem Bericht). Wiederholungen werden je Testfall zu einer Pflichtprüfung gebündelt; der Lauf ersetzt keinen regulären Pflichtlauf.`);
lines.push(`Berichtsdateien: ${files.map((f) => path.basename(f)).join(', ')}`, '');
lines.push('| Kategorie | bestanden | rot / nicht ausgeführt | davon nicht ausgeführt |', '|---|---|---|---|');
for (const c of ['F', 'B', 'R', 'L', 'I']) {
  const all = rows.filter((r) => r.cat === c);
  if (!all.length) continue;
  const ok = all.filter((r) => r.status === 'passed').length;
  const notRun = all.filter((r) => r.status === 'nicht ausgeführt').length;
  lines.push(`| ${c} – ${CAT[c]}${MANDATORY.has(c) ? ' (Pflicht)' : ''} | ${ok} | ${all.length - ok} | ${notRun} |`);
}
lines.push('');
if (realProblems.length) lines.push('## Befunde der Auswertung (führen zu „nicht bestanden“)', ...realProblems.map((p) => `- ${p}`), '');
if (warnings.length) lines.push('## Hinweise (ohne Einfluss)', ...warnings.map((p) => `- ${p}`), '');
const red = rows.filter((r) => MANDATORY.has(r.cat) && r.status !== 'passed');
if (red.length) {
  lines.push('## Rote Pflichtprüfungen', '| Kat. | Browser | Prüfung | Ergebnis | Meldung |', '|---|---|---|---|---|');
  for (const r of red) lines.push(`| ${r.cat} | ${r.project} | ${r.title} | ${r.verdict} | ${r.error.replace(/\|/g, '\\|').slice(0, 160)} |`);
  lines.push('');
}
const info = rows.filter((r) => r.cat === 'I' && r.status !== 'nicht ausgeführt');
if (info.length) {
  lines.push('## Informative Ergebnisse (ohne Einfluss auf den Status)', '| Browser | Prüfung | Status | Ergebnis |', '|---|---|---|---|');
  for (const r of info) lines.push(`| ${r.project} | ${r.title} | ${r.status} | ${(r.info.join(' / ') || r.error).replace(/\|/g, '\\|').slice(0, 300)} |`);
  lines.push('');
}
const out = lines.join('\n');
console.log(out);
try { fs.mkdirSync(OUT_DIR, { recursive: true }); fs.writeFileSync(path.join(OUT_DIR, partial ? 'summary-partial.md' : 'summary.md'), out); } catch { /* Ausgabe optional */ }
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n');
process.exit(code);
