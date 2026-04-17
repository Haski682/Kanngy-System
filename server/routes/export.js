// KANNGY v10.4: Generador PDF premium — stateless, render desde payload
import { Hono } from 'hono';
import PDFDocument from 'pdfkit';

const exportRouter = new Hono();

// ==========================================
// LAYOUT & DESIGN SYSTEM
// ==========================================
const PAGE_W = 595;
const PAGE_H = 842;
const M = 50;
const CW = PAGE_W - 2 * M;

const C = {
  brand: '#7c3aed',
  brandDark: '#5b21b6',
  brandLight: '#a78bfa',
  ink: '#0f172a',
  text: '#334155',
  textSoft: '#475569',
  muted: '#64748b',
  dim: '#94a3b8',
  line: '#e2e8f0',
  lineSoft: '#f1f5f9',
  cardBg: '#f8fafc',
  codeBg: '#0f172a',
  codeInk: '#e2e8f0',
  codeDim: '#94a3b8',
  white: '#ffffff'
};

const OBJ_COLORS = {
  VIRALIDAD: '#8b5cf6',
  COMUNIDAD: '#ef4444',
  AUTORIDAD: '#3b82f6',
  NOSTALGIA: '#10b981',
  ALCANCE: '#f59e0b'
};

const DIA_FULL_MAP = {
  Lun: 'Lunes', Mar: 'Martes', Mie: 'Miercoles',
  Jue: 'Jueves', Vie: 'Viernes', Sab: 'Sabado', Dom: 'Domingo'
};

const MESES_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const SEMANA_ORDINAL_ES = ['Primera','Segunda','Tercera','Cuarta','Quinta'];

// Convierte "YYYY-MM-DD" en etiquetas humanas explicitas
function formatWeekLabelBackend(iso) {
  if (!iso) return { full: '', range: '', ordinal: '', yearMonthDay: '', short: '' };
  const parts = iso.split('-');
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const mesName = MESES_ES[month];
  let firstMonday = 1;
  const firstDow = new Date(year, month, 1).getDay();
  if (firstDow !== 1) firstMonday = 1 + ((8 - firstDow) % 7);
  let weekNum = (day < firstMonday) ? 1 : Math.floor((day - firstMonday) / 7) + 1;
  const ordinal = SEMANA_ORDINAL_ES[weekNum - 1] || (weekNum + 'a');
  const endDate = new Date(year, month, day + 6);
  const endDay = endDate.getDate();
  const endMonth = endDate.getMonth();
  const endMesName = MESES_ES[endMonth];
  const range = endMonth === month
    ? 'Del ' + day + ' al ' + endDay + ' de ' + mesName + ' ' + year
    : 'Del ' + day + ' de ' + mesName + ' al ' + endDay + ' de ' + endMesName + ' ' + year;
  return {
    full: 'Semana del ' + day + ' de ' + mesName + ' de ' + year,
    range: range,
    ordinal: ordinal + ' semana de ' + mesName,
    yearMonthDay: year + ' ' + mesName.toUpperCase() + ' ' + day,
    short: day + ' ' + mesName.substring(0, 3) + ' ' + year
  };
}

// ==========================================
// PRIMITIVES — drawing helpers
// ==========================================
function rect(doc, x, y, w, h, fill) {
  doc.save().rect(x, y, w, h).fill(fill).restore();
}

function roundRect(doc, x, y, w, h, r, fill, stroke) {
  doc.save().roundedRect(x, y, w, h, r);
  if (fill && stroke) {
    doc.fillAndStroke(fill, stroke);
  } else if (fill) {
    doc.fill(fill);
  } else if (stroke) {
    doc.lineWidth(0.5).stroke(stroke);
  }
  doc.restore();
}

function hLine(doc, x1, x2, y, color, weight) {
  doc.save().strokeColor(color || C.line).lineWidth(weight || 0.5)
    .moveTo(x1, y).lineTo(x2, y).stroke().restore();
}

function setFont(doc, size, bold) {
  doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(size);
}

function textHeight(doc, text, w, size, font) {
  doc.font(font || 'Helvetica').fontSize(size);
  return doc.heightOfString(text, { width: w });
}

// Pill badge with bold text — returns width
function badge(doc, x, y, text, bg, fg) {
  setFont(doc, 8, true);
  const pad = 7;
  const w = doc.widthOfString(text) + pad * 2;
  const h = 16;
  roundRect(doc, x, y, w, h, 4, bg);
  doc.fillColor(fg || C.white).text(text, x + pad, y + 4);
  return w;
}

// Neutral chip — returns width
function chip(doc, x, y, text) {
  setFont(doc, 8, false);
  const pad = 6;
  const w = doc.widthOfString(text) + pad * 2;
  const h = 16;
  roundRect(doc, x, y, w, h, 8, C.lineSoft, C.line);
  doc.fillColor(C.textSoft).text(text, x + pad, y + 4);
  return w;
}

// Row of mixed items [{type:'badge'|'chip', text, bg, fg}] — auto-wraps
function metaRow(doc, items, x, y, maxW) {
  let cx = x, cy = y;
  const gap = 6;
  const lineH = 22;
  for (const it of items) {
    setFont(doc, 8, it.type === 'badge');
    const pad = it.type === 'badge' ? 7 : 6;
    const w = doc.widthOfString(it.text) + pad * 2;
    if (cx + w > x + maxW) { cx = x; cy += lineH; }
    if (it.type === 'badge') badge(doc, cx, cy, it.text, it.bg, it.fg);
    else chip(doc, cx, cy, it.text);
    cx += w + gap;
  }
  return cy + lineH;
}

// Section title — small uppercase eyebrow
function sectionTitle(doc, x, y, text, color) {
  setFont(doc, 8, true);
  doc.fillColor(color || C.brand).text(text.toUpperCase(), x, y, { characterSpacing: 1 });
  return y + 14;
}

// KANNGY v10.4: Altura reservada para el footer (desde bottom de pagina)
const FOOTER_RESERVED_H = 60;

// Page footer — branding, page number, date
// Dibuja un fondo blanco opaco primero para garantizar que tape cualquier contenido
function drawFooter(doc, pdfData, pageNum, totalPages) {
  const y = PAGE_H - 30;
  // Fondo blanco opaco que cubre toda la zona del footer (defensa contra overlap)
  rect(doc, 0, PAGE_H - FOOTER_RESERVED_H, PAGE_W, FOOTER_RESERVED_H, C.white);
  hLine(doc, M, PAGE_W - M, y - 8, C.line);
  setFont(doc, 8, false);
  doc.fillColor(C.dim);
  doc.text(pdfData.meta.brand + ' · Content Engine ' + pdfData.meta.version, M, y, { width: CW, align: 'left' });
  doc.text(pdfData.generatedDate, M, y, { width: CW, align: 'center' });
  if (totalPages) {
    doc.text(pageNum + ' / ' + totalPages, M, y, { width: CW, align: 'right' });
  }
}

// ==========================================
// COMPONENT: Code block (for prompts)
// Manually splits content across pages so each page keeps the dark background.
// Returns the actual Y after rendering.
// ==========================================
function wrapLines(doc, content, maxWidth, fontSize) {
  // Respect existing newlines AND wrap within maxWidth
  doc.font('Courier').fontSize(fontSize);
  const paragraphs = content.split('\n');
  const lines = [];
  for (const para of paragraphs) {
    if (para.length === 0) { lines.push(''); continue; }
    const words = para.split(/\s+/);
    let current = '';
    for (const word of words) {
      const test = current ? current + ' ' + word : word;
      const testW = doc.widthOfString(test);
      if (testW > maxWidth && current) {
        lines.push(current);
        current = word;
      } else if (testW > maxWidth && !current) {
        // word itself is too long — hard-break it by char
        let chunk = '';
        for (const ch of word) {
          if (doc.widthOfString(chunk + ch) > maxWidth) {
            lines.push(chunk);
            chunk = ch;
          } else { chunk += ch; }
        }
        current = chunk;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function renderCodeBlock(doc, title, content, x, y, w, accentColor) {
  const padding = 14;
  const titleH = 28;
  const fontSize = 8;
  const lineGap = 2;
  const lineH = fontSize + lineGap + 2;
  // KANNGY v10.4: bottom segura deja margen al footer (60px reservados + 20px gap)
  const PAGE_BOTTOM = PAGE_H - FOOTER_RESERVED_H - 20;
  const PAGE_TOP = M;
  const MIN_FIRST = 80; // need at least title + ~4 lines

  // Page break if title + min content wouldn't fit
  if (y + titleH + MIN_FIRST > PAGE_BOTTOM) {
    doc.addPage();
    y = PAGE_TOP;
  }

  // Title bar on first page
  rect(doc, x, y, w, titleH, accentColor || C.brand);
  setFont(doc, 9, true);
  doc.fillColor(C.white).text(title, x + padding, y + 9);
  y += titleH;

  // Wrap content into lines
  const lines = wrapLines(doc, content, w - padding * 2, fontSize);

  let idx = 0;
  let curY = y;
  let firstChunk = true;

  while (idx < lines.length) {
    const avail = PAGE_BOTTOM - curY - padding * 2;
    const fitsN = Math.max(1, Math.floor(avail / lineH));
    const take = Math.min(fitsN, lines.length - idx);
    const pageText = lines.slice(idx, idx + take).join('\n');
    const blockH = take * lineH + padding * 2;

    // Dark background for this chunk
    rect(doc, x, curY, w, blockH, C.codeBg);
    doc.font('Courier').fontSize(fontSize).fillColor(C.codeInk);
    doc.text(pageText, x + padding, curY + padding, { width: w - padding * 2, lineGap, lineBreak: false });

    idx += take;
    curY += blockH;

    if (idx < lines.length) {
      // More content — new page with a small accent stripe for continuity
      doc.addPage();
      curY = PAGE_TOP;
      rect(doc, x, curY, w, 3, accentColor || C.brand);
      curY += 10;
      firstChunk = false;
    }
  }

  return curY;
}

// ==========================================
// NORMALIZATION — turn raw payload into pdfData
// ==========================================
function buildPdfData(payload) {
  const meta = Object.assign({
    brand: 'KANNGY',
    city: 'Guamo, Tolima',
    goal: 'De 29K a 50K seguidores',
    preparedBy: 'Estratega KANNGY',
    version: 'v10.4'
  }, payload.meta || {});

  const days = (payload.days || []).map(d => ({
    dayIndex: d.dayIndex,
    dia: d.dia || 'Dia',
    diaFull: d.diaFull || DIA_FULL_MAP[d.dia] || d.dia,
    pilar: d.pilar || '',
    nombre: d.nombre || '',
    contenido: d.contenido || '',
    hora: d.hora || '',
    plataformas: d.plataformas || '',
    plataformasList: (d.plataformas || '').split('+').map(s => s.trim()).filter(Boolean),
    objetivo: (d.objetivo || '').toUpperCase(),
    objColor: OBJ_COLORS[(d.objetivo || '').toUpperCase()] || d.color || C.brand,
    pilarColor: d.color || C.brand,
    hasLive: !!d.hasLive,
    claudePrompt: d.claudePrompt || '',
    imagePrompt: d.imagePrompt || '',
    imageSceneName: d.imageSceneName || '',
    imageSceneLocation: d.imageSceneLocation || '',
    animationPrompt: d.animationPrompt || ''
  }));

  const now = new Date();
  return {
    weekStart: payload.week_start,
    weekLabel: formatWeekLabelBackend(payload.week_start),
    meta: meta,
    trends: payload.trends || [],
    days: days,
    generatedDate: now.toLocaleDateString('es-CO'),
    generatedTime: now.toLocaleTimeString('es-CO')
  };
}

// ==========================================
// PAGE: Cover
// ==========================================
function renderCover(doc, pdfData) {
  // Full-page gradient band (top 60%)
  rect(doc, 0, 0, PAGE_W, 520, C.ink);
  rect(doc, 0, 0, PAGE_W, 6, C.brand);

  // Small brand eyebrow
  setFont(doc, 10, true);
  doc.fillColor(C.brandLight)
    .text(pdfData.meta.brand.toUpperCase(), 0, 90, { width: PAGE_W, align: 'center', characterSpacing: 4 });

  // Main title
  setFont(doc, 48, true);
  doc.fillColor(C.white)
    .text('Plan de Ejecucion', 0, 130, { width: PAGE_W, align: 'center' });
  doc.fillColor(C.brandLight)
    .text('Semanal', 0, 180, { width: PAGE_W, align: 'center' });

  // Decorative line
  const lineY = 250;
  doc.save().strokeColor(C.brandLight).lineWidth(2)
    .moveTo(PAGE_W / 2 - 30, lineY).lineTo(PAGE_W / 2 + 30, lineY).stroke().restore();

  // Subtitle
  setFont(doc, 12, false);
  doc.fillColor('#cbd5e1')
    .text('Ficha operativa para la produccion y publicacion', 0, 270, { width: PAGE_W, align: 'center' });

  // Week pill — label explicito "YYYY MES DD"
  const wl = pdfData.weekLabel;
  const weekLabel = wl.yearMonthDay.toUpperCase();
  setFont(doc, 11, true);
  const wpad = 18;
  const ww = doc.widthOfString(weekLabel) + wpad * 2;
  const wx = (PAGE_W - ww) / 2;
  roundRect(doc, wx, 320, ww, 32, 16, C.brand);
  doc.fillColor(C.white).text(weekLabel, wx + wpad, 330);

  // Ordinal subtitle
  setFont(doc, 11, false);
  doc.fillColor('#cbd5e1')
    .text(wl.ordinal, 0, 365, { width: PAGE_W, align: 'center' });

  // Range
  setFont(doc, 10, false);
  doc.fillColor('#94a3b8')
    .text(wl.range, 0, 385, { width: PAGE_W, align: 'center' });

  // Days count
  setFont(doc, 10, false);
  doc.fillColor('#64748b')
    .text(pdfData.days.length + ' dias incluidos en este plan', 0, 410, { width: PAGE_W, align: 'center' });

  // Metadata block (bottom section, white bg)
  const metaY = 580;
  rect(doc, M, metaY, CW, 180, C.cardBg);
  roundRect(doc, M, metaY, CW, 180, 6, null, C.line);

  // Grid: 2x3
  const rows = [
    [{ label: 'CIUDAD', value: pdfData.meta.city }, { label: 'META', value: pdfData.meta.goal }],
    [{ label: 'PREPARADO POR', value: pdfData.meta.preparedBy }, { label: 'GENERADO', value: pdfData.generatedDate + '  ·  ' + pdfData.generatedTime }],
    [{ label: 'VERSION', value: pdfData.meta.version }, { label: 'DIAS', value: pdfData.days.length + ' dias seleccionados' }]
  ];
  const rowH = 55;
  const colW = CW / 2;
  rows.forEach((row, ri) => {
    row.forEach((cell, ci) => {
      const cx = M + ci * colW + 18;
      const cy = metaY + 18 + ri * rowH;
      setFont(doc, 7, true);
      doc.fillColor(C.dim).text(cell.label, cx, cy, { characterSpacing: 1 });
      setFont(doc, 11, false);
      doc.fillColor(C.ink).text(cell.value, cx, cy + 14, { width: colW - 30 });
    });
  });

  // Footer band
  rect(doc, 0, PAGE_H - 40, PAGE_W, 40, C.ink);
  setFont(doc, 9, false);
  doc.fillColor('#94a3b8')
    .text('Documento confidencial · Uso interno', 0, PAGE_H - 28, { width: PAGE_W, align: 'center' });
}

// ==========================================
// PAGE: Weekly summary
// ==========================================
function renderWeeklySummary(doc, pdfData) {
  doc.addPage();

  // Header band
  rect(doc, 0, 0, PAGE_W, 70, C.ink);
  setFont(doc, 7, true);
  doc.fillColor(C.brandLight)
    .text('01 · RESUMEN', M, 22, { characterSpacing: 2 });
  setFont(doc, 22, true);
  doc.fillColor(C.white).text('Vision general de la semana', M, 36);

  let y = 90;

  // Week label explicito
  const wlSum = pdfData.weekLabel;
  roundRect(doc, M, y, CW, 50, 6, C.cardBg, C.line);
  setFont(doc, 7, true);
  doc.fillColor(C.dim).text('SEMANA', M + 18, y + 10, { characterSpacing: 1 });
  setFont(doc, 14, true);
  doc.fillColor(C.ink).text(wlSum.yearMonthDay, M + 18, y + 21);
  setFont(doc, 9, false);
  doc.fillColor(C.textSoft).text(wlSum.ordinal + '  ·  ' + wlSum.range, M + 18, y + 37);
  y += 60;

  // Intro text
  setFont(doc, 10, false);
  doc.fillColor(C.textSoft)
    .text('Radiografia rapida de los ' + pdfData.days.length + ' dias seleccionados. Cada fila presenta el pilar, horario, plataformas y objetivo del contenido.', M, y, { width: CW });
  y = doc.y + 18;

  // Table header
  const rowH = 36;
  const cols = [
    { label: 'DIA', x: M + 12, w: 70 },
    { label: 'PILAR', x: M + 85, w: 50 },
    { label: 'OBJETIVO', x: M + 140, w: 95 },
    { label: 'HORA', x: M + 240, w: 55 },
    { label: 'PLATAFORMA', x: M + 300, w: 100 },
    { label: 'CONTENIDO', x: M + 405, w: 90 }
  ];

  rect(doc, M, y, CW, 26, C.ink);
  setFont(doc, 7, true);
  doc.fillColor(C.brandLight);
  cols.forEach(c => doc.text(c.label, c.x, y + 9, { width: c.w, characterSpacing: 1 }));
  y += 26;

  // Rows
  pdfData.days.forEach((d, i) => {
    // Alternating row bg
    if (i % 2 === 0) rect(doc, M, y, CW, rowH, C.lineSoft);
    // Pilar color stripe at left
    rect(doc, M, y, 4, rowH, d.pilarColor);

    // DIA
    setFont(doc, 11, true);
    doc.fillColor(C.ink).text(d.diaFull, cols[0].x, y + 8, { width: cols[0].w });
    setFont(doc, 8, false);
    doc.fillColor(C.muted).text(d.dia, cols[0].x, y + 22, { width: cols[0].w });

    // PILAR badge
    setFont(doc, 8, true);
    const pw = doc.widthOfString(d.pilar) + 14;
    roundRect(doc, cols[1].x, y + 10, pw, 16, 4, d.pilarColor);
    doc.fillColor(C.white).text(d.pilar, cols[1].x + 7, y + 14);

    // OBJETIVO badge
    const ow = doc.widthOfString(d.objetivo) + 14;
    roundRect(doc, cols[2].x, y + 10, ow, 16, 4, d.objColor);
    doc.fillColor(C.white).text(d.objetivo, cols[2].x + 7, y + 14);

    // HORA
    setFont(doc, 9, false);
    doc.fillColor(C.text).text(d.hora, cols[3].x, y + 13, { width: cols[3].w });

    // PLATAFORMA
    doc.fillColor(C.text).text(d.plataformas, cols[4].x, y + 13, { width: cols[4].w });

    // CONTENIDO
    doc.fillColor(C.textSoft).text(d.nombre, cols[5].x, y + 13, { width: cols[5].w, ellipsis: true });

    hLine(doc, M, PAGE_W - M, y + rowH, C.line, 0.3);
    y += rowH;
  });

  // Legend
  y += 20;
  setFont(doc, 7, true);
  doc.fillColor(C.dim).text('LEYENDA DE OBJETIVOS', M, y, { characterSpacing: 1 });
  y += 14;
  let lx = M;
  Object.entries(OBJ_COLORS).forEach(([name, color]) => {
    setFont(doc, 8, true);
    const bw = doc.widthOfString(name) + 14;
    if (lx + bw > PAGE_W - M) { lx = M; y += 22; }
    roundRect(doc, lx, y, bw, 16, 4, color);
    doc.fillColor(C.white).text(name, lx + 7, y + 4);
    lx += bw + 8;
  });

  // Trends (if any)
  if (pdfData.trends && pdfData.trends.length > 0) {
    y += 40;
    setFont(doc, 7, true);
    doc.fillColor(C.dim).text('TRENDS ACTIVOS DE LA SEMANA', M, y, { characterSpacing: 1 });
    y += 14;
    let tx = M;
    pdfData.trends.forEach(t => {
      setFont(doc, 8, false);
      const tw = doc.widthOfString(t) + 14;
      if (tx + tw > PAGE_W - M) { tx = M; y += 22; }
      roundRect(doc, tx, y, tw, 16, 8, C.lineSoft, C.line);
      doc.fillColor(C.textSoft).text(t, tx + 7, y + 4);
      tx += tw + 6;
    });
  }
}

// ==========================================
// PAGE: Day — Ficha de ejecucion
// ==========================================
function renderDayPage(doc, d, idx) {
  doc.addPage();

  // HEADER — colored band with pilar color
  rect(doc, 0, 0, PAGE_W, 110, d.pilarColor);
  rect(doc, 0, 110, PAGE_W, 4, C.ink);

  // Eyebrow
  setFont(doc, 7, true);
  doc.fillColor(C.white, 0.7)
    .text((idx + 2).toString().padStart(2, '0') + ' · FICHA DEL DIA', M, 24, { characterSpacing: 2 });

  // Day title
  setFont(doc, 32, true);
  doc.fillColor(C.white, 1).text(d.diaFull, M, 40);

  // Subtitle (nombre)
  setFont(doc, 12, false);
  doc.fillColor(C.white, 0.85).text(d.nombre, M, 80);

  // Meta badges row (right side of header)
  const metaItems = [
    { type: 'badge', text: d.pilar, bg: C.white, fg: d.pilarColor },
    { type: 'badge', text: d.objetivo, bg: d.objColor, fg: C.white },
    { type: 'badge', text: d.hora, bg: C.ink, fg: C.white }
  ];
  if (d.hasLive) metaItems.push({ type: 'badge', text: 'LIVE', bg: '#dc2626', fg: C.white });

  let y = 140;

  // Platforms chips
  if (d.plataformasList && d.plataformasList.length > 0) {
    let cx = M;
    setFont(doc, 8, true);
    doc.fillColor(C.dim).text('PLATAFORMAS', M, y, { characterSpacing: 1 });
    y += 14;
    d.plataformasList.forEach(p => {
      setFont(doc, 9, true);
      const pw = doc.widthOfString(p) + 16;
      roundRect(doc, cx, y, pw, 20, 10, C.lineSoft, C.line);
      doc.fillColor(C.ink).text(p, cx + 8, y + 5);
      cx += pw + 6;
    });
    y += 32;
  }

  // Meta badges
  y = metaRow(doc, metaItems, M, y, CW);
  y += 8;

  // CONTENT CARD
  hLine(doc, M, PAGE_W - M, y, C.line);
  y += 16;
  sectionTitle(doc, M, y, 'Contenido del dia', C.brand);
  y += 18;

  // Card
  const cardH = 70;
  roundRect(doc, M, y, CW, cardH, 6, C.cardBg, C.line);
  setFont(doc, 11, false);
  doc.fillColor(C.text).text(d.contenido, M + 18, y + 16, { width: CW - 36, lineGap: 3 });
  y += cardH + 18;

  // EXECUTION TIMELINE
  y = sectionTitle(doc, M, y, 'Flujo de ejecucion', C.brand);
  y += 8;

  const steps = buildExecutionSteps(d);
  y = renderExecutionSteps(doc, steps, M, y, d);

  // CHECKLIST
  y += 20;
  if (y > PAGE_H - FOOTER_RESERVED_H - 120) { doc.addPage(); y = M + 10; }
  y = renderChecklist(doc, M, y);
}

// ==========================================
// SECTION: Execution timeline
// ==========================================
function buildExecutionSteps(d) {
  return [
    { n: 1, title: 'Generar pieza con tu IA', tool: 'Tu chat IA favorita', desc: 'Copia el prompt KANNGY y pegalo en tu chat IA favorita. Te devuelve las 15 secciones completas listas para producir.' },
    { n: 2, title: 'Generar imagen', tool: 'Gemini / Nano Banana Pro', desc: 'Toma la seccion PROMPT IMAGEN 9:16. Pegala en el generador con o sin foto de referencia del lugar.' },
    { n: 3, title: 'Animar imagen', tool: 'Kling AI', desc: 'Sube la imagen generada + el PROMPT ANIMACION. Video 5-8s, micro-movimiento sutil, sin morphing.' },
    { n: 4, title: 'Editar y publicar', tool: 'CapCut · ' + (d.plataformas || 'TikTok + FB'), desc: 'Subtitulos del guion, musica sugerida. Publicar a las ' + (d.hora || '12:00 PM') + '.' },
    { n: 5, title: 'Story + responder', tool: 'Stories · App KANNGY', desc: 'Story adelanto 1h antes. Responder comentarios en las primeras 2 horas multiplica el alcance.' }
  ];
}

function renderExecutionSteps(doc, steps, x, y, d) {
  const rowH = 50;
  const numSize = 28;
  // KANNGY v10.4: respetar el footer al paginar
  const PAGE_BOTTOM = PAGE_H - FOOTER_RESERVED_H - 10;
  let curY = y;

  steps.forEach((s, i) => {
    // Si no entra la fila actual, agrega pagina
    if (curY + rowH > PAGE_BOTTOM) {
      doc.addPage();
      curY = M + 10;
    }

    const baseY = curY;

    // Vertical connector line (solo si el siguiente tambien entra en esta pagina)
    if (i < steps.length - 1 && curY + rowH * 2 <= PAGE_BOTTOM) {
      doc.save().strokeColor(C.line).lineWidth(1)
        .moveTo(x + numSize / 2, baseY + numSize)
        .lineTo(x + numSize / 2, baseY + rowH + 4).stroke().restore();
    }

    // Number circle
    doc.save().circle(x + numSize / 2, baseY + numSize / 2, numSize / 2).fill(d.pilarColor);
    setFont(doc, 12, true);
    doc.fillColor(C.white);
    const nw = doc.widthOfString(s.n.toString());
    doc.text(s.n.toString(), x + numSize / 2 - nw / 2, baseY + 8);
    doc.restore();

    // Title
    setFont(doc, 11, true);
    doc.fillColor(C.ink).text(s.title, x + numSize + 14, baseY + 4);

    // Description
    setFont(doc, 9, false);
    doc.fillColor(C.textSoft).text(s.desc, x + numSize + 14, baseY + 19, { width: CW - numSize - 14, lineGap: 1 });

    // Tool chip (right)
    setFont(doc, 8, true);
    const tw = doc.widthOfString(s.tool) + 14;
    roundRect(doc, x + CW - tw, baseY + 2, tw, 16, 4, C.lineSoft, C.line);
    doc.fillColor(d.pilarColor).text(s.tool, x + CW - tw + 7, baseY + 6);

    curY += rowH;
  });

  return curY;
}

// ==========================================
// SECTION: Checklist
// ==========================================
function renderChecklist(doc, x, y) {
  y = sectionTitle(doc, x, y, 'Checklist del dia', C.brand);
  y += 8;

  const items = [
    'Contenido generado con tu IA',
    'Imagen generada',
    'Imagen animada en Kling',
    'Video editado en CapCut',
    'Publicado en plataformas',
    'Story de adelanto subida',
    'Comentarios respondidos (primeras 2h)'
  ];

  // 2 columns
  const colW = CW / 2 - 10;
  const rowH = 22;
  items.forEach((it, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = x + col * (colW + 20);
    const cy = y + row * rowH;

    // Checkbox
    roundRect(doc, cx, cy + 2, 12, 12, 2, C.white, C.line);

    // Text
    setFont(doc, 9, false);
    doc.fillColor(C.text).text(it, cx + 20, cy + 4, { width: colW - 20 });
  });

  return y + Math.ceil(items.length / 2) * rowH;
}

// ==========================================
// PAGE: Day — Prompts (secondary page per day)
// ==========================================
function renderDayPrompts(doc, d, idx) {
  doc.addPage();

  // Header
  rect(doc, 0, 0, PAGE_W, 70, C.ink);
  setFont(doc, 7, true);
  doc.fillColor(C.brandLight)
    .text((idx + 2).toString().padStart(2, '0') + 'B · MATERIAL DE EJECUCION', M, 22, { characterSpacing: 2 });
  setFont(doc, 20, true);
  doc.fillColor(C.white).text(d.diaFull + ' · Prompts', M, 36);

  let y = 100;

  // Intro
  setFont(doc, 9, false);
  doc.fillColor(C.textSoft).text(
    'Prompts listos para copiar y pegar. Cada bloque esta optimizado con las reglas KANNGY y restricciones del Guamo.',
    M, y, { width: CW }
  );
  y += 30;

  // 1. AI prompt
  if (d.claudePrompt) {
    y = renderCodeBlock(doc, '1. PROMPT PARA TU IA  ·  pegalo en tu chat IA favorita', d.claudePrompt, M, y, CW, C.brand);
    y += 14;
  }

  // 2. Image prompt
  if (d.imagePrompt) {
    const imgTitle = '2. PROMPT DE IMAGEN 9:16  ·  ' + (d.imageSceneName || 'escena sugerida');
    y = renderCodeBlock(doc, imgTitle, d.imagePrompt, M, y, CW, '#3b82f6');
    y += 14;
  }

  // 3. Animation prompt
  if (d.animationPrompt) {
    y = renderCodeBlock(doc, '3. PROMPT DE ANIMACION  ·  pega en kling ai', d.animationPrompt, M, y, CW, '#f59e0b');
    y += 14;
  }

  // Scene reference note
  if (d.imageSceneLocation) {
    if (y > PAGE_H - FOOTER_RESERVED_H - 60) { doc.addPage(); y = M; }
    roundRect(doc, M, y, CW, 50, 6, C.cardBg, C.line);
    setFont(doc, 7, true);
    doc.fillColor(C.dim).text('ESCENA DE REFERENCIA', M + 16, y + 12, { characterSpacing: 1 });
    setFont(doc, 10, false);
    doc.fillColor(C.text).text(d.imageSceneName + ' · ' + d.imageSceneLocation, M + 16, y + 26, { width: CW - 32 });
  }
}

// ==========================================
// PAGE: Back cover
// ==========================================
function renderBackCover(doc, pdfData) {
  doc.addPage();

  // Full dark bg
  rect(doc, 0, 0, PAGE_W, PAGE_H, C.ink);

  // Centered content
  setFont(doc, 10, true);
  doc.fillColor(C.brandLight)
    .text(pdfData.meta.brand.toUpperCase(), 0, 300, { width: PAGE_W, align: 'center', characterSpacing: 4 });

  setFont(doc, 20, true);
  doc.fillColor(C.white).text('Content Engine', 0, 325, { width: PAGE_W, align: 'center' });

  // Decorative line
  doc.save().strokeColor(C.brandLight).lineWidth(2)
    .moveTo(PAGE_W / 2 - 25, 370).lineTo(PAGE_W / 2 + 25, 370).stroke().restore();

  setFont(doc, 10, false);
  doc.fillColor('#cbd5e1')
    .text('Guamo, Tolima · Colombia', 0, 390, { width: PAGE_W, align: 'center' });

  // Generated info
  setFont(doc, 9, false);
  doc.fillColor('#64748b')
    .text('Generado el ' + pdfData.generatedDate + ' a las ' + pdfData.generatedTime, 0, 440, { width: PAGE_W, align: 'center' });

  setFont(doc, 8, false);
  doc.fillColor('#475569')
    .text(pdfData.meta.version, 0, 460, { width: PAGE_W, align: 'center' });
}

// ==========================================
// FOOTER PASS — add page numbers after all content
// ==========================================
function applyFooters(doc, pdfData) {
  const range = doc.bufferedPageRange();
  const total = range.count;
  for (let i = range.start; i < range.start + total; i++) {
    doc.switchToPage(i);
    // Skip cover & back cover footer decoration — they have their own design
    const isCover = (i === range.start);
    const isBack = (i === range.start + total - 1);
    if (!isCover && !isBack) {
      drawFooter(doc, pdfData, i - range.start, total - 2);
    }
  }
}

// ==========================================
// ENDPOINT
// ==========================================
exportRouter.post('/plan-pdf', async (c) => {
  try {
    const body = await c.req.json();

    if (!body.week_start) {
      return c.json({ success: false, error: 'week_start requerido' }, 400);
    }
    if (!body.days || !Array.isArray(body.days) || body.days.length === 0) {
      return c.json({ success: false, error: 'days requerido (array con al menos 1 dia)' }, 400);
    }

    const pdfData = buildPdfData(body);

    const pdfBuffer = await new Promise((resolve, reject) => {
      setImmediate(() => {
        try {
          const doc = new PDFDocument({
            size: 'A4',
            margin: 0,
            bufferPages: true,
            info: {
              Title: 'KANNGY Plan Semanal ' + pdfData.weekStart,
              Author: pdfData.meta.preparedBy,
              Subject: 'Plan de Ejecucion Semanal',
              Keywords: 'KANNGY, Guamo, Tolima, contenido, social media'
            }
          });
          const chunks = [];
          doc.on('data', chunk => chunks.push(chunk));
          doc.on('end', () => resolve(Buffer.concat(chunks)));
          doc.on('error', err => reject(err));

          // RENDER PIPELINE
          renderCover(doc, pdfData);
          renderWeeklySummary(doc, pdfData);
          pdfData.days.forEach((d, i) => {
            renderDayPage(doc, d, i);
            renderDayPrompts(doc, d, i);
          });
          renderBackCover(doc, pdfData);

          // Apply footers with page numbers
          applyFooters(doc, pdfData);

          doc.end();
        } catch (err) {
          reject(err);
        }
      });
    });

    return new Response(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="KANNGY-Plan-' + pdfData.weekStart + '.pdf"',
        'Content-Length': String(pdfBuffer.byteLength),
        'Cache-Control': 'no-store'
      }
    });
  } catch (e) {
    return c.json({ success: false, error: e.message }, 500);
  }
});

export default exportRouter;
