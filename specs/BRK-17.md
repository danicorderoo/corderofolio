---
id: BRK-17
tipo: feature
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-30
---

BRK-17 · feature · Agregar un enlace para volver arriba en el pie de página

Repo: corderofolio · Riesgo estimado: bajo

Problema
Al final de la página ningún enlace dice que vuelve al comienzo. El pie ya tiene dos que llevan ahí, el logo "DC" y "Inicio", pero ninguno lo aclara.

Causa
No es un bug: falta el enlace. En components/Footer.tsx:61 (logo) y :11 ("Inicio") ya se apunta a `#home`, que es la primera sección (components/Hero.tsx:21). En lib/content.ts:379-390 no hay un texto para "Volver arriba". El desplazamiento suave ya existe (app/globals.css:10) y se desactiva con movimiento reducido (app/globals.css:130).

Criterios de aceptación
- En español, el pie tiene un único enlace visible llamado "Volver arriba" (hoy falla: no existe).
- Al cambiar a inglés, ese enlace pasa a decir "Back to top" y ya no aparece "Volver arriba".
- Desde el final de la página, al hacer clic en el enlace la posición de desplazamiento llega a 0.
- Desde el final de la página, con el foco en el enlace, Enter lleva la posición de desplazamiento a 0.
- A 390 px de ancho, en español y en inglés, el enlace queda entero dentro del ancho de la pantalla y su caja no se superpone con la de ningún otro texto o enlace del pie.

Enfoque
1. Agregar en `t.footer` (lib/content.ts) el texto bilingüe: "Volver arriba" / "Back to top".
2. Agregar en components/Footer.tsx un enlace común a `#home`, con ese texto visible según el idioma. Al ser un enlace nativo, funciona con toque y teclado sin JavaScript extra.
3. Ubicarlo en una fila propia, entre las columnas del pie y la línea del copyright. Así no comparte renglón con otros textos en el celular ni aprieta la barra inferior en tablet.
4. Usar el estilo de los enlaces de navegación del pie. El resto del pie no cambia.
5. Sumar los tests de los criterios en tests/sitio.spec.ts, esperando a que termine el desplazamiento suave.

Archivos probables
- lib/content.ts
- components/Footer.tsx
- tests/sitio.spec.ts

Riesgos
- El pie queda un poco más alto por la fila nueva.
- El desplazamiento es suave: un test que mida la posición sin esperar puede fallar de forma intermitente.

Fuera de alcance
Un botón flotante que acompañe el desplazamiento y otros cambios en el pie de página.
