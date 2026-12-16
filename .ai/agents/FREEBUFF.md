# FREEBUFF — Diferencias para Freebuff

> Protocolo común y límites: [`AGENTS.md`](./AGENTS.md). Reglas: `../PRINCIPLES.md` y `../STANDARDS.md`.

## Diferencias de esta herramienta

- **Terminal en Windows con bash.** Sintaxis POSIX (`ls`, `mv`, `rm`, `/dev/null`), rutas con `/`; nunca `cmd.exe` ni PowerShell.
- **Agrupa llamadas.** Lee varios archivos por lote y aplica todos los edits conocidos juntos; cada ronda consume contexto.
- **Conserva exit codes** con `pnpm ai:check; echo "AI_CHECK_EXIT=$?"`; no canalices perdiendo el estado.
- **No dejes servicios en segundo plano.** Usa `pnpm build`/`pnpm preview`; no es necesario `pnpm dev` para validar.
- **No ejecutes comandos destructivos** (`git push`, `reset`, `clean -fdx`, borrados fuera del proyecto) sin pedido explícito. Con pedido explícito de commit/push, hazlo solo tras `pnpm ai:check` en verde.
- **Mide antes de afirmar.** Sin cifras del build o de una medición, no declares mejoras de rendimiento.

## Parada específica

Detente si el pedido requiere instalar paquetes, modificar configuración del sistema o publicar cambios sin autorización explícita.

## Gate y validación

Ningún cambio se considera terminado ni se sube a GitHub sin ejecutar y pasar al 100% `pnpm ai:check` (exit `0`). Es obligatorio tras cualquier modificación y antes de reportar éxito, hacer commit o push.

```bash
pnpm ai:check; echo "AI_CHECK_EXIT=$?"
```
