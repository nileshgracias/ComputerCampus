#!/usr/bin/env node
// WO-003-INTEGRATION-QS-03: Einzelfallzuordnung der Selbsttests 3aa2cf0 (295) → Abschlussstand (NK-07).
// Aufruf: node mapping.mjs <verzeichnis mit vorher-<w>.txt und nachher-<w>.txt> <ausgabe.md>
import fs from 'node:fs';
const [dir, outFile] = process.argv.slice(2);
const W = ['summary', 'ci-gate', 'manifest', 'a11y'];
const name = (l) => { let s = l.replace(/^\[(PASS|FAIL)\]\s+\d+\s+/, ''); const i = s.indexOf(': Exit '); if (i >= 0) return s.slice(0, i).trim(); const j = s.indexOf(' – '); return (j >= 0 ? s.slice(0, j) : s).trim(); };
const read = (f) => fs.readFileSync(`${dir}/${f}`, 'utf8').split('\n').filter((l) => /^\[(PASS|FAIL)\]/.test(l));
// Fälle, deren Assertion in diesem Auftrag geändert wurde: alter Name → neuer Name, Begründung
const changed = { summary: { 'B02 Positiv: Konfigurationsangaben der Projekte ohne Auswertungseinfluss dürfen fehlen (nur name/retries erforderlich)': ['B02 config.projects[] nur mit name/retries (Restbefund D-051) → abgelehnt',
  'Erwartung umgekehrt (Exit 0 → 1): Der Fall bildete genau die mit D-051 verworfene Abgrenzung ab; Eingabe unverändert (Projekt nur mit name/retries).'] } };
const L = ['# WO-003-INTEGRATION-QS-03 – Einzelfallzuordnung der Selbsttests', '', 'Grundlage: Konsolenausgaben der vier Selbsttests am Ausgangscommit 3aa2cf01e1de53c94e71818b7efeaf6d720698dd (295 Fälle) und am Abschlussstand. Herkunft: **295** = am Ausgangscommit vorhanden (Name gleich); **295, geändert** = Assertion in diesem Auftrag geändert (Begründung angegeben); **neu (QS-03)** = in diesem Auftrag ergänzt. Fixture-Änderungen waren nicht erforderlich (alle Fixtures enthielten seit QS-02 die zehn Projektfelder).', ''];
let T = { kept: 0, changed: 0, neu: 0, removed: 0, total: 0, fail: 0 };
const body = [];
for (const w of W) {
  const a = read(`vorher-${w}.txt`).map(name); const bl = read(`nachher-${w}.txt`); const b = bl.map(name);
  const ch = changed[w] || {}; const succ = Object.fromEntries(Object.entries(ch).map(([o, [n, why]]) => [n, [o, why]]));
  const removed = a.filter((x) => !b.includes(x) && !ch[x]);
  body.push(`## selftest-${w} (${a.length} → ${b.length})`, '', '| Nr | Fall | Herkunft | Änderung / Begründung | Ergebnis |', '|---|---|---|---|---|');
  b.forEach((n, i) => { const res = bl[i].startsWith('[PASS]') ? 'bestanden' : 'NICHT bestanden'; if (!bl[i].startsWith('[PASS]')) T.fail++;
    let o, c;
    if (a.includes(n)) { o = '295'; c = 'unverändert'; T.kept++; } else if (succ[n]) { o = `295, geändert (vorher: „${succ[n][0]}“)`; c = succ[n][1]; T.changed++; } else { o = 'neu (QS-03)'; c = '–'; T.neu++; }
    body.push(`| ${i + 1} | ${n.replace(/\|/g, '\\|')} | ${o} | ${c} | ${res} |`); });
  T.removed += removed.length; T.total += b.length;
  body.push('', `Entfernt ohne Nachfolger: ${removed.length ? removed.join('; ') : 'keine'}.`, '');
}
L.push(`**Gesamt:** ${T.total} Fälle = ${T.kept} unverändert + ${T.changed} geändert + ${T.neu} neu; entfernt: ${T.removed}; nicht bestanden: ${T.fail}.`, '', ...body);
fs.writeFileSync(outFile, L.join('\n') + '\n');
console.log(JSON.stringify(T));
