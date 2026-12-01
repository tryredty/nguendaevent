-- ==============================================================================
-- Nguenda Event : Initialisation des Produits en Location & Stockage Médias
-- Exécutez ce script dans l'éditeur SQL de Supabase (SQL Editor)
-- ==============================================================================

-- 1. Vérification de la fonction is_admin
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

-- 2. Création de la table des produits en location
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

-- Activation du Row Level Security (RLS)
alter table public.rental_products enable row level security;

-- Politiques de sécurité (RLS) pour les produits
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

-- 3. Insertion des 6 produits initiaux du catalogue
insert into public.rental_products (title, description, category, storage_path, public_url, sort_order, is_featured)
values
  ('Chaises & salons', 'Assises iconiques et coins lounge pour vos invités.', 'Mobilier', 'seed/chaise_napoleon.jpg', '/images/chaise_napoleon.jpg', 1, true),
  ('Tables de réception', 'Tables rondes, longues ou mange-debout.', 'Mobilier', 'seed/table_ronde_bois.jpg', '/images/table_ronde_bois.jpg', 2, true),
  ('Linge de table', 'Nappes, chemins de table et serviettes élégantes.', 'Art de la table', 'seed/table_one.jpg', '/images/table_one.jpg', 3, true),
  ('Décoration & arches', 'Les touches qui font naître l''émotion.', 'Décoration', 'seed/chiffre_one.jpg', '/images/chiffre_one.jpg', 4, true),
  ('Mange-debout', 'Des formats conviviaux, avec housses coordonnées.', 'Mobilier', 'seed/mange_debout_plus_housse.jpg', '/images/mange_debout_plus_housse.jpg', 5, false),
  ('Tables longues', 'Des tablées généreuses pour tous vos invités.', 'Mobilier', 'seed/table_longue_rectangulaire_plastique.jpg', '/images/table_longue_rectangulaire_plastique.jpg', 6, false)
on conflict (storage_path) do nothing;

-- 4. Activation de la réplication Realtime pour les produits
alter table public.rental_products replica identity full;
do $$
begin
  alter publication supabase_realtime add table public.rental_products;
exception
  when duplicate_object then null;
end;
$$;

-- 5. Création et configuration du bucket de stockage 'site-media' (pour les photos ajoutées depuis l'admin)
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
