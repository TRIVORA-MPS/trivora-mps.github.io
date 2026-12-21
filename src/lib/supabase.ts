import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SITE_CONFIG } from '../config/site';

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(SITE_CONFIG.supabase.url && SITE_CONFIG.supabase.anonKey);
}

/**
 * Returns a lazy singleton Supabase client using public anon credentials only.
 * Never place service_role keys in frontend code.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SITE_CONFIG.supabase.url, SITE_CONFIG.supabase.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return cachedClient;
}
