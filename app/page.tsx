"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  MapPin,
  Calendar,
  Heart,
  Search,
  ChevronRight,
} from "lucide-react";
import {
  LUGARES_BARRANQUILLA,
  CATEGORIAS,
  getCategoriaLabel,
  getPrecioNumerico,
  getDistanciaNumerica,
  getLugarById,
  isAbiertoAhora,
  type CategoriaId,
} from "@/lib/places";
import { getEventosEstaSemana } from "@/lib/events";
import { useFavoritos } from "@/lib/useFavoritos";
import IreBadge from "@/app/components/IreBadge";
import MapaView from "@/app/components/MapaView";

type TabId = "explorar" | "mapa" | "eventos" | "favoritos";

type PrecioFiltroId = "gratis" | "hasta15" | "hasta25" | "hasta35" | null;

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
  { id: "explorar", label: "Explorar", icon: Compass },
  { id: "mapa", label: "Mapa", icon: MapPin },
  { id: "eventos", label: "Eventos", icon: Calendar },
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
  const [tabActivo, setTabActivo] = useState<TabId>("explorar");
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaId | null>(
    null
  );
  const [precioFiltro, setPrecioFiltro] = useState<PrecioFiltroId>(null);
  const [abiertoAhora, setAbiertoAhora] = useState(false);
  const [ordenPor, setOrdenPor] = useState<OrdenPor>("distancia");
  const [busqueda, setBusqueda] = useState("");
  const [historial, setHistorial] = useState<string[]>([]);
  const { favoritos, toggle: toggleFavorito, isFavorito } = useFavoritos();

  useEffect(() => {
    setHistorial(loadHistorial());
  }, []);

  const lugaresFavoritos = useMemo(() => {
    return LUGARES_BARRANQUILLA.filter((l) => favoritos.has(l.id))
      .sort((a, b) => {
        if (ordenPor === "distancia")
          return getDistanciaNumerica(a.distancia) - getDistanciaNumerica(b.distancia);
        if (ordenPor === "precio")
          return getPrecioNumerico(a.precioDesde) - getPrecioNumerico(b.precioDesde);
        return a.nombre.localeCompare(b.nombre, "es");
      });
  }, [favoritos, ordenPor]);

  const lugaresFiltrados = useMemo(() => {
    let lista = LUGARES_BARRANQUILLA;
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
  }, [categoriaActiva, precioFiltro, busqueda, ordenPor, abiertoAhora]);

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

  const eventosSemana = getEventosEstaSemana();

  return (
    <div className="flex flex-col w-full bg-gradient-to-b from-amber-50/60 to-white overflow-x-hidden mx-auto max-w-[450px] md:max-w-[1400px] md:px-6 h-screen md:min-h-screen">
      {/* Nav superior solo en escritorio */}
      <nav
        className="hidden md:flex items-center gap-2 h-16 border-b border-amber-100 bg-white/80 backdrop-blur-md shrink-0 px-4 rounded-b-2xl shadow-sm"
        aria-label="Navegación principal"
      >
        <span className="font-extrabold text-[#FF6B00] text-xl tracking-tight mr-8">
          QuillaPlan
        </span>
        <span className="text-amber-600/80 text-sm font-medium hidden lg:inline mr-4">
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
                  : "text-gray-500 hover:text-[#171717] hover:bg-amber-50"
              }`}
              aria-current={activo ? "page" : undefined}
            >
              <Icon className="h-5 w-5" aria-hidden />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Área principal con scroll */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-20 md:pb-10">
        {/* Hero + Buscador */}
        <header className="sticky top-0 z-10 bg-gradient-to-b from-amber-50/95 to-amber-50/80 backdrop-blur-sm px-4 md:px-0 pt-4 pb-3 md:pt-6 md:pb-4 border-b border-amber-100/50 md:border-0">
          <div className="max-w-xl md:max-w-2xl">
            <p className="text-[#FF6B00] font-bold text-sm uppercase tracking-wider mb-1 md:mb-2">
              Qué hacer hoy
            </p>
            <div className="relative rounded-3xl bg-white shadow-md shadow-amber-900/5 border border-amber-100/80 overflow-hidden">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600/70" />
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
                className="w-full rounded-3xl py-3.5 pl-12 pr-4 bg-transparent text-[#171717] placeholder:text-amber-800/40 font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/40 focus:border-[#FF6B00]/30"
                aria-label="Buscar planes"
              />
            </div>
            {historial.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="text-xs text-amber-800/60 mr-1 self-center">
                  Recientes:
                </span>
                {historial.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setBusqueda(term)}
                    className="text-xs rounded-full bg-amber-100/80 px-2.5 py-1 font-medium text-amber-900/80 hover:bg-amber-200/80 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {tabActivo === "mapa" ? (
          /* Pestaña Mapa */
          <section key="mapa" className="px-4 md:px-0 pb-6 md:pb-12 animate-tab-fade">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#171717] tracking-tight mb-4">
              Mapa
            </h2>
            <div className="h-[420px] w-full">
              <MapaView lugares={LUGARES_BARRANQUILLA} />
            </div>
          </section>
        ) : tabActivo === "eventos" ? (
          /* Pestaña Eventos */
          <section key="eventos" className="px-4 md:px-0 pb-6 md:pb-12 animate-tab-fade">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#171717] tracking-tight mb-4">
              Eventos
            </h2>
            {eventosSemana.length === 0 ? (
              <div className="rounded-3xl bg-amber-50/80 border border-amber-100 p-8 text-center">
                <p className="text-amber-900/80 font-medium">
                  No hay eventos programados esta semana.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-4">
                {eventosSemana.map((ev) => {
                  const lugar = getLugarById(ev.lugarId);
                  return (
                    <li key={ev.id}>
                      <Link
                        href={`/plan/${ev.lugarId}`}
                        className="flex gap-4 rounded-2xl bg-white border border-amber-100/80 p-4 shadow-sm hover:shadow-md hover:border-amber-200/80 transition-all"
                      >
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white font-bold text-sm">
                          {ev.fecha.slice(8, 10)}/{ev.fecha.slice(5, 7)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-[#171717]">{ev.titulo}</p>
                          <p className="text-sm text-amber-900/70">
                            {ev.hora} · {lugar?.nombre ?? ev.lugarId}
                          </p>
                          {ev.descripcion && (
                            <p className="text-xs text-amber-900/60 mt-0.5">{ev.descripcion}</p>
                          )}
                        </div>
                        <ChevronRight className="h-5 w-5 text-[#FF6B00] shrink-0 self-center" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ) : tabActivo === "favoritos" ? (
          /* Pestaña Favoritos */
          <section key="favoritos" className="px-4 md:px-0 pb-6 md:pb-12 animate-tab-fade">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#171717] tracking-tight mb-2">
              Favoritos
            </h2>
            {lugaresFavoritos.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-amber-900/60">Ordenar:</span>
                {ORDEN_OPCIONES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setOrdenPor(opt.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      ordenPor === opt.id
                        ? "bg-[#FF6B00] text-white"
                        : "bg-amber-100/80 text-amber-900/80 hover:bg-amber-200/80"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
            {lugaresFavoritos.length === 0 ? (
              <div className="rounded-3xl bg-amber-50/80 border border-amber-100 p-8 text-center">
                <p className="text-amber-900/80 font-medium">
                  Aún no tienes favoritos. Explora planes y guarda los que te gusten.
                </p>
                <button
                  type="button"
                  onClick={() => setTabActivo("explorar")}
                  className="mt-4 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Explorar planes
                </button>
              </div>
            ) : (
              <ul className="flex flex-col gap-5 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
                {lugaresFavoritos.map((lugar) => (
                  <li
                    key={lugar.id}
                    className="group rounded-3xl overflow-hidden bg-white shadow-md shadow-amber-900/5 border border-amber-100/80 md:hover:shadow-xl md:hover:shadow-amber-900/10 md:hover:border-amber-200/80 md:hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Link
                      href={`/plan/${lugar.id}`}
                      className="block"
                      aria-label={`Ver más sobre ${lugar.nombre}`}
                    >
                      <div className="relative aspect-[4/3] bg-amber-100 overflow-hidden">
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
                        <h3 className="font-bold text-[#171717] text-lg md:text-xl tracking-tight">
                          {lugar.nombre}
                        </h3>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 text-sm">
                            <span className="font-bold text-[#FF6B00]">
                              {lugar.precioDesde}
                            </span>
                            <span className="flex items-center gap-1 text-amber-900/70">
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
          <p className="text-xs font-semibold text-amber-900/60 uppercase tracking-wider mb-2.5">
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
                      : "bg-white text-[#171717] border border-amber-200/80 hover:border-[#FF6B00]/40 hover:bg-amber-50/80"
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
          <p className="text-xs font-semibold text-amber-900/60 uppercase tracking-wider mb-2.5">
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
                      : "bg-white text-[#171717] border border-amber-200/80 hover:border-[#FF6B00]/40 hover:bg-amber-50/80"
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
                : "bg-white text-[#171717] border border-amber-200/80 hover:border-[#22c55e]/50 hover:bg-green-50/50"
            }`}
          >
            Abierto ahora
          </button>
        </div>

        {/* Feed de planes */}
        <section className="px-4 md:px-0 pb-6 md:pb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl md:text-2xl font-extrabold text-[#171717] tracking-tight">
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
            <span className="text-sm text-amber-800/60 font-medium">
              {lugaresFiltrados.length}{" "}
              {lugaresFiltrados.length === 1 ? "lugar" : "lugares"}
            </span>
          </div>
          {lugaresFiltrados.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-semibold text-amber-900/60">Ordenar:</span>
              {ORDEN_OPCIONES.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setOrdenPor(opt.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    ordenPor === opt.id
                      ? "bg-[#FF6B00] text-white"
                      : "bg-amber-100/80 text-amber-900/80 hover:bg-amber-200/80"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
          {lugaresFiltrados.length === 0 ? (
            <div className="rounded-3xl bg-amber-50/80 border border-amber-100 p-8 text-center">
              <p className="text-amber-900/80 font-medium">
                {busqueda.trim()
                  ? "No hay resultados para tu búsqueda."
                  : "No hay planes en esta categoría por ahora."}
              </p>
              <button
                type="button"
                onClick={limpiarFiltros}
                className="mt-4 text-sm font-bold text-[#FF6B00] hover:underline"
              >
                Ver todos los planes
              </button>
            </div>
          ) : (
          <ul className="flex flex-col gap-5 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {lugaresFiltrados.map((lugar) => (
              <li
                key={lugar.id}
                className="group rounded-3xl overflow-hidden bg-white shadow-md shadow-amber-900/5 border border-amber-100/80 md:hover:shadow-xl md:hover:shadow-amber-900/10 md:hover:border-amber-200/80 md:hover:-translate-y-0.5 transition-all duration-300"
              >
                <Link
                  href={`/plan/${lugar.id}`}
                  className="block"
                  aria-label={`Ver más sobre ${lugar.nombre}`}
                >
                  <div className="relative aspect-[4/3] bg-amber-100 overflow-hidden">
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
                      className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md hover:bg-white transition-colors"
                      aria-label={isFavorito(lugar.id) ? "Quitar de favoritos" : "Guardar en favoritos"}
                    >
                      <Heart
                        className={`h-5 w-5 ${isFavorito(lugar.id) ? "fill-[#FF6B00] text-[#FF6B00]" : "text-gray-400"}`}
                        aria-hidden
                      />
                    </button>
                  </div>
                  <div className="p-4 md:p-5">
                    <h3 className="font-bold text-[#171717] text-lg md:text-xl tracking-tight">
                      {lugar.nombre}
                    </h3>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-bold text-[#FF6B00]">
                          {lugar.precioDesde}
                        </span>
                        <span className="flex items-center gap-1 text-amber-900/70">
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
          </div>
        )}
      </main>

      {/* Bottom Tab Bar - solo en móvil (PWA) */}
      <nav
        className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[450px] h-16 bg-white/95 backdrop-blur-md border-t border-amber-100 flex items-center justify-around shadow-[0_-4px_20px_rgba(255,107,0,0.08)] z-20"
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
                  ? "text-[#FF6B00] bg-amber-50"
                  : "text-gray-400 hover:text-amber-700"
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
