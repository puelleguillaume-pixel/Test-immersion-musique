-- Naifos — schema initial
-- Le mur des collabs. Lecture publique ; écriture réservée au rôle service
-- (aucune écriture n'est faite depuis le client — à alimenter depuis le SQL
-- Editor du tableau de bord Supabase, ou un script, au fil des crédits).

create extension if not exists "pgcrypto";

create table if not exists collabs (
  id uuid primary key default gen_random_uuid(),
  artist text not null,
  track text not null,
  year integer,
  role text not null,
  accent text[] not null default '{}',
  cover_url text,
  deezer_track_id bigint,
  certification text check (certification in ('Or', 'Platine', 'Double Platine', 'Triple Platine', 'Diamant')),
  genius_url text,
  audio_url text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

alter table collabs enable row level security;

create policy "collabs are publicly readable" on collabs
  for select using (true);

create index if not exists collabs_year_idx on collabs (year desc);
