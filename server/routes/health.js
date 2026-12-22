import { Router } from 'express';
import { config, isSmtpConfigured, isSupabaseConfigured } from '../config.js';
import { getStorageMode } from '../store.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'roshani-technologies-api',
    environment: config.env,
    database: getStorageMode(),
    supabaseConfigured: isSupabaseConfigured,
    smtpConfigured: isSmtpConfigured,
    timestamp: new Date().toISOString(),
  });
});
