# ARANDU frontend

Estado al 23/12/2026.

## Hecho

- [x] Revisar el brief y definir la arquitectura de contenido.
- [x] Construir el sistema visual y todas las secciones corporativas responsive.
- [x] Incorporar los idiomas iniciales, filtros del catálogo y validación del formulario.
- [x] Rediseño con identidad paraguaya: paleta con tokens, ñandutí como símbolo principal, header/hero/footer en azul noche (ver [`AGENTS.md`](AGENTS.md), "Visual identity").
- [x] Sistema ñandutí reutilizable: `src/lib/nanduti.ts` y `src/components/nanduti.tsx`.
- [x] CTA de WhatsApp condicionado a `whatsappNumber` (sin número, no se muestra).
- [x] Catálogo con apps reales: SetList Tempo (Google Play, destacada), TuSolo (Google Play), GESNOVA (sitio web), Pulso (sitio web), Lubrimec (sitio web), Lubrimesys (ERP, sitio web), LubriAuto (Android, sin enlace) y Lumea (sitio web).
- [x] Eliminadas las 8 aplicaciones demo y el campo `isDemo` (commit `6ba1495`).
- [x] Fichas reales Mi Sueldo (Finanzas) y Fluye (Productividad): Android, capturas verticales, `showcase` y sin enlace en la ficha.
- [x] Número de WhatsApp cargado en `whatsappNumber` (`src/lib/content.ts`); test en `src/test/arandu-rules.test.ts`.
- [x] GESNOVA: sistema web en Empresas con 4 capturas horizontales, presentación y enlace confirmado a `https://www.gesnova.online/login`.
- [x] Pulso: plataforma web de música con 4 capturas horizontales, presentación basada en el README del repositorio y enlace confirmado a `https://www.pypulso.online/`.
- [x] Lubrimec: catálogo/e-commerce web en Automotores con 4 capturas horizontales, presentación basada en el README del repositorio y enlace confirmado a `https://www.lubrimec.shop/`.
- [x] Lubrimesys: ERP administrativo web PWA, Android e iOS en Automotores con 4 capturas horizontales, presentación basada en el README del repositorio y enlace confirmado a `https://lubrimec-sys.arandupy.workers.dev/`.
- [x] CarTech 360: sistema web de venta de repuestos en Automotores con 4 capturas horizontales (1600×762), ícono y presentación en 21 idiomas; sin enlace público por pedido del dueño. El guaraní de la ficha está en español, cubierto por el pendiente de guaraní de abajo.
- [x] Categoría Educación en `categories` (21 idiomas, ícono `GraduationCap`) y ficha real Juventud con Valores: sistema de gestión de un programa educativo, 4 capturas horizontales (1600×762), ícono del repo y presentación en 21 idiomas; sin enlace público por pedido del dueño. Test de `filterDemoApps("education")` en `src/test/arandu-rules.test.ts`. El guaraní de la categoría está en español, cubierto por el pendiente de guaraní de abajo.
- [x] Regla de datos personales en capturas: se pixelan antes de exportar el WebP (ver [`AGENTS.md`](AGENTS.md), "Contenido honesto"). Aplicado a Juventud con Valores: datos de facilitadores (captura 3) y correo del usuario (capturas 2, 3 y 4).
- [x] LubriAuto: app Android de mantenimiento de vehículos en Automotores con 4 capturas verticales y presentación basada en el README y el manual del repositorio; todavía no está en Google Play.
- [x] Turno Wash: app Android de gestión de lavaderos en Empresas con 4 capturas verticales (720×1351), ícono y presentación en 21 idiomas; enlace confirmado a `https://turnowash.arandupy.workers.dev/`; todavía no está en Google Play. Aplicado a la captura 4: correo tapado. El guaraní de la ficha está en español, cubierto por el pendiente de guaraní de abajo.
- [x] Josias Muebles: PWA de gestión de créditos en Empresas con 4 capturas horizontales (1600×762), ícono del repo y presentación en 21 idiomas; sin enlace público por pedido del dueño. Aplicado a la captura 3: nombres y cédulas de clientes pixelados (ver regla de datos personales arriba). El guaraní de la ficha está en español, cubierto por el pendiente de guaraní de abajo.
- [x] Facilitadores: app móvil del programa Juventud con Valores en Educación, con 4 capturas verticales (720×1351) e ícono; sin enlace público ni publicación en tiendas, por pedido del dueño. Aplicado a las capturas 1 a 3: nombre de usuario, cumpleañero y profesor pixelados (ver regla de datos personales arriba).
- [x] CTELL: sistema administrativo web (PWA) de seguimiento docente en Educación, con 4 capturas horizontales (1600×762), ícono y presentación en 21 idiomas; sin enlace público por pedido del dueño. Aplicado a la captura 2: foto, nombre, cédula, usuario y teléfono de profesores pixelados (ver regla de datos personales arriba). El guaraní de la ficha está en español, cubierto por el pendiente de guaraní de abajo.
- [x] Ctell Profes: app móvil de los profesores de CTELL en Educación, con 4 capturas verticales (720×1351) con datos ficticios, ícono y uso interno (`internal: true`); no abierta al público. Las capturas de 1080×2160 se ajustaron con margen lateral en vez de recorte.
- [x] Lumea: sistema web (PWA), Android e iOS para centros de estética en Empresas con 4 capturas horizontales, presentación basada en el README y el manual del repositorio y enlace confirmado a `https://lumea-app.arandupy.workers.dev/ingresar`.
- [x] Stack tecnológico ampliado con categorías Frontend, Mobile, Backend, Bases de datos, Cloud y DevOps, Herramientas e IA; tarjetas con iconos, hover moderno y modal de concepto/uso.
- [x] Capturas de 4 por proyecto real en `public/proyectos/`, con marco de teléfono o de ventana, y diálogo "Ver capturas".
- [x] Marco horizontal ajustado a capturas de escritorio típicas (~2.1:1) para conservar contenido útil.
- [x] Vitrina `#destacada`: carrusel de apps reales con autoplay de 7 s y controles desde `md` (ver [`AGENTS.md`](AGENTS.md), "Architecture"). Bajo `md`: sin autoplay, pausa ni puntos; controles arriba y lista solo con títulos.
- [x] Modal "Ver presentación" (`AppShowcase`) e ícono de la app en la tarjeta (`image`).
- [x] Capturas ampliables: `ScreenshotFrame` abre un Dialog con la captura completa (cierre con X, Esc o clic afuera; respeta movimiento reducido). La vitrina pausa el autoplay mientras está abierta (ver [`AGENTS.md`](AGENTS.md), "Architecture"). Test en `src/test/screenshot-zoom.test.tsx`.
- [x] Hover de enlaces del catálogo sin rojo (`app-catalog.tsx`).
- [x] `package-lock.json` versionado: aparece en `.git/index`.
- [x] Interfaz en 21 idiomas: es (fuente, en `/`), en, pt, gn, fr, it, de, nl, pl, ru, uk, tr, hi, id, vi, th, zh, ja, ko, ar y he. Rutas localizadas, detección por `navigator.languages`, selector, hreflang/canonical y sitemap generado en `build:pages`. Guía para sumar idiomas en [`AGENTS.md`](AGENTS.md), "Idiomas".
- [x] Despliegue en GitHub Pages configurado en `.github/workflows/pages.yml`, con dominio `www.arandupy.shop` (`public/CNAME`).
- [x] Catálogo en móvil: tarjeta compacta bajo `md`, filtros en varias filas, 4 apps iniciales (6 desde `md`) con botón para expandir (al contraer, vuelve al inicio de la sección); "pendiente" como texto; el menú cierra con Escape y con toque afuera; X de 44 px en los diálogos; "Ver aplicaciones" en el hero.
- [x] SetList Tempo: la captura 3 ya no muestra un correo. El original sigue en el historial de Git; reescribirlo solo con pedido explícito.
- [x] Contador de visitas en producción (verificado 23/12/2026: Firestore registró la primera visita y el sitio responde). El número es aproximado y manipulable (pasos en `README.md`).

## Pendiente de producto

- [ ] Contacto por correo: `probarEnvio` de `apps-script/contacto.gs` ya envió el correo de prueba (según el dueño, 23/12/2026). Falta implementar como aplicación web, cargar `VITE_CONTACT_API_URL` como variable del repositorio (pasos en `README.md`) y probar un envío real. El texto `formNoteConnected` en guaraní está en español.
- [ ] Restringir la `apiKey` de Firebase a la API de Firestore y a los dos dominios (contador de visitas ya en producción).
- [ ] Validar el guaraní con un hablante nativo antes de publicarlo. Hoy: Tereguahẽ porã, Aguyje, Jajotopata, Arandu, Ñandutí.
- [ ] No agregar testimonios, fotos, precios ni casos sin datos verificados.
- [x] Enlace de Google Play de TuSolo (`playStoreUrl`): publicado.
- [ ] Enlace de Google Play de LubriAuto (`playStoreUrl`) cuando se publique.
- [ ] Enlace de Google Play de Turno Wash (`playStoreUrl`) cuando se publique.
- [ ] Revisar con el usuario si el nombre "María González" visible en la captura 1 de LubriAuto es un dato de ejemplo antes de publicar.
- [ ] Captura de TuSolo que muestre la tablatura: las 4 actuales no la muestran.
- [ ] Confirmar el hosting definitivo: GitHub Pages (configurado) o Hostinger (alternativa en `README.md`).

- [ ] Guaraní del sitio (`src/locales/gn.ts` y los `gn:` de `content.ts`): traducción de buena fe sin revisar. Validarla con un hablante nativo antes de darla por definitiva.
- [ ] Enlaces de Google Play y App Store de Lumea cuando se publique.
- [ ] Enlaces de Google Play y App Store de Lubrimesys cuando se publique.
- [ ] Guaraní de la ficha Lumea (`content.ts`): validar con un hablante nativo.
- [ ] RTL (ar, he): hay `dir` por idioma, pero falta revisar el layout. Puntos: `Nanduti` del hero (`right-0` en `home-page.tsx`), `NandutiTile` con `fadeLeft`, flechas `ArrowUpRight`/`ChevronRight` y carrusel (← →) en `featured-app.tsx`, `left-2` del indicador en `ui/dropdown-menu.tsx`, `ml-auto`/`text-left` en componentes, header (`inset-x`, nav) y `translate-x` de ornamentos. Preferir utilidades lógicas (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).
- [ ] Hoy en "/" se redirige al idioma del navegador después de hidratar (breve parpadeo en español); si molesta, mover la detección a un script en línea del `<head>`.

## Pendiente de verificación

- [ ] Prueba manual en 360/768/1920 px, idiomas principales, teclado, `prefers-reduced-motion` y teléfono real.
- [ ] Vitrina: hover, foco y pestaña oculta pausan; swipe; `prefers-reduced-motion` sin autoplay; Esc cierra los diálogos de capturas y presentación. En móvil (bajo `md`): controles arriba, sin puntos ni autoplay, la altura sigue a la app activa y la lista muestra solo títulos.
- [ ] `npm run test` (suites de `src/test/`) falla en todas las suites con `TypeError: Cannot read properties of undefined (reading 'config')` cuando el proceso arranca con la ruta del proyecto escrita con la unidad en minúscula (`c:\...`). Última validación del dueño (23/12/2026): `build:pages` correcto y 98 tests. Pendiente: corregirlo en la configuración o correr siempre desde `C:\`.
- [ ] `npm run lint` reporta miles de errores de Prettier "Delete ␍" por finales de línea CRLF (`core.autocrlf=true` en esta máquina).
- [ ] Primera ejecución de `pages.yml` y activación de Pages en el repo: sin verificar.
- [ ] Vitrina en navegador: el abanico de capturas superpuestas; el click en las de atrás puede abrir otra captura.
- [ ] Capturas ampliadas: al cerrar, comprobar que el foco vuelva al botón de la captura.

## Pendiente técnico

- [ ] `.wrangler/deploy/config.json` está versionado (aparece en `.git/index`), pero `.gitignore` no lo excluye. Decidir si se ignora y se quita del índice.
- [ ] `src/lib/stack-tool-details.ts` solo tiene `es` y `en`: los otros 19 idiomas ven inglés.
- [ ] Comentario viejo en `src/lib/languages.ts` (línea 18, "falta el diccionario"): los 21 idiomas ya tienen diccionario.
- [ ] `package.json` sigue con `"name": "tanstack_start_ts"`.

## Fuera del alcance actual

- [ ] API REST NestJS de ARANDU (no existe).
- [ ] Base de datos de la API (no existe; Firestore se usa solo para el contador de visitas).
- [ ] Hosting definitivo y CI de tests/lint (no definidos; el único workflow es el de Pages).
