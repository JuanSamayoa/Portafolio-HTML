# ARCHITECTURE — Arquitectura del sistema

## Objetivo

Explicar cómo está construido el sitio, qué decisiones estructurales lo sostienen y qué invariantes debe respetar cualquier cambio.

## Alcance

Modelo de generación, capas, flujo de datos, interactividad, pipeline de assets, configuración, despliegue y puntos de extensión. No incluye guías visuales (ver `UX_UI.md`) ni detalle de cabeceras (ver `SECURITY.md`).

## Modelo de generación

**SSG puro.** Astro resuelve todo en `pnpm build`, emite HTML estático y endpoints pre-renderizados en `dist/client/` y, al final del build, `scripts/generate-og.mjs` escribe las tarjetas OG directamente en `dist/client/` (y una copia en `public/` para desarrollo). El adaptador `@astrojs/cloudflare` en modo estático añade `dist/server/` como envoltorio de prerender, sin ejecución en producción.

| Aspecto | Configuración real | Consecuencia |
|---|---|---|
| `site` | `https://juan-samayoa.is-a.dev` | Base para canónicas, sitemap, RSS y `Astro.site` |
| `base` | `/` | Rutas absolutas desde la raíz |
| `outDir` | `./dist` | Sitio web en `dist/client`; GitHub Pages publica `dist/client` |
| `output` | `static` + adapter `cloudflare({ mode: "static", images: false, sessions: false })` | Sin SSR ni runtime; el adaptador produce `dist/client` + `dist/server` |
| `build.assets` | `assets` | CSS/JS/imágenes procesadas van a `dist/client/assets/` |
| `build.inlineStylesheets` | `auto` | Solo hojas pequeñas se inlinean; `global.css` queda cacheable |
| `security.checkOrigin` | `true` | Protección CSRF en peticiones de desarrollo |
| `vite.build.assetsInlineLimit` | `0` | Nada se incrusta en base64; todo es cacheable |
| `rollupOptions.output` | `assets/[name]-[hash].[ext]` | Cache busting inmutable |
| `vite.server.headers` | `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection` | Solo aplica en `pnpm dev` |
| `vite.server.watch.usePolling` | `true` | HMR fiable en Windows |

No hay `output: "server"`, middleware, backend ni runtime de aplicación.

### Salida del build (`dist/client`)

| Archivo | Origen | Notas |
|---|---|---|
| `index.html` | `pages/index.astro` | Home única con 12 secciones; ES estático y cambio instantáneo a EN en cliente |
| `blog/index.html` | `pages/blog/index.astro` | Índice del blog |
| `blog/<slug>/index.html` | `pages/blog/[slug].astro` | 2 artículos publicados |
| `toolkit/sql/index.html` | `pages/toolkit/sql.astro` | SQL Playground (noindex) |
| `thanks/index.html` | `pages/thanks.astro` | Confirmación de formulario (noindex) |
| `404.html` | `pages/404.astro` | Página de error (noindex) |
| `sitemap.xml` | `pages/sitemap.xml.ts` | 4 `<url>` (home, blog y 2 artículos) |
| `rss.xml` | `pages/rss.xml.ts` | 2 `<item>` (artículos publicados) |
| `og-image.png` | `scripts/generate-og.mjs` (postbuild) | Tarjeta general ES 1200×630 con retrato, CTA y eslogan de calidad |
| `og-image-en.png` | `scripts/generate-og.mjs` (postbuild) | Tarjeta general EN 1200×630 usada al cambiar a inglés en `/` |
| `og/<slug>.png` | `scripts/generate-og.mjs` (postbuild) | Tarjeta por artículo; títulos con wrapping/tamaño dinámico; `public/og/` ignorado
| `site.webmanifest`, `favicon.ico`, `apple-touch-icon.png`, `CNAME`, `.nojekyll`, `robots.txt`, `security.txt`, `_headers` | `public/` | Assets y archivos de control copiados tal cual |

La generación OG es única vía `scripts/generate-og.mjs`; el endpoint legado `src/pages/og/[slug].png.ts` se retiró en la Fase 2 de rediseño OG.

## Capas y responsabilidades

```text
┌─────────────────────────────────────────────────────────┐
│ Páginas (src/pages)                                     │
│ Metadatos SEO por ruta + composición de secciones       │
└───────────────┬─────────────────────────────────────────┘
                │ props: title, description, canonicalUrl,
                │ previewImage, schemaOrg, robots
┌───────────────▼─────────────────────────────────────────┐
│ Layout (src/layouts/Layout.astro)                        │
│ <head> SEO + CSP + RSS · nav · <slot/> · footer · JS     │
└───────────────┬─────────────────────────────────────────┘
                │
┌───────────────▼─────────────────────────────────────────┐
│ Componentes de sección (src/components)                  │
│ Markup semántico · consumo de datos · UI interactiva     │
└───────────────┬─────────────────────────────────────────┘
                │ imports type-only
┌───────────────▼─────────────────────────────────────────┐
│ Datos (src/data, incl. i18n) + Tipos + Colección (content)│
│ Contenido estructurado y validado en compilación          │
└─────────────────────────────────────────────────────────┘

Transversal: src/styles/global.css · src/utils/cloudinary.ts · public/ · scripts/generate-og.mjs · astro.config.mjs
```

### Regla de dependencia

`pages → layouts → components → data/types`. Las páginas pueden consultar la colección con `getCollection`; los componentes no consultan la colección, reciben datos o importan `src/data`. Un componente no importa una página; un dato no importa un componente; `types` no importa nada del proyecto.

## Flujo de datos

1. **Contenido estructurado** (`personal.ts`, `projects.ts`, `certifications.ts`) se tipa con `PersonalInfo`, `Project`, `Certification`, `Badge`.
2. **Vistas derivadas** en `certifications.ts`: `allCertificationsData` se filtra en `featuredCertifications` (9) y `additionalCertifications` (13). No se duplican datos.
3. **Colección de blog**: `src/content.config.ts` define el esquema (`title`, `description`, `pubDate`, `updatedDate?`, `cover?`, `coverAlt?`, `tags`, `draft`); el loader `glob` lee `src/content/blog/**/*.{md,mdx}` (2 artículos publicados).
4. **Componentes** importan solo lo que necesitan: `Hero`, `Contact`, `Toolkit` usan `personalInfo`; `Projects` usa `projectsData` + `personalInfo`; `Certifications` usa las dos vistas derivadas.
5. **Páginas** construyen los metadatos y pasan `schemaOrg` como objeto serializado a JSON-LD. Las páginas de blog consultan la colección y filtran `draft !== true`.
6. **Endpoints** (`sitemap.xml.ts`, `rss.xml.ts`) consultan la misma colección y ordenan por `pubDate` descendente; el sitemap solo anuncia rutas únicas sobre `/`.
7. **i18n**: `src/data/i18n.ts` centraliza el diccionario tipado ES/EN. El HTML se renderiza en español con atributos `data-i18n` / `data-i18n-attr`; el script síncrono del `<head>` lee `localStorage` o `navigator.language` y aplica el idioma sin recargar ni cambiar la URL.
8. **Postbuild OG**: después de `astro build`, `node scripts/generate-og.mjs` lee la colección y el retrato cacheado en `src/assets/og/portrait.jpg`, excluye borradores y escribe `og-image.png`, `og-image-en.png` y `og/<slug>.png` tanto en `dist/client/` como en `public/`.
9. **Build** resuelve todo; en runtime no hay fetching de contenido.

### Flujo editorial

| Quiero añadir | Archivo a editar | Requisito |
|---|---|---|
| Proyecto | `src/data/projects.ts` | Cumplir `Project` (`tags: Badge[]`) |
| Certificación | `src/data/certifications.ts` | `category: "featured" \| "additional"` obligatorio en la práctica |
| Artículo del blog | `src/content/blog/<slug>.md` | Frontmatter válido según `content.config.ts`; `draft: false` para publicar |
| Cambiar email/redes/foto/CVs | `src/data/personal.ts` | Revisar coherencia con `security.txt` y Schema.org |
| Nuevo caso de éxito | `src/components/Cases.astro` | Contenido editorial del componente |
| Nueva sección | Componente + `index.astro` + `navLinks` en `Layout.astro` + `global.css` | Mantener anclas y orden narrativo |
| Nueva ruta indexable | `src/pages/...` + entrada en `sitemap.xml.ts` | Metadatos completos |

## Interactividad

Sin framework. Piezas principales:

| Pieza | Archivo | Mecanismo | Ámbito |
|---|---|---|---|
| Reveal al hacer scroll | `Layout.astro` | `IntersectionObserver` con `rootMargin: "0px 0px -35% 0px"`, añade `.visible` | Global |
| Nav activo | `Layout.astro` | Listener de `scroll` con `requestAnimationFrame`, compara `offsetTop - 90` | Global |
| Menú móvil | `Layout.astro` | Botón `.nav-toggle` con `aria-expanded`/`aria-controls` sobre `#primary-navigation`; inyecta el enlace al blog en móvil | Global |
| Cambio de idioma | `Layout.astro` + `src/data/i18n.ts` | Script síncrono en `<head>` y delegación de clics en `[data-set-lang]`; actualiza `lang`, `<title>`, meta, nodos `data-i18n` y CV | Global |
| Modal de certificaciones | `Certifications.astro` + `CertModal.astro` | `CustomEvent("open-cert-modal")` → `<dialog>.showModal()`; trampa de foco, cierre por botón/backdrop/`Esc` | Home |
| Copiar enlace / código | `blog/[slug].astro` | Botón `data-copy-link` y botones `.copy-code` con `navigator.clipboard` y textos i18n | Artículos |
| Copiar / descargar SQL | `toolkit/sql.astro` | `navigator.clipboard.writeText`, `Blob` + `URL.createObjectURL`, datos desde `<script type="application/json" is:inline>` | `/toolkit/sql` |

Características: único estado persistido es la preferencia de idioma en `localStorage`; cero cookies y cero red salvo el formulario.

## Pipeline de assets

- **Imágenes de contenido:** URLs de Cloudinary en `src/data/*.ts`, portadas del blog y metadatos sociales. `src/utils/cloudinary.ts` inserta `f_auto,q_auto` (y `c_limit,w_800`/`w_1200` en portadas) sin duplicar transformaciones existentes y devuelve intactas las rutas locales. `Projects.astro` usa `<Image>` para Cloudinary y `<img>` para placeholders locales `/assets/projects/*.svg` (Lumen y MoneyTrack, 800×450) hasta subir capturas reales. El markup declara `width`/`height` y `loading="lazy"` (excepto el avatar del hero, `eager`). No se generan archivos de imagen procesada en `dist/client/assets/`.
- **Assets locales:** CVs, iconos, `site.webmanifest`, `robots.txt`, `security.txt`, `CNAME`, `.nojekyll` y `_headers`. Se copian sin transformar desde `public/`.
- **OpenGraph:** `scripts/generate-og.mjs` (versionado) se ejecuta después de `astro build` y escribe PNG 1200×630 directamente en `dist/client/` (y en `public/`): 2 tarjetas generales (ES/EN) y 1 por artículo, con retrato circular, CTA, eslogan, badge de tag, dominio y títulos con wrapping dinámico. Si falta `src/assets/og/portrait.jpg`, lo descarga una vez desde Cloudinary y lo guarda; con la caché presente el build es offline. El workflow verifica que las OG existan en `dist/client/` antes de empaquetar.
- **CSS:** `global.css` importado desde el Layout ⇒ `dist/client/assets/Layout-[hash].css`. Cada página con `<style>` añade su propia hoja.
- **JS:** los `<script>` de Astro se compilan a módulos con hash en `dist/client/assets/`. El JSON-LD y el dataset SQL se inyectan inline.
- **Fuentes:** se cargan desde Google Fonts con `preload` + hoja con `media="print"` que un script inline pasa a `media="all"` al cargar, con fallback `<noscript>`.

## Topología de despliegue

```text
git push main
   └─ GitHub Actions (ubuntu-latest, Node 22, pnpm 12.18.0)
        ├─ pnpm install --frozen-lockfile --prod=false --ignore-scripts
        ├─ playwright install --with-deps chromium
        ├─ pnpm ai:check         (audit, check, tsc, build, referencias,
        │                         artefactos y 48 E2E)
        │    ├─ build             → dist/client y dist/server
        │    ├─ postbuild OG      → scripts/generate-og.mjs → dist/client/og* + public/og*
        │    └─ check:links       (HTML de dist/client)
        └─ upload-pages-artifact (path: ./dist/client) → deploy-pages
             └─ https://juan-samayoa.is-a.dev (CNAME + .nojekyll)
```

Sin entornos de staging, sin preview deployments, sin rollback automatizado. `.wrangler/` no participa en el despliegue.

## Invariantes arquitectónicos

1. La salida es estática; no se introduce ejecución en servidor.
2. Las dependencias de runtime son `astro` y `@astrojs/rss`.
3. Ninguna página se renderiza sin pasar por `Layout.astro`.
4. El contenido repetible vive en `src/data` y se tipa en `src/types`; los artículos viven en `src/content/blog` y se validan con `content.config.ts`.
5. Los orígenes externos están declarados en la CSP del Layout y en `_headers`.
6. Los assets públicos se referencian con rutas absolutas desde `/`.
7. El CSS de sección vive en `global.css`; las excepciones están justificadas por encapsulación.
8. Todo cambio debe pasar `pnpm ai:check` (exit 0) antes de reportarse, commitearse o publicarse.
9. Sitemap y RSS se derivan de la colección; nunca se editan a mano.
10. El despliegue sube `dist/client`; no se publica `dist/` completo.

## Puntos de extensión previstos por la estructura

| Necesidad | Punto natural de extensión | Coste |
|---|---|---|
| Nueva sección en la home | Componente + import en `index.astro` + `navLinks` + bloque CSS | Bajo |
| Nueva página | `src/pages/*.astro` con Layout y metadatos | Bajo |
| Nuevo artículo | `.md` en `src/content/blog` (+ portada en Cloudinary) | Bajo |
| Nuevo campo del blog | `content.config.ts` + `.pages.yml` + uso en las vistas | Medio |
| Nuevo tipo de contenido | Colección en `content.config.ts` + `src/types` + componente | Medio |
| Cambiar imágenes | URLs en `src/data`, portadas o metadatos | Bajo (entrega vía Cloudinary) |
| Cambiar tarjetas OG | `scripts/generate-og.mjs` y metadatos de página | Bajo |
| Añadir analítica | `Layout.astro` + CSP + `_headers` | Medio (decisión de privacidad) |

## Reglas

- Respeta la dirección `pages → layouts → components → data/types`; no importes hacia arriba.
- No introduzcas SSR, adapters con runtime, API routes dinámicas ni estado en servidor.
- Todo contenido repetible va en `src/data`; todo artículo va en la colección.
- Los assets públicos se referencian desde `/` y deben existir en `public/` o generarse en build.
- Mantén los contratos de evento y props; si cambian, actualiza todos los consumidores.
- Actualiza los diagramas de `.ai/diagrams/` si cambia la topología.

## Ejemplos reales

- Flujo de datos de proyectos: `projects.ts` → `Projects.astro` → `<img>` con URL de Cloudinary transformada y `width`/`height`.
- Interacción desacoplada: `Certifications.astro` emite `open-cert-modal`; `CertModal.astro` lo escucha en `document`.
- Dato inyectado al cliente: `<script type="application/json" id="sql-all-data" is:inline>` alimenta la descarga `.sql`.
- Contenido derivado: `/sitemap.xml` y `/rss.xml` se generan de la misma consulta `getCollection("blog", ...)` que el índice.

## Riesgos conocidos

- **Acoplamiento por evento:** el modal depende de un `CustomEvent` con contrato implícito (`image`, `issuer`, `title`, `date`, `link`); un cambio de nombre rompe la UI sin error de compilación.
- **Dependencia de un tercero para el contenido visual:** sin fallback si Cloudinary falla.
- **`Layout.astro` monolítico:** concentra SEO, seguridad, navegación, RSS y comportamiento; alto riesgo de regresión transversal.
- **Estilos por página:** blog, SQL, 404 y thanks tienen su propio `<style>`, lo que puede divergir de `global.css`.
- **Sin staging:** todo cambio en `main` llega a producción tras pasar el workflow.

## Recomendaciones futuras

- Extraer datos y estilos de `toolkit/sql.astro` a módulos propios para reducir su tamaño.
- Formalizar el contrato del modal en `src/types` si se añaden más consumidores.
- Evaluar un entorno de preview (por ejemplo, builds por PR sin publicar) antes de tocar `Layout.astro`.
- Documentar el esquema del blog en un único lugar si se añaden más campos o colecciones.
