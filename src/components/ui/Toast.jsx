// KANNGY v10.2.1: Sistema de notificaciones Toast (encoding limpio)
import React, { useState, useEffect } from 'react';

var toastQueue = [];
var toastListeners = [];

// KANNGY v10.2.1: API global para mostrar toasts desde cualquier componente
export function showToast(message, type) {
  var t = { id: Date.now(), message: message, type: type || "info", leaving: false };
  toastQueue.push(t);
  for (var i = 0; i < toastListeners.length; i++) {
    toastListeners[i](toastQueue.slice());
  }
  setTimeout(function() { dismissToast(t.id); }, 3000);
}

function dismissToast(id) {
  toastQueue = toastQueue.map(function(t) {
    return t.id === id ? Object.assign({}, t, { leaving: true }) : t;
  });
  for (var i = 0; i < toastListeners.length; i++) {
    toastListeners[i](toastQueue.slice());
  }
  setTimeout(function() {
    toastQueue = toastQueue.filter(function(t) { return t.id !== id; });
    for (var i = 0; i < toastListeners.length; i++) {
      toastListeners[i](toastQueue.slice());
    }
  }, 300);
}

var ICONS = { success: "✅", error: "❌", info: "ℹ️", copy: "📋" };
var COLORS = { success: "#10b981", error: "#ef4444", info: "#3b82f6", copy: "#f59e0b" };

export default function ToastContainer() {
  var _ts = useState([]), toasts = _ts[0], setToasts = _ts[1];

  useEffect(function() {
    toastListeners.push(setToasts);
    return function() {
      toastListeners = toastListeners.filter(function(l) { return l !== setToasts; });
    };
  }, []);

  if (toasts.length === 0) return null;

  return React.createElement("div", {
    style: {
      position: "fixed", bottom: 20, right: 20, zIndex: 9999,
      display: "flex", flexDirection: "column", gap: 8, maxWidth: 340
    }
  }, toasts.map(function(t) {
    return React.createElement("div", {
      key: t.id,
      style: {
        display: "flex", alignItems: "center", gap: 8,
        padding: "10px 16px", borderRadius: 10,
        background: "#1e293b", border: "1px solid " + (COLORS[t.type] || COLORS.info) + "44",
        color: "#e5e7eb", fontSize: 13, fontWeight: 500,
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
        animation: t.leaving ? "toast-out 0.3s ease forwards" : "toast-in 0.3s ease",
        cursor: "pointer"
      },
      onClick: function() { dismissToast(t.id); }
    },
      React.createElement("span", null, ICONS[t.type] || ICONS.info),
      React.createElement("span", null, t.message)
    );
  }));
}
