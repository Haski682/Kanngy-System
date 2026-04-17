# KANNGY Content Engine v9
## Sistema de Generacion y Gestion de Contenido Viral
### Guamo, Tolima, Colombia — Facebook + TikTok

---

## 1. QUE ES KANNGY

KANNGY es una marca personal enfocada en contenido cultural, historico y de entretenimiento del municipio de El Guamo, Tolima (Colombia). El sistema genera, organiza y gestiona 12 piezas semanales de contenido para Facebook y TikTok con el objetivo de escalar de 29K a 50K seguidores.

**Perfiles activos:**
- Facebook: https://www.facebook.com/share/1AwabkRkzZ/
- TikTok: https://www.tiktok.com/@miguamotolima

**Audiencia:** Personas de 18-65 anos vinculadas al Guamo (residentes, migrantes, nostalgicos)

**Tono:** Cercano, autentico, callejero pero respetuoso. Lenguaje colombiano natural. CERO corporativo.

---

## 2. ARQUITECTURA DEL SISTEMA

```
KANNGY_v9.jsx (310 lineas, 43 KB)
Archivo unico React JSX — ejecuta como artefacto en Claude.ai

┌─────────────────────────────────────────────────────┐
│              CONSTANTES DE DATOS                     │
│                                                      │
│  ENGINE ──── System prompt del Content Engine v2.0   │
│  REALISMO ── Restricciones de fidelidad historica    │
│  GC ──────── Contexto historico verificado Guamo     │
│  CAL ─────── Calendario semanal (7 dias)             │
│  ESTADOS ─── Estados de contenido (4 niveles)        │
│  MITOS ───── 8 mitos y leyendas locales              │
│  LUGARES ─── 8 lugares reales del Guamo              │
│  COMPAT ──── Matriz compatibilidad mito-lugar        │
│  IMG_LOCS ── 30 prompts imagen (6 locaciones x 5)    │
│  REF_PROMPTS 6 prompts transferencia de estilo       │
│  ANIMS ───── 3 prompts animacion + 1 upload          │
│                                                      │
├─────────────────────────────────────────────────────┤
│              FUNCIONES UTILITARIAS                    │
│                                                      │
│  doCopy() ── Copiar texto al portapapeles            │
│  doSend() ── Enviar a Claude o copiar como fallback  │
│  mkP() ───── Construir prompt completo por dia       │
│  loadEst() ─ Cargar estados desde localStorage       │
│  saveEst() ─ Guardar estados en localStorage         │
│                                                      │
├─────────────────────────────────────────────────────┤
│              COMPONENTES UI                           │
│                                                      │
│  CB ──── CopyButton (copiar con feedback visual)     │
│  SB ──── SendButton (enviar/copiar con estados)      │
│  PB ──── PromptBox (caja monospace + boton copiar)   │
│  PP ──── PromptPanel (panel expandible ver prompt)    │
│                                                      │
├─────────────────────────────────────────────────────┤
│              APP PRINCIPAL (6 tabs)                   │
│                                                      │
│  Generar hoy ── Generacion rapida del dia actual     │
│  Calendario ─── Vista semanal con estados            │
│  Imagenes IA ── 2 modos: referencia + solo texto     │
│  Animacion ──── Prompts animacion + upload imagen    │
│  Mitos FB ───── Texto mito + imagen llamativa        │
│  Comandos ───── 6 comandos con opcion tendencias     │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## 3. LOS 6 PILARES DE CONTENIDO

| # | Pilar | Objetivo | Dia(s) | Hora | Plataforma |
|---|-------|----------|--------|------|------------|
| P1 | Fotos antiguas animadas | VIRALIDAD | Lun, Vie | 12:30 / 19:30 | TikTok + Facebook |
| P2 | Mitos y leyendas (post FB) | COMUNIDAD | Mar, Dom | 20:00 / 17:00 | Facebook |
| P3 | Reutilizacion de Reels | ALCANCE | Sab | 10:00 | TikTok + Facebook |
| P4 | KANNGY a camara | AUTORIDAD | Mie | 13:00 | TikTok + Facebook |
| P5 | Antes vs Ahora #GuamoDeAntes | NOSTALGIA | Jue | 12:00 | TikTok + Facebook |
| P6 | Lives en Facebook | RETENCION | Mar, Jue, Sab | 19:30 / 20:00 | Facebook Live |

**Total semanal:** 7 publicaciones + 3 Lives + 2 posts texto = 12 piezas

---

## 4. CALENDARIO SEMANAL FIJO

| Dia | Pilar | Contenido | Hora | Plataforma |
|-----|-------|-----------|------|------------|
| Lunes | P1 | Foto antigua animada | 12:30 | TikTok + Facebook |
| Martes | P2 + P6 | Post mitos FB + Live 7:30 PM | 20:00 | Facebook + Live |
| Miercoles | P4 | KANNGY graba mito/historia | 13:00 | TikTok + Facebook |
| Jueves | P5 + P6 | Antes/Ahora + Live 7:30 PM | 12:00 | TikTok + FB + Live |
| Viernes | P1 | Foto antigua animada | 19:30 | TikTok + Facebook |
| Sabado | P3 + P6 | Reel reeditado + Live 8:00 PM | 10:00 | TikTok + FB + Live |
| Domingo | P2 | Post mitos y leyendas | 17:00 | Facebook |

---

## 5. MAPA DEL CODIGO FUENTE (KANNGY_v9.jsx)

### 5.1 Constantes de datos

**ENGINE (linea 9)** — System prompt del Content Engine v2.0. Define audiencia, tono, formato de salida (PIEZA completa), reglas de calidad, hashtags (8-12 mezcla estrategica: 3 locales + 3 nicho + 2 virales + 2 marca), adaptacion multiplataforma y reutilizacion futura. Se inyecta en cada generacion.

**REALISMO (linea 12)** — Bloque de restricciones de fidelidad historica. Se concatena al final de GC. Incluye: no inventar arquitectura, no carros, descripcion exacta de la Basilica Santa Ana (DOS torres cupulas rojas, reloj torre izquierda, fachada dos tonos, estatuas blancas, volutas barrocas), estetica documental no fantasia vintage.

**GC (linea 15)** — Contexto historico completo del Guamo verificado con fuentes oficiales. Incluye: datos generales, Basilica Santa Ana (descripcion EXACTA basada en fotos reales), Plaza Bolivar, infraestructura urbana, artesanias, gastronomia, fiestas, vestimenta detallada hombres/mujeres, musica. Se inyecta en todos los prompts que generan contenido visual.

**CAL (linea 18)** — Array de 7 objetos, uno por dia de la semana:
```
{
  dia: string       // "Lun", "Mar", etc.
  pilar: string     // "P1", "P2+P6", etc.
  pnm: string       // Nombre legible del pilar
  cont: string      // Descripcion del contenido
  hora: string      // Hora de publicacion
  plat: string      // Plataformas destino
  obj: string       // VIRALIDAD/COMUNIDAD/ALCANCE/AUTORIDAD/NOSTALGIA/RETENCION
  color: string     // Color hex para UI
  ico: string       // Identificador visual
}
```

**ESTADOS (linea 28)** — 4 estados de produccion:
```
pendiente → en proceso → listo → publicado
```
Almacenados como array[7] de indices (0-3) en localStorage con clave "kg9".

**MITOS (linea 35)** — 8 mitos y leyendas del Guamo:
1. La Llorona del Rio Luisa
2. El Mohan del Guamo
3. La Patasola de los canaduzales
4. El Duende de la iglesia Santa Ana
5. La Madremonte en Semana Santa
6. El Sombreron de las fiestas
7. Apariciones en el cementerio viejo
8. La bruja que volaba sobre el Guamo

**LUGARES (linea 36)** — 8 lugares reales del Guamo:
1. Plaza de Bolivar
2. Basilica Santa Ana
3. Puente colgante Rio Luisa
4. El mercado junto al rio
5. Barrio El Carmen
6. Plazuela Santa Barbara
7. Avenida La Toma
8. Antigua Estacion del Ferrocarril

**COMPAT (linea 37)** — Matriz 8x8 de compatibilidad mito-lugar. Valor 1 = combinacion narrativa valida, 0 = evitar. Ejemplo: La Llorona es compatible con Rio Luisa, Plaza y Avenida, pero NO con Basilica ni Barrio El Carmen.

```
              Plaz Basi Rio  Merc Carm Plaz Aven Esta
Llorona       1    0    1    0    0    0    1    0
Mohan         0    0    1    1    0    0    0    0
Patasola      0    0    0    0    1    0    0    1
Duende        1    1    0    0    0    1    0    0
Madremonte    0    1    0    0    1    1    0    0
Sombreron     1    0    0    1    0    0    1    0
Cementerio    0    1    0    0    0    1    0    1
Bruja         1    0    0    0    1    0    1    0
```

**IMG_LOCS (linea 42)** — 6 locaciones x 5 variaciones = 30 prompts de imagen en espanol. Cada prompt incluye:
- Epoca especifica (decada 1955-1978)
- Estilo visual (blanco y negro, sepia, color desvanecido)
- Descripcion exacta de la Basilica cuando aparece (DOS torres, cupulas rojas, reloj, dos tonos)
- Vestimenta precisa (camisa blanca rayas, sombrero palma real, alpargatas)
- Restriccion "NO carros" + bloque R de instrucciones estrictas
- Formato 9:16 vertical

Locaciones:
1. Plaza de Bolivar (5 variaciones)
2. Basilica Santa Ana (5 variaciones)
3. Mercado y Rio Luisa (5 variaciones)
4. Fiestas San Pedro (5 variaciones)
5. Calles y vida diaria (5 variaciones)
6. Barrio El Carmen artesanias (5 variaciones)

**REF_PROMPTS (linea 90)** — 6 prompts de "transferencia de estilo" disenados para usar CON una foto real del Guamo subida al generador de imagenes. No describen la arquitectura (viene de la foto), solo transforman el estilo visual y agregan escena.

**ANIMS (linea 100)** — 3 prompts de animacion para herramientas diferentes:
- Kling / Runway / Pika (cinematografico sutil)
- Filmora AI (movimiento minimo)
- Pollo AI / DreamFace (movimiento facial)

**ANIM_UPLOAD (linea 107)** — Prompt especializado con 9 reglas estrictas para generar animacion desde una imagen subida. Prioriza micro-movimiento, zero morphing, preservacion total de arquitectura.

### 5.2 Funciones utilitarias

**doCopy(text)** → boolean — Copia texto al portapapeles usando textarea invisible + execCommand("copy").

**doSend(text)** → "ok" | "copied" | "fail" — Intenta window.sendPrompt() para enviar a Claude. Si no esta disponible, copia al clipboard como fallback.

**mkP(calItem)** → string — Construye el prompt completo para un dia del calendario. Concatena ENGINE + instrucciones especificas del pilar + formato PIEZA (15 secciones) + Live si aplica + GC con restricciones.

**loadEst() / saveEst(array)** — Persistencia de estados del calendario en localStorage con clave "kg9".

### 5.3 Componentes UI

**CB (CopyButton)** — Boton de copiar con 3 estados visuales: idle (gris), copiado (verde), error (rojo). Auto-reset 2 segundos.

**SB (SendButton)** — Boton de enviar/copiar con 4 estados: idle, enviado (verde), copiado clipboard (ambar), error (rojo). Auto-reset 3 segundos. Props: t (texto), f (full width), a (accent color), children (label).

**PB (PromptBox)** — Caja de texto monospace con scroll vertical (max 140px) + CopyButton debajo.

**PP (PromptPanel)** — Panel expandible "Ver prompt" / "Ocultar prompt" que muestra el prompt completo con nota explicativa y boton copiar.

### 5.4 App principal (6 tabs)

**Estado local del componente App:**
```
tab      — Pestana activa: "generar"|"calendario"|"imagenes"|"animacion"|"mitos"|"comandos"
imgL     — Indice locacion imagen seleccionada (0-5)
imgI     — Indice variacion imagen seleccionada (0-4)
mito     — Indice mito seleccionado (0-7)
lugar    — Indice lugar seleccionado (0-7)
calD     — Dia expandido en calendario (-1 = ninguno)
est      — Array[7] estados por dia (indices 0-3), persistido en localStorage
uImg     — Data URL de imagen subida para animacion (null si no hay)
iMode    — Modo imagenes: "ref" (con foto referencia) | "txt" (solo texto)
refI     — Indice de prompt de referencia seleccionado (0-5)
```

---

## 6. DESCRIPCION DE CADA PESTANA

### 6.1 Generar hoy

Detecta el dia actual y muestra el pilar, contenido, hora y plataforma correspondiente. Botones:
- **Generar PIEZA completa de hoy** — Genera las 15 secciones del Content Engine
- **Ver prompt** — Panel expandible que muestra el prompt completo antes de enviarlo
- **Plan semanal** — Genera las 12 piezas de la semana completa
- **Ideas extra** — 5 ideas virales adaptadas a tendencias actuales
- **Emergencia viral** — Busca trending de hoy y adapta al Guamo
- **Contenido manana** — Genera la pieza del dia siguiente

### 6.2 Calendario

Vista semanal con barra de progreso (X/7 listos). Cada dia es expandible:
- **Estados clickeables:** Pendiente → En proceso → Listo → Publicado
- **Generar PIEZA** — Genera contenido completo del dia seleccionado
- **Ver prompt** — Muestra prompt con nota del pilar y objetivo
- Estados persistidos en localStorage

### 6.3 Imagenes IA

Dos modos con toggle:

**Con foto referencia (recomendado):**
- Guia de 3 pasos: abrir Gemini → subir foto real → pegar prompt
- 6 prompts de transformacion de estilo (BN 1960s, sepia 1955, color 1975, etc.)
- La IA transforma la foto sin inventar arquitectura

**Solo texto:**
- Advertencia de que la arquitectura puede variar
- 6 locaciones x 5 variaciones = 30 prompts en espanol
- Cada prompt incluye descripcion exacta de la Basilica cuando aparece
- Instrucciones estrictas de realismo al final

### 6.4 Animacion

- 3 herramientas con prompt copiable: Kling/Runway/Pika, Filmora, Pollo/DreamFace
- MyHeritage Deep Nostalgia (automatico, sin prompt)
- **Prompt desde imagen subida:** Input file, preview, prompt con 9 reglas de micro-movimiento

### 6.5 Mitos FB

Dos generaciones independientes:
- **Generar texto del mito** — SOLO el texto listo para copiar en Facebook. Titulo mayusculas emojis terror, 3-4 parrafos suspenso con detalles reales del Guamo, lenguaje de abuelo colombiano, pregunta cierre, hashtags.
- **Generar prompt imagen llamativa** — SOLO el prompt para crear en Gemini una imagen 1:1 oscura/misteriosa que obligue a detenerse en el feed.
- **Aleatorio** — Seleccion aleatoria mito + lugar con validacion de compatibilidad (matriz COMPAT).

### 6.6 Comandos

6 comandos predefinidos, cada uno con:
- Prompt copiable para personalizar (reemplazar [DIA], [MITO], [LUGAR], etc.)
- Boton "Aleatorio con tendencias" que busca trending y genera automaticamente

Comandos disponibles:
1. Pieza del dia
2. Antes vs Ahora (P5)
3. Guion Live (P6)
4. Reutilizar Reel (P3)
5. Guion a camara (P4)
6. Post mito + imagen

---

## 7. FLUJO DE CONTENIDO

### 7.1 Generacion (un dia tipico)

```
1. Abrir KANNGY en Claude.ai
2. Tab "Generar hoy" muestra el pilar del dia
3. Clic en "Generar PIEZA completa"
4. doSend() → sendPrompt() a Claude o copia al clipboard
5. Claude genera:
   - Idea + Hook + Guion + Post FB + Desc TikTok
   - CTA + Hashtags (8-12 mezcla)
   - Prompt imagen + Prompt animacion
   - Musica + Edicion + Story adelanto
   - Guion Live si aplica
   - Checklist + Reutilizacion futura
6. Usuario copia cada seccion
```

### 7.2 Generacion de imagen

```
Modo referencia (recomendado):
1. Tab "Imagenes IA" → "Con foto referencia"
2. Copiar prompt de transformacion
3. Abrir Gemini → subir foto REAL del Guamo
4. Pegar prompt → generar → descargar

Modo solo texto:
1. Tab "Imagenes IA" → "Solo texto"
2. Seleccionar locacion y variacion
3. Copiar prompt → pegar en Gemini → generar
```

### 7.3 Animacion de foto

```
1. Tab "Animacion"
2. Opcion A: Copiar prompt de herramienta (Kling, Filmora, etc.)
3. Opcion B: Subir imagen → obtener prompt personalizado
4. Abrir herramienta → subir foto → pegar prompt → generar
```

### 7.4 Post de mito en Facebook

```
1. Tab "Mitos FB"
2. Seleccionar mito + lugar (o "Aleatorio")
3. "Generar texto del mito" → Claude genera post completo
4. Copiar texto → pegar en Facebook
5. "Generar prompt imagen llamativa" → Claude genera prompt
6. Copiar prompt → abrir Gemini → generar imagen 1:1
7. Subir imagen a Facebook con el texto
8. Publicar 8-9 PM → responder comentarios 60 min
```

### 7.5 Publicacion

```
KANNGY hace:
- Se graba a camara con guion que recibe
- Publica contenido en horarios indicados
- Responde comentarios primeros 60 min
- Hace 3 Lives semanales (mar, jue, sab)
- Consigue fotos antiguas del pueblo
- Comparte en grupos Facebook del Guamo/Tolima

Estratega hace:
- Planea contenido semanal
- Escribe guiones, textos, prompts
- Anima fotos, edita videos
- Selecciona y reedita Reels
- Analiza metricas y ajusta estrategia
- Entrega plan cada domingo
```

---

## 8. BASILICA SANTA ANA — DESCRIPCION REAL VERIFICADA

Basada en fotos reales del cliente. TODA imagen que incluya la Basilica debe respetar esto:

```
- DOS torres campanario (NO una)
- Cupulas redondeadas color ROJO TERRACOTA rematadas con cruces
- Torre IZQUIERDA tiene RELOJ
- Fachada de TRES niveles en DOS TONOS:
  - Crema/amarillo claro arriba
  - Rojo/terracota abajo y molduras
- ESTATUAS BLANCAS de pie encima de la seccion central entre las torres
- VOLUTAS barrocas decorativas (espirales ornamentales)
- Ventanas en ARCO con marcos decorativos en cada nivel
- Gran ARCO central de entrada
- CRUZ en la seccion central entre las torres
- Estilo BARROCO COLONIAL (no puramente neoclasico)
- Construida desde 1899, tardo 24 anos
- Monumento Nacional desde 1959
- Ubicacion: esquina Carrera 11 con Calle 11
```

**Errores frecuentes de los generadores de imagen (evitar):**
- Generar una sola torre en vez de dos
- Cupulas verdes, azules o grises en vez de rojas
- Fachada de un solo color
- Estilo gotico o moderno
- Proporciones de catedral grande de ciudad
- Columnas salomonicas visibles (no las tiene)

---

## 9. RESTRICCIONES DE REALISMO

Estas restricciones se inyectan en TODOS los prompts de imagen:

```
- NO inventar arquitectura
- NO alterar fachadas ni proporciones
- NO carros ni vehiculos motorizados
  (solo bicicletas, caballos, mulas, carretas, peatones)
- NO hacer el pueblo mas urbano ni turistico
- Guamo = pueblo pequeno, humilde, plano, 28°C
- Casas: techos ondulados zinc oxidado, elevados para ventilacion
- Calles angostas, maximo 2 pisos
- Estetica documental de foto real escaneada
- NO fantasia vintage cinematografica
```

---

## 10. MODELO DE ROLES

```
┌──────────────────────┐     ┌──────────────────────┐
│    ESTRATEGA          │     │    KANNGY             │
│                       │     │                       │
│ Planea contenido      │     │ Se graba a camara     │
│ Escribe guiones       │     │ Publica en horarios   │
│ Genera prompts        │     │ Responde comentarios  │
│ Anima fotos           │     │ Hace 3 Lives/sem      │
│ Edita videos          │     │ Consigue fotos        │
│ Reedita Reels         │     │ Propone historias      │
│ Analiza metricas      │     │ Comparte en grupos    │
│ Entrega plan domingo  │     │ Aprueba textos        │
└──────────────────────┘     └──────────────────────┘

KANNGY solo graba y publica. Estratega hace todo lo demas.
```

---

## 11. ENTORNO DE EJECUCION

### Actual: Claude.ai Artifact

```
Runtime:     iframe sandbox React
Estado:      React useState (volatil) + localStorage (persistente)
IA texto:    Claude via window.sendPrompt()
IA imagen:   Nano Banana Pro (Gemini) — EXTERNO, manual
IA animacion: Kling/Filmora/Pollo/MyHeritage — EXTERNO, manual
Publicacion: Manual por KANNGY desde celular
```

### Local: Vite + React

```
Runtime:     Node.js + Vite dev server
Estado:      localStorage (persistente entre sesiones)
IA texto:    Clipboard → pegar en Claude.ai
IA imagen:   Clipboard → pegar en Gemini
Inicio:      npm install → npm run dev → http://localhost:3000
```

---

## 12. ESTRUCTURA DE ARCHIVOS

### Archivo principal (artefacto)
```
KANNGY_v9.jsx          — App React completa (310 lineas, 43 KB)
```

### Documentacion
```
KANNGY_README.md       — Este archivo
KANNGY_DOC_TECNICA.md  — Documentacion tecnica detallada
KANNGY_PLAN_MEJORAS_v8.md — Plan de mejoras fases 1-5
```

### Proyecto local (ZIP)
```
kanngy-local/
  package.json         — Dependencias (React 18, Vite 6)
  vite.config.js       — Configuracion Vite (puerto 3000, auto-open)
  index.html           — HTML principal
  INICIAR.bat          — Script Windows doble-clic para arrancar
  README.md            — Instrucciones instalacion local
  src/
    main.jsx           — Punto de entrada React
    App.jsx            — Componente principal (adaptar de v9)
```

### Versiones anteriores (historial)
```
KANNGY_Sistema_Integrado.jsx  — v1
KANNGY_Sistema_v2.jsx         — v2
KANNGY_Sistema_v3.jsx         — v3
KANNGY_v4.jsx                 — v4
KANNGY_v5.jsx                 — v5
KANNGY_v6.jsx                 — v6
KANNGY_v7.jsx                 — v7 (primera version estable)
KANNGY_v8.jsx                 — v8 (mejoras UX + realismo)
KANNGY_v9.jsx                 — v9 (Content Engine v2.0)
```

---

## 13. HISTORIAL DE VERSIONES

| Version | Cambio principal |
|---------|-----------------|
| v1-v3 | Prototipos iniciales, exploracion de estructura |
| v4 | Primera version funcional con 6 tabs |
| v5 | Prompts de imagen y calendario con estados |
| v6 | doSend/doCopy con fallback clipboard, prompts expandidos |
| v7 | Reconstruccion desde cero (v6 corrupto), prompts ingles, version local ZIP |
| v8 | Content Engine v2.0, prompts espanol, iglesia real corregida, foto referencia, mitos separados, panel prompt visible, mapa compatibilidad mitos, upload animacion |
| v9 | Rebuild completo integrando ENGINE como cerebro, formato PIEZA, codigo mas compacto (310 vs 526 lineas) |

### Bugs resueltos a lo largo del desarrollo
- `new Function()` rompe compilador JSX artefacto → eliminado
- Template literals en constantes causan error compilacion → strings normales
- CSS variables no disponibles en sandbox → colores hexadecimales directos
- `window.sendPrompt` no accesible en modulos ESM → try-catch con fallback
- Arrow functions destructuring fallan → estilo `var _s = useState(0)`
- Archivos corruptos por multiples parches → reconstrucciones desde cero (v7, v9)

---

## 14. CONTENT ENGINE v2.0 — FORMATO PIEZA

Cada generacion produce una PIEZA completa con estas 15 secciones:

```
 1. IDEA creativa
 2. HOOK viral (primeros 3 segundos)
 3. GUION segundo a segundo
 4. POST FACEBOOK (titulo MAYUSCULAS + emojis + 3-4 parrafos + pregunta)
 5. DESCRIPCION TikTok
 6. CTA (llamada a la accion)
 7. HASHTAGS 8-12 (3 locales + 3 nicho + 2 virales + 2 marca)
 8. MUSICA (3 opciones: bolero + trending TikTok + bambuco)
 9. ADAPTACION multiplataforma (TikTok vs Facebook)
10. PROMPT NANO BANANA PRO (imagen 9:16 con realismo)
11. PROMPT ANIMACION (sutil cinematografica)
12. INSTRUCCIONES EDICION (cortes, subtitulos, transiciones)
13. STORY ADELANTO (1 hora antes)
14. GUION LIVE (si el pilar incluye P6)
15. CHECKLIST publicacion + REUTILIZACION futura
```

---

## 15. FUENTES HISTORICAS VERIFICADAS

La informacion del contexto historico (GC) fue investigada y verificada de:

- tolima.gov.co (Gobernacion del Tolima)
- elguamo-tolima.gov.co (Alcaldia del Guamo)
- Wikipedia — Guamo (Tolima)
- El Tiempo — Cuentos del Guamo
- Alerta Tolima — Traje tipico del Tolima
- Radio Nacional Colombia — Historia del poncho tolimense
- Artesanias de Colombia
- Blog viajarenverano.com — Visita al Guamo
- CORTOLIMA — Plan de gestion del riesgo Guamo
- Fotos reales del cliente (Basilica Santa Ana, Plaza de Bolivar)

---

## 16. GLOSARIO

| Termino | Definicion |
|---------|-----------|
| Pilar | Categoria de contenido con objetivo especifico (6 en total) |
| PIEZA | Unidad de contenido completa con las 15 secciones del Engine |
| Hook | Primeros 3 segundos del video que detienen el scroll |
| CTA | Call to Action — accion que se pide al espectador |
| Rabo e gallo | Panoleta roja al cuello, vestimenta tipica fiestas tolimenses |
| Rajalena | Genero musical tolimense de coplas campesinas improvisadas |
| Platano paso | Delicadeza gastronomica EXCLUSIVA del Guamo, vereda Rincon Santo |
| Ceramica negra | Artesania de barro negro de la vereda La Chamba |
| Nano Banana Pro | Modelo de generacion de imagenes de Google (Gemini) |
| sendPrompt | Funcion global de Claude.ai para enviar mensajes al chat desde artefactos |
| GC | Constante de contexto historico inyectada en cada prompt |
| ENGINE | System prompt del Content Engine v2.0 inyectado en generaciones |
| COMPAT | Matriz 8x8 de compatibilidad mito-lugar para combinaciones aleatorias |
| R | Bloque de instrucciones estrictas de realismo anexado a prompts de imagen |

---

*KANNGY Content Engine v9 — Guamo, Tolima, Colombia — Abril 2026*
