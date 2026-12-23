import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  rootRouteId,
  RouterProvider,
} from "@tanstack/react-router";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/components/language-provider";
import { useLanguage } from "@/hooks/use-language";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["/pt", "/gn", "/en"])("matches the language route %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes(path).at(-1)?.routeId).toBe("/{-$lang}");
  });
});

// Router mínimo con la misma ruta opcional: solo se prueba la detección de LanguageProvider.
describe("detección de idioma en /", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  function Probe() {
    return <p>idioma: {useLanguage().language}</p>;
  }

  async function visit(userAgent: string) {
    vi.spyOn(window.navigator, "userAgent", "get").mockReturnValue(userAgent);
    vi.spyOn(window.navigator, "languages", "get").mockReturnValue(["en-US"]);
    const rootRoute = createRootRoute();
    const home = createRoute({
      getParentRoute: () => rootRoute,
      path: "/{-$lang}",
      component: () => (
        <LanguageProvider>
          <Probe />
        </LanguageProvider>
      ),
    });
    const router = createRouter({
      routeTree: rootRoute.addChildren([home]),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    render(<RouterProvider router={router} />);
    await screen.findByText(/idioma:/);
    return router;
  }

  it("un navegador en-US va a /en", async () => {
    const router = await visit(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0.0.0 Safari/537.36",
    );

    await waitFor(() => expect(router.state.location.pathname).toMatch(/^\/en\/?$/));
    expect(await screen.findByText("idioma: en")).toBeInTheDocument();
  });

  it("Googlebot en en-US se queda en / y en español", async () => {
    const router = await visit(
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    );

    expect(router.state.location.pathname).toBe("/");
    expect(screen.getByText("idioma: es")).toBeInTheDocument();
    expect(document.documentElement.lang).toMatch(/^es/);
  });
});
