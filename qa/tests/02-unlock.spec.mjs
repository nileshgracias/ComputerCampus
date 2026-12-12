// Freischaltlogik, Sichtbarkeit und Bedienbarkeit (WO-001 T04a/T04b/T05, Kim-Prüflücken)
import { test, expect } from '@playwright/test';
import { seedStorage, KEYS } from './helpers.mjs';

// Fiktive Speicherzustände: [Gerät, Fortschritt, erwartet freigeschaltet]
const CASES = [
  ['mouse', '{}', false], ['mouse', '{"mouse":true}', true], ['touchpad', '{"mouse":true}', false],
  ['touchpad', '{"touchpad":true}', true], ['both', '{"mouse":true}', false], ['both', '{"touchpad":true}', false],
  ['both', '{"mouse":true,"touchpad":true}', true], [null, '{"mouse":true}', true], ['ungueltig', '{"mouse":true}', true],
  ['mouse', 'kaputt{', false],
];

for (const [device, progress, expected] of CASES) {
  const label = `Gerät=${device} Fortschritt=${progress}`;

  test(`F-04 Freischaltlogik ${label}`, { tag: '@func' }, async ({ page }) => {
    await seedStorage(page, 'games/', { [KEYS.device]: device, [KEYS.progress]: progress });
    const unlocked = await page.evaluate(() => !document.getElementById('keyboard-link').hidden);
    expect(unlocked).toBe(expected);
  });

  if (!expected) {
    // B-08: Gesperrter Link muss unsichtbar, nicht fokussierbar und nicht bedienbar sein.
    test(`B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – ${label}`, { tag: '@bug' }, async ({ page }) => {
      await seedStorage(page, 'games/', { [KEYS.device]: device, [KEYS.progress]: progress });
      const link = page.locator('#keyboard-link');
      await expect.soft(link, 'Link ist sichtbar').toBeHidden();
      // Fokussierbarkeit: Tab-Reihenfolge darf den Link nicht erreichen
      let focused = false;
      for (let i = 0; i < 30; i++) {
        await page.keyboard.press('Tab');
        if (await page.evaluate(() => document.activeElement?.id === 'keyboard-link')) { focused = true; break; }
      }
      expect.soft(focused, 'Link ist per Tab fokussierbar').toBe(false);
      // Bedienbarkeit: Klick darf nicht zur Tastatur-Station führen
      const clickable = await link.isVisible() && await link.isEnabled();
      if (clickable) {
        await link.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(300);
      }
      expect(page.url(), 'Klick auf gesperrten Link öffnet Tastatur-Station').not.toContain('/games/tastatur/');
    });
  } else {
    test(`F-05 Freigeschalteter Tastatur-Link sichtbar und bedienbar – ${label}`, { tag: '@func' }, async ({ page }) => {
      await seedStorage(page, 'games/', { [KEYS.device]: device, [KEYS.progress]: progress });
      await expect(page.locator('#keyboard-link')).toBeVisible();
      await page.locator('#keyboard-link').click();
      await expect(page).toHaveURL(/\/games\/tastatur\/$/);
    });
    // B-08 (zweite Ausprägung): Sperrbutton muss nach Freischaltung verborgen sein (WO-004-Abnahmekriterium).
    test(`B-08b Sperrbutton nach Freischaltung verborgen – ${label}`, { tag: '@bug' }, async ({ page }) => {
      await seedStorage(page, 'games/', { [KEYS.device]: device, [KEYS.progress]: progress });
      await expect(page.locator('#keyboard-lock')).toBeHidden();
    });
  }
}

test('F-06 Fortschritt bleibt nach Neuladen der Stationsübersicht erhalten', { tag: '@func' }, async ({ page }) => {
  await seedStorage(page, 'games/', { [KEYS.device]: 'mouse', [KEYS.progress]: '{"mouse":true}' });
  await page.reload();
  await expect(page.locator('#mouse-status')).toContainText('Bestanden');
  expect(await page.evaluate(() => !document.getElementById('keyboard-link').hidden)).toBe(true);
});

// R-01: Kim/WO-003: Direktzugriff gesperrter Stationen als nicht erfüllte Anforderung kennzeichnen.
// Erwartetes Zielverhalten ist fachlich nicht spezifiziert; geprüft wird minimal: ohne Freischaltung kein startbares Spiel.
for (const station of ['tastatur', 'tipp-rennen']) {
  test(`R-01 Gesperrte Station ${station} ist ohne Freischaltung nicht direkt startbar`, { tag: '@req' }, async ({ page }) => {
    await seedStorage(page, `games/${station}/`, { [KEYS.device]: 'mouse', [KEYS.progress]: '{}' });
    const startable = await page.locator('#screen-start').isVisible() && await page.locator('#screen-start button.btn-primary').first().isEnabled();
    expect(startable, `${station} ist per Direkt-URL ohne Freischaltung startbar (clientseitige Sperre nur in der Übersicht)`).toBe(false);
  });
}
