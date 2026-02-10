import { getLugarById, type Lugar } from "./places";

export interface Ruta {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  /** IDs de lugares en orden del itinerario */
  lugarIds: string[];
  /** Emoji o imagen representativa */
  emoji: string;
}

export const RUTAS: Ruta[] = [
  {
    id: "1",
    slug: "un-dia-en-el-malecon",
    titulo: "Un día en el Malecón",
    descripcion:
      "Recorrido por el río: mañana en el Malecón, almuerzo con vista y tarde en el Caimán del Río.",
    lugarIds: ["1", "4", "5"],
    emoji: "🌅",
  },
  {
    id: "2",
    slug: "rumba-barranquillera",
    titulo: "Rumba barranquillera",
    descripcion:
      "Noche de salsa y cumbia: La Troja y Caimán del Río para vivir la música en vivo.",
    lugarIds: ["2", "5"],
    emoji: "🕺",
  },
  {
    id: "3",
    slug: "cultura-y-comida",
    titulo: "Cultura y comida",
    descripcion:
      "Museo del Carnaval por la mañana y cena con vista en Ventana al Mundo.",
    lugarIds: ["3", "4"],
    emoji: "🎭",
  },
];

export function getRutaBySlug(slug: string): Ruta | undefined {
  return RUTAS.find((r) => r.slug === slug);
}

export function getLugaresParaRuta(ruta: Ruta): Lugar[] {
  const lugares: Lugar[] = [];
  for (const id of ruta.lugarIds) {
    const lugar = getLugarById(id);
    if (lugar) lugares.push(lugar);
  }
  return lugares;
}
