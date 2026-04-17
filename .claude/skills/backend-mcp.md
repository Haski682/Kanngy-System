# KANNGY Backend & MCP

## Stack del backend
- Hono (API ultraligera) en puerto 3001
- better-sqlite3 + drizzle-orm
- Base de datos en `data/kanngy.db`

## Tablas SQLite
- `calendars`: week_start, day_index (0-6), state (0-3)
- `pieces`: pilar, dia, content_json, prompt_used
- `metrics`: piece_id, platform, views, likes, comments, shares
- `settings`: key-value store

## Endpoints principales
- `GET /api/health` — Status
- `GET /api/calendar-states?week=YYYY-MM-DD` — Estados de la semana
- `PUT /api/calendar-states` — Actualizar estado de un dia
- `POST /api/generate-week` — Generar plantillas de 7 piezas
- `GET /api/pieces?week=YYYY-MM-DD` — Listar piezas
- `PUT /api/pieces/:id` — Actualizar contenido de pieza
- `POST /api/export/docx` — Exportar Word
- `POST /api/export/pdf` — Exportar PDF
- `POST /api/metrics` — Registrar metricas
- `GET /api/settings` — Leer configuracion
- `PUT /api/settings` — Actualizar configuracion

## MCP
- Usa `@modelcontextprotocol/server-sqlite` para queries directas a la DB
- Usa `@modelcontextprotocol/server-filesystem` para leer/escribir archivos

## Archivos clave
- `server/index.js` — Entry point
- `server/db.js` — Schema y conexion
- `server/routes/api.js` — Endpoints CRUD
- `server/routes/export.js` — Generacion DOCX/PDF
