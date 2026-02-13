import Link from "next/link";
import { Compass } from "lucide-react";

export default function PlanNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-amber-50/60 to-white dark:from-stone-950 dark:to-stone-950 px-4">
      <div className="text-center max-w-sm">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 dark:bg-stone-800 text-[#FF6B00] mb-4">
          <Compass className="h-7 w-7" aria-hidden />
        </div>
        <h1 className="text-xl font-bold text-[#171717] dark:text-stone-100 mb-2">
          Plan no encontrado
        </h1>
        <p className="text-amber-900/70 dark:text-stone-400 mb-6">
          Este plan no existe o ya no está disponible. Explora otros planes en Barranquilla.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF6B00] text-white py-3 px-6 font-bold shadow-md shadow-[#FF6B00]/30 hover:bg-[#FF6B00]/90 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 dark:focus:ring-offset-stone-950"
          aria-label="Ver todos los planes"
        >
          Ver planes
        </Link>
      </div>
    </div>
  );
}
