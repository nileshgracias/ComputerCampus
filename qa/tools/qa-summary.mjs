#!/usr/bin/env node
// WO-003 – Auswertung der Playwright-JSON-Berichte und verbindlicher Gesamtstatus.
// Regeln:
//  - Kategorien nach ID-Präfix: F = Funktionsprüfung, B = reproduzierter bekannter Anwendungsfehler,
//    R = nicht erfüllte Anforderung, L = Repository-Prüfung (Lizenz/Secrets/Testdaten), I = informativ.
//  - F, B, R, L sind Pflichtprüfungen. Nur "passed" zählt als erfüllt. failed/timedOut/interrupted/skipped
//    sowie im Manifest erwartete, aber nicht ausgeführte Prüfungen → Gesamtstatus NICHT BESTANDEN (Exit 1).
//  - B-Prüfungen prüfen das korrekte Sollverhalten. Solange der Fehler besteht, sind sie rot ("reproduziert").
//  - I-Prüfungen beeinflussen den Status nie; Fehler darin werden als Warnung gemeldet.
//  - Tests, die nicht im Manifest stehen, führen zum Fehlschlag (Manifest muss im Review aktualisiert werden).
// Aufruf: node tools/qa-summary.mjs reports/results-*.json   (Umgebungsvariable QA_REQUIRED_PROJECTS optional)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(HERE, '..', 'qa-manifest.json'), 'utf8'));
const required = (process.env.QA_REQUIRED_PROJECTS || manifest.requiredProjects.join(',')).split(',').map((s) => s.trim()).filter(Boolean);
const files = process.argv.slice(2).filter((f) => fs.existsSync(f));

const CAT = { F: 'Funktionsprüfung', B: 'Bekannter Anwendungsfehler', R: 'Nicht erfüllte Anforderung', L: 'Repository-Prüfung', I: 'Informativ' };
const MANDATORY = new Set(['F', 'B', 'R', 'L']);
const catOf = (title) => (title.match(/^([A-Z])-\d+/) || [])[1] || '?';

// Ergebnisse sammeln: key = project␟title
const results = new Map();
const annotations = new Map();
function walk(suite, file) {
  for (const s of suite.suites || []) walk(s, file);
  for (const spec of suite.specs || []) {
    for (const t of spec.tests || []) {
      const rs = t.results || [];
      const last = rs[rs.length - 1];
      let status = last ? last.status : 'notRun';
      if (rs.length > 1) status = 'flaky'; // retries sind 0; mehrere Ergebnisse gelten nicht als bestanden
      if (t.expectedStatus === 'skipped' && status === 'skipped') status = 'skipped';
      if (t.expectedStatus === 'failed') status = 'expectedFailMarker'; // test.fail() ist verboten
      const key = `${t.projectName}␟${spec.title}`;
      results.set(key, { project: t.projectName, title: spec.title, status, error: (last?.error?.message || '').replace(/\u001b\[[0-9;]*m/g, '').split('\n')[0] });
      const ann = (t.annotations || []).concat(last?.annotations || []).filter((a) => a.type === 'info').map((a) => a.description).filter((d, i, a) => a.indexOf(d) === i);
      if (ann.length) annotations.set(key, ann);
    }
  }
}
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const s of j.suites || []) walk(s, f);
  for (const e of j.errors || []) results.set(`__error__${f}`, { project: '-', title: `Ladefehler in ${path.basename(f)}`, status: 'failed', error: e.message?.split('\n')[0] });
}

const rows = [];
let fail = false;
const problems = [];
// 1) Manifest-Erwartungen prüfen
for (const entry of manifest.tests) {
  const projects = entry.projects === 'chromium-only' ? ['chromium'] : required;
  const cat = catOf(entry.title);
  for (const p of projects) {
    if (!required.includes(p)) continue;
    const r = results.get(`${p}␟${entry.title}`);
    const status = r ? r.status : 'nicht ausgeführt';
    const mandatory = MANDATORY.has(cat);
    let verdict;
    if (status === 'passed') verdict = cat === 'B' ? 'BESTANDEN – Fehler nicht mehr reproduzierbar' : 'BESTANDEN';
    else if (!mandatory) verdict = status === 'skipped' ? 'INFO – übersprungen' : `INFO – ${status}`;
    else if (cat === 'B' && status === 'failed') verdict = 'ROT – Fehler reproduziert';
    else if (cat === 'R' && status === 'failed') verdict = 'ROT – Anforderung nicht erfüllt';
    else verdict = `ROT – ${status}`;
    if (mandatory && status !== 'passed') { fail = true; }
    if (!mandatory && !['passed', 'skipped', 'nicht ausgeführt'].includes(status)) problems.push(`Warnung: Info-Prüfung ${entry.title} [${p}] ${status}`);
    rows.push({ cat, project: p, title: entry.title, status, verdict, error: r?.error || '', info: annotations.get(`${p}␟${entry.title}`) || [] });
  }
}
// 2) Nicht registrierte oder unerlaubte Ergebnisse
const known = new Set(manifest.tests.map((t) => t.title));
for (const r of results.values()) {
  if (r.title.startsWith('Ladefehler')) { fail = true; problems.push(`${r.title}: ${r.error}`); continue; }
  if (!known.has(r.title)) { fail = true; problems.push(`Nicht im Manifest registriert: "${r.title}" [${r.project}]`); }
  if (r.status === 'expectedFailMarker') { fail = true; problems.push(`Unzulässiges test.fail(): "${r.title}"`); }
}
const missingProjects = required.filter((p) => ![...results.values()].some((r) => r.project === p));
for (const p of missingProjects) problems.push(`Browserprojekt "${p}" wurde nicht ausgeführt – alle Pflichtprüfungen dort zählen als nicht ausgeführt.`);

// Ausgabe
const count = (pred) => rows.filter(pred).length;
const lines = [];
lines.push(`# QA-Gesamtstatus: ${fail ? '❌ NICHT BESTANDEN' : '✅ BESTANDEN'}`, '');
lines.push(`Geforderte Browserprojekte: ${required.join(', ')} · Berichtsdateien: ${files.map((f) => path.basename(f)).join(', ') || 'keine'}`, '');
lines.push('| Kategorie | bestanden | rot / nicht ausgeführt | davon nicht ausgeführt |', '|---|---|---|---|');
for (const c of ['F', 'B', 'R', 'L', 'I']) {
  const all = rows.filter((r) => r.cat === c);
  if (!all.length) continue;
  const ok = all.filter((r) => r.status === 'passed').length;
  const notRun = all.filter((r) => r.status === 'nicht ausgeführt').length;
  lines.push(`| ${c} – ${CAT[c]}${MANDATORY.has(c) ? ' (Pflicht)' : ''} | ${ok} | ${all.length - ok} | ${notRun} |`);
}
lines.push('');
if (problems.length) { lines.push('## Hinweise', ...problems.map((p) => `- ${p}`), ''); }
const red = rows.filter((r) => MANDATORY.has(r.cat) && r.status !== 'passed');
if (red.length) {
  lines.push('## Rote Pflichtprüfungen', '| Kat. | Browser | Prüfung | Ergebnis | Meldung |', '|---|---|---|---|---|');
  for (const r of red) lines.push(`| ${r.cat} | ${r.project} | ${r.title} | ${r.verdict} | ${r.error.replace(/\|/g, '\\|').slice(0, 160)} |`);
  lines.push('');
}
const info = rows.filter((r) => r.cat === 'I');
if (info.length) {
  lines.push('## Informative Ergebnisse (ohne Einfluss auf den Status)', '| Browser | Prüfung | Status | Ergebnis |', '|---|---|---|---|');
  for (const r of info) lines.push(`| ${r.project} | ${r.title} | ${r.status} | ${(r.info.join(' / ') || r.error).replace(/\|/g, '\\|').slice(0, 300)} |`);
  lines.push('');
}
const out = lines.join('\n');
console.log(out);
fs.mkdirSync(path.join(HERE, '..', 'reports'), { recursive: true });
fs.writeFileSync(path.join(HERE, '..', 'reports', 'summary.md'), out);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n');
process.exit(fail ? 1 : 0);
