#!/usr/bin/env node
// WO-003 – Integrität des verbindlichen Prüfmanifests (Nachprüfung D-031, Integration D-039/D-040: QS-WO003-003/004).
// Aufruf: node tools/check-manifest.mjs [--base=<git-ref> …] [--no-list]
//  1. Schema (manifest-lib.mjs).
//  2. Exakter Abgleich mit `playwright test --list` in allen drei Projekten (außer --no-list, nur Selbsttests).
//  3. IMMER: Vergleich mit der verbindlichen Referenz BINDING_MANIFEST_REF (0d288bf). Nicht verfügbar/lesbar → Exit 2.
//     Jede Abweichung muss im Änderungsregister qa/manifest-changes.json exakt (vorher/nachher) dokumentiert sein.
//     Abschwächungen von Pflichtprüfungen erfordern eine bestätigte inhaltliche Prüfung (Kim/Nilesh) mit Prüfdatei.
//     Die bloße Nennung einer vorhandenen Entscheidungs-ID reicht nicht: verlangt werden ein wörtlicher Auszug
//     aus genau dieser Entscheidung, eine Begründung und ein Prüfstatus. Ob die Entscheidung die Änderung inhaltlich
//     trägt, kann kein Skript feststellen – das Protokoll wird dafür Kim vorgelegt.
//  4. Zusätzliche Referenzen (--base, z. B. vorheriger Push, PR-Basis): Entfernung/Einschränkung einer dort
//     vorhandenen Pflichtprüfung muss im Register dokumentiert sein.
//  5. Barrierefreiheits-Altbestand qa/a11y-baseline.json: SHA-256 muss A11Y_BASELINE_SHA256 entsprechen; Erstellung
//     und Erweiterungen sind im Register (a11yBaseline) zu dokumentieren, Erweiterungen nur mit bestätigter Prüfung.
// Exit: 0 gültig · 1 Verstoß · 2 Referenz/Umgebung nicht verfügbar
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { BINDING_PROJECTS, BINDING_MANIFEST_REF, A11Y_BASELINE_SHA256, MANDATORY, catOf, sha256, validateManifest, checkChangeRegistry, decisionText } from './manifest-lib.mjs';
import { validateBaseline, fingerprintsOf } from './a11y-lib.mjs';

const QA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); // fest, nicht per Umgebung änderbar
const ROOT = path.resolve(QA, '..');
const args = process.argv.slice(2);
const bases = args.filter((a) => a.startsWith('--base=')).map((a) => a.slice(7)).filter(Boolean);
const noList = args.includes('--no-list');
for (const a of args) if (!a.startsWith('--base=') && a !== '--no-list') { console.log(`⛔ Unbekannte Option ${a}`); process.exit(2); }
const violations = [];
const notes = [];
const fatal = (msg) => { console.log(`# Manifestprüfung: ⛔ ${msg}`); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Manifestprüfung: ⛔ ${msg}\n`); process.exit(2); };
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64e6 });
const gitShow = (ref, file) => { try { git('cat-file', '-e', `${ref}^{commit}`); } catch { return { missingRef: true }; }
  try { return { text: git('show', `${ref}:${file}`) }; } catch { return { missingFile: true }; } };

// 1) Aktuelles Manifest
let manifest;
try { manifest = JSON.parse(fs.readFileSync(path.join(QA, 'qa-manifest.json'), 'utf8')); } catch (e) { fatal(`Manifest nicht lesbar: ${e.message}`); }
for (const e of validateManifest(manifest)) violations.push(`Schema: ${e}`);
if (violations.length) manifest = { requiredProjects: BINDING_PROJECTS, tests: Array.isArray(manifest?.tests) ? manifest.tests.filter((t) => t && typeof t.title === 'string') : [] };

// Register und Entscheidungen
let registry = { changes: [], a11yBaseline: [] };
const regPath = path.join(QA, 'manifest-changes.json');
if (fs.existsSync(regPath)) { try { registry = JSON.parse(fs.readFileSync(regPath, 'utf8')); } catch (e) { violations.push(`manifest-changes.json beschädigt: ${e.message}`); } }
const decisionLog = fs.existsSync(path.join(ROOT, 'docs', 'DECISION_LOG.md')) ? fs.readFileSync(path.join(ROOT, 'docs', 'DECISION_LOG.md'), 'utf8') : '';
if (!decisionLog) violations.push('docs/DECISION_LOG.md fehlt');
const reviewFileExists = (ref, id) => { if (!/^docs\/reviews\/[\w.-]+\.md$/.test(ref)) return false; const p = path.join(ROOT, ref); return fs.existsSync(p) && fs.readFileSync(p, 'utf8').includes(id); };

// 2) Abgleich mit Testliste
if (!noList) {
  let listed;
  try { listed = JSON.parse(execFileSync('npx', ['playwright', 'test', '--list', '--reporter=json'], { cwd: QA, encoding: 'utf8', maxBuffer: 64e6, env: { ...process.env, QA_REPORT_NAME: 'list' } })); }
  catch (e) { fatal(`Testliste nicht ermittelbar: ${e.message.split('\n')[0]}`); }
  const perProject = new Map(BINDING_PROJECTS.map((p) => [p, []]));
  const walk = (s) => { (s.suites || []).forEach(walk); for (const sp of s.specs || []) for (const t of sp.tests || []) {
    if (!perProject.has(t.projectName)) violations.push(`Unzulässiges Browserprojekt in der Testkonfiguration: ${t.projectName}`); else perProject.get(t.projectName).push(sp.title); } };
  (listed.suites || []).forEach(walk);
  const mTitles = new Set(manifest.tests.map((t) => t.title));
  for (const [p, titles] of perProject) {
    if (!titles.length) violations.push(`Browserprojekt ${p} enthält keine Tests`);
    for (const d of new Set(titles.filter((t, i) => titles.indexOf(t) !== i))) violations.push(`Doppelter Testtitel in ${p}: "${d}"`);
    for (const t of new Set(titles)) if (!mTitles.has(t)) violations.push(`Test ohne Manifesteintrag (${p}): "${t}"`);
    for (const t of mTitles) if (!titles.includes(t)) violations.push(`Manifesteintrag ohne Test (${p}): "${t}"`);
  }
}

// 3) Verbindliche Referenz
const bind = gitShow(BINDING_MANIFEST_REF, 'qa/qa-manifest.json');
if (bind.missingRef) fatal(`Verbindliche Manifestreferenz ${BINDING_MANIFEST_REF} nicht verfügbar (flacher Klon? fetch-depth: 0 erforderlich). Kein Freigabelauf möglich.`);
if (bind.missingFile) fatal(`Verbindliche Manifestreferenz ${BINDING_MANIFEST_REF} enthält kein qa/qa-manifest.json.`);
let bindManifest;
try { bindManifest = JSON.parse(bind.text); } catch (e) { fatal(`Verbindliche Manifestreferenz nicht lesbar: ${e.message}`); }
const bindErrs = validateManifest(bindManifest);
if (bindErrs.length) fatal(`Verbindliche Manifestreferenz ungültig: ${bindErrs[0]}`);
const reg = checkChangeRegistry({ base: bindManifest, cur: manifest, registry, decisionLog, reviewFileExists, refLabel: `Referenz ${BINDING_MANIFEST_REF.slice(0, 7)}` });
violations.push(...reg.violations);
const bindMandatory = bindManifest.tests.filter((t) => MANDATORY.has(catOf(t.title))).length;
const curMandatory = manifest.tests.filter((t) => MANDATORY.has(catOf(t.title))).length;
notes.push(`Verbindliche Referenz ${BINDING_MANIFEST_REF.slice(0, 7)}: ${bindManifest.tests.length} Einträge (${bindMandatory} Pflicht) → aktuell ${manifest.tests.length} (${curMandatory} Pflicht); entfernt ${reg.diff.removed.length}, ergänzt ${reg.diff.added.length}, Geltungsbereich geändert ${reg.diff.scope.length}.`);
const stillPresent = bindManifest.tests.filter((t) => MANDATORY.has(catOf(t.title)) && manifest.tests.some((c) => c.title === t.title && (c.projects || '') === (t.projects || ''))).length;
notes.push(`Pflichtprüfungen der Referenz unverändert vorhanden: ${stillPresent} von ${bindMandatory}.`);

// 4) Weitere Referenzen
for (const b of bases) {
  const r = gitShow(b, 'qa/qa-manifest.json');
  if (r.missingRef) fatal(`Referenz ${b} nicht verfügbar`);
  if (r.missingFile) { notes.push(`Referenz ${b.slice(0, 12)} enthält kein Manifest.`); continue; }
  let bm; try { bm = JSON.parse(r.text); } catch (e) { violations.push(`Manifest der Referenz ${b} nicht lesbar: ${e.message}`); continue; }
  const documented = new Set((registry.changes || []).filter((c) => c?.before?.title).map((c) => c.before.title));
  let lost = 0;
  for (const t of bm.tests || []) {
    if (!MANDATORY.has(catOf(t.title))) continue;
    const now = manifest.tests.find((c) => c.title === t.title);
    if ((!now || (now.projects === 'chromium-only' && t.projects !== 'chromium-only')) && !documented.has(t.title)) { lost++; violations.push(`Pflichtprüfung gegenüber ${b.slice(0, 12)} entfernt/eingeschränkt ohne Registereintrag: "${t.title}"`); }
  }
  notes.push(`Referenz ${b.slice(0, 12)}: ${lost} undokumentierte Abschwächungen.`);
}

// 5) Barrierefreiheits-Altbestand
const blPath = path.join(QA, 'a11y-baseline.json');
let baseline = null;
if (!fs.existsSync(blPath)) violations.push('qa/a11y-baseline.json fehlt');
else {
  const raw = fs.readFileSync(blPath);
  const h = sha256(raw);
  if (h !== A11Y_BASELINE_SHA256) violations.push(`qa/a11y-baseline.json: SHA-256 ${h} entspricht nicht der verbindlichen Prüfsumme ${A11Y_BASELINE_SHA256} (manifest-lib.mjs)`);
  try { baseline = JSON.parse(raw); for (const e of validateBaseline(baseline)) violations.push(`a11y-baseline.json: ${e}`); } catch (e) { violations.push(`a11y-baseline.json beschädigt: ${e.message}`); }
}
const abEntries = Array.isArray(registry.a11yBaseline) ? registry.a11yBaseline : [];
const abCheck = (e) => { const errs = [];
  if (!/^AB-\d{3}$/.test(e?.id || '')) errs.push('ID im Format AB-001 erforderlich');
  if (!['created', 'extended', 'reduced'].includes(e?.type)) errs.push('type muss created|extended|reduced sein');
  const dt = e?.decision ? decisionText(decisionLog, e.decision) : '';
  if (!dt) errs.push('Entscheidung fehlt oder nicht im DECISION_LOG');
  else if (!e.decisionExcerpt || !dt.replace(/\s+/g, ' ').includes(String(e.decisionExcerpt).replace(/\s+/g, ' ').trim()) || String(e.decisionExcerpt).trim().length < 15) errs.push('decisionExcerpt nicht wörtlich in der Entscheidung');
  if (!e?.rationale || e.rationale.length < 20) errs.push('rationale fehlt');
  if (!['offen', 'bestätigt', 'abgelehnt'].includes(e?.review?.status)) errs.push('review.status fehlt');
  if (e?.review?.status === 'abgelehnt') errs.push('abgelehnt');
  if (e?.type === 'extended' && !(e.review?.status === 'bestätigt' && ['Kim', 'Nilesh'].includes(e.review.by) && reviewFileExists(e.review.reference || '', e.id))) errs.push('Erweiterung des Altbestands (Hinnahme neuer Verstöße) erfordert bestätigte inhaltliche Prüfung');
  return errs; };
for (const e of abEntries) for (const er of abCheck(e)) violations.push(`${e?.id || 'AB-?'}: ${er}`);
if (baseline) {
  const bindBl = gitShow(BINDING_MANIFEST_REF, 'qa/a11y-baseline.json');
  if (bindBl.missingFile && !abEntries.some((e) => e.type === 'created' && e.sha256 === A11Y_BASELINE_SHA256)) violations.push('Erstellung der Barrierefreiheits-Referenz nicht im Register dokumentiert (a11yBaseline, type "created", sha256)');
  for (const b of bases) {
    const r = gitShow(b, 'qa/a11y-baseline.json');
    if (r.missingRef || r.missingFile) continue;
    let old; try { old = JSON.parse(r.text); } catch { violations.push(`a11y-baseline.json der Referenz ${b} nicht lesbar`); continue; }
    const before = fingerprintsOf(old); const now = fingerprintsOf(baseline);
    const addedFp = [...now].filter((f) => !before.has(f));
    if (addedFp.length) {
      const ok = abEntries.some((e) => e.type === 'extended' && Array.isArray(e.fingerprints) && addedFp.every((f) => e.fingerprints.includes(f)) && !abCheck(e).length);
      if (!ok) violations.push(`Altbestand gegenüber ${b.slice(0, 12)} um ${addedFp.length} Befund(e) erweitert ohne bestätigten Registereintrag: ${addedFp.slice(0, 3).join(' ; ')}`);
    }
  }
}

// Ausgabe inkl. Änderungsprotokoll für die inhaltliche Prüfung
const lines = [violations.length ? '# Manifestprüfung: ❌ VERSTOSS' : '# Manifestprüfung: ✅ formal gültig', ''];
lines.push(...notes.map((n) => `- ${n}`), '');
if (violations.length) lines.push('## Verstöße', ...violations.map((v) => `- ${v}`), '');
lines.push('## Änderungsprotokoll gegenüber der verbindlichen Referenz (zur inhaltlichen Prüfung durch Kim)', '',
  '> Automatisch geprüft ist nur die formale Vollständigkeit (Abgleich mit den tatsächlichen Unterschieden, wörtlicher Entscheidungsauszug, Begründung, Prüfstatus). Ob die genannte Entscheidung die Änderung inhaltlich erlaubt, muss Kim bzw. die Projektleitung bestätigen.', '');
if (reg.table.length) {
  lines.push('| ID | Art | vorher | nachher | Entscheidung | Arbeitsfreigabe | Abschwächung | Prüfstatus | formal |', '|---|---|---|---|---|---|---|---|---|');
  for (const r of reg.table) lines.push(`| ${r.id} | ${r.type} | ${r.before} | ${r.after} | ${r.decision} | ${r.authorization} | ${r.weakening} | ${r.review} | ${r.formal} |`);
} else lines.push('Keine Änderungen gegenüber der Referenz.');
if (abEntries.length) {
  lines.push('', '| ID | Barrierefreiheits-Altbestand | Entscheidung | Prüfstatus |', '|---|---|---|---|');
  for (const e of abEntries) lines.push(`| ${e.id} | ${e.type}${e.sha256 ? ` (sha256 ${String(e.sha256).slice(0, 12)}…)` : ''} | ${e.decision} | ${e.review?.status || '–'}${e.review?.by ? ` (${e.review.by})` : ''} |`);
}
const out = lines.join('\n');
console.log(out);
try { fs.mkdirSync(path.join(QA, 'reports'), { recursive: true }); fs.writeFileSync(path.join(QA, 'reports', 'manifest-check.md'), out); } catch { /* optional */ }
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n');
process.exit(violations.length ? 1 : 0);
