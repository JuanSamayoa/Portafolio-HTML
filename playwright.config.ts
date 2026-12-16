import { defineConfig } from "@playwright/test";

const port = process.env.PW_PORT ?? "5173";
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  fullyParallel: false,
  reporter: isCI ? [["list"], ["html", { open: "never" }]] : "list",
  timeout: 30_000,
  expect: { timeout: 5_000 },
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    // El sitio se sirve por defecto en español; las pruebas de i18n simulan EN.
    locale: "es-GT",
    // En CI se usa el Chromium instalado y versionado por Playwright.
    ...(isCI ? {} : { channel: "chrome" }),
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  webServer: {
    // El sitio es 100% estático para GitHub Pages; usamos un servidor estático dumb
    // sobre dist/ para evitar la carga de Wrangler/@astrojs/cloudflare en pruebas.
    command: isCI
      ? `npx --yes serve dist/client -l ${port} --no-clipboard`
      : `pnpm build && npx --yes serve dist/client -l ${port} --no-clipboard`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !isCI,
    timeout: 90_000,
  },
});
