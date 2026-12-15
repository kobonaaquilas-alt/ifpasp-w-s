-- Keep the institutional portal data and RPC endpoints unavailable to anonymous table access.
-- Public diploma verification is the only intentionally anonymous RPC.
revoke all privileges on all tables in schema public from anon;
revoke all privileges on all sequences in schema public from anon;
revoke all privileges on all functions in schema public from anon;
revoke execute on all functions in schema public from public;

-- Internal helpers are callable by authenticated portal workflows only.
revoke all privileges on all functions in schema private from anon;
revoke execute on all functions in schema private from public;
grant execute on all functions in schema private to authenticated;

-- Public certificate lookup remains available without exposing the diploma tables.
grant execute on function public.verify_ifpasp_diploma(text) to anon;

-- Apply least-privilege defaults to objects created by the migration owner.
alter default privileges in schema public revoke all on tables from anon;
alter default privileges in schema public revoke all on sequences from anon;
alter default privileges in schema public revoke execute on functions from anon;
