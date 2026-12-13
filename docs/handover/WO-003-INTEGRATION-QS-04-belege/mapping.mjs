#!/usr/bin/env node
// WO-003-INTEGRATION-QS-04: Einzelfallzuordnung der Selbsttests 642ab1a (344) → Prüfstand (AP-07, RE-AK-09).
// Zuordnung über die unveränderte Fallnummer (bisherige Fälle behalten ihre Nummer; neue Fälle sind angehängt).
// Aufruf: node mapping.mjs <verzeichnis mit vorher-<w>.txt und nachher-<w>.txt> <ausgabe.md>
import fs from 'node:fs';
const [dir, outFile] = process.argv.slice(2);
const W = ['summary', 'ci-gate', 'manifest', 'a11y'];
const name = (l) => { let s = l.replace(/^\[(PASS|FAIL)\]\s+\d+\s+/, ''); const i = s.indexOf(': Exit '); if (i >= 0) return s.slice(0, i).trim(); const j = s.indexOf(' – '); return (j >= 0 ? s.slice(0, j) : s).trim(); };
const read = (f) => fs.readFileSync(`${dir}/${f}`, 'utf8').split('\n').filter((l) => /^\[(PASS|FAIL)\]/.test(l));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// Begründete Änderungen je Fallnummer (D-054/D-055, K-01, AP-05, Ergänzung AP-07)
const why = { summary: {}, 'ci-gate': {} };
for (const k of range(124, 145)) why.summary[k] = ['umbenannt', 'Gruppe „22 ungültige Typen und Werte“ (vormals „22 falsche Typen“, D-055): Titel nennt Formatfehler bzw. Projektregelverstoß; Meldungsprüfung zusätzlich auf die Ebene ([Format]/[Projektregel]) verschärft. Exit-Erwartung 1 unverändert.'];
for (const [k, m] of [[130, '„repeatEach ist keine positive Ganzzahl“ → „[Format] … repeatEach ist keine Zahl“ (Text "1" verletzt die Typdefinition number)'], [131, '„repeatEach ist keine positive Ganzzahl“ → „[Format] … repeatEach ist negativ“ (Laufzeitregel Playwright 1.63.0)'], [133, '„repeatEach ist keine positive Ganzzahl“ → „[Format] … repeatEach ist keine Zahl“ (null verletzt die Typdefinition number)']])
  why.summary[k] = ['umbenannt, Meldung geändert', `Erwartete Meldung nach K-04 neu eingeordnet: ${m}. Exit-Erwartung 1 unverändert, Prüfziel (kontrollierte Ablehnung mit feldbezogener Meldung) erhalten.`];
why.summary[132] = ['umbenannt', 'Wie 124–145; 0,5 ist formal zulässig und wird als [Projektregel] gemeldet (K-04). Exit-Erwartung 1 unverändert.'];
why.summary[146] = ['geändert (Erwartung)', 'K-01: repeatEach = 2 ist formal gültig, im regulären Pflichtlauf aber ein Projektregelverstoß; Erwartung Exit 0 → 1 mit Meldung „[Projektregel] … repeatEach=2 ≠ erwarteter Wert 1“. Die positive Variante für ausdrücklich aktivierte Stabilitätsläufe prüfen QS04-R08/R13 (Exit 4).'];
for (const k of range(57, 64)) why['ci-gate'][k] = ['geändert (Fixture, Titel)', 'AP-05: Ausgangslage jetzt vollständig grüner Berichtssatz (alle drei Browser bestanden, Exitcode 0) mit positiver Kontrolle je Fall (Exit 0) vor dem Entfernen genau eines Pflichtfelds; Titel an den Prüfgegenstand angepasst; Meldungsprüfung mit Ebene [Format]. Das bisherige Prüfziel (reguläre Anwendungsfehler in chromium/webkit) bleibt als Fälle 69–76 erhalten.'];
const L = ['# WO-003-INTEGRATION-QS-04 – Einzelfallzuordnung der Selbsttests', '',
  'Grundlage: Konsolenausgaben der vier Selbsttests am Ausgangscommit 642ab1a59cf8544fdc1a479d8614897d69a7094c (344 Fälle) und am Prüfstand. Bisherige Fälle behalten ihre Nummer; neue Fälle sind angehängt. Herkunft: **344** = am Ausgangscommit vorhanden; **neu (QS-04)** = in diesem Auftrag ergänzt.',
  '', 'Fixture-Änderung ohne Erwartungsänderung: Die synthetischen Berichte in selftest-summary und selftest-ci-gate tragen seit QS-04 echte Playwright-1.63.0-Test-IDs (spec.id über `playwrightTestId`, K-05) statt Platzhaltern wie `id-F-01`. Ohne diese Anpassung wären alle positiven Fälle als „Ausführung nicht eindeutig identifizierbar“ abgelehnt worden; Eingaben und Erwartungen der Fälle bleiben sonst gleich.', ''];
const T = { kept: 0, renamed: 0, changed: 0, neu: 0, removed: 0, total: 0, fail: 0 };
const body = [];
for (const w of W) {
  const al = read(`vorher-${w}.txt`); const a = al.map(name); const bl = read(`nachher-${w}.txt`); const b = bl.map(name);
  body.push(`## selftest-${w} (${a.length} → ${b.length})`, '', '| Nr | Fall (Prüfstand) | Herkunft | Änderung / Begründung | Ergebnis |', '|---|---|---|---|---|');
  b.forEach((n, i) => {
    const nr = i + 1; const ok = bl[i].startsWith('[PASS]'); if (!ok) T.fail++;
    let o, c;
    if (i < a.length) {
      const wh = (why[w] || {})[nr];
      if (wh) { o = `344, ${wh[0]}${a[i] !== n ? ` (vorher: „${a[i]}“)` : ''}`; c = wh[1]; if (wh[0].startsWith('umbenannt') && !wh[0].includes('Meldung')) T.renamed++; else T.changed++; }
      else if (a[i] === n) { o = '344'; c = 'unverändert'; T.kept++; }
      else { o = `344, ABWEICHUNG (vorher: „${a[i]}“)`; c = 'unerwartete Namensänderung'; T.changed++; }
    } else { o = 'neu (QS-04)'; c = '–'; T.neu++; }
    body.push(`| ${nr} | ${n.replace(/\|/g, '\\|')} | ${o} | ${c} | ${ok ? 'bestanden' : 'NICHT bestanden'} |`);
  });
  if (b.length < a.length) T.removed += a.length - b.length;
  T.total += b.length;
  body.push('', `Entfernt ohne Nachfolger: ${b.length < a.length ? a.slice(b.length).join('; ') : 'keine'}.`, '');
}
L.push(`**Gesamt:** ${T.total} Fälle = ${T.kept} unverändert + ${T.renamed} nur umbenannt (Meldungsprüfung um Ebene ergänzt) + ${T.changed} mit geänderter Erwartung, Meldung oder Fixture + ${T.neu} neu; entfernt: ${T.removed}; nicht bestanden: ${T.fail}.`, '', ...body);
fs.writeFileSync(outFile, L.join('\n') + '\n');
console.log(JSON.stringify(T));
