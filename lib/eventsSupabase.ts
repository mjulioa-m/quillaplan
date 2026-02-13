import { supabase } from "./supabase";
import type { Evento } from "./events";

type EventoRow = {
  id: string;
  lugar_id: string;
  titulo: string;
  fecha: string;
  hora: string;
  descripcion: string | null;
  instagram_post_url: string | null;
  imagen1: string | null;
  imagen2: string | null;
  imagen3: string | null;
};

function rowToEvento(r: EventoRow): Evento {
  return {
    id: r.id,
    lugarId: r.lugar_id,
    titulo: r.titulo,
    fecha: r.fecha,
    hora: r.hora,
    descripcion: r.descripcion ?? undefined,
    instagramPostUrl: r.instagram_post_url ?? undefined,
    imagen1: r.imagen1 ?? undefined,
    imagen2: r.imagen2 ?? undefined,
    imagen3: r.imagen3 ?? undefined,
  };
}

/** Evento por ID (para página de detalle). */
export async function getEventoById(id: string): Promise<Evento | null> {
  const { data, error } = await supabase
    .from("eventos")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? rowToEvento(data as EventoRow) : null;
}

/** Eventos entre dos fechas (inclusive). Formato fecha: YYYY-MM-DD */
export async function getEventosDesdeHasta(
  desde: string,
  hasta: string
): Promise<Evento[]> {
  const { data, error } = await supabase
    .from("eventos")
    .select("*")
    .gte("fecha", desde)
    .lte("fecha", hasta)
    .order("fecha", { ascending: true })
    .order("hora", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) => rowToEvento(r as EventoRow));
}
