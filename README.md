# Detect2night

Static digital-forensics workspace with Supabase email/password authentication and per-user cloud persistence. Open through a local web server or deploy to Vercel (not by double-clicking `index.html`).

## Supabase setup
1. In Supabase, enable Authentication > Providers > Email.
2. Run `supabase-setup.sql` in Dashboard > SQL Editor. This creates `detect2night_user_data` and enables row-level security so each account can access only its own JSON workspace.
3. `js/supabase-config.js` contains the project URL and publishable/anon key. The publishable key is intended for browser use; never add a `service_role` key.
4. In Authentication > Users, create a test user, or use the app's Create new account button. If email confirmation is enabled, confirm the email before signing in.
5. Deploy the whole folder to Vercel.

## Data model
The app stores each user's cases, evidence, timeline, threats, phishing scan history and related workspace state as one JSONB document in `detect2night_user_data`. Supabase Auth identifies the user; RLS enforces ownership. The browser local store remains as a local cache/offline demo fallback.

## Notes
- Run the SQL setup before signing in.
- Existing sample records are copied into a user's cloud workspace the first time that user signs in.
- The lamp animation, existing UI, popups and forensic modules are retained.
- Notes/photos and lamp brightness that were already browser-local remain browser-local; the main investigation JSON state syncs to Supabase.
