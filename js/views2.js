/* ---------- teachers ---------- */
VIEWS.teachers=el=>{
 const mk=mkey(new Date());
 el.innerHTML=`<div class="bar"><span class="grow"></span><button class="btn pri" id="add">${ic('plus','sm')} ${t('add_teacher')}</button></div>
 <div class="grid g3">${S.teachers.map(T=>{const gs=S.groups.filter(g=>g.teacher_id===T.id&&g.active);const stu=new Set(gs.flatMap(g=>(IX.enrByGroup[g.id]||[]).map(e=>e.student_id)));
  return `<div class="card gcard" data-id="${T.id}"><div class="row" style="gap:14px;margin-bottom:14px">${avatar(T.name,52)}<div style="flex:1"><b style="font-size:17px">${esc(T.name)}</b><div class="mut">${esc(subjL(T.subject||''))}</div></div>${T.active?'':`<span class="badge">${t('inactive')}</span>`}</div>
  <div class="meta"><div>${ic('layers','sm')} ${gs.length} ${t('groups_n')} · ${stu.size} ${t('students_n')}</div><div>${ic('phone','sm')} <span dir="ltr">${esc(T.phone||'—')}</span></div><div>${ic('wallet','sm')} ${T.pay_type==='fixed'?t('fixed')+': '+money(T.pay_value):T.pay_value+'% '+t('percent')}</div></div>
  <div class="row sp" style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)"><span class="mut">${t('earn_month')}</span><b style="color:var(--ok)">${money(teacherEarn(T.id,mk))}</b></div></div>`}).join('')||empty()}</div>`;
 $('#add').onclick=()=>teacherForm();
 $$('.gcard').forEach(c=>c.onclick=()=>teacherForm(IX.teacher[c.dataset.id]));
};
function teacherForm(T){
 const m=formModal({title:T?t('edit_teacher'):t('add_teacher'),values:T||{pay_type:'percent',pay_value:40},
 fields:[{k:'name',l:t('name'),req:1,full:1},{k:'subject',l:t('subject'),type:'select',opts:Object.keys(SUBJ_EN).map(s=>[s,subjL(s)])},{k:'phone',l:t('phone')},{k:'pay_type',l:t('pay_type'),type:'select',opts:[['percent',t('percent')],['fixed',t('fixed')]]},{k:'pay_value',l:t('pay_value'),type:'number',min:0,req:1},{k:'notes',l:t('notes'),type:'textarea',full:1}],
 onSave:async o=>{await dbSave('teachers',T?{...o,id:T.id}:o);rerender()}});
 if(T){const b=document.createElement('button');b.type='button';b.className='btn bad';b.innerHTML=ic('trash','sm')+' '+t('del');b.onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('teachers',T.id);m.close();rerender()}));$('.mf',m.ov).prepend(b)}
}
/* ---------- groups ---------- */
VIEWS.groups=(el,arg)=>{
 if(arg)return groupDetail(el,+arg);
 el.innerHTML=`<div class="bar"><span class="grow"></span><button class="btn pri" id="add">${ic('plus','sm')} ${t('add_group')}</button></div>
 <div class="grid g3">${S.groups.map(g=>{const n=(IX.enrByGroup[g.id]||[]).length,r=attStats(a=>a.group_id===g.id).rate;
  return `<div class="card gcard" data-id="${g.id}"><div class="stripe" style="background:${g.color}"></div>
  <div class="row sp"><b style="font-size:17px">${esc(g.name)}</b>${n>=g.capacity?`<span class="badge warn">${t('full')}</span>`:''}</div>
  <div class="mut" style="margin-bottom:12px">${esc(subjL(g.subject||''))} · ${gradeL(g.grade||'')}</div>
  <div class="meta"><div>${ic('teacher','sm')} ${esc(IX.teacher[g.teacher_id]?.name||'—')}</div><div>${ic('clock','sm')} ${g.days.map(d=>dshort(d)).join('، ')} · ${hm12(g.start_time)} - ${hm12(g.end_time)}</div><div>${ic('pin','sm')} ${esc(IX.room[g.room_id]?.name||'—')}</div></div>
  <div style="margin-top:14px"><div class="row sp" style="margin-bottom:6px"><span class="mut">${n}/${g.capacity} ${t('enrolled')}</span><b>${money(g.fee)}</b></div><div class="prog"><i style="width:${Math.min(100,n/g.capacity*100)}%;background:${g.color}"></i></div></div></div>`}).join('')||empty()}</div>`;
 $('#add').onclick=()=>groupForm();
 $$('.gcard').forEach(c=>c.onclick=()=>location.hash='#/groups/'+c.dataset.id);
};
function groupForm(g){
 const m=formModal({title:g?t('edit_group'):t('add_group'),lg:true,values:g||{capacity:20,color:COLORS[S.groups.length%COLORS.length],days:[],start_time:'16:00',end_time:'18:00'},
 fields:[{k:'name',l:t('name'),req:1,full:1},{k:'subject',l:t('subject'),type:'select',opts:Object.keys(SUBJ_EN).map(s=>[s,subjL(s)])},{k:'grade',l:t('grade'),type:'select',opts:GRADES.map(x=>[x,gradeL(x)])},
 {k:'teacher_id',l:t('teacher'),type:'select',opts:[['',t('none')],...S.teachers.map(x=>[x.id,x.name])]},{k:'room_id',l:t('room'),type:'select',opts:[['',t('none')],...S.rooms.map(x=>[x.id,x.name])]},
 {k:'days',l:t('days'),type:'days',full:1},{k:'start_time',l:t('from'),type:'time'},{k:'end_time',l:t('to'),type:'time'},{k:'fee',l:t('fee'),type:'number',min:0,req:1},{k:'capacity',l:t('capacity'),type:'number',min:1},{k:'color',l:t('color'),type:'color',full:1}],
 onSave:async o=>{o.teacher_id=o.teacher_id?+o.teacher_id:null;o.room_id=o.room_id?+o.room_id:null;const r=await dbSave('groups',g?{...o,id:g.id}:o);rerender()}});
 if(g){const b=document.createElement('button');b.type='button';b.className='btn bad';b.innerHTML=ic('trash','sm')+' '+t('del');b.onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('groups',g.id);m.close();location.hash='#/groups'}));$('.mf',m.ov).prepend(b)}
}
function groupDetail(el,id){
 const g=IX.group[id];if(!g){el.innerHTML=empty();return}
 const enr=IX.enrByGroup[id]||[],mk=mkey(new Date());
 const dues=duesFor(mk).filter(r=>r.g.id===id);
 const sess=[...new Set(S.attendance.filter(a=>a.group_id===id).map(a=>a.date))].sort().reverse().slice(0,8);
 const r=attStats(a=>a.group_id===id).rate;
 el.innerHTML=`<div class="bar"><a class="btn" href="#/groups">${ic('x','sm')} ${t('groups')}</a><span class="grow"></span><a class="btn" href="#/attendance/${id}">${ic('checkc','sm')} ${t('take_att')}</a><button class="btn" id="ed">${ic('edit','sm')} ${t('edit')}</button></div>
 <div class="card" style="border-top:6px solid ${g.color};margin-bottom:18px"><div class="row sp" style="flex-wrap:wrap;gap:18px"><div><h2 style="font-size:24px">${esc(g.name)}</h2><div class="mut">${esc(subjL(g.subject||''))} · ${gradeL(g.grade||'')} · ${esc(IX.teacher[g.teacher_id]?.name||'')} · ${esc(IX.room[g.room_id]?.name||'')}</div><div class="mut" style="margin-top:4px">${g.days.map(d=>dname(d)).join('، ')} · ${hm12(g.start_time)} - ${hm12(g.end_time)}</div></div>
 <div class="row" style="gap:28px"><div><div class="mut">${t('enrolled')}</div><b style="font-size:24px">${enr.length}/${g.capacity}</b></div><div><div class="mut">${t('fee')}</div><b style="font-size:24px">${money(g.fee)}</b></div><div><div class="mut">${t('att_rate')}</div><b style="font-size:24px">${pct(r)}</b></div></div></div></div>
 <div class="grid g21" style="align-items:start"><div class="card"><h3><span class="grow">${t('students')}</span><button class="btn sm" id="addst">${ic('plus','sm')} ${t('add_student_to_group')}</button></h3>
 ${enr.length?`<table class="tbl"><tbody>${enr.map(e=>{const s=IX.student[e.student_id];if(!s)return '';const d=dues.find(x=>x.e.id===e.id);const a=attStats(x=>x.group_id===id&&x.student_id===s.id).rate;return `<tr class="click" data-s="${s.id}"><td><div class="who">${avatar(s.name)}<div><b>${esc(s.name)}</b><small>${gradeL(s.grade||'')}</small></div></div></td><td>${pct(a)}</td><td>${d?statusBadge(d.status):''}</td><td style="text-align:end"><button class="btn sm bad ic" data-un="${e.id}">${ic('x','sm')}</button></td></tr>`}).join('')}</tbody></table>`:empty(t('no_students'))}</div>
 <div class="card"><h3>${t('sessions')}</h3><div class="list">${sess.map(d=>{const x=attStats(a=>a.group_id===id&&a.date===d);return `<a class="row sp" href="#/attendance/${id}/${d}"><b>${fdate(d)}</b><span class="badge ${x.rate>.85?'ok':x.rate>.7?'warn':'bad'}">${x.ok}/${x.n}</span></a>`}).join('')||empty()}</div></div></div>`;
 $('#ed').onclick=()=>groupForm(g);
 $$('tr.click').forEach(tr=>tr.onclick=e=>{if(!e.target.closest('button'))location.hash='#/students/'+tr.dataset.s});
 $$('[data-un]').forEach(b=>b.onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('enrollments',+b.dataset.un);rerender()})));
 $('#addst').onclick=()=>{const have=new Set(enr.map(e=>e.student_id));const opts=S.students.filter(s=>s.status==='active'&&!have.has(s.id));
  formModal({title:t('add_student_to_group'),fields:[{k:'student_id',l:t('students'),type:'select',opts:opts.map(s=>[s.id,`${s.name} (${gradeL(s.grade||'')})`]),req:1,full:1}],onSave:async o=>{await dbSave('enrollments',{student_id:+o.student_id,group_id:id,started_on:today()});rerender()}})};
}
/* ---------- schedule ---------- */
let schF={teacher:'',room:''};
VIEWS.schedule=el=>{
 const H0=12,H1=22,wd=new Date().getDay();
 const gs=S.groups.filter(g=>g.active&&(!schF.teacher||g.teacher_id==schF.teacher)&&(!schF.room||g.room_id==schF.room));
 const conf=new Set();
 S.groups.filter(g=>g.active).forEach(a=>S.groups.filter(g=>g.active).forEach(b=>{if(a.id<b.id&&(a.room_id&&a.room_id===b.room_id||a.teacher_id&&a.teacher_id===b.teacher_id)&&a.days.some(d=>b.days.includes(d))&&a.start_time<b.end_time&&b.start_time<a.end_time){conf.add(a.id);conf.add(b.id)}}));
 const tm=s=>{const[h,m]=s.split(':').map(Number);return h+m/60};
 const lanes=d=>{const L=gs.filter(g=>g.days.includes(d)).sort((a,b)=>a.start_time.localeCompare(b.start_time));const out=[];let cl=[],end='';L.forEach(g=>{if(cl.length&&g.start_time>=end){cl.forEach(x=>x.n=cl.nl);cl=[];end=''}let lane=0;while(cl.some(x=>x.lane===lane&&x.g.end_time>g.start_time))lane++;const o={g,lane};cl.push(o);cl.nl=Math.max(cl.nl||0,lane+1);out.push(o);if(g.end_time>end)end=g.end_time});cl.forEach(x=>x.n=cl.nl);return out};
 const cols=dayOrder.map(d=>`<div class="col ${d===wd?'today':''}" style="height:${(H1-H0)*64}px">${lanes(d).map(({g,lane,n})=>`<div class="blk ${conf.has(g.id)?'cf':''}" data-g="${g.id}" style="--bc:${g.color};background:${g.color};top:${(tm(g.start_time)-H0)*64}px;height:${(tm(g.end_time)-tm(g.start_time))*64-3}px;inset-inline-start:calc(${lane*100/n}% + 3px);inset-inline-end:auto;width:calc(${100/n}% - 6px)"><b>${esc(g.name)}</b>${hm12(g.start_time)}${n<3?`<br>${esc(IX.teacher[g.teacher_id]?.name||'')}<br>${esc(IX.room[g.room_id]?.name||'')}`:''}</div>`).join('')}</div>`).join('');
 el.innerHTML=`<div class="bar"><select class="sel" id="ft" style="width:auto"><option value="">${t('filter_teacher')}</option>${S.teachers.map(x=>`<option value="${x.id}" ${schF.teacher==x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><select class="sel" id="fr" style="width:auto"><option value="">${t('filter_room')}</option>${S.rooms.map(x=>`<option value="${x.id}" ${schF.room==x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><span class="grow"></span>${conf.size?`<span class="badge bad">${ic('alert','sm')} ${t('conflict')}</span>`:''}<button class="btn pri" id="add">${ic('plus','sm')} ${t('add_group')}</button></div>
 <div class="sch"><div class="hd"></div>${dayOrder.map(d=>`<div class="hd ${d===wd?'today':''}">${dname(d)}</div>`).join('')}
 <div class="hrs">${Array.from({length:H1-H0},(_,i)=>`<div>${hm12(pad(H0+i)+':00')}</div>`).join('')}</div>${cols}</div>`;
 $('#ft').onchange=e=>{schF.teacher=e.target.value;rerender()};$('#fr').onchange=e=>{schF.room=e.target.value;rerender()};$('#add').onclick=()=>groupForm();
 $$('.blk').forEach(b=>b.onclick=()=>location.hash='#/groups/'+b.dataset.g);
 if(innerWidth<=980){const c=$('.col.today'),sc=$('.sch');if(c&&sc){const x=sc.getBoundingClientRect(),y=c.getBoundingClientRect();sc.scrollLeft+=(y.left+y.width/2)-(x.left+x.width/2)}}
};
/* ---------- attendance ---------- */
VIEWS.attendance=(el,arg)=>{
 const[gid0,date0]=(arg||'').split('/');
 const wd=new Date().getDay();
 const ag=S.groups.filter(g=>g.active);
 let gid=+gid0||(ag.find(g=>g.days.includes(wd))||ag[0])?.id;let date=date0||today();
 const g=IX.group[gid];
 const draw=()=>{
  const enr=(IX.enrByGroup[gid]||[]).map(e=>IX.student[e.student_id]).filter(s=>s&&s.status==='active').sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  const cur={};S.attendance.filter(a=>a.group_id===gid&&a.date===date).forEach(a=>cur[a.student_id]=a.status);
  const meets=g&&g.days.includes(new Date(date+'T12:00:00').getDay());
  el.innerHTML=`<div class="bar"><select class="sel" id="ag" style="width:auto;min-width:260px">${ag.map(x=>`<option value="${x.id}" ${x.id===gid?'selected':''}>${esc(x.name)}</option>`).join('')}</select><input class="inp" type="date" id="ad" value="${date}" style="width:auto"><span class="grow"></span>${g&&!meets?`<span class="badge warn">${t('not_meet')}</span>`:''}<button class="btn" id="allp">${ic('checkc','sm')} ${t('all_present')}</button><button class="btn pri" id="sv">${ic('check','sm')} ${t('save')}</button></div>
  <div class="grid g21" style="align-items:start"><div class="card">${enr.length?enr.map(s=>`<div class="att-row" data-s="${s.id}"><div class="who">${avatar(s.name)}<div><b>${esc(s.name)}</b><small>${gradeL(s.grade||'')}</small></div></div><div class="stat">${['present','late','absent','excused'].map(k=>`<button data-s="${k}" class="${cur[s.id]===k?'on':''}">${t(k)}</button>`).join('')}</div></div>`).join(''):empty(t('no_students'))}</div>
  <div class="card"><h3>${t('att_rate')}</h3><div id="sum"></div><h3 style="margin-top:22px">${t('sessions')}</h3><div class="list">${[...new Set(S.attendance.filter(a=>a.group_id===gid).map(a=>a.date))].sort().reverse().slice(0,7).map(d=>{const x=attStats(a=>a.group_id===gid&&a.date===d);return `<a class="row sp" href="#/attendance/${gid}/${d}"><b>${fdate(d)}</b><span class="badge ${x.rate>.85?'ok':x.rate>.7?'warn':'bad'}">${x.ok}/${x.n}</span></a>`}).join('')}</div></div></div>`;
  const sum=()=>{const v=Object.values(cur);const c=k=>v.filter(x=>x===k).length;$('#sum').innerHTML=`<div class="grid g2" style="gap:10px">${[['present','ok'],['late','warn'],['absent','bad'],['excused','info']].map(([k,tn])=>`<div class="badge ${tn}" style="justify-content:space-between;padding:10px 14px;font-size:14px"><span>${t(k)}</span><b style="font-size:18px">${c(k)}</b></div>`).join('')}</div><div class="mut" style="margin-top:10px">${t('unmarked')}: ${enr.length-v.length}</div>`};
  sum();
  $$('.att-row .stat button').forEach(b=>b.onclick=()=>{const sid=+b.closest('.att-row').dataset.s;cur[sid]=b.dataset.s;$$('button',b.parentNode).forEach(x=>x.classList.toggle('on',x===b));sum()});
  $('#allp').onclick=()=>{enr.forEach(s=>cur[s.id]='present');$$('.att-row').forEach(r=>$$('.stat button',r).forEach(x=>x.classList.toggle('on',x.dataset.s==='present')));sum()};
  $('#ag').onchange=e=>{location.hash='#/attendance/'+e.target.value+'/'+date};
  $('#ad').onchange=e=>{if(e.target.value)location.hash='#/attendance/'+gid+'/'+e.target.value};
  $('#sv').onclick=()=>guard(async()=>{const rows=Object.entries(cur).map(([sid,status])=>({group_id:gid,student_id:+sid,date,status}));if(!rows.length)return;
   const{data,error}=await sb.from('attendance').upsert(rows,{onConflict:'group_id,student_id,date'}).select();if(error)throw error;
   S.attendance=S.attendance.filter(a=>!(a.group_id===gid&&a.date===date)).concat(data);toast(t('att_saved'));draw()});
 };
 if(!g){el.innerHTML=empty();return}
 draw();
};
