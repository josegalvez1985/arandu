---
name: documentar-cambios
description: Dónde y cómo se documenta cada tipo de cambio en ARANDU (README.md, roadmap.md, AGENTS.md, CLAUDE.md, src/routes/README.md, comentarios en src/lib/content.ts). Usar al terminar un cambio, una convención nueva o una decisión, o al actualizar el roadmap.
---

# Documentar cambios

## Dónde va cada cosa

| Cambio | Dónde |
| --- | --- |
| Comando, requisito o forma de correr el proyecto | `README.md` |
| Avance de tareas del frontend | `roadmap.md` (checklist) |
| Regla de arquitectura del proyecto | `AGENTS.md` → "Architecture" y, si afecta cómo trabaja Claude, `CLAUDE.md` |
| Regla de trabajo o comando de validación | `CLAUDE.md` y la skill que corresponda |
| Convención de rutas | `src/routes/README.md` |
| Cómo agregar aplicaciones o categorías | Comentario en `src/lib/content.ts` (junto a `demoApps`) |
| Por qué un archivo es como es | Comentario corto al inicio del archivo o de la función |
| Archivo borrado o renombrado | Buscar links a él (`*.md`) y quitarlos |

No existen (no enlazarlos ni crearlos salvo pedido): guías de responsive, accesibilidad o
testing, manual de usuario, documentación de API o de base de datos.

## Estilo

- Español, conciso; voseo cuando se le habla al usuario final.
- Fechas absolutas (16/12/2026), nunca "ayer" o "la semana pasada".
- Explicar el **porqué**, no solo el qué.
- Documentar solo lo implementado y verificado; lo pendiente (API NestJS, base de datos,
  hosting, CI) se marca como pendiente.
- No inventar resultados de comandos. No crear archivos de resumen de cambios.
- No duplicar: si ya está en otro documento, enlazarlo.
