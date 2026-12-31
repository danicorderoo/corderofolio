---
id: BRK-18
tipo: feature
repo: corderofolio
riesgo: alto
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-30
---

BRK-18 · feature · Crear la sección de blog con un primer artículo sobre Brokk

Repo: corderofolio · Riesgo estimado: alto

Problema
El portafolio es una sola página y no tiene dónde publicar artículos. Falta una sección de blog con un primer artículo sobre Brokk que se pueda leer y compartir por su propia dirección.

Causa
No es un bug, es algo que falta. `app/page.tsx:14-18` solo compone Hero, Skills, Projects, Services y Contact, y no hay otra ruta en `app/`. Los menús (`components/Navbar.tsx:8-14` y `components/Footer.tsx:10-16`) usan anclas como `#home`, que no funcionarían desde la página del artículo. Además, `app/layout.tsx:51-60` declara la portada como dirección canónica y para compartir: el artículo la heredaría.

Criterios de aceptación
- En la portada, a 390 y 1366 px y en ambos idiomas, el menú muestra "Blog", lleva a `#blog` y queda destacado al ver esa sección. Hoy falla.
- `#blog` muestra una sola tarjeta, con el título y el resumen del artículo; al tocarla se abre `/blog/brokk-software-factory`.
- Esa dirección, abierta directamente, responde 200 y muestra el artículo completo sin errores de JavaScript. Hoy da 404.
- El artículo tiene un enlace visible "Volver al portafolio" que lleva a `/#blog`, y las demás entradas del menú y del pie llevan a su sección de la portada.
- El artículo tiene, en ambos idiomas, un apartado con texto para cada tema: problema, software factory, tickets y gastos, distintos modelos, trazabilidad, validación con otro modelo y experiencia.
- Al cambiar el idioma en la portada o en el artículo, cambian el menú, la sección, el título y el cuerpo; el idioma se conserva al pasar de una página a la otra.
- A 390, 768 y 1366 px, en ambos idiomas, ni la portada ni el artículo tienen desplazamiento horizontal ni textos fuera de la pantalla.
- El artículo declara título, descripción, dirección canónica y `og:url` propios; el sitemap lista la portada y el artículo. Los datos de la portada no cambian.

Enfoque
**Sección:** \"Blog\" va en la portada, entre Servicios y Contacto, con fondo ciruela (`bg`) y una tarjeta. Se ajustan los cortes de Contacto y del pie para mantener la alternancia de formas y colores.

**Artículo:** página estática propia en `/blog/brokk-software-factory`, con el menú, el pie y el estilo del sitio, y un enlace para volver.

**Texto:** en `lib/content.ts`, en español e inglés y en primera persona. Orden: el problema de ir prompt tras prompt, por qué una software factory, qué es Brokk, tickets y gastos, distintos modelos, trazabilidad y bitácora, validación con otro modelo, mi experiencia y cierre. Solo usa las notas: sin cifras, ejemplos, fecha ni enlaces a Brokk.

**Menú y pie:** suman \"Blog\". En la portada conservan las anclas actuales; en el artículo apuntan a la portada, el menú destaca \"Blog\" y \"Volver arriba\" sube al inicio del artículo.

**Buscadores:** datos propios para el artículo y una entrada en el sitemap.

**Tests y documentación:** tests nuevos para el blog. Se actualizan los que fijan cinco entradas de menú, cinco cortes y una sola dirección en el sitemap, sin quitar comprobaciones. AGENTS.md y README dejan de describir una sola página.

Archivos probables
- app/page.tsx
- app/blog/brokk-software-factory/page.tsx
- components/Blog.tsx
- components/Article.tsx
- components/Navbar.tsx
- components/Footer.tsx
- components/Contact.tsx
- lib/content.ts
- public/sitemap.xml
- tests/blog.spec.ts
- tests/secciones.spec.ts
- tests/menu-seccion-actual.spec.ts
- tests/sitio.spec.ts
- tests/buscadores.spec.ts
- AGENTS.md
- README.md

Riesgos
- Los tests no pueden juzgar si el texto es fiel a las notas ni si suena a Daniel: conviene que lea ambos idiomas antes de publicar.
- Las pruebas de producción buscan anclas como `#home` en el menú de la portada: si cambiaran ahí, fallarían después de publicar.
- Con seis entradas, el menú de escritorio puede quedar apretado cerca de 768 px; quizá haya que reducir su espaciado.
- El idioma no forma parte de la dirección: quien abre el enlace ve el artículo en su propio idioma, y la vista previa al compartir y el título de la pestaña quedan en español.
- La sección nueva cambia el alto de la portada y puede afectar qué entrada se destaca cerca del final, sobre todo en pantallas altas.
- `/blog` sola seguirá dando 404: la lista de artículos vive en la portada, en `/#blog`.

Fuera de alcance
Editor o panel para escribir artículos, comentarios, buscador, categorías, suscripción y más artículos. No incluir cifras de tiempos o gastos, capturas ni ejemplos que el autor no haya dado.
