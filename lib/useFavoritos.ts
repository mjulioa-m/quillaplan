"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabase";
import { getDeviceId } from "./deviceId";

export function useFavoritos() {
  const [favoritos, setFavoritos] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const deviceId = getDeviceId();
    if (!deviceId) {
      setFavoritos(new Set());
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("favoritos")
        .select("lugar_id")
        .eq("device_id", deviceId);
      if (error) throw error;
      const ids = new Set((data ?? []).map((r) => r.lugar_id));
      setFavoritos(ids);
    } catch {
      setFavoritos(new Set());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggle = useCallback(
    async (lugarId: string) => {
      const deviceId = getDeviceId();
      if (!deviceId) return;
      const isCurrently = favoritos.has(lugarId);
      try {
        if (isCurrently) {
          await supabase
            .from("favoritos")
            .delete()
            .eq("device_id", deviceId)
            .eq("lugar_id", lugarId);
          setFavoritos((prev) => {
            const next = new Set(prev);
            next.delete(lugarId);
            return next;
          });
        } else {
          await supabase.from("favoritos").insert({ device_id: deviceId, lugar_id: lugarId });
          setFavoritos((prev) => new Set(prev).add(lugarId));
        }
      } catch {
        await refresh();
      }
    },
    [favoritos, refresh]
  );

  const isFavorito = useCallback(
    (lugarId: string) => favoritos.has(lugarId),
    [favoritos]
  );

  return { favoritos, toggle, isFavorito, loading };
}
