-- Tables for public appointment requests and contact enquiries.
-- Public users may INSERT only. Admin read/update policies are added with the admin phase.

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  phone text not null check (char_length(phone) between 8 and 20),
  service text not null check (service in ('eye_testing','prescription_consultation','frame_fitting_repair','free_eye_checkup','other')),
  preferred_date date not null,
  preferred_time_window text not null check (preferred_time_window in ('morning','afternoon','evening','any')),
  message text check (char_length(message) <= 1000),
  status text not null default 'pending' check (status in ('pending','confirmed','rescheduled','cancelled','completed')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  phone text not null check (char_length(phone) between 8 and 20),
  email text check (char_length(email) <= 200),
  message text not null check (char_length(message) between 5 and 2000),
  source text not null default 'contact_form' check (source in ('contact_form','product_page')),
  status text not null default 'new' check (status in ('new','in_progress','resolved','archived')),
  admin_notes text,
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;
alter table public.enquiries enable row level security;

create policy "public can request appointments" on public.appointments
  for insert to anon, authenticated
  with check (status = 'pending' and admin_notes is null);

create policy "public can send enquiries" on public.enquiries
  for insert to anon, authenticated
  with check (status = 'new' and admin_notes is null);
