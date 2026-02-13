-- Rutas / itinerarios (título, descripción, emoji).
-- El orden de los lugares va en 005_ruta_lugares.

create table if not exists public.rutas (
  id text primary key,
  slug text not null unique,
  titulo text not null,
  descripcion text not null,
  emoji text not null
);

create unique index if not exists idx_rutas_slug on public.rutas(slug);

alter table public.rutas enable row level security;
create policy "Rutas son públicas de lectura" on public.rutas for select using (true);
