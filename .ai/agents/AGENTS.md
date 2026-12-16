# AGENTS — Protocolo operativo común

> Fuente de verdad: [`../IDENTITY.md`](../IDENTITY.md). Este es el único protocolo operativo; las guías por herramienta solo añaden diferencias. Las reglas sustantivas están en `../PRINCIPLES.md`, `../STANDARDS.md` y `../SECURITY.md`; no las repitas aquí.

## Regla de Oro: gate obligatorio

**Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` con exit code `0`.** La barrera se ejecuta después de **cualquier** modificación de código, configuración, contenido, assets o documentación que afecte al build. Si falla, se corrige y se vuelve a ejecutar; no se reporta éxito ni se hace commit/push mientras esté en rojo. Cuando el pedido incluya publicar, tras cada bloque validado en verde se hace `git commit` con mensaje convencional claro y `git push` antes de iniciar la siguiente tarea.

## Contexto verificable

- Sitio estático (Astro 7, TypeScript 6 strict) sin backend; runtime npm: `astro` y `@astrojs/rss`.
- Contenido en `src/data`, secciones en `src/components`, shell en `src/layouts/Layout.astro`, diseño en `src/styles/global.css`, estáticos en `public/` y generador OG versionado en `scripts/generate-og.mjs` con retrato cacheado en `src/assets/og/portrait.jpg`.
- 7 páginas HTML: `/`, `/blog/`, `/blog/<slug>/` (2 artículos publicados), `/thanks/`, `/404.html` y `/toolkit/sql/`, más `/rss.xml`, `/sitemap.xml` e imágenes OG. No existen rutas `/en/` ni `/es/`: el cambio de idioma ES ↔ EN es instantáneo en cliente sobre `/` con el diccionario tipado `src/data/i18n.ts` y atributos `data-i18n` / `data-i18n-attr`.
- Suite: 47 pruebas E2E (`tests/phase1.spec.ts`, `phase2.spec.ts`, `phase3.spec.ts`, `blog.spec.ts`, `i18n-og.spec.ts`), 6 pruebas Node de referencias (`tests/local-references.test.mjs`) y 8 de artefactos (`tests/artifacts.test.mjs`, incluye OG 1200×630 en `dist/client`, descripciones ≤120 y wrapping).
- Despliegue automático a GitHub Pages desde `main`: el workflow ejecuta `pnpm ai:check` y sube `dist/client`; `public/CNAME` y `public/.nojekyll` se conservan. No hay staging.
- `public/sw.js` y `public/manifest.json` se eliminaron (sin registro y duplicado); solo existe `public/site.webmanifest`. `.wrangler/` y `.freebuff/` están ignorados en `.gitignore`.

## Orden de lectura

1. `../IDENTITY.md` y `../PRINCIPLES.md`.
2. `../ARCHITECTURE.md` y `../PROJECT_MAP.md` para ubicar el cambio.
3. Documento de disciplina: `../FRONTEND.md`, `../UX_UI.md`, `../ACCESSIBILITY.md`, `../SEO.md`, `../SECURITY.md`, `../PERFORMANCE.md`.
4. `../STANDARDS.md` antes de escribir.
5. `../DECISIONS.md` si el cambio toca una decisión existente.

## Comandos

| Comando | Uso |
|---|---|
| `pnpm install --frozen-lockfile` | Instalación reproducible |
| `pnpm dev` | Desarrollo local |
| `pnpm check` | `astro check`; paso de diagnóstico |
| `pnpm build` | Compila con Astro a `dist/client` y `dist/server`, y ejecuta `scripts/generate-og.mjs` para escribir las OG también en `dist/client` |
| `pnpm build:production` | Build desde cero |
| `pnpm preview` | Verificar `dist/client` |
| `pnpm clean` | Borrar `dist/` |
| `pnpm check:links` | Verificar referencias locales del HTML en `dist/client` |
| `pnpm test:links` | Pruebas Node del comprobador |
| `pnpm test:artifacts` | Pruebas Node de `rss.xml`, `sitemap.xml`, rutas, metadatos, OG y wrapping de títulos |
| `pnpm test:e2e` | Suite E2E de Playwright |
| `pnpm ai:check` | **Gate obligatorio**: audit, check, tsc, build, referencias, artefactos y E2E |

`pnpm deploy` solo compila. No existen `pnpm test` ni `pnpm lint`.

## Validación obligatoria

```bash
pnpm ai:check; echo "AI_CHECK_EXIT=$?"
```

Debe terminar con `AI_CHECK_EXIT=0`. No se considera terminado ningún cambio sin esta evidencia. Después, según el alcance, revisa manualmente las rutas afectadas en 320/375/768/1024/1280/1440 px, enlaces internos, metadatos y foco por teclado. No afirmar pruebas no ejecutadas.

## Archivos que no se modifican

- `dist/`, `.astro/`, `node_modules/` (generados).
- `.wrangler/`, `.freebuff/`, `test-results/`, `public/og/` (residuos o salida generada).
- `src/`, `public/` y configuración del proyecto durante auditorías documentales.
- `public/CNAME`, `site`/`base` de `astro.config.mjs`, canónicas y endpoint/`_next` de FormSubmit sin pedido explícito.
- `package.json` (dependencias y overrides) y `pnpm-lock.yaml` sin aprobación.

## Mensajes de commit

Prohibido incluir firmas, pies de página o trailers de coautoría de herramientas IA (como "Generated with..." o "Co-Authored-By: ...") en los mensajes de commit.

- Formato: Conventional Commits (`tipo(ámbito): resumen`), una o dos frases sobre el motivo del cambio.
- Sin `Co-Authored-By` de ninguna herramienta, sin emojis de atribución y sin línea de "Generated with".
- Si el mensaje ya viene redactado en el pedido, se usa tal cual, sin añadir pies.
- Solo se hace commit/push cuando el pedido lo autoriza y el gate está en verde.

## Cuándo detenerse y reportar

- Falta un dato que solo el autor posee (contenido, decisión comercial, asset).
- El pedido exige una dependencia, backend o rediseño fuera de alcance.
- `pnpm ai:check` falla por una causa no relacionada con el cambio y no es subsanable dentro del alcance.
- La documentación y el código se contradicen y no hay evidencia para resolverlo.
- Un cambio afectaría seguridad, SEO o accesibilidad sin criterio definido.

En esos casos: detener la edición, describir la evidencia, proponer opciones y esperar decisión.

## Reporte

Archivos modificados · qué cambió y por qué · comandos con resultado · verificaciones pendientes o imposibles · riesgos introducidos.
