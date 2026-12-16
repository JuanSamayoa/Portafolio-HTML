# PROJECT_CONTEXT — Contexto del proyecto

## Objetivo

Dar a cualquier agente el contexto mínimo y veraz para entender qué se está manteniendo, en qué estado está y qué información falta, sin necesidad de leer todo el código.

## Alcance

Contexto de negocio, autor, estado de versión, contenidos, dependencias externas y límites del conocimiento disponible. La implementación se detalla en `ARCHITECTURE.md`.

## Contexto general

| Dato | Valor | Fuente |
|---|---|---|
| Nombre del paquete | `portafolio-dev` | `package.json` |
| Versión | `2.2.1` | `package.json` |
| Autor representado | Juan Samayoa (Juan Enrique Samayoa) | `src/data/personal.ts`, `Hero.astro`, `Layout.astro` |
| Rol profesional | QA Automation Engineer | `personal.ts`, `Hero.astro`, `index.astro` |
| Ubicación | Ciudad de Guatemala, Guatemala (GMT-6) | `personal.ts`, `Hero.astro`, `Contact.astro` |
| Email de contacto | `contact@juansamayoa.dev` | `personal.ts`, `public/security.txt` |
| Sitio en producción | https://juan-samayoa.is-a.dev | `astro.config.mjs`, `public/CNAME`, README |
| Tipo de sitio | Portafolio estático + blog + rutas auxiliares + 2 endpoints + OG | `src/pages/*` |
| Idioma | Español por defecto en el HTML estático; cambio instantáneo ES ↔ EN en cliente sobre `/` con `src/data/i18n.ts`, `localStorage` o `navigator.language` | `Layout.astro`, `data/i18n.ts` |
| Repositorio | Git, rama `main` | `git ls-files` |
| Gestor de paquetes | pnpm 12.18.0 (`packageManager`), Node 22 en CI | `package.json`, workflow |

## Estado actual verificable

- `pnpm check`: 0 errores, 0 warnings, 0 hints.
- `pnpm build`: 7 páginas HTML, `sitemap.xml` con 4 URLs, `rss.xml` con 2 items y tarjetas OG 1200×630 escritas directamente en `dist/client/` (`og-image.png`, `og-image-en.png` y `og/<slug>.png`).
- `pnpm check:links`: 116 referencias locales en 7 HTML de `dist/client` sin roturas (última ejecución).
- `pnpm test:links`: 6/6 pruebas Node.
- `pnpm test:artifacts`: 8/8 pruebas Node de XML, rutas, metadatos, descripciones ≤120 caracteres, dimensiones OG 1200×630 en `dist/client/`, referencias exactas de `og:image`/`twitter:image`, ausencia de `/en/` y `hreflang`, y wrapping de títulos largos.
- `pnpm test:e2e`: 48/48 pruebas de Playwright (Chrome local o Chromium en CI), incluido el cambio instantáneo ES ↔ EN en `/` con persistencia en `localStorage`, CV, `lang`, meta descripciones, primera visita con `navigator.language`, ausencia de `/en/`, `og-image.png` 200 `image/png` y 7 tarjetas de proyectos con Lumen y MoneyTrack, sus demos y repositorios y placeholders SVG válidos.
- `pnpm audit --audit-level=moderate`: 0 vulnerabilidades conocidas.
- `pnpm ai:check`: ejecuta todas las barreras anteriores en secuencia; es gate obligatorio para cualquier cambio, commit o push.
- Sin analítica ni cookies de seguimiento.
- El blog tiene 2 artículos publicados (`2026-11-12-mi-primer-blog` y `arquitectura-portafolio-astro`) y admite borradores (`draft: true`).
- Service worker y manifest duplicado eliminados: solo queda `public/site.webmanifest` (icono 180×180). No hay caché offline.
- Lumen y MoneyTrack usan placeholders SVG locales 800×450 en `public/assets/projects/` (`lumen-placeholder.svg` y `moneytrack-placeholder.svg`) hasta subir capturas reales; ambos reflejan la interfaz real y `optimizedCloudinary` deja intactas las rutas locales y solo transforma URLs de `res.cloudinary.com`. Lumen enlaza demo `https://lumen-tawny-theta.vercel.app/` y repo `https://github.com/JuanSamayoa/Lumen`; MoneyTrack enlaza demo `https://juansamayoa.github.io/MoneyTrack/` y repo `https://github.com/JuanSamayoa/MoneyTrack`. Ambos tienen descripciones y tags finales en `src/data/projects.ts` e `src/data/i18n.ts`.
- Las tarjetas OG usan URLs públicas versionadas `?v=2` (`src/utils/og.ts`) para invalidar cachés de scrapers; el CTA mide 30 px con peso 700, cada PNG pesa menos de 300 KB y `public/_headers` declara CORP `cross-origin` + `Access-Control-Allow-Origin: *` solo para `/og-image*.png` y `/og/*.png`. `public/robots.txt` permite explícitamente a `facebookexternalhit`, `Twitterbot`, `LinkedInBot`, `WhatsApp` y `Slackbot`.
- `scripts/generate-og.mjs` está versionado y se ejecuta después de `astro build`; genera las tarjetas generales ES/EN y una por artículo con el retrato cacheado en `src/assets/og/portrait.jpg`, escribiéndolas directamente en `dist/client/` (y en `public/`). `public/og/`, `public/og-image*.png`, `dist/client/og/` y `dist/client/og-image*.png` son salidas generadas ignoradas. El retrato se descarga solo si falta la caché, permitiendo builds offline.
- `.wrangler/`, `.freebuff/`, `test-results/`, `dist/` y `.astro/` están ignorados en `.gitignore`.

## Contenido publicado (conteo real)

| Contenido | Cantidad | Fuente |
|---|---|---|
| Secciones en la home | 12 | `src/pages/index.astro` |
| Enlaces del nav | 8 anclas + blog + CTA de contacto | `Layout.astro` |
| Tarjetas de impacto | 4 | `Impact.astro` |
| Servicios | 4 | `Services.astro` |
| Casos de éxito | 2 | `Cases.astro` |
| Roles de experiencia | 5 | `Experience.astro` |
| Proyectos | 7 (incluye Lumen y MoneyTrack con placeholders SVG locales) | `src/data/projects.ts` |
| Categorías de stack | 4 | `Skills.astro` |
| Recursos del toolkit | 4 | `Toolkit.astro` |
| Preguntas FAQ | 7 | `Faq.astro` |
| Certificaciones | 22 (9 destacadas + 13 adicionales) | `src/data/certifications.ts` |
| Ejemplos SQL | 5 | `src/pages/toolkit/sql.astro` |
| Artículos del blog | 2 publicados | `src/content/blog/*.md` |

## Dependencias externas en runtime

| Servicio | Función | Riesgo asociado |
|---|---|---|
| Cloudinary (`res.cloudinary.com/df3b2ec0h`) | Imágenes de perfil, proyectos, certificaciones y portadas, con `f_auto,q_auto`; el retrato OG se cachea localmente | Tercero único para el contenido visual en runtime; sin fallback local para imágenes de contenido |
| FormSubmit.co | Entrega del formulario por email | Endpoint público; destino gestionado fuera del repo |
| Google Fonts | DM Mono, Syne, Inter | Dependencia de terceros; la carga no bloquea el render |
| GitHub Pages | Hosting + CDN | Ignora `_headers`; límites de GitHub Pages |
| GitHub Actions | Build, verificación y despliegue | `main` publica en cada push |
| Pages CMS | Edición del blog (commits al repositorio) | Fuera del build; depende del panel y de permisos |

## Restricciones del entorno

- Node.js 22 en CI; pnpm 12.18.0 fijado en `packageManager` y en el workflow.
- `pnpm-workspace.yaml` concentra los `overrides` de seguridad y la política `minimumReleaseAge` (con exclusiones explícitas). El campo `pnpm` de `package.json` se ignora en pnpm 12.
- CI instala con `--frozen-lockfile --prod=false --ignore-scripts`; cualquier cambio de dependencias exige actualizar `pnpm-lock.yaml`.
- `scripts/` sí se versiona: contiene `generate-og.mjs`, necesario para el build. `docs/` está ignorado.
- Build estático sin acceso a secretos; no hay `.env` versionado.
- Playwright usa Chrome del sistema en local (`channel: "chrome"`) y Chromium administrado en CI, con `locale: "es-GT"` por defecto para validar el HTML estático en español y contextos `en-US` explícitos para la primera visita en inglés; el preview corre en el puerto 5173 (configurable con `PW_PORT`) y sirve `dist/client`.

## Información desconocida

Marcada explícitamente para que ningún agente la rellene por inferencia:

- `PENDIENTE DE DEFINICIÓN:` objetivo comercial prioritario (empleo tiempo completo, consultoría, freelance) más allá del copy.
- `PENDIENTE DE DEFINICIÓN:` métricas de tráfico, conversión o rendimiento real (no hay analítica ni medición almacenada).
- `PENDIENTE DE DEFINICIÓN:` si Tailwind se instaló para usarlo en el futuro o quedó como residuo de una iteración anterior.
- `PENDIENTE DE DEFINICIÓN:` propiedad, licencia y fecha de las imágenes de Cloudinary.
- `PENDIENTE DE DEFINICIÓN:` contenido y vigencia de los CVs PDF.
- `PENDIENTE DE DEFINICIÓN:` cadencia editorial del blog y criterio para publicar artículos.
- `PENDIENTE DE DEFINICIÓN:` si existe un proceso de revisión de contenido o cadencia de actualización.
- `PENDIENTE DE DEFINICIÓN:` si el buzón de FormSubmit sigue activo y a qué dirección entrega.
- `PENDIENTE DE DEFINICIÓN:` si la primera ejecución del workflow con el gate actual se ha completado con éxito en GitHub Actions.

## Reglas

- No completes ningún `PENDIENTE DE DEFINICIÓN:` por inferencia; pregunta o déjalo marcado.
- Actualiza este documento cuando cambien versión, contacto, dominio, rutas, conteos de contenido o dependencias externas.
- Distingue siempre hechos verificados de propuestas; no mezcles ambas categorías.
- No publiques datos personales nuevos sin autorización del autor.

## Ejemplos reales

- El email aparece en dos fuentes que deben mantenerse coherentes: `src/data/personal.ts` y `public/security.txt` (`contact@juansamayoa.dev`).
- La versión `2.2.1` vive solo en `package.json`; no se muestra en la UI ni en un footer.
- El blog añade una tercera fuente de contenido al repositorio: además de `src/data`, los artículos viven en `src/content/blog` y se validan con el esquema de `src/content.config.ts`.
- `scripts/generate-og.mjs` lee `src/content/blog`, excluye borradores y escribe `dist/client/og/<slug>.png` y `public/og/<slug>.png` después de compilar.

## Riesgos conocidos

- **Documentación y código evolucionan por separado:** este conjunto documental debe revisarse cuando cambian rutas o conteos.
- **Dependencia de terceros para la primera impresión:** si Cloudinary falla, el sitio queda sin imágenes de proyectos, certificaciones y perfil.
- **Datos personales en repositorio público:** email, CVs y fotografía son intencionales, pero deben tratarse con cuidado.
- **Sin medición:** cualquier afirmación de mejora de rendimiento o SEO queda sin respaldo verificable.
- **Blog dependiente de un panel externo:** Pages CMS opera sobre el repositorio; un cambio en su configuración puede impedir publicar sin tocar Astro.

## Recomendaciones futuras

- Registrar en `DECISIONS.md` las respuestas a los puntos marcados como PENDIENTE DE DEFINICIÓN a medida que el autor las defina.
- Definir una cadencia editorial y un criterio de borrador/publicado para el blog.
- Definir un canal de contacto de respaldo visible ante fallo de FormSubmit.
- Documentar el proceso de actualización de CVs, certificaciones y artículos.
