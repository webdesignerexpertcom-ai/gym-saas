-- GYMOS SUPABASE INITIALIZATION
-- RUN THIS ENTIRE SNIPPET IN SUPABASE SQL EDITOR

-- Phase 2: Auth and Users Table
create extension if not exists "uuid-ossp";

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role text check (role in ('admin', 'trainer', 'customer')) not null default 'customer',
  created_at timestamp with time zone default now()
);

alter table public.users enable row level security;

create policy "Users can view own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);

create or replace function public.handle_new_user() returns trigger as $$
begin
  insert into public.users (id, name, role)
  values (new.id, new.raw_user_meta_data->>'name', 'customer');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

-- Phase 3: Core Business Tables

create table public.members (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade,
  age integer not null,
  gender text check (gender in ('male', 'female', 'other')) not null,
  height numeric(5, 2) not null,
  weight numeric(5, 2) not null,
  trainer_id uuid references public.users(id),
  created_at timestamp with time zone default now()
);

alter table public.members enable row level security;
create policy "Customer sees own record" on public.members for select using (auth.uid() = user_id);
create policy "Admin full access members" on public.members for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));
create policy "Trainer sees assigned members" on public.members for select using (auth.uid() = trainer_id);

create table public.plans (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  duration_days integer not null,
  price numeric(10, 2) not null,
  description text,
  created_at timestamp with time zone default now()
);

alter table public.plans enable row level security;
create policy "Anyone can view plans" on public.plans for select using (auth.uid() is not null);
create policy "Admin manages plans" on public.plans for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

create table public.memberships (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  plan_id uuid references public.plans(id),
  start_date date not null default current_date,
  end_date date not null,
  status text check (status in ('active', 'expired', 'paused')) not null default 'active',
  created_at timestamp with time zone default now()
);

alter table public.memberships enable row level security;
create policy "Customer sees own memberships" on public.memberships for select using (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Admin full access memberships" on public.memberships for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

create table public.payments (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  amount numeric(10, 2) not null,
  status text check (status in ('success', 'failed', 'pending')) not null default 'pending',
  payment_mode text check (payment_mode in ('online', 'offline')) not null default 'offline',
  transaction_id text,
  notes text,
  created_at timestamp with time zone default now()
);

alter table public.payments enable row level security;
create policy "Customer sees own payments" on public.payments for select using (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Admin full access payments" on public.payments for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

create table public.attendance (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  check_in_time timestamp with time zone default now()
);

alter table public.attendance enable row level security;
create policy "Customer sees own attendance" on public.attendance for select using (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Admin full access attendance" on public.attendance for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

create table public.progress_logs (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  weight numeric(5, 2) not null,
  bmi numeric(5, 2),
  date date not null default current_date,
  created_at timestamp with time zone default now()
);

alter table public.progress_logs enable row level security;
create policy "Customer sees own progress" on public.progress_logs for select using (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Customer inserts own progress" on public.progress_logs for insert with check (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Admin and Trainer view progress" on public.progress_logs for select using (exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'trainer')));

create table public.trainer_notes (
  id uuid primary key default uuid_generate_v4(),
  trainer_id uuid references public.users(id),
  member_id uuid references public.members(id) on delete cascade,
  note text not null,
  created_at timestamp with time zone default now()
);

alter table public.trainer_notes enable row level security;
create policy "Trainer manages own notes" on public.trainer_notes for all using (auth.uid() = trainer_id);
create policy "Customer reads own notes" on public.trainer_notes for select using (auth.uid() = (select user_id from public.members where id = member_id));

create index idx_memberships_end_date on public.memberships (end_date);
create index idx_attendance_member_id on public.attendance (member_id);
create index idx_progress_logs_member_date on public.progress_logs (member_id, date);

insert into public.plans (name, duration_days, price, description) values
('Silver – Monthly', 30, 999, 'Basic gym access.'),
('Gold – Quarterly', 90, 2499, 'Gym access + basic trainer support.'),
('Platinum – Half Year', 180, 4499, 'Full access + weekly assessments.'),
('Diamond – Annual', 365, 7999, 'VIP access, free locker + dedicated trainer.');
