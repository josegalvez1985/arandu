import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/home-page";
import { seo, siteUrl, socialLinks } from "@/lib/content";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const category = search["categoria"];
    return typeof category === "string" && category.length > 0 ? { categoria: category } : {};
  },
  head: () => {
    const image = `${siteUrl}${seo.image}`;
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
          description: seo.description,
          address: { "@type": "PostalAddress", addressCountry: "PY" },
          areaServed: "Worldwide",
          knowsAbout: seo.knowsAbout,
          availableLanguage: ["es", "en"],
          ...(socialLinks.length > 0 ? { sameAs: socialLinks.map((link) => link.href) } : {}),
        },
        {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          url: `${siteUrl}/`,
          name: seo.siteName,
          inLanguage: ["es", "en"],
          publisher: { "@id": `${siteUrl}/#organization` },
        },
      ],
    };
    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { property: "og:title", content: seo.shareTitle },
        { property: "og:description", content: seo.shareDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${siteUrl}/` },
        { property: "og:site_name", content: seo.siteName },
        { property: "og:locale", content: "es_PY" },
        { property: "og:locale:alternate", content: "en_US" },
        { property: "og:image", content: image },
        { property: "og:image:secure_url", content: image },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: seo.imageWidth },
        { property: "og:image:height", content: seo.imageHeight },
        { property: "og:image:alt", content: seo.imageAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: seo.shareTitle },
        { name: "twitter:description", content: seo.shareDescription },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: seo.imageAlt },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/` }],
      // JSON.stringify de datos propios (sin HTML de usuario); "<" se escapa por seguridad.
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        },
      ],
    };
  },
  component: HomePage,
});
