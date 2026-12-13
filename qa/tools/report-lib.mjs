// Strukturelle und semantische Validierung von Playwright-JSON-Berichten (QS-WO003-005, nachgebessert QS-INT-003/D-047,
// QS-NP-B02/D-048/D-049, Restbefund config.projects[] QS-NP-B02/D-051/D-052, Validierungsebenen und
// Wiederholungsauswertung WO-003-INTEGRATION-QS-04 gemäß D-054/D-055, K-01–K-06).
//
// Validierungsebenen (RE-01, RE-07): Jeder Befund trägt genau eine Ebene; die Meldung lautet
//   "<Bericht>: [Format] …"       A – Playwright-Format: Typdefinitionen und Laufzeitregeln von Playwright 1.63.0
//                                     sowie die innere Konsistenz des Berichts (Status, Statistik, Zuordnungen);
//   "<Bericht>: [Projektregel] …" B – ComputerCampus-Regeln für verbindliche Prüfläufe (z. B. retries = 0,
//                                     repeatEach = erwarteter Wert, id = name);
//   "<Bericht>: [Ausführung] …"   C – Ergebnisvalidierung der Ausführungen: Identifikation jeder Ausführung und
//                                     Vollständigkeit der geplanten Wiederholungen (fehlend, zusätzlich, doppelt).
// Ein Bericht mit mindestens einem Befund gleich welcher Ebene ist insgesamt ungültig (keine Abschwächung, RE-08).
// Reguläre Anwendungsfehler (failed/timedOut in einem gültigen Bericht) sind KEINE Befunde dieser Bibliothek.
//
// repeatEach (K-01, K-04; Nachweis Playwright 1.63.0: types/testReporter.d.ts JSONReport.config.projects[].repeatEach:
// number; lib/common/index.js validateProject: "repeatEach must be a non-negative number"; lib/runner/index.js
// buildProjectSuite: Originalsuite plus Kopien für repeatEachIndex 1 … < repeatEach):
//   fehlend, kein number (Text, null, Boolean, Objekt, Liste) → [Format];   negativ → [Format] (Laufzeitregel);
//   0, gebrochene Werte (0,5; 1,5 …) → [Projektregel] (formal zulässig, für verbindliche Prüfläufe unzulässig);
//   positive Ganzzahl ≠ erwarteter Wert → [Projektregel]. Der erwartete Wert stammt NIE aus dem Bericht: regulärer
//   Pflichtlauf 1, Stabilitätslauf nur mit ausdrücklich vorgegebener Ganzzahl > 1 (Option expectedRepeatEach).
//
// Identifikation der Ausführungen (K-05; Nachweis an echten Runner-Berichten, tools/fixtures/runner):
//   Playwright 1.63.0 vergibt jeder Ausführung eine Test-ID <fileId>-<sha1(Ausdruck)[0..20]> mit
//   Ausdruck = "[project=<Projekt-ID>]<Dateisuite-Titel>\x1e<describe-Titel …\x1e><Testtitel>" und für Wiederholungen
//   zusätzlich " (repeat:<Index>)" (lib/common/index.js bindFileSuiteToProject/applyRepeatEachIndex). Der
//   JSON-Reporter schreibt diese ID als spec.id. Je Ausführung wird daraus der Wiederholungsindex berechnet.
//   Form A (Arbeitsverzeichnis ≠ rootDir, wie in der CI): jede Wiederholung ist eine eigene Spec mit eigener ID.
//   Form B (Arbeitsverzeichnis = rootDir): der JSON-Reporter führt gleiche Specs zusammen; spec.id belegt Index 0,
//   die weiteren Einträge desselben Projekts in spec.tests[] folgen in aufsteigender Reihenfolge (Index 1, 2, …).
//   Eine Ausführung, deren ID zu keinem Index passt, ist nicht identifizierbar → [Ausführung].
//   Retries sind Einträge in results[] EINES Tests und zählen nie als geplante Wiederholung (K-02).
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
//       - retries: Zahl ≥ 0 [Format], gleich der verbindlichen Wiederholungszahl 0 [Projektregel];
//       - repeatEach: siehe oben (Ebenen nach K-04; die Ganzzahlregel wurde mit QS-02 unter D-048/D-049 eingeführt,
//         Commit 1531b00, nicht bereits mit D-047 – Richtigstellung QS-04/AP-06);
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
import crypto from 'node:crypto';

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

/** Validierungsebenen (RE-01/RE-07). */
export const LEVELS = Object.freeze({ FORMAT: 'Format', PROJECT: 'Projektregel', EXECUTION: 'Ausführung' });
/** Regulärer Pflichtlauf: erwarteter Wert von repeatEach (K-01, RE-03). */
export const REGULAR_REPEAT_EACH = 1;
/** Obergrenze für die Suche des Wiederholungsindex (nur Rechenaufwand; größere Indizes gelten als nicht identifizierbar). */
const MAX_REPEAT_SEARCH = 1000;
const ID_RE = /^[0-9a-f]{20}-([0-9a-f]{20})$/;
const sha1 = (s) => crypto.createHash('sha1').update(s).digest('hex');
/**
 * Hash-Teil der Playwright-1.63.0-Test-ID einer Ausführung (siehe Kopf, K-05).
 * @param {string} projectId  Projekt-ID (= Projektname)
 * @param {string} fileTitle  Titel der Dateisuite (oberste Suite im Bericht)
 * @param {string[]} titles   describe-Titel (ohne leere) und Testtitel
 * @param {number} repeatIndex Wiederholungsindex (0 = Originalausführung)
 */
export function testIdHash(projectId, fileTitle, titles, repeatIndex = 0) {
  return sha1(`[project=${projectId}]${fileTitle}\x1e${titles.join('\x1e')}${repeatIndex ? ` (repeat:${repeatIndex})` : ''}`).slice(0, 20);
}
/** Vollständige Test-ID wie Playwright 1.63.0 (fileId aus dem Dateipfad relativ zu testDir). Für Fixtures. */
export function playwrightTestId(projectId, relativeFile, fileTitle, titles, repeatIndex = 0) {
  return `${sha1(relativeFile).slice(0, 20)}-${testIdHash(projectId, fileTitle, titles, repeatIndex)}`;
}
/** Prüft die Option für den erwarteten repeatEach-Wert; liefert Fehlertext oder ''. */
export function checkExpectedRepeatEach(n) {
  return Number.isInteger(n) && n >= 1 ? '' : `erwarteter repeatEach-Wert ${safe(n)} ist keine positive Ganzzahl`;
}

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
/** TestAnnotation {type, description?, location?} [Format]; bekannte Typen inhaltlich geprüft [Projektregel]. */
function checkAnnotation(a, where, project, E, P = E) {
  if (!isObj(a)) { E(`${where}: Annotation ist kein Objekt (${safe(a)})`); return; }
  if (!isStr(a.type) || !a.type) E(`${where}: Annotation ohne type`);
  if ('description' in a && !isStr(a.description)) E(`${where}: Annotation-description ist kein Text (${safe(a.description)})`);
  if ('location' in a) checkLocation(a.location, `${where} Annotation-location`, E);
  if (a.type === 'info' && !isStr(a.description)) P(`${where}: info-Annotation ohne Text`);
  if (a.type === 'a11y-capture') {
    let c = null;
    try { c = JSON.parse(a.description); } catch { P(`${where}: a11y-capture ist kein gültiges JSON`); return; }
    if (!isObj(c) || c.browser !== project || !isStr(c.state) || !Array.isArray(c.findings) || !c.findings.every(isStr)) P(`${where}: a11y-capture inhaltlich ungültig oder anderem Projekt zugeordnet`);
  }
}

/**
 * Validiert einen Bericht vollständig (Ebenen A–C). Rückgabe { errors[], issues[], tests[], groups[], flaky[] }.
 *   errors  Meldungstexte aller Befunde ("<label>: [Ebene] …"); bei mindestens einem Befund ist der Bericht insgesamt
 *           abzulehnen; tests/groups sind dann nicht zu verwenden.
 *   issues  dieselben Befunde strukturiert {level, message}.
 *   tests   je Ausführung {project, title, test, repeatIndex, groupKey}.
 *   groups  je Testfall und Projekt {key, project, title, runs: [{index, test}]} (geplante Wiederholungen gebündelt).
 *   flaky   Ausführungen mit Wiederholungsversuchen (retry), gesondert gekennzeichnet (K-02).
 * Optionen: expectedRetries (verbindlich 0), expectedRepeatEach (regulär 1; Stabilitätslauf: vorgegebene Ganzzahl > 1,
 * nie aus dem Bericht). Wirft nie (interne Fehler werden als Befund gemeldet).
 */
export function validateReport(j, label, { expectedRetries = 0, expectedRepeatEach = REGULAR_REPEAT_EACH } = {}) {
  const errors = []; const issues = []; const tests = []; const groups = []; const flaky = [];
  const add = (level, m) => { issues.push({ level, message: m }); errors.push(`${label}: [${level}] ${m}`); };
  const E = (m) => add(LEVELS.FORMAT, m);
  const P = (m) => add(LEVELS.PROJECT, m);
  const X = (m) => add(LEVELS.EXECUTION, m);
  try {
    const optErr = checkExpectedRepeatEach(expectedRepeatEach);
    if (optErr) { X(`interner Aufruffehler: ${optErr}`); return { errors, issues, tests, groups, flaky }; }
    if (!isObj(j)) { E('Wurzel ist kein Objekt'); return { errors, issues, tests, groups, flaky }; }
    if (!isObj(j.config)) E('config fehlt oder ist kein Objekt');
    if (!Array.isArray(j.suites)) E('suites fehlt oder ist kein Array');
    if (!isObj(j.stats)) E('stats fehlt oder ist kein Objekt');
    if (!Array.isArray(j.errors)) E('errors fehlt oder ist kein Array');
    if (errors.length) return { errors, issues, tests, groups, flaky };
    // config
    if (!isStr(j.config.version) || !j.config.version) E('config.version fehlt oder ist kein Text');
    const declaredRepeat = new Map();
    if (!Array.isArray(j.config.projects) || !j.config.projects.length) E('config.projects fehlt oder ist leer');
    else for (const [i, p] of j.config.projects.entries()) {
      if (!isObj(p) || !isStr(p.name) || !p.name) { E(`config.projects[${i}] ohne name`); continue; }
      // QS-NP-B02 / NK-01 (D-051/D-052): alle zehn Felder laut Typdefinition JSONReport.config.projects[] sind Pflicht.
      for (const k of PROJECT_FIELDS) if (!(k in p)) E(`Projekt ${p.name}: Pflichtfeld ${k} fehlt`);
      if ('retries' in p && (typeof p.retries !== 'number' || !Number.isFinite(p.retries))) E(`Projekt ${p.name}: retries ist keine Zahl (${safe(p.retries)})`);
      else if ('retries' in p && p.retries < 0) E(`Projekt ${p.name}: retries ist negativ (${safe(p.retries)})`);
      if (p.retries !== expectedRetries) P(`Projekt ${p.name}: retries=${safe(p.retries)} (erwartet ${expectedRetries})`);
      for (const k of ['outputDir', 'id', 'testDir']) if (k in p && !isStr(p[k])) E(`Projekt ${p.name}: ${k} ist kein Text`);
      if ('id' in p && isStr(p.id) && p.id !== p.name) P(`Projekt ${p.name}: id ${safe(p.id)} ≠ name (doppelte Projektnamen sind für die Browserzuordnung unzulässig)`);
      if ('repeatEach' in p) {
        const r = p.repeatEach;
        if (typeof r !== 'number' || !Number.isFinite(r)) E(`Projekt ${p.name}: repeatEach ist keine Zahl (${safe(r)}; Typdefinition: number)`);
        else if (r < 0) E(`Projekt ${p.name}: repeatEach ist negativ (${safe(r)}; Playwright 1.63.0 lehnt negative Werte zur Laufzeit ab)`);
        else if (!isInt(r) || r < 1) P(`Projekt ${p.name}: repeatEach ist keine positive Ganzzahl (${safe(r)}; formal zulässig, für verbindliche ComputerCampus-Prüfläufe unzulässig)`);
        else if (r !== expectedRepeatEach) P(`Projekt ${p.name}: repeatEach=${r} ≠ erwarteter Wert ${expectedRepeatEach} (${expectedRepeatEach === REGULAR_REPEAT_EACH ? 'regulärer Pflichtlauf erwartet 1; Stabilitätsläufe nur mit ausdrücklich vorgegebenem Wert' : 'vorgegebener Wert des Stabilitätslaufs'})`);
        declaredRepeat.set(p.name, r);
      }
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
    const executions = []; // {project, title, test, spec, fileTitle, titles, ordinal, where}
    const walk = (s, where, fileTitle, describe) => {
      if (!isObj(s)) { E(`${where}: Suite ist kein Objekt`); return; }
      if (!isStr(s.title)) E(`${where}: Suite ohne title`);
      if (!isStr(s.file)) E(`${where}: file fehlt oder ist kein Text`);
      for (const k of ['line', 'column']) if (!isNonNegInt(s[k])) E(`${where}: ${k} fehlt oder ist keine Ganzzahl`);
      if ('suites' in s && !Array.isArray(s.suites)) E(`${where}: suites ist kein Array`);
      if (!Array.isArray(s.specs)) E(`${where}: specs fehlt oder ist kein Array`);
      const fTitle = fileTitle === null ? (isStr(s.title) ? s.title : '') : fileTitle;
      const desc = fileTitle === null ? [] : (isStr(s.title) && s.title ? [...describe, s.title] : describe);
      (Array.isArray(s.suites) ? s.suites : []).forEach((c, i) => walk(c, `${where}/suites[${i}]`, fTitle, desc));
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
        const ordinal = new Map();
        for (const [ti, t] of sp.tests.entries()) {
          const tw = `"${sp.title}" tests[${ti}]`;
          if (!isObj(t)) { E(`${tw}: Test ist kein Objekt`); continue; }
          if (!isStr(t.projectName) || !t.projectName) { E(`${tw}: projectName fehlt`); continue; }
          if (t.projectId !== t.projectName) P(`${tw}: projectId ${safe(t.projectId)} ≠ projectName ${t.projectName}`);
          if (!isNonNegNum(t.timeout)) E(`${tw}: timeout fehlt oder ist ungültig`);
          if (!RESULT_STATUSES.has(t.expectedStatus)) E(`${tw}: ungültiger expectedStatus ${safe(t.expectedStatus)}`);
          if (!TEST_STATUSES.has(t.status)) E(`${tw}: ungültiger Teststatus ${safe(t.status)}`);
          if (!Array.isArray(t.annotations)) E(`${tw}: annotations fehlt oder ist kein Array`);
          else t.annotations.forEach((a, ai) => checkAnnotation(a, `${tw} annotations[${ai}]`, t.projectName, E, P));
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
            if (Array.isArray(r.annotations)) r.annotations.forEach((a, ai) => checkAnnotation(a, `${rw} annotations[${ai}]`, t.projectName, E, P));
            const nErr = (Array.isArray(r.errors) ? r.errors.length : 0) + ('error' in r ? 1 : 0);
            if (r.status === 'passed' && nErr) E(`${rw}: Ergebnis "passed" enthält Fehlerangaben (widersprüchlich)`);
            if ((r.status === 'failed' || r.status === 'timedOut') && !nErr) E(`${rw}: Ergebnis "${r.status}" ohne Fehlerangabe (widersprüchlich)`);
            if (r.status === 'skipped' && nErr) E(`${rw}: übersprungenes Ergebnis mit Fehlerangaben (widersprüchlich)`);
            if (r.status === 'skipped' && t.expectedStatus !== 'skipped') E(`${rw}: übersprungenes Ergebnis bei expectedStatus "${t.expectedStatus}" (widersprüchlich)`);
          }
          // K-02: Wiederholungsversuche (retry) sind keine geplanten Wiederholungen; flaky gilt als nicht bestanden.
          if (t.results.length > 1) flaky.push({ project: t.projectName, title: sp.title, results: t.results.length });
          if (t.results.length > 1 + expectedRetries) P(`${tw}: ${t.results.length} Ergebnisse trotz retries=${expectedRetries} (Wiederholungsversuche; flaky bzw. erneut ausgeführt – gilt als nicht bestanden und zählt nicht als geplante Wiederholung)`);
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
          const ord = ordinal.get(t.projectName) || 0; ordinal.set(t.projectName, ord + 1);
          executions.push({ project: t.projectName, title: sp.title, test: t, spec: sp, fileTitle: fTitle, titles: [...desc, sp.title], ordinal: ord, where: `${w} ${tw}` });
        }
        if (typeof sp.ok === 'boolean' && sp.ok === anyUnexpected) E(`"${sp.title}": spec.ok=${sp.ok} widerspricht den Teststatus`);
      }
    };
    j.suites.forEach((s, i) => walk(s, `suites[${i}]`, null, []));
    for (const k of Object.keys(counts)) if (isNonNegInt(j.stats[k]) && j.stats[k] !== counts[k]) E(`stats.${k}=${j.stats[k]}, enthalten sind ${counts[k]} Tests mit Status "${k}"`);
    if (executions.length === 0) P('Bericht enthält keine Testergebnisse');
    // ---- Ebene C: Identifikation jeder Ausführung und Vollständigkeit der geplanten Wiederholungen (K-05, AP-04)
    const byGroup = new Map();
    for (const x of executions) {
      let index = null;
      const m = isStr(x.spec.id) ? x.spec.id.match(ID_RE) : null;
      const firstProject = x.spec.tests.find((t) => isObj(t) && isStr(t.projectName))?.projectName;
      if (m && x.ordinal === 0 && x.project === firstProject) {
        const declared = declaredRepeat.get(x.project);
        const bound = Math.min(MAX_REPEAT_SEARCH, Math.max(expectedRepeatEach, typeof declared === 'number' && Number.isFinite(declared) ? Math.ceil(declared) : 1) + 2);
        for (let k = 0; k < bound && index === null; k++) if (testIdHash(x.project, x.fileTitle, x.titles, k) === m[1]) index = k;
      } else if (m && x.ordinal > 0 && x.project === firstProject) {
        // Form B: zusammengeführte Spec; der erste Eintrag muss Index 0 sein, weitere folgen in Reihenfolge.
        const base = testIdHash(x.project, x.fileTitle, x.titles, 0) === m[1];
        if (base) index = x.ordinal;
      }
      if (index === null) { X(`${x.where}: Ausführung nicht eindeutig identifizierbar (spec.id ${safe(x.spec.id)} passt zu keiner Playwright-Test-ID für Projekt ${x.project}, Titelpfad und Wiederholungsindex)`); continue; }
      const key = [x.project, x.fileTitle, ...x.titles, `${x.spec.line}:${x.spec.column}`].join('␟');
      if (!byGroup.has(key)) byGroup.set(key, { key, project: x.project, title: x.title, runs: [] });
      byGroup.get(key).runs.push({ index, test: x.test });
      tests.push({ project: x.project, title: x.title, test: x.test, repeatIndex: index, groupKey: key });
    }
    for (const g of byGroup.values()) {
      g.runs.sort((a, b) => a.index - b.index);
      const idx = g.runs.map((r) => r.index);
      const name = `"${g.title}" [${g.project}]`;
      const dups = [...new Set(idx.filter((v, i) => idx.indexOf(v) !== i))];
      const extra = [...new Set(idx.filter((v) => v >= expectedRepeatEach))];
      const missing = []; for (let k = 0; k < expectedRepeatEach; k++) if (!idx.includes(k)) missing.push(k);
      if (dups.length) X(`${name}: unzulässiges Duplikat – Wiederholungsindex ${dups.join(', ')} mehrfach ausgeführt (${idx.length} Ausführungen, erwartet ${expectedRepeatEach})`);
      if (extra.length) X(expectedRepeatEach === 1
        ? `${name}: unzulässiges Duplikat – ${idx.length} Ausführungen, erwartet 1 (zusätzlicher Wiederholungsindex ${extra.join(', ')})`
        : `${name}: unzulässige zusätzliche Ausführung – ${idx.length} Ausführungen, erwartet ${expectedRepeatEach} (Wiederholungsindex ${extra.join(', ')})`);
      if (missing.length) X(`${name}: unvollständig – ${new Set(idx.filter((v) => v < expectedRepeatEach)).size} von ${expectedRepeatEach} geplanten Ausführungen vorhanden (fehlender Wiederholungsindex ${missing.join(', ')})`);
      groups.push(g);
    }
  } catch (e) {
    add(LEVELS.EXECUTION, `interner Fehler bei der Validierung (kontrolliert abgefangen): ${e?.message || e}`);
  }
  return { errors, issues, tests, groups, flaky };
}

/**
 * Bewertung einer Gruppe geplanter Wiederholungen eines Testfalls (AP-04, K-02, K-03) für die Auswertung.
 * statusOf liefert den Status einer einzelnen Ausführung (wie bisher). Rückgabe {status, run}:
 *   alle Wiederholungen bestanden → "passed" (eine bestandene Pflichtprüfung, RE-06);
 *   genau eine erwartete Ausführung → deren Status (unverändertes Verhalten des regulären Pflichtlaufs);
 *   mehrere erwartet: alle übersprungen → "skipped"; einzelne übersprungen → "unvollständig – Wiederholung k
 *   übersprungen" (K-03); sonst erster nicht bestandener Status mit Wiederholungsindex (gemischt → nicht bestanden).
 */
export function groupStatus(group, statusOf, expectedRepeatEach = REGULAR_REPEAT_EACH) {
  const sts = group.runs.map((r) => ({ index: r.index, ...statusOf(r.test) }));
  if (sts.length && sts.every((x) => x.status === 'passed')) return { status: 'passed', run: sts[sts.length - 1] };
  if (expectedRepeatEach === 1 && sts.length === 1) return { status: sts[0].status, run: sts[0] };
  if (sts.length && sts.every((x) => x.status === 'skipped')) return { status: 'skipped', run: sts[0] };
  const sk = sts.find((x) => x.status === 'skipped');
  if (sk && expectedRepeatEach > 1) return { status: `unvollständig – Wiederholung ${sk.index} übersprungen`, run: sk };
  const bad = sts.find((x) => x.status !== 'passed') || sts[0];
  return { status: expectedRepeatEach > 1 ? `${bad.status} (Wiederholung ${bad.index})` : bad.status, run: bad };
}

/** Kennzahlen eines gültigen Berichts für die Konsistenzprüfung des CI-Gates. */
export function reportFigures(j) {
  const results = [];
  const walk = (s) => { (s.suites || []).forEach(walk); for (const sp of s.specs || []) for (const t of sp.tests || []) for (const r of t.results || []) results.push({ title: sp.title, startTime: r.startTime, duration: r.duration }); };
  (j.suites || []).forEach(walk);
  return { expected: j.stats.expected, unexpected: j.stats.unexpected, flaky: j.stats.flaky, skipped: j.stats.skipped, globalErrors: j.errors.length, startTime: j.stats.startTime, duration: j.stats.duration, results };
}
