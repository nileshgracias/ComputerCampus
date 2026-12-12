// Strukturelle und semantische Validierung von Playwright-JSON-Berichten (QS-WO003-005, Playwright 1.63).
// Semantik (Playwright JSON-Reporter):
//  - test.status ∈ expected | unexpected | flaky | skipped; stats.{expected,unexpected,flaky,skipped} zählen genau diese.
//  - test.expectedStatus / result.status ∈ passed | failed | timedOut | skipped | interrupted; result.retry = Index.
//  - skipped: keine Ergebnisse oder alle Ergebnisse "skipped"; expected: genau ein Ergebnis = expectedStatus;
//    flaky: mehrere Ergebnisse, letztes = expectedStatus; unexpected: letztes ≠ expectedStatus.
//  - spec.ok = keiner seiner Tests ist "unexpected".
export const RESULT_STATUSES = new Set(['passed', 'failed', 'timedOut', 'skipped', 'interrupted']);
export const TEST_STATUSES = new Set(['expected', 'unexpected', 'flaky', 'skipped']);
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
const isNonNegInt = (n) => Number.isInteger(n) && n >= 0;

export function derivedTestStatus(t) {
  const rs = t.results;
  if (rs.length === 0 || rs.every((r) => r.status === 'skipped')) return 'skipped';
  const last = rs[rs.length - 1].status;
  if (last === t.expectedStatus) return rs.length > 1 ? 'flaky' : 'expected';
  return 'unexpected';
}

/**
 * Validiert einen Bericht. Rückgabe { errors[], tests[] }. Bei strukturellen Fehlern sind tests unvollständig und der
 * Bericht ist abzulehnen. tests: { project, title, specOk, test } für die weitere Auswertung.
 */
export function validateReport(j, label, { expectedRetries = 0 } = {}) {
  const errors = [];
  const tests = [];
  const E = (m) => errors.push(`${label}: ${m}`);
  if (!isObj(j)) { E('Wurzel ist kein Objekt'); return { errors, tests }; }
  if (!isObj(j.config)) E('config fehlt oder ist kein Objekt');
  if (!Array.isArray(j.suites)) E('suites fehlt oder ist kein Array');
  if (!isObj(j.stats)) E('stats fehlt oder ist kein Objekt');
  if ('errors' in j && !Array.isArray(j.errors)) E('errors ist kein Array');
  if (errors.length) return { errors, tests };
  // Konfiguration: Wiederholungen müssen abgeschaltet sein
  if (Array.isArray(j.config.projects)) for (const p of j.config.projects) {
    if (isObj(p) && 'retries' in p && p.retries !== expectedRetries) E(`Projekt ${p.name}: retries=${p.retries} (erwartet ${expectedRetries})`);
  }
  for (const k of ['expected', 'unexpected', 'flaky', 'skipped']) if (!isNonNegInt(j.stats[k])) E(`stats.${k} fehlt oder ist keine nichtnegative Ganzzahl (${JSON.stringify(j.stats[k])})`);
  for (const [i, e] of (j.errors || []).entries()) if (!isObj(e) || typeof e.message !== 'string') E(`errors[${i}] ohne message`);
  const counts = { expected: 0, unexpected: 0, flaky: 0, skipped: 0 };
  const walk = (s, where) => {
    if (!isObj(s)) { E(`${where}: Suite ist kein Objekt`); return; }
    if (typeof s.title !== 'string') E(`${where}: Suite ohne title`);
    if ('suites' in s && !Array.isArray(s.suites)) E(`${where}: suites ist kein Array`);
    if ('specs' in s && !Array.isArray(s.specs)) E(`${where}: specs ist kein Array`);
    (Array.isArray(s.suites) ? s.suites : []).forEach((c, i) => walk(c, `${where}/suites[${i}]`));
    for (const [si, sp] of (Array.isArray(s.specs) ? s.specs : []).entries()) {
      const w = `${where}/specs[${si}]`;
      if (!isObj(sp)) { E(`${w}: Spec ist kein Objekt`); continue; }
      if (typeof sp.title !== 'string' || !sp.title) { E(`${w}: Spec ohne title`); continue; }
      if (!Array.isArray(sp.tests) || sp.tests.length === 0) { E(`${w} "${sp.title}": tests fehlt oder ist leer`); continue; }
      if ('ok' in sp && typeof sp.ok !== 'boolean') E(`${w} "${sp.title}": ok ist kein Boolean`);
      let anyUnexpected = false;
      for (const [ti, t] of sp.tests.entries()) {
        const tw = `"${sp.title}" tests[${ti}]`;
        if (!isObj(t)) { E(`${tw}: Test ist kein Objekt`); continue; }
        if (typeof t.projectName !== 'string' || !t.projectName) { E(`${tw}: projectName fehlt`); continue; }
        if (!RESULT_STATUSES.has(t.expectedStatus)) E(`${tw}: ungültiger expectedStatus ${JSON.stringify(t.expectedStatus)}`);
        if (!TEST_STATUSES.has(t.status)) E(`${tw}: ungültiger Teststatus ${JSON.stringify(t.status)}`);
        if (!Array.isArray(t.results)) { E(`${tw}: results ist kein Array`); continue; }
        if ('annotations' in t && !Array.isArray(t.annotations)) E(`${tw}: annotations ist kein Array`);
        let resultsOk = true;
        for (const [ri, r] of t.results.entries()) {
          if (!isObj(r)) { E(`${tw} results[${ri}]: kein Objekt`); resultsOk = false; continue; }
          if (!RESULT_STATUSES.has(r.status)) { E(`${tw} results[${ri}]: unbekannter Ergebniszustand ${JSON.stringify(r.status)}`); resultsOk = false; }
          if ('retry' in r && r.retry !== ri) E(`${tw} results[${ri}]: retry=${JSON.stringify(r.retry)} passt nicht zur Reihenfolge`);
          if ('annotations' in r && !Array.isArray(r.annotations)) E(`${tw} results[${ri}]: annotations ist kein Array`);
        }
        if (t.results.length > 1 + expectedRetries) E(`${tw}: ${t.results.length} Ergebnisse trotz retries=${expectedRetries} (Wiederholungsversuche)`);
        if (resultsOk && TEST_STATUSES.has(t.status) && RESULT_STATUSES.has(t.expectedStatus)) {
          const d = derivedTestStatus(t);
          if (d !== t.status) E(`${tw}: Teststatus "${t.status}" widerspricht den Ergebnissen (abgeleitet "${d}")`);
        }
        if (TEST_STATUSES.has(t.status)) counts[t.status]++;
        if (t.status === 'unexpected') anyUnexpected = true;
        tests.push({ project: t.projectName, title: sp.title, test: t });
      }
      if (typeof sp.ok === 'boolean' && sp.ok === anyUnexpected) E(`"${sp.title}": spec.ok=${sp.ok} widerspricht den Teststatus`);
    }
  };
  j.suites.forEach((s, i) => walk(s, `suites[${i}]`));
  for (const k of Object.keys(counts)) if (isNonNegInt(j.stats[k]) && j.stats[k] !== counts[k]) E(`stats.${k}=${j.stats[k]}, enthalten sind ${counts[k]} Tests mit Status "${k}"`);
  if (tests.length === 0) E('Bericht enthält keine Testergebnisse');
  return { errors, tests };
}
