-- =============================================================================
-- Montar eventos y rutas en Supabase (QuillaPlan)
-- Ejecutar en Supabase > SQL Editor. Requiere que la tabla lugares exista y tenga datos.
-- =============================================================================

-- EVENTOS (fechas con current_date para que "hoy" y "esta semana" tengan datos)
insert into public.eventos (id, lugar_id, titulo, fecha, hora, descripcion, instagram_post_url) values
('e1', '1', 'Caminata al atardecer', current_date, '17:00', 'Recorrido por el Malecón al atardecer.', 'https://instagram.com/p/ejemplo-malecon'),
('e2', '2', 'Noche de salsa en vivo', (current_date + 1), '21:00', 'Orquesta en vivo.', 'https://instagram.com/p/ejemplo-latroja'),
('e3', '3', 'Visita guiada al Museo', current_date, '10:00', 'Recorrido por la historia del Carnaval.', 'https://instagram.com/p/ejemplo-museo'),
('e4', '4', 'Almuerzo con vista', current_date, '13:00', null, null),
('e5', '5', 'Happy hour en la terraza', (current_date + 2), '18:00', null, null),
('e6', '1', 'Yoga en el Malecón', (current_date + 1), '07:00', null, null)
on conflict (id) do update set
  lugar_id = excluded.lugar_id,
  titulo = excluded.titulo,
  fecha = excluded.fecha,
  hora = excluded.hora,
  descripcion = excluded.descripcion,
  instagram_post_url = excluded.instagram_post_url;

-- RUTAS
insert into public.rutas (id, slug, titulo, descripcion, emoji) values
('1', 'un-dia-en-el-malecon', 'Un día en el Malecón', 'Recorrido por el río: mañana en el Malecón, almuerzo con vista y tarde en el Caimán del Río.', '🌅'),
('2', 'rumba-barranquillera', 'Rumba barranquillera', 'Noche de salsa y cumbia: La Troja y Caimán del Río para vivir la música en vivo.', '🕺'),
('3', 'cultura-y-comida', 'Cultura y comida', 'Museo del Carnaval por la mañana y cena con vista en Ventana al Mundo.', '🎭')
on conflict (id) do update set
  slug = excluded.slug,
  titulo = excluded.titulo,
  descripcion = excluded.descripcion,
  emoji = excluded.emoji;

-- Orden de lugares en cada ruta
insert into public.ruta_lugares (ruta_id, lugar_id, orden) values
('1', '1', 1), ('1', '4', 2), ('1', '5', 3),
('2', '2', 1), ('2', '5', 2),
('3', '3', 1), ('3', '4', 2)
on conflict (ruta_id, lugar_id) do update set orden = excluded.orden;
