# Brief: Datos reales para QuillaPlan

**Objetivo:** Que una IA (o persona) busque información real sobre Barranquilla, Colombia, y genere los datos para llenar las tablas de Supabase y que la aplicación QuillaPlan muestre planes, eventos y rutas reales.

**Contexto:** QuillaPlan es una app de planes y cosas que hacer en Barranquilla. Muestra lugares (restaurantes, rumba, cultura, planes gratis), eventos en esos lugares, y rutas/itinerarios que combinan varios lugares. Los datos se guardan en Supabase en las tablas descritas abajo.

---

## Tablas y qué datos buscar

### 1. `public.lugares`

**Qué es:** Lugares o “planes” en Barranquilla (restaurantes, bares, museos, parques, etc.).

| Columna | Tipo | Obligatorio | Qué buscar / formato |
|--------|------|-------------|----------------------|
| `id` | text (PK) | Sí | Identificador único corto, ej: `1`, `2`, `malecon`, `la-troja`. |
| `nombre` | text | Sí | Nombre oficial del lugar. |
| `categoria` | text | Sí | **Solo uno de:** `comida`, `rumba`, `cultura`, `gratis`. |
| `precio` | text | Sí | Nivel de precio mostrado al usuario: ej. `$`, `$$`, `$$$`. |
| `precio_desde` | text | Sí | Texto legible: ej. `Gratis`, `Desde $25.000`, `Desde $15.000`. |
| `distancia` | text | Sí | Ej. `2.3 km`, `5 km` (referencia desde centro/uno fijo). |
| `imagen` | text | Sí | URL de una imagen representativa (que se pueda usar en la app). |
| `imagenes_extra` | text[] | No | Array de URLs de más fotos. En SQL: `array['url1','url2']` o null. |
| `descripcion` | text | Sí | Párrafo corto que describa el lugar (1–3 oraciones). |
| `horario` | text | Sí | Texto legible: ej. `Lun–Dom 12:00–23:00`, `Abierto 24 horas`. |
| `horario_slots` | jsonb | No | Para “abierto ahora”. Array de objetos: `[{"dias":[0,1,2,3,4,5,6],"desde":"09:00","hasta":"22:00"}]`. `dias`: 0=domingo, 1=lunes … 6=sábado. `desde`/`hasta` en 24h `HH:mm`. |
| `direccion` | text | Sí | Dirección completa, Barranquilla. |
| `telefono` | text | No | Ej. `+57 305 123 4567` o null. |
| `sitio_web` | text | No | URL oficial o null. |
| `reserva_url` | text | No | Enlace para reservar (mesa, entrada) o null. |
| `comprar_url` | text | No | Enlace para comprar entradas o acceder al plan o null. |
| `instagram` | text | No | URL de Instagram del lugar o @usuario, o null. |
| `lat` | double precision | Sí | Latitud (ej. 10.9878 para Barranquilla). |
| `lng` | double precision | Sí | Longitud (ej. -74.788 para Barranquilla). |

**Qué buscar en la web:** Lugares reales de Barranquilla: restaurantes, bares, discotecas, museos, parques, miradores, playas cercanas, etc. Priorizar datos verificables (sitio web, redes, horarios, dirección, precios aproximados).

---

### 2. `public.eventos`

**Qué es:** Eventos concretos (conciertos, talleres, noches temáticas, etc.) que ocurren en un lugar.

| Columna | Tipo | Obligatorio | Qué buscar / formato |
|--------|------|-------------|----------------------|
| `id` | text (PK) | Sí | Identificador único, ej. `e1`, `e2`, `concierto-mar-2025`. |
| `lugar_id` | text | Sí | Debe existir en `lugares.id`. |
| `titulo` | text | Sí | Nombre del evento. |
| `fecha` | date | Sí | Formato `YYYY-MM-DD`. |
| `hora` | text | Sí | Ej. `20:00`, `19:30` (24h). |
| `descripcion` | text | No | Texto corto opcional. |
| `instagram_post_url` | text | No | URL de publicación del evento en Instagram o null. |

**Qué buscar en la web:** Eventos reales en Barranquilla: en páginas de lugares, redes sociales, agendarios culturales, carteleras de bares/restaurantes. Priorizar eventos con fecha y lugar claros.

---

### 3. `public.rutas`

**Qué es:** Rutas o itinerarios que agrupan varios lugares en un orden (ej. “Un día en el Malecón”, “Rumba barranquillera”).

| Columna | Tipo | Obligatorio | Qué buscar / formato |
|--------|------|-------------|----------------------|
| `id` | text (PK) | Sí | Identificador único, ej. `1`, `2`, `malecon-dia`. |
| `slug` | text (unique) | Sí | Para URL: solo minúsculas, guiones, sin tildes. Ej. `un-dia-en-el-malecon`. |
| `titulo` | text | Sí | Nombre de la ruta. |
| `descripcion` | text | Sí | Descripción corta del itinerario. |
| `emoji` | text | Sí | Un emoji representativo, ej. 🌅 🕺 🎭 🍽️ |

**Qué buscar en la web:** Itinerarios típicos o recomendados en Barranquilla (día en el Malecón, ruta de rumba, ruta cultural, ruta gastronómica, etc.). Definir 3–5 rutas con lugares que existan en `lugares`.

---

### 4. `public.ruta_lugares`

**Qué es:** Orden de los lugares en cada ruta.

| Columna | Tipo | Obligatorio | Qué buscar / formato |
|--------|------|-------------|----------------------|
| `ruta_id` | text | Sí | Debe existir en `rutas.id`. |
| `lugar_id` | text | Sí | Debe existir en `lugares.id`. |
| `orden` | smallint | Sí | 1, 2, 3… orden de parada en la ruta. |

**Qué buscar:** Para cada ruta definida en `rutas`, listar los `lugar_id` en el orden de la ruta y rellenar `orden` (1 = primera parada, 2 = segunda, etc.).

---

### 5. Otras tablas (opcional para este brief)

- **`public.comments`**: Comentarios/reseñas por lugar. Se pueden dejar vacíos o llenar con reseñas de ejemplo.
- **`public.favoritos`** y **`public.ire`**: Datos de uso de la app (por usuario/dispositivo). No hace falta llenarlos para “datos reales” de contenido.

---

## Formato de salida que debe generar la IA

La IA debe devolver **scripts SQL** listos para ejecutar en Supabase (SQL Editor), en este orden:

1. **Lugares** – `INSERT INTO public.lugares (...) VALUES (...)` con todos los campos. Usar `ON CONFLICT (id) DO UPDATE SET ...` para poder re-ejecutar.
2. **Eventos** – `INSERT INTO public.eventos (...)` con `lugar_id` que existan en `lugares`. `ON CONFLICT (id) DO UPDATE SET ...`.
3. **Rutas** – `INSERT INTO public.rutas (...)` con `ON CONFLICT (id) DO UPDATE SET ...`.
4. **Ruta_lugares** – `INSERT INTO public.ruta_lugares (ruta_id, lugar_id, orden) VALUES (...)` con `ON CONFLICT (ruta_id, lugar_id) DO UPDATE SET orden = excluded.orden`.

- Fechas en **eventos**: usar `current_date` o `(current_date + 1)` etc. si se quieren fechas relativas; o fechas fijas `'2025-03-15'` si son eventos concretos.
- **horario_slots** en lugares: JSON válido, ej.  
  `'[{"dias":[1,2,3,4,5],"desde":"09:00","hasta":"18:00"}]'::jsonb`
- **imagenes_extra**: en SQL, `array['https://...','https://...']` o `null`.

---

## Instrucción resumida para la IA

> Busca en la web datos reales de Barranquilla, Colombia, para una app de planes (QuillaPlan). Necesito:
> 1. **Lugares:** restaurantes, bares, rumba, cultura, planes gratis (nombre, dirección, horario, precios, redes, coordenadas aproximadas, descripción, imagen si hay).
> 2. **Eventos:** eventos reales o representativos en esos lugares (título, fecha, hora, lugar, opcional enlace Instagram).
> 3. **Rutas:** 3–5 itinerarios típicos (ej. “Un día en el Malecón”, “Rumba barranquillera”) con título, descripción, emoji y orden de lugares.
>
> Genera SQL listo para Supabase: INSERT con ON CONFLICT DO UPDATE para las tablas `lugares`, `eventos`, `rutas` y `ruta_lugares`. Respeta los tipos y valores permitidos (categorías, formato de horario_slots, slugs sin tildes). Usa este documento como referencia de columnas y formatos.

Con este .md puedes decirle a una IA: “Usa el archivo BRIEF_DATOS_REALES.md y genera los SQL para llenar la app con datos reales de Barranquilla.”
