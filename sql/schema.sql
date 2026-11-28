create extension if not exists pgcrypto;
create table if not exists staff(email text primary key, name text, role text not null default 'admin', created_at timestamptz default now());
create table if not exists settings(key text primary key, value jsonb);
create table if not exists teachers(id bigint generated always as identity primary key, name text not null, phone text, subject text, pay_type text not null default 'percent', pay_value numeric not null default 0, notes text, active boolean not null default true, created_at timestamptz default now());
create table if not exists rooms(id bigint generated always as identity primary key, name text not null, capacity int not null default 20);
create table if not exists groups(id bigint generated always as identity primary key, name text not null, subject text, grade text, teacher_id bigint references teachers(id) on delete set null, room_id bigint references rooms(id) on delete set null, days int[] not null default '{}', start_time time, end_time time, fee numeric not null default 0, capacity int not null default 20, color text default '#6366f1', active boolean not null default true, created_at timestamptz default now());
create table if not exists students(id bigint generated always as identity primary key, code text, name text not null, phone text, parent_name text, parent_phone text, grade text, school text, notes text, status text not null default 'active', joined_at date not null default current_date, demo boolean default false, created_at timestamptz default now());
create table if not exists enrollments(id bigint generated always as identity primary key, student_id bigint not null references students(id) on delete cascade, group_id bigint not null references groups(id) on delete cascade, fee_override numeric, started_on date not null default current_date, active boolean not null default true, unique(student_id,group_id));
create table if not exists attendance(id bigint generated always as identity primary key, group_id bigint not null references groups(id) on delete cascade, student_id bigint not null references students(id) on delete cascade, date date not null, status text not null, unique(group_id,student_id,date));
create table if not exists payments(id bigint generated always as identity primary key, receipt_no int generated always as identity, student_id bigint not null references students(id) on delete cascade, group_id bigint references groups(id) on delete set null, month date not null, amount numeric not null, method text not null default 'cash', paid_at timestamptz not null default now(), note text);
create table if not exists exams(id bigint generated always as identity primary key, group_id bigint not null references groups(id) on delete cascade, title text not null, date date not null default current_date, max_score numeric not null default 100);
create table if not exists exam_scores(exam_id bigint not null references exams(id) on delete cascade, student_id bigint not null references students(id) on delete cascade, score numeric, primary key(exam_id,student_id));
create table if not exists expenses(id bigint generated always as identity primary key, category text not null, amount numeric not null, date date not null default current_date, note text);
create index if not exists att_date on attendance(date);
create index if not exists pay_month on payments(month);
do $$ declare t text; begin
 foreach t in array array['staff','settings','teachers','rooms','groups','students','enrollments','attendance','payments','exams','exam_scores','expenses'] loop
  execute format('alter table %I enable row level security', t);
  execute format('drop policy if exists staff_all on %I', t);
  execute format('create policy staff_all on %I for all to authenticated using (exists (select 1 from public.staff s where lower(s.email)=lower(auth.jwt()->>''email''))) with check (exists (select 1 from public.staff s where lower(s.email)=lower(auth.jwt()->>''email'')))', t);
  execute format('grant select,insert,update,delete on %I to authenticated', t);
 end loop;
end $$;
grant usage on all sequences in schema public to authenticated;
