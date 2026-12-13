// WO-003-INTEGRATION-QS-04 (K-06): Konfiguration ausschließlich für synthetische Runner-Berichte.
// Kein Anwendungscode, kein Browserstart (die Testfunktionen verwenden keine Browser-Fixtures), fiktive Daten (D-008).
// Steuerung über Umgebung (nur durch generate.mjs gesetzt):
//   SYN_OUT      Zieldatei des JSON-Berichts
//   SYN_REPEAT   repeatEach für alle drei Projekte (Zahl wie in der Playwright-Konfiguration; Standard 1)
//   SYN_RETRIES  retries (Standard 0)
//   SYN_TMP      Ausgabeverzeichnis für Testartefakte (temporär, außerhalb des Repositorys)
import os from 'node:os';
import path from 'node:path';
import { defineConfig } from '@playwright/test';

const num = (v, d) => (v === undefined ? d : Number(v));
const repeatEach = num(process.env.SYN_REPEAT, 1);
export default defineConfig({
  testDir: './tests',
  outputDir: process.env.SYN_TMP || path.join(os.tmpdir(), 'qs04-synthetic-output'),
  retries: num(process.env.SYN_RETRIES, 0),
  fullyParallel: false,
  workers: 1,
  timeout: 10_000,
  forbidOnly: true,
  reporter: [['json', { outputFile: process.env.SYN_OUT || path.join(os.tmpdir(), 'qs04-synthetic-output', 'report.json') }]],
  projects: ['chromium', 'firefox', 'webkit'].map((name) => ({ name, repeatEach })),
});
