"use client";

import { useState } from "react";
import { Users, Clock, ChevronDown } from "lucide-react";
import { useIre } from "@/lib/useIre";
import { useToast } from "@/app/components/Toast";

const HORAS: string[] = [];
for (let h = 8; h <= 23; h++) {
  HORAS.push(`${h.toString().padStart(2, "0")}:00`);
  if (h < 23) HORAS.push(`${h.toString().padStart(2, "0")}:30`);
}

interface IreSectionProps {
  lugarId: string;
  lugarNombre: string;
}

export default function IreSection({ lugarId, lugarNombre }: IreSectionProps) {
  const { count, voy, hora, setIre, removeIre } = useIre(lugarId);
  const { showToast } = useToast();
  const [mostrarHora, setMostrarHora] = useState(false);
  const [horaSeleccionada, setHoraSeleccionada] = useState(hora ?? "18:00");

  function handleConfirmar() {
    setIre(horaSeleccionada);
    setMostrarHora(false);
    showToast(`¡Iré a las ${horaSeleccionada}!`);
  }

  function handleNoIre() {
    removeIre();
    setMostrarHora(false);
  }

  return (
    <div className="mt-6 rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
      <div className="flex items-center gap-2 mb-2">
        <Users className="h-5 w-5 text-[#FF6B00]" aria-hidden />
        <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70">
          ¿Vas a ir?
        </h2>
      </div>
      <p className="text-[#171717] dark:text-stone-200 font-semibold mb-3">
        {voy ? (
          <>
            <span className="text-[#FF6B00]">Tú irás a las {hora}.</span>
            <br />
            <span className="text-amber-900/70 dark:text-stone-400 text-sm font-normal">
              {count} {count === 1 ? "persona irá" : "personas irán"}
            </span>
          </>
        ) : (
          <>
            <span className="text-amber-900/80 dark:text-stone-400">
              {count === 0
                ? "Sé el primero en decir que irás."
                : `${count} ${count === 1 ? "persona irá" : "personas irán"}.`}
            </span>
          </>
        )}
      </p>

      {!voy && !mostrarHora && (
        <button
          type="button"
          onClick={() => setMostrarHora(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00] text-white py-3 px-4 font-bold text-sm shadow-md shadow-[#FF6B00]/25 hover:bg-[#e55f00] transition-colors"
        >
          <Clock className="h-4 w-4" aria-hidden />
          Iré
        </button>
      )}

      {mostrarHora && (
        <div className="rounded-xl bg-white border border-amber-200/80 p-3 space-y-3">
          <p className="text-sm font-semibold text-amber-900/80">
            ¿A qué hora irás?
          </p>
          <div className="relative">
            <select
              value={horaSeleccionada}
              onChange={(e) => setHoraSeleccionada(e.target.value)}
              className="w-full rounded-lg border border-amber-200 bg-white py-2.5 pl-3 pr-10 text-[#171717] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/40 appearance-none"
              aria-label="Selecciona la hora"
            >
              {HORAS.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600 pointer-events-none" aria-hidden />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleConfirmar}
              className="flex-1 rounded-xl bg-[#FF6B00] text-white py-2.5 font-bold text-sm"
            >
              Confirmar
            </button>
            <button
              type="button"
              onClick={() => setMostrarHora(false)}
              className="rounded-xl border border-amber-200 py-2.5 px-4 font-semibold text-sm text-amber-900/80 hover:bg-amber-50"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {voy && !mostrarHora && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setHoraSeleccionada(hora ?? "18:00");
              setMostrarHora(true);
            }}
            className="rounded-xl border border-amber-200 bg-white py-2.5 px-4 font-semibold text-sm text-[#FF6B00] hover:bg-amber-50"
          >
            Cambiar hora
          </button>
          <button
            type="button"
            onClick={handleNoIre}
            className="rounded-xl border border-amber-200 py-2.5 px-4 font-semibold text-sm text-amber-900/70 hover:bg-amber-100"
          >
            No iré
          </button>
        </div>
      )}
    </div>
  );
}
