---
id: BRK-13
tipo: feature
repo: corderofolio
riesgo: alto
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-30
---

BRK-13 · feature · Separar las secciones con color y cortes en lugar de bandas

Repo: corderofolio · Riesgo estimado: alto

Problema
Entre las secciones hay tres bandas inclinadas con texto en movimiento y líneas en zigzag que se ven genéricas. Todas las secciones comparten el mismo fondo oscuro, así que sin esas bandas nada las distingue.

Causa
Las bandas están en app/page.tsx:18, 25 y 32, y los zigzag en app/page.tsx:20-23 y 27-30. Hay otro zigzag en el borde del pie (components/Footer.tsx:53-56). El fondo único sale de `bg-bg` en app/layout.tsx:73: ni `.section` (app/globals.css:43) ni inicio (components/Hero.tsx:22) ni el pie (components/Footer.tsx:52) definen uno propio.

Criterios de aceptación
- En español y en inglés no hay bandas con texto en movimiento ni zigzag entre secciones, incluido el borde del pie. Hoy falla.
- Inicio, stack, proyectos, servicios, contacto y pie tienen cada uno un fondo opaco de la paleta, distinto al de la sección vecina. Hoy falla.
- Las 5 uniones tienen un corte con el color exacto de la sección anterior, solapado con ella (sin línea ni hueco), y dos uniones seguidas no repiten forma.
- Al bajar, la forma de cada corte se desplaza entre 1 y 80 px, no se superpone a textos ni botones y el alto de la página no cambia.
- Con movimiento reducido, la posición de los cortes es la misma antes y después de bajar.
- Los textos apoyados directamente sobre los fondos nuevos, en ambos idiomas, tienen contraste de 4,5 a 1 o más (3 a 1 en títulos grandes). Los títulos dentro de tarjetas siguen claros.
- A 390 y 1366 px, en ambos idiomas, no hay desplazamiento horizontal y ningún texto ni botón queda fuera de la pantalla.
- A 390 y 1366 px, al elegir cada sección en el menú se llega a su comienzo, con el título entero en pantalla y sin que lo tapen el menú ni el corte.

Enfoque
1. Quitar las bandas y los zigzag entre secciones, y borrar los componentes, textos y animaciones que queden sin uso.
2. Fondos: inicio ciruela actual, stack naranja, proyectos ciruela claro (`bg-soft`), servicios rosa, contacto crema y pie negro cálido (`ink`). Así las figuras decorativas no se pierden sobre su propio color.
3. Sobre naranja, rosa y crema, títulos y textos pasan a oscuro. Las tarjetas siguen oscuras con texto claro. En el pie se aclaran los textos tenues.
4. Un componente nuevo dibuja el corte arriba de cada sección, con el color de la anterior: escalón, semicírculos, diagonal, escalón, semicírculos. Es decorativo, no recibe clics y queda detrás del contenido.
5. La forma es más ancha que la pantalla y se mueve apenas en horizontal con el scroll, usando Framer Motion (ya instalado). Va recortada en su propio contenedor y queda quieta con movimiento reducido.
6. Ajustar el espacio superior donde el corte no entre, sobre todo en el pie.
7. El zigzag junto a "Cómo construyo" se conserva: está dentro de Servicios, no entre secciones.
8. Actualizar README y AGENTS.md.

Archivos probables
- app/page.tsx
- app/globals.css
- tailwind.config.ts
- components/memphis/SectionCut.tsx
- components/memphis/Marquee.tsx
- components/memphis/MarqueeCta.tsx
- components/Hero.tsx
- components/Skills.tsx
- components/Projects.tsx
- components/Services.tsx
- components/Contact.tsx
- components/Footer.tsx
- lib/content.ts
- tests/secciones.spec.ts
- README.md
- AGENTS.md

Riesgos
- Las tarjetas heredan el color de texto: si la sección pasa a texto oscuro sin fijar el claro en la tarjeta, sus títulos quedan ilegibles.
- Las sombras o bordes de algunas tarjetas pueden perderse sobre un fondo del mismo color: naranja en stack, rosa en servicios, borde crema en contacto.
- Los cortes pueden tapar parte de las figuras decorativas cercanas al borde, sobre todo en el pie.
- Según el zoom o la pantalla puede asomar una línea fina en la unión; se evita solapando los colores.
- El alto total de la página cambia una vez al quitar las bandas y ajustar espacios; al bajar queda fijo.
- Los tests miden color, posición y contraste, pero no si el resultado gusta: conviene mirarlo en la vista previa.

Fuera de alcance
Cambiar los textos, el orden o la estructura interna de las secciones, las figuras decorativas de fondo, la tipografía y el funcionamiento de Featured projects. Agregar colores que no estén en la paleta.

Preguntas
- ¿Te sirven fondos vivos en stack (naranja), servicios (rosa) y contacto (crema), alternados con oscuros? Es lo que propongo: los tonos oscuros de la paleta son tan parecidos que casi no separarían. La alternativa es mantener todo el sitio oscuro.
