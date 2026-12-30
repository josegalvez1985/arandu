import { cleanup, render, screen, within } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppCatalog } from "@/components/app-catalog";
import { LanguageContext } from "@/hooks/use-language";
import { createContactSchema, type ContactFormValues } from "@/lib/contact";
import { buildWhatsappUrl, copy, demoApps, filterDemoApps, getShowcaseSlides, normalizeCategory, whatsappNumber } from "@/lib/content";

const validContact: ContactFormValues = {
  name: "Jose Galvez",
  email: "jose@example.com",
  company: "ARANDU",
  projectType: "web",
  message: "Necesito una plataforma web para mi organización.",
};

const schema = createContactSchema(copy.es.contact.validation);

const router = vi.hoisted(() => ({ categoria: "all" }));
vi.mock("@tanstack/react-router", () => ({
  useSearch: () => router,
  useNavigate: () => () => {},
}));

describe("ARANDU catalog cards", () => {
  afterEach(cleanup);

  const renderCard = (categoria: string, name: string) => {
    router.categoria = categoria;
    render(
      createElement(
        LanguageContext.Provider,
        { value: { language: "es", setLanguage: () => {} } },
        createElement(AppCatalog),
      ),
    );
    return within(screen.getByRole("heading", { name }).closest("article")!);
  };

  it("shows the pending stores label next to the Lubrimesys website link", () => {
    const card = renderCard("automotive", "Lubrimesys");

    expect(card.getByText(copy.es.apps.pendingStores)).toBeInTheDocument();
    expect(card.getByRole("link", { name: copy.es.apps.visitWebsite })).toHaveAttribute(
      "href",
      "https://lubrimec-sys.arandupy.workers.dev/",
    );
  });

  it("does not show it on Lumea", () => {
    const card = renderCard("business", "Lumea");

    expect(card.queryByText(copy.es.apps.pendingStores)).not.toBeInTheDocument();
  });
});

describe("ARANDU application catalog", () => {
  it("keeps every application visible under Todas", () => {
    expect(filterDemoApps("all")).toHaveLength(demoApps.length);
  });

  it("returns only applications from the selected category", () => {
    const result = filterDemoApps("music");

    expect(result.length).toBeGreaterThan(0);
    expect(result.every((app) => app.category === "music")).toBe(true);
  });

  it("returns only education applications, including Juventud con Valores", () => {
    const result = filterDemoApps("education");

    expect(result.length).toBeGreaterThan(0);
    expect(result.every((app) => app.category === "education")).toBe(true);
    expect(result.some((app) => app.id === "juventud-con-valores")).toBe(true);
  });

  it("includes at least one real application with a Google Play link", () => {
    expect(demoApps.some((app) => app.playStoreUrl)).toBe(true);
  });

  it("falls back to Todas for an unsupported URL filter", () => {
    expect(normalizeCategory("not-a-category")).toBe("all");
  });
});

describe("ARANDU project screenshots", () => {
  const withShots = demoApps.filter((app) => app.screenshots);

  it("gives every project with screenshots exactly 4, with alt text and its own folder", () => {
    expect(withShots.length).toBeGreaterThan(0);
    for (const app of withShots) {
      expect(app.screenshots).toHaveLength(4);
      for (const shot of app.screenshots ?? []) {
        expect(shot.alt.es.trim()).not.toBe("");
        expect(shot.alt.en.trim()).not.toBe("");
        expect(shot.src.startsWith(`/proyectos/${app.id}/`)).toBe(true);
      }
    }
  });

  it("allows at most one featured app, and it must be real", () => {
    const featured = demoApps.filter((app) => app.featured);
    expect(featured.length).toBeLessThanOrEqual(1);
    expect(featured.every((app) => app.screenshots)).toBe(true);
  });

  it("gives every application a hex gradient (accent and accentEnd) for its card header", () => {
    expect(demoApps.every((app) => /^#[0-9a-f]{6}$/i.test(app.accent) && /^#[0-9a-f]{6}$/i.test(app.accentEnd))).toBe(true);
  });

  it("provides es and en text for every showcase", () => {
    for (const app of demoApps.filter((item) => item.showcase)) {
      const { title, description, points } = app.showcase!;
      for (const text of [title, description, ...points.flatMap((p) => [p.title, p.text])]) {
        expect(text.es.trim()).not.toBe("");
        expect(text.en.trim()).not.toBe("");
      }
    }
  });

  it("builds showcase slides from real apps with screenshots, featured first", () => {
    const slides = getShowcaseSlides();
    expect(slides.length).toBeGreaterThan(0);
    expect(slides.every((app) => app.screenshots)).toBe(true);
    expect(slides[0]?.featured).toBe(true);
    const base = demoApps.find((app) => app.screenshots && !app.featured);
    const featured = demoApps.find((app) => app.featured);
    if (base && featured) expect(getShowcaseSlides([base, featured]).map((app) => app.id)).toEqual([featured.id, base.id]);
  });

  it("keeps the featured copy keys identical in es and en", () => {
    expect(Object.keys(copy.es.featured).sort()).toEqual(Object.keys(copy.en.featured).sort());
  });
});

describe("ARANDU contact validation", () => {
  it("accepts a complete project enquiry", () => {
    expect(schema.safeParse(validContact).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    const result = schema.safeParse({ ...validContact, email: "invalid-email" });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(copy.es.contact.validation.email);
  });

  it("requires a project type", () => {
    const result = schema.safeParse({ ...validContact, projectType: "" });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(copy.es.contact.validation.projectType);
  });

  it("requires at least twenty characters in the message", () => {
    const result = schema.safeParse({ ...validContact, message: "Muy breve" });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(copy.es.contact.validation.message);
  });
});

describe("ARANDU WhatsApp link", () => {
  it("returns no link while the number is not configured", () => {
    expect(buildWhatsappUrl(null)).toBeNull();
    expect(buildWhatsappUrl("")).toBeNull();
  });

  it("builds a wa.me link from an international number", () => {
    expect(buildWhatsappUrl("595981123456")).toBe("https://wa.me/595981123456");
  });

  it("uses the configured ARANDU number", () => {
    expect(buildWhatsappUrl(whatsappNumber)).toBe("https://wa.me/595986103839");
  });
});
