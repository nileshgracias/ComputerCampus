// F-40 Barrierefreiheits-Regression (D-029, D-039, Integration D-040).
// Pflicht: gegenüber dem dokumentierten Altbestand (qa/a11y-baseline.json, per SHA-256 in manifest-lib.mjs gesichert)
// dürfen keine neuen axe-Befunde der Schweregrade serious/critical entstehen. Behobene Altbefunde sind kein Fehler.
// Vergleich je Browser und Seite/Zustand anhand konkreter Befunde (Regel | Schweregrad | Selektor), nicht der Anzahl.
// Hinweis: Automatisierte axe-Prüfungen decken nur einen Teil der WCAG-Kriterien ab; keine Aussage über WCAG-Konformität.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { startMouseChallenge, advanceUntil } from './helpers.mjs';
import { A11Y_BASELINE_SHA256 } from '../tools/manifest-lib.mjs';
import { STATES, AXE_TAGS, IMPACTS, BROWSER_COLLECT, compareFindings, loadBaselineChecked } from '../tools/a11y-lib.mjs';

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASELINE_PATH = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'a11y-baseline.json');

for (const st of STATES) {
  test(`F-40 Barrierefreiheit ${st.id}: keine neuen serious/critical-Verstöße gegenüber Altbestand`, { tag: '@func' }, async ({ page }, info) => {
    const browser = info.project.name;
    await page.goto(st.url);
    if (st.task) { await startMouseChallenge(page); await advanceUntil(page, st.task); await page.waitForTimeout(400); }
    else await page.waitForTimeout(700);
    await page.addScriptTag({ content: AXE });
    const current = await page.evaluate(`${BROWSER_COLLECT}(${JSON.stringify(AXE_TAGS)}, ${JSON.stringify(IMPACTS)})`);
    // Erfassung für die (gesondert freizugebende) Pflege des Altbestands; ohne Einfluss auf das Prüfergebnis
    info.annotations.push({ type: 'a11y-capture', description: JSON.stringify({ browser, state: st.id, findings: current }) });
    const baseline = await loadBaselineChecked(BASELINE_PATH, A11Y_BASELINE_SHA256);
    const known = baseline.entries[browser]?.[st.id];
    if (!Array.isArray(known)) throw new Error(`Kein Altbestand für ${browser}/${st.id}`);
    const cmp = compareFindings(known, current);
    info.annotations.push({ type: 'info', description: `Altbestand ${known.length}, aktuell ${current.length}, neu ${cmp.added.length}, behoben ${cmp.fixed.length}` });
    expect(cmp.added, `Neue serious/critical-Verstöße in ${browser}/${st.id}: ${cmp.added.join(' ; ')}`).toEqual([]);
  });
}
