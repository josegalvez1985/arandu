---
name: diagnosticar-error
description: Diagnóstico sistemático de un error en el sitio de ARANDU — ubicar si es el render/SSR o la hidratación de TanStack Start, la ruta, el copy de src/locales/ y los datos de src/lib/content.ts, el catálogo y su filtro ?categoria=, el formulario de contacto y VITE_CONTACT_API_URL (endpoint de Apps Script ausente o con error), el tipado estricto, ESLint/Prettier o el build — antes de corregir. Usar cuando el usuario diga "no funciona", "da error", "no carga", "no se ve", o pegue un error de consola, de tsc, de los tests o del build.
---

# Diagnosticar un error

Primero ubicar la capa y tener evidencia de la causa; después corregir.

## 1. Reproducir

Pedir: sección, pasos, mensaje exacto (consola, pestaña Network o terminal), idioma activo,
ancho de pantalla y si es `npm run dev` o el build (`npm run build` + `npm run preview`). Si es
posible, reproducirlo (`npm run dev`, `npm run test`, `npx tsc --noEmit`).

## 2. Mapa de síntomas

| Síntoma | Causa probable | Dónde mirar |
| --- | --- | --- |
| El formulario muestra un aviso y no envía | Esperado: no hay `VITE_CONTACT_API_URL` configurada. No simular éxito | `src/components/contact-form.tsx` (estado `ready`) |
| El envío da error siempre | Respuesta distinta de `{"ok": true}` (Apps Script responde 200 también ante fallos), endpoint caído o `DESTINATARIO` sin configurar | Pestaña Network; `apps-script/contacto.gs` y README, "Contacto" |
| Aviso "Google no verificó esta app" al autorizar | Esperado en un script propio | README, "Contacto" (paso 3) |
| El contador no aparece | Sin `VITE_FIREBASE_PROJECT_ID` o `VITE_FIREBASE_API_KEY`, fuera del dominio de producción (solo lee) o reglas sin publicar | `src/lib/visits.ts`; README, "Contador de visitas" |
| Un texto sale vacío o `undefined` en un idioma | Falta la clave en el idioma afectado | `src/locales/` (un archivo por idioma; `es.ts` es el tipo `Copy`) |
| El catálogo no muestra una app | `category` distinta de las de `categories`, o filtro activo | `demoApps`, `filterDemoApps`, `?categoria=` |
| `?categoria=x` muestra todas | Esperado: valor no soportado → "Todas" (`normalizeCategory`) | `src/lib/content.ts`, `src/routes/{-$lang}.tsx` |
| Ícono de una app falla | `icon` sin entrada en el mapa | `appIcons` en `src/components/app-catalog.tsx` |
| Error de hidratación (SSR ≠ cliente) | Lectura de `window`, `document` o `localStorage` durante el render | Moverla a `useEffect` (como `language-provider.tsx`) |
| Página de error genérica en SSR | Excepción en el render del servidor | `src/server.ts`, `src/lib/error-page.ts`, logs del terminal |
| Ruta nueva da 404 en dev | `routeTree.gen.ts` no regenerado o `createFileRoute("/x")` no coincide con el archivo | `npm run dev`; `src/routes/README.md` |
| Error TS "possibly undefined" al indexar | `noUncheckedIndexedAccess` | Manejar el `undefined`, no `!` a ciegas |
| Error TS con prop opcional `undefined` | `exactOptionalPropertyTypes` | Omitir la prop en vez de pasar `undefined` |
| Muchos errores `Delete ␍` en ESLint | CRLF en Windows (`core.autocrlf=true`, sin `.gitattributes`) | No es el bug; ver skill `validar-cambios` |
| `bun install` rechaza una versión recién publicada | `minimumReleaseAge` de 24 h en `bunfig.toml` | Esperar o pedir OK al usuario para una excepción |
| Scroll horizontal o textos cortados en móvil | Ancho fijo, texto en inglés más largo | Componente de la sección; probar 360px en los dos idiomas |

## 3. Aislar

- ¿Pasa en los dos idiomas o solo en uno? Si es en uno, casi siempre es `copy`.
- ¿Pasa en `npm run dev` y en el build (`npm run build` + `npm run preview`)?
- ¿Pasa en ventana privada (sin caché ni extensiones)?
- `git log -p <archivo>` para ver cuándo cambió.

## 4. Reportar

Causa (con evidencia: archivo:línea, mensaje, status), corrección propuesta, qué otras secciones
afecta y cómo verificarlo. Si la causa no está confirmada, decirlo. Lo que dependa de Apps Script o de Firebase
(fuera del repo) se reporta como pendiente para el usuario.
