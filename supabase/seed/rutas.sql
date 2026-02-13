-- Seed: rutas e itinerarios. Ejecutar después de lugares.

insert into public.rutas (id, slug, titulo, descripcion, emoji) values
('1', 'un-dia-en-el-malecon', 'Un día en el Malecón', 'Recorrido por el río: mañana en el Malecón, almuerzo con vista y tarde en el Caimán del Río.', '🌅'),
('2', 'rumba-barranquillera', 'Rumba barranquillera', 'Noche de salsa y cumbia: La Troja y Caimán del Río para vivir la música en vivo.', '🕺'),
('3', 'cultura-y-comida', 'Cultura y comida', 'Museo del Carnaval por la mañana y cena con vista en Ventana al Mundo.', '🎭')
on conflict (id) do update set
  slug = excluded.slug,
  titulo = excluded.titulo,
  descripcion = excluded.descripcion,
  emoji = excluded.emoji;

insert into public.ruta_lugares (ruta_id, lugar_id, orden) values
('1', '1', 1), ('1', '4', 2), ('1', '5', 3),
('2', '2', 1), ('2', '5', 2),
('3', '3', 1), ('3', '4', 2)
on conflict (ruta_id, lugar_id) do update set orden = excluded.orden;
