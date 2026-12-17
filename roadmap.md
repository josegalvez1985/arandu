# ARANDU frontend

Estado al 17/12/2026. Cambios sin commit.

## Hecho

- [x] Revisar el brief y definir la arquitectura de contenido.
- [x] Construir el sistema visual y todas las secciones corporativas responsive.
- [x] Incorporar español/inglés, filtros del catálogo y validación del formulario.
- [x] Rediseño con identidad paraguaya: paleta con tokens, ñandutí como símbolo principal, header/hero/footer en azul noche (ver [`AGENTS.md`](AGENTS.md), "Visual identity").
- [x] Sistema ñandutí reutilizable: `src/lib/nanduti.ts` y `src/components/nanduti.tsx`.
- [x] CTA de WhatsApp condicionado a `whatsappNumber` (sin número, no se muestra).
- [x] Catálogo con apps reales: SetList Tempo (Google Play, destacada) y TuSolo (prueba cerrada, sin enlace). Las 8 demos se mantienen.
- [x] Capturas de 4 por proyecto real en `public/proyectos/`, con marco de teléfono o de ventana, y diálogo "Ver capturas".
- [x] Vitrina `#destacada`: carrusel de apps reales con autoplay de 7 s y controles (ver [`AGENTS.md`](AGENTS.md), "Architecture").
- [x] Modal "Ver presentación" (`AppShowcase`) e ícono de la app en la tarjeta (`image`).
- [x] Hover de enlaces del catálogo sin rojo (`app-catalog.tsx`).
- [x] `package-lock.json` versionado: aparece en `.git/index`.
- [x] Despliegue en GitHub Pages configurado en `.github/workflows/pages.yml`, con dominio `www.arandupy.shop` (`public/CNAME`).

## Pendiente de producto

- [ ] Cargar el número real de WhatsApp en `whatsappNumber` (`src/lib/content.ts`).
- [ ] Validar el guaraní con un hablante nativo antes de publicarlo. Hoy: Tereguahẽ porã, Aguyje, Jajotopata, Arandu, Ñandutí.
- [ ] Las 8 aplicaciones demo se quedan por decisión del usuario; reemplazarlas solo si lo pide. No agregar testimonios, fotos, precios ni casos sin datos verificados.
- [ ] Enlace de Google Play de TuSolo (`playStoreUrl`) cuando salga a producción.
- [ ] Captura de TuSolo que muestre la tablatura: las 4 actuales no la muestran.
- [ ] Confirmar el hosting definitivo: GitHub Pages (configurado) o Hostinger (alternativa en `README.md`).

## Pendiente de verificación

- [ ] Prueba manual en 360/768/1920 px, español/inglés, teclado y `prefers-reduced-motion`.
- [ ] Vitrina: hover, foco y pestaña oculta pausan; swipe; `prefers-reduced-motion` sin autoplay; Esc cierra los diálogos de capturas y presentación.
- [ ] `npm run test` (suites de `src/test/`) pasa al correrlo solo, pero falla de forma intermitente con `TypeError: Cannot read properties of undefined (reading 'config')`, sobre todo encadenado tras tsc/eslint. Posible incompatibilidad de `@vitejs/plugin-react` 5.2 con vite 8 / vitest 4.
- [ ] `npm run lint` reporta miles de errores de Prettier "Delete ␍" por finales de línea CRLF (`core.autocrlf=true` en esta máquina).
- [ ] Primera ejecución de `pages.yml` y activación de Pages en el repo: sin verificar.
- [ ] `ScreenshotFrame` fija `width`/`height` 720×1351 también para capturas `landscape`. El layout lo da el CSS (16/10), pero conviene ajustar el atributo si cambia el tamaño.

## Fuera del alcance actual

- [ ] API REST NestJS de ARANDU (no existe).
- [ ] Base de datos (no existe).
- [ ] Hosting definitivo y CI de tests/lint (no definidos; el único workflow es el de Pages).
