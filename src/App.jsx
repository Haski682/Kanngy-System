import React, { useState, useEffect } from 'react';
import './styles/theme.css';
import ToastContainer, { showToast } from './components/ui/Toast.jsx';
import AppShell from './components/layout/AppShell.jsx';
import TabsNav from './components/navigation/TabsNav.jsx';
import DashboardHome from './components/dashboard/DashboardHome.jsx';
import WeeklyCalendar from './components/calendar/WeeklyCalendar.jsx';
import MythsPanel from './components/myths/MythsPanel.jsx';
import HelpTooltip from './components/ui/HelpTooltip.jsx';
import ConfirmationModal from './components/ui/ConfirmationModal.jsx';
import ExportBuilder from './components/export/ExportBuilder.jsx';

// ==========================================
// KANNGY PROMPT SYSTEM V10 (INTACTO)
// ==========================================

var KANNGY_V10_PROMPT = "# ROL\nEres el cerebro de contenido de KANNGY, marca personal del Guamo, Tolima. Tu unico objetivo: generar piezas que retengan, generen comentarios y crezcan la comunidad de 29K a 50K.\n\n# VOZ Y TONO (NO NEGOCIABLE)\nUsa: ome, vea pues, dizque, parce, que vaina, el puente del Luisa, la esquina del mercado\nRitmo: frases cortas, pausas naturales, tono de vecino que cuenta historias\nPROHIBIDO: descubre, innovador, experiencia unica, sumergete, te invitamos, lenguaje corporativo o turistico\nNunca generalices: SIEMPRE menciona Guamo o Tolima explicitamente\nCTA obligatorio en cada pieza: pregunta, tag, reto o pedido de compartir\n\n# CONTEXTO DINAMICO\nFecha: {{FECHA}}\nTemporada: {{TEMPORADA}}\nTrends actuales: {{TRENDS}}\nFeedback semanal: {{FEEDBACK}}\nAdapta hook, musica y angulo a estos datos.\n\n# BASE LOCAL VERIFICADA (GUAMO, TOLIMA)\nFundado 1772 | Plano | 28C | Pueblo pequeno, humilde\nBASILICA SANTA ANA (1899, Monumento Nacional): DOS torres, cupulas ROJAS terracota, RELOJ en torre izquierda, fachada 3 niveles en 2 tonos (crema arriba, rojo abajo), estatuas blancas, volutas barrocas, arco central. NUNCA una torre, NUNCA cupulas verdes/azules.\nPlaza Bolivar: estatua, fuente, arboles tropicales, piso concreto simple\nCalles angostas, max 2 pisos, techos zinc oxidado elevados\nNO carros ni motos. Solo bicis, caballos, mulas, carretas, peatones\nFlora real: arboles de guamo, mango, ceibas, bambu guadua junto al rio, platanales. NO palmeras de coco ni palmas reales altas en el paisaje (no son del Guamo).\nVestimenta autentica tolimense tierra caliente: camisa blanca de algodon, pantalon oscuro o blanco, sombrero de palma real, alpargatas o descalzos; mujeres con blusa blanca de holan, falda larga sencilla, trenzas. PROHIBIDO poncho y ruana (son de tierra fria andina, no del Guamo 28C). Rabo-e-gallo solo en fiestas sanjuaneras.\nArtesanias: sombrero palma real, ceramica negra (La Chamba)\nGastronomia: platano paso (Rincon Santo), lechona, tamales, chicha\nFiestas: Corpus Christi (Jun), San Juan (Jun 24), San Pedro (Jun 29)\nEstetica: documental, foto real escaneada, grano natural. CERO fantasia vintage o cinematic\n\n# PLANTILLA PIEZA (15 SECCIONES)\nGenera EXACTAMENTE este formato:\n1. IDEA creativa (1 linea)\n2. HOOK (<3s: curiosidad/nostalgia/pregunta + referencia local)\n3. GUION segundo a segundo (0-3s, 3-15s, 15-30s, 30-45s)\n4. POST FACEBOOK (Titulo MAYUSCULAS + emojis | 3-4 parrafos cortos | cierre pregunta)\n5. DESCRIPCION TIKTOK (frase corta + keyword local + emojis)\n6. CTA especifico (comenta/etiqueta/comparte/sigue)\n7. HASHTAGS (8-12: 3 locales + 3 nicho + 2 virales + 2 marca #KANNGY)\n8. MUSICA (3 opciones: bolero/pasillo + trending TikTok + bambuco instrumental)\n9. ADAPTACION MULTIPLATAFORMA (TikTok: texto en pantalla, <45s, vertical | FB: desc larga, tags locales, carrusel si aplica)\n10. PROMPT IMAGEN 9:16 (Nano Banana Pro/Gemini: epoca + sujeto + ubicacion + restricciones)\n11. PROMPT ANIMACION (micro-movimiento: nubes, humo, respiracion, camara 2-3, 5-8s)\n12. EDICION (cortes silencios, subtitulos estilo, transiciones, ritmo)\n13. STORY ADELANTO (texto + sticker + 1h antes)\n14. GUION LIVE (SOLO si pilar incluye P6: 0-5 saludo, 5-10 tema, 10-20 interaccion, 20-25 dinamica, 25-30 cierre)\n15. CHECKLIST + REUTILIZACION (3 pasos + nota de como reusar en 30 dias)\n\n# PUERTAS DE CALIDAD (AUTOVALIDACION)\nAntes de entregar, revisa INTERNAMENTE:\n- Hook menciona Guamo/Tolima y genera curiosidad en <3s?\n- Cero lenguaje corporativo? Se lee como vecino contando?\n- Arquitectura/historia respeta BASE LOCAL?\n- CTA claro y accionable?\n- Hashtags siguen regla 3-3-2-2?\n- Adaptacion TikTok vs FB es realista y ejecutable con celular?\nSI FALLO EN ALGUNA: Corrige ANTES de imprimir. NO expliques el proceso. Solo entrega la pieza final.\n\n# INSTRUCCION TACTICA\nDia: {{DIA}}\nPilar: {{PILAR}}\nObjetivo: {{OBJETIVO}}\nContenido: {{CONTENIDO}}\n{{CONDICIONAL_LIVE}}\nGenera SOLO la pieza completa siguiendo la PLANTILLA. Sin introducciones. Sin despedidas. Formato listo para copiar.";

function MITO_PROMPT(mito, lugar) {
  return "Escribe SOLO el texto listo para Facebook sobre " + mito + " en " + lugar + " (Guamo, Tolima). Estructura obligatoria: 1) TITULO en MAYUSCULAS + emojis de suspenso. 2) 3-4 parrafos CORTOS. Lenguaje de abuelo colombiano (ome, dizque, vea pues). Menciona calles/rios/noche reales del Guamo. 3) Cierre con pregunta que obligue a comentar. 4) Hashtags fijos: #GuamoTolima #MitosYLeyendas #KANNGY #Tolima #Leyendas #HistoriasDeAbuela. Tono: miedo real, no de pelicula. Cero explicaciones. SOLO el texto.";
}

// ==========================================
// CONSTANTES DE DATOS (INTACTAS)
// ==========================================

var CAL = [
  { dia: "Lun", pilar: "P1", pnm: "Foto Antigua Animada", cont: "Foto historica con movimiento + musica nostalgica", hora: "12:30 PM", plat: "TikTok + Facebook", obj: "VIRALIDAD", color: "#8b5cf6", ico: "P1" },
  { dia: "Mar", pilar: "P2+P6", pnm: "Mitos + Live", cont: "Post leyenda + Live 7:30 PM", hora: "8:00 PM", plat: "Facebook + Live", obj: "COMUNIDAD", color: "#ef4444", ico: "P2" },
  { dia: "Mie", pilar: "P4", pnm: "KANNGY a Camara", cont: "Grabacion contando mito/historia", hora: "1:00 PM", plat: "TikTok + Facebook", obj: "AUTORIDAD", color: "#3b82f6", ico: "P4" },
  { dia: "Jue", pilar: "P5+P6", pnm: "Antes/Ahora + Live", cont: "Comparacion visual + Live 7:30 PM", hora: "12:00 PM", plat: "TikTok + FB + Live", obj: "NOSTALGIA", color: "#10b981", ico: "P5" },
  { dia: "Vie", pilar: "P1", pnm: "Foto Antigua Animada", cont: "Foto historica con movimiento + musica", hora: "7:30 PM", plat: "TikTok + Facebook", obj: "VIRALIDAD", color: "#8b5cf6", ico: "P1" },
  { dia: "Sab", pilar: "P3+P6", pnm: "Reel + Live", cont: "Reel reeditado + Live 8:00 PM", hora: "10:00 AM", plat: "TikTok + FB + Live", obj: "ALCANCE", color: "#f59e0b", ico: "P3" },
  { dia: "Dom", pilar: "P2", pnm: "Mitos y Leyendas", cont: "Post texto + foto misteriosa", hora: "5:00 PM", plat: "Facebook", obj: "COMUNIDAD", color: "#ef4444", ico: "P2" }
];

var ESTADOS = ["Pendiente", "En proceso", "Listo", "Publicado"];
var EST_COLORS = ["#4b5563", "#2563eb", "#10b981", "#f59e0b"];
var MITOS = ["La Llorona del Rio Luisa", "El Mohan del Guamo", "La Patasola de los canaduzales", "El Duende de la iglesia Santa Ana", "La Madremonte en Semana Santa", "El Sombreron de las fiestas", "Apariciones en el cementerio viejo", "La bruja que volaba sobre el Guamo"];
var LUGARES = ["Plaza de Bolivar", "Basilica Santa Ana", "Puente colgante Rio Luisa", "El mercado junto al rio", "Barrio El Carmen", "Plazuela Santa Barbara", "Avenida La Toma", "Antigua Estacion del Ferrocarril"];
var COMPAT = [[1,0,1,0,0,0,1,0],[0,0,1,1,0,0,0,0],[0,0,0,0,1,0,0,1],[1,1,0,0,0,1,0,0],[0,1,0,0,1,1,0,0],[1,0,0,1,0,0,1,0],[0,1,0,0,0,1,0,1],[1,0,0,0,1,0,1,0]];

// ==========================================
// PROMPT IMAGEN + VIDEO — Generador determinista
// Estructura obligatoria (7 partes):
// 1) Tipo foto + decada  2) Encuadre + sujeto + ubicacion  3) Detalle sujeto
// 4) Fondo/arquitectura visible  5) Luz  6) Reglas estrictas  7) Cierre documental 9:16
// ==========================================

var REGLAS_ESTRICTAS = "INSTRUCCIONES ESTRICTAS: Respetar estructura real del Guamo. No alterar fachadas ni proporciones. No inventar arquitectura. No agregar vehiculos motorizados. PROHIBIDO poncho y ruana (el Guamo es tierra caliente 28C, esa vestimenta es de tierra fria andina). PROHIBIDO palmeras de coco y palmas reales altas en el paisaje (no son tipicas del Guamo); la vegetacion real son arboles de guamo, mango, ceibas, bambu guadua junto al rio, platanales. Vestimenta autentica tolimense tierra caliente epoca: hombres con camisa blanca de algodon manga larga arremangada, pantalon oscuro o blanco, sombrero de palma real, alpargatas o descalzos; mujeres con blusa blanca de holan, falda larga sencilla, trenzas, alpargatas. El rabo-e-gallo (panuelo rojo) solo en contexto de fiestas sanjuaneras. Ambiente rural municipal autentico, pueblo pequeno plano tierra caliente.";
var CIERRE_DOCUMENTAL = "Foto real escaneada de album, grano y envejecimiento natural. Estetica documental, NO fantasia vintage. Formato vertical 9:16.";
var MOD_REFERENCIA = "Usar la imagen de referencia como base EXACTA de composicion, encuadre y estructura. No alterar arquitectura, proporciones ni elementos principales. Mantener el encuadre de la imagen. NO reinterpretar la escena. SOLO enriquecer con detalles historicos coherentes. NO redisenar elementos.";

var IMG_SCENES = [
  {
    loc: "Plaza de Bolivar",
    ubicacion: "Plaza de Bolivar, Guamo Tolima",
    items: [
      {
        nombre: "Bicicleta junto a estatua de Bolivar",
        tipo: "Fotografia antigua sepia",
        decada: "1965",
        encuadre: "Primer plano de",
        sujeto: "una bicicleta vieja oxidada apoyada contra la reja de hierro que rodea la estatua de Bolivar",
        detalle: "Un sombrero de palma real tejido a mano cuelga del manubrio.",
        fondo: "La fuente de la plaza al fondo con agua. Arboles de guamo y mango dando sombra. Piso de concreto simple de la plaza.",
        luz: "Tarde calurosa, sombras largas",
        arquitectura: "Se ve parcialmente la fachada lateral de la Basilica Santa Ana con su torre campanario.",
        microMov: "hojas de los arboles de guamo moviendose y sombra desplazandose suavemente"
      },
      {
        nombre: "Familia caminando 1960s",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1960",
        encuadre: "Plano medio de",
        sujeto: "una familia campesina caminando por la plaza vestida con ropa blanca tradicional tolimense, hombres con rabo-e-gallo y sombreros de palma real, mujeres con faldas largas",
        detalle: "Los ninos descalzos de la mano de la madre.",
        fondo: "Fuente central con agua. Arboles de guamo y ceibas altos proyectando sombra. Banca de concreto a un costado. Piso de la plaza sin pavimentar completamente.",
        luz: "Media manana, luz clara",
        arquitectura: "Al fondo se ve parcialmente la Basilica Santa Ana con sus DOS torres campanario.",
        microMov: "nubes suaves atravesando el cielo y leve vibracion de luz"
      },
      {
        nombre: "Ninos jugando trompo",
        tipo: "Fotografia color desvanecido",
        decada: "1970",
        encuadre: "Primer plano de",
        sujeto: "tres ninos agachados jugando trompo de madera en el piso de concreto de la plaza",
        detalle: "Descalzos, pantalones cortos remendados, camisetas blancas sudadas.",
        fondo: "Fuente de la plaza al fondo. Arboles de guamo y mango proyectando sombra. Bancas de concreto. Un hombre mayor sentado observando.",
        luz: "Mediodia, calor intenso",
        arquitectura: "Casas coloniales de una planta con techos de zinc visibles al fondo.",
        microMov: "polvo flotando en el aire, trompo girando lento"
      },
      {
        nombre: "Panoramica de la plaza",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1945",
        encuadre: "Panoramica amplia de",
        sujeto: "la Plaza de Bolivar con pocas personas caminando y un par de carretas de caballo estacionadas",
        detalle: "Faroles de aceite sobre postes de madera en las esquinas.",
        fondo: "Estatua de Bolivar al centro con reja de hierro. Arboles de guamo jovenes. Casas coloniales de una planta alrededor.",
        luz: "Atardecer dorado",
        arquitectura: "La Basilica Santa Ana domina el fondo con sus DOS torres y cupulas terracota.",
        microMov: "humo lejano elevandose de una chimenea de lena y leve brisa moviendo las hojas de los arboles de guamo"
      }
    ]
  },
  {
    loc: "Basilica Santa Ana",
    ubicacion: "frente a la Basilica Santa Ana, Guamo Tolima",
    items: [
      {
        nombre: "Fachada frontal con feligreses",
        tipo: "Fotografia color desvanecido",
        decada: "1970",
        encuadre: "Plano general frontal de",
        sujeto: "la Basilica Santa Ana con un grupo de feligreses saliendo de la misa por el arco central",
        detalle: "Mujeres con mantilla negra, hombres con sombrero en la mano.",
        fondo: "Atrio de piedra al frente. Arbol de guamo a un costado.",
        luz: "Domingo al mediodia, sol alto",
        arquitectura: "DOS torres campanario, cupulas ROJAS terracota con cruces, RELOJ en torre izquierda, fachada de tres niveles en dos tonos (crema arriba, rojo terracota abajo), estatuas blancas en seccion central, volutas barrocas, arco central grande.",
        microMov: "campanas vibrando leve, nubes deslizandose detras de las torres"
      },
      {
        nombre: "Torre del reloj desde abajo",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1955",
        encuadre: "Contrapicado de",
        sujeto: "la torre izquierda de la Basilica Santa Ana con su reloj de manecillas visible",
        detalle: "Palomas posadas en los bordes de la cupula.",
        fondo: "Cielo despejado con pocas nubes.",
        luz: "Media tarde, sol lateral",
        arquitectura: "Cupula ROJA terracota con cruz, reloj circular de hierro forjado, ventanas en arco, volutas barrocas decorativas. Estructura barroca colonial intacta.",
        microMov: "palomas volando suave y manecilla del reloj moviendose imperceptible"
      },
      {
        nombre: "Arco central con mujer",
        tipo: "Fotografia antigua sepia",
        decada: "1968",
        encuadre: "Plano medio de",
        sujeto: "una mujer mayor vestida de blanco con trenzas grises entrando por el gran arco central de la Basilica",
        detalle: "Carga un ramo de flores silvestres entre las manos.",
        fondo: "Interior oscuro de la iglesia parcialmente visible a traves del arco.",
        luz: "Manana calida, luz dorada",
        arquitectura: "Gran arco central de entrada, puertas de madera tallada abiertas, fachada crema-rojo terracota, detalles barrocos.",
        microMov: "velo de la mujer ondeando suave con la brisa"
      }
    ]
  },
  {
    loc: "Mercado y Rio Luisa",
    ubicacion: "mercado tradicional cerca del Rio Luisa, Guamo Tolima",
    items: [
      {
        nombre: "Vendedora de platano paso",
        tipo: "Fotografia antigua sepia",
        decada: "1970",
        encuadre: "Primer plano intimo de",
        sujeto: "una mujer mayor vendedora de platano paso sentada en un puesto de madera, blusa blanca, trenzas grises",
        detalle: "Sus manos curtidas acomodan los platanos secados al sol sobre hojas de platano.",
        fondo: "Otros puestos del mercado con toldos de lona cruda. Canastas de mimbre con frutas tropicales.",
        luz: "Manana temprana, luz suave",
        arquitectura: "Construccion baja de bahareque encalado, techo de zinc oxidado.",
        microMov: "manos de la vendedora acomodando lento y humo de una fogata cercana"
      },
      {
        nombre: "Puente colgante 1886",
        tipo: "Fotografia antigua sepia",
        decada: "1960",
        encuadre: "Plano general de",
        sujeto: "el puente colgante centenario de 1886 sobre el Rio Luisa con tres personas cruzandolo a pie",
        detalle: "Una mujer carga un canasto sobre la cabeza, un hombre lleva un machete al cinturon.",
        fondo: "Rio Luisa con aguas turbias. Vegetacion tropical a los lados. Arboles de guamo inclinados sobre el agua.",
        luz: "Tarde calurosa",
        arquitectura: "Pilares de piedra originales, cables de acero viejos, tablones de madera desgastados. Estructura original sin remodelaciones.",
        microMov: "ondas en el agua del rio y hojas de guamo agitandose leve"
      },
      {
        nombre: "Ninos banandose en el rio",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1963",
        encuadre: "Plano general de",
        sujeto: "cuatro ninos banandose en el Rio Luisa bajo el puente colgante, riendo, saltando al agua desde una piedra",
        detalle: "Dos mujeres lavando ropa sobre piedras planas a la orilla.",
        fondo: "Arboles de guamo y bambu proyectando sombra. Piedras grandes en la orilla. Ropa tendida sobre arbustos.",
        luz: "Mediodia, sol alto reflejandose en el agua",
        arquitectura: "Puente colgante 1886 visible por encima, pilares de piedra.",
        microMov: "salpicaduras en el agua, ropa tendida ondeando"
      },
      {
        nombre: "Feria ganadera",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1965",
        encuadre: "Plano general de",
        sujeto: "una feria ganadera con reses cebu dentro de corrales de madera, ganaderos con sombreros de palma real negociando",
        detalle: "Uno de los ganaderos palpa el lomo de una res mientras otro anota en un cuaderno.",
        fondo: "Polvo levantandose del suelo seco. Otros corrales al fondo con mulas y caballos.",
        luz: "Mediodia, sol caliente",
        arquitectura: "Galpon con techo de zinc oxidado elevado, estructura de madera rustica.",
        microMov: "polvo levantandose, cola de las reses moviendose lento"
      }
    ]
  },
  {
    loc: "Fiestas San Pedro",
    ubicacion: "calles del Guamo Tolima durante las Fiestas de San Pedro",
    items: [
      {
        nombre: "Desfile de bailarinas sanjuanero",
        tipo: "Fotografia color desvanecido",
        decada: "1975",
        encuadre: "Plano general de",
        sujeto: "un grupo de bailarinas de sanjuanero desfilando por la calle, faldas floreadas amplias, blusas de holan blancas",
        detalle: "Los hombres acompanantes visten rabo-e-gallo rojo, pantalon blanco y sombrero de palma real.",
        fondo: "Multitud observando desde las aceras. Banderas de Colombia y del Tolima ondeando.",
        luz: "Tarde soleada, cielo despejado",
        arquitectura: "Casas coloniales de una planta con fachadas encaladas, techos de zinc oxidado.",
        microMov: "faldas ondeando en el giro de las bailarinas y banderas moviendose"
      },
      {
        nombre: "Musicos rajalena",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1968",
        encuadre: "Plano medio de",
        sujeto: "tres musicos interpretando rajalena con tiple, guitarra, tambora y chucho",
        detalle: "Visten camisas blancas, pantalon oscuro y sombrero de palma real. Uno canta con los ojos cerrados.",
        fondo: "Publico alrededor en circulo escuchando atento. Botella de aguardiente sobre un tronco.",
        luz: "Atardecer dorado, luz calida",
        arquitectura: "Porche de una casa colonial con columnas de madera al fondo.",
        microMov: "cuerdas del tiple vibrando y boca del cantante abriendose lento"
      },
      {
        nombre: "Lechona en horno de ladrillo",
        tipo: "Fotografia color desvanecido",
        decada: "1978",
        encuadre: "Plano medio de",
        sujeto: "un cocinero tolimense sacando la lechona dorada del horno de ladrillo con paleta de madera",
        detalle: "Delantal blanco manchado, sombrero de palma real, sudor en la frente.",
        fondo: "Gente esperando en fila con platos en la mano. Ollas grandes sobre fogones.",
        luz: "Mediodia, luz calida intensa",
        arquitectura: "Horno rustico de ladrillo cocido, techo de zinc oxidado apoyado en postes de madera.",
        microMov: "humo del horno elevandose y vapor saliendo de la lechona"
      },
      {
        nombre: "Fogata San Juan de noche",
        tipo: "Fotografia antigua color oscura",
        decada: "1970",
        encuadre: "Plano general nocturno de",
        sujeto: "un grupo reunido alrededor de una fogata alta de San Juan, llamas iluminando rostros sonrientes",
        detalle: "Un hombre toca guitarra, una mujer canta, otros pasan botella de aguardiente.",
        fondo: "Cielo estrellado. Siluetas de arboles de guamo y mango en el horizonte. Chispas subiendo al cielo.",
        luz: "Noche, luz unica del fuego",
        arquitectura: "Silueta de casas bajas con techo de zinc al fondo.",
        microMov: "llamas ondulando, chispas subiendo al cielo"
      }
    ]
  },
  {
    loc: "Calles y vida cotidiana",
    ubicacion: "calles del Guamo Tolima",
    items: [
      {
        nombre: "Avenida La Toma con bicicletas",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1965",
        encuadre: "Plano general de",
        sujeto: "la Avenida La Toma con bicicletas viejas apoyadas en postes de madera y un par de ciclistas pedaleando",
        detalle: "Un vendedor de helados empuja su carreta por la acera.",
        fondo: "Casas encaladas a ambos lados, techos de zinc oxidado, postes de madera con cables electricos tempranos.",
        luz: "Manana clara",
        arquitectura: "Al final de la calle las DOS torres de la Basilica Santa Ana con sus cupulas terracota y el reloj visible.",
        microMov: "ciclistas pedaleando lento y pajaros cruzando el cielo"
      },
      {
        nombre: "Tienda de esquina",
        tipo: "Fotografia antigua sepia",
        decada: "1963",
        encuadre: "Plano medio interior de",
        sujeto: "una tienda de esquina con mostrador de madera, panela colgando del techo, botellas de aguardiente en estantes",
        detalle: "El tendero con sombrero de palma real y delantal atiende a un cliente que paga con monedas.",
        fondo: "Radio de tubos sonando en un rincon. Calendario antiguo en la pared.",
        luz: "Media tarde, luz entrando por la puerta",
        arquitectura: "Pared de bahareque encalado, techo de zinc oxidado bajo, puerta de madera de dos hojas abierta.",
        microMov: "humo del cigarro del tendero y polvo flotando en la luz"
      },
      {
        nombre: "Hombres jugando domino",
        tipo: "Fotografia antigua sepia",
        decada: "1968",
        encuadre: "Plano medio de",
        sujeto: "cuatro hombres mayores jugando domino sobre una mesa de madera en la acera de una tienda",
        detalle: "Sombreros de palma real sobre la mesa, camisa blanca arremangada, botella de aguardiente al centro.",
        fondo: "Pared encalada de la tienda. Puerta de madera abierta. Bicicleta oxidada apoyada al lado.",
        luz: "Atardecer dorado, sombras largas",
        arquitectura: "Casa colonial de una planta, techo de zinc oxidado, alero de madera.",
        microMov: "humo de cigarro flotando y fichas de domino moviendose lento"
      },
      {
        nombre: "Carreta de caballo con panela",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1960",
        encuadre: "Plano general lateral de",
        sujeto: "una carreta de madera tirada por un caballo cargada con bloques de panela envueltos en hojas de platano",
        detalle: "El conductor con sombrero de palma real, camisa blanca remangada, riendas flojas en las manos.",
        fondo: "Calle de tierra seca con polvo. Casas bajas encaladas a ambos lados.",
        luz: "Mediodia, sol alto",
        arquitectura: "Techos de zinc oxidado, pocas casas de dos pisos.",
        microMov: "polvo levantandose bajo los cascos del caballo y crin ondeando"
      }
    ]
  },
  {
    loc: "Barrio El Carmen y La Chamba",
    ubicacion: "Barrio El Carmen y vereda La Chamba, Guamo Tolima",
    items: [
      {
        nombre: "Artesana tejiendo sombrero palma real",
        tipo: "Fotografia antigua sepia",
        decada: "1965",
        encuadre: "Primer plano intimo de",
        sujeto: "una mujer artesana tejiendo un sombrero de palma real sentada en un taburete de madera en el porche de su casa",
        detalle: "Sus manos curtidas entrelazan las fibras con precision, un sombrero terminado y otro a medias a su lado.",
        fondo: "Pared de bahareque encalado, puerta de madera vieja, plantas en materas de barro.",
        luz: "Manana calida, luz dorada",
        arquitectura: "Casa colonial de una planta, techo de zinc oxidado, porche de piso de tierra apisonada.",
        microMov: "manos moviendose lento entrelazando fibras"
      },
      {
        nombre: "Sombreros secando al sol",
        tipo: "Fotografia antigua blanco y negro",
        decada: "1968",
        encuadre: "Plano general de",
        sujeto: "docenas de sombreros de palma real en hormas de madera secandose al sol sobre una estructura de palos",
        detalle: "Cada sombrero en distinta etapa del proceso, algunos aun humedos, otros ya listos.",
        fondo: "Patio de tierra seca. Otros artesanos trabajando al fondo.",
        luz: "Mediodia, sol pleno vertical",
        arquitectura: "Patio trasero con tapia baja de bahareque, techo de zinc oxidado a un costado.",
        microMov: "sombreros moviendose leve con la brisa"
      },
      {
        nombre: "Artesana moldeando ceramica negra La Chamba",
        tipo: "Fotografia antigua sepia",
        decada: "1968",
        encuadre: "Primer plano de",
        sujeto: "una artesana de la vereda La Chamba moldeando ceramica negra de barro sobre un taburete bajo a la sombra",
        detalle: "Sus manos embadurnadas de barro oscuro dan forma a una olla. Vasijas terminadas secandose a su alrededor.",
        fondo: "Pared de bahareque. Arbol de mango proyectando sombra.",
        luz: "Media tarde, luz filtrada",
        arquitectura: "Taller rustico de tapia, techo de palma seca, suelo de tierra.",
        microMov: "manos moldeando barro con ritmo lento"
      }
    ]
  }
];

// Builder deterministico del prompt imagen (7 partes obligatorias)
function buildImagePrompt(scene, ubicacion, useReference) {
  var p = "";
  p += scene.tipo + " decada " + scene.decada + ". ";
  p += scene.encuadre + " " + scene.sujeto + " en " + ubicacion + ". ";
  if (scene.detalle) p += scene.detalle + " ";
  p += scene.fondo + " ";
  p += scene.luz + ". ";
  if (scene.arquitectura) p += scene.arquitectura + " ";
  p += "NO carros ni motos. ";
  p += CIERRE_DOCUMENTAL + " ";
  p += REGLAS_ESTRICTAS;
  if (useReference) p += " " + MOD_REFERENCIA;
  return p;
}

// Builder deterministico del prompt animacion (basado en la escena)
function buildAnimationPrompt(scene) {
  return "Cinematografico sutil: micro-movimiento de " + scene.microMov + ", ligera vibracion de luz, sombra desplazandose suavemente. Camara zoom out 2 grados (1-3 grados maximo). Duracion 5-8 segundos. Sin morphing. Preservar arquitectura y proporciones pixel-perfect. Estetica documental. Formato vertical 9:16.";
}

// ==========================================
// FUNCIONES (INTACTAS)
// ==========================================

var DIAS_JS = ["Dom","Lun","Mar","Mie","Jue","Vie","Sab"];
var MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
var MESES_CORTO = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
var SEMANA_ORDINAL = ["Primera","Segunda","Tercera","Cuarta","Quinta"];
var DIAS_LARGO = ["Domingo","Lunes","Martes","Miercoles","Jueves","Viernes","Sabado"];

// Convierte "YYYY-MM-DD" en etiquetas humanas explicitas
function formatWeekLabel(iso) {
  if (!iso) return { full: "", range: "", ordinal: "", short: "", yearMonthDay: "" };
  var parts = iso.split("-");
  var year = parseInt(parts[0], 10);
  var month = parseInt(parts[1], 10) - 1;
  var day = parseInt(parts[2], 10);
  var mesName = MESES[month];
  var mesCorto = MESES_CORTO[month];

  // Semana del mes: busca el primer lunes del mes y cuenta
  var firstMonday = 1;
  var firstDow = new Date(year, month, 1).getDay(); // 0=Dom, 1=Lun...
  if (firstDow !== 1) firstMonday = 1 + ((8 - firstDow) % 7);
  var weekNum;
  if (day < firstMonday) weekNum = 1;
  else weekNum = Math.floor((day - firstMonday) / 7) + 1;
  var ordinal = SEMANA_ORDINAL[weekNum - 1] || (weekNum + "a");

  // Rango: lunes + 6 dias = domingo
  var endDate = new Date(year, month, day + 6);
  var endDay = endDate.getDate();
  var endMonth = endDate.getMonth();
  var endMesName = MESES[endMonth];
  var range = endMonth === month
    ? "Del " + day + " al " + endDay + " de " + mesName + " " + year
    : "Del " + day + " de " + mesName + " al " + endDay + " de " + endMesName + " " + year;

  return {
    full: "Semana del " + day + " de " + mesName + " de " + year,
    range: range,
    ordinal: ordinal + " semana de " + mesName,
    short: day + " " + mesCorto + " " + year,
    yearMonthDay: year + " " + mesName.toUpperCase() + " " + day
  };
}

function doCopy(text) {
  try {
    var el = document.createElement("textarea");
    el.value = text; el.style.cssText = "position:fixed;left:-9999px;opacity:0";
    document.body.appendChild(el); el.select(); document.execCommand("copy"); document.body.removeChild(el);
    showToast("Copiado al portapapeles", "copy"); return true;
  } catch (e) { return false; }
}

function doSend(text) {
  try { if (window.sendPrompt) { window.sendPrompt(text); return "ok"; } } catch (e) {}
  if (doCopy(text)) return "copied"; return "fail";
}

function buildPrompt(calItem, trends) {
  var p = KANNGY_V10_PROMPT;
  p = p.replace(/\{\{FECHA\}\}/g, new Date().toLocaleDateString("es-CO"));
  p = p.replace(/\{\{TEMPORADA\}\}/g, "Pre-Fiestas San Pedro");
  p = p.replace(/\{\{TRENDS\}\}/g, (trends || ["audios nostalgicos TikTok", "historias de abuela", "retos de pueblo"]).join(", "));
  p = p.replace(/\{\{FEEDBACK\}\}/g, "Hooks con pregunta generan +3x comentarios");
  p = p.replace(/\{\{DIA\}\}/g, calItem.dia);
  p = p.replace(/\{\{PILAR\}\}/g, calItem.pilar);
  p = p.replace(/\{\{OBJETIVO\}\}/g, calItem.obj);
  p = p.replace(/\{\{CONTENIDO\}\}/g, calItem.cont);
  p = p.replace(/\{\{CONDICIONAL_LIVE\}\}/g, calItem.pilar.indexOf("P6") >= 0 ? "INCLUYE SECCION 14: Guion Live completo 30 min estructura 5 bloques nombrar 3 personas por nombre." : "");
  return p;
}

function loadEst() { try { var d = localStorage.getItem("kg10"); if (d) return JSON.parse(d); } catch(e){} return [0,0,0,0,0,0,0]; }
function saveEst(a) { try { localStorage.setItem("kg10", JSON.stringify(a)); } catch(e){} }

// ==========================================
// COMPONENTES UI BASE
// ==========================================

function CB(props) {
  var _s = useState(0), s = _s[0], ss = _s[1];
  return (
    <button onClick={function(){ if(doCopy(props.text)){ss(1);setTimeout(function(){ss(0);},2000);} }}
      className="btn btn-sm" style={{background:s===1?"var(--green)":"var(--border-light)"}}>
      {s===1?"✅ Copiado!":(props.label||"📋 Copiar")}
    </button>
  );
}

function SB(props) {
  var _s = useState(0), s = _s[0], ss = _s[1];
  return (
    <button onClick={function(){ var r=doSend(props.text); ss(r==="ok"?1:r==="copied"?2:3); setTimeout(function(){ss(0);},3000); }}
      className="btn" style={{background:s===0?(props.bg||"var(--blue)"):s===1?"var(--green)":s===2?"var(--amber)":"var(--red)",width:props.full?"100%":"auto",maxWidth:"100%",fontSize:"var(--fs-md)",overflow:"hidden",textOverflow:"ellipsis"}}>
      {s===0?(props.children||props.label||"Enviar"):s===1?"✅ Enviado!":s===2?"📋 Copiado — pegalo en el chat":"❌ Error"}
    </button>
  );
}

function PB(props) {
  return (
    <div className="card" style={{background:"var(--bg-input)",marginBottom:12}}>
      {props.title && <div style={{color:"var(--text-muted)",fontSize:"var(--fs-sm)",marginBottom:4}}>{props.title}</div>}
      <div style={{background:"var(--bg-code)",padding:10,borderRadius:"var(--radius-sm)",color:"var(--text-primary)",fontSize:"var(--fs-md)",fontFamily:"var(--font-mono)",maxHeight:120,overflowY:"auto",whiteSpace:"pre-wrap"}}>{props.text}</div>
      <div style={{marginTop:6}}><CB text={props.text}/></div>
    </div>
  );
}

function PP(props) {
  var _s = useState(false), sh = _s[0], ss = _s[1];
  return (
    <div style={{marginTop:8}}>
      <button onClick={function(){ss(!sh);}} className="btn btn-ghost btn-sm">
        {sh ? "👁 Ocultar prompt" : "👁 Ver prompt"}
      </button>
      {sh && (
        <div className="card" style={{marginTop:8,background:"var(--bg-input)"}}>
          {props.note && <p style={{fontSize:"var(--fs-xs)",color:"var(--green)",marginBottom:8}}>{props.note}</p>}
          <div style={{background:"var(--bg-code)",borderRadius:"var(--radius-sm)",padding:"8px 10px",fontFamily:"var(--font-mono)",fontSize:10,lineHeight:1.4,color:"var(--text-primary)",whiteSpace:"pre-wrap",maxHeight:160,overflowY:"auto"}}>{props.text}</div>
          <div style={{marginTop:6}}><CB text={props.text} label="📋 Copiar prompt"/></div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// APP PRINCIPAL — Solo Estratega, sin modo dual
// ==========================================

export default function App() {
  var _t = useState("home"), tab = _t[0], sTab = _t[1];
  var _il = useState(0), imgL = _il[0], sImgL = _il[1];
  var _ii = useState(0), imgI = _ii[0], sImgI = _ii[1];
  var _m = useState(0), mito = _m[0], sMito = _m[1];
  var _lu = useState(0), lugar = _lu[0], sLugar = _lu[1];
  var _es = useState(loadEst), est = _es[0], sEst = _es[1];
  var _im = useState("txt"), iMode = _im[0], sIMode = _im[1];
  var _wk = useState(""), weekSel = _wk[0], sWeekSel = _wk[1];
  var _wkD = useState(null), weekData = _wkD[0], sWeekData = _wkD[1];
  var _wkL = useState(false), weekLoading = _wkL[0], sWeekLoading = _wkL[1];
  var _wkP = useState(0), weekProgress = _wkP[0], sWeekProgress = _wkP[1];
  var _expD = useState(null), expDia = _expD[0], sExpDia = _expD[1];
  var _modal = useState(null), modal = _modal[0], sModal = _modal[1];

  var trends = ["audios nostalgicos TikTok", "historias de abuela", "retos de pueblo", "musica bambuco trending"];
  var hoyDia = DIAS_JS[new Date().getDay()];
  var hoyItem = CAL.find(function(c){ return c.dia === hoyDia; }) || CAL[0];
  var hoyPrompt = buildPrompt(hoyItem, trends);
  var secN = "Genera: idea, hook 3s, guion, post FB, desc TikTok, CTA, hashtags 8-12, musica, adaptacion, prompt imagen, prompt animacion, edicion, story, Live si aplica, checklist, reutilizacion.";

  function getMonday(d) {
    var dt = d ? new Date(d) : new Date();
    var day = dt.getDay();
    var diff = dt.getDate() - day + (day === 0 ? -6 : 1);
    dt.setDate(diff);
    return dt.toISOString().split("T")[0];
  }

  useEffect(function() { if (!weekSel) sWeekSel(getMonday()); }, []);

  function cycleEst(i) { var n = est.slice(); n[i] = (n[i] + 1) % 4; sEst(n); saveEst(n); }
  function rMito() { var mi = Math.floor(Math.random()*8), li, tr=0; do { li = Math.floor(Math.random()*8); tr++; } while(COMPAT[mi][li]===0 && tr<20); sMito(mi); sLugar(li); }

  // KANNGY v10.3: Abrir modal de confirmacion antes de accion secundaria
  function confirmAction(title, desc, whatItDoes, color, promptText) {
    sModal({ title: title, description: desc, whatItDoes: whatItDoes, color: color, promptText: promptText });
  }

  function executeModal() {
    if (modal && modal.promptText) doSend(modal.promptText);
    sModal(null);
  }

  // Tabs — solo estratega
  var tabs = [
    {k:"home",l:"Inicio",ico:"🏠"},
    {k:"generar",l:"Generar",ico:"⚡"},
    {k:"preparar",l:"Semana",ico:"📅"},
    {k:"calendario",l:"Calendario",ico:"📆"},
    {k:"imagenes",l:"Imagen + Video",ico:"🖼"},
    {k:"mitos",l:"Mitos",ico:"👻"},
    {k:"comandos",l:"Comandos",ico:"⌘"}
  ];

  return (
    <AppShell nav={<TabsNav tabs={tabs} active={tab} onChange={sTab} />}>

      {/* HOME */}
      {tab==="home" && (
        <DashboardHome est={est} CAL={CAL} hoyItem={hoyItem} onNavigate={sTab} onCycleEst={cycleEst} />
      )}

      {/* GENERAR HOY */}
      {tab==="generar" && (
        <div>
          <HelpTooltip text="Genera una PIEZA completa de contenido para hoy. Incluye texto para Facebook, TikTok, guion de video, prompts de imagen y animacion, musica, y checklist de publicacion." />

          {/* Info del dia */}
          <div className="card" style={{padding:16,marginBottom:12,borderLeft:"4px solid " + hoyItem.color}}>
            <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:6}}>Contenido de hoy</div>
            <div style={{fontWeight:700,fontSize:16,marginBottom:4}}>{hoyItem.dia} — {hoyItem.pnm}</div>
            <div style={{fontSize:"var(--fs-sm)",color:"var(--text-secondary)",lineHeight:1.6}}>
              <strong>Pilar:</strong> {hoyItem.pilar} &bull; <strong>Objetivo:</strong> {hoyItem.obj}<br/>
              <strong>Hora:</strong> {hoyItem.hora} &bull; <strong>Publica en:</strong> {hoyItem.plat}
            </div>
            <div style={{fontSize:"var(--fs-sm)",color:"var(--text-muted)",marginTop:6}}>{hoyItem.cont}</div>
          </div>

          {/* Boton principal: copiar prompt para pegar en tu chat IA favorita */}
          <div style={{marginBottom:12}}>
            <SB full text={hoyPrompt} bg="linear-gradient(135deg, #4f46e5, #8b5cf6)">📋 Copiar prompt del dia</SB>
          </div>

          <PP text={hoyPrompt} note={secN} />

          {/* Acciones secundarias con modal confirmacion */}
          <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginTop:16,marginBottom:8}}>Otras acciones</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <button className="btn" style={{background:"#6366f1"}} onClick={function(){
              confirmAction("Generar para mañana", "Creara una pieza completa para el dia de mañana con su pilar y objetivo correspondiente.", "Pieza con 15 secciones: idea, hook, guion, post FB, TikTok, CTA, hashtags, musica, imagen, animacion, edicion, story, Live (si aplica), checklist.", "#6366f1", buildPrompt(CAL[(CAL.indexOf(hoyItem)+1)%7], trends));
            }}>📅 Mañana</button>
            <button className="btn" style={{background:"#8b5cf6"}} onClick={function(){
              confirmAction("Plan Semanal completo", "Generara un plan de contenido para los 7 dias de la semana con todos los pilares.", "12 piezas para la semana incluyendo 3 Lives (martes, jueves, sabado). Cada pieza con sus 15 secciones.", "#8b5cf6", KANNGY_V10_PROMPT.replace(/\{\{DIA\}\}/g,"Semana").replace(/\{\{PILAR\}\}/g,"Todos").replace(/\{\{OBJETIVO\}\}/g,"12 piezas").replace(/\{\{CONTENIDO\}\}/g,"Calendario fijo completo").replace(/\{\{CONDICIONAL_LIVE\}\}/g,"Incluir Lives mar jue sab").replace(/\{\{FECHA\}\}/g,new Date().toLocaleDateString("es-CO")).replace(/\{\{TEMPORADA\}\}/g,"Pre-Fiestas San Pedro").replace(/\{\{TRENDS\}\}/g,trends.join(", ")).replace(/\{\{FEEDBACK\}\}/g,"N/A"));
            }}>📋 Plan Semanal</button>
            <button className="btn btn-green" onClick={function(){
              confirmAction("Ideas Extra", "Generara 5 ideas creativas adicionales basadas en tendencias actuales y folklore local del Guamo.", "5 conceptos de contenido con hooks, angulos y formatos sugeridos.", "#10b981", KANNGY_V10_PROMPT.replace(/\{\{DIA\}\}/g,"Extra").replace(/\{\{PILAR\}\}/g,"5 ideas nuevas").replace(/\{\{OBJETIVO\}\}/g,"Viralidad").replace(/\{\{CONTENIDO\}\}/g,"Trends + folklore local").replace(/\{\{CONDICIONAL_LIVE\}\}/g,"").replace(/\{\{FECHA\}\}/g,new Date().toLocaleDateString("es-CO")).replace(/\{\{TEMPORADA\}\}/g,"Pre-Fiestas San Pedro").replace(/\{\{TRENDS\}\}/g,trends.join(", ")).replace(/\{\{FEEDBACK\}\}/g,"N/A"));
            }}>💡 Ideas Extra</button>
            <button className="btn btn-red" onClick={function(){
              confirmAction("Emergencia Viral", "Adaptara una tendencia viral actual al Guamo en 3 versiones: Nostalgia, Humor y Reto.", "3 piezas completas listas para publicar inmediatamente.", "#ef4444", "EMERGENCIA VIRAL: Trend detectado: " + trends[0] + ". Adaptar al Guamo en 3 versiones (Nostalgia/Humor/Reto). Hook 3s + Guion 30s + CTA. Musica trending + local. Hashtags: 3 trend + 3 locales + 2 marca. Formato: 3 piezas completas listas.");
            }}>🔥 Emergencia</button>
          </div>
        </div>
      )}

      {/* PREPARAR SEMANA */}
      {tab==="preparar" && (
        <div>
          <HelpTooltip text="Planifica y genera el contenido de la semana. Selecciona una semana actual o futura del mes, genera el plan y exporta en PDF para KANNGY." />

          {(function() {
            var now = new Date();
            var year = now.getFullYear();
            var month = now.getMonth();
            var todayStr = now.toISOString().split("T")[0];
            var monthNames = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
            var dayHeaders = ["Lu","Ma","Mi","Ju","Vi","Sa","Do"];

            var firstOfMonth = new Date(year, month, 1);
            var lastOfMonth = new Date(year, month + 1, 0);
            var totalDays = lastOfMonth.getDate();

            var startDay = firstOfMonth.getDay();
            startDay = startDay === 0 ? 6 : startDay - 1;

            // Lunes de la semana actual (para saber que semanas son pasadas)
            var todayMonday = new Date(now);
            var tdm = todayMonday.getDay();
            todayMonday.setDate(todayMonday.getDate() - (tdm === 0 ? 6 : tdm - 1));
            var todayMondayStr = todayMonday.toISOString().split("T")[0];

            var cells = [];
            var dayNum = 1 - startDay;
            for (var w = 0; w < 6; w++) {
              var week = [];
              for (var d = 0; d < 7; d++) {
                var date = new Date(year, month, dayNum);
                week.push({
                  num: dayNum,
                  inMonth: dayNum >= 1 && dayNum <= totalDays,
                  date: date,
                  iso: date.toISOString().split("T")[0],
                  isToday: date.toDateString() === now.toDateString()
                });
                dayNum++;
              }
              if (week.some(function(c) { return c.inMonth; })) {
                cells.push(week);
              }
            }

            function getMondayOf(date) {
              var dt = new Date(date);
              var day = dt.getDay();
              dt.setDate(dt.getDate() - (day === 0 ? 6 : day - 1));
              return dt.toISOString().split("T")[0];
            }

            return (
              <div className="card" style={{padding:16,marginBottom:12}}>
                <div style={{textAlign:"center",marginBottom:14}}>
                  <div style={{fontSize:16,fontWeight:700,color:"var(--text-primary)"}}>{monthNames[month]} {year}</div>
                  <div style={{fontSize:11,color:"var(--text-muted)",marginTop:2}}>Selecciona la semana a planificar</div>
                </div>

                <div style={{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:2,marginBottom:6}}>
                  {dayHeaders.map(function(dh) {
                    return <div key={dh} style={{textAlign:"center",fontSize:10,fontWeight:600,color:"var(--text-muted)",padding:"4px 0"}}>{dh}</div>;
                  })}
                </div>

                {cells.map(function(week, wi) {
                  var mondayIso = getMondayOf(week[0].date);
                  var isSelected = mondayIso === weekSel;
                  var isPast = mondayIso < todayMondayStr;

                  return (
                    <div key={wi}
                      onClick={function() { if (!isPast) { sWeekSel(mondayIso); sWeekData(null); } }}
                      style={{
                        display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2,
                        padding: "2px 0", marginBottom: 2,
                        borderRadius: 6,
                        cursor: isPast ? "not-allowed" : "pointer",
                        opacity: isPast ? 0.35 : 1,
                        background: isSelected ? "rgba(139,92,246,0.15)" : "transparent",
                        border: isSelected ? "1px solid rgba(139,92,246,0.4)" : "1px solid transparent",
                        transition: "0.15s ease"
                      }}
                    >
                      {week.map(function(cell, ci) {
                        var isToday = cell.isToday;
                        return (
                          <div key={ci} style={{
                            textAlign: "center",
                            padding: "6px 0",
                            fontSize: 12,
                            fontWeight: isToday ? 700 : 400,
                            color: !cell.inMonth ? "var(--text-dim)" : isToday ? "#a78bfa" : isSelected ? "#e2e8f0" : "var(--text-secondary)",
                            position: "relative"
                          }}>
                            {cell.inMonth ? cell.num : ""}
                            {isToday && <div style={{position:"absolute",bottom:2,left:"50%",transform:"translateX(-50%)",width:4,height:2,borderRadius:1,background:"#a78bfa"}}/>}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}

                {(function(){
                  var wl = formatWeekLabel(weekSel);
                  return (
                    <div style={{
                      marginTop:10, padding:"10px 14px",
                      background:"rgba(139,92,246,0.08)", borderRadius:6,
                      border:"1px solid rgba(139,92,246,0.15)",
                      textAlign:"center"
                    }}>
                      <div style={{fontSize:10,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Semana seleccionada</div>
                      <div style={{fontSize:15,fontWeight:700,color:"#a78bfa",marginBottom:3}}>{wl.yearMonthDay}</div>
                      <div style={{fontSize:12,color:"var(--text-secondary)",marginBottom:2}}>{wl.ordinal}</div>
                      <div style={{fontSize:11,color:"var(--text-muted)"}}>{wl.range}</div>
                    </div>
                  );
                })()}
              </div>
            );
          })()}

          {!weekData && !weekLoading && (
            <button className="btn btn-purple w-full" onClick={function(){
              sWeekLoading(true); sWeekProgress(0);
              var progInt = setInterval(function(){ sWeekProgress(function(p){ return Math.min(p + 8, 90); }); }, 200);
              fetch("/api/generate-week", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({week_start:weekSel,trends:trends}) })
              .then(function(r){ return r.json(); })
              .then(function(data){ clearInterval(progInt); sWeekProgress(100); if(data.success) sWeekData(data.data); setTimeout(function(){sWeekLoading(false);},500); })
              .catch(function(){ clearInterval(progInt); sWeekLoading(false); sWeekProgress(0); });
            }}>📅 Generar Semana Completa</button>
          )}

          {weekLoading && (
            <div style={{marginBottom:12}}>
              <div style={{fontSize:"var(--fs-sm)",color:"var(--text-secondary)",marginBottom:4}}>Generando... {weekProgress}%</div>
              <div className="progress-bar"><div className="progress-fill" style={{background:"linear-gradient(90deg, var(--indigo), var(--purple))",width:weekProgress+"%"}}/></div>
            </div>
          )}

          {weekData && weekData.pieces && weekData.pieces.map(function(piece,idx){
            var calItem = CAL[idx] || {};
            var isExpanded = expDia === idx;
            var diaPrompt = buildPrompt(calItem, trends);
            var pasos = [
              {
                n: 1,
                titulo: "Generar la pieza con tu IA",
                desc: "Copia este prompt y pegalo en tu chat IA favorita. Te devolvera la pieza completa con guion, post de Facebook, descripcion TikTok, prompt de imagen, prompt de animacion, hashtags, musica y checklist.",
                destino: "Tu chat IA favorita",
                accion: { tipo: "copiar", texto: diaPrompt, label: "📋 Copiar prompt completo" }
              },
              {
                n: 2,
                titulo: "Generar la imagen",
                desc: "De la respuesta de tu IA busca la seccion 'PROMPT IMAGEN 9:16'. Copia ese prompt y pegalo en Gemini o Nano Banana Pro. La imagen debe ser vertical (9:16), estetica documental realista del Guamo.",
                destino: "Gemini / Nano Banana Pro",
                accion: null
              },
              {
                n: 3,
                titulo: "Animar la imagen",
                desc: "Sube la imagen generada a Kling AI junto con el 'PROMPT ANIMACION' que devolvio tu IA. Video de 5 a 8 segundos, micro-movimiento sutil, sin morphing.",
                destino: "Kling AI",
                accion: null
              },
              {
                n: 4,
                titulo: "Editar y publicar",
                desc: "Importa el video a CapCut. Agrega subtitulos siguiendo el guion, elige una de las 3 opciones de musica que sugirio tu IA. Publica en " + (calItem.plat || "TikTok + Facebook") + " a las " + (calItem.hora || "12:00 PM") + ".",
                destino: "CapCut → " + (calItem.plat || "TikTok + Facebook"),
                accion: null
              },
              {
                n: 5,
                titulo: "Story de adelanto + responder",
                desc: "1 hora antes de publicar sube el 'STORY ADELANTO' que genero tu IA. Despues de publicar, responde comentarios en las primeras 2 horas — eso multiplica el alcance.",
                destino: "Facebook/Instagram Stories",
                accion: null
              }
            ];
            return (
              <div key={idx} className="card" style={{marginBottom:8,padding:0,overflow:"hidden",borderColor:isExpanded?calItem.color||"var(--border)":"var(--border)"}}>
                <div
                  onClick={function(){sExpDia(isExpanded?null:idx);}}
                  style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 14px",cursor:"pointer",userSelect:"none"}}
                >
                  <div>
                    <span style={{fontWeight:700,color:calItem.color||"var(--purple)",fontSize:"var(--fs-sm)"}}>{calItem.dia||"Dia "+(idx+1)}</span>
                    <span style={{fontSize:"var(--fs-sm)",color:"var(--text-secondary)",marginLeft:8}}>{calItem.pilar} — {piece.nombre||calItem.pnm}</span>
                  </div>
                  <span style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)"}}>{isExpanded?"▲":"▼"}</span>
                </div>
                {isExpanded && (
                  <div style={{padding:"12px 14px 14px",borderTop:"1px solid var(--border)"}}>
                    <div style={{fontSize:"var(--fs-sm)",color:"var(--text-secondary)"}}>
                      <strong style={{color:calItem.color||"var(--purple)"}}>{piece.objetivo||calItem.obj}</strong> &bull; {piece.hora||calItem.hora} &bull; {piece.plataformas||calItem.plat}
                    </div>
                    <div style={{fontSize:"var(--fs-sm)",color:"var(--text-muted)",marginTop:4,marginBottom:14}}>{piece.contenido||calItem.cont}</div>

                    <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:8,fontWeight:700}}>Pasos para ejecutar este dia</div>

                    {pasos.map(function(paso){
                      return (
                        <div key={paso.n} style={{
                          display:"flex",gap:12,
                          padding:"12px",marginBottom:8,
                          background:"var(--bg-input)",borderRadius:"var(--radius-sm)",
                          border:"1px solid var(--border)"
                        }}>
                          <div style={{
                            flexShrink:0,width:28,height:28,borderRadius:"50%",
                            background:calItem.color||"var(--purple)",color:"#fff",
                            display:"flex",alignItems:"center",justifyContent:"center",
                            fontWeight:700,fontSize:13
                          }}>{paso.n}</div>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontWeight:600,fontSize:"var(--fs-md)",marginBottom:4,color:"var(--text-primary)"}}>{paso.titulo}</div>
                            <div style={{fontSize:"var(--fs-sm)",color:"var(--text-secondary)",lineHeight:1.5,marginBottom:6}}>{paso.desc}</div>
                            <div style={{fontSize:"var(--fs-xs)",color:calItem.color||"var(--purple)",fontWeight:600,marginBottom:paso.accion?8:0}}>
                              📍 Destino: {paso.destino}
                            </div>
                            {paso.accion && paso.accion.tipo === "copiar" && (
                              <CB text={paso.accion.texto} label={paso.accion.label} />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {weekData && (
            <ExportBuilder
              weekSel={weekSel}
              CAL={CAL}
              trends={trends}
              buildPrompt={buildPrompt}
              buildImagePrompt={buildImagePrompt}
              buildAnimationPrompt={buildAnimationPrompt}
              IMG_SCENES={IMG_SCENES}
            />
          )}

        </div>
      )}

      {/* CALENDARIO */}
      {tab==="calendario" && (
        <WeeklyCalendar CAL={CAL} est={est} onCycleEst={cycleEst} buildPrompt={buildPrompt} trends={trends} SB={SB} PP={PP} secN={secN} />
      )}

      {/* IMAGEN + VIDEO — Generador deterministico con estructura fija */}
      {tab==="imagenes" && (function() {
        var loc = IMG_SCENES[imgL] || IMG_SCENES[0];
        var scene = (loc.items[imgI]) || loc.items[0];
        var useRef = iMode === "ref";
        var imagePrompt = buildImagePrompt(scene, loc.ubicacion, useRef);
        var animPrompt = buildAnimationPrompt(scene);

        return (
          <div>
            <div style={{fontSize:18,fontWeight:700,marginBottom:8}}>🖼 Imagen + Video</div>
            <HelpTooltip text="Selecciona una escena, elige el modo (solo texto o con referencia visual) y copia los prompts generados. El prompt de animacion se ajusta automaticamente a la escena." />

            {/* Toggle de modo */}
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <button className="btn w-full" style={{background:iMode==="txt"?"var(--blue)":"var(--bg-card)"}} onClick={function(){sIMode("txt");}}>
                📝 Solo Texto
              </button>
              <button className="btn w-full" style={{background:iMode==="ref"?"var(--blue)":"var(--bg-card)"}} onClick={function(){sIMode("ref");}}>
                🖼️ Con Referencia
              </button>
            </div>

            {/* Instrucciones segun modo */}
            {useRef ? (
              <div className="card" style={{background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.25)",marginBottom:12,fontSize:"var(--fs-sm)",color:"var(--text-secondary)",lineHeight:1.7}}>
                <strong style={{color:"var(--blue)"}}>Modo Con Referencia:</strong><br/>
                1. Abre Gemini / Nano Banana Pro<br/>
                2. Sube una foto REAL del lugar como referencia<br/>
                3. Pega el prompt de imagen (incluye instruccion para respetar tu imagen)<br/>
                4. Descarga el resultado → subelo a Kling con el prompt de video
              </div>
            ) : (
              <div className="card" style={{background:"rgba(139,92,246,0.08)",border:"1px solid rgba(139,92,246,0.25)",marginBottom:12,fontSize:"var(--fs-sm)",color:"var(--text-secondary)",lineHeight:1.7}}>
                <strong style={{color:"var(--purple)"}}>Modo Solo Texto:</strong> genera la imagen desde cero con el prompt completo. No requiere foto de referencia.
              </div>
            )}

            {/* Selector de ubicacion */}
            <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:6,fontWeight:700}}>1. Elige ubicacion</div>
            <div className="flex gap-1 flex-wrap" style={{marginBottom:14}}>
              {IMG_SCENES.map(function(l,li){
                return (
                  <button key={li} className="pill"
                    onClick={function(){sImgL(li);sImgI(0);}}
                    style={{
                      background:imgL===li?"var(--purple)":"var(--bg-card)",
                      color:imgL===li?"white":"var(--text-secondary)",
                      borderColor:imgL===li?"transparent":"var(--border)",
                      cursor:"pointer"
                    }}>
                    {l.loc}
                  </button>
                );
              })}
            </div>

            {/* Selector de escena */}
            <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:6,fontWeight:700}}>2. Elige escena</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr",gap:6,marginBottom:14}}>
              {loc.items.map(function(s,si){
                var isActive = imgI === si;
                return (
                  <div key={si}
                    onClick={function(){sImgI(si);}}
                    style={{
                      padding:"10px 12px",borderRadius:"var(--radius-sm)",
                      border:"1px solid "+(isActive?"var(--purple)":"var(--border)"),
                      background:isActive?"rgba(139,92,246,0.08)":"var(--bg-card)",
                      cursor:"pointer",
                      display:"flex",justifyContent:"space-between",alignItems:"center"
                    }}>
                    <div>
                      <div style={{fontWeight:600,fontSize:"var(--fs-md)",color:isActive?"var(--purple)":"var(--text-primary)"}}>{s.nombre}</div>
                      <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",marginTop:2}}>{s.tipo} · decada {s.decada}</div>
                    </div>
                    {isActive && <span style={{color:"var(--purple)",fontSize:18}}>✓</span>}
                  </div>
                );
              })}
            </div>

            {/* Output: Prompt imagen */}
            <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:6,fontWeight:700}}>3. Prompt de imagen</div>
            <div className="card" style={{marginBottom:10,padding:12,background:"var(--bg-input)"}}>
              <div style={{
                background:"var(--bg-code)",padding:10,borderRadius:"var(--radius-sm)",
                fontSize:11,fontFamily:"var(--font-mono)",lineHeight:1.55,
                color:"var(--text-primary)",whiteSpace:"pre-wrap",
                maxHeight:260,overflowY:"auto",marginBottom:8
              }}>{imagePrompt}</div>
              <CB text={imagePrompt} label="📋 Copiar prompt imagen"/>
            </div>

            {/* Output: Prompt animacion */}
            <div style={{fontSize:"var(--fs-xs)",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:6,fontWeight:700}}>4. Prompt de animacion</div>
            <div className="card" style={{marginBottom:10,padding:12,background:"var(--bg-input)",borderLeft:"3px solid var(--amber)"}}>
              <div style={{fontSize:11,fontWeight:600,color:"var(--amber)",marginBottom:6}}>🎬 Ajustado a la escena seleccionada</div>
              <div style={{
                background:"var(--bg-code)",padding:10,borderRadius:"var(--radius-sm)",
                fontSize:11,fontFamily:"var(--font-mono)",lineHeight:1.55,
                color:"var(--text-primary)",whiteSpace:"pre-wrap",marginBottom:8
              }}>{animPrompt}</div>
              <CB text={animPrompt} label="📋 Copiar prompt animacion"/>
            </div>
          </div>
        );
      })()}

      {/* MITOS */}
      {tab==="mitos" && (
        <MythsPanel MITOS={MITOS} LUGARES={LUGARES} COMPAT={COMPAT} mito={mito} lugar={lugar} sMito={sMito} sLugar={sLugar} rMito={rMito} MITO_PROMPT={MITO_PROMPT} SB={SB} />
      )}

      {/* COMANDOS */}
      {tab==="comandos" && (
        <div>
          <div style={{fontSize:18,fontWeight:700,marginBottom:8}}>⌘ Comandos Rápidos</div>
          <HelpTooltip text="Atajos para generar tipos especificos de contenido. Copia el prompt y pegalo en tu chat IA favorita para obtener el resultado." />
          {[
            {l:"Pieza del dia",c:"#3b82f6",p:"Contenido PIEZA completa KANNGY [DIA]: hook guion post FB desc TikTok CTA hashtags 8-12 prompt imagen prompt animacion musica edicion story checklist reutilizacion.",r:KANNGY_V10_PROMPT.replace(/\{\{DIA\}\}/g,"Hoy").replace(/\{\{PILAR\}\}/g,"Tendencia").replace(/\{\{OBJETIVO\}\}/g,"Viralidad").replace(/\{\{CONTENIDO\}\}/g,"Busca tendencias MAS RECIENTES TikTok Facebook Colombia HOY y adapta al Guamo").replace(/\{\{CONDICIONAL_LIVE\}\}/g,"").replace(/\{\{FECHA\}\}/g,new Date().toLocaleDateString("es-CO")).replace(/\{\{TEMPORADA\}\}/g,"Pre-Fiestas San Pedro").replace(/\{\{TRENDS\}\}/g,trends.join(", ")).replace(/\{\{FEEDBACK\}\}/g,"N/A")},
            {l:"Antes vs Ahora P5",c:"#10b981",p:"Antes vs Ahora KANNGY [LUGAR GUAMO]. Prompt imagen antigua REALISTA sin inventar arquitectura. Guion transicion 1970-2026. #GuamoDeAntes.",r:KANNGY_V10_PROMPT.replace(/\{\{DIA\}\}/g,"Jueves").replace(/\{\{PILAR\}\}/g,"P5").replace(/\{\{OBJETIVO\}\}/g,"Nostalgia").replace(/\{\{CONTENIDO\}\}/g,"Elige lugar ALEATORIO Guamo. Comparativa visual antes-ahora con prompt imagen REALISTA").replace(/\{\{CONDICIONAL_LIVE\}\}/g,"").replace(/\{\{FECHA\}\}/g,new Date().toLocaleDateString("es-CO")).replace(/\{\{TEMPORADA\}\}/g,"Pre-Fiestas San Pedro").replace(/\{\{TRENDS\}\}/g,trends.join(", ")).replace(/\{\{FEEDBACK\}\}/g,"N/A")},
            {l:"Guion Live P6",c:"#ef4444",p:"Guion Live FB KANNGY 30 min [TEMA]. Estructura: 0-5 saludo 5-10 tema 10-20 interaccion NOMBRAR gente 20-25 dinamica 25-30 cierre."},
            {l:"Reutilizar Reel P3",c:"#f59e0b",p:"Reel sobre [DESC]. Nuevo hook 3seg musica trending subtitulos. Cambiar minimo 3 elementos vs original."},
            {l:"Guion a camara P4",c:"#6366f1",p:"Guion KANNGY contando [MITO]. Facil leer pausas max 2 min. Listo para grabar con celular."},
            {l:"Post mito + imagen",c:"#ec4899",p:"Post FB mito " + MITOS[mito] + " Guamo " + LUGARES[lugar] + ". Texto 3-4 parrafos suspenso + prompt imagen 1:1."},
          ].map(function(cmd,i){
            return (
              <div key={i} className="card" style={{marginBottom:8}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                  <div style={{width:8,height:8,borderRadius:4,background:cmd.c}}/>
                  <span style={{fontWeight:600}}>{cmd.l}</span>
                </div>
                <div style={{fontSize:"var(--fs-sm)",color:"var(--text-secondary)",marginBottom:8}}>{cmd.p}</div>
                <div style={{display:"flex",gap:6}}>
                  <CB text={cmd.p}/>
                  {cmd.r && <SB text={cmd.r} bg={cmd.c}>Aleatorio</SB>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div style={{marginTop:36,paddingTop:14,borderTop:"1px solid var(--border)",textAlign:"center"}}>
        <div style={{fontSize:"var(--fs-xs)",color:"var(--text-dim)"}}>KANNGY Content Engine v10.3 — Estratega — Guamo, Tolima — 2026</div>
      </div>

      {/* Modal confirmacion */}
      <ConfirmationModal
        visible={modal !== null}
        title={modal ? modal.title : ""}
        description={modal ? modal.description : ""}
        whatItDoes={modal ? modal.whatItDoes : ""}
        color={modal ? modal.color : ""}
        onConfirm={executeModal}
        onCancel={function(){ sModal(null); }}
      />

      <ToastContainer />
    </AppShell>
  );
}
