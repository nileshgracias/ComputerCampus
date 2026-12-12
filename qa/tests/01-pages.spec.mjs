// Seiten laden, Startseite/Geräteauswahl (Grundlage: WO-001 T01–T03)
import { test, expect } from '@playwright/test';
import { collectErrors, KEYS } from './helpers.mjs';

const PAGES = ['', 'games/', 'games/maus/', 'games/touchpad/', 'games/tastatur/', 'games/tipp-rennen/', 'ATTRIBUTION.md'];

for (const p of PAGES) {
  test(`F-01 Seite /${p} lädt ohne Fehler`, { tag: '@func' }, async ({ page }) => {
    const errors = collectErrors(page);
    const resp = await page.goto(p);
    await page.waitForTimeout(500);
    expect(resp.status()).toBe(200);
    expect(errors, errors.join('\n')).toEqual([]);
  });
}

test('F-02 Gemeinsames Stylesheet wird geladen und wirkt', { tag: '@func' }, async ({ page }) => {
  await page.goto('');
  const rules = await page.evaluate(() => [...document.styleSheets].filter((s) => s.href && s.href.endsWith('style.css')).map((s) => s.cssRules.length)[0]);
  expect(rules).toBeGreaterThan(0);
});

test('F-03 Geräteauswahl: Hinweis ohne Auswahl, Speicherung, Vorbelegung nach Neuladen', { tag: '@func' }, async ({ page }) => {
  await page.goto('');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.click('#open-training');
  await page.click('#save-device');
  await expect(page.locator('#plan')).toContainText('Bitte wähle');
  await page.check('input[value=both]');
  await page.click('#save-device');
  expect(await page.evaluate((k) => localStorage.getItem(k), KEYS.device)).toBe('both');
  await expect(page.locator('#plan')).toContainText('Maus-Training');
  await expect(page.locator('#plan')).toContainText('Touchpad-Training');
  await page.reload();
  await page.click('#open-training');
  await expect(page.locator('input[value=both]')).toBeChecked();
});
