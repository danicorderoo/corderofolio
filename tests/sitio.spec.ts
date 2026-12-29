import { expect, test } from "@playwright/test";
import { contacts, projects, t } from "../lib/content";

const titulo = (page: import("@playwright/test").Page, id: string) =>
  page.locator(`#${id} h2`).first();

test("carga la página con todas las secciones y sin errores", async ({ page }) => {
  const errores: string[] = [];
  page.on("pageerror", (e) => errores.push(e.message));

  const respuesta = await page.goto("/");

  expect(respuesta?.status()).toBe(200);
  await expect(page).toHaveTitle(/Daniel Cordero/);
  for (const id of ["home", "skills", "projects", "services", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  for (const proyecto of projects) {
    await expect(page.locator("#projects").getByText(proyecto.title, { exact: true }).first()).toBeAttached();
  }
  expect(errores).toEqual([]);
});

test("muestra español por defecto y cambia a inglés", async ({ page }) => {
  await page.goto("/");
  await expect(titulo(page, "contact")).toHaveText(t.contact.title.es);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");

  await page.getByRole("button", { name: "Toggle language" }).click();

  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("recuerda el idioma elegido al recargar", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle language" }).click();
  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);

  await page.reload();

  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
});

test.describe("navegador en inglés", () => {
  test.use({ locale: "en-US" });

  test("la primera visita se muestra en inglés", async ({ page }) => {
    await page.goto("/");
    await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  });
});

test("los canales de contacto apuntan a su destino", async ({ page }) => {
  await page.goto("/");
  for (const contacto of contacts) {
    await expect(
      page.locator("#contact").getByRole("link", { name: contacto.label }),
    ).toHaveAttribute("href", contacto.href);
  }
});

test("al elegir un proyecto se muestra el enlace a su sitio", async ({ page }) => {
  await page.goto("/");
  const seccion = page.locator("#projects");
  for (const proyecto of projects) {
    await seccion.getByRole("tab", { name: proyecto.title }).click();
    await expect(
      seccion.getByRole("link", { name: t.projects.visit.es }),
    ).toHaveAttribute("href", proyecto.url);
  }
});
