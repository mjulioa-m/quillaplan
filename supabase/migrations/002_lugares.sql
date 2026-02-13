-- Lugares / planes (tabla base para el detalle de plan y el mapa).
-- Ejecutar después de 001_comments.sql.

create table if not exists public.lugares (
  id text primary key,
  nombre text not null,
  categoria text not null check (categoria in ('comida', 'rumba', 'cultura', 'gratis')),
  precio text not null,
  precio_desde text not null,
  distancia text not null,
  imagen text not null,
  imagenes_extra text[],
  descripcion text not null,
  horario text not null,
  horario_slots jsonb,
  direccion text not null,
  telefono text,
  sitio_web text,
  reserva_url text,
  comprar_url text,
  instagram text,
  lat double precision not null,
  lng double precision not null
);

comment on column public.lugares.horario_slots is 'Array de {dias: number[], desde: "HH:mm", hasta: "HH:mm"} para filtro "Abierto ahora"';

alter table public.lugares enable row level security;
create policy "Lugares son públicos de lectura" on public.lugares for select using (true);
