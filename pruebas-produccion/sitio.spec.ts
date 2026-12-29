import { expect, test } from "@playwright/test";

// Solo lo que diría que el sitio está roto. Los textos y los detalles se prueban en
// `tests/`: un cambio de contenido no tiene que hacer fallar estas pruebas.
const secciones = ["home", "skills", "projects", "services", "contact"];

test("responde, muestra las secciones y no tiene errores de JavaScript", async ({ page }) => {
  const errores: string[] = [];
  page.on("pageerror", (e) => errores.push(e.message));

  const respuesta = await page.goto("/");

  expect(respuesta?.status()).toBe(200);
  for (const id of secciones) await expect(page.locator(`#${id}`)).toBeVisible();
  await page.waitForLoadState("load");
  expect(errores).toEqual([]);
});

test("están los links principales", async ({ page }) => {
  await page.goto("/");
  for (const id of secciones) {
    await expect(page.locator(`header a[href="#${id}"]`).first()).toBeVisible();
  }
  await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
  await expect(page.locator('#projects a[href^="https://"]').first()).toBeVisible();
});

test("cambia el idioma", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  // Un clic antes de que cargue el JavaScript se pierde: se repite hasta que tome efecto.
  await expect(async () => {
    await page.getByRole("button", { name: "Cambiar idioma" }).click({ timeout: 1_000 });
    await expect(page.locator("html")).toHaveAttribute("lang", "en", { timeout: 2_000 });
  }).toPass({ timeout: 15_000 });
});
