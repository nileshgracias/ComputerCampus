#!/usr/bin/env node
// WO-003 – Integrität des verbindlichen Prüfmanifests und des Barrierefreiheits-Altbestands
// (Nachprüfung D-031, Integration D-039/D-040, Nachbesserung QS-INT-001/-002 gemäß D-047, QS-NP-B01 gemäß D-048/D-049).
// Aufruf: node tools/check-manifest.mjs [--base=<vollständige 40-stellige Commit-SHA> …] [--no-list] [--main-ref=<ref>]
//  0. Historische Referenz- und Belegcommits nur als vollständige 40-stellige SHA, die exakt aufgelöst wird (Klarstellung
//     D-049); sonst Exit 2 (Anker, --base) bzw. Bestätigung nicht belegt (Beleg-Commits).
//  1. Schema (manifest-lib.mjs).
//  2. Exakter Abgleich mit `playwright test --list` in allen drei Projekten (außer --no-list, nur Selbsttests).
//  3. Feste Anker (unabhängig von Push-Folgen):
//     a) BINDING_MANIFEST_REF 0d288bf – ursprüngliche 80 Pflichtprüfungen; jede Abweichung muss im Register exakt
//        dokumentiert sein; Entfernung/Ersetzung/Einschränkung einer Pflichtprüfung nur mit belegter Bestätigung.
//     b) BINDING_INTEGRATION_REF 76575b0 – bei der Integration bestätigte 98 Pflichtprüfungen; Wegfall/Einschränkung nur
//        mit belegter Bestätigung.
//     Fehlende oder unlesbare Anker → Exit 2 (kein Freigabelauf).
//  4. Belege für Bestätigungen werden nur aus Commits akzeptiert, die zu main gehören (--main-ref, Standard origin/main).
//     Ist main nicht verfügbar, gelten Bestätigungen als nicht belegbar.
//     QS-NP-B01: Jede Bestätigung ist an den kanonischen Datensatz gebunden (manifest-lib canonicalRecord). MC-001–018
//     mit historischem Beleg (D-046) nur, wenn der Datensatz exakt dem Stand CONFIRMED_RECORDS_REF 76575b0 entspricht;
//     jeder andere Beleg muss den kanonischen Datensatzhash nennen. Fehlt der historische Stand oder weicht seine
//     Gegenprobe ab → Exit 2.
//  5. Weitere Referenzen (--base): Wegfall/Einschränkung dort vorhandener Pflichtprüfungen nur mit belegter Bestätigung.
//  6. Barrierefreiheits-Altbestand: aktuelle Datei gegen die feste Referenzdatei an A11Y_BASELINE_REF (AB-001) –
//     zusätzliche oder umgeordnete Befundkennungen (Browser, Zustand, Regel, Schweregrad, Selektor) nur mit belegter
//     Bestätigung (Register a11yBaseline, type "extended"); Wegfall (behoben) zulässig. Fester Anker, daher auch bei
//     gleichzeitiger Änderung von Datei und Prüfsumme und über mehrere Pushes wirksam.
//  7. Anker-Konstanten: Weichen sie von den Werten auf main ab (sobald main die Prüfwerkzeuge enthält), ist das nur mit
//     belegter Bestätigung (Register anchorChanges) zulässig.
// Was kein Skript prüfen kann: ob eine bestätigte Ersetzung inhaltlich gleichwertig ist und ob die zitierte Entscheidung
// die Änderung trägt. Das bleibt der unabhängigen Prüfung durch Kim bzw. der Abnahme durch Nilesh vorbehalten.
// Exit: 0 formal gültig · 1 Verstoß · 2 Referenz/Umgebung/Eingabe nicht verfügbar oder interner Fehler
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { BINDING_PROJECTS, BINDING_MANIFEST_REF, BINDING_INTEGRATION_REF, A11Y_BASELINE_REF, A11Y_BASELINE_REF_SHA256, A11Y_BASELINE_SHA256,
  MANDATORY, catOf, sha256, validateManifest, checkChangeRegistry, checkMandatoryKept, decisionText, verifyConfirmation, norm,
  SHA40_RE, CONFIRMED_RECORDS_REF, CONFIRMED_RECORDS_SET_SHA256, historicalRecords, canonicalJson } from './manifest-lib.mjs';
import { validateBaseline, fingerprintsOf } from './a11y-lib.mjs';

const QA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); // fest, nicht per Umgebung änderbar
const ROOT = path.resolve(QA, '..');
const ANCHOR_NAMES = ['BINDING_MANIFEST_REF', 'BINDING_INTEGRATION_REF', 'A11Y_BASELINE_REF', 'A11Y_BASELINE_REF_SHA256', 'CONFIRMED_RECORDS_SET_SHA256'];
/** Bindung für Register-Einträge außerhalb der MC-Änderungen (AB, Anker): kanonischer Datensatz ohne review/rationale/hinweis. */
const genericBinding = (kind, e) => { const { review, rationale, hinweis, ...rest } = e || {}; const record = { v: 'cc.register-record/1', kind, ...rest }; return { record, recordHash: sha256(Buffer.from(canonicalJson(record), 'utf8')) }; };

function fatal(msg) {
  const out = `# Manifestprüfung: ⛔ ${msg}`;
  console.log(out);
  try { if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n'); } catch { /* optional */ }
  process.exit(2);
}

function main() {
  const args = process.argv.slice(2);
  const bases = []; let noList = false; let mainRef = 'refs/remotes/origin/main';
  for (const a of args) {
    if (a.startsWith('--base=') && a.length > 7) { const b = a.slice(7); if (!SHA40_RE.test(b)) fatal(`--base erfordert eine vollständige 40-stellige Commit-SHA (angegeben: ${b})`); bases.push(b); }
    else if (a === '--no-list') noList = true;
    else if (a.startsWith('--main-ref=') && a.length > 11) mainRef = a.slice(11);
    else fatal(`Unbekannte oder unvollständige Option ${a}`);
  }
  const violations = []; const notes = [];
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64e6 });
  const hasCommit = (ref) => { try { git('cat-file', '-e', `${ref}^{commit}`); return true; } catch { return false; } };
  // exakt auflösbar: vollständige SHA, die als Commit vorhanden ist und auf sich selbst auflöst
  const resolvesExactly = (sha) => { if (!SHA40_RE.test(sha || '')) return false; try { return git('rev-parse', '--verify', '--quiet', `${sha}^{commit}`).trim() === sha; } catch { return false; } };
  const gitShow = (ref, file) => { if (!hasCommit(ref)) return { missingRef: true }; try { return { text: git('show', `${ref}:${file}`) }; } catch { return { missingFile: true }; } };
  const mainAvailable = hasCommit(mainRef);
  if (!mainAvailable) notes.push(`main-Referenz ${mainRef} nicht verfügbar – Bestätigungen gelten als nicht belegbar.`);
  // Belege: nur aus Commits, die zu main gehören
  const evidenceReader = ({ commit, path: file }) => {
    if (!mainAvailable) return { ok: false, reason: `main-Referenz ${mainRef} nicht verfügbar` };
    if (!resolvesExactly(commit)) return { ok: false, reason: `Beleg-Commit ${commit} nicht als vollständige SHA eindeutig auflösbar` };
    try { git('merge-base', '--is-ancestor', commit, mainRef); } catch { return { ok: false, reason: `Commit ${commit} gehört nicht zu main` }; }
    const r = gitShow(commit, file);
    return r.text !== undefined ? { ok: true, text: r.text } : { ok: false, reason: `${file} an ${commit.slice(0, 7)} nicht vorhanden` };
  };

  // 1) Aktuelles Manifest
  let manifest;
  try { manifest = JSON.parse(fs.readFileSync(path.join(QA, 'qa-manifest.json'), 'utf8')); } catch (e) { fatal(`Manifest nicht lesbar: ${e.message}`); }
  for (const e of validateManifest(manifest)) violations.push(`Schema: ${e}`);
  if (violations.length) manifest = { requiredProjects: BINDING_PROJECTS, tests: Array.isArray(manifest?.tests) ? manifest.tests.filter((t) => t && typeof t.title === 'string') : [] };

  let registry = { changes: [], a11yBaseline: [], anchorChanges: [] };
  const regPath = path.join(QA, 'manifest-changes.json');
  if (fs.existsSync(regPath)) { try { registry = JSON.parse(fs.readFileSync(regPath, 'utf8')); } catch (e) { violations.push(`manifest-changes.json beschädigt: ${e.message}`); } }
  if (!registry || typeof registry !== 'object') { violations.push('manifest-changes.json ist kein Objekt'); registry = { changes: [] }; }
  const decisionLog = fs.existsSync(path.join(ROOT, 'docs', 'DECISION_LOG.md')) ? fs.readFileSync(path.join(ROOT, 'docs', 'DECISION_LOG.md'), 'utf8') : '';
  if (!decisionLog) violations.push('docs/DECISION_LOG.md fehlt');

  // 2) Testliste
  if (!noList) {
    let listed;
    try { listed = JSON.parse(execFileSync('npx', ['playwright', 'test', '--list', '--reporter=json'], { cwd: QA, encoding: 'utf8', maxBuffer: 64e6, env: { ...process.env, QA_REPORT_NAME: 'list' } })); }
    catch (e) { fatal(`Testliste nicht ermittelbar: ${String(e.message).split('\n')[0]}`); }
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

  // 3a) Ursprüngliche Referenz
  const loadAnchor = (ref, label, file = 'qa/qa-manifest.json') => {
    if (!SHA40_RE.test(ref)) fatal(`${label} ist keine vollständige 40-stellige Commit-SHA (${ref}).`);
    if (hasCommit(ref) && !resolvesExactly(ref)) fatal(`${label} ${ref} nicht eindeutig auflösbar.`);
    const r = gitShow(ref, file);
    if (r.missingRef) fatal(`${label} ${ref} nicht verfügbar (flacher Klon? fetch-depth: 0 erforderlich). Kein Freigabelauf möglich.`);
    if (r.missingFile) fatal(`${label} ${ref} enthält kein ${file}.`);
    let m; try { m = JSON.parse(r.text); } catch (e) { fatal(`${label} nicht lesbar: ${e.message}`); }
    if (file === 'qa/qa-manifest.json') { const errs = validateManifest(m); if (errs.length) fatal(`${label} ungültig: ${errs[0]}`); }
    return m;
  };
  const bindManifest = loadAnchor(BINDING_MANIFEST_REF, 'Verbindliche Manifestreferenz');
  // QS-NP-B01: historischer bestätigter Stand der Änderungsdatensätze
  const confRegistry = loadAnchor(CONFIRMED_RECORDS_REF, 'Bestätigter Stand der Änderungsdatensätze', 'qa/manifest-changes.json');
  const confManifest = loadAnchor(CONFIRMED_RECORDS_REF, 'Bestätigter Stand der Änderungsdatensätze (Manifest)');
  const hist = historicalRecords({ registry: confRegistry, baseManifest: bindManifest, stateManifest: confManifest, baseRef: BINDING_MANIFEST_REF });
  if (hist.setHash !== CONFIRMED_RECORDS_SET_SHA256) fatal(`Gegenprobe des bestätigten Stands ${CONFIRMED_RECORDS_REF} fehlgeschlagen (SHA-256 ${hist.setHash} ≠ ${CONFIRMED_RECORDS_SET_SHA256}).`);
  notes.push(`Bestätigter Stand der Änderungsdatensätze ${CONFIRMED_RECORDS_REF}: ${hist.map.size} Datensätze, Gegenprobe SHA-256 ${hist.setHash} ✓.`);
  const reg = checkChangeRegistry({ base: bindManifest, cur: manifest, registry, decisionLog, evidenceReader, refLabel: `Referenz ${BINDING_MANIFEST_REF.slice(0, 7)}`, baseRef: BINDING_MANIFEST_REF, historical: hist.map });
  violations.push(...reg.violations);
  const isMand = (t) => MANDATORY.has(catOf(t.title));
  const bindMandatory = bindManifest.tests.filter(isMand).length;
  const curMandatory = manifest.tests.filter(isMand).length;
  const unchangedOrig = bindManifest.tests.filter((t) => isMand(t) && manifest.tests.some((c) => c.title === t.title && (c.projects || '') === (t.projects || ''))).length;
  notes.push(`Verbindliche Referenz ${BINDING_MANIFEST_REF.slice(0, 7)}: ${bindManifest.tests.length} Einträge (${bindMandatory} Pflicht) → aktuell ${manifest.tests.length} (${curMandatory} Pflicht); entfernt ${reg.diff.removed.length}, ergänzt ${reg.diff.added.length}, Geltungsbereich geändert ${reg.diff.scope.length}.`);
  notes.push(`Pflichtprüfungen der Referenz ${BINDING_MANIFEST_REF.slice(0, 7)} unverändert vorhanden: ${unchangedOrig} von ${bindMandatory}.`);
  // 3b) Integrationsreferenz
  const intManifest = loadAnchor(BINDING_INTEGRATION_REF, 'Verbindliche Integrationsreferenz');
  const intChk = checkMandatoryKept({ ref: intManifest, refLabel: `Integrationsreferenz ${BINDING_INTEGRATION_REF.slice(0, 7)}`, cur: manifest, registry, evidenceReader, bindBase: bindManifest, baseRef: BINDING_MANIFEST_REF, historical: hist.map });
  violations.push(...intChk.violations);
  notes.push(`Pflichtprüfungen der Integrationsreferenz ${BINDING_INTEGRATION_REF.slice(0, 7)} unverändert vorhanden: ${intChk.kept} von ${intChk.total}.`);

  // 5) Weitere Referenzen
  for (const b of bases) {
    const r = gitShow(b, 'qa/qa-manifest.json');
    if (r.missingRef) fatal(`Referenz ${b} nicht verfügbar`);
    if (!resolvesExactly(b)) fatal(`Referenz ${b} nicht eindeutig auflösbar`);
    if (r.missingFile) { notes.push(`Referenz ${b.slice(0, 12)} enthält kein Manifest.`); continue; }
    let bm; try { bm = JSON.parse(r.text); } catch (e) { violations.push(`Manifest der Referenz ${b} nicht lesbar: ${e.message}`); continue; }
    const k = checkMandatoryKept({ ref: bm, refLabel: b.slice(0, 12), cur: manifest, registry, evidenceReader, bindBase: bindManifest, baseRef: BINDING_MANIFEST_REF, historical: hist.map });
    violations.push(...k.violations);
    notes.push(`Referenz ${b.slice(0, 12)}: ${k.total - k.kept} entfallene/eingeschränkte Pflichtprüfungen, davon unbelegt ${k.violations.length}.`);
  }

  // 6) Barrierefreiheits-Altbestand gegen feste Referenzdatei
  const refBl = gitShow(A11Y_BASELINE_REF, 'qa/a11y-baseline.json');
  if (refBl.missingRef) fatal(`Referenzcommit des Barrierefreiheits-Altbestands ${A11Y_BASELINE_REF} nicht verfügbar. Kein Freigabelauf möglich.`);
  if (refBl.missingFile) fatal(`Referenzcommit ${A11Y_BASELINE_REF.slice(0, 7)} enthält kein qa/a11y-baseline.json.`);
  if (sha256(refBl.text) !== A11Y_BASELINE_REF_SHA256) fatal(`Referenzdatei des Altbestands an ${A11Y_BASELINE_REF.slice(0, 7)} hat nicht die verbindliche Prüfsumme ${A11Y_BASELINE_REF_SHA256}.`);
  let refBaseline; try { refBaseline = JSON.parse(refBl.text); } catch (e) { fatal(`Referenzdatei des Altbestands nicht lesbar: ${e.message}`); }
  const refErrs = validateBaseline(refBaseline); if (refErrs.length) fatal(`Referenzdatei des Altbestands ungültig: ${refErrs[0]}`);
  const refFp = fingerprintsOf(refBaseline);
  notes.push(`Altbestand AB-001: Referenz ${A11Y_BASELINE_REF.slice(0, 7)}:qa/a11y-baseline.json, SHA-256 ${A11Y_BASELINE_REF_SHA256.slice(0, 12)}…, ${refFp.size} Befundkennungen.`);
  const blPath = path.join(QA, 'a11y-baseline.json');
  const abEntries = Array.isArray(registry.a11yBaseline) ? registry.a11yBaseline : [];
  const abFormal = (e) => { const errs = [];
    if (!/^AB-\d{3}$/.test(e?.id || '')) errs.push('ID im Format AB-001 erforderlich');
    if (!['created', 'extended', 'reduced'].includes(e?.type)) errs.push('type muss created|extended|reduced sein');
    const dt = e?.decision ? decisionText(decisionLog, e.decision) : '';
    if (!dt) errs.push('Entscheidung fehlt oder nicht im DECISION_LOG');
    else if (norm(e.decisionExcerpt).length < 15 || !norm(dt).includes(norm(e.decisionExcerpt))) errs.push('decisionExcerpt nicht wörtlich in der Entscheidung');
    if (norm(e?.rationale).length < 20) errs.push('rationale fehlt');
    if (!['offen', 'bestätigt', 'abgelehnt'].includes(e?.review?.status)) errs.push('review.status fehlt');
    if (e?.review?.status === 'abgelehnt') errs.push('abgelehnt');
    if (e?.review?.status === 'bestätigt') { const c = verifyConfirmation(e.id, e.review, evidenceReader, genericBinding('a11yBaseline', e)); if (c.length) errs.push(`behauptete Bestätigung nicht belegt: ${c.join('; ')}`); }
    return errs; };
  for (const e of abEntries) for (const er of abFormal(e)) violations.push(`${e?.id || 'AB-?'}: ${er}`);
  const created = abEntries.find((e) => e?.type === 'created');
  if (!created) violations.push('AB-001 (type "created") fehlt im Register');
  else if (created.sha256 !== A11Y_BASELINE_REF_SHA256 || created.referenceCommit !== A11Y_BASELINE_REF) violations.push(`AB-001 muss auf die feste Referenz verweisen (referenceCommit ${A11Y_BASELINE_REF}, sha256 ${A11Y_BASELINE_REF_SHA256})`);
  if (!fs.existsSync(blPath)) violations.push('qa/a11y-baseline.json fehlt');
  else {
    const raw = fs.readFileSync(blPath);
    const h = sha256(raw);
    if (h !== A11Y_BASELINE_SHA256) violations.push(`qa/a11y-baseline.json: SHA-256 ${h} entspricht nicht A11Y_BASELINE_SHA256 ${A11Y_BASELINE_SHA256}`);
    let cur = null;
    try { cur = JSON.parse(raw); for (const e of validateBaseline(cur)) violations.push(`a11y-baseline.json: ${e}`); } catch (e) { violations.push(`a11y-baseline.json beschädigt: ${e.message}`); }
    if (cur) {
      const now = fingerprintsOf(cur);
      const added = [...now].filter((f) => !refFp.has(f));
      const removed = [...refFp].filter((f) => !now.has(f));
      if (added.length) {
        const approved = new Set(abEntries.filter((e) => e?.type === 'extended' && Array.isArray(e.fingerprints) && !abFormal(e).length && e.review?.status === 'bestätigt').flatMap((e) => e.fingerprints));
        const unapproved = added.filter((f) => !approved.has(f));
        if (unapproved.length) violations.push(`Altbestand gegenüber fester Referenz ${A11Y_BASELINE_REF.slice(0, 7)} um ${unapproved.length} Befundkennung(en) erweitert bzw. umgeordnet ohne belegte Bestätigung: ${unapproved.slice(0, 3).join(' ; ')}${unapproved.length > 3 ? ' …' : ''}`);
      }
      notes.push(`Aktueller Altbestand gegenüber Referenz: ${now.size} Kennungen, ${added.length} zusätzlich, ${removed.length} entfallen (behoben/entfernt).`);
    }
  }

  // 7) Anker-Konstanten gegenüber main
  const mainLib = mainAvailable ? gitShow(mainRef, 'qa/tools/manifest-lib.mjs') : { missingFile: true };
  if (mainLib.text) {
    const val = (src, n) => (src.match(new RegExp(`export const ${n} = (?:'([0-9a-f]+)'|BINDING_INTEGRATION_REF)`)) || [])[1] || (src.includes(`export const ${n} = BINDING_INTEGRATION_REF`) ? 'BINDING_INTEGRATION_REF' : null);
    const curLib = fs.readFileSync(path.join(QA, 'tools', 'manifest-lib.mjs'), 'utf8');
    for (const n of ANCHOR_NAMES) {
      const a = val(mainLib.text, n); const b = val(curLib, n);
      if (a && a !== b) {
        const e = (registry.anchorChanges || []).find((x) => x?.constant === n && x?.before === a && x?.after === b);
        const c = e ? verifyConfirmation(e.id, e.review, evidenceReader, genericBinding('anchorChanges', e)) : ['kein Registereintrag (anchorChanges)'];
        if (c.length) violations.push(`Anker ${n} weicht von main ab (${a} → ${b}) ohne belegte Bestätigung: ${c[0]}`);
      }
    }
    notes.push('Anker-Konstanten mit main verglichen.');
  } else notes.push('Anker-Konstanten: main enthält noch keine Prüfwerkzeuge – Vergleich erst nach Integration möglich (Grenze, siehe QS-INT-006).');

  // Ausgabe
  const lines = [violations.length ? '# Manifestprüfung: ❌ VERSTOSS' : '# Manifestprüfung: ✅ formal gültig', ''];
  lines.push(...notes.map((n) => `- ${n}`), '');
  if (violations.length) lines.push('## Verstöße', ...violations.map((v) => `- ${v}`), '');
  lines.push('## Änderungsprotokoll gegenüber der verbindlichen Referenz (zur inhaltlichen Prüfung durch Kim)', '',
    '> Automatisch geprüft: exakte Vorher-Nachher-Zuordnung zu den tatsächlichen Unterschieden, wörtliche Entscheidungsauszüge, Begründung, Prüfstatus und – bei behaupteter Bestätigung – Beleg in einem Prüfbericht auf main, der die Änderungs-ID nennt, sowie die Bindung an den kanonischen Datensatz (historischer Stand 76575b0 oder im Beleg genannter Hash). Nicht automatisch prüfbar: inhaltliche Gleichwertigkeit einer Ersetzung und ob die Entscheidung die Änderung trägt.', '');
  if (reg.table.length) {
    lines.push('| ID | Art | vorher | nachher | Entscheidung | Freigabe | betrifft Pflichtprüfung | Prüfstatus | Datensatz-SHA-256 (cc.mc-record/1) | Bindung | formal |', '|---|---|---|---|---|---|---|---|---|---|---|');
    for (const r of reg.table) lines.push(`| ${r.id} | ${r.type} | ${r.before} | ${r.after} | ${r.decision} | ${r.authorization} | ${r.mandatory} | ${r.review} | ${r.recordSha256} | ${r.bound} | ${r.formal} |`);
  } else lines.push('Keine Änderungen gegenüber der Referenz.');
  if (abEntries.length) {
    lines.push('', '| ID | Barrierefreiheits-Altbestand | Referenz | Entscheidung | Prüfstatus |', '|---|---|---|---|---|');
    for (const e of abEntries) lines.push(`| ${e.id} | ${e.type} | ${e.referenceCommit ? `${String(e.referenceCommit).slice(0, 7)}, sha256 ${String(e.sha256).slice(0, 12)}…` : '–'} | ${e.decision} | ${e.review?.status || '–'}${e.review?.by ? ` (${e.review.by})` : ''} |`);
  }
  const out = lines.join('\n');
  console.log(out);
  try { fs.mkdirSync(path.join(QA, 'reports'), { recursive: true }); fs.writeFileSync(path.join(QA, 'reports', 'manifest-check.md'), out); } catch { /* optional */ }
  try { if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n'); } catch { /* optional */ }
  process.exit(violations.length ? 1 : 0);
}

try { main(); } catch (e) { fatal(`Interner Fehler der Manifestprüfung (kontrolliert abgebrochen): ${e?.message || e}`); }
