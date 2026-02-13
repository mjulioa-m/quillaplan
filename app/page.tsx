"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  MapPin,
  Calendar,
  Heart,
  Search,
  ChevronRight,
  Sparkles,
  Route,
} from "lucide-react";
import {
  CATEGORIAS,
  getCategoriaLabel,
  getPrecioNumerico,
  getDistanciaNumerica,
  getPlanDelDiaFromLugares,
  isAbiertoAhora,
  type CategoriaId,
} from "@/lib/places";
import { useLugares } from "@/lib/useLugares";
import { useFavoritos } from "@/lib/useFavoritos";
import { useEventos } from "@/lib/useEventos";
import { useRutas } from "@/lib/useRutas";
import IreBadge from "@/app/components/IreBadge";
import MapaView from "@/app/components/MapaView";
import ThemeToggle from "@/app/components/ThemeToggle";

type TabId = "explorar" | "mapa" | "eventos" | "favoritos";

type PrecioFiltroId = "gratis" | "hasta15" | "hasta25" | "hasta35" | null;

type EventoFiltroId = "hoy" | "manana" | "semana";

type OrdenPor = "distancia" | "precio" | "nombre";

const ORDEN_OPCIONES: { id: OrdenPor; label: string }[] = [
  { id: "distancia", label: "Más cerca" },
  { id: "precio", label: "Precio" },
  { id: "nombre", label: "Nombre" },
];

const PRECIO_FILTROS: { id: PrecioFiltroId; label: string }[] = [
  { id: "gratis", label: "Gratis" },
  { id: "hasta15", label: "Hasta $15k" },
  { id: "hasta25", label: "Hasta $25k" },
  { id: "hasta35", label: "Hasta $35k" },
];

const TABS: { id: TabId; label: string; icon: typeof Compass }[] = [
  { id: "eventos", label: "Eventos", icon: Calendar },
  { id: "explorar", label: "Explorar", icon: Compass },
  { id: "mapa", label: "Mapa", icon: MapPin },
  { id: "favoritos", label: "Favoritos", icon: Heart },
];

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim();
}

const HISTORIAL_KEY = "quillaplan-busqueda-historial";
const HISTORIAL_MAX = 8;

/** Cuántos lugares mostrar por carga en la pestaña Explorar */
const LUGARES_PAGE_SIZE = 12;

function loadHistorial(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORIAL_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as string[];
    return Array.isArray(arr) ? arr.slice(0, HISTORIAL_MAX) : [];
  } catch {
    return [];
  }
}

function saveToHistorial(term: string) {
  const t = term.trim();
  if (!t) return;
  const prev = loadHistorial();
  const next = [t, ...prev.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, HISTORIAL_MAX);
  try {
    localStorage.setItem(HISTORIAL_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export default function Home() {
  const [tabActivo, setTabActivo] = useState<TabId>("eventos");
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaId | null>(
    null
  );
  const [precioFiltro, setPrecioFiltro] = useState<PrecioFiltroId>(null);
  const [abiertoAhora, setAbiertoAhora] = useState(false);
  const [ordenPor, setOrdenPor] = useState<OrdenPor>("distancia");
  const [busqueda, setBusqueda] = useState("");
  const [historial, setHistorial] = useState<string[]>([]);
  const [eventoFiltro, setEventoFiltro] = useState<EventoFiltroId>("semana");
  const [visibleLugaresCount, setVisibleLugaresCount] = useState(LUGARES_PAGE_SIZE);
  const loadMoreLugaresRef = useRef<HTMLDivElement>(null);
  const { lugares } = useLugares();
  const { rutas } = useRutas();
  const { eventos: eventosPorFiltro, loading: eventosLoading } = useEventos(eventoFiltro);
  const { favoritos, toggle: toggleFavorito, isFavorito } = useFavoritos();

  useEffect(() => {
    setHistorial(loadHistorial());
  }, []);

  const lugaresFavoritos = useMemo(() => {
    return lugares.filter((l) => favoritos.has(l.id))
      .sort((a, b) => {
        if (ordenPor === "distancia")
          return getDistanciaNumerica(a.distancia) - getDistanciaNumerica(b.distancia);
        if (ordenPor === "precio")
          return getPrecioNumerico(a.precioDesde) - getPrecioNumerico(b.precioDesde);
        return a.nombre.localeCompare(b.nombre, "es");
      });
  }, [lugares, favoritos, ordenPor]);

  const lugaresFiltrados = useMemo(() => {
    let lista = lugares;
    if (categoriaActiva) {
      lista = lista.filter((lugar) => lugar.categoria === categoriaActiva);
    }
    if (precioFiltro) {
      if (precioFiltro === "gratis") {
        lista = lista.filter((l) => getPrecioNumerico(l.precioDesde) === 0);
      } else {
        const max: Record<string, number> = {
          hasta15: 15000,
          hasta25: 25000,
          hasta35: 35000,
        };
        const tope = max[precioFiltro] ?? Infinity;
        lista = lista.filter((l) => getPrecioNumerico(l.precioDesde) <= tope);
      }
    }
    if (busqueda.trim()) {
      const termino = normalizar(busqueda);
      lista = lista.filter((lugar) => {
        const nombre = normalizar(lugar.nombre);
        const categoria = normalizar(getCategoriaLabel(lugar.categoria));
        return nombre.includes(termino) || categoria.includes(termino);
      });
    }
    if (abiertoAhora) {
      lista = lista.filter((l) => isAbiertoAhora(l));
    }
    lista = [...lista].sort((a, b) => {
      if (ordenPor === "distancia")
        return getDistanciaNumerica(a.distancia) - getDistanciaNumerica(b.distancia);
      if (ordenPor === "precio")
        return getPrecioNumerico(a.precioDesde) - getPrecioNumerico(b.precioDesde);
      return a.nombre.localeCompare(b.nombre, "es");
    });
    return lista;
  }, [lugares, categoriaActiva, precioFiltro, busqueda, ordenPor, abiertoAhora]);

  /** Resetear cantidad visible al cambiar filtros */
  useEffect(() => {
    setVisibleLugaresCount(LUGARES_PAGE_SIZE);
  }, [categoriaActiva, precioFiltro, busqueda, abiertoAhora, ordenPor]);

  /** Lazy load: cargar más lugares cuando el sentinel entra en vista */
  useEffect(() => {
    const el = loadMoreLugaresRef.current;
    if (!el || visibleLugaresCount >= lugaresFiltrados.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleLugaresCount((prev) =>
            Math.min(prev + LUGARES_PAGE_SIZE, lugaresFiltrados.length)
          );
        }
      },
      { rootMargin: "200px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visibleLugaresCount, lugaresFiltrados.length]);

  const lugaresVisibles = useMemo(
    () => lugaresFiltrados.slice(0, visibleLugaresCount),
    [lugaresFiltrados, visibleLugaresCount]
  );

  const hayFiltrosActivos =
    categoriaActiva !== null ||
    precioFiltro !== null ||
    busqueda.trim() !== "" ||
    abiertoAhora;

  function limpiarFiltros() {
    setCategoriaActiva(null);
    setPrecioFiltro(null);
    setAbiertoAhora(false);
    setBusqueda("");
  }

  const planDelDia = useMemo(() => getPlanDelDiaFromLugares(lugares), [lugares]);

  return (
    <div className="flex flex-col w-full bg-gradient-to-b from-amber-50/60 to-white dark:from-stone-950 dark:to-stone-950 overflow-x-hidden mx-auto max-w-[450px] md:max-w-[1400px] md:px-6 h-screen md:min-h-screen">
      {/* Nav superior solo en escritorio */}
      <nav
        className="hidden md:flex items-center gap-2 h-16 border-b border-amber-100 dark:border-stone-800 bg-white/80 dark:bg-stone-900/90 backdrop-blur-md shrink-0 px-4 rounded-b-2xl shadow-sm"
        aria-label="Navegación principal"
      >
        <span className="font-extrabold text-[#FF6B00] text-xl tracking-tight mr-8">
          QuillaPlan
        </span>
        <span className="text-amber-600/80 dark:text-amber-400/90 text-sm font-medium hidden lg:inline mr-4">
          Barranquilla
        </span>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const activo = tabActivo === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTabActivo(tab.id)}
              className={`flex items-center gap-2 py-2.5 px-4 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                activo
                  ? "bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25"
                  : "text-gray-500 dark:text-stone-400 hover:text-[#171717] dark:hover:text-stone-100 hover:bg-amber-50 dark:hover:bg-stone-800/80"
              }`}
              aria-current={activo ? "page" : undefined}
            >
              <Icon className="h-5 w-5" aria-hidden />
              {tab.label}
            </button>
          );
        })}
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </nav>

      {/* Área principal con scroll */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-20 md:pb-10">
        {/* Hero + Buscador */}
        <header className="sticky top-0 z-10 bg-gradient-to-b from-amber-50/95 to-amber-50/80 dark:from-stone-950/98 dark:to-stone-950/95 backdrop-blur-sm px-4 md:px-0 pt-4 pb-3 md:pt-6 md:pb-4 border-b border-amber-100/50 dark:border-stone-800 md:border-0">
          <div className="max-w-xl md:max-w-2xl flex gap-2 items-start">
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1 md:mb-2">
                <p className="text-[#FF6B00] font-bold text-sm uppercase tracking-wider">
                  Qué hacer hoy
                </p>
                <div className="md:hidden shrink-0">
                  <ThemeToggle />
                </div>
              </div>
              <div className="relative rounded-3xl bg-white dark:bg-stone-900 shadow-md shadow-amber-900/5 dark:shadow-none border border-amber-100/80 dark:border-stone-700 overflow-hidden">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600/70 dark:text-amber-400/70" />
                <input
                  type="search"
                  placeholder="Buscar planes, lugares, eventos..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  onBlur={() => {
                    if (busqueda.trim()) {
                      saveToHistorial(busqueda);
                      setHistorial(loadHistorial());
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && busqueda.trim()) {
                      saveToHistorial(busqueda);
                      setHistorial(loadHistorial());
                    }
                  }}
                  className="w-full rounded-3xl py-3.5 pl-12 pr-4 bg-transparent text-[#171717] dark:text-stone-100 placeholder:text-amber-800/40 dark:placeholder:text-stone-500 font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/40 focus:border-[#FF6B00]/30"
                  aria-label="Buscar planes"
                />
              </div>
              {historial.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="text-xs text-amber-800/60 dark:text-stone-400 mr-1 self-center">
                    Recientes:
                  </span>
                  {historial.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setBusqueda(term)}
                      className="text-xs rounded-full bg-amber-100/80 dark:bg-stone-700/80 px-2.5 py-1 font-medium text-amber-900/80 dark:text-stone-300 hover:bg-amber-200/80 dark:hover:bg-stone-600/80 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Plan del día / Recomendado */}
        <section className="px-4 md:px-0 py-4" aria-label="Plan recomendado">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-5 w-5 text-[#FF6B00]" aria-hidden />
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70 dark:text-stone-400">
              Plan del día
            </h2>
          </div>
          <Link
            href={`/plan/${planDelDia.id}`}
            className="group block rounded-3xl overflow-hidden bg-white dark:bg-stone-900 shadow-lg shadow-amber-900/10 dark:shadow-none border border-amber-100/80 dark:border-stone-700 hover:shadow-xl hover:border-amber-200/80 dark:hover:border-stone-600 transition-all duration-300"
            aria-label={`Recomendado: ${planDelDia.nombre}`}
          >
            <div className="relative aspect-[21/9] md:aspect-[3/1] bg-amber-100 dark:bg-stone-700/80 overflow-hidden">
              <Image
                src={planDelDia.imagen}
                alt=""
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 1400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <span className="inline-block rounded-full bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-white shadow-lg mb-2">
                  {getCategoriaLabel(planDelDia.categoria)}
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight drop-shadow-lg">
                  {planDelDia.nombre}
                </h3>
                <p className="text-white/90 text-sm mt-1">
                  {planDelDia.precioDesde} · {planDelDia.distancia}
                </p>
                <span className="inline-flex items-center gap-1.5 mt-2 text-[#FFD700] font-semibold text-sm">
                  Ver plan
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </div>
          </Link>
        </section>

        {/* Rutas sugeridas */}
        <section className="px-4 md:px-0 pb-4" aria-label="Rutas sugeridas">
          <div className="flex items-center gap-2 mb-3">
            <Route className="h-5 w-5 text-[#FF6B00]" aria-hidden />
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900/70 dark:text-stone-400">
              Rutas e itinerarios
            </h2>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {rutas.map((ruta) => (
              <Link
                key={ruta.id}
                href={`/ruta/${ruta.slug}`}
                className="flex-shrink-0 w-[280px] md:w-[320px] rounded-2xl border border-amber-100/80 dark:border-stone-700 bg-white dark:bg-stone-900 p-4 shadow-sm hover:shadow-md hover:border-amber-200/80 dark:hover:border-stone-600 transition-all"
              >
                <span className="text-2xl mb-2 block" aria-hidden>
                  {ruta.emoji}
                </span>
<h3 className="font-bold text-[#171717] dark:text-stone-100 text-base">
                {ruta.titulo}
              </h3>
                <p className="text-sm text-amber-900/70 dark:text-stone-400 mt-1 line-clamp-2">
                  {ruta.descripcion}
                </p>
                <span className="inline-flex items-center gap-1 mt-2 text-sm font-semibold text-[#FF6B00]">
                  Ver ruta
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {tabActivo === "mapa" ? (
          /* Pestaña Mapa con mismos filtros que Explorar */
          <section key="mapa" className="px-4 md:px-0 pb-6 md:pb-12 animate-tab-fade">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#171717] dark:text-stone-50 tracking-tight mb-4">
              Mapa
            </h2>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-xs font-semibold text-amber-900/60 dark:text-stone-400 mr-1 self-center">
                Filtrar:
              </span>
              {CATEGORIAS.map((cat) => {
                const activo = categoriaActiva === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setCategoriaActiva(categoriaActiva === cat.id ? null : cat.id)
                    }
                    className={`flex-shrink-0 flex items-center gap-1.5 rounded-full px-3 py-2 font-semibold text-xs transition-all ${
                      activo
                        ? "bg-[#FF6B00] text-white"
                        : "bg-white dark:bg-stone-900 text-[#171717] dark:text-stone-200 border border-amber-200/80 dark:border-stone-600 hover:border-[#FF6B00]/40"
                    }`}
                  >
                    <span aria-hidden>{cat.emoji}</span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
              {PRECIO_FILTROS.map((f) => {
                const activo = precioFiltro === f.id;
                return (
                  <button
                    key={f.id ?? "todos"}
                    type="button"
                    onClick={() =>
                      setPrecioFiltro(precioFiltro === f.id ? null : f.id)
                    }
                    className={`flex-shrink-0 rounded-full px-3 py-2 font-semibold text-xs transition-all ${
                      activo
                        ? "bg-[#FF6B00] text-white"
                        : "bg-white dark:bg-stone-900 text-[#171717] dark:text-stone-200 border border-amber-200/80 dark:border-stone-600"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setAbiertoAhora(!abiertoAhora)}
                className={`rounded-full px-3 py-2 font-semibold text-xs transition-all ${
                  abiertoAhora
                    ? "bg-[#22c55e] text-white"
                    : "bg-white dark:bg-stone-900 text-[#171717] dark:text-stone-200 border border-amber-200/80 dark:border-stone-600"
                }`}
              >
                Abierto ahora
              </button>
            </div>
            <div className="h-[420px] w-full rounded-2xl overflow-hidden border border-amber-100 dark:border-stone-700">
              <MapaView lugares={lugaresFiltrados} />
            </div>
          </section>
        ) : tabActivo === "eventos" ? (
          /* Pestaña Eventos con filtro por día */
          <section key="eventos" className="px-4 md:px-0 pb-6 md:pb-12 animate-tab-fade">
<h2 className="text-xl md:text-2xl font-extrabold text-[#171717] dark:text-stone-50 tracking-tight mb-4">
            Eventos
          </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {[
                { id: "hoy" as const, label: "Hoy" },
                { id: "manana" as const, label: "Mañana" },
                { id: "semana" as const, label: "Esta semana" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setEventoFiltro(opt.id)}
                  className={`rounded-full px-4 py-2.5 font-semibold text-sm transition-all ${
                    eventoFiltro === opt.id
                      ? "bg-[#FF6B00] text-white"
                      : "bg-white dark:bg-stone-900 text-[#171717] dark:text-stone-200 border border-amber-200/80 dark:border-stone-600 hover:border-[#FF6B00]/40"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {eventosPorFiltro.length === 0 ? (
              <div className="rounded-3xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100 dark:border-stone-700 p-8 text-center">
                <p className="text-amber-900/80 dark:text-stone-300 font-medium">
                  {eventoFiltro === "hoy"
                    ? "No hay eventos hoy."
                    : eventoFiltro === "manana"
                      ? "No hay eventos mañana."
                      : "No hay eventos programados esta semana."}
                </p>
                <button
                  type="button"
                  onClick={() => setTabActivo("explorar")}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF6B00] text-white py-2.5 px-5 text-sm font-bold shadow-md shadow-[#FF6B00]/25 hover:bg-[#e55f00] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 dark:focus:ring-offset-stone-900"
                >
                  Explorar planes
                </button>
              </div>
            ) : (
              <ul className="flex flex-col gap-4">
                {eventosPorFiltro.map((ev) => {
                  const lugar = lugares.find((l) => l.id === ev.lugarId);
                  return (
                    <li key={ev.id}>
                      <div className="flex gap-4 items-center rounded-2xl bg-white dark:bg-stone-900 border border-amber-100/80 dark:border-stone-700 p-4 shadow-sm hover:shadow-md hover:border-amber-200/80 dark:hover:border-stone-600 transition-all">
                        <Link
                          href={`/evento/${ev.id}`}
                          className="flex gap-4 min-w-0 flex-1"
                        >
                          <div className="relative h-14 w-14 shrink-0 rounded-xl overflow-hidden bg-amber-100 dark:bg-stone-800">
                            {(ev.imagen1 ?? lugar?.imagen) ? (
                              <>
                                <Image
                                  src={ev.imagen1 ?? lugar!.imagen}
                                  alt=""
                                  fill
                                  className="object-cover"
                                  sizes="56px"
                                  loading="lazy"
                                />
                                <span className="absolute bottom-0.5 right-0.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {ev.fecha.slice(8, 10)}/{ev.fecha.slice(5, 7)}
                                </span>
                              </>
                            ) : (
                              <span className="absolute inset-0 flex items-center justify-center bg-[#FF6B00] text-white font-bold text-xs">
                                {ev.fecha.slice(8, 10)}/{ev.fecha.slice(5, 7)}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-[#171717] dark:text-stone-100">{ev.titulo}</p>
                            <p className="text-sm text-amber-900/70 dark:text-stone-400">
                              {ev.hora} · {lugar?.nombre ?? ev.lugarId}
                            </p>
                            {ev.descripcion && (
                              <p className="text-xs text-amber-900/60 dark:text-stone-500 mt-0.5">{ev.descripcion}</p>
                            )}
                          </div>
                          <ChevronRight className="h-5 w-5 text-[#FF6B00] shrink-0 self-center" aria-hidden />
                        </Link>
                        {ev.instagramPostUrl && (
                          <a
                            href={ev.instagramPostUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100/80 dark:bg-stone-700 text-[#171717] dark:text-stone-200 hover:bg-amber-200/80 dark:hover:bg-stone-600 transition-colors"
                            aria-label="Ver publicación del evento en Instagram"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ) : tabActivo === "favoritos" ? (
          /* Pestaña Favoritos */
          <section key="favoritos" className="px-4 md:px-0 pb-6 md:pb-12 animate-tab-fade">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#171717] dark:text-stone-50 tracking-tight mb-2">
              Favoritos
            </h2>
            {lugaresFavoritos.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-amber-900/60 dark:text-stone-400">Ordenar:</span>
                {ORDEN_OPCIONES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setOrdenPor(opt.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      ordenPor === opt.id
                        ? "bg-[#FF6B00] text-white"
                        : "bg-amber-100/80 dark:bg-stone-700/80 text-amber-900/80 dark:text-stone-300 hover:bg-amber-200/80 dark:hover:bg-stone-600/80"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
            {lugaresFavoritos.length === 0 ? (
              <div className="rounded-3xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100 dark:border-stone-700 p-8 text-center">
                <p className="text-amber-900/80 dark:text-stone-300 font-medium">
                  Aún no tienes favoritos. Explora planes y guarda los que te gusten.
                </p>
                <button
                  type="button"
                  onClick={() => setTabActivo("explorar")}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF6B00] text-white py-2.5 px-5 text-sm font-bold shadow-md shadow-[#FF6B00]/25 hover:bg-[#e55f00] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 dark:focus:ring-offset-stone-900"
                >
                  Explorar planes
                </button>
              </div>
            ) : (
              <ul className="flex flex-col gap-5 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
                {lugaresFavoritos.map((lugar) => (
                  <li
                    key={lugar.id}
                    className="group rounded-3xl overflow-hidden bg-white dark:bg-stone-900 shadow-md shadow-amber-900/5 dark:shadow-none border border-amber-100/80 dark:border-stone-700 md:hover:shadow-xl md:hover:shadow-amber-900/10 dark:hover:border-stone-600 md:hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Link
                      href={`/plan/${lugar.id}`}
                      className="block"
                      aria-label={`Ver más sobre ${lugar.nombre}`}
                    >
                      <div className="relative aspect-[4/3] bg-amber-100 dark:bg-stone-700/80 overflow-hidden">
                        <Image
                          src={lugar.imagen}
                          alt={lugar.nombre}
                          fill
                          className="object-cover transition-transform duration-500 md:group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                          <span className="rounded-full bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-[#FF6B00]/40">
                            {getCategoriaLabel(lugar.categoria)}
                          </span>
                          <IreBadge lugarId={lugar.id} />
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorito(lugar.id);
                          }}
                          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md text-[#FF6B00] hover:bg-white"
                          aria-label="Quitar de favoritos"
                        >
                          <Heart className="h-5 w-5 fill-[#FF6B00]" aria-hidden />
                        </button>
                      </div>
                      <div className="p-4 md:p-5">
                        <h3 className="font-bold text-[#171717] dark:text-stone-100 text-lg md:text-xl tracking-tight">
                          {lugar.nombre}
                        </h3>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 text-sm">
                            <span className="font-bold text-[#FF6B00]">
                              {lugar.precioDesde}
                            </span>
                            <span className="flex items-center gap-1 text-amber-900/70 dark:text-stone-400">
                              <MapPin className="h-3.5 w-3.5" aria-hidden />
                              {lugar.distancia}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-sm font-bold text-[#FF6B00] group-hover:text-[#FF6B00]/80 transition-colors">
                            Ver más
                            <ChevronRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <div key="explorar" className="animate-tab-fade">
        {/* Filtros de categoría */}
        <div className="px-4 md:px-0 py-4 overflow-x-auto scrollbar-hide md:overflow-visible">
          <p className="text-xs font-semibold text-amber-900/60 dark:text-stone-400 uppercase tracking-wider mb-2.5">
            Categorías
          </p>
          <div className="flex gap-2.5 pb-1 md:flex-wrap">
            {CATEGORIAS.map((cat) => {
              const activo = categoriaActiva === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() =>
                    setCategoriaActiva(categoriaActiva === cat.id ? null : cat.id)
                  }
                  className={`flex-shrink-0 flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold text-sm transition-all duration-200 shadow-sm ${
                    activo
                      ? "bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30 scale-[1.02]"
                      : "bg-white dark:bg-stone-900 text-[#171717] dark:text-stone-200 border border-amber-200/80 dark:border-stone-600 hover:border-[#FF6B00]/40 hover:bg-amber-50/80 dark:hover:bg-stone-700/80"
                  }`}
                >
                  <span aria-hidden className="text-base">{cat.emoji}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtro por precio */}
        <div className="px-4 md:px-0 py-3 overflow-x-auto scrollbar-hide md:overflow-visible">
          <p className="text-xs font-semibold text-amber-900/60 dark:text-stone-400 uppercase tracking-wider mb-2.5">
            Precio
          </p>
          <div className="flex gap-2.5 pb-1 md:flex-wrap">
            {PRECIO_FILTROS.map((f) => {
              const activo = precioFiltro === f.id;
              return (
                <button
                  key={f.id ?? "todos"}
                  type="button"
                  onClick={() =>
                    setPrecioFiltro(precioFiltro === f.id ? null : f.id)
                  }
                  className={`flex-shrink-0 rounded-full px-4 py-2.5 font-semibold text-sm transition-all duration-200 shadow-sm ${
                    activo
                      ? "bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30 scale-[1.02]"
                      : "bg-white dark:bg-stone-900 text-[#171717] dark:text-stone-200 border border-amber-200/80 dark:border-stone-600 hover:border-[#FF6B00]/40 hover:bg-amber-50/80 dark:hover:bg-stone-700/80"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtro Abierto ahora */}
        <div className="px-4 md:px-0 py-2">
          <button
            type="button"
            onClick={() => setAbiertoAhora(!abiertoAhora)}
            className={`rounded-full px-4 py-2.5 font-semibold text-sm transition-all duration-200 shadow-sm ${
              abiertoAhora
                ? "bg-[#22c55e] text-white shadow-md"
                : "bg-white dark:bg-stone-900 text-[#171717] dark:text-stone-200 border border-amber-200/80 dark:border-stone-600 hover:border-[#22c55e]/50 hover:bg-green-50/50 dark:hover:bg-stone-700/80"
            }`}
          >
            Abierto ahora
          </button>
        </div>

        {/* Feed de planes */}
        <section className="px-4 md:px-0 pb-6 md:pb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl md:text-2xl font-extrabold text-[#171717] dark:text-stone-50 tracking-tight">
                {busqueda.trim()
                  ? "Resultados"
                  : categoriaActiva
                    ? getCategoriaLabel(categoriaActiva)
                    : "Planes en Barranquilla"}
              </h2>
              {hayFiltrosActivos && (
                <button
                  type="button"
                  onClick={limpiarFiltros}
                  className="text-sm font-bold text-[#FF6B00] hover:underline whitespace-nowrap"
                >
                  Ver todos
                </button>
              )}
            </div>
            <span className="text-sm text-amber-800/60 dark:text-stone-400 font-medium">
              {lugaresFiltrados.length}{" "}
              {lugaresFiltrados.length === 1 ? "lugar" : "lugares"}
            </span>
          </div>
          {lugaresFiltrados.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-semibold text-amber-900/60 dark:text-stone-400">Ordenar:</span>
              {ORDEN_OPCIONES.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setOrdenPor(opt.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    ordenPor === opt.id
                      ? "bg-[#FF6B00] text-white"
                      : "bg-amber-100/80 dark:bg-stone-700/80 text-amber-900/80 dark:text-stone-300 hover:bg-amber-200/80 dark:hover:bg-stone-600/80"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
          {lugaresFiltrados.length === 0 ? (
            <div className="rounded-3xl bg-amber-50/80 dark:bg-stone-900/90 border border-amber-100 dark:border-stone-700 p-8 text-center">
              <p className="text-amber-900/80 dark:text-stone-300 font-medium">
                {busqueda.trim()
                  ? "No hay resultados para tu búsqueda."
                  : "No hay planes en esta categoría por ahora."}
              </p>
              <button
                type="button"
                onClick={limpiarFiltros}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF6B00] text-white py-2.5 px-5 text-sm font-bold shadow-md shadow-[#FF6B00]/25 hover:bg-[#e55f00] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 dark:focus:ring-offset-stone-900"
              >
                Ver todos los planes
              </button>
            </div>
          ) : (
          <>
          <ul className="flex flex-col gap-5 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {lugaresVisibles.map((lugar) => (
              <li
                key={lugar.id}
                className="group rounded-3xl overflow-hidden bg-white dark:bg-stone-900 shadow-md shadow-amber-900/5 dark:shadow-none border border-amber-100/80 dark:border-stone-700 md:hover:shadow-xl md:hover:shadow-amber-900/10 dark:hover:border-stone-600 md:hover:-translate-y-0.5 transition-all duration-300"
              >
                <Link
                  href={`/plan/${lugar.id}`}
                  className="block"
                  aria-label={`Ver más sobre ${lugar.nombre}`}
                >
                  <div className="relative aspect-[4/3] bg-amber-100 dark:bg-stone-700/80 overflow-hidden">
                    <Image
                      src={lugar.imagen}
                      alt={lugar.nombre}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-500 md:group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="rounded-full bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-[#FF6B00]/40">
                        {getCategoriaLabel(lugar.categoria)}
                      </span>
                      <IreBadge lugarId={lugar.id} />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorito(lugar.id);
                      }}
                      className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md hover:bg-white transition-colors"
                      aria-label={isFavorito(lugar.id) ? "Quitar de favoritos" : "Guardar en favoritos"}
                    >
                      <Heart
                        className={`h-5 w-5 ${isFavorito(lugar.id) ? "fill-[#FF6B00] text-[#FF6B00]" : "text-gray-400 dark:text-stone-400"}`}
                        aria-hidden
                      />
                    </button>
                  </div>
                        <div className="p-4 md:p-5">
                        <h3 className="font-bold text-[#171717] dark:text-stone-100 text-lg md:text-xl tracking-tight">
                          {lugar.nombre}
                        </h3>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 text-sm">
                            <span className="font-bold text-[#FF6B00]">
                              {lugar.precioDesde}
                            </span>
                            <span className="flex items-center gap-1 text-amber-900/70 dark:text-stone-400">
                              <MapPin className="h-3.5 w-3.5" aria-hidden />
                              {lugar.distancia}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-sm font-bold text-[#FF6B00] group-hover:text-[#FF6B00]/80 transition-colors">
                            Ver más
                            <ChevronRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              {lugaresVisibles.length < lugaresFiltrados.length && (
                <div
                  ref={loadMoreLugaresRef}
                  className="flex justify-center py-6"
                  aria-hidden
                >
                  <span className="text-sm text-amber-700/70 dark:text-stone-400">
                    Cargando más…
                  </span>
                </div>
              )}
          </>
          )}
        </section>
          </div>
        )}
        <footer className="px-4 md:px-0 py-6 pb-24 md:pb-8 text-center space-y-1">
          <a
            href="/privacidad"
            className="text-xs text-amber-900/60 dark:text-stone-500 hover:text-[#FF6B00] dark:hover:text-amber-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B00] rounded px-2 py-1"
            aria-label="Ver política de privacidad"
          >
            Privacidad
          </a>
          <p className="text-xs text-amber-900/50 dark:text-stone-600">
            © {new Date().getFullYear()} QuillaPlan · Barranquilla
          </p>
        </footer>
      </main>

      {/* Bottom Tab Bar - solo en móvil (PWA) */}
      <nav
        className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[450px] h-16 bg-white/95 dark:bg-stone-950/98 backdrop-blur-md border-t border-amber-100 dark:border-stone-800 flex items-center justify-around shadow-[0_-4px_20px_rgba(255,107,0,0.08)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.3)] z-20"
        aria-label="Navegación principal"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const activo = tabActivo === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTabActivo(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-4 rounded-2xl transition-all duration-200 ${
                activo
                  ? "text-[#FF6B00] bg-amber-50 dark:bg-stone-900"
                  : "text-gray-400 dark:text-stone-400 hover:text-amber-700 dark:hover:text-stone-300"
              }`}
              aria-current={activo ? "page" : undefined}
            >
              <Icon className="h-6 w-6" aria-hidden />
              <span className="text-xs font-semibold">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
