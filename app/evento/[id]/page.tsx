import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Calendar,
  Navigation,
  Ticket,
  ChevronRight,
} from "lucide-react";
import { getEventoById } from "@/lib/eventsSupabase";
import { getLugarByIdFromSupabase } from "@/lib/placesSupabase";
import { getLugarById } from "@/lib/places";
import { getCategoriaLabel } from "@/lib/places";

interface PageProps {
  params: Promise<{ id: string }>;
}

function formatFecha(fecha: string): string {
  const [y, m, d] = fecha.split("-");
  const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const mes = meses[parseInt(m, 10) - 1];
  return `${parseInt(d, 10)} ${mes} ${y}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const evento = await getEventoById(id);
  if (!evento) return { title: "Evento no encontrado - QuillaPlan" };
  const lugar = (await getLugarByIdFromSupabase(evento.lugarId)) ?? getLugarById(evento.lugarId);
  const lugarNombre = lugar?.nombre ?? evento.lugarId;
  const description = evento.descripcion?.slice(0, 160) ?? `Evento en ${lugarNombre}`;
  return {
    title: `${evento.titulo} - QuillaPlan`,
    description: description + (evento.descripcion && evento.descripcion.length > 160 ? "…" : ""),
    openGraph: {
      title: `${evento.titulo} - QuillaPlan`,
      description: `Evento en Barranquilla: ${evento.titulo}. ${formatFecha(evento.fecha)} · ${evento.hora} · ${lugarNombre}`,
      type: "website",
    },
  };
}

export default async function EventoPage({ params }: PageProps) {
  const { id } = await params;
  const evento = await getEventoById(id);
  if (!evento) notFound();

  const lugar = (await getLugarByIdFromSupabase(evento.lugarId)) ?? getLugarById(evento.lugarId);
  const categoriaLabel = lugar ? getCategoriaLabel(lugar.categoria) : null;

  return (
    <div className="min-h-screen flex flex-col w-full bg-[#fefdfb] dark:bg-stone-950 overflow-x-hidden mx-auto max-w-[450px] md:max-w-[680px] md:px-6 md:shadow-xl md:shadow-amber-900/5 dark:md:shadow-none md:rounded-3xl md:my-6 md:overflow-hidden">
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between h-16 px-4 bg-gradient-to-b from-black/40 to-transparent">
        <Link
          href="/"
          className="flex items-center justify-center h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm text-[#171717] hover:bg-white hover:scale-105 transition-all shadow-sm"
          aria-label="Volver al inicio"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </Link>
        <span className="text-xs font-semibold text-white/90 uppercase tracking-widest">
          Evento
        </span>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero: imagen del lugar con título del evento */}
        <div className="relative aspect-[4/3] w-full bg-amber-100 overflow-hidden">
          <Image
            src={evento.imagen1 ?? lugar?.imagen ?? "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"}
            alt={evento.titulo}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 680px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
            <span className="inline-block rounded-full bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-[#FF6B00]/50 mb-3">
              {categoriaLabel ?? "Evento"}
            </span>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight drop-shadow-lg">
              {evento.titulo}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-white/90 text-sm font-medium">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#FFD700]" aria-hidden />
                {formatFecha(evento.fecha)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#FFD700]" aria-hidden />
                {evento.hora}
              </span>
              {lugar && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#FFD700]" aria-hidden />
                  {lugar.nombre}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Galería: las 3 imágenes del evento (como en lugares) */}
        {(() => {
          const fotos = [evento.imagen1, evento.imagen2, evento.imagen3].filter(Boolean) as string[];
          return fotos.length > 0 ? (
            <div className="px-4 md:px-6 py-3 bg-white/80 dark:bg-stone-900/90">
              <p className="text-xs font-semibold text-amber-900/60 dark:text-stone-400 uppercase tracking-wider mb-2">
                Más fotos
              </p>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                {fotos.map((src, i) => (
                  <div
                    key={i}
                    className="relative shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden bg-amber-100"
                  >
                    <Image
                      src={src}
                      alt={`${evento.titulo} - foto ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="112px"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null;
        })()}

        <div className="flex-1 px-4 md:px-6 -mt-1 relative z-10">
          <div className="rounded-t-3xl bg-white/95 dark:bg-stone-950/98 backdrop-blur-sm border border-b-0 border-amber-100 dark:border-stone-800 shadow-[0_-8px_30px_rgba(255,107,0,0.06)] dark:shadow-none pt-6 pb-8 px-5 md:px-6">
            {/* Descripción del evento */}
            {evento.descripcion && (
              <div className="mb-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70 dark:text-stone-400 mb-2">
                  Sobre el evento
                </h2>
                <p className="text-[#171717]/90 dark:text-stone-300 leading-relaxed text-base">
                  {evento.descripcion}
                </p>
              </div>
            )}

            {/* Datos del lugar */}
            {lugar && (
              <div className="mb-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70 dark:text-stone-400 mb-3">
                  Lugar del evento
                </h2>
                <div className="rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-[#171717] dark:text-stone-100">{lugar.nombre}</p>
                      <p className="text-sm text-amber-900/70 dark:text-stone-400 mt-0.5">
                        {lugar.direccion}
                      </p>
                      {lugar.horario && (
                        <p className="text-xs text-amber-900/60 dark:text-stone-500 mt-1">
                          Horario: {lugar.horario}
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/plan/${lugar.id}`}
                      className="flex shrink-0 items-center gap-1 rounded-xl bg-[#FF6B00] text-white px-3 py-2 text-sm font-bold hover:bg-[#e55f00] transition-colors"
                    >
                      Ver lugar
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Acciones */}
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
              {evento.instagramPostUrl && (
                <a
                  href={evento.instagramPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] flex items-center justify-center gap-2.5 rounded-2xl bg-[#FF6B00] text-white py-4 font-bold text-base shadow-lg shadow-[#FF6B00]/35 hover:bg-[#e55f00] hover:shadow-[#FF6B00]/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Ticket className="h-5 w-5" aria-hidden />
                  Comprar entradas
                </a>
              )}
              {lugar?.direccion && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar.direccion + ", Barranquilla")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2.5 rounded-2xl py-4 font-bold text-base transition-all duration-200 ${
                    evento.instagramPostUrl
                      ? "min-w-[140px] border-2 border-amber-200 bg-white text-[#FF6B00] hover:bg-amber-50 hover:border-[#FF6B00]/50"
                      : "flex-1 bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/35 hover:bg-[#e55f00]"
                  }`}
                  aria-label="Cómo llegar en Google Maps"
                >
                  <Navigation className="h-5 w-5" aria-hidden />
                  Cómo llegar
                </a>
              )}
            </div>

            <p className="mt-8 pt-6 border-t border-amber-100/50 dark:border-stone-800 text-center">
              <a
                href="/privacidad"
                className="text-xs text-amber-900/60 dark:text-stone-500 hover:text-[#FF6B00] dark:hover:text-amber-400"
                aria-label="Política de privacidad"
              >
                Privacidad
              </a>
              <span className="block text-xs text-amber-900/50 dark:text-stone-600 mt-1">
                © {new Date().getFullYear()} QuillaPlan · Barranquilla
              </span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
