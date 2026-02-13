import { supabase } from "./supabase";
import type { Lugar, CategoriaId, HorarioSlot } from "./places";

type LugarRow = {
  id: string;
  nombre: string;
  categoria: string;
  precio: string;
  precio_desde: string;
  distancia: string;
  imagen: string;
  imagenes_extra: string[] | null;
  descripcion: string;
  horario: string;
  horario_slots: unknown;
  direccion: string;
  telefono: string | null;
  sitio_web: string | null;
  reserva_url: string | null;
  comprar_url: string | null;
  instagram: string | null;
  lat: number;
  lng: number;
};

function parseHorarioSlots(val: unknown): HorarioSlot[] | undefined {
  if (!Array.isArray(val)) return undefined;
  return val.map((item) => {
    const o = item as { dias?: number[]; desde?: string; hasta?: string };
    return {
      dias: Array.isArray(o.dias) ? o.dias : [],
      desde: typeof o.desde === "string" ? o.desde : "00:00",
      hasta: typeof o.hasta === "string" ? o.hasta : "23:59",
    };
  });
}

function rowToLugar(r: LugarRow): Lugar {
  return {
    id: r.id,
    nombre: r.nombre,
    categoria: r.categoria as CategoriaId,
    precio: r.precio,
    precioDesde: r.precio_desde,
    distancia: r.distancia,
    imagen: r.imagen,
    imagenesExtra: r.imagenes_extra ?? undefined,
    descripcion: r.descripcion,
    horario: r.horario,
    horarioSlots: parseHorarioSlots(r.horario_slots),
    direccion: r.direccion,
    telefono: r.telefono ?? undefined,
    sitioWeb: r.sitio_web ?? undefined,
    reservaUrl: r.reserva_url ?? undefined,
    comprarUrl: r.comprar_url ?? undefined,
    instagram: r.instagram ?? undefined,
    lat: r.lat,
    lng: r.lng,
  };
}

export async function getLugaresFromSupabase(): Promise<Lugar[]> {
  const { data, error } = await supabase
    .from("lugares")
    .select("*")
    .order("id", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) => rowToLugar(r as LugarRow));
}

export async function getLugarByIdFromSupabase(id: string): Promise<Lugar | null> {
  const { data, error } = await supabase.from("lugares").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? rowToLugar(data as LugarRow) : null;
}

export async function getLugaresByIdsFromSupabase(ids: string[]): Promise<Lugar[]> {
  if (ids.length === 0) return [];
  const { data, error } = await supabase.from("lugares").select("*").in("id", ids);
  if (error) throw error;
  const byId = new Map((data ?? []).map((r) => [r.id, rowToLugar(r as LugarRow)]));
  return ids.map((id) => byId.get(id)).filter(Boolean) as Lugar[];
}
