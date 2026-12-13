// Strukturelle und semantische Validierung von Playwright-JSON-Berichten (QS-WO003-005, nachgebessert QS-INT-003/D-047,
// QS-NP-B02/D-048/D-049, Restbefund config.projects[] QS-NP-B02/D-051/D-052).
// Formatgrundlage (Klarstellung D-049): Playwright-Version laut qa/package-lock.json = PLAYWRIGHT_VERSION (1.63.0);
// offizielle Typdefinitionen node_modules/playwright/types/testReporter.d.ts (JSONReport, JSONReportSuite,
// JSONReportSpec, JSONReportTest, JSONReportError, JSONReportTestResult, JSONReportTestStep, JSONReportSTDIOEntry,
// TestError) und test.d.ts (Location, TestAnnotation, TestStatus); abgeglichen mit realen CI-Berichten aller drei Browser.
//   Pflicht laut Typdefinition (fehlend oder falscher Typ → Bericht ungültig):
//     JSONReport {config, suites, errors: TestError[], stats{startTime, duration, expected, unexpected, flaky, skipped}};
//     config.version (FullConfig.version); config.projects[] mit allen zehn Feldern laut Typdefinition (QS-NP-B02,
//       NK-01 gemäß D-051/D-052): outputDir: string, repeatEach: number, retries: number, metadata: Metadata
//       ({[key: string]: any}), id: string, name: string, testDir: string, testIgnore: string[], testMatch: string[],
//       timeout: number. Fehlt eines, ist der Bericht ungültig. Zulässige Varianten und begründete Einschränkungen:
//       - name: nicht leerer Text; id: Text, gleich name (Playwright 1.63 vergibt id = name, bei doppelten Namen name+Zahl;
//         doppelte Projektnamen wären für die Browserzuordnung mehrdeutig und werden dadurch abgelehnt);
//       - retries: gleich der verbindlichen Wiederholungszahl (0);
//       - repeatEach: Ganzzahl ≥ 1 (Playwright akzeptiert jede Zahl ≥ 0; 0 oder Bruchteile haben für die verbindliche
//         Ausführung jeder Pflichtprüfung keine definierte Bedeutung – begründete Einschränkung, unverändert seit D-047);
//       - timeout: Zahl ≥ 0 (0 = ohne Zeitlimit); metadata: Objekt (kein Array, nicht null), beliebiger Inhalt;
//       - outputDir/testDir: Text (auch leer zulässig); testIgnore/testMatch: Liste von Texten (auch leer; Muster und
//         serialisierte reguläre Ausdrücke wie "/x/i", vgl. serializePatterns im JSON-Reporter).
//       Übrige config-Felder (FullConfig) werden nicht ausgewertet;
//     JSONReportSuite {title, file, column, line, specs}, optional suites;
//     JSONReportSpec {tags: string[], title, ok, tests, id, file, line, column};
//     JSONReportTest {timeout, annotations, expectedStatus, projectName, projectId, results, status};
//     JSONReportTestResult {workerIndex, parallelIndex, status, duration, errors: JSONReportError[], stdout, stderr, retry,
//       startTime, attachments, annotations}, optional shardIndex, error: TestError, errorLocation: Location,
//       steps: JSONReportTestStep[];
//     JSONReportError {message: string, location?: Location};
//     TestError {message?, stack?, value?, snippet?: string, location?: Location, cause?: TestError} (mind. eines von
//       message/stack/value; cause rekursiv, Tiefe begrenzt);
//     Location {file: string, line: Ganzzahl ≥ 0, column: Ganzzahl ≥ 0};
//     JSONReportSTDIOEntry {text: string} | {buffer: string} (genau eine Variante);
//     Attachment {name: string, contentType: string, path?: string, body?: string};
//     TestAnnotation {type: string, description?: string, location?: Location};
//     JSONReportTestStep {title: string, duration: endliche Zahl, subtitle?: string, error?: TestError, steps?: Schritte}.
//   Zusätzliche, in den Typdefinitionen nicht vorgesehene Felder werden nicht abgelehnt (keine pauschale Ablehnung).
// Semantik:
//   - test.status ∈ expected|unexpected|flaky|skipped und aus den Ergebnissen ableitbar; stats zählt je Kategorie.
//   - result.status/expectedStatus ∈ passed|failed|timedOut|skipped|interrupted; result.retry = Index.
//   - passed: keine Fehler; failed/timedOut: mindestens eine Fehlerangabe; skipped: keine Fehler.
//   - Übersprungene Ergebnisse nur bei expectedStatus "skipped" (Laufzeit-Skip) – sonst widersprüchlich;
//     expectedStatus "skipped" erfordert eine Annotation "skip" oder "fixme" und ausschließlich übersprungene Ergebnisse.
//   - spec.ok = kein Test "unexpected". Projekt-ID = Projektname.
//   - Bekannte Annotationen: "info" (Text), "a11y-capture" (JSON {browser = Projekt, state, findings[]}).
export const PLAYWRIGHT_VERSION = '1.63.0';
/** Felder von JSONReport.config.projects[] laut testReporter.d.ts (Playwright 1.63.0). */
export const PROJECT_FIELDS = Object.freeze(['outputDir', 'repeatEach', 'retries', 'metadata', 'id', 'name', 'testDir', 'testIgnore', 'testMatch', 'timeout']);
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

const MAX_CAUSE_DEPTH = 20;
/** Location {file, line, column}. */
function checkLocation(l, where, E) {
  if (!isObj(l)) { E(`${where}: Location ist kein Objekt (${safe(l)})`); return; }
  if (!isStr(l.file) || !l.file) E(`${where}: Location.file fehlt oder ist kein Text (${safe(l.file)})`);
  if (!isNonNegInt(l.line)) E(`${where}: Location.line fehlt oder ist keine nichtnegative Ganzzahl (${safe(l.line)})`);
  if (!isNonNegInt(l.column)) E(`${where}: Location.column fehlt oder ist keine nichtnegative Ganzzahl (${safe(l.column)})`);
}
/** TestError (Wurzel-errors, result.error, step.error, cause). */
function checkError(e, where, E, depth = 0) {
  if (!isObj(e)) { E(`${where}: Fehlerobjekt ist kein Objekt (${safe(e)})`); return; }
  if (!('message' in e) && !('stack' in e) && !('value' in e)) E(`${where}: Fehlerobjekt ohne message/stack/value`);
  for (const k of ['message', 'stack', 'snippet', 'value']) if (k in e && !isStr(e[k])) E(`${where}: ${k} ist kein Text (${safe(e[k])})`);
  if ('location' in e) checkLocation(e.location, `${where} location`, E);
  if ('cause' in e) { if (depth >= MAX_CAUSE_DEPTH) E(`${where}: cause-Kette tiefer als ${MAX_CAUSE_DEPTH}`); else checkError(e.cause, `${where} cause`, E, depth + 1); }
}
/** JSONReportError (Elemente von result.errors): {message: string, location?: Location}. */
function checkReportError(e, where, E) {
  if (!isObj(e)) { E(`${where}: Fehlerobjekt ist kein Objekt (${safe(e)})`); return; }
  if (!isStr(e.message)) E(`${where}: message fehlt oder ist kein Text (${safe(e.message)})`);
  if ('location' in e) checkLocation(e.location, `${where} location`, E);
}
/** JSONReportSTDIOEntry: genau eines von {text: string} | {buffer: string}. */
function checkStdio(x, where, E) {
  if (!isObj(x)) { E(`${where}: Ausgabeeintrag ist kein Objekt (${safe(x)})`); return; }
  const hasText = 'text' in x; const hasBuf = 'buffer' in x;
  if (hasText === hasBuf) E(`${where}: Ausgabeeintrag muss genau eines von text/buffer enthalten`);
  else if (hasText && !isStr(x.text)) E(`${where}: text ist kein Text (${safe(x.text)})`);
  else if (hasBuf && !isStr(x.buffer)) E(`${where}: buffer ist kein Text (${safe(x.buffer)})`);
}
/** Anhang {name, contentType, path?, body?}. */
function checkAttachment(a, where, E) {
  if (!isObj(a)) { E(`${where}: Anhang ist kein Objekt (${safe(a)})`); return; }
  if (!isStr(a.name)) E(`${where}: Anhang-name fehlt oder ist kein Text (${safe(a.name)})`);
  if (!isStr(a.contentType)) E(`${where}: Anhang-contentType fehlt oder ist kein Text (${safe(a.contentType)})`);
  for (const k of ['path', 'body']) if (k in a && !isStr(a[k])) E(`${where}: Anhang-${k} ist kein Text (${safe(a[k])})`);
}
/** JSONReportTestStep (rekursiv). */
function checkStep(st, where, E, depth = 0) {
  if (!isObj(st)) { E(`${where}: Schritt ist kein Objekt (${safe(st)})`); return; }
  if (!isStr(st.title)) E(`${where}: Schritt-title fehlt oder ist kein Text`);
  if (typeof st.duration !== 'number' || !Number.isFinite(st.duration)) E(`${where}: Schritt-duration fehlt oder ist keine endliche Zahl (${safe(st.duration)})`);
  if ('subtitle' in st && !isStr(st.subtitle)) E(`${where}: Schritt-subtitle ist kein Text`);
  if ('error' in st) checkError(st.error, `${where} error`, E);
  if ('steps' in st) { if (!Array.isArray(st.steps)) E(`${where}: steps ist kein Array`); else if (depth >= 50) E(`${where}: Schrittverschachtelung zu tief`); else st.steps.forEach((c, i) => checkStep(c, `${where} steps[${i}]`, E, depth + 1)); }
}
/** TestAnnotation {type, description?, location?}; bekannte Typen inhaltlich geprüft. */
function checkAnnotation(a, where, project, E) {
  if (!isObj(a)) { E(`${where}: Annotation ist kein Objekt (${safe(a)})`); return; }
  if (!isStr(a.type) || !a.type) E(`${where}: Annotation ohne type`);
  if ('description' in a && !isStr(a.description)) E(`${where}: Annotation-description ist kein Text (${safe(a.description)})`);
  if ('location' in a) checkLocation(a.location, `${where} Annotation-location`, E);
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
      // QS-NP-B02 / NK-01 (D-051/D-052): alle zehn Felder laut Typdefinition JSONReport.config.projects[] sind Pflicht.
      for (const k of PROJECT_FIELDS) if (!(k in p)) E(`Projekt ${p.name}: Pflichtfeld ${k} fehlt`);
      for (const k of ['outputDir', 'id', 'testDir']) if (k in p && !isStr(p[k])) E(`Projekt ${p.name}: ${k} ist kein Text`);
      if ('id' in p && isStr(p.id) && p.id !== p.name) E(`Projekt ${p.name}: id ${safe(p.id)} ≠ name`);
      if ('repeatEach' in p && (!isInt(p.repeatEach) || p.repeatEach < 1)) E(`Projekt ${p.name}: repeatEach ist keine positive Ganzzahl`);
      if ('timeout' in p && !isNonNegNum(p.timeout)) E(`Projekt ${p.name}: timeout ist keine nichtnegative Zahl`);
      if ('metadata' in p && !isObj(p.metadata)) E(`Projekt ${p.name}: metadata ist kein Objekt`);
      for (const k of ['testIgnore', 'testMatch']) if (k in p && (!Array.isArray(p[k]) || !p[k].every(isStr))) E(`Projekt ${p.name}: ${k} ist keine Textliste`);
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
      if (!isStr(s.file)) E(`${where}: file fehlt oder ist kein Text`);
      for (const k of ['line', 'column']) if (!isNonNegInt(s[k])) E(`${where}: ${k} fehlt oder ist keine Ganzzahl`);
      if ('suites' in s && !Array.isArray(s.suites)) E(`${where}: suites ist kein Array`);
      if (!Array.isArray(s.specs)) E(`${where}: specs fehlt oder ist kein Array`);
      (Array.isArray(s.suites) ? s.suites : []).forEach((c, i) => walk(c, `${where}/suites[${i}]`));
      for (const [si, sp] of (Array.isArray(s.specs) ? s.specs : []).entries()) {
        const w = `${where}/specs[${si}]`;
        if (!isObj(sp)) { E(`${w}: Spec ist kein Objekt`); continue; }
        if (!isStr(sp.title) || !sp.title) { E(`${w}: Spec ohne title`); continue; }
        if (typeof sp.ok !== 'boolean') E(`${w} "${sp.title}": ok fehlt oder ist kein Boolean`);
        if (!Array.isArray(sp.tags) || !sp.tags.every(isStr)) E(`${w} "${sp.title}": tags ungültig oder fehlend`);
        for (const k of ['id', 'file']) if (!isStr(sp[k])) E(`${w} "${sp.title}": ${k} fehlt oder ist kein Text`);
        for (const k of ['line', 'column']) if (!isNonNegInt(sp[k])) E(`${w} "${sp.title}": ${k} fehlt oder ist keine Ganzzahl`);
        if (!Array.isArray(sp.tests) || sp.tests.length === 0) { E(`${w} "${sp.title}": tests fehlt oder ist leer`); continue; }
        let anyUnexpected = false;
        for (const [ti, t] of sp.tests.entries()) {
          const tw = `"${sp.title}" tests[${ti}]`;
          if (!isObj(t)) { E(`${tw}: Test ist kein Objekt`); continue; }
          if (!isStr(t.projectName) || !t.projectName) { E(`${tw}: projectName fehlt`); continue; }
          if (t.projectId !== t.projectName) E(`${tw}: projectId ${safe(t.projectId)} ≠ projectName ${t.projectName}`);
          if (!isNonNegNum(t.timeout)) E(`${tw}: timeout fehlt oder ist ungültig`);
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
            if (!isInt(r.parallelIndex) || r.parallelIndex < -1) E(`${rw}: parallelIndex fehlt oder ist ungültig`);
            if ('shardIndex' in r && !isNonNegInt(r.shardIndex)) E(`${rw}: shardIndex ist keine nichtnegative Ganzzahl`);
            for (const k of ['errors', 'annotations', 'attachments', 'stdout', 'stderr']) if (!Array.isArray(r[k])) E(`${rw}: ${k} fehlt oder ist kein Array`);
            if (Array.isArray(r.errors)) r.errors.forEach((e, ei) => checkReportError(e, `${rw} errors[${ei}]`, E));
            if ('error' in r) checkError(r.error, `${rw} error`, E);
            if ('errorLocation' in r) checkLocation(r.errorLocation, `${rw} errorLocation`, E);
            for (const k of ['stdout', 'stderr']) if (Array.isArray(r[k])) r[k].forEach((x, xi) => checkStdio(x, `${rw} ${k}[${xi}]`, E));
            if (Array.isArray(r.attachments)) r.attachments.forEach((a, ai) => checkAttachment(a, `${rw} attachments[${ai}]`, E));
            if ('steps' in r) { if (!Array.isArray(r.steps)) E(`${rw}: steps ist kein Array`); else r.steps.forEach((st, si2) => checkStep(st, `${rw} steps[${si2}]`, E)); }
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
  const results = [];
  const walk = (s) => { (s.suites || []).forEach(walk); for (const sp of s.specs || []) for (const t of sp.tests || []) for (const r of t.results || []) results.push({ title: sp.title, startTime: r.startTime, duration: r.duration }); };
  (j.suites || []).forEach(walk);
  return { expected: j.stats.expected, unexpected: j.stats.unexpected, flaky: j.stats.flaky, skipped: j.stats.skipped, globalErrors: j.errors.length, startTime: j.stats.startTime, duration: j.stats.duration, results };
}
