// Gemeinsame Hilfsfunktionen. Alle Testdaten sind fiktiv (D-008 / AK-16-001).
import { expect } from '@playwright/test';

export const FICTIONAL_NAMES = ['Testkind A', 'Testkind B', 'Testkind C'];
/**
 * Deterministische Fake-Uhr: install() lässt die Zeit in Echtzeit weiterlaufen. Daher nach dem Laden anhalten,
 * sodass nur noch page.clock.runFor() die Spielzeit vorrückt (unabhängig von Rechnergeschwindigkeit).
 */
export const T0 = new Date('2026-01-05T08:00:00+01:00').getTime();
export async function gotoWithPausedClock(page, url) {
  await page.clock.install({ time: T0 });
  await page.goto(url);
  await page.clock.pauseAt(T0 + 600_000);
}

export const KEYS = { device: 'computercampus-device-v1', progress: 'computercampus-progress-v1' };

/** Sammelt Konsolenfehler, Seitenfehler, fehlgeschlagene Requests und HTTP-Fehler. */
export function collectErrors(page) {
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console.error: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()}: ${r.url()}`); });
  return errors;
}

/** Setzt localStorage-Zustand (fiktiv) und lädt die Seite neu. */
export async function seedStorage(page, url, entries) {
  await page.goto(url);
  await page.evaluate((e) => {
    localStorage.clear();
    for (const [k, v] of Object.entries(e)) if (v !== null) localStorage.setItem(k, v);
  }, entries);
  await page.reload();
}

/** Startet die Maus-/Touchpad-Challenge bis zum Spielbeginn. */
export async function startMouseChallenge(page, { clock = false } = {}) {
  await page.fill('#name-input', FICTIONAL_NAMES[0]);
  await page.click('#mode-challenge');
  await page.getByText("Los geht's!").click();
  await page.getByText('Verstanden – Countdown starten').click();
  if (clock) {
    // Countdown (ca. 3,2 s) in 50-ms-Schritten vorspulen, bis die erste Aufgabe erscheint (Abweichung höchstens 50 ms)
    for (let i = 0; i < 200; i++) {
      if (await page.evaluate(() => gameActive === true && activeTargets.length > 0)) break;
      await page.clock.runFor(50);
    }
  }
  await page.waitForFunction(() => gameActive === true && activeTargets.length > 0, null, { timeout: 15_000 });
}

export async function state(page) {
  return page.evaluate(() => ({
    attempts: ccChallengeAttempts,
    task: CC_CHALLENGE_TASKS[ccChallengeAttempts],
    active: gameActive,
    targets: activeTargets.length,
    hits: { ...ccHitsByType },
    timeLeft,
  }));
}

/** Führt die korrekte Bedienhandlung für die aktuelle Aufgabe mit echten Mausereignissen aus. */
export async function solveCurrent(page, task) {
  await page.waitForTimeout(250); // Einblendanimation (popIn 150 ms)
  const target = page.locator('.target').first();
  if (task === 'single') await target.click();
  else if (task === 'double') await target.dblclick();
  else if (task === 'right') await target.click({ button: 'right' });
  else if (task === 'close') await target.locator('.win-close').click();
  else if (task === 'drag') await dragToZone(page, target);
  else throw new Error(`unbekannter Aufgabentyp ${task}`);
}

export async function dragToZone(page, target, { miss = false } = {}) {
  const tb = await target.locator('.win-titlebar').boundingBox();
  const dz = await page.locator('.drop-zone').boundingBox();
  const wb = await target.boundingBox();
  const sx = tb.x + 20, sy = tb.y + tb.height / 2;
  let dx = dz.x + dz.width / 2 - (wb.x + wb.width / 2);
  let dy = dz.y + dz.height / 2 - (wb.y + wb.height / 2);
  if (miss) { // Fenstermitte deutlich außerhalb der Zielzone ablegen
    dx = -wb.x + 5; dy = -wb.y + 5;
    if (Math.abs(dx) < dz.width && Math.abs(dy) < dz.height) dx += dz.width * 2;
  }
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  await page.mouse.move(sx + dx, sy + dy, { steps: 8 });
  await page.mouse.up();
}

export async function waitNext(page, attempts) {
  await page.waitForFunction((a) => ccChallengeAttempts > a || !gameActive, attempts, { timeout: 15_000 });
}

/** Löst Aufgaben korrekt, bis die gewünschte Aufgabe an der Reihe ist. */
export async function advanceUntil(page, wanted) {
  for (let i = 0; i < 75; i++) {
    const s = await state(page);
    if (s.task === wanted) return s;
    await solveCurrent(page, s.task);
    await waitNext(page, s.attempts);
  }
  throw new Error(`Aufgabe ${wanted} nicht erreicht`);
}

/** Spielt die gesamte Challenge korrekt durch. */
export async function playFullChallenge(page) {
  while (true) {
    if (await page.locator('#screen-end').isVisible()) break;
    const s = await state(page);
    if (!s.active) { await page.waitForTimeout(100); continue; }
    if (s.targets === 0) { await page.waitForTimeout(40); continue; }
    await solveCurrent(page, s.task);
    await waitNext(page, s.attempts);
  }
  await expect(page.locator('#screen-end')).toBeVisible();
  return page.evaluate((k) => ({ hits: { ...ccHitsByType }, heading: document.getElementById('end-heading').textContent,
    progress: localStorage.getItem(k) }), KEYS.progress);
}

/**
 * Tippt Text zeichenweise so, dass das Spiel für jedes Zeichen ein keydown-Ereignis mit e.key erhält.
 * ASCII-Zeichen: echte Playwright-Tastenereignisse. Nicht-ASCII (ä, ö, ü, ß, €, §, °): Playwright erzeugt dafür
 * kein keydown (insertText); daher synthetisches KeyboardEvent mit e.key auf dem Eingabefeld. Einschränkung im Bericht dokumentiert.
 */
export async function typeKeys(page, text, selector = '#type-input') {
  for (const ch of text) {
    if (/^[\x20-\x7e]$/.test(ch)) {
      await page.keyboard.press(ch === ' ' ? 'Space' : ch);
    } else {
      await page.locator(selector).evaluate((el, key) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })), ch);
    }
  }
}
