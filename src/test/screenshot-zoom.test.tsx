import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ScreenshotFrame } from "@/components/screenshot-frame";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { LanguageContext } from "@/hooks/use-language";

const shot = {
  src: "/proyectos/demo/1.webp",
  alt: { es: "Pantalla de inicio", en: "Home screen" },
};
const lumeaShot = {
  src: "/proyectos/lumea/1.webp",
  alt: { es: "Inicio del día", en: "Day overview" },
};

afterEach(cleanup);

describe("ScreenshotFrame ampliable", () => {
  it("abre la captura grande en un dialog y avisa el cambio", () => {
    const onZoomChange = vi.fn();
    render(
      <LanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
        <ScreenshotFrame
          shot={shot}
          alt="Pantalla de inicio"
          shape="portrait"
          onZoomChange={onZoomChange}
        />
      </LanguageContext.Provider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Ampliar captura: Pantalla de inicio" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog.querySelector("img")?.getAttribute("src")).toBe(shot.src);
    expect(onZoomChange).toHaveBeenLastCalledWith(true);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(onZoomChange).toHaveBeenLastCalledWith(false);
  });

  it("sin zoomable no hay botón", () => {
    render(
      <LanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
        <ScreenshotFrame shot={shot} alt="x" shape="landscape" zoomable={false} />
      </LanguageContext.Provider>,
    );
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("Captura ampliada", () => {
  it("abre al hacer clic y Esc cierra solo la captura, no el modal de abajo", async () => {
    render(
      <LanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
        <Dialog defaultOpen>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Capturas</DialogTitle>
            <ScreenshotFrame shot={lumeaShot} alt={lumeaShot.alt.es} shape="landscape" />
          </DialogContent>
        </Dialog>
      </LanguageContext.Provider>,
    );
    const trigger = screen.getByRole("button", { name: "Ampliar captura: Inicio del día" });

    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Inicio del día" })).toBeInTheDocument();

    fireEvent.keyDown(document.activeElement!, { key: "Escape" });

    expect(screen.queryByRole("dialog", { name: "Inicio del día" })).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Capturas" })).toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });
});
