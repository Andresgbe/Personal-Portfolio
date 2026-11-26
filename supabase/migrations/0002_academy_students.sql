-- ── 0002_academy_students.sql ────────────────────────────────────────────────
-- Módulo de Academia y Portal de Estudiantes para AGM Software Agency.
-- Soporta:
--   1. Registro libre de estudiantes + exploración de catálogo
--   2. Cursos y módulos gratuitos (acceso inmediato al registrarse) y pagos (desbloqueados por el admin)
--   3. Seguimiento de progreso por lección y descarga de recursos
--   4. Blindaje de RLS diferenciando rol 'admin' vs 'student'

-- Función auxiliar para verificar si el usuario autenticado es administrador
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    or exists (
      select 1 from public.student_profiles sp
      where sp.id = auth.uid() and sp.role = 'admin'
    ),
    false
  );
$$;

-- ── 1. student_profiles ──────────────────────────────────────────────────────
create table if not exists public.student_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Trigger para crear automáticamente el perfil del estudiante al registrarse
create or replace function public.handle_new_student_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.student_profiles (id, email, full_name, phone, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    case
      when (new.raw_app_meta_data ->> 'role') = 'admin' then 'admin'
      else 'student'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_student on auth.users;
create trigger on_auth_user_created_student
  after insert on auth.users
  for each row execute function public.handle_new_student_user();

-- ── 2. courses ───────────────────────────────────────────────────────────────
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text not null default '',
  description text not null,
  category text not null default 'Automatización & IA',
  level text not null default 'Todos los niveles' check (level in ('Inicial', 'Intermedio', 'Avanzado', 'Todos los niveles')),
  access_type text not null default 'free' check (access_type in ('free', 'paid', 'hybrid')),
  price_usd numeric(10, 2) not null default 0,
  duration_label text not null default '2h 30m',
  color text not null default '#e8703a',
  cover_url text,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── 3. course_lessons ────────────────────────────────────────────────────────
create table if not exists public.course_lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  slug text not null,
  module_title text not null,
  title text not null,
  summary text not null default '',
  duration_minutes int not null default 12,
  is_free_preview boolean not null default false,
  video_url text,
  content_md text not null default '',
  resources_json jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (course_id, slug)
);

-- ── 4. course_enrollments ────────────────────────────────────────────────────
create table if not exists public.course_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.student_profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  access_level text not null default 'free' check (access_level in ('free', 'full')),
  status text not null default 'active' check (status in ('active', 'expired', 'revoked')),
  completed_lesson_ids text[] not null default '{}',
  enrolled_at timestamptz not null default now(),
  expires_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, course_id)
);

-- ── Row Level Security (RLS) ─────────────────────────────────────────────────
alter table public.student_profiles enable row level security;
alter table public.courses enable row level security;
alter table public.course_lessons enable row level security;
alter table public.course_enrollments enable row level security;

-- student_profiles: cada alumno lee/actualiza su perfil; admin gestiona todos
create policy "student read own profile or admin" on public.student_profiles
  for select to authenticated
  using (id = auth.uid() or public.is_admin());

create policy "student update own profile" on public.student_profiles
  for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

create policy "admin manage profiles" on public.student_profiles
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- courses: lectura pública de cursos publicados; escritura solo admin
create policy "public read published courses" on public.courses
  for select to anon, authenticated
  using (is_published = true or public.is_admin());

create policy "admin write courses" on public.courses
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- course_lessons: lectura pública de metadatos de lecciones de cursos publicados; escritura solo admin
create policy "public read lessons of published courses" on public.course_lessons
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_lessons.course_id and (c.is_published = true or public.is_admin())
    )
  );

create policy "admin write lessons" on public.course_lessons
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- course_enrollments: el alumno lee sus matrículas, se auto-inscribe en modo 'free' y actualiza su progreso; admin control total
create policy "student read own enrollments" on public.course_enrollments
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy "student self enroll free or admin" on public.course_enrollments
  for insert to authenticated
  with check (
    (user_id = auth.uid() and access_level = 'free')
    or public.is_admin()
  );

create policy "student update own progress or admin" on public.course_enrollments
  for update to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

create policy "admin delete enrollments" on public.course_enrollments
  for delete to authenticated
  using (public.is_admin());
