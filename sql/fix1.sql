create or replace function public.is_staff() returns boolean language sql security definer stable set search_path=public as $$ select exists(select 1 from public.staff s where lower(s.email)=lower(auth.jwt()->>'email')) $$;
revoke all on function public.is_staff() from public,anon; grant execute on function public.is_staff() to authenticated;
do $$ declare t text; begin
 foreach t in array array['staff','settings','teachers','rooms','groups','students','enrollments','attendance','payments','exams','exam_scores','expenses'] loop
  execute format('drop policy if exists staff_all on %I', t);
  execute format('create policy staff_all on %I for all to authenticated using (public.is_staff()) with check (public.is_staff())', t);
 end loop; end $$;
