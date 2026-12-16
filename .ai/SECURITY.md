# SECURITY — Seguridad

## Objetivo

Documentar el modelo de seguridad real del sitio (cabeceras, CSP, supply chain, formulario, datos personales y generación OG) y sus límites, para que cualquier cambio conserve las protecciones existentes.

## Alcance

`src/layouts/Layout.astro`, `public/_headers`, `astro.config.mjs`, `pnpm-workspace.yaml`, `.github/workflows/deploy-pages.yml`, `public/security.txt`, `public/robots.txt`, `scripts/generate-og.mjs`, `src/assets/og/portrait.jpg` y `public/`. No incluye pentesting ni auditoría externa.

## Modelo de seguridad

| Capa | Implementación | Dónde |
|---|---|---|
| CSP en meta | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://res.cloudinary.com; connect-src 'self' https://formsubmit.co; base-uri 'self'; form-action 'self' https://formsubmit.co; object-src 'none'; frame-src 'none'; worker-src 'self'` | `Layout.astro` |
| Cabeceras HTTP | `_headers` con CSP (idéntica), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: credentialless`; sin CORP global y CORP `cross-origin` + `Access-Control-Allow-Origin: *` solo para `/og-image*.png` y `/og/*.png` | `public/_headers` |
| Cabeceras de desarrollo | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block` | `astro.config.mjs` (Vite) |
| CSRF | `security.checkOrigin: true` | `astro.config.mjs` |
| Supply chain | Overrides fijados (`sharp 0.35.6`, `css-what 8.1.0`, `lodash 4.17.23`, `minimatch 9.0.7`, `ajv 8.18.0`, `sucrase 3.35.1`, `fast-uri`, `source-map-js`, `enhanced-resolve 5.26.2`); `minimumReleaseAge` con exclusiones explícitas; `--frozen-lockfile` y `pnpm audit --audit-level=moderate` como primer paso de `pnpm ai:check` | `pnpm-workspace.yaml`, `package.json` |
| Gate de cambios | Ningún cambio se considera terminado ni se sube sin `pnpm ai:check` en verde (exit 0) | `AGENTS.md`, `.ai/agents/AGENTS.md`, workflow |
| Formulario | Envío a FormSubmit con redirección a `/thanks`; `required` en campos clave; honeypot `_honey` | `Contact.astro` |
| Datos personales | Email, CVs y fotografía publicados de forma intencional | `personal.ts`, `public/`, `src/assets/og/portrait.jpg` |
| Robots | Bloqueo de crawlers de IA; `Allow: /` explícito para `facebookexternalhit`, `Twitterbot`, `LinkedInBot`, `WhatsApp` y `Slackbot`; `/assets/cv/`, `/_headers` y `/security.txt` excluidos de rastreo | `robots.txt` |
| Divulgación | `security.txt` (raíz y `.well-known`), expira `2027-01-31`, contacto `contact@juansamayoa.dev` | `public/` |
| Tarjetas OG | PNG 1200×630 generados en postbuild en `dist/client` (2 generales ES/EN + 1 por artículo) y servidos desde el propio dominio; la generación local no abre orígenes nuevos en la CSP | `scripts/generate-og.mjs`, `src/assets/og/portrait.jpg` |

## CSP en detalle

- `script-src 'self' 'unsafe-inline'`: necesario para los scripts inline de JSON-LD, fuentes y comportamiento; **no** se usa `unsafe-eval`.
- `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`: el inline es necesario para estilos de Astro; los estilos externos solo de Google Fonts.
- `img-src 'self' data: blob: https://res.cloudinary.com`: permite imágenes locales, data URIs, blobs y Cloudinary; **no** se permite `https:` abierto.
- `connect-src 'self' https://formsubmit.co`: solo el endpoint del formulario.
- `object-src 'none'`, `frame-src 'none'`: sin plugins ni iframes.
- `worker-src 'self'`: se conserva como restricción; no hay service worker publicado.
- `base-uri 'self'`, `form-action 'self' https://formsubmit.co`.

La CSP se mantiene en dos lugares (`<meta>` y `_headers`) y ambos deben cambiar a la vez.

## COEP y Cloudinary

- `Cross-Origin-Embedder-Policy: credentialless` para compatibilidad con imágenes de Cloudinary sin cabeceras CORP.
- Sin `Cross-Origin-Resource-Policy: same-origin` global: bloqueaba embeds externos en hosts que aplican `_headers`. Las tarjetas OG declaran `Cross-Origin-Resource-Policy: cross-origin` y `Access-Control-Allow-Origin: *` por ruta.
- `Cross-Origin-Opener-Policy: same-origin`.

## Service worker y manifests

- `public/sw.js` se eliminó en la limpieza del 2026-12-15: estaba publicado pero ninguna página lo registraba y no aportaba caché offline.
- `public/manifest.json` se eliminó por ser duplicado byte a byte de `site.webmanifest`; el Layout solo enlaza `/site.webmanifest`.
- `site.webmanifest` declara `apple-touch-icon.png` con su tamaño real `180x180`.
- No hay caché offline ni capacidades PWA activas.

## Supply chain y CI

- `pnpm install --frozen-lockfile --prod=false --ignore-scripts` en CI.
- `pnpm-workspace.yaml` concentra `overrides` y `minimumReleaseAge` (el campo `pnpm` de `package.json` se ignora en pnpm 12).
- Workflow `deploy-pages.yml`:
  - Permisos mínimos: `contents: read` global; `pages: write` e `id-token: write` solo en el job `deploy`.
  - Acciones pinneadas por commit SHA exacto.
  - Caché de pnpm 12.18.0 + Astro.
  - `cancel-in-progress: false` en concurrencia para serializar despliegues.
  - Pasos: install → playwright install → `pnpm ai:check` (audit, `astro check`, `tsc --noEmit`, build + OG postbuild en `dist/client`, `check:links`, `test:links`, `test:artifacts`, `test:e2e`) → upload de `dist/client` a Pages → deploy.
- Dependabot está configurado en `.github/dependabot.yml`.

## Generación de tarjetas OG

- `pnpm build` ejecuta `astro build` y después `node scripts/generate-og.mjs` (postbuild).
- El script lee archivos locales (`src/content/blog`, `src/assets/og/portrait.jpg`, `public/`), `sharp` y escribe en `public/` y `dist/client/`. Si falta el retrato cacheado, descarga una vez la foto pública de Cloudinary y la guarda; con la caché presente el build es offline.
- No se amplía la CSP porque las tarjetas se sirven como PNG estáticos desde el mismo origen (`/og-image.png`, `/og-image-en.png`, `/og/<slug>.png`).
- El CTA se renderiza a 30 px, peso 700 y alto contraste para legibilidad OCR; la compresión PNG adaptativa mantiene cada tarjeta por debajo de 300 KB.
- Las URLs públicas de las tarjetas usan `?v=2` para invalidar cachés de scrapers; el archivo físico conserva su nombre.
- Las salidas `public/og-image.png`, `public/og-image-en.png`, `public/og/` y sus equivalentes en `dist/client/` se ignoran en git y se generan en cada build.

## Formulario de contacto

- Destino: FormSubmit.co → correo del autor; redirección a `/thanks`.
- Campos `required` en nombre, email y mensaje; `type="email"` para validación nativa.
- Honeypot `_honey` y `_captcha` en el formulario; el email de destino se gestiona fuera del repositorio.

## Datos personales

- Email (`contact@juansamayoa.dev`), CVs PDF y fotografía se publican de forma intencional.
- Aparecen en `personal.ts`, `security.txt`, Schema.org y CVs.
- Mantener coherencia entre `personal.ts` y `security.txt` al cambiar datos.
- El retrato usado para generar OG se guarda como asset del repositorio (`src/assets/og/portrait.jpg`) sin ampliar la exposición más allá de la foto ya pública.

## Riesgos conocidos

- **CSP con `'unsafe-inline'`** en scripts y estilos: necesaria para Astro y JSON-LD, pero reduce la protección frente a inyección si el contenido se vuelve dinámico.
- **Dependencia de Cloudinary** para las imágenes de contenido; un fallo deja el sitio sin esas imágenes.
- **FormSubmit** como único canal de contacto; si el proveedor cae, no hay alternativa.
- **Datos personales en repositorio público:** email, CVs y fotografía intencionales, pero deben tratarse con cuidado.
- **GitHub Pages ignora `_headers`:** las cabeceras solo aplican en hosts compatibles.
- **Auditoría de dependencias sin ejecución confirmada en el proveedor:** el gate se ejecutó localmente; la primera ejecución real del workflow tras el cambio queda por confirmar.

## Recomendaciones futuras

- Confirmar la primera ejecución verde del workflow en GitHub Actions.
- Añadir CAPTCHA si aparece spam en el formulario.
- Evaluar una alternativa de contacto de respaldo visible ante fallo de FormSubmit.
- Revisar la CSP si se añade analítica o un nuevo origen externo.
- Renovar `security.txt` antes de `2027-01-31`.

## Reglas

- Cualquier origen externo nuevo debe declararse en la CSP del Layout **y** en `_headers`.
- No usar `'unsafe-eval'`, `default-src *` ni ampliar `img-src` a `https:`.
- No eliminar `object-src 'none'` ni `frame-src 'none'`.
- Mantener `security.checkOrigin: true`.
- No exponer secretos en el repositorio (no hay `.env` versionado).
- Ejecutar `pnpm ai:check` tras cualquier cambio y no hacer commit/push con fallos.
- No reintroducir un service worker sin estrategia de actualización, registro explícito y pruebas de caché.

## Ejemplos reales

- CSP idéntica en `Layout.astro` (meta) y `public/_headers`.
- `pnpm-workspace.yaml` concentra overrides y `minimumReleaseAge`; el campo `pnpm` de `package.json` se ignora en pnpm 12.
- Workflow pinnea acciones por SHA, usa permisos mínimos y sube `dist/client`.
- `security.txt` duplicado en raíz y `.well-known`, con expiración `2027-01-31`.
- Retrato OG cacheado en `src/assets/og/portrait.jpg`; las tarjetas son PNG estáticos del propio dominio y no requieren ampliar `img-src`.
