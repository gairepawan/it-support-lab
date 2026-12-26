-- =============================================================================
-- IT Support Lab – Initial PostgreSQL Schema for Supabase
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. Technician profiles (linked to Supabase auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'L1 Support Technician'
    check (role in ('L1 Support Technician', 'L2 Support Technician', 'Senior Escalation Engineer', 'IT Manager')),
  department text not null default 'IT Service Desk',
  avatar_initials text not null default 'IT',
  xp_total integer not null default 0 check (xp_total >= 0),
  level integer not null default 1 check (level >= 1),
  performance_score numeric(5,2) not null default 0 check (performance_score >= 0 and performance_score <= 100),
  theme text not null default 'light' check (theme in ('light', 'dark')),
  default_training_mode text not null default 'guided'
    check (default_training_mode in ('guided', 'practice', 'challenge', 'exam')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Incident tickets
create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  ticket_number text not null,
  scenario_id text,
  employee_name text not null,
  employee_email text not null,
  department text not null,
  device_name text not null,
  location text not null,
  title text not null,
  description text not null,
  category text not null
    check (category in ('Account & Access', 'Network', 'Hardware', 'Software', 'Microsoft 365', 'Printers', 'Security', 'Windows OS')),
  priority text not null default 'Medium'
    check (priority in ('Low', 'Medium', 'High', 'Critical')),
  status text not null default 'New'
    check (status in ('New', 'Open', 'In Progress', 'Pending', 'Escalated', 'Resolved', 'Closed')),
  assigned_to text,
  sla_minutes integer not null default 240,
  sla_started_at timestamptz not null default now(),
  resolved_at timestamptz,
  closed_at timestamptz,
  resolution_notes text,
  root_cause_selected text,
  training_mode text not null default 'practice'
    check (training_mode in ('guided', 'practice', 'challenge', 'exam')),
  lab_state_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_id, ticket_number)
);

create index if not exists idx_tickets_owner_status on public.tickets(owner_id, status);
create index if not exists idx_tickets_priority on public.tickets(priority);

-- 3. Simulated employee communication messages
create table if not exists public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  sender text not null check (sender in ('employee', 'technician', 'system')),
  sender_name text not null,
  body text not null,
  quality_score integer check (quality_score >= 0 and quality_score <= 100),
  created_at timestamptz not null default now()
);

-- 4. Internal notes and troubleshooting findings
create table if not exists public.ticket_notes (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  author_name text not null,
  note_type text not null default 'internal' check (note_type in ('internal', 'finding', 'escalation', 'resolution')),
  body text not null,
  created_at timestamptz not null default now()
);

-- 5. Ticket audit & activity history
create table if not exists public.ticket_activity (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid references public.tickets(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  actor text not null,
  action text not null,
  detail text,
  created_at timestamptz not null default now()
);

-- 6. Scenario attempts & scoring records
create table if not exists public.scenario_attempts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  scenario_id text not null,
  ticket_number text,
  training_mode text not null check (training_mode in ('guided', 'practice', 'challenge', 'exam')),
  score integer not null check (score >= 0 and score <= 100),
  xp_awarded integer not null default 0 check (xp_awarded >= 0),
  elapsed_seconds integer not null default 0,
  correct_steps integer not null default 0,
  wrong_attempts integer not null default 0,
  unnecessary_actions integer not null default 0,
  docs_score integer not null default 0,
  comms_score integer not null default 0,
  root_cause_correct boolean not null default false,
  escalation_appropriate boolean not null default true,
  feedback_json jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default now()
);

create index if not exists idx_attempts_owner on public.scenario_attempts(owner_id, completed_at desc);

-- 7. Earned achievement badges
create table if not exists public.user_badges (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  badge_id text not null,
  earned_at timestamptz not null default now(),
  unique (owner_id, badge_id)
);

-- 8. Saved Knowledge Base bookmarks
create table if not exists public.kb_bookmarks (
  owner_id uuid not null references public.profiles(id) on delete cascade,
  article_id text not null,
  created_at timestamptz not null default now(),
  primary key (owner_id, article_id)
);

-- 9. Row-Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.tickets enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.ticket_notes enable row level security;
alter table public.ticket_activity enable row level security;
alter table public.scenario_attempts enable row level security;
alter table public.user_badges enable row level security;
alter table public.kb_bookmarks enable row level security;

create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own tickets" on public.tickets
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own messages" on public.ticket_messages
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own notes" on public.ticket_notes
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own activity" on public.ticket_activity
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own attempts" on public.scenario_attempts
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own badges" on public.user_badges
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own bookmarks" on public.kb_bookmarks
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
