import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/home-page";
import { siteUrl } from "@/lib/content";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const category = search["categoria"];
    return typeof category === "string" && category.length > 0 ? { categoria: category } : {};
  },
  head: () => ({
    meta: [
      { title: "ARANDU — Tecnología creada en Paraguay para el mundo" },
      {
        name: "description",
        content:
          "Desarrollamos aplicaciones, productos digitales y soluciones de software para personas y organizaciones, desde Paraguay para el mundo.",
      },
      { property: "og:title", content: "ARANDU — Tecnología creada en Paraguay para el mundo" },
      {
        property: "og:description",
        content: "Aplicaciones, productos digitales y soluciones de software con visión internacional.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }],
  }),
  component: HomePage,
});
