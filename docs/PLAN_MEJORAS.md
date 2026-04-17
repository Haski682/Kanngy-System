# KANNGY — Plan de Mejoras v8
## Fases 1-5: Diagnóstico, Propuestas, Prompts, UI y Código

---

## FASE 1: DIAGNÓSTICO POR SECCIÓN

### 1.1 "Generar hoy"
- El botón genera y copia, pero el prompt desaparece — no queda visible
- El usuario no puede revisar qué se envió ni entender qué contiene
- Falta transparencia del sistema

### 1.2 "Calendario"
- Los prompts permiten demasiada libertad al generador de imágenes
- No hay restricciones explícitas contra inventar arquitectura
- No se muestra el prompt generado para revisión
- El estado se guarda pero no hay contexto visual del prompt

### 1.3 "Imágenes IA"
- Los prompts usan lenguaje genérico ("colonial buildings", "vintage photo")
- Permiten reinterpretación libre de la iglesia, plaza y calles
- Incluyen carros sin justificación histórica clara
- No protegen fachadas, proporciones ni materiales reales
- Estética "fantasía vintage" en vez de realismo documental
- Falta instrucción explícita de NO inventar, NO embellecer, NO modernizar

### 1.4 "Animación"
- Solo tiene prompts predefinidos para copiar
- No permite subir una imagen y generar un prompt contextualizado
- Falta la funcionalidad de análisis de imagen cargada

### 1.5 "Mitos FB"
- Solo selección manual de mito y lugar
- No hay opción aleatoria
- Algunas combinaciones mito+lugar podrían no tener sentido narrativo

### 1.6 "Comandos"
- Los prompts son genéricos, no protegen el realismo
- Permiten que la IA embellezca, idealice o turistifique
- No hay instrucciones explícitas anti-invención
- Falta anclaje al Guamo real vs "pueblo colombiano genérico"

---

## FASE 2: PROPUESTAS CONCRETAS

### 2.1 "Generar hoy" — Agregar cuadro de prompt visible
- Debajo del botón principal, agregar panel expandible/visible que muestre:
  - El prompt completo que se envía
  - Una nota explicativa de qué secciones incluye (idea, hook, guión, copy, etc.)
  - Botón de copiar independiente
- El panel se muestra siempre, no solo al hacer clic

### 2.2 "Calendario" — Prompt mejorado + cuadro visible
- Reescribir mkP() con restricciones de realismo
- Agregar bloque anti-invención al prompt
- Mostrar el prompt debajo del botón de cada día expandido
- Agregar nota: "Este prompt conserva realismo histórico y precisión arquitectónica"

### 2.3 "Imágenes IA" — Reescritura total de 35 prompts
- Eliminar carros de todos los prompts
- Agregar instrucciones explícitas de fidelidad
- Anclar cada prompt a coordenadas reales del Guamo
- Incluir bloque de restricciones en cada prompt:
  - "DO NOT invent architecture. DO NOT alter real facades."
  - "DO NOT add modern elements. DO NOT make this look like a city."
  - "Preserve exact proportions of the real building."
  - "This is a small, humble, hot rural Colombian town, NOT a tourist destination."
- Reemplazar "colonial buildings" genérico por descripciones específicas del Guamo
- Agregar detalles del blog de viajero: "casas con techo ondulado de zinc oxidado elevado para ventilación", "pueblo completamente plano", "escuela con 48 columnas altas"

### 2.4 "Animación" — Nueva funcionalidad de imagen subida
- Agregar zona de upload de imagen (input type=file con accept="image/*")
- Preview de la imagen cargada
- Botón "Generar prompt de animación basado en esta imagen"
- El prompt generado se muestra en un cuadro copiable
- El prompt prioriza: micro-movimiento, cero morphing, preservación total de composición

### 2.5 "Mitos FB" — Botón aleatorio con validación
- Agregar botón "Aleatorio" que selecciona mito + lugar al azar
- Crear mapa de compatibilidad mito-lugar para evitar combinaciones absurdas
- Actualizar visualmente los selectores al hacer clic
- Mostrar prompt resultante en cuadro visible

### 2.6 "Comandos" — Endurecer prompts con realismo
- Agregar bloque anti-invención a cada prompt de comandos
- Incluir restricciones de época, materiales, transporte
- Priorizar bicicletas, caballos, mulas, carretas, peatones — NO carros
- Agregar "NO idealizar, NO turistificar, NO embellecer más allá de lo real"

---

## FASE 3: NUEVAS RESTRICCIONES DE REALISMO (bloque inyectable)

El siguiente bloque se agrega a TODOS los prompts que generen imágenes:

```
RESTRICCIONES DE REALISMO HISTORICO OBLIGATORIAS:
- NO inventes arquitectura. Respeta estructuras reales del Guamo.
- NO alteres fachadas, torres, puertas ni proporciones de edificios reales.
- NO agregues carros ni vehiculos motorizados. Transporte: bicicletas, caballos, mulas, carretas, peatones.
- NO hagas el pueblo mas urbano, mas grande ni mas turistico de lo que es.
- NO modernices elementos. Si la escena es de los 60s, todo debe ser de los 60s.
- El Guamo es un pueblo pequeno, humilde, plano, de tierra caliente (28C), completamente rural.
- Las casas tienen techos ondulados de zinc oxidado, ligeramente elevados para ventilacion.
- Las calles son angostas. No hay edificios altos. Todo es de maximo 2 pisos.
- La Basilica Santa Ana es el unico edificio grande — NO la hagas mas pequena ni mas grande de lo real.
- Estetica documental real, NO fantasia vintage cinematografica.
- Esto es un registro historico, no una pelicula. Humildad y autenticidad sobre espectacularidad.
```

---

## FASE 4: CAMBIOS DE INTERFAZ

### Generar hoy
```
[Botón "Generar TODO el contenido de hoy"]
[Panel visible con fondo gris]
  "Este prompt genera: idea, hook, guión, copy FB, desc TikTok, CTA,
   hashtags, prompt imagen IA, prompt animación, instrucciones edición,
   música, story adelanto, Live si aplica, checklist."
  [Prompt completo visible en caja monospace scroll]
  [Botón "Copiar prompt"]
```

### Calendario (día expandido)
```
[Estados: Pendiente | En proceso | Listo | Publicado]
[Botón "Generar TODO el contenido de [día]"]
[Nota: "Prompt con realismo histórico y precisión arquitectónica"]
[Caja monospace con prompt completo visible]
[Botón "Copiar prompt"]
```

### Animación (nueva funcionalidad)
```
[Herramientas existentes: Kling, Filmora, Pollo, MyHeritage]
[Separador]
[Título: "Generar prompt desde imagen"]
[Zona upload: "Arrastra o selecciona una imagen"]
[Preview de imagen]
[Botón "Generar prompt de animación"]
[Caja con prompt generado]
[Botón "Copiar prompt"]
```

### Mitos
```
[Select Mito] [Select Lugar]
[Botón "Aleatorio" — selecciona combo al azar]
[Botón "Generar post + imagen"]
[Caja con prompt visible]
```

---

## FASE 5: IMPLEMENTACIÓN

Ver archivo KANNGY_v8.jsx adjunto con todos los cambios implementados.

Cambios principales en código:
1. Nueva constante REALISMO con restricciones inyectables
2. mkP() reescrito con bloque de realismo
3. Tab "generar" con panel de prompt visible + explicación
4. Tab "calendario" con prompt visible por día
5. Todos los IMG_LOCS reescritos sin carros, con restricciones
6. Tab "animacion" con upload de imagen + generador de prompt
7. Tab "mitos" con botón aleatorio + mapa de compatibilidad
8. Tab "comandos" con prompts endurecidos
