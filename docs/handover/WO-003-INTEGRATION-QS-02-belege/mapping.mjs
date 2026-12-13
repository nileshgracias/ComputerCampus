import fs from 'node:fs';
const out = JSON.parse(fs.readFileSync('/tmp/qs02-map/names.json', 'utf8'));
const renamed = { // Umbenennung in der Nachbesserung D-047 (8e44d82), Inhalt dort angepasst
  'A Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (belegter Prüfbericht und Entscheidung auf main nennen ID) → gültig': 'A Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (Prüfdatei nennt ID) → gültig',
  'A Bestätigung verweist auf Prüfbericht/Entscheidung ohne diese Änderungs-ID → Verstoß': 'A Bestätigung verweist auf Prüfdatei ohne Änderungs-ID → Verstoß',
  'B A11Y-1 Unautorisierte Erweiterung (nur Datei) → Verstoß': 'B Barrierefreiheits-Referenz unautorisiert erweitert → Verstoß (Prüfsumme)',
};
const changes = {
  summary: { '*': 'Fixture an Typdefinition angepasst (config.projects vollständig, suite.line/column, spec.id/file/line/column; Erwartung unverändert)' },
  'ci-gate': { '*': 'Fixture an Typdefinition angepasst (Erwartung unverändert)', 'INT-004 N5d Bericht außerhalb des Job-Zeitfensters (aus anderem Lauf)': 'Fixture angepasst; erwartete Meldung „vor dem Jobbeginn“ statt „außerhalb des Job-Zeitfensters“ (genauere B03-Meldung, Exit unverändert 1)' },
  manifest: {
    'A Pflichtprüfung entfernt, Prüfung durch Kim bestätigt (belegter Prüfbericht und Entscheidung auf main nennen ID) → gültig': 'Beleg nennt nun den kanonischen Datensatzhash (bind: true, Regel D-048); Erwartung unverändert gültig',
    'A INT-001 Ersetzung Pflicht→Pflicht mit belegter Bestätigung → gültig': 'Beleg nennt nun den kanonischen Datensatzhash (bind: true, Regel D-048); Erwartung unverändert gültig',
    'B Push 2: auch die Integrationsreferenz 76575b0 meldet den Wegfall': 'erwartete Meldung ergänzt um „an den Datensatz gebundene“ (Exit unverändert 1)',
    'B Wegfall einer bei der Integration ergänzten Pflichtprüfung → Verstoß gegenüber 76575b0': 'erwartete Meldung ergänzt um „an den Datensatz gebundene“ (Exit unverändert 1)',
    'B Beleg-Commit nicht auf main (Integrationsbranch) → Verstoß': 'erwartete Meldung nennt die vollständige SHA (Klarstellung D-049; Exit unverändert 1)',
  },
  a11y: {},
};
const label = { summary: 'selftest-summary', 'ci-gate': 'selftest-ci-gate', manifest: 'selftest-manifest', a11y: 'selftest-a11y' };
const newTag = (n) => /B01|INT-001.*Bindung/.test(n) ? 'neu (B01)' : /B02/.test(n) ? 'neu (B02)' : /B03/.test(n) ? 'neu (B03)' : 'neu';
const lines = ['# WO-003-INTEGRATION-QS-02 – Einzelfallzuordnung der Selbsttests', '',
  'Erzeugt aus den Konsolenausgaben der vier Selbsttests an 76575b0 (Ausgangsbestand 132), 9060168 (213 = 132 + 81) und am Abschlussstand. Herkunft: **132** = bereits an 76575b0 vorhanden; **81** = in der Nachbesserung D-047 (8e44d82) ergänzt; **neu (B01/B02/B03)** = in diesem Auftrag ergänzt. Alle Fälle bestanden.', ''];
const totals = {};
for (const f of ['summary', 'ci-gate', 'manifest', 'a11y']) {
  const a = out[`76575/${f}`], b = out[`before/${f}`], c = out[`now/${f}`];
  lines.push(`## ${label[f]} (${a.length} → ${b.length} → ${c.length})`, '', '| Nr | Fall | Herkunft | Änderung in diesem Auftrag |', '|---|---|---|---|');
  let n132 = 0, n81 = 0, nNew = 0;
  c.forEach((name, i) => {
    const old = a.includes(name) || (renamed[name] && a.includes(renamed[name]));
    const in213 = b.includes(name);
    const origin = old ? (renamed[name] ? `132 (an 76575b0: „${renamed[name]}“)` : '132') : in213 ? '81' : newTag(name);
    if (old) n132++; else if (in213) n81++; else nNew++;
    const ch = !in213 ? '–' : (changes[f][name] || changes[f]['*'] || 'unverändert');
    lines.push(`| ${i + 1} | ${name.replace(/\|/g, '\\|')} | ${origin} | ${ch} |`);
  });
  const missing = b.filter((x) => !c.includes(x));
  lines.push('', `Summe: 132er ${n132}, 81er ${n81}, neu ${nNew}; aus 9060168 entfernt: ${missing.length}.`, '');
  totals[f] = { n132, n81, nNew, total: c.length, missing: missing.length };
}
const T = Object.values(totals).reduce((s, x) => ({ n132: s.n132 + x.n132, n81: s.n81 + x.n81, nNew: s.nNew + x.nNew, total: s.total + x.total, missing: s.missing + x.missing }), { n132: 0, n81: 0, nNew: 0, total: 0, missing: 0 });
lines.splice(4, 0, `**Gesamt:** ${T.total} Fälle = ${T.n132} (ursprünglich) + ${T.n81} (D-047) + ${T.nNew} (neu); entfernt: ${T.missing}.`, '');
fs.writeFileSync(process.argv[2], lines.join('\n') + '\n');
console.log(JSON.stringify(totals), JSON.stringify(T));
