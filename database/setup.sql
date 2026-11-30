-- Campus Helpdesk & Complaint Tracker (TY BCA Project No. 116)
-- One-time database setup. Paste this whole file into the Supabase SQL Editor and press Run.
-- It is safe to run again: existing tickets and staff are kept.

begin;

-- ===== 1. Staff list =====
-- A signed-in account is staff only if its user ID is in this table.
-- You add rows yourself in the SQL Editor. The website cannot change this table.
create table if not exists public.staff (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);

-- ===== 2. Tickets =====
create table if not exists public.tickets (
  id          bigint generated always as identity (start with 1001) primary key,
  student_id  uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- A random code made by the website, so that "retry" cannot save the same complaint twice
  request_id  uuid not null,
  title       text not null check (char_length(btrim(title)) > 0 and char_length(title) <= 80),
  category    text not null check (category in
                ('Classroom', 'Computer Lab', 'Library', 'Hostel', 'Canteen', 'Cleanliness', 'Other')),
  description text not null check (char_length(btrim(description)) > 0 and char_length(description) <= 500),
  status      text not null default 'Open' check (status in ('Open', 'In Progress', 'Resolved')),
  created_at  timestamptz not null default now(),
  unique (student_id, request_id)
);

-- ===== 3. What the website is allowed to touch =====
-- Start from nothing, then give only what is needed.
revoke all on public.staff from anon, authenticated;
revoke all on public.tickets from anon, authenticated;

-- Visitors who are not signed in ("anon") get no access at all.
grant select on public.staff to authenticated;
grant select on public.tickets to authenticated;
-- A new ticket may only contain these columns (so nobody can choose the status or owner)
grant insert (request_id, title, category, description) on public.tickets to authenticated;
-- Only the status column can ever be changed
grant update (status) on public.tickets to authenticated;
-- No delete permission is given to anyone using the website.

-- ===== 4. Row Level Security: which ROWS each person may use =====
alter table public.staff enable row level security;
alter table public.tickets enable row level security;

drop policy if exists "Users can check their own staff access" on public.staff;
create policy "Users can check their own staff access"
  on public.staff for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Students read own tickets, staff read all" on public.tickets;
create policy "Students read own tickets, staff read all"
  on public.tickets for select to authenticated
  using (
    student_id = (select auth.uid())
    or exists (select 1 from public.staff where staff.user_id = (select auth.uid()))
  );

drop policy if exists "Students create their own open tickets" on public.tickets;
create policy "Students create their own open tickets"
  on public.tickets for insert to authenticated
  with check (
    student_id = (select auth.uid())
    and status = 'Open'
    and not exists (select 1 from public.staff where staff.user_id = (select auth.uid()))
  );

drop policy if exists "Only staff update tickets" on public.tickets;
create policy "Only staff update tickets"
  on public.tickets for update to authenticated
  using (exists (select 1 from public.staff where staff.user_id = (select auth.uid())))
  with check (exists (select 1 from public.staff where staff.user_id = (select auth.uid())));

commit;

-- Next step: create users, then run make-staff.sql
