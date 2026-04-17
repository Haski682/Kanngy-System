# KANNGY UI React - Reglas de codigo

## Reglas criticas (obligatorias en src/App.jsx)
- `function` declarations para componentes, NO arrow functions
- `var _x = useState(init), x = _x[0], sx = _x[1]` — NO destructuring
- Strings con concatenacion (+), NO template literals en constantes
- `.then()` chains, NO async/await en event handlers
- `document.execCommand("copy")`, NO navigator.clipboard
- Colores hex directos (#3b82f6), NO CSS variables
- Estilos inline, NO archivos CSS separados

## Componentes reutilizables
- `CB(props)` — Boton copiar (props: text, label)
- `SB(props)` — Boton enviar (props: text, label, bg, full, children)
- `PB(props)` — Caja prompt (props: title, text)
- `PP(props)` — Panel expandible (props: text, note)

## Tabs
Array `tabs` con keys: generar, preparar, calendario, imagenes, animacion, mitos, comandos

## Estado
10 variables useState originales + 5 nuevas para Preparar Semana

## Paleta de colores
- Fondo: #0f172a | Cards: #1e293b | Texto: #e5e7eb
- Morado: #8b5cf6 | Azul: #3b82f6 | Verde: #10b981
- Rojo: #ef4444 | Ambar: #f59e0b | Bordes: #334155
