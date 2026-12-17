// Metadatos de TODOS los idiomas previstos para el sitio, estén traducidos o no.
// Un idioma queda activo cuando tiene diccionario registrado en `src/locales/index.ts`.
export interface LanguageMeta {
  /** Nombre en el propio idioma, para el selector. */
  name: string;
  dir: "ltr" | "rtl";
  /** Etiqueta BCP-47 para `<html lang>`, `hreflang` e `inLanguage`. */
  htmlLang: string;
  /** `og:locale` (formato `idioma_PAIS`). */
  ogLocale: string;
}

export const languageCatalog = {
  es: { name: "Español", dir: "ltr", htmlLang: "es", ogLocale: "es_PY" },
  en: { name: "English", dir: "ltr", htmlLang: "en", ogLocale: "en_US" },
  pt: { name: "Português", dir: "ltr", htmlLang: "pt-BR", ogLocale: "pt_BR" },
  gn: { name: "Avañe'ẽ", dir: "ltr", htmlLang: "gn", ogLocale: "gn_PY" },
  // Previstos para fases siguientes (falta el diccionario en src/locales/).
  fr: { name: "Français", dir: "ltr", htmlLang: "fr", ogLocale: "fr_FR" },
  de: { name: "Deutsch", dir: "ltr", htmlLang: "de", ogLocale: "de_DE" },
  it: { name: "Italiano", dir: "ltr", htmlLang: "it", ogLocale: "it_IT" },
  nl: { name: "Nederlands", dir: "ltr", htmlLang: "nl", ogLocale: "nl_NL" },
  pl: { name: "Polski", dir: "ltr", htmlLang: "pl", ogLocale: "pl_PL" },
  ru: { name: "Русский", dir: "ltr", htmlLang: "ru", ogLocale: "ru_RU" },
  uk: { name: "Українська", dir: "ltr", htmlLang: "uk", ogLocale: "uk_UA" },
  tr: { name: "Türkçe", dir: "ltr", htmlLang: "tr", ogLocale: "tr_TR" },
  ar: { name: "العربية", dir: "rtl", htmlLang: "ar", ogLocale: "ar_AR" },
  he: { name: "עברית", dir: "rtl", htmlLang: "he", ogLocale: "he_IL" },
  hi: { name: "हिन्दी", dir: "ltr", htmlLang: "hi", ogLocale: "hi_IN" },
  zh: { name: "中文", dir: "ltr", htmlLang: "zh-Hans", ogLocale: "zh_CN" },
  ja: { name: "日本語", dir: "ltr", htmlLang: "ja", ogLocale: "ja_JP" },
  ko: { name: "한국어", dir: "ltr", htmlLang: "ko", ogLocale: "ko_KR" },
  id: { name: "Bahasa Indonesia", dir: "ltr", htmlLang: "id", ogLocale: "id_ID" },
  vi: { name: "Tiếng Việt", dir: "ltr", htmlLang: "vi", ogLocale: "vi_VN" },
  th: { name: "ไทย", dir: "ltr", htmlLang: "th", ogLocale: "th_TH" },
} as const satisfies Record<string, LanguageMeta>;

export type LanguageCode = keyof typeof languageCatalog;
