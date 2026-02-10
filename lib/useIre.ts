"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "quillaplan-ire";

type IreData = Record<string, { hora: string }>;

function loadIre(): IreData {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw) as IreData;
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function saveIre(data: IreData) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function useIre(lugarId: string) {
  const [data, setData] = useState<IreData>({});

  useEffect(() => {
    setData(loadIre());
  }, []);

  const miIre = data[lugarId] ?? null;
  const voy = Boolean(miIre);
  const hora = miIre?.hora ?? null;
  const count = voy ? 1 : 0;

  const setIre = useCallback(
    (hora: string) => {
      setData((prev) => {
        const next = { ...prev, [lugarId]: { hora } };
        saveIre(next);
        return next;
      });
    },
    [lugarId]
  );

  const removeIre = useCallback(() => {
    setData((prev) => {
      const next = { ...prev };
      delete next[lugarId];
      saveIre(next);
      return next;
    });
  }, [lugarId]);

  return { count, voy, hora, setIre, removeIre };
}

/** Devuelve el contador de "iré" para un lugar (para usar en listados sin hook por ítem) */
export function getIreCount(lugarId: string): number {
  if (typeof window === "undefined") return 0;
  const data = loadIre();
  return data[lugarId] ? 1 : 0;
}
