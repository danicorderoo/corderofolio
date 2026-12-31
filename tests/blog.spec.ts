import { expect, test, type Page } from "@playwright/test";
import { article, t } from "../lib/content";

const idiomas = ["es", "en"] as const;
type Idioma = (typeof idiomas)[number];

const sitio = "https://corderofolio.vercel.app";
const ids = ["home", "skills", "projects", "services", "blog", "contact"] as const;
const apartados = [
  "problema",
  "software-factory",
  "brokk",
  "tickets-gastos",
  "modelos",
  "trazabilidad",
  "validacion",
  "experiencia",
  "cierre",
];

const abrir = async (page: Page, ruta: string, lang: Idioma, ancho = 1366) => {
  await page.setViewportSize({ width: ancho, height: 844 });
  // Solo si no hay uno guardado: así el idioma elegido sobrevive a las cargas.
  await page.addInitScript((l) => {
    if (!window.localStorage.getItem("lang")) window.localStorage.setItem("lang", l);
  }, lang);
  await page.goto(ruta, { waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
};

for (const lang of idiomas) {
  test(`en ${lang} la portada tiene una sola tarjeta que abre el artículo`, async ({ page }) => {
    await abrir(page, "/", lang);
    const tarjeta = page.locator("#blog .card-hard");
    await expect(tarjeta).toHaveCount(1);
    await expect(tarjeta.locator("h3")).toHaveText(article.title[lang]);
    await expect(tarjeta.locator("p")).toHaveText(article.summary[lang]);

    await tarjeta.click();

    await expect(page).toHaveURL(new RegExp(`${article.path}$`));
    await expect(page.locator("h1")).toHaveText(article.title[lang]);
  });

  test(`en ${lang} el artículo abre directo, completo y sin errores`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    const respuesta = await page.request.get(article.path);
    expect(respuesta.status()).toBe(200);

    await abrir(page, article.path, lang);

    await expect(page.locator("h1")).toHaveText(article.title[lang]);
    expect(article.sections.map((s) => s.id)).toEqual(apartados);
    for (const apartado of article.sections) {
      const bloque = page.locator(`article #${apartado.id}`);
      await expect(bloque.locator("h2")).toHaveText(apartado.title[lang]);
      await expect(bloque.locator("p")).toHaveText(apartado.body[lang]);
    }
    expect(errores).toEqual([]);
  });

  test(`en ${lang} el menú y el pie del artículo llevan a la portada`, async ({ page }) => {
    await abrir(page, article.path, lang);

    const volver = page.getByRole("link", { name: t.blog.back[lang] });
    await expect(volver).toBeVisible();
    await expect(volver).toHaveAttribute("href", "/#blog");
    for (const zona of ["header", "footer"]) {
      for (const id of ids) {
        await expect(
          page.locator(zona).getByRole("link", { name: t.nav[id][lang], exact: true }),
        ).toHaveAttribute("href", `/#${id}`);
      }
    }
    await expect(page.locator("header a[aria-current]")).toHaveText([t.nav.blog[lang]]);

    await page.evaluate(() =>
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
    );
    await expect(page.locator("header a[aria-current]")).toHaveText([t.nav.blog[lang]]);
    await page.getByRole("link", { name: t.footer.backToTop[lang] }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page).toHaveURL(new RegExp(article.path));

    for (const id of ["contact", "skills"] as const) {
      await page.goto(article.path, { waitUntil: "networkidle" });
      await page.locator("header").getByRole("link", { name: t.nav[id][lang], exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/#${id}$`));
      await expect(page.locator(`#${id} h2`).first()).toBeInViewport();
    }
  });

  test(`desde ${lang}, el idioma cambia todo y se conserva entre páginas`, async ({ page }) => {
    const otro = lang === "es" ? "en" : "es";
    await abrir(page, "/", lang);
    await page.getByRole("button", { name: t.nav.toggleLanguage[lang] }).click();
    await expect(page.locator("#blog h2")).toHaveText(t.blog.title[otro]);
    await expect(page.locator("#blog h3")).toHaveText(article.title[otro]);

    await page.locator("#blog .card-hard").click();
    await expect(page.locator("h1")).toHaveText(article.title[otro]);
    await expect(page.locator("article #problema p")).toHaveText(article.sections[0].body[otro]);

    await page.getByRole("button", { name: t.nav.toggleLanguage[otro] }).click();
    await expect(page.locator("h1")).toHaveText(article.title[lang]);
    await expect(page.locator("article #problema p")).toHaveText(article.sections[0].body[lang]);
    await expect(page.locator("header a[aria-current]")).toHaveText(t.nav.blog[lang]);

    await page.getByRole("link", { name: t.blog.back[lang] }).click();
    await expect(page).toHaveURL(/\/#blog$/);
    await expect(page.locator("#blog h2")).toHaveText(t.blog.title[lang]);
    await expect(page.locator("#blog h2")).toBeInViewport();
  });

  for (const ancho of [390, 768, 1366]) {
    test(`a ${ancho} px en ${lang} nada se sale de la pantalla`, async ({ page }) => {
      for (const ruta of ["/", article.path]) {
        await abrir(page, ruta, lang, ancho);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(ancho);
        const afuera = await page.evaluate(() =>
          Array.from(document.querySelectorAll("h1,h2,h3,h4,p,a,button,li,span"))
            .filter((el) => !el.closest("[aria-hidden=true]"))
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 0 && (r.left < -1 || r.right > window.innerWidth + 1);
            })
            .map((el) => el.textContent),
        );
        expect(afuera).toEqual([]);
      }
    });
  }
}

test("el artículo declara sus propios datos para buscadores", async ({ page }) => {
  await page.goto(article.path);
  const url = `${sitio}${article.path}`;
  const titulo = `${article.title.es} — Daniel Cordero`;

  await expect(page).toHaveTitle(titulo);
  await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
    "content",
    article.summary.es,
  );
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", url);
  await expect(page.locator('head meta[property="og:url"]')).toHaveAttribute("content", url);
  await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute("content", titulo);
  await expect(page.locator('head meta[property="og:description"]')).toHaveAttribute(
    "content",
    article.summary.es,
  );
});
