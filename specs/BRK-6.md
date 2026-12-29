---
id: BRK-6
tipo: bug
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-6 · bug · El año del pie de página está fijo en 2026

Repo: corderofolio · Riesgo estimado: bajo

Problema
El copyright del pie de página muestra "© 2026 Daniel Cordero" con cualquier fecha. Desde el 1 de enero de 2027 va a mostrar un año viejo.

Causa
El año está escrito a mano en el JSX: `© 2026 Daniel Cordero.` en components/Footer.tsx:125. Nada en el componente lee la fecha.

Criterios de aceptación
- Con la fecha del navegador en enero de 2027, el pie muestra "© 2027 Daniel Cordero" y no aparece "2026". Hoy falla.
- Con la fecha en 2026, el pie sigue mostrando "© 2026 Daniel Cordero".
- El año sale de la hora local del visitante: en Buenos Aires, el 31/12/2026 a las 23:30 (ya 2027 en UTC) muestra 2026.
- Con la fecha en 2027, la página carga sin errores de JavaScript, aunque el sitio se haya generado en otro año.
- Con la fecha en 2027, al cambiar a inglés el pie sigue mostrando 2027, seguido del texto de derechos en inglés.

Enfoque
En `Footer`, reemplazar el 2026 fijo por el año local del navegador, leído después de montar el componente.\n\nNo alcanza con calcularlo al renderizar: la página se genera al publicar, así que el HTML traería el año de publicación y no coincidiría con el del visitante, lo que provoca un error de hidratación en React. Por eso el HTML inicial sale sin año (\"© Daniel Cordero.\") y el año aparece apenas carga el JavaScript. Así nunca se ve un año equivocado.\n\nEl resto del texto y el diseño no cambian. Los tests van en `tests/sitio.spec.ts`, con el reloj simulado de Playwright, que ya está disponible en la versión instalada.

Archivos probables
- components/Footer.tsx
- tests/sitio.spec.ts

Riesgos
- Sin JavaScript, o por un instante antes de que cargue, el copyright se ve sin año.
- Si la fecha del dispositivo está mal, el año también: es lo que pide el ticket.
- Si la página queda abierta durante el cambio de año, el año se actualiza recién al recargar.

Fuera de alcance
El resto de los textos y el diseño del pie de página.
