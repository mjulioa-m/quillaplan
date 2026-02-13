# Corrección del error en horario_slots (JSON inválido)

## Error
```
sintaxis de entrada no válida para el tipo json ... Se esperaba un valor JSON, pero se encontró ","
"dias":,  ← falta el valor (array de días)
```

## Solución
En tu script SQL, haz **Buscar y reemplazar** en todo el archivo:

| Buscar | Reemplazar con |
|--------|-----------------|
| `"dias":,` | `"dias":[0,1,2,3,4,5,6],` |

- **Buscar:** `"dias":,`
- **Reemplazar por:** `"dias":[0,1,2,3,4,5,6],`

Eso deja **todos los días** (0=domingo a 6=sábado). Si luego quieres restringir por día (ej. solo Lun–Sáb), usa por ejemplo `[1,2,3,4,5,6]` en esas filas.

## Caso especial (dos bloques en un mismo horario_slots)
Si tienes algo como:
```json
[{"dias":,"desde":"14:30","hasta":"18:00"}, {"dias":,"desde":"07:00","hasta":"15:00"}]
```
aplica el mismo reemplazo **dos veces** (una por cada `"dias":,`). O reemplazar todo de una vez: en la mayoría de editores "Reemplazar todo" corrige todas las ocurrencias.

## Ejemplo correcto
```sql
'[{"dias":[0,1,2,3,4,5,6],"desde":"12:00","hasta":"23:00"}]'::jsonb
```

Después de reemplazar, vuelve a ejecutar el script en el SQL Editor de Supabase.
