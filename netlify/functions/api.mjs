// KANNGY v10.4: Netlify Function que monta la app Hono
// Este archivo es el unico entry point en produccion; reusa las rutas de server/
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import apiRoutes from '../../server/routes/api.js';
import exportRoutes from '../../server/routes/export.js';

const app = new Hono();

app.use('/api/*', cors());

app.get('/api/health', (c) => c.json({
  success: true,
  data: { status: 'ok', version: '10.4.0', mode: 'netlify-serverless' }
}));

app.route('/api', apiRoutes);
app.route('/api/export', exportRoutes);

// Netlify Functions v2: handler fetch-compatible
export default async (request) => {
  return app.fetch(request);
};

// Netlify v2 config: captura /api/* automaticamente sin redirect
export const config = {
  path: '/api/*'
};
