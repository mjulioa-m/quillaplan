-- =============================================================================
-- Eventos Tuboleta Barranquilla (resultados de búsqueda ciudad 12024)
-- Fuente: https://tuboleta.com/es/resultados-de-busqueda?ciudades=12024&categorias=All&fecha_inicio=&fecha_final=&s=
-- Ejecutar en Supabase SQL Editor. Requiere que la tabla lugares tenga los ids
-- de poblacion_datos_reales (cultura-1, cultura-3, cultura-4, cultura-6, cultura-20, gratis-1).
-- Si usas solo lugares.sql (ids 1-8), cambia: cultura-1→3, cultura-3→3, cultura-4→4,
-- cultura-6→6, cultura-20→6, gratis-1→1 antes de ejecutar.
-- =============================================================================

INSERT INTO public.eventos (id, lugar_id, titulo, fecha, hora, descripcion, instagram_post_url) VALUES
-- Vía 40 / Cumbiódromo (cultura-4)
('tuboleta-1', 'cultura-4', 'Carnaval de Barranquilla 2026', '2026-02-12', '10:00', 'Programación oficial del Carnaval en el Cumbiódromo Vía 40.', 'https://tuboleta.com'),
('tuboleta-10', 'cultura-4', 'MULATA PLATAFORMA VIP VIA 40 - BATALLA DE FLORES', '2026-02-14', '10:30', 'Batalla de Flores con plataforma VIP en Vía 40.', 'https://tuboleta.com'),
('tuboleta-13', 'cultura-4', 'MULATA PLATAFORMA VIP VIA 40 - GRAN PARADA DE TRADICION', '2026-02-15', '10:30', 'Gran Parada de Tradición con plataforma VIP en Vía 40.', 'https://tuboleta.com'),

-- Gran Malecón / La Noria (gratis-1)
('tuboleta-2', 'gratis-1', 'LUNA DEL RÍO - BARRANQUILLA', '2026-02-12', '18:00', 'Evento en La Noria, Gran Malecón Barranquilla. Temporada hasta diciembre 2026.', 'https://tuboleta.com'),
('tuboleta-4', 'gratis-1', 'NOCHE DEL RIO 2026', '2026-02-12', '19:00', 'Noche del Río en Carrera 50, Barranquilla.', 'https://tuboleta.com'),
('tuboleta-6', 'gratis-1', 'BAILA LA CALLE 2026', '2026-02-12', '17:00', 'Baila la Calle en Carrera 50, Barranquilla.', 'https://tuboleta.com'),

-- Museo del Carnaval (cultura-1)
('tuboleta-3', 'cultura-1', 'MUSEO DEL CARNAVAL', '2026-02-12', '09:00', 'Visita y eventos en el Museo de Carnaval de Barranquilla.', 'https://tuboleta.com'),
('tuboleta-12', 'cultura-1', 'TRAVESÍA 2026', '2026-02-14', '16:00', 'TRAVESÍA 2026 en Casa del Carnaval y Vía 40.', 'https://tuboleta.com'),

-- Teatro (cultura-20 = Teatro Amira de la Rosa, como referencia para teatros)
('tuboleta-5', 'cultura-20', 'ASÍ SUENA MI CARNAVAL Y SEUSS EN TIERRA DE CARNAVAL', '2026-02-13', '19:00', 'Función en Teatro José Consuegra Higgins.', 'https://tuboleta.com'),
('tuboleta-8', 'cultura-20', 'SEUSS EN TIERRA DE CARNAVAL', '2026-02-13', '18:00', 'Espectáculo en Teatro José Consuegra Higgins.', 'https://tuboleta.com'),
('tuboleta-14', 'cultura-20', 'GORDCONSEJOS - B/QUILLA', '2026-03-19', '20:00', 'Comedia en Teatro José Consuegra Higgins.', 'https://tuboleta.com'),
('tuboleta-16', 'cultura-20', 'GALA IMPERIAL VIENESA', '2026-04-13', '19:00', 'Gala Imperial Vienesa en Teatro José Consuegra Higgins.', 'https://tuboleta.com'),
('tuboleta-17', 'cultura-20', 'FRAGMENTADO (BARRANQUILLA)', '2026-04-18', '20:00', 'Obra en Teatro La Sala, Barranquilla.', 'https://tuboleta.com'),

-- Estadio Romelio Martínez (cultura-3)
('tuboleta-7', 'cultura-3', 'CORONACION DE LOS REYES DEL CARNAVAL 2026', '2026-02-13', '20:00', 'Coronación de los Reyes del Carnaval en el Estadio Romelio Martínez.', 'https://tuboleta.com'),
('tuboleta-9', 'cultura-3', 'METROCONCIERTO HISTÓRICO DE CARNAVAL 2026', '2026-02-14', '21:00', 'Concierto en el Estadio Romelio Martínez.', 'https://tuboleta.com'),
('tuboleta-15', 'cultura-3', 'BLESSD | EL MEJOR HOMBRE DEL MUNDO TOUR - BARRANQUILLA', '2026-03-21', '20:00', 'Concierto de Blessd en el Estadio Romelio Martínez.', 'https://tuboleta.com'),
('tuboleta-18', 'cultura-3', 'J BALVIN MADE IN BARRANQUILLA', '2026-05-01', '20:00', 'Concierto de J Balvin en el Estadio Romelio Martínez.', 'https://tuboleta.com'),

-- Puerta de Oro (cultura-6)
('tuboleta-11', 'cultura-6', 'RUMBODROMO DEL RIO (14 FEB)', '2026-02-14', '19:00', 'Rumbódromo del Río en Explanada Puerta de Oro.', 'https://tuboleta.com')
ON CONFLICT (id) DO UPDATE SET
  lugar_id = excluded.lugar_id,
  titulo = excluded.titulo,
  fecha = excluded.fecha,
  hora = excluded.hora,
  descripcion = excluded.descripcion,
  instagram_post_url = excluded.instagram_post_url;
