# IDENTITY — Identidad técnica del proyecto

## Objetivo

Definir qué es este repositorio a nivel técnico y establecer **cómo debe razonar cualquier agente de IA** que trabaje en él, para que sus decisiones sean coherentes con la naturaleza real del proyecto y no con supuestos genéricos de "sitio web moderno".

## Alcance

Aplica a todo el repositorio y a cualquier agente (Claude Code, Codex, OpenCode, Freebuff, Antigravity CLI o futuros). Es el primer documento que debe leerse, antes de `MISSION.md` y `ARCHITECTURE.md`.

## Identidad

**Este proyecto es un portafolio profesional estático con blog editorial y cambio instantáneo de idioma ES/EN en cliente, publicado en GitHub Pages.** No es una aplicación web, no es un producto SaaS, no tiene backend ni usuarios autenticados.

| Rasgo | Evidencia en el código |
|---|---|
| **Estático por defecto** | `output: "static"` + adaptador `@astrojs/cloudflare` en modo estático; `pnpm build` genera 7 páginas HTML y 2 endpoints (`/sitemap.xml`, `/rss.xml`) en `dist/client`, y escribe las tarjetas OG directamente en `dist/client`; no hay middleware ni SSR en runtime |
| **Dependencia mínima** | `dependencies`: `astro` y `@astrojs/rss`; el resto es tooling de desarrollo (`package.json`) |
| **Contenido dirigido por datos** | `src/data/personal.ts`, `projects.ts`, `certifications.ts` tipados por `src/types/portfolio.ts` |
| **Blog como colección** | `src/content.config.ts` define la colección `blog` (loader `glob`, esquema zod); 2 artículos publicados en `src/content/blog/`; edición vía `.pages.yml` (Pages CMS) |
| **Tarjetas OG generadas** | `scripts/generate-og.mjs` (versionado) ejecuta después de `astro build` y escribe `dist/client/og-image.png` (ES), `dist/client/og-image-en.png` (EN) y `dist/client/og/<slug>.png` (por artículo), además de una copia en `public/`; PNG 1200×630 con retrato cacheado en `src/assets/og/portrait.jpg`, CTA, eslogan y wrapping dinámico de títulos; las salidas OG están ignoradas en git |
| **Sin framework de cliente** | Interactividad con DOM nativo en `Layout.astro`, `Certifications.astro`, `CertModal.astro`, artículos y `toolkit/sql.astro`; el build emite módulos JS propios pequeños |
| **CSS centralizado** | `src/styles/global.css` con tokens y reglas de las secciones; páginas de blog, SQL, 404 y thanks añaden bloques encapsulados |
| **Imágenes optimizadas en entrega** | `src/utils/cloudinary.ts` inserta `f_auto,q_auto` (y `c_limit,w_*` en portadas) en las URLs de Cloudinary |
| **Seguridad por defecto** | CSP en meta + `public/_headers`, `security.checkOrigin: true`, `robots.txt` con bloqueo de crawlers de IA; sin service worker ni caché offline |
| **SEO explícito y automatizado** | Metadatos por página en el Layout; canónicas absolutas únicas sobre `/`; sin subrutas `/en/` ni `hreflang`; descripciones ≤120 caracteres; sitemap y RSS generados desde la colección; autodiscovery del feed |
| **Calidad automatizada y gate** | `pnpm ai:check` (audit, `astro check`, `tsc`, build + OG postbuild en `dist/client`, referencias, 8 pruebas de artefactos, 6 de referencias y 48 E2E) es obligatorio tras cualquier cambio; bloquea CI y despliegue |
| **Idiomas** | Español por defecto en el HTML estático; cambio instantáneo ES ↔ EN en cliente sobre `/` con `localStorage` o `navigator.language` y diccionario tipado en `src/data/i18n.ts` |
| **Marca personal** | Todo el contenido describe a Juan Samayoa (QA Automation Engineer, Guatemala); no hay contenido genérico de plantilla |
| **Estructura limpia** | Sin `sw.js`, `manifest.json` duplicado ni scripts de despliegue manual; `scripts/generate-og.mjs` es el único script versionado; `.wrangler/`, `.freebuff/`, `dist/`, `.astro/`, `public/og/` y `public/og-image*.png` ignorados |

### Identidad en una frase

> Un sitio de marca personal con blog técnico que debe ser **rápido, seguro, indexable, accesible y trivial de mantener**, donde el contenido es el activo principal y el código existe solo para presentarlo.

## Cómo deben razonar los agentes

### Regla de Oro

**Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` (exit code `0`).** Si falla, se corrige y se repite antes de reportar éxito, hacer commit o hacer push. Tras cada bloque validado en verde, cuando el pedido incluya publicar, se hace commit convencional y push antes de la siguiente tarea.

### Jerarquía de prioridades

Cuando dos objetivos entren en conflicto, decide en este orden:

1. **Veracidad del contenido.** Nunca inventes logros, métricas, fechas, clientes, certificaciones ni enlaces. Si falta un dato, detente y pregunta; no lo rellenes.
2. **Integridad del build y de la suite.** `pnpm ai:check` debe pasar con exit 0. Un cambio que rompe la publicación no es una mejora.
3. **Seguridad, SEO y accesibilidad.** No introduzcas orígenes externos sin CSP, no rompas canónicas ni anclas, no elimines `alt`, `aria-label` ni foco visible.
4. **Mantenibilidad.** Prefiere editar lo existente, respetar la separación datos/presentación y mantener diffs pequeños.
5. **Estética y novedad.** Última prioridad. No rediseñes ni refactorices lo que no se pidió.

### Reglas de razonamiento

- **Razona desde el código, no desde la memoria.** Antes de afirmar cómo funciona algo, búscalo en el repositorio. Si no está, no existe.
- **Marca lo desconocido.** Usa `PENDIENTE DE DEFINICIÓN:` cuando falte evidencia (por ejemplo: intención comercial, métricas de tráfico, propiedad de imágenes, motivo de un archivo redundante). No conviertas una suposición en documentación.
- **Distingue estado de intención.** "El service worker se eliminó" es un hecho; "el autor planea activar la PWA" sería una invención. Documenta el hecho.
- **Separa lo observado de lo recomendado.** Todo lo que no está implementado va en `ROADMAP.md`, nunca descrito como funcionalidad existente.
- **Piensa en el autor, no en el usuario anónimo.** Este sitio representa a una persona real; un dato incorrecto tiene coste reputacional.
- **No optimices por líneas de código.** Optimiza por claridad, coherencia visual y bajo riesgo de regresión.
- **Un cambio, un propósito.** Si detectas un problema colateral, documéntalo; no lo arregles silenciosamente en el mismo diff.

### Cómo debe sonar una decisión

Toda propuesta debe poder expresarse así:

> **Contexto:** (qué existe hoy, con evidencia) → **Decisión:** (qué se hará) → **Consecuencia:** (qué mejora y qué se sacrifica) → **Verificación:** (comando o inspección que lo demuestra).

Si no puedes completar las cuatro partes, aún no tienes una decisión: tienes una idea.

## Ejemplos reales de aplicación

1. **Ante "mejora el rendimiento":** el proyecto no tiene JS de framework, pero carga 3 familias tipográficas desde Google Fonts y todas las imágenes de contenido desde Cloudinary (ya con `f_auto,q_auto`). La respuesta correcta empieza midiendo el build actual y proponiendo cambios en `Layout.astro`, `src/utils/cloudinary.ts` y `src/styles/global.css`, no añadiendo un bundler.
2. **Ante "añade una segunda entrada al blog":** basta con crear un `.md` en `src/content/blog/` con el esquema de `src/content.config.ts`; sitemap, RSS, índice y tarjeta OG se actualizan solos en el build. Si el artículo es borrador, `draft: true` lo excluye del índice, sitemap, RSS y generación OG.
3. **Ante "añade un buscador al blog":** implicaría un índice de búsqueda y lógica de cliente; no existe hoy y contradice la restricción de dependencia mínima. Debe responderse con una pregunta de alcance, no con una implementación.

## Reglas

- Lee `.ai/` antes de actuar; no sustituyas esta documentación por memoria del framework.
- No inventes datos, métricas ni funcionalidades; marca `PENDIENTE DE DEFINICIÓN:` cuando falte evidencia.
- No añadas dependencias, backend ni tooling sin aprobación explícita.
- Mantén el cambio dentro del alcance pedido y reporta los hallazgos colaterales sin corregirlos.
- Ejecuta y pasa `pnpm ai:check` tras cualquier modificación; sin exit 0 no hay éxito, commit ni push.
- Responde en español y conserva el tono del contenido existente.

## Riesgos conocidos

- **Deriva documental:** existen `AGENTS.md`, `CLAUDE.md` y `CODEX.md` en la raíz que solo enrutan a `.ai/`. Si se editan por separado, la fuente de verdad se duplica. Mitigación: la raíz debe seguir siendo un puntero y todos repiten la Regla de Oro.
- **Sobre-ingeniería:** la pila es simple; un agente puede sentirse tentado a introducir frameworks, estado global o tooling innecesario. Es el riesgo principal de este repositorio.
- **Contenido no verificable por código:** las métricas del hero ("3+ años", "47+ tests") y de impacto ("30%", "25%") son texto estático; el código no puede validar su exactitud.
- **Identidad personal expuesta:** email, foto, CVs y redes son datos reales; cualquier cambio debe tratarse como publicación en producción.
- **Dos fuentes de contenido:** los datos tipados (`src/data`) y la colección Markdown (`src/content/blog`) siguen ciclos de edición distintos; un agente debe saber cuál corresponde antes de tocar contenido.

## Recomendaciones futuras

- Mantener `.ai/` como único origen de documentación y reducir los archivos de raíz a punteros.
- Añadir una medición objetiva (Lighthouse/WebPageTest) al repositorio para poder afirmar mejoras de rendimiento con datos.
- Definir explícitamente en `PROJECT_CONTEXT.md` las metas comerciales del sitio cuando el autor las concrete (hoy `PENDIENTE DE DEFINICIÓN`).
