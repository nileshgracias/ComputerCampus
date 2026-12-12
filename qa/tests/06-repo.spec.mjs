// Repository-Prüfungen (Lizenz/Attribution, Geheimnisse, Testdaten). Laufen nur im Projekt "chromium".
// Regeln abgeleitet aus WO-002-Abnahmekriterien und D-008; keine Lizenzentscheidung.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const QA = path.join(ROOT, 'qa');
const GAMES = fs.readdirSync(path.join(ROOT, 'games'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

test.beforeEach(({ browserName }) => { test.skip(browserName !== 'chromium', 'Repository-Prüfung nur einmal (chromium)'); });

for (const g of GAMES) {
  test(`L-01 games/${g}: Lizenztext im Spielverzeichnis vorhanden`, { tag: '@repo' }, async () => {
    const f = path.join(ROOT, 'games', g, 'LICENSE');
    expect(fs.existsSync(f), `games/${g}/LICENSE fehlt`).toBe(true);
    expect(fs.readFileSync(f, 'utf8')).toContain('Attribution-ShareAlike 4.0 International');
  });
  test(`L-02 games/${g}: in ATTRIBUTION.md mit Status zugeordnet`, { tag: '@repo' }, async () => {
    const a = fs.readFileSync(path.join(ROOT, 'ATTRIBUTION.md'), 'utf8');
    expect(a, `ATTRIBUTION.md nennt games/${g}/ nicht`).toContain(`games/${g}/`);
    expect(a, 'ATTRIBUTION.md behauptet pauschal unveränderte Versionen').not.toMatch(/unveränderte Ausgangsversionen der folgenden/);
  });
}

test('L-03 Secret-Scan (secretlint, empfohlene Regeln) ohne Treffer', { tag: '@repo' }, async () => {
  // Geprüft werden alle versionierten und alle neuen, nicht ignorierten Dateien (das, was ins Repository gelangen kann).
  const list = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' })
    .split('\n').filter((f) => f && !f.endsWith('package-lock.json') && fs.existsSync(path.join(ROOT, f)));
  expect(list.length, 'keine Dateien zum Prüfen gefunden').toBeGreaterThan(10);
  try {
    execFileSync(path.join(QA, 'node_modules', '.bin', 'secretlint'),
      ['--secretlintrc', 'qa/.secretlintrc.json', '--format', 'stylish', ...list], { cwd: ROOT, encoding: 'utf8', stdio: 'pipe' });
  } catch (e) {
    throw new Error(`secretlint meldet Treffer oder konnte nicht ausgeführt werden:\n${e.stdout || ''}${e.stderr || e.message}`);
  }
});

test('L-04 Testdaten: keine E-Mail-Adressen oder Telefonnummern in Prüfwerkzeugen', { tag: '@repo' }, async () => {
  const files = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (['node_modules', 'reports', 'test-results'].includes(e.name)) continue;
    const p = path.join(d, e.name); e.isDirectory() ? walk(p) : files.push(p); } };
  walk(QA);
  const hits = [];
  for (const f of files) {
    const t = fs.readFileSync(f, 'utf8');
    for (const m of t.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)) if (!/noreply@anthropic\.com/.test(m[0])) hits.push(`${path.relative(ROOT, f)}: ${m[0]}`);
    for (const m of t.matchAll(/\+49[\d\s/-]{6,}|\b0\d{3,4}[\s/-]?\d{5,}\b/g)) hits.push(`${path.relative(ROOT, f)}: ${m[0]}`);
  }
  expect(hits, hits.join('\n')).toEqual([]);
});
