-- "Iré" / asistencia por lugar (hora elegida por el usuario).
-- Un registro por dispositivo y lugar; si se vuelve a marcar "iré", se actualiza la hora.
-- Depende de: 002_lugares.sql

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

create policy "Lectura ire" on public.ire for select using (true);
create policy "Insertar ire" on public.ire for insert with check (true);
create policy "Actualizar ire" on public.ire for update using (true);
create policy "Borrar ire" on public.ire for delete using (true);
