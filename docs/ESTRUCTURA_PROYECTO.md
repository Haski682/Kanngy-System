# KANNGY v10 - Estructura del Proyecto y Funcionamiento

## Resumen General

KANNGY v10 es una aplicacion web de generacion de contenido para redes sociales (Facebook + TikTok) enfocada en contenido cultural e historico sobre Guamo, Tolima, Colombia. El objetivo es escalar la marca KANNGY de 29K a 50K seguidores.

**Tipo:** Single Page Application (SPA)
**Version:** 10.0.0
**Stack:** React 18.3.1 + Vite 6 + localStorage
**Integraciones IA:** Claude (texto), Gemini (imagenes), Kling/Filmora/Pollo AI (animacion)
**Despliegue:** Local (npm run dev) o sandbox de Claude.ai como artefacto

---

## Arbol de Archivos

```
kanngy-v10/
|
|-- INICIAR.bat              # Script Windows: auto npm install + npm run dev
|-- CLAUDE.md                # Referencia rapida de reglas para v10
|-- package.json             # Dependencias: React 18.3.1, Vite 6
|-- vite.config.js           # Puerto 3000, auto-open, plugin React
|-- index.html               # HTML entry point (tema oscuro, meta en espanol)
|
|-- src/
|   |-- main.jsx             # Monta React en <div id="root">
|   |-- App.jsx              # ~449 lineas - TODA la app en un solo componente
|
|-- docs/
|   |-- README.md            # Documentacion completa del sistema (596 lineas)
|   |-- DOC_TECNICA.md       # Arquitectura tecnica y limitaciones
|   |-- SISTEMA_PROMPTS.md   # Arquitectura de prompts y sistema de bloques
|   |-- PLAN_MEJORAS.md      # Propuestas de mejora historicas (v8)
|   |-- ESTRUCTURA_PROYECTO.md  # Este documento
```

---

## Stack Tecnologico

| Capa | Tecnologia | Detalles |
|------|-----------|----------|
| Frontend | React 18.3.1 | Componentes funcionales + hooks (useState) |
| Build Tool | Vite 6 | ESM, hot reload, build optimizado |
| Estado | useState de React | Estado local volatil en componente |
| Persistencia | localStorage | Clave "kg10" guarda estados del calendario |
| Estilos | CSS inline | Sin libreria CSS, colores hex directos |
| JavaScript | ES6+ plano | SIN TypeScript, SIN template literals en constantes |
| IA Texto | Claude via window.sendPrompt() | Sandbox Claude.ai o fallback a clipboard |
| IA Imagenes | Google Gemini | Manual: copiar prompt y pegar en navegador |
| IA Animacion | Kling / Filmora / Pollo AI | Manual: copiar prompt y usar herramienta |

---

## Flujo de Arranque

```
1. Usuario ejecuta INICIAR.bat  (o  npm install && npm run dev)
2. Vite levanta servidor en http://localhost:3000
3. Navegador carga index.html (tema oscuro base)
4. Vite inyecta src/main.jsx como modulo ES
5. React monta <App /> en <div id="root">
6. App carga estados del calendario desde localStorage["kg10"]
7. Se muestra tab "Generar hoy" por defecto
```

---

## Arquitectura de la App (App.jsx)

La aplicacion completa vive en un solo archivo `src/App.jsx` con esta estructura interna:

### Constantes y Datos

| Constante | Que contiene |
|-----------|-------------|
| `CAL` | Array de 7 objetos (Lun-Dom). Cada uno tiene: dia, pilar, nombre, contenido, hora, plataformas, objetivo, color, icono |
| `ESTADOS` | Array: ["Pendiente", "En proceso", "Listo", "Publicado"] |
| `EST_COL` | Colores por estado: [gris, azul, verde, amarillo] |
| `MITOS` | 8 leyendas locales (Llorona, Mohan, Patasola, Duende, etc.) |
| `LUGARES` | 8 lugares reales de Guamo (Plaza Bolivar, Basilica, Rio Luisa, etc.) |
| `COMPAT` | Matriz 8x8 de compatibilidad mito-lugar (1=valido, 0=evitar) |
| `IMG_LOCS` | 6 ubicaciones x 5 variaciones = 30 prompts de imagen |
| `REF_PROMPTS` | 6 prompts de transferencia de estilo (con foto de referencia) |
| `ANIMS` | 3 prompts por herramienta de animacion |
| `ANIM_UPLOAD` | 9 reglas para micro-movimiento en animacion |
| `KANNGY_V10_PROMPT` | Prompt principal del Content Engine (~1200 chars) |

### Funciones Utilitarias

| Funcion | Que hace |
|---------|---------|
| `doCopy(text)` | Copia texto al clipboard usando textarea invisible + execCommand("copy") |
| `doSend(text)` | Intenta window.sendPrompt() (Claude.ai) o fallback a clipboard |
| `buildPrompt(calItem, trends)` | Ensambla el prompt completo reemplazando variables: {{FECHA}}, {{DIA}}, {{PILAR}}, {{OBJETIVO}}, etc. |
| `loadEst()` | Lee localStorage["kg10"] y parsea array de 7 estados |
| `saveEst(array)` | Guarda estados del calendario en localStorage |
| `cycleEst(i)` | Cicla estado de un dia: Pendiente > En proceso > Listo > Publicado > Pendiente |
| `rMito()` | Selecciona mito+lugar aleatorio validando contra matriz COMPAT (max 20 reintentos) |
| `hUpload(e)` | Maneja subida de imagen: FileReader > base64 > preview |

### Componentes Reutilizables

| Componente | Props | Funcion |
|-----------|-------|---------|
| `CB` | text | Boton de copiar. Estados: gris(idle) > verde(copiado) > auto-reset 2s |
| `SB` | text | Boton de enviar. Estados: idle > verde(enviado) > ambar(copiado) > rojo(error). Reset 3s |
| `PB` | title, text | Caja de prompt monospace (max 120px alto), titulo, boton copiar |
| `PP` | title, text, note | Panel expandible "Ver prompt"/"Ocultar" con texto completo |

### Variables de Estado (useState)

```
tab         - Tab activa ("generar", "cal", "img", "anim", "mitos", "cmd")
imgL        - Indice de ubicacion seleccionada para imagenes
est         - Array[7] de estados del calendario (0-3)
mSel/lSel   - Indices de mito y lugar seleccionados
trends      - Texto de tendencias ingresado por usuario
uploadImg   - Base64 de imagen subida para animacion
imgMode     - Modo de imagen: "ref" (con referencia) o "txt" (solo texto)
```

---

## Las 6 Pestanas (Tabs)

### 1. Generar Hoy (`tab === "generar"`)
- Auto-detecta el dia de la semana
- Muestra pilar, objetivo, hora y plataforma del dia
- Botones: Generar PIEZA completa, Manana, Semana completa, Ideas, Emergencia, Tendencias
- `buildPrompt()` crea prompt de 15 secciones y lo envia a Claude

### 2. Calendario (`tab === "cal"`)
- Vista semanal con 7 dias (Lun-Dom)
- Cada dia muestra: pilar, contenido, hora, plataforma
- Click en estado cicla: Pendiente > En proceso > Listo > Publicado
- Barra de progreso general
- Datos persistidos en localStorage

### 3. Imagenes IA (`tab === "img"`)
- Dos modos toggle:
  - **Con Referencia:** 6 prompts de transferencia de estilo (usuario sube foto real)
  - **Solo Texto:** 6 ubicaciones x 5 variaciones = 30 prompts
- Cada prompt incluye restricciones de realismo estrictas (no alterar fachadas, documental real, formato 9:16)

### 4. Animacion (`tab === "anim"`)
- 3 herramientas con prompts especificos: Kling/Runway/Pika, Filmora, Pollo AI
- Enlace a MyHeritage Deep Nostalgia
- Subida de imagen + generacion de prompt con reglas ANIM_UPLOAD (micro-movimiento, sin morphing)

### 5. Mitos FB (`tab === "mitos"`)
- Selectores para 8 mitos x 8 lugares
- Boton "Aleatorio" con validacion contra matriz COMPAT
- Genera texto del mito + prompt de imagen terrorifica
- Enfocado en posts de Facebook

### 6. Comandos (`tab === "cmd"`)
- 6 comandos predefinidos:
  1. Pieza del dia
  2. Antes vs Ahora (Pilar 5)
  3. Guion Live (Pilar 6)
  4. Reutilizar reel (Pilar 3)
  5. Guion a camara (Pilar 4)
  6. Post mito + imagen
- Cada uno tiene template copiable + opcion "aleatorio con tendencias"

---

## Flujo de Trabajo Diario (Uso Tipico)

```
1. Abrir app > Tab "Generar hoy" muestra el pilar del dia
2. Click "Generar PIEZA completa"
   > buildPrompt() crea prompt con 15 secciones
   > doSend() envia a Claude o copia al clipboard
3. Claude genera la PIEZA: idea, hook, guion, post FB, hashtags, etc.
4. Para imagenes: copiar prompt > abrir Gemini > pegar > generar > descargar
5. Para animacion: copiar prompt > abrir Kling/Filmora > generar
6. Actualizar calendario: Pendiente > En proceso > Listo > Publicado
7. Publicar manualmente en Facebook/TikTok desde el telefono
```

---

## Formato PIEZA (15 Secciones)

El Content Engine genera una "PIEZA" con estas secciones:

1. Idea central
2. Hook (gancho)
3. Guion para video/reel
4. Texto post Facebook
5. Texto post TikTok
6. Hashtags optimizados
7. Prompt de imagen IA
8. Prompt de animacion
9. Musica sugerida
10. Hora de publicacion
11. Checklist de produccion
12. Metricas objetivo
13. Variaciones A/B
14. Respuestas a comentarios
15. Nota de seguimiento

---

## Integraciones Externas

| Servicio | Uso | Tipo de Integracion |
|----------|-----|-------------------|
| Claude (Anthropic) | Generacion de texto/contenido | window.sendPrompt() o clipboard manual |
| Google Gemini | Generacion de imagenes | Clipboard manual (copiar prompt y pegar) |
| Kling AI | Animacion de video | Clipboard manual |
| Filmora AI | Edicion y animacion | Clipboard manual |
| Pollo AI / DreamFace | Animacion facial | Clipboard manual |
| MyHeritage Deep Nostalgia | Animacion de fotos | Link externo |
| Facebook | Publicacion | Manual desde telefono |
| TikTok | Publicacion | Manual desde telefono |

**Sin backend, sin APIs conectadas, sin webhooks, sin jobs programados.**

---

## Esquema de Colores (Tema Oscuro)

| Elemento | Color | Hex |
|----------|-------|-----|
| Fondo principal | Azul marino oscuro | `#0f172a` |
| Tarjetas | Azul mas oscuro | `#1e293b` |
| Texto principal | Gris claro | `#e5e7eb` |
| Acento azul | Azul | `#3b82f6` |
| Acento morado | Morado | `#8b5cf6` |
| Exito/verde | Verde | `#10b981` |
| Error/rojo | Rojo | `#ef4444` |
| Warning/ambar | Ambar | `#f59e0b` |
| Bordes | Gris oscuro | `#334155` |

---

## Reglas Criticas del Codigo

### PROHIBIDO (rompe el compilador JSX en sandbox de Claude)
- Template literals en constantes del modulo
- `new Function()` (codigo dinamico)
- `async/await` en event handlers
- `navigator.clipboard` (no disponible en sandbox)
- CSS variables `var(--color-*)`
- Destructuring en useState: `const [s, ss] = useState(0)`

### OBLIGATORIO (hace que funcione)
- Strings con concatenacion (+) o .replace()
- `document.execCommand("copy")` para clipboard
- `window.sendPrompt()` con try-catch
- Colores hex directos (#3b82f6)
- Declaraciones `function` para componentes (no arrow functions)
- Estilos inline para todo el CSS
- useState con asignacion manual: `var _s = useState(0), s = _s[0], ss = _s[1]`

---

## Los 6 Pilares de Contenido

| # | Pilar | Dia | Enfoque |
|---|-------|-----|---------|
| P1 | Identidad & Orgullo | Lunes | Orgullo local, identidad guamuna |
| P2 | Memoria & Nostalgia | Martes | Recuerdos, fotos antiguas, historias |
| P3 | Tendencias & Viral | Miercoles | Contenido viral, trends adaptados |
| P4 | Educativo & Cultura | Jueves | Historia, datos, cultura local |
| P5 | Antes vs Ahora | Viernes | Comparaciones visuales pasado-presente |
| P6 | Comunidad & Live | Sabado | Lives, interaccion directa |
| P7 | Especial & Recap | Domingo | Resumen semanal, contenido especial |

---

## Persistencia de Datos

- **localStorage["kg10"]**: Array de 7 numeros (0-3) representando el estado de cada dia
  - 0 = Pendiente
  - 1 = En proceso
  - 2 = Listo
  - 3 = Publicado
- Se carga al iniciar la app (`loadEst()`)
- Se guarda en cada cambio de estado (`saveEst()`)
- Es la UNICA persistencia de la app - todo lo demas es volatil

---

## Entornos de Ejecucion

### Local (Vite Dev Server)
```bash
npm install
npm run dev    # Puerto 3000, auto-open
```
- Hot reload completo
- Sin restricciones de sandbox
- clipboard via execCommand

### Claude.ai Artifact Sandbox
- Se copia todo App.jsx como artefacto
- `window.sendPrompt()` disponible nativamente
- Restricciones JSX estrictas (ver reglas criticas)
- Sin acceso a navigator.clipboard

---

## Documentacion Existente

| Archivo | Contenido | Tamano |
|---------|----------|--------|
| [README.md](README.md) | Guia completa del sistema, pilares, calendario, flujo, glosario | 596 lineas |
| [DOC_TECNICA.md](DOC_TECNICA.md) | Arquitectura tecnica, modelos de datos, limitaciones, roadmap | ~31 KB |
| [SISTEMA_PROMPTS.md](SISTEMA_PROMPTS.md) | Diseno del sistema de prompts, bloques, composicion | ~21 KB |
| [PLAN_MEJORAS.md](PLAN_MEJORAS.md) | Propuestas de mejora v8 (historico) | ~7 KB |
| [CLAUDE.md](../CLAUDE.md) | Referencia rapida v10: stack, comandos, reglas | ~3 KB |
