"use client";

import { useState, useEffect } from "react";
import type { Ruta } from "./rutas";
import { RUTAS } from "./rutas";
import { getRutasFromSupabase } from "./rutasSupabase";

export function useRutas(): { rutas: Ruta[]; loading: boolean } {
  const [rutas, setRutas] = useState<Ruta[]>(RUTAS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getRutasFromSupabase()
      .then((list) => {
        if (!cancelled) setRutas(list);
      })
      .catch(() => {
        if (!cancelled) setRutas(RUTAS);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { rutas, loading };
}
