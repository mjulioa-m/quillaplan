"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";

interface SharePlanButtonProps {
  path: string;
  title: string;
  text: string;
}

function getFullUrl(path: string): string {
  if (typeof window === "undefined") return path;
  return window.location.origin + path;
}

export default function SharePlanButton({ path, title, text }: SharePlanButtonProps) {
  const [copiado, setCopiado] = useState(false);

  async function handleShare() {
    if (typeof navigator === "undefined") return;
    const url = getFullUrl(path);
    let ok = false;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        ok = true;
      } else {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        ok = true;
      } catch {
        // fallback silencioso
      }
    }
    if (ok) {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex items-center justify-center gap-2.5 rounded-2xl border-2 border-amber-200 bg-white py-4 px-6 font-bold text-[#FF6B00] hover:bg-amber-50 hover:border-[#FF6B00]/50 transition-all duration-200"
      aria-label={copiado ? "Enlace copiado" : "Compartir plan"}
    >
      {copiado ? (
        <>
          <Check className="h-5 w-5" aria-hidden />
          ¡Copiado!
        </>
      ) : (
        <>
          <Share2 className="h-5 w-5" aria-hidden />
          Compartir
        </>
      )}
    </button>
  );
}
