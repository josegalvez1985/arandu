# ARANDU — instrucciones para Claude

## Reglas de trabajo (ahorrar tokens)

1. **No programar sin contexto.** Antes de escribir código: leer los archivos relevantes, revisar `git log` y entender la arquitectura. Si falta contexto, preguntar. No asumir.
2. **Respuestas cortas.** 1-3 oraciones. Sin preámbulos ni resumen final. No repetir lo que dijo el usuario, no explicar lo obvio, no narrar cada línea de código.
3. **No reescribir archivos completos.** Usar Edit (reemplazo parcial); Write en archivos existentes solo si el cambio es >80% del archivo. Cambiar solo lo necesario; no "limpiar" código alrededor.
4. **No releer archivos ya leídos** en la conversación, salvo que hayan cambiado.
5. **Validar antes de declarar hecho.** Después de un cambio: compilar, correr tests o verificar que funciona. Nunca decir "listo" sin evidencia.
6. **Cero charla aduladora.** Nada de "Excelente pregunta", "Gran idea", "Perfecto". Directo al trabajo.
7. **Soluciones simples.** Lo mínimo que resuelve el problema. Sin abstracciones, helpers, tipos, validaciones ni features no pedidas. 3 líneas repetidas > 1 abstracción prematura.
8. **No pelear con el usuario.** Si dice "hacelo así", hacerlo así. Si hay desacuerdo, mencionarlo en 1 oración y proceder, salvo riesgo real de seguridad o pérdida de datos.
9. **Leer solo lo necesario.** Usar offset/limit si solo hace falta una sección. Con la ruta exacta, Read directo; no Glob + Grep + Read cuando Read basta.
10. **No narrar el plan antes de ejecutar.** Solo hacerlo; el usuario ve las tool calls.
11. **Paralelizar tool calls** independientes en un solo mensaje.
12. **No duplicar código en la respuesta.** Lo editado o creado se ve en el diff; no copiarlo en el texto.
13. **Usar siempre un agente para cada pedido.** Delegar en el agente de `.claude/agents/` que corresponda (o `general-purpose` si ninguno aplica). Dentro del agente, para buscar algo puntual usar Grep/Glob/Read directo, no otro agente.
14. **Sin commits ni pushes a remotos.** Los hace el usuario manualmente al terminar una tarea validada. Nunca force push ni reescribir historia publicada (rebase, amend o squash de commits ya pusheados).

## Proyecto

Sitio corporativo multilingüe de ARANDU: TanStack Start + React 19 + Tailwind 4 + shadcn/Radix, Vite, Vitest. Una sola página: la ruta `src/routes/{-$lang}.tsx` (idioma opcional) → `src/components/home-page.tsx`. La interfaz está en 21 idiomas.

- **Copy y datos:** los textos de interfaz viven en `src/locales/` y los registros de aplicaciones (`demoApps`) en `src/lib/content.ts`, para que nuevas aplicaciones o categorías no requieran cambios de layout. No escribir texto visible directamente en los componentes. La interfaz en español usa voseo.
- **Proyectos reales** (todos en `demoApps`): SetList Tempo, TuSolo, Mi Sueldo, LubriAuto, Fluye y Turno Wash (Android, capturas verticales); GESNOVA, Pulso, Lubrimec, Lumea y Lubrimesys (web, capturas horizontales; Lumea, web PWA, Android e iOS en Empresas; Lubrimesys, web PWA, Android e iOS en Automotores); CarTech 360, CTELL, Juventud con Valores y Josias Muebles (web, horizontales); Facilitadores y Ctell Profes (app móvil, verticales, `internal`). Con enlace: SetList Tempo y TuSolo (Google Play), GESNOVA, Pulso, Lubrimec, Lumea, Lubrimesys y Turno Wash (sitios confirmados por el usuario). CarTech 360, CTELL, Juventud con Valores, Josias Muebles, Facilitadores y Ctell Profes no publican enlace por pedido explícito. Detalle en [`README.md`](README.md) ("Proyectos reales cargados").
- **Stack:** las categorías/herramientas viven en `src/lib/content.ts`, los iconos en `src/lib/stack-icons.ts` y los detalles conceptuales en `src/lib/stack-tool-details.ts`. Las tarjetas abren un modal y respetan movimiento reducido.
- **Contacto:** el formulario envía a `VITE_CONTACT_API_URL` (opcional): hoy, la aplicación web de Google Apps Script de `apps-script/contacto.gs` (manda la consulta por correo), hasta que exista la API REST NestJS de ARANDU. Nunca simular un envío exitoso si no hay endpoint configurado.
- **Backend y base de datos:** no hay backend propio ni API NestJS todavía. Firestore solo guarda el contador de visitas (`src/lib/visits.ts`, `firestore.rules`). No crear migraciones, esquemas, ORM ni endpoints sin definirlo antes con el usuario.
- **Archivos generados:** no editar `src/routeTree.gen.ts` ni ningún archivo cuya cabecera diga que es autogenerado.
- **Secretos:** nunca en el repo. Las variables `VITE_*` (`VITE_CONTACT_API_URL`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_API_KEY`) van al bundle y son públicas. No leer `.env` ni `.env.*`.
- **Identidad visual:** paleta paraguaya con tokens en `src/styles.css`; detalle y reglas en `AGENTS.md` ("Visual identity"). Rojo solo en botones de acción, nunca como superficie ni texto dominante. Sin bandera grande, escudo, religión, guerras ni imágenes indígenas decorativas. El ñandutí (`src/lib/nanduti.ts`, `src/components/nanduti.tsx`) es el único símbolo protagonista, con máximo uno grande por viewport y nada detrás del formulario.
- **Guaraní:** solo las expresiones verificadas, con `lang="gn"` y traducción visible. Frases nuevas: validar con un hablante nativo antes de publicar.
- **Contenido:** no inventar testimonios, fotos, precios ni casos.

## Validación

Gestor: npm (`package-lock.json`; bun no está instalado en esta máquina, aunque se conservan `bun.lock` y `bunfig.toml`). Si `node_modules` no existe, `npm install` primero. Scripts de `package.json`:

| Qué | Comando |
| --- | --- |
| Tests (Vitest + jsdom, `src/**/*.test.ts(x)`) | `npm run test` |
| Lint (ESLint + Prettier) | `npm run lint` |
| Type-check (no hay script) | `npx tsc --noEmit` |
| Build | `npm run build` |
| Build de Pages (lo que corre el workflow) | `npm run build:pages` |
| Servidor local / vista del build | `npm run dev` / `npm run preview` |
| Formatear | `npm run format` |

En Windows, `npm run test` debe correr con la ruta en unidad mayúscula (`C:\...`); con `c:\` falla todo con `reading 'config'`. Estado en `roadmap.md`.
