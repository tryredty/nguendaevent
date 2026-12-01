-- Variantes d'articles (couleur, taille, option) gérées depuis l'administration.
-- Crée public.rental_products si elle n'existe pas encore, puis ajoute les colonnes.
-- Exécutez ce script dans l'éditeur SQL de Supabase. Il peut être relancé sans risque.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'viewer' check (role in ('viewer', 'admin')),
  created_at timestamptz not null default now()
);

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

create table if not exists public.rental_products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Mobilier',
  storage_path text not null unique,
  public_url text not null,
  price numeric(10,2),
  original_price numeric(10,2),
  unit text default 'pièce',
  images text[] not null default '{}',
  variant_group text,
  variant_color text,
  variant_color_hex text,
  variant_size text,
  variant_option text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.rental_products
  add column if not exists price numeric(10,2),
  add column if not exists original_price numeric(10,2),
  add column if not exists unit text default 'pièce',
  add column if not exists images text[] default '{}'::text[],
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

grant select on public.rental_products to anon, authenticated;
grant insert, update, delete on public.rental_products to authenticated;

alter table public.rental_products replica identity full;
do $$
begin
  alter publication supabase_realtime add table public.rental_products;
exception
  when duplicate_object then null;
end;
$$;
