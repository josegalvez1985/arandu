import { useId, type CSSProperties, type ReactNode } from "react";

import { buildNandutiPaths, nandutiMaskUri } from "@/lib/nanduti";
import { cn } from "@/lib/utils";

const multicolorStrokes = ["#d52b1e", "#f5b800", "#2fa56c", "#5b86e5"];

interface NandutiProps {
  petals?: number;
  rings?: number;
  size?: number | string;
  color?: string;
  accent?: string;
  multicolor?: boolean;
  strokeWidth?: number;
  spin?: "slow";
  draw?: boolean;
  className?: string;
}

export function Nanduti({
  petals = 12,
  rings = 4,
  size = "100%",
  color = "currentColor",
  accent,
  multicolor = false,
  strokeWidth = 0.7,
  spin,
  draw = false,
  className,
}: NandutiProps) {
  const { spokes, scallops, petalRing, dots } = buildNandutiPaths({ petals, rings });
  const accentColor = accent ?? color;
  const drawProps = (index: number) =>
    draw ? { pathLength: 1, className: "nanduti-draw", style: { "--i": index } as CSSProperties } : {};

  return (
    <svg
      viewBox="-100 -100 200 200"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none shrink-0", spin === "slow" && "nanduti-spin", className)}
    >
      <path d={spokes} stroke={color} strokeWidth={strokeWidth} strokeOpacity={0.7} {...drawProps(0)} />
      {scallops.map((d, index) => (
        <path
          key={index}
          d={d}
          stroke={multicolor ? (multicolorStrokes[index % multicolorStrokes.length] ?? color) : color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          {...drawProps(index + 1)}
        />
      ))}
      <path d={petalRing} stroke={accentColor} strokeWidth={strokeWidth} strokeLinejoin="round" {...drawProps(scallops.length + 1)} />
      <path d={dots} stroke="none" fill={accentColor} {...drawProps(scallops.length + 2)} />
    </svg>
  );
}

export function NandutiMedallion({
  size = 56,
  petals = 8,
  className,
  children,
}: {
  size?: number;
  petals?: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <Nanduti petals={petals} rings={2} size="100%" strokeWidth={1.4} className="absolute inset-0 opacity-60" />
      <span className="relative flex items-center justify-center">{children}</span>
    </span>
  );
}

export function NandutiDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex w-full items-center gap-3", className)}>
      <span
        className="h-px flex-1 bg-current opacity-40"
        style={{ maskImage: "linear-gradient(to right, transparent, black)", WebkitMaskImage: "linear-gradient(to right, transparent, black)" }}
      />
      <Nanduti petals={8} rings={2} size={28} strokeWidth={2} />
      <span
        className="h-px flex-1 bg-current opacity-40"
        style={{ maskImage: "linear-gradient(to left, transparent, black)", WebkitMaskImage: "linear-gradient(to left, transparent, black)" }}
      />
    </div>
  );
}

// Escrituras cursivas o con marcas combinantes: el espaciado entre letras corta las ligaduras.
const joinedScript = /[\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Thai}]/u;
const sealMinChars = 26;

export function NandutiSeal({ text, className }: { text: string; className?: string }) {
  const pathId = `seal-${useId().replace(/:/g, "")}`;
  const joined = joinedScript.test(text);
  // Los textos cortos (zh, ja, ko) se repiten para llenar el círculo sin espaciar de más cada glifo.
  const repeats = joined ? 2 : Math.max(1, Math.ceil(sealMinChars / Math.max(text.length, 1)));
  const ring = text.repeat(repeats);

  return (
    <div aria-hidden="true" className={cn("relative h-24 w-24 sm:h-[120px] sm:w-[120px]", className)}>
      <Nanduti petals={16} rings={2} size="56%" strokeWidth={1.2} color="#f5b800" className="absolute left-[22%] top-[22%]" />
      <svg viewBox="0 0 120 120" focusable="false" className="absolute inset-0 h-full w-full">
        <defs>
          <path id={pathId} d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1 -94 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="#081836" fillOpacity="0.7" stroke="#f5b800" strokeOpacity="0.5" />
        <text fill="#f5b800" fontSize="8.5" fontWeight="700" letterSpacing={joined ? 0 : 1.5} direction="ltr">
          <textPath href={`#${pathId}`} textLength={joined ? undefined : 290} lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export function NandutiTile({ className, petals = 8, fadeLeft = false }: { className?: string; petals?: number; fadeLeft?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none", fadeLeft && "nanduti-fade-start", className)}
    >
      <div
        className="nanduti-tile h-full w-full"
        style={{ "--nanduti-mask": `url("${nandutiMaskUri(petals)}")` } as CSSProperties}
      />
    </div>
  );
}
