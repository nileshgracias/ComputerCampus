#!/usr/bin/env node
// Selbsttest der Barrierefreiheits-Regression (D-029/D-039): Vergleich konkreter Befunde und Schutz der Referenz.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { sha256, BINDING_PROJECTS } from './manifest-lib.mjs';
import { STATES, SCHEMA, compareFindings, validateBaseline, loadBaselineChecked, fingerprintsOf } from './a11y-lib.mjs';

const res = []; let n = 0;
const check = (name, ok, detail = '') => { res.push(ok); console.log(`[${ok ? 'PASS' : 'FAIL'}] ${String(++n).padStart(2)} ${name}${detail ? ` – ${detail}` : ''}`); };
const A = 'color-contrast|serious|.locked:nth-child(2) > p';
const B = 'color-contrast|serious|#keyboard-link';
const C = 'label|critical|#name-input';
const D = 'link-name|serious|footer > a';
const base = [A, B, C];
// Pflichtfälle laut Auftrag
let r = compareFindings(base, [A, B, C]);
check('1 Unveränderter Altbestand → keine neuen Befunde (bestanden)', r.added.length === 0 && r.fixed.length === 0, JSON.stringify(r));
r = compareFindings(base, [A]);
check('2 Reduzierter Altbestand ohne neue Verstöße → bestanden, behobene nur als Hinweis', r.added.length === 0 && r.fixed.length === 2, `behoben: ${r.fixed.join(' ; ')}`);
r = compareFindings(base, [A, B, C, D]);
check('3 Zusätzlicher schwerwiegender Verstoß → rot', r.added.length === 1 && r.added[0] === D, `neu: ${r.added.join(' ; ')}`);
r = compareFindings(base, [A, B, D]);
check('4 Neuer Verstoß bei unveränderter Gesamtanzahl (anderer behoben) → rot', base.length === 3 && r.added.length === 1 && r.added[0] === D && r.fixed[0] === C, `Anzahl ${base.length}→3, neu ${r.added}, behoben ${r.fixed}`);
// 6 (QS-INT-002) Veränderte Zuordnung bei gleicher Anzahl: Schweregrad, Regel, Browser/Zustand
const Aimp = A.replace('|serious|', '|critical|');
r = compareFindings(base, [Aimp, B, C]);
check('6a Veränderter Schweregrad bei gleicher Anzahl → neuer Befund (rot)', r.added.length === 1 && r.added[0] === Aimp, `neu: ${r.added}`);
const Arule = A.replace(/^[^|]+/, 'link-in-text-block');
r = compareFindings(base, [Arule, B, C]);
check('6b Veränderte Regel bei gleicher Anzahl → neuer Befund (rot)', r.added.length === 1 && r.added[0] === Arule, `neu: ${r.added}`);
{ const g2 = JSON.parse(JSON.stringify({ entries: { chromium: { 'start:/': [A] }, firefox: { 'start:/': [] , 'start:/games/': [] } } }));
  const moved = JSON.parse(JSON.stringify(g2)); moved.entries.chromium['start:/'] = []; moved.entries.firefox['start:/games/'] = [A];
  const before = fingerprintsOf(g2); const after = fingerprintsOf(moved);
  const added = [...after].filter((f) => !before.has(f));
  check('6c Verschobene Zuordnung (Browser/Zustand) bei gleicher Anzahl → neue Kennung erkannt', before.size === after.size && added.length === 1 && added[0] === `firefox|start:/games/|${A}`, `neu: ${added}`); }
// 5 Fehlende oder beschädigte Referenz
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-a11y-selftest-'));
const good = { schema: SCHEMA, entries: Object.fromEntries(BINDING_PROJECTS.map((p) => [p, Object.fromEntries(STATES.map((s) => [s.id, s.id === 'start:/' ? [A] : []]))])) };
const goodText = JSON.stringify(good);
const gp = path.join(tmp, 'ok.json'); fs.writeFileSync(gp, goodText);
const expectThrow = async (name, file, sha, needle) => {
  try { await loadBaselineChecked(file, sha); check(name, false, 'kein Fehler geworfen'); }
  catch (e) { check(name, e.message.includes(needle), e.message); }
};
try { const b = await loadBaselineChecked(gp, sha256(goodText)); check('Gültige Referenz wird geladen', !!b.entries.chromium); } catch (e) { check('Gültige Referenz wird geladen', false, e.message); }
await expectThrow('5a Fehlende Referenz → Fehler (rot)', path.join(tmp, 'gibt-es-nicht.json'), 'x', 'fehlt');
const bad = path.join(tmp, 'kaputt.json'); fs.writeFileSync(bad, '{"schema": "cc.a11y');
await expectThrow('5b Beschädigte Referenz (Prüfsumme passt) → Fehler (rot)', bad, sha256('{"schema": "cc.a11y'), 'beschädigt');
const changed = path.join(tmp, 'geaendert.json'); fs.writeFileSync(changed, goodText.replace('[]', `["${D}"]`));
await expectThrow('5c Unautorisiert erweiterte Referenz (Prüfsumme weicht ab) → Fehler (rot)', changed, sha256(goodText), 'verändert oder nicht freigegeben');
const incomplete = JSON.parse(goodText); delete incomplete.entries.webkit['challenge:maus:drag']; const ip = path.join(tmp, 'unvollst.json'); const it = JSON.stringify(incomplete); fs.writeFileSync(ip, it);
await expectThrow('5d Unvollständige Referenz (Zustand fehlt) → Fehler (rot)', ip, sha256(it), 'challenge:maus:drag');
const e1 = validateBaseline({ ...good, entries: { ...good.entries, chromium: { ...good.entries.chromium, 'start:/': ['nur-text'] } } });
check('Ungültige Befundkennung wird erkannt', e1.some((e) => e.includes('ungültiger Befund')), e1[0]);
const e2 = validateBaseline({ ...good, entries: { ...good.entries, edge: {} } });
check('Unbekanntes Browserprojekt in der Referenz wird erkannt', e2.some((e) => e.includes('unbekanntes Browserprojekt edge')), e2[0]);
fs.rmSync(tmp, { recursive: true, force: true });
const badCount = res.filter((x) => !x).length;
console.log(badCount ? `SELBSTTEST BARRIEREFREIHEIT NICHT BESTANDEN (${badCount} von ${res.length})` : `SELBSTTEST BARRIEREFREIHEIT BESTANDEN (${res.length} Fälle)`);
process.exit(badCount ? 1 : 0);
