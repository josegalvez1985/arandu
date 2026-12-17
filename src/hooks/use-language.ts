import { createContext, useContext } from "react";

import type { Language } from "@/locales";

export interface LanguageContextValue {
  language: Language;
  /** Guarda la elección manual y navega a la URL de ese idioma (conserva ?categoria= y #ancla). */
  setLanguage: (language: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
