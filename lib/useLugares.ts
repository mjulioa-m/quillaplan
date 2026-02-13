"use client";

import { useState, useEffect } from "react";
import type { Lugar } from "./places";
import { LUGARES_BARRANQUILLA } from "./places";
import { getLugaresFromSupabase } from "./placesSupabase";

export function useLugares(): { lugares: Lugar[]; loading: boolean } {
  const [lugares, setLugares] = useState<Lugar[]>(LUGARES_BARRANQUILLA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getLugaresFromSupabase()
      .then((list) => {
        if (!cancelled && list.length > 0) setLugares(list);
      })
      .catch(() => {
        if (!cancelled) setLugares(LUGARES_BARRANQUILLA);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { lugares, loading };
}
