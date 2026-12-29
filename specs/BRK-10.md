---
id: BRK-10
tipo: bug
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-10 · bug · Corregir BRK-9: Declarar la dirección canónica del sitio

Repo: corderofolio · Riesgo estimado: bajo

Problema
La página principal no declara su dirección canónica ni og:url, así que un buscador puede tomar como principal una dirección generada por Vercel. El primer intento (PR #18) salió con la sección Servicios oculta, falló en producción y se deshizo con la PR #19.

Causa
Falta original: `metadata` en app/layout.tsx:27-56 no define `alternates.canonical`, y su `openGraph` (líneas 50-55) no tiene `url`.
Rotura: no parece venir de la dirección canónica. La evidencia muestra `#services` con la clase `hidden`, y el historial tiene el commit 0c921a2, "Error a propósito para la demostración de vuelta atrás: esconder Servicios", incluido en la PR #18. No pude ver su diff, solo el mensaje. Hoy components/Services.tsx:37 está bien (`className="section"`).
No se detectó antes porque tests/sitio.spec.ts:36 usa `toBeAttached`, que pasa aunque la sección esté oculta; producción usa `toBeVisible` (pruebas-produccion/sitio.spec.ts:14).

Criterios de aceptación
- El head de / tiene un solo `link[rel="canonical"]` y apunta a la raíz de https://corderofolio.vercel.app, con o sin barra final. Hoy falla: no existe.
- El head de / tiene un solo `meta[property="og:url"]` y apunta a la raíz de https://corderofolio.vercel.app, con o sin barra final. Hoy falla: no existe.
- Las secciones home, skills, projects, services y contact están visibles en /, no solo presentes. Hoy pasa; falla si se repite el error de la PR #18.
- og:title, og:description y og:type conservan los valores actuales.

Enfoque
1. En app/layout.tsx, agregar a `metadata` la dirección canónica y la `url` de openGraph, las dos con la dirección absoluta de producción, fija. No se toma del dominio de la visita ni de variables de Vercel, para que las otras direcciones también apunten a la principal.
2. No recuperar la PR #18 entera ni revertir la #19: eso traería de nuevo el commit que esconde Servicios. Se escribe solo el cambio de metadatos.
3. En tests/buscadores.spec.ts, sumar las pruebas de canonical, og:url y los demás datos para compartir.
4. En tests/sitio.spec.ts, cambiar la comprobación de secciones de "presente" a "visible", para detectar este error antes de publicar.

No se tocan componentes, estilos ni `pruebas-produccion/`. Después de publicar, el flujo existente corre las pruebas de producción.

Archivos probables
- app/layout.tsx
- tests/buscadores.spec.ts
- tests/sitio.spec.ts

Riesgos
- Si se recupera la rama de la PR #18 o se revierte la #19, Servicios vuelve a quedar oculta.
- La dirección queda fija: si el sitio cambia de dominio, hay que actualizarla en app/layout.tsx, además de robots.txt y sitemap.xml.
- Next puede escribir la dirección sin barra final, mientras el sitemap la tiene. Es la misma página; los tests deben aceptar ambas formas.
