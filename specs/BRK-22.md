---
id: BRK-22
tipo: feature
repo: corderofolio
riesgo: medio
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-31
---

BRK-22 · feature · Mostrar el proyecto Clubi con su nombre nuevo, Tildo

Repo: corderofolio · Riesgo estimado: medio

Problema
La plataforma ahora se llama Tildo, pero el portfolio sigue diciendo Clubi en la tarjeta del proyecto, en el bloque de código del inicio y en la descripción para buscadores.

Causa
El nombre está escrito a mano en tres lugares: `lib/content.ts:176` (título del proyecto, que `components/Projects.tsx` usa en la lista, el encabezado y el texto alternativo de la captura), `components/Hero.tsx:154` (bloque de código) y `app/layout.tsx:31` (descripción). `tests/compartir.spec.ts:11` exige el texto viejo.

Criterios de aceptación
- En español y en inglés, la pestaña, el encabezado y el texto alternativo de la captura del primer proyecto dicen Tildo. Hoy falla.
- En escritorio (desde 1024 px), en español y en inglés, el bloque de código del inicio muestra "Tildo" en shipping. Hoy falla.
- En español y en inglés, el texto de la página principal no contiene “Clubi” (sin distinguir mayúsculas), salvo la dirección clubi.org. Hoy falla.
- La descripción de la página principal termina con “Creador de Tildo.” y el resto queda idéntico al actual. Hoy falla.
- El link del proyecto Tildo sigue apuntando a https://clubi.org y su captura sigue siendo /projects/clubi.png.

Enfoque
Reemplazar Clubi por Tildo en los tres textos: título del proyecto, bloque de código del inicio y final de la descripción. La lista, el encabezado y el texto alternativo de la captura cambian solos porque leen el título.

No se tocan la dirección, la captura, su archivo ni los demás textos. La barra de la ventana del proyecto sigue mostrando clubi.org, porque es la dirección real del link.

En los tests, actualizar la descripción esperada en `tests/compartir.spec.ts` y agregar en `tests/sitio.spec.ts` la comprobación del nombre en los dos idiomas y del link.

Archivos probables
- lib/content.ts
- components/Hero.tsx
- app/layout.tsx
- tests/compartir.spec.ts
- tests/sitio.spec.ts

Riesgos
- La captura todavía muestra la marca Clubi (logo, notificaciones y “0% comisión de Clubi”): junto al título Tildo se van a ver los dos nombres. Cambiarla está fuera de alcance.
- La barra de la ventana del proyecto sigue mostrando clubi.org; el test tiene que exceptuar solo esa dirección.
- Los buscadores pueden tardar en mostrar la descripción nueva.

Fuera de alcance
Cambiar la captura del proyecto o el nombre de su archivo, la dirección del link, el resto de los textos y el artículo del blog.
