## Architecture

- Keep the corporate experience in the TanStack Start home route and centralize bilingual copy plus replaceable demo application records in `src/lib/content.ts`, so new applications and categories do not require layout changes.
- Keep contact delivery behind the optional `VITE_CONTACT_API_URL` integration until ARANDU's NestJS REST API is available; never simulate a successful submission when no endpoint is configured.
