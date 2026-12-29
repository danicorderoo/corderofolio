---
id: BRK-9
tipo: feature
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-9 · feature · Declarar la dirección canónica del sitio

Repo: corderofolio · Riesgo estimado: bajo

Problema
La página principal no declara su dirección canónica ni incluye og:url. Como el sitio también responde en las direcciones que genera Vercel, un buscador puede tomar una de esas como la principal.

Causa
No es un bug: faltan datos. `metadata` en app/layout.tsx:27-56 no define `alternates.canonical`, y su bloque `openGraph` (líneas 50-55) solo tiene title, description y type, sin `url`. La búsqueda en el repo no encontró otra declaración de canonical ni de og:url.

Criterios de aceptación
- El HTML que devuelve el servidor en / tiene en el head un solo link rel="canonical" y su dirección es https://corderofolio.vercel.app (hoy falla: no hay ninguno).
- El mismo head tiene una sola meta og:url y su dirección es https://corderofolio.vercel.app (hoy falla: no existe).
- Al pedir / desde localhost, canonical y og:url siguen apuntando a https://corderofolio.vercel.app y no a la dirección de la petición.
- El título, la descripción, og:title, og:description y og:type conservan sus valores actuales.
- Las pruebas actuales de secciones, idioma, menú, contacto y proyectos siguen pasando sin modificarlas.

Enfoque
En `metadata` de app/layout.tsx se agregan la dirección canónica y la `url` de openGraph, las dos con la dirección completa y fija del sitio. No se toma de variables de Vercel, porque en las direcciones generadas daría otro valor. No se tocan componentes ni estilos, así que la página se ve igual.

En tests/buscadores.spec.ts se agrega una prueba que lee el head de / y revisa canonical, og:url y que los demás datos no cambien. Compara las direcciones ya normalizadas, para que la barra final no importe: el sitemap la lleva y Next puede quitarla. Son equivalentes.

Archivos probables
- app/layout.tsx
- tests/buscadores.spec.ts

Riesgos
- Si el sitio pasa a un dominio propio, hay que actualizar esta dirección junto con robots.txt y sitemap.xml.
- Al estar en el layout, la página 404 y cualquier página futura heredan la canónica de la principal. Hoy el sitio tiene una sola página; si se suma otra, debe declarar la suya.
- Que se vea igual no se compara con capturas: el repo no tiene esa prueba. Lo respaldan las pruebas actuales y que solo cambian datos del head.

Fuera de alcance
Cambiar el título, la descripción, la imagen para compartir, robots.txt o sitemap.xml
