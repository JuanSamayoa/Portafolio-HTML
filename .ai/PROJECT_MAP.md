# PROJECT_MAP — Mapa del repositorio

## Objetivo

Ofrecer un mapa completo y navegable del repositorio: árbol de carpetas, propósito de cada directorio, dependencias entre módulos y componentes críticos.

## Alcance

Estructura de archivos versionados y carpetas locales relevantes. No documenta el contenido interno de `node_modules` ni de `dist`.

## Árbol completo

```text
Portafolio-HTML/
├── .ai/                              # Documentación canónica para agentes
│   ├── agents/                       # Protocolo operativo y guías por herramienta
│   └── diagrams/                     # Diagramas Mermaid (arquitectura, componentes, despliegue, flujo)
├── .github/
│   ├── dependabot.yml                # Actualizaciones semanales agrupadas
│   └── workflows/
│       └── deploy-pages.yml          # CI/CD: pnpm ai:check, build y deploy de dist/client a Pages
├── .astro/                           # Generado por Astro (ignorado)
├── .freebuff/                        # Estado local de Freebuff (ignorado)
├── .wrangler/                        # Residuo local de Cloudflare/Wrangler (ignorado)
├── dist/                             # Salida del build (ignorada; sitio en dist/client)
├── node_modules/                     # Dependencias (ignorado)
├── public/                           # Assets copiados tal cual a la raíz de dist/client
│   ├── .nojekyll                     # Desactiva Jekyll en GitHub Pages
│   ├── .well-known/
│   │   └── security.txt              # RFC 9116 (idéntico a public/security.txt)
│   ├── assets/
│   │   ├── cv/                       # CVs PDF ES/EN
│   │   └── projects/                 # Placeholders SVG 800×450 de Lumen y MoneyTrack
│   ├── CNAME                         # juan-samayoa.is-a.dev
│   ├── _headers                      # CSP, HSTS y caché para hosts compatibles
│   ├── apple-touch-icon.png          # 180×180
│   ├── favicon.ico                   # 256×256
│   ├── og/                           # Generado por postbuild (ignorado en git)
│   ├── og-image.png                  # Generado por postbuild: tarjeta general ES (ignorado)
│   ├── og-image-en.png               # Generado por postbuild: tarjeta general EN (ignorado)
│   ├── robots.txt                    # Reglas + bloqueo de crawlers de IA + sitemap
│   ├── security.txt                  # RFC 9116 en raíz
│   └── site.webmanifest              # Único manifest PWA enlazado por el Layout
├── scripts/
│   └── generate-og.mjs               # Postbuild: genera og-image*.png y og/<slug>.png en dist/client y public
├── src/
│   ├── assets/
│   │   └── og/portrait.jpg           # Retrato cacheado 560×560 para tarjetas OG
│   ├── components/                   # 13 componentes Astro
│   │   ├── About.astro               # Sobre mí + proceso QA
│   │   ├── Cases.astro               # 2 casos de éxito
│   │   ├── CertModal.astro           # Modal <dialog> de certificaciones
│   │   ├── Certifications.astro      # Grid destacadas + <details> adicionales
│   │   ├── Contact.astro             # Formulario FormSubmit + enlaces + CVs
│   │   ├── Experience.astro          # Timeline de 5 roles
│   │   ├── Faq.astro                 # 7 <details> con preguntas
│   │   ├── Hero.astro                # Portada + tarjeta terminal + métricas
│   │   ├── Impact.astro              # 4 métricas de impacto
│   │   ├── Projects.astro            # Grid de 7 proyectos: Cloudinary o placeholder local
│   │   ├── Services.astro            # 4 servicios
│   │   ├── Skills.astro              # 4 categorías de stack
│   │   └── Toolkit.astro             # 4 recursos
│   ├── content/
│   │   └── blog/                     # 2 artículos publicados
│   ├── data/
│   │   ├── certifications.ts         # 22 certificaciones + vistas derivadas
│   │   ├── i18n.ts                   # Diccionario tipado ES/EN y helper t()
│   │   ├── personal.ts               # Datos personales, redes, CVs
│   │   └── projects.ts               # 7 proyectos (incluye Lumen y MoneyTrack)
│   ├── layouts/
│   │   └── Layout.astro              # Head SEO/seguridad/RSS + nav + footer + scripts
│   ├── pages/
│   │   ├── 404.astro                 # Página de error (noindex)
│   │   ├── index.astro               # Home única: 12 secciones (ES estático, EN instantáneo)
│   │   ├── blog/
│   │   │   ├── index.astro           # Índice del blog
│   │   │   └── [slug].astro          # Artículo con Article y pie de acciones
│   │   ├── rss.xml.ts                # Feed RSS desde la colección
│   │   ├── sitemap.xml.ts            # Sitemap desde la colección
│   │   ├── thanks.astro              # Confirmación de formulario
│   │   └── toolkit/
│   │       └── sql.astro             # SQL Validation Playground (5 ejemplos)
│   ├── styles/
│   │   └── global.css                # Sistema visual (tokens y reglas)
│   ├── types/
│   │   └── portfolio.ts              # PersonalInfo, Badge, Project, Certification
│   ├── utils/
│   │   └── cloudinary.ts             # Transforma Cloudinary; deja intactas rutas locales
│   ├── content.config.ts             # Esquema de la colección `blog`
│   └── env.d.ts                      # Referencias de tipos de Astro
├── tests/
│   ├── artifacts.test.mjs            # 8 pruebas Node de RSS, sitemap, rutas, metadatos, OG y wrapping
│   ├── local-references.test.mjs     # 6 pruebas Node del comprobador de referencias
│   ├── phase1.spec.ts                # Navegación, modal, contraste, viewports
│   ├── phase2.spec.ts                # Foco, no-JS, movimiento reducido
│   ├── phase3.spec.ts                # Hero, anclas absolutas, menú en rutas auxiliares
│   ├── blog.spec.ts                  # Blog, artículo, sitemap, RSS
│   └── i18n-og.spec.ts               # Cambio instantáneo ES ↔ EN, OG, CV, copiado y 7 proyectos
├── tools/
│   └── check-local-references.mjs    # Verifica referencias locales del HTML en dist/client
├── .gitignore
├── .pages.yml                        # Pages CMS: colección `blog` y campos
├── AGENTS.md                         # Punto de entrada + Regla de Oro
├── CLAUDE.md                         # Punto de entrada por herramienta + gate
├── CODEX.md                          # Punto de entrada por herramienta + gate
├── README.md                         # Inventario de alto nivel del repositorio
├── astro.config.mjs                  # site, base, outDir, adapter estático, security, build, Vite
├── package.json                      # Scripts, deps, packageManager
├── playwright.config.ts              # Preview estático 5173, Chrome local / Chromium en CI
├── pnpm-lock.yaml
├── pnpm-workspace.yaml               # Overrides de seguridad y minimumReleaseAge
├── tailwind.config.cjs               # Config mínima (no define el diseño)
└── tsconfig.json                     # strict, bundler, esnext
```

## Propósito de cada directorio

| Directorio | Propósito | Se versiona | Se publica |
|---|---|---|---|
| `.ai/` | Fuente de verdad documental para agentes | Sí | No |
| `.github/` | Workflows (+ Dependabot) y configuración de CI | Sí | No |
| `public/` | Assets estáticos y archivos de control del hosting | Sí | Sí, copiados a la raíz |
| `public/og/`, `public/og-image*.png` | PNG OG generados en postbuild (por artículo y generales ES/EN) | No (`.gitignore`) | Sí, vía build |
| `src/assets/og/portrait.jpg` | Retrato cacheado para las tarjetas OG; permite builds offline | Sí | No |
| `scripts/` | Generador OG ejecutado después de `astro build` y escrito también en `dist/client/` | Sí | No |
| `src/components/` | Presentación por sección, sin lógica de negocio | Sí | Compilado |
| `src/content/blog/` | Artículos Markdown de la colección | Sí | Genera HTML |
| `src/data/` | Contenido estructurado, tipado y diccionario i18n ES/EN | Sí | Compilado |
| `src/layouts/` | Shell HTML, SEO, seguridad y comportamiento global | Sí | Compilado |
| `src/pages/` | Routing por archivos y endpoints | Sí | Genera HTML/XML |
| `src/styles/` | Sistema visual único | Sí | CSS con hash |
| `src/types/` | Contratos TypeScript | Sí | No |
| `src/utils/` | Utilidades puras compartidas | Sí | Compilado |
| `tests/` | Suite E2E (48) y pruebas Node (6 + 8) | Sí | No |
| `tools/` | Scripts de verificación sin dependencias | Sí | No |
| `docs/` | Borradores locales | **No** (`.gitignore`) | No |
| `dist/` | Artefacto de build (`dist/client` es lo publicado) | No | Es lo que se publica |
| `.astro/` | Tipos generados | No | No |
| `.freebuff/`, `.wrangler/`, `test-results/` | Estado local, residuos de herramientas y pruebas | No (`.gitignore`) | No |

## Dependencias entre módulos

```mermaid
flowchart TD
    IDX["pages/index.astro"] --> LAY["layouts/Layout.astro"]
    THX["pages/thanks.astro"] --> LAY
    NF["pages/404.astro"] --> LAY
    SQL["pages/toolkit/sql.astro"] --> LAY
    SQL --> PER
    BIDX["pages/blog/index.astro"] --> LAY
    BSLUG["pages/blog/[slug].astro"] --> LAY
    SITEMAP["pages/sitemap.xml.ts"] --> COL
    RSS["pages/rss.xml.ts"] --> COL
    OG["scripts/generate-og.mjs"] --> COL
    OG --> PER
    OG --> PORT["assets/og/portrait.jpg"]

    IDX --> HERO & IMP & SRV & CAS & ABT & EXP & PRJ & SKL & TKL & FAQ & CERT & CON
    BIDX --> COL
    BSLUG --> COL
    BIDX --> CLD["utils/cloudinary.ts"]
    BSLUG --> CLD

    HERO --> PER
    CON --> PER
    TKL --> PER
    PRJ --> PER
    PRJ --> PRJD["data/projects.ts"]
    CERT --> CERTS["data/certifications.ts"]
    CERT --> MODAL["components/CertModal.astro"]

    COL["content/blog + content.config.ts"]
    PER["data/personal.ts"] --> TYPES["types/portfolio.ts"]
    PRJD --> TYPES
    CERTS --> TYPES

    LAY --> I18N["data/i18n.ts"]
    COMP_I18N["components/*"] --> I18N
    LAY --> CSS["styles/global.css"]
```

## Dependencias de build y runtime

| Tipo | Elemento | Notas |
|---|---|---|
| Runtime npm | `astro`, `@astrojs/rss` | Producción |
| Dev npm | `@astrojs/check`, `@astrojs/cloudflare`, `@playwright/test`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@types/node`, `gray-matter`, `postcss`, `sharp`, `tailwindcss`, `typescript` | Compilación, tipos, OG, CSS y pruebas |
| Runtime navegador | APIs nativas | `IntersectionObserver`, `requestAnimationFrame`, `navigator.clipboard`, `Blob`, `<dialog>`, `<details>`, `localStorage` (idioma) e `Intl.DateTimeFormat` (fechas ES/EN) |
| Externas | Cloudinary, Google Fonts, FormSubmit, GitHub Pages, Pages CMS | Sin fallback local para imágenes de contenido; el retrato OG está cacheado en el repo |

## Componentes críticos

| Componente | Criticidad | Motivo |
|---|---|---|
| `src/layouts/Layout.astro` | Muy alta | SEO, CSP, RSS, navegación, footer y scripts globales en un solo archivo |
| `src/pages/index.astro` | Alta | Orden narrativo de las 12 secciones y metadatos de la home |
| `src/styles/global.css` | Alta | Todo el diseño de las secciones; un error afecta a todas las rutas |
| `src/data/personal.ts` | Alta | Contacto, redes, foto y CVs; alimenta también `security.txt` conceptualmente |
| `src/components/Contact.astro` | Alta | Único formulario y canal principal de conversión |
| `src/data/i18n.ts` | Alta | Diccionario tipado ES/EN: cualquier clave desalineada rompe `astro check` o deja texto sin traducir |
| `src/content.config.ts` + `.pages.yml` | Alta | Contrato del blog: un campo desalineado rompe la publicación |
| `src/pages/blog/[slug].astro` | Alta | Render de artículos, `Article`, portada y metadatos |
| `scripts/generate-og.mjs` | Media-alta | Genera 2 tarjetas generales ES/EN y una por artículo con retrato cacheado, CTA y wrapping dinámico después del build y las escribe en `dist/client/` |
| `src/components/Certifications.astro` + `CertModal.astro` | Media-alta | Acoplamiento por `CustomEvent("open-cert-modal")`; accesibilidad por teclado |
| `astro.config.mjs` | Media | `site`, `base`, hashes de assets y adapter estático |
| `public/_headers`, `public/site.webmanifest`, `public/robots.txt` | Media | Seguridad, manifest y rastreo; fáciles de desincronizar |
| `.github/workflows/deploy-pages.yml` | Alta | Único camino de publicación; sube `dist/client` |

## Archivos y referencias notables

| Referencia | Origen | Estado |
|---|---|---|
| `/og-image.png` | `index.astro`, `blog/index.astro`, `thanks.astro`, `404.astro`, `toolkit/sql.astro`, pruebas | Generado en postbuild en `dist/client/og-image.png` y `public/og-image.png` (ignorados) |
| `/og-image-en.png` | `index.astro` (cambio a inglés en cliente), pruebas | Generado en postbuild en `dist/client/og-image-en.png` y `public/og-image-en.png` (ignorados) |
| `/og/<slug>.png` | `scripts/generate-og.mjs`, `blog/[slug].astro` | Generado en `dist/client/og/` y `public/og/` (ignorados) |
| `/rss.xml` | autodiscovery en `Layout.astro` | Generado por `rss.xml.ts` |
| `/sitemap.xml` | `public/robots.txt` | Generado por `sitemap.xml.ts` |
| `dist/client/og/`, `dist/client/og-image*.png` | `scripts/generate-og.mjs` | Escritos directamente en `dist/client/` antes de `upload-pages-artifact` |
| `public/sw.js`, `public/manifest.json` | — | Eliminados en la limpieza de Fase 1 |
| `.github/dependabot.yml` | configuración de Dependabot | Grupos semanales github-actions + npm |

## Reglas

- Un archivo nuevo debe tener un propósito claro y ubicarse en el directorio que corresponde a su capa.
- No se versionan artefactos (`dist/`, `.astro/`, `public/og/`, `public/og-image*.png`) ni dependencias.
- Los cambios en `public/` se publican tal cual salvo las salidas generadas de OG.
- Toda referencia a un asset debe poder resolverse dentro de `public/` o ser un endpoint/generación del build.
- Los artículos nuevos van a `src/content/blog`, nunca a `src/pages`.

## Ejemplos reales

- Cadena de import típica: `pages/index.astro` → `components/Projects.astro` → `data/projects.ts` → `types/portfolio.ts`.
- Un proyecto nuevo se añade solo en `src/data/projects.ts`; `Projects.astro` lo renderiza sin cambios.
- Un artículo nuevo se añade solo en `src/content/blog`; índice, sitemap, RSS y OG lo recogen en el build.
- `scripts/generate-og.mjs` se versiona y se ejecuta al final de `pnpm build` usando `src/assets/og/portrait.jpg`; escribe en `dist/client/` y `public/`, ignorados en git.
- Un texto nuevo de interfaz se añade a `src/data/i18n.ts` (ES y EN) y se marca en el markup con `data-i18n` o `data-i18n-attr`.

## Riesgos conocidos

- `src/pages/toolkit/sql.astro` concentra datos, SEO, markup, comportamiento y estilos, y es el archivo con mayor coste de mantenimiento.
- `global.css` es un único punto de fallo visual para todo el sitio.
- `Layout.astro` mezcla SEO, seguridad, navegación y comportamiento; tocarlo tiene efecto transversal.
- El diccionario i18n debe mantenerse sincronizado con el HTML estático en español; `pnpm check` valida las claves tipadas, y las pruebas E2E validan textos clave ES/EN.

## Recomendaciones futuras

- Extraer los ejemplos SQL a `src/data/sql-examples.ts` para alinear la página con la separación datos/presentación.
- Dividir `global.css` por secciones solo si el tamaño sigue creciendo, manteniendo un único punto de entrada.
- Documentar el flujo de edición del blog con Pages CMS en un único lugar.
