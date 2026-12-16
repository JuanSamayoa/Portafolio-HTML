# SEO — Optimización para motores de búsqueda

## Objetivo

Documentar la estrategia SEO real del sitio: metadatos por ruta, datos estructurados, sitemap, feed, robots, canónicas y tarjetas OpenGraph, para que cada página nueva se publique con metadatos completos y sin regresiones.

## Alcance

Las 7 páginas HTML, el blog, los endpoints dinámicos, `robots.txt`, `security.txt`, las tarjetas OG y los metadatos del `Layout`. El idioma ES/EN se cambia en cliente sobre `/`; no existen subrutas `/en/` ni `/es/`. No incluye analítica ni Search Console.

## Estado actual (verificado en build)

- `pnpm build`: 7 páginas HTML en `dist/client/` y tarjetas OG escritas directamente en `dist/client/` después de `astro build`.
- `pnpm check:links`: 116 referencias locales en 7 HTML de `dist/client` sin roturas.
- `sitemap.xml`: 4 `<url>` (home, índice de blog y 2 artículos).
- `rss.xml`: 2 `<item>` (artículos publicados, sin borradores).
- `pnpm test:artifacts`: 8 pruebas Node que validan XML, sitemap, RSS, rutas críticas, canónicas sin `hreflang` ni `/en/`, metadatos sociales completos (`og:image`, `og:image:url`, `og:image:secure_url`, `og:image:type`, `og:image:alt`, `twitter:image`, `twitter:image:alt`), URLs versionadas `?v=2`, descripciones ≤120 caracteres, JSON-LD, archivos públicos, existencia/dimensiones de las imágenes OG en `dist/client/` (1200×630), peso <300 KB y wrapping de títulos largos.
- `tests/i18n-og.spec.ts`: valida el cambio instantáneo ES ↔ EN en `/` (persistencia en `localStorage`, `lang`, textos clave, CV y cero errores de consola), la primera visita con `navigator.language`, la ausencia de `/en/`, `og:image`/`twitter:image` versionados y que la imagen OG responda 200 `image/png` con `Content-Length`.
- Sin analítica ni Search Console verificada.
- Sin páginas de categoría o archivo del blog.

## Rutas y metadatos

| Ruta | `robots` | JSON-LD | `og:image` / `twitter:image` |
|---|---|---|---|
| `/` | `index, follow, max-image-preview:large` | `Person` | `https://juan-samayoa.is-a.dev/og-image.png?v=2` (EN en cliente: `og-image-en.png?v=2`) |
| `/blog/` | `index, follow` | `Blog` | `https://juan-samayoa.is-a.dev/og-image.png?v=2` |
| `/blog/<slug>/` | `index, follow, max-image-preview:large` | `Article` | `https://juan-samayoa.is-a.dev/og/<slug>.png?v=2` |
| `/toolkit/sql/` | `noindex, follow` | `WebPage` | `https://juan-samayoa.is-a.dev/og-image.png?v=2` |
| `/thanks/` | `noindex, follow` | `WebPage` | `https://juan-samayoa.is-a.dev/og-image.png?v=2` |
| `/404.html` | `noindex, follow` | `WebPage` | `https://juan-samayoa.is-a.dev/og-image.png?v=2` |

Todas las rutas pasan `title`, `description`, `canonicalUrl`, `previewImage` y `schemaOrg` al Layout; `ogImage`, `ogImageType`, `ogImageWidth` y `ogImageHeight` son opcionales con valores por defecto (`image/png`, `1200×630`). Todas las imágenes sociales son URLs absolutas del dominio propio.

## Layout (`src/layouts/Layout.astro`)

El Layout genera automáticamente:

- `<title>` y `<meta name="description">`.
- `<link rel="canonical">` con URL absoluta (`https://juan-samayoa.is-a.dev/...`).
- Sin `hreflang`: el sitio se unifica en `/` y el idioma se cambia en cliente.
- Open Graph: `og:type`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:url`, `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt`, `og:locale` (`es_419` o `en_US`).
- Twitter Cards: `twitter:card` (`summary_large_image`), `twitter:site`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.
- JSON-LD con el objeto `schemaOrg` pasado por la página.
- `robots` meta con el valor recibido.
- `<link rel="alternate" type="application/rss+xml">` hacia `/rss.xml`.
- Fuentes con carga no bloqueante y `preconnect`.

## Open Graph y Twitter

- **Generación:** `node scripts/generate-og.mjs` se ejecuta después de `astro build` y crea PNG 1200×630 con `sharp` directamente en `dist/client/` (y en `public/` para desarrollo), usando el retrato cacheado en `src/assets/og/portrait.jpg`. Si la caché no existe, descarga una vez la foto de `src/data/personal.ts` con recorte `c_fill,g_face,w_560,h_560` y la guarda; los builds siguientes funcionan offline. Esto elimina la dependencia de que `astro build` copie las OG desde `public/` antes de empaquetar `dist/client/`.
- **Tarjeta general ES (`/og-image.png`):** fondo oscuro con retícula y acento esmeralda/cian, retrato circular con marco sutil alineado al avatar del Hero, nombre `Juan Samayoa`, rol `QA Automation Engineer`, dominio `juan-samayoa.is-a.dev`, eslogan «Calidad automatizada, entregas sin regresiones» y CTA visual «HABLEMOS DE QA →» a 30 px, peso 700 y alto contraste.
- **Tarjeta general EN (`/og-image-en.png`):** misma identidad y retrato, con badge en inglés, eslogan «Automated quality, zero-regression releases» y CTA «LET'S TALK QA →» a 30 px, peso 700 y alto contraste. Se usa como `og:image` en `/` al cambiar a inglés en cliente.
- **Caché y peso:** las URLs públicas añaden `?v=2` para forzar una nueva lectura en scrapers; `sharp` usa compresión PNG adaptativa y cada tarjeta queda por debajo de 300 KB.
- **Tarjetas por artículo (`/og/<slug>.png`):** avatar, nombre y rol, badge con el primer tag del artículo, dominio, etiqueta `QA AUTOMATION` y título con wrapping por palabras y tamaño de fuente dinámico (72→34 px, hasta 4 líneas con elipsis si es extremo). Se generan solo para artículos con `draft !== true`; los PNG obsoletos se eliminan en cada build de ambos destinos.
- **Metadatos:** las páginas de blog usan su tarjeta `/og/<slug>.png` como `og:image` y `twitter:image` (aunque el artículo tenga portada propia para el cuerpo); home, índice de blog, `/thanks`, `/404` y `/toolkit/sql` usan las tarjetas generales.
- **CSP:** al servirse desde el propio dominio, las tarjetas solo requieren `img-src 'self'` y no amplían la CSP.
- **Salidas ignoradas:** `public/og/`, `public/og-image.png`, `public/og-image-en.png` y las equivalentes en `dist/client/` se generan en build y no se versionan. El workflow verifica `dist/client/og-image*.png` y `dist/client/og/*.png` antes de `upload-pages-artifact`.

## Datos estructurados

| Ruta | Schema | Campos clave |
|---|---|---|
| Home | `Person` | name, jobTitle, url, email, sameAs, image, address |
| `/blog/` | `Blog` | name, description, url, publisher |
| Artículos | `Article` | headline, description, image, url, inLanguage, datePublished, dateModified, author, publisher, mainEntityOfPage |
| Rutas auxiliares | `WebPage` | name, description, url |

## Sitemap (`src/pages/sitemap.xml.ts`)

- Endpoint dinámico; genera `/sitemap.xml` en build.
- Incluye `/` y `/blog/`.
- Añade un `<url>` por artículo con `draft !== true` (`/blog/<slug>/`).
- Usa `Astro.site` para URLs absolutas.
- No existe un `sitemap.xml` estático en `public/`.

## Feed RSS (`src/pages/rss.xml.ts`)

- Endpoint dinámico; genera `/rss.xml` con `@astrojs/rss`.
- Incluye artículos con `draft !== true`, ordenados por `pubDate` descendente; enlaza la versión ES (2 items).
- `title`, `description`, `pubDate`, `link` por artículo; `customData` con `<language>es-gt</language>`.
- Autodiscovery en el `<head>` del Layout.

## robots.txt (`public/robots.txt`)

- `User-agent: *` con `Allow: /`, bloqueo de `/assets/cv/`, `/_headers` y `/security.txt`, y `Sitemap: https://juan-samayoa.is-a.dev/sitemap.xml`.
- `Allow: /` explícito para `facebookexternalhit`, `Twitterbot`, `LinkedInBot`, `WhatsApp` y `Slackbot`.
- Bloqueo de crawlers de IA (`GPTBot`, `ChatGPT-User`, `CCBot`, `Google-Extended`, `anthropic-ai`, `ClaudeBot`).
- No bloquea imágenes ni assets públicos.

## Canonical y dominio

- Dominio canónico: `https://juan-samayoa.is-a.dev` (`astro.config.mjs`, `public/CNAME`).
- Canónicas absolutas construidas con `new URL(..., SITE_URL)` en el Layout; no se permiten rutas relativas ni dobles barras.
- `base: "/"`, por lo que no hay prefijo de subdirectorio.

## Seguridad y SEO

- CSP en `<meta>` (efectiva en GitHub Pages) y en `public/_headers`.
- `X-Robots-Tag` no se envía; el control es por meta `robots`.
- `security.txt` en `/security.txt` y `/.well-known/security.txt`, expira `2027-01-31`.
- El blog se anuncia también por RSS.

## Reglas

- Toda página nueva debe pasar los 5 props requeridos al Layout.
- Si debe indexarse, añadir la ruta a `sitemap.xml.ts`.
- Un artículo con `draft: true` no aparece en índice, sitemap, RSS ni generación OG, pero se genera HTML. No lo uses para contenido que no deba publicarse en absoluto.
- No cambiar el slug de un artículo publicado sin redirección.
- Mantener canónicas absolutas y coherentes con el dominio.
- Las tarjetas OG deben ser PNG 1200×630, accesibles en `dist/client` y referenciadas con URL absoluta del dominio propio.
- Los cambios en `scripts/generate-og.mjs` exigen actualizar/validar `tests/artifacts.test.mjs` y ejecutar `pnpm ai:check`.
- No añadir `noindex` accidental a la home ni al blog.

## Ejemplos reales

- Home: `canonicalUrl` construida con `Astro.site` + `Astro.url.pathname`; `schemaOrg` con `Person` y `sameAs`; `og:image = https://juan-samayoa.is-a.dev/og-image.png?v=2`.
- Cambio a inglés en `/`: el script actualiza `og:image`, `og:image:secure_url`, `twitter:image`, `og:locale`, `og:image:alt`, `og:title`, `og:description`, `<title>` y `meta[name=description]` con el diccionario ES/EN.
- Blog: `getCollection("blog", ({ data }) => data.draft !== true)` ordenado por `pubDate` descendente; el mismo filtro se repite en sitemap, RSS y generador OG.
- Artículo: `ogImage = absoluteOgUrl(siteUrl, \`/og/${post.id}.png\`)`; `twitter:image` usa la misma URL versionada.
- `/thanks` y `/404`: `robots="noindex, follow"` y `previewImage` versionada con `absoluteOgUrl`.
- `/toolkit/sql`: `robots="noindex, follow"` porque es una herramienta interna.

## Riesgos conocidos

- **Sin medición:** no hay Search Console ni analítica; no se puede validar indexación ni CTR.
- **Duplicación de lógica:** índice, sitemap, RSS y OG repiten el filtro de borradores.
- **Artículos en español:** el cuerpo editorial de los artículos no se traduce por el diccionario; solo la interfaz del blog y del artículo cambia de idioma.
- **Slug inmutable:** cambiar el nombre del archivo del artículo rompe la URL, el feed y la tarjeta OG sin redirección.

## Recomendaciones futuras

- Verificar el sitio en Google Search Console y enviar el sitemap.
- Definir una estrategia de categorías/tags del blog (ya existen tags, pero no hay páginas de archivo).
- Añadir `lastmod` real al sitemap cuando se actualice un artículo.
- Evaluar tarjetas OG por idioma si en el futuro se traducen los títulos del blog.
