# KANNGY — Documentación Técnica del Proyecto
## Sistema de Generación y Gestión de Contenido para Redes Sociales
### Versión 7 | Abril 2026

---

## 1. RESUMEN EJECUTIVO

KANNGY es un sistema de gestión y generación automatizada de contenido para redes sociales (Facebook y TikTok) enfocado en el municipio de Guamo, Tolima, Colombia. El sistema opera bajo un modelo de 6 pilares de contenido con publicación diaria planificada (12 piezas semanales + 3 Lives).

**Objetivo de negocio:** Escalar las cuentas de KANNGY de 29K a 50K seguidores mostrando cultura, historia, gente, mitos y tradiciones del Guamo.

**Perfiles activos:**
- Facebook: https://www.facebook.com/share/1AwabkRkzZ/
- TikTok: https://www.tiktok.com/@miguamotolima

---

## 2. ARQUITECTURA ACTUAL

### 2.1 Stack tecnológico

| Capa | Tecnología | Notas |
|------|-----------|-------|
| Frontend | React (JSX) | Componente único monolítico |
| Runtime | Claude.ai Artifact Sandbox | iframe aislado con restricciones de seguridad |
| Estado | React useState | Volátil, se pierde al cerrar |
| Persistencia | window.storage API (Claude artifacts) | Key-value, sólo para estados del calendario |
| IA Generativa (texto) | Claude (Anthropic) via window.sendPrompt() | Genera contenido dentro de la conversación |
| IA Generativa (imagen) | Nano Banana Pro (Google Gemini) | EXTERNO: prompts copiados manualmente |
| IA Animación | Kling AI / Filmora / Pollo AI / MyHeritage | EXTERNO: prompts copiados manualmente |
| Publicación | Manual | KANNGY publica desde su celular |

### 2.2 Diagrama de flujo actual

```
┌─────────────────────────────────────────────────────┐
│                SISTEMA KANNGY (React)                │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │ Generar  │  │Calendario│  │ Imágenes/Animac. │  │
│  │   Hoy    │  │ Semanal  │  │   Prompts IA     │  │
│  └────┬─────┘  └────┬─────┘  └────────┬─────────┘  │
│       │              │                 │             │
│       ▼              ▼                 ▼             │
│  ┌─────────────────────────────────────────────┐    │
│  │         doSend() / doCopy()                  │    │
│  │  1. window.sendPrompt() → Claude genera      │    │
│  │  2. Fallback: clipboard copy                 │    │
│  └──────────────────────┬──────────────────────┘    │
│                         │                            │
└─────────────────────────┼────────────────────────────┘
                          │
              ┌───────────▼───────────┐
              │   Claude responde en  │
              │   el chat con todo    │
              │   el contenido        │
              └───────────┬───────────┘
                          │
              ┌───────────▼───────────┐
              │  USUARIO COPIA MANUAL │
              │  prompt imagen →      │
              │  Nano Banana Pro      │
              │  prompt animación →   │
              │  Kling/Filmora        │
              │  textos → redes       │
              └───────────┬───────────┘
                          │
              ┌───────────▼───────────┐
              │  KANNGY PUBLICA       │
              │  desde celular        │
              └───────────────────────┘
```

### 2.3 Limitaciones del entorno actual

| Limitación | Impacto | Severidad |
|-----------|---------|-----------|
| Ejecuta dentro de iframe sandbox de Claude.ai | No puede hacer llamadas API externas directas | ALTA |
| window.sendPrompt() no siempre disponible | Botones de "generar" fallan, fallback a clipboard | ALTA |
| Sin backend propio | No hay base de datos, no hay cron jobs, no hay APIs | ALTA |
| Sin autenticación | No hay login, no hay roles (estratega vs KANNGY) | MEDIA |
| Persistencia limitada a window.storage | Solo key-value, solo dentro de Claude.ai | MEDIA |
| Generación de imágenes requiere herramienta externa | Usuario debe copiar prompt → abrir Gemini → pegar → generar → descargar | ALTA |
| Animación requiere herramienta externa | Mismo flujo manual que imágenes | MEDIA |
| Publicación 100% manual | No hay conexión a APIs de Facebook/TikTok | ALTA |
| Sin analytics | No se rastrean métricas de publicaciones | MEDIA |
| Sin notificaciones/recordatorios | KANNGY debe acordarse de publicar | BAJA |

---

## 3. ESTRUCTURA DEL CÓDIGO FUENTE

### 3.1 Archivo principal: KANNGY_v7.jsx

```
KANNGY_v7.jsx (460 líneas, ~40KB)
│
├── CONSTANTES DE DATOS (líneas 1-105)
│   ├── GC: string — Contexto histórico del Guamo (prompt base)
│   ├── CAL: array[7] — Calendario semanal con pilares
│   ├── ESTADOS: array[4] — Estados de contenido
│   ├── MITOS: array[8] — Lista de mitos locales
│   ├── LUGARES_MITO: array[8] — Lugares reales del Guamo
│   ├── IMG_LOCS: array[7] — Locaciones de imagen
│   │   └── cada una con items: array[5] — 5 variaciones de prompt
│   └── ANIMS: array[3] — Prompts de animación
│
├── FUNCIONES UTILITARIAS (líneas 106-146)
│   ├── doSend(text) — Envía prompt a Claude o copia a clipboard
│   ├── doCopy(text) — Copia texto al portapapeles
│   └── mkP(calItem) — Construye prompt completo para un día
│
├── COMPONENTES REUTILIZABLES (líneas 148-210)
│   ├── CopyBtn — Botón de copiar con feedback visual (3 estados)
│   ├── SendBtn — Botón de enviar/copiar con feedback (4 estados)
│   └── PromptBox — Caja de texto monospace + CopyBtn
│
└── COMPONENTE PRINCIPAL: App (líneas 212-460)
    ├── Estado local
    │   ├── tab: string — Pestaña activa
    │   ├── imgL/imgI: number — Selección de imagen
    │   ├── animI: number — Selección de animación
    │   ├── mito/lugar: number — Selección de mito/lugar
    │   ├── calDia: number — Día expandido en calendario
    │   └── est: array[7] — Estados por día (0-3)
    │
    └── Pestañas (6 tabs)
        ├── "generar" — Generación rápida del día actual
        ├── "calendario" — Vista semanal con estados
        ├── "imagenes" — 35 prompts de imagen organizados
        ├── "animacion" — 3 prompts de animación + MyHeritage
        ├── "mitos" — Generador de posts de mitos + imagen
        └── "comandos" — 6 comandos con opción aleatorio
```

### 3.2 Modelo de datos

**Calendario semanal (CAL):**
```javascript
{
  dia: string,      // "Lun", "Mar", etc.
  pilar: string,    // "P1", "P2+P6", etc.
  cont: string,     // Descripción del contenido
  hora: string,     // Hora de publicación
  plat: string,     // Plataformas destino
  obj: string,      // Objetivo del pilar
  color: string     // Color hexadecimal para UI
}
```

**Estado de contenido (ESTADOS):**
```javascript
{
  v: string,   // "pendiente" | "proceso" | "listo" | "publicado"
  l: string,   // Label para UI
  c: string,   // Color texto
  bg: string   // Color fondo
}
// Almacenado como array[7] de índices (0-3)
```

**Locación de imagen (IMG_LOCS):**
```javascript
{
  name: string,             // Nombre del lugar
  items: [                  // 5 variaciones
    {
      t: string,            // Título de la variación
      p: string             // Prompt completo para Nano Banana Pro
    }
  ]
}
```

**Prompt construido por mkP():**
```
"Genera contenido COMPLETO para [DÍA] de KANNGY ([PILAR]: [CONTENIDO]).
Entrega TODO:
1. IDEA  2. HOOK  3. GUION  4. COPY FB  5. DESC TikTok
6. CTA  7. HASHTAGS  8. PROMPT NANO BANANA PRO  9. PROMPT ANIMACION
10. INSTRUCCIONES  11. MUSICA  12. STORY ADELANTO
[13. GUION LIVE si el pilar incluye P6]
14. CHECKLIST
[CONTEXTO HISTORICO COMPLETO DEL GUAMO]"
```

---

## 4. LOS 6 PILARES DE CONTENIDO

| # | Pilar | Objetivo | Frecuencia | Plataformas | Tipo |
|---|-------|----------|-----------|-------------|------|
| P1 | Fotos antiguas animadas | Viralidad | 2-3/sem (Lun, Vie) | TikTok + Facebook | Video corto 15-30s |
| P2 | Mitos y leyendas | Comunidad | 2/sem (Mar, Dom) | Facebook | Post foto+texto |
| P3 | Reutilización de Reels | Alcance | 1/sem (Sab) | TikTok + Facebook | Video reeditado |
| P4 | KANNGY a cámara | Autoridad | 1/sem (Mie) | TikTok + Facebook | Video parlante |
| P5 | Antes vs Ahora | Nostalgia | 1/sem (Jue) | TikTok + Facebook | Video comparativo |
| P6 | Lives en Facebook | Retención | 3/sem (Mar, Jue, Sab) | Facebook Live | Transmisión 30 min |

**Distribución semanal:**

| Día | Pilar(es) | Hora | Plataforma |
|-----|----------|------|-----------|
| Lunes | P1 | 12:30 | TikTok + Facebook |
| Martes | P2 + P6 | 20:00 + Live 7:30 PM | Facebook |
| Miércoles | P4 | 13:00 | TikTok + Facebook |
| Jueves | P5 + P6 | 12:00 + Live 7:30 PM | TikTok + FB + Live |
| Viernes | P1 | 19:30 | TikTok + Facebook |
| Sábado | P3 + P6 | 10:00 + Live 8:00 PM | TikTok + FB + Live |
| Domingo | P2 | 17:00 | Facebook |

**Total:** 7 publicaciones + 3 Lives + 2 posts texto = 12 piezas semanales.

---

## 5. FLUJO DE CONTENIDO ACTUAL (PASO A PASO)

### 5.1 Generación de contenido (un día típico)

```
1. Usuario abre el artefacto en Claude.ai
2. Va a la pestaña "Generar hoy" o "Calendario"
3. Hace clic en "Generar TODO el contenido de [día]"
4. doSend() intenta:
   a. window.sendPrompt(promptCompleto) → Claude recibe
   b. Si falla: copia prompt al clipboard → usuario pega manual
5. Claude procesa el prompt y genera en el chat:
   - Idea del contenido
   - Hook viral
   - Guión completo
   - Copy para Facebook
   - Descripción para TikTok
   - CTA
   - Hashtags
   - Prompt para Nano Banana Pro (imagen)
   - Prompt para animación
   - Instrucciones de edición
   - Música sugerida
   - Story de adelanto
   - Guión del Live (si aplica)
   - Checklist de publicación
6. Usuario copia cada sección de la respuesta de Claude
```

### 5.2 Generación de imagen

```
1. Usuario va a pestaña "Imágenes IA"
2. Selecciona locación (7 opciones) y variación (5 opciones)
3. Copia el prompt con botón "Copiar"
4. Abre Gemini (gemini.google.com) en otra pestaña
5. Selecciona modelo Nano Banana Pro
6. Pega el prompt
7. Genera la imagen
8. Descarga la imagen al celular
```

### 5.3 Animación de foto

```
1. Usuario va a pestaña "Animación"
2. Selecciona herramienta (Kling, Filmora, Pollo, MyHeritage)
3. Copia el prompt
4. Abre la herramienta en otra pestaña/app
5. Sube la imagen generada
6. Pega el prompt (excepto MyHeritage que es automático)
7. Genera el video animado
8. Descarga el video
```

### 5.4 Publicación

```
1. KANNGY recibe los materiales (video, textos, hashtags)
2. Abre TikTok → sube video → pega descripción y hashtags → publica
3. Abre Facebook → sube como Reel → pega descripción → publica
4. (Si hay Live) Abre Facebook → inicia transmisión → sigue el guión
5. Responde comentarios en los primeros 60 minutos
6. Comparte en 2-3 grupos de Facebook del Guamo/Tolima
```

---

## 6. FUNCIONES Y COMPONENTES DETALLADOS

### 6.1 doSend(text: string) → "ok" | "copied" | "fail"

**Propósito:** Enviar un prompt al chat de Claude para que genere contenido.

**Flujo:**
1. Intenta `window.sendPrompt(text)` dentro de try-catch
2. Si `window.sendPrompt` existe y no lanza error → retorna "ok"
3. Si falla → crea un `<textarea>` invisible, copia `text` al clipboard via `document.execCommand("copy")`, retorna "copied"
4. Si todo falla → retorna "fail"

**Problemas conocidos:**
- `window.sendPrompt` no siempre está disponible en el sandbox del artefacto
- En módulos ESM de React, las variables globales del iframe no siempre son accesibles via `window`
- `document.execCommand("copy")` está deprecado pero funciona como fallback
- No hay forma de verificar si el prompt fue recibido exitosamente por Claude

### 6.2 doCopy(text: string) → boolean

**Propósito:** Copiar texto al portapapeles del usuario.

**Implementación:** Crea `<textarea>` invisible → `el.select()` → `document.execCommand("copy")` → elimina elemento.

**Problemas conocidos:**
- Método deprecado, pero `navigator.clipboard.writeText()` no funciona en el sandbox
- No hay feedback real de si el texto llegó al clipboard

### 6.3 mkP(calItem: object) → string

**Propósito:** Construir el prompt completo para un día del calendario.

**Recibe:** Un objeto del array CAL con los datos del día.
**Retorna:** String con instrucciones completas + contexto histórico del Guamo.
**Lógica condicional:** Si el pilar incluye "P6", agrega instrucciones para guión de Live.

### 6.4 CopyBtn (props: {text, label})

**Estados:** 0 = idle, 1 = copiado, 2 = error
**Feedback visual:** Cambia color del borde y fondo (verde éxito, rojo error)
**Auto-reset:** 2 segundos via setTimeout

### 6.5 SendBtn (props: {text, children, full, accent})

**Estados:** 0 = idle, 1 = enviado, 2 = error, 3 = copiado al clipboard
**Props:**
- `text`: prompt a enviar
- `children`: label del botón
- `full`: boolean, ancho 100% si true
- `accent`: color hexadecimal para el fondo
**Feedback visual:** Verde (enviado), Ámbar (copiado), Rojo (error)
**Auto-reset:** 3 segundos

### 6.6 PromptBox (props: {text, label})

**Composición:** Caja de texto monospace con scroll + CopyBtn debajo.
**Max height:** 140px con overflow-y scroll.

### 6.7 App (componente principal)

**Estado local:**
```
tab: string          // Pestaña activa ("generar"|"calendario"|"imagenes"|"animacion"|"mitos"|"comandos")
imgL: number         // Índice de locación seleccionada (0-6)
imgI: number         // Índice de variación seleccionada (0-4)
animI: number        // Índice de herramienta de animación (0-2)
mito: number         // Índice de mito seleccionado (0-7)
lugar: number        // Índice de lugar seleccionado (0-7)
calDia: number       // Día expandido en calendario (-1 = ninguno)
est: array[7]        // Estados por día del calendario (índices 0-3)
```

---

## 7. BANCO DE PROMPTS DE IMAGEN

### 7.1 Estructura

7 locaciones × 5 variaciones = **35 prompts únicos** para Nano Banana Pro.

| Locación | Variaciones |
|---------|------------|
| Plaza de Bolívar | Vista general, bicicleta+estatua, vendedor raspados, caballo amarrado, noche Corpus Christi |
| Basílica Santa Ana | Fachada frontal, interior nave, torre+palomas, puerta+feligreses, vista lateral+burros |
| Mercado y ganado | Vista general, puesto plátano paso, feria ganadera, cerámica La Chamba, carreta mula |
| Río Luisa y puente | Puente colgante completo, niños bañándose, lavanderas piedras, pescador atarraya, paseo de olla |
| Fiestas San Pedro | Desfile sanjuanero, músicos rajaleña, lechona asándose, candidatas reinado, fogata San Juan |
| Avenida La Toma | Vista completa, tienda esquina+radio, niños jugando trompo, carreta+panela, atardecer+dominó |
| Barrio El Carmen | Artesana tejiendo, sombreros secando, familia preparando palma, Festival Palma Real, niño aprendiendo |

### 7.2 Especificaciones de los prompts

Cada prompt incluye obligatoriamente:
- **Época:** Década específica (1950s-1970s)
- **Estilo visual:** Vintage BW, sepia, o color desvanecido
- **Arquitectura real:** Basílica copiada de Catedral Primada Bogotá, edificios coloniales encalados, tejas de barro
- **Vestimenta precisa:** Camisa blanca rayas azules-rojas, sombrero palma real (NO aguadeño), alpargatas fique, poncho blanco, rabo e gallo
- **Elementos locales:** Plátano paso, panela, cerámica negra, guamo trees, palm trees
- **Formato:** Vertical 9:16 para TikTok/Reels
- **Textura:** Grano de foto real, envejecimiento natural, bordes desvanecidos

### 7.3 Prompts de animación (3 herramientas)

| Herramienta | Estilo | Costo |
|------------|--------|-------|
| Kling AI / Runway / Pika | Movimiento cinematográfico sutil, paneo lento, 5-8 seg | Freemium |
| Filmora AI | Movimiento de personas, nubes, brisa, estética vintage | Suscripción |
| Pollo AI / DreamFace | Movimiento facial natural, parpadeo, sonrisa | Gratis |
| MyHeritage Deep Nostalgia | Automático, animación facial | Freemium |

---

## 8. CONTEXTO HISTÓRICO EMBEBIDO (GC)

El sistema incluye un bloque de contexto histórico verificado que se inyecta en cada prompt para garantizar precisión. Datos investigados de fuentes oficiales:

**Fuentes utilizadas:**
- tolima.gov.co (Gobernación del Tolima)
- elguamo-tolima.gov.co (Alcaldía del Guamo)
- Wikipedia - Guamo (Tolima)
- El Tiempo - Historia del Guamo
- Alerta Tolima - Traje típico del Tolima
- Radio Nacional Colombia - Historia del poncho tolimense
- Tolima Cultural
- Artesanías de Colombia

**Categorías del contexto:**
1. Datos generales (fundación, ubicación, altitud, clima, población)
2. Basílica Santa Ana (arquitectura detallada, historia, dimensiones)
3. Plaza de Bolívar (ubicación exacta, elementos)
4. Puente colgante Río Luisa (fecha, materiales, función)
5. Artesanías (palma real, cerámica negra, festivales)
6. Gastronomía (plátano paso exclusivo, lechona, tamales)
7. Fiestas (Corpus Christi, San Juan, San Pedro con fechas)
8. Vestimenta (detalle de cada prenda masculina y femenina)
9. Música (géneros, instrumentos, canciones emblemáticas)
10. Tono de comunicación (regionalismos, estilo)

---

## 9. MEJORAS Y AUTOMATIZACIONES PROPUESTAS

### 9.1 Prioridad ALTA — Infraestructura

| Mejora | Descripción | Tecnología sugerida |
|--------|-------------|-------------------|
| Backend propio | Servidor con API REST para gestionar contenido, usuarios y estado | Node.js + Express o Python FastAPI |
| Base de datos | Almacenar contenido generado, estados, métricas, historial | PostgreSQL o MongoDB |
| Autenticación | Login para estratega y para KANNGY con roles distintos | Firebase Auth o Supabase Auth |
| Hosting | Desplegar la app como webapp independiente | Vercel, Railway, o DigitalOcean |
| Dominio | kanngy.com o similar | Cualquier registrador |

### 9.2 Prioridad ALTA — Automatización de IA

| Mejora | Descripción | Tecnología sugerida |
|--------|-------------|-------------------|
| API Claude directa | Llamar a Claude API desde el backend para generar contenido sin depender de window.sendPrompt | API Anthropic (claude-opus-4-7) |
| API Gemini/Nano Banana | Generar imágenes desde la app sin copiar prompts manualmente | Google Gemini API con modelo gemini-3.1-flash-image-preview |
| API animación | Animar fotos automáticamente | Kling AI API, Runway API, o Replicate |
| Pipeline automatizado | Botón que: genera texto → genera imagen → anima → entrega paquete completo | Backend con colas de trabajo (Bull/BullMQ) |

### 9.3 Prioridad ALTA — Publicación automatizada

| Mejora | Descripción | Tecnología sugerida |
|--------|-------------|-------------------|
| Facebook API | Publicar posts, Reels y programar publicaciones | Meta Graph API v21+ |
| TikTok API | Subir videos y programar publicaciones | TikTok Content Posting API |
| Programación | Programar publicaciones en los horarios del calendario | Cron jobs en backend + APIs |
| Cola de publicación | Dashboard para aprobar contenido antes de publicar | Sistema de aprobación en la app |

### 9.4 Prioridad MEDIA — Analytics

| Mejora | Descripción | Tecnología sugerida |
|--------|-------------|-------------------|
| Métricas Facebook | Traer likes, comentarios, compartidos, alcance | Meta Graph API - Page Insights |
| Métricas TikTok | Traer views, likes, comentarios, compartidos | TikTok Business API |
| Dashboard de métricas | Visualizar rendimiento por pilar, por día, por tipo | Recharts o Chart.js |
| Alertas de rendimiento | Notificar cuando un post supera el promedio | WebSocket + Push notifications |
| A/B testing | Comparar rendimiento de diferentes hooks/formatos | Tracking interno |

### 9.5 Prioridad MEDIA — UX/UI

| Mejora | Descripción | Tecnología sugerida |
|--------|-------------|-------------------|
| App móvil | KANNGY publica desde celular, necesita app nativa | React Native o Flutter |
| Notificaciones push | Recordar horarios de publicación y Lives | Firebase Cloud Messaging |
| Drag & drop calendario | Reorganizar contenido arrastrando | react-beautiful-dnd |
| Preview de contenido | Ver cómo se verá el post antes de publicar | Mockup de feed en la app |
| Editor de texto rico | Editar copies con formato, emojis, etc. | TipTap o Slate.js |
| Galería de imágenes | Ver todas las imágenes generadas en un grid | Almacenamiento S3 + lightbox |
| Dark mode | Soporte de tema oscuro completo | CSS variables o Tailwind dark: |

### 9.6 Prioridad BAJA — Avanzado

| Mejora | Descripción | Tecnología sugerida |
|--------|-------------|-------------------|
| Fine-tuning de prompts | Modelo entrenado específicamente en estilo KANNGY | Anthropic fine-tuning o examples API |
| Detección de tendencias | Scraping automático de tendencias TikTok/FB Colombia | Playwright + cron + análisis IA |
| Respuestas automáticas | Bot que responde comentarios iniciales con tono KANNGY | Meta API + Claude API |
| Monetización | Integrar sistema de patrocinios locales del Guamo | Módulo de gestión comercial |
| Multi-idioma | Contenido en inglés para diáspora guamuna | Traducción IA automática |
| Calendario editorial avanzado | Vista mes, trimestre, año con métricas proyectadas | FullCalendar.js |

---

## 10. ESQUEMA DE BASE DE DATOS PROPUESTO

```sql
-- Usuarios del sistema
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('estratega', 'creador', 'admin')),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Contenido generado
CREATE TABLE content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dia_semana VARCHAR(10) NOT NULL,
    pilar VARCHAR(20) NOT NULL,
    fecha_publicacion DATE NOT NULL,
    hora_publicacion TIME NOT NULL,
    plataformas TEXT[] NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente'
        CHECK (estado IN ('pendiente', 'en_proceso', 'listo', 'aprobado', 'publicado')),

    -- Campos de contenido
    idea TEXT,
    hook TEXT,
    guion TEXT,
    copy_facebook TEXT,
    descripcion_tiktok TEXT,
    cta TEXT,
    hashtags_facebook TEXT[],
    hashtags_tiktok TEXT[],
    prompt_imagen TEXT,
    prompt_animacion TEXT,
    instrucciones_edicion TEXT,
    musica_sugerida TEXT,
    story_adelanto TEXT,
    guion_live TEXT,
    notas TEXT,

    -- Archivos generados
    imagen_url TEXT,
    video_url TEXT,
    video_animado_url TEXT,

    -- Publicación
    facebook_post_id VARCHAR(255),
    tiktok_post_id VARCHAR(255),
    publicado_facebook_at TIMESTAMP,
    publicado_tiktok_at TIMESTAMP,

    -- Métricas
    fb_likes INTEGER DEFAULT 0,
    fb_comments INTEGER DEFAULT 0,
    fb_shares INTEGER DEFAULT 0,
    fb_reach INTEGER DEFAULT 0,
    tt_views INTEGER DEFAULT 0,
    tt_likes INTEGER DEFAULT 0,
    tt_comments INTEGER DEFAULT 0,
    tt_shares INTEGER DEFAULT 0,

    -- Meta
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Banco de prompts de imagen
CREATE TABLE image_prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    locacion VARCHAR(255) NOT NULL,
    variacion VARCHAR(255) NOT NULL,
    prompt TEXT NOT NULL,
    imagen_generada_url TEXT,
    veces_usado INTEGER DEFAULT 0,
    rating INTEGER DEFAULT 0
);

-- Historial de Lives
CREATE TABLE lives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID REFERENCES content(id),
    tema VARCHAR(255) NOT NULL,
    guion TEXT,
    fecha TIMESTAMP NOT NULL,
    duracion_minutos INTEGER,
    espectadores_max INTEGER,
    comentarios_count INTEGER,
    notas_post TEXT
);

-- Mitos y leyendas
CREATE TABLE mitos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(255) NOT NULL,
    lugar VARCHAR(255),
    post_facebook TEXT,
    prompt_imagen TEXT,
    veces_publicado INTEGER DEFAULT 0,
    ultimo_uso DATE
);

-- Métricas diarias agregadas
CREATE TABLE daily_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fecha DATE NOT NULL,
    seguidores_facebook INTEGER,
    seguidores_tiktok INTEGER,
    alcance_total INTEGER,
    engagement_rate DECIMAL(5,2),
    mejor_contenido_id UUID REFERENCES content(id)
);
```

---

## 11. ARQUITECTURA PROPUESTA (FUTURO)

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React/Next.js)                  │
│  ┌──────┐ ┌──────────┐ ┌────────┐ ┌────────┐ ┌──────────┐  │
│  │Gener.│ │Calendario│ │Imágenes│ │Métricas│ │Publicar  │  │
│  └──┬───┘ └────┬─────┘ └───┬────┘ └───┬────┘ └────┬─────┘  │
└─────┼──────────┼───────────┼──────────┼───────────┼─────────┘
      │          │           │          │           │
      ▼          ▼           ▼          ▼           ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js/FastAPI)                  │
│                                                              │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │ API REST    │  │ Job Queue    │  │ Cron Scheduler    │  │
│  │ /content    │  │ (Bull/Celery)│  │ - Publicación auto│  │
│  │ /prompts    │  │ - Gen imagen │  │ - Métricas sync   │  │
│  │ /metrics    │  │ - Animación  │  │ - Trending scan   │  │
│  │ /publish    │  │ - Publicar   │  │ - Notificaciones  │  │
│  └──────┬──────┘  └──────┬───────┘  └────────┬──────────┘  │
│         │                │                    │              │
└─────────┼────────────────┼────────────────────┼──────────────┘
          │                │                    │
    ┌─────▼─────┐   ┌─────▼──────┐   ┌────────▼────────┐
    │PostgreSQL │   │ APIs IA    │   │  APIs Redes     │
    │           │   │            │   │                 │
    │- content  │   │- Claude    │   │- Meta Graph API │
    │- prompts  │   │- Gemini    │   │- TikTok API     │
    │- metrics  │   │- Kling     │   │                 │
    │- users    │   │- Replicate │   │                 │
    └───────────┘   └────────────┘   └─────────────────┘
```

---

## 12. APIs EXTERNAS NECESARIAS

### 12.1 Para generación de contenido

| API | Uso | Costo estimado | Documentación |
|-----|-----|---------------|--------------|
| Anthropic Claude API | Generar textos, guiones, copies, hashtags | ~$15-30/mes (Sonnet) | docs.anthropic.com |
| Google Gemini API (Nano Banana) | Generar imágenes vintage del Guamo | ~$10-20/mes | ai.google.dev |
| Kling AI API | Animar fotos a video | ~$10-15/mes | Replicate.com |
| Replicate | Alternativa para animación (Stable Video) | Pay per use | replicate.com |

### 12.2 Para publicación

| API | Uso | Costo | Documentación |
|-----|-----|-------|--------------|
| Meta Graph API | Publicar en Facebook, Reels, obtener métricas | Gratis | developers.facebook.com |
| TikTok Content Posting API | Subir videos a TikTok | Gratis (requiere aprobación) | developers.tiktok.com |

### 12.3 Para analytics

| API | Uso | Costo | Documentación |
|-----|-----|-------|--------------|
| Meta Page Insights | Métricas de Facebook | Gratis | developers.facebook.com |
| TikTok Business API | Métricas de TikTok | Gratis | developers.tiktok.com |

---

## 13. ESTIMACIÓN DE COSTOS MENSUALES (SISTEMA COMPLETO)

| Componente | Costo estimado USD/mes |
|-----------|----------------------|
| Hosting (Vercel/Railway) | $5-20 |
| Base de datos (Supabase/PlanetScale) | $0-25 |
| Claude API (contenido) | $15-30 |
| Gemini API (imágenes) | $10-20 |
| Animación IA (Kling/Replicate) | $10-15 |
| Dominio | $1 |
| **TOTAL ESTIMADO** | **$41-111/mes** |

---

## 14. ROLES Y PERMISOS

| Rol | Permisos |
|-----|---------|
| Estratega (admin) | Todo: generar, editar, aprobar, publicar, ver métricas, gestionar prompts |
| KANNGY (creador) | Ver contenido asignado, marcar como grabado, ver su calendario, hacer Lives |
| Viewer | Solo ver métricas y calendario (para inversores/socios) |

---

## 15. ENTREGABLES ACTUALES DEL SISTEMA

| Archivo | Descripción | Tamaño |
|---------|------------|--------|
| KANNGY_v7.jsx | Aplicación React (artefacto Claude.ai) | ~40KB, 460 líneas |
| KANNGY_PROMPT_MAESTRO.md | Documento prompt maestro original | ~15KB |
| KANNGY_PLAN_6_PILARES_SEMANA_1.pdf | Plan estratégico original (10 páginas) | PDF del proyecto |

---

## 16. GLOSARIO TÉCNICO DEL PROYECTO

| Término | Definición |
|---------|-----------|
| Pilar | Categoría de contenido con objetivo específico (6 en total) |
| Hook | Los primeros 3 segundos del video que detienen el scroll |
| CTA | Call to Action, acción que se pide al espectador |
| Rabo e gallo | Pañoleta roja al cuello, vestimenta típica de fiestas tolimenses |
| Rajaleña | Género musical tolimense de coplas campesinas improvisadas |
| Plátano paso | Delicadeza gastronómica EXCLUSIVA del Guamo, vereda Rincón Santo |
| Cerámica negra | Artesanía de barro negro de la vereda La Chamba |
| Nano Banana Pro | Modelo de generación de imágenes de Google (Gemini 3 Pro Image) |
| sendPrompt | Función global de Claude.ai para enviar mensajes al chat desde artefactos |
| GC | Constante de contexto histórico del Guamo inyectada en cada prompt |

---

*Documento generado el 13 de abril de 2026.*
*Proyecto KANNGY — Guamo, Tolima, Colombia.*
