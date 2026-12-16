# SEO — Optimización para motores de búsqueda

## Objetivo

Documentar la estrategia SEO real del sitio: metadatos por ruta, datos estructurados, sitemap, feed, robots, canónicas, hreflang y tarjetas Open Graph, para que cada página nueva se publique con metadatos completos y sin regresiones.

## Alcance

Las 11 páginas HTML (ES/EN), el blog, los endpoints dinámicos, `robots.txt`, `security.txt`, las tarjetas OG y los metadatos del `Layout`. No incluye analítica ni Search Console.

## Estado actual (verificado en build)

- `pnpm build`: 11 páginas HTML en `dist/client/` (ES/EN).
- `pnpm check:links`: referencias locales del HTML de `dist/client` sin roturas.
- `sitemap.xml`: 8 `<url>` (home ES/EN, índices de blog ES/EN y 2 artículos × 2 idiomas).
- `rss.xml`: 2 `<item>` (artículos publicados, sin borradores).
- `pnpm test:artifacts`: 6 pruebas Node que validan XML, sitemap, RSS, rutas críticas, canónicas, hreflang, metadatos sociales, JSON-LD y archivos públicos.
- Sin analítica ni Search Console verificada.
- Sin páginas de categoría o archivo del blog.

## Rutas y metadatos

| Ruta | `robots` | JSON-LD | Notas |
|---|---|---|---|
| `/` | `index, follow, max-image-preview:large` | `Person` | Home ES con 12 secciones |
| `/en/` | `index, follow, max-image-preview:large` | `Person` | Home EN (portada) |
| `/blog/` | `index, follow` | `Blog` | Índice del blog ES |
| `/en/blog/` | `index, follow` | `Blog` | Índice del blog EN |
| `/blog/<slug>/` | `index, follow, max-image-preview:large` | `Article` | Artículo ES |
| `/en/blog/<slug>/` | `index, follow, max-image-preview:large` | `Article` | Artículo EN |
| `/toolkit/sql/` | `noindex, follow` | `WebPage` | Herramienta interna |
| `/thanks/` | `noindex, follow` | `WebPage` | Confirmación de formulario |
| `/404.html` | `noindex, follow` | `WebPage` | Página de error |

Todas las rutas pasan `title`, `description`, `canonicalUrl`, `previewImage` y `schemaOrg` al Layout; `ogImage`, `ogImageType`, `ogImageWidth` y `ogImageHeight` son opcionales con valores por defecto (`image/png`, `1200×630`).

## Layout (`src/layouts/Layout.astro`)

El Layout genera automáticamente:

- `<title>` y `<meta name="description">`.
- `<link rel="canonical">` con URL absoluta (`https://juan-samayoa.is-a.dev/...`).
- `hreflang` (`es`, `en`, `x-default`) solo en rutas bilingües: home ES/EN, índices de blog ES/EN y artículos ES/EN.
- Open Graph: `og:type`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt`, `og:locale` (`es_419` o `en_US`).
- Twitter Cards: `twitter:card` (`summary_large_image`), `twitter:site`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.
- JSON-LD con el objeto `schemaOrg` pasado por la página.
- `robots` meta con el valor recibido.
- `<link rel="alternate" type="application/rss+xml">` hacia `/rss.xml`.
- Fuentes con carga no bloqueante y `preconnect`.

## Open Graph y Twitter

- **General ES:** `https://juan-samayoa.is-a.dev/og-image.png` (1200×630). En Fase 1 sigue siendo el PNG estático de `public/`; la Fase 2 lo rediseña y versiona su generación.
- **General EN:** en Fase 1 apunta a una imagen histórica de Cloudinary; la Fase 2 la sustituye por una tarjeta propia en el dominio.
- **Por artículo:** `scripts/generate-og.mjs` genera `public/og/<slug>.png` (1200×630) antes del build; el HTML de los artículos sin portada usa la tarjeta del artículo. La Fase 2 corrige el desbordamiento de títulos y unifica la referencia por slug.
- **Imágenes locales y CSP:** las tarjetas se sirven desde el propio dominio (`img-src 'self'`), por lo que no necesitan ampliar la CSP.

## Datos estructurados

| Ruta | Schema | Campos clave |
|---|---|---|
| Home ES/EN | `Person` | name, jobTitle, url, email, sameAs, image, address |
| `/blog/` y `/en/blog/` | `Blog` | name, description, url, publisher |
| Artículos | `Article` | headline, description, image, url, inLanguage, datePublished, dateModified, author, publisher, mainEntityOfPage |
| Rutas auxiliares | `WebPage` | name, description, url |

## Sitemap (`src/pages/sitemap.xml.ts`)

- Endpoint dinámico; genera `/sitemap.xml` en build.
- Incluye `/`, `/en/`, `/blog/`, `/en/blog/`.
- Añade dos `<url>` por artículo con `draft !== true` (`/blog/<slug>/` y `/en/blog/<slug>/`).
- Usa `Astro.site` para URLs absolutas.
- No existe un `sitemap.xml` estático en `public/`.

## Feed RSS (`src/pages/rss.xml.ts`)

- Endpoint dinámico; genera `/rss.xml` con `@astrojs/rss`.
- Incluye artículos con `draft !== true`, ordenados por `pubDate` descendente; en Fase 1 solo enlaza la versión ES (2 items).
- `title`, `description`, `pubDate`, `link` por artículo; `customData` con `<language>es-gt</language>`.
- Autodiscovery en el `<head>` del Layout.

## robots.txt (`public/robots.txt`)

- `User-agent: *` con `Allow: /`, bloqueo de `/assets/cv/`, `/_headers` y `/security.txt`, y `Sitemap: https://juan-samayoa.is-a.dev/sitemap.xml`.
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
- Las tarjetas OG deben ser PNG 1200×630, accesibles en `dist/client` y servidas desde el dominio propio.
- No añadir `noindex` accidental a la home ni al blog.
- Ejecutar `pnpm ai:check` tras cualquier cambio de metadatos o generación OG.

## Ejemplos reales

- Home: `canonicalUrl` construida con `Astro.site` + `Astro.url.pathname`; `schemaOrg` con `Person` y `sameAs`.
- Blog: `getCollection("blog", ({ data }) => data.draft !== true)` ordenado por `pubDate` descendente; el mismo filtro se repite en sitemap, RSS y generador OG.
- `/thanks` y `/404`: `robots="noindex, follow"` y `previewImage="https://juan-samayoa.is-a.dev/og-image.png"`.
- `/toolkit/sql`: `robots="noindex, follow"` porque es una herramienta interna.
- Artículo sin portada: su `og:image` apunta a `https://juan-samayoa.is-a.dev/og/<slug>.png`.

## Riesgos conocidos

- **Sin medición:** no hay Search Console ni analítica; no se puede validar indexación ni CTR.
- **Duplicación de lógica:** índice, sitemap, RSS y OG repiten el filtro de borradores.
- **RSS solo ES:** el feed no publica los artículos EN.
- **Slug inmutable:** cambiar el nombre del archivo del artículo rompe la URL y el feed sin redirección.
- **Tarjetas OG con texto dinámico:** títulos largos exigen wrapping y tamaño de fuente dinámico (se corrige en Fase 2).

## Recomendaciones futuras

- Verificar el sitio en Google Search Console y enviar el sitemap.
- Definir una estrategia de categorías/tags del blog (ya existen tags, pero no hay páginas de archivo).
- Añadir `lastmod` real al sitemap cuando se actualice un artículo.
- Publicar también el feed RSS en inglés o añadir `<link rel="alternate" hreflang="en">` al feed.
