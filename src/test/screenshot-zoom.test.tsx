import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ScreenshotFrame } from "@/components/screenshot-frame";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { LanguageContext } from "@/hooks/use-language";

const shot = { src: "/proyectos/lumea/1.webp", alt: { es: "Inicio del día", en: "Day overview" } };

afterEach(cleanup);

describe("Captura ampliada", () => {
  it("abre al hacer clic y Esc cierra solo la captura, no el modal de abajo", async () => {
    render(
      <LanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
        <Dialog defaultOpen>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Capturas</DialogTitle>
            <ScreenshotFrame shot={shot} alt={shot.alt.es} shape="landscape" />
          </DialogContent>
        </Dialog>
      </LanguageContext.Provider>,
    );
    const trigger = screen.getByRole("button", { name: "Inicio del día" });

    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Inicio del día" })).toBeInTheDocument();

    fireEvent.keyDown(document.activeElement!, { key: "Escape" });

    expect(screen.queryByRole("dialog", { name: "Inicio del día" })).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Capturas" })).toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });
});
