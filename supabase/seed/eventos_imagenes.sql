-- =============================================================================
-- Añadir columnas imagen1, imagen2, imagen3 a eventos
-- Ejecutar en Supabase SQL Editor. Requiere que la tabla eventos exista.
-- =============================================================================

ALTER TABLE public.eventos ADD COLUMN IF NOT EXISTS imagen1 text;
ALTER TABLE public.eventos ADD COLUMN IF NOT EXISTS imagen2 text;
ALTER TABLE public.eventos ADD COLUMN IF NOT EXISTS imagen3 text;

-- Opcional: asignar fotos de ejemplo a 3 eventos
UPDATE public.eventos SET
  imagen1 = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
  imagen2 = 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
  imagen3 = 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80'
WHERE id = 'tuboleta-1';

UPDATE public.eventos SET
  imagen1 = 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
  imagen2 = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
  imagen3 = null
WHERE id = 'tuboleta-7';

UPDATE public.eventos SET
  imagen1 = 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80',
  imagen2 = null,
  imagen3 = null
WHERE id = 'tuboleta-18';
