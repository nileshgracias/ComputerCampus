#!/usr/bin/env node
// Erzeugt qa-manifest.json aus "playwright test --list". Änderungen am Manifest sind im Review zu prüfen:
// Das Manifest legt fest, welche Pflichtprüfungen erwartet werden. Fehlt eine davon im Lauf → Fehlschlag.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { validateManifest } from './manifest-lib.mjs';
const json = JSON.parse(execFileSync('npx', ['playwright', 'test', '--list', '--reporter=json', '--project=chromium'], { encoding: 'utf8', maxBuffer: 64e6, env: { ...process.env, QA_REPORT_NAME: 'list' } }));
const titles = [];
const walk = (s) => { (s.suites || []).forEach(walk); (s.specs || []).forEach((sp) => titles.push({ title: sp.title, file: s.file || sp.file })); };
json.suites.forEach(walk);
const tests = titles.map(({ title, file }) => ({ title, ...(/06-repo/.test(file || '') ? { projects: 'chromium-only' } : {}) }));
const dup = titles.map((t) => t.title).filter((t, i, a) => a.indexOf(t) !== i);
if (dup.length) { console.error(`Doppelte Testtitel: ${[...new Set(dup)].join(' | ')}`); process.exit(1); }
const manifest = { requiredProjects: ['chromium', 'firefox', 'webkit'], tests };
const errs = validateManifest(manifest);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
fs.writeFileSync('qa-manifest.json', JSON.stringify(manifest, null, 1) + '\n');
console.log(`${tests.length} Prüfungen im Manifest`);
