const STORAGE_KEY = "quillaplan-device-id";

function generateId(): string {
  return crypto.randomUUID?.() ?? `dev-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/** Identificador estable del dispositivo para Supabase (favoritos, iré) sin auth. */
export function getDeviceId(): string {
  if (typeof window === "undefined") return "";
  try {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = generateId();
      localStorage.setItem(STORAGE_KEY, id);
    }
    return id;
  } catch {
    return generateId();
  }
}
