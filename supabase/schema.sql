-- =============================================================================
-- Roshani Technologies Pvt. Ltd. — Supabase PostgreSQL Schema
-- Run this entire script in: Supabase Dashboard -> SQL Editor -> New Query
-- Safe to re-run (uses IF NOT EXISTS and ON CONFLICT DO NOTHING).
-- =============================================================================

-- Enable pgcrypto for gen_random_uuid() (already enabled on most Supabase projects)
create extension if not exists pgcrypto;

-- Shared trigger helper to keep updated_at current
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. Inquiries (Contact Form submissions — private, backend service_role only)
-- -----------------------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 180),
  phone text,
  subject text not null check (char_length(subject) between 1 and 180),
  message text not null check (char_length(message) between 15 and 4000),
  status text not null default 'new' check (status in ('new', 'in_review', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_inquiries_created_at on public.inquiries (created_at desc);
create index if not exists idx_inquiries_status on public.inquiries (status);

drop trigger if exists trg_inquiries_updated_at on public.inquiries;
create trigger trg_inquiries_updated_at
  before update on public.inquiries
  for each row
  execute function public.set_updated_at();

-- Lock down with Row Level Security (no public access via anon key).
-- Your Node.js backend uses SUPABASE_SERVICE_ROLE_KEY, which bypasses RLS.
alter table public.inquiries enable row level security;

-- -----------------------------------------------------------------------------
-- 2. Services (Public read-only catalog editable in Supabase Table Editor)
-- -----------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order integer not null default 0,
  display_index text not null,
  icon text not null,
  category text not null,
  title text not null,
  description text not null,
  full_description text not null,
  highlights jsonb not null default '[]'::jsonb,
  inquiry_subject text not null,
  note text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_sort_order on public.services (sort_order asc);

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row
  execute function public.set_updated_at();

alter table public.services enable row level security;

drop policy if exists "Allow public read of active services" on public.services;
create policy "Allow public read of active services"
  on public.services
  for select
  to anon, authenticated
  using (is_active = true);

-- -----------------------------------------------------------------------------
-- 3. Solutions (Public read-only catalog editable in Supabase Table Editor)
-- -----------------------------------------------------------------------------
create table if not exists public.solutions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order integer not null default 0,
  category text not null,
  title text not null,
  description text not null,
  full_description text not null,
  highlights jsonb not null default '[]'::jsonb,
  image_key text not null,
  image_alt text not null,
  inquiry_subject text not null,
  note text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_solutions_sort_order on public.solutions (sort_order asc);

drop trigger if exists trg_solutions_updated_at on public.solutions;
create trigger trg_solutions_updated_at
  before update on public.solutions
  for each row
  execute function public.set_updated_at();

alter table public.solutions enable row level security;

drop policy if exists "Allow public read of active solutions" on public.solutions;
create policy "Allow public read of active solutions"
  on public.solutions
  for select
  to anon, authenticated
  using (is_active = true);

-- -----------------------------------------------------------------------------
-- Seed initial verified Services (from https://roshani.net/)
-- -----------------------------------------------------------------------------
insert into public.services (
  slug, sort_order, display_index, icon, category, title,
  description, full_description, highlights, inquiry_subject, note
) values
(
  'software-solutions', 1, '01', 'Layers', 'Service · 01', 'Software Solutions',
  'Guidance and implementation for design, engineering, analysis, and manufacturing software aligned to your workflow requirements.',
  'We assist enterprises, studios, and engineering departments in selecting, implementing, and maintaining the right software ecosystems for architectural, mechanical, and enterprise IT workflows.',
  '["CAD, BIM & design software consultation","Workflow-aligned licensing & deployment planning","Implementation support for project teams","Integration with existing design processes"]'::jsonb,
  'Inquiry: Software Solutions',
  'Specific software SKUs and licensing terms can be tailored during consultation.'
),
(
  'architecture-bim-consultancy', 2, '02', 'Compass', 'Service · 02', 'Architecture, Interior & Structural Consultancy',
  'Architectural planning, interior design, BIM coordination, and structural modeling support for building and infrastructure projects.',
  'Our consultancy team supports AEC stakeholders across architectural planning, interior execution drawings, Building Information Modeling (BIM) coordination, and structural modeling.',
  '["Architectural planning & drafting support","BIM coordination & modeling workflows","Interior & space visualization support","Structural modeling & documentation"]'::jsonb,
  'Inquiry: Architecture, Interior & Structural Consultancy',
  'Project scope, deliverables, and timelines are customized per engagement.'
),
(
  'product-design-consultancy', 3, '03', 'Box', 'Service · 03', 'Product Design Consultancy',
  'Concept-to-model mechanical and industrial design services covering 3D modeling, surface work, and manufacturing documentation.',
  'From initial concept exploration to detailed 3D assemblies and manufacturing drawings, we help product teams translate engineering intent into accurate digital definitions.',
  '["Concept-to-model 3D CAD development","Mechanical & industrial surface modeling","Assembly modeling & design refinement","Manufacturing-ready technical drawings"]'::jsonb,
  'Inquiry: Product Design Consultancy',
  'Engage our consultancy team with your component requirements for a tailored proposal.'
),
(
  'corporate-training', 4, '04', 'GraduationCap', 'Service · 04', 'Corporate & Technical Training',
  'Structured, industry-oriented training programs tailored for corporate teams and professionals adopting modern engineering tools.',
  'Designed around practical software usage and real project scenarios, our training programs cover core CAD, BIM, visualization, and engineering disciplines for both individuals and enterprise cohorts.',
  '["Customized corporate team upskilling","Practical CAD, CAM, CAE & BIM curricula","Hands-on, workflow-focused exercises","Editable training schedule & batch formats"]'::jsonb,
  'Inquiry: Corporate & Technical Training',
  'Training modules and delivery formats (on-site or online) can be customized in coordination with our academic team.'
),
(
  'hardware-compatibility', 5, '05', 'Cpu', 'Service · 05', 'Hardware Compatibility Services',
  'Assessment and configuration guidance to keep engineering workstations aligned with demanding design and simulation software.',
  'Software performance depends directly on balanced hardware. We help organizations evaluate system compatibility and plan practical workstation specifications for CAD, BIM, and visualization tasks.',
  '["Workstation compatibility assessment","Resource planning for CAD & 3D workloads","Upgrade guidance for existing teams","Alignment between OS, GPU & software requirements"]'::jsonb,
  'Inquiry: Hardware Compatibility Services',
  'Hardware specifications are reviewed against your active software stack.'
),
(
  'skilled-manpower', 6, '06', 'Users', 'Service · 06', 'Skilled Manpower Solutions',
  'Connecting organizations with trained engineering and design professionals aligned with required software and project skills.',
  'When teams scale for new engagements, we support talent readiness by connecting employers with technically trained candidates prepared for design, drafting, and modeling environments.',
  '["Tool-ready drafting & modeling talent focus","Alignment with project software platforms","Support for AEC and manufacturing teams","Flexible staffing discussion (editable scope)"]'::jsonb,
  'Inquiry: Skilled Manpower Solutions',
  'Availability and role profiles are confirmed directly based on project requirements.'
)
on conflict (slug) do nothing;

-- -----------------------------------------------------------------------------
-- Seed initial verified Solutions (from https://roshani.net/)
-- -----------------------------------------------------------------------------
insert into public.solutions (
  slug, sort_order, category, title, description, full_description,
  highlights, image_key, image_alt, inquiry_subject, note
) values
(
  'aec-bim-platforms', 1, 'Architecture & BIM', 'AEC & BIM Workflow Solutions',
  'Structured software ecosystems and modeling guidance for architecture, interior, and structural teams. Reference platforms listed by the company include AutoCAD, Revit, SketchUp, and MicroStation.',
  'Build coordinated building and infrastructure workflows with disciplined 2D drafting, 3D modeling, and BIM collaboration environments. Platform availability and exact editions should be verified directly with our team.',
  '["2D drafting & documentation ecosystems","Parametric BIM modeling & coordination","Architectural & interior concept workflows","Reference platforms: AutoCAD, Revit, SketchUp, MicroStation"]'::jsonb,
  'bim',
  'Isometric 3D architectural BIM wireframe visualization in black, white, and cyan',
  'Inquiry: AEC & BIM Workflow Solutions',
  'Confirm current authorized software editions and availability directly with Roshani Technologies Pvt. Ltd.'
),
(
  'product-engineering-cad', 2, 'Industrial & Mechanical', 'Product Design & CAD Systems',
  'End-to-end digital modeling and engineering workflow support for manufacturing and product development, including reference platforms such as CATIA and parametric CAD tools.',
  'Support concept development, precision surface modeling, assembly verification, and manufacturing drawing output using established engineering design environments.',
  '["3D mechanical & surface modeling","Assembly design & detailing workflows","Production-ready technical drawings","Reference platforms: CATIA & industrial CAD suites"]'::jsonb,
  'product',
  'Precision 3D mechanical CAD assembly with cyan contour highlights on dark backdrop',
  'Inquiry: Product Design & CAD Systems',
  'Specific product modules and licensing options can be customized directly.'
),
(
  'visualization-enterprise', 3, 'Visualization & IT Readiness', 'Visualization & Team Enablement',
  'Real-time rendering workflows (such as V-Ray and Enscape), workstation compatibility planning, and customized corporate training programs that help teams execute confidently.',
  'Pair design software with practical visualization pipelines, compatible hardware planning, and targeted upskilling so technical teams deliver consistent visual and engineering output.',
  '["Architectural & product rendering workflows","Reference tools: 3ds Max, V-Ray & Enscape","Workstation & environment readiness checks","Role-based corporate training modules"]'::jsonb,
  'enterprise',
  'Minimalist corporate technical studio display showing cyan lattice visualization',
  'Inquiry: Visualization & Team Enablement',
  'Tailor featured visualization tools and corporate training tracks as needed.'
)
on conflict (slug) do nothing;

-- -----------------------------------------------------------------------------
-- Explicit role grants (required on projects where default grants are restricted)
-- -----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated, service_role;

grant select, insert, update, delete on table public.inquiries to service_role;
grant select, insert, update, delete on table public.services to service_role;
grant select, insert, update, delete on table public.solutions to service_role;

grant select on table public.services to anon, authenticated;
grant select on table public.solutions to anon, authenticated;
