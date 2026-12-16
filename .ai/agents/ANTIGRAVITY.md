# ANTIGRAVITY — Diferencias para Antigravity CLI

> Protocolo común y límites: [`AGENTS.md`](./AGENTS.md). Reglas: `../PRINCIPLES.md` y `../STANDARDS.md`.

## Diferencias de esta herramienta

- **Planifica antes de ejecutar.** Presenta objetivo, archivos, riesgo y verificación cuando el cambio cruce archivos o toque configuración.
- **Ejecuta con alcance cerrado.** No añadas pasos no pedidos; declara la suposición cuando el pedido sea ambiguo.
- **Sin comandos interactivos ni procesos persistentes.**
- **No uses `sudo`, instalaciones globales ni cambios fuera del proyecto.**
- **Verifica con exit codes** y no atribuyas resultados que no ejecutaste.

## Parada específica

Detente ante decisiones de producto (nueva dependencia, backend, rediseño), contenido que solo el autor puede aportar, o contradicciones entre `.ai/` y el código.

## Gate y validación

Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` (exit `0`). Es obligatorio tras cualquier modificación y antes de reportar éxito, hacer commit o push.

```bash
pnpm ai:check; echo "AI_CHECK_EXIT=$?"
```
