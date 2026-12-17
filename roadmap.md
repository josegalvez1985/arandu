# ARANDU frontend

Estado al 17/12/2026. Cambios sin commit.

## Hecho

- [x] Revisar el brief y definir la arquitectura de contenido.
- [x] Construir el sistema visual y todas las secciones corporativas responsive.
- [x] Incorporar español/inglés, filtros del catálogo y validación del formulario.
- [x] Rediseño con identidad paraguaya: paleta con tokens, ñandutí como símbolo principal, header/hero/footer en azul noche (ver [`AGENTS.md`](AGENTS.md), "Visual identity").
- [x] Sistema ñandutí reutilizable: `src/lib/nanduti.ts` y `src/components/nanduti.tsx`.
- [x] CTA de WhatsApp condicionado a `whatsappNumber` (sin número, no se muestra).

## Pendiente de producto

- [ ] Cargar el número real de WhatsApp en `whatsappNumber` (`src/lib/content.ts`).
- [ ] Validar el guaraní con un hablante nativo antes de publicarlo. Hoy: Tereguahẽ porã, Aguyje, Jajotopata, Arandu, Ñandutí.
- [ ] Reemplazar las aplicaciones demo por las reales. No agregar testimonios, fotos, precios ni casos sin datos verificados.

## Pendiente de verificación

- [ ] Prueba manual en 360/768/1920 px, español/inglés, teclado y `prefers-reduced-motion`.
- [ ] `npm run test` falla en las 2 suites (`src/test/`) con `TypeError: Cannot read properties of undefined (reading 'config')`. Es anterior al rediseño; posible incompatibilidad de `@vitejs/plugin-react` 5.2 con vite 8 / vitest 4.
- [ ] `npm run lint` reporta miles de errores de Prettier "Delete ␍" por finales de línea CRLF (`core.autocrlf=true` en esta máquina).
- [ ] `package-lock.json` existe (lo generó `npm install`) pero no está en git.
- [ ] `app-catalog.tsx` usa `text-primary` (rojo) en el hover de un enlace; la regla dice que el rojo es solo para botones de acción.

## Fuera del alcance actual

- [ ] API REST NestJS de ARANDU (no existe).
- [ ] Base de datos (no existe).
- [ ] Hosting y CI (no definidos).
