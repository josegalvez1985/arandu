import { phone, seo, siteUrl, socialLinks } from "@/lib/content";
import { languageCatalog } from "@/lib/languages";
import { copy, defaultLanguage, languagePath, languages, type Language } from "@/locales";

export function languageUrl(language: Language): string {
  return `${siteUrl}${languagePath(language)}`;
}

/** `<head>` de la home para un idioma: SEO traducido, canonical y hreflang de todos los idiomas. */
export function buildHead(language: Language) {
  const t = copy[language].seo;
  const meta = languageCatalog[language];
  const image = `${siteUrl}${seo.image}`;
  const url = languageUrl(language);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: seo.siteName,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon-512.png`,
        image,
        description: t.description,
        telephone: phone.tel,
        address: { "@type": "PostalAddress", addressCountry: "PY" },
        areaServed: "Worldwide",
        knowsAbout: t.knowsAbout,
        availableLanguage: languages.map((item) => item.htmlLang),
        ...(socialLinks.length > 0 ? { sameAs: socialLinks.map((link) => link.href) } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url,
        name: seo.siteName,
        inLanguage: meta.htmlLang,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { property: "og:title", content: t.shareTitle },
      { property: "og:description", content: t.shareDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: seo.siteName },
      { property: "og:locale", content: meta.ogLocale },
      ...languages
        .filter((item) => item.code !== language)
        .map((item) => ({ property: "og:locale:alternate", content: item.ogLocale })),
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: seo.imageWidth },
      { property: "og:image:height", content: seo.imageHeight },
      { property: "og:image:alt", content: t.imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: t.shareTitle },
      { name: "twitter:description", content: t.shareDescription },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: t.imageAlt },
    ],
    links: [
      { rel: "canonical", href: url },
      ...languages.map((item) => ({ rel: "alternate", hrefLang: item.htmlLang, href: languageUrl(item.code) })),
      { rel: "alternate", hrefLang: "x-default", href: languageUrl(defaultLanguage) },
    ],
    // JSON.stringify de datos propios (sin HTML de usuario); "<" se escapa por seguridad.
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      },
    ],
  };
}
