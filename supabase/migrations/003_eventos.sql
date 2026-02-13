-- Eventos (por lugar, con fecha/hora e Instagram de la publicación).
-- Depende de: 002_lugares.sql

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
create policy "Eventos son públicos de lectura" on public.eventos for select using (true);
