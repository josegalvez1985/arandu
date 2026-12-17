import { describe, expect, it } from "vitest";

import { createContactSchema, type ContactFormValues } from "@/lib/contact";
import { buildWhatsappUrl, copy, demoApps, filterDemoApps, normalizeCategory } from "@/lib/content";

const validContact: ContactFormValues = {
  name: "Jose Galvez",
  email: "jose@example.com",
  company: "ARANDU",
  projectType: "web",
  message: "Necesito una plataforma web para mi organización.",
};

const schema = createContactSchema(copy.es.contact.validation);

describe("ARANDU application catalog", () => {
  it("keeps every demo application visible under Todas", () => {
    expect(filterDemoApps("all")).toHaveLength(demoApps.length);
  });

  it("returns only applications from the selected category", () => {
    const result = filterDemoApps("music");

    expect(result.length).toBeGreaterThan(0);
    expect(result.every((app) => app.category === "music")).toBe(true);
  });

  it("falls back to Todas for an unsupported URL filter", () => {
    expect(normalizeCategory("not-a-category")).toBe("all");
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
});
