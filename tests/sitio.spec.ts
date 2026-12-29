import { expect, test } from "@playwright/test";
import { contacts, projects, t } from "../lib/content";

const titulo = (page: import("@playwright/test").Page, id: string) =>
  page.locator(`#${id} h2`).first();

const idiomaGuardado = (page: import("@playwright/test").Page) =>
  page.evaluate(() => window.localStorage.getItem("lang"));

type VentanaConRegistro = Window & { escriturasLang?: string[] };

/** Registra los valores que la página escribe en la clave `lang`. Llamar antes de cargar. */
const registrarEscrituras = (page: import("@playwright/test").Page) =>
  page.addInitScript(() => {
    const escrituras: string[] = [];
    (window as VentanaConRegistro).escriturasLang = escrituras;
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (clave, valor) {
      if (clave === "lang") escrituras.push(valor);
      original.call(this, clave, valor);
    };
  });

const escriturasRegistradas = (page: import("@playwright/test").Page) =>
  page.evaluate(() => (window as VentanaConRegistro).escriturasLang);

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

  await page.getByRole("button", { name: "Cambiar idioma" }).click();

  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("el botón de idioma se anuncia en el idioma activo", async ({ page }) => {
  await page.goto("/");
  const boton = page.locator("header button").first();
  await expect(boton).toHaveAttribute("aria-label", "Cambiar idioma");

  await boton.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(boton).toHaveAttribute("aria-label", "Toggle language");

  await boton.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(boton).toHaveAttribute("aria-label", "Cambiar idioma");
});

test("recuerda el idioma elegido al recargar", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Cambiar idioma" }).click();
  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  expect(await idiomaGuardado(page)).toBe("en");

  await page.reload();

  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("recuerda el español si se vuelve a elegir después del inglés", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Cambiar idioma" }).click();
  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  await page.getByRole("button", { name: "Toggle language" }).click();
  await expect(titulo(page, "contact")).toHaveText(t.contact.title.es);
  expect(await idiomaGuardado(page)).toBe("es");

  await page.reload();

  await expect(titulo(page, "contact")).toHaveText(t.contact.title.es);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test("con inglés guardado, la carga nunca escribe español", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("lang", "en"));
  await registrarEscrituras(page);

  await page.goto("/");

  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await escriturasRegistradas(page)).not.toContain("es");
  expect(await idiomaGuardado(page)).toBe("en");
});

test.describe("navegador en inglés", () => {
  test.use({ locale: "en-US" });

  test("la primera visita se muestra en inglés", async ({ page }) => {
    await registrarEscrituras(page);
    await page.goto("/");
    await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(await escriturasRegistradas(page)).toEqual([]);
    expect(await idiomaGuardado(page)).toBeNull();
  });
});

test("en la primera visita en español solo se guarda el idioma elegido", async ({ page }) => {
  await registrarEscrituras(page);
  await page.goto("/");
  // El español ya viene del servidor: elegir EN asegura que la detección ya corrió.
  await page.getByRole("button", { name: "Cambiar idioma" }).click();
  await expect(titulo(page, "contact")).toHaveText(t.contact.title.en);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await escriturasRegistradas(page)).toEqual(["en"]);
});

test.describe("menú en el celular", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  const secciones = ["home", "skills", "projects", "services", "contact"] as const;
  type Pagina = import("@playwright/test").Page;

  // Los links de escritorio están ocultos en este tamaño: por rol solo aparecen los del menú.
  const linkDelMenu = (page: Pagina, seccion: (typeof secciones)[number]) =>
    page.locator("header").getByRole("link", { name: t.nav[seccion].es, exact: true });

  const abrirMenu = async (page: Pagina) => {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    for (const seccion of secciones) await expect(linkDelMenu(page, seccion)).toBeVisible();
  };

  const esperarMenuCerrado = async (page: Pagina) => {
    for (const seccion of secciones) await expect(linkDelMenu(page, seccion)).toBeHidden();
  };

  const tocarLogo = (page: Pagina) =>
    page.locator("header").getByRole("link", { name: "DC", exact: true }).click();

  const scroll = (page: Pagina) => page.evaluate(() => window.scrollY);

  const irAbajo = async (page: Pagina) => {
    await page.goto("/#contact");
    await expect.poll(() => scroll(page)).toBeGreaterThan(844);
  };

  // El scroll es suave: hay que esperar a que termine.
  const esperarInicio = async (page: Pagina) => {
    await expect(page).toHaveURL(/#home$/);
    await expect.poll(() => scroll(page)).toBe(0);
  };

  test("tocar el logo con el menú abierto lo cierra y va al inicio", async ({ page }) => {
    await irAbajo(page);
    await abrirMenu(page);

    await tocarLogo(page);

    await esperarMenuCerrado(page);
    await esperarInicio(page);
  });

  test("tocar el logo con el menú cerrado va al inicio y no lo abre", async ({ page }) => {
    await irAbajo(page);
    await esperarMenuCerrado(page);

    await tocarLogo(page);

    await esperarInicio(page);
    await esperarMenuCerrado(page);
  });

  test("tocar cada link del menú lo cierra", async ({ page }) => {
    await page.goto("/");
    for (const seccion of secciones) {
      await abrirMenu(page);
      await linkDelMenu(page, seccion).click();
      await esperarMenuCerrado(page);
      await expect(page).toHaveURL(new RegExp(`#${seccion}$`));
    }
  });

  const botonMenu = (page: Pagina) => page.getByRole("button", { name: "Menu", exact: true });

  const esperarExpandido = (page: Pagina, expandido: boolean) =>
    expect(botonMenu(page)).toHaveAttribute("aria-expanded", expandido ? /true|false/ : "false");

  test("el botón del menú anuncia si está abierto o cerrado", async ({ page }) => {
    await page.goto("/");
    await esperarExpandido(page, false);

    // `botonMenu` busca por nombre exacto: también comprueba que sigue siendo "Menu".
    await abrirMenu(page);
    await esperarExpandido(page, true);

    await botonMenu(page).click();
    await esperarMenuCerrado(page);
    await esperarExpandido(page, false);
  });

  test("al tocar cada link del menú el botón queda como cerrado", async ({ page }) => {
    await page.goto("/");
    for (const seccion of secciones) {
      await abrirMenu(page);
      await esperarExpandido(page, true);
      await linkDelMenu(page, seccion).click();
      await esperarExpandido(page, false);
    }
  });

  test("al tocar el logo con el menú abierto el botón queda como cerrado", async ({ page }) => {
    await page.goto("/");
    await abrirMenu(page);
    await esperarExpandido(page, true);

    await tocarLogo(page);

    await esperarExpandido(page, false);
  });
});

test.describe("año del pie de página", () => {
  test.use({ timezoneId: "America/Argentina/Buenos_Aires" });

  const copyright = (page: import("@playwright/test").Page) =>
    page.locator("footer p", { hasText: "©" });

  test("en enero de 2027 muestra 2027, sin errores, también en inglés", async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    await page.clock.setFixedTime(new Date("2027-01-15T12:00:00-03:00"));

    await page.goto("/");

    await expect(copyright(page)).toHaveText(`© 2027 Daniel Cordero. ${t.footer.rights.es}`);
    await expect(page.locator("footer")).not.toContainText("2026");

    await page.getByRole("button", { name: "Cambiar idioma" }).click();

    await expect(copyright(page)).toHaveText(`© 2027 Daniel Cordero. ${t.footer.rights.en}`);
    expect(errores).toEqual([]);
  });

  test("en 2026 muestra 2026", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-06-15T12:00:00-03:00"));
    await page.goto("/");
    await expect(copyright(page)).toHaveText(`© 2026 Daniel Cordero. ${t.footer.rights.es}`);
  });

  test("usa la hora local del visitante y no UTC", async ({ page }) => {
    // En UTC ya es 1 de enero de 2027.
    await page.clock.setFixedTime(new Date("2026-12-31T23:30:00-03:00"));
    await page.goto("/");
    await expect(copyright(page)).toHaveText(`© 2026 Daniel Cordero. ${t.footer.rights.es}`);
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
