-- Phase 9: Diet Tracking
create table public.meals_log (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')) not null,
  meal_name text not null,
  calories integer not null,
  protein_g numeric(5, 2) not null,
  carbs_g numeric(5, 2) not null,
  fat_g numeric(5, 2) not null,
  logged_at timestamp with time zone default now()
);

alter table public.meals_log enable row level security;
create policy "Customer manages own meals" on public.meals_log for all using (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Trainer views assigned member meals" on public.meals_log for select using (exists (select 1 from public.members where id = member_id and trainer_id = auth.uid()));

create table public.diet_targets (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade unique,
  daily_calories integer not null,
  protein_target_g numeric(5, 2) not null,
  carbs_target_g numeric(5, 2) not null,
  fat_target_g numeric(5, 2) not null,
  set_by uuid references public.users(id),
  updated_at timestamp with time zone default now()
);

alter table public.diet_targets enable row level security;
create policy "Customer sees own targets" on public.diet_targets for select using (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Trainer sets targets" on public.diet_targets for all using (exists (select 1 from public.members where id = member_id and trainer_id = auth.uid()));

-- Phase 10: Multi-Gym & AI Schema Updates
create table public.gyms (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  owner_id uuid references public.users(id) on delete restrict,
  subscription_status text default 'active',
  created_at timestamp with time zone default now()
);

alter table public.gyms enable row level security;
create policy "Admin manages gyms" on public.gyms for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

-- Adding gym_id to all existing tables (Migration Plan Strategy)
-- alter table public.members add column gym_id uuid references public.gyms(id);
-- alter table public.plans add column gym_id uuid references public.gyms(id);
-- ...etc for all other tables

create table public.ai_summaries (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  summary text not null,
  generated_at timestamp with time zone default now()
);

alter table public.ai_summaries enable row level security;
create policy "Customer reads own AI summary" on public.ai_summaries for select using (auth.uid() = (select user_id from public.members where id = member_id));
create policy "Server writes AI summary" on public.ai_summaries for insert with check (true);
