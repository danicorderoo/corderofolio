---
id: BRK-7
tipo: bug
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-7 · bug · El botón del menú del celular no dice si está abierto

Repo: corderofolio · Riesgo estimado: bajo

Problema
En el celular, el botón del menú se anuncia siempre como "Menu". Quien usa un lector de pantalla no puede saber si está abierto o cerrado.

Causa
En components/Navbar.tsx:72-78 el botón tiene un `aria-label="Menu"` fijo (línea 74) y no tiene `aria-expanded`. El estado `open` (línea 19) solo cambia el ícono (línea 77) y muestra u oculta el panel (línea 82), así que el cambio es solo visual.

Criterios de aceptación
- En pantalla de celular, al cargar la página el botón "Menu" tiene aria-expanded="false" (hoy falla: el atributo no existe).
- Al tocar el botón, el menú se abre y el botón pasa a aria-expanded="true" (hoy falla).
- Al tocar el botón otra vez, el menú se cierra y el botón vuelve a aria-expanded="false".
- Después de abrir el menú y tocar cada uno de sus links, el botón queda en aria-expanded="false".
- Después de abrir el menú y tocar el logo DC, el botón queda en aria-expanded="false".
- El nombre accesible del botón sigue siendo "Menu" con el menú abierto y cerrado.

Enfoque
Agregar `aria-expanded` al botón del menú en Navbar.tsx, tomado del estado `open` que ya existe. Los links y el logo ya ponen ese estado en cerrado, así que el aviso se actualiza solo en todos los casos. No cambian el diseño ni el texto del botón.

Sumar los tests al bloque "menú en el celular" de tests/sitio.spec.ts, reutilizando sus funciones para abrir el menú y tocar los links y el logo.

Archivos probables
- components/Navbar.tsx
- tests/sitio.spec.ts

Riesgos
- Los tests comprueban el atributo, no lo que dice cada lector de pantalla: conviene una prueba manual con VoiceOver o TalkBack.

Fuera de alcance
El diseño del menú y el texto del botón.
