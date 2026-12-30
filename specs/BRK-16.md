---
id: BRK-16
tipo: feature
repo: corderofolio
riesgo: medio
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-30
---

BRK-16 · feature · Agregar un botón para copiar el email en Contacto

Repo: corderofolio · Riesgo estimado: bajo

Problema
En Contacto, toda la tarjeta de Email es un enlace `mailto:`. No hay forma de copiar la dirección sin seleccionarla a mano.

Causa
No es un bug, falta la función. En components/Contact.tsx:42-72 cada tarjeta es un único `<a>` con todo el contenido adentro; la de Email usa el `mailto:` de lib/content.ts:300. Un botón dentro de ese `<a>` sería HTML inválido y quedaría mezclado con el enlace para teclado y lector de pantalla, así que tiene que ir al lado.

Criterios de aceptación
- Al tocar Copiar en la tarjeta de Email, el portapapeles contiene exactamente la dirección de `contacts`, no se activa el enlace `mailto:` y no se abre otra pestaña. Hoy falla: no existe el botón.
- Tras copiar, el botón dice Copiado, sigue así a los 1,5 s y a los 2,5 s ya dice Copiar. Si se vuelve a tocar antes, los 2 segundos empiezan de nuevo.
- Tras copiar, una región `role="status"`, presente y vacía desde antes, contiene el texto Copiado; se vacía cuando el botón vuelve a Copiar.
- Si el portapapeles rechaza la copia o `navigator.clipboard` no existe, ni el botón ni la región dicen Copiado y no hay errores de página.
- Con el sitio en inglés, el botón dice Copy y, tras copiar, Copied; la región también dice Copied.
- Al tocar la tarjeta fuera del botón (ícono, texto o borde interno), se activa el enlace con el mismo `mailto:` de hoy.
- Con Tab se llega primero al enlace de Email y después al botón. Enter y Espacio en el botón copian sin activar el enlace, y el botón no está dentro de un `<a>`.
- Hay un solo botón de copiar en Contacto, dentro de la tarjeta de Email. A 390 y 1366 px, en ambos idiomas, no tapa los textos ni se sale de la tarjeta.

Enfoque
1. En components/Contact.tsx, solo para Email, el marco de la tarjeta (borde, sombra, rotación y efecto al pasar el mouse) pasa a un contenedor. Adentro van, como hermanos, el enlace, que sigue cubriendo toda la tarjeta, y el botón por encima, debajo de los textos. WhatsApp y LinkedIn quedan igual.
2. El botón copia el `value` del contacto con la API del portapapeles del navegador. Solo si la copia salió bien muestra Copiado por 2 segundos. Si falla, sigue diciendo Copiar, sin mensaje de error porque el ticket no lo pide.
3. Una región oculta a la vista anuncia Copiado al lector de pantalla.
4. Los textos Copiar/Copy y Copiado/Copied van en `t.contact`, en lib/content.ts.
5. Se agregan tests en tests/sitio.spec.ts con portapapeles permitido, rechazado y ausente, más los de clic, teclado, idioma y tamaño.

Archivos probables
- components/Contact.tsx
- lib/content.ts
- tests/sitio.spec.ts

Riesgos
- Al separar marco y enlace, la tarjeta de Email puede perder el efecto al pasar el mouse o al tocar, o dejar zonas que no abren el correo.
- El botón agrega alto a la tarjeta de Email. En escritorio, las otras dos de la fila se estiran para igualarla.
- El enlace tiene que seguir visible y llamarse Email: lo revisan tests/sitio.spec.ts:270 y pruebas-produccion/sitio.spec.ts:24, que no se toca.
- La copia solo funciona en HTTPS o localhost. En navegadores sin esa API el botón no hace nada visible.

Fuera de alcance
Las tarjetas de WhatsApp y LinkedIn, y los íconos del pie de página.
