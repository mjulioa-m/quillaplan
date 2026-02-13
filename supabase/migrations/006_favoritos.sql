-- Favoritos por dispositivo (sin auth: se identifica por device_id en el cliente).
-- Depende de: 002_lugares.sql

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

-- Solo lectura e inserción/borrado por device_id (el cliente envía device_id; sin auth no podemos restringir por usuario).
create policy "Lectura favoritos por device" on public.favoritos for select using (true);
create policy "Insertar favorito" on public.favoritos for insert with check (true);
create policy "Borrar favorito" on public.favoritos for delete using (true);
