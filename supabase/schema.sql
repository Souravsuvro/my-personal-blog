-- Portfolio CMS schema — run in the Supabase SQL editor (or `supabase db push`).
-- Public read is limited to published rows; writes require an admin user.

create extension if not exists "pgcrypto";

-- ---------- Admin allowlist ----------
-- After signing up the first user in Supabase Auth, insert their id here:
--   insert into public.admins (user_id) values ('<auth.users.id>');
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------- Products (digital products / services for sale) ----------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  price_cents integer not null default 0,
  currency text not null default 'USD',
  kind text not null default 'digital' check (kind in ('digital', 'service', 'free')),
  checkout_url text,
  image_url text,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- Clients / testimonials ----------
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  role text,
  avatar_url text,
  quote text not null default '',
  platform text not null default 'direct' check (platform in ('google', 'upwork', 'direct', 'other')),
  project text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Reviews (Google Business Profile / Upwork style) ----------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  platform text not null default 'google' check (platform in ('google', 'upwork', 'direct', 'other')),
  rating smallint not null default 5 check (rating between 1 and 5),
  title text,
  body text not null default '',
  project text,
  source_url text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Content blocks (editable sections rendered on the site) ----------
create table if not exists public.content_blocks (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  placement text not null default 'home' check (placement in ('home', 'footer', 'global')),
  heading text not null default '',
  body text not null default '',
  cta_label text,
  cta_url text,
  published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- ---------- Orders (sales ledger; checkout happens off-site) ----------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products (id) on delete set null,
  customer_email text not null,
  amount_cents integer not null default 0,
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded', 'cancelled')),
  provider text,
  provider_ref text,
  created_at timestamptz not null default now()
);

-- ---------- Row Level Security ----------
alter table public.admins enable row level security;
alter table public.products enable row level security;
alter table public.clients enable row level security;
alter table public.reviews enable row level security;
alter table public.content_blocks enable row level security;
alter table public.orders enable row level security;

-- Public: read published content only
drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products
  for select using (status = 'published');

drop policy if exists "public read clients" on public.clients;
create policy "public read clients" on public.clients
  for select using (published = true);

drop policy if exists "public read reviews" on public.reviews;
create policy "public read reviews" on public.reviews
  for select using (published = true);

drop policy if exists "public read content" on public.content_blocks;
create policy "public read content" on public.content_blocks
  for select using (published = true);

-- Orders: anyone may insert a pending order (checkout webhook/admin marks paid);
-- reads are admin-only.
drop policy if exists "public inserts orders" on public.orders;
create policy "public inserts orders" on public.orders
  for insert with check (status = 'pending');

-- Admins: full access
do $$
declare t text;
begin
  foreach t in array array['admins','products','clients','reviews','content_blocks','orders']
  loop
    execute format('drop policy if exists %I on public.%I', 'admin all ' || t, t);
    execute format(
      'create policy %I on public.%I for all using (public.is_admin()) with check (public.is_admin())',
      'admin all ' || t, t
    );
  end loop;
end $$;

-- Keep updated_at fresh
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
  for each row execute function public.touch_updated_at();

drop trigger if exists content_touch on public.content_blocks;
create trigger content_touch before update on public.content_blocks
  for each row execute function public.touch_updated_at();
