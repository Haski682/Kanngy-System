// KANNGY v10.4: Backend local — stateless, sin DB, listo para serverless
import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { cors } from 'hono/cors';
import apiRoutes from './routes/api.js';
import exportRoutes from './routes/export.js';

const app = new Hono();

app.use('/*', cors({
  origin: 'http://localhost:3000',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowHeaders: ['Content-Type']
}));

app.get('/api/health', (c) => c.json({
  success: true,
  data: { status: 'ok', version: '10.4.0', mode: 'stateless' }
}));

app.route('/api', apiRoutes);
app.route('/api/export', exportRoutes);

const port = 3001;
serve({ fetch: app.fetch, port }, () => {
  console.log(`\n  KANNGY Backend en http://localhost:${port}`);
  console.log(`  Modo: stateless (sin DB, sin APIs externas)`);
  console.log('');
});
