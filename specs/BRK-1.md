---
id: BRK-1
tipo: bug
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-1 · bug · El idioma elegido se pierde al recargar en desarrollo

Repo: corderofolio · Riesgo estimado: bajo

Problema
Con `npm run dev`, al elegir EN y recargar, la página vuelve a ES. El valor guardado se pisa con "es" durante la carga.

Causa
lib/language-context.tsx:26-29: el efecto que guarda el idioma también corre al montar y escribe el valor inicial "es" (línea 15) antes de que se aplique el "en" leído en las líneas 17-24. En desarrollo, StrictMode (next.config.mjs:3) ejecuta los efectos dos veces: la segunda lectura ya encuentra "es" y deja la página en español. En producción también se escribe ese "es", pero enseguida se corrige a "en" y no se nota. Conclusión por lectura del código; no se ejecutó.

Criterios de aceptación
- Con "en" guardado en localStorage, al cargar la página nunca se escribe "es" en la clave `lang`. Se comprueba registrando las llamadas a `setItem` antes de cargar. Hoy falla, también contra el build de producción.
- Con el navegador en español, al elegir EN queda "en" en localStorage y, al recargar, el título de contacto y `<html lang>` siguen en inglés.
- Si después de elegir EN se vuelve a ES y se recarga, la página sigue en español.
- En la primera visita sin idioma guardado, un navegador en inglés muestra EN y uno en español muestra ES, sin escribir "es" durante la carga en el navegador en inglés.

Enfoque
En `lib/language-context.tsx`, guardar en localStorage solo cuando la persona elige un idioma (`toggle` o `setLang` del contexto), no al montar. El efecto que depende de `lang` queda solo para actualizar `<html lang>`. La lectura inicial y la detección del navegador no cambian, y StrictMode sigue activo.

En `tests/sitio.spec.ts`, agregar el test que registra las escrituras en localStorage durante la carga y completar los casos de recarga y primera visita.

Archivos probables
- lib/language-context.tsx
- tests/sitio.spec.ts

Riesgos
- Los tests corren contra el build de producción (playwright.config.ts:11-13) y esa configuración no se puede cambiar. El test cubre la causa, no el síntoma en `npm run dev`: conviene probar los pasos del ticket a mano.
- El idioma autodetectado deja de guardarse: si alguien no eligió y cambia el idioma del navegador, la página seguirá al navegador.
- Quienes ya tienen "es" guardado por este error seguirán viendo español hasta que elijan EN otra vez.
