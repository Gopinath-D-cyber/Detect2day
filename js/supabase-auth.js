/* Supabase Auth wrapper. Never place a service_role key in browser code. */
(function (global) {
  "use strict";
  const cfg = global.DETECT2DAY_SUPABASE || {};
  const sdk = global.supabase;
  const configured = Boolean(cfg.url && cfg.anonKey && sdk && sdk.createClient);
  const client = configured ? sdk.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
  global.Detect2nightAuth = {
    configured, client,
    async getSession() { if (!client) return null; const { data, error } = await client.auth.getSession(); if (error) throw error; return data.session; },
    async signIn(email, password) { if (!client) throw new Error("Supabase is not configured. Check js/supabase-config.js."); const { data, error } = await client.auth.signInWithPassword({ email, password }); if (error) throw error; return data; },
    async signUp(email, password) { if (!client) throw new Error("Supabase is not configured. Check js/supabase-config.js."); const { data, error } = await client.auth.signUp({ email, password }); if (error) throw error; return data; },
    async signOut() { if (!client) return; const { error } = await client.auth.signOut(); if (error) throw error; },
    onChange(callback) { if (client) return client.auth.onAuthStateChange((_event, session) => callback(session)); return null; }
  };
})(window);
