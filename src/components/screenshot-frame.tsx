import type { CSSProperties } from "react";

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
  onZoomChange?: ((open: boolean) => void) | undefined;
}

// Marco de teléfono (portrait) o de ventana (landscape) hecho solo con CSS. Al activarlo abre la captura en grande.
export function ScreenshotFrame({
  shot,
  alt,
  shape,
  className,
  style,
  eager,
  onZoomChange,
}: ScreenshotFrameProps) {
  const { language } = useLanguage();
  const size = shape === "landscape" ? { width: 1600, height: 762 } : { width: 720, height: 1351 };
  const img = (
    <img
      src={shot.src}
      alt={alt}
      {...size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );

  return (
    <Dialog {...(onZoomChange && { onOpenChange: onZoomChange })}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "block w-full cursor-zoom-in overflow-hidden border border-on-dark/20 bg-black shadow-2xl shadow-black/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spark",
            // Capturas de escritorio típicas (~2.1:1); 2.1 conserva más contexto útil que 16:9/16:10.
            shape === "landscape"
              ? "aspect-[210/100] rounded-2xl"
              : "aspect-[810/1520] rounded-[2rem]",
            className,
          )}
          style={style}
        >
          {img}
        </button>
      </DialogTrigger>
      <DialogContent
        closeLabel={copy[language].apps.closeScreenshots}
        aria-describedby={undefined}
        className="w-max max-w-none gap-0 border-0 bg-transparent p-0 pt-12 shadow-none motion-reduce:animate-none! [&>button]:right-0 [&>button]:top-0 [&>button]:flex [&>button]:h-11 [&>button]:w-11 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:border [&>button]:border-on-dark/40 [&>button]:bg-hero [&>button]:text-on-dark [&>button]:opacity-100"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img
          src={shot.src}
          alt={alt}
          {...size}
          className="h-auto max-h-[calc(90dvh-3rem)] w-auto max-w-[calc(100vw-1rem)] rounded-lg object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}
