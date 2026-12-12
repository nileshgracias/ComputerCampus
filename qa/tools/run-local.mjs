#!/usr/bin/env node
// Lokaler Gesamtlauf: Selbsttest, alle verfügbaren Browserprojekte, Auswertung.
// Nicht installierte Browser werden NICHT übersprungen-als-bestanden: Sie fehlen im Bericht und machen den
// Gesamtstatus rot, sofern sie in QA_REQUIRED_PROJECTS (Standard: alle drei) gefordert sind.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const projects = (process.env.QA_PROJECTS || 'chromium,firefox,webkit').split(',');
fs.rmSync('reports', { recursive: true, force: true });
let r = spawnSync('node', ['tools/selftest-summary.mjs'], { stdio: 'inherit' });
if (r.status !== 0) process.exit(1);
for (const p of projects) {
  console.log(`\n=== Browserprojekt ${p} ===`);
  spawnSync('npx', ['playwright', 'test', `--project=${p}`], { stdio: 'inherit', env: { ...process.env, QA_REPORT_NAME: p } });
}
const files = fs.existsSync('reports') ? fs.readdirSync('reports').filter((f) => /^results-.*\.json$/.test(f)).map((f) => `reports/${f}`) : [];
r = spawnSync('node', ['tools/qa-summary.mjs', ...files], { stdio: 'inherit' });
process.exit(r.status);
