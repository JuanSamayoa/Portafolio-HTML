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
│   │   └── cv/                       # CVs PDF ES/EN
│   ├── CNAME                         # juan-samayoa.is-a.dev
│   ├── _headers                      # CSP, HSTS y caché para hosts compatibles
│   ├── apple-touch-icon.png          # 180×180
│   ├── favicon.ico                   # 256×256
│   ├── og/                           # Generado por prebuild (ignorado en git)
│   ├── og-image.png                  # Generado por prebuild: tarjeta general ES (ignorado)
│   ├── og-image-en.png               # Generado por prebuild: tarjeta general EN (ignorado)
│   ├── robots.txt                    # Reglas + bloqueo de crawlers de IA + sitemap
│   ├── security.txt                  # RFC 9116 en raíz
│   └── site.webmanifest              # Único manifest PWA enlazado por el Layout
├── scripts/
│   └── generate-og.mjs               # Prebuild: genera og-image*.png y og/<slug>.png con sharp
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
│   │   ├── Projects.astro            # Grid de proyectos desde datos
│   │   ├── Services.astro            # 4 servicios
│   │   ├── Skills.astro              # 4 categorías de stack
│   │   └── Toolkit.astro             # 4 recursos
│   ├── content/
│   │   └── blog/                     # 2 artículos publicados
│   ├── data/
│   │   ├── certifications.ts         # 22 certificaciones + vistas derivadas
│   │   ├── personal.ts               # Datos personales, redes, CVs
│   │   └── projects.ts               # 5 proyectos
│   ├── layouts/
│   │   └── Layout.astro              # Head SEO/seguridad/RSS + nav + footer + scripts
│   ├── pages/
│   │   ├── 404.astro                 # Página de error (noindex)
│   │   ├── index.astro               # Home ES: 12 secciones
│   │   ├── blog/
│   │   │   ├── index.astro           # Índice del blog ES
│   │   │   └── [slug].astro          # Artículo ES con Article y pie de acciones
│   │   ├── en/
│   │   │   ├── index.astro           # Home EN (portada)
│   │   │   └── blog/
│   │   │       ├── index.astro       # Índice del blog EN
│   │   │       └── [slug].astro      # Artículo EN
│   │   ├── rss.xml.ts                # Feed RSS desde la colección
│   │   ├── sitemap.xml.ts            # Sitemap ES/EN desde la colección
│   │   ├── thanks.astro              # Confirmación de formulario
│   │   └── toolkit/
│   │       └── sql.astro             # SQL Validation Playground (5 ejemplos)
│   ├── styles/
│   │   └── global.css                # Sistema visual (tokens y reglas)
│   ├── types/
│   │   └── portfolio.ts              # PersonalInfo, Badge, Project, Certification
│   ├── utils/
│   │   └── cloudinary.ts             # Transformaciones f_auto,q_auto
│   ├── content.config.ts             # Esquema de la colección `blog`
│   └── env.d.ts                      # Referencias de tipos de Astro
├── tests/
│   ├── artifacts.test.mjs            # 8 pruebas Node de RSS, sitemap, rutas, metadatos, OG y wrapping
│   ├── local-references.test.mjs     # 6 pruebas Node del comprobador de referencias
│   ├── phase1.spec.ts                # Navegación, modal, contraste, viewports
│   ├── phase2.spec.ts                # Foco, no-JS, movimiento reducido
│   ├── phase3.spec.ts                # Hero, anclas absolutas, menú en rutas auxiliares
│   ├── blog.spec.ts                  # Blog, artículo, sitemap, RSS
│   └── i18n-og.spec.ts               # Idiomas, OG por artículo y copiado de código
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
| `public/og/`, `public/og-image*.png` | PNG OG generados en prebuild (por artículo y generales ES/EN) | No (`.gitignore`) | Sí, vía build |
| `src/assets/og/portrait.jpg` | Retrato cacheado para las tarjetas OG; permite builds offline | Sí | No |
| `scripts/` | Generador OG ejecutado antes de `astro build` | Sí | No |
| `src/components/` | Presentación por sección, sin lógica de negocio | Sí | Compilado |
| `src/content/blog/` | Artículos Markdown de la colección | Sí | Genera HTML |
| `src/data/` | Contenido estructurado y tipado | Sí | Compilado |
| `src/layouts/` | Shell HTML, SEO, seguridad y comportamiento global | Sí | Compilado |
| `src/pages/` | Routing por archivos y endpoints | Sí | Genera HTML/XML |
| `src/styles/` | Sistema visual único | Sí | CSS con hash |
| `src/types/` | Contratos TypeScript | Sí | No |
| `src/utils/` | Utilidades puras compartidas | Sí | Compilado |
| `tests/` | Suite E2E (47) y pruebas Node (6 + 8) | Sí | No |
| `tools/` | Scripts de verificación sin dependencias | Sí | No |
| `docs/` | Borradores locales | **No** (`.gitignore`) | No |
| `dist/` | Artefacto de build (`dist/client` es lo publicado) | No | Es lo que se publica |
| `.astro/` | Tipos generados | No | No |
| `.freebuff/`, `.wrangler/`, `test-results/` | Estado local, residuos de herramientas y pruebas | No (`.gitignore`) | No |

## Dependencias entre módulos

```mermaid
flowchart TD
    IDX["pages/index.astro"] --> LAY["layouts/Layout.astro"]
    ENIDX["pages/en/index.astro"] --> LAY
    THX["pages/thanks.astro"] --> LAY
    NF["pages/404.astro"] --> LAY
    SQL["pages/toolkit/sql.astro"] --> LAY
    SQL --> PER
    BIDX["pages/blog/index.astro"] --> LAY
    BSLUG["pages/blog/[slug].astro"] --> LAY
    ENBIDX["pages/en/blog/index.astro"] --> LAY
    ENBSLUG["pages/en/blog/[slug].astro"] --> LAY
    SITEMAP["pages/sitemap.xml.ts"] --> COL
    RSS["pages/rss.xml.ts"] --> COL
    OG["scripts/generate-og.mjs"] --> COL
    OG --> PER
    OG --> PORT["assets/og/portrait.jpg"]

    IDX --> HERO & IMP & SRV & CAS & ABT & EXP & PRJ & SKL & TKL & FAQ & CERT & CON
    BIDX --> COL
    BSLUG --> COL
    ENBIDX --> COL
    ENBSLUG --> COL
    BIDX --> CLD["utils/cloudinary.ts"]
    BSLUG --> CLD
    ENBSLUG --> CLD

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

    LAY --> CSS["styles/global.css"]
```

## Dependencias de build y runtime

| Tipo | Elemento | Notas |
|---|---|---|
| Runtime npm | `astro`, `@astrojs/rss` | Producción |
| Dev npm | `@astrojs/check`, `@astrojs/cloudflare`, `@playwright/test`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@types/node`, `gray-matter`, `postcss`, `sharp`, `tailwindcss`, `typescript` | Compilación, tipos, OG, CSS y pruebas |
| Runtime navegador | APIs nativas | `IntersectionObserver`, `requestAnimationFrame`, `navigator.clipboard`, `Blob`, `<dialog>`, `<details>` |
| Externas | Cloudinary, Google Fonts, FormSubmit, GitHub Pages, Pages CMS | Sin fallback local para imágenes de contenido; el retrato OG está cacheado en el repo |

## Componentes críticos

| Componente | Criticidad | Motivo |
|---|---|---|
| `src/layouts/Layout.astro` | Muy alta | SEO, CSP, RSS, navegación, footer y scripts globales en un solo archivo |
| `src/pages/index.astro` | Alta | Orden narrativo de las 12 secciones y metadatos de la home |
| `src/styles/global.css` | Alta | Todo el diseño de las secciones; un error afecta a todas las rutas |
| `src/data/personal.ts` | Alta | Contacto, redes, foto y CVs; alimenta también `security.txt` conceptualmente |
| `src/components/Contact.astro` | Alta | Único formulario y canal principal de conversión |
| `src/content.config.ts` + `.pages.yml` | Alta | Contrato del blog: un campo desalineado rompe la publicación |
| `src/pages/blog/[slug].astro` + `en/blog/[slug].astro` | Alta | Render de artículos, `Article`, portada y metadatos |
| `scripts/generate-og.mjs` | Media-alta | Genera 2 tarjetas generales ES/EN y una por artículo con retrato cacheado y wrapping dinámico antes del build |
| `src/components/Certifications.astro` + `CertModal.astro` | Media-alta | Acoplamiento por `CustomEvent("open-cert-modal")`; accesibilidad por teclado |
| `astro.config.mjs` | Media | `site`, `base`, hashes de assets y adapter estático |
| `public/_headers`, `public/site.webmanifest`, `public/robots.txt` | Media | Seguridad, manifest y rastreo; fáciles de desincronizar |
| `.github/workflows/deploy-pages.yml` | Alta | Único camino de publicación; sube `dist/client` |

## Archivos y referencias notables

| Referencia | Origen | Estado |
|---|---|---|
| `/og-image.png` | `index.astro`, `blog/index.astro`, `thanks.astro`, `404.astro`, `toolkit/sql.astro`, pruebas | Generado en prebuild en `public/og-image.png` (ignorado) |
| `/og-image-en.png` | `en/index.astro`, `en/blog/index.astro`, pruebas | Generado en prebuild en `public/og-image-en.png` (ignorado) |
| `/og/<slug>.png` | `scripts/generate-og.mjs`, páginas de blog ES/EN | Generado en `public/og/` (ignorado) |
| `/rss.xml` | autodiscovery en `Layout.astro` | Generado por `rss.xml.ts` |
| `/sitemap.xml` | `public/robots.txt` | Generado por `sitemap.xml.ts` |
| `public/og/`, `public/og-image*.png` | `scripts/generate-og.mjs` | Generados y copiados a la raíz de `dist/client/` |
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
- Un artículo nuevo se añade solo en `src/content/blog`; índice (ES/EN), sitemap, RSS y OG lo recogen en el build.
- `scripts/generate-og.mjs` se versiona y se ejecuta en `pnpm build` usando `src/assets/og/portrait.jpg`; `public/og/` y `public/og-image*.png` se ignoran.

## Riesgos conocidos

- `src/pages/toolkit/sql.astro` concentra datos, SEO, markup, comportamiento y estilos, y es el archivo con mayor coste de mantenimiento.
- `global.css` es un único punto de fallo visual para todo el sitio.
- `Layout.astro` mezcla SEO, seguridad, navegación y comportamiento; tocarlo tiene efecto transversal.
- Las tarjetas de artículo son compartidas entre la versión ES y EN (mismo slug); si se traducen títulos conviene generar tarjetas por idioma.

## Recomendaciones futuras

- Extraer los ejemplos SQL a `src/data/sql-examples.ts` para alinear la página con la separación datos/presentación.
- Dividir `global.css` por secciones solo si el tamaño sigue creciendo, manteniendo un único punto de entrada.
- Documentar el flujo de edición del blog con Pages CMS en un único lugar.
