// Genera .output/public/index.html para hosting estatico (GitHub Pages).
// Levanta el servidor Node del build, pide "/" y guarda el HTML renderizado.
import { spawn } from "node:child_process";
import { writeFile, copyFile } from "node:fs/promises";

const port = 4173;
const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(port) },
  stdio: "inherit",
});

try {
  let html = "";
  for (let i = 0; i < 50 && !html; i++) {
    await new Promise((r) => setTimeout(r, 200));
    try {
      const res = await fetch(`http://localhost:${port}/`);
      if (res.ok) html = await res.text();
    } catch {
      // el servidor todavia no escucha
    }
  }
  if (!html.includes("<html")) throw new Error("No se pudo renderizar /");
  await writeFile(".output/public/index.html", html);
  await copyFile(".output/public/index.html", ".output/public/404.html");
  console.log(`index.html generado (${html.length} bytes)`);
} finally {
  server.kill();
}
