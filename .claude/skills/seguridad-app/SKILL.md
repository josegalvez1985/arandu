---
name: seguridad-app
description: Checklist de seguridad defensiva del sitio de ARANDU — formulario de contacto (validación zod, envío a VITE_CONTACT_API_URL, sin éxito simulado), XSS y links externos, parámetro ?categoria=, SSR y página de error, secretos (VITE_* es público, .env fuera del repo), .gitignore y dependencias (npm, bunfig.toml). Usar al revisar cambios sensibles o cuando se pida una auditoría.
---

# Seguridad de ARANDU

Solo análisis defensivo sobre el repo. No leer `.env` ni `.env.*`; nunca copiar un secreto a un
informe.

## Estado actual

- Sitio público sin login, sesiones, usuarios ni roles. No hay base de datos del sitio: Firestore solo guarda el contador de visitas (`src/lib/visits.ts`, `firestore.rules`). No reportar esa ausencia
  como falla.
- La API REST NestJS de ARANDU no existe: lo que dependa de ella (validación del contacto en el
  servidor, rate limiting, anti-spam, CORS) es riesgo pendiente. Hoy el contacto lo cubre `apps-script/contacto.gs` (campo trampa, límite de envíos y validación propia).

## Formulario de contacto

- [ ] Validación en el cliente con `createContactSchema` (`src/lib/contact.ts`); recordar que es
      solo UX: el script de Apps Script vuelve a validar (`apps-script/contacto.gs`).
- [ ] Sin `VITE_CONTACT_API_URL` no se simula éxito (`contact-form.tsx`, estado `ready`).
- [ ] El cuerpo enviado tiene solo `name`, `email`, `company`, `projectType`, `message` y `hp_trampa` (vacío); sin
      tokens ni datos extra.
- [ ] El error mostrado al usuario es un texto de `copy`, no la respuesta cruda del servidor.

## Contador de visitas

- [ ] Solo suma 1 en `visitas/total` y en `visitas/AAAAMMDD`; las reglas (`firestore.rules`) no permiten listar, leer los diarios ni borrar.
- [ ] La API es pública: el número es aproximado y manipulable (aceptado; ver README).

## Front

- [ ] Sin `dangerouslySetInnerHTML` con datos del usuario o de URL (hoy solo en
      `src/components/ui/chart.tsx`, shadcn, con CSS estático).
- [ ] Sin `href`/`src` armados con texto del usuario (`javascript:`). `playStoreUrl` y
      `socialLinks` vienen de `content.ts`, no del usuario.
- [ ] Links externos con `target="_blank"` + `rel="noreferrer"`.
- [ ] `?categoria=` solo se usa tras `normalizeCategory` (valores conocidos).
- [ ] La página de error SSR (`src/server.ts`, `src/lib/error-page.ts`) no expone stack ni
      mensajes internos al visitante.
- [ ] Módulos de servidor marcados como tales (`*.server.ts` o
      `@tanstack/react-start/server-only`; ESLint prohíbe `server-only`).

## Secretos y configuración

- [ ] Las variables `VITE_*` van al bundle y son **públicas**. Nunca una clave privada en ellas. La `apiKey` de Firebase es identificador público: restringirla a Firestore y a los dominios (pendiente).
- [ ] **Hallazgo abierto:** `.gitignore` no excluye `.env` ni `.env.*`. Agregarlo es un cambio de
      configuración: pedir OK al usuario.
- [ ] Ningún secreto en el repo ni en informes.

## Dependencias

- [ ] `npm audit` sin altas ni críticas nuevas (no corrido en esta skill).
- [ ] `bunfig.toml` mantiene `minimumReleaseAge` (24 h); cada excepción se confirma con el usuario.
- [ ] Dependencia nueva justificada y mantenida; sin aprobación no se agrega.

## Formato del informe

Hallazgos por severidad (**crítico / alto / medio / bajo**), cada uno con archivo:línea,
escenario de abuso concreto, impacto y mitigación. Separar "riesgo de lo implementado hoy" de
"riesgo al implementar la API de contacto".
