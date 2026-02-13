import { supabase } from "./supabase";
import type { Ruta } from "./rutas";

type RutaRow = {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  emoji: string;
};

type RutaLugarRow = {
  ruta_id: string;
  lugar_id: string;
  orden: number;
};

export async function getRutasFromSupabase(): Promise<Ruta[]> {
  const { data: rutasData, error: rutasError } = await supabase
    .from("rutas")
    .select("*")
    .order("id", { ascending: true });
  if (rutasError) throw rutasError;
  const rutas = (rutasData ?? []) as RutaRow[];

  if (rutas.length === 0) return [];

  const { data: rlData, error: rlError } = await supabase
    .from("ruta_lugares")
    .select("ruta_id, lugar_id, orden")
    .order("orden", { ascending: true });
  if (rlError) throw rlError;
  const rutaLugares = (rlData ?? []) as RutaLugarRow[];

  const byRutaId = new Map<string, string[]>();
  for (const rl of rutaLugares) {
    const arr = byRutaId.get(rl.ruta_id) ?? [];
    arr.push(rl.lugar_id);
    byRutaId.set(rl.ruta_id, arr);
  }

  return rutas.map((r) => ({
    id: r.id,
    slug: r.slug,
    titulo: r.titulo,
    descripcion: r.descripcion,
    emoji: r.emoji,
    lugarIds: byRutaId.get(r.id) ?? [],
  }));
}

export async function getRutaBySlugFromSupabase(slug: string): Promise<Ruta | null> {
  const { data: rutaData, error: rutaError } = await supabase
    .from("rutas")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (rutaError) throw rutaError;
  const r = rutaData as RutaRow | null;
  if (!r) return null;

  const { data: rlData, error: rlError } = await supabase
    .from("ruta_lugares")
    .select("lugar_id, orden")
    .eq("ruta_id", r.id)
    .order("orden", { ascending: true });
  if (rlError) throw rlError;
  const lugarIds = (rlData ?? []).map((row: { lugar_id: string }) => row.lugar_id);

  return {
    id: r.id,
    slug: r.slug,
    titulo: r.titulo,
    descripcion: r.descripcion,
    emoji: r.emoji,
    lugarIds,
  };
}
