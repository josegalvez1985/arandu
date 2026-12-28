---
name: frontend
description: Convenciones del sitio corporativo multilingüe de ARANDU (src/) — TanStack Start/Router, React 19, Tailwind 4, shadcn/Radix, textos en src/locales/ y datos en src/lib/content.ts, catálogo con filtro por categoría, formulario de contacto con react-hook-form + zod, mobile-first, accesibilidad y SSR. Usar al diseñar, crear, modificar o revisar cualquier sección o componente.
---

# Frontend de ARANDU

Fuentes de verdad: `CLAUDE.md`, `AGENTS.md` ("Architecture") y `src/routes/README.md`. Esta skill
es el resumen operativo.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Ruta de la home con idioma opcional (`?categoria=` validado) | `src/routes/{-$lang}.tsx` |
| Shell, providers, íconos, manifest, 404 y error | `src/routes/__root.tsx`. Metadatos, hreflang y JSON-LD: `buildHead()` en `src/lib/seo.ts` |
| Página y secciones (`#inicio`, `#destacada`, `#aplicaciones`, `#soluciones`, `#stack`, `#nosotros`, `#contacto`) | `src/components/home-page.tsx` |
| Catálogo `#aplicaciones` (filtros, tarjetas, mapa `appIcons`) | `src/components/app-catalog.tsx` |
| Vitrina `#destacada` (carrusel), presentación `AppShowcase` y marco de capturas | `src/components/featured-app.tsx`, `src/components/screenshot-frame.tsx` |
| Header con menú móvil y cambio de idioma / footer | `src/components/site-header.tsx`, `site-footer.tsx` |
| Contador de visitas (pie) | `src/lib/visits.ts` (API REST de Firestore; ver README, "Contador de visitas") |
| Formulario de contacto | `src/components/contact-form.tsx` + esquema en `src/lib/contact.ts` |
| Stack tecnológico `#stack` | `src/components/stack-section.tsx`, `src/lib/stack-icons.ts`, `src/lib/stack-tool-details.ts` |
| Logo, visual del hero, animación de entrada | `brand.tsx`, `hero-visual.tsx`, `reveal.tsx` |
| Sistema ñandutí (geometría y SVG decorativos) | `src/lib/nanduti.ts` (geometría pura) y `src/components/nanduti.tsx` (`Nanduti`, `NandutiMedallion`, `NandutiDivider`, `NandutiSeal`, `NandutiTile`) |
| Idioma | `src/components/language-provider.tsx`, `src/hooks/use-language.ts` |
| **Texto de interfaz** | `src/locales/` (un archivo por idioma; `es.ts` define el tipo `Copy`) |
| **Datos** (aplicaciones, categorías, servicios, valores) | `src/lib/content.ts` (`demoApps`, `categories`, `services`, `brandValues`, `projectTypes`, `socialLinks`) |
| Primitivas UI (shadcn, new-york) | `src/components/ui/` |
| Tokens de color y animaciones | `src/styles.css` |
| Render SSR y página de error del servidor | `src/server.ts`, `src/lib/error-page.ts` |

`src/routeTree.gen.ts` lo genera el plugin del router: no se edita.

## Texto y datos

- Ningún texto visible escrito en el componente: va en `src/locales/` (los 21 idiomas) y se lee con
  `const { language } = useLanguage(); const t = copy[language]...`.
- Español con voseo ("Contanos", "Descubrí"); inglés natural, no traducción literal.
- Aplicación nueva = un registro más en `demoApps` (sin tocar layout). Categoría nueva = entrada en
  `categories` (y su `AppIcon` en `appIcons` si hace falta). Color de la tarjeta = `accent` y
  `accentEnd` (hex) en la ficha.
- Todas las fichas de `demoApps` son proyectos reales. Con capturas y `showcase`: procedimiento en
  `modulo-nuevo` (punto 1b). La vitrina `#destacada` toma las que tienen capturas.
- `<head>` (title, description, og, canonical, hreflang, JSON-LD) lo arma `buildHead()` en
  `src/lib/seo.ts` para cada idioma.
- WhatsApp: `whatsappNumber` en `content.ts` (`null` = ningún botón). El enlace lo arma
  `buildWhatsappUrl()`. No hardcodear números ni enlaces `wa.me` en componentes.
- Guaraní: solo "Tereguahẽ porã", "Aguyje", "Jajotopata", "Arandu", "Ñandutí", siempre con
  `lang="gn"` y su traducción visible. Frases nuevas: validar con hablante nativo.

## Reglas de diseño

- **Mobile-first**: base sin prefijo = móvil; crecer con `sm:`/`md:`/`lg:`/`xl:`. Nunca scroll
  horizontal en 360px (salvo la fila de filtros, que ya es `overflow-x-auto`).
- Colores solo por tokens (`bg-background`, `bg-card`, `bg-muted`, `text-muted-foreground`,
  `bg-primary`, `bg-hero`, `text-on-dark`, `text-on-dark-muted`, `text-secondary`, `text-spark`,
  `text-lapacho`, `text-monte`, `text-tierra`). No hay selector de tema oscuro en la UI.
  Hay hex sueltos heredados (`#fbf6ec`/`#f5b800` en props de `hero-visual.tsx` y `home-page.tsx`,
  hover `#b82217` de los botones rojos). No copiar el patrón: preferir tokens.
- Identidad (detalle en `AGENTS.md`, "Visual identity"): rojo (`bg-primary`) solo en botones de
  acción, nunca como superficie ni texto dominante; azul noche (`bg-hero`) en hero, header y
  footer; azul bandera (`text-secondary`) para enlaces sobre claro; amarillo lapacho (`text-spark`)
  sobre oscuro. Sin bandera grande, escudo, religión ni imágenes indígenas decorativas.
- Ñandutí: `Nanduti` y los demás componentes de `nanduti.tsx` son SVG decorativos, siempre
  `aria-hidden`. Máximo uno grande por viewport; nada detrás del formulario de contacto.
- Animaciones de entrada con `Reveal`; respetar `prefers-reduced-motion` si se agregan nuevas.
  `hero-visual.tsx` usa las props `draw` y `spin="slow"` (clases `nanduti-draw` y `nanduti-spin`);
  con esa media query quedan en su estado final.
- Componentes shadcn: usar los de `src/components/ui/`; uno nuevo suma dependencias → pedir OK.

## Accesibilidad (WCAG 2.1 AA)

- Foco visible en todo control. Botón de solo ícono → `aria-label` (desde `copy`); íconos
  decorativos → `aria-hidden="true"`.
- Grupo de filtros → `role="group"` + `aria-pressed` (como el catálogo).
- Campo → `<label htmlFor>`; error → `aria-invalid` + `aria-describedby`; estado del envío con
  `aria-live="polite"` (como el formulario).
- Menú móvil con `aria-expanded`. `lang` del documento sigue al idioma (`language-provider.tsx`).
- Links externos: `target="_blank"` + `rel="noreferrer"`. El botón de WhatsApp usa
  `rel="noopener noreferrer"` (así está en `home-page.tsx`).
- Textos en guaraní con `lang="gn"` (no cambia el `lang` del documento).

## Comportamiento

- Formularios: react-hook-form + `zodResolver`, esquema creado con mensajes de `copy`
  (`createContactSchema(t.validation)`).
- Contacto: estados `idle`/`ready` (sin endpoint, sin simular éxito)/`sending`/`sent`/`error`.
- Nada de `window`, `document` ni `localStorage` durante el render (SSR): usar `useEffect`.

## Ver también

- Skill `modulo-nuevo` para agregar contenido, secciones o rutas.
- Skill `frontend-design:frontend-design` para dirección estética al rediseñar.
