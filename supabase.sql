-- AFAS-trainingen SUPERP: database voor de trainingstool
-- Uitvoeren in Supabase: SQL Editor > New query > dit script plakken > Run.
-- Het script kan veilig opnieuw worden uitgevoerd.

-- 1. Eén tabel voor alle gegevens van de tool.
--    col = soort gegeven, tr = training, data = de inhoud.
create table if not exists public.items (
  col        text not null check (col in ('feedback','begrip','besproken','huidig','deelnemers')),
  id         text not null check (char_length(id) between 1 and 200),
  tr         text not null check (char_length(tr) between 1 and 60),
  data       jsonb not null check (pg_column_size(data) < 20000),
  updated_at timestamptz not null default now(),
  primary key (col, id)
);
create index if not exists items_tr_idx on public.items (tr);

-- 2. Wijzigingsmoment bijhouden.
create or replace function public.items_touch() returns trigger
language plpgsql as $$ begin new.updated_at := now(); return new; end $$;
drop trigger if exists items_touch on public.items;
create trigger items_touch before update on public.items
  for each row execute function public.items_touch();

-- 3. Toegang: de tool werkt zonder inloggen, dus de openbare (anon) sleutel
--    mag lezen en schrijven in deze ene tabel, en nergens anders.
alter table public.items enable row level security;
drop policy if exists items_lezen       on public.items;
drop policy if exists items_toevoegen   on public.items;
drop policy if exists items_wijzigen    on public.items;
drop policy if exists items_verwijderen on public.items;
create policy items_lezen       on public.items for select to anon using (true);
create policy items_toevoegen   on public.items for insert to anon with check (true);
create policy items_wijzigen    on public.items for update to anon using (true) with check (true);
create policy items_verwijderen on public.items for delete to anon using (true);
grant select, insert, update, delete on public.items to anon;

-- 4. Live bijwerken: nieuwe feedback verschijnt direct bij alle deelnemers.
alter table public.items replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.items;
exception when duplicate_object then null;
end $$;

-- 5. Leesbare overzichten voor jezelf (Table Editor of SQL Editor).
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

-- Na afloop van de trainingen alles opruimen:
--   delete from public.items;
