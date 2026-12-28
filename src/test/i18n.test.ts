import { describe, expect, it } from "vitest";

import { demoApps, services, brandValues, categories, projectTypes } from "@/lib/content";
import { plural, t, type LocalizedText } from "@/lib/i18n";
import { detectLanguage, isCrawler } from "@/lib/language-detect";
import { languageCatalog } from "@/lib/languages";
import { copy, dictionaries, isLanguage, languagePath, languages, type Language } from "@/locales";

// Las formas plurales varían por idioma (solo `other` es obligatoria): se comparan como una hoja.
const pluralPaths = new Set(["apps.results"]);

function keyPaths(value: unknown, prefix = ""): string[] {
  if (pluralPaths.has(prefix)) return [prefix];
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`];
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

describe("locales", () => {
  const reference = keyPaths(copy.es).sort();

  for (const language of Object.keys(dictionaries) as Language[]) {
    it(`${language} tiene las mismas claves (y largo de listas) que es`, () => {
      expect(keyPaths(copy[language]).sort()).toEqual(reference);
    });

    it(`${language} no deja textos vacíos (salvo glosas del guaraní)`, () => {
      const empty = keyPaths(copy[language]).filter((path) => {
        const value = path.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], copy[language]);
        return value === "";
      });
      expect(empty.filter((path) => path !== "footer.farewellGloss")).toEqual([]);
    });
  }

  it("están registrados los 21 idiomas del catálogo", () => {
    expect(Object.keys(dictionaries).sort()).toEqual(Object.keys(languageCatalog).sort());
    expect(languages).toHaveLength(21);
  });

  it("las formas plurales tienen other con {count} (o texto fijo) y solo categorías válidas", () => {
    for (const language of Object.keys(dictionaries) as Language[]) {
      const forms = copy[language].apps.results;
      expect(forms.other, language).toBeTruthy();
      expect(Object.keys(forms).every((key) => ["zero", "one", "two", "few", "many", "other"].includes(key)), language).toBe(true);
    }
  });

  it("cada idioma activo tiene metadatos y el predeterminado es es", () => {
    for (const { code } of languages) expect(languageCatalog[code].htmlLang).not.toBe("");
    expect(languagePath("es")).toBe("/");
    expect(languagePath("pt")).toBe("/pt/");
    expect(isLanguage("gn")).toBe(true);
    expect(isLanguage("fr")).toBe(true);
    expect(isLanguage("xx")).toBe(false);
    expect(languageCatalog.ar.dir).toBe("rtl");
    expect(languageCatalog.he.dir).toBe("rtl");
  });

  it("los textos de datos tienen los 21 idiomas", () => {
    const texts: LocalizedText[] = [
      ...categories.map((item) => item.label),
      ...projectTypes.map((item) => item.label),
      ...brandValues.flatMap((item) => [item.title, item.description]),
      ...services.flatMap((item) => [item.title, item.description, ...item.features]),
      ...demoApps.flatMap((app) => [
        app.name,
        app.description,
        app.platform,
        ...(app.screenshots?.map((shot) => shot.alt) ?? []),
        ...(app.showcase ? [app.showcase.title, app.showcase.description, ...app.showcase.points.flatMap((p) => [p.title, p.text])] : []),
      ]),
    ];
    const codes = Object.keys(languageCatalog) as Language[];
    for (const text of texts) {
      for (const code of codes) expect(text[code]?.trim(), `${code}: ${text.es}`).toBeTruthy();
    }
  });
});

describe("t()", () => {
  const text: LocalizedText = { es: "hola", en: "hello", pt: "olá" };

  it("devuelve el idioma pedido si existe", () => {
    expect(t(text, "pt")).toBe("olá");
    expect(t(text, "es")).toBe("hola");
  });

  it("cae a en cuando falta el idioma", () => {
    expect(t(text, "gn")).toBe("hello");
  });

  it("cae a es cuando falta en", () => {
    expect(t({ es: "hola", en: "" }, "gn")).toBe("hola");
  });
});

describe("detectLanguage()", () => {
  it.each([
    [["es-PY"], "es"],
    [["es-AR", "en"], "es"],
    [["pt-BR"], "pt"],
    [["gn"], "gn"],
    [["fr-FR"], "fr"],
    [["sw-KE", "pt-PT"], "pt"],
    [["zh-TW"], "zh"],
    [["sw-KE"], "en"],
    [[], "en"],
  ] as const)("%j -> %s", (preferred, expected) => {
    expect(detectLanguage(preferred)).toBe(expected);
  });
});

describe("isCrawler()", () => {
  it.each([
    [
      "Googlebot móvil",
      "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      true,
    ],
    [
      "Googlebot escritorio",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Googlebot/2.1; +http://www.google.com/bot.html) Chrome/130.0.0.0 Safari/537.36",
      true,
    ],
    [
      "Chrome Android",
      "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36",
      false,
    ],
    [
      "Safari iOS",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
      false,
    ],
    [
      "teléfono Cubot",
      "Mozilla/5.0 (Linux; Android 11; CUBOT NOTE 20) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.45 Mobile Safari/537.36",
      false,
    ],
  ])("%s", (_name, userAgent, expected) => {
    expect(isCrawler(userAgent)).toBe(expected);
  });
});

describe("plural()", () => {
  it("es: 1 singular, 2 plural", () => {
    expect(plural(copy.es.apps.results, 1, "es")).toBe("1 aplicación");
    expect(plural(copy.es.apps.results, 2, "es")).toBe("2 aplicaciones");
  });

  it("ru: one, few, many y one en 21", () => {
    const forms = copy.ru.apps.results;
    expect(plural(forms, 1, "ru")).toBe("1 приложение");
    expect(plural(forms, 3, "ru")).toBe("3 приложения");
    expect(plural(forms, 5, "ru")).toBe("5 приложений");
    expect(plural(forms, 21, "ru")).toBe("21 приложение");
  });

  it("ar: usa las seis categorías", () => {
    const forms = copy.ar.apps.results;
    const pick = (n: number) => plural(forms, n, "ar");
    expect(pick(1)).toBe("تطبيق واحد");
    expect(pick(2)).toBe("تطبيقان");
    expect(pick(3)).toContain("تطبيقات");
    expect(pick(11)).toContain("تطبيقًا");
    expect(pick(100)).toContain("تطبيق");
    expect(new Intl.PluralRules("ar").select(0)).toBe("zero");
    expect(pick(0)).toContain("0");
  });

  it("ko: el número va después del sustantivo", () => {
    expect(plural(copy.ko.apps.results, 8, "ko")).toBe("애플리케이션 8개");
  });

  it("featured.screenshotsLabel lleva {name} en todos los idiomas", () => {
    for (const language of Object.keys(dictionaries) as Language[]) {
      expect(copy[language].featured.screenshotsLabel, language).toContain("{name}");
    }
  });
});
