// Contador de visitas sobre la API REST de Firestore (reglas en `firestore.rules`).
// Sin VITE_FIREBASE_PROJECT_ID y VITE_FIREBASE_API_KEY no hace ninguna solicitud.
import { siteUrl } from "@/lib/content";

const SESSION_KEY = "arandu.visit";
const productionHost = new URL(siteUrl).hostname.replace(/^www\./, "");

// Una sola carga por página: el doble efecto de StrictMode o un remontaje no vuelven a sumar.
let pending: Promise<number | null> | null = null;

export function loadVisits(hostname = window.location.hostname) {
  pending ??= countAndRead(hostname);
  return pending;
}

async function countAndRead(hostname: string): Promise<number | null> {
  const projectId = import.meta.env["VITE_FIREBASE_PROJECT_ID"] as string | undefined;
  const apiKey = import.meta.env["VITE_FIREBASE_API_KEY"] as string | undefined;
  if (!projectId || !apiKey) return null;

  // El ID de la base es literalmente `default`, sin paréntesis: es a propósito.
  const root = `projects/${projectId}/databases/default/documents`;
  const api = "https://firestore.googleapis.com/v1";
  const key = `key=${encodeURIComponent(apiKey)}`;

  if (hostname.replace(/^www\./, "") === productionHost && !alreadyCounted()) {
    // Día UTC como AAAAMMDD: las reglas arman el mismo id a partir de request.time.
    const today = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    const writes = ["total", today].map((id) => ({
      transform: {
        document: `${root}/visitas/${id}`,
        fieldTransforms: [{ fieldPath: "count", increment: { integerValue: "1" } }],
      },
    }));
    try {
      const response = await fetch(`${api}/${root}:commit?${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ writes }),
      });
      if (response.ok) markCounted();
    } catch {
      // Sin marca: se reintenta en la próxima carga.
    }
  }

  try {
    const response = await fetch(`${api}/${root}/visitas/total?${key}`);
    if (!response.ok) return null;
    const body = (await response.json()) as { fields?: { count?: { integerValue?: string } } };
    return Number(body.fields?.count?.integerValue) || null;
  } catch {
    return null;
  }
}

function alreadyCounted() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== null;
  } catch {
    return false;
  }
}

function markCounted() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Almacenamiento bloqueado: se cuenta una vez por carga de página.
  }
}
