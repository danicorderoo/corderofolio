import { defineConfig, devices } from "@playwright/test";

/** Corre contra el sitio publicado. `PRUEBAS_URL` sirve para probar otra dirección. */
export default defineConfig({
  testDir: ".",
  forbidOnly: true,
  // La repetición la hace el workflow: un fallo aislado no cuenta como sitio roto.
  retries: 0,
  timeout: 30_000,
  globalTimeout: 100_000,
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: process.env.PRUEBAS_URL ?? "https://corderofolio.vercel.app",
    locale: "es-AR",
    channel: process.env.CI ? "chrome" : undefined,
  },
});
