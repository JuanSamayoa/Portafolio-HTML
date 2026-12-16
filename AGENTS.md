# AGENTS.md — Punto de entrada

> **Documentación canónica: [`.ai/`](./.ai/).** Este archivo no define reglas propias; solo indica qué leer según la tarea. Si algo aquí contradice a `.ai/`, prevalece `.ai/`.

## Regla de Oro para agentes IA

**Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` (exit code `0`).** Después de cualquier modificación, ejecuta `pnpm ai:check`; si falla, corrige y repite. No reportes éxito, no hagas commit y no hagas push con la barrera en rojo. Tras cada bloque validado en verde, cuando el pedido incluya publicación, haz `git commit` con mensaje convencional claro y `git push` antes de iniciar la siguiente tarea.

## Qué es este repositorio

Portafolio profesional **estático** de Juan Samayoa (QA Automation Engineer, Guatemala). Astro 7 + TypeScript strict, sin backend ni base de datos. Únicas dependencias de runtime: `astro` y `@astrojs/rss`. Producción: https://juan-samayoa.is-a.dev, publicada desde `main` por GitHub Pages (workflow `deploy-pages.yml`, artefacto `dist/client`, `CNAME` y `.nojekyll`).

## Lectura por tarea

| Tarea | Documentos |
|---|---|
| Cualquier cambio | [`IDENTITY.md`](./.ai/IDENTITY.md) → [`PRINCIPLES.md`](./.ai/PRINCIPLES.md) → [`agents/AGENTS.md`](./.ai/agents/AGENTS.md) |
| Componentes, datos, scripts | [`ARCHITECTURE.md`](./.ai/ARCHITECTURE.md) → [`FRONTEND.md`](./.ai/FRONTEND.md) → [`PROJECT_MAP.md`](./.ai/PROJECT_MAP.md) |
| Estilos, copy, jerarquía | [`UX_UI.md`](./.ai/UX_UI.md) → [`STANDARDS.md`](./.ai/STANDARDS.md) |
| Accesibilidad | [`ACCESSIBILITY.md`](./.ai/ACCESSIBILITY.md) |
| Metadatos, indexación | [`SEO.md`](./.ai/SEO.md) |
| CSP, cabeceras, formulario | [`SECURITY.md`](./.ai/SECURITY.md) |
| Peso, fuentes, imágenes | [`PERFORMANCE.md`](./.ai/PERFORMANCE.md) |
| Entender una decisión | [`DECISIONS.md`](./.ai/DECISIONS.md) |
| Elegir qué mejorar | [`ROADMAP.md`](./.ai/ROADMAP.md) |
| Especificar o revisar | [`TASK_TEMPLATE.md`](./.ai/TASK_TEMPLATE.md) · [`REVIEW_TEMPLATE.md`](./.ai/REVIEW_TEMPLATE.md) |

Guías por herramienta: [`agents/CLAUDE.md`](./.ai/agents/CLAUDE.md), [`agents/CODEX.md`](./.ai/agents/CODEX.md), [`agents/FREEBUFF.md`](./.ai/agents/FREEBUFF.md), [`agents/OPENCODE.md`](./.ai/agents/OPENCODE.md), [`agents/ANTIGRAVITY.md`](./.ai/agents/ANTIGRAVITY.md). Todas remiten al protocolo común.

## Comandos, límites y parada

Lista canónica de comandos, archivos que no se modifican, validaciones obligatorias, criterios de parada y formato de reporte: [`agents/AGENTS.md`](./.ai/agents/AGENTS.md).

La suite tiene 47 pruebas E2E (Playwright), 6 pruebas Node de referencias y 8 de artefactos `dist/` (XML, rutas, metadatos, descripciones ≤120 caracteres, imágenes OG 1200×630 en `dist/client` y wrapping de títulos); `pnpm ai:check` agrupa auditoría, `astro check`, `tsc --noEmit`, build + generación OG postbuild, referencias locales, artefactos y E2E. Es la única barrera de aceptación y es bloqueante en CI. El i18n ES ↔ EN es instantáneo en cliente sobre `/` (sin rutas `/en/`), con diccionario tipado en `src/data/i18n.ts`.

**Mensajes de commit:** prohibido incluir firmas, pies de página o trailers de coautoría de herramientas IA (como "Generated with..." o "Co-Authored-By: ..."). Ver [`.ai/agents/AGENTS.md`](./.ai/agents/AGENTS.md#mensajes-de-commit).
