// Tastaturtraining und Tipp-Rennen. Spezifikationsgrundlage nur, was sichtbar oder dokumentiert ist:
// Tastatur: Startbildschirm („60 Sekunden“, Stufe 1/2, „Wertung“, „Training (kein Limit)“), Original-Commit 7607ac5
//   („Falsch-Druck gibt -5 Punkte“). Tipp-Rennen: Startbildschirm/README („2 Minuten“, grün/rot, Backspace,
//   „Jeder fehlerfrei getippte Satz zählt einen Punkt“, „Übungsmodus – ohne Zeit“).
// Nicht spezifiziert und daher nur informativ: Combo-Punkte, Zeit je Zeichen, Bestenliste. Eine Tastatur-Challenge
// mit Bestehensregel (D-009) existiert noch nicht → offen dokumentiert, nicht getestet.
import { test, expect } from '@playwright/test';
import { FICTIONAL_NAMES, typeKeys, gotoWithPausedClock } from './helpers.mjs';

async function startKeyboard(page, { level = 1, training = false, clock = false } = {}) {
  if (clock) await gotoWithPausedClock(page, 'games/tastatur/'); else await page.goto('games/tastatur/');
  await page.evaluate(() => localStorage.clear());
  await page.fill('#name-input', FICTIONAL_NAMES[1]);
  await page.click(`.lv-btn[data-lv="${level}"]`);
  await page.click(`.mode-btn[data-mode="${training ? 1 : 0}"]`);
  await page.getByText("Los geht's!").click();
  if (clock) for (let i = 0; i < 100 && !(await page.evaluate(() => gameActive === true)); i++) await page.clock.runFor(50);
  await page.waitForFunction(() => gameActive === true, null, { timeout: 10_000 });
}
// ASCII: echte Tastenereignisse; Nicht-ASCII (€, §, °, ß …): synthetisches keydown (Playwright-Einschränkung, siehe Bericht)
async function pressChar(page, ch) {
  if (/^[\x21-\x7e]$/.test(ch)) await page.keyboard.press(ch);
  else await page.evaluate((key) => document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })), ch);
}
const correctCode = (page) => page.evaluate(() => Object.keys(CODE_TO_ID).find((c) => CODE_TO_ID[c] === currentChal.main[0]));
const wrongCode = (page) => page.evaluate(() => {
  const ids = new Set(currentChal.main);
  return Object.keys(CODE_TO_ID).find((c) => !ids.has(CODE_TO_ID[c]) && /^Key[A-Z]$/.test(c));
});

test('F-20 Tastatur Stufe 1: richtige Taste erhöht die Punktzahl', { tag: '@func' }, async ({ page }) => {
  await startKeyboard(page);
  const before = await page.evaluate(() => score);
  await page.keyboard.press(await correctCode(page));
  await expect.poll(() => page.evaluate(() => score)).toBeGreaterThan(before);
});

test('F-21 Tastatur Stufe 1: falsche Taste zieht 5 Punkte ab (nicht unter 0)', { tag: '@func' }, async ({ page }) => {
  await startKeyboard(page);
  await page.keyboard.press(await correctCode(page));
  await expect.poll(() => page.evaluate(() => score)).toBeGreaterThanOrEqual(10);
  await page.waitForTimeout(300);
  const before = await page.evaluate(() => score);
  await page.keyboard.press(await wrongCode(page));
  await expect.poll(() => page.evaluate(() => score)).toBe(Math.max(0, before - 5));
});

test('F-22 Tastatur Stufe 2: Sonderzeichen wird über das erzeugte Zeichen erkannt', { tag: '@func' }, async ({ page }) => {
  await startKeyboard(page, { level: 2 });
  const ch = await page.evaluate(() => currentChal.key);
  const before = await page.evaluate(() => score);
  await pressChar(page, ch);
  await expect.poll(() => page.evaluate(() => score), { message: `Zeichen ${ch}` }).toBeGreaterThan(before);
});

test('F-23 Tastatur Wertung: Spiel endet nach 60 Sekunden mit Ergebnisbildschirm', { tag: '@func' }, async ({ page }) => {
  await startKeyboard(page, { clock: true });
  await page.clock.runFor(58_000);
  expect(await page.evaluate(() => gameActive)).toBe(true);
  await page.clock.runFor(3_000);
  expect(await page.evaluate(() => gameActive)).toBe(false);
  await page.clock.runFor(1_000);
  await expect(page.locator('#screen-end')).toBeVisible();
});

test('F-24 Tastatur Training: kein Zeitlimit (nach 120 s weiterhin aktiv)', { tag: '@func' }, async ({ page }) => {
  await startKeyboard(page, { training: true, clock: true });
  await page.clock.runFor(120_000);
  expect(await page.evaluate(() => gameActive)).toBe(true);
  await expect(page.locator('#screen-game')).toBeVisible();
});

for (const level of [1, 2]) {
  test(`F-25 Tastatur Stufe ${level}: jede Aufgabe des vollständigen Aufgabenbestands wird erkannt`, { tag: '@func' }, async ({ page }) => {
    await startKeyboard(page, { level, training: true });
    const n = await page.evaluate((l) => SETS[l].length, level);
    expect(n).toBeGreaterThan(0);
    const failed = [];
    for (let i = 0; i < n; i++) {
      // Aufgabe gezielt vorgeben (Teststeuerung), Antwort über echte bzw. synthetische Tastenereignisse
      const c = await page.evaluate(([l, i]) => { clearTimeout(chalTimeout); currentChal = SETS[l][i]; locked = false; showChallenge(currentChal); return currentChal; }, [level, i]);
      if (level === 1) {
        const code = await page.evaluate((id) => Object.keys(CODE_TO_ID).find((k) => CODE_TO_ID[k] === id), c.main[0]);
        if (!code) { failed.push(`${c.ch}: keine Taste zugeordnet`); continue; }
        await page.keyboard.press(code);
      } else {
        await pressChar(page, c.key);
      }
      const ok = await page.waitForFunction(() => locked === true, null, { timeout: 1500 }).then(() => true, () => false);
      if (!ok) failed.push(c.ch);
      await page.waitForTimeout(220);
    }
    expect(failed, `nicht erkannt: ${failed.join(' ')}`).toEqual([]);
  });
}

test('I-20 Tastatur: Combo-, Zeit- und Bestenlistenverhalten (nicht spezifiziert)', { tag: '@info' }, async ({ page }, info) => {
  await startKeyboard(page);
  const pts = [];
  for (let i = 0; i < 3; i++) {
    const b = await page.evaluate(() => score);
    await page.keyboard.press(await correctCode(page));
    await expect.poll(() => page.evaluate(() => score)).toBeGreaterThan(b);
    pts.push((await page.evaluate(() => score)) - b);
    await page.waitForTimeout(250);
  }
  const chal = await page.evaluate(() => CHAL_DURATION);
  info.annotations.push({ type: 'info', description: `Punkte je Treffer: ${pts.join(', ')}; Zeit je Aufgabe (ms): ${JSON.stringify(chal)}; Bestenliste speichert Namen lokal (Schlüssel tastenjagd_v1).` });
});

async function startRace(page, { practice = false, clock = false } = {}) {
  if (clock) await gotoWithPausedClock(page, 'games/tipp-rennen/'); else await page.goto('games/tipp-rennen/');
  await page.evaluate(() => localStorage.clear());
  await page.fill('#name-input', FICTIONAL_NAMES[2]);
  await page.locator(practice ? 'button.btn-secondary' : 'button.btn-primary').first().click();
  if (clock) for (let i = 0; i < 100 && !(await page.evaluate(() => gameActive === true)); i++) await page.clock.runFor(50);
  await page.waitForFunction(() => gameActive === true, null, { timeout: 10_000 });
}

test('F-30 Tipp-Rennen: fehlerfrei getippter Satz zählt einen Punkt', { tag: '@func' }, async ({ page }) => {
  await startRace(page);
  const sentence = await page.evaluate(() => currentSentence);
  await typeKeys(page, sentence);
  await expect.poll(() => page.evaluate(() => sentencesDone)).toBe(1);
  await expect(page.locator('#hud-count')).toHaveText('1');
});

test('F-31 Tipp-Rennen: falsches Zeichen wird rot markiert, Backspace korrigiert', { tag: '@func' }, async ({ page }) => {
  await startRace(page);
  const sentence = await page.evaluate(() => currentSentence);
  const wrong = sentence[0] === 'x' ? 'y' : 'x';
  await typeKeys(page, wrong);
  await expect(page.locator('#sentence-display .ch').first()).toHaveClass(/wrong/);
  await page.keyboard.press('Backspace');
  await expect(page.locator('#sentence-display .ch').first()).toHaveClass(/cursor/);
  await typeKeys(page, sentence);
  await expect.poll(() => page.evaluate(() => sentencesDone)).toBe(1);
});

test('F-32 Tipp-Rennen: Satz mit Fehler zählt nicht', { tag: '@func' }, async ({ page }) => {
  await startRace(page);
  const sentence = await page.evaluate(() => currentSentence);
  const idx = Math.floor(sentence.length / 2);
  const bad = sentence.slice(0, idx) + (sentence[idx] === 'x' ? 'y' : 'x') + sentence.slice(idx + 1);
  await typeKeys(page, bad);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => sentencesDone)).toBe(0);
  expect(await page.evaluate(() => currentSentence)).toBe(sentence);
});

test('F-33 Tipp-Rennen: Rennen endet nach 2 Minuten', { tag: '@func' }, async ({ page }) => {
  await startRace(page, { clock: true });
  await page.clock.runFor(118_000);
  expect(await page.evaluate(() => gameActive)).toBe(true);
  await page.clock.runFor(3_000);
  await expect(page.locator('#screen-end')).toBeVisible();
});

test('F-34 Tipp-Rennen: Übungsmodus ohne Zeitlimit', { tag: '@func' }, async ({ page }) => {
  await startRace(page, { practice: true, clock: true });
  await page.clock.runFor(200_000);
  expect(await page.evaluate(() => gameActive)).toBe(true);
  await expect(page.locator('#hud-timer')).toContainText('Übung');
});

test('F-35 Tipp-Rennen: alle Zeichen aller Übungssätze werden erkannt (vollständiger Satzbestand)', { tag: '@func' }, async ({ page }) => {
  await startRace(page, { practice: true });
  const all = await page.evaluate(() => SENTENCES);
  expect(all.length).toBeGreaterThan(0);
  // Jeder Satz wird nacheinander vorgegeben und vollständig getippt (Übungsmodus, ohne Zeitdruck).
  let done = 0;
  for (const sentence of all) {
    await page.evaluate((s) => { currentSentence = s; cursorPos = 0; typed = ''; renderSentence(); }, sentence);
    await typeKeys(page, sentence);
    done++;
    await expect.poll(() => page.evaluate(() => sentencesDone), { message: `Satz: ${sentence}` }).toBe(done);
  }
});
