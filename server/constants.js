// KANNGY v10.4: Constantes compartidas entre rutas
// Backend stateless — no necesita SQLite, solo datos de referencia

export const CAL = [
  { dia: "Lun", pilar: "P1", pnm: "Foto Antigua Animada", cont: "Foto historica con movimiento + musica nostalgica", hora: "12:30 PM", plat: "TikTok + Facebook", obj: "VIRALIDAD", color: "#8b5cf6" },
  { dia: "Mar", pilar: "P2+P6", pnm: "Mitos + Live", cont: "Post leyenda + Live 7:30 PM", hora: "8:00 PM", plat: "Facebook + Live", obj: "COMUNIDAD", color: "#ef4444" },
  { dia: "Mie", pilar: "P4", pnm: "KANNGY a Camara", cont: "Grabacion contando mito/historia", hora: "1:00 PM", plat: "TikTok + Facebook", obj: "AUTORIDAD", color: "#3b82f6" },
  { dia: "Jue", pilar: "P5+P6", pnm: "Antes/Ahora + Live", cont: "Comparacion visual + Live 7:30 PM", hora: "12:00 PM", plat: "TikTok + FB + Live", obj: "NOSTALGIA", color: "#10b981" },
  { dia: "Vie", pilar: "P1", pnm: "Foto Antigua Animada", cont: "Foto historica con movimiento + musica", hora: "7:30 PM", plat: "TikTok + Facebook", obj: "VIRALIDAD", color: "#8b5cf6" },
  { dia: "Sab", pilar: "P3+P6", pnm: "Reel + Live", cont: "Reel reeditado + Live 8:00 PM", hora: "10:00 AM", plat: "TikTok + FB + Live", obj: "ALCANCE", color: "#f59e0b" },
  { dia: "Dom", pilar: "P2", pnm: "Mitos y Leyendas", cont: "Post texto + foto misteriosa", hora: "5:00 PM", plat: "Facebook", obj: "COMUNIDAD", color: "#ef4444" }
];

export function getCurrentMonday() {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split('T')[0];
}
