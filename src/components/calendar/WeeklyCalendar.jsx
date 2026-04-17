// KANNGY v10.3: Calendario grid cuadros — estilo Google Calendar
import React, { useState } from 'react';
import HelpTooltip from '../ui/HelpTooltip.jsx';

var ESTADOS = ["Pendiente", "En proceso", "Listo", "Publicado"];
var EST_COLORS = ["#4b5563", "#2563eb", "#10b981", "#f59e0b"];
var EST_DOTS = ["○", "◐", "●", "★"];
var DIAS_FULL = { Lun: "Lunes", Mar: "Martes", Mie: "Miércoles", Jue: "Jueves", Vie: "Viernes", Sab: "Sábado", Dom: "Domingo" };

export default function WeeklyCalendar(props) {
  // props: CAL, est, onCycleEst, buildPrompt, trends, SB, PP, secN
  var _exp = useState(-1), expanded = _exp[0], setExpanded = _exp[1];
  var published = props.est.filter(function(x) { return x === 3; }).length;
  var ready = props.est.filter(function(x) { return x >= 2; }).length;
  var todayIdx = new Date().getDay();
  var calTodayIdx = todayIdx === 0 ? 6 : todayIdx - 1;

  return (
    <div>
      <HelpTooltip text="Click en un dia para ver detalles y generar su pieza. Click en el estado (esquina) para avanzarlo." />

      {/* Barra progreso compacta */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{ flex: 1 }}>
          <div className="progress-bar" style={{ height: 4 }}>
            <div className="progress-fill" style={{ background: "linear-gradient(90deg, #10b981, #f59e0b)", width: (ready / 7 * 100) + "%" }}/>
          </div>
        </div>
        <span style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
          {published}/7 pub &bull; {Math.round(ready / 7 * 100)}%
        </span>
      </div>

      {/* Grid 7 columnas */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 6
      }}>
        {props.CAL.map(function(c, i) {
          var isToday = i === calTodayIdx;
          var isOpen = expanded === i;
          var stateIdx = props.est[i];
          var stateColor = EST_COLORS[stateIdx];

          return (
            <div key={i}
              onClick={function() { setExpanded(isOpen ? -1 : i); }}
              style={{
                background: isOpen ? c.color + "12" : "var(--bg-card)",
                border: isToday ? "2px solid var(--blue)" : isOpen ? "2px solid " + c.color : "1px solid var(--border)",
                borderRadius: 10,
                padding: "10px 8px",
                cursor: "pointer",
                transition: "0.15s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                minHeight: 90,
                position: "relative"
              }}
            >
              {/* Estado dot — esquina superior derecha */}
              <div
                onClick={function(e) { e.stopPropagation(); props.onCycleEst(i); }}
                title={ESTADOS[stateIdx] + " — click para cambiar"}
                style={{
                  position: "absolute", top: 6, right: 6,
                  width: 10, height: 10, borderRadius: "50%",
                  background: stateColor,
                  cursor: "pointer",
                  boxShadow: "0 0 0 2px " + stateColor + "33"
                }}
              />

              {/* Dia */}
              <div style={{
                fontSize: 11, fontWeight: 700,
                color: isToday ? "var(--blue)" : "var(--text-secondary)",
                textTransform: "uppercase", letterSpacing: "0.04em"
              }}>
                {c.dia}
              </div>

              {/* Pilar */}
              <div style={{
                fontSize: 18, fontWeight: 800,
                color: c.color,
                lineHeight: 1
              }}>{c.ico}</div>

              {/* Hora */}
              <div style={{
                fontSize: 9, color: "var(--text-muted)",
                marginTop: "auto"
              }}>{c.hora}</div>
            </div>
          );
        })}
      </div>

      {/* Leyenda estados */}
      <div style={{
        display: "flex", justifyContent: "center", gap: 14,
        marginTop: 10, marginBottom: 4,
        fontSize: 10, color: "var(--text-muted)"
      }}>
        {ESTADOS.map(function(e, i) {
          return (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: EST_COLORS[i], display: "inline-block" }}/>
              {e}
            </span>
          );
        })}
      </div>

      {/* Panel expandido del dia seleccionado */}
      {expanded >= 0 && (function() {
        var c = props.CAL[expanded];
        var stateIdx = props.est[expanded];
        var isToday = expanded === calTodayIdx;
        var dP = props.buildPrompt(c, props.trends);

        return (
          <div style={{
            marginTop: 12,
            background: "var(--bg-card)",
            border: "1px solid " + c.color + "44",
            borderRadius: 12,
            overflow: "hidden"
          }}>
            {/* Header */}
            <div style={{
              padding: "14px 16px",
              background: c.color + "0a",
              borderBottom: "1px solid " + c.color + "22",
              display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>{DIAS_FULL[c.dia]}</span>
                  {isToday && (
                    <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 4, background: "var(--blue)", color: "white", fontWeight: 600 }}>HOY</span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                  {c.pnm}
                </div>
              </div>
              <button
                onClick={function(e) { e.stopPropagation(); props.onCycleEst(expanded); }}
                style={{
                  background: EST_COLORS[stateIdx] + "22",
                  color: EST_COLORS[stateIdx],
                  border: "1px solid " + EST_COLORS[stateIdx] + "44",
                  borderRadius: 6, padding: "4px 12px", cursor: "pointer",
                  fontSize: 11, fontWeight: 600
                }}
              >{ESTADOS[stateIdx]}</button>
            </div>

            {/* Detalles */}
            <div style={{ padding: "12px 16px" }}>
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
                gap: 10, marginBottom: 14
              }}>
                <div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 2 }}>Pilar</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: c.color }}>{c.pilar}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 2 }}>Hora</div>
                  <div style={{ fontSize: 13 }}>{c.hora}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 2 }}>Objetivo</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{c.obj}</div>
                </div>
              </div>

              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 6 }}>
                <strong>Plataformas:</strong> {c.plat}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>
                {c.cont}
              </div>

              <props.SB full text={dP} bg={c.color}>
                ⚡ Generar PIEZA de {DIAS_FULL[c.dia]}
              </props.SB>

              <props.PP text={dP} note={"Pilar " + c.pilar + " — " + c.obj + ". " + props.secN} />
            </div>
          </div>
        );
      })()}
    </div>
  );
}
