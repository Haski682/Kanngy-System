// KANNGY v10.4: Exportar PDF — construye payload rico con prompts completos
import React, { useState } from 'react';
import { showToast } from '../ui/Toast.jsx';

var DIA_FULL_MAP = {
  Lun: "Lunes", Mar: "Martes", Mie: "Miercoles",
  Jue: "Jueves", Vie: "Viernes", Sab: "Sabado", Dom: "Domingo"
};

export default function ExportBuilder(props) {
  // props: weekSel, CAL, buildPrompt, trends, buildImagePrompt, buildAnimationPrompt, IMG_SCENES
  var _days = useState([0, 1, 2, 3, 4, 5, 6]), selDays = _days[0], sSelDays = _days[1];
  var _loading = useState(false), loading = _loading[0], sLoading = _loading[1];
  var _open = useState(false), open = _open[0], sOpen = _open[1];

  function toggleDay(idx) {
    var next = selDays.slice();
    var pos = next.indexOf(idx);
    if (pos >= 0) next.splice(pos, 1); else { next.push(idx); next.sort(); }
    sSelDays(next);
  }

  function buildDaysPayload() {
    var scenes = props.IMG_SCENES || [];
    var defaultScene = scenes[0] && scenes[0].items && scenes[0].items[0];
    var defaultLoc = scenes[0] && scenes[0].ubicacion;

    return selDays.map(function(dayIdx) {
      var cal = props.CAL[dayIdx];
      var claudePrompt = props.buildPrompt ? props.buildPrompt(cal, props.trends) : "";
      var imagePrompt = "";
      var animPrompt = "";
      if (defaultScene && props.buildImagePrompt) {
        imagePrompt = props.buildImagePrompt(defaultScene, defaultLoc, false);
      }
      if (defaultScene && props.buildAnimationPrompt) {
        animPrompt = props.buildAnimationPrompt(defaultScene);
      }
      return {
        dayIndex: dayIdx,
        dia: cal.dia,
        diaFull: DIA_FULL_MAP[cal.dia] || cal.dia,
        pilar: cal.pilar,
        nombre: cal.pnm,
        contenido: cal.cont,
        hora: cal.hora,
        plataformas: cal.plat,
        objetivo: cal.obj,
        color: cal.color,
        hasLive: cal.pilar.indexOf("P6") >= 0,
        claudePrompt: claudePrompt,
        imagePrompt: imagePrompt,
        imageSceneName: defaultScene ? defaultScene.nombre : "",
        imageSceneLocation: defaultLoc || "",
        animationPrompt: animPrompt
      };
    });
  }

  function generatePDF() {
    if (selDays.length === 0) { showToast("Selecciona al menos 1 dia", "error"); return; }
    sLoading(true);
    var payload = {
      week_start: props.weekSel,
      meta: {
        brand: "KANNGY",
        city: "Guamo, Tolima",
        goal: "De 29K a 50K seguidores",
        preparedBy: "Estratega KANNGY",
        version: "v10.4"
      },
      trends: props.trends || [],
      days: buildDaysPayload()
    };
    fetch("/api/export/plan-pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
    .then(function(r) { if (!r.ok) throw new Error(); return r.blob(); })
    .then(function(blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a"); a.href = url;
      a.download = "KANNGY-Plan-" + props.weekSel + ".pdf";
      a.click(); URL.revokeObjectURL(url);
      showToast("PDF descargado", "success"); sLoading(false);
    })
    .catch(function() { showToast("Error generando PDF", "error"); sLoading(false); });
  }

  if (!open) {
    return (
      <button className="btn w-full" onClick={function() { sOpen(true); }}
        style={{ background: "#7c3aed", marginTop: 12, padding: "14px 20px", fontSize: 14 }}>
        Exportar Plan Semanal (PDF)
      </button>
    );
  }

  return (
    <div className="card" style={{ marginTop: 12, padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 15, fontWeight: 700 }}>Exportar Plan Semanal</div>
        <button className="btn btn-ghost btn-sm" onClick={function() { sOpen(false); }}>Cerrar</button>
      </div>

      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8 }}>Dias a incluir en el PDF</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {props.CAL.map(function(c, i) {
          var isOn = selDays.indexOf(i) >= 0;
          return (
            <button key={i} onClick={function() { toggleDay(i); }} style={{
              padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: isOn ? "none" : "1px solid var(--border)",
              background: isOn ? c.color : "transparent",
              color: isOn ? "white" : "var(--text-muted)",
              transition: "0.15s ease", minHeight: 34
            }}>{c.dia}</button>
          );
        })}
      </div>

      <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>
        {selDays.length} {selDays.length === 1 ? "dia" : "dias"} seleccionados — prompts completos incluidos
      </div>
      <button className="btn w-full" onClick={generatePDF} disabled={loading}
        style={{ background: "#7c3aed", padding: "12px 20px", fontSize: 14 }}>
        {loading ? "Generando PDF..." : "Descargar PDF premium"}
      </button>
    </div>
  );
}
