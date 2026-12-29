---
id: BRK-2
tipo: test
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-2 · test · Cubrir que el idioma detectado no se guarda

Repo: corderofolio · Riesgo estimado: bajo

Problema
La detección automática del idioma hoy no escribe en localStorage, pero ningún test lo asegura. Si alguien vuelve a guardar el idioma detectado, la suite puede seguir en verde.

Causa
Es un hueco de cobertura, no un bug: lib/language-context.tsx:17-24 detecta sin guardar y solo `chooseLang` (líneas 31-34) escribe. En tests/sitio.spec.ts:102, el test del navegador en inglés solo exige que no se escriba "es": si se guardara el "en" detectado, pasaría igual. Para un navegador en español sin idioma guardado, ningún test revisa las escrituras de la carga (líneas 44-53). Conclusión por lectura; no se ejecutaron los tests.

Criterios de aceptación
- Navegador en inglés, primera visita: con la página ya en inglés, el registro de escrituras en `lang` está vacío y `localStorage.getItem("lang")` es null.
- Navegador en español, primera visita: tras cargar y elegir EN, el registro de escrituras es exactamente ["en"]; la carga no escribió nada.
- Los tests pasan con el código actual. El del navegador en inglés falla si se agrega a mano un guardado del idioma detectado, y ambos fallan si vuelve el guardado al montar de BRK-1.

Enfoque
Solo cambia `tests/sitio.spec.ts`, reutilizando `registrarEscrituras`, `escriturasRegistradas` e `idiomaGuardado`.

En el test existente del navegador en inglés, reemplazar la comprobación de que no se escribió "es" por una más estricta: ninguna escritura y ningún valor guardado, después de esperar el título en inglés.

Agregar un test para el navegador en español sin idioma guardado. Como la página ya viene en español desde el servidor, ver el título no prueba que la detección haya corrido. Por eso el test elige EN, espera el título en inglés y comprueba que la única escritura fue "en". Eso también confirma que el registro funciona.

El código del sitio no se toca. Para validar los tests, reponer temporalmente cada guardado en local, volver a compilar, ver que fallan y descartar ese cambio.

Archivos probables
- tests/sitio.spec.ts

Riesgos
- Los tests corren contra el build de producción (playwright.config.ts:11-13): sin `npm run build` antes, se prueba una versión vieja. No cubren `npm run dev`.
- El registro solo ve escrituras hechas con `setItem`; una asignación directa (`localStorage.lang = ...`) se detecta solo por el valor guardado, en el test en inglés.
