-- CoolSaga Supabase Schema & Strict Row Level Security (RLS)
-- Tables: contact_messages, enquiries, product_enquiries, service_enquiries

create extension if not exists "pgcrypto";

-- 1. General Contact Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null,
  full_name text not null check (char_length(trim(full_name)) >= 2),
  company_name text,
  phone text not null check (char_length(trim(phone)) >= 7),
  email text not null check (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  city text not null,
  required_service text not null,
  message text not null check (char_length(trim(message)) >= 5),
  status text not null default 'new' check (status in ('new', 'in_review', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created_at on public.contact_messages (created_at desc);
create index if not exists idx_contact_messages_status on public.contact_messages (status);

-- 2. Request a Quote / General Enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null,
  enquiry_type text not null default 'quote' check (enquiry_type in ('quote', 'hvac_installation', 'general')),
  name text not null check (char_length(trim(name)) >= 2),
  company text,
  phone text not null check (char_length(trim(phone)) >= 7),
  email text not null check (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  property_type text,
  required_solution text not null,
  location text not null,
  project_description text not null check (char_length(trim(project_description)) >= 5),
  status text not null default 'new' check (status in ('new', 'in_review', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);
create index if not exists idx_enquiries_type_status on public.enquiries (enquiry_type, status);

-- 3. Product Enquiries
create table if not exists public.product_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null,
  customer_name text not null check (char_length(trim(customer_name)) >= 2),
  company text,
  phone text not null check (char_length(trim(phone)) >= 7),
  email text not null check (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  product_category text not null,
  brand text,
  model text,
  quantity integer not null default 1 check (quantity > 0 and quantity <= 10000),
  location text not null,
  requirements text not null check (char_length(trim(requirements)) >= 5),
  status text not null default 'new' check (status in ('new', 'in_review', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_product_enquiries_created_at on public.product_enquiries (created_at desc);
create index if not exists idx_product_enquiries_category on public.product_enquiries (product_category);

-- 4. Service / Duct Cleaning Enquiries
create table if not exists public.service_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null,
  name text not null check (char_length(trim(name)) >= 2),
  company text,
  phone text not null check (char_length(trim(phone)) >= 7),
  email text not null check (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  industry text not null,
  cleaning_type text not null,
  site_location text not null,
  approx_duct_size text,
  project_description text not null check (char_length(trim(project_description)) >= 5),
  attachment_path text,
  status text not null default 'new' check (status in ('new', 'in_review', 'scheduled', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_service_enquiries_created_at on public.service_enquiries (created_at desc);
create index if not exists idx_service_enquiries_type on public.service_enquiries (cleaning_type);

-- Enable Row Level Security (RLS) on ALL tables
alter table public.contact_messages enable row level security;
alter table public.enquiries enable row level security;
alter table public.product_enquiries enable row level security;
alter table public.service_enquiries enable row level security;

-- Allow anonymous & authenticated INSERT ONLY (never SELECT, UPDATE, or DELETE)
create policy "Allow public insert on contact_messages"
  on public.contact_messages for insert to anon, authenticated
  with check (char_length(trim(full_name)) >= 2 and char_length(trim(email)) >= 5);

create policy "Allow public insert on enquiries"
  on public.enquiries for insert to anon, authenticated
  with check (char_length(trim(name)) >= 2 and char_length(trim(email)) >= 5);

create policy "Allow public insert on product_enquiries"
  on public.product_enquiries for insert to anon, authenticated
  with check (char_length(trim(customer_name)) >= 2 and char_length(trim(email)) >= 5);

create policy "Allow public insert on service_enquiries"
  on public.service_enquiries for insert to anon, authenticated
  with check (char_length(trim(name)) >= 2 and char_length(trim(email)) >= 5);

-- Optional Storage Bucket for Duct Cleaning Attachments (5 MB max, safe formats)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'enquiry-attachments',
  'enquiry-attachments',
  false,
  5242880,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy "Allow public upload to enquiry-attachments"
  on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'enquiry-attachments');
