#!/usr/bin/env node
// Lokaler Gesamtlauf: Selbsttests, Manifestprüfung, Browserprojekte, Auswertung.
// QA_PROJECTS wählt nur aus, welche Browser lokal laufen. Weniger als alle drei → Auswertung als Teilprüfung
// (--partial, Exit 3 bei fehlerfreiem Ergebnis), niemals als verbindlicher Freigabelauf.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const ALL = ['chromium', 'firefox', 'webkit'];
const projects = (process.env.QA_PROJECTS || ALL.join(',')).split(',').map((s) => s.trim()).filter(Boolean);
if (!projects.length || projects.some((p) => !ALL.includes(p))) { console.error(`QA_PROJECTS ungültig: ${process.env.QA_PROJECTS}`); process.exit(2); }
fs.rmSync('reports', { recursive: true, force: true });
for (const step of [['tools/selftest-summary.mjs'], ['tools/selftest-manifest.mjs'], ['tools/selftest-ci-gate.mjs'], ['tools/selftest-a11y.mjs'], ['tools/check-manifest.mjs']]) {
  const r = spawnSync('node', step, { stdio: 'inherit' });
  if (r.status !== 0) { console.error(`Abbruch: ${step[0]} fehlgeschlagen`); process.exit(1); }
}
for (const p of projects) {
  console.log(`\n=== Browserprojekt ${p} ===`);
  spawnSync('npx', ['playwright', 'test', `--project=${p}`], { stdio: 'inherit', env: { ...process.env, QA_REPORT_NAME: p } });
}
const isFull = ALL.every((p) => projects.includes(p));
const files = projects.map((p) => `reports/results-${p}.json`);
const r = spawnSync('node', ['tools/qa-summary.mjs', ...(isFull ? [] : [`--partial=${projects.join(',')}`]), ...files], { stdio: 'inherit' });
process.exit(r.status);
