# PERFORMANCE — Rendimiento

## Objetivo

Documentar el rendimiento real del sitio medible desde el repositorio (pesos, estrategias, riesgos) y las decisiones que lo sostienen, para evitar regresiones cuando se añada contenido o se toquen assets.

## Alcance

Build estático, assets, imágenes, fuentes, CSS, JS, HTML y coste de third parties. No cubre medición de Core Web Vitals reales (no hay analítica ni RUM).

## Mediciones actuales del build

| Métrica | Valor |
|---|---|
| Páginas HTML | 11 (`index`, `en/index`, `blog/index`, `en/blog/index`, artículos ES/EN, `toolkit/sql`, `thanks`, `404`) |
| Endpoints | `sitemap.xml` (8 URLs), `rss.xml` (2 items) |
| Salida web | `dist/client` (adaptador `@astrojs/cloudflare` en modo estático) |
| Imágenes OG | PNG 1200×630 generados en prebuild: `og-image.png` (ES), `og-image-en.png` (EN) y `og/<slug>.png` por artículo |
| `astro check` | 0 errores, 0 warnings, 0 hints |
| `pnpm ai:check` | Gate obligatorio: audit, check, tsc, build, referencias, artefactos y 47 E2E |

Los pesos exactos de HTML/CSS/JS cambian con cada build; se consultan en `dist/client/` y no se fijan aquí para evitar cifras obsoletas.

### Gestión de assets

- `global.css` (~2,278 líneas) es el único punto de entrada CSS; las páginas con `<style>` añaden hojas pequeñas inlineadas o con hash.
- `build.inlineStylesheets: "auto"`: solo hojas pequeñas se inlinean; el resto queda cacheable.
- `vite.build.assetsInlineLimit: 0`: nada se incrusta en base64.
- `rollupOptions.output.assetFileNames: "assets/[name]-[hash].[ext]"`: cache busting inmutable.
- `public/_headers` define caché de 1 año para assets con hash en hosts compatibles (GitHub Pages lo ignora).
- Sin Tailwind en el markup (instalado pero no define el diseño).

## Estrategias de rendimiento implementadas

### Build estático

- `output: "static"` con adaptador Cloudflare en modo estático; sin SSR en runtime.
- Prebuild OG con `sharp` (`scripts/generate-og.mjs`) escribe PNG locales (2 generales + 1 por artículo) usando el retrato cacheado `src/assets/og/portrait.jpg`; el sitio no solicita imágenes OG remotas.

### Imágenes

- Las imágenes de contenido viven en Cloudinary (`res.cloudinary.com/df3b2ec0h`); `src/utils/cloudinary.ts` inserta `f_auto,q_auto` (y `c_limit,w_800`/`w_1200` en portadas).
- Dimensiones explícitas: proyectos `600×340`, certificaciones `400×250`, mini-certificaciones `200×200`, avatar `48×48`, portada del blog `800×450`, portada del artículo `1200×630`.
- `loading="lazy"` en todo excepto el avatar del hero (`eager`, `decoding="async"`).
- `width`/`height` fijos evitan CLS; no se usó `content-visibility` para no romper `offsetTop` del nav activo.
- Los retratos de las tarjetas OG se renderizan en build y se sirven como PNG desde el propio dominio.

### Fuentes

- Carga no bloqueante: `preload as=style` + hoja con `media="print"` y script inline que la activa a `media="all"`; fallback `<noscript>`.
- `preconnect` a `fonts.googleapis.com` y `fonts.gstatic.com`.
- 3 familias (DM Mono, Syne, Inter) en 400/500/600 y 700 solo en Syne.
- `display=swap` en la URL de Google Fonts.

### JavaScript

- Módulos propios pequeños (scripts de Layout, modal, certificaciones, blog, SQL); sin framework.
- Sin estado persistido, sin `localStorage` ni cookies.
- `IntersectionObserver` para revelar secciones con `rootMargin: "0px 0px -35% 0px"`.
- `requestAnimationFrame` para el nav activo.
- No hay librerías de animación ni clientes HTTP.

### CSS

- `global.css` único punto de entrada; variables CSS para tokens.
- Animaciones con `transform`/`opacity`; desactivadas con `prefers-reduced-motion`.
- Sin Tailwind en el markup.

### Otros

- Sin service worker ni caché offline: `public/sw.js` se retiró en la limpieza del 2026-12-15.
- Sin analítica ni cookies de seguimiento.

## Coste de terceros

| Servicio | Coste de rendimiento | Mitigación |
|---|---|---|
| Cloudinary | Requests de imagen y dependencia de un CDN | `f_auto,q_auto`, dimensiones fijas, lazy loading |
| Google Fonts | 3 familias, 10 pesos | `preconnect`, `preload`, carga no bloqueante |
| FormSubmit | 1 request en envío | Solo en contacto |
| Pages CMS | Fuera del build | No afecta al bundle |
| GitHub Pages | Entrega estática + CDN | Sin runtime de servidor |

## Riesgos de rendimiento

- **Sin medición real:** no hay Lighthouse, Web Vitals ni RUM; las afirmaciones de rendimiento son cualitativas.
- **`global.css` grande:** un único archivo CSS sin split por sección.
- **Dependencia de Cloudinary:** si falla, las imágenes de contenido no cargan.
- **Sin offline:** no hay service worker ni caché de assets.
- **GitHub Pages no aplica `_headers`:** la caché definida no se aprovecha en el hosting actual.
- **Build local con Node 24 vs CI con Node 22:** diferencias menores posibles.

## Recomendaciones futuras

- Ejecutar Lighthouse y registrar métricas base (LCP, CLS, INP, peso total) antes de optimizar.
- Evaluar subconjuntos de fuentes si el peso crece.
- Añadir un presupuesto de rendimiento (peso máximo de CSS/JS y número de requests) una vez exista medición base.
- Evaluar `content-visibility` solo si se resuelve el cálculo de `offsetTop` del nav activo.
- Mover los estilos por página (`blog`, `sql`, `thanks`, `404`) a hojas separadas solo si crecen.

## Reglas

- No añadir librerías para efectos que CSS resuelve.
- No volver a una hoja de fuentes render-blocking sin justificación medida.
- Mantener `assetsInlineLimit: 0` y hashes en los nombres de asset.
- Cualquier imagen nueva debe tener dimensiones y pasar por `optimizedCloudinary`.
- Ejecutar `pnpm ai:check` tras cualquier cambio de assets o build.
- Documentar mediciones reales si se afirma una mejora de rendimiento.
