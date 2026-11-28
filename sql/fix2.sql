insert into payments(student_id,group_id,month,amount,method,paid_at)
select e.student_id,e.group_id,'2026-11-01',g.fee,(array['cash','cash','cash','wallet','transfer'])[1+floor(random()*5)::int],timestamp '2026-11-10'+ (random()*17)*interval '1 day'+interval '16 hours'
from enrollments e join groups g on g.id=e.group_id
where not exists(select 1 from payments p where p.student_id=e.student_id and p.group_id=e.group_id and p.month='2026-11-01') and random()<0.6;
update expenses set amount=5500 where category='إيجار';
update expenses set amount=4500 where category='رواتب إدارة';
update expenses set amount=700 where category='نظافة';
