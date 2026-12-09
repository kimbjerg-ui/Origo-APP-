-- Origo · sikkerhedstjek af databasen. KUN LÆSNING: ændrer intet.
-- Kør hver blok for sig i Supabase → SQL Editor. Send mig resultaterne, så retter vi det, der er galt.

-- 1) Tabeller UDEN Row Level Security. Skal være tom (ingen rækker).
select schemaname, tablename
from pg_tables
where schemaname = 'public' and not rowsecurity;

-- 2) Tabeller MED RLS men UDEN nogen regel (så er de låst helt, og appen virker ikke på dem).
select c.relname as tabel
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and c.relrowsecurity
  and not exists (select 1 from pg_policies p where p.schemaname = 'public' and p.tablename = c.relname);

-- 3) Alle regler. Læs dem igennem: hver skal begrænse til auth.uid() eller til gruppens medlemmer.
--    Se især efter regler med "using (true)" eller "with check (true)" og roller som {public} / {anon}.
select tablename, policyname, cmd, roles, qual as using_udtryk, with_check
from pg_policies
where schemaname = 'public'
order by tablename, cmd;

-- 4) Funktioner (RPC) der kører med ejerens rettigheder (security definer). De omgår RLS, så de skal tjekke auth.uid() selv
--    og have et fast search_path. Kolonnen "har_fast_search_path" skal være true.
select p.proname as funktion,
       p.prosecdef as security_definer,
       coalesce(p.proconfig::text like '%search_path%', false) as har_fast_search_path,
       pg_get_function_identity_arguments(p.oid) as argumenter
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public' and p.prosecdef
order by 1;

-- 5) Hvem må kalde funktionerne? "anon" (ikke logget ind) bør ikke kunne kalde de fleste.
select routine_name, grantee, privilege_type
from information_schema.routine_privileges
where routine_schema = 'public' and grantee in ('anon', 'public', 'authenticated')
order by routine_name, grantee;

-- 6) Rettigheder direkte på tabeller for "anon". Bør være tomme for brugerdata.
select table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and grantee = 'anon'
order by table_name;

-- 7) Fillager (Storage): bøtter og om de er offentlige. Brugerfiler må ikke ligge i en offentlig bøtte.
select id, name, public from storage.buckets;
select policyname, cmd, roles, qual from pg_policies where schemaname = 'storage';
