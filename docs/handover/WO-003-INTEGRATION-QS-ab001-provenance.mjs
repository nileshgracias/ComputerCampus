#!/usr/bin/env node
// QS-INT-002 (D-047): Herkunftsprüfung des Barrierefreiheits-Altbestands AB-001.
// Leitet die Befundkennungen unabhängig aus den Original-Jobprotokollen des Erfassungslaufs 48933683990 ab
// (Zeilen "A11Y-CAPTURE {...}", geschrieben von tools/print-a11y-captures.mjs aus den Rohberichten) und vergleicht sie
// mit qa/a11y-baseline.json am festen Referenzcommit.
// Protokolle beschaffen (lesend):  gh api repos/nileshgracias/ComputerCampus/actions/jobs/<job-id>/logs > log-<browser>.txt
//   Job-IDs Lauf 48933683990: chromium 150501810786, firefox 150501810718, webkit 150501810760
// Aufruf aus dem Repository-Wurzelverzeichnis:
//   node docs/handover/WO-003-INTEGRATION-QS-ab001-provenance.mjs log-chromium.txt log-firefox.txt log-webkit.txt
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const REF = '76575b053cf01b6e53b2c2ff84a6ddc779d09823';
const CAPTURE_COMMIT = '2895359cdf9c92265484322c925f23cf23063cc4';
const APP = ['index.html', 'js/app.js', 'css/style.css', 'games/index.html', 'games/maus/index.html', 'games/touchpad/index.html', 'games/tastatur/index.html', 'games/tipp-rennen/index.html'];
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
let fail = 0; const ok = (c, m) => { console.log(`[${c ? 'PASS' : 'FAIL'}] ${m}`); if (!c) fail++; };

const derived = {};
for (const f of process.argv.slice(2)) {
  const text = fs.readFileSync(f, 'utf8');
  console.log(`Protokoll ${f}: ${Buffer.byteLength(text)} Byte, SHA-256 ${sha(text)}`);
  for (const line of text.split('\n')) {
    const m = line.match(/A11Y-CAPTURE (\{.*\})\s*$/);
    if (!m) continue;
    const c = JSON.parse(m[1]);
    const k = `${c.browser}|${c.state}`;
    ok(!(k in derived), `Erfassung ${k} eindeutig`);
    derived[k] = [...new Set(c.findings)].sort();
  }
}
const refText = execFileSync('git', ['show', `${REF}:qa/a11y-baseline.json`], { encoding: 'utf8' });
console.log(`Referenz ${REF}:qa/a11y-baseline.json SHA-256 ${sha(refText)}`);
const ref = JSON.parse(refText);
ok(ref.source?.ciRun === '48933683990', `Referenz nennt Erfassungslauf 48933683990 (${ref.source?.ciRun})`);
ok(ref.source?.commit === CAPTURE_COMMIT, `Referenz nennt Erfassungscommit ${CAPTURE_COMMIT.slice(0, 7)} (${String(ref.source?.commit).slice(0, 7)})`);
let n = 0; let mism = 0;
for (const [b, states] of Object.entries(ref.entries)) for (const [s, list] of Object.entries(states)) {
  n++; const k = `${b}|${s}`;
  const same = JSON.stringify(derived[k]) === JSON.stringify(list);
  if (!same) { mism++; console.log(`  Abweichung ${k}: Protokoll ${JSON.stringify(derived[k])} ≠ Referenz ${JSON.stringify(list)}`); }
}
ok(Object.keys(derived).length === n, `Anzahl Erfassungen im Protokoll (${Object.keys(derived).length}) = Zustände in der Referenz (${n})`);
ok(mism === 0, `Alle ${n} Browser/Zustands-Einträge der Referenz identisch mit den Original-Protokollen (Abweichungen: ${mism})`);
const total = Object.values(ref.entries).flatMap((s) => Object.values(s)).flat().length;
console.log(`Befundkennungen gesamt: ${total}`);
for (const f of APP) {
  const a = execFileSync('git', ['rev-parse', `${CAPTURE_COMMIT}:${f}`], { encoding: 'utf8' }).trim();
  const b = execFileSync('git', ['rev-parse', `${REF}:${f}`], { encoding: 'utf8' }).trim();
  ok(a === b, `Anwendungsdatei ${f} im Erfassungscommit und in der Referenz identisch (${a.slice(0, 12)})`);
}
console.log(fail ? `HERKUNFTSPRÜFUNG AB-001 NICHT BESTANDEN (${fail})` : 'HERKUNFTSPRÜFUNG AB-001 BESTANDEN');
process.exit(fail ? 1 : 0);
