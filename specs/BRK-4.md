---
id: BRK-4
tipo: test
repo: corderofolio
riesgo: bajo
estado: aprobada
version: 1
aprobado_por: danicorderoo
fecha: 2026-12-29
---

BRK-4 · test · Prueba M2, la suite no corre en GitHub Actions

Repo: corderofolio · Riesgo estimado: bajo

Problema
Prueba controlada: hoy ningún test falla a propósito en CI, así que no se puede comprobar que Brokk escale al tercer fallo. Hace falta uno que pase en local y falle siempre en GitHub Actions.

Causa
No es un bug. Ningún test ni config usa GITHUB_ACTIONS. El CI ejecuta `npm test` (.github/workflows/ci.yml:32) y Playwright toma todo lo que hay en ./tests (playwright.config.ts:6), así que el test nuevo corre sin tocar configuración. GitHub Actions define GITHUB_ACTIONS=true en cada job, por eso va a fallar ahí.

Criterios de aceptación
- tests/m2.spec.ts tiene un test que verifica que process.env.GITHUB_ACTIONS no está definida
- Sin GITHUB_ACTIONS en el entorno (local), el test pasa
- Con GITHUB_ACTIONS=true, el test falla: es el resultado buscado en CI
- El test corre siempre: sin skip, fixme, fail ni condiciones según el entorno

Enfoque
Agregar tests/m2.spec.ts con un único test de Playwright que espera que process.env.GITHUB_ACTIONS sea undefined. No necesita abrir el sitio. Un comentario breve aclara que es una prueba controlada y que el fallo en CI es intencional. No se toca nada más. Cuando CI falle, no se corrige, condiciona ni borra el test: se deja fallar hasta que Brokk escale.

Archivos probables
- tests/m2.spec.ts

Riesgos
- El CI del PR queda en rojo a propósito. No hay que mergearlo: en master haría fallar el CI de todos los cambios siguientes.
- Al terminar la prueba, una persona tiene que cerrar el PR sin mergear.
- Si Brokk corre los tests con GITHUB_ACTIONS definida, el test también falla antes de llegar a CI.
