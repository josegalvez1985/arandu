import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { copy } from "@/lib/content";

const t = copy.es.contact;
const fetchMock = vi.fn();

// El endpoint se lee al importar el módulo: se reimporta en cada caso.
async function submit(endpoint: string) {
  vi.stubEnv("VITE_CONTACT_API_URL", endpoint);
  vi.resetModules();
  const { ContactForm } = await import("@/components/contact-form");
  const { LanguageContext } = await import("@/hooks/use-language");
  render(
    <LanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
      <ContactForm />
    </LanguageContext.Provider>,
  );
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fill(t.name, "Ana Prueba");
  fill(t.email, "ana@example.com");
  fill(t.projectType, "web");
  fill(t.message, "Necesito una plataforma web para pruebas.");
  fireEvent.click(screen.getByRole("button", { name: endpoint ? t.submitConnected : t.submit }));
}

const reply = (json: () => Promise<unknown>) => fetchMock.mockResolvedValue({ ok: true, json });

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("envío del formulario de contacto", () => {
  it("muestra enviado solo con { ok: true } y manda el JSON como texto plano", async () => {
    reply(async () => ({ ok: true }));
    await submit("https://example.test/exec");

    expect(await screen.findByText(t.sentTitle)).toBeInTheDocument();
    expect(screen.getByLabelText(t.name)).toHaveValue("");
    expect(screen.getByText(t.formNoteConnected)).toBeInTheDocument();
    expect(screen.queryByText(t.frontendBadge)).not.toBeInTheDocument();
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(init.headers).toEqual({ "Content-Type": "text/plain;charset=utf-8" });
    expect(JSON.parse(init.body as string)).toMatchObject({ name: "Ana Prueba", hp_trampa: "" });
  });

  it.each([
    ["{ ok: false } con HTTP 200", async () => ({ ok: false })],
    [
      "una respuesta que no es JSON",
      async () => {
        throw new SyntaxError("Unexpected token <");
      },
    ],
  ])("muestra error y conserva lo escrito ante %s", async (_case, json) => {
    reply(json);
    await submit("https://example.test/exec");

    expect(await screen.findByText(t.errorTitle)).toBeInTheDocument();
    expect(screen.getByLabelText(t.name)).toHaveValue("Ana Prueba");
  });

  it("sin endpoint no hace solicitudes", async () => {
    await submit("");

    expect(await screen.findByText(t.readyTitle)).toBeInTheDocument();
    expect(screen.queryByText(t.formNoteConnected)).not.toBeInTheDocument();
    expect(screen.getByText(t.frontendBadge)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
