// KANNGY v10.4: API endpoints stateless (sin SQLite, listos para serverless)
import { Hono } from 'hono';
import { CAL, getCurrentMonday } from '../constants.js';

const api = new Hono();

// POST /api/generate-week — Devuelve plantillas de la semana (en memoria)
api.post('/generate-week', async (c) => {
  try {
    const body = await c.req.json().catch(() => ({}));
    const weekStart = body.week_start || getCurrentMonday();
    const trends = body.trends || [
      "audios nostalgicos TikTok",
      "historias de abuela",
      "retos de pueblo"
    ];

    const pieces = CAL.map((calItem, idx) => ({
      id: idx + 1,
      dia: calItem.dia,
      pilar: calItem.pilar,
      nombre: calItem.pnm,
      contenido: calItem.cont,
      hora: calItem.hora,
      plataformas: calItem.plat,
      objetivo: calItem.obj,
      trends: trends,
      secciones: {
        idea: "", hook: "", guion: "", postFb: "", descTiktok: "", cta: "",
        hashtags: "", musica: "", adaptacion: "", promptImagen: "",
        promptAnimacion: "", edicion: "", story: "",
        guionLive: calItem.pilar.includes("P6") ? "" : null,
        checklist: ""
      },
      estado: "plantilla"
    }));

    return c.json({
      success: true,
      data: { week: weekStart, count: pieces.length, pieces: pieces }
    });
  } catch (e) {
    return c.json({ success: false, error: e.message }, 500);
  }
});

export default api;
