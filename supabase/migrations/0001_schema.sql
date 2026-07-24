-- Duo Brezhoneg — sprint 1 schema

create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  username text,
  hearts int not null default 5,
  xp int not null default 0,
  streak int not null default 0,
  last_activity_date date,
  created_at timestamptz not null default now()
);

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  order_index int not null
);

create table if not exists units (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id) on delete cascade,
  title text not null,
  order_index int not null
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references units(id) on delete cascade,
  title text not null,
  order_index int not null
);

create table if not exists vocabulary (
  id uuid primary key default gen_random_uuid(),
  breton text not null,
  francais text not null,
  ipa text,
  audio_url text,
  category text,
  mutation_notes text -- ex: "mutation douce après 'ma'"
);

create table if not exists exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references lessons(id) on delete cascade,
  type text not null check (type in ('qcm', 'association', 'completion', 'reorder')),
  prompt text not null,
  correct_answer text not null,
  options jsonb, -- array de choix (qcm) ou de mots (reorder)
  vocabulary_id uuid references vocabulary(id) on delete set null,
  order_index int not null
);

create table if not exists user_progress (
  user_id uuid references profiles(id) on delete cascade,
  lesson_id uuid references lessons(id) on delete cascade,
  status text not null default 'locked' check (status in ('locked', 'available', 'completed')),
  score int,
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

create index if not exists units_course_id_idx on units(course_id);
create index if not exists lessons_unit_id_idx on lessons(unit_id);
create index if not exists exercises_lesson_id_idx on exercises(lesson_id);
create index if not exists user_progress_user_id_idx on user_progress(user_id);
