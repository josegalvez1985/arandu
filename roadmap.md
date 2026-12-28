# ARANDU frontend

Estado al 17/12/2026. Cambios sin commit.

## Hecho

- [x] Revisar el brief y definir la arquitectura de contenido.
- [x] Construir el sistema visual y todas las secciones corporativas responsive.
- [x] Incorporar los idiomas iniciales, filtros del catálogo y validación del formulario.
- [x] Rediseño con identidad paraguaya: paleta con tokens, ñandutí como símbolo principal, header/hero/footer en azul noche (ver [`AGENTS.md`](AGENTS.md), "Visual identity").
- [x] Sistema ñandutí reutilizable: `src/lib/nanduti.ts` y `src/components/nanduti.tsx`.
- [x] CTA de WhatsApp condicionado a `whatsappNumber` (sin número, no se muestra).
- [x] Catálogo con apps reales: SetList Tempo (Google Play, destacada), TuSolo (Google Play), GESNOVA (sitio web), Pulso (sitio web), Lubrimec (sitio web), Lubrimesys (ERP sin enlace público), LubriAuto (Android, sin enlace) y Lumea (sitio web). Las 8 demos se mantienen.
- [x] GESNOVA: sistema web en Empresas con 4 capturas horizontales, presentación y enlace confirmado a `https://www.gesnova.online/login`.
- [x] Pulso: plataforma web de música con 4 capturas horizontales, presentación basada en el README del repositorio y enlace confirmado a `https://www.pypulso.online/`.
- [x] Lubrimec: catálogo/e-commerce web en Automotores con 4 capturas horizontales, presentación basada en el README del repositorio y enlace confirmado a `https://www.lubrimec.shop/`.
- [x] Lubrimesys: ERP administrativo web PWA en Automotores con 4 capturas horizontales y presentación basada en el README del repositorio; no tiene enlace público en la ficha.
- [x] LubriAuto: app Android de mantenimiento de vehículos en Automotores con 4 capturas verticales y presentación basada en el README y el manual del repositorio; todavía no está en Google Play.
- [x] Lumea: sistema web (PWA), Android e iOS para centros de estética en Empresas con 4 capturas horizontales, presentación basada en el README y el manual del repositorio y enlace confirmado a `https://lumea-app.jose-jgalvez.workers.dev/ingresar`.
- [x] Stack tecnológico ampliado con categorías Frontend, Mobile, Backend, Bases de datos, Cloud y DevOps, Herramientas e IA; tarjetas con iconos, hover moderno y modal de concepto/uso.
- [x] Capturas de 4 por proyecto real en `public/proyectos/`, con marco de teléfono o de ventana, y diálogo "Ver capturas".
- [x] Marco horizontal ajustado a capturas de escritorio típicas (~2.1:1) para conservar contenido útil.
- [x] Vitrina `#destacada`: carrusel de apps reales con autoplay de 7 s y controles (ver [`AGENTS.md`](AGENTS.md), "Architecture").
- [x] Modal "Ver presentación" (`AppShowcase`) e ícono de la app en la tarjeta (`image`).
- [x] Hover de enlaces del catálogo sin rojo (`app-catalog.tsx`).
- [x] `package-lock.json` versionado: aparece en `.git/index`.
- [x] Interfaz en 21 idiomas: es (fuente, en `/`), en, pt, gn, fr, it, de, nl, pl, ru, uk, tr, hi, id, vi, th, zh, ja, ko, ar y he. Rutas localizadas, detección por `navigator.languages`, selector, hreflang/canonical y sitemap generado en `build:pages`. Guía para sumar idiomas en [`AGENTS.md`](AGENTS.md), "Idiomas".
- [x] Despliegue en GitHub Pages configurado en `.github/workflows/pages.yml`, con dominio `www.arandupy.shop` (`public/CNAME`).

## Pendiente de producto

- [ ] Cargar el número real de WhatsApp en `whatsappNumber` (`src/lib/content.ts`).
- [ ] Validar el guaraní con un hablante nativo antes de publicarlo. Hoy: Tereguahẽ porã, Aguyje, Jajotopata, Arandu, Ñandutí.
- [ ] Las 8 aplicaciones demo se quedan por decisión del usuario; reemplazarlas solo si lo pide. No agregar testimonios, fotos, precios ni casos sin datos verificados.
- [x] Enlace de Google Play de TuSolo (`playStoreUrl`): publicado.
- [ ] Enlace de Google Play de LubriAuto (`playStoreUrl`) cuando se publique.
- [ ] Revisar con el usuario si el nombre "María González" visible en la captura 1 de LubriAuto es un dato de ejemplo antes de publicar.
- [ ] Captura de TuSolo que muestre la tablatura: las 4 actuales no la muestran.
- [ ] Confirmar el hosting definitivo: GitHub Pages (configurado) o Hostinger (alternativa en `README.md`).

- [ ] Guaraní del sitio (`src/locales/gn.ts` y los `gn:` de `content.ts`): traducción de buena fe sin revisar. Validarla con un hablante nativo antes de darla por definitiva.
- [ ] Enlaces de Google Play y App Store de Lumea cuando se publique.
- [ ] Guaraní de la ficha Lumea (`content.ts`): validar con un hablante nativo.
- [ ] RTL (ar, he): hay `dir` por idioma, pero falta revisar el layout. Puntos: `Nanduti` del hero (`right-0` en `home-page.tsx`), `NandutiTile` con `fadeLeft`, flechas `ArrowUpRight`/`ChevronRight` y carrusel (← →) en `featured-app.tsx`, `left-2` del indicador en `ui/dropdown-menu.tsx`, `ml-auto`/`text-left` en componentes, header (`inset-x`, nav) y `translate-x` de ornamentos. Preferir utilidades lógicas (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).
- [ ] Hoy en "/" se redirige al idioma del navegador después de hidratar (breve parpadeo en español); si molesta, mover la detección a un script en línea del `<head>`.

## Pendiente de verificación

- [ ] Prueba manual en 360/768/1920 px, idiomas principales, teclado y `prefers-reduced-motion`.
- [ ] Vitrina: hover, foco y pestaña oculta pausan; swipe; `prefers-reduced-motion` sin autoplay; Esc cierra los diálogos de capturas y presentación.
- [ ] `npm run test` (suites de `src/test/`) pasa al correrlo solo, pero falla de forma intermitente con `TypeError: Cannot read properties of undefined (reading 'config')`, sobre todo encadenado tras tsc/eslint. Posible incompatibilidad de `@vitejs/plugin-react` 5.2 con vite 8 / vitest 4.
- [ ] `npm run lint` reporta miles de errores de Prettier "Delete ␍" por finales de línea CRLF (`core.autocrlf=true` en esta máquina).
- [ ] Primera ejecución de `pages.yml` y activación de Pages en el repo: sin verificar.

## Fuera del alcance actual

- [ ] API REST NestJS de ARANDU (no existe).
- [ ] Base de datos (no existe).
- [ ] Hosting definitivo y CI de tests/lint (no definidos; el único workflow es el de Pages).
