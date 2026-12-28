---
name: base-de-datos
description: Estado y reglas de datos de ARANDU — no hay base de datos del sitio ni API; los datos son estáticos y tipados en src/lib/content.ts (aplicaciones, categorías, servicios). Las consultas de contacto llegan por correo (Apps Script) y el único dato persistido es el contador de visitas en Firestore (src/lib/visits.ts, firestore.rules). Usar antes de proponer persistir algo, crear un esquema o una migración, o al revisar que un modelo propuesto para la futura API NestJS coincida con los tipos del front.
---

# Base de datos

## Estado real

- **No hay base de datos del sitio, ORM, migraciones ni backend propio** en este repo. La API REST NestJS de
  ARANDU está planificada; motor y ubicación no están definidos. Firestore (proyecto Firebase) solo guarda el contador de visitas, con reglas en `firestore.rules`.
- Los datos viven en código:

  | Dato | Dónde | Tipo |
  | --- | --- | --- |
  | Aplicaciones del catálogo | `src/lib/content.ts` → `demoApps` | `DemoApp` |
  | Categorías | `src/lib/content.ts` → `categories` | `CategoryFilter` / `AppCategory` |
  | Servicios, valores, tipos de proyecto | `src/lib/content.ts` → `services`, `brandValues`, `projectTypes` | — |
  | Consulta de contacto (no se guarda en el sitio; llega por correo) | `src/lib/contact.ts`, `apps-script/contacto.gs` | `ContactFormValues` |
  | Contador de visitas (Firestore) | `src/lib/visits.ts`, `firestore.rules` | `visitas/total`, `visitas/AAAAMMDD` |

## Reglas

1. No crear migraciones, scripts SQL, ORM ni carpetas de base de datos en este repo sin que el
   usuario lo decida explícitamente (qué se persiste, dónde vive el backend, qué motor).
2. El modelo parte de los tipos del front: textos localizados (`LocalizedText` → columnas o tabla
   de traducciones por idioma, 21 en total), `category` y `projectType` con los mismos valores que el front
   (`CHECK` o catálogo), `playStoreUrl` opcional, `internal` para las apps de uso interno.
3. Lo que se calcula (por ejemplo, el filtro por categoría) no se guarda como columna.
4. Nunca ejecutar nada contra una base real; no poner cadenas de conexión ni credenciales en el
   repo ni en variables `VITE_*`, salvo la `apiKey` pública de Firebase del contador (`VITE_FIREBASE_API_KEY`), que hay que restringir.

## Checklist al proponer un modelo

- [ ] Confirmado con el usuario qué se persiste y dónde.
- [ ] Cada campo mapeado a su tipo en `content.ts` / `contact.ts`.
- [ ] Valores enumerados iguales a los del front.
- [ ] Impacto en el front descrito (qué deja de ser estático en `content.ts`).
