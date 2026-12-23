import { useNavigate, useParams } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, type ReactNode } from "react";

import { LanguageContext } from "@/hooks/use-language";
import {
  detectLanguage,
  isCrawler,
  readStoredLanguage,
  storeLanguage,
} from "@/lib/language-detect";
import { languageCatalog } from "@/lib/languages";
import { defaultLanguage, isLanguage, type Language } from "@/locales";

/** El idioma sale de la URL (`/{-$lang}`): sin segmento = idioma predeterminado. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const { lang } = useParams({ strict: false });
  const language: Language = isLanguage(lang) ? lang : defaultLanguage;
  const navigate = useNavigate();

  const goTo = useCallback(
    (target: Language, replace: boolean) =>
      navigate({
        to: "/{-$lang}",
        params: { lang: target === defaultLanguage ? undefined : target },
        search: (previous) => previous,
        hash: true,
        replace,
      }),
    [navigate],
  );

  useEffect(() => {
    const { dir, htmlLang } = languageCatalog[language];
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = dir;
  }, [language]);

  // Primera visita a "/" sin idioma elegido a mano: usar el idioma del navegador (si no hay coincidencia, en).
  // Nunca redirige si la URL ya trae idioma. Sitio estático: no hay servidor que geolocalice.
  // Tampoco a rastreadores: navegan en en-US e indexarían "/" como inglés.
  useEffect(() => {
    if (lang !== undefined || readStoredLanguage() !== null) return;
    if (isCrawler(window.navigator.userAgent)) return;
    const detected = detectLanguage(window.navigator.languages ?? [window.navigator.language]);
    if (detected !== defaultLanguage) void goTo(detected, true);
    // Solo al cargar: los cambios de idioma posteriores pasan por setLanguage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage: (next: Language) => {
        storeLanguage(next);
        void goTo(next, false);
      },
    }),
    [language, goTo],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
