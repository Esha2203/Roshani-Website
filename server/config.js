import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (raw) => {
  if (!raw) return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  frontendOrigins: parseOrigins(process.env.FRONTEND_ORIGIN),
  adminApiKey: process.env.ADMIN_API_KEY || '',
  supabase: {
    url: process.env.SUPABASE_URL || '',
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || process.env.SMTP_USER || '',
    notifyTo: process.env.CONTACT_NOTIFY_TO || 'roshani@roshani.net',
  },
};

export const isSupabaseConfigured = Boolean(
  config.supabase.url && config.supabase.serviceRoleKey
);

export const isSmtpConfigured = Boolean(
  config.smtp.host && config.smtp.user && config.smtp.pass && config.smtp.from
);
