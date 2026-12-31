---
id: BRK-20
tipo: feature
repo: corderofolio
riesgo: medio
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-31
---

BRK-20 · feature · Mostrar una imagen de vista previa al compartir el portafolio

Repo: corderofolio · Riesgo estimado: medio

Problema
Ni la portada ni el artículo del blog declaran una imagen para compartir. En WhatsApp, LinkedIn y otras redes, la tarjeta sale sin una imagen propia que presente a Daniel.

Causa
Falta original: `openGraph` en app/layout.tsx:54-60 define url, título, descripción y tipo, pero no `images`. El artículo declara su propio `openGraph` en app/blog/brokk-software-factory/page.tsx:15, también sin imagen. Ese bloque reemplaza entero al del layout, así que agregarla solo en el layout no alcanzaría para el artículo.

Criterios de aceptación
- El head de / tiene un solo `og:image`, con dirección absoluta de https://corderofolio.vercel.app. Hoy falla: no existe.
- El head de /blog/brokk-software-factory tiene un solo `og:image`, con la misma dirección que la portada. Hoy falla.
- La ruta de esa imagen responde 200 como image/png, mide 1200×630, igual que lo declarado en `og:image:width` y `og:image:height`, y pesa menos de 300 KB.
- En las dos páginas, `og:image:alt` contiene "Daniel Cordero" y "Semi Senior Full-Stack Developer".
- Leyendo los píxeles, la imagen contiene el fondo #221A22, el crema #F7EFE0, el amarillo #FFD23F y al menos otro acento del sitio.
- El crema (solo en el nombre) y el amarillo (solo en el cartel del rol) quedan dentro del cuadrado central de 630×630, sin tocar sus bordes: no se cortan aunque la app recorte la vista previa.
- El nombre, medido por sus píxeles crema, ocupa al menos 480 px de ancho y 200 px de alto, para que se lea en un teléfono.
- En las dos páginas, título, descripción, og:title, og:description, og:url y og:type conservan los valores actuales.

Enfoque
1. Crear una única imagen fija, public/og.png, de 1200×630. Fondo ciruela, \"Daniel\" / \"Cordero\" en dos líneas grandes con Archivo Black en crema, y debajo el rol completo en tinta sobre un cartel amarillo con sombra dura. Formas Memphis en rosa, turquesa, naranja o violeta a los costados, sin tapar el texto.
2. Generarla con una captura de Playwright, que ya está instalado, usando las fuentes reales del sitio. El archivo auxiliar no se sube.
3. Definir una sola vez en lib/content.ts la dirección absoluta, las medidas y el texto alternativo, y usarlos en el `openGraph` de la portada y del artículo. La dirección va fija a producción, como la canónica actual.
4. Sumar las pruebas en tests/compartir.spec.ts. Los píxeles se leen con el canvas del navegador, sin dependencias nuevas.

No cambia nada visible en las páginas.

Archivos probables
- public/og.png
- lib/content.ts
- app/layout.tsx
- app/blog/brokk-software-factory/page.tsx
- tests/compartir.spec.ts

Riesgos
- Las pruebas miden colores, tamaño y posición, pero no leen el texto dibujado ni juzgan el estilo: hay que mirar la imagen antes de aprobar.
- La dirección apunta a producción: en la vista previa del PR, la tarjeta no mostrará la imagen hasta que se publique.
- WhatsApp y LinkedIn guardan las tarjetas: los enlaces ya compartidos pueden seguir sin imagen por un tiempo.
- La imagen es fija: si cambia el rol en el sitio, hay que volver a generarla.

Fuera de alcance
No cambiar textos, títulos, descripciones ni el diseño visible de las páginas. No crear una imagen distinta para cada artículo ni para cada idioma.
