# CLAUDE — Diferencias para Claude Code

> Protocolo común y límites: [`AGENTS.md`](./AGENTS.md). Reglas: `../PRINCIPLES.md` y `../STANDARDS.md`.

## Diferencias de esta herramienta

- **Planifica antes de editar** si el cambio cruza más de un archivo o toca `Layout.astro`, `global.css` o `astro.config.mjs`. Para un fix puntual, actúa directo.
- **Edita con reemplazos exactos.** No reescribas archivos completos ni reordenes CSS; `global.css` tiene 2,278 líneas y el diff debe ser revisable.
- **No uses memoria del framework como evidencia.** Comprueba versiones y comportamiento en `package.json` y en el build.
- **Contexto limitado:** la documentación de `.ai/` es la memoria del proyecto. Si una decisión no está en `DECISIONS.md`, trátala como no tomada.
- **No asumas capacidades de subagentes, hooks o integraciones** que el repositorio no configura.

## Parada específica

Detente antes de aplicar un plan que requiera dependencias nuevas, cambios de arquitectura o modificar más de 4 archivos no relacionados. Presenta el plan y espera confirmación.

## Gate y validación

Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` (exit `0`). Es obligatorio tras cualquier modificación y antes de reportar éxito, hacer commit o push.

```bash
pnpm ai:check; echo "AI_CHECK_EXIT=$?"
```

Reporta siempre el exit code real cuando se ejecute.
