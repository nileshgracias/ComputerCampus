// Gemeinsame Regeln für das verbindliche Prüfmanifest (WO-003 Nachprüfung, D-031).
export const BINDING_PROJECTS = Object.freeze(['chromium', 'firefox', 'webkit']);
export const MANDATORY = new Set(['F', 'B', 'R', 'L']);
export const CATEGORIES = { F: 'Funktionsprüfung', B: 'Bekannter Anwendungsfehler', R: 'Nicht erfüllte Anforderung', L: 'Repository-Prüfung', I: 'Informativ' };
export const TITLE_RE = /^([FBRLI])-\d+[a-z]? \S/;
export const catOf = (title) => (String(title).match(TITLE_RE) || [])[1] || '?';

/** Prüft Struktur und Regeln des Manifests. Gibt eine Liste von Fehlermeldungen zurück (leer = gültig). */
export function validateManifest(m) {
  const errs = [];
  if (!m || typeof m !== 'object') return ['Manifest ist kein Objekt'];
  const rp = m.requiredProjects;
  if (!Array.isArray(rp) || rp.length !== BINDING_PROJECTS.length || BINDING_PROJECTS.some((p, i) => rp[i] !== p)) {
    errs.push(`requiredProjects muss exakt ${JSON.stringify(BINDING_PROJECTS)} sein (gefunden: ${JSON.stringify(rp)})`);
  }
  if (!Array.isArray(m.tests) || m.tests.length === 0) { errs.push('tests fehlt oder ist leer'); return errs; }
  const seen = new Set();
  for (const [i, t] of m.tests.entries()) {
    if (!t || typeof t.title !== 'string') { errs.push(`Eintrag ${i}: title fehlt`); continue; }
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
