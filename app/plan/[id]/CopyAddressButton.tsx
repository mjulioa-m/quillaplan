"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CopyAddressButtonProps {
  direccion: string;
  className?: string;
}

export default function CopyAddressButton({
  direccion,
  className = "",
}: CopyAddressButtonProps) {
  const [copiado, setCopiado] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(direccion);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // fallback silencioso
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-[#FF6B00] hover:bg-amber-100 transition-colors mt-1 ${className}`}
      aria-label={copiado ? "Dirección copiada" : "Copiar dirección"}
    >
      {copiado ? (
        <>
          <Check className="h-4 w-4" aria-hidden />
          ¡Copiado!
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden />
          Copiar dirección
        </>
      )}
    </button>
  );
}
