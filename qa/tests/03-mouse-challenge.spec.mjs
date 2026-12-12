// Maus- und Touchpad-Challenge (WO-001 T06–T10 sowie Kim-Prüflücken: Gesamtzeit, Einzelzeit, Klicktypen, Fortschrittserhalt)
// Spezifikationsgrundlage: Regelbildschirm des Spiels (5 × 15 Aufgaben, je 12/15, max. 8 Minuten, max. 10 s je Aufgabe,
// verpasste Aufgaben zählen als Fehler) und D-009 (8-Minuten-Gesamtlimit).
import { test, expect } from '@playwright/test';
import { KEYS, gotoWithPausedClock, seedStorage, startMouseChallenge, state, solveCurrent, dragToZone, waitNext, advanceUntil, playFullChallenge } from './helpers.mjs';

for (const game of ['maus', 'touchpad']) {
  const key = game === 'maus' ? 'mouse' : 'touchpad';
  const other = game === 'maus' ? 'touchpad' : 'mouse';

  test.describe(game, () => {
    test(`F-10 ${game}: Challenge vollständig bestanden, Fortschritt gespeichert, anderer Fortschritt erhalten`, { tag: '@func' }, async ({ page }) => {
      // Fiktiver Vorzustand: das jeweils andere Gerät ist bereits bestanden
      await seedStorage(page, `games/${game}/`, { [KEYS.progress]: JSON.stringify({ [other]: true }) });
      await startMouseChallenge(page);
      const r = await playFullChallenge(page);
      for (const [t, n] of Object.entries(r.hits)) expect(n, `Treffer ${t}`).toBe(15);
      expect(r.heading).toContain('bestanden');
      expect(JSON.parse(r.progress)).toEqual({ [other]: true, [key]: true });
      // Freischaltung in der Übersicht für dieses Gerät
      await page.goto('games/');
      await page.evaluate(([k, d]) => localStorage.setItem(k, d), [KEYS.device, key]);
      await page.reload();
      expect(await page.evaluate(() => !document.getElementById('keyboard-link').hidden)).toBe(true);
    });

    test(`F-11 ${game}: Gesamtzeitlimit 8 Minuten beendet die Challenge (nicht vorher)`, { tag: '@func' }, async ({ page }) => {
      await gotoWithPausedClock(page, `games/${game}/`);
      await page.evaluate(() => localStorage.clear());
      await startMouseChallenge(page, { clock: true });
      await page.clock.runFor(478_000);
      let s = await state(page);
      expect(s.active, 'Spiel nach 478 s noch aktiv').toBe(true);
      await page.clock.runFor(4_000);
      s = await state(page);
      expect(s.active, 'Spiel nach 482 s beendet').toBe(false);
      expect(s.attempts).toBeLessThan(75);
      await page.clock.runFor(1_000);
      await expect(page.locator('#screen-end')).toBeVisible();
      await expect(page.locator('#end-heading')).toContainText('Weiter üben');
    });

    test(`F-12 ${game}: Einzelzeitlimit 10 s – verpasste Aufgabe zählt als Fehler`, { tag: '@func' }, async ({ page }) => {
      await gotoWithPausedClock(page, `games/${game}/`);
      await startMouseChallenge(page, { clock: true });
      const s0 = await state(page);
      await page.clock.runFor(9_900); // Startzeitpunkt höchstens 50 ms nach Aufgabenbeginn (angehaltene Uhr)
      let s = await state(page);
      expect(s.attempts, 'vor Ablauf von 10 s noch keine Wertung').toBe(s0.attempts);
      await page.clock.runFor(200);
      s = await state(page);
      expect(s.attempts, 'nach 10 s als Versuch gewertet').toBe(s0.attempts + 1);
      const hitsSum = Object.values(s.hits).reduce((a, b) => a + b, 0);
      expect(hitsSum, 'verpasste Aufgabe ist kein Treffer').toBe(0);
    });

    test(`F-13 ${game}: Nicht-Bestehen bei 11/15 in einem Bereich, Fortschritt bleibt unverändert`, { tag: '@func' }, async ({ page }) => {
      await seedStorage(page, `games/${game}/`, {});
      await startMouseChallenge(page);
      let skipped = 0;
      while (!(await page.locator('#screen-end').isVisible())) {
        const s = await state(page);
        if (!s.active || s.targets === 0) { await page.waitForTimeout(50); continue; }
        if (s.task === 'single' && skipped < 4) { skipped++; await waitNext(page, s.attempts); continue; }
        await solveCurrent(page, s.task);
        await waitNext(page, s.attempts);
      }
      const r = await page.evaluate((k) => ({ hits: { ...ccHitsByType }, progress: localStorage.getItem(k) }), KEYS.progress);
      expect(r.hits.single).toBe(11);
      await expect(page.locator('#end-heading')).toContainText('Weiter üben');
      expect(r.progress).toBeNull();
    });

    test(`F-14 ${game}: Gescheiterter Wiederholungsversuch entfernt bestandenen Fortschritt nicht`, { tag: '@func' }, async ({ page }) => {
      await gotoWithPausedClock(page, `games/${game}/`);
      await page.evaluate((v) => { localStorage.clear(); localStorage.setItem('computercampus-progress-v1', v); }, JSON.stringify({ [key]: true }));
      await startMouseChallenge(page, { clock: true });
      await page.clock.runFor(485_000);
      await page.clock.runFor(1_000);
      await expect(page.locator('#end-heading')).toContainText('Weiter üben');
      expect(JSON.parse(await page.evaluate((k) => localStorage.getItem(k), KEYS.progress))).toEqual({ [key]: true });
    });

    // Klicktypen: falsche Bedienhandlungen dürfen nicht als Treffer zählen
    const WRONG = [
      ['double', 'Einfachklick auf Doppelklick-Ziel', async (p, t) => { await t.click(); }],
      ['right', 'Linksklick auf Rechtsklick-Ziel', async (p, t) => { await t.click(); }],
      ['single', 'Rechtsklick auf Einfachklick-Ziel', async (p, t) => { await t.click({ button: 'right' }); }],
      ['close', 'Klick in den Fensterinhalt statt auf ✕', async (p, t) => { await t.locator('.win-body').click(); }],
      ['drag', 'Ablegen außerhalb der Zielzone', async (p, t) => { await dragToZone(p, t, { miss: true }); }],
    ];
    for (const [task, label, act] of WRONG) {
      test(`F-15 ${game}: ${label} zählt nicht als Treffer`, { tag: '@func' }, async ({ page }) => {
        await page.goto(`games/${game}/`);
        await startMouseChallenge(page);
        const s = await advanceUntil(page, task);
        await page.waitForTimeout(250);
        await act(page, page.locator('.target').first());
        await page.waitForTimeout(900); // Rechtsklick-Treffer werden nach 550 ms gewertet
        const after = await state(page);
        expect(after.hits[task], 'kein Treffer gezählt').toBe(s.hits[task]);
        expect(after.attempts, 'Aufgabe noch offen').toBe(s.attempts);
      });
    }

    // R-02 (vormals I-01): D-029 – ein Doppelklick auf ein Einfachklick-Ziel darf nicht als erfolgreicher Einfachklick gelten.
    // Pflichtprüfung (Kategorie R, nicht erfüllte Anforderung); im aktuellen Anwendungsstand erwartungsgemäß rot (B-03).
    test(`R-02 ${game}: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029)`, { tag: '@req' }, async ({ page }, info) => {
      await page.goto(`games/${game}/`);
      await startMouseChallenge(page);
      const s = await advanceUntil(page, 'single');
      await page.waitForTimeout(250);
      await page.locator('.target').first().dblclick();
      await page.waitForTimeout(400);
      const after = await state(page);
      const counted = after.hits.single > s.hits.single;
      info.annotations.push({ type: 'info', description: `Doppelklick auf Einfachklick-Ziel wird ${counted ? '' : 'nicht '}als Treffer gezählt.` });
      expect(counted, 'Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt)').toBe(false);
    });
  });
}
