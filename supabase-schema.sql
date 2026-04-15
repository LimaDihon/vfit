create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  whatsapp text not null,
  email text,
  interest text not null check (interest in ('online', 'presencial', 'ambos')),
  goal text,
  status text not null default 'novo' check (status in ('novo', 'contatado', 'convertido', 'arquivado')),
  created_at timestamptz not null default now()
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.features (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  key text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.plan_features (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.plans(id) on delete cascade,
  feature_id uuid not null references public.features(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(plan_id, feature_id)
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  whatsapp text,
  plan_id uuid references public.plans(id) on delete set null,
  status text not null default 'ativa' check (status in ('ativa', 'inativa', 'pausada')),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.plans enable row level security;
alter table public.features enable row level security;
alter table public.plan_features enable row level security;
alter table public.students enable row level security;

create policy "Public can insert leads"
on public.leads
for insert
to anon, authenticated
with check (true);

create policy "Authenticated can read leads"
on public.leads
for select
to authenticated
using (true);

create policy "Authenticated can manage plans"
on public.plans
for all
to authenticated
using (true)
with check (true);

create policy "Authenticated can manage features"
on public.features
for all
to authenticated
using (true)
with check (true);

create policy "Authenticated can manage plan_features"
on public.plan_features
for all
to authenticated
using (true)
with check (true);

create policy "Authenticated can manage students"
on public.students
for all
to authenticated
using (true)
with check (true);

insert into public.plans (name, slug, description)
values
  ('Online', 'online', 'Treinos e acompanhamento remoto'),
  ('Presencial', 'presencial', 'Treinos presenciais com acompanhamento próximo'),
  ('Híbrido', 'hibrido', 'Combina experiência online e presencial')
on conflict (slug) do nothing;

insert into public.features (name, key)
values
  ('Dashboard', 'dashboard'),
  ('Treinos online', 'treinos_online'),
  ('Agenda presencial', 'agenda_presencial'),
  ('Check-in semanal', 'checkin_semanal'),
  ('Evolução', 'evolucao'),
  ('Fotos de progresso', 'fotos_progresso'),
  ('Suporte', 'suporte_chat')
on conflict (key) do nothing;
