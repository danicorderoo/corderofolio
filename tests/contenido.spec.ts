import { expect, test } from "@playwright/test";
import * as contenido from "../lib/content";

/** Devuelve la ruta de cada texto bilingüe al que le falta un idioma. */
function incompletos(valor: unknown, ruta: string): string[] {
  if (Array.isArray(valor)) return valor.flatMap((v, i) => incompletos(v, `${ruta}[${i}]`));
  if (typeof valor !== "object" || valor === null) return [];

  const o = valor as Record<string, unknown>;
  if ("es" in o || "en" in o) {
    const vacio = (v: unknown) =>
      Array.isArray(v)
        ? v.length === 0 || v.some(vacio)
        : typeof v !== "string" || v.trim() === "";
    return ["es", "en"].filter((lang) => vacio(o[lang])).map((lang) => `${ruta}.${lang}`);
  }
  return Object.entries(o).flatMap(([k, v]) => incompletos(v, `${ruta}.${k}`));
}

test("todo el contenido tiene texto en español y en inglés", () => {
  expect(incompletos({ ...contenido }, "content")).toEqual([]);
});
