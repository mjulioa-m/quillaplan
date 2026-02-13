-- Tabla de comentarios (reseñas) por plan/lugar.
-- Ejecuta este SQL en Supabase: SQL Editor > New query > Pegar y Run.

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  lugar_id text not null,
  author_name text not null,
  text text not null,
  created_at timestamptz not null default now(),
  parent_id uuid references public.comments(id) on delete cascade
);

-- Índices para filtrar por lugar y por padre (respuestas).
create index if not exists idx_comments_lugar_id on public.comments(lugar_id);
create index if not exists idx_comments_parent_id on public.comments(parent_id);
create index if not exists idx_comments_created_at on public.comments(created_at);

-- Permitir que cualquier usuario anónimo lea e inserte (anon key).
alter table public.comments enable row level security (rls);

create policy "Cualquiera puede leer comentarios"
  on public.comments for select
  using (true);

create policy "Cualquiera puede insertar comentarios"
  on public.comments for insert
  with check (true);
