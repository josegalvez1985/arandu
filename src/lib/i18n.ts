import { languageCatalog, type LanguageCode } from "@/lib/languages";
import { fallbackLanguage, defaultLanguage, type Language } from "@/locales";
import type { PluralForms } from "@/locales/es";

/** Texto de datos (apps, servicios, alts...): es y en obligatorios, el resto opcional. */
export type LocalizedText = { es: string; en: string } & Partial<Record<Exclude<LanguageCode, "es" | "en">, string>>;

/** Devuelve el texto en `language`; si falta cae a en y, si tampoco está, a es. */
export function t(text: LocalizedText, language: Language): string {
  const byCode: Partial<Record<LanguageCode, string>> = text;
  return byCode[language] || byCode[fallbackLanguage] || byCode[defaultLanguage] || "";
}

/** Elige la forma plural de `forms` para `count` según las reglas del idioma y reemplaza `{count}`. */
export function plural(forms: PluralForms, count: number, language: Language): string {
  const category = new Intl.PluralRules(languageCatalog[language].htmlLang).select(count);
  return (forms[category] ?? forms.other).replace("{count}", new Intl.NumberFormat(languageCatalog[language].htmlLang).format(count));
}
