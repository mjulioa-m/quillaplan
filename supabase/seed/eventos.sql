-- Seed: eventos de ejemplo. Ejecutar después de lugares.
-- Las fechas usan current_date para que "hoy" y "esta semana" tengan datos.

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
