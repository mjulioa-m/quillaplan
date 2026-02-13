-- =============================================================================
-- QuillaPlan – Crear todas las tablas en Supabase (ejecutar una sola vez)
-- =============================================================================
-- En Supabase: SQL Editor > New query > Pegar este archivo completo > Run
-- Orden: 1) comments, 2) lugares, 3) eventos, 4) rutas, 5) ruta_lugares, 6) favoritos, 7) ire
-- =============================================================================

-- 1) Comentarios (reseñas y respuestas por plan)
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  lugar_id text not null,
  author_name text not null,
  text text not null,
  created_at timestamptz not null default now(),
  parent_id uuid references public.comments(id) on delete cascade
);
create index if not exists idx_comments_lugar_id on public.comments(lugar_id);
create index if not exists idx_comments_parent_id on public.comments(parent_id);
create index if not exists idx_comments_created_at on public.comments(created_at);
alter table public.comments enable row level security;
drop policy if exists "Cualquiera puede leer comentarios" on public.comments;
create policy "Cualquiera puede leer comentarios" on public.comments for select using (true);
drop policy if exists "Cualquiera puede insertar comentarios" on public.comments;
create policy "Cualquiera puede insertar comentarios" on public.comments for insert with check (true);

-- 2) Lugares / planes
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
alter table public.lugares enable row level security;
drop policy if exists "Lugares son públicos de lectura" on public.lugares;
create policy "Lugares son públicos de lectura" on public.lugares for select using (true);

-- 3) Eventos
create table if not exists public.eventos (
  id text primary key,
  lugar_id text not null references public.lugares(id) on delete cascade,
  titulo text not null,
  fecha date not null,
  hora text not null,
  descripcion text,
  instagram_post_url text,
  imagen1 text,
  imagen2 text,
  imagen3 text
);
create index if not exists idx_eventos_lugar_id on public.eventos(lugar_id);
create index if not exists idx_eventos_fecha on public.eventos(fecha);
alter table public.eventos enable row level security;
drop policy if exists "Eventos son públicos de lectura" on public.eventos;
create policy "Eventos son públicos de lectura" on public.eventos for select using (true);

-- 4) Rutas
create table if not exists public.rutas (
  id text primary key,
  slug text not null unique,
  titulo text not null,
  descripcion text not null,
  emoji text not null
);
create unique index if not exists idx_rutas_slug on public.rutas(slug);
alter table public.rutas enable row level security;
drop policy if exists "Rutas son públicas de lectura" on public.rutas;
create policy "Rutas son públicas de lectura" on public.rutas for select using (true);

-- 5) Orden de lugares en cada ruta
create table if not exists public.ruta_lugares (
  ruta_id text not null references public.rutas(id) on delete cascade,
  lugar_id text not null references public.lugares(id) on delete cascade,
  orden smallint not null,
  primary key (ruta_id, lugar_id)
);
create index if not exists idx_ruta_lugares_ruta on public.ruta_lugares(ruta_id);
alter table public.ruta_lugares enable row level security;
drop policy if exists "Ruta lugares son públicos de lectura" on public.ruta_lugares;
create policy "Ruta lugares son públicos de lectura" on public.ruta_lugares for select using (true);

-- 6) Favoritos (por device_id)
create table if not exists public.favoritos (
  id uuid primary key default gen_random_uuid(),
  device_id text not null,
  lugar_id text not null references public.lugares(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (device_id, lugar_id)
);
create index if not exists idx_favoritos_device_id on public.favoritos(device_id);
create index if not exists idx_favoritos_lugar_id on public.favoritos(lugar_id);
alter table public.favoritos enable row level security;
drop policy if exists "Lectura favoritos por device" on public.favoritos;
create policy "Lectura favoritos por device" on public.favoritos for select using (true);
drop policy if exists "Insertar favorito" on public.favoritos;
create policy "Insertar favorito" on public.favoritos for insert with check (true);
drop policy if exists "Borrar favorito" on public.favoritos;
create policy "Borrar favorito" on public.favoritos for delete using (true);

-- 7) Iré / asistencia (por device_id y lugar, con hora)
create table if not exists public.ire (
  id uuid primary key default gen_random_uuid(),
  device_id text not null,
  lugar_id text not null references public.lugares(id) on delete cascade,
  hora text not null,
  created_at timestamptz not null default now(),
  unique (device_id, lugar_id)
);
create index if not exists idx_ire_device_id on public.ire(device_id);
create index if not exists idx_ire_lugar_id on public.ire(lugar_id);
alter table public.ire enable row level security;
drop policy if exists "Lectura ire" on public.ire;
create policy "Lectura ire" on public.ire for select using (true);
drop policy if exists "Insertar ire" on public.ire;
create policy "Insertar ire" on public.ire for insert with check (true);
drop policy if exists "Actualizar ire" on public.ire;
create policy "Actualizar ire" on public.ire for update using (true);
drop policy if exists "Borrar ire" on public.ire;
create policy "Borrar ire" on public.ire for delete using (true);
