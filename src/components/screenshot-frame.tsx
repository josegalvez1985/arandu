import type { CSSProperties } from "react";

import type { Screenshot, ScreenshotShape } from "@/lib/content";
import { cn } from "@/lib/utils";

interface ScreenshotFrameProps {
  shot: Screenshot;
  alt: string;
  shape: ScreenshotShape;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
}

// Marco de teléfono (portrait) o de ventana (landscape) hecho solo con CSS.
export function ScreenshotFrame({ shot, alt, shape, className, style, eager }: ScreenshotFrameProps) {
  const img = (
    <img
      src={shot.src}
      alt={alt}
      width={shape === "landscape" ? 1600 : 720}
      height={shape === "landscape" ? 762 : 1351}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );

  if (shape === "landscape") {
    return (
      <div
        className={cn(
          // Capturas de escritorio típicas (~2.1:1); 2.1 conserva más contexto útil que 16:9/16:10.
          "aspect-[210/100] overflow-hidden rounded-2xl border border-on-dark/20 bg-black shadow-2xl shadow-black/50",
          className,
        )}
        style={style}
      >
        {img}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "aspect-[810/1520] overflow-hidden rounded-[2rem] border border-on-dark/20 bg-black shadow-2xl shadow-black/50",
        className,
      )}
      style={style}
    >
      {img}
    </div>
  );
}
