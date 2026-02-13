# Supabase – QuillaPlan

## Crear todas las tablas (recomendado)

1. Entra a tu proyecto en [Supabase](https://supabase.com/dashboard).
2. Abre **SQL Editor** (menú izquierdo).
3. Pulsa **New query**.
4. Copia y pega **todo** el contenido de `migrations/000_run_all.sql`.
5. Pulsa **Run**.

Con eso quedan creadas todas las tablas que usa la app.

---

## Tablas creadas

| Archivo | Tabla | Uso en la app |
|--------|--------|----------------|
| 001_comments.sql | `comments` | Reseñas y respuestas en el detalle del plan |
| 002_lugares.sql | `lugares` | Planes/lugares (detalle, mapa, listados) |
| 003_eventos.sql | `eventos` | Eventos por lugar (pestaña Eventos) |
| 004_rutas.sql | `rutas` | Rutas / itinerarios |
| 005_ruta_lugares.sql | `ruta_lugares` | Orden de lugares en cada ruta |
| 006_favoritos.sql | `favoritos` | Favoritos por dispositivo (`device_id`) |
| 007_ire.sql | `ire` | “Iré” + hora por dispositivo y lugar |

Si prefieres ejecutar migración por migración, hazlo en orden numérico (001 → 002 → … → 007).
