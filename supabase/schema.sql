-- Nadaum 데이터베이스 (Supabase SQL Editor에 통째로 붙여 넣고 Run)
-- 표 6개 + 잠금 규칙(RLS): 로그인한 나만 내 줄을 읽고 쓴다.
-- 여러 번 Run 해도 안전하도록 'if not exists' / 'drop ... if exists'를 쓴다.

-- 0. 처음에 시험으로 만든 빈 표 정리
drop table if exists public.records;

-- 공통: 고칠 때마다 updated_at을 지금 시각으로 바꿔 주는 함수
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. 가치관 점수 (가치관 하나당 한 줄). "values"는 SQL 예약어라 따옴표로 감싼다
create table if not exists public."values" (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users on delete cascade,
  value_id    text not null,                                 -- 예: 'agency'
  desire      smallint check (desire between 1 and 7),       -- 갈망 1–7
  practice    smallint check (practice between 1 and 7),     -- 실현 1–7, 비어 있을 수 있음
  reason      text,
  counter     text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (user_id, value_id)
);

-- 2. 가치관 점수가 지나온 길
create table if not exists public.value_history (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users on delete cascade,
  value_id    text not null,
  desire      smallint check (desire between 1 and 7),
  practice    smallint check (practice between 1 and 7),
  note        text,                                          -- AI 제안과 내 확정값이 다를 때 등
  date        date not null default current_date,
  created_at  timestamptz not null default now()
);

-- 3. 인지 영역 (영역 하나당 한 줄)
create table if not exists public.cognitive (
  id             bigint generated always as identity primary key,
  user_id        uuid not null default auth.uid() references auth.users on delete cascade,
  area_id        text not null,                              -- 예: 'inductive'
  selected_type  text,                                       -- 비어 있으면 보류
  certainty      text check (certainty in ('높음', '낮음', '미정')),
  evidence       text,
  history        jsonb not null default '[]',                -- 고친 기록 (유형·확실성·날짜)
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  unique (user_id, area_id)
);

-- 4. 오늘 기록 (하루에 한 줄)
create table if not exists public.daily_checks (
  id           bigint generated always as identity primary key,
  user_id      uuid not null default auth.uid() references auth.users on delete cascade,
  date         date not null,
  agency       text check (agency in ('yes', 'some', 'not')),     -- 있었어 / 조금 / 아직이야
  agency_note  text,
  eudemonia    text check (eudemonia in ('yes', 'some', 'not')),
  eud_note     text,
  question     text,                                         -- 그날 바뀌는 질문
  answer       text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (user_id, date)
);

-- 5. 도구 답 (프루스트 설문: question_index = 문항 번호 / 외부 검사 기록: question_index = 0, detail에 결과)
create table if not exists public.tool_answers (
  id              bigint generated always as identity primary key,
  user_id         uuid not null default auth.uid() references auth.users on delete cascade,
  tool_id         text not null,                             -- 예: 'proust', 'mbti'
  question_index  integer not null default 0,
  answer          text,
  follow_up       text,                                      -- AI 한 걸음 더 질문
  follow_answer   text,
  reflection      text,
  detail          jsonb not null default '{}',               -- 단서, 외부 검사 결과·날짜·맞는 점·다른 점 등
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  unique (user_id, tool_id, question_index)
);

-- 6. 도구에서 담은 근거
create table if not exists public.evidence (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users on delete cascade,
  value_id    text not null,
  source      text,                                          -- 예: '프루스트 3'
  quote       text,
  date        date not null default current_date,
  created_at  timestamptz not null default now()
);

-- updated_at 자동 갱신 연결
drop trigger if exists touch on public."values";
create trigger touch before update on public."values" for each row execute function public.touch_updated_at();
drop trigger if exists touch on public.cognitive;
create trigger touch before update on public.cognitive for each row execute function public.touch_updated_at();
drop trigger if exists touch on public.daily_checks;
create trigger touch before update on public.daily_checks for each row execute function public.touch_updated_at();
drop trigger if exists touch on public.tool_answers;
create trigger touch before update on public.tool_answers for each row execute function public.touch_updated_at();

-- 잠금 규칙(RLS): 모든 표에 똑같이 "로그인한 나 = user_id 인 줄만"
do $$
declare t text;
begin
  foreach t in array array['values', 'value_history', 'cognitive', 'daily_checks', 'tool_answers', 'evidence'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "내 줄만" on public.%I', t);
    execute format(
      'create policy "내 줄만" on public.%I for all to authenticated
         using ((select auth.uid()) = user_id)
         with check ((select auth.uid()) = user_id)', t);
    -- 로그인한 사용자만 표를 쓸 수 있게 (로그인 안 한 사람은 권한 자체가 없음)
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end;
$$;
