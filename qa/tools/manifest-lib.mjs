// Gemeinsame verbindliche Regeln der QA (WO-003, Nachprüfung D-031, Integration D-039/D-040).
// Änderungen an dieser Datei sind Änderungen an den Freigaberegeln und im Review gesondert zu prüfen.
import crypto from 'node:crypto';

export const BINDING_PROJECTS = Object.freeze(['chromium', 'firefox', 'webkit']);
/** Verbindliche Manifestreferenz (QS-WO003-003, D-039): ursprünglich abgenommene Testabdeckung. */
export const BINDING_MANIFEST_REF = '0d288bf13346e39e41b8c8e2efce62c54100c4ed';
/**
 * Verbindliche Referenz der bei der Integration bestätigten Testabdeckung (98 Pflichtprüfungen, MC-001–018 durch Kim
 * bestätigt, D-046) und des Barrierefreiheits-Altbestands AB-001 (QS-INT-001/-002, D-047): Integrationsstand 76575b0.
 */
export const BINDING_INTEGRATION_REF = '76575b053cf01b6e53b2c2ff84a6ddc779d09823';
/** AB-001: qa/a11y-baseline.json am festen Referenzcommit; SHA-256 dieser Referenzdatei (aus CI-Lauf 48933683990 erfasst). */
export const A11Y_BASELINE_REF = BINDING_INTEGRATION_REF;
export const A11Y_BASELINE_REF_SHA256 = 'cef461e351d590c0603efecd49e68848bdee7df7b4718a631d47d36c0b4419f5';
/** SHA-256 der aktuell verwendeten Datei qa/a11y-baseline.json (darf von der Referenz nur durch Entfernen behobener Befunde
 *  oder eine bestätigte Erweiterung abweichen; geprüft durch check-manifest.mjs gegen A11Y_BASELINE_REF). */
export const A11Y_BASELINE_SHA256 = 'cef461e351d590c0603efecd49e68848bdee7df7b4718a631d47d36c0b4419f5';
/** Vollständige 40-stellige Commit-SHA (Klarstellung D-049: Kurzformen und symbolische Namen sind als historische
 *  Referenz- und Belegcommits unzulässig). */
export const SHA40_RE = /^[0-9a-f]{40}$/;
/**
 * QS-NP-B01 (D-048/D-049): Bestätigte Änderungsdatensätze MC-001–018 sind an den historischen Stand gebunden, den Kim
 * geprüft und D-046 bestätigt hat. Bezugsstand: qa/manifest-changes.json, qa/qa-manifest.json am Commit
 * CONFIRMED_RECORDS_REF; Vorher-Seite aus BINDING_MANIFEST_REF. Der historische Beleg trägt nur Datensätze, deren
 * kanonischer Hash exakt dem historischen Datensatz entspricht.
 */
export const CONFIRMED_RECORDS_REF = BINDING_INTEGRATION_REF;
export const CONFIRMED_RECORDS_EVIDENCE = Object.freeze({ commit: 'd5062817480c4ffa94b25e251f9f18e27d00b3c2', path: 'docs/reviews/WO-003-INTEGRATION-KIM.md', decision: 'D-046' });
/** Gegenprobe: SHA-256 über die sortierte Liste {id, recordSha256} aller Datensätze am Stand CONFIRMED_RECORDS_REF. */
export const CONFIRMED_RECORDS_SET_SHA256 = '9c5721aed3e6b793d8793f2e11f717ff0f8903b205a3ed36036ce3e2eba2469b';
/** Version der Kanonisierung (siehe canonicalRecord/canonicalJson). */
export const RECORD_CANON_VERSION = 'cc.mc-record/1';
/** Personen, deren dokumentierte Bestätigung eine Abschwächung tragen kann (AK-01: Abnahme Nilesh; QS Kim). */
export const APPROVERS = Object.freeze(['Kim', 'Nilesh']);
export const MANDATORY = new Set(['F', 'B', 'R', 'L']);
export const CATEGORIES = { F: 'Funktionsprüfung', B: 'Bekannter Anwendungsfehler', R: 'Nicht erfüllte Anforderung', L: 'Repository-Prüfung', I: 'Informativ' };
export const TITLE_RE = /^([FBRLI])-\d+[a-z]? \S/;
export const catOf = (title) => (String(title).match(TITLE_RE) || [])[1] || '?';
export const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
export const scopeOf = (t) => (t && t.projects === 'chromium-only' ? 'chromium-only' : 'alle Browser');

/** Prüft Struktur und Regeln des Manifests. Gibt Fehlermeldungen zurück (leer = gültig). */
export function validateManifest(m) {
  const errs = [];
  if (!m || typeof m !== 'object' || Array.isArray(m)) return ['Manifest ist kein Objekt'];
  const rp = m.requiredProjects;
  if (!Array.isArray(rp) || rp.length !== BINDING_PROJECTS.length || BINDING_PROJECTS.some((p, i) => rp[i] !== p)) {
    errs.push(`requiredProjects muss exakt ${JSON.stringify(BINDING_PROJECTS)} sein (gefunden: ${JSON.stringify(rp)})`);
  }
  const extraTop = Object.keys(m).filter((k) => !['requiredProjects', 'tests'].includes(k));
  if (extraTop.length) errs.push(`Unbekannte Felder im Manifest: ${extraTop.join(', ')}`);
  if (!Array.isArray(m.tests) || m.tests.length === 0) { errs.push('tests fehlt oder ist leer'); return errs; }
  const seen = new Set();
  for (const [i, t] of m.tests.entries()) {
    if (!t || typeof t !== 'object' || typeof t.title !== 'string') { errs.push(`Eintrag ${i}: title fehlt`); continue; }
    const c = catOf(t.title);
    if (c === '?') errs.push(`Ungültiger Titel (Präfix F/B/R/L/I-Nummer erwartet): "${t.title}"`);
    if (seen.has(t.title)) errs.push(`Doppelter Titel im Manifest: "${t.title}"`);
    seen.add(t.title);
    const extra = Object.keys(t).filter((k) => !['title', 'projects'].includes(k));
    if (extra.length) errs.push(`Unbekannte Felder bei "${t.title}": ${extra.join(', ')}`);
    if ('projects' in t && t.projects !== 'chromium-only') errs.push(`Ungültiger projects-Wert bei "${t.title}": ${JSON.stringify(t.projects)}`);
    if (c === 'L' && t.projects !== 'chromium-only') errs.push(`Repository-Prüfung muss chromium-only sein: "${t.title}"`);
    if (c !== 'L' && t.projects === 'chromium-only') errs.push(`Nur Repository-Prüfungen dürfen chromium-only sein: "${t.title}"`);
  }
  return errs;
}

/** Unterschiede zwischen Referenz- und aktuellem Manifest. */
export function diffManifests(base, cur) {
  const b = new Map(base.tests.map((t) => [t.title, t]));
  const c = new Map(cur.tests.map((t) => [t.title, t]));
  const removed = [...b.values()].filter((t) => !c.has(t.title));
  const added = [...c.values()].filter((t) => !b.has(t.title));
  const scope = [...b.values()].filter((t) => c.has(t.title) && scopeOf(t) !== scopeOf(c.get(t.title))).map((t) => ({ before: t, after: c.get(t.title) }));
  return { removed, added, scope };
}

/** Extrahiert den Text einer Entscheidung (D-xxx) aus dem DECISION_LOG (bis zur nächsten Entscheidung). */
export function decisionText(log, id) {
  const re = new RegExp(`(?:^|\\n)[-#\\s]*${id}\\b([\\s\\S]*?)(?=\\n[-#\\s]*D-\\d{3}\\b|$)`, 'g');
  const parts = [];
  let m;
  while ((m = re.exec(String(log || '')))) parts.push(m[0]);
  return parts.join('\n');
}

export const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

/**
 * Liest ausdrücklich genannte Änderungs-IDs aus einem Text: "MC-007", "MC-001/002", "MC-003–008", "MC-001 bis MC-018".
 * Ein Text "deckt" eine ID nur, wenn sie darin einzeln, als Liste oder als Bereich genannt ist.
 */
export function coveredIds(text, prefix = 'MC') {
  const out = new Set();
  const t = String(text || '');
  const re = new RegExp(`${prefix}-(\\d{3})((?:\\s*/\\s*(?:${prefix}-)?\\d{3})*)(?:\\s*(?:–|-|bis)\\s*(?:${prefix}-)?(\\d{3}))?`, 'g');
  let m;
  while ((m = re.exec(t))) {
    const a = Number(m[1]);
    out.add(a);
    for (const x of (m[2] || '').match(/\d{3}/g) || []) out.add(Number(x));
    if (m[3]) { const b = Number(m[3]); if (b >= a && b - a <= 500) for (let i = a; i <= b; i++) out.add(i); }
  }
  return new Set([...out].map((n) => `${prefix}-${String(n).padStart(3, '0')}`));
}

/**
 * Kanonisierung (RECORD_CANON_VERSION cc.mc-record/1), QS-NP-B01:
 *  - Datensatz: { v, id, type, base, before, after, decision, decisionExcerpt, authorization }
 *    before/after: null oder { title, category, scope, inManifest } mit category = Präfix des Titels (F/B/R/L/I),
 *    scope = effektive Browsergeltung ("alle Browser" | "chromium-only") aus dem zugehörigen Manifest
 *    (before: Referenzmanifest base, after: Manifest des jeweiligen Stands), inManifest = Eintrag im Manifest vorhanden.
 *    base = vollständige SHA des Referenzstands, gegen den die Änderung dokumentiert ist (BINDING_MANIFEST_REF).
 *    decisionExcerpt mit zusammengefassten Leerzeichen (norm); authorization: Text oder null.
 *  - Serialisierung: JSON ohne Leerraum, Objektschlüssel rekursiv nach Codepunkten sortiert, Texte Unicode-NFC, UTF-8.
 *  - recordSha256 = SHA-256 (hex, klein) dieser Serialisierung. Begründung (rationale) und review sind nicht Teil des
 *    Datensatzes: Sie beschreiben bzw. bestätigen ihn.
 */
export function canonicalJson(v) {
  if (v === null || typeof v === 'boolean' || typeof v === 'number') return JSON.stringify(v);
  if (typeof v === 'string') return JSON.stringify(v.normalize('NFC'));
  if (Array.isArray(v)) return `[${v.map(canonicalJson).join(',')}]`;
  if (typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k.normalize('NFC'))}:${canonicalJson(v[k])}`).join(',')}}`;
  throw new Error(`nicht kanonisierbarer Wert (${typeof v})`);
}
export function canonicalRecord(ch, { baseManifest, stateManifest, baseRef }) {
  const side = (t, m) => {
    if (!t || typeof t !== 'object' || typeof t.title !== 'string') return null;
    const e = (m?.tests || []).find((x) => x && x.title === t.title);
    return { title: t.title, category: catOf(t.title), scope: e ? scopeOf(e) : scopeOf(t), inManifest: !!e };
  };
  return { v: RECORD_CANON_VERSION, id: String(ch?.id ?? ''), type: String(ch?.type ?? ''), base: baseRef,
    before: side(ch?.before, baseManifest), after: side(ch?.after, stateManifest),
    decision: String(ch?.decision ?? ''), decisionExcerpt: norm(ch?.decisionExcerpt), authorization: ch?.authorization ? String(ch.authorization) : null };
}
export const recordSha256 = (rec) => sha256(Buffer.from(canonicalJson(rec), 'utf8'));
/** Historische Datensätze am bestätigten Stand: Map id → { record, hash } und Gegenprobe-Hash über alle. */
export function historicalRecords({ registry, baseManifest, stateManifest, baseRef }) {
  const map = new Map();
  for (const ch of Array.isArray(registry?.changes) ? registry.changes : []) {
    const record = canonicalRecord(ch, { baseManifest, stateManifest, baseRef });
    map.set(record.id, { record, hash: recordSha256(record) });
  }
  const setHash = sha256(Buffer.from(canonicalJson([...map].sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, x]) => ({ id, recordSha256: x.hash }))), 'utf8'));
  return { map, setHash };
}
const isHistoricalEvidence = (ev) => ev && ev.commit === CONFIRMED_RECORDS_EVIDENCE.commit && ev.path === CONFIRMED_RECORDS_EVIDENCE.path && ev.decision === CONFIRMED_RECORDS_EVIDENCE.decision;

/**
 * Prüft eine behauptete Bestätigung (review) eines Registereintrags.
 * evidenceReader({commit, path}) → { ok, text?, reason? } liest eine Datei an einem Commit, der zu main gehören muss.
 * Verlangt: status "bestätigt", by ∈ APPROVERS, Beleg (vollständige Commit-SHA/Datei/wörtlicher Auszug) und bestätigende
 * Entscheidung (Entscheidung/wörtlicher Auszug im DECISION_LOG desselben Commits), die die Änderungs-ID ausdrücklich nennt.
 * QS-NP-B01: Zusätzlich muss die Bestätigung an genau diesen Datensatz gebunden sein (binding.recordHash):
 *  - historischer Beleg (CONFIRMED_RECORDS_EVIDENCE): nur für IDs des bestätigten Stands und nur, wenn der kanonische
 *    Hash exakt dem historischen Datensatz entspricht (binding.historical);
 *  - jeder andere Beleg: der wörtlich belegte Prüfberichts- oder Entscheidungsauszug muss den kanonischen Hash nennen.
 * Rückgabe: Liste von Mängeln (leer = formal belegt). Ob die Bestätigung inhaltlich zutrifft, prüft kein Skript.
 */
export function verifyConfirmation(id, rv, evidenceReader, binding = {}) {
  const errs = [];
  if (!rv || rv.status !== 'bestätigt') return ['keine bestätigte Prüfung (review.status ≠ "bestätigt")'];
  if (!APPROVERS.includes(rv.by)) errs.push(`Bestätigung durch nicht freigabeberechtigte Person (${JSON.stringify(rv.by)})`);
  const ev = rv.evidence;
  if (!ev || typeof ev !== 'object') return [...errs, 'Beleg (review.evidence) fehlt'];
  if (!SHA40_RE.test(ev.commit || '')) errs.push('Beleg: vollständige Commit-SHA (40 Zeichen) erforderlich');
  if (!/^docs\/reviews\/[\w.-]+\.md$/.test(ev.path || '')) errs.push('Beleg: Prüfbericht unter docs/reviews/*.md erforderlich');
  if (norm(ev.excerpt).length < 20) errs.push('Beleg: wörtlicher Auszug aus dem Prüfbericht (mind. 20 Zeichen) erforderlich');
  if (!/^D-\d{3}$/.test(ev.decision || '')) errs.push('Beleg: bestätigende Entscheidung (D-xxx) erforderlich');
  if (norm(ev.decisionExcerpt).length < 10) errs.push('Beleg: wörtlicher Auszug der bestätigenden Entscheidung erforderlich');
  if (!/^[0-9a-f]{64}$/.test(binding.recordHash || '')) errs.push('Bindung: kanonischer Datensatzhash nicht ermittelbar (interner Fehler)');
  if (errs.length) return errs;
  const rep = evidenceReader({ commit: ev.commit, path: ev.path });
  if (!rep.ok) errs.push(`Beleg nicht prüfbar: ${rep.reason}`);
  else if (!norm(rep.text).includes(norm(ev.excerpt))) errs.push(`Auszug steht nicht wörtlich in ${ev.path}@${ev.commit}`);
  const log = evidenceReader({ commit: ev.commit, path: 'docs/DECISION_LOG.md' });
  if (!log.ok) errs.push(`DECISION_LOG am Beleg-Commit nicht prüfbar: ${log.reason}`);
  else {
    const dt = decisionText(log.text, ev.decision);
    if (!dt) errs.push(`Entscheidung ${ev.decision} nicht im DECISION_LOG@${ev.commit}`);
    else if (!norm(dt).includes(norm(ev.decisionExcerpt))) errs.push(`Auszug steht nicht wörtlich in ${ev.decision}`);
    else if (!coveredIds(ev.decisionExcerpt, id.slice(0, 2)).has(id) && !coveredIds(ev.excerpt, id.slice(0, 2)).has(id)) errs.push(`weder Entscheidungs- noch Prüfberichtsauszug nennt ${id} ausdrücklich`);
  }
  // Bindung an den Datensatz
  if (isHistoricalEvidence(ev)) {
    const h = binding.historical instanceof Map ? binding.historical.get(id) : undefined;
    if (!h) errs.push(`historische Bestätigung (${CONFIRMED_RECORDS_EVIDENCE.decision}) gilt nur für Datensätze des bestätigten Stands ${CONFIRMED_RECORDS_REF}; ${id} ist dort nicht enthalten`);
    else if (h.hash !== binding.recordHash) errs.push(`Datensatz weicht vom bestätigten Stand ${CONFIRMED_RECORDS_REF} ab (kanonischer Hash ${binding.recordHash} ≠ bestätigt ${h.hash}${diffFields(h.record, binding.record)}) – Bestätigung nicht übertragbar`);
  } else if (!norm(ev.excerpt).includes(binding.recordHash) && !norm(ev.decisionExcerpt).includes(binding.recordHash)) {
    errs.push(`Beleg nennt den kanonischen Datensatzhash ${binding.recordHash} nicht (Bestätigung nicht an diesen Datensatz gebunden)`);
  }
  return errs;
}
function diffFields(a, b) {
  if (!a || !b) return '';
  const d = Object.keys(a).filter((k) => canonicalJson(a[k]) !== canonicalJson(b[k]));
  return d.length ? `; abweichend: ${d.join(', ')}` : '';
}

/**
 * Prüft das Änderungsregister gegen die tatsächlichen Unterschiede zu einer Referenz.
 * QS-INT-001: Jede Änderung, die eine Pflichtprüfung der Referenz entfernt, ersetzt (auch durch eine andere Pflichtprüfung),
 * umbenennt oder im Geltungsbereich einschränkt, gilt als potenzielle Abschwächung und erfordert eine belegte Bestätigung.
 * Eine weiterhin bestehende Pflichtklassifizierung des Nachfolgers gilt nicht als Nachweis gleichwertiger Abdeckung.
 * Jede behauptete Bestätigung (auch bei Verschärfungen) muss belegbar sein.
 */
export function checkChangeRegistry({ base, cur, registry, decisionLog, evidenceReader, refLabel, baseRef = BINDING_MANIFEST_REF, historical = new Map() }) {
  const violations = [];
  const table = [];
  const d = diffManifests(base, cur);
  const changes = Array.isArray(registry?.changes) ? registry.changes : [];
  if (registry && !Array.isArray(registry.changes)) violations.push('manifest-changes.json: Feld "changes" fehlt oder ist kein Array');
  const ids = new Set();
  const coveredRemoved = new Map(); const coveredAdded = new Map(); const coveredScope = new Map();
  for (const ch of changes) {
    const id = ch?.id || '(ohne ID)';
    const errs = [];
    if (!/^MC-\d{3}$/.test(ch?.id || '')) errs.push('ID im Format MC-001 erforderlich');
    if (ids.has(id)) errs.push('doppelte ID'); ids.add(id);
    if (!['removed', 'added', 'reclassified', 'scope'].includes(ch?.type)) errs.push(`ungültiger type ${JSON.stringify(ch?.type)}`);
    const before = ch?.before ?? null; const after = ch?.after ?? null;
    for (const [k, v] of [['before', before], ['after', after]]) if (v !== null && (typeof v !== 'object' || typeof v.title !== 'string')) errs.push(`${k} ungültig`);
    if (ch?.type === 'removed' && (!before || after)) errs.push('removed erfordert before und kein after');
    if (ch?.type === 'added' && (before || !after)) errs.push('added erfordert after und kein before');
    if (['reclassified', 'scope'].includes(ch?.type) && (!before || !after)) errs.push(`${ch.type} erfordert before und after (eindeutige Vorher-Nachher-Zuordnung)`);
    if (!/^D-\d{3}$/.test(ch?.decision || '')) errs.push('fachliche Entscheidung (decision) fehlt');
    const dText = ch?.decision ? decisionText(decisionLog, ch.decision) : '';
    if (ch?.decision && !dText) errs.push(`Entscheidung ${ch.decision} nicht im DECISION_LOG`);
    if (norm(ch?.decisionExcerpt).length < 15) errs.push('decisionExcerpt (wörtlicher Auszug, mind. 15 Zeichen) fehlt');
    else if (dText && !norm(dText).includes(norm(ch.decisionExcerpt))) errs.push(`decisionExcerpt steht nicht wörtlich in ${ch.decision}`);
    if (ch?.authorization && !decisionText(decisionLog, ch.authorization)) errs.push(`Arbeitsfreigabe ${ch.authorization} nicht im DECISION_LOG`);
    if (norm(ch?.rationale).length < 20) errs.push('rationale (konkrete fachliche Begründung) fehlt');
    const rv = ch?.review || {};
    if (!['offen', 'bestätigt', 'abgelehnt'].includes(rv.status)) errs.push('review.status muss offen|bestätigt|abgelehnt sein');
    if (rv.status === 'abgelehnt') errs.push('Änderung wurde in der Prüfung abgelehnt');
    // Abgleich mit tatsächlichen Unterschieden
    const bCat = before ? catOf(before.title) : null; const aCat = after ? catOf(after.title) : null;
    if (before) {
      const inRemoved = d.removed.find((t) => t.title === before.title);
      const inScope = d.scope.find((s) => s.before.title === before.title);
      if (inRemoved && ch.type !== 'scope') { if (scopeOf(inRemoved) !== scopeOf(before)) errs.push('before.projects stimmt nicht mit Referenz überein'); coveredRemoved.set(before.title, (coveredRemoved.get(before.title) || 0) + 1); }
      else if (inScope && ch.type === 'scope') coveredScope.set(before.title, (coveredScope.get(before.title) || 0) + 1);
      else errs.push(`before "${before.title}" entspricht keiner tatsächlichen Entfernung/Änderung gegenüber ${refLabel}`);
    }
    if (after && ch.type !== 'scope') {
      const inAdded = d.added.find((t) => t.title === after.title);
      if (inAdded) { if (scopeOf(inAdded) !== scopeOf(after)) errs.push('after.projects stimmt nicht mit aktuellem Manifest überein'); coveredAdded.set(after.title, (coveredAdded.get(after.title) || 0) + 1); }
      else errs.push(`after "${after.title}" entspricht keiner tatsächlichen Ergänzung gegenüber ${refLabel}`);
    }
    if (ch?.type === 'scope' && after && before && after.title !== before.title) errs.push('scope: Titel muss gleich bleiben');
    // QS-INT-001: betrifft eine Pflichtprüfung der Referenz → belegte Bestätigung erforderlich
    const affectsMandatory = !!(before && MANDATORY.has(bCat) && (ch?.type !== 'scope' || (scopeOf(before) === 'alle Browser' && scopeOf(after) === 'chromium-only')));
    const record = canonicalRecord(ch, { baseManifest: base, stateManifest: cur, baseRef });
    const recordHash = recordSha256(record);
    const confErrs = rv.status === 'bestätigt' ? verifyConfirmation(id, rv, evidenceReader, { record, recordHash, historical }) : [];
    if (rv.status === 'bestätigt' && confErrs.length) errs.push(`behauptete Bestätigung nicht belegt: ${confErrs.join('; ')}`);
    if (affectsMandatory && rv.status !== 'bestätigt') errs.push(`Entfernung/Ersetzung/Einschränkung der Pflichtprüfung "${before.title}" erfordert eine belegte bestätigte inhaltliche Prüfung (auch wenn der Nachfolger ${aCat ? `Kategorie ${aCat} hat` : 'fehlt'})`);
    for (const e of errs) violations.push(`${id}: ${e}`);
    table.push({ id, type: ch?.type, before: before ? `${before.title} [${bCat}, ${scopeOf(before)}]` : '–', after: after ? `${after.title} [${aCat}, ${scopeOf(after)}]` : '–',
      decision: ch?.decision || '–', authorization: ch?.authorization || '–', mandatory: affectsMandatory ? 'ja' : 'nein',
      review: `${rv.status || '–'}${rv.by ? ` (${rv.by})` : ''}${rv.status === 'bestätigt' && !confErrs.length ? ` · Beleg ${rv.evidence.path}@${rv.evidence.commit.slice(0, 7)}, ${rv.evidence.decision}` : ''}`,
      recordSha256: recordHash, bound: rv.status === 'bestätigt' && !confErrs.length ? (isHistoricalEvidence(rv.evidence) ? `historisch ${CONFIRMED_RECORDS_REF}` : 'Hash im Beleg') : '–',
      formal: errs.length ? 'Verstoß' : 'vollständig' });
  }
  for (const t of d.removed) { const n = coveredRemoved.get(t.title) || 0; if (n !== 1) violations.push(`Entfernung gegenüber ${refLabel} ${n ? 'mehrfach' : 'nicht'} im Änderungsregister dokumentiert: "${t.title}" [${catOf(t.title)}]`); }
  for (const t of d.added) { const n = coveredAdded.get(t.title) || 0; if (n !== 1) violations.push(`Ergänzung gegenüber ${refLabel} ${n ? 'mehrfach' : 'nicht'} im Änderungsregister dokumentiert: "${t.title}" [${catOf(t.title)}]`); }
  for (const s of d.scope) { const n = coveredScope.get(s.before.title) || 0; if (n !== 1) violations.push(`Geltungsbereichsänderung gegenüber ${refLabel} nicht dokumentiert: "${s.before.title}"`); }
  return { violations, table, diff: d };
}

/**
 * Pflichtprüfungen einer weiteren Referenz (z. B. Integrationsstand 76575b0, vorheriger Push, PR-Basis) dürfen nur entfallen
 * oder eingeschränkt werden, wenn ein Registereintrag mit diesem before-Titel eine belegte, an genau diesen Datensatz
 * gebundene Bestätigung hat (QS-NP-B01). bindBase = Manifest am Referenzstand BINDING_MANIFEST_REF (Vorher-Seite).
 */
export function checkMandatoryKept({ ref, refLabel, cur, registry, evidenceReader, bindBase, baseRef = BINDING_MANIFEST_REF, historical = new Map() }) {
  const violations = []; let kept = 0; let total = 0;
  for (const t of ref.tests || []) {
    if (!MANDATORY.has(catOf(t.title))) continue;
    total++;
    const now = (cur.tests || []).find((c) => c.title === t.title);
    const reduced = !now || (now.projects === 'chromium-only' && t.projects !== 'chromium-only');
    if (!reduced) { kept++; continue; }
    const entries = (Array.isArray(registry?.changes) ? registry.changes : []).filter((c) => c?.before?.title === t.title);
    let firstErr = entries.length ? null : 'kein Registereintrag';
    let ok = false;
    for (const entry of entries) {
      const record = canonicalRecord(entry, { baseManifest: bindBase || ref, stateManifest: cur, baseRef });
      const conf = verifyConfirmation(String(entry.id), entry.review, evidenceReader, { record, recordHash: recordSha256(record), historical });
      if (!conf.length) { ok = true; break; }
      firstErr = firstErr || `${entry.id}: ${conf[0]}`;
    }
    if (!ok) violations.push(`Pflichtprüfung gegenüber ${refLabel} entfernt/eingeschränkt ohne belegte, an den Datensatz gebundene Bestätigung: "${t.title}" (${firstErr})`);
  }
  return { violations, kept, total };
}
