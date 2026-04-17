# KANNGY Content Engine v10.4 (100% Local, sin APIs externas)

## Proyecto
Sistema de generacion de contenido viral para redes sociales (Facebook + TikTok) enfocado en El Guamo, Tolima, Colombia. Marca personal KANNGY.

## Stack
- **Frontend:** React 18 + Vite 6 (puerto 3000)
- **Backend:** Node.js + Hono (puerto 3001)
- **Base de datos:** SQLite via sql.js (`data/kanngy.db`)
- **Exportacion:** docx (Word) + pdfkit (PDF)
- JavaScript puro (NO TypeScript)
- 100% local, cero servicios cloud, cero APIs externas
- Flujo IA: los botones copian el prompt — el usuario lo pega en Claude.ai, ChatGPT u otro LLM manualmente

## Comandos
- `npm run dev` — Frontend Vite en http://localhost:3000
- `npm run server` — Backend Hono en http://localhost:3001
- `INICIAR.bat` — Levanta backend + frontend juntos (Windows)
- `bash start.sh` — Levanta backend + frontend juntos (Linux/Mac)
- `npm run build` — Compila frontend para produccion
- Vite proxy: `/api` → `http://localhost:3001`

## Backend (server/) — solo 4 archivos
- `server/index.js` — Entry point Hono, CORS, rutas
- `server/db.js` — Schema SQLite (2 tablas), initDb(), constante CAL
- `server/routes/api.js` — Endpoint generate-week
- `server/routes/export.js` — Endpoint plan-pdf

## API Endpoints (solo los realmente usados)
- `GET /api/health` — Status check
- `POST /api/generate-week` — Genera plantillas semanales en SQLite
- `POST /api/export/plan-pdf` — Exporta plan semanal a PDF

## Cambios en v10.4 (depuracion total)
- Eliminada integracion Google Gemini (`/api/ai/*`, `@google/genai`, `dotenv`, `.env`)
- Eliminadas rutas huerfanas: `backup.js`, `metrics.js`
- Eliminados endpoints sin uso: `calendar-states` GET/PUT, `migrate`, `generate-batch`, `pieces` GET/PUT, `settings` GET/PUT, `export/docx`, `export/pdf`
- Eliminados componentes sin uso: `AnimationPanel`, `BackupManager`, `BatchGenerator`, `MetricsPanel`
- Eliminadas dependencias sin uso: `zod`, `docx`
- Eliminado `mockup-workspace.html`
- Eliminadas tablas `metrics` y `settings` del schema SQLite

## Base de datos (data/kanngy.db)
- `calendars` — week_start, day_index (0-6), state (0-3)
- `pieces` — calendar_id, pilar, dia, content_json, prompt_used

## Arquitectura del codigo

### Frontend (`src/App.jsx`)
1. **KANNGY_V10_PROMPT** — System prompt principal con variables {{FECHA}}, {{TEMPORADA}}, {{TRENDS}}, etc.
2. **MITO_PROMPT(mito, lugar)** — Generador de prompt para posts de mitos en Facebook
3. **Constantes de datos** — CAL, ESTADOS, MITOS, LUGARES, COMPAT, IMG_LOCS, REF_PROMPTS
4. **Funciones** — doCopy, doSend, buildPrompt, loadEst, saveEst, getMonday
5. **Componentes** — CB (CopyButton), SB (SendButton), PB (PromptBox), PP (PromptPanel)
6. **App** — 7 tabs: Inicio, Generar, Semana, Calendario, Imagen + Video, Mitos, Comandos

### Tab "Semana" (Preparar)
- Selector de semana con navegacion prev/next
- Boton "Generar Semana Completa" → POST /api/generate-week
- Cards expandibles por dia con preview de contenido
- Exportacion PDF via POST /api/export/plan-pdf

## Reglas criticas de codigo

### NO usar (rompen el compilador JSX del artefacto Claude.ai):
- Template literals (backticks) en constantes de modulo
- `new Function()`
- `async/await` en event handlers
- `navigator.clipboard` (no disponible en sandbox)
- CSS variables `var(--color-*)` (no inyectadas en sandbox)
- Arrow functions con destructuring en useState: usar `var _s = useState(0), s = _s[0], ss = _s[1]`

### SI usar:
- Strings normales con concatenacion (+) o .replace()
- `document.execCommand("copy")` para clipboard
- `window.sendPrompt` con try-catch para enviar a Claude
- Colores hexadecimales directos
- `function` declarations en vez de arrow functions para componentes

## Basilica Santa Ana — Descripcion REAL (obligatoria en prompts)

Basada en fotos reales verificadas del cliente:
- DOS torres campanario (NO una)
- Cupulas redondeadas color ROJO TERRACOTA con cruces
- Torre IZQUIERDA tiene RELOJ
- Fachada TRES niveles, DOS TONOS: crema-amarillo arriba, rojo-terracota abajo
- ESTATUAS BLANCAS seccion central entre torres
- VOLUTAS barrocas decorativas
- Ventanas en ARCO
- Gran arco central de entrada
- Estilo BARROCO COLONIAL
- Construida desde 1899, Monumento Nacional 1959
- Esquina Carrera 11 con Calle 11

## Restricciones de realismo (en todos los prompts de imagen)
- NO inventar arquitectura
- NO carros ni vehiculos motorizados (solo bicicletas, caballos, mulas, carretas)
- NO hacer el pueblo mas urbano o turistico
- Guamo = pueblo pequeno, humilde, plano, 28°C
- Estetica documental, NO fantasia vintage cinematografica

## MCP (Claude Code)
- `.claude/mcp.json` — Config de servidores MCP (SQLite + filesystem)
- `.claude/skills/backend-mcp.md` — Guia del backend y DB
- `.claude/skills/ui-react.md` — Reglas de codigo React
- `.claude/skills/export-pdf.md` — Flujo de exportacion
- `.claude/skills/autonomous-dev.md` — Desarrollo autonomo

## Documentacion
- `docs/README.md` — Estructura completa del proyecto
- `docs/SISTEMA_PROMPTS.md` — Como funciona el sistema de prompts
- `docs/DOC_TECNICA.md` — Documentacion tecnica detallada
- `docs/PLAN_MEJORAS.md` — Plan de mejoras v8 (historico)
- `docs/ESTRUCTURA_PROYECTO.md` — Estructura detallada del proyecto

## Perfiles KANNGY
- Facebook: https://www.facebook.com/share/1AwabkRkzZ/
- TikTok: https://www.tiktok.com/@miguamotolima
