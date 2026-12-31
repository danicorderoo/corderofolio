import { expect, test } from "@playwright/test";

const sitio = "https://corderofolio.vercel.app";

// La raíz de producción, con o sin barra final.
const raiz = new RegExp(`^${sitio.replaceAll(".", "\\.")}/?$`);

test("la página principal declara una sola dirección canónica", async ({ page }) => {
  await page.goto("/");

  const canonica = page.locator('head link[rel="canonical"]');
  await expect(canonica).toHaveCount(1);
  await expect(canonica).toHaveAttribute("href", raiz);
});

test("la página principal declara un solo og:url", async ({ page }) => {
  await page.goto("/");

  const url = page.locator('head meta[property="og:url"]');
  await expect(url).toHaveCount(1);
  await expect(url).toHaveAttribute("content", raiz);
});

test("conserva los demás datos para compartir", async ({ page }) => {
  await page.goto("/");

  const datos = {
    "og:title": "Daniel Cordero — Semi Senior Full-Stack Developer",
    "og:description":
      "Productos web y móviles de punta a punta con React, Next.js, React Native, Node.js y NestJS. MVPs para startups y desarrollo asistido por IA.",
    "og:type": "website",
  };
  for (const [propiedad, valor] of Object.entries(datos)) {
    await expect(page.locator(`head meta[property="${propiedad}"]`)).toHaveAttribute("content", valor);
  }
});

test("robots.txt permite indexar todo y señala el sitemap", async ({ request }) => {
  const respuesta = await request.get("/robots.txt");

  expect(respuesta.status()).toBe(200);
  expect(respuesta.headers()["content-type"]).toContain("text/plain");

  const lineas = (await respuesta.text()).split(/\r?\n/).map((linea) => linea.trim());
  expect(lineas).toContain("User-agent: *");
  expect(lineas).toContain("Allow: /");
  expect(lineas).toContain(`Sitemap: ${sitio}/sitemap.xml`);
  expect(lineas.filter((linea) => /^disallow\s*:\s*[^\s#]/i.test(linea))).toEqual([]);
});

test("sitemap.xml es XML válido con la portada y el artículo", async ({ page, request }) => {
  const respuesta = await request.get("/sitemap.xml");

  expect(respuesta.status()).toBe(200);
  expect(respuesta.headers()["content-type"]).toMatch(/^(application|text)\/xml/);

  // Se parsea con el DOMParser del navegador para no sumar dependencias.
  const xml = await page.evaluate((texto) => {
    const documento = new DOMParser().parseFromString(texto, "application/xml");
    return {
      errores: documento.getElementsByTagName("parsererror").length,
      raiz: documento.documentElement.localName,
      espacio: documento.documentElement.namespaceURI,
      locs: Array.from(documento.getElementsByTagName("loc"), (loc) => loc.textContent),
    };
  }, await respuesta.text());

  expect(xml).toEqual({
    errores: 0,
    raiz: "urlset",
    espacio: "http://www.sitemaps.org/schemas/sitemap/0.9",
    locs: [`${sitio}/`, `${sitio}/blog/brokk-software-factory`],
  });
});
