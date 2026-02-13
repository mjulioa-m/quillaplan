import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, ChevronRight } from "lucide-react";
import { getRutaBySlug, getLugaresParaRuta, RUTAS } from "@/lib/rutas";
import { getCategoriaLabel } from "@/lib/places";
import { getLugaresByIdsFromSupabase } from "@/lib/placesSupabase";
import { getRutaBySlugFromSupabase, getRutasFromSupabase } from "@/lib/rutasSupabase";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const rutas = await getRutasFromSupabase();
    if (rutas.length > 0) return rutas.map((r) => ({ slug: r.slug }));
  } catch {
    // fallback si Supabase no está disponible en build
  }
  return RUTAS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const ruta = (await getRutaBySlugFromSupabase(slug)) ?? getRutaBySlug(slug);
  if (!ruta) return { title: "Ruta no encontrada - QuillaPlan" };
  return {
    title: `${ruta.titulo} - QuillaPlan`,
    description: ruta.descripcion,
  };
}

export default async function RutaPage({ params }: PageProps) {
  const { slug } = await params;
  const ruta = (await getRutaBySlugFromSupabase(slug)) ?? getRutaBySlug(slug);

  if (!ruta) notFound();

  const fromDb = await getLugaresByIdsFromSupabase(ruta.lugarIds);
  const lugares = fromDb.length > 0 ? fromDb : getLugaresParaRuta(ruta);

  return (
    <div className="min-h-screen flex flex-col w-full bg-[#fefdfb] dark:bg-stone-950 overflow-x-hidden mx-auto max-w-[450px] md:max-w-[680px] md:px-6 md:shadow-xl md:rounded-3xl md:my-6 md:overflow-hidden">
      <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-4 border-b border-amber-100/50 dark:border-stone-800 bg-[#fefdfb]/95 dark:bg-stone-950/98 backdrop-blur-sm">
        <Link
          href="/"
          className="flex items-center justify-center h-10 w-10 rounded-full bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-[#171717] dark:text-stone-200 hover:bg-amber-50 dark:hover:bg-stone-700/80 transition-all"
          aria-label="Volver al inicio"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </Link>
        <span className="text-xs font-semibold text-amber-700/80 dark:text-stone-400 uppercase tracking-widest">
          Ruta
        </span>
        <div className="w-10" />
      </header>

      <main className="flex-1 px-4 md:px-6 py-6 pb-10">
        <div className="mb-6">
          <span className="text-4xl mb-3 block" aria-hidden>
            {ruta.emoji}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#171717] dark:text-stone-100 tracking-tight">
            {ruta.titulo}
          </h1>
          <p className="mt-2 text-[#171717]/80 dark:text-stone-400 leading-relaxed">
            {ruta.descripcion}
          </p>
        </div>

        <ol className="flex flex-col gap-4" aria-label={`Itinerario: ${lugares.length} paradas`}>
          {lugares.map((lugar, index) => (
            <li key={lugar.id} className="flex gap-4">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white font-bold text-sm"
                aria-hidden
              >
                {index + 1}
              </div>
              <Link
                href={`/plan/${lugar.id}`}
                className="group flex-1 flex gap-4 rounded-2xl bg-white dark:bg-stone-900 border border-amber-100/80 dark:border-stone-700 p-4 shadow-sm hover:shadow-md hover:border-amber-200/80 dark:hover:border-stone-600 transition-all"
              >
                <div className="relative shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-amber-100 dark:bg-stone-700/80">
                  <Image
                    src={lugar.imagen}
                    alt=""
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="96px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="rounded-full bg-[#FF6B00]/20 dark:bg-[#FF6B00]/30 text-[#FF6B00] px-2.5 py-0.5 text-xs font-bold">
                    {getCategoriaLabel(lugar.categoria)}
                  </span>
                  <h2 className="font-bold text-[#171717] dark:text-stone-100 text-lg mt-1.5">
                    {lugar.nombre}
                  </h2>
                  <p className="text-sm text-amber-900/70 dark:text-stone-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    {lugar.distancia} · {lugar.precioDesde}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-2 text-sm font-semibold text-[#FF6B00] group-hover:underline">
                    Ver plan
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] text-white px-6 py-3 font-bold shadow-lg shadow-[#FF6B00]/25 hover:bg-[#e55f00] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Explorar más planes
          </Link>
        </div>
      </main>
    </div>
  );
}
