-- Sri Ranganatha Temple — Supabase schema
-- Run in Supabase Dashboard → SQL Editor. All writes happen server-side with the service-role key,
-- so RLS is enabled with NO public policies (anonymous/browser clients cannot read or write anything).

create extension if not exists "pgcrypto";

create table if not exists public.bookings (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  name           text not null,
  email          text not null,
  phone          text not null,
  request_type   text not null check (request_type in ('temple-seva','vahana-puja','home-priest','hall-rental')),
  seva_name      text not null,
  preferred_date date not null,
  preferred_time text,
  address        text,
  attendees      integer,
  notes          text,
  status         text not null default 'new' check (status in ('new','contacted','confirmed','completed','cancelled'))
);
create index if not exists bookings_created_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);

create table if not exists public.volunteers (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null,
  email        text not null,
  phone        text not null,
  interests    text[] not null default '{}',
  availability text,
  notes        text
);

create table if not exists public.newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email      text not null unique,
  name       text,
  first_name text,
  last_name  text,
  phone      text
);

create table if not exists public.donations (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  provider        text not null check (provider in ('stripe','paypal','venmo','zelle','cash','check')),
  provider_ref    text not null,
  fund            text not null check (fund in ('general','annadanam','flowers','capital')),
  amount_cents    integer not null check (amount_cents > 0),
  currency        text not null default 'usd',
  donor_name      text not null,
  donor_email     text not null,
  donor_phone     text,
  donor_address   text,
  anonymous       boolean not null default false,
  status          text not null default 'paid' check (status in ('pending','paid','failed','refunded')),
  receipt_sent_at timestamptz,
  unique (provider, provider_ref)  -- makes webhook retries idempotent
);
create index if not exists donations_created_idx on public.donations (created_at desc);

alter table public.bookings               enable row level security;
alter table public.volunteers             enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.donations              enable row level security;
-- No policies on purpose: only the service-role key (used by the Worker) can access these tables.
