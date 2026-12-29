---
id: BRK-8
tipo: feature
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-8 · feature · Agregar robots.txt y sitemap.xml

Repo: corderofolio · Riesgo estimado: bajo

Problema
El sitio no tiene robots.txt ni sitemap.xml: las dos direcciones dan 404 y los buscadores no reciben indicaciones sobre qué indexar.

Causa
No es un bug, son archivos que faltan. En `public/` solo está `projects/` y en `app/` no hay rutas `robots` ni `sitemap`. `next.config.mjs:2-4` tampoco define ninguna reescritura que las sirva.

Criterios de aceptación
- GET /robots.txt responde 200 como texto plano (hoy da 404).
- /robots.txt aplica a todos los buscadores (`User-agent: *`), contiene `Allow: /` y no tiene ninguna regla `Disallow` con ruta.
- /robots.txt contiene la línea `Sitemap: https://corderofolio.vercel.app/sitemap.xml`.
- GET /sitemap.xml responde 200 con tipo de contenido XML (hoy da 404).
- /sitemap.xml se parsea como XML sin errores, su raíz es `urlset` con el espacio de nombres de sitemaps.org y su único `loc` es `https://corderofolio.vercel.app/`.

Enfoque
Agregar dos archivos estáticos en `public/`, que Next sirve desde la raíz del sitio:
- `robots.txt`: permite indexar todo y señala la dirección completa del sitemap.
- `sitemap.xml`: una sola entrada, la página principal. Las secciones (#skills, #projects, etc.) son anclas de esa misma página y no van aparte. Sin fecha de modificación, para no tener que mantenerla.

Se usan archivos estáticos porque hay una sola página y no hay nada que generar.

Los tests van en un archivo nuevo dentro de `tests/`: piden las dos direcciones al build de producción y revisan estado, tipo y contenido.

No se tocan los textos, el diseño ni los metadatos de `app/layout.tsx`.

Archivos probables
- public/robots.txt
- public/sitemap.xml
- tests/buscadores.spec.ts

Riesgos
- La dirección del sitio queda fija en los dos archivos: si cambia el dominio, hay que actualizarlos a mano.
- Los tests corren contra el build local, no contra el sitio publicado. `pruebas-produccion/` no se edita en un ticket (AGENTS.md:44), así que el 200 en producción se confirma a mano después del deploy.

Fuera de alcance
Los textos, el diseño y los metadatos de la página.
