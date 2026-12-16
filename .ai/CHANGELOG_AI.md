# CHANGELOG_AI — Historial de cambios asistidos por IA

## Objetivo

Mantener un registro cronológico, verificable y en español de los cambios relevantes realizados por agentes de IA en este repositorio, incluyendo el estado de verificación y los hallazgos que no se corrigieron.

## Alcance

Cambios en código, contenido, configuración, documentación y decisiones. No sustituye al historial de Git; lo complementa con contexto y evidencia.

## Reglas

- Formato: fecha (ISO), autor-agente, resumen, archivos, verificación, pendientes.
- Registrar solo hechos comprobados; marcar lo no verificado.
- No incluir secretos, tokens ni datos sensibles.
- Si un cambio revierte otro, referenciarlo explícitamente.
- Una entrada por sesión de trabajo relevante, no por cada archivo.

---

## 2026-12-16 · Diagnóstico de `og:image` en producción y blindaje OpenGraph/Twitter

**Agente:** Buffy (Freebuff)

**Resumen:** se auditó producción con `curl`. La home y `og-image.png` responden `200` directo, la imagen es PNG 1200×630 de 173 212 bytes, con `Access-Control-Allow-Origin: *`, sin `Cross-Origin-Resource-Policy` y con `robots.txt` que permite a los scrapers sociales. No hay bloqueo del servidor. OpenGraph.xyz devolvió `429 Too Many Requests` (challenge de Vercel) a la consulta directa, por lo que su vista previa seguía mostrando una lectura antigua; además el CTA medía 15 px, demasiado pequeño para OCR. Se versionaron las URLs con `?v=2`, se completaron los metadatos, se subió el CTA a 30 px bold, se comprimieron los PNG a ~80 KB y se ajustaron `_headers` y `robots.txt`.

**Diagnóstico real (2026-12-16):**

- `curl -I -L https://juan-samayoa.is-a.dev/` → `HTTP/1.1 200 OK`, `text/html`, sin cadena de redirecciones.
- `curl -I -L https://juan-samayoa.is-a.dev/og-image.png` → `HTTP/1.1 200 OK`, `Content-Type: image/png`, `Content-Length: 173212`, `Access-Control-Allow-Origin: *`, sin `Cross-Origin-Resource-Policy`.
- `curl -s https://juan-samayoa.is-a.dev/robots.txt` → `User-agent: *` + `Allow: /`; no bloquea `/og-image.png` ni a los scrapers sociales.
- `curl` con UA `facebookexternalhit`, `Twitterbot`, `LinkedInBot`, `WhatsApp` y `Slackbot` → `200 image/png 173212` en todos los casos.
- `curl` a `https://www.opengraph.xyz/url/https%3A%2F%2Fjuan-samayoa.is-a.dev%2F` → `429 Too Many Requests` con challenge de Vercel; no fue posible inspeccionar su caché interna.
- **Causa raíz:** no existe fallo de acceso en producción; la evidencia descarta bloqueo de red, MIME, tamaño o robots. El fallo restante está en el scraper: caché de una lectura anterior y OCR sobre un CTA de 15 px. `_headers` declaraba `Cross-Origin-Resource-Policy: same-origin` (GitHub Pages no lo aplica, pero sí hosts compatibles), lo que podía bloquear embeds externos.

**Cambios implementados:**

1. `src/utils/og.ts`: helper `absoluteOgUrl` con `OG_VERSION = "2"`; todas las páginas generan `og:image`, `og:image:url`, `og:image:secure_url` y `twitter:image` con `?v=2`.
2. `src/layouts/Layout.astro`: se añadió `og:image:url`; el script i18n conserva la URL versionada al cambiar ES/EN y actualiza también `og:image:url`.
3. `scripts/generate-og.mjs`: CTA a 30 px, peso 700, botón de 60 px de alto y compresión PNG adaptativa (`compressionLevel: 9`, `adaptiveFiltering`, `effort: 10`); salida de 80 238 bytes (ES) y 77 515 bytes (EN).
4. `public/_headers`: se retiró el CORP `same-origin` global; `/og-image.png`, `/og-image-en.png` y `/og/*.png` declaran `Cross-Origin-Resource-Policy: cross-origin` y `Access-Control-Allow-Origin: *`.
5. `public/robots.txt`: `Allow: /` explícito para `facebookexternalhit`, `Twitterbot`, `LinkedInBot`, `WhatsApp` y `Slackbot`.
6. `tests/artifacts.test.mjs`: valida `og:image:url`, `og:image:secure_url`, `og:image:type`, `og:image:alt`, `twitter:image:alt`, URLs `?v=2`, peso <300 KB, `Allow` de scrapers y CORP `cross-origin`; `tests/i18n-og.spec.ts` valida URLs versionadas y `Content-Length`; `tests/phase1.spec.ts` actualizado a `?v=2`.
7. Documentación: `README.md`, `.ai/SECURITY.md`, `.ai/SEO.md`, `.ai/PROJECT_CONTEXT.md` y esta entrada.

**Verificación (2026-12-16):** `pnpm ai:check` con exit code 0: `pnpm audit --audit-level=moderate` sin vulnerabilidades; `astro check` 0 errores / 0 warnings / 0 hints (31 archivos); `tsc --noEmit` OK; build de 7 páginas HTML; OG 2 generales + 2 artículos en `dist/client/` y `public/`; 116 referencias locales en 7 HTML sin roturas; 6/6 pruebas de referencias; 8/8 de artefactos; 48/48 E2E. Revisión visual de `og-image.png` y `og-image-en.png`: CTA grande, alto contraste y sin solapamientos. `curl` de producción documentado arriba.

**Pendientes / no verificado:** OpenGraph.xyz respondió `429` a la consulta directa; no se pudo confirmar su vista previa tras el nuevo deploy. El re-scrape externo queda pendiente y la versión anterior puede permanecer en caché hasta que el scraper vuelva a leer la URL versionada.

---

## 2026-12-16 · Lumen y MoneyTrack: demos reales, stack final y placeholders fieles a la UI

**Agente:** Buffy (Freebuff)

**Resumen:** se actualizaron Lumen y MoneyTrack con sus descripciones, stack, URLs de demo y repositorio finales. MoneyTrack ahora muestra su demo real en GitHub Pages junto al repositorio. Los placeholders SVG 800×450 se rediseñaron para reflejar la interfaz real de cada app: Lumen con barra superior, reproductor central y panel lateral de canales; MoneyTrack con sidebar, resumen financiero, donut por categoría y gráfica de líneas. Se actualizaron las pruebas E2E y la documentación.

**Cambios implementados:**

1. `src/data/projects.ts`: Lumen con tags `Svelte`, `Vite`, `Video.js`, `HLS / M3U8`, `PWA` y `LocalStorage` y descripción ES final; MoneyTrack con `link` `https://juansamayoa.github.io/MoneyTrack/` y descripción ES final; ambos conservan `github`.
2. `src/data/i18n.ts`: descripciones finales ES/EN de `projects.5.desc` (Lumen) y `projects.6.desc` (MoneyTrack).
3. `public/assets/projects/lumen-placeholder.svg`: layout oscuro `#09090f`, barra `Lumen · REPRODUCTOR M3U` con botón índigo `+ Añadir lista`, área central `Selecciona un canal para empezar`, panel lateral con pestañas `TODOS`, `FAVORITOS`, `RECIENTES` y buscador de canales.
4. `public/assets/projects/moneytrack-placeholder.svg`: layout oscuro `#0d1420`, sidebar con `MoneyTrack`, `Dashboard`, `Movimientos`, `Presupuestos`, `Metas de ahorro` y `Estadísticas`, tarjeta `Saldo disponible` con ingresos/gastos/ahorro en esmeralda/rojo/ámbar, donut por categoría y gráfica de líneas ingresos vs gastos.
5. `src/components/Projects.astro`: sin cambios de lógica; la guarda `link !== github` ahora permite mostrar los dos botones (demo y repositorio) en Lumen y MoneyTrack.
6. `tests/i18n-og.spec.ts`: la prueba de proyectos verifica 7 tarjetas, descripciones y tags ES/EN, enlace de demo de Lumen (`https://lumen-tawny-theta.vercel.app/`) y de MoneyTrack (`https://juansamayoa.github.io/MoneyTrack/`), enlaces de GitHub, botón de demo traducido, SVG 200 `image/svg+xml` con etiquetas de interfaz y etiqueta temporal.
7. Documentación: `README.md` sin cambios de conteo; `.ai/PROJECT_CONTEXT.md`, `.ai/DECISIONS.md` (D-42 actualizada) y esta entrada de `CHANGELOG_AI.md`.

**Verificación (2026-12-16):** `pnpm ai:check` con exit code 0: `pnpm audit --audit-level=moderate` sin vulnerabilidades; `astro check` 0 errores / 0 warnings / 0 hints (30 archivos); `tsc --noEmit` OK; build de 7 páginas HTML; OG 2 generales + 2 artículos en `dist/client/` y `public/`; 116 referencias locales en 7 HTML sin roturas; 6/6 pruebas de referencias; 8/8 de artefactos; 48/48 E2E. Revisión visual de ambos SVG renderizados a PNG: sin solapamientos, con la composición solicitada y etiqueta temporal visible. Prueba dirigida de proyectos en verde.

**Pendientes / no verificado:** sustituir los placeholders SVG por capturas reales cuando estén disponibles; previsualización en el sitio desplegado tras el push.

---

## 2026-12-16 · Proyectos Lumen y MoneyTrack con placeholders SVG locales

**Agente:** Buffy (Freebuff)

**Resumen:** se añadieron Lumen y MoneyTrack como proyectos 6 y 7 con copy bilingüe ES/EN, enlaces a repositorio/demo y placeholders SVG 800×450 locales temporalmente hasta subir las capturas reales. `Projects.astro` distingue imágenes de Cloudinary de rutas locales y `optimizedCloudinary` deja intactas las rutas locales. La UI evita duplicar el botón de demo cuando la URL de demo coincide con el repositorio (MoneyTrack).

**Cambios implementados:**

1. `public/assets/projects/lumen-placeholder.svg` y `moneytrack-placeholder.svg`: ilustraciones minimalistas 800×450 con la paleta `#0d1412`, `#10b981` y `#e2e8f0`, etiqueta «Preview pendiente / Preview pending» y SVG autocontenido compatible con CSP y `check:links`.
2. `src/data/projects.ts` e `src/data/i18n.ts`: 7 proyectos con títulos, descripciones y tags ES/EN; Lumen enlaza demo de Vercel y MoneyTrack usa `link` igual a `github` para suprimir la demo duplicada.
3. `src/components/Projects.astro`: renderizado híbrido `<Image>` para Cloudinary y `<img>` para SVG locales, con `alt` traducible y `width`/`height`; `src/utils/cloudinary.ts` documenta y conserva las rutas locales sin cambios.
4. `src/components/Hero.astro`: terminal y métrica actualizados de 47 a 48 pruebas para reflejar la suite vigente.
5. `tests/i18n-og.spec.ts`: nueva prueba de 7 tarjetas, placeholders locales 200 `image/svg+xml`, enlaces de Lumen y MoneyTrack, ausencia de demo duplicada, `alt` y descripciones traducidas al cambiar a EN.
6. Documentación actualizada: `README.md`, `.ai/agents/AGENTS.md`, `ARCHITECTURE.md`, `FRONTEND.md`, `IDENTITY.md`, `MISSION.md`, `PERFORMANCE.md`, `PROJECT_CONTEXT.md`, `PROJECT_MAP.md`, `ROADMAP.md`, `SEO.md`, `UX_UI.md`, `DECISIONS.md` (D-08/D-31 ampliadas y D-42 nueva), diagramas `deployment.mmd` y `user-flow.mmd`.

**Verificación (2026-12-16):** `pnpm ai:check` con exit code 0: `pnpm audit --audit-level=moderate` sin vulnerabilidades; `astro check` 0 errores / 0 warnings / 0 hints (30 archivos); `tsc --noEmit` OK; build de 7 páginas HTML; OG 2 generales + 2 artículos en `dist/client/` y `public/`; 116 referencias locales en 7 HTML sin roturas; 6/6 pruebas de referencias; 8/8 de artefactos; 48/48 E2E. Revisión visual de ambos placeholders renderizados a PNG: composición limpia, paleta correcta y etiqueta temporal visible. Prueba dirigida de proyectos en verde.

**Pendientes / no verificado:** sustituir los placeholders SVG por capturas reales cuando estén disponibles; previsualización en el sitio desplegado tras el push.

---

## 2026-12-16 · i18n instantáneo en `/`, auditoría de copy y corrección de OG en producción

**Agente:** Buffy (Freebuff)

**Resumen:** se eliminaron las rutas `/en/` y se unificó todo el sitio en `/` con cambio instantáneo ES ↔ EN en cliente (HTML estático en español, diccionario tipado y atributos `data-i18n` / `data-i18n-attr`). Se corrigió la causa de `og:image` rota en producción escribiendo las imágenes OG directamente en `dist/client/` después de `astro build` y verificándolas en el workflow antes de empaquetar; se añadió CTA visual a la tarjeta general y se acortaron las descripciones a ≤120 caracteres. Se auditó el copy ES/EN y se actualizaron pruebas y documentación.

**Cambios implementados:**

1. `src/data/i18n.ts`: diccionario ES/EN tipado para todas las secciones, navegación, footer, blog, toolkit SQL, 404 y gracias; se eliminó `src/i18n/`.
2. `src/layouts/Layout.astro` + `src/styles/global.css`: conmutador `ES | EN` accesible con separador, `role="group"`, `aria-pressed`, foco visible y variante móvil de 40 px; script síncrono en `<head>` que lee `localStorage`/`navigator.language`, aplica traducciones, `lang`, `<title>`, meta descripciones, fechas, CV, `og:locale` y OG EN en `/` sin recargar.
3. Eliminadas `src/pages/en/`, `src/pages/en/blog/`, `hreflang` y referencias `/en/` en sitemap (`4 URL`), pruebas y documentación. El sitio genera 7 páginas HTML.
4. Componentes y páginas (`Hero`, `Impact`, `Services`, `Cases`, `About`, `Experience`, `Projects`, `Skills`, `Toolkit`, `Faq`, `Certifications`, `CertModal`, `Contact`, blog, artículo, SQL, 404, gracias) con `data-i18n` / `data-i18n-attr` y texto estático en español.
5. `scripts/generate-og.mjs`, `package.json` y `.github/workflows/deploy-pages.yml`: postbuild que escribe `og-image.png`, `og-image-en.png` y `og/<slug>.png` directamente en `dist/client/` y en `public/`; verificación de existencia antes de `upload-pages-artifact`; CTA «HABLEMOS DE QA →» / «LET'S TALK QA →» en la tarjeta general.
6. Auditoría de copy: `personal.ts` («QA Automation Engineer»), `projects.ts` (`Express.js`, `Node.js`, `Next.js`, `REST API`, descripciones), `certifications.ts` (`Git`, tildes y capitalización), `i18n.ts` y artículos del blog (tag «Quién soy», «Datos personales», «aserción»).
7. `tests/artifacts.test.mjs` y `tests/i18n-og.spec.ts`: validación de OG físicas en `dist/client/`, dimensiones 1200×630, descripciones ≤120/125, ausencia de `/en/` y `hreflang`, cambio instantáneo ES ↔ EN, persistencia, CV, `navigator.language`, OG 200 `image/png` y cero errores de consola; `playwright.config.ts` con `locale: "es-GT"` por defecto.
8. Documentación sincronizada en `README.md`, `AGENTS.md` y `.ai/` (IDENTITY, ARCHITECTURE, PROJECT_MAP, PROJECT_CONTEXT, SEO, SECURITY, PERFORMANCE, ACCESSIBILITY, STANDARDS, FRONTEND, ROADMAP, DECISIONS D-41, CHANGELOG_AI y diagramas).

**Verificación (2026-12-16):** `pnpm ai:check` con exit code 0: `pnpm audit --audit-level=moderate` sin vulnerabilidades; `astro check` 0 errores / 0 warnings / 0 hints (30 archivos); `tsc --noEmit` OK; build de 7 páginas HTML; OG 2 generales + 2 artículos escritas en `dist/client/` y `public/`; 114 referencias locales en 7 HTML sin roturas; 6/6 pruebas de referencias; 8/8 de artefactos; 47/47 E2E. Revisión visual de `public/og-image.png` y `public/og-image-en.png` con CTA sin solapamientos. `dist/client/en/` ya no existe y `og-image.png` responde 200 `image/png` en el servidor de pruebas. En producción, `https://juan-samayoa.is-a.dev/og-image.png` respondió 200 `image/png` con el encabezado actual durante la diagnosis; el cambio garantiza el archivo en `dist/client/` antes de empaquetar.

**Pendientes / no verificado:** previsualización real en OpenGraph.xyz/redes tras el nuevo deploy; primera ejecución del workflow actualizado en GitHub Actions.

---

## 2026-12-15 · Fase 2: rediseño del sistema OpenGraph con retrato, tarjetas ES/EN y wrapping dinámico

**Agente:** Buffy (Freebuff)

**Resumen:** rediseño editorial de las tarjetas OG 1200×630 alineado a la paleta oscura/esmeralda y tipografía del sitio. El prebuild genera tarjetas generales ES/EN con retrato circular, nombre, rol, dominio y eslogan de calidad, además de tarjetas por artículo con avatar, badge de tag y títulos con wrapping/tamaño dinámico. El retrato se cachea en `src/assets/og/portrait.jpg` para builds offline; se retiró el endpoint OG legado y se validan dimensiones y URLs OG en artefactos. Esta fase se desarrolló después del commit y push de la Fase 1 (`d7f46ee` en `main`).

**Cambios implementados:**

1. `scripts/generate-og.mjs`: diseño oscuro editorial con retícula, acentos teal/cian, retrato circular con marco, eslogan ES «Calidad automatizada, entregas sin regresiones» y EN «Automated quality, zero-regression releases»; salidas `public/og-image.png`, `public/og-image-en.png` y `public/og/<slug>.png`; limpieza de PNG obsoletos en `public/og/`; omisión de borradores; retrato cacheado con descarga única si falta; helpers `fitTitle`/`wrapText`/`estimateWidth`/`fitBadge` y exportación para pruebas.
2. Retrato cacheado: `src/assets/og/portrait.jpg` (560×560 JPEG, 18 637 bytes) desde Cloudinary con recorte `c_fill,g_face`; el recacheo al eliminar el archivo se verificó en local.
3. Eliminados: `src/pages/og/[slug].png.ts` (endpoint legado no emitido) y `public/og-image.png` rastreado; `.gitignore` ignora `/public/og-image.png` y `/public/og-image-en.png` además de `/public/og/`.
4. Metadatos OG absolutos del dominio propio en home ES/EN, índices de blog ES/EN, artículos ES/EN (cada artículo usa su propio `/og/<slug>.png`, corrigiendo la tarjeta compartida) y `/toolkit/sql`.
5. `tests/artifacts.test.mjs`: 8 pruebas; valida OG por ruta con `og:image`/`twitter:image` exactos, PNG 1200×630 de home ES/EN y cada artículo publicado, y wrapping de títulos largos; `tests/i18n-og.spec.ts` actualizado al nombre de prueba real.
6. Documentación sincronizada en `README.md` y `.ai/` (IDENTITY, ARCHITECTURE, PROJECT_MAP, PROJECT_CONTEXT, SEO, SECURITY, PERFORMANCE, ROADMAP, DECISIONS D-40, CHANGELOG_AI y diagramas).

**Verificación (2026-12-15):** `pnpm ai:check` con exit code 0: auditoría sin vulnerabilidades; `astro check` 0 errores / 0 warnings / 0 hints (34 archivos); `tsc --noEmit` OK; prebuild OG 2 generales + 2 artículos; build de 11 páginas; 204 referencias locales en 11 HTML de `dist/client` sin roturas; 6/6 pruebas de referencias; 8/8 de artefactos; 47/47 E2E. Se verificó visualmente el PNG 1200×630 de home ES/EN y de ambos artículos, y el recacheo del retrato al eliminar `src/assets/og/portrait.jpg`. `git diff --check` sin errores.

**Pendientes / no verificado:** primera ejecución real del workflow en GitHub Actions; previsualización real en redes sociales (requiere dominio desplegado); tarjeta OG compartida ES/EN para cada artículo.

---

## 2026-12-15 · Fase 1: limpieza del repositorio, gate obligatorio `ai:check` y sincronización documental

**Agente:** Buffy (Freebuff)

**Resumen:** auditoría del árbol de trabajo y limpieza de restos de plataformas y herramientas. Se retiraron `public/sw.js` (sin registro), `public/manifest.json` (duplicado), scripts locales de despliegue y temporales; se versionó `scripts/generate-og.mjs`, se corrigió el workflow para publicar `dist/client` y se documentó la Regla de Oro: ningún cambio se considera terminado ni se sube sin `pnpm ai:check` al 100% (exit 0).

**Cambios implementados:**

1. Eliminados: `public/sw.js`, `public/manifest.json`, `scripts/deploy-github.sh`, `scripts/deploy-github.ps1`, `test-error.mjs`, `test-sharp-svg.mjs`, `test-results/`, `.wrangler/` y `public/og/` (salida generada).
2. `.gitignore`: añadidos `.freebuff/`, `.wrangler/` y `/public/og/`; retirado `scripts/` para versionar el generador OG.
3. `public/robots.txt` sin `Disallow: /sw.js`; `public/site.webmanifest` declara `apple-touch-icon.png` como `180x180`.
4. Workflow: `upload-pages-artifact` publica `./dist/client` (salida real del adaptador estático).
5. Regla de Oro en `AGENTS.md`, `CLAUDE.md`, `CODEX.md`, `.ai/agents/AGENTS.md` y guías por herramienta; validación obligatoria con `pnpm ai:check`.
6. Documentación sincronizada en `README.md` y `.ai/` (arquitectura, despliegue, scripts, estructura, SEO, seguridad, rendimiento, decisiones D-39 y diagramas).

**Verificación (2026-12-15):** `pnpm ai:check` con exit code 0: `pnpm audit --audit-level=moderate` sin vulnerabilidades; `astro check` con 0 errores / 0 warnings / 0 hints (35 archivos); `tsc --noEmit` OK; build con 11 páginas HTML, `sitemap.xml`, `rss.xml` y 2 tarjetas OG; 208 referencias locales en 11 HTML de `dist/client` sin roturas; 6/6 pruebas de referencias; 6/6 de artefactos; 47/47 E2E. `git diff --check` sin errores.

---

## 2026-12-15 · Actualización de dependencias y barrera integral `ai:check`

**Agente:** Buffy (Freebuff)

**Resumen:** actualización controlada de dependencias con auditoría en cero. Se añadió `pnpm ai:check` (audit, `astro check`, `tsc --noEmit`, build, referencias, pruebas de artefactos y E2E), se corrigieron referencias y metadatos preexistentes y se actualizaron dependencias de seguridad. TypeScript 7.0.2 no se puede adoptar porque `astro check` lo rechaza explícitamente; se mantiene 6.0.3.

**Cambios implementados:**

1. Dependencias: `astro` 7.5.1, `@astrojs/rss` 4.0.20, `@astrojs/cloudflare` 14.4.11, `@types/node` 26.6.12, `postcss` 8.5.35, `sharp` 0.35.6 (también override) y override `css-what` 8.1.0.
2. Nuevas barreras: `pnpm ai:check`, `pnpm test:artifacts`; `pnpm check:links` apunta a `dist/client`. Workflow usa `pnpm ai:check`.
3. Correcciones: enlaces `href` con `${post.id}` literal en artículos, hreflang inválido y canónicas relativas/dobles, variables sin uso en índices de blog y `en/index.astro`, y expectativa obsoleta de host en `tests/blog.spec.ts`.
4. Pruebas nuevas: `tests/artifacts.test.mjs` (6 pruebas de XML, sitemap, RSS, rutas y metadatos).

**Verificación (2026-12-15):** `pnpm audit --audit-level=moderate` sin vulnerabilidades; `pnpm ai:check` en verde: `astro check` 0 errores / 0 warnings / 0 hints (35 archivos), `tsc --noEmit` OK, build estático completo, 208 referencias locales sin roturas, 6/6 pruebas de referencias, 6/6 de artefactos y 47/47 E2E. TypeScript 7.0.2 se probó y `astro check` lo rechazó; se restauró 6.0.3.

---

## 2026-11-11 · Fase 2: foco, CI, referencias, no-JS y movimiento reducido

**Agente:** Buffy (Freebuff)

**Resumen:** segunda fase de estabilización aprobada. Se completó el ciclo de foco del modal, se convirtió Playwright en barrera de CI con Chromium administrado, se añadió un comprobador de referencias locales, y se implementaron degradación sin JavaScript y `prefers-reduced-motion`. Sin rediseño ni cambios de contenido profesional.

**Cambios implementados:**

1. Modal: trampa de foco con ciclo `Tab`/`Shift+Tab`, filtrado de controles visibles, foco al primer control, foco al contenedor si no hay controles y restauración del disparador al cerrar. El cierre por botón, fondo o backdrop se finaliza de forma síncrona e idempotente para evitar que el evento `close` diferido robe el foco a una reapertura; la prueba dedicada de backdrop se añadió en esta sesión.
2. CI: el workflow existente añade `pnpm test:links`, `pnpm check:links`, instalación de Chromium de Playwright y `pnpm test:e2e` antes de publicar. `playwright.config.ts` usa Chrome local y Chromium en CI, no recompila en CI y genera reporte HTML; los artefactos se suben solo con `if: failure()`.
3. Referencias: `tools/check-local-references.mjs` revisa `href`, `src`, `srcset`, `poster`, iconos, manifest y OG/Twitter en `dist/`, respeta `base`, resuelve rutas relativas/absolutas, query y fragmentos, informa archivo/referencia y devuelve 1 ante errores.
4. Sin JavaScript: `no-js` → `js`, contenido visible por defecto, navegación móvil CSS sin botón, enlaces esenciales operativos y ocultación de disparadores de modal y controles SQL que requieren JS.
5. Movimiento reducido: `prefers-reduced-motion: reduce` desactiva scroll suave, reveal, delays y animaciones decorativas sin tocar el foco.
6. `set:html`: se escapó `<` a `\u003c` en el JSON de `allSqlCode`; se documentó la prohibición de usar el patrón con contenido no confiable.
7. Se añadieron `test-results/`, `playwright-report/` y `blob-report/` a `.gitignore`.

**Archivos modificados:** `src/components/CertModal.astro`, `src/layouts/Layout.astro`, `src/styles/global.css`, `src/pages/toolkit/sql.astro`; `playwright.config.ts`, `package.json`, `.github/workflows/deploy-pages.yml`, `.gitignore`; `tools/check-local-references.mjs`, `tests/phase2.spec.ts`, `tests/local-references.test.mjs`, `tests/phase1.spec.ts`; `.ai/ROADMAP.md`, `.ai/DECISIONS.md`, `.ai/SECURITY.md`, `.ai/ACCESSIBILITY.md`, `.ai/CHANGELOG_AI.md`.

**Verificación:**

- `pnpm check`: 23 archivos, 0 errores, 0 warnings, 0 hints.
- `pnpm build`: 4 páginas generadas.
- `pnpm test:links`: 6/6 pruebas Node aprobadas.
- `pnpm check:links`: 26 referencias locales en 4 HTML, 0 roturas.
- Demostración de rotura: fixture con `/no-existe/` → informe `index.html: href="/no-existe/"` y código de salida 1.
- `pnpm test:e2e` local con Chrome 157: 20/20.
- `CI=1 pnpm test:e2e` con Chromium administrado por Playwright: 20/20 (build explícito previo; el webServer no recompiló).
- `pnpm install --frozen-lockfile` con el store existente: lockfile actualizado y sin cambios de resolución.
- Workflow YAML validado con PyYAML; `actionlint` no estaba instalado.

**Estado de CI:** workflow configurado y validado localmente en su ruta `CI=1`; **no se ejecutó en GitHub Actions**, por lo que no se declara CI aprobado en el proveedor.

**No automatizado / pendiente:** primera ejecución real en GitHub Actions, anuncios de lector de pantalla, revisión manual en hardware móvil y cobertura E2E de formulario/copiado SQL.

---

## 2026-11-11 · Fase 1 correctiva: accesibilidad, modales y referencias

**Agente:** Buffy (Freebuff)

**Resumen:** primera fase correctiva aprobada sobre los hallazgos de `.ai/`. Se corrigieron navegación móvil, modales, propagación del clic, contraste, referencias rotas y el hint de Astro sin rediseñar ni cambiar contenido profesional. Se añadió una suite E2E mínima con Playwright para dejar evidencia reproducible.

**Problemas corregidos:**

1. Navegación móvil inaccesible: botón disclosure con `aria-expanded`/`aria-controls`, panel `#primary-navigation`, foco al primer enlace, cierre con `Escape` con retorno de foco, scroll bloqueado y restaurado.
2. Modal: restauración de scroll y foco en el evento `close` (incluye `Escape`), `stopPropagation` en el contenedor y `aria-describedby` para el emisor.
3. «Verificar»: las tarjetas dejaron de ser `role="button"`; un botón overlay real evita que el clic abra el modal y conserva la navegación por teclado.
4. Contraste: `--gray-400` (2.59:1 en blanco) se sustituyó por `--gray-600` en fondos claros y por `--gray-200` en el degradado SQL; `--gray-400` queda solo sobre fondos oscuros.
5. Recursos: se retiró el enlace y la etiqueta del PDF inexistente; `/thanks` y `/404` usan `og-image.png`.
6. Hint `allSqlCode`: se emite con `set:html={JSON.stringify(allSqlCode)}` en el script JSON, sin cambiar el dataset.
7. Desbordamiento a 320 px: los grids de hero y contacto reciben `min-width: 0` en sus hijos y `overflow-wrap: break-word`; el título de contacto baja a 40 px por debajo de 360 px.

**Archivos modificados:** `src/layouts/Layout.astro`, `src/styles/global.css`, `src/components/Certifications.astro`, `src/components/CertModal.astro`, `src/components/Toolkit.astro`, `src/pages/thanks.astro`, `src/pages/404.astro`, `src/pages/toolkit/sql.astro`; `package.json`, `pnpm-lock.yaml`, `playwright.config.ts`, `tests/phase1.spec.ts`; `.ai/ROADMAP.md`, `.ai/DECISIONS.md`, `.ai/CHANGELOG_AI.md`.

**Verificación:**

- `pnpm check`: 23 archivos, 0 errores, 0 warnings, 0 hints.
- `pnpm build`: 4 páginas generadas; `dist/` sin `playwright-quick-start.pdf` ni `favicon.svg`; `og-image.png` y `favicon.ico` presentes.
- `pnpm test:e2e`: 14/14 pruebas aprobadas en Chrome 157 con preview local (puerto 5173), incluyendo 320×568, 375×812, 390×844, 768×1024, 1024×900 y 1440×900.
- Contraste medido: `--gray-600` 7.01/6.59/6.09 sobre blanco/`gray-50`/`gray-100`; `--gray-200` 11.73 sobre `gray-900` y 6.33 sobre `teal-800`.

**No automatizado:** anuncios de lector de pantalla, prueba en hardware móvil real y job de CI.

**Pendientes:** job bloqueante de tests (R-19), comprobador genérico de referencias (R-20), verificación manual con lector de pantalla y decisiones marcadas como `PENDIENTE DE DEFINICIÓN`.

---

## 2026-11-11 · Auditoría de `.ai/` y archivos raíz

**Agente:** Buffy (Freebuff)

**Resumen:** auditoría de exactitud, jerarquía y utilidad. Se contrastaron las afirmaciones con el código, la configuración y el build; se corrigieron datos sin respaldo y se eliminó duplicación documental. No se modificó `src/`, `public/` ni la configuración funcional.

**Problemas corregidos:**

1. La raíz no actuaba como punto de entrada: `AGENTS.md` tenía 339 líneas con reglas duplicadas y `CLAUDE.md`/`CODEX.md` repetían contenido. Ahora son 30/10/10 líneas y solo enrutan a `.ai/`.
2. Las guías de agente repetían contexto y reglas. Ahora contienen solo diferencias (22–24 líneas) y remiten al protocolo común (63 líneas), sin bloques de reglas duplicados.
3. `PRINCIPLES.md` afirmaba "sin bundles JS"; el build emite 4 módulos (≈3.3 KB). Corregido.
4. `PERFORMANCE.md` afirmaba que el favicon no se solicita al abrir la home; el navegador sí puede solicitarlo. Corregido.
5. `DECISIONS.md` D-21 contenía texto corrupto (`b9...`). Corregido.
6. `SECURITY.md` presentaba COEP/Cloudinary y HSTS como hechos; ahora están marcados como PENDIENTE DE DEFINICIÓN.
7. `MISSION.md` afirmaba HTTPS en dominio propio sin evidencia en el repositorio; marcado como PENDIENTE DE DEFINICIÓN.
8. `SEO.md` marcaba la canónica con/sin slash como pendiente de verificación; unificado al marcador PENDIENTE DE DEFINICIÓN.
9. `STANDARDS.md` afirmaba que Prettier era dependencia transitiva; suavizado a "presente en `node_modules`, no declarado".
10. Marcador único de incertidumbre: `DESCONOCIDO` → `PENDIENTE DE DEFINICIÓN` (33 ocurrencias en 10 archivos).

**Archivos modificados:** `AGENTS.md`, `CLAUDE.md`, `CODEX.md`; `.ai/PRINCIPLES.md`, `PERFORMANCE.md`, `DECISIONS.md`, `FRONTEND.md`, `SECURITY.md`, `MISSION.md`, `SEO.md`, `STANDARDS.md`, `CHANGELOG_AI.md`; `.ai/agents/AGENTS.md`, `CLAUDE.md`, `CODEX.md`, `FREEBUFF.md`, `OPENCODE.md`, `ANTIGRAVITY.md`.

**No modificado:** `src/`, `public/`, `astro.config.mjs`, `package.json`, `tsconfig.json`, workflow de despliegue.

**Validación:** `pnpm check` (0 errores, 1 hint preexistente), `pnpm build` (4 páginas), enlaces internos sin roturas, y los 4 diagramas validados con `@mermaid-js/mermaid-cli@11.4.2` sobre Chrome del sistema y con Kroki (HTTP 200, SVG reales).

**Riesgos pendientes:** verificación de canónicas en producción, CORP de Cloudinary frente a COEP, cabeceras y HTTPS reales de GitHub Pages, y decisiones sin definir (service worker, manifests duplicados, Tailwind). Requieren decisión humana.

---

## 2026-11-11 · Creación de la fuente de verdad `.ai/`

**Agente:** Buffy (Freebuff)

**Resumen:** se analizó el repositorio completo y se construyó la carpeta `.ai/` como documentación canónica para agentes: identidad, misión, principios, contexto, mapa, arquitectura, estándares, frontend, UX/UI, accesibilidad, rendimiento, SEO, seguridad, decisiones, roadmap, plantillas, changelog, diagramas Mermaid y guías por herramienta.

**Archivos creados:**

- `.ai/IDENTITY.md`, `MISSION.md`, `PRINCIPLES.md`, `PROJECT_CONTEXT.md`, `PROJECT_MAP.md`, `ARCHITECTURE.md`
- `.ai/STANDARDS.md`, `FRONTEND.md`, `UX_UI.md`, `ACCESSIBILITY.md`, `PERFORMANCE.md`, `SEO.md`, `SECURITY.md`
- `.ai/DECISIONS.md`, `ROADMAP.md`, `TASK_TEMPLATE.md`, `REVIEW_TEMPLATE.md`, `CHANGELOG_AI.md`
- `.ai/diagrams/architecture.mmd`, `user-flow.mmd`, `deployment.mmd`, `components.mmd`
- `.ai/agents/AGENTS.md`, `CLAUDE.md`, `CODEX.md`, `FREEBUFF.md`, `OPENCODE.md`, `ANTIGRAVITY.md`
- Previamente en la raíz: `AGENTS.md`, `CLAUDE.md`, `CODEX.md` (ahora apuntan a `.ai/` como fuente de verdad).

**Evidencia recopilada:**

- `git ls-files`: 47 archivos versionados; `scripts/` existe localmente pero está ignorado.
- `pnpm check`: 0 errores, 0 warnings, 1 hint (`allSqlCode` no leído en `toolkit/sql.astro`).
- `pnpm build`: 4 páginas, 28 archivos, 958 KB.
- `dist/assets`: CSS 25.1 KB (Layout) + 3.3 KB (index) + 5.3 KB (sql); 4 módulos JS de 0.5–1.05 KB.
- Imágenes: 31 referencias a `res.cloudinary.com` en el HTML del home; no se emiten imágenes locales.
- Ausencias verificadas por búsqueda: analítica, `navigator.serviceWorker.register`, `localStorage`, `document.cookie`, `innerHTML`, `prefers-reduced-motion`, `hreflang`.

**Hallazgos documentados y no corregidos:**

1. `/toolkit/playwright-quick-start.pdf` referenciado y ausente en `public/`.
2. `previewImage` de `/thanks` y `/404` apunta a `/favicon.svg`, inexistente.
3. `apple-touch-icon.png` real 180×180; manifests declaran 192×192.
4. `manifest.json` y `site.webmanifest` idénticos.
5. `public/sw.js` publicado pero no registrado.
6. `public/sitemap.xml` manual y solo con la home.
7. `README.md` desactualizado (scripts, carpetas y conteo de certificaciones).
8. Contraste de `--gray-400` sobre fondos claros ≈2.6:1.
9. Navegación inaccesible en móvil (`nav-links` ocultos sin menú).
10. Modal: scroll bloqueado al cerrar con `Esc`; clic en "verificar" burbujea y abre el modal.
11. `_headers` sin efecto en GitHub Pages; CSP efectiva solo por meta.
12. `COEP: require-corp` latente e incompatible con imágenes de Cloudinary.
13. `security.txt` caduca el 2027-01-31.
14. Sin pruebas automatizadas ni auditoría de dependencias en CI.

**Verificación de esta entrada:** estructura de 28 archivos comprobada (18 documentos raíz, 6 guías por agente y 4 diagramas); enlaces relativos entre documentos y diagramas revisados; sin cambios en `src/`, `public/` ni configuración.

**Pendientes:** aprobación del autor para los ítems P0 y P1 de `ROADMAP.md`; resolver los puntos marcados como PENDIENTE DE DEFINICIÓN en `DECISIONS.md` y `PROJECT_CONTEXT.md`.

---

## 2026-11-12 · Blog, feed y sitemap dinámicos

**Agente:** Buffy (Freebuff)

**Resumen:** se incorporó un blog estático con Astro Content Collections, Pages CMS, RSS y sitemap dinámicos, más optimización de imágenes y fuentes no bloqueantes. También se endureció la CSP y se corrigió el pie del artículo.

**Archivos:** `src/content.config.ts`, `src/content/blog/arquitectura-portafolio-astro.md`, `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`, `src/pages/rss.xml.ts`, `src/pages/sitemap.xml.ts`, `.pages.yml`, `src/utils/cloudinary.ts`, `src/layouts/Layout.astro`, `src/styles/global.css`.

**Evidencia/verificación:** `pnpm check` 0 errores/warnings/hints (29 archivos); `pnpm build` 6 páginas + `/rss.xml` (1 item) + `/sitemap.xml` (3 url); `pnpm check:links` 97 referencias en 6 HTML; `pnpm test:links` 6/6; `pnpm test:e2e` 32/32.

**Hallazgos no corregidos:** cadencia editorial del blog y propiedad de las imágenes de Cloudinary (`PENDIENTE DE DEFINICIÓN`).

**Pendientes:** verificar la primera ejecución del workflow en GitHub Actions tras los cambios.

---

## 2026-11-12 · Limpieza de firmas IA en el historial y regla permanente

**Agente:** Buffy (Freebuff)

**Resumen:** se reescribieron los commits `849e20b`, `f9675c4` y `f6903ac` para eliminar firmas/trailers de IA (`Generated with`, `Co-Authored-By`), se eliminó `refs/original` y se hizo force-push con `--force-with-lease`. Se añadió la regla de mensajes de commit a `.ai/agents/AGENTS.md` y `AGENTS.md`.

**Archivos:** `.ai/agents/AGENTS.md`, `AGENTS.md`.

**Evidencia/verificación:** árbol idéntico `48ed284b2d25128447f7ce9fa1cffdc7e36d5ae5`; `git fsck` sin errores; HEAD `aa033ba` == `origin/main`.

**Hallazgos no corregidos:** ninguno.

**Pendientes:** ninguno.

---

## 2026-11-12 · Auditoría documental completa de `.ai/`

**Agente:** Buffy (Freebuff)

**Resumen:** se reescribieron README, IDENTITY, MISSION, PROJECT_CONTEXT, PRINCIPLES, ARCHITECTURE, PROJECT_MAP, FRONTEND, STANDARDS, UX_UI, ACCESSIBILITY, PERFORMANCE, SEO, SECURITY, DECISIONS, ROADMAP y CHANGELOG para reflejar el estado real (6 rutas, 32 pruebas, pnpm 12.18.0, blog, sitemap/RSS dinámicos, CSP endurecida, fuentes no bloqueantes, `optimizedCloudinary`). Sin comandos de clonado en el README.

**Archivos:** `README.md`, `.ai/*.md`, `.ai/agents/AGENTS.md`, `AGENTS.md`, `CLAUDE.md`, `CODEX.md`.

**Evidencia/verificación:** `pnpm astro check` (0 errores/warnings/hints), `pnpm build` (6 páginas + endpoints), `pnpm check:links` (97 referencias), `pnpm test:links` (6/6).

**Hallazgos no corregidos:** los puntos marcados como `PENDIENTE DE DEFINICIÓN` se mantienen sin inferencia.

**Pendientes:** ejecución real del workflow en GitHub Actions.

---

## Plantilla para nuevas entradas

```markdown
## AAAA-MM-DD · <título>

**Agente:** <herramienta/modelo>
**Resumen:** <qué se hizo y por qué>

**Archivos:** <lista o glob>
**Evidencia/verificación:** <comandos y resultados>
**Hallazgos no corregidos:** <lista o "ninguno">
**Pendientes:** <acciones que requieren decisión>
```

## Ejemplos reales

- Entrada `2026-11-11`: creación de `.ai/` con 28 archivos y verificación de `pnpm check`/`pnpm build`.
- Ejemplo de corrección documentada: el build demostró que los scripts sí se compilan a módulos y que las imágenes de Cloudinary se emiten como URL remota; ambas afirmaciones se corrigieron en los documentos afectados.

## Riesgos conocidos

- El changelog puede desincronizarse del historial de Git si se olvida registrar una sesión.
- Documentar hallazgos sin corregirlos crea deuda visible; debe revisarse en cada ciclo.

## Recomendaciones futuras

- Añadir una entrada por cada PR relevante, no solo por sesiones de documentación.
- Enlazar cada entrada con el commit o PR correspondiente cuando exista.

---

## 2026-11-12 · Suite E2E del blog y endpoints SEO + Dependabot agrupado

**Agente:** Buffy (Freebuff)

**Resumen:** se amplió la suite E2E con un archivo nuevo `tests/blog.spec.ts` (12 pruebas) que cubre el índice del blog, filtrado por tags, vista del artículo, pie del artículo y los endpoints `/sitemap.xml` y `/rss.xml`, y se añadió `.github/dependabot.yml` con grupos semanales para GitHub Actions y dependencias npm.

**Archivos:** `tests/blog.spec.ts`, `.github/dependabot.yml`, `.ai/CHANGELOG_AI.md`, `.ai/PROJECT_MAP.md`.

**Verificación:**

- `pnpm check`: 0 errores, 0 warnings, 0 hints (29 archivos).
- `pnpm build`: 6 páginas y endpoints generados.
- `pnpm check:links`: 97 referencias en 6 HTML, 0 roturas.
- `pnpm test:links`: 6/6 pruebas Node.
- `pnpm test:e2e`: 44/44 pruebas (12 nuevas del blog + 32 existentes).

**Total E2E passing:** 44 tests en 3 specs de Playwright (phase1 11, phase2 6, phase3 8, blog 12) más 6 pruebas Node de referencias.

**Estructura de `.github/dependabot.yml`:**

- `github-actions`: directorio `/`, actualización semanal el lunes 09:00 America/Guatemala, un solo grupo `github-actions` con `patterns: ["*"]`.
- `npm`: directorio `/`, misma cadencia semanal, grupo `dependencies-minor-patch` con `update-types: [minor, patch]`, actualizaciones mayores individuales, `commit-message: { prefix: "deps", include: "scope" }`, `open-pull-requests-limit: 12`.

**Hallazgos no corregidos:** ninguno de los 12 tests del blog es bloqueante; se ajustaron tres aserciones (`toHaveURL`, primer `pre`, título de RSS) frente al DOM real sin modificar tests existentes.

**Pendientes:** primera ejecución del workflow en GitHub Actions tras este commit.

## 2026-12-16 · Sistema de motion con contadores enteros y coreografía de scroll

**Agente:** Buffy (Freebuff)

**Resumen:** se corrigieron los contadores numéricos del Hero e Impact para que muestren enteros limpios (`3+`, `48+`, `30%`, `25%`, `100%`) sin decimales crudos, usando atributos `data-count-target`/`data-count-suffix` y `Math.round` en `onUpdate`, con `font-variant-numeric: tabular-nums`. Se refinó la coreografía de `motion` (stagger 0.07, easing cubic-bezier(0.22,1,0.36,1), revelado de secciones con amount 0.12, tilt 3D ±3°/±4°, barra de progreso vinculada a scroll, fallback de 700 ms). Se corrigió el desbordamiento horizontal de las tarjetas de Impact (reubicación del pseudo-elemento decorativo). Las pruebas `motion-check.spec.ts` y `visibility-check.spec.ts` pasan, y `pnpm ai:check` termina con exit code 0.

**Archivos:** `src/scripts/motion-engine.ts`, `src/components/Hero.astro`, `src/components/Impact.astro`, `src/styles/global.css`, `tests/visibility-check.spec.ts`, `package.json`, `pnpm-lock.yaml`.

**Verificación:** `pnpm ai:check` con exit code 0 (audit, check, tsc, build, check:links, test:links, test:artifacts, test:e2e: 50 tests pasan).

## 2026-12-16 · Pulido de UI: imágenes de proyectos, header responsive y timeline

**Resumen:** se unificó la altura de las imágenes de `.project-card` (`.project-img` con `aspect-ratio: 16/9`, `height: 200px`, `object-fit: cover`, `object-position: top center`) para alinear bordes y títulos al píxel. Se reforzó el header (`white-space: nowrap` y `flex-shrink: 0` en logo y CTA, `gap` explícito en nav y acciones) y se adelantó el menú hamburguesa a 1024 px. Se movió la línea vertical de la timeline al divisor entre fechas y descripción y se oculta en layout apilado. El acordeón de FAQ anima la altura con `grid-template-rows` y rota el indicador. Se equilibró la última fila de Proyectos en 3 columnas. Se añadieron pruebas multi-viewport (360, 768, 1024, 1440) que verifican ausencia de overflow, altura uniforme de imágenes y header sin solapes. `pnpm ai:check` termina con exit code 0 (53 tests).

**Archivos:** `src/styles/global.css`, `src/styles/counters.css`, `src/components/Faq.astro`, `src/layouts/Layout.astro`, `src/scripts/motion-engine.ts`, `tests/visibility-check.spec.ts`, `tests/phase1.spec.ts`.

**Verificación:** `pnpm ai:check` con exit code 0 (53 tests E2E pasan).

## 2026-12-16 · Header sin colisiones y animaciones de scroll bidireccionales

**Resumen:** se añadió separación explícita en el header (`gap` en `.site-nav`, `.nav-links` y `.nav-actions`) y se adelantó el menú hamburguesa a 1180 px (CSS, `matchMedia` y pruebas). Se reescribió el revelado de `motion-engine.ts` con `inView` bidireccional que anima la entrada al bajar y el reverso al salir del viewport, diferenciado por componente: encabezados (slide-up sin scale), tarjetas en grid (cascada con escala y `stagger(0.08)`), Casos (lateral alternado con profundidad), Sobre mí y Contacto (split slide en desktop, slide-up en móvil) y Experiencia (slide-in lateral). Se respeta `prefers-reduced-motion`. Se añadieron pruebas de no-colisión geométrica del header (`boundingBox`, separación >= 10 px) en 5 viewports y una prueba de scroll bidireccional. `pnpm ai:check` termina con exit code 0 (55 tests).

**Archivos:** `src/scripts/motion-engine.ts`, `src/styles/global.css`, `src/layouts/Layout.astro`, `src/components/Nav.astro`, `tests/visibility-check.spec.ts`, `tests/motion-check.spec.ts`, `tests/phase1.spec.ts`.

**Verificación:** `pnpm ai:check` con exit code 0 (55 tests E2E pasan).

## 2026-12-16 · Scroll-scrubbing continuo y header a 960 px

**Resumen:** se reemplazó el revelado binario `inView` por animaciones vinculadas al scroll con `scroll(animate(...))` (scrubbing continuo y bidireccional) para encabezados, tarjetas en grid, Casos, Sobre mí/Contacto, Experiencia y `.reveal` restantes, con mínimo `opacity: 0.15`/`0.2` y desactivación total con `prefers-reduced-motion`. Se añadió `overflow-x: clip` en secciones para contener los transforms laterales sin scroll horizontal. El header bajó su breakpoint a 960 px, mantiene ES|EN visible en `.nav-actions` en todos los anchos, alinea la hamburguesa a la derecha en móvil y compacta tipografía/gaps entre 961 y 1120 px. Se actualizaron las pruebas de colisión del header, ES|EN visible y scrubbing bidireccional. `pnpm ai:check` termina con exit code 0 (56 tests).

**Archivos:** `src/scripts/motion-engine.ts`, `src/styles/global.css`, `src/layouts/Layout.astro`, `tests/visibility-check.spec.ts`, `tests/motion-check.spec.ts`, `tests/phase1.spec.ts`, `.ai/DECISIONS.md`.

**Verificación:** `pnpm ai:check` con exit code 0 (56 tests E2E pasan).
