# KANNGY Exportacion PDF/DOCX

## Flujo de exportacion
1. Usuario genera semana en tab "Preparar Semana"
2. Datos se guardan en SQLite (tabla `pieces`)
3. Click "Descargar DOCX" o "Descargar PDF"
4. Frontend llama POST /api/export/docx o /api/export/pdf con {week_start}
5. Backend lee piezas de la semana desde DB
6. Genera documento con libreria correspondiente
7. Retorna binary stream al frontend
8. Frontend crea blob URL y dispara descarga

## Librerias
- `docx` (npm) — Genera archivos Word (.docx)
- `pdfkit` (npm) — Genera archivos PDF

## Estructura del documento
- Portada: "KANNGY Content Engine — Plan Semanal — Semana del [fecha]"
- 7 secciones (una por dia): Pilar, objetivo, contenido, 15 secciones de la pieza
- Footer con fecha de generacion

## Archivos
- `server/routes/export.js` — Endpoints de exportacion
- Colores KANNGY: morado #8B5CF6 para headers, azul #3B82F6 para labels
