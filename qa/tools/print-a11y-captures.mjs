#!/usr/bin/env node
// Gibt die a11y-capture-Annotationen eines Playwright-Berichts als Protokollzeilen aus (nur Information).
// Zweck: Nachvollziehbarkeit des Barrierefreiheits-Altbestands aus den CI-Protokollen, auch ohne Artefakt-Download.
// Format je Zeile: A11Y-CAPTURE <JSON {browser, state, findings[]}>
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  if (!fs.existsSync(f)) { console.log(`A11Y-CAPTURE-FEHLT ${f}`); continue; }
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  let n = 0;
  const walk = (s) => { (s.suites || []).forEach(walk); for (const sp of s.specs || []) for (const t of sp.tests || []) for (const r of t.results || []) for (const a of r.annotations || []) {
    if (a.type === 'a11y-capture') { console.log(`A11Y-CAPTURE ${a.description}`); n++; } } };
  (j.suites || []).forEach(walk);
  console.log(`A11Y-CAPTURE-ANZAHL ${f} ${n}`);
}
