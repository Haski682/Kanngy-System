# KANNGY Desarrollo Autonomo

## Flujo de trabajo autonomo
1. Leer CLAUDE.md para contexto del proyecto
2. Verificar estado actual con `GET /api/health`
3. Consultar DB via MCP sqlite para entender datos existentes
4. Implementar cambios respetando reglas de codigo (ver ui-react skill)
5. Verificar que las 7 tabs funcionan correctamente
6. Exportar DOCX/PDF de prueba si se modifico exportacion

## Comandos de desarrollo
- `npm run dev` — Frontend Vite en :3000
- `npm run server` — Backend Hono en :3001
- `INICIAR.bat` — Levanta ambos en Windows

## Verificaciones obligatorias antes de entregar
- Las 7 tabs renderizan sin errores
- API responde en /api/health
- Calendario persiste estados
- Exportacion genera archivos validos
- No se rompio el flujo de copiar/pegar prompts

## Migracion de datos
- localStorage["kg10"] se migra automaticamente a SQLite
- Backup en localStorage["kg10_backup"]
- Si backend no disponible, localStorage funciona como fallback

## Reglas de seguridad
- Validar todo input con try/catch
- No usar eval() ni inyecciones
- Rutas API solo aceptan JSON
- SQLite con WAL mode para concurrencia
