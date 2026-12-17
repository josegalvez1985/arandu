// Genera el HTML estatico de cada idioma para hosting estatico (GitHub Pages) y el sitemap.
// Levanta el servidor Node del build, pide "/", descubre los idiomas desde los
// <link rel="alternate" hreflang> del propio HTML (sin lista duplicada: sumar un idioma en
// src/locales/ alcanza) y guarda .output/public/index.html, pt/index.html, gn/index.html, etc.
import { spawn } from "node:child_process";
import { copyFile, mkdir, writeFile } from "node:fs/promises";

const port = 4173;
const origin = `http://localhost:${port}`;
const out = ".output/public";
const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(port) },
  stdio: "inherit",
});

async function render(path) {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`${origin}${path}`);
      if (res.ok) {
        const html = await res.text();
        if (html.includes("<html")) return html;
      }
    } catch {
      // el servidor todavia no escucha
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`No se pudo renderizar ${path}`);
}

// Cada <link rel="alternate" hreflang="..." href="https://sitio/ruta/">; x-default se descarta.
function readAlternates(html) {
  const alternates = [];
  for (const tag of html.match(/<link\b[^>]*>/g) ?? []) {
    if (!/\brel="alternate"/.test(tag)) continue;
    const lang = /\bhrefLang="([^"]+)"|\bhreflang="([^"]+)"/i.exec(tag);
    const href = /\bhref="([^"]+)"/.exec(tag);
    const code = lang?.[1] ?? lang?.[2];
    if (!code || !href?.[1] || code === "x-default") continue;
    alternates.push({ code, url: new URL(href[1]) });
  }
  return alternates;
}

try {
  const home = await render("/");
  const alternates = readAlternates(home);
  if (alternates.length === 0) throw new Error("La home no declara idiomas alternativos (hreflang)");

  const pages = new Map([["/", home]]);
  for (const { url } of alternates) {
    if (!pages.has(url.pathname)) pages.set(url.pathname, await render(url.pathname));
  }

  for (const [path, html] of pages) {
    const dir = `${out}${path}`;
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}index.html`, html);
    console.log(`${dir}index.html generado (${html.length} bytes)`);
  }
  await copyFile(`${out}/index.html`, `${out}/404.html`);

  // Sitemap con xhtml:link por idioma (+ x-default = raiz). Se regenera en cada build.
  const lastmod = new Date().toISOString().slice(0, 10);
  const origins = alternates.map((a) => a.url.origin);
  const root = `${origins[0]}/`;
  const links = [
    ...alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.code}" href="${a.url.href}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${root}" />`,
  ].join("\n");
  const urls = alternates
    .map(
      (a) =>
        `  <url>\n    <loc>${a.url.href}</loc>\n    <lastmod>${lastmod}</lastmod>\n${links}\n  </url>`,
    )
    .join("\n");
  await writeFile(
    `${out}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  );
  console.log(`sitemap.xml generado (${alternates.length} URLs)`);
} finally {
  server.kill();
}
