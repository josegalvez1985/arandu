import { fallbackLanguage, isLanguage, type Language } from "@/locales";

const STORAGE_KEY = "arandu.language";

/** Elige el primer idioma de `preferred` (p. ej. `navigator.languages`) que el sitio soporta; si no, en. */
export function detectLanguage(preferred: readonly string[]): Language {
  for (const tag of preferred) {
    const primary = tag.trim().toLowerCase().split("-")[0];
    if (isLanguage(primary)) return primary;
  }
  return fallbackLanguage;
}

const CRAWLER_PATTERN =
  /googlebot|google-inspectiontool|googleother|bingbot|duckduckbot|yandex(bot|images)|baiduspider|applebot|facebookexternalhit|twitterbot|linkedinbot/i;

/** Rastreadores de buscadores y vistas previas: deben quedarse en la URL que pidieron. */
export function isCrawler(userAgent: string): boolean {
  return CRAWLER_PATTERN.test(userAgent);
}

/** Idioma elegido a mano por el visitante (localStorage), o null. Solo en el cliente. */
export function readStoredLanguage(): Language | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(value) ? value : null;
  } catch {
    return null;
  }
}

export function storeLanguage(language: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // localStorage bloqueado: la elección vale solo para esta visita.
  }
}
