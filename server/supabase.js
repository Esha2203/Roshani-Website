import { createClient } from '@supabase/supabase-js';
import { config, isSupabaseConfigured } from './config.js';

/**
 * Server-side Supabase client using the service_role key.
 * NEVER expose SUPABASE_SERVICE_ROLE_KEY to the React/Vite frontend.
 */
export const supabase = isSupabaseConfigured
  ? createClient(config.supabase.url, config.supabase.serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;
