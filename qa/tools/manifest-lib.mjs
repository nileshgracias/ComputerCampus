// Gemeinsame verbindliche Regeln der QA (WO-003, Nachprüfung D-031, Integration D-039/D-040).
// Änderungen an dieser Datei sind Änderungen an den Freigaberegeln und im Review gesondert zu prüfen.
import crypto from 'node:crypto';

export const BINDING_PROJECTS = Object.freeze(['chromium', 'firefox', 'webkit']);
/** Verbindliche Manifestreferenz (QS-WO003-003, D-039): ursprünglich abgenommene Testabdeckung. */
export const BINDING_MANIFEST_REF = '0d288bf13346e39e41b8c8e2efce62c54100c4ed';
/** SHA-256 der Barrierefreiheits-Altbestandsreferenz qa/a11y-baseline.json (D-029/D-039). Änderung nur mit Registereintrag. */
export const A11Y_BASELINE_SHA256 = 'cef461e351d590c0603efecd49e68848bdee7df7b4718a631d47d36c0b4419f5';
export const MANDATORY = new Set(['F', 'B', 'R', 'L']);
export const CATEGORIES = { F: 'Funktionsprüfung', B: 'Bekannter Anwendungsfehler', R: 'Nicht erfüllte Anforderung', L: 'Repository-Prüfung', I: 'Informativ' };
export const TITLE_RE = /^([FBRLI])-\d+[a-z]? \S/;
export const catOf = (title) => (String(title).match(TITLE_RE) || [])[1] || '?';
export const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const scopeOf = (t) => (t && t.projects === 'chromium-only' ? 'chromium-only' : 'alle Browser');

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
  const re = new RegExp(`(?:^|\\n)[-\\s]*${id}\\b([\\s\\S]*?)(?=\\n[-\\s]*D-\\d{3}\\b|$)`, 'g');
  const parts = [];
  let m;
  while ((m = re.exec(log))) parts.push(m[0]);
  return parts.join('\n');
}

const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

/**
 * Prüft das Änderungsregister (qa/manifest-changes.json) gegen die tatsächlichen Unterschiede zur Referenz.
 * Automatisch prüfbar ist nur die formale Vollständigkeit und Konsistenz. Die inhaltliche Freigabe
 * (deckt die zitierte Entscheidung die Änderung wirklich?) muss Kim bzw. die Projektleitung bestätigen.
 * Rückgabe: { violations[], table[] }
 */
export function checkChangeRegistry({ base, cur, registry, decisionLog, reviewFileExists, refLabel }) {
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
    if (['reclassified', 'scope'].includes(ch?.type) && (!before || !after)) errs.push(`${ch.type} erfordert before und after`);
    if (!/^D-\d{3}$/.test(ch?.decision || '')) errs.push('fachliche Entscheidung (decision) fehlt');
    const dText = ch?.decision ? decisionText(decisionLog, ch.decision) : '';
    if (ch?.decision && !dText) errs.push(`Entscheidung ${ch.decision} nicht im DECISION_LOG`);
    if (!norm(ch?.decisionExcerpt) || norm(ch.decisionExcerpt).length < 15) errs.push('decisionExcerpt (wörtlicher Auszug, mind. 15 Zeichen) fehlt');
    else if (dText && !norm(dText).includes(norm(ch.decisionExcerpt))) errs.push(`decisionExcerpt steht nicht wörtlich in ${ch.decision}`);
    if (ch?.authorization && !decisionText(decisionLog, ch.authorization)) errs.push(`Arbeitsfreigabe ${ch.authorization} nicht im DECISION_LOG`);
    if (!norm(ch?.rationale) || norm(ch.rationale).length < 20) errs.push('rationale (Begründung) fehlt');
    const rv = ch?.review || {};
    if (!['offen', 'bestätigt', 'abgelehnt'].includes(rv.status)) errs.push('review.status muss offen|bestätigt|abgelehnt sein');
    // Abgleich mit tatsächlichen Unterschieden
    const bCat = before ? catOf(before.title) : null; const aCat = after ? catOf(after.title) : null;
    if (before) {
      const inRemoved = d.removed.find((t) => t.title === before.title);
      const inScope = d.scope.find((s) => s.before.title === before.title);
      if (inRemoved) { if (scopeOf(inRemoved) !== scopeOf(before)) errs.push(`before.projects stimmt nicht mit Referenz überein`); coveredRemoved.set(before.title, (coveredRemoved.get(before.title) || 0) + 1); }
      else if (inScope && ch.type === 'scope') coveredScope.set(before.title, (coveredScope.get(before.title) || 0) + 1);
      else errs.push(`before "${before.title}" entspricht keiner tatsächlichen Entfernung/Änderung gegenüber ${refLabel}`);
    }
    if (after && ch.type !== 'scope') {
      const inAdded = d.added.find((t) => t.title === after.title);
      if (inAdded) { if (scopeOf(inAdded) !== scopeOf(after)) errs.push(`after.projects stimmt nicht mit aktuellem Manifest überein`); coveredAdded.set(after.title, (coveredAdded.get(after.title) || 0) + 1); }
      else errs.push(`after "${after.title}" entspricht keiner tatsächlichen Ergänzung gegenüber ${refLabel}`);
    }
    if (ch?.type === 'scope' && after && before && after.title !== before.title) errs.push('scope: Titel muss gleich bleiben');
    // Abschwächung?
    const weakening = (before && MANDATORY.has(bCat) && (!after || !MANDATORY.has(aCat)))
      || (ch?.type === 'scope' && scopeOf(before) === 'alle Browser' && scopeOf(after) === 'chromium-only' && MANDATORY.has(bCat));
    if (rv.status === 'abgelehnt') errs.push('Änderung wurde in der Prüfung abgelehnt');
    if (weakening) {
      const ok = rv.status === 'bestätigt' && ['Kim', 'Nilesh'].includes(rv.by) && typeof rv.reference === 'string' && reviewFileExists(rv.reference, id);
      if (!ok) errs.push('Abschwächung einer Pflichtprüfung: erfordert bestätigte inhaltliche Prüfung (review.status "bestätigt", by Kim/Nilesh, reference auf vorhandene Prüfdatei, die die Änderungs-ID nennt)');
    }
    for (const e of errs) violations.push(`${id}: ${e}`);
    table.push({ id, type: ch?.type, before: before ? `${before.title} [${catOf(before.title)}, ${scopeOf(before)}]` : '–', after: after ? `${after.title} [${catOf(after.title)}, ${scopeOf(after)}]` : '–',
      decision: ch?.decision || '–', authorization: ch?.authorization || '–', weakening: weakening ? 'ja' : 'nein', review: `${rv.status || '–'}${rv.by ? ` (${rv.by})` : ''}`, formal: errs.length ? 'Verstoß' : 'vollständig' });
  }
  for (const t of d.removed) { const n = coveredRemoved.get(t.title) || 0; if (n !== 1) violations.push(`Entfernung gegenüber ${refLabel} ${n ? 'mehrfach' : 'nicht'} im Änderungsregister dokumentiert: "${t.title}" [${catOf(t.title)}]`); }
  for (const t of d.added) { const n = coveredAdded.get(t.title) || 0; if (n !== 1) violations.push(`Ergänzung gegenüber ${refLabel} ${n ? 'mehrfach' : 'nicht'} im Änderungsregister dokumentiert: "${t.title}" [${catOf(t.title)}]`); }
  for (const s of d.scope) { const n = coveredScope.get(s.before.title) || 0; if (n !== 1) violations.push(`Geltungsbereichsänderung gegenüber ${refLabel} nicht dokumentiert: "${s.before.title}"`); }
  return { violations, table, diff: d };
}
