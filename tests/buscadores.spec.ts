import { expect, test } from "@playwright/test";

const sitio = "https://corderofolio.vercel.app";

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

test("sitemap.xml es XML válido con la página principal como única entrada", async ({ page, request }) => {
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
    locs: [`${sitio}/`],
  });
});
