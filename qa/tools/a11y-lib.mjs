// Barrierefreiheits-Regression (D-029/D-039): Altbestand konkreter serious/critical-Befunde und Vergleich.
// Ein Befund wird stabil identifiziert durch Browser, Seite/Zustand, axe-Regel, Schweregrad und CSS-Selektor (axe node.target).
import { BINDING_PROJECTS } from './manifest-lib.mjs';

export const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
export const IMPACTS = ['serious', 'critical'];
export const SCHEMA = 'cc.a11y-baseline/1';
/** Geprüfte Seiten/Zustände: Startzustände und je Aufgabenart ein deterministischer Challenge-Zustand. */
export const STATES = [
  ...['', 'games/', 'games/maus/', 'games/touchpad/', 'games/tastatur/', 'games/tipp-rennen/'].map((u) => ({ id: `start:/${u}`, url: u })),
  ...['maus', 'touchpad'].flatMap((g) => ['single', 'double', 'right', 'close', 'drag'].map((t) => ({ id: `challenge:${g}:${t}`, url: `games/${g}/`, task: t }))),
];
const FP_RE = /^[a-z0-9-]+\|(serious|critical)\|.+$/;

export function validateBaseline(b) {
  const errs = [];
  if (!b || typeof b !== 'object') return ['kein Objekt'];
  if (b.schema !== SCHEMA) errs.push(`schema muss ${SCHEMA} sein`);
  if (!b.entries || typeof b.entries !== 'object') { errs.push('entries fehlt'); return errs; }
  for (const p of BINDING_PROJECTS) {
    const e = b.entries[p];
    if (!e || typeof e !== 'object') { errs.push(`entries.${p} fehlt`); continue; }
    for (const s of STATES) {
      const list = e[s.id];
      if (!Array.isArray(list)) { errs.push(`entries.${p}["${s.id}"] fehlt`); continue; }
      for (const f of list) if (typeof f !== 'string' || !FP_RE.test(f)) errs.push(`ungültiger Befund in ${p}/${s.id}: ${JSON.stringify(f)}`);
      if (new Set(list).size !== list.length) errs.push(`doppelte Befunde in ${p}/${s.id}`);
    }
    for (const k of Object.keys(e)) if (!STATES.some((s) => s.id === k)) errs.push(`unbekannter Zustand ${p}/${k}`);
  }
  for (const k of Object.keys(b.entries)) if (!BINDING_PROJECTS.includes(k)) errs.push(`unbekanntes Browserprojekt ${k}`);
  return errs;
}

export function fingerprintsOf(b) {
  const s = new Set();
  for (const [p, states] of Object.entries(b?.entries || {})) for (const [st, list] of Object.entries(states || {})) for (const f of list || []) s.add(`${p}|${st}|${f}`);
  return s;
}

/** Vergleich konkreter Befunde. Neue Befunde → Regression; behobene → nur Hinweis. */
export function compareFindings(baselineList, currentList) {
  const b = new Set(baselineList); const c = new Set(currentList);
  return { added: [...c].filter((f) => !b.has(f)).sort(), fixed: [...b].filter((f) => !c.has(f)).sort(), unchanged: [...c].filter((f) => b.has(f)).sort() };
}

/** Im Browser auszuführen (page.evaluate): liefert sortierte, eindeutige serious/critical-Befunde. */
export const BROWSER_COLLECT = `(async (tags, impacts) => {
  const r = await axe.run(document, { runOnly: tags, resultTypes: ['violations'] });
  const out = new Set();
  for (const v of r.violations) if (impacts.includes(v.impact)) for (const n of v.nodes) out.add(v.id + '|' + v.impact + '|' + n.target.join(' >> '));
  return [...out].sort();
})`;

/** Lädt die Altbestandsreferenz und prüft Existenz, Prüfsumme und Struktur. Wirft bei jedem Mangel. */
export async function loadBaselineChecked(file, expectedSha256) {
  const fs = await import('node:fs');
  const { sha256 } = await import('./manifest-lib.mjs');
  if (!fs.existsSync(file)) throw new Error('Altbestandsreferenz fehlt');
  const raw = fs.readFileSync(file);
  const h = sha256(raw);
  if (h !== expectedSha256) throw new Error(`Altbestandsreferenz verändert oder nicht freigegeben: SHA-256 ${h} ≠ ${expectedSha256}`);
  let b;
  try { b = JSON.parse(raw); } catch (e) { throw new Error(`Altbestandsreferenz beschädigt: ${e.message}`); }
  const errs = validateBaseline(b);
  if (errs.length) throw new Error(`Altbestandsreferenz ungültig: ${errs.slice(0, 3).join('; ')}`);
  return b;
}
