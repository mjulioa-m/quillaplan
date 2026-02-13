-- Añadir columnas imagen1, imagen2, imagen3 a eventos (opcional, para fotos propias del evento).
ALTER TABLE public.eventos ADD COLUMN IF NOT EXISTS imagen1 text;
ALTER TABLE public.eventos ADD COLUMN IF NOT EXISTS imagen2 text;
ALTER TABLE public.eventos ADD COLUMN IF NOT EXISTS imagen3 text;
