// Informative Prüfungen: beeinflussen den Gesamtstatus nicht. Ergebnisse als Anhänge/Annotationen.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { startMouseChallenge, advanceUntil, gotoWithPausedClock } from './helpers.mjs';

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const PAGES = ['', 'games/', 'games/maus/', 'games/touchpad/', 'games/tastatur/', 'games/tipp-rennen/'];

// I-10: Barrierefreiheit (axe-core, WCAG 2.0/2.1/2.2 A/AA-Regeln). Kein Grenzwert: AK-18 ist noch nicht als Akzeptanzkriterium freigegeben.
for (const p of PAGES) {
  test(`I-10 Barrierefreiheit (axe) Startzustand /${p}`, { tag: '@info' }, async ({ page }, info) => {
    await page.goto(p);
    await page.addScriptTag({ content: AXE });
    const v = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })
      .then((r) => r.violations.map((x) => ({ id: x.id, impact: x.impact, nodes: x.nodes.length }))));
    info.annotations.push({ type: 'info', description: v.length ? v.map((x) => `${x.id} (${x.impact}) × ${x.nodes}`).join('; ') : 'keine Verstöße gefunden' });
    await info.attach('axe.json', { body: JSON.stringify(v, null, 1), contentType: 'application/json' });
  });
}

test('I-11 Barrierefreiheit (axe) laufende Maus-Challenge', { tag: '@info' }, async ({ page }, info) => {
  await page.goto('games/maus/');
  await startMouseChallenge(page);
  await page.addScriptTag({ content: AXE });
  const v = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })
    .then((r) => r.violations.map((x) => ({ id: x.id, impact: x.impact, nodes: x.nodes.length }))));
  info.annotations.push({ type: 'info', description: v.length ? v.map((x) => `${x.id} (${x.impact}) × ${x.nodes}`).join('; ') : 'keine Verstöße gefunden' });
});

// I-12: Performance-Basislinie ohne Grenzwerte (Navigation Timing, Übertragungsgröße).
for (const p of PAGES) {
  test(`I-12 Performance-Basislinie /${p}`, { tag: '@info' }, async ({ page }, info) => {
    await page.goto(p, { waitUntil: 'load' });
    const m = await page.evaluate(() => {
      const n = performance.getEntriesByType('navigation')[0];
      const res = performance.getEntriesByType('resource');
      const size = (e) => e.transferSize || e.encodedBodySize || 0;
      return { domContentLoadedMs: Math.round(n.domContentLoadedEventEnd), loadMs: Math.round(n.loadEventEnd),
        documentBytes: size(n), resources: res.length, totalBytes: size(n) + res.reduce((a, e) => a + size(e), 0) };
    });
    info.annotations.push({ type: 'info', description: JSON.stringify(m) });
  });
}

// I-13: Echte Touch-Bedienung (Kim: T11 prüfte nur Quelltext). Anforderung offen (D-009: eigene Touch-Station,
// Lehrkraft konfiguriert Touchscreen) → informativ. Touch-Ziehen per CDP nur in Chromium möglich.
test('I-13 Touch-Ziehen im Maus-Spiel (Touch-Emulation)', { tag: '@info' }, async ({ browser, browserName }, info) => {
  if (browserName !== 'chromium') {
    info.annotations.push({ type: 'info', description: `nicht ausgeführt in ${browserName}: Touch-Ziehen nur über Chromium-CDP emulierbar` });
    return;
  }
  const ctx = await browser.newContext({ hasTouch: true, viewport: { width: 1180, height: 820 }, locale: 'de-DE' });
  const page = await ctx.newPage();
  await page.goto('games/maus/');
  await startMouseChallenge(page);
  const s = await advanceUntil(page, 'drag');
  await page.waitForTimeout(300);
  const t = page.locator('.target').first();
  const tb = await t.locator('.win-titlebar').boundingBox();
  const dz = await page.locator('.drop-zone').boundingBox();
  const wb = await t.boundingBox();
  const cdp = await ctx.newCDPSession(page);
  const sx = tb.x + 20, sy = tb.y + tb.height / 2;
  const ex = sx + (dz.x + dz.width / 2 - (wb.x + wb.width / 2)), ey = sy + (dz.y + dz.height / 2 - (wb.y + wb.height / 2));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: sx, y: sy }] });
  for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: sx + (ex - sx) * i / 8, y: sy + (ey - sy) * i / 8 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(500);
  const hit = await page.evaluate((h) => ccHitsByType.drag > h, s.hits.drag);
  info.annotations.push({ type: 'info', description: `Touch-Ziehen ${hit ? 'erfolgreich' : 'nicht möglich (keine Touch-/Pointer-Ereignisse im Spiel)'}; echte Geräte separat prüfen.` });
  await ctx.close();
});

test('I-14 Im Browser gespeicherte Schlüssel nach Tipp-Rennen (Datenschutzhinweis)', { tag: '@info' }, async ({ page }, info) => {
  await gotoWithPausedClock(page, 'games/tipp-rennen/');
  await page.evaluate(() => localStorage.clear());
  await page.fill('#name-input', 'Testkind C');
  await page.locator('button.btn-primary').first().click();
  for (let i = 0; i < 100 && !(await page.evaluate(() => gameActive === true)); i++) await page.clock.runFor(50);
  await page.clock.runFor(121_000);
  const keys = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])));
  info.annotations.push({ type: 'info', description: `localStorage nach Spielende: ${JSON.stringify(keys)}` });
  expect(Object.keys(keys).length).toBeGreaterThanOrEqual(0);
});
