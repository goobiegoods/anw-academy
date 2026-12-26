-- Lock down every table in the public schema, including the tables the
-- hinges and lesson_study migrations add and Prisma's _prisma_migrations.
-- The app reads and writes through server-side Prisma only (no supabase.from
-- calls; storage uses its own schema), so the browser-facing Data API roles
-- need no access. Run AFTER `prisma migrate deploy`, as the database owner.
-- Safe to run more than once.
BEGIN;
DO $$
DECLARE t record;
BEGIN
  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.tablename);
    EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon, authenticated', t.tablename);
  END LOOP;
END $$;
-- Tables created later in public start with no access for the browser roles.
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;
COMMIT;

-- Check: every row below should show rowsecurity = true.
-- SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public' ORDER BY 1;
