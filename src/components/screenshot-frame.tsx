import { useState, type CSSProperties } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLanguage } from "@/hooks/use-language";
import { copy, type Screenshot, type ScreenshotShape } from "@/lib/content";
import { cn } from "@/lib/utils";

interface ScreenshotFrameProps {
  shot: Screenshot;
  alt: string;
  shape: ScreenshotShape;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
  /** false = captura sin ampliar al hacer click. */
  zoomable?: boolean;
  /** Avisa cuando se abre/cierra la vista ampliada (p. ej. para pausar el carrusel). */
  onZoomChange?: (open: boolean) => void;
}

// Marco de teléfono (portrait) o de ventana (landscape) hecho solo con CSS. Al hacer click se abre
// la captura completa en un modal.
export function ScreenshotFrame({
  shot,
  alt,
  shape,
  className,
  style,
  eager,
  zoomable = true,
  onZoomChange,
}: ScreenshotFrameProps) {
  const { language } = useLanguage();
  const t = copy[language].featured;
  const [zoomed, setZoomed] = useState(false);
  const width = shape === "landscape" ? 1600 : 720;
  const height = shape === "landscape" ? 762 : 1351;

  const setOpen = (next: boolean) => {
    setZoomed(next);
    onZoomChange?.(next);
  };

  const img = (
    <img
      src={shot.src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );

  const frameClass = cn(
    "overflow-hidden border border-on-dark/20 bg-black shadow-2xl shadow-black/50",
    // Capturas de escritorio típicas (~2.1:1); 2.1 conserva más contexto útil que 16:9/16:10.
    shape === "landscape" ? "aspect-[210/100] rounded-2xl" : "aspect-[810/1520] rounded-[2rem]",
    className,
  );

  if (!zoomable) {
    return (
      <div className={frameClass} style={style}>
        {img}
      </div>
    );
  }

  return (
    <div className={frameClass} style={style}>
      <Dialog open={zoomed} onOpenChange={setOpen}>
        {/* DialogTrigger: al cerrar, el foco vuelve a la miniatura. */}
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={t.zoomScreenshot.replace("{alt}", alt)}
            className="block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-spark"
          >
            {img}
          </button>
        </DialogTrigger>
        <DialogContent
          closeLabel={t.closeZoom}
          className="on-dark-scope w-max max-w-[95vw] gap-0 rounded-2xl border-on-dark/10 bg-black p-2 pt-12 text-on-dark motion-reduce:animate-none motion-reduce:duration-0 sm:p-3 sm:pt-12"
        >
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <DialogDescription className="sr-only">{alt}</DialogDescription>
          <img
            src={shot.src}
            alt={alt}
            width={width}
            height={height}
            className="mx-auto h-auto max-h-[calc(90vh-4rem)] w-auto max-w-[calc(95vw-1.625rem)] rounded-lg object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
