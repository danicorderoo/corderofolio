---
id: BRK-3
tipo: bug
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-3 · bug · El botón de idioma se anuncia siempre en inglés

Repo: corderofolio · Riesgo estimado: bajo

Problema
Con el sitio en español, el lector de pantalla anuncia el botón de idioma en inglés (“Toggle language”). El texto no cambia con el idioma activo.

Causa
components/Navbar.tsx:66 tiene el texto fijo `aria-label="Toggle language"`. El componente ya conoce el idioma activo (`lang`, línea 17) y traduce los enlaces del menú (línea 58), pero no esta etiqueta. Tampoco existe una traducción para ella en `t.nav` (lib/content.ts:329-335).

Criterios de aceptación
- Con el sitio en español, el aria-label del botón de idioma es “Cambiar idioma” (este test hoy falla).
- Con el sitio en inglés, el aria-label del botón es “Toggle language”.
- Al pulsar el botón, el aria-label cambia al nuevo idioma sin recargar: de español a inglés y de vuelta a español.

Enfoque
1. Agregar en `t.nav` de lib/content.ts el texto de la etiqueta: “Cambiar idioma” en español y “Toggle language” en inglés.
2. En components/Navbar.tsx, usar ese texto según el idioma activo en lugar del fijo. El texto visible (EN/ES), los estilos y el botón de menú quedan igual.
3. En tests/sitio.spec.ts, agregar un test de la etiqueta en ambos idiomas y al alternar. Además, adaptar los 4 tests que hoy buscan el botón por “Toggle language” (líneas 49, 57, 69 y 111), porque arrancan en español. El de la línea 69 pulsa dos veces y debe buscar el botón con el nombre de cada idioma.

Archivos probables
- lib/content.ts
- components/Navbar.tsx
- tests/sitio.spec.ts

Riesgos
- Los 4 tests que buscan el botón por “Toggle language” con el sitio en español fallarán si no se adaptan en el mismo cambio.

Fuera de alcance
El botón de menú y cualquier cambio visual
