---
name: modulo-nuevo
description: Proceso de punta a punta para agregar contenido o una sección nueva al sitio de ARANDU — una aplicación o categoría en el catálogo, un servicio, una sección de la home o una ruta nueva — con copy en los 21 idiomas (src/locales/ y src/lib/content.ts), accesibilidad, tests y validación. Usar cuando se pida "agregar una app", "una categoría nueva", "una sección para X" o "una página nueva".
---

# Contenido o sección nueva

Antes de empezar, confirmar con el usuario: qué se agrega, textos en los 21 idiomas (español e inglés como base; o si se
redactan), y si debe aparecer en el menú.

## 1. Aplicación o categoría del catálogo (solo datos)

- Aplicación: agregar un registro a `demoApps` en `src/lib/content.ts` con `id` único,
  `name`/`description`/`platform` en los 21 idiomas, `category` existente, `icon`, `accent`, `accentEnd`.
  `playStoreUrl` solo si está publicada (ver `AGENTS.md`, "Contenido
  honesto"); con capturas, seguir el punto 1b. Los colores van en hex (`accent`, `accentEnd`) tomados
  del ícono; no hay tokens por app.
- Categoría: entrada en `categories` (`id` + `label` en los 21 idiomas). Si necesita ícono propio, agregar el
  valor a `AppIcon` y a `appIcons` en `src/components/app-catalog.tsx`.
- No hace falta tocar el layout: la grilla y los filtros consumen la lista.

## 1b. Proyecto real con capturas (vitrina y fichas)

Datos a pedir y reglas de contenido: `README.md` ("Agregar un proyecto al catálogo") y `AGENTS.md`
("Contenido honesto").

1. Capturas: 4 por proyecto, la 1 es la portada. `screenshotShape`: `portrait` para apps
   (teléfono), `landscape` para web o sistemas (ventana).
2. Revisar las 4 capturas completas, no solo la portada, por datos personales antes de exportar. Recortar cada captura quitando marcos o barras del sistema ajenas a la app. Portrait: 810:1520. Si la captura es más alta que esa proporción (p. ej. 1080×2160 en portrait), agregar margen lateral del color de fondo en vez de recortar las barras superior o inferior de la app.
   Landscape: 2,1:1 (`aspect-[210/100]` en `src/components/screenshot-frame.tsx`). Pixelar antes de
   exportar los datos personales (nombres, cédulas, teléfonos, direcciones, correos), y los del
   dueño del proyecto salvo que el usuario decida mostrarlos (`AGENTS.md`, "Contenido honesto").
3. Redimensionar: portrait a 720×1351 y landscape a 1600×762. Exportar WebP con calidad ≈0,8
   (portrait pesa ~25–40 KB). Se hace con Edge o Chrome headless y canvas, como
   `scripts/build-brand-assets.mjs`, o con Pillow (Python) si está instalado, sin agregar
   dependencias al proyecto. El script de la sesión fue temporal y no está en el repo: rehacer el
   procedimiento, no buscar un script.
4. Archivos: `public/proyectos/<id>/1.webp` a `4.webp` e ícono en `public/proyectos/<id>.png`. La
   carpeta debe llamarse igual que el `id` del registro (lo exige `arandu-rules.test.ts`).
5. Registro en `demoApps` (`src/lib/content.ts`): `screenshots` con 4 entradas
   (`src` `/proyectos/<id>/N.webp` y `alt` en los 21 idiomas que describa la pantalla); `screenshotShape`;
   `showcase` (`title`, `description` y `points` con `title` y `text`, en los 21 idiomas, voseo en español; los registros
   actuales tienen 3 puntos); `image`; `featured` solo si debe ir primera en la vitrina (máximo una);
   `playStoreUrl` o `null`; `websiteUrl: null` salvo pedido explícito.
6. Validar: `npx tsc --noEmit`, `npm run test` (capturas, featured y showcase en
   `arandu-rules.test.ts`) y `npm run lint` (reportar las fallas previas de CRLF tal cual). Prueba
   manual de la vitrina en 360/768/1920 px y en los dos idiomas.

## 2. Sección nueva en la home

- Texto en `src/locales/` (los 21 idiomas); datos repetibles como arreglo en `content.ts` (como `services`).
- Componente en `src/components/` si es grande; `<section id="...">` en `home-page.tsx`.
- Si va al menú: clave en `copy.*.nav` y link en `site-header.tsx` y `site-footer.tsx`.
- Seguir la skill `frontend` (tokens, mobile-first, accesibilidad, `Reveal`).
- Identidad: solo colores de la paleta de `AGENTS.md` ("Visual identity"). Si la sección lleva
  ñandutí, usar los componentes de `src/components/nanduti.tsx`: máximo uno grande por viewport y
  nada detrás del formulario. Sin bandera, escudo, religión ni imágenes indígenas decorativas.
- Guaraní: solo las expresiones verificadas, con `lang="gn"` y traducción visible. Frases nuevas,
  validación de hablante nativo antes de publicar.
- Si la sección lleva WhatsApp, usar `buildWhatsappUrl(whatsappNumber)`; no escribir el enlace a mano.

## 3. Ruta nueva (página aparte)

- Archivo en `src/routes/` según `src/routes/README.md`, con `createFileRoute` y `head()`.
- `routeTree.gen.ts` se regenera al correr `npm run dev` o `npm run build`.
- Si la sección necesita datos de una API: la API NestJS de ARANDU todavía no existe; dejarlo
  como pendiente y coordinar con el backend-developer.

## 4. Documentación

Ver skill `documentar-cambios` (por ejemplo, `roadmap.md`).

## 5. Validar

Seguir `validar-cambios`: `npx tsc --noEmit`, `npm run lint`, `npm run test` (agregar test en
`src/test/` si hay lógica, por ejemplo una categoría nueva en `filterDemoApps`), y prueba manual
en 360/768/1920 px y en los dos idiomas. Hoy `npm run lint` tiene fallas previas por CRLF y `npm run test` falla desde `c:\` en Windows
Estado en `roadmap.md`: reportarlas tal cual, no como corregidas.
