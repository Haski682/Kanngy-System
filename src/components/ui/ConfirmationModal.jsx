// KANNGY v10.3: Modal explicativo antes de ejecutar acciones
import React from 'react';

export default function ConfirmationModal(props) {
  // props: visible, title, description, whatItDoes, onConfirm, onCancel, confirmLabel, color
  if (!props.visible) return null;

  var accentColor = props.color || "var(--purple)";

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9000,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.6)", padding: 16
    }} onClick={props.onCancel}>
      <div style={{
        background: "var(--bg-card)", border: "1px solid var(--border)",
        borderRadius: 16, padding: 24, maxWidth: 420, width: "100%",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)"
      }} onClick={function(e) { e.stopPropagation(); }}>
        {/* Header */}
        <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>
          {props.title}
        </div>

        {/* Descripcion */}
        <div style={{ fontSize: "var(--fs-md)", color: "var(--text-secondary)", marginBottom: 16, lineHeight: 1.6 }}>
          {props.description}
        </div>

        {/* Que hara */}
        {props.whatItDoes && (
          <div style={{
            background: accentColor + "0a", border: "1px solid " + accentColor + "22",
            borderRadius: "var(--radius-sm)", padding: "10px 12px", marginBottom: 16
          }}>
            <div style={{ fontSize: "var(--fs-xs)", color: accentColor, fontWeight: 600, marginBottom: 4 }}>
              ¿Qué generará?
            </div>
            <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", lineHeight: 1.5 }}>
              {props.whatItDoes}
            </div>
          </div>
        )}

        {/* Botones */}
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button className="btn btn-ghost" onClick={props.onCancel}>
            Cancelar
          </button>
          <button className="btn" style={{ background: accentColor }} onClick={props.onConfirm}>
            {props.confirmLabel || "Confirmar y generar"}
          </button>
        </div>
      </div>
    </div>
  );
}
