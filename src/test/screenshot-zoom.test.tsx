import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ScreenshotFrame } from "@/components/screenshot-frame";
import { LanguageContext } from "@/hooks/use-language";

const shot = { src: "/proyectos/demo/1.webp", alt: { es: "Pantalla de inicio", en: "Home screen" } };

describe("ScreenshotFrame ampliable", () => {
  it("abre la captura grande en un dialog y avisa el cambio", () => {
    const onZoomChange = vi.fn();
    render(
      <LanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
        <ScreenshotFrame shot={shot} alt="Pantalla de inicio" shape="portrait" onZoomChange={onZoomChange} />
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
