import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const fetchMock = vi.fn();
const total = { ok: true, json: async () => ({ fields: { count: { integerValue: "7" } } }) };

// Módulo recién importado = página recargada.
async function load(hostname = "www.arandupy.shop") {
  vi.resetModules();
  const { loadVisits } = await import("@/lib/visits");
  return loadVisits(hostname);
}

const commits = () => fetchMock.mock.calls.filter(([url]) => String(url).includes(":commit"));

beforeEach(() => {
  window.sessionStorage.clear();
  fetchMock.mockReset().mockResolvedValue(total);
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("VITE_FIREBASE_PROJECT_ID", "proyecto-de-prueba");
  vi.stubEnv("VITE_FIREBASE_API_KEY", "clave-de-prueba");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("contador de visitas", () => {
  it("sin configuración no hace solicitudes", async () => {
    vi.stubEnv("VITE_FIREBASE_PROJECT_ID", "");
    expect(await load()).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("suma una sola vez por sesión", async () => {
    vi.resetModules();
    const { loadVisits } = await import("@/lib/visits");
    await Promise.all([loadVisits("www.arandupy.shop"), loadVisits("www.arandupy.shop")]);
    expect(await load("arandupy.shop")).toBe(7);

    expect(commits()).toHaveLength(1);
    const { writes } = JSON.parse(commits()[0]?.[1].body as string);
    expect(writes).toHaveLength(2);
  });

  it("no marca la sesión si falla el envío", async () => {
    fetchMock.mockRejectedValueOnce(new Error("red"));
    await load();
    await load();
    expect(commits()).toHaveLength(2);
  });

  it("fuera de producción solo lee", async () => {
    expect(await load("localhost")).toBe(7);
    expect(commits()).toHaveLength(0);
  });

  it("devuelve null si falla la lectura", async () => {
    fetchMock.mockResolvedValue({ ok: false });
    expect(await load()).toBeNull();
  });
});
