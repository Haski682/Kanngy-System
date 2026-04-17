// KANNGY v10.3: Nav tabs — centrado, premium, underline activo
import React from 'react';

export default function TabsNav(props) {
  // props: tabs (array {k, l, ico}), active, onChange
  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 0,
      overflowX: "auto",
      overflowY: "hidden",
      WebkitOverflowScrolling: "touch",
      scrollbarWidth: "none",
      msOverflowStyle: "none",
      height: 44
    }}>
      {props.tabs.map(function(t) {
        var isActive = props.active === t.k;
        return (
          <button key={t.k}
            onClick={function() { props.onChange(t.k); }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "0 16px",
              height: 44,
              border: "none",
              borderBottom: isActive ? "2px solid #a78bfa" : "2px solid transparent",
              borderRadius: 0,
              fontSize: 13,
              fontWeight: isActive ? 500 : 400,
              cursor: "pointer",
              background: "transparent",
              color: isActive ? "#f1f5f9" : "rgba(148,163,184,0.65)",
              whiteSpace: "nowrap",
              flexShrink: 0,
              transition: "color 0.15s ease, border-color 0.15s ease",
              letterSpacing: "0.01em"
            }}
          >
            <span style={{
              fontSize: 14,
              opacity: isActive ? 0.9 : 0.4,
              transition: "opacity 0.15s ease"
            }}>{t.ico || ""}</span>
            <span>{t.l}</span>
          </button>
        );
      })}
    </nav>
  );
}
