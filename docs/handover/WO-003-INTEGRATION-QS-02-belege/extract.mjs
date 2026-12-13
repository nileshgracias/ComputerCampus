import fs from 'node:fs';
const name = (l) => { let s = l.replace(/^\[(PASS|FAIL)\]\s+\d+\s+/, ''); const i = s.indexOf(': Exit '); if (i >= 0) return s.slice(0, i).trim(); const j = s.indexOf(' – '); return (j >= 0 ? s.slice(0, j) : s).trim(); };
const out = {};
for (const st of ['76575', 'before', 'now']) for (const f of ['summary', 'ci-gate', 'manifest', 'a11y']) {
  out[`${st}/${f}`] = fs.readFileSync(`/tmp/qs02-st/${st}-${f}.txt`, 'utf8').split('\n').filter((l) => /^\[(PASS|FAIL)\]/.test(l)).map(name);
}
for (const f of ['summary', 'ci-gate', 'manifest', 'a11y']) {
  const a = out[`76575/${f}`], b = out[`before/${f}`], c = out[`now/${f}`];
  const dupA = a.filter((x, i) => a.indexOf(x) !== i), dupB = b.filter((x, i) => b.indexOf(x) !== i), dupC = c.filter((x, i) => c.indexOf(x) !== i);
  console.log(`== ${f}: 76575 ${a.length} (dup ${dupA.length}), 9060168 ${b.length} (dup ${dupB.length}), jetzt ${c.length} (dup ${dupC.length})`);
  console.log('  132er nicht in 9060168:', JSON.stringify(a.filter((x) => !b.includes(x))));
  console.log('  9060168 nicht in jetzt:', JSON.stringify(b.filter((x) => !c.includes(x))));
  if (dupC.length) console.log('  Duplikate jetzt:', JSON.stringify(dupC));
}
fs.writeFileSync('/tmp/qs02-map/names.json', JSON.stringify(out));
