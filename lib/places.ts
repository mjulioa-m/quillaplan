/* Imágenes variadas (Unsplash) - uso decorativo */
export const IMAGENES_LUGARES = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1559827260-dc66d43bef33?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
];

export const IMAGENES_EXTRA = [
  "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=400&q=80",
];

export type CategoriaId = "comida" | "rumba" | "cultura" | "gratis";

export const CATEGORIAS = [
  { id: "comida" as CategoriaId, label: "Comida", emoji: "🍴" },
  { id: "rumba" as CategoriaId, label: "Rumba", emoji: "🕺" },
  { id: "cultura" as CategoriaId, label: "Cultura", emoji: "🎭" },
  { id: "gratis" as CategoriaId, label: "Gratis", emoji: "🌳" },
] as const;

/** Slot de horario: 0 = domingo, 1 = lunes, ..., 6 = sábado. desde/hasta en "HH:mm" 24h */
export interface HorarioSlot {
  dias: number[];
  desde: string;
  hasta: string;
}

export interface Lugar {
  id: string;
  nombre: string;
  categoria: CategoriaId;
  precio: string;
  precioDesde: string;
  distancia: string;
  imagen: string;
  imagenesExtra?: string[];
  descripcion: string;
  horario: string;
  /** Para filtro "Abierto ahora": slots por día (0=dom..6=sáb) y hora 24h */
  horarioSlots?: HorarioSlot[];
  direccion: string;
  telefono?: string;
  /** Enlace al sitio web del lugar */
  sitioWeb?: string;
  /** Enlace para reservar (mesa, entrada, etc.) */
  reservaUrl?: string;
  /** Enlace para comprar entradas o acceder al plan (eventos, boletas) */
  comprarUrl?: string;
  /** Instagram del lugar (URL completa o handle, ej. https://instagram.com/lugar o @lugar) */
  instagram?: string;
  /** Coordenadas para el mapa (Barranquilla) */
  lat: number;
  lng: number;
}

export const LUGARES_BARRANQUILLA: Lugar[] = [
  {
    id: "1",
    nombre: "Gran Malecón",
    categoria: "gratis",
    precio: "$$",
    precioDesde: "Gratis",
    distancia: "2.3 km",
    imagen: IMAGENES_LUGARES[0],
    imagenesExtra: [IMAGENES_EXTRA[0], IMAGENES_EXTRA[1]],
    descripcion:
      "El Gran Malecón del Río es uno de los espacios públicos más emblemáticos de Barranquilla. Ideal para caminar, hacer ejercicio o disfrutar de la brisa con vista al río Magdalena. Cuenta con cicloruta, zonas verdes y eventos al aire libre los fines de semana.",
    horario: "Abierto 24 horas",
    horarioSlots: [{ dias: [0, 1, 2, 3, 4, 5, 6], desde: "00:00", hasta: "23:59" }],
    direccion: "Av. del Río con Calle 72, Barranquilla",
    lat: 10.9878,
    lng: -74.788,
  },
  {
    id: "2",
    nombre: "La Troja",
    categoria: "rumba",
    precio: "$$",
    precioDesde: "Desde $25.000",
    distancia: "1.8 km",
    imagen: IMAGENES_LUGARES[1],
    imagenesExtra: [IMAGENES_EXTRA[1], IMAGENES_EXTRA[2]],
    descripcion:
      "La Troja es un ícono de la rumba barranquillera. Salsa, cumbia y música en vivo en un ambiente auténtico. Lugar de peregrinación para amantes del baile y la música caribeña. No te pierdas las noches de orquesta en vivo.",
    horario: "Jue–Dom 8:00 p. m. – 2:00 a. m.",
    horarioSlots: [{ dias: [0, 4, 5, 6], desde: "20:00", hasta: "02:00" }],
    direccion: "Calle 33 #33-36, Barranquilla",
    telefono: "+57 305 123 4567",
    sitioWeb: "https://latroja.com",
    comprarUrl: "https://latroja.com/entradas",
    instagram: "https://instagram.com/latrojabarranquilla",
    lat: 10.991,
    lng: -74.782,
  },
  {
    id: "3",
    nombre: "Museo del Carnaval",
    categoria: "cultura",
    precio: "$",
    precioDesde: "Desde $8.000",
    distancia: "3.1 km",
    imagen: IMAGENES_LUGARES[2],
    imagenesExtra: [IMAGENES_EXTRA[2], IMAGENES_EXTRA[3]],
    descripcion:
      "Conoce la historia y la magia del Carnaval de Barranquilla, declarado Obra Maestra del Patrimonio Oral e Inmaterial de la Humanidad por la UNESCO. Trajes, máscaras, fotos y experiencias interactivas para toda la familia.",
    horario: "Mar–Dom 9:00 a. m. – 5:00 p. m.",
    horarioSlots: [{ dias: [0, 2, 3, 4, 5, 6], desde: "09:00", hasta: "17:00" }],
    direccion: "Carrera 54 #49B-39, Barranquilla",
    sitioWeb: "https://www.carnavaldebarranquilla.org",
    comprarUrl: "https://www.carnavaldebarranquilla.org/visita",
    instagram: "https://instagram.com/museodelcarnaval",
    lat: 10.9885,
    lng: -74.781,
  },
  {
    id: "4",
    nombre: "Ventana al Mundo",
    categoria: "comida",
    precio: "$$$",
    precioDesde: "Desde $35.000",
    distancia: "4.0 km",
    imagen: IMAGENES_LUGARES[3],
    imagenesExtra: [IMAGENES_EXTRA[3], IMAGENES_EXTRA[4]],
    descripcion:
      "Restaurante con vista panorámica y cocina de autor. Fusión de sabores del Caribe con toques internacionales. Perfecto para una cena especial o un almuerzo de negocios con la mejor vista de la ciudad.",
    horario: "Lun–Dom 12:00 p. m. – 11:00 p. m.",
    horarioSlots: [{ dias: [0, 1, 2, 3, 4, 5, 6], desde: "12:00", hasta: "23:00" }],
    direccion: "Carrera 51B #84-220, Barranquilla",
    telefono: "+57 305 987 6543",
    sitioWeb: "https://ejemplo-restaurante.com",
    reservaUrl: "https://ejemplo-restaurante.com/reservas",
    lat: 10.992,
    lng: -74.775,
  },
  {
    id: "5",
    nombre: "Caimán del Río",
    categoria: "rumba",
    precio: "$$",
    precioDesde: "Desde $20.000",
    distancia: "2.7 km",
    imagen: IMAGENES_LUGARES[4],
    imagenesExtra: [IMAGENES_EXTRA[4], IMAGENES_EXTRA[0]],
    descripcion:
      "Bar y terraza con ambiente caribeño. Cócteles, música en vivo y buena vibra junto al río. Ideal para after office o plan con amigos. Los fines de semana hay DJ y eventos temáticos.",
    horario: "Mié–Dom 5:00 p. m. – 12:00 a. m.",
    horarioSlots: [{ dias: [0, 3, 4, 5, 6], desde: "17:00", hasta: "00:00" }],
    direccion: "Malecón del Río, Módulo 5, Barranquilla",
    lat: 10.987,
    lng: -74.789,
  },
  {
    id: "6",
    nombre: "Parque Cultural del Caribe",
    categoria: "cultura",
    precio: "$$",
    precioDesde: "Desde $12.000",
    distancia: "3.5 km",
    imagen: IMAGENES_LUGARES[5],
    imagenesExtra: [IMAGENES_EXTRA[5], IMAGENES_EXTRA[6]],
    descripcion:
      "Espacio dedicado a la historia y la cultura del Caribe colombiano. Exposiciones, talleres y eventos que celebran la identidad regional. Ideal para una tarde de aprendizaje y diversión en familia.",
    horario: "Mar–Dom 9:00 a. m. – 6:00 p. m.",
    horarioSlots: [{ dias: [0, 2, 3, 4, 5, 6], desde: "09:00", hasta: "18:00" }],
    direccion: "Calle 36 #46-66, Barranquilla",
    lat: 10.984,
    lng: -74.779,
  },
  {
    id: "7",
    nombre: "Playa Puerto Colombia",
    categoria: "gratis",
    precio: "$",
    precioDesde: "Gratis (parqueadero desde $5.000)",
    distancia: "18 km",
    imagen: IMAGENES_LUGARES[6],
    imagenesExtra: [IMAGENES_EXTRA[6], IMAGENES_EXTRA[7]],
    descripcion:
      "A pocos minutos de Barranquilla, la playa de Puerto Colombia invita a desconectarse. Puesto de comidas, brisa y atardeceres inolvidables. Perfecto para un día de sol y mar.",
    horario: "Abierto todo el día",
    horarioSlots: [{ dias: [0, 1, 2, 3, 4, 5, 6], desde: "00:00", hasta: "23:59" }],
    direccion: "Puerto Colombia, Atlántico",
    lat: 11.019,
    lng: -74.876,
  },
  {
    id: "8",
    nombre: "Bar La Cueva",
    categoria: "rumba",
    precio: "$$",
    precioDesde: "Desde $18.000",
    distancia: "2.1 km",
    imagen: IMAGENES_LUGARES[7],
    imagenesExtra: [IMAGENES_EXTRA[7], IMAGENES_EXTRA[0]],
    descripcion:
      "Referente de la vida nocturna y la bohemia barranquillera. Música en vivo, tertulias y el mejor ambiente para cerrar la noche. Cuna de artistas y escritores del Caribe.",
    horario: "Lun–Sáb 6:00 p. m. – 2:00 a. m.",
    horarioSlots: [{ dias: [1, 2, 3, 4, 5, 6], desde: "18:00", hasta: "02:00" }],
    direccion: "Calle 33 #43-127, Barranquilla",
    telefono: "+57 305 555 0123",
    instagram: "https://instagram.com/barlacueva",
    lat: 10.989,
    lng: -74.784,
  },
];

export function getLugarById(id: string): Lugar | undefined {
  return LUGARES_BARRANQUILLA.find((l) => l.id === id);
}

export function getCategoriaLabel(categoriaId: string): string {
  return CATEGORIAS.find((c) => c.id === categoriaId)?.label ?? categoriaId;
}

/** Extrae el valor numérico del precio "Desde $X.XXX" para filtrar/ordenar. "Gratis" = 0 */
export function getPrecioNumerico(precioDesde: string): number {
  if (precioDesde === "Gratis") return 0;
  const match = precioDesde.match(/\$?([\d.]+)/);
  if (!match) return Infinity;
  const num = parseInt(match[1].replace(/\./g, ""), 10);
  return Number.isNaN(num) ? Infinity : num;
}

/** Parsea "2.3 km" a número para ordenar por distancia */
export function getDistanciaNumerica(distancia: string): number {
  const match = distancia.match(/[\d,.]+/);
  if (!match) return Infinity;
  return parseFloat(match[0].replace(",", ".")) || Infinity;
}

function parseHoraMin(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

/** Plan del día: primero un lugar abierto ahora, si no hay ninguno, uno por día del año (estable) */
export function getPlanDelDia(): Lugar {
  return getPlanDelDiaFromLugares(LUGARES_BARRANQUILLA);
}

/** Plan del día a partir de una lista de lugares (p. ej. desde Supabase). */
export function getPlanDelDiaFromLugares(lugares: Lugar[]): Lugar {
  if (lugares.length === 0) return LUGARES_BARRANQUILLA[0];
  const abiertos = lugares.filter((l) => isAbiertoAhora(l));
  if (abiertos.length > 0) return abiertos[0];
  const start = new Date(new Date().getFullYear(), 0, 0).getTime();
  const dayOfYear = Math.floor((Date.now() - start) / (24 * 60 * 60 * 1000));
  const index = dayOfYear % lugares.length;
  return lugares[index];
}

/** True si el lugar tiene horarioSlots y la hora actual cae en algún slot */
export function isAbiertoAhora(lugar: Lugar): boolean {
  const slots = lugar.horarioSlots;
  if (!slots?.length) return false;
  const now = new Date();
  const dia = now.getDay();
  const currentMin = now.getHours() * 60 + now.getMinutes();
  for (const slot of slots) {
    if (!slot.dias.includes(dia)) continue;
    const desdeMin = parseHoraMin(slot.desde);
    const hastaMin = parseHoraMin(slot.hasta);
    const overnight = hastaMin <= desdeMin;
    if (overnight) {
      if (currentMin >= desdeMin || currentMin <= hastaMin) return true;
    } else {
      if (currentMin >= desdeMin && currentMin <= hastaMin) return true;
    }
  }
  return false;
}
