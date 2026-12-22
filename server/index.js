import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config, isSmtpConfigured, isSupabaseConfigured } from './config.js';
import { contentRouter } from './routes/content.js';
import { healthRouter } from './routes/health.js';
import { inquiriesRouter } from './routes/inquiries.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server / curl requests without an Origin header
      if (!origin) return callback(null, true);
      if (config.frontendOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed by CORS policy.`));
    },
    methods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
  })
);

app.use(express.json({ limit: '16kb' }));

// API routes
app.use('/api/health', healthRouter);
app.use('/api/content', contentRouter);
app.use('/api/inquiries', inquiriesRouter);

// API 404 handler (Express 4 & 5 compatible)
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Serve production Vite build when dist/ is present
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    return res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

// Centralized error handler
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload is too large.' });
  }
  if (err?.message?.includes('not allowed by CORS')) {
    return res.status(403).json({ error: err.message });
  }

  const statusCode = err?.statusCode || 500;
  if (statusCode >= 500) {
    console.error('[server] Unhandled error:', err);
  }
  return res.status(statusCode).json({
    error: statusCode >= 500 ? 'Internal server error.' : err.message,
  });
});

app.listen(config.port, () => {
  console.log(`[api] Roshani Technologies server running at http://localhost:${config.port}`);
  console.log(
    `[api] Environment: ${config.env} | Database: ${
      isSupabaseConfigured ? 'supabase' : 'local_json (set SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY in .env)'
    } | SMTP configured: ${isSmtpConfigured}`
  );
});
