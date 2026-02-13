"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabase";
import { getDeviceId } from "./deviceId";

type IreRow = { device_id: string; lugar_id: string; hora: string };

export function useIre(lugarId: string) {
  const [count, setCount] = useState(0);
  const [voy, setVoy] = useState(false);
  const [hora, setHoraState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const deviceId = getDeviceId();
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("ire")
        .select("device_id, lugar_id, hora")
        .eq("lugar_id", lugarId);
      if (error) throw error;
      const rows = (data ?? []) as IreRow[];
      setCount(rows.length);
      const mine = deviceId ? rows.find((r) => r.device_id === deviceId) : null;
      setVoy(Boolean(mine));
      setHoraState(mine?.hora ?? null);
    } catch {
      setCount(0);
      setVoy(false);
      setHoraState(null);
    } finally {
      setLoading(false);
    }
  }, [lugarId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const setIre = useCallback(
    async (horaValue: string) => {
      const deviceId = getDeviceId();
      if (!deviceId) return;
      try {
        await supabase.from("ire").upsert(
          { device_id: deviceId, lugar_id: lugarId, hora: horaValue },
          { onConflict: ["device_id", "lugar_id"] }
        );
        await refresh();
      } catch {
        await refresh();
      }
    },
    [lugarId, refresh]
  );

  const removeIre = useCallback(async () => {
    const deviceId = getDeviceId();
    if (!deviceId) return;
    try {
      await supabase.from("ire").delete().eq("device_id", deviceId).eq("lugar_id", lugarId);
      await refresh();
    } catch {
      await refresh();
    }
  }, [lugarId, refresh]);

  return { count, voy, hora: hora, setIre, removeIre, loading };
}

