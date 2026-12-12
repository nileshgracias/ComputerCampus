#!/usr/bin/env node
// WO-003 Nachprüfung – Integrität des verbindlichen Prüfmanifests.
// Aufruf: node tools/check-manifest.mjs [--base=<git-ref>] [--no-list]
//  1. Schema und Regeln (manifest-lib.mjs): exakte Browsermatrix, eindeutige Titel, gültige Präfixe, L = chromium-only.
//  2. Abgleich mit der tatsächlichen Testliste (playwright test --list, alle drei Projekte): kein Test ohne
//     Manifesteintrag, kein Manifesteintrag ohne Test (außer --no-list, nur für Selbsttests).
//  3. Vergleich mit dem Manifest am Referenzstand (--base): Entfernen oder Herabstufen von Pflichtprüfungen
//     (F/B/R/L → fehlt oder anderer Titel/Präfix), Wechsel auf chromium-only und Änderung der Browsermatrix sind nur
//     zulässig, wenn qa/manifest-changes.json den Titel mit einer in docs/DECISION_LOG.md vorhandenen Entscheidung nennt.
// Exit: 0 gültig · 1 Verstoß · 2 Aufruf-/Umgebungsfehler
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { BINDING_PROJECTS, MANDATORY, catOf, validateManifest } from './manifest-lib.mjs';

const QA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); // fest, nicht per Umgebung änderbar
const ROOT = path.resolve(QA, '..');
const args = process.argv.slice(2);
const base = (args.find((a) => a.startsWith('--base=')) || '').slice(7) || null;
const noList = args.includes('--no-list');
const violations = [];
const notes = [];

const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
let manifest;
try { manifest = read(path.join(QA, 'qa-manifest.json')); } catch (e) { console.log(`⛔ Manifest nicht lesbar: ${e.message}`); process.exit(2); }
for (const e of validateManifest(manifest)) violations.push(`Schema: ${e}`);

// 2) Abgleich mit tatsächlicher Testliste
if (!noList) {
  let listed;
  try {
    const out = execFileSync('npx', ['playwright', 'test', '--list', '--reporter=json'], { cwd: QA, encoding: 'utf8', maxBuffer: 64e6, env: { ...process.env, QA_REPORT_NAME: 'list' } });
    listed = JSON.parse(out);
  } catch (e) { console.log(`⛔ Testliste nicht ermittelbar: ${e.message.split('\n')[0]}`); process.exit(2); }
  const perProject = new Map(BINDING_PROJECTS.map((p) => [p, []]));
  const walk = (s) => { (s.suites || []).forEach(walk); for (const sp of s.specs || []) for (const t of sp.tests || []) {
    if (!perProject.has(t.projectName)) violations.push(`Unzulässiges Browserprojekt in der Testkonfiguration: ${t.projectName}`);
    else perProject.get(t.projectName).push(sp.title); } };
  (listed.suites || []).forEach(walk);
  const mTitles = new Set(manifest.tests?.map((t) => t.title) || []);
  for (const [p, titles] of perProject) {
    if (!titles.length) violations.push(`Browserprojekt ${p} enthält keine Tests`);
    const dup = titles.filter((t, i) => titles.indexOf(t) !== i);
    for (const d of new Set(dup)) violations.push(`Doppelter Testtitel in ${p}: "${d}"`);
    for (const t of new Set(titles)) if (!mTitles.has(t)) violations.push(`Test ohne Manifesteintrag (${p}): "${t}"`);
    for (const t of mTitles) if (!titles.includes(t)) violations.push(`Manifesteintrag ohne Test (${p}): "${t}"`);
  }
}

// 3) Vergleich mit Referenzstand
if (base) {
  let baseManifest = null;
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  try { git('cat-file', '-e', `${base}^{commit}`); }
  catch { console.log(`⛔ Referenz ${base} nicht verfügbar (zu flacher Klon oder ungültige Referenz)`); process.exit(2); }
  let hasManifest = true;
  try { git('cat-file', '-e', `${base}:qa/qa-manifest.json`); } catch { hasManifest = false; }
  if (!hasManifest) notes.push(`Referenz ${base} enthält kein Manifest – nur Schema- und Listenprüfung.`);
  else {
    try { baseManifest = JSON.parse(git('show', `${base}:qa/qa-manifest.json`)); }
    catch (e) { violations.push(`Manifest der Referenz ${base} nicht lesbar: ${e.message}`); }
  }
  if (baseManifest) {
    let approvals = { approvals: [] };
    const ap = path.join(QA, 'manifest-changes.json');
    if (fs.existsSync(ap)) { try { approvals = read(ap); } catch (e) { violations.push(`manifest-changes.json beschädigt: ${e.message}`); } }
    const log = fs.existsSync(path.join(ROOT, 'docs', 'DECISION_LOG.md')) ? fs.readFileSync(path.join(ROOT, 'docs', 'DECISION_LOG.md'), 'utf8') : '';
    const approved = (title) => (approvals.approvals || []).find((a) => a.title === title && /^D-\d{3}$/.test(a.decision || '') && new RegExp(`\\b${a.decision}\\b`).test(log) && (a.reason || '').length >= 10);
    for (const a of approvals.approvals || []) if (!/^D-\d{3}$/.test(a.decision || '') || !new RegExp(`\\b${a.decision}\\b`).test(log)) violations.push(`Freigabe für "${a.title}" verweist auf keine Entscheidung im DECISION_LOG (${a.decision})`);
    const cur = new Map((manifest.tests || []).map((t) => [t.title, t]));
    if (JSON.stringify(baseManifest.requiredProjects) !== JSON.stringify(manifest.requiredProjects)) violations.push('Browsermatrix gegenüber Referenz geändert');
    for (const t of baseManifest.tests || []) {
      if (!MANDATORY.has(catOf(t.title))) continue;
      const now = cur.get(t.title);
      if (!now && !approved(t.title)) violations.push(`Pflichtprüfung entfernt oder umbenannt ohne dokumentierte Freigabe: "${t.title}"`);
      if (now && now.projects === 'chromium-only' && t.projects !== 'chromium-only' && !approved(t.title)) violations.push(`Pflichtprüfung auf chromium-only eingeschränkt ohne Freigabe: "${t.title}"`);
    }
    const removed = (baseManifest.tests || []).filter((t) => !cur.has(t.title)).length;
    const added = (manifest.tests || []).filter((t) => !(baseManifest.tests || []).some((b) => b.title === t.title)).length;
    notes.push(`Vergleich mit ${base}: ${added} hinzugefügt, ${removed} entfernt.`);
  }
}

console.log(violations.length ? '# Manifestprüfung: ❌ VERSTOSS' : '# Manifestprüfung: ✅ gültig');
for (const n of notes) console.log(`- ${n}`);
for (const v of violations) console.log(`- ${v}`);
console.log(`- Einträge: ${manifest.tests?.length ?? 0}; Pflicht: ${(manifest.tests || []).filter((t) => MANDATORY.has(catOf(t.title))).length}`);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Manifestprüfung: ${violations.length ? 'VERSTOSS' : 'gültig'}\n${violations.map((v) => `- ${v}`).join('\n')}\n`);
process.exit(violations.length ? 1 : 0);
