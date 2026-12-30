# ARANDU

Sitio corporativo multilingüe de ARANDU: aplicaciones, productos digitales y software a medida desarrollados en Paraguay. Es una sola página con inicio, vitrina de aplicaciones, catálogo, soluciones, stack tecnológico, nosotros y contacto. La interfaz está disponible en 21 idiomas.

## Desarrollo

Necesitás Node.js y npm ([instalar con nvm](https://github.com/nvm-sh/nvm#installing-and-updating)).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

| Qué | Comando |
| --- | --- |
| Servidor local | `npm run dev` |
| Build de producción / vista del build | `npm run build` / `npm run preview` |
| Servidor de producción (tras el build) | `npm run start` |
| Tests (Vitest) | `npm run test` |
| Lint (ESLint + Prettier) | `npm run lint` |
| Type-check | `npx tsc --noEmit` |

El gestor es npm (`package-lock.json`). `bun.lock` y `bunfig.toml` se conservan, pero bun no se usa.

Tests: 7 archivos en `src/test/`. Última validación del dueño (23/12/2026): `npm run build:pages` correcto y 98 tests. En Windows, `npm run test` debe correr con la ruta en unidad mayúscula (`C:\...`): con `c:\` falla todo con `reading 'config'`. Estado en [`roadmap.md`](roadmap.md).

Estado de validación y pendientes: [`roadmap.md`](roadmap.md).

## Despliegue

**Actual: GitHub Pages.** El workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) corre en cada push a `main` (y manual):

1. `npm ci` y `npm run build:pages`: `vite build` y luego [`scripts/prerender-home.mjs`](scripts/prerender-home.mjs), que levanta el servidor del build, pide `/` y guarda `.output/public/index.html`. `404.html` es una copia de ese archivo.
2. Sube `.output/public` y lo publica con `actions/deploy-pages`.

- En GitHub Pages no hay SSR en runtime: el HTML de `/` se genera en el build; `?categoria=` y el resto de la interacción se resuelven en el cliente.
- `VITE_CONTACT_API_URL`, `VITE_FIREBASE_PROJECT_ID` y `VITE_FIREBASE_API_KEY` salen de variables de repositorio (`vars.*`, no secretos). Son públicas (van al bundle).
- Dominio: `https://www.arandupy.shop`. Lo declara `public/CNAME` (Vite copia `public/` al build). El `CNAME` de la raíz no participa del build.
- Pendiente: confirmar que Pages está activado en el repo (fuente: GitHub Actions) y que la primera ejecución del workflow fue exitosa. No verificado.

## Alternativa: Hostinger

No es el despliegue actual. Destino: **Node.js Web App** de Hostinger (hPanel), conectada a la rama `main`. Con servidor Node hay SSR en runtime.

| Campo | Valor |
| --- | --- |
| Versión de Node | 22.x (mínimo 22.12) |
| Comando de build | `npm run build` |
| Comando de inicio | `npm run start` (equivale a `node .output/server/index.mjs`) |
| Archivo de entrada | `.output/server/index.mjs` |
| Directorio de salida | `.output/` (servidor en `.output/server`, estáticos en `.output/public`) |

- Variables de entorno: `VITE_CONTACT_API_URL`, `VITE_FIREBASE_PROJECT_ID` y `VITE_FIREBASE_API_KEY` (opcionales) se incrustan en el bundle al buildear, así que cargalas en hPanel antes de ejecutar el build; si la cambiás, hay que volver a buildear. Es pública: nunca pongas secretos en `VITE_*`. `PORT` lo asigna Hostinger; el servidor lo respeta.
- Hostinger necesita `package-lock.json` en el repo para instalar dependencias de forma reproducible.
- Dominio: el canónico sigue siendo `https://www.arandupy.shop`. Apuntar el dominio desde hPanel y activar SSL; la redirección entre `www` y el apex no está verificada. Los nombres de menú pueden variar en hPanel.

## Dónde editar

- **Aplicaciones, categorías, servicios y número de WhatsApp:** `src/lib/content.ts`. Textos de interfaz: `src/locales/`. Los textos de datos van en los 21 idiomas dentro de `content.ts`.
- **Vitrina `#destacada`, presentación y capturas:** `src/components/featured-app.tsx` y `src/components/screenshot-frame.tsx`. Imágenes en `public/proyectos/`. Para agregar un proyecto, ver la sección siguiente.
- **Secciones y layout:** `src/components/home-page.tsx` y los componentes de `src/components/`.
- **Stack tecnológico:** `src/components/stack-section.tsx`, `src/lib/content.ts` (categorías y herramientas), `src/lib/stack-icons.ts` (iconos) y `src/lib/stack-tool-details.ts` (concepto y uso). Las tarjetas abren un modal y el usuario puede filtrar por categoría, incluyendo IA.
- **Colores, tokens y animaciones:** `src/styles.css`.
- **Ñandutí (SVG decorativos):** `src/lib/nanduti.ts` y `src/components/nanduti.tsx`.
- **Dominio de producción:** `https://www.arandupy.shop` (constante `siteUrl` en `src/lib/content.ts`; usada en canonical y `og:url`; también en `public/robots.txt`, `public/sitemap.xml` y `public/CNAME`).
- **SEO e imagen al compartir:** textos en `seo` (`src/lib/content.ts`); metadatos, hreflang, canonical y JSON-LD en `buildHead()` de `src/lib/seo.ts`, usados por la ruta de la home (`src/routes/{-$lang}.tsx`); íconos y manifest en `src/routes/__root.tsx`. La imagen (`public/og-image.png`, 1200×630) y los íconos (`favicon.ico`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png`) se regeneran con `node scripts/build-brand-assets.mjs` (usa Edge o Chrome instalado, sin dependencias; fuentes SVG en `design/`). Tras publicar, validar con Facebook Sharing Debugger y Rich Results Test.
- **Rutas:** `src/routes/` ([convención](src/routes/README.md)).

## Agregar un proyecto al catálogo

Pedir al usuario antes de tocar el código:

- Nombre; descripción corta en español e inglés (los otros 19 idiomas también son obligatorios: `src/test/i18n.test.ts`); rubro (`category`); plataforma (por ejemplo "Android").
- Tipo: app (capturas verticales, `portrait`) o web/sistema (capturas en ventana, `landscape`).
- Enlace público de Google Play, solo si está publicada en producción. En prueba cerrada no va enlace.
- Uso interno, sin publicación en tiendas: `internal: true` en la ficha. La tarjeta no muestra "Google Play · pendiente". Hoy lo usan Facilitadores y Ctell Profes.
- 4 capturas (la primera es la portada) y el ícono.
- Datos personales: los de terceros (nombres, cédulas, teléfonos, direcciones, correos) se pixelan siempre antes de exportar el WebP. Los del dueño (correo, nombre) solo se publican si el usuario lo decide.

Las reglas de contenido están en [`AGENTS.md`](AGENTS.md) ("Contenido honesto"). El procedimiento (recorte, WebP, rutas, registro en `content.ts` y validación) está en la skill [`modulo-nuevo`](.claude/skills/modulo-nuevo/SKILL.md), punto 1b.

Proyectos reales cargados:

- GESNOVA: sistema web en categoría Empresas, capturas horizontales y sitio `https://www.gesnova.online/login`.
- Pulso: plataforma web en categoría Música, capturas horizontales y sitio `https://www.pypulso.online/`.
- Lubrimec: catálogo/e-commerce web en categoría Automotores, capturas horizontales y sitio `https://www.lubrimec.shop/`.
- CarTech 360: sistema web de venta de repuestos (multiempresa, PWA) en categoría Automotores, capturas horizontales (1600×762) y sin enlace público por decisión del dueño del proyecto (`websiteUrl` y `playStoreUrl` en `null`).
- Juventud con Valores: sistema de gestión de un programa educativo (web y Android) en categoría Educación, capturas horizontales (1600×762), ícono y sin enlace público por pedido del dueño (`websiteUrl` y `playStoreUrl` en `null`).
- Josias Muebles: PWA de gestión de créditos para una mueblería de Paraguay en categoría Empresas, capturas horizontales (1600×762), ícono del repo y sin enlace público por pedido del dueño (`websiteUrl` y `playStoreUrl` en `null`).
- Facilitadores: app móvil (Expo / React Native) de los facilitadores del programa Juventud con Valores, en categoría Educación, capturas verticales (720×1351), ícono y sin enlace público por pedido del dueño (`websiteUrl` y `playStoreUrl` en `null`). Repo aparte `facilitador-hub`: APK para Android y PWA para iPhone; no está publicada en tiendas.
- CTELL: sistema administrativo web (PWA) del mismo código que CarTech 360 (repo `ctell-admin-hub`), presentado por su uso en CTELL, empresa del área educativa: profesores, instituciones, asistencias y marcaciones, reportes de actividades con evidencias, justificaciones de ausencia, manuales por grado y asistente IA. En categoría Educación, capturas horizontales (1600×762), ícono y sin enlace público por pedido del dueño (`websiteUrl` y `playStoreUrl` en `null`). Captura 2 con foto, nombre, cédula, usuario y teléfono de profesores pixelados.
- Ctell Profes: app móvil (Expo / React Native) de los profesores de CTELL, en categoría Educación, capturas verticales (720×1351), ícono (logo CTELL) y uso interno sin publicación pública (`internal: true`; `websiteUrl` y `playStoreUrl` en `null`). Repo aparte `ctell-prof-track`, para Android e iOS. Las capturas usan datos ficticios generados por `assets/generar-capturas.mjs`, por eso no se pixelaron; las de 1080×2160 llevan margen lateral en vez de recorte.
- Lubrimesys: ERP administrativo web (PWA), Android e iOS en categoría Automotores, capturas horizontales y sitio `https://lubrimec-sys.arandupy.workers.dev/`; Google Play y App Store (iOS) pendientes (`playStoreUrl: null`, `storesPending: true`).
- Turno Wash: app Android de gestión de lavaderos en categoría Empresas, capturas verticales (720×1351) e ícono; sitio `https://turnowash.arandupy.workers.dev/`; Google Play pendiente (`playStoreUrl: null`). Captura 4 con el correo del dueño tapado.
- LubriAuto: app Android de mantenimiento de vehículos en categoría Automotores, capturas verticales y sin enlace (todavía no publicada en Google Play).
- Lumea: sistema web (PWA), Android e iOS para centros de estética en categoría Empresas, capturas horizontales y sitio `https://lumea-app.arandupy.workers.dev/ingresar`.
- SetList Tempo (Música, Android, capturas verticales, enlace a Google Play, `featured`) y TuSolo (Música, Android, capturas verticales, enlace a Google Play).
- Mi Sueldo: app Android de finanzas personales (ingresos y gastos del mes) en categoría Finanzas, capturas verticales y sin enlace en la ficha (`playStoreUrl` y `websiteUrl` en `null`).
- Fluye: agenda personal Android (tareas por día con calendario, avisos y notas; datos en el teléfono) en categoría Productividad, capturas verticales y sin enlace en la ficha (`playStoreUrl` y `websiteUrl` en `null`).

Los sitios web no requieren enlace a Google Play. Los proyectos Android solo muestran enlace a la tienda cuando `playStoreUrl` es una URL publicada. La etiqueta "Google Play · pendiente" aparece solo en fichas verticales sin enlace de tienda, sin `websiteUrl` y sin `internal` (`src/components/app-catalog.tsx`); por eso Turno Wash, que ya tiene sitio, no la muestra. La etiqueta "Google Play y App Store · pendiente" aparece junto al enlace del sitio en las fichas con `storesPending: true` y sin `playStoreUrl` (hoy solo Lubrimesys).

## WhatsApp

`whatsappNumber` en `src/lib/content.ts` lleva el número en formato internacional sin "+" (por ejemplo `5959XXXXXXXX`). Mientras sea `null`, no se muestra ningún botón de WhatsApp. Con número:

- el botón pasa a CTA principal del hero;
- aparece también en la sección de contacto;
- el enlace lo genera `buildWhatsappUrl()` como `https://wa.me/<número>`.

## Contacto

El formulario envía a `VITE_CONTACT_API_URL` si está definida (variable pública, va al bundle). Sin endpoint no envía nada y no simula un éxito. La API REST NestJS de ARANDU todavía no existe; mientras tanto, el endpoint es una aplicación web de Google Apps Script ([`apps-script/contacto.gs`](apps-script/contacto.gs)) que manda cada consulta por correo y no guarda datos.

El navegador envía el JSON como `text/plain` (evita el preflight CORS) y solo muestra "enviada" si la respuesta trae `{"ok": true}`. El script valida los campos, descarta el spam que completa el campo trampa y limita a 10 envíos cada 10 minutos en total. Ese límite no cubre la cuota diaria de correo de la cuenta.

Pasos:

1. En [script.google.com](https://script.google.com), con la cuenta que va a enviar el correo, "Nuevo proyecto". Reemplazar `Código.gs` por el contenido de `apps-script/contacto.gs` y guardar.
2. "Configuración del proyecto" > "Propiedades de secuencia de comandos": agregar `DESTINATARIO` con el correo que recibe las consultas. No va en el repo.
3. En el editor, elegir la función `probarEnvio`, "Ejecutar", aceptar los permisos y comprobar que llegue el correo. Google mostrará "Google no verificó esta app": es esperable en un script propio. El único permiso que debería pedir es enviar correos.
4. "Implementar" > "Nueva implementación" > tipo "Aplicación web". Ejecutar como: "Yo". Quién tiene acceso: "Cualquier usuario". Copiar la URL que termina en `/exec`.
5. En GitHub, "Settings" > "Secrets and variables" > "Actions" > "Variables": crear `VITE_CONTACT_API_URL` con esa URL y volver a ejecutar el workflow de Pages. En local, definirla antes de `npm run dev` o del build.

Si se edita el script: "Implementar" > "Gestionar implementaciones" > editar la misma implementación > "Versión: Nueva versión" > "Implementar". Así se conserva la URL; guardar no publica los cambios y una implementación nueva cambia la URL.

## Contador de visitas

El footer muestra el total guardado en Firestore (API REST, sin SDK; `src/lib/visits.ts`). Suma una vez por sesión del navegador y solo en `www.arandupy.shop` o `arandupy.shop`; en otros hosts solo lee. Guarda `visitas/total` y un documento por día UTC (`visitas/AAAAMMDD`). Sin configuración no hace solicitudes ni muestra nada. El número es aproximado y manipulable: la API es pública.

Variables (públicas, van al bundle): `VITE_FIREBASE_PROJECT_ID` y `VITE_FIREBASE_API_KEY`.

Pasos en Firebase:

1. Crear un proyecto y una base Firestore con ID `default` (sin paréntesis) en modo producción. Con `(default)` el deploy de reglas intenta crear otra base y pide facturación.
2. En Firestore, pestaña "Reglas", pegar [`firestore.rules`](firestore.rules) y publicar. O por terminal: `npx -y firebase-tools@latest deploy --only firestore:rules --project <projectId>`.
3. Registrar una app web y copiar `projectId` y `apiKey`. En Google Cloud conviene restringir la clave a la API de Cloud Firestore y a los dos dominios (referente HTTP).
4. En GitHub, Settings > Secrets and variables > Actions > Variables, cargar las dos variables y volver a ejecutar el workflow de Pages.

Los totales por día se ven en la consola de Firebase; las reglas no permiten leerlos desde el sitio.

## Identidad

El sitio usa la identidad visual paraguaya con el ñandutí como símbolo principal. La paleta, las reglas de uso y el sistema ñandutí están en [`AGENTS.md`](AGENTS.md) (sección "Visual identity").
