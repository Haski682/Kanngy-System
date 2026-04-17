# KANNGY — Sistema de Prompts
## Como funcionan, como se construyen, como se conectan

---

## 1. VISION GENERAL

El sistema de prompts de KANNGY funciona como un sandwich de capas. Cada prompt que sale del sistema es una combinacion de bloques modulares que se apilan segun el tipo de contenido que se esta generando.

No hay un solo prompt. Hay **5 bloques base** que se combinan de formas diferentes segun la seccion de la app que los use.

```
┌─────────────────────────────────────────────────┐
│               PROMPT FINAL                       │
│         (lo que recibe Claude o Gemini)           │
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │  CAPA 5: INSTRUCCION ESPECIFICA             │ │
│  │  "Genera contenido para Lunes P1..."        │ │
│  ├─────────────────────────────────────────────┤ │
│  │  CAPA 4: FORMATO DE SALIDA                  │ │
│  │  "15 secciones: hook, guion, post FB..."    │ │
│  ├─────────────────────────────────────────────┤ │
│  │  CAPA 3: CONTEXTO HISTORICO (GC)            │ │
│  │  "Guamo 1772, Basilica DOS torres..."       │ │
│  ├─────────────────────────────────────────────┤ │
│  │  CAPA 2: RESTRICCIONES REALISMO             │ │
│  │  "NO carros, NO inventar, documental..."    │ │
│  ├─────────────────────────────────────────────┤ │
│  │  CAPA 1: CONTENT ENGINE                     │ │
│  │  "Eres el cerebro de KANNGY, tono..."       │ │
│  └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

---

## 2. LOS 5 BLOQUES BASE

### BLOQUE 1: ENGINE (el cerebro)

**Variable:** `ENGINE`
**Destino:** Claude (genera texto)
**Tamano:** ~650 caracteres

Define QUIEN es la IA en este contexto. Es el system prompt del Content Engine v2.0.

```
Contenido:
- Identidad: "cerebro de contenido de KANNGY"
- Audiencia: 18-65, residentes/migrantes/nostalgicos
- Tono: colombiano natural (ome, dizque, vea pues), CERO corporativo
- Objetivo: 29K → 50K seguidores
- Plataformas: SOLO Facebook y TikTok
- Temporada: Pre-Fiestas San Pedro
- Formato de salida: estructura PIEZA
- Hashtags: 8-12 mezcla (3 locales + 3 nicho + 2 virales + 2 marca)
- Adaptacion: TikTok (<45s vertical) vs Facebook (desc larga)
- Reglas: hooks <3seg, detalles hiperlocales, CTA obligatorio
- Prohibiciones: lenguaje corporativo, olvidar mencionar Guamo
```

**Se usa en:** Generar hoy, Calendario (via mkP), Plan semanal, Ideas extra, Emergencia viral, Comandos aleatorios

**NO se usa en:** Prompts de imagen, prompts de animacion, mitos (tienen instruccion propia)

---

### BLOQUE 2: REALISMO (las restricciones)

**Variable:** `REALISMO`
**Destino:** Claude y Gemini (texto e imagen)
**Tamano:** ~550 caracteres

Protege la fidelidad historica y arquitectonica. Es el candado que impide que la IA invente.

```
Contenido:
- NO inventar arquitectura
- NO alterar fachadas/torres/proporciones
- NO carros (solo bicicletas, caballos, mulas, carretas, peatones)
- NO hacer el pueblo mas urbano ni turistico
- Guamo = pequeno, humilde, plano, 28C
- Casas: techos zinc oxidado elevados ventilacion
- Max 2 pisos, calles angostas
- Basilica Santa Ana: descripcion exacta verificada
  - DOS torres, cupulas ROJAS terracota, RELOJ izquierda
  - Dos tonos crema-rojo, estatuas blancas, volutas barrocas
- Estetica documental, NO fantasia vintage
```

**Se concatena a:** GC (contexto historico), formando un bloque GC+REALISMO que se inyecta en prompts de texto

**Se duplica conceptualmente en:** R (instrucciones estrictas para prompts de imagen)

---

### BLOQUE 3: GC (el contexto historico)

**Variable:** `GC`
**Destino:** Claude (genera texto con precision historica)
**Tamano:** ~1,800 caracteres (incluyendo REALISMO concatenado)

Es la enciclopedia comprimida del Guamo. Contiene TODOS los datos verificados del pueblo.

```
Contenido:
- Datos generales: fundacion 1772, altitud, clima, barrios
- BASILICA SANTA ANA: descripcion exacta completa
  (DOS torres, cupulas rojas, reloj, tres niveles, dos tonos,
   estatuas blancas, volutas, arco entrada, barroco colonial,
   1899, Monumento Nacional, ubicacion exacta, interior)
- Plaza Bolivar: ubicacion, estatua, fuente, arboles
- Costado occidental: casas zinc oxidado
- Escuela central: 48 columnas
- Plazuela Santa Barbara
- Puente colgante Rio Luisa 1886
- Estacion Ferrocarril
- Pabellon de Carnes
- Artesanias: sombreros palma real, ceramica negra
- Gastronomia: platano paso, lechona, tamales, chicha...
- Fiestas: Corpus Christi, San Juan, San Pedro
- Vestimenta hombres: detalle de cada prenda
- Vestimenta mujeres: detalle de cada prenda
- Musica: generos e instrumentos
- + REALISMO (concatenado al final)
```

**Se usa en:** mkP (generar por dia), Plan semanal, Ideas extra, Emergencia viral, Comandos (pieza del dia, antes/ahora, guion camara, post mito)

**NO se usa en:** Guion Live (no necesita arquitectura), Reutilizar Reel (no necesita historia)

---

### BLOQUE 4: R (instrucciones estrictas para imagen)

**Variable:** `R`
**Destino:** Gemini / Nano Banana Pro (genera imagen)
**Tamano:** ~280 caracteres

Se agrega al FINAL de cada prompt de imagen individual. Es una version compacta de REALISMO enfocada en lo que la IA de imagenes necesita.

```
Contenido:
- Respetar estructura real
- No alterar fachada ni proporciones
- No inventar arquitectura
- No agregar vehiculos motorizados
- Ambiente rural autentico pueblo pequeno plano
- Estetica documental foto real escaneada, NO fantasia vintage
- Formato vertical 9:16
```

**Se usa en:** Los 30 prompts de IMG_LOCS (concatenado al final de cada uno)

**NO se usa en:** REF_PROMPTS (ya dicen "Keep EXACT architecture"), ANIMS (no generan imagen nueva)

---

### BLOQUE 5: INSTRUCCION ESPECIFICA (variable por seccion)

No es una constante. Es la parte unica de cada prompt que dice EXACTAMENTE que generar. Se construye de forma diferente segun la seccion.

---

## 3. COMO SE ENSAMBLAN LOS PROMPTS POR SECCION

### 3.1 GENERAR HOY / CALENDARIO → mkP()

La funcion `mkP(calItem)` construye el prompt mas completo del sistema. Toma un dia del calendario y genera una instruccion de 15 secciones.

```
ENSAMBLAJE:

ENGINE + INSTRUCCION DIA + FORMATO PIEZA 15 SECCIONES + [LIVE] + GC

Ejemplo para Lunes (P1: Foto antigua animada, VIRALIDAD):

"Eres el cerebro de contenido de KANNGY..."     ← ENGINE
+
"Genera contenido COMPLETO para Lun de KANNGY    ← INSTRUCCION
 (Pilar P1: Foto antigua animada,
  objetivo VIRALIDAD)."
+
"Formato PIEZA completa:                          ← FORMATO
 1.IDEA creativa
 2.HOOK viral 3seg impactante
 3.GUION segundo a segundo
 4.POST FACEBOOK titulo MAYUSCULAS...
 5.DESCRIPCION TikTok
 6.CTA
 7.HASHTAGS 8-12 mezcla...
 8.MUSICA 3 opciones (bolero+trending+bambuco)
 9.ADAPTACION multiplataforma TikTok vs Facebook
 10.PROMPT NANO BANANA PRO imagen 9:16...
 11.PROMPT ANIMACION sutil
 12.INSTRUCCIONES EDICION
 13.STORY ADELANTO 1h antes
 14.CHECKLIST publicacion
 15.REUTILIZACION futura."
+
[Si el pilar incluye P6:]                         ← CONDICIONAL
"Incluye GUION LIVE 30 min: 0-5 saludo..."
+
"GUAMO TOLIMA: Fundado 1772..."                   ← GC + REALISMO
```

**Resultado:** Un prompt de ~3,200 caracteres que le da a Claude todo lo que necesita para generar una PIEZA completa.

---

### 3.2 PLAN SEMANAL / IDEAS EXTRA / EMERGENCIA VIRAL

Prompts independientes que NO usan mkP(). Se construyen inline en los botones.

```
Plan semanal:
ENGINE + "Plan SEMANAL COMPLETO 12 piezas 7 dias formato PIEZA.
          Tabla resumen. Idea wildcard." + GC

Ideas extra:
ENGINE + "5 ideas EXTRA virales adaptadas Guamo.
          Tendencias TikTok Facebook Colombia abril 2026.
          Formato PIEZA cada una." + GC

Emergencia viral:
ENGINE + "EMERGENCIA VIRAL busca trending HOY Colombia TikTok
          adaptalo Guamo. 2-3 piezas formato completo.
          Explica tendencia." + GC
```

**Patron:** ENGINE + instruccion corta + GC

---

### 3.3 IMAGENES IA — MODO SOLO TEXTO

Los 30 prompts de `IMG_LOCS` son prompts DIRECTOS para Gemini. No pasan por Claude. No usan ENGINE.

```
ENSAMBLAJE:

DESCRIPCION ESCENA + R

Ejemplo (Bicicleta en Plaza):

"Fotografia antigua sepia decada 1965              ← EPOCA + ESTILO
 primer plano bicicleta vieja oxidada               ← SUJETO PRINCIPAL
 apoyada contra reja hierro estatua Bolivar         ← UBICACION EXACTA
 Plaza de Bolivar Guamo Tolima.                     ← LUGAR REAL
 Sombrero palma real tejido a mano                  ← OBJETO CULTURAL
 cuelga del manubrio.
 Fuente al fondo con agua.                          ← CONTEXTO PLAZA
 Arboles tropicales sombra.
 Piso concreto simple.
 Tarde calurosa.                                    ← ATMOSFERA
 DOS torres Basilica Santa Ana                      ← IGLESIA REAL
 cupulas rojas terracota al fondo.
 NO carros.                                         ← RESTRICCION
 Foto real escaneada album                          ← ESTETICA
 grano envejecimiento natural."
+
"INSTRUCCIONES ESTRICTAS:                           ← R
 Respetar estructura real del Guamo.
 No alterar fachada ni proporciones.
 No inventar arquitectura.
 No agregar vehiculos motorizados.
 Estetica documental... 9:16."
```

**Destino final:** Se copia y pega en Gemini/Nano Banana Pro.

**Estructura interna de cada prompt:**
1. Epoca y estilo visual (BN 1960s, sepia 1965, color desvanecido 1970s)
2. Sujeto principal de la escena
3. Ubicacion exacta real del Guamo
4. Elementos culturales (vestimenta, objetos, comida)
5. Basilica si aparece (siempre con DOS torres cupulas rojas)
6. Restriccion NO carros
7. Estetica (foto album, documental, escaneada)
8. R (instrucciones estrictas al final)

---

### 3.4 IMAGENES IA — MODO REFERENCIA

Los 6 prompts de `REF_PROMPTS` son para usar CON una foto real subida. No describen la arquitectura porque viene de la foto.

```
ENSAMBLAJE:

TRANSFORMACION ESTILO + PRESERVAR ARQUITECTURA + AGREGAR ESCENA

Ejemplo (BN 1960s Plaza con gente):

"Transform this image into an authentic              ← TRANSFORMAR
 1960s black and white photograph.
 Add vintage grain, slight fading,                   ← ESTILO VISUAL
 aged paper texture.
 Keep the EXACT architecture unchanged               ← PRESERVAR
 - do not modify any building, tower,
 dome, window, or structural element.
 Add to the scene:                                   ← AGREGAR ESCENA
 people in 1960s Colombian rural clothing
 (white cotton shirts, palm-real sombreros,
 alpargatas, women white blouses floral skirts).
 Tropical shade trees. Bicycle against tree.
 Hot afternoon. No cars. 9:16."
```

**Diferencia clave vs modo texto:** No dice "DOS torres cupulas rojas" porque la foto ya las tiene. Solo dice "no toques lo que ves".

**Destino final:** Se sube la foto real a Gemini Y se pega el prompt al lado.

---

### 3.5 ANIMACION

Tres tipos de prompts de animacion con destinos diferentes:

```
TIPO 1: Prompts predefinidos por herramienta (ANIMS)
Destino: Kling, Filmora, Pollo AI
Estructura: micro-movimiento + preservar todo + duracion + estetica

TIPO 2: Prompt desde imagen subida (ANIM_UPLOAD)
Destino: Cualquier generador de video
Estructura: 9 reglas estrictas numeradas
  1) Solo micro-movimiento
  2) Zero morphing
  3) Preservar arquitectura
  4) Preservar ropa
  5) Camara max 2-3 grados
  6) Duracion 5-8 seg
  7) Atmosfera documental
  8) Personas: solo respiracion
  9) Documento historico, no pelicula

TIPO 3: MyHeritage Deep Nostalgia
Destino: myheritage.com
Estructura: NO necesita prompt. Subes foto y anima solo.
```

**Estos prompts NO usan ENGINE, GC ni REALISMO.** Son autosuficientes.

---

### 3.6 MITOS FB

Dos prompts completamente independientes. No usan ENGINE ni GC. Son instrucciones directas especializadas.

```
TEXTO DEL MITO:
"Escribe el texto completo del mito [MITO]          ← QUE GENERAR
 para publicar en Facebook como post foto+texto.
 SOLO el texto listo para copiar.                    ← RESTRICCION FORMATO
 El texto debe:
 1) Titulo MAYUSCULAS emojis terror                  ← ESTRUCTURA
 2) 3-4 parrafos CORTOS suspenso miedo
    mencionando [LUGAR] calles reales rio noche      ← LOCALIZACION
 3) Lenguaje colombiano: ome dizque vea pues         ← TONO
 4) Cierre pregunta publico que provoque             ← CTA
 5) Hashtags: #GuamoTolima #MitosYLeyendas...        ← HASHTAGS FIJOS
 Texto tan atrapante que nadie deje de leerlo.       ← OBJETIVO
 Tono miedo real no de pelicula."                    ← ESTETICA

IMAGEN DEL MITO:
"Genera un prompt de imagen para                     ← META-PROMPT
 Nano Banana Pro (Google Gemini).                    ← DESTINO
 Imagen MUY LLAMATIVA para post Facebook             ← OBJETIVO
 mito [MITO] en [LUGAR] Guamo Tolima.
 Debe:
 1) Formato cuadrado 1:1 Facebook                   ← FORMATO
 2) OSCURA MISTERIOSA miedo curiosidad               ← ATMOSFERA
 3) [LUGAR] noche niebla luna sombras                ← ESCENA
 4) Silueta fantasmal sutil NO gore                  ← ELEMENTO TERROR
 5) Elementos reales: guamo platano alpargatas       ← OBJETOS LOCALES
 6) Colores: indigo negro ambar lampara aceite       ← PALETA
 7) Que OBLIGUE a detenerse en el feed"              ← OBJETIVO VIRAL
```

**Nota:** El prompt de imagen del mito es un META-PROMPT. No genera la imagen directamente — le pide a Claude que GENERE el prompt que luego copias en Gemini.

---

### 3.7 COMANDOS

Cada comando tiene DOS versiones del prompt:

```
VERSION MANUAL (p):
Solo la instruccion con placeholders [DIA] [MITO] [LUGAR]
para que el usuario personalice antes de enviar.
Algunos incluyen + GC al final.

VERSION ALEATORIA (r):
ENGINE + instruccion con "busca tendencias" + GC
Claude busca trending y genera automaticamente.
```

**Mapa de que bloques usa cada comando:**

| Comando | Manual (p) | Aleatorio (r) |
|---------|-----------|---------------|
| Pieza del dia | instruccion + GC | ENGINE + trending + GC |
| Antes vs Ahora | instruccion + GC | ENGINE + trending + GC |
| Guion Live | instruccion sola | ENGINE + trending |
| Reutilizar Reel | instruccion sola | ENGINE + trending |
| Guion a camara | instruccion + GC | ENGINE + trending + GC |
| Post mito | instruccion + GC | ENGINE + trending + GC |

---

## 4. MAPA COMPLETO: QUE BLOQUE USA CADA BOTON

```
SECCION              │ ENGINE │ GC │ REALISMO │ R │ FORMATO │
─────────────────────┼────────┼────┼──────────┼───┼─────────┤
Generar hoy          │   SI   │ SI │   SI*    │   │ PIEZA   │
Calendario           │   SI   │ SI │   SI*    │   │ PIEZA   │
Plan semanal         │   SI   │ SI │   SI*    │   │ PIEZA   │
Ideas extra          │   SI   │ SI │   SI*    │   │ PIEZA   │
Emergencia viral     │   SI   │ SI │   SI*    │   │ PIEZA   │
Contenido manana     │   SI   │ SI │   SI*    │   │ PIEZA   │
─────────────────────┼────────┼────┼──────────┼───┼─────────┤
Imagen solo texto    │        │    │          │SI │         │
Imagen referencia    │        │    │          │   │         │
─────────────────────┼────────┼────┼──────────┼───┼─────────┤
Animacion predef.    │        │    │          │   │         │
Animacion upload     │        │    │          │   │         │
─────────────────────┼────────┼────┼──────────┼───┼─────────┤
Mito texto FB        │        │    │          │   │ propio  │
Mito imagen FB       │        │    │          │   │ propio  │
─────────────────────┼────────┼────┼──────────┼───┼─────────┤
Cmd manual           │        │ **variado**  │   │         │
Cmd aleatorio        │   SI   │ **variado**  │   │         │

* REALISMO va concatenado dentro de GC
```

---

## 5. CADENA DE CONCATENACION

Asi se construyen los bloques internamente:

```
GC = [contexto historico] + REALISMO
     ↓
     Variable final de ~1,800 caracteres
     que incluye historia + restricciones


mkP(dia) = ENGINE + [instruccion dia] + [formato 15 secciones] + [live?] + GC
           ↓
           Prompt final de ~3,200 caracteres


IMG_LOCS[i].items[j].p = [descripcion escena] + R
                          ↓
                          Prompt final de ~400-600 caracteres


Mito texto = [instruccion completa con MITO + LUGAR inyectados]
             ↓
             Prompt autocontenido de ~500 caracteres


Mito imagen = [meta-prompt con MITO + LUGAR inyectados]
              ↓
              Meta-prompt de ~450 caracteres que
              genera OTRO prompt para Gemini
```

---

## 6. VARIABLES DINAMICAS EN LOS PROMPTS

Algunos prompts inyectan datos del estado de la app al momento de enviar:

| Variable | Fuente | Donde se inyecta |
|----------|--------|-------------------|
| c.dia | CAL[i].dia ("Lun", "Mar"...) | mkP → "Genera contenido para [dia]" |
| c.pilar | CAL[i].pilar ("P1", "P2+P6"...) | mkP → "Pilar [pilar]" |
| c.cont | CAL[i].cont | mkP → descripcion contenido |
| c.obj | CAL[i].obj ("VIRALIDAD"...) | mkP → "objetivo [obj]" |
| MITOS[mito] | Estado mito (0-7) | Mitos → nombre del mito en el prompt |
| LUGARES[lugar] | Estado lugar (0-7) | Mitos → nombre del lugar en el prompt |
| hoyStr | Dia actual del navegador | Generar hoy → selecciona el dia automatico |

---

## 7. FLUJO DE UN PROMPT DESDE CLICK HASTA DESTINO

```
USUARIO HACE CLICK EN "Generar PIEZA completa de hoy"
           │
           ▼
SB (SendButton) recibe props.t = mkP(hoy)
           │
           ▼
mkP(hoy) construye el prompt:
  ENGINE + instruccion Lun P1 + formato PIEZA + GC+REALISMO
           │
           ▼
doSend(promptFinal) intenta:
  1. window.sendPrompt(prompt) → Claude recibe
  2. Si falla: doCopy(prompt) → clipboard
           │
           ▼
┌──────────┴──────────┐
│  SI sendPrompt()    │  NO sendPrompt()
│  funciona           │  (fallback clipboard)
│                     │
│  Claude recibe el   │  Usuario pega en
│  prompt en el chat  │  Claude manualmente
│  y genera la PIEZA  │  y genera la PIEZA
└──────────┬──────────┘
           │
           ▼
CLAUDE RESPONDE CON LA PIEZA COMPLETA:
  idea + hook + guion + post FB + desc TikTok +
  CTA + hashtags + musica + adaptacion +
  prompt imagen + prompt animacion + edicion +
  story + checklist + reutilizacion
           │
           ▼
USUARIO COPIA CADA SECCION Y LA USA:
  - Prompt imagen → lo pega en Gemini
  - Post FB → lo pega en Facebook
  - Desc TikTok → lo pega en TikTok
  - Guion → se lo manda a KANNGY por WhatsApp
```

---

## 8. RESUMEN: QUE TIPO DE PROMPT GENERA CADA SECCION

| Seccion | Destino | Tipo | Capas que usa |
|---------|---------|------|---------------|
| Generar hoy | Claude | Generacion completa | ENGINE + PIEZA + GC |
| Calendario | Claude | Generacion completa | ENGINE + PIEZA + GC |
| Imagen texto | Gemini | Generacion imagen | Descripcion + R |
| Imagen referencia | Gemini | Transformacion estilo | Transformacion sola |
| Animacion | Kling/etc | Instruccion video | Instruccion sola |
| Anim. upload | Kling/etc | Instruccion video | 9 reglas sola |
| Mito texto | Claude | Solo texto FB | Instruccion propia |
| Mito imagen | Claude | Meta-prompt | Instruccion propia |
| Cmd manual | Claude | Template editable | Instruccion + GC? |
| Cmd aleatorio | Claude | Busca + genera | ENGINE + GC? |

---

*KANNGY Content Engine v9 — Sistema de Prompts — Abril 2026*
