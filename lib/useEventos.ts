"use client";

import { useState, useEffect } from "react";
import type { Evento } from "./events";
import {
  getEventosHoy,
  getEventosManana,
  getEventosEstaSemana,
} from "./events";
import { getEventosDesdeHasta } from "./eventsSupabase";

function hoy(): string {
  return new Date().toISOString().slice(0, 10);
}
function siguienteDia(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export type EventoFiltroId = "hoy" | "manana" | "semana";

export function useEventos(filtro: EventoFiltroId): {
  eventos: Evento[];
  loading: boolean;
} {
  const [eventos, setEventos] = useState<Evento[]>(() => {
    if (filtro === "hoy") return getEventosHoy();
    if (filtro === "manana") return getEventosManana();
    return getEventosEstaSemana();
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const desde = hoy();
    const hasta = siguienteDia(7);
    setLoading(true);
    getEventosDesdeHasta(desde, hasta)
      .then((list) => {
        if (cancelled) return;
        const byFiltro = (): Evento[] => {
          if (filtro === "hoy")
            return list.filter((e) => e.fecha === desde).sort((a, b) => a.hora.localeCompare(b.hora));
          if (filtro === "manana") {
            const manana = siguienteDia(1);
            return list.filter((e) => e.fecha === manana).sort((a, b) => a.hora.localeCompare(b.hora));
          }
          return list.sort((a, b) => a.fecha.localeCompare(b.fecha) || a.hora.localeCompare(b.hora));
        };
        setEventos(byFiltro());
      })
      .catch(() => {
        if (!cancelled) {
          if (filtro === "hoy") setEventos(getEventosHoy());
          else if (filtro === "manana") setEventos(getEventosManana());
          else setEventos(getEventosEstaSemana());
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [filtro]);

  return { eventos: eventos, loading };
}
