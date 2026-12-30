---
id: BRK-14
tipo: feature
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-30
---

BRK-14 · feature · Marcar en el menú la sección que se está viendo

Repo: corderofolio · Riesgo estimado: bajo

Problema
Al recorrer la página, el menú no indica en qué sección estás. Todos los enlaces se ven y se anuncian igual, en computadora y en celular.

Causa
Es una función que falta. `components/Navbar.tsx:21-26` escucha el scroll solo para saber si pasó de 20 px y nunca calcula la sección. Los enlaces de escritorio (`components/Navbar.tsx:53-61`) y de celular (`components/Navbar.tsx:86-95`) usan clases fijas y no tienen `aria-current`.

Criterios de aceptación
- A 1366 px, al desplazarse a cada una de las 5 secciones, solo su enlace del menú tiene `aria-current="location"` y los demás no tienen el atributo. Hoy falla.
- A 1366 px, el enlace actual tiene un color de fondo distinto del de los otros cuatro, con el mouse fuera del menú.
- A 390 px, al abrir el menú en cada sección, solo el enlace de esa sección está destacado y tiene `aria-current="location"`.
- Al llegar al final de la página, con el pie a la vista, el enlace destacado es el de `#contact`, a 1366 y a 390 px.
- Al cargar la página arriba de todo está destacado Inicio, y al volver arriba desde Contacto se destaca Inicio otra vez.
- Al tocar cada enlace del menú, cuando termina el desplazamiento queda destacado ese mismo enlace.
- Los criterios anteriores se cumplen en español y en inglés, y cambiar de idioma no cambia la sección destacada.

Enfoque
En `components/Navbar.tsx`, el mismo listener de scroll calcula también la sección actual, y se recalcula al cambiar el tamaño de la ventana.

Regla: es la última sección cuyo borde superior ya pasó una línea a un tercio del alto de la pantalla. Esa línea queda siempre por debajo de los 96 px de `scroll-padding-top` (`app/globals.css:11`), para que al tocar un enlace se marque su sección. Al llegar al final de la página se marca Contacto.

Los menús de escritorio y de celular usan ese mismo dato. El enlace actual lleva fondo amarillo del tema con texto oscuro y `aria-current="location"`, que es lo que anuncia el lector de pantalla. El rosa sigue siendo el color al pasar el mouse.

No cambian enlaces, orden, textos, ids de sección ni el pie. El logo no se marca, aunque también apunte a `#home`.

Las pruebas van en un archivo nuevo, para los dos tamaños y los dos idiomas.

Archivos probables
- components/Navbar.tsx
- tests/menu-seccion-actual.spec.ts

Riesgos
- Al tocar un enlace lejano, el desplazamiento suave hace que el destacado pase por las secciones intermedias antes de llegar.
- Las pruebas pueden ser inestables si no esperan a que termine el desplazamiento suave.
- El test automático comprueba `aria-current`, no la voz: cada lector de pantalla lo anuncia con sus propias palabras.

Fuera de alcance
Cambiar los enlaces, su orden, sus textos o la navegación del pie de página.
