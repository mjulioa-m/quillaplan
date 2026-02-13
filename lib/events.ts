export interface Evento {
  id: string;
  lugarId: string;
  titulo: string;
  fecha: string;
  hora: string;
  descripcion?: string;
  /** URL de la publicación del evento en Instagram */
  instagramPostUrl?: string;
  /** URLs de imágenes propias del evento (opcional; si no hay, se usa la del lugar) */
  imagen1?: string;
  imagen2?: string;
  imagen3?: string;
}

function hoy() {
  return new Date().toISOString().slice(0, 10);
}

function siguienteDia(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

function siguienteJueves() {
  const d = new Date();
  const day = d.getDay();
  const nextThu = day <= 4 ? 4 - day : 4 - day + 7;
  d.setDate(d.getDate() + nextThu);
  return d.toISOString().slice(0, 10);
}

function siguienteViernes() {
  const d = new Date();
  const day = d.getDay();
  const nextFri = day <= 5 ? 5 - day : 5 - day + 7;
  d.setDate(d.getDate() + nextFri);
  return d.toISOString().slice(0, 10);
}

/** Eventos de ejemplo; las fechas se calculan al llamar para que "hoy" sea actual. */
export function getEventos(): Evento[] {
  return [
    {
      id: "e1",
      lugarId: "1",
      titulo: "Caminata al atardecer",
      fecha: hoy(),
      hora: "17:00",
      descripcion: "Recorrido por el Malecón al atardecer.",
      instagramPostUrl: "https://instagram.com/p/ejemplo-malecon",
    },
    {
      id: "e2",
      lugarId: "2",
      titulo: "Noche de salsa en vivo",
      fecha: siguienteJueves(),
      hora: "21:00",
      descripcion: "Orquesta en vivo.",
      instagramPostUrl: "https://instagram.com/p/ejemplo-latroja",
    },
    {
      id: "e3",
      lugarId: "3",
      titulo: "Visita guiada al Museo",
      fecha: hoy(),
      hora: "10:00",
      descripcion: "Recorrido por la historia del Carnaval.",
      instagramPostUrl: "https://instagram.com/p/ejemplo-museo",
    },
    {
      id: "e4",
      lugarId: "4",
      titulo: "Almuerzo con vista",
      fecha: hoy(),
      hora: "13:00",
    },
    {
      id: "e5",
      lugarId: "5",
      titulo: "Happy hour en la terraza",
      fecha: siguienteViernes(),
      hora: "18:00",
    },
    {
      id: "e6",
      lugarId: "1",
      titulo: "Yoga en el Malecón",
      fecha: siguienteDia(1),
      hora: "07:00",
    },
  ];
}

export function getEventosPorFecha(desde?: string, hasta?: string): Evento[] {
  let list = [...getEventos()].sort(
    (a, b) => a.fecha.localeCompare(b.fecha) || a.hora.localeCompare(b.hora)
  );
  if (desde) list = list.filter((e) => e.fecha >= desde);
  if (hasta) list = list.filter((e) => e.fecha <= hasta);
  return list;
}

export function getEventosHoy(): Evento[] {
  const hoyStr = hoy();
  return getEventos().filter((e) => e.fecha === hoyStr);
}

export function getEventosManana(): Evento[] {
  const mananaStr = siguienteDia(1);
  return getEventosPorFecha(mananaStr, mananaStr);
}

export function getEventosEstaSemana(): Evento[] {
  const inicio = hoy();
  const fin = siguienteDia(7);
  return getEventosPorFecha(inicio, fin);
}
