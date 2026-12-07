-- AFAS-trainingen SUPERP: database voor de trainingstool
-- Uitvoeren in Supabase: SQL Editor > New query > dit script plakken > Run.
-- Het script kan veilig opnieuw worden uitgevoerd.

-- 1. Eén tabel voor alle gegevens van de tool.
--    col = soort gegeven, tr = training, data = de inhoud.
create table if not exists public.items (
  col        text not null,
  id         text not null check (char_length(id) between 1 and 200),
  tr         text not null check (char_length(tr) between 1 and 60),
  data       jsonb not null check (pg_column_size(data) < 20000),
  updated_at timestamptz not null default now(),
  primary key (col, id)
);
create index if not exists items_tr_idx on public.items (tr);
alter table public.items drop constraint if exists items_col_check;
alter table public.items add constraint items_col_check
  check (col in ('feedback','begrip','besproken','huidig','deelnemers','inhoud'));

-- 2. Wijzigingsmoment bijhouden.
create or replace function public.items_touch() returns trigger
language plpgsql as $$ begin new.updated_at := now(); return new; end $$;
drop trigger if exists items_touch on public.items;
create trigger items_touch before update on public.items
  for each row execute function public.items_touch();

-- 3. Toegang: de tool werkt zonder inloggen. De openbare (anon) sleutel mag alles
--    lezen, maar alleen deelnemersgegevens schrijven (feedback, begrip, deelnemers).
--    Trainersacties (inhoud, besproken, huidig onderwerp, afhandelen) lopen via
--    trainer_write() hieronder, die het trainerswachtwoord controleert.
alter table public.items enable row level security;
drop policy if exists items_lezen       on public.items;
drop policy if exists items_toevoegen   on public.items;
drop policy if exists items_wijzigen    on public.items;
drop policy if exists items_verwijderen on public.items;
create policy items_lezen       on public.items for select to anon using (true);
create policy items_toevoegen   on public.items for insert to anon
  with check (col in ('feedback','begrip','deelnemers'));
create policy items_wijzigen    on public.items for update to anon
  using (col in ('feedback','begrip','deelnemers')) with check (col in ('feedback','begrip','deelnemers'));
create policy items_verwijderen on public.items for delete to anon
  using (col in ('feedback','begrip','deelnemers'));
grant select, insert, update, delete on public.items to anon;

-- 4. Live bijwerken: nieuwe feedback verschijnt direct bij alle deelnemers.
alter table public.items replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.items;
exception when duplicate_object then null;
end $$;

-- 5. Trainerswachtwoord en trainersacties.
--    Het wachtwoord staat versleuteld (bcrypt) in een schema dat de openbare sleutel niet kan lezen.
--    Instellen of wijzigen: zie onderaan dit script.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table if not exists private.instellingen (sleutel text primary key, waarde text not null);
alter table private.instellingen enable row level security;
revoke all on private.instellingen from public, anon, authenticated;

create or replace function public.trainer_ok(pw text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare ok boolean;
begin
  select exists(select 1 from private.instellingen
                 where sleutel = 'trainer_wachtwoord'
                   and waarde = extensions.crypt(coalesce(pw, ''), waarde)) into ok;
  if not ok then perform pg_sleep(1); end if;  -- vertraagt raden
  return ok;
end $$;

create or replace function public.trainer_write(pw text, op text, p_col text, p_id text, p_tr text, p_data jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.trainer_ok(pw) then
    raise exception 'Onjuist trainerswachtwoord' using errcode = '28P01';
  end if;
  if op = 'set' and p_col in ('besproken','huidig','inhoud') then
    insert into public.items (col, id, tr, data) values (p_col, p_id, p_tr, p_data)
    on conflict (col, id) do update set tr = excluded.tr, data = excluded.data;
  elsif op = 'del' and p_col in ('besproken','huidig','inhoud') then
    delete from public.items where col = p_col and id = p_id;
  elsif op = 'merge' and p_col = 'feedback' then
    update public.items
       set data = data || coalesce((select jsonb_object_agg(key, value) from jsonb_each(p_data)
                                     where key in ('af','antwoord','afBy','afTs')), '{}'::jsonb)
     where col = 'feedback' and id = p_id;
  else
    raise exception 'Ongeldige trainersactie';
  end if;
end $$;

revoke all on function public.trainer_ok(text) from public;
revoke all on function public.trainer_write(text, text, text, text, text, jsonb) from public;
grant execute on function public.trainer_ok(text) to anon;
grant execute on function public.trainer_write(text, text, text, text, text, jsonb) to anon;

-- 6. Leesbare overzichten voor jezelf (Table Editor of SQL Editor).
--    Niet bereikbaar via de openbare sleutel.
create or replace view public.v_deelnemers with (security_invoker = true) as
select tr                              as training,
       data->>'ses'                    as sessie,
       data->>'voornaam'               as voornaam,
       data->>'achternaam'             as achternaam,
       data->>'afd'                    as afdeling,
       coalesce((data->>'trainer')::boolean, false) as trainer,
       (data->>'ts')::timestamptz      as aangemeld
from public.items where col = 'deelnemers';

create or replace view public.v_feedback with (security_invoker = true) as
select tr                              as training,
       data->>'ses'                    as sessie,
       data->>'ond'                    as onderdeel,
       data->>'type'                   as soort,
       data->>'tekst'                  as tekst,
       data->>'naam'                   as naam,
       (data->>'ts')::timestamptz      as tijdstip,
       coalesce((data->>'af')::boolean, false) as afgehandeld,
       data->>'antwoord'               as antwoord,
       data->>'afBy'                   as afgehandeld_door
from public.items where col = 'feedback';

create or replace view public.v_begrip with (security_invoker = true) as
select tr as training, data->>'ses' as sessie, data->>'ond' as onderdeel,
       data->>'v' as score, count(*) as aantal
from public.items where col = 'begrip'
group by 1, 2, 3, 4;

revoke all on public.v_deelnemers, public.v_feedback, public.v_begrip from anon, authenticated;

-- TRAINERSWACHTWOORD INSTELLEN OF WIJZIGEN
-- Voer apart uit, met je eigen wachtwoord tussen de aanhalingstekens:
--
--   insert into private.instellingen (sleutel, waarde)
--   values ('trainer_wachtwoord', extensions.crypt('JOUW-WACHTWOORD', extensions.gen_salt('bf', 10)))
--   on conflict (sleutel) do update set waarde = excluded.waarde;
--
-- Na een wijziging moeten trainers zich opnieuw aanmelden met het nieuwe wachtwoord.

-- Na afloop van de trainingen alles opruimen:
--   delete from public.items;
