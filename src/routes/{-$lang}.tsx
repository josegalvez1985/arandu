import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { HomePage } from "@/components/home-page";
import { buildHead } from "@/lib/seo";
import { defaultLanguage, isLanguage } from "@/locales";

// "/" = idioma predeterminado (es, también x-default); "/pt", "/gn", "/en"... = el resto.
export const Route = createFileRoute("/{-$lang}")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const category = search["categoria"];
    return typeof category === "string" && category.length > 0 ? { categoria: category } : {};
  },
  beforeLoad: ({ params, search }) => {
    const { lang } = params;
    if (lang === undefined) return;
    // "/es" no es una URL pública: el español vive en "/".
    if (lang === defaultLanguage) throw redirect({ to: "/{-$lang}", params: {}, search });
    if (!isLanguage(lang)) throw notFound();
  },
  head: ({ params }) => buildHead(isLanguage(params.lang) ? params.lang : defaultLanguage),
  component: HomePage,
});
