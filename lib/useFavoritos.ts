"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "quillaplan-favoritos";

function loadFavoritos(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveFavoritos(ids: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // ignore
  }
}

export function useFavoritos() {
  const [favoritos, setFavoritos] = useState<Set<string>>(new Set());

  useEffect(() => {
    setFavoritos(loadFavoritos());
  }, []);

  const toggle = useCallback((lugarId: string) => {
    setFavoritos((prev) => {
      const next = new Set(prev);
      if (next.has(lugarId)) next.delete(lugarId);
      else next.add(lugarId);
      saveFavoritos(next);
      return next;
    });
  }, []);

  const isFavorito = useCallback(
    (lugarId: string) => favoritos.has(lugarId),
    [favoritos]
  );

  return { favoritos, toggle, isFavorito };
}
