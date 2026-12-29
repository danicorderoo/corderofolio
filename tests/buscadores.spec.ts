import { expect, test } from "@playwright/test";

const sitio = "https://corderofolio.vercel.app";

test("el head de / declara la dirección canónica fija y conserva los demás datos", async ({ page, request }) => {
  // La petición va a localhost: las direcciones no deben depender de ella.
  const respuesta = await request.get("/");
  expect(respuesta.status()).toBe(200);

  // Se parsea el HTML del servidor, sin ejecutar su JavaScript.
  const head = await page.evaluate((texto) => {
    const documento = new DOMParser().parseFromString(texto, "text/html");
    const valores = (selector: string, atributo: string) =>
      Array.from(documento.head.querySelectorAll(selector), (nodo) => nodo.getAttribute(atributo));
    return {
      canonical: valores('link[rel="canonical"]', "href"),
      ogUrl: valores('meta[property="og:url"]', "content"),
      titulo: documento.title,
      descripcion: valores('meta[name="description"]', "content"),
      ogTitulo: valores('meta[property="og:title"]', "content"),
      ogDescripcion: valores('meta[property="og:description"]', "content"),
      ogTipo: valores('meta[property="og:type"]', "content"),
    };
  }, await respuesta.text());

  // new URL() iguala la dirección con y sin barra final.
  const normalizar = (direcciones: (string | null)[]) =>
    direcciones.map((direccion) => new URL(direccion ?? "").href);

  expect(normalizar(head.canonical)).toEqual([`${sitio}/`]);
  expect(normalizar(head.ogUrl)).toEqual([`${sitio}/`]);
  expect(head).toMatchObject({
    titulo: "Daniel Cordero — Semi Senior Full-Stack Developer",
    descripcion: [
      "Portafolio de Daniel Cordero, Full-Stack Developer en Buenos Aires: productos web y móviles con React, Next.js, React Native, Node.js y NestJS, MVPs para startups y desarrollo asistido por IA. Creador de Clubi.",
    ],
    ogTitulo: ["Daniel Cordero — Semi Senior Full-Stack Developer"],
    ogDescripcion: [
      "Productos web y móviles de punta a punta con React, Next.js, React Native, Node.js y NestJS. MVPs para startups y desarrollo asistido por IA.",
    ],
    ogTipo: ["website"],
  });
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
