# Portafolio Profesional — Juan Samayoa

Portafolio estático y blog técnico desarrollado con Astro para el perfil profesional de Juan Samayoa, QA Automation Engineer en Ciudad de Guatemala.

**Sitio en producción:** [juan-samayoa.is-a.dev](https://juan-samayoa.is-a.dev)

---

## Descripción

Sitio estático de alto rendimiento con una home de 12 secciones (hero, impacto, servicios, casos de éxito, sobre mí, experiencia, 7 proyectos (incluidos Lumen y MoneyTrack con placeholders SVG locales), stack tecnológico, toolkit, FAQ, certificaciones y contacto), cambio instantáneo de idioma ES ↔ EN en cliente sobre `/` (sin subrutas `/en/`), blog editorial con colección de contenido, feed RSS, sitemap y tarjetas OpenGraph 1200×630 generadas en el postbuild directamente en `dist/client` con retrato, CTA, eslogan de calidad y títulos con wrapping dinámico.

El contenido vive en TypeScript tipado (`src/data`) y en una colección Markdown (`src/content/blog`), editable desde Pages CMS a través de `.pages.yml`. No hay backend, base de datos ni usuarios autenticados: todo se resuelve en compilación y se publica en GitHub Pages.

La documentación canónica para personas y agentes está en [`.ai/`](./.ai/); este README es el inventario de alto nivel del repositorio.

## Gate obligatorio para agentes IA

**Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` (exit code `0`).** Después de cualquier modificación se ejecuta la barrera completa; si falla, se corrige y se repite antes de reportar éxito, hacer commit o hacer push. Tras cada bloque validado en verde, cuando el pedido autorice publicar, se hace `git commit` con mensaje convencional y `git push`.

## Stack

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Astro | 7.5.1 | Framework estático, routing, content collections y endpoints |
| TypeScript | 6.0.3 | Tipado estricto en toda la base de código (TS 7.0 aún no es compatible con `astro check`) |
| Tailwind CSS | 4.3.5 | Instalado como plugin de Vite; el diseño real vive en `global.css` y no usa utilidades |
| PostCSS | 8.5.35 | Procesamiento CSS |
| `@astrojs/rss` | 4.0.20 | Generación del feed `/rss.xml` |
| `@astrojs/cloudflare` | 14.4.11 | Adaptador de Astro en modo estático (salida `dist/client` y `dist/server`) |
| Sharp | 0.35.6 | Generación de imágenes OG en PNG |
| Playwright | 1.65.0 | Suite E2E de 48 pruebas en Chromium/Chrome |
| Cloudinary | — | Hosting y transformación de imágenes (`f_auto,q_auto`) |
| FormSubmit | — | Servicio del formulario de contacto |
| Pages CMS | — | Edición del blog desde el panel, definida en `.pages.yml` |

Gestor de paquetes: **pnpm 12.18.0** (`packageManager`). CI usa Node.js 22.

## Estructura del Proyecto

```text
├── .ai/                     # Documentación canónica (identidad, arquitectura, disciplina, decisiones)
│   ├── agents/              # Protocolo operativo y diferencias por herramienta
│   └── diagrams/            # Diagramas Mermaid de arquitectura, componentes, despliegue y flujo
├── .github/
│   ├── dependabot.yml       # Actualizaciones agrupadas semanales
│   └── workflows/
│       └── deploy-pages.yml # CI: instala, ejecuta pnpm ai:check y publica dist/client en GitHub Pages
├── public/                  # Assets copiados tal cual a la raíz de dist/client
│   ├── .nojekyll            # Desactiva Jekyll en GitHub Pages
│   ├── .well-known/
│   │   └── security.txt     # RFC 9116 (idéntico a public/security.txt)
│   ├── assets/
│   │   ├── cv/              # CVs en PDF (ES/EN)
│   │   └── projects/        # Placeholders SVG 800×450 de Lumen y MoneyTrack
│   ├── CNAME                # juan-samayoa.is-a.dev
│   ├── _headers             # CSP, HSTS, Permissions-Policy y caché (hosts compatibles)
│   ├── apple-touch-icon.png # 180×180
│   ├── favicon.ico          # 256×256
│   ├── robots.txt           # Crawlers + bloqueo de bots de IA + sitemap
│   ├── security.txt         # RFC 9116 en raíz
│   └── site.webmanifest     # Único manifest PWA, enlazado por el Layout
├── scripts/
│   └── generate-og.mjs      # Prebuild: genera og-image*.png y og/<slug>.png (salidas ignoradas)
├── src/
│   ├── assets/
│   │   └── og/portrait.jpg  # Retrato cacheado 560×560 para las tarjetas OG
│   ├── components/          # 13 componentes: 12 secciones + modal de certificaciones
│   ├── content/
│   │   └── blog/            # 2 artículos Markdown publicados
│   ├── data/                # Contenido estructurado + diccionario i18n (personal, projects, certifications, i18n)
│   ├── layouts/
│   │   └── Layout.astro     # Head SEO/CSP, nav, footer, RSS y scripts globales
│   ├── pages/
│   │   ├── index.astro      # Home única con 12 secciones (ES estático, EN en cliente)
│   │   ├── blog/index.astro # Índice del blog
│   │   ├── blog/[slug].astro # Artículo con Article y pie de acciones
│   │   ├── toolkit/sql.astro # SQL Validation Playground (5 ejemplos)
│   │   ├── thanks.astro     # Confirmación del formulario
│   │   ├── 404.astro        # Página de error
│   │   ├── rss.xml.ts       # Feed RSS desde la colección
│   │   └── sitemap.xml.ts   # Sitemap desde la colección
│   ├── styles/global.css    # Sistema visual completo (tokens, secciones, responsive)
│   ├── types/portfolio.ts   # PersonalInfo, Badge, Project, Certification
│   ├── utils/cloudinary.ts  # Inserción de transformaciones f_auto,q_auto
│   ├── content.config.ts    # Esquema de la colección `blog`
│   └── env.d.ts
├── tests/                   # 48 E2E + 6 pruebas Node de referencias + 8 de artefactos dist/client (OG, i18n, metadatos)
├── tools/check-local-references.mjs # Verifica referencias locales del HTML en dist/client
├── .pages.yml               # Configuración de Pages CMS para el blog
├── AGENTS.md                # Punto de entrada documental + Regla de Oro
├── CLAUDE.md / CODEX.md     # Puntos de entrada por herramienta + gate obligatorio
├── astro.config.mjs         # site, base, outDir, seguridad y Vite
├── package.json             # Scripts, dependencias y packageManager
├── playwright.config.ts     # Preview estático en 5173, Chrome local / Chromium en CI
├── pnpm-workspace.yaml      # Overrides de seguridad y política minimumReleaseAge
├── tailwind.config.cjs      # Configuración mínima de Tailwind
└── tsconfig.json            # strict, bundler, esnext
```

## Rutas generadas

| Ruta | Archivo de origen | Indexable | JSON-LD |
|---|---|---|---|
| `/` | `src/pages/index.astro` | Sí | `Person` |
| `/blog/` | `src/pages/blog/index.astro` | Sí | `Blog` |
| `/blog/<slug>/` | `src/pages/blog/[slug].astro` | Sí | `Article` |
| `/toolkit/sql/` | `src/pages/toolkit/sql.astro` | No (`noindex, follow`) | `WebPage` |
| `/thanks/` | `src/pages/thanks.astro` | No (`noindex, follow`) | `WebPage` |
| `/404.html` | `src/pages/404.astro` | No (`noindex, follow`) | `WebPage` |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Endpoint | — |
| `/rss.xml` | `src/pages/rss.xml.ts` | Endpoint | — |
| `/og-image.png` | `scripts/generate-og.mjs` (postbuild) | Tarjeta general ES escrita directamente en `dist/client/` | — |
| `/og-image-en.png` | `scripts/generate-og.mjs` (postbuild) | Tarjeta general EN usada al cambiar a inglés en `/` | — |
| `/og/<slug>.png` | `scripts/generate-og.mjs` (postbuild) | Tarjeta por artículo escrita en `dist/client/og/` | — |

El sitemap se genera desde la colección `blog`: home, índice del blog y una URL por artículo publicado (4 URLs con 2 artículos). El feed respeta el mismo filtro de borradores y declara `<language>es-gt</language>`.

## Características

- **Rendimiento:** SSG sin hidratación, CSS y JS con hash, fuentes cargadas sin bloquear el render (`media="print"` + activación al `load`), `preconnect` a Google Fonts y Cloudinary, imágenes optimizadas con `f_auto,q_auto` y dimensiones declaradas.
- **SEO:** metadatos por ruta, canónicas absolutas, Open Graph, Twitter Cards, JSON-LD (`Person`, `Blog`, `Article`, `WebPage`), sitemap dinámico, RSS con autodiscovery y `robots.txt` con bloqueo de crawlers de IA y acceso explícito para scrapers sociales. Sin subrutas `/en/` ni `hreflang` duplicado. Descripciones ES/EN de hasta 120 caracteres. Todas las rutas usan tarjetas OG propias en el dominio con URL versionada `?v=2`: general ES/EN con retrato, CTA de 30 px y eslogan de calidad, y una por artículo con avatar, badge de tag y título ajustado con wrapping y tamaño dinámico. PNG comprimidos por debajo de 300 KB.
- **Seguridad:** CSP en `<meta>` y en `_headers` restringida a `self`, Cloudinary y FormSubmit; HSTS, `frame-ancestors 'none'`, `Permissions-Policy`, COEP `credentialless`, `security.checkOrigin` y honeypot en el formulario.
- **PWA:** solo `site.webmanifest` (sin service worker ni caché offline); icono `apple-touch-icon.png` declarado 180×180.
- **Accesibilidad:** landmarks, skip-link bilingüe, menú móvil con `aria-expanded`, `<dialog>` con trampa de foco, `<details>` nativos, contraste AA, `prefers-reduced-motion` y contenido visible sin JavaScript.
- **Responsive:** mobile-first con breakpoints en 940 px, 640 px, 380 px y 360 px.
- **i18n instantáneo:** HTML estático en español con atributos `data-i18n` / `data-i18n-attr` (funciona sin JavaScript y es indexable); un diccionario tipado ES/EN en `src/data/i18n.ts` y un script síncrono en `<head>` leen `localStorage` o `navigator.language`, actualizan `<html lang>`, título, meta descripciones, textos visibles y el CV (ES/EN) sin recargar ni cambiar la URL.
- **Contenido:** blog en Markdown con portada opcional, tags y borradores; edición desde Pages CMS sin tocar código.
- **Calidad:** `pnpm ai:check` ejecuta auditoría, `astro check`, `tsc --noEmit`, build, generación OG en `dist/client`, comprobador de referencias, 6 pruebas de referencias, 8 pruebas de artefactos (incluye dimensiones OG, descripciones ≤120 y wrapping de títulos) y 48 pruebas E2E (incluye cambio instantáneo ES ↔ EN, persistencia, CV, ausencia de `/en/` y 7 tarjetas de proyectos con Lumen y MoneyTrack) como barrera bloqueante del workflow.

## Despliegue

`main` publica en GitHub Pages mediante `.github/workflows/deploy-pages.yml`:

1. Instala dependencias con `pnpm install --frozen-lockfile --prod=false --ignore-scripts` y Chromium de Playwright.
2. Ejecuta `pnpm ai:check`; el script `build` compila con Astro y luego `scripts/generate-og.mjs` escribe las tarjetas OG directamente en `dist/client/`; cualquier fallo detiene el despliegue.
3. Verifica que existan `dist/client/og-image.png`, `dist/client/og-image-en.png` y `dist/client/og/*.png`, sube el artefacto `dist/client` y lo publica con `deploy-pages`.
4. `public/CNAME` fija `juan-samayoa.is-a.dev` y `public/.nojekyll` desactiva el procesado Jekyll.

No hay staging ni previews por PR. `.wrangler/` es residuo local de la herramienta de Cloudflare y está ignorado; no forma parte del despliegue.

## Seguridad

- **CSP dual** — `<meta http-equiv="Content-Security-Policy">` en `Layout.astro` (efectiva en GitHub Pages) y cabecera en `public/_headers` (hosts compatibles), con `img-src` limitado a `https://res.cloudinary.com`.
- **`_headers`** — HSTS, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` extensa, COOP, COEP `credentialless`, CORP `cross-origin` solo para tarjetas OG y caché por tipo de archivo. GitHub Pages ignora este archivo.
- **`robots.txt`** — bloquea `/assets/cv/`, `/_headers`, `/security.txt` y a GPTBot, ChatGPT-User, CCBot, Google-Extended, anthropic-ai y ClaudeBot.
- **`security.txt`** — estándar RFC 9116 en `/security.txt` y `/.well-known/security.txt`.
- **Formulario** — FormSubmit con `_captcha`, honeypot `_honey` y redirect a `/thanks`; la CSP solo permite `form-action` hacia ese origen.

## Dependencias

Mínimas por diseño:

- **Runtime:** `astro` y `@astrojs/rss`.
- **Desarrollo:** `@astrojs/check`, `@astrojs/cloudflare`, `@playwright/test`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@types/node`, `gray-matter`, `postcss`, `sharp`, `tailwindcss`, `typescript`.
- **Overrides de seguridad** en `pnpm-workspace.yaml` (`sharp 0.35.6`, `css-what 8.1.0`, `lodash 4.17.23`, `minimatch 9.0.7`, `ajv 8.18.0`, `sucrase 3.35.1`, `fast-uri`, `source-map-js`, `enhanced-resolve`) con política `minimumReleaseAge`.

## Autor

**Juan Samayoa** — QA Automation Engineer · Guatemala City
- [Portfolio](https://juan-samayoa.is-a.dev)
- [LinkedIn](https://www.linkedin.com/in/juansamayoa/)
- [GitHub](https://github.com/JuanSamayoa)
