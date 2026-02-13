import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata = {
  title: "Privacidad - QuillaPlan",
  description: "Política de privacidad de QuillaPlan.",
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-[#fefdfb] dark:bg-stone-950 overflow-x-hidden mx-auto max-w-[450px] md:max-w-[680px] md:px-6 md:shadow-xl md:rounded-3xl md:my-6 md:overflow-hidden">
      <header className="sticky top-0 z-20 flex items-center gap-4 h-16 px-4 border-b border-amber-100/50 dark:border-stone-800 bg-[#fefdfb]/95 dark:bg-stone-950/98 backdrop-blur-sm">
        <Link
          href="/"
          className="flex items-center justify-center h-10 w-10 rounded-full bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-[#171717] dark:text-stone-200 hover:bg-amber-50 dark:hover:bg-stone-700/80 transition-all focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 dark:focus:ring-offset-stone-950"
          aria-label="Volver al inicio"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </Link>
        <h1 className="text-lg font-bold text-[#171717] dark:text-stone-100">
          Privacidad
        </h1>
      </header>

      <main className="flex-1 px-4 md:px-6 py-6 pb-10">
        <div className="flex items-center gap-2 mb-6">
          <Shield className="h-6 w-6 text-[#FF6B00]" aria-hidden />
          <span className="text-sm font-semibold text-amber-900/80 dark:text-stone-400 uppercase tracking-wider">
            QuillaPlan
          </span>
        </div>

        <div className="text-sm space-y-4 text-amber-900/80 dark:text-stone-300">
          <p>
            QuillaPlan es una guía de planes y eventos en Barranquilla. Esta app no recoge datos personales ni requiere registro.
          </p>
          <h2 className="text-base font-bold mt-6 text-[#171717] dark:text-stone-100">Datos en tu dispositivo</h2>
          <p>
            Información como favoritos y &quot;iré&quot; se guarda solo en tu navegador (localStorage). No se envían a ningún servidor nuestro. Si borras los datos del sitio, se pierden.
          </p>
          <h2 className="text-base font-bold mt-6 text-[#171717] dark:text-stone-100">Enlaces externos</h2>
          <p>
            Los planes pueden incluir enlaces a mapas, redes sociales o sitios de terceros. Esos sitios tienen sus propias políticas de privacidad.
          </p>
          <h2 className="text-base font-bold mt-6 text-[#171717] dark:text-stone-100">Cambios</h2>
          <p>
            Esta página puede actualizarse. La fecha de última revisión se indica al pie.
          </p>
          <p className="text-xs text-amber-900/60 dark:text-stone-500 mt-8">
            Última revisión: febrero 2025
          </p>
          <p className="text-xs text-amber-900/50 dark:text-stone-600 mt-4">
            © {new Date().getFullYear()} QuillaPlan · Barranquilla
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] text-white py-3 px-6 font-bold shadow-md shadow-[#FF6B00]/25 hover:bg-[#e55f00] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 dark:focus:ring-offset-stone-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  );
}
