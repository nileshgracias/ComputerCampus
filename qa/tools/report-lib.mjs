// Strukturelle und semantische Validierung von Playwright-JSON-Berichten (QS-WO003-005, nachgebessert QS-INT-003/D-047).
// Grundlage: tatsächliches Format des JSON-Reporters von Playwright 1.63, geprüft an gültigen Originalberichten.
//   Pflicht (immer vorhanden): Wurzel {config, suites, errors, stats}; config.version, config.projects[].{name, retries};
//     stats.{startTime, duration, expected, unexpected, flaky, skipped}; suite.title; spec.{title, ok, tests};
//     test.{projectName, expectedStatus, status, annotations, results}; result.{workerIndex, status, duration, errors,
//     retry, startTime, annotations, attachments, stdout, stderr}; annotation.type.
//   Optional: suite.{file, line, column, specs, suites}; spec.{id, file, line, column, tags}; test.{projectId, timeout};
//     result.{parallelIndex, error, errorLocation}; annotation.{description, location}; error.{message, stack, location,
//     snippet, value, cause}.
// Semantik:
//   - test.status ∈ expected|unexpected|flaky|skipped und aus den Ergebnissen ableitbar; stats zählt je Kategorie.
//   - result.status/expectedStatus ∈ passed|failed|timedOut|skipped|interrupted; result.retry = Index.
//   - passed: keine Fehler; failed/timedOut: mindestens eine Fehlerangabe; skipped: keine Fehler.
//   - Übersprungene Ergebnisse nur bei expectedStatus "skipped" (Laufzeit-Skip) – sonst widersprüchlich;
//     expectedStatus "skipped" erfordert eine Annotation "skip" oder "fixme" und ausschließlich übersprungene Ergebnisse.
//   - spec.ok = kein Test "unexpected". Projekt-ID (falls vorhanden) = Projektname.
//   - Bekannte Annotationen: "info" (Text), "a11y-capture" (JSON {browser = Projekt, state, findings[]}).
export const RESULT_STATUSES = new Set(['passed', 'failed', 'timedOut', 'skipped', 'interrupted']);
export const TEST_STATUSES = new Set(['expected', 'unexpected', 'flaky', 'skipped']);
const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const isInt = (n) => Number.isInteger(n);
const isNonNegInt = (n) => isInt(n) && n >= 0;
const isNonNegNum = (n) => typeof n === 'number' && Number.isFinite(n) && n >= 0;
const isStr = (s) => typeof s === 'string';
const isDate = (s) => isStr(s) && !Number.isNaN(Date.parse(s));
const safe = (v) => { try { return JSON.stringify(v)?.slice(0, 60); } catch { return String(v).slice(0, 60); } };

export function derivedTestStatus(t) {
  const rs = t.results;
  if (rs.length === 0 || rs.every((r) => r.status === 'skipped')) return 'skipped';
  const last = rs[rs.length - 1].status;
  if (last === t.expectedStatus) return rs.length > 1 ? 'flaky' : 'expected';
  return 'unexpected';
}

/** Fehlerobjekt (TestError): Objekt mit message/stack als Text, optional location/snippet/value. */
function checkError(e, where, E) {
  if (!isObj(e)) { E(`${where}: Fehlerobjekt ist kein Objekt (${safe(e)})`); return; }
  if (!('message' in e) && !('stack' in e) && !('value' in e)) E(`${where}: Fehlerobjekt ohne message/stack/value`);
  for (const k of ['message', 'stack', 'snippet', 'value']) if (k in e && !isStr(e[k])) E(`${where}: ${k} ist kein Text (${safe(e[k])})`);
  if ('location' in e && !isObj(e.location)) E(`${where}: location ist kein Objekt`);
}

/** Annotation: {type: Text, description?: Text, location?: Objekt}; bekannte Typen inhaltlich geprüft. */
function checkAnnotation(a, where, project, E) {
  if (!isObj(a)) { E(`${where}: Annotation ist kein Objekt (${safe(a)})`); return; }
  if (!isStr(a.type) || !a.type) E(`${where}: Annotation ohne type`);
  if ('description' in a && !isStr(a.description)) E(`${where}: Annotation-description ist kein Text (${safe(a.description)})`);
  if ('location' in a && !isObj(a.location)) E(`${where}: Annotation-location ist kein Objekt`);
  if (a.type === 'info' && !isStr(a.description)) E(`${where}: info-Annotation ohne Text`);
  if (a.type === 'a11y-capture') {
    let c = null;
    try { c = JSON.parse(a.description); } catch { E(`${where}: a11y-capture ist kein gültiges JSON`); return; }
    if (!isObj(c) || c.browser !== project || !isStr(c.state) || !Array.isArray(c.findings) || !c.findings.every(isStr)) E(`${where}: a11y-capture inhaltlich ungültig oder anderem Projekt zugeordnet`);
  }
}

/**
 * Validiert einen Bericht vollständig. Rückgabe { errors[], tests[] }. Bei jedem Fehler ist der Bericht insgesamt
 * abzulehnen; tests sind dann nicht zu verwenden. Wirft nie (interne Fehler werden als Befund gemeldet).
 */
export function validateReport(j, label, { expectedRetries = 0 } = {}) {
  const errors = []; const tests = [];
  const E = (m) => errors.push(`${label}: ${m}`);
  try {
    if (!isObj(j)) { E('Wurzel ist kein Objekt'); return { errors, tests }; }
    if (!isObj(j.config)) E('config fehlt oder ist kein Objekt');
    if (!Array.isArray(j.suites)) E('suites fehlt oder ist kein Array');
    if (!isObj(j.stats)) E('stats fehlt oder ist kein Objekt');
    if (!Array.isArray(j.errors)) E('errors fehlt oder ist kein Array');
    if (errors.length) return { errors, tests };
    // config
    if (!isStr(j.config.version) || !j.config.version) E('config.version fehlt oder ist kein Text');
    if (!Array.isArray(j.config.projects) || !j.config.projects.length) E('config.projects fehlt oder ist leer');
    else for (const [i, p] of j.config.projects.entries()) {
      if (!isObj(p) || !isStr(p.name) || !p.name) { E(`config.projects[${i}] ohne name`); continue; }
      if (p.retries !== expectedRetries) E(`Projekt ${p.name}: retries=${safe(p.retries)} (erwartet ${expectedRetries})`);
    }
    // stats
    if (!isDate(j.stats.startTime)) E(`stats.startTime fehlt oder ist kein Zeitstempel (${safe(j.stats.startTime)})`);
    if (!isNonNegNum(j.stats.duration)) E(`stats.duration fehlt oder ist keine nichtnegative Zahl (${safe(j.stats.duration)})`);
    for (const k of ['expected', 'unexpected', 'flaky', 'skipped']) if (!isNonNegInt(j.stats[k])) E(`stats.${k} fehlt oder ist keine nichtnegative Ganzzahl (${safe(j.stats[k])})`);
    for (const [i, e] of j.errors.entries()) checkError(e, `errors[${i}]`, E);
    const counts = { expected: 0, unexpected: 0, flaky: 0, skipped: 0 };
    const walk = (s, where) => {
      if (!isObj(s)) { E(`${where}: Suite ist kein Objekt`); return; }
      if (!isStr(s.title)) E(`${where}: Suite ohne title`);
      if ('file' in s && !isStr(s.file)) E(`${where}: file ist kein Text`);
      for (const k of ['line', 'column']) if (k in s && !isNonNegInt(s[k])) E(`${where}: ${k} ist keine Ganzzahl`);
      if ('suites' in s && !Array.isArray(s.suites)) E(`${where}: suites ist kein Array`);
      if ('specs' in s && !Array.isArray(s.specs)) E(`${where}: specs ist kein Array`);
      (Array.isArray(s.suites) ? s.suites : []).forEach((c, i) => walk(c, `${where}/suites[${i}]`));
      for (const [si, sp] of (Array.isArray(s.specs) ? s.specs : []).entries()) {
        const w = `${where}/specs[${si}]`;
        if (!isObj(sp)) { E(`${w}: Spec ist kein Objekt`); continue; }
        if (!isStr(sp.title) || !sp.title) { E(`${w}: Spec ohne title`); continue; }
        if (typeof sp.ok !== 'boolean') E(`${w} "${sp.title}": ok fehlt oder ist kein Boolean`);
        if ('tags' in sp && (!Array.isArray(sp.tags) || !sp.tags.every(isStr))) E(`${w} "${sp.title}": tags ungültig`);
        for (const k of ['id', 'file']) if (k in sp && !isStr(sp[k])) E(`${w} "${sp.title}": ${k} ist kein Text`);
        if (!Array.isArray(sp.tests) || sp.tests.length === 0) { E(`${w} "${sp.title}": tests fehlt oder ist leer`); continue; }
        let anyUnexpected = false;
        for (const [ti, t] of sp.tests.entries()) {
          const tw = `"${sp.title}" tests[${ti}]`;
          if (!isObj(t)) { E(`${tw}: Test ist kein Objekt`); continue; }
          if (!isStr(t.projectName) || !t.projectName) { E(`${tw}: projectName fehlt`); continue; }
          if ('projectId' in t && t.projectId !== t.projectName) E(`${tw}: projectId ${safe(t.projectId)} ≠ projectName ${t.projectName}`);
          if ('timeout' in t && !isNonNegNum(t.timeout)) E(`${tw}: timeout ungültig`);
          if (!RESULT_STATUSES.has(t.expectedStatus)) E(`${tw}: ungültiger expectedStatus ${safe(t.expectedStatus)}`);
          if (!TEST_STATUSES.has(t.status)) E(`${tw}: ungültiger Teststatus ${safe(t.status)}`);
          if (!Array.isArray(t.annotations)) E(`${tw}: annotations fehlt oder ist kein Array`);
          else t.annotations.forEach((a, ai) => checkAnnotation(a, `${tw} annotations[${ai}]`, t.projectName, E));
          if (!Array.isArray(t.results)) { E(`${tw}: results ist kein Array`); continue; }
          let resultsOk = true;
          for (const [ri, r] of t.results.entries()) {
            const rw = `${tw} results[${ri}]`;
            if (!isObj(r)) { E(`${rw}: kein Objekt`); resultsOk = false; continue; }
            if (!RESULT_STATUSES.has(r.status)) { E(`${rw}: unbekannter Ergebniszustand ${safe(r.status)}`); resultsOk = false; }
            if (r.retry !== ri) E(`${rw}: retry=${safe(r.retry)} passt nicht zur Reihenfolge`);
            if (!isNonNegNum(r.duration)) E(`${rw}: duration fehlt oder ist keine nichtnegative Zahl (${safe(r.duration)})`);
            if (!isDate(r.startTime)) E(`${rw}: startTime fehlt oder ist kein Zeitstempel`);
            if (!isInt(r.workerIndex) || r.workerIndex < -1) E(`${rw}: workerIndex ungültig (${safe(r.workerIndex)})`);
            if ('parallelIndex' in r && (!isInt(r.parallelIndex) || r.parallelIndex < -1)) E(`${rw}: parallelIndex ungültig`);
            for (const k of ['errors', 'annotations', 'attachments', 'stdout', 'stderr']) if (!Array.isArray(r[k])) E(`${rw}: ${k} fehlt oder ist kein Array`);
            if (Array.isArray(r.errors)) r.errors.forEach((e, ei) => checkError(e, `${rw} errors[${ei}]`, E));
            if ('error' in r) checkError(r.error, `${rw} error`, E);
            if (Array.isArray(r.annotations)) r.annotations.forEach((a, ai) => checkAnnotation(a, `${rw} annotations[${ai}]`, t.projectName, E));
            const nErr = (Array.isArray(r.errors) ? r.errors.length : 0) + ('error' in r ? 1 : 0);
            if (r.status === 'passed' && nErr) E(`${rw}: Ergebnis "passed" enthält Fehlerangaben (widersprüchlich)`);
            if ((r.status === 'failed' || r.status === 'timedOut') && !nErr) E(`${rw}: Ergebnis "${r.status}" ohne Fehlerangabe (widersprüchlich)`);
            if (r.status === 'skipped' && nErr) E(`${rw}: übersprungenes Ergebnis mit Fehlerangaben (widersprüchlich)`);
            if (r.status === 'skipped' && t.expectedStatus !== 'skipped') E(`${rw}: übersprungenes Ergebnis bei expectedStatus "${t.expectedStatus}" (widersprüchlich)`);
          }
          if (t.results.length > 1 + expectedRetries) E(`${tw}: ${t.results.length} Ergebnisse trotz retries=${expectedRetries} (Wiederholungsversuche)`);
          if (t.expectedStatus === 'skipped') {
            if (t.results.some((r) => isObj(r) && r.status !== 'skipped')) E(`${tw}: expectedStatus "skipped", aber nicht übersprungene Ergebnisse (widersprüchlich)`);
            if (Array.isArray(t.annotations) && !t.annotations.some((a) => isObj(a) && (a.type === 'skip' || a.type === 'fixme'))) E(`${tw}: expectedStatus "skipped" ohne skip/fixme-Annotation`);
          }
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
  } catch (e) {
    E(`interner Fehler bei der Validierung (kontrolliert abgefangen): ${e?.message || e}`);
  }
  return { errors, tests };
}

/** Kennzahlen eines gültigen Berichts für die Konsistenzprüfung des CI-Gates. */
export function reportFigures(j) {
  return { expected: j.stats.expected, unexpected: j.stats.unexpected, flaky: j.stats.flaky, skipped: j.stats.skipped, globalErrors: j.errors.length, startTime: j.stats.startTime };
}
