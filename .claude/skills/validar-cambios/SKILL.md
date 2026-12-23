---
name: validar-cambios
description: Qué validaciones existen en ARANDU y cómo correrlas (type-check, ESLint con Prettier, Vitest, build de Vite/TanStack Start), qué no se puede verificar desde aquí (endpoint de contacto, navegador) y cómo reportarlo con honestidad. Usar al terminar cualquier cambio de código, antes de entregar.
---

# Validar un cambio

## Validación automática

Gestor: npm (`package-lock.json`; también hay `bun.lock`). Si no existe `node_modules`, correr `npm install` primero (o reportar que no se pudo
validar). Correr en primer plano y reportar el resultado real:

| Paso | Comando | Notas |
| --- | --- | --- |
| Type-check | `npx tsc --noEmit` | No hay script; `tsconfig.json` ya tiene `noEmit` y modo estricto |
| Lint | `npm run lint` (`eslint .`) | Incluye Prettier. Para lo cambiado: `npx eslint <archivos>` |
| Tests | `npm run test` (`vitest run`) | jsdom; `src/**/*.{test,spec}.{ts,tsx}` |
| Build | `npm run build` (`vite build`) | Si se tocó `vite.config.ts`, rutas, `src/server.ts`, `tsconfig` o dependencias |
| Build de Pages | `npm run build:pages` | Lo que corre el workflow `pages.yml`: `vite build` y prerender de `/` |
| Formato | `npx prettier --check <archivos>` | `npm run format` escribe; usarlo solo sobre lo cambiado |

Archivos cambiados: `git diff --name-only` y `git ls-files --others --exclude-standard`.

En Windows (`core.autocrlf=true`, sin `.gitattributes`) Prettier puede marcar `Delete ␍` en
archivos con CRLF. Si aparece, no es el bug: comparar contra los archivos no tocados o correr
`npx eslint <archivos> --rule "prettier/prettier: off"` y reportarlo.

## Tests

- Actuales (7 archivos en `src/test/`): `arandu-rules.test.ts` (filtro del catálogo,
  `normalizeCategory`, validación del contacto con mensajes de `copy`), `app-routing.test.tsx`
  (la ruta de la home), `i18n.test.ts`, `screenshot-zoom.test.tsx`, `stack.test.ts`, `visits.test.ts` (contador) y `contact-form.test.tsx` (envío del formulario).
  Setup en `src/test/setup.ts`.
- Si el cambio tiene lógica pura (filtros, esquema, datos de `content.ts`), agregar un test en
  `src/test/` o junto al archivo.
- `fetch` se mockea con `vi.stubGlobal("fetch", ...)`. Componentes con Testing Library
  consultando por rol y nombre accesible.
- Estado conocido: `npm run test` falla en todas las suites con `TypeError: Cannot read properties
  of undefined (reading 'config')` si el proceso arranca con la ruta en unidad minúscula (`c:\`); desde
  `C:\` pasan los 98 tests (validación del dueño, 23/12/2026). Y `npm run lint` da errores
  Prettier `Delete ␍` por CRLF. Pendientes en `roadmap.md`. Reportar el resultado real, no darlo por
  corregido.

## Lo que no se puede verificar desde aquí — decirlo siempre

- **El endpoint de contacto (Apps Script) y el contador (Firestore)**: solo se prueban con envíos y lecturas reales; sin variables solo se verifica
  que no simule éxito.
- **Las pantallas** en 360/768/1920 px, los dos idiomas y el teclado, salvo que se use un
  navegador. Si no, dejarlo como prueba manual.

## Prueba manual para la entrega

- 360px sin scroll horizontal; 768px y 1920px con el layout correcto.
- Cambio de idioma es/en: todo el texto cambia, nada queda en el otro idioma.
- Catálogo: filtros y `?categoria=` (válida e inválida).
- Teclado: Tab en orden lógico, foco visible, menú móvil.
- Formulario: errores de validación, envío sin endpoint (aviso) y con endpoint (enviado / error).
- WhatsApp: sin `whatsappNumber` no aparece ningún botón; con número, el CTA principal del hero y el de contacto.
- Con `prefers-reduced-motion` activado: el ñandutí y las animaciones quedan estáticas.
- Contador: en el pie, solo en el dominio de producción; en otros hosts solo lee.
- Catálogo en móvil: 4 apps y botón para expandir; al contraer vuelve al inicio de la sección.

## Formato del reporte

| Verificación | Resultado |
| --- | --- |
| `npx tsc --noEmit` | sin errores / N errores: … / no corrido (motivo) |
| `npm run lint` | … |
| `npm run test` | … |
| `npm run build` | … / no corrido (motivo) |
| Manual | pendiente para el usuario: … |

"No verificado" es una respuesta válida. "Pasó" solo si se corrió y se vio la salida.
