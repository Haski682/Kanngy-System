// KANNGY v10.3: Nota de ayuda contextual reutilizable
import React from 'react';

export default function HelpTooltip(props) {
  // props: text, color (opcional)
  return (
    <div style={{
      display: "flex", gap: 8, alignItems: "flex-start",
      padding: "10px 12px", marginBottom: 12,
      background: (props.color || "var(--purple)") + "08",
      border: "1px solid " + (props.color || "var(--purple)") + "22",
      borderRadius: "var(--radius)",
      fontSize: "var(--fs-sm)", lineHeight: 1.5,
      color: "var(--text-secondary)", fontStyle: "italic", fontWeight: 300
    }}>
      <span style={{ flexShrink: 0, fontSize: 14 }}>💡</span>
      <span>{props.text}</span>
    </div>
  );
}
