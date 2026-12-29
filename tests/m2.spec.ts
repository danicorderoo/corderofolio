import { expect, test } from "@playwright/test";

// Prueba controlada (BRK-4): falla a propósito en GitHub Actions para comprobar
// que Brokk escale al tercer fallo. No corregir ni mergear a master.
test("la suite no corre en GitHub Actions", () => {
  expect(process.env.GITHUB_ACTIONS).toBeUndefined();
});
