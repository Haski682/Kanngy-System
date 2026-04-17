# KANNGY Content Engine v10.3 — Guia Completa del Proyecto

> Documento para que cualquier persona entienda que es, como funciona y como esta construido este sistema.

---

## 1. Que es KANNGY

KANNGY es una **marca personal de contenido** enfocada en El Guamo, Tolima (Colombia). Publica contenido nostalgico, cultural e historico sobre el pueblo en Facebook y TikTok. Actualmente tiene 29K seguidores y el objetivo es llegar a 50K.

**Este software** es la herramienta interna que usa el **Estratega** (la persona que planifica el contenido) para:

- Generar prompts de contenido para Claude AI
- Organizar la semana de publicaciones
- Crear prompts de imagen para Gemini
- Crear prompts de animacion para Kling AI
- Exportar el plan semanal como PDF profesional

**Es 100% local** — no necesita internet para funcionar (excepto para usar Claude/Gemini/Kling que son externos). No tiene cuentas, no sube datos a ningun servidor.

---

## 2. Como funciona (flujo de trabajo)

```
ESTRATEGA                           HERRAMIENTAS EXTERNAS
   |                                       |
   |  1. Abre la app (localhost:3000)       |
   |  2. Va a "Generar" o "Semana"          |
   |  3. Click "Generar PIEZA"              |
   |     → se copia el prompt               |
   |                                        |
   |  4. Pega en Claude ──────────────────> Claude AI
   |     ← recibe pieza completa            |  (genera texto)
   |        (15 secciones)                  |
   |                                        |
   |  5. Copia prompt de imagen             |
   |     y lo pega en Gemini ─────────────> Gemini / Nano Banana Pro
   |     ← recibe imagen 9:16              |  (genera imagen)
   |                                        |
   |  6. Sube imagen a Kling ─────────────> Kling AI
   |     con prompt de animacion            |  (genera video 5-8s)
   |     ← recibe video animado            |
   |                                        |
   |  7. Edita en CapCut                    |
   |  8. Publica en Facebook/TikTok         |
   |  9. Marca como "Publicado" en la app   |
   | 10. Exporta PDF del plan semanal       |
```

---

## 3. Los 6 pilares de contenido

Cada dia de la semana tiene un tipo de contenido asignado:

| Dia | Pilar | Nombre | Que se publica | Hora | Plataforma |
|-----|-------|--------|----------------|------|------------|
| Lunes | P1 | Foto Antigua Animada | Foto historica con movimiento + musica | 12:30 PM | TikTok + Facebook |
| Martes | P2+P6 | Mitos + Live | Post leyenda + Live 7:30 PM | 8:00 PM | Facebook + Live |
| Miercoles | P4 | KANNGY a Camara | Grabacion contando mito/historia | 1:00 PM | TikTok + Facebook |
| Jueves | P5+P6 | Antes/Ahora + Live | Comparacion visual + Live 7:30 PM | 12:00 PM | TikTok + FB + Live |
| Viernes | P1 | Foto Antigua Animada | Foto historica con movimiento + musica | 7:30 PM | TikTok + Facebook |
| Sabado | P3+P6 | Reel + Live | Reel reeditado + Live 8:00 PM | 10:00 AM | TikTok + FB + Live |
| Domingo | P2 | Mitos y Leyendas | Post texto + foto misteriosa | 5:00 PM | Facebook |

---

## 4. La PIEZA (que genera Claude)

Cuando el Estratega pide "Generar PIEZA", la app crea un prompt que le pide a Claude generar un documento con **15 secciones**:

| # | Seccion | Para que sirve | Donde se usa |
|---|---------|---------------|--------------|
| 1 | Idea creativa | Concepto central | Referencia interna |
| 2 | Hook (<3s) | Primera frase que atrapa | Inicio del video/post |
| 3 | Guion segundo a segundo | Estructura del video | Grabar con celular |
| 4 | Post Facebook | Texto completo para FB | Publicar en Facebook |
| 5 | Descripcion TikTok | Texto corto + emojis | Publicar en TikTok |
| 6 | CTA | Llamada a la accion | Cierre del post/video |
| 7 | Hashtags | 8-12 hashtags organizados | Facebook + TikTok |
| 8 | Musica | 3 opciones musicales | Edicion de video |
| 9 | Adaptacion plataforma | Ajustes TikTok vs FB | Referencia de formato |
| 10 | Prompt imagen | Prompt para Gemini | Generar imagen 9:16 |
| 11 | Prompt animacion | Prompt para Kling | Animar la imagen |
| 12 | Edicion | Cortes, subtitulos | CapCut / editor |
| 13 | Story adelanto | Texto + sticker 1h antes | Stories |
| 14 | Guion Live | Solo si el dia tiene P6 | Facebook Live |
| 15 | Checklist | Pasos finales + reutilizacion | Verificacion interna |

---

## 5. Stack tecnologico

### Frontend
- **React 18.3.1** — Interfaz de usuario
- **Vite 6** — Servidor de desarrollo (puerto 3000)
- **CSS nativo** con variables — Sin Tailwind ni librerias UI
- **JavaScript puro** — Sin TypeScript

### Backend
- **Hono** — API ultraligera (puerto 3001)
- **sql.js** — SQLite en JavaScript puro (sin compilacion nativa)
- **pdfkit** — Generacion de PDF
- **docx** — Generacion de Word

### Base de datos (SQLite local)
4 tablas:

| Tabla | Que guarda |
|-------|-----------|
| `calendars` | Estado de cada dia (Pendiente/En proceso/Listo/Publicado) |
| `pieces` | Piezas generadas con sus 15 secciones |
| `metrics` | Metricas de rendimiento (views, comments, shares) |
| `settings` | Configuracion general (temporada, trends, feedback) |

### Persistencia
- La base de datos se guarda automaticamente a disco despues de cada escritura
- Si el servidor se reinicia, los datos se cargan desde `data/kanngy.db`
- Backup rotativo disponible (maximo 7 archivos)

---

## 6. Las 7 tabs de la app

### Tab 1: Inicio (Dashboard)
- Anillo de progreso semanal (cuantos dias publicados)
- Proxima publicacion del dia
- Grid de 7 cuadros con el calendario (mismo que tab Calendario)
- Botones: "Generar Hoy" y "Preparar Semana"

### Tab 2: Generar
- Muestra el dia actual con su pilar, hora, plataforma y objetivo
- Boton principal: "Generar PIEZA completa" — copia el prompt al portapapeles
- 4 acciones secundarias con modal de confirmacion:
  - Manana — genera pieza del dia siguiente
  - Plan Semanal — genera plan de 7 dias
  - Ideas Extra — 5 ideas creativas adicionales
  - Emergencia — adapta trend viral al Guamo en 3 versiones

### Tab 3: Semana
- Mini calendario del mes actual (solo semanas actuales y futuras)
- Click en una semana para seleccionarla
- "Generar Semana Completa" — crea plantillas para 7 dias en la DB
- Piezas expandibles con contenido
- "Exportar Plan Semanal (PDF)" — selector de dias + descarga

### Tab 4: Calendario
- Grid de 7 cuadros (Lun-Dom)
- Cada cuadro muestra: pilar, hora, dot de estado
- Click en el dot cambia el estado: Pendiente → En proceso → Listo → Publicado
- Click en un cuadro expande un panel con detalles + boton generar pieza
- Barra de progreso arriba

### Tab 5: Imagen + Video
- **Modo "Solo Texto"**: 6 ubicaciones x 5 variaciones = 30 prompts de imagen
- **Modo "Con Referencia"**: 6 prompts para transformar fotos reales
- Al seleccionar una imagen, aparece debajo el **prompt de animacion** correspondiente
  - Boton "Prompt General" (cualquier modelo)
  - Boton "Prompt Kling AI" (optimizado)

### Tab 6: Mitos
- Generador de posts de Facebook sobre mitos y leyendas del Guamo
- 8 mitos x 8 lugares con matriz de compatibilidad
- Boton "Aleatorio" que elige combinacion valida
- Genera texto del mito + prompt de imagen llamativa

### Tab 7: Comandos
- 6 atajos rapidos:
  1. Pieza del dia (tendencias recientes)
  2. Antes vs Ahora P5 (comparativa visual)
  3. Guion Live P6 (30 minutos estructurados)
  4. Reutilizar Reel P3 (nuevo hook + musica)
  5. Guion a camara P4 (listo para grabar)
  6. Post mito + imagen (texto + prompt visual)

---

## 7. Estructura de archivos

```
kanngy-v10/
|
|-- CONFIGURACION
|   |-- package.json          Dependencias y scripts npm
|   |-- vite.config.js        Vite: puerto 3000, proxy /api → :3001
|   |-- index.html            HTML base
|   |-- INICIAR.bat           Doble click para iniciar (Windows)
|   |-- start.sh              Iniciar en Linux/Mac
|
|-- BACKEND (server/)
|   |-- index.js              Entry point Hono, registra rutas, puerto 3001
|   |-- db.js                 Conexion SQLite, schema, constante CAL, auto-persist
|   |-- routes/
|       |-- api.js            Endpoints: calendar-states, migrate, generate-week,
|       |                     generate-batch, pieces, settings
|       |-- export.js         Endpoints: plan-pdf (profesional), pdf (basico), docx
|       |-- metrics.js        Endpoints: POST/GET metricas, GET summary
|       |-- backup.js         Endpoints: POST/GET backup rotativo
|
|-- FRONTEND (src/)
|   |-- main.jsx              Monta React en el DOM
|   |-- App.jsx               Componente principal: toda la logica, constantes,
|   |                         prompts, estado, y renderizado de las 7 tabs
|   |-- styles/
|   |   |-- theme.css         Variables CSS, resets, utilidades, responsive
|   |
|   |-- components/
|       |-- layout/
|       |   |-- AppShell.jsx       Header gradiente + slot nav + main
|       |-- navigation/
|       |   |-- TabsNav.jsx        Barra nav estilo SaaS con underline
|       |-- dashboard/
|       |   |-- DashboardHome.jsx  Progress ring + proxima pub + grid
|       |-- calendar/
|       |   |-- WeeklyCalendar.jsx Grid 7 cuadros + panel expandible
|       |-- export/
|       |   |-- ExportBuilder.jsx  Selector dias + descargar PDF
|       |-- generation/
|       |   |-- PieceRenderer.jsx  Renderiza 15 secciones agrupadas
|       |-- myths/
|       |   |-- MythsPanel.jsx     Generador mitos Facebook
|       |-- ui/
|           |-- Toast.jsx          Notificaciones globales
|           |-- HelpTooltip.jsx    Notas de ayuda contextuales
|           |-- ConfirmationModal.jsx  Modal antes de acciones
|           |-- UsageGuideCard.jsx  Card con guia destino/resultado
|
|-- DATOS (data/)               gitignored
|   |-- kanngy.db              Base de datos SQLite
|   |-- backups/               Backups rotativos (max 7)
|
|-- DOCUMENTACION (docs/)
|   |-- README.md              Guia del sistema
|   |-- DOC_TECNICA.md         Arquitectura tecnica
|   |-- SISTEMA_PROMPTS.md     Como funcionan los prompts
|   |-- ESTRUCTURA_PROYECTO.md Estructura anterior
|   |-- GUIA_COMPLETA_PROYECTO.md  Este documento
|
|-- CLAUDE CODE (.claude/)
    |-- mcp.json               Servidores MCP (SQLite + filesystem)
    |-- skills/                4 skills para desarrollo autonomo
```

---

## 8. Endpoints del API

El backend corre en `http://localhost:3001`. El frontend en `:3000` usa un proxy para que `/api/*` llegue al backend.

### Calendario y estados
| Metodo | Ruta | Que hace |
|--------|------|---------|
| GET | `/api/calendar-states?week=2026-04-13` | Lee estados de los 7 dias |
| PUT | `/api/calendar-states` | Actualiza estado de un dia |

### Generacion de contenido
| Metodo | Ruta | Que hace |
|--------|------|---------|
| POST | `/api/generate-week` | Genera plantillas para 7 dias |
| POST | `/api/generate-batch` | Genera dias especificos |
| GET | `/api/pieces?week=2026-04-13` | Lista piezas de la semana |
| PUT | `/api/pieces/:id` | Actualiza contenido de una pieza |

### Exportacion
| Metodo | Ruta | Que hace |
|--------|------|---------|
| POST | `/api/export/plan-pdf` | PDF profesional con portada, resumen, guia por dia |
| POST | `/api/export/pdf` | PDF basico |
| POST | `/api/export/docx` | Documento Word |

### Otros
| Metodo | Ruta | Que hace |
|--------|------|---------|
| GET | `/api/health` | Verifica que el servidor esta activo |
| POST | `/api/migrate` | Migra datos de localStorage a SQLite |
| GET/PUT | `/api/settings` | Configuracion general |
| POST/GET | `/api/metrics` | Registrar/leer metricas |
| GET | `/api/metrics/summary` | Resumen con sugerencias |
| POST/GET | `/api/backup` | Crear/listar backups |

---

## 9. Como iniciar el proyecto

### Requisitos
- Node.js (v18+)
- npm

### Primera vez
```bash
cd kanngy-v10
npm install
```

### Iniciar (Windows)
Doble click en `INICIAR.bat`

### Iniciar (manual)
Terminal 1:
```bash
npm run server    # Backend en http://localhost:3001
```
Terminal 2:
```bash
npm run dev       # Frontend en http://localhost:3000
```

### Abrir en el navegador
```
http://localhost:3000
```

---

## 10. Como se genera el PDF

1. Ve a la tab **Semana**
2. Selecciona la semana en el calendario
3. Click **"Generar Semana Completa"**
4. Click **"Exportar Plan Semanal (PDF)"**
5. Selecciona los dias a incluir
6. Click **"Descargar PDF"**

El PDF contiene:
- **Portada**: Logo KANNGY, fecha, "Estratega KANNGY"
- **Resumen semanal**: Tabla con dia, pilar, hora, plataforma, objetivo
- **Pagina por dia**: Header con color del pilar + Guia de ejecucion en 5 pasos:
  1. Generar contenido (Claude)
  2. Generar imagen (Gemini)
  3. Animar imagen (Kling)
  4. Editar y publicar
  5. Story + seguimiento
- **Prompt para Claude** listo para copiar
- **Contraportada** con branding

---

## 11. Constantes importantes del sistema

### Voz y tono de KANNGY
- Usa: ome, vea pues, dizque, parce, que vaina
- Ritmo de vecino contando historias
- PROHIBIDO: lenguaje corporativo, turistico, generico
- Siempre mencionar Guamo o Tolima
- CTA obligatorio en cada pieza

### Basilica Santa Ana (descripcion verificada)
- DOS torres campanario (nunca una)
- Cupulas ROJAS terracota con cruces
- RELOJ en torre izquierda
- Fachada 3 niveles, 2 tonos: crema arriba, rojo abajo
- Estatuas blancas, volutas barrocas, arco central
- Construida desde 1899, Monumento Nacional 1959

### Restricciones de realismo en imagenes
- NO inventar arquitectura
- NO vehiculos motorizados (solo bicis, caballos, mulas)
- NO hacer el pueblo mas urbano o turistico
- Guamo = pueblo pequeno, humilde, plano, 28 grados
- Estetica documental, NO fantasia vintage cinematografica

### Mitos disponibles
1. La Llorona del Rio Luisa
2. El Mohan del Guamo
3. La Patasola de los canaduzales
4. El Duende de la iglesia Santa Ana
5. La Madremonte en Semana Santa
6. El Sombreron de las fiestas
7. Apariciones en el cementerio viejo
8. La bruja que volaba sobre el Guamo

### Lugares disponibles
1. Plaza de Bolivar
2. Basilica Santa Ana
3. Puente colgante Rio Luisa
4. El mercado junto al rio
5. Barrio El Carmen
6. Plazuela Santa Barbara
7. Avenida La Toma
8. Antigua Estacion del Ferrocarril

---

## 12. Resumen tecnico final

| Aspecto | Detalle |
|---------|---------|
| Tipo | SPA React + API local |
| Lenguaje | JavaScript (sin TypeScript) |
| Frontend | React 18 + Vite 6 + CSS variables |
| Backend | Hono + sql.js + pdfkit + docx |
| Base datos | SQLite via sql.js (auto-persist) |
| Hosting | 100% local (localhost) |
| Costo | Gratis (solo pagar uso de Claude/Gemini/Kling si aplica) |
| Codigo total | ~3,100 lineas activas |
| Build | 204 KB JS + 4.3 KB CSS (65 KB gzip) |
| Tabs | 7 (Inicio, Generar, Semana, Calendario, Imagen+Video, Mitos, Comandos) |
| Endpoints | 14 |
| Tablas DB | 4 (calendars, pieces, metrics, settings) |
| Perfiles | 1 (Estratega) |
| Dependencias UI externas | 0 |
