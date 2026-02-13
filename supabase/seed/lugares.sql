-- Seed: insertar los 8 lugares actuales en public.lugares.
-- Ejecutar en Supabase SQL Editor después de 000_run_all.sql (o 002_lugares.sql).

insert into public.lugares (
  id, nombre, categoria, precio, precio_desde, distancia, imagen, imagenes_extra,
  descripcion, horario, horario_slots, direccion, telefono, sitio_web, reserva_url, comprar_url, instagram, lat, lng
) values
('1', 'Gran Malecón', 'gratis', '$$', 'Gratis', '2.3 km',
 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80'],
 'El Gran Malecón del Río es uno de los espacios públicos más emblemáticos de Barranquilla. Ideal para caminar, hacer ejercicio o disfrutar de la brisa con vista al río Magdalena. Cuenta con cicloruta, zonas verdes y eventos al aire libre los fines de semana.',
 'Abierto 24 horas', '[{"dias":[0,1,2,3,4,5,6],"desde":"00:00","hasta":"23:59"}]'::jsonb,
 'Av. del Río con Calle 72, Barranquilla', null, null, null, null, null, 10.9878, -74.788),

('2', 'La Troja', 'rumba', '$$', 'Desde $25.000', '1.8 km',
 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=80'],
 'La Troja es un ícono de la rumba barranquillera. Salsa, cumbia y música en vivo en un ambiente auténtico. Lugar de peregrinación para amantes del baile y la música caribeña. No te pierdas las noches de orquesta en vivo.',
 'Jue–Dom 8:00 p. m. – 2:00 a. m.', '[{"dias":[0,4,5,6],"desde":"20:00","hasta":"02:00"}]'::jsonb,
 'Calle 33 #33-36, Barranquilla', '+57 305 123 4567', 'https://latroja.com', null, 'https://latroja.com/entradas', 'https://instagram.com/latrojabarranquilla', 10.991, -74.782),

('3', 'Museo del Carnaval', 'cultura', '$', 'Desde $8.000', '3.1 km',
 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80'],
 'Conoce la historia y la magia del Carnaval de Barranquilla, declarado Obra Maestra del Patrimonio Oral e Inmaterial de la Humanidad por la UNESCO. Trajes, máscaras, fotos y experiencias interactivas para toda la familia.',
 'Mar–Dom 9:00 a. m. – 5:00 p. m.', '[{"dias":[0,2,3,4,5,6],"desde":"09:00","hasta":"17:00"}]'::jsonb,
 'Carrera 54 #49B-39, Barranquilla', null, 'https://www.carnavaldebarranquilla.org', null, 'https://www.carnavaldebarranquilla.org/visita', 'https://instagram.com/museodelcarnaval', 10.9885, -74.781),

('4', 'Ventana al Mundo', 'comida', '$$$', 'Desde $35.000', '4.0 km',
 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80'],
 'Restaurante con vista panorámica y cocina de autor. Fusión de sabores del Caribe con toques internacionales. Perfecto para una cena especial o un almuerzo de negocios con la mejor vista de la ciudad.',
 'Lun–Dom 12:00 p. m. – 11:00 p. m.', '[{"dias":[0,1,2,3,4,5,6],"desde":"12:00","hasta":"23:00"}]'::jsonb,
 'Carrera 51B #84-220, Barranquilla', '+57 305 987 6543', 'https://ejemplo-restaurante.com', 'https://ejemplo-restaurante.com/reservas', null, null, 10.992, -74.775),

('5', 'Caimán del Río', 'rumba', '$$', 'Desde $20.000', '2.7 km',
 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=400&q=80'],
 'Bar y terraza con ambiente caribeño. Cócteles, música en vivo y buena vibra junto al río. Ideal para after office o plan con amigos. Los fines de semana hay DJ y eventos temáticos.',
 'Mié–Dom 5:00 p. m. – 12:00 a. m.', '[{"dias":[0,3,4,5,6],"desde":"17:00","hasta":"00:00"}]'::jsonb,
 'Malecón del Río, Módulo 5, Barranquilla', null, null, null, null, null, 10.987, -74.789),

('6', 'Parque Cultural del Caribe', 'cultura', '$$', 'Desde $12.000', '3.5 km',
 'https://images.unsplash.com/photo-1559827260-dc66d43bef33?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=400&q=80'],
 'Espacio dedicado a la historia y la cultura del Caribe colombiano. Exposiciones, talleres y eventos que celebran la identidad regional. Ideal para una tarde de aprendizaje y diversión en familia.',
 'Mar–Dom 9:00 a. m. – 6:00 p. m.', '[{"dias":[0,2,3,4,5,6],"desde":"09:00","hasta":"18:00"}]'::jsonb,
 'Calle 36 #46-66, Barranquilla', null, null, null, null, null, 10.984, -74.779),

('7', 'Playa Puerto Colombia', 'gratis', '$', 'Gratis (parqueadero desde $5.000)', '18 km',
 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80'],
 'A pocos minutos de Barranquilla, la playa de Puerto Colombia invita a desconectarse. Puesto de comidas, brisa y atardeceres inolvidables. Perfecto para un día de sol y mar.',
 'Abierto todo el día', '[{"dias":[0,1,2,3,4,5,6],"desde":"00:00","hasta":"23:59"}]'::jsonb,
 'Puerto Colombia, Atlántico', null, null, null, null, null, 11.019, -74.876),

('8', 'Bar La Cueva', 'rumba', '$$', 'Desde $18.000', '2.1 km',
 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
 array['https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=400&q=80'],
 'Referente de la vida nocturna y la bohemia barranquillera. Música en vivo, tertulias y el mejor ambiente para cerrar la noche. Cuna de artistas y escritores del Caribe.',
 'Lun–Sáb 6:00 p. m. – 2:00 a. m.', '[{"dias":[1,2,3,4,5,6],"desde":"18:00","hasta":"02:00"}]'::jsonb,
 'Calle 33 #43-127, Barranquilla', '+57 305 555 0123', null, null, null, 'https://instagram.com/barlacueva', 10.989, -74.784)
on conflict (id) do update set
  nombre = excluded.nombre,
  categoria = excluded.categoria,
  precio = excluded.precio,
  precio_desde = excluded.precio_desde,
  distancia = excluded.distancia,
  imagen = excluded.imagen,
  imagenes_extra = excluded.imagenes_extra,
  descripcion = excluded.descripcion,
  horario = excluded.horario,
  horario_slots = excluded.horario_slots,
  direccion = excluded.direccion,
  telefono = excluded.telefono,
  sitio_web = excluded.sitio_web,
  reserva_url = excluded.reserva_url,
  comprar_url = excluded.comprar_url,
  instagram = excluded.instagram,
  lat = excluded.lat,
  lng = excluded.lng;
