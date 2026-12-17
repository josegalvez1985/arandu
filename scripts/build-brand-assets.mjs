// Genera og-image, favicons e íconos PWA de ARANDU en public/ (y las fuentes SVG en design/).
// Uso: node scripts/build-brand-assets.mjs   (requiere Node 22.18+ y Microsoft Edge o Chrome instalado)
// Sin dependencias: rasteriza con el navegador headless. Opcional: EDGE_PATH=ruta\al\navegador.exe
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { buildNandutiPaths } from "../src/lib/nanduti.ts";

const root = resolve(import.meta.dirname, "..");
const pub = join(root, "public");
const design = join(root, "design");
mkdirSync(design, { recursive: true });

const NAVY = "#0B1F4A", CREAM = "#FBF6EC", GOLD = "#F5B800", PINK = "#E8528C", GREEN = "#1E7B4F", BLUE = "#0038A8";
const MARK = `<path d="M20 5 34 33H27.4L20 17.7 12.6 33H6L20 5Z"/><path d="M14.2 27.2h11.6" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="20" cy="5" r="3"/><circle cx="6" cy="33" r="2.5"/><circle cx="34" cy="33" r="2.5"/>`;

// --- Favicon: marca ARANDU gruesa sobre azul noche (legible a 16 px) ---
const faviconMark = (c) => `<g fill="${c}" stroke="${c}" transform="translate(7 6) scale(1.25)">${MARK}</g>`;
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>.bg{fill:${NAVY}}.fg{fill:${GOLD};stroke:${GOLD}}@media (prefers-color-scheme:dark){.bg{fill:${GOLD}}.fg{fill:${NAVY};stroke:${NAVY}}}</style>
  <rect class="bg" width="64" height="64" rx="14"/>
  <g class="fg" transform="translate(7 6) scale(1.25)">${MARK}</g>
</svg>
`;
// Íconos sin esquinas redondeadas (opacos), con la marca a escala `s`.
const squareIcon = (size, s) => {
  const k = (size * s) / 40;
  const o = (size - 40 * k) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${NAVY}"/><g fill="${GOLD}" stroke="${GOLD}" transform="translate(${o} ${o + k * 0.5}) scale(${k})">${MARK}</g></svg>`;
};
const smallFav = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${NAVY}"/>${faviconMark(GOLD)}</svg>`;

// --- Imagen para compartir 1200x630 ---
const { spokes, scallops, petalRing, dots } = buildNandutiPaths({ petals: 12, rings: 5 });
const ringColors = [GOLD, PINK, CREAM, GREEN, GOLD];
const nanduti = `<g transform="translate(985 315) scale(3.4)" fill="none" stroke-linecap="round">
  <path d="${spokes}" stroke="${CREAM}" stroke-opacity=".35" stroke-width="1"/>
  ${scallops.map((d, i) => `<path d="${d}" stroke="${ringColors[i % 5]}" stroke-width="1.6"/>`).join("")}
  <path d="${petalRing}" stroke="${GOLD}" stroke-width="1.2" fill="${GOLD}" fill-opacity=".18"/>
  <path d="${dots}" fill="${PINK}" stroke="none"/></g>`;
const font = `font-family="Segoe UI, Manrope, Arial, sans-serif"`;
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${NAVY}"/>
  ${nanduti}
  <rect width="1200" height="630" fill="url(#fade)"/>
  <defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="${NAVY}" stop-opacity=".92"/><stop offset=".5" stop-color="${NAVY}" stop-opacity=".6"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0"/></linearGradient></defs>
  <g transform="translate(70 62) scale(1.6)" fill="${GOLD}" stroke="${GOLD}">${MARK}</g>
  <text x="150" y="108" ${font} font-size="38" font-weight="700" letter-spacing="9" fill="${CREAM}">ARANDU</text>
  <g ${font} font-weight="800" fill="${CREAM}" font-size="66">
    <text x="70" y="250">Tecnología de calidad</text>
    <text x="70" y="330">mundial, con alma</text>
    <text x="70" y="410" fill="${GOLD}">paraguaya.</text>
  </g>
  <text x="70" y="483" ${font} font-size="31" font-weight="600" fill="${CREAM}">Páginas web · Apps móviles · Sistemas de gestión</text>
  <rect x="70" y="535" width="6" height="40" fill="${PINK}"/>
  <text x="92" y="565" ${font} font-size="29" font-weight="700" fill="${GOLD}">Hecho en Paraguay · arandupy.shop</text>
</svg>
`;

const files = {
  "favicon.svg": faviconSvg,
  "og-image.svg": ogSvg,
};
for (const [n, c] of Object.entries(files)) writeFileSync(join(design, n), c);
writeFileSync(join(pub, "favicon.svg"), faviconSvg);

// --- Rasterizado con el navegador ---
const candidates = [
  process.env.EDGE_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error("No se encontró Edge/Chrome. Definí EDGE_PATH.");
const tmp = mkdtempSync(join(tmpdir(), "arandu-assets-"));
function raster(svg, w, h, out) {
  const html = join(tmp, `${w}x${h}-${Math.random().toString(36).slice(2)}.html`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:${NAVY};overflow:hidden}svg{display:block}</style>${svg.replace("<svg ", `<svg width="${w}" height="${h}" `).replace(/width="\d+" height="\d+" width=/, "width=")}`);
  execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--window-size=${w},${h}`, `--screenshot=${out}`, pathToFileURL(html).href], { stdio: "ignore" });
}
raster(ogSvg, 1200, 630, join(pub, "og-image.png"));
raster(squareIcon(180, 0.74), 180, 180, join(pub, "apple-touch-icon.png"));
raster(squareIcon(192, 0.74), 192, 192, join(pub, "icon-192.png"));
raster(squareIcon(512, 0.74), 512, 512, join(pub, "icon-512.png"));
raster(squareIcon(512, 0.52), 512, 512, join(pub, "icon-maskable-512.png")); // marca dentro del 80% central
const sizes = [16, 32, 48];
const pngs = sizes.map((s) => {
  const out = join(tmp, `fav-${s}.png`);
  raster(smallFav(s), s, s, out);
  return readFileSync(out);
});
writeFileSync(join(pub, "favicon-32.png"), pngs[1]);
// favicon.ico con PNG embebidos
const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e[0] = s; e[1] = s; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(offset, 12);
  offset += pngs[i].length; return e;
});
writeFileSync(join(pub, "favicon.ico"), Buffer.concat([head, ...entries, ...pngs]));
rmSync(tmp, { recursive: true, force: true });
console.log("OK");
