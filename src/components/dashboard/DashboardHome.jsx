// KANNGY v10.3: Dashboard Home — Responsive, acciones adaptativas
import React from 'react';
import HelpTooltip from '../ui/HelpTooltip.jsx';

var ESTADOS = ["Pendiente", "En proceso", "Listo", "Publicado"];

export default function DashboardHome(props) {
  // props: est, CAL, hoyItem, onNavigate
  var published = props.est.filter(function(x) { return x === 3; }).length;
  var ready = props.est.filter(function(x) { return x >= 2; }).length;
  var todayDayIndex = new Date().getDay();
  var calTodayIdx = todayDayIndex === 0 ? 6 : todayDayIndex - 1;

  var circumference = 2 * Math.PI * 40;
  var pct = Math.round((published / 7) * 100);
  var offset = circumference - (pct / 100) * circumference;

  return (
    <div>
      <HelpTooltip text="Tu centro de control semanal. Revisa el progreso, genera contenido del dia o planifica la semana completa." />

      {/* Progreso semanal */}
      <div className="card" style={{ padding: "clamp(16px, 4vw, 24px)", marginBottom: 16, textAlign: "center" }}>
        <svg width="100" height="100" viewBox="0 0 100 100" style={{ margin: "0 auto", display: "block" }}>
          <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="8"/>
          <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="8"
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round" transform="rotate(-90 50 50)"
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
          <text x="50" y="46" textAnchor="middle" fill="#e5e7eb" fontSize="22" fontWeight="700">{published}</text>
          <text x="50" y="62" textAnchor="middle" fill="#94a3b8" fontSize="10">/7 publicados</text>
        </svg>
        <div style={{ marginTop: 10, fontSize: "var(--fs-sm)", color: "var(--text-secondary)" }}>
          {ready}/7 listos &bull; {published}/7 publicados &bull; {7 - ready} pendientes
        </div>
      </div>

      {/* Proxima publicacion */}
      {props.hoyItem && (
        <div className="card" style={{ padding: "clamp(12px, 3vw, 16px)", marginBottom: 16, borderLeft: "4px solid " + props.hoyItem.color }}>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>
            📌 Próxima publicación
          </div>
          <div style={{ fontWeight: 700, fontSize: "clamp(14px, 3.5vw, 16px)", marginBottom: 4 }}>{props.hoyItem.pnm}</div>
          <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            <strong>{props.hoyItem.pilar}</strong> &bull; {props.hoyItem.hora} &bull; {props.hoyItem.plat}
          </div>
          <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-muted)", marginTop: 4 }}>
            {props.hoyItem.cont}
          </div>
          <div style={{ marginTop: 10 }}>
            <span className="pill" style={{
              background: props.hoyItem.color + "22",
              color: props.hoyItem.color,
              borderColor: props.hoyItem.color + "44"
            }}>🎯 {props.hoyItem.obj}</span>
          </div>
        </div>
      )}

      {/* Acciones clave — responsive grid */}
      <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
        Acciones clave
      </div>
      <div className="grid-actions" style={{ marginBottom: 16 }}>
        <button className="btn btn-purple w-full" style={{ padding: "14px 16px", fontSize: "var(--fs-base)" }}
          onClick={function() { props.onNavigate("generar"); }}>
          ⚡ Generar Hoy
        </button>
        <button className="btn btn-primary w-full" style={{ padding: "14px 16px", fontSize: "var(--fs-base)" }}
          onClick={function() { props.onNavigate("preparar"); }}>
          📅 Preparar Semana
        </button>
      </div>

      {/* Calendario grid (mismo estilo que tab Calendario) */}
      {(function() {
        var EST_COLORS = ["#4b5563", "#2563eb", "#10b981", "#f59e0b"];
        var ESTADOS = ["Pendiente", "En proceso", "Listo", "Publicado"];
        return (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
              {props.CAL.map(function(c, i) {
                var isToday = i === calTodayIdx;
                var stateIdx = props.est[i];
                var stateColor = EST_COLORS[stateIdx];
                return (
                  <div key={i}
                    onClick={function() { props.onNavigate("calendario"); }}
                    style={{
                      background: "var(--bg-card)",
                      border: isToday ? "2px solid var(--blue)" : "1px solid var(--border)",
                      borderRadius: 10, padding: "10px 6px", cursor: "pointer",
                      display: "flex", flexDirection: "column", alignItems: "center",
                      gap: 4, minHeight: 80, position: "relative",
                      transition: "0.15s ease"
                    }}>
                    <div onClick={function(e) { e.stopPropagation(); props.onCycleEst(i); }}
                      title={ESTADOS[stateIdx]}
                      style={{
                        position: "absolute", top: 5, right: 5,
                        width: 8, height: 8, borderRadius: "50%",
                        background: stateColor, cursor: "pointer",
                        boxShadow: "0 0 0 2px " + stateColor + "33"
                      }} />
                    <div style={{
                      fontSize: 10, fontWeight: 700,
                      color: isToday ? "var(--blue)" : "var(--text-secondary)",
                      textTransform: "uppercase", letterSpacing: "0.04em"
                    }}>{c.dia}</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: c.color, lineHeight: 1 }}>{c.ico}</div>
                    <div style={{ fontSize: 8, color: "var(--text-muted)", marginTop: "auto" }}>{c.hora}</div>
                  </div>
                );
              })}
            </div>
            <div style={{
              display: "flex", justifyContent: "center", gap: 12,
              marginTop: 8, fontSize: 9, color: "var(--text-muted)"
            }}>
              {ESTADOS.map(function(e, i) {
                return (
                  <span key={i} style={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: EST_COLORS[i], display: "inline-block" }}/>
                    {e}
                  </span>
                );
              })}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
