## Architecture

- Keep the corporate experience in the TanStack Start home route and centralize bilingual copy plus replaceable demo application records in `src/lib/content.ts`, so new applications and categories do not require layout changes.
- Keep contact delivery behind the optional `VITE_CONTACT_API_URL` integration until ARANDU's NestJS REST API is available; never simulate a successful submission when no endpoint is configured.
- WhatsApp: `whatsappNumber` in `src/lib/content.ts` (international format, no "+"). While it is `null`, no WhatsApp button renders. With a number, `buildWhatsappUrl()` builds the `wa.me` link, which becomes the hero's primary CTA and also appears in the contact section.
- Section order in `src/components/home-page.tsx`: `#inicio` (hero with `hero-visual.tsx`), `AppCatalog` (`app-catalog.tsx`, `#aplicaciones`), `#soluciones`, `#nosotros`, `#contacto` (`contact-form.tsx`). Some sections in between have no `id`. Header and footer are in `site-header.tsx` and `site-footer.tsx`.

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
- El violeta/índigo de marca fue eliminado. Los tokens `--demo-*` (incluido `--demo-violet`) quedan solo para las etiquetas de tono de las aplicaciones demo (`AppTone`).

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

No inventar testimonios, fotos, precios ni casos de clientes. Las aplicaciones de `demoApps` son demo (`isDemo: true`) hasta tener datos reales.
