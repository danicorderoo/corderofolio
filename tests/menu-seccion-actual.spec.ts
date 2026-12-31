import { expect, test, type Page } from "@playwright/test";
import { t } from "../lib/content";

const idiomas = ["es", "en"] as const;
const anchos = [390, 1366] as const;
const ids = ["home", "skills", "projects", "services", "blog", "contact"] as const;
type Idioma = (typeof idiomas)[number];
type Id = (typeof ids)[number];

const amarillo = "rgb(255, 210, 63)";

const abrir = async (page: Page, lang: Idioma, ancho: number) => {
  await page.setViewportSize({ width: ancho, height: 844 });
  await page.addInitScript((l) => window.localStorage.setItem("lang", l), lang);
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
};

/** Enlaces visibles del menú (el de escritorio o el desplegado), sin el logo. */
const enlaces = (page: Page) => page.locator("header div a:visible");

const botonMenu = (page: Page) => page.getByRole("button", { name: "Menu", exact: true });

const abrirMenu = async (page: Page, ancho: number) => {
  if (ancho < 768) await botonMenu(page).click();
  await expect(enlaces(page)).toHaveCount(ids.length);
};

const cerrarMenu = async (page: Page, ancho: number) => {
  if (ancho < 768) await botonMenu(page).click();
};

/** Solo el enlace de `id` tiene aria-current y el fondo destacado. */
const esperarActual = async (page: Page, id: Id) => {
  await page.mouse.move(0, 800);
  await expect
    .poll(() =>
      enlaces(page).evaluateAll((as) => as.map((a) => a.getAttribute("aria-current"))),
    )
    .toEqual(ids.map((x) => (x === id ? "location" : null)));
  await expect
    .poll(() =>
      enlaces(page).evaluateAll((as) => as.map((a) => getComputedStyle(a).backgroundColor)),
    )
    .toEqual(ids.map((x) => (x === id ? amarillo : "rgba(0, 0, 0, 0)")));
};

/** Sin animación, deja la sección donde la dejaría su enlace. */
const irA = (page: Page, id: Id) =>
  page.locator(`#${id}`).evaluate((el) => {
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "instant" });
  });

const irAlFinal = (page: Page) =>
  page.evaluate(() =>
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
  );

for (const lang of idiomas) {
  for (const ancho of anchos) {
    test(`a ${ancho} px en ${lang} el menú destaca la sección que se está viendo`, async ({
      page,
    }) => {
      await abrir(page, lang, ancho);

      for (const id of ids) {
        await irA(page, id);
        await abrirMenu(page, ancho);
        await esperarActual(page, id);
        await cerrarMenu(page, ancho);
      }
    });

    test(`a ${ancho} px en ${lang} arriba está Inicio y al final Contacto`, async ({ page }) => {
      await abrir(page, lang, ancho);
      await abrirMenu(page, ancho);
      await esperarActual(page, "home");

      await irAlFinal(page);
      await expect(page.locator("footer")).toBeInViewport();
      await esperarActual(page, "contact");

      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await esperarActual(page, "home");
    });

    test(`a ${ancho} px en ${lang} tocar un enlace deja destacado ese enlace`, async ({ page }) => {
      await abrir(page, lang, ancho);

      for (const id of ["skills", "projects", "services", "blog", "contact", "home"] as const) {
        await abrirMenu(page, ancho);
        await page.locator("header").getByRole("link", { name: t.nav[id][lang], exact: true }).click();
        await expect
          .poll(() =>
            page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)),
          )
          .toBe(id === "home" ? 0 : 96);

        await abrirMenu(page, ancho);
        await esperarActual(page, id);
        await cerrarMenu(page, ancho);
      }
    });

    test(`a ${ancho} px desde ${lang}, cambiar de idioma no cambia la sección`, async ({
      page,
    }) => {
      await abrir(page, lang, ancho);
      const otro = lang === "es" ? "en" : "es";

      for (const id of ids) {
        await page.locator("html[lang]").waitFor();
        await irA(page, id);
        await abrirMenu(page, ancho);
        await esperarActual(page, id);

        for (const [desde, hacia] of [
          [lang, otro],
          [otro, lang],
        ] as const) {
          await page.getByRole("button", { name: t.nav.toggleLanguage[desde] }).click();
          await expect(page.locator("html")).toHaveAttribute("lang", hacia);
          await page.evaluate(async () => {
            for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
          });
          await esperarActual(page, id);
        }
        await cerrarMenu(page, ancho);
      }
    });
  }
}

// En una pantalla alta, Contacto no llega a la línea de un tercio: vale por ser el final.
test("al agrandar la ventana se recalcula la sección, y el final marca Contacto", async ({
  page,
}) => {
  await abrir(page, "es", 1366);
  await irAlFinal(page);
  await esperarActual(page, "contact");

  await page.setViewportSize({ width: 1366, height: 2400 });
  await irAlFinal(page);
  await esperarActual(page, "contact");
  const top = await page.locator("#contact").evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThan(800);

  // Un poco antes del final ya no vale esa regla; al achicar, Contacto vuelve a pasar la línea.
  await page.evaluate(() => window.scrollBy({ top: -100, behavior: "instant" }));
  await esperarActual(page, "blog");
  // Con las entradas animadas todavía en curso, Chromium no ancla el scroll al agrandar.
  await page.waitForTimeout(1500);
  await page.setViewportSize({ width: 1366, height: 4000 });
  await esperarActual(page, "contact");
});
