-- Origo · sikkerhedsrettelser udført i Supabase den 9. december 2026 (allerede kørt i produktion; gemt her som dokumentation).

-- 1) AI-tæller kun for serveren. Før kunne alle loggede brugere kalde ai_tilbage() og nulstille deres egen grænse på 10.
create or replace function public.ai_tael_for(p_user uuid, loft integer default 10)
returns integer language plpgsql security definer set search_path = '' as $$
declare m text := to_char(now() at time zone 'Europe/Copenhagen', 'YYYY-MM'); n int;
begin
  if p_user is null then raise exception 'ai_login'; end if;
  insert into public.ai_brug (user_id, maaned, antal) values (p_user, m, 1)
    on conflict (user_id, maaned) do update set antal = public.ai_brug.antal + 1
    returning antal into n;
  if n > least(loft, 10) then
    update public.ai_brug set antal = antal - 1 where user_id = p_user and maaned = m;
    raise exception 'ai_loft';
  end if;
  return least(loft, 10) - n;
end $$;
create or replace function public.ai_tilbage_for(p_user uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.ai_brug set antal = greatest(antal - 1, 0)
    where user_id = p_user and maaned = to_char(now() at time zone 'Europe/Copenhagen', 'YYYY-MM');
end $$;
revoke all on function public.ai_tael_for(uuid, integer) from public, anon, authenticated;
revoke all on function public.ai_tilbage_for(uuid) from public, anon, authenticated;
grant execute on function public.ai_tael_for(uuid, integer) to service_role;
grant execute on function public.ai_tilbage_for(uuid) to service_role;

-- 2) Gamle tællere og trigger-funktioner lukket for API-kald (triggerne virker stadig).
revoke all on function public.ai_tael(integer) from public, anon, authenticated;
revoke all on function public.ai_tilbage() from public, anon, authenticated;
revoke all on function public.begrens() from public, anon, authenticated;
revoke all on function public.filer_kvote() from public, anon, authenticated;
revoke all on function public.origo_ping_trigger() from public, anon, authenticated;

-- Edge Function Lav-Kort (version 5) bruger nu ai_tael_for / ai_tilbage_for med serverens nøgle.
