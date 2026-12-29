import { defineConfig, devices } from "@playwright/test";

const port = 3100;

export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  use: { baseURL: `http://localhost:${port}`, locale: "es-AR" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], locale: "es-AR" } }],
  // Se prueba el build de producción: correr `npm run build` antes.
  webServer: {
    command: `npm run start -- -p ${port}`,
    port,
    reuseExistingServer: false,
  },
});
