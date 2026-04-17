// KANNGY v10.3: Mitos y Leyendas — Con nota de formato y destino
import React from 'react';
import HelpTooltip from '../ui/HelpTooltip.jsx';

export default function MythsPanel(props) {
  // props: MITOS, LUGARES, COMPAT, mito, lugar, sMito, sLugar, rMito, MITO_PROMPT, SB
  return (
    <div>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>👻 Mitos y Leyendas</div>

      <HelpTooltip text="Crea el texto e imagen para publicar un POST en FACEBOOK sobre mitos y leyendas del Guamo. El texto se genera con lenguaje de abuelo colombiano, formato: Titulo en MAYUSCULAS + 3-4 parrafos de suspenso + pregunta de cierre + hashtags fijos." />

      {/* Formato esperado */}
      <div className="card" style={{ padding: 12, marginBottom: 12, background: "var(--bg-input)", borderLeft: "3px solid var(--red)" }}>
        <div style={{ fontSize: "var(--fs-xs)", fontWeight: 600, color: "var(--red)", marginBottom: 4 }}>📌 Formato del post</div>
        <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          1. Titulo en MAYUSCULAS + emojis de suspenso<br/>
          2. 3-4 parrafos CORTOS con lenguaje de abuelo colombiano<br/>
          3. Cierre con pregunta que obligue a comentar<br/>
          4. Hashtags: #GuamoTolima #MitosYLeyendas #KANNGY
        </div>
      </div>

      {/* Selectores */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", marginBottom: 4 }}>Mito</div>
          <select className="select" value={props.mito} onChange={function(e) { props.sMito(Number(e.target.value)); }}>
            {props.MITOS.map(function(m, i) { return <option key={i} value={i}>{m}</option>; })}
          </select>
        </div>
        <div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", marginBottom: 4 }}>Lugar</div>
          <select className="select" value={props.lugar} onChange={function(e) { props.sLugar(Number(e.target.value)); }}>
            {props.LUGARES.map(function(l, i) { return <option key={i} value={i}>{l}</option>; })}
          </select>
        </div>
      </div>

      {/* Combinacion actual */}
      <div className="card" style={{ padding: 12, marginBottom: 12, display: "flex", alignItems: "center", gap: 10 }}>
        <button className="btn btn-amber" onClick={props.rMito} style={{ flexShrink: 0 }}>🎲 Aleatorio</button>
        <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", flex: 1 }}>
          <strong>{props.MITOS[props.mito]}</strong> en <strong>{props.LUGARES[props.lugar]}</strong>
        </div>
      </div>

      {/* Botones de generacion */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: "100%", overflow: "hidden" }}>
        <props.SB full text={props.MITO_PROMPT(props.MITOS[props.mito], props.LUGARES[props.lugar])} bg="#ef4444">
          👻 Generar texto del mito para Facebook
        </props.SB>
        <props.SB full text={"Genera un prompt de imagen llamativa para post Facebook mito " + props.MITOS[props.mito] + " en " + props.LUGARES[props.lugar] + " Guamo Tolima. Debe: 1) Formato cuadrado 1:1 Facebook. 2) OSCURA MISTERIOSA que de miedo y curiosidad a primera vista. 3) " + props.LUGARES[props.lugar] + " de noche con neblina baja del rio Luisa, luna entre nubes, sombras largas. 4) Silueta fantasmal sutil NO gore NO sangre NO monstruos. 5) Elementos reales Guamo: arboles de guamo, mango, ceibas, bambu guadua, platanales; objetos abandonados como alpargatas de fique, sombrero de palma real tejido, canastos de mimbre, lampara de aceite. 6) PROHIBIDO: palmas de coco, ponchos, ruanas (no son tipicas del Guamo tierra caliente). 7) Colores: indigo profundo, negro, ambar calido de lampara de aceite. 8) Vestimenta si aparece gente: ropa blanca de algodon ligera, alpargatas, sombrero de palma real. 9) Que al verla en feed Facebook OBLIGUE a detenerse y leer."} bg="#8b5cf6">
          🖼 Generar prompt de imagen llamativa
        </props.SB>
      </div>

      {/* Nota sobre destino */}
      <div style={{ marginTop: 12, fontSize: "var(--fs-xs)", color: "var(--text-muted)", textAlign: "center", fontStyle: "italic" }}>
        📍 El texto se publica en Facebook. La imagen se genera en Gemini/Nano Banana Pro.
      </div>
    </div>
  );
}
