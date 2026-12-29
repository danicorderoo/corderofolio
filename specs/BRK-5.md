---
id: BRK-5
tipo: bug
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-5 · bug · El menú del celular queda abierto al tocar el logo DC

Repo: corderofolio · Riesgo estimado: bajo

Problema
En el celular, con el menú abierto, tocar el logo “DC” lleva al inicio pero deja el menú abierto, tapando la página.

Causa
En components/Navbar.tsx:39-42 el logo es un enlace a `#home` sin `onClick`, así que no cambia el estado `open` (línea 19). Los links del menú sí lo cierran con `onClick={() => setOpen(false)}` (línea 88). Como ir a `#home` no recarga la página, el menú sigue abierto.

Criterios de aceptación
- En pantalla de celular (390×844), desde una sección de abajo y con el menú abierto, tocar el logo “DC” cierra el menú: sus links dejan de verse. Este test falla hoy.
- En ese mismo caso, la página va al inicio: la URL termina en `#home` y el scroll vuelve arriba.
- Con el menú cerrado, tocar el logo lleva al inicio y el menú sigue cerrado.
- Tocar cada uno de los cinco links del menú lo sigue cerrando.

Enfoque
1. En components/Navbar.tsx, hacer que el logo cierre el menú al tocarlo, igual que los links de adentro. Se conserva el enlace a `#home`; no cambian el diseño ni el botón de menú.
2. En tests/sitio.spec.ts, agregar tests con tamaño de pantalla de celular que cubran los criterios. El tamaño se define dentro del test, sin tocar la configuración de Playwright.

Archivos probables
- components/Navbar.tsx
- tests/sitio.spec.ts

Riesgos
- El scroll al inicio es suave (app/globals.css:10): el test tiene que esperar a que termine o puede fallar de forma intermitente.

Fuera de alcance
Cambiar el diseño del menú o cerrarlo al tocar fuera de él.
