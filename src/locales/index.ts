// Registro de idiomas activos. Para sumar uno: crear src/locales/<code>.ts (tipado como `Copy`),
// importarlo acá y agregarlo a `dictionaries`. Sus metadatos ya están en `src/lib/languages.ts`.
import { languageCatalog, type LanguageCode, type LanguageMeta } from "@/lib/languages";

import { ar } from "./ar";
import { de } from "./de";
import { en } from "./en";
import { es, type Copy } from "./es";
import { fr } from "./fr";
import { gn } from "./gn";
import { he } from "./he";
import { hi } from "./hi";
import { id } from "./id";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { nl } from "./nl";
import { pl } from "./pl";
import { pt } from "./pt";
import { ru } from "./ru";
import { th } from "./th";
import { tr } from "./tr";
import { uk } from "./uk";
import { vi } from "./vi";
import { zh } from "./zh";

export type { Copy };

export const dictionaries = { es, en, pt, gn, ar, de, fr, he, hi, id, it, ja, ko, nl, pl, ru, th, tr, uk, vi, zh } satisfies Partial<Record<LanguageCode, Copy>>;

export type Language = keyof typeof dictionaries;

/** Idioma de la raíz "/" y de `x-default`. */
export const defaultLanguage: Language = "es";
/** Idioma al que cae `t()` cuando falta un texto y el de la detección sin coincidencia. */
export const fallbackLanguage: Language = "en";

export const copy: Record<Language, Copy> = dictionaries;

export interface LanguageInfo extends LanguageMeta {
  code: Language;
}

export const languages: readonly LanguageInfo[] = (Object.keys(dictionaries) as Language[]).map((code) => ({
  code,
  ...languageCatalog[code],
}));

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(dictionaries, value);
}

/** Ruta pública de cada idioma: "/" para el predeterminado, "/pt/" para el resto. */
export function languagePath(language: Language): string {
  return language === defaultLanguage ? "/" : `/${language}/`;
}
