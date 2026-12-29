---
id: BRK-12
tipo: bug
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-12 · bug · Corregir el salto al cambiar de proyecto en Featured projects

Repo: corderofolio · Riesgo estimado: bajo

Problema
Al cambiar de proyecto, la ventana cambia de alto y mueve lo de abajo, el texto se desvanece antes de que aparezca el nuevo y la captura puede entrar vacía. Durante unos 0,2 s se ven la dirección y el color del proyecto nuevo con el texto del anterior.

Causa
Todo está en components/Projects.tsx:
- Alto: solo se monta el proyecto activo (l. 15 y 132-190) y nada reserva el alto del más largo. Clubi tiene 4 puntos y los demás 2 o 3 (lib/content.ts:173-277).
- Texto: `AnimatePresence mode="wait"` (l. 132) espera a que salga el texto viejo (0,2 s) antes de montar el nuevo. La dirección (l. 107) y la sombra (l. 98) están fuera de esa animación y cambian enseguida.
- Captura: la imagen se monta recién al elegir el proyecto (l. 112-128), con la carga diferida de next/image, y la entrada de 0,3 s no espera a que cargue.
- Movimiento reducido: las animaciones de Framer Motion no consultan la preferencia, y la regla de app/globals.css:131 solo frena las de CSS.

Criterios de aceptación
- A 1366 px y 390 px, en español y en inglés, la ventana mide el mismo alto (±1 px) con los 5 proyectos y al volver a Clubi. Hoy falla.
- En esos mismos casos, la posición de #services en la página no cambia (±1 px), ni durante ni después de cada cambio. Hoy falla.
- Con cada proyecto, en ambos anchos e idiomas, el título, todos los puntos, el stack y el botón quedan completos dentro de la ventana, sin recorte.
- Midiendo cuadro a cuadro un cambio, siempre hay texto visible: la opacidad del texto entrante y la del saliente nunca son bajas a la vez. Hoy falla.
- Cuadro a cuadro, la dirección y el texto predominantes son siempre del mismo proyecto. Hoy falla.
- Con las capturas demoradas en el test, al elegir un proyecto por primera vez se sigue viendo la anterior hasta que la nueva cargó; nunca hay un hueco. Hoy falla.
- Con movimiento reducido, en el primer cuadro tras elegir un proyecto ya se ven su dirección y su texto completos, sin desplazamiento ni fundido. Hoy falla.
- Tras elegir un proyecto con clic, mouse o teclado, solo su título y su enlace «visitar» son accesibles por rol, y el enlace apunta a su sitio.

Enfoque
Solo cambia la ventana de components/Projects.tsx; la lista y el contenido quedan igual.

1. Alto: los textos de los 5 proyectos quedan montados y superpuestos en la misma celda. El más largo define el alto, sin números fijos, y se ajusta solo al ancho y al idioma.
2. Texto: el nuevo aparece mientras se va el anterior, sin esperar. La dirección cambia junto con el texto, en la misma transición.
3. Captura: las 5 quedan montadas y se cargan al acercarse a la sección. Si la elegida todavía no cargó, se mantiene la anterior hasta que esté lista. Si falla la carga, se cambia igual para no dejar la captura de otro proyecto.
4. Los proyectos no elegidos quedan ocultos también para el teclado y los lectores de pantalla, desde el momento del cambio.
5. Con movimiento reducido, el cambio es inmediato.

Los tests nuevos van en tests/sitio.spec.ts.

Archivos probables
- components/Projects.tsx
- tests/sitio.spec.ts

Riesgos
- Los proyectos con menos texto van a mostrar espacio vacío abajo (unos 170 px con Real Seguros en celular). Es la consecuencia de mantener el mismo alto.
- Las 5 capturas se descargan al acercarse a la sección, aunque no se elijan: más datos en celular.
- Con conexión lenta, la captura anterior puede verse unos instantes junto al texto del proyecto nuevo.
- Si los proyectos ocultos quedaran accesibles, habría enlaces repetidos y fallaría el test actual del enlace de cada proyecto.
- Los tests que miden cuadro a cuadro pueden ser inestables si dependen de tiempos exactos.

Fuera de alcance
Cambiar los textos, las capturas, los colores o el orden de los proyectos, y la forma de elegirlos (clic, mouse y teclado).
