#!/usr/bin/env node
// Erzeugt qa/a11y-baseline.json aus den a11y-capture-Annotationen der Playwright-Berichte (alle drei Browser).
// Nur für die dokumentierte, gesondert zu prüfende Pflege des Altbestands. Neue Prüfsumme muss in manifest-lib.mjs
// (A11Y_BASELINE_SHA256) eingetragen und im Änderungsregister (a11yBaseline) dokumentiert werden.
// Aufruf: node tools/build-a11y-baseline.mjs <results-chromium.json> <results-firefox.json> <results-webkit.json> --commit=<sha> --run=<id>
import fs from 'node:fs';
import { BINDING_PROJECTS, sha256 } from './manifest-lib.mjs';
import { STATES, SCHEMA, AXE_TAGS, IMPACTS, validateBaseline } from './a11y-lib.mjs';
const opts = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const entries = Object.fromEntries(BINDING_PROJECTS.map((p) => [p, {}]));
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const walk = (s) => { (s.suites || []).forEach(walk); for (const sp of s.specs || []) for (const t of sp.tests || []) for (const r of t.results || []) for (const a of r.annotations || []) {
    if (a.type !== 'a11y-capture') continue; const c = JSON.parse(a.description);
    if (c.browser !== t.projectName) throw new Error(`Projektzuordnung widersprüchlich: ${c.browser} vs ${t.projectName}`);
    if (entries[c.browser][c.state]) throw new Error(`doppelte Erfassung ${c.browser}/${c.state}`);
    entries[c.browser][c.state] = [...new Set(c.findings)].sort(); } };
  j.suites.forEach(walk);
}
const ordered = Object.fromEntries(BINDING_PROJECTS.map((p) => [p, Object.fromEntries(STATES.map((s) => [s.id, entries[p][s.id]]))]));
const out = { schema: SCHEMA, description: 'Dokumentierter Altbestand konkreter axe-Befunde (serious/critical) des unveränderten Anwendungsstands. Keine Aussage über WCAG-Konformität.',
  source: { commit: opts.commit || null, ciRun: opts.run || null, axeCore: '4.14.1', tags: AXE_TAGS, impacts: IMPACTS }, entries: ordered };
const errs = validateBaseline(out);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
const text = JSON.stringify(out, null, 1) + '\n';
fs.writeFileSync('a11y-baseline.json', text);
console.log(`a11y-baseline.json geschrieben, SHA-256 ${sha256(text)}`);
