# CODEX — Diferencias para Codex

> Protocolo común y límites: [`AGENTS.md`](./AGENTS.md). Reglas: `../PRINCIPLES.md` y `../STANDARDS.md`.

## Diferencias de esta herramienta

- **Trabaja por parches pequeños.** Reemplazos exactos, un propósito por cambio, sin reescrituras ni reformateos.
- **Nada interactivo.** No ejecutes comandos que esperen confirmación; usa flags explícitos.
- **No dejes procesos en segundo plano.** `pnpm dev` no es necesario para validar; usa `pnpm ai:check`.
- **Conserva exit codes** y no filtres la salida perdiendo el estado del comando.
- **No ejecutes `git commit`, `push`, `reset` ni `checkout` destructivo** sin autorización explícita. Con autorización, hazlo solo después de `pnpm ai:check` en verde.

## Parada específica

Si el parche requiere crear archivos nuevos no solicitados, tocar configuración de despliegue o resolver una contradicción documental, detente y reporta.

## Gate y validación

Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` (exit `0`). Es obligatorio tras cualquier modificación y antes de reportar éxito, hacer commit o push.

```bash
pnpm ai:check; echo "AI_CHECK_EXIT=$?"
```
