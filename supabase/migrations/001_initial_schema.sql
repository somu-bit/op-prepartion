-- Police Academy Odia: initial Supabase schema
-- Run in the Supabase SQL Editor as project owner.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  mobile text,
  state text not null default 'Odisha',
  preferred_language text not null default 'odia' check (preferred_language in ('odia','english','hindi')),
  daily_goal_minutes integer not null default 180 check (daily_goal_minutes between 30 and 480),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles add column if not exists daily_goal_minutes integer not null default 180 check (daily_goal_minutes between 30 and 480);

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, mobile, state, preferred_language)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    nullif(new.raw_user_meta_data->>'mobile', ''),
    coalesce(new.raw_user_meta_data->>'state', 'Odisha'),
    coalesce(new.raw_user_meta_data->>'preferred_language', 'odia')
  ) on conflict (id) do nothing;

  -- Every public signup receives only the student role.
  insert into public.user_roles (user_id, role)
  values (new.id, 'student') on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_academy on auth.users;
create trigger on_auth_user_created_academy
after insert on auth.users
for each row execute procedure public.handle_new_user();

create table if not exists public.subjects (
  slug text primary key,
  title text not null,
  title_odia text,
  description text,
  sequence integer not null default 0,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chapters (
  slug text primary key,
  subject_slug text not null references public.subjects(slug) on delete cascade,
  title text not null,
  sequence integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  slug text primary key,
  chapter_slug text not null references public.chapters(slug) on delete cascade,
  title text not null,
  title_english text,
  introduction text,
  difficulty text not null default 'beginner' check (difficulty in ('beginner','intermediate','advanced')),
  sequence integer not null default 0,
  estimated_minutes integer not null default 15 check (estimated_minutes > 0),
  odia_content jsonb not null default '{}'::jsonb,
  english_content jsonb not null default '{}'::jsonb,
  definitions jsonb not null default '[]'::jsonb,
  examples jsonb not null default '[]'::jsonb,
  common_mistakes jsonb not null default '[]'::jsonb,
  attachments jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_chapters_subject_sequence on public.chapters(subject_slug, sequence);
create index if not exists idx_lessons_chapter_sequence on public.lessons(chapter_slug, sequence);
create index if not exists idx_lessons_published on public.lessons(published, status);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null references public.lessons(slug) on delete cascade,
  status text not null default 'started' check (status in ('locked','available','started','assessment_pending','completed','revision_required')),
  completed_at timestamptz,
  time_spent_seconds integer not null default 0 check (time_spent_seconds >= 0),
  updated_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);
create index if not exists idx_lesson_progress_user on public.lesson_progress(user_id, status);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id text references public.lessons(slug) on delete set null,
  subject_slug text references public.subjects(slug) on delete set null,
  question_text text not null,
  explanation text,
  difficulty text not null default 'beginner' check (difficulty in ('beginner','intermediate','advanced')),
  question_type text not null default 'mcq',
  source_type text not null default 'academy_original' check (source_type in ('academy_original','verified_previous_year','admin_created')),
  source_reference text,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create index if not exists idx_questions_lesson on public.questions(lesson_id);
create index if not exists idx_questions_subject on public.questions(subject_slug);

create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_text text not null,
  option_order integer not null default 0,
  is_correct boolean not null default false
);
create index if not exists idx_question_options_question on public.question_options(question_id, option_order);

create table if not exists public.practice_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text references public.lessons(slug) on delete set null,
  attempt_type text not null default 'practice' check (attempt_type in ('practice','assessment','mock','chapter_test','subject_test')),
  score numeric(8,2) not null default 0,
  accuracy numeric(5,2) not null default 0 check (accuracy >= 0 and accuracy <= 100),
  correct_count integer not null default 0,
  incorrect_count integer not null default 0,
  duration_seconds integer not null default 0,
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists idx_practice_attempts_user_time on public.practice_attempts(user_id, created_at desc);
create index if not exists idx_practice_attempts_lesson on public.practice_attempts(user_id, lesson_id, created_at desc);

create table if not exists public.examinations (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  exam_type text not null default 'mock' check (exam_type in ('topic','chapter','subject','full_mock','previous_year')),
  duration_minutes integer not null default 120,
  total_questions integer not null default 100,
  total_marks numeric(8,2) not null default 100,
  marks_per_correct numeric(6,2) not null default 1,
  negative_mark numeric(6,2) not null default 0.25,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.examination_questions (
  id uuid primary key default gen_random_uuid(),
  examination_id uuid not null references public.examinations(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  question_order integer not null,
  unique(examination_id, question_order),
  unique(examination_id, question_id)
);

create table if not exists public.examination_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  examination_id uuid not null references public.examinations(id) on delete cascade,
  score numeric(8,2) not null default 0,
  correct_count integer not null default 0,
  incorrect_count integer not null default 0,
  unanswered_count integer not null default 0,
  accuracy numeric(5,2) not null default 0,
  duration_seconds integer not null default 0,
  submitted_at timestamptz not null default now()
);
create index if not exists idx_exam_attempts_user on public.examination_attempts(user_id, submitted_at desc);

create table if not exists public.examination_responses (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.examination_attempts(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_option_id uuid references public.question_options(id) on delete set null,
  marked_for_review boolean not null default false,
  is_correct boolean,
  unique(attempt_id, question_id)
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text references public.lessons(slug) on delete set null,
  duration_seconds integer not null check (duration_seconds > 0),
  started_at timestamptz not null default now()
);
create index if not exists idx_study_sessions_user_date on public.study_sessions(user_id, started_at desc);

create table if not exists public.planner_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  planned_date date not null default current_date,
  duration_minutes integer,
  subject_slug text references public.subjects(slug) on delete set null,
  completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_planner_tasks_user_date on public.planner_tasks(user_id, planned_date);

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null references public.lessons(slug) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

create table if not exists public.revision_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text references public.lessons(slug) on delete set null,
  question_id uuid references public.questions(id) on delete set null,
  attempt_id uuid references public.practice_attempts(id) on delete set null,
  item_type text not null default 'mistake' check (item_type in ('mistake','saved_question','formula','vocabulary','rule')),
  notes text,
  next_review_at timestamptz,
  review_count integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_revision_user_review on public.revision_items(user_id, next_review_at);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_key text not null,
  title text not null,
  description text,
  awarded_at timestamptz not null default now(),
  unique(user_id, achievement_key)
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  type text not null default 'general',
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.video_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  channel_name text,
  language text not null default 'odia' check (language in ('odia','hindi','english')),
  video_url text not null,
  playlist_url text,
  topic_slug text,
  description text,
  verified_at timestamptz,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.current_affairs (
  id uuid primary key default gen_random_uuid(),
  headline text not null,
  summary text not null,
  event_date date not null,
  source_name text not null,
  source_url text not null,
  category text,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create index if not exists idx_current_affairs_event_date on public.current_affairs(event_date desc);

-- Start a lesson only if it is published and earlier sequence items in that chapter are complete.
create or replace function public.start_lesson(p_lesson_slug text)
returns void
language plpgsql security definer
set search_path = public
as $$
declare
  v_chapter_slug text;
  v_sequence integer;
  v_published boolean;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select chapter_slug, sequence, published into v_chapter_slug, v_sequence, v_published
  from public.lessons where slug = p_lesson_slug and status = 'published';
  if not found or not v_published then raise exception 'Lesson is not published'; end if;
  if exists (
    select 1 from public.lessons prior
    where prior.chapter_slug = v_chapter_slug
      and prior.sequence < v_sequence
      and prior.published = true
      and not exists (
        select 1 from public.lesson_progress lp
        where lp.user_id = auth.uid() and lp.lesson_id = prior.slug and lp.status = 'completed'
      )
  ) then raise exception 'Complete the previous lesson before starting this one'; end if;
  insert into public.lesson_progress(user_id, lesson_id, status)
  values(auth.uid(), p_lesson_slug, 'started')
  on conflict(user_id, lesson_id) do update set status = case
    when lesson_progress.status = 'completed' then 'completed'
    else 'started' end,
    updated_at = now();
end;
$$;

-- A lesson can be completed only after a saved assessment attempt at or above 70%.
create or replace function public.complete_lesson(p_lesson_slug text)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if not exists (
    select 1 from public.practice_attempts pa
    where pa.user_id = auth.uid()
      and pa.lesson_id = p_lesson_slug
      and pa.attempt_type = 'assessment'
      and pa.accuracy >= 70
  ) then raise exception 'A passing assessment score of at least 70% is required'; end if;
  perform public.start_lesson(p_lesson_slug);
  update public.lesson_progress
  set status = 'completed', completed_at = now(), updated_at = now()
  where user_id = auth.uid() and lesson_id = p_lesson_slug;
end;
$$;

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.subjects enable row level security;
alter table public.chapters enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;
alter table public.practice_attempts enable row level security;
alter table public.examinations enable row level security;
alter table public.examination_questions enable row level security;
alter table public.examination_attempts enable row level security;
alter table public.examination_responses enable row level security;
alter table public.study_sessions enable row level security;
alter table public.planner_tasks enable row level security;
alter table public.bookmarks enable row level security;
alter table public.revision_items enable row level security;
alter table public.achievements enable row level security;
alter table public.announcements enable row level security;
alter table public.video_resources enable row level security;
alter table public.current_affairs enable row level security;

-- Profiles: students see and update only their own profile; admins can inspect profiles.
drop policy if exists profiles_select_self_or_admin on public.profiles;
create policy profiles_select_self_or_admin on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_update_self_or_admin on public.profiles;
create policy profiles_update_self_or_admin on public.profiles for update to authenticated using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());

-- Roles: users can read their own role; only admins can manage roles.
drop policy if exists roles_select_self_or_admin on public.user_roles;
create policy roles_select_self_or_admin on public.user_roles for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists roles_admin_manage on public.user_roles;
create policy roles_admin_manage on public.user_roles for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Published content is readable to authenticated students; admins can manage all content.
create policy subjects_read_published on public.subjects for select to authenticated using (published = true or public.is_admin());
create policy subjects_admin_manage on public.subjects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy chapters_read_published on public.chapters for select to authenticated using (published = true or public.is_admin());
create policy chapters_admin_manage on public.chapters for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy lessons_read_published on public.lessons for select to authenticated using ((published = true and status = 'published') or public.is_admin());
create policy lessons_admin_manage on public.lessons for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy questions_read_published on public.questions for select to authenticated using (published = true or public.is_admin());
create policy questions_admin_manage on public.questions for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy question_options_read on public.question_options for select to authenticated using (exists(select 1 from public.questions q where q.id = question_id and (q.published = true or public.is_admin())));
create policy question_options_admin_manage on public.question_options for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy examinations_read_published on public.examinations for select to authenticated using (published = true or public.is_admin());
create policy examinations_admin_manage on public.examinations for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy examination_questions_read on public.examination_questions for select to authenticated using (exists(select 1 from public.examinations e where e.id = examination_id and (e.published = true or public.is_admin())));
create policy examination_questions_admin_manage on public.examination_questions for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Student-private records: only the owner or admin can access them.
create policy lesson_progress_owner_select on public.lesson_progress for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy lesson_progress_owner_insert on public.lesson_progress for insert to authenticated with check (user_id = auth.uid() or public.is_admin());
create policy lesson_progress_owner_update on public.lesson_progress for update to authenticated using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy practice_attempts_owner_all on public.practice_attempts for all to authenticated using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy examination_attempts_owner_all on public.examination_attempts for all to authenticated using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy examination_responses_owner_all on public.examination_responses for all to authenticated using (exists(select 1 from public.examination_attempts a where a.id = attempt_id and (a.user_id = auth.uid() or public.is_admin()))) with check (exists(select 1 from public.examination_attempts a where a.id = attempt_id and (a.user_id = auth.uid() or public.is_admin())));
create policy study_sessions_owner_all on public.study_sessions for all to authenticated using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy planner_tasks_owner_all on public.planner_tasks for all to authenticated using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy bookmarks_owner_all on public.bookmarks for all to authenticated using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy revision_items_owner_all on public.revision_items for all to authenticated using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy achievements_owner_read on public.achievements for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy achievements_admin_manage on public.achievements for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Public-to-students academy notices and resources, manageable only by admins.
create policy announcements_read_published on public.announcements for select to authenticated using (published = true or public.is_admin());
create policy announcements_admin_manage on public.announcements for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy video_resources_read_published on public.video_resources for select to authenticated using (published = true or public.is_admin());
create policy video_resources_admin_manage on public.video_resources for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy current_affairs_read_published on public.current_affairs for select to authenticated using (published = true or public.is_admin());
create policy current_affairs_admin_manage on public.current_affairs for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- RPC functions are callable by signed-in users only; all user IDs come from auth.uid().
revoke all on function public.start_lesson(text) from public;
revoke all on function public.complete_lesson(text) from public;
grant execute on function public.start_lesson(text) to authenticated;
grant execute on function public.complete_lesson(text) to authenticated;

-- A student cannot reveal or write answer keys via question_options.
-- question_options has no student SELECT policy: evaluation occurs in a trusted RPC.
create unique index if not exists uq_questions_question_text on public.questions(question_text);

-- Store/evaluate an attempt server-side. The browser submits question text + selected index only;
-- correct answer indexes and marks are read from the protected database answer key.
create or replace function public.record_practice_attempt(
  p_lesson_id text,
  p_attempt_type text,
  p_duration_seconds integer,
  p_answers jsonb
)
returns jsonb
language plpgsql security definer
set search_path = public
as $$
declare
  v_item jsonb;
  v_question_id uuid;
  v_question_lesson text;
  v_seen_question_ids uuid[] := '{}'::uuid[];
  v_expected_count integer;
  v_question_text text;
  v_explanation text;
  v_options jsonb;
  v_correct_index integer;
  v_chosen_index integer;
  v_is_correct boolean;
  v_answer_rows jsonb := '[]'::jsonb;
  v_total integer := 0;
  v_correct integer := 0;
  v_incorrect integer := 0;
  v_unanswered integer := 0;
  v_accuracy numeric(5,2) := 0;
  v_score numeric(8,2) := 0;
  v_attempt_id uuid;
  v_kind text := coalesce(p_attempt_type, 'practice');
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if v_kind not in ('practice','assessment','mock','chapter_test','subject_test') then
    raise exception 'Invalid attempt type';
  end if;
  if p_answers is null or jsonb_typeof(p_answers) <> 'array' then raise exception 'Answers must be an array'; end if;
  if v_kind = 'assessment' and p_lesson_id is null then raise exception 'A lesson is required for a topic assessment'; end if;
  if v_kind = 'assessment' then
    select count(*) into v_expected_count from public.questions q
    where q.lesson_id = p_lesson_id and q.published = true;
    if v_expected_count < 1 or v_expected_count <> jsonb_array_length(p_answers) then
      raise exception 'Submit the complete published question set for this lesson';
    end if;
  end if;

  for v_item in select value from jsonb_array_elements(p_answers)
  loop
    v_total := v_total + 1;
    v_question_text := v_item->>'question';
    v_chosen_index := nullif(v_item->>'chosenIndex', '')::integer;

    select q.id, q.lesson_id, q.explanation
      into v_question_id, v_question_lesson, v_explanation
    from public.questions q
    where q.question_text = v_question_text
      and q.published = true
      and (p_lesson_id is null or q.lesson_id = p_lesson_id)
    limit 1;
    if v_question_id is null then
      raise exception 'Question is not present in the published question bank: %', v_question_text;
    end if;
    if p_lesson_id is not null and v_question_lesson is distinct from p_lesson_id then
      raise exception 'The submitted question does not belong to this lesson';
    end if;
    if v_question_id = any(v_seen_question_ids) then
      raise exception 'A question cannot be submitted more than once in an attempt';
    end if;
    v_seen_question_ids := array_append(v_seen_question_ids, v_question_id);

    select min(o.option_order) into v_correct_index
    from public.question_options o
    where o.question_id = v_question_id and o.is_correct = true;
    if v_correct_index is null then raise exception 'Question answer key is not configured'; end if;

    select jsonb_agg(o.option_text order by o.option_order) into v_options
    from public.question_options o where o.question_id = v_question_id;
    v_is_correct := v_chosen_index is not null and v_chosen_index = v_correct_index;
    if v_chosen_index is null then v_unanswered := v_unanswered + 1;
    elsif v_is_correct then v_correct := v_correct + 1;
    else v_incorrect := v_incorrect + 1;
    end if;

    v_answer_rows := v_answer_rows || jsonb_build_array(jsonb_build_object(
      'question', v_question_text,
      'options', coalesce(v_options, '[]'::jsonb),
      'chosenIndex', v_chosen_index,
      'correctIndex', v_correct_index,
      'correct', v_is_correct,
      'explanation', coalesce(v_explanation, ''),
      'lessonId', v_question_lesson
    ));
    v_question_id := null;
  end loop;

  if v_total > 0 then v_accuracy := round((v_correct::numeric / v_total::numeric) * 100, 2); end if;
  if v_kind = 'mock' then v_score := v_correct - (v_incorrect * 0.25);
  else v_score := v_correct; end if;

  insert into public.practice_attempts(
    user_id, lesson_id, attempt_type, score, accuracy,
    correct_count, incorrect_count, duration_seconds, answers
  ) values (
    auth.uid(), p_lesson_id, v_kind, v_score, v_accuracy,
    v_correct, v_incorrect, greatest(coalesce(p_duration_seconds, 0), 0), v_answer_rows
  ) returning id into v_attempt_id;

  return jsonb_build_object(
    'id', v_attempt_id,
    'lesson_id', p_lesson_id,
    'attempt_type', v_kind,
    'score', v_score,
    'accuracy', v_accuracy,
    'correct_count', v_correct,
    'incorrect_count', v_incorrect,
    'unanswered_count', v_unanswered,
    'answers', v_answer_rows
  );
end;
$$;

-- Keep student records private. Attempt scores may only be created through the scoring RPC.
drop policy if exists practice_attempts_owner_all on public.practice_attempts;
create policy practice_attempts_owner_select on public.practice_attempts for select to authenticated using (user_id = auth.uid() or public.is_admin());

-- A completed lesson status is accepted only with a server-recorded passing assessment.
create or replace function public.guard_lesson_progress_completion()
returns trigger
language plpgsql security definer
set search_path = public
as $$
declare
  v_chapter_slug text;
  v_sequence integer;
begin
  if new.status = 'completed' then
    if not exists (
      select 1 from public.practice_attempts pa
      where pa.user_id = new.user_id
        and pa.lesson_id = new.lesson_id
        and pa.attempt_type = 'assessment'
        and pa.accuracy >= 70
    ) then raise exception 'A passed assessment of at least 70% is required'; end if;

    select chapter_slug, sequence into v_chapter_slug, v_sequence
    from public.lessons where slug = new.lesson_id and published = true and status = 'published';
    if not found then raise exception 'Only published lessons can be completed'; end if;

    if exists (
      select 1 from public.lessons prior
      where prior.chapter_slug = v_chapter_slug
        and prior.sequence < v_sequence
        and prior.published = true
        and prior.status = 'published'
        and not exists (
          select 1 from public.lesson_progress lp
          where lp.user_id = new.user_id
            and lp.lesson_id = prior.slug
            and lp.status = 'completed'
        )
    ) then raise exception 'Complete the previous lesson before unlocking this one'; end if;
  end if;
  return new;
end;
$$;
drop trigger if exists lesson_progress_completion_guard on public.lesson_progress;
create trigger lesson_progress_completion_guard
before insert or update on public.lesson_progress
for each row execute procedure public.guard_lesson_progress_completion();

revoke all on function public.record_practice_attempt(text,text,integer,jsonb) from public;
grant execute on function public.record_practice_attempt(text,text,integer,jsonb) to authenticated;

drop policy if exists question_options_read on public.question_options;
