-- Orden de lugares en cada ruta (itinerario).
-- Depende de: 002_lugares.sql, 004_rutas.sql

create table if not exists public.ruta_lugares (
  ruta_id text not null references public.rutas(id) on delete cascade,
  lugar_id text not null references public.lugares(id) on delete cascade,
  orden smallint not null,
  primary key (ruta_id, lugar_id)
);

create index if not exists idx_ruta_lugares_ruta on public.ruta_lugares(ruta_id);

alter table public.ruta_lugares enable row level security;
create policy "Ruta lugares son públicos de lectura" on public.ruta_lugares for select using (true);
