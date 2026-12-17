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
      width={720}
      height={1351}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );

  if (shape === "landscape") {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-on-dark/20 bg-black shadow-2xl shadow-black/50",
          className,
        )}
        style={style}
      >
        <div className="flex h-5 items-center gap-1.5 bg-on-dark/10 px-3" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-on-dark/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-on-dark/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-on-dark/30" />
        </div>
        <div className="aspect-[16/10]">{img}</div>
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
