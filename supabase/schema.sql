-- Nguenda Event: run this file once in the Supabase SQL Editor.
-- It creates a public media library and restricts management to profiles marked as admin.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'viewer' check (role in ('viewer', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Réalisations',
  media_type text not null check (media_type in ('image', 'video')),
  storage_path text not null unique,
  public_url text not null,
  alt_text text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.media enable row level security;

drop policy if exists "Profiles can read their profile" on public.profiles;
create policy "Profiles can read their profile" on public.profiles
  for select to authenticated using (id = auth.uid());

drop policy if exists "Anyone can see published media" on public.media;
create policy "Anyone can see published media" on public.media
  for select using (is_published = true or public.is_admin());

drop policy if exists "Admins can add media" on public.media;
create policy "Admins can add media" on public.media
  for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins can edit media" on public.media;
create policy "Admins can edit media" on public.media
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can remove media" on public.media;
create policy "Admins can remove media" on public.media
  for delete to authenticated using (public.is_admin());

-- The six local showcase images become editable in the dashboard as soon as
-- this script is run. Their URLs remain on the Next.js site; newly uploaded
-- files are stored in the site-media bucket below.
insert into public.media (title, category, media_type, storage_path, public_url, alt_text, sort_order)
values
  ('Table d''honneur', 'Mariage', 'image', 'seed/photo_galerie.jpg', '/images/photo_galerie.jpg', 'Table d''honneur décorée', 1),
  ('Détails fleuris', 'Mariage', 'image', 'seed/photo_galerie1.jpg', '/images/photo_galerie1.jpg', 'Décoration florale', 2),
  ('Scénographie d''exception', 'Réception', 'image', 'seed/photo_galerie3.jpg', '/images/photo_galerie3.jpg', 'Décor de réception', 3),
  ('Célébrer avec élégance', 'Anniversaire', 'image', 'seed/photo_galerie4.jpg', '/images/photo_galerie4.jpg', 'Décoration d''anniversaire', 4),
  ('Instants précieux', 'Mariage', 'image', 'seed/photo_galerie5.jpg', '/images/photo_galerie5.jpg', 'Mise en scène de mariage', 5),
  ('Une réception signée Nguenda', 'Réception', 'image', 'seed/photo_galerie6.jpg', '/images/photo_galerie6.jpg', 'Réception Nguenda Event', 6)
on conflict (storage_path) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-media',
  'site-media',
  true,
  52428800,
  array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']
)
on conflict (id) do update set public = true;

drop policy if exists "Public can view site media" on storage.objects;
create policy "Public can view site media" on storage.objects
  for select using (bucket_id = 'site-media');

drop policy if exists "Admins can upload site media" on storage.objects;
create policy "Admins can upload site media" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admins can update site media" on storage.objects;
create policy "Admins can update site media" on storage.objects
  for update to authenticated using (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admins can delete site media" on storage.objects;
create policy "Admins can delete site media" on storage.objects
  for delete to authenticated using (bucket_id = 'site-media' and public.is_admin());

alter table public.media replica identity full;
do $$
begin
  alter publication supabase_realtime add table public.media;
exception
  when duplicate_object then null;
end;
$$;

-- Demandes de devis envoyées depuis le formulaire public de la page /devis.
-- Les visiteurs peuvent uniquement créer une demande ; seul l'administrateur peut les consulter.
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  event_type text not null,
  event_date date,
  location text,
  guests integer,
  services text[] not null default '{}',
  budget text,
  message text,
  contact_preference text not null default 'email',
  status text not null default 'nouveau' check (status in ('nouveau', 'en cours', 'traité', 'archivé')),
  created_at timestamptz not null default now()
);

alter table public.quote_requests enable row level security;

drop policy if exists "Anyone can request a quote" on public.quote_requests;
create policy "Anyone can request a quote" on public.quote_requests
  for insert to anon, authenticated with check (true);

drop policy if exists "Admins can read quote requests" on public.quote_requests;
create policy "Admins can read quote requests" on public.quote_requests
  for select to authenticated using (public.is_admin());

drop policy if exists "Admins can update quote requests" on public.quote_requests;
create policy "Admins can update quote requests" on public.quote_requests
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete quote requests" on public.quote_requests;
create policy "Admins can delete quote requests" on public.quote_requests
  for delete to authenticated using (public.is_admin());

create table if not exists public.rental_products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Mobilier',
  storage_path text not null unique,
  public_url text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.rental_products
  add column if not exists variant_group text,
  add column if not exists variant_color text,
  add column if not exists variant_color_hex text,
  add column if not exists variant_size text,
  add column if not exists variant_option text;

alter table public.rental_products enable row level security;

drop policy if exists "Anyone can see published rental products" on public.rental_products;
create policy "Anyone can see published rental products" on public.rental_products
  for select using (is_published = true or public.is_admin());

drop policy if exists "Admins can add rental products" on public.rental_products;
create policy "Admins can add rental products" on public.rental_products
  for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins can edit rental products" on public.rental_products;
create policy "Admins can edit rental products" on public.rental_products
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can remove rental products" on public.rental_products;
create policy "Admins can remove rental products" on public.rental_products
  for delete to authenticated using (public.is_admin());

insert into public.rental_products (title, description, category, storage_path, public_url, sort_order, is_featured)
values
  ('Chaises & salons', 'Assises iconiques et coins lounge pour vos invités.', 'Mobilier', 'seed/chaise_napoleon.jpg', '/images/chaise_napoleon.jpg', 1, true),
  ('Tables de réception', 'Tables rondes, longues ou mange-debout.', 'Mobilier', 'seed/table_ronde_bois.jpg', '/images/table_ronde_bois.jpg', 2, true),
  ('Linge de table', 'Nappes, chemins de table et serviettes élégantes.', 'Art de la table', 'seed/table_one.jpg', '/images/table_one.jpg', 3, true),
  ('Décoration & arches', 'Les touches qui font naître l''émotion.', 'Décoration', 'seed/chiffre_one.jpg', '/images/chiffre_one.jpg', 4, true),
  ('Mange-debout', 'Des formats conviviaux, avec housses coordonnées.', 'Mobilier', 'seed/mange_debout_plus_housse.jpg', '/images/mange_debout_plus_housse.jpg', 5, false),
  ('Tables longues', 'Des tablées généreuses pour tous vos invités.', 'Mobilier', 'seed/table_longue_rectangulaire_plastique.jpg', '/images/table_longue_rectangulaire_plastique.jpg', 6, false)
on conflict (storage_path) do nothing;

alter table public.rental_products replica identity full;
do $$
begin
  alter publication supabase_realtime add table public.rental_products;
exception
  when duplicate_object then null;
end;
$$;

-- Compte propriétaire déjà créé dans Authentication > Users.
insert into public.profiles (id, role)
values ('ba088ed5-87f3-442b-a18d-be9ff7f8c681', 'admin')
on conflict (id) do update set role = 'admin';
