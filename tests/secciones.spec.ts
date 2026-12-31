import { expect, test, type Page } from "@playwright/test";
import { t } from "../lib/content";

const idiomas = ["es", "en"] as const;
const anchos = [390, 1366] as const;
type Idioma = (typeof idiomas)[number];

// En orden de aparición, con el color de la paleta que le toca a cada una.
const secciones = [
  { selector: "#home", fondo: "rgb(34, 26, 34)" },
  { selector: "#skills", fondo: "rgb(255, 133, 82)" },
  { selector: "#projects", fondo: "rgb(44, 34, 44)" },
  { selector: "#services", fondo: "rgb(255, 79, 163)" },
  { selector: "#blog", fondo: "rgb(34, 26, 34)" },
  { selector: "#contact", fondo: "rgb(247, 239, 224)" },
  { selector: "footer", fondo: "rgb(22, 16, 22)" },
];
const uniones = secciones.slice(1).map((s, i) => ({ ...s, anterior: secciones[i] }));

const abrir = async (page: Page, lang: Idioma, ancho = 1366) => {
  await page.setViewportSize({ width: ancho, height: 844 });
  await page.addInitScript((l) => window.localStorage.setItem("lang", l), lang);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
};

/** Corrimiento horizontal de la forma de cada corte respecto de su contenedor. */
const corrimientos = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll("[data-cut]"), (corte) => {
      const forma = corte.firstElementChild!.getBoundingClientRect();
      return forma.left - corte.getBoundingClientRect().left;
    }),
  );

const irA = (page: Page, y: number) =>
  page.evaluate(async (y) => {
    window.scrollTo({ top: y, behavior: "instant" });
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
  }, y);

/** Deja el borde superior de la sección en la mitad de la pantalla (o lo más cerca posible). */
const verUnion = async (page: Page, selector: string) => {
  const y = await page
    .locator(selector)
    .evaluate((el) => el.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2);
  await irA(page, y);
};

for (const lang of idiomas) {
  test(`en ${lang} no hay bandas con texto ni zigzag entre secciones`, async ({ page }) => {
    await abrir(page, lang);
    await expect(page.locator(".marquee, .marquee-track")).toHaveCount(0);
    // Solo queda el de "Cómo construyo", dentro de Servicios.
    await expect(page.locator(".divider-zig")).toHaveCount(1);
    await expect(page.locator("#services .divider-zig")).toHaveCount(1);
    // Entre secciones no hay ningún otro elemento.
    await expect(page.locator("main > :not(section)")).toHaveCount(0);
  });
}

test("cada sección y el pie tienen un fondo opaco de la paleta", async ({ page }) => {
  await abrir(page, "es");
  for (const { selector, fondo } of secciones) {
    await expect(page.locator(selector)).toHaveCSS("background-color", fondo);
  }
  for (const { fondo, anterior } of uniones) expect(fondo).not.toBe(anterior.fondo);
});

for (const ancho of anchos) {
  test(`a ${ancho} px las 6 uniones tienen corte del color anterior, solapado`, async ({ page }) => {
    await abrir(page, "es", ancho);
    await expect(page.locator("[data-cut]")).toHaveCount(6);
    const formas: string[] = [];

    for (const { selector, anterior } of uniones) {
      await verUnion(page, selector);
      const corte = page.locator(`${selector} > [data-cut]`);
      await expect(corte).toHaveCSS("color", anterior.fondo);
      await expect(corte).toHaveCSS("pointer-events", "none");
      formas.push((await corte.getAttribute("data-cut"))!);

      const caja = (await corte.boundingBox())!;
      const forma = (await corte.locator("> div").boundingBox())!;
      const previa = (await page.locator(anterior.selector).boundingBox())!;
      // Se mete en la sección anterior y no deja hueco.
      expect(previa.y + previa.height - caja.y).toBeGreaterThanOrEqual(1);
      expect(forma.y).toBeLessThanOrEqual(caja.y + 0.5);
      expect(forma.x).toBeLessThanOrEqual(0);
      expect(forma.x + forma.width).toBeGreaterThanOrEqual(ancho);
    }

    formas.forEach((forma, i) => expect(forma).not.toBe(formas[i - 1]));
    // Sin cortes redondeados: solo se alternan escalón y diagonal.
    expect(formas).toEqual(["step", "diagonal", "step", "diagonal", "step", "diagonal"]);
  });

  test(`a ${ancho} px los cortes se mueven sin tapar contenido ni cambiar el alto`, async ({
    page,
  }) => {
    await abrir(page, "es", ancho);
    const alto = () => page.evaluate(() => document.documentElement.scrollHeight);
    const altoInicial = await alto();
    const inicial = await corrimientos(page);

    for (let i = 0; i < uniones.length; i++) {
      const { selector, anterior } = uniones[i];
      await verUnion(page, selector);
      await expect
        .poll(async () => Math.abs((await corrimientos(page))[i] - inicial[i]))
        .toBeGreaterThanOrEqual(1);
      expect(Math.abs((await corrimientos(page))[i] - inicial[i])).toBeLessThanOrEqual(80);
      expect(await alto()).toBe(altoInicial);

      const pisados = await page.evaluate(
        ([actual, previa]) => {
          const corte = document.querySelector(`${actual} > [data-cut]`)!.getBoundingClientRect();
          return [actual, previa].flatMap((selector) =>
            Array.from(
              document.querySelectorAll(`${selector} .container-app :is(h1,h2,h3,h4,p,a,button,span)`),
            )
              .filter((el) => {
                const r = el.getBoundingClientRect();
                return r.height > 0 && r.top < corte.bottom && r.bottom > corte.top;
              })
              .map((el) => el.textContent),
          );
        },
        [selector, anterior.selector],
      );
      expect(pisados).toEqual([]);
    }
  });
}

test("con movimiento reducido los cortes no se mueven", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await abrir(page, "es");
  const inicial = await corrimientos(page);
  expect(inicial).toHaveLength(6);

  for (const { selector } of uniones) {
    await verUnion(page, selector);
    expect(await corrimientos(page)).toEqual(inicial);
  }
});

for (const lang of idiomas) {
  test(`en ${lang} los textos sobre los fondos tienen contraste suficiente`, async ({ page }) => {
    await abrir(page, lang);
    const textos = await page.evaluate((selectores) => {
      type Color = number[];
      const leer = (css: string): Color => {
        const [r, g, b, a = 1] = css.match(/[\d.]+/g)!.map(Number);
        return [r, g, b, a];
      };
      const luz = (c: Color) => {
        const [r, g, b] = c.map((v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };

      return selectores.flatMap((selector) => {
        const seccion = document.querySelector(selector)!;
        return Array.from(seccion.querySelectorAll<HTMLElement>("*")).flatMap((el) => {
          const texto = Array.from(el.childNodes)
            .filter((n) => n.nodeType === Node.TEXT_NODE)
            .map((n) => n.textContent)
            .join("")
            .trim();
          if (!texto || el.closest("[aria-hidden=true]")) return [];

          let base: Element = el;
          while (leer(getComputedStyle(base).backgroundColor)[3] < 1) base = base.parentElement!;
          const tituloDeTarjeta = el.matches(".card-hard h3");
          // Solo lo apoyado directamente sobre el fondo, más los títulos de tarjetas.
          if (base !== seccion && !tituloDeTarjeta) return [];

          const estilo = getComputedStyle(el);
          const fondo = leer(getComputedStyle(base).backgroundColor);
          const color = leer(estilo.color);
          const mezcla = [0, 1, 2].map((i) => color[i] * color[3] + fondo[i] * (1 - color[3]));
          const [claro, oscuro] = [luz(mezcla), luz(fondo)].sort((a, b) => b - a);
          const px = parseFloat(estilo.fontSize);
          const grande = px >= 24 || (px >= 18.66 && Number(estilo.fontWeight) >= 700);
          return [
            {
              texto,
              tituloDeTarjeta,
              claro: luz(mezcla) > luz(fondo),
              contraste: (claro + 0.05) / (oscuro + 0.05),
              minimo: grande ? 3 : 4.5,
            },
          ];
        });
      });
    }, secciones.map((s) => s.selector));

    expect(textos.length).toBeGreaterThan(20);
    expect(textos.filter((x) => x.contraste < x.minimo)).toEqual([]);
    const titulos = textos.filter((x) => x.tituloDeTarjeta);
    expect(titulos.length).toBeGreaterThan(0);
    expect(titulos.filter((x) => !x.claro)).toEqual([]);
  });

  for (const ancho of anchos) {
    test(`a ${ancho} px en ${lang} nada se sale de la pantalla`, async ({ page }) => {
      await abrir(page, lang, ancho);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        ancho,
      );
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
    });

    test(`a ${ancho} px en ${lang} el menú lleva al comienzo de cada sección`, async ({ page }) => {
      await abrir(page, lang, ancho);
      const ids = ["skills", "projects", "services", "blog", "contact", "home"] as const;

      for (const id of ids) {
        if (ancho < 768) await page.getByRole("button", { name: "Menu", exact: true }).click();
        await page.locator("header").getByRole("link", { name: t.nav[id][lang], exact: true }).click();

        // Inicio queda arriba de todo; el resto, debajo del margen del menú (6rem).
        const destino = id === "home" ? 0 : 96;
        await expect
          .poll(() =>
            page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)),
          )
          .toBe(destino);

        const titulo = page.locator(`#${id} :is(h1, h2)`).first();
        await expect(titulo).toBeInViewport({ ratio: 1 });
        const menu = (await page.locator("header nav").boundingBox())!;
        await expect
          .poll(async () => (await titulo.boundingBox())!.y)
          .toBeGreaterThanOrEqual(menu.y + menu.height);
        if (id !== "home") {
          const corte = (await page.locator(`#${id} > [data-cut]`).boundingBox())!;
          expect((await titulo.boundingBox())!.y).toBeGreaterThanOrEqual(corte.y + corte.height);
        }
      }
    });
  }
}
