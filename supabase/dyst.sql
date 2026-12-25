-- Origo · Ugens dyst: to hold svarer på de samme tre spørgsmål hver dag. Kørt i Supabase 25. december 2026 (migration ugens_dyst). Kør den ikke igen.
-- Den opretter kun nye tabeller og funktioner, der begynder med dyst. Intet, der findes i forvejen, ændres.
-- Facit ligger kun på serveren, og point regnes ud her, så ingen kan skrive sine egne point.
-- Alt går gennem funktionerne nederst. En spiller kan kun læse sine egne rækker direkte.

create table public.dyst (
  id uuid primary key default gen_random_uuid(),
  kode text not null unique,
  titel text not null check (char_length(titel) between 1 and 60),
  navn_a text not null check (char_length(navn_a) between 1 and 40),
  navn_b text not null check (char_length(navn_b) between 1 and 40),
  uger int not null check (uger in (1, 2, 4)),
  start date not null,
  ejer uuid references auth.users (id) on delete set null,
  oprettet timestamptz not null default now()
);
create table public.dyst_spm (
  dyst_id uuid not null references public.dyst (id) on delete cascade,
  runde int not null, nr int not null check (nr between 0 and 2),
  q text not null check (char_length(q) between 1 and 400),
  a jsonb not null, r int not null, x text not null default '' check (char_length(x) <= 600),
  primary key (dyst_id, runde, nr)
);
create table public.dyst_spiller (
  dyst_id uuid not null references public.dyst (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  kaldenavn text not null check (char_length(kaldenavn) between 2 and 30 and position('@' in kaldenavn) = 0),
  hold text not null check (hold in ('a', 'b')),
  tilsluttet timestamptz not null default now(),
  primary key (dyst_id, user_id)
);
create table public.dyst_svar (
  dyst_id uuid not null, user_id uuid not null, runde int not null, nr int not null,
  valg int not null, rigtig boolean not null, oprettet timestamptz not null default now(),
  primary key (dyst_id, user_id, runde, nr),
  foreign key (dyst_id, user_id) references public.dyst_spiller (dyst_id, user_id) on delete cascade,
  foreign key (dyst_id, runde, nr) references public.dyst_spm (dyst_id, runde, nr) on delete cascade
);
create index dyst_spiller_bruger on public.dyst_spiller (user_id);
create index dyst_ejer on public.dyst (ejer);

alter table public.dyst enable row level security;
alter table public.dyst_spm enable row level security;
alter table public.dyst_spiller enable row level security;
alter table public.dyst_svar enable row level security;
revoke all on public.dyst, public.dyst_spm, public.dyst_spiller, public.dyst_svar from anon, authenticated;
grant select on public.dyst_spiller, public.dyst_svar to authenticated; -- kun egne rækker, så «Hent mine data» virker
create policy dyst_egen on public.dyst_spiller for select to authenticated using (user_id = (select auth.uid()));
create policy dyst_eget_svar on public.dyst_svar for select to authenticated using (user_id = (select auth.uid()));

-- Dagen skifter ved midnat i Danmark.
create function public.dyst_dag(p_start date) returns int language sql stable set search_path to '' as
$$ select ((now() at time zone 'Europe/Copenhagen')::date - p_start) + 1 $$;

create function public.dyst_opret(p_titel text, p_a text, p_b text, p_uger int, p_kald text, p_hold text, p_spm jsonb)
returns uuid language plpgsql security definer set search_path to '' as $$
declare k text; d uuid; i int; z jsonb; t text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if auth.uid() is null then raise exception 'ai_login'; end if;
  if (select count(*) from public.dyst where ejer = auth.uid() and public.dyst_dag(start) <= uger * 7) >= 5 then raise exception 'dyst_for_mange'; end if;
  if p_uger is null or p_uger not in (1, 2, 4) or p_spm is null or jsonb_typeof(p_spm) <> 'array' or jsonb_array_length(p_spm) <> p_uger * 21 then raise exception 'dyst_spm'; end if;
  loop
    k := ''; for i in 1..6 loop k := k || substr(t, 1 + floor(random() * 32)::int, 1); end loop;
    exit when not exists (select 1 from public.dyst where kode = k);
  end loop;
  insert into public.dyst (kode, titel, navn_a, navn_b, uger, start, ejer)
  values (k, trim(p_titel), trim(p_a), trim(p_b), p_uger, (now() at time zone 'Europe/Copenhagen')::date, auth.uid()) returning id into d;
  for i in 0..p_uger * 21 - 1 loop
    z := p_spm -> i;
    if z is null or jsonb_typeof(z) <> 'object' or jsonb_typeof(z -> 'a') is distinct from 'array' or jsonb_typeof(z -> 'r') is distinct from 'number' then raise exception 'dyst_spm'; end if;
    if jsonb_array_length(z -> 'a') not between 2 and 6 or (z ->> 'r')::numeric not between 0 and jsonb_array_length(z -> 'a') - 1
      or exists (select 1 from jsonb_array_elements(z -> 'a') e where jsonb_typeof(e) <> 'string' or char_length(e #>> '{}') not between 1 and 250) then raise exception 'dyst_spm'; end if;
    insert into public.dyst_spm (dyst_id, runde, nr, q, a, r, x) values (d, i / 3 + 1, i % 3, z ->> 'q', z -> 'a', (z ->> 'r')::int, coalesce(z ->> 'x', ''));
  end loop;
  insert into public.dyst_spiller (dyst_id, user_id, kaldenavn, hold) values (d, auth.uid(), trim(p_kald), p_hold);
  return d;
end $$;

-- Det, man ser om en dyst, før man går med.
create function public.dyst_find(p_kode text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare d public.dyst;
begin
  if auth.uid() is null then raise exception 'ai_login'; end if;
  select * into d from public.dyst where kode = upper(trim(p_kode));
  if d.id is null then raise exception 'dyst_ukendt'; end if;
  return jsonb_build_object('id', d.id, 'titel', d.titel, 'a', d.navn_a, 'b', d.navn_b, 'slut', public.dyst_dag(d.start) > d.uger * 7,
    'med', exists (select 1 from public.dyst_spiller s where s.dyst_id = d.id and s.user_id = auth.uid()),
    'antal_a', (select count(*) from public.dyst_spiller s where s.dyst_id = d.id and s.hold = 'a'),
    'antal_b', (select count(*) from public.dyst_spiller s where s.dyst_id = d.id and s.hold = 'b'));
end $$;

create function public.dyst_deltag(p_kode text, p_kald text, p_hold text) returns uuid language plpgsql security definer set search_path to '' as $$
declare d public.dyst;
begin
  if auth.uid() is null then raise exception 'ai_login'; end if;
  select * into d from public.dyst where kode = upper(trim(p_kode)) for update;
  if d.id is null then raise exception 'dyst_ukendt'; end if;
  if exists (select 1 from public.dyst_spiller where dyst_id = d.id and user_id = auth.uid()) then return d.id; end if;
  if public.dyst_dag(d.start) > d.uger * 7 then raise exception 'dyst_slut'; end if;
  if (select count(*) from public.dyst_spiller where dyst_id = d.id and hold = p_hold) >= 60 then raise exception 'dyst_fuld'; end if;
  insert into public.dyst_spiller (dyst_id, user_id, kaldenavn, hold) values (d.id, auth.uid(), trim(p_kald), p_hold);
  return d.id;
end $$;

create function public.dyst_mine() returns jsonb language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', d.id, 'titel', d.titel, 'a', d.navn_a, 'b', d.navn_b, 'hold', s.hold, 'slut', public.dyst_dag(d.start) > d.uger * 7,
    'til', d.start + d.uger * 7 - 1,
    'idag', (select count(*) from public.dyst_svar v where v.dyst_id = d.id and v.user_id = s.user_id and v.runde = public.dyst_dag(d.start))) order by d.start desc, d.oprettet desc), '[]'::jsonb)
  from public.dyst_spiller s join public.dyst d on d.id = s.dyst_id where s.user_id = auth.uid()
$$;

-- Stillingen. Holdets tal er point pr. aktiv spiller i ugen, dog delt med mindst tre, så én flittig spiller ikke vinder alene.
-- Af andre spillere vises kun de to lige over og de to lige under en selv.
create function public.dyst_status(p_dyst uuid) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare d public.dyst; me public.dyst_spiller; dag int; uge int;
begin
  select * into me from public.dyst_spiller where dyst_id = p_dyst and user_id = auth.uid();
  if me.user_id is null then raise exception 'dyst_ikke_med'; end if;
  select * into d from public.dyst where id = p_dyst;
  dag := public.dyst_dag(d.start); uge := (least(dag, d.uger * 7) - 1) / 7 + 1;
  return jsonb_build_object('id', d.id, 'kode', d.kode, 'titel', d.titel, 'a', d.navn_a, 'b', d.navn_b, 'uger', d.uger, 'hold', me.hold, 'kald', me.kaldenavn,
    'ejer', d.ejer = auth.uid(), 'dag', least(dag, d.uger * 7), 'uge', uge, 'slut', dag > d.uger * 7,
    'antal_a', (select count(*) from public.dyst_spiller where dyst_id = d.id and hold = 'a'),
    'antal_b', (select count(*) from public.dyst_spiller where dyst_id = d.id and hold = 'b'),
    'stilling', (select jsonb_agg(jsonb_build_object('uge', u, 'a', coalesce(p.a, 0), 'b', coalesce(p.b, 0), 'aktive_a', coalesce(p.na, 0), 'aktive_b', coalesce(p.nb, 0)) order by u)
      from generate_series(1, uge) u left join lateral (
        select round(sum((v.rigtig and s.hold = 'a')::int)::numeric / greatest(3, count(distinct v.user_id) filter (where s.hold = 'a')), 1) a,
               round(sum((v.rigtig and s.hold = 'b')::int)::numeric / greatest(3, count(distinct v.user_id) filter (where s.hold = 'b')), 1) b,
               count(distinct v.user_id) filter (where s.hold = 'a') na, count(distinct v.user_id) filter (where s.hold = 'b') nb
        from public.dyst_svar v join public.dyst_spiller s on s.dyst_id = v.dyst_id and s.user_id = v.user_id
        where v.dyst_id = d.id and (v.runde - 1) / 7 + 1 = u) p on true),
    'mine', (select jsonb_agg(jsonb_build_object('uge', u, 'ok', (select count(*) from public.dyst_svar v where v.dyst_id = d.id and v.user_id = auth.uid() and v.rigtig and (v.runde - 1) / 7 + 1 = u),
        'svar', (select count(*) from public.dyst_svar v where v.dyst_id = d.id and v.user_id = auth.uid() and (v.runde - 1) / 7 + 1 = u)) order by u) from generate_series(1, uge) u),
    'runder', (select jsonb_agg((select count(*) from public.dyst_svar v where v.dyst_id = d.id and v.user_id = auth.uid() and v.runde = r) order by r) from generate_series((uge - 1) * 7 + 1, uge * 7) r),
    'naer', (with p as (select s.user_id, s.kaldenavn, s.hold, count(v.rigtig) filter (where v.rigtig) ok, count(v.rigtig) n
          from public.dyst_spiller s left join public.dyst_svar v on v.dyst_id = s.dyst_id and v.user_id = s.user_id and (v.runde - 1) / 7 + 1 = uge
          where s.dyst_id = d.id group by 1, 2, 3),
        o as (select p.*, row_number() over (order by ok desc, kaldenavn, user_id) plads from p where n > 0 or user_id = auth.uid())
      select jsonb_agg(jsonb_build_object('navn', kaldenavn, 'hold', hold, 'point', ok, 'mig', user_id = auth.uid()) order by plads)
      from o where plads between (select plads from o where user_id = auth.uid()) - 2 and (select plads from o where user_id = auth.uid()) + 2));
end $$;

-- En runde er åben fra sin dag og resten af ugen, så man kan indhente en dag. Facit følger kun med på det, man selv har svaret på.
create function public.dyst_aaben(p_dyst uuid, p_runde int) returns void language plpgsql stable security definer set search_path to '' as $$
declare d public.dyst; dag int;
begin
  if not exists (select 1 from public.dyst_spiller where dyst_id = p_dyst and user_id = auth.uid()) then raise exception 'dyst_ikke_med'; end if;
  select * into d from public.dyst where id = p_dyst; dag := public.dyst_dag(d.start);
  if p_runde is null or p_runde < 1 or p_runde > dag or dag > d.uger * 7 or (p_runde - 1) / 7 <> (dag - 1) / 7 then raise exception 'dyst_lukket'; end if;
end $$;

create function public.dyst_runde(p_dyst uuid, p_runde int) returns jsonb language plpgsql stable security definer set search_path to '' as $$
begin
  perform public.dyst_aaben(p_dyst, p_runde);
  return (select jsonb_agg(jsonb_build_object('nr', z.nr, 'q', z.q, 'a', z.a) || case when v.valg is null then '{}'::jsonb else jsonb_build_object('valg', v.valg, 'r', z.r, 'x', z.x) end order by z.nr)
    from public.dyst_spm z left join public.dyst_svar v on v.dyst_id = z.dyst_id and v.runde = z.runde and v.nr = z.nr and v.user_id = auth.uid()
    where z.dyst_id = p_dyst and z.runde = p_runde);
end $$;

create function public.dyst_giv_svar(p_dyst uuid, p_runde int, p_nr int, p_valg int) returns jsonb language plpgsql security definer set search_path to '' as $$
declare z public.dyst_spm; g int;
begin
  perform public.dyst_aaben(p_dyst, p_runde);
  select * into z from public.dyst_spm where dyst_id = p_dyst and runde = p_runde and nr = p_nr;
  if z.q is null or p_valg is null or p_valg not between 0 and jsonb_array_length(z.a) - 1 then raise exception 'dyst_spm'; end if;
  insert into public.dyst_svar (dyst_id, user_id, runde, nr, valg, rigtig) values (p_dyst, auth.uid(), p_runde, p_nr, p_valg, p_valg = z.r) on conflict do nothing;
  select valg into g from public.dyst_svar where dyst_id = p_dyst and user_id = auth.uid() and runde = p_runde and nr = p_nr; -- det første svar gælder
  return jsonb_build_object('valg', g, 'r', z.r, 'x', z.x);
end $$;

create function public.dyst_forlad(p_dyst uuid) returns void language plpgsql security definer set search_path to '' as $$
declare ny uuid;
begin
  delete from public.dyst_spiller where dyst_id = p_dyst and user_id = auth.uid();
  if not found then return; end if;
  select user_id into ny from public.dyst_spiller where dyst_id = p_dyst order by tilsluttet limit 1;
  if ny is null then delete from public.dyst where id = p_dyst;
  else update public.dyst set ejer = ny where id = p_dyst and ejer = auth.uid(); end if;
end $$;

create function public.dyst_slet(p_dyst uuid) returns void language plpgsql security definer set search_path to '' as $$
begin
  delete from public.dyst where id = p_dyst and ejer = auth.uid();
  if not found then raise exception 'gruppe_ikke_ejer'; end if;
end $$;

revoke execute on function public.dyst_dag(date), public.dyst_aaben(uuid, int) from public, anon, authenticated;
revoke execute on function public.dyst_opret(text, text, text, int, text, text, jsonb), public.dyst_find(text), public.dyst_deltag(text, text, text), public.dyst_mine(), public.dyst_status(uuid), public.dyst_runde(uuid, int), public.dyst_giv_svar(uuid, int, int, int), public.dyst_forlad(uuid), public.dyst_slet(uuid) from public, anon;
grant execute on function public.dyst_opret(text, text, text, int, text, text, jsonb), public.dyst_find(text), public.dyst_deltag(text, text, text), public.dyst_mine(), public.dyst_status(uuid), public.dyst_runde(uuid, int), public.dyst_giv_svar(uuid, int, int, int), public.dyst_forlad(uuid), public.dyst_slet(uuid) to authenticated;
