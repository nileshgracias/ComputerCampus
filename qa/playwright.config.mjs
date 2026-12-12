// WO-003 – Playwright-Konfiguration. Prüfwerkzeug, kein Anwendungscode.
import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.QA_PORT || 4173);
const project = process.env.QA_REPORT_NAME || 'local';

export default defineConfig({
  testDir: './tests',
  // Keine Wiederholungen: Instabile Tests dürfen Fehler nicht verdecken.
  retries: 0,
  fullyParallel: false,
  workers: process.env.CI ? 2 : 2,
  timeout: 240_000,
  expect: { timeout: 10_000 },
  forbidOnly: true,
  reporter: [
    ['list'],
    ['json', { outputFile: `reports/results-${project}.json` }],
    ['html', { open: 'never', outputFolder: `reports/html-${project}` }],
  ],
  use: {
    baseURL: `http://127.0.0.1:${PORT}/`,
    locale: 'de-DE',
    viewport: { width: 1366, height: 768 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: `node tools/static-server.mjs ${PORT}`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 20_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 768 } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1366, height: 768 } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1366, height: 768 } } },
  ],
});
