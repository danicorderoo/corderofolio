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
  for (const id of ["home", "skills", "projects", "services", "blog", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeVisible();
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

  const secciones = ["home", "skills", "projects", "services", "blog", "contact"] as const;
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
    expect(botonMenu(page)).toHaveAttribute("aria-expanded", String(expandido));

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

test.describe("copiar el email", () => {
  type Pagina = import("@playwright/test").Page;
  type VentanaConClics = Window & { clics: (string | null)[]; rechazos: number };

  const email = contacts.find((c) => c.icon === "mail")!;
  // El nombre cambia al copiar: se busca como el único botón de Contacto.
  const boton = (page: Pagina) => page.locator("#contact").getByRole("button");
  const estado = (page: Pagina) => page.locator("#contact").getByRole("status");
  const enlace = (page: Pagina) =>
    page.locator("#contact").getByRole("link", { name: email.label });
  const tarjeta = (page: Pagina) =>
    page.locator("#contact .card-hard").filter({ hasText: email.value });

  /** Anota el `href` del enlace que recibe cada clic (o null) y evita que se abra. */
  const registrarClics = (page: Pagina) =>
    page.addInitScript(() => {
      const ventana = window as unknown as VentanaConClics;
      ventana.clics = [];
      document.addEventListener(
        "click",
        (e) => {
          const a = (e.target as Element).closest("a");
          ventana.clics.push(a?.getAttribute("href") ?? null);
          if (a) e.preventDefault();
        },
        true,
      );
    });
  const clics = (page: Pagina) =>
    page.evaluate(() => (window as unknown as VentanaConClics).clics);
  const portapapeles = (page: Pagina) => page.evaluate(() => navigator.clipboard.readText());

  /** Lleva la tarjeta a la vista y espera a que termine de aparecer. */
  const verTarjeta = async (page: Pagina) => {
    await tarjeta(page).scrollIntoViewIfNeeded();
    const aparicion = tarjeta(page).locator("..");
    await expect(aparicion).toHaveCSS("opacity", "1");
    await expect(aparicion).toHaveCSS("transform", "none");
  };

  test.describe("con el portapapeles permitido", () => {
    test.use({ permissions: ["clipboard-read", "clipboard-write"] });

    test("copia la dirección exacta sin activar el enlace ni abrir otra pestaña", async ({
      page,
      context,
    }) => {
      await registrarClics(page);
      await page.goto("/");
      await page.evaluate(() => navigator.clipboard.writeText("otra cosa"));
      await expect(boton(page)).toHaveText(t.contact.copy.es);

      await boton(page).click();

      await expect(boton(page)).toHaveText(t.contact.copied.es);
      expect(await portapapeles(page)).toBe(email.value);
      expect(await clics(page)).toEqual([null]);
      expect(context.pages()).toHaveLength(1);
    });

    test("vuelve a Copiar a los 2 segundos del último toque y la región lo acompaña", async ({
      page,
    }) => {
      await page.goto("/");
      await verTarjeta(page);
      await expect(estado(page)).toHaveText("");
      // El reloj falso se instala con la tarjeta ya visible: antes, traba la animación de entrada.
      await page.clock.install();
      await page.clock.pauseAt(new Date(Date.now() + 60_000));

      const tocar = async () => {
        await boton(page).click();
        // Ida y vuelta al portapapeles: la copia ya se resolvió antes de avanzar el reloj.
        expect(await portapapeles(page)).toBe(email.value);
        await expect(boton(page)).toHaveText(t.contact.copied.es);
        await expect(estado(page)).toHaveText(t.contact.copied.es);
      };
      const esperarCopiado = async () => {
        await expect(boton(page)).toHaveText(t.contact.copied.es);
        await expect(estado(page)).toHaveText(t.contact.copied.es);
      };
      const esperarCopiar = async () => {
        await expect(boton(page)).toHaveText(t.contact.copy.es);
        await expect(estado(page)).toHaveText("");
      };

      await tocar();
      await page.clock.runFor(1500);
      await esperarCopiado();
      await page.clock.runFor(1000);
      await esperarCopiar();

      await tocar();
      await page.clock.runFor(1500);
      await tocar();
      await page.clock.runFor(1500);
      await esperarCopiado();
      await page.clock.runFor(1000);
      await esperarCopiar();
    });

    test("en inglés dice Copy y Copied", async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("lang", "en"));
      await page.goto("/");
      await expect(boton(page)).toHaveText(t.contact.copy.en);

      await boton(page).click();

      await expect(boton(page)).toHaveText(t.contact.copied.en);
      await expect(estado(page)).toHaveText(t.contact.copied.en);
    });

    test("con Tab va del enlace al botón, y Enter y Espacio copian sin activar el enlace", async ({
      page,
    }) => {
      await registrarClics(page);
      await page.goto("/");
      await verTarjeta(page);
      await expect(page.locator("#contact a button")).toHaveCount(0);

      await page.locator("#contact").getByRole("link", { name: contacts[0].label }).focus();
      await page.keyboard.press("Tab");
      await expect(enlace(page)).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(boton(page)).toBeFocused();

      for (const tecla of ["Enter", "Space"]) {
        await page.evaluate(() => navigator.clipboard.writeText("otra cosa"));
        await page.keyboard.press(tecla);
        await expect.poll(() => portapapeles(page)).toBe(email.value);
      }
      expect(await clics(page)).toEqual([null, null]);
    });

    for (const ancho of [390, 1366]) {
      for (const lang of ["es", "en"] as const) {
        test(`a ${ancho} px en ${lang} hay un solo botón, sin tapar textos ni salirse`, async ({
          page,
        }) => {
          await page.setViewportSize({ width: ancho, height: 844 });
          await page.addInitScript((l) => window.localStorage.setItem("lang", l), lang);
          await page.goto("/");
          await expect(page.locator("html")).toHaveAttribute("lang", lang);
          await verTarjeta(page);
          await expect(boton(page)).toHaveCount(1);
          await expect(tarjeta(page).getByRole("button")).toHaveCount(1);

          const comprobar = async () => {
            // Posiciones de maquetado: no las altera la rotación de la tarjeta.
            const { marco, caja, textos } = await tarjeta(page).evaluate((el) => {
              const medir = (e: Element) => {
                const h = e as HTMLElement;
                return { arriba: h.offsetTop, izq: h.offsetLeft, ancho: h.offsetWidth, alto: h.offsetHeight };
              };
              return {
                marco: { ancho: (el as HTMLElement).clientWidth, alto: (el as HTMLElement).clientHeight },
                caja: medir(el.querySelector("button")!),
                textos: Array.from(el.querySelectorAll("h3, p"), medir),
              };
            });
            expect(caja.izq).toBeGreaterThanOrEqual(0);
            expect(caja.izq + caja.ancho).toBeLessThanOrEqual(marco.ancho);
            expect(caja.arriba + caja.alto).toBeLessThanOrEqual(marco.alto);
            expect(textos).toHaveLength(3);
            for (const texto of textos) {
              expect(texto.arriba + texto.alto).toBeLessThanOrEqual(caja.arriba);
            }
          };

          await comprobar();
          await boton(page).click();
          await expect(boton(page)).toHaveText(t.contact.copied[lang]);
          await comprobar();
        });
      }
    }
  });

  for (const caso of ["rechaza la copia", "no existe"] as const) {
    test(`si el portapapeles ${caso}, no dice Copiado ni hay errores`, async ({ page }) => {
      const errores: string[] = [];
      page.on("pageerror", (e) => errores.push(e.message));
      await page.addInitScript((existe) => {
        const ventana = window as unknown as VentanaConClics;
        ventana.rechazos = 0;
        const rechazar = () => {
          ventana.rechazos++;
          return Promise.reject(new DOMException("denegado", "NotAllowedError"));
        };
        Object.defineProperty(navigator, "clipboard", {
          value: existe ? { writeText: rechazar } : undefined,
        });
      }, caso === "rechaza la copia");
      await page.goto("/");

      await boton(page).click();
      // Da tiempo a que un error o un cambio de texto lleguen a la página.
      await page.waitForTimeout(300);

      expect(await page.evaluate(() => (window as unknown as VentanaConClics).rechazos)).toBe(
        caso === "rechaza la copia" ? 1 : 0,
      );
      await expect(boton(page)).toHaveText(t.contact.copy.es);
      await expect(estado(page)).toHaveText("");
      expect(errores).toEqual([]);
    });
  }

  test("el resto de la tarjeta sigue siendo el enlace mailto", async ({ page }) => {
    await registrarClics(page);
    await page.goto("/");
    await verTarjeta(page);

    // El mouse encima endereza la tarjeta: recién ahí su caja coincide con los bordes.
    await tarjeta(page).hover();
    await page.waitForTimeout(400);
    const marco = (await tarjeta(page).boundingBox())!;
    const copiar = (await boton(page).boundingBox())!;
    const centro = async (selector: string) => {
      const caja = (await enlace(page).locator(selector).first().boundingBox())!;
      return [caja.x + caja.width / 2, caja.y + caja.height / 2];
    };
    const margen = 5;
    const puntos = [
      await centro("svg"),
      await centro("h3"),
      await centro("p"),
      [marco.x + margen, marco.y + margen],
      [marco.x + marco.width - margen, marco.y + margen],
      [marco.x + margen, marco.y + marco.height - margen],
      [marco.x + marco.width - margen, marco.y + marco.height - margen],
      // Al lado y debajo del botón.
      [copiar.x + copiar.width + margen, copiar.y + copiar.height / 2],
      [copiar.x + copiar.width / 2, copiar.y + copiar.height + margen],
    ];
    for (const [x, y] of puntos) await page.mouse.click(x, y);

    expect(await clics(page)).toEqual(puntos.map(() => email.href));
  });
});

test.describe("ventana de Featured projects", () => {
  type Pagina = import("@playwright/test").Page;
  type Cuadro = {
    textos: number[];
    direcciones: number[];
    capturaOpaca: boolean;
    alto: number;
    services: number;
  };

  const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const ventana = (page: Pagina) => page.locator("#projects .lg\\:col-span-8 > div");
  const pestana = (page: Pagina, titulo: string) =>
    page.locator("#projects").getByRole("tab", { name: titulo });
  const captura = (page: Pagina, titulo: string) =>
    page.locator(`#projects img[alt^="${titulo} —"]`);

  /**
   * Toma una muestra por cuadro. Con `elegir`, primero hace clic en esa pestaña
   * dentro de la página, para no perder los primeros cuadros.
   */
  const muestrear = (page: Pagina, elegir: number | null, duracion: number) =>
    page.evaluate(
      async ({ elegir, duracion, datos }) => {
        const opacidad = (el: Element | null | undefined) => {
          let total = el ? 1 : 0;
          for (let e = el; e; e = e.parentElement) {
            const estilo = getComputedStyle(e);
            total *= estilo.visibility === "hidden" ? 0 : Number(estilo.opacity);
          }
          return total;
        };
        const ventana = document.querySelector<HTMLElement>("#projects .lg\\:col-span-8 > div")!;
        const buscar = (selector: string, texto: string) =>
          Array.from(ventana.querySelectorAll(selector)).find((e) => e.textContent === texto);
        const medir = () => ({
          textos: datos.map((d) => opacidad(buscar("h3", d.titulo))),
          direcciones: datos.map((d) => opacidad(buscar("span", d.host))),
          capturaOpaca: Array.from(ventana.querySelectorAll("img")).some(
            (img) => img.complete && img.naturalWidth > 0 && opacidad(img) > 0.99,
          ),
          alto: ventana.offsetHeight,
          services:
            document.querySelector("#services")!.getBoundingClientRect().top + window.scrollY,
        });

        if (elegir !== null) {
          document.querySelectorAll<HTMLElement>('#projects [role="tab"]')[elegir].click();
        }
        const cuadros: ReturnType<typeof medir>[] = [];
        const inicio = performance.now();
        do {
          await new Promise(requestAnimationFrame);
          cuadros.push(medir());
        } while (performance.now() - inicio < duracion);
        return cuadros;
      },
      { elegir, duracion, datos: projects.map((p) => ({ titulo: p.title, host: host(p.url) })) },
    ) as Promise<Cuadro[]>;

  const predominante = (opacidades: number[]) => opacidades.indexOf(Math.max(...opacidades));

  /** Lleva la ventana a la vista y espera a que termine de aparecer. */
  const verVentana = async (page: Pagina) => {
    await ventana(page).scrollIntoViewIfNeeded();
    await expect.poll(async () => (await muestrear(page, null, 0))[0].textos[0]).toBe(1);
  };

  const esperarProyecto = (page: Pagina, i: number) =>
    expect.poll(async () => (await muestrear(page, null, 0))[0].textos[i]).toBe(1);

  for (const ancho of [1366, 390]) {
    for (const lang of ["es", "en"] as const) {
      test(`a ${ancho} px en ${lang} no cambia de alto, no mueve Servicios y no recorta`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: ancho, height: 844 });
        await page.addInitScript((l) => window.localStorage.setItem("lang", l), lang);
        await page.goto("/");
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await verVentana(page);
        const inicial = (await muestrear(page, null, 0))[0];

        // Los 5 proyectos y de vuelta al primero.
        for (const i of [1, 2, 3, 4, 0]) {
          const cuadros = await muestrear(page, i, 500);
          await esperarProyecto(page, i);
          cuadros.push(...(await muestrear(page, null, 0)));
          for (const cuadro of cuadros) {
            expect(Math.abs(cuadro.alto - inicial.alto)).toBeLessThanOrEqual(1);
            expect(Math.abs(cuadro.services - inicial.services)).toBeLessThanOrEqual(1);
          }

          const proyecto = projects[i];
          const partes = [
            ventana(page).getByRole("heading", { name: proyecto.title }),
            ...proyecto.highlights.map((h) => ventana(page).getByText(h[lang], { exact: true })),
            ...proyecto.stack.map((s) =>
              ventana(page).getByText(s, { exact: true }).locator("visible=true"),
            ),
            ventana(page).getByRole("link", { name: t.projects.visit[lang] }),
          ];
          for (const parte of partes) {
            // El mismo stack se repite en otros proyectos: cuenta el que está a la vista.
            const elegido = parte.and(page.locator(":not([inert] *)"));
            await expect(elegido).toHaveCount(1);
            const caja = (await elegido.boundingBox())!;
            const marco = (await ventana(page).boundingBox())!;
            expect(caja.x).toBeGreaterThanOrEqual(marco.x - 1);
            expect(caja.y).toBeGreaterThanOrEqual(marco.y - 1);
            expect(caja.x + caja.width).toBeLessThanOrEqual(marco.x + marco.width + 1);
            expect(caja.y + caja.height).toBeLessThanOrEqual(marco.y + marco.height + 1);
          }
        }
      });
    }
  }

  test("durante el cambio siempre hay texto visible y coincide con la dirección", async ({
    page,
  }) => {
    await page.goto("/");
    await verVentana(page);

    for (const i of [1, 2, 3, 4, 0]) {
      const cuadros = await muestrear(page, i, 500);
      for (const { textos, direcciones } of cuadros) {
        expect(Math.max(...textos)).toBeGreaterThan(0.4);
        expect(predominante(direcciones)).toBe(predominante(textos));
      }
      await esperarProyecto(page, i);
    }
  });

  test("mantiene la captura anterior hasta que la nueva cargó", async ({ page }) => {
    let liberar = () => {};
    const demora = new Promise<void>((resolve) => (liberar = resolve));
    await page.route("**/_next/image**", async (route) => {
      if (!route.request().url().includes("clubi")) await demora;
      await route.continue();
    });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await verVentana(page);
    await expect.poll(async () => (await muestrear(page, null, 0))[0].capturaOpaca).toBe(true);

    const antes = await muestrear(page, 1, 600);
    expect(antes.every((c) => c.capturaOpaca)).toBe(true);
    await expect(captura(page, projects[0].title).locator("..")).toHaveCSS("opacity", "1");
    await expect(captura(page, projects[1].title).locator("..")).toHaveCSS("opacity", "0");

    const despues = muestrear(page, null, 1000);
    liberar();
    expect((await despues).every((c) => c.capturaOpaca)).toBe(true);
    await expect(captura(page, projects[1].title).locator("..")).toHaveCSS("opacity", "1");
    await expect(captura(page, projects[0].title).locator("..")).toHaveCSS("opacity", "0");
  });

  test("si una captura no carga, no deja la de otro proyecto", async ({ page }) => {
    await page.route(/_next\/image.*Real-seguros/, (route) => route.abort());
    await page.goto("/");
    await verVentana(page);

    await pestana(page, projects[1].title).click();

    await expect(captura(page, projects[1].title).locator("..")).toHaveCSS("opacity", "1");
    await expect(captura(page, projects[0].title).locator("..")).toHaveCSS("opacity", "0");
  });

  test("con movimiento reducido el cambio es inmediato", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await verVentana(page);

    for (const i of [1, 2, 3, 4, 0]) {
      const titulo = ventana(page).locator("h3", { hasText: projects[i].title });
      const [primero] = await muestrear(page, i, 0);
      const alPrincipio = await titulo.boundingBox();
      expect(primero.textos).toEqual(projects.map((_, j) => (j === i ? 1 : 0)));
      expect(primero.direcciones).toEqual(primero.textos);
      await muestrear(page, null, 400);
      expect(await titulo.boundingBox()).toEqual(alPrincipio);
    }
  });

  test("solo el proyecto elegido es accesible, con clic, mouse o teclado", async ({ page }) => {
    await page.goto("/");
    const seccion = page.locator("#projects");

    const esperarSolo = async (proyecto: (typeof projects)[number]) => {
      await expect(seccion.getByRole("heading", { level: 3 })).toHaveText([proyecto.title]);
      const enlace = seccion.getByRole("link", { name: t.projects.visit.es });
      await expect(enlace).toHaveCount(1);
      await expect(enlace).toHaveAttribute("href", proyecto.url);
    };

    for (const elegir of ["click", "hover", "focus"] as const) {
      for (const proyecto of [...projects].reverse()) {
        await pestana(page, proyecto.title)[elegir]();
        await esperarSolo(proyecto);
      }
    }

    // Desde la última pestaña, Tab llega al enlace de su proyecto y no a uno oculto.
    const ultimo = projects[projects.length - 1];
    await pestana(page, ultimo.title).focus();
    await page.keyboard.press("Tab");
    await expect(seccion.getByRole("link", { name: t.projects.visit.es })).toBeFocused();
    await esperarSolo(ultimo);
  });
});

test.describe("volver arriba desde el pie", () => {
  type Pagina = import("@playwright/test").Page;

  const enlace = (page: Pagina, lang: "es" | "en") =>
    page.locator("footer").getByRole("link", { name: t.footer.backToTop[lang], exact: true });
  const scroll = (page: Pagina) => page.evaluate(() => window.scrollY);

  const irAlFinal = async (page: Pagina) => {
    await page.goto("/");
    await page.evaluate(() =>
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
    );
    await expect.poll(() => scroll(page)).toBeGreaterThan(0);
  };

  test("hay un único enlace visible y cambia con el idioma", async ({ page }) => {
    await page.goto("/");
    await expect(enlace(page, "es")).toHaveCount(1);
    await expect(enlace(page, "es")).toBeVisible();
    await expect(enlace(page, "es")).toHaveText("Volver arriba");

    await page.getByRole("button", { name: "Cambiar idioma" }).click();

    await expect(enlace(page, "en")).toHaveCount(1);
    await expect(enlace(page, "en")).toBeVisible();
    await expect(enlace(page, "en")).toHaveText("Back to top");
    await expect(page.getByText("Volver arriba")).toHaveCount(0);
  });

  test("al hacer clic desde el final llega al inicio", async ({ page }) => {
    await irAlFinal(page);
    await enlace(page, "es").click();
    // El scroll es suave: hay que esperar a que termine.
    await expect.poll(() => scroll(page)).toBe(0);
  });

  test("con el foco en el enlace, Enter lleva al inicio", async ({ page }) => {
    await irAlFinal(page);
    await enlace(page, "es").focus();
    await expect(enlace(page, "es")).toBeFocused();
    expect(await scroll(page)).toBeGreaterThan(0);

    await page.keyboard.press("Enter");

    await expect.poll(() => scroll(page)).toBe(0);
  });

  for (const lang of ["es", "en"] as const) {
    test(`a 390 px en ${lang} entra en la pantalla y no se superpone`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.addInitScript((l) => window.localStorage.setItem("lang", l), lang);
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(enlace(page, lang)).toBeVisible();

      const { caja, otras, pantalla } = await enlace(page, lang).evaluate((el) => {
        // Todo enlace o elemento con texto propio del pie, salvo el que se mide.
        const otros = Array.from(document.querySelectorAll("footer *")).filter(
          (e) =>
            !el.contains(e) &&
            (e.tagName === "A" ||
              Array.from(e.childNodes).some(
                (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim(),
              )),
        );
        return {
          caja: el.getBoundingClientRect().toJSON() as DOMRect,
          otras: otros.map((e) => e.getBoundingClientRect().toJSON() as DOMRect),
          pantalla: document.documentElement.clientWidth,
        };
      });

      expect(caja.left).toBeGreaterThanOrEqual(0);
      expect(caja.right).toBeLessThanOrEqual(pantalla);
      expect(otras.length).toBeGreaterThan(0);
      for (const otra of otras) {
        const separadas =
          otra.right <= caja.left ||
          otra.left >= caja.right ||
          otra.bottom <= caja.top ||
          otra.top >= caja.bottom;
        expect(separadas).toBe(true);
      }
    });
  }
});

test.describe("el primer proyecto se llama Tildo", () => {
  test.use({ viewport: { width: 1024, height: 768 } });

  for (const lang of ["es", "en"] as const) {
    test(`en ${lang} dice Tildo y conserva su link y su captura`, async ({ page }) => {
      await page.addInitScript((l) => window.localStorage.setItem("lang", l), lang);
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      const seccion = page.locator("#projects");

      await expect(seccion.getByRole("tab").first()).toContainText("Tildo");
      await expect(seccion.getByRole("heading", { level: 3 })).toHaveText("Tildo");
      const captura = seccion.locator("img").first();
      await expect(captura).toHaveAttribute("alt", `Tildo — ${projects[0].tagline[lang]}`);
      await expect(captura).toHaveAttribute("src", /url=%2Fprojects%2Fclubi\.png&/);
      await expect(seccion.getByRole("link", { name: t.projects.visit[lang] })).toHaveAttribute(
        "href",
        "https://clubi.org",
      );

      const codigo = page.locator("#home pre");
      await expect(codigo).toBeVisible();
      await expect(codigo).toContainText('shipping: ["Tildo", "MVPs"]');

      // Todo el texto de la página, incluido el de los proyectos ocultos, sin los scripts.
      const texto = await page.locator("body").evaluate((body) => {
        const copia = body.cloneNode(true) as HTMLElement;
        copia.querySelectorAll("script").forEach((s) => s.remove());
        return copia.textContent ?? "";
      });
      expect(texto.replace(/clubi\.org/gi, "")).not.toMatch(/clubi/i);
    });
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
