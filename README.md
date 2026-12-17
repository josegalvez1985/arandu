# ARANDU

Sitio corporativo bilingüe (español/inglés) de ARANDU: aplicaciones, productos digitales y software a medida desarrollados en Paraguay. Es una sola página (`/`) con inicio, catálogo de aplicaciones, soluciones, nosotros y contacto.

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
| Tests (Vitest) | `npm run test` |
| Lint (ESLint + Prettier) | `npm run lint` |
| Type-check | `npx tsc --noEmit` |

El gestor es npm (`package-lock.json`). `bun.lock` y `bunfig.toml` se conservan, pero bun no se usa.

Estado de validación y pendientes: [`roadmap.md`](roadmap.md).

## Dónde editar

- **Textos, aplicaciones demo, categorías, servicios y número de WhatsApp:** `src/lib/content.ts`. El texto visible va en `copy.es` y `copy.en`, no en los componentes.
- **Secciones y layout:** `src/components/home-page.tsx` y los componentes de `src/components/`.
- **Colores, tokens y animaciones:** `src/styles.css`.
- **Ñandutí (SVG decorativos):** `src/lib/nanduti.ts` y `src/components/nanduti.tsx`.
- **Dominio de producción:** `https://arandupy.shop` (constante `siteUrl` en `src/lib/content.ts`; usada en canonical y `og:url`; también en `public/robots.txt` y `public/sitemap.xml`).
- **Rutas:** `src/routes/` ([convención](src/routes/README.md)).

## WhatsApp

`whatsappNumber` en `src/lib/content.ts` lleva el número en formato internacional sin "+" (por ejemplo `5959XXXXXXXX`). Mientras sea `null`, no se muestra ningún botón de WhatsApp. Con número:

- el botón pasa a CTA principal del hero;
- aparece también en la sección de contacto;
- el enlace lo genera `buildWhatsappUrl()` como `https://wa.me/<número>`.

## Contacto

El formulario envía a `VITE_CONTACT_API_URL` si está definida (variable pública, va al bundle). Sin endpoint no envía nada y no simula un éxito. La API REST NestJS de ARANDU todavía no existe.

## Identidad

El sitio usa la identidad visual paraguaya con el ñandutí como símbolo principal. La paleta, las reglas de uso y el sistema ñandutí están en [`AGENTS.md`](AGENTS.md) (sección "Visual identity").
