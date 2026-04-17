// KANNGY v10.3: Layout — Header gradiente + Nav en franja propia separada
import React from 'react';

export default function AppShell(props) {
  // props: nav (elemento navegacion), children
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      maxWidth: "100vw",
      overflowX: "hidden"
    }}>
      {/* ===== ZONA 1: Header con gradiente ===== */}
      <header style={{
        background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #8b5cf6 100%)",
        width: "100%",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "-40%", right: "-5%",
          width: 350, height: 350,
          background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />

        <div style={{
          maxWidth: 960, margin: "0 auto",
          padding: "28px clamp(16px, 4vw, 32px) 20px",
          position: "relative"
        }}>
          {/* Brand + Role */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "flex-start", gap: 16
          }}>
            <div>
              <div style={{
                fontSize: "clamp(22px, 4vw, 28px)", fontWeight: 800,
                color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.1
              }}>KANNGY</div>
              <div style={{
                fontSize: 12, color: "rgba(255,255,255,0.5)",
                marginTop: 5, fontWeight: 400, letterSpacing: "0.01em"
              }}>Content Engine v10.3 — Guamo, Tolima</div>
            </div>
            <div style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.15)",
              padding: "4px 12px", borderRadius: 4,
              fontSize: 10, fontWeight: 600,
              color: "rgba(255,255,255,0.8)",
              letterSpacing: "0.06em", textTransform: "uppercase",
              whiteSpace: "nowrap", flexShrink: 0
            }}>Estratega</div>
          </div>

          {/* Chips — pequenos, refinados */}
          <div style={{
            display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap"
          }}>
            {[
              { label: "12 piezas/sem", dot: "#fbbf24" },
              { label: "3 Lives/sem", dot: "#60a5fa" },
              { label: "Pre-San Pedro", dot: "#34d399" },
              { label: "29K a 50K", dot: "#f87171" }
            ].map(function(item, i) {
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 5,
                  fontSize: 10, fontWeight: 500,
                  color: "rgba(255,255,255,0.6)"
                }}>
                  <div style={{
                    width: 5, height: 5, borderRadius: "50%",
                    background: item.dot, flexShrink: 0
                  }} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* ===== ZONA 2: Nav bar — centrada, franja propia ===== */}
      <div style={{
        width: "100%",
        background: "#0f172a",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        justifyContent: "center"
      }}>
        {props.nav}
      </div>

      {/* ===== ZONA 3: Contenido ===== */}
      <main style={{
        width: "100%", maxWidth: 960,
        margin: "0 auto",
        padding: "20px clamp(16px, 4vw, 32px) 32px",
        overflowX: "hidden"
      }}>
        {props.children}
      </main>
    </div>
  );
}
