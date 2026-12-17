const RADIUS = 96;
const INNER_RADIUS = 6;
const DOT_RADIUS = 1.4;

export interface NandutiOptions {
  petals: number;
  rings: number;
}

export interface NandutiPaths {
  spokes: string;
  scallops: string[];
  petalRing: string;
  dots: string;
}

const fmt = (value: number) => value.toFixed(2);

function polar(radius: number, angle: number): string {
  return `${fmt(radius * Math.cos(angle))} ${fmt(radius * Math.sin(angle))}`;
}

function circle(radius: number, angle: number): string {
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  return `M${fmt(x - DOT_RADIUS)} ${fmt(y)}a${DOT_RADIUS} ${DOT_RADIUS} 0 1 0 ${fmt(DOT_RADIUS * 2)} 0a${DOT_RADIUS} ${DOT_RADIUS} 0 1 0 ${fmt(-DOT_RADIUS * 2)} 0`;
}

/** Pure and deterministic geometry for a ñandutí rosette in a -100..100 viewBox. */
export function buildNandutiPaths({ petals, rings }: NandutiOptions): NandutiPaths {
  const step = (Math.PI * 2) / petals;
  const indexes = Array.from({ length: petals }, (_, i) => i);
  const ringRadius = (k: number) => (RADIUS * k) / rings;

  const spokes = indexes
    .map((i) => `M${polar(INNER_RADIUS, i * step)}L${polar(RADIUS, i * step)}`)
    .join("");

  const scallops = Array.from({ length: rings }, (_, index) => {
    const r = ringRadius(index + 1);
    return (
      `M${polar(r, 0)}` +
      indexes.map((i) => `Q${polar(r * 0.82, (i + 0.5) * step)} ${polar(r, (i + 1) * step)}`).join("")
    );
  });

  const petalRing = Array.from({ length: rings }, (_, index) => index + 1)
    .filter((k) => k % 2 === 1)
    .flatMap((k) => {
      const inner = k === 1 ? INNER_RADIUS : ringRadius(k - 1);
      const outer = ringRadius(k);
      const mid = (inner + outer) / 2;
      return indexes.map((i) => {
        const angle = i * step;
        const spread = 0.9 * (step / 2);
        return `M${polar(inner, angle)}Q${polar(mid, angle + spread)} ${polar(outer, angle)}Q${polar(mid, angle - spread)} ${polar(inner, angle)}Z`;
      });
    })
    .join("");

  const dotRings = Array.from({ length: Math.min(2, rings) }, (_, index) => rings - index);
  const dots = dotRings
    .flatMap((k) => indexes.map((i) => circle(ringRadius(k), i * step)))
    .join("");

  return { spokes, scallops, petalRing, dots };
}

/** Data URI of a small tileable ñandutí motif, to use as a CSS mask-image. */
export function nandutiMaskUri(petals = 8): string {
  const { spokes, scallops, petalRing, dots } = buildNandutiPaths({ petals, rings: 3 });
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" fill="none" stroke="#000" stroke-width="3">` +
    `<path d="${spokes}"/>` +
    scallops.map((d) => `<path d="${d}"/>`).join("") +
    `<path d="${petalRing}"/><path d="${dots}" fill="#000"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
