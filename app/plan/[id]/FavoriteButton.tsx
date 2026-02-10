"use client";

import { Heart } from "lucide-react";
import { useFavoritos } from "@/lib/useFavoritos";
import { useToast } from "@/app/components/Toast";

interface FavoriteButtonProps {
  lugarId: string;
  className?: string;
}

export default function FavoriteButton({ lugarId, className }: FavoriteButtonProps) {
  const { isFavorito, toggle } = useFavoritos();
  const { showToast } = useToast();
  const activo = isFavorito(lugarId);

  function handleClick() {
    toggle(lugarId);
    showToast(activo ? "Quitado de favoritos" : "Guardado en favoritos");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      aria-label={activo ? "Quitar de favoritos" : "Guardar en favoritos"}
    >
      <Heart
        className={`h-5 w-5 ${activo ? "fill-[#FF6B00] text-[#FF6B00]" : ""}`}
        aria-hidden
      />
      {activo ? "Guardado" : "Guardar"}
    </button>
  );
}
