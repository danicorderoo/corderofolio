import { expect, test, type Page } from "@playwright/test";

const sitio = "https://corderofolio.vercel.app";
const imagen = `${sitio}/og.png`;

const paginas = [
  {
    ruta: "/",
    titulo: "Daniel Cordero — Semi Senior Full-Stack Developer",
    descripcion:
      "Portafolio de Daniel Cordero, Full-Stack Developer en Buenos Aires: productos web y móviles con React, Next.js, React Native, Node.js y NestJS, MVPs para startups y desarrollo asistido por IA. Creador de Tildo.",
    og: {
      "og:title": "Daniel Cordero — Semi Senior Full-Stack Developer",
      "og:description":
        "Productos web y móviles de punta a punta con React, Next.js, React Native, Node.js y NestJS. MVPs para startups y desarrollo asistido por IA.",
      "og:url": `${sitio}/`,
      "og:type": "website",
    },
  },
  {
    ruta: "/blog/brokk-software-factory",
    titulo: "Brokk: mi forma de trabajar con una software factory — Daniel Cordero",
    descripcion:
      "Por qué dejé de avanzar prompt tras prompt y pasé a trabajar con tickets, trazabilidad y validación.",
    og: {
      "og:title": "Brokk: mi forma de trabajar con una software factory — Daniel Cordero",
      "og:description":
        "Por qué dejé de avanzar prompt tras prompt y pasé a trabajar con tickets, trazabilidad y validación.",
      "og:url": `${sitio}/blog/brokk-software-factory`,
      "og:type": "article",
    },
  },
];

const meta = (page: Page, propiedad: string) => page.locator(`head meta[property="${propiedad}"]`);

for (const { ruta, titulo, descripcion, og } of paginas) {
  test(`${ruta} declara una sola imagen para compartir`, async ({ page }) => {
    await page.goto(ruta);

    await expect(meta(page, "og:image")).toHaveCount(1);
    await expect(meta(page, "og:image")).toHaveAttribute("content", imagen);
    await expect(meta(page, "og:image:width")).toHaveAttribute("content", "1200");
    await expect(meta(page, "og:image:height")).toHaveAttribute("content", "630");
    await expect(meta(page, "og:image:alt")).toHaveAttribute("content", /Daniel Cordero/);
    await expect(meta(page, "og:image:alt")).toHaveAttribute(
      "content",
      /Semi Senior Full-Stack Developer/,
    );
  });

  test(`${ruta} conserva sus demás datos`, async ({ page }) => {
    await page.goto(ruta);

    await expect(page).toHaveTitle(titulo);
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
      "content",
      descripcion,
    );
    for (const [propiedad, valor] of Object.entries(og)) {
      await expect(meta(page, propiedad)).toHaveAttribute("content", valor);
    }
  });
}

test("la imagen se sirve como PNG de menos de 300 KB", async ({ request }) => {
  const respuesta = await request.get(new URL(imagen).pathname);

  expect(respuesta.status()).toBe(200);
  expect(respuesta.headers()["content-type"]).toBe("image/png");
  expect((await respuesta.body()).byteLength).toBeLessThan(300_000);
});

test("la imagen usa los colores del sitio y el texto sobrevive al recorte", async ({ page }) => {
  await page.goto("/");

  const medidas = await page.evaluate(async (ruta) => {
    const bitmap = await createImageBitmap(await (await fetch(ruta)).blob());
    const { width, height } = bitmap;
    const contexto = new OffscreenCanvas(width, height).getContext("2d")!;
    contexto.drawImage(bitmap, 0, 0);
    const { data } = contexto.getImageData(0, 0, width, height);

    // Cantidad de píxeles exactos de cada color y el rectángulo que los contiene.
    const colores = ["#221a22", "#f7efe0", "#ffd23f", "#ff4fa3", "#3ddad7", "#ff8552", "#9b5de5"];
    const cajas = Object.fromEntries(
      colores.map((color) => [
        color,
        { pixeles: 0, izquierda: width, derecha: -1, arriba: height, abajo: -1 },
      ]),
    );
    for (let i = 0; i < data.length; i += 4) {
      const hex = "#" + [0, 1, 2].map((c) => data[i + c].toString(16).padStart(2, "0")).join("");
      const caja = cajas[hex];
      if (!caja) continue;
      const x = (i / 4) % width;
      const y = Math.floor(i / 4 / width);
      caja.pixeles++;
      caja.izquierda = Math.min(caja.izquierda, x);
      caja.derecha = Math.max(caja.derecha, x);
      caja.arriba = Math.min(caja.arriba, y);
      caja.abajo = Math.max(caja.abajo, y);
    }
    return { width, height, cajas };
  }, new URL(imagen).pathname);

  expect([medidas.width, medidas.height]).toEqual([1200, 630]);

  const { cajas } = medidas;
  const fondo = cajas["#221a22"];
  const crema = cajas["#f7efe0"];
  const amarillo = cajas["#ffd23f"];
  for (const caja of [fondo, crema, amarillo]) expect(caja.pixeles).toBeGreaterThan(1000);
  const otrosAcentos = ["#ff4fa3", "#3ddad7", "#ff8552", "#9b5de5"];
  expect(otrosAcentos.some((color) => cajas[color].pixeles > 1000)).toBe(true);

  // Cuadrado central de 630×630: columnas 285 a 914, filas 0 a 629, sin tocar los bordes.
  for (const caja of [crema, amarillo]) {
    expect(caja.izquierda).toBeGreaterThan(285);
    expect(caja.derecha).toBeLessThan(914);
    expect(caja.arriba).toBeGreaterThan(0);
    expect(caja.abajo).toBeLessThan(629);
  }

  expect(crema.derecha - crema.izquierda + 1).toBeGreaterThanOrEqual(480);
  expect(crema.abajo - crema.arriba + 1).toBeGreaterThanOrEqual(200);
});
