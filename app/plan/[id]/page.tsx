import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Phone,
  Navigation,
  Sparkles,
  Banknote,
  Globe,
  CalendarCheck,
  Ticket,
} from "lucide-react";
import { getLugarById, getCategoriaLabel } from "@/lib/places";
import { getLugarByIdFromSupabase } from "@/lib/placesSupabase";
import SharePlanButton from "./SharePlanButton";
import WhatsAppShareButton from "./WhatsAppShareButton";
import FacebookShareButton from "./FacebookShareButton";
import FavoriteButton from "./FavoriteButton";
import IreSection from "./IreSection";
import CopyAddressButton from "./CopyAddressButton";
import CommentSection from "./CommentSection";

function normalizeInstagramUrl(value: string): string {
  const v = value.trim();
  if (/^https?:\/\//i.test(v)) return v;
  const handle = v.replace(/^@/, "");
  return `https://instagram.com/${handle}`;
}

function InstagramIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const lugar = (await getLugarByIdFromSupabase(id)) ?? getLugarById(id);
  if (!lugar)
    return { title: "Plan no encontrado - QuillaPlan" };
  const description =
    lugar.descripcion.slice(0, 160) + (lugar.descripcion.length > 160 ? "…" : "");
  return {
    title: `${lugar.nombre} - QuillaPlan`,
    description,
    openGraph: {
      title: `${lugar.nombre} - QuillaPlan`,
      description: `Plan en Barranquilla: ${lugar.nombre}. ${description}`,
      images: [{ url: lugar.imagen, width: 800, height: 600, alt: lugar.nombre }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${lugar.nombre} - QuillaPlan`,
      description,
    },
  };
}

export default async function PlanPage({ params }: PageProps) {
  const { id } = await params;
  const lugar = (await getLugarByIdFromSupabase(id)) ?? getLugarById(id);

  if (!lugar) notFound();

  const categoriaLabel = getCategoriaLabel(lugar.categoria);

  return (
    <div className="min-h-screen flex flex-col w-full bg-[#fefdfb] dark:bg-stone-950 overflow-x-hidden mx-auto max-w-[450px] md:max-w-[680px] md:px-6 md:shadow-xl md:shadow-amber-900/5 dark:md:shadow-none md:rounded-3xl md:my-6 md:overflow-hidden">
      {/* Header flotante sobre la imagen */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between h-16 px-4 bg-gradient-to-b from-black/40 to-transparent">
        <Link
          href="/"
          className="flex items-center justify-center h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm text-[#171717] hover:bg-white hover:scale-105 transition-all shadow-sm"
          aria-label="Volver al inicio"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </Link>
        <span className="text-xs font-semibold text-white/90 uppercase tracking-widest">
          Barranquilla
        </span>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero: imagen con título superpuesto */}
        <div className="relative aspect-[4/3] w-full bg-amber-100 overflow-hidden">
          <Image
            src={lugar.imagen}
            alt={lugar.nombre}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 680px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
            <span className="inline-block rounded-full bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-[#FF6B00]/50 mb-3">
              {categoriaLabel}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-lg">
              {lugar.nombre}
            </h1>
            <div className="flex items-center gap-4 mt-2 text-white/90 text-sm font-medium">
              <span className="font-bold text-[#FFD700]">
                {lugar.precioDesde}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#FFD700]" aria-hidden />
                {lugar.distancia}
              </span>
            </div>
          </div>
        </div>

        {/* Galería de fotos */}
        {(lugar.imagenesExtra?.length ?? 0) > 0 && (
          <div className="px-4 md:px-6 py-3 bg-white/80 dark:bg-stone-900/90">
            <p className="text-xs font-semibold text-amber-900/60 dark:text-stone-400 uppercase tracking-wider mb-2">
              Más fotos
            </p>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {[lugar.imagen, ...lugar.imagenesExtra!].map((src, i) => (
                <div
                  key={i}
                  className="relative shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden bg-amber-100"
                >
                  <Image
                    src={src}
                    alt={`${lugar.nombre} - foto ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contenido */}
        <div className="flex-1 px-4 md:px-6 -mt-1 relative z-10">
          <div className="rounded-t-3xl bg-white/95 dark:bg-stone-950/98 backdrop-blur-sm border border-b-0 border-amber-100 dark:border-stone-800 shadow-[0_-8px_30px_rgba(255,107,0,0.06)] dark:shadow-none pt-6 pb-8 px-5 md:px-6">
            {/* Descripción */}
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-[#FF6B00]" aria-hidden />
              <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70 dark:text-stone-400">
                Sobre este plan
              </h2>
            </div>
            <p className="text-[#171717]/90 dark:text-stone-300 leading-relaxed text-base md:text-lg">
              {lugar.descripcion}
            </p>

            {/* Información práctica */}
            <div className="mt-8">
              <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70 dark:text-stone-400 mb-4">
                Información práctica
              </h2>
              <div className="grid gap-3 md:grid-cols-1">
                <div className="flex items-start gap-4 rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25">
                    <Banknote className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700/80 dark:text-stone-400">
                      Precio
                    </p>
                    <p className="mt-0.5 text-[#171717] dark:text-stone-200 font-semibold">
                      {lugar.precioDesde}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25">
                    <Clock className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700/80 dark:text-stone-400">
                      Horario
                    </p>
                    <p className="mt-0.5 text-[#171717] dark:text-stone-200 font-semibold">
                      {lugar.horario}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25">
                    <MapPin className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700/80 dark:text-stone-400">
                      Dirección
                    </p>
                    <p className="mt-0.5 text-[#171717] dark:text-stone-200 font-semibold">
                      {lugar.direccion}
                    </p>
                    <CopyAddressButton direccion={lugar.direccion} />
                  </div>
                </div>
                {lugar.telefono && (
                  <div className="flex items-start gap-4 rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25">
                      <Phone className="h-5 w-5" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-700/80 dark:text-stone-400">
                        Teléfono
                      </p>
                      <p className="mt-0.5 font-semibold text-[#171717] dark:text-stone-200">
                        {lugar.telefono}
                      </p>
                      <a
                        href={`tel:${lugar.telefono.replace(/\s/g, "")}`}
                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#22c55e] text-white px-4 py-2.5 text-sm font-bold hover:bg-[#16a34a] transition-colors"
                      >
                        <Phone className="h-4 w-4" aria-hidden />
                        Llamar
                      </a>
                    </div>
                  </div>
                )}
                {(lugar.comprarUrl || lugar.sitioWeb || lugar.reservaUrl) && (
                  <div className="flex items-start gap-4 rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25">
                      <Globe className="h-5 w-5" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1 flex flex-wrap gap-2">
                      {lugar.comprarUrl && (
                        <a
                          href={lugar.comprarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00] text-white px-4 py-2.5 text-sm font-bold shadow-md shadow-[#FF6B00]/25 hover:bg-[#e55f00] transition-colors"
                          aria-label="Comprar entradas o acceder al plan"
                        >
                          <Ticket className="h-4 w-4" aria-hidden />
                          Comprar / Acceder
                        </a>
                      )}
                      {lugar.sitioWeb && (
                        <a
                          href={lugar.sitioWeb}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white dark:bg-stone-800 border border-amber-200 dark:border-stone-600 px-4 py-2.5 text-sm font-bold text-[#FF6B00] hover:bg-amber-50 dark:hover:bg-stone-700 transition-colors"
                        >
                          <Globe className="h-4 w-4" aria-hidden />
                          Sitio web
                        </a>
                      )}
                      {lugar.reservaUrl && (
                        <a
                          href={lugar.reservaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white dark:bg-stone-800 border border-amber-200 dark:border-stone-600 px-4 py-2.5 text-sm font-bold text-[#FF6B00] hover:bg-amber-50 dark:hover:bg-stone-700 transition-colors"
                        >
                          <CalendarCheck className="h-4 w-4" aria-hidden />
                          Reservar
                        </a>
                      )}
                    </div>
                  </div>
                )}
                {lugar.instagram && (
                  <div className="flex items-start gap-4 rounded-2xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100/80 dark:border-stone-700 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25">
                      <InstagramIcon className="h-5 w-5" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-700/80 dark:text-stone-400">
                        Instagram
                      </p>
                      <a
                        href={normalizeInstagramUrl(lugar.instagram)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-2 text-[#171717] dark:text-stone-200 font-semibold hover:text-[#FF6B00] dark:hover:text-amber-400 transition-colors"
                        aria-label={`Ver ${lugar.nombre} en Instagram`}
                      >
                        <InstagramIcon className="h-4 w-4 shrink-0" aria-hidden />
                        {lugar.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\/?/i, "").replace(/^@/, "")}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Reseñas y comentarios */}
            <CommentSection lugarId={lugar.id} />

            {/* ¿Vas a ir? + hora */}
            <IreSection lugarId={lugar.id} lugarNombre={lugar.nombre} />

            {/* Acciones */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 flex-wrap">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar.direccion + ", Barranquilla")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[140px] flex items-center justify-center gap-2.5 rounded-2xl bg-[#FF6B00] text-white py-4 font-bold text-base shadow-lg shadow-[#FF6B00]/35 hover:bg-[#e55f00] hover:shadow-[#FF6B00]/40 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 dark:focus:ring-offset-stone-900"
                aria-label="Abrir cómo llegar en Google Maps"
              >
                <Navigation className="h-5 w-5" aria-hidden />
                Cómo llegar
              </a>
              <FavoriteButton
                lugarId={lugar.id}
                className="flex items-center justify-center gap-2.5 rounded-2xl border-2 border-amber-200 bg-white py-4 px-6 font-bold text-[#FF6B00] hover:bg-amber-50 hover:border-[#FF6B00]/50 transition-all duration-200"
              />
              <SharePlanButton
                path={`/plan/${lugar.id}`}
                title={lugar.nombre}
                text={`Mira este plan en Barranquilla: ${lugar.nombre} - QuillaPlan`}
              />
              <WhatsAppShareButton
                path={`/plan/${lugar.id}`}
                title={lugar.nombre}
                text={`Mira este plan en Barranquilla: ${lugar.nombre} - QuillaPlan`}
              />
              <FacebookShareButton
                path={`/plan/${lugar.id}`}
                title={lugar.nombre}
              />
            </div>
            <p className="mt-8 pt-6 border-t border-amber-100/50 dark:border-stone-800 text-center space-y-1">
              <a
                href="/privacidad"
                className="text-xs text-amber-900/60 dark:text-stone-500 hover:text-[#FF6B00] dark:hover:text-amber-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B00] rounded px-2 py-1"
                aria-label="Ver política de privacidad"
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
