## Architecture

- Keep the corporate experience in the TanStack Start home route and centralize bilingual copy plus replaceable application records (demo and real) in `src/lib/content.ts`, so new applications and categories do not require layout changes.
- Keep contact delivery behind the optional `VITE_CONTACT_API_URL` integration until ARANDU's NestJS REST API is available; never simulate a successful submission when no endpoint is configured.
- WhatsApp: `whatsappNumber` in `src/lib/content.ts` (international format, no "+"). While it is `null`, no WhatsApp button renders. With a number, `buildWhatsappUrl()` builds the `wa.me` link, which becomes the hero's primary CTA and also appears in the contact section.
- Section order in `src/components/home-page.tsx`: `#inicio` (hero with `hero-visual.tsx`), `FeaturedApp` (`featured-app.tsx`, `#destacada`), `AppCatalog` (`app-catalog.tsx`, `#aplicaciones`), `#soluciones`, a section without `id` (`brandValues`), `#nosotros`, a CTA section without `id`, `#contacto` (`contact-form.tsx`). Header and footer are in `site-header.tsx` and `site-footer.tsx`.
- Catalog model (`demoApps` in `src/lib/content.ts`, type `DemoApp`): `isDemo: true` is a demo card with a DEMO badge and no screenshots. Real apps use `isDemo: false` and may have `screenshots` (exactly 4 in a tuple; index 0 is the cover; files in `public/proyectos/<id>/1..4.webp`), `screenshotShape` (`portrait` for apps, `landscape` for web/systems), `showcase` (localized presentation copy) and `image` (icon at `public/proyectos/<id>.png`, replaces the lucide icon on the card). `internal: true` marks an internal-use app not published in stores: its card does not show "Google Play · pendiente" (today only Facilitadores). `featured` marks at most one app. Tests: `src/test/arandu-rules.test.ts`. GESNOVA, Pulso, Lubrimec, CarTech 360, CTELL, Juventud con Valores and Josias Muebles are real projects with landscape captures (CarTech 360, CTELL, Juventud con Valores and Josias Muebles have no public link by owner request).
- Showcase `#destacada` (`FeaturedApp`): carousel of `getShowcaseSlides()`, that is real apps with screenshots, `featured` first. It advances every 7 s and pauses on mouse hover, focus inside, hidden tab, section out of view, or the user's pause button. Controls: arrows, progress dots, pause, horizontal swipe and ← →. With `prefers-reduced-motion` there is no autoplay. With 1 app there are no controls; with 0 the section does not render. Screenshots mount when their slide is reached.
- Catalog cards: "Ver capturas" opens a dialog with the 4 screenshots; "Ver presentación" opens `AppShowcase` in a modal (same component as the showcase). Both appear only when the app has `screenshots`.
- Capturas ampliables: `ScreenshotFrame` (`src/components/screenshot-frame.tsx`) es un botón que abre un Dialog con la captura completa (`object-contain`, hasta 95vw × 90vh). Se cierra con la X, Esc o clic afuera; con `prefers-reduced-motion` no hay animación. `zoomable` (default `true`) quita el botón y `onZoomChange` avisa al padre. La vitrina pausa el autoplay mientras una captura está ampliada (`zoomed` en `featured-app.tsx`). Copy: `featured.zoomScreenshot` y `featured.closeZoom` en los 21 idiomas. Test: `src/test/screenshot-zoom.test.tsx`.
- Stack section: categories and tools are centralized in `src/lib/content.ts`, icons in `src/lib/stack-icons.ts` and concise tool descriptions in `src/lib/stack-tool-details.ts`. Tool cards open an accessible modal with concept, use and category; hover motion and brand icon colors are implemented in `src/components/stack-section.tsx`.
- Real web projects currently include GESNOVA, Pulso and Lubrimec with confirmed public URLs. Lubrimesys is a real ERP PWA project in Automotive and is recorded without `websiteUrl` when no public link is to be exposed. CarTech 360, CTELL, Juventud con Valores and Josias Muebles are also recorded without `websiteUrl` by the user's request. Facilitadores is a real mobile app (Expo / React Native; Android APK and iPhone PWA) with portrait captures, recorded without `websiteUrl` or `playStoreUrl` by the user's request.

## Idiomas

- Idiomas activos: es (fuente, URL `/` y `x-default`), en, pt, gn, fr, it, de, nl, pl, ru, uk, tr, hi, id, vi, th, zh, ja, ko, ar y he. El idioma sale de la URL (`src/routes/{-$lang}.tsx`); `LanguageProvider` lo expone con `useLanguage()`.
- Texto de la interfaz: un archivo por idioma en `src/locales/` (`es.ts` define el tipo `Copy`; los demás se tipan contra él). Registro y helpers en `src/locales/index.ts`; metadatos de todos los idiomas previstos (nombre nativo, `dir`, BCP-47, `og:locale`) en `src/lib/languages.ts`.
- Textos de datos (`content.ts`): `LocalizedText` incluye los 21 idiomas y mantiene es/en como fuentes principales; `t(text, lang)` (`src/lib/i18n.ts`) cae a en y luego a es cuando falta una traducción.
- Detección (`src/lib/language-detect.ts`): solo en la primera visita a "/" sin idioma guardado; primer idioma de `navigator.languages` soportado, si no en. La elección manual se guarda en localStorage (`arandu.language`). Nunca se redirige desde una URL con idioma.
- SEO: `buildHead()` en `src/lib/seo.ts` (title/description/og traducidos, canonical y hreflang de todos los idiomas). `build:pages` genera `<idioma>/index.html` y `sitemap.xml` leyendo los hreflang de la home.
- Agregar un idioma: crear `src/locales/<code>.ts` (`export const xx: Copy = {...}`), importarlo y sumarlo a `dictionaries` en `src/locales/index.ts`. Opcional: sumar `xx:` a los textos de `content.ts` (si falta, cae a en). Nada más.
- El guaraní (`gn`) está pendiente de validación nativa.

## Visual identity

Identidad paraguaya sin volverla folclórica: el sitio tiene que leerse como producción nacional sin perder el foco comercial (promocionar aplicaciones y productos de ARANDU).

Paleta, tokens en `src/styles.css` (`:root`):

| Token | Color | Uso |
| --- | --- | --- |
| `--background` | `#FBF6EC` crema ñandutí | Fondo general |
| `--hero` | `#0B1F4A` azul noche | Hero, header y footer (`bg-hero`) |
| `--secondary` | `#0038A8` azul bandera | Enlaces y títulos pequeños sobre fondo claro (`text-secondary`) |
| `--primary` | `#D52B1E` rojo bandera | Solo botones de acción, por ejemplo "Contanos tu proyecto" |
| `--spark` | `#F5B800` amarillo lapacho | Acentos sobre fondo oscuro (`text-spark`) |
| `--lapacho` | `#E8528C` rosa lapacho | Detalles decorativos |
| `--monte` | `#1E7B4F` verde monte | Detalles decorativos |
| `--tierra` | `#9C3F25` tierra colorada | Detalles decorativos |

Reglas:

- El rojo nunca es superficie ni texto dominante. En Paraguay, el rojo y el azul dominantes se leen como colores partidarios.
- El tricolor aparece solo en la franja fina de 3 px del header (`site-header.tsx`).
- Sin bandera grande, escudo, símbolos religiosos, referencias a guerras ni imágenes indígenas decorativas.
- El ñandutí es el único símbolo protagonista. Proporción objetivo: ~80% comercial, ~20% identidad.
- El violeta/índigo de marca fue eliminado. La cabecera de las tarjetas del catálogo es un degradado de `accent` a `accentEnd` (hex en cada ficha de `demoApps`, tomado del ícono y las pantallas de la app), sin tokens `--demo-*`. Las capturas conservan sus colores; el sitio no los toma como tokens.

### Sistema ñandutí

- `src/lib/nanduti.ts`: geometría pura y determinista (`buildNandutiPaths`, `nandutiMaskUri`). No toca el DOM, así que es segura para SSR.
- `src/components/nanduti.tsx`:
  - `Nanduti`: rosetón SVG. Props: `petals`, `rings`, `size`, `color`, `accent`, `multicolor`, `strokeWidth`, `spin`, `draw`, `className`.
  - `NandutiMedallion`: rosetón con contenido centrado (`size`, `petals`, `children`).
  - `NandutiDivider`: separador con rosetón central.
  - `NandutiSeal`: sello circular con texto en arco (`text`).
  - `NandutiTile`: patrón repetido como máscara CSS (`petals`, `fadeLeft`).
- Todos los SVG son `aria-hidden="true"` y `focusable="false"`.
- Máximo un ñandutí grande por viewport. Nada detrás del formulario de contacto.
- Con `prefers-reduced-motion` (`src/styles.css`), las animaciones (`nanduti-spin`, `nanduti-draw`, `reveal`, `hero-*`) se reducen a 0,01 ms y quedan en su estado final.

### Guaraní

- Solo expresiones verificadas: "Tereguahẽ porã", "Aguyje", "Jajotopata", "Arandu", "Ñandutí".
- Cada expresión va con `lang="gn"` y su traducción visible (`greetingGloss`, `farewellGloss` en `content.ts`).
- Las frases nuevas las valida un hablante nativo antes de publicarse.
- No decir que el ñandutí es "ancestral guaraní": su origen es discutido.

### Contenido honesto

No inventar testimonios, fotos, precios ni casos de clientes. Las fichas con `isDemo: true` son ejemplos; las reales llevan `isDemo: false` y solo con datos verificados. Decisiones vigentes:

- No exponer el repositorio de GitHub salvo pedido explícito. Exponer `websiteUrl` solo cuando el usuario confirme la URL pública del sitio. Las apps Android solo enlazan la tienda si `playStoreUrl` corresponde a una publicación confirmada.
- Sin enlace a la tienda (`playStoreUrl: null`) si la app no está publicada en producción, por ejemplo en prueba cerrada.
- Datos personales en capturas: los de terceros (nombres, cédulas, teléfonos, direcciones, correos) se pixelan siempre antes de exportar el WebP. Los del dueño del proyecto (correo, nombre) se publican solo si el usuario lo decide; si no lo dijo, preguntar o pixelarlos.
- Copy de la presentación: solo funciones verificadas en las capturas o en el repo de la app. No nombrar proveedores de IA.
