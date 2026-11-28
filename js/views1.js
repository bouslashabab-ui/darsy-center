const VIEWS={};
function barChart(data,h=250){
 // data: [{l,a,b}] a=revenue b=expense
 const W=640,H=h,pl=44,pb=28,pt=10,n=data.length,max=Math.max(1,...data.flatMap(d=>[d.a,d.b]))*1.12;
 const bw=(W-pl)/n,y=v=>pt+(H-pt-pb)*(1-v/max);
 let s=`<svg class="chart" viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#6366f1"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbbf24"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs>`;
 for(let i=0;i<=4;i++){const v=max*i/4,yy=y(v);s+=`<line x1="${pl}" x2="${W}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${pl-8}" y="${yy+4}" text-anchor="end">${v>=1000?Math.round(v/1000)+'k':Math.round(v)}</text>`}
 data.forEach((d,i)=>{const x=pl+bw*i+bw*.18,w=bw*.28;
  s+=`<g><title>${d.l}: ${money(d.a)} / ${money(d.b)}</title><rect class="bar" style="--i:${i}" x="${x}" y="${y(d.a)}" width="${w}" height="${H-pb-y(d.a)}" rx="6" fill="url(#g1)"/><rect class="bar" style="--i:${i+.5}" x="${x+w+4}" y="${y(d.b)}" width="${w}" height="${H-pb-y(d.b)}" rx="6" fill="url(#g2)"/><text x="${x+w}" y="${H-8}" text-anchor="middle">${d.l}</text></g>`});
 return s+'</svg>';
}
function donut(parts,size=170){
 const tot=parts.reduce((a,p)=>a+p.v,0)||1;let acc=0,r=58,c=2*Math.PI*r;
 let s=`<svg viewBox="0 0 160 160" width="${size}" height="${size}"><circle cx="80" cy="80" r="${r}" fill="none" stroke="var(--card2)" stroke-width="22"/>`;
 parts.forEach(p=>{const len=c*p.v/tot;s+=`<circle cx="80" cy="80" r="${r}" fill="none" stroke="${p.c}" stroke-width="22" stroke-dasharray="${len} ${c-len}" stroke-dashoffset="${-acc}" transform="rotate(-90 80 80)"><title>${esc(p.l)}: ${money(p.v)}</title></circle>`;acc+=len});
 return s+`<text x="80" y="76" text-anchor="middle" style="font-size:11px;fill:var(--ink3)">${t('total')}</text><text x="80" y="96" text-anchor="middle" style="font-size:16px;font-weight:800;fill:var(--ink)">${num(tot)}</text></svg>`;
}
VIEWS.dashboard=el=>{
 const now=new Date(),mk=mkey(now),wd=now.getDay();
 const dues=duesFor(mk),out=dues.reduce((a,r)=>a+r.rem,0),coll=monthIncome(mk);
 const act=S.students.filter(s=>s.status==='active').length;
 const ag=S.groups.filter(g=>g.active);
 const todayG=ag.filter(g=>g.days.includes(wd)).sort((a,b)=>a.start_time.localeCompare(b.start_time));
 const d30=ymd(new Date(Date.now()-30*864e5));const st=attStats(a=>a.date>=d30);
 const hrs=now.getHours();
 const months=[];for(let i=5;i>=0;i--){const k=addM(mk,-i);months.push({l:mname(k),a:monthIncome(k),b:monthExp(k)+0})}
 const late=dues.filter(r=>r.rem>0).sort((a,b)=>b.rem-a.rem);
 const lateBy={};late.forEach(r=>{const x=lateBy[r.st.id]??={st:r.st,rem:0};x.rem+=r.rem});
 const lateList=Object.values(lateBy).sort((a,b)=>b.rem-a.rem).slice(0,6);
 const lastP=[...S.payments].sort((a,b)=>b.paid_at.localeCompare(a.paid_at)).slice(0,6);
 const gAtt=ag.map(g=>({g,r:attStats(a=>a.group_id===g.id&&a.date>=d30).rate})).filter(x=>x.r!=null).sort((a,b)=>b.r-a.r).slice(0,6);
 const first=(IX.set.center?.name||'');
 el.innerHTML=`
 ${IX.set.demo===true||IX.set.demo==='true'?`<div class="card" style="background:var(--warnsoft);border-color:var(--warn);margin-bottom:18px;padding:12px 18px;display:flex;gap:10px;align-items:center">${ic('alert')}<b>${t('demo_banner')}</b></div>`:''}
 <div class="hero"><div class="art">${SOFTSK.includes(document.documentElement.dataset.skin)?ART3:NEWSK.includes(document.documentElement.dataset.skin)?ART2:''}<svg class="old" viewBox="0 0 340 170"><g class="fl"><rect x="150" y="30" width="120" height="82" rx="16" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.4)"/><path d="M166 94l22-26 18 16 28-36" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="234" cy="48" r="5" fill="#fde68a"/></g><g class="fl2"><rect x="60" y="78" width="96" height="62" rx="14" fill="rgba(255,255,255,.22)" stroke="rgba(255,255,255,.45)"/><rect x="74" y="94" width="44" height="7" rx="3.5" fill="#fff"/><rect x="74" y="110" width="66" height="7" rx="3.5" fill="rgba(255,255,255,.6)"/><circle cx="136" cy="96" r="7" fill="#34d399"/></g><g class="fl"><path d="M262 108l30-15 30 15-30 15z" fill="#fff"/><path d="M274 117v14c0 4 8 8 18 8s18-4 18-8v-14" fill="none" stroke="#fff" stroke-width="4"/></g><path class="sp1" d="M120 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fde68a"/><path class="sp2" d="M300 50l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/></svg></div><div class="orb" style="width:160px;height:160px;background:#22d3ee;inset-inline-end:40px;bottom:-60px"></div><div class="grow"><h2>${hrs<17?t('hello'):t('hello2')}, ${esc(first)}</h2><p>${t('hero_s')} · ${now.toLocaleDateString(LANG==='ar'?'ar-EG-u-nu-latn':'en-GB',{weekday:'long',day:'numeric',month:'long'})}</p></div><a class="btn" href="#/attendance">${ic('checkc','sm')} ${t('take_att')}</a><a class="btn" href="#/fees">${ic('wallet','sm')} ${t('fees')}</a></div>
 <div class="grid g4" style="margin-bottom:18px">
  ${kpi('acc','users',num(act),t('k_students'),`${S.students.length} ${t('students_n')}`)}
  ${kpi('info','layers',num(ag.length),t('k_groups'),`${S.teachers.filter(x=>x.active).length} ${t('teachers')}`)}
  ${kpi('ok','wallet',money(coll),t('k_collected'),`${pct(dues.reduce((a,r)=>a+r.fee,0)?coll/dues.reduce((a,r)=>a+r.fee,0):null)} ${t('coll_rate')}`)}
  ${kpi('bad','alert',money(out),t('k_due'),`${late.length} ${t('dues')}`)}
 </div>
 <div class="grid g21" style="margin-bottom:18px">
  <div class="card"><h3><span class="grow">${t('rev_exp')}</span><span class="legend"><span><i style="background:#6366f1"></i>${t('revenue')}</span><span><i style="background:#f59e0b"></i>${t('expense')}</span></span></h3>${barChart(months)}</div>
  <div class="card"><h3>${ic('clock')} <span class="grow">${t('today_sess')}</span><span class="badge acc">${todayG.length}</span></h3>
   <div class="list">${todayG.length?todayG.map(g=>`<a class="sess" href="#/attendance/${g.id}"><div class="t">${hm12(g.start_time).split(' ')[0]}<small>${hm12(g.start_time).split(' ')[1]}</small></div><div class="bar2" style="background:${g.color}"></div><div style="flex:1"><b>${esc(g.name)}</b><div class="mut" style="font-size:13px">${esc(IX.teacher[g.teacher_id]?.name||'')} · ${esc(IX.room[g.room_id]?.name||'')}</div></div><span class="badge">${(IX.enrByGroup[g.id]||[]).length}</span></a>`).join(''):empty(t('no_sess'))}</div></div>
 </div>
 <div class="grid g3">
  <div class="card"><h3>${ic('alert')} ${t('late_payers')}</h3><div class="list">${lateList.length?lateList.map(x=>`<a class="row sp" href="#/students/${x.st.id}"><div class="who">${avatar(x.st.name)}<div><b>${esc(x.st.name)}</b><small>${gradeL(x.st.grade||'')}</small></div></div><span class="badge bad">${money(x.rem)}</span></a>`).join(''):empty(t('no_late'))}</div></div>
  <div class="card"><h3>${ic('receipt')} ${t('last_pay')}</h3><div class="list">${lastP.map(p=>`<div class="row sp"><div class="who">${avatar(IX.student[p.student_id]?.name||'?')}<div><b>${esc(IX.student[p.student_id]?.name||'')}</b><small>${fdate(p.paid_at)} · ${t(p.method)}</small></div></div><span class="badge ok">${money(p.amount)}</span></div>`).join('')}</div></div>
  <div class="card"><h3>${ic('trend')} ${t('att_by_group')}</h3><div class="list">${gAtt.map(x=>`<div><div class="row sp" style="margin-bottom:6px"><b style="font-size:14px">${esc(x.g.name)}</b><span class="badge ${x.r>.85?'ok':x.r>.7?'warn':'bad'}">${pct(x.r)}</span></div><div class="prog"><i style="width:${x.r*100}%;background:${x.g.color}"></i></div></div>`).join('')}</div></div>
 </div>`;
if(SOFTSK.includes(document.documentElement.dataset.skin))SOFTX(el,{months,gAtt});
};
/* ---------- students ---------- */
let stuQ={q:'',grade:'',status:'active',group:''};
VIEWS.students=(el,arg)=>{
 if(arg)return studentProfile(el,+arg);
 const mk=mkey(new Date());
 const draw=()=>{
  const q=stuQ.q.trim().toLowerCase();
  const rows=S.students.filter(s=>(!q||(s.name+' '+(s.phone||'')+' '+(s.parent_phone||'')+' '+(s.code||'')).toLowerCase().includes(q))&&(!stuQ.grade||s.grade===stuQ.grade)&&(!stuQ.status||s.status===stuQ.status)&&(!stuQ.group||(IX.enrByStudent[s.id]||[]).some(e=>String(e.group_id)===stuQ.group)));
  const dueMap={};duesFor(mk).forEach(r=>dueMap[r.st.id]=(dueMap[r.st.id]||0)+r.rem);
  $('#stbody').innerHTML=rows.length?rows.map(s=>`<tr class="click" data-id="${s.id}"><td class="num mut">${esc(s.code||'')}</td><td><div class="who">${avatar(s.name)}<div><b>${esc(s.name)}</b><small>${esc(s.school||'')}</small></div></div></td><td>${gradeL(s.grade||'')}</td><td><div class="chips">${(IX.enrByStudent[s.id]||[]).map(e=>IX.group[e.group_id]).filter(Boolean).map(g=>`<span class="chip" style="background:${g.color}">${esc(subjL(g.subject))}</span>`).join('')}</div></td><td class="num" dir="ltr">${esc(s.parent_phone||s.phone||'')}</td><td>${dueMap[s.id]?`<span class="badge bad">${money(dueMap[s.id])}</span>`:`<span class="badge ok">${t('paid')}</span>`}</td><td>${s.status==='active'?'':`<span class="badge">${t('inactive')}</span>`}</td></tr>`).join(''):`<tr><td colspan="7">${empty()}</td></tr>`;
  $('#stcount').textContent=rows.length+' '+t('results');
  $$('#stbody tr.click').forEach(tr=>tr.onclick=()=>location.hash='#/students/'+tr.dataset.id);
 };
 el.innerHTML=`<div class="bar"><div class="search" style="cursor:text;flex:1;max-width:420px">${ic('search','sm')}<input id="sq" class="inp" style="border:0;background:transparent;padding:0" placeholder="${t('search')}..." value="${esc(stuQ.q)}"></div>
 <select class="sel" id="sg" style="width:auto"><option value="">${t('grade')}: ${t('all')}</option>${GRADES.map(g=>`<option value="${g}" ${stuQ.grade===g?'selected':''}>${gradeL(g)}</option>`).join('')}</select>
 <select class="sel" id="sgr" style="width:auto"><option value="">${t('groups')}: ${t('all')}</option>${S.groups.map(g=>`<option value="${g.id}" ${stuQ.group==g.id?'selected':''}>${esc(g.name)}</option>`).join('')}</select>
 <select class="sel" id="ss" style="width:auto"><option value="">${t('status')}: ${t('all')}</option><option value="active" ${stuQ.status==='active'?'selected':''}>${t('active')}</option><option value="inactive" ${stuQ.status==='inactive'?'selected':''}>${t('inactive')}</option></select>
 <span class="mut" id="stcount"></span><span class="grow"></span>
 <button class="btn" id="exp">${ic('download','sm')} ${t('export')}</button><button class="btn pri" id="add">${ic('plus','sm')} ${t('add_student')}</button></div>
 <div class="card tcard"><div style="overflow:auto"><table class="tbl"><thead><tr><th>${t('code')}</th><th>${t('name')}</th><th>${t('grade')}</th><th>${t('student_groups')}</th><th>${t('parent_phone')}</th><th>${t('due_now')}</th><th></th></tr></thead><tbody id="stbody"></tbody></table></div></div>`;
 draw();
 $('#sq').oninput=e=>{stuQ.q=e.target.value;draw()};$('#sg').onchange=e=>{stuQ.grade=e.target.value;draw()};$('#ss').onchange=e=>{stuQ.status=e.target.value;draw()};$('#sgr').onchange=e=>{stuQ.group=e.target.value;draw()};
 $('#add').onclick=()=>studentForm();
 $('#exp').onclick=()=>csv('students.csv',[[t('code'),t('name'),t('grade'),t('phone'),t('parent'),t('parent_phone'),t('school')],...S.students.map(s=>[s.code,s.name,s.grade,s.phone,s.parent_name,s.parent_phone,s.school])]);
};
function studentForm(s){
 const nextCode='S-'+String(Math.max(0,...S.students.map(x=>parseInt((x.code||'').replace(/\D/g,''))||0))+1).padStart(4,'0');
 formModal({title:s?t('edit_student'):t('add_student'),values:s||{code:nextCode,status:'active',joined_at:today()},lg:true,
 fields:[{k:'name',l:t('name'),req:1,full:1},{k:'phone',l:t('phone')},{k:'grade',l:t('grade'),type:'select',opts:GRADES.map(g=>[g,gradeL(g)]),req:1},{k:'parent_name',l:t('parent')},{k:'parent_phone',l:t('parent_phone')},{k:'school',l:t('school')},{k:'code',l:t('code')},{k:'joined_at',l:t('joined'),type:'date'},{k:'status',l:t('status'),type:'select',opts:[['active',t('active')],['inactive',t('inactive')]]},{k:'notes',l:t('notes'),type:'textarea',full:1}],
 onSave:async o=>{const r=await dbSave('students',s?{...o,id:s.id}:o);rerender();if(!s)location.hash='#/students/'+r.id}});
}
function studentProfile(el,id){
 const s=IX.student[id];if(!s){el.innerHTML=empty();return}
 const mk=mkey(new Date());
 const enr=IX.enrByStudent[id]||[];
 const pays=S.payments.filter(p=>p.student_id===id).sort((a,b)=>b.paid_at.localeCompare(a.paid_at));
 const att=S.attendance.filter(a=>a.student_id===id).sort((a,b)=>b.date.localeCompare(a.date));
 const st=attStats(a=>a.student_id===id);
 const scores=S.exam_scores.filter(x=>x.student_id===id).map(x=>({...x,ex:IX.exam[x.exam_id]})).filter(x=>x.ex).sort((a,b)=>b.ex.date.localeCompare(a.ex.date));
 const due=stuDue(id,mk),paidAll=pays.reduce((a,p)=>a+Number(p.amount),0);
 el.innerHTML=`<div class="bar"><a class="btn" href="#/students">${ic('x','sm')} ${t('students')}</a><span class="grow"></span>
  <a class="btn" target="_blank" href="${waLink(s.parent_phone||s.phone,(LANG==='ar'?`السلام عليكم، بخصوص الطالب ${s.name} - ${centerName()}`:`Hello, regarding ${s.name} - ${centerName()}`))}">${ic('msg','sm')} ${t('whatsapp')}</a>
  <button class="btn" id="ed">${ic('edit','sm')} ${t('edit')}</button><button class="btn bad" id="dl">${ic('trash','sm')} ${t('del')}</button></div>
 <div class="grid g21" style="align-items:start"><div class="grid">
  <div class="card pbn"><div class="pbn-cov"><i></i><i></i><i></i></div><div class="pbn-body"><div class="pbn-av">${avatar(s.name,92)}</div><div class="pbn-bars">${[[t("att_rate"),st.rate==null?0:st.rate,st.rate==null?"—":pct(st.rate)],[t("exam_results"),(()=>{const v=scores.length?scores.reduce((a,x)=>a+x.score/x.ex.max_score,0)/scores.length:0;return v})(),scores.length?Math.round(scores.reduce((a,x)=>a+x.score/x.ex.max_score,0)/scores.length*100)+"%":"—"]].map(([l,v,tx])=>`<div class="pbn-b"><div class="row sp"><small>${l}</small><b>${tx}</b></div><div class="pbn-t"><u style="--w:${Math.round(v*100)}%"></u></div></div>`).join("")}</div></div><div class="row" style="gap:18px;align-items:flex-start">
   <div style="flex:1"><h2 style="font-size:24px">${esc(s.name)}</h2><div class="mut">${esc(s.code||'')} · ${gradeL(s.grade||'')} · ${esc(s.school||'')}</div>
   <div class="row" style="margin-top:10px;gap:20px;flex-wrap:wrap"><span class="row" style="gap:6px">${ic('phone','sm')}<span dir="ltr">${esc(s.phone||'—')}</span></span><span class="row" style="gap:6px">${ic('user','sm')}${esc(s.parent_name||'—')} <span dir="ltr" class="mut">${esc(s.parent_phone||'')}</span></span><span class="row" style="gap:6px">${ic('cal','sm')}${fdate(s.joined_at)}</span></div></div></div>
   ${s.notes?`<p class="mut" style="margin-top:14px">${esc(s.notes)}</p>`:''}</div>
  <div class="card"><h3><span class="grow">${t('student_groups')}</span><button class="btn sm" id="enr">${ic('plus','sm')} ${t('enroll')}</button></h3>
   ${enr.length?`<table class="tbl"><tbody>${enr.map(e=>{const g=IX.group[e.group_id];if(!g)return '';const dr=duesFor(mk).find(r=>r.e.id===e.id);return `<tr><td><span class="chip" style="background:${g.color}">${esc(g.name)}</span></td><td>${esc(IX.teacher[g.teacher_id]?.name||'')}</td><td class="num">${g.days.map(d=>dshort(d)).join('، ')} ${hm12(g.start_time)}</td><td class="num">${money(enrFee(e))}</td><td>${dr?statusBadge(dr.status):''}</td><td style="text-align:end">${dr&&dr.rem>0?`<button class="btn sm pri" data-pay="${e.id}">${t('collect')}</button> `:''}<button class="btn sm bad ic" data-un="${e.id}">${ic('x','sm')}</button></td></tr>`}).join('')}</tbody></table>`:empty()}</div>
  <div class="card"><h3>${ic('receipt')} ${t('pay_history')}</h3>${pays.length?`<table class="tbl"><thead><tr><th>#</th><th>${t('date')}</th><th>${t('month')}</th><th>${t('groups')}</th><th>${t('amount')}</th><th></th></tr></thead><tbody>${pays.slice(0,12).map(p=>`<tr><td class="num mut">${p.receipt_no}</td><td>${fdate(p.paid_at)}</td><td>${mname(p.month,1)}</td><td>${esc(IX.group[p.group_id]?.name||'')}</td><td class="num"><b>${money(p.amount)}</b></td><td><button class="btn sm ic" data-rc="${p.id}">${ic('printer','sm')}</button></td></tr>`).join('')}</tbody></table>`:empty()}</div></div>
 <div class="grid">
  <div class="grid g2"><div class="card kpi tone-${due?'bad':'ok'}"><div class="ico">${ic('wallet')}</div><div class="v" style="font-size:24px">${money(due)}</div><div class="l">${t('due_now')}</div></div>
  <div class="card kpi tone-${st.rate==null?'info':st.rate>.85?'ok':st.rate>.7?'warn':'bad'}"><div class="ico">${ic('checkc')}</div><div class="v" style="font-size:24px">${pct(st.rate)}</div><div class="l">${t('att_rate')}</div></div></div>
  <div class="card"><h3>${ic('star')} ${t('exam_results')}</h3>${scores.length?`<div class="list">${scores.slice(0,8).map(x=>`<div><div class="row sp"><div><b>${esc(x.ex.title)}</b><div class="mut" style="font-size:12px">${esc(IX.group[x.ex.group_id]?.name||'')}</div></div><span class="badge ${x.score/x.ex.max_score>=.85?'ok':x.score/x.ex.max_score>=.5?'warn':'bad'}">${x.score}/${x.ex.max_score}</span></div></div>`).join('')}</div>`:empty()}</div>
  <div class="card"><h3>${ic('checkc')} ${t('att_history')}</h3><div class="chips" style="gap:5px">${att.slice(0,30).map(a=>`<span title="${fdate(a.date)} - ${esc(IX.group[a.group_id]?.name||'')}" class="badge ${a.status==='present'?'ok':a.status==='late'?'warn':a.status==='absent'?'bad':'info'}" style="min-width:40px;justify-content:center">${a.date.slice(8)}/${a.date.slice(5,7)}</span>`).join('')||empty()}</div></div>
 </div></div>`;
 $('#ed').onclick=()=>studentForm(s);
 $('#dl').onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('students',id);toast(t('deleted'));location.hash='#/students'}));
 $('#enr').onclick=()=>enrollForm(id);
 $$('[data-un]').forEach(b=>b.onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('enrollments',+b.dataset.un);rerender()})));
 $$('[data-pay]').forEach(b=>b.onclick=()=>{const e=S.enrollments.find(x=>x.id==b.dataset.pay);const r=duesFor(mk).find(r=>r.e.id===e.id);payForm(r,mk)});
 $$('[data-rc]').forEach(b=>b.onclick=()=>printReceipt(S.payments.find(p=>p.id==b.dataset.rc)));
}
function enrollForm(sid){
 const have=new Set((IX.enrByStudent[sid]||[]).map(e=>e.group_id));
 const opts=S.groups.filter(g=>g.active&&!have.has(g.id));
 if(!opts.length){toast(t('no_data'),true);return}
 formModal({title:t('enroll'),fields:[{k:'group_id',l:t('groups'),type:'select',opts:opts.map(g=>[g.id,`${g.name} - ${money(g.fee)}`]),req:1,full:1},{k:'fee_override',l:t('fee')+' ('+t('edit')+')',type:'number',min:0,full:1},{k:'started_on',l:t('date'),type:'date',def:today(),full:1}],
 onSave:async o=>{await dbSave('enrollments',{student_id:sid,group_id:+o.group_id,fee_override:o.fee_override,started_on:o.started_on||today()});rerender()}});
}

function smooth(p){let d=`M${p[0][0]},${p[0][1]}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],mx=(a[0]+b[0])/2;d+=` C${mx},${a[1]} ${mx},${b[1]} ${b[0]},${b[1]}`}return d}
function areaChart(months){
 const W=640,H=230,pl=10,pb=30,pt=18,n=months.length,max=Math.max(1,...months.flatMap(m=>[m.a,m.b]))*1.15,dx=(W-pl*2)/(n-1);
 const y=v=>pt+(H-pt-pb)*(1-v/max),pa=months.map((m,i)=>[pl+dx*i,y(m.a)]),pb2=months.map((m,i)=>[pl+dx*i,y(m.b)]);
 const A=smooth(pa),B=smooth(pb2),last=pa[n-1];
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" class="area"><defs><linearGradient id="ar1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c6bf0" stop-opacity=".45"/><stop offset="1" stop-color="#7c6bf0" stop-opacity="0"/></linearGradient><linearGradient id="ar2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5b50a" stop-opacity=".35"/><stop offset="1" stop-color="#f5b50a" stop-opacity="0"/></linearGradient></defs>
 ${[0,1,2,3].map(i=>`<line x1="0" x2="${W}" y1="${pt+(H-pt-pb)*i/3}" y2="${pt+(H-pt-pb)*i/3}" stroke="var(--line)" stroke-dasharray="4 6"/>`).join('')}
 <g class="area-g"><path d="${B} L${pb2[n-1][0]},${H-pb} L${pb2[0][0]},${H-pb}Z" fill="url(#ar2)"/><path d="${A} L${pa[n-1][0]},${H-pb} L${pa[0][0]},${H-pb}Z" fill="url(#ar1)"/><path d="${B}" fill="none" stroke="#f5b50a" stroke-width="3" stroke-linecap="round"/><path d="${A}" fill="none" stroke="#7c6bf0" stroke-width="3.5" stroke-linecap="round"/></g>
 ${pa.map((p,i)=>`<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--solid)" stroke="#7c6bf0" stroke-width="3" style="animation-delay:${.9+i*.1}s"><title>${months[i].l}: ${money(months[i].a)}</title></circle>`).join('')}
 <g class="tip" transform="translate(${last[0]-8},${last[1]-34})"><rect x="-44" y="-18" rx="12" width="88" height="30" fill="#14162a"/><text x="0" y="3" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:800">${money(months[n-1].a)}</text></g>
 ${months.map((m,i)=>`<text x="${pl+dx*i}" y="${H-8}" text-anchor="middle">${m.l}</text>`).join('')}</svg>`;
}
function radar(items){
 const n=items.length,cx=150,cy=125,R=88,pt=(i,r)=>{const a=-Math.PI/2+2*Math.PI*i/n;return[cx+Math.cos(a)*R*r,cy+Math.sin(a)*R*r]};
 const poly=k=>items.map((x,i)=>pt(i,k??x.r).join(',')).join(' ');
 return `<svg viewBox="0 0 300 250" width="100%" class="radar"><defs><radialGradient id="rg" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#38bdf8"/><stop offset=".6" stop-color="#6366f1" stop-opacity=".75"/><stop offset="1" stop-color="#6366f1" stop-opacity=".25"/></radialGradient><filter id="rglow"><feGaussianBlur stdDeviation="6"/></filter></defs>
 ${[.33,.66,1].map(k=>`<polygon points="${poly(k)}" fill="none" stroke="var(--line)"/>`).join('')}${items.map((x,i)=>`<line x1="${cx}" y1="${cy}" x2="${pt(i,1)[0]}" y2="${pt(i,1)[1]}" stroke="var(--line)"/>`).join('')}
 <polygon class="rpoly" points="${poly()}" fill="#6366f1" opacity=".55" filter="url(#rglow)"/><polygon class="rpoly" points="${poly()}" fill="url(#rg)" stroke="#4f46e5" stroke-width="2.5" stroke-linejoin="round"/>
 ${items.map((x,i)=>{const p=pt(i,x.r),l=pt(i,1.2);return `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff" stroke="#4f46e5" stroke-width="2.5"/><text x="${l[0]}" y="${l[1]+4}" text-anchor="middle">${esc(x.n)}</text>`}).join('')}</svg>`;
}
function SOFTX(el,d){
 const gA=d.gAtt.slice(0,6).map(x=>({n:x.g.name.length>11?x.g.name.slice(0,10)+'…':x.g.name,r:Math.max(.15,x.r)}));
 const ar=LANG==='ar',d30=ymd(new Date(Date.now()-30*864e5));
 const by={};S.attendance.forEach(a=>{if(a.date>=d30){const q=by[a.student_id]??={n:0,ok:0,s:IX.student[a.student_id]};q.n++;if(a.status==='present'||a.status==='late')q.ok++}});
 const top=Object.values(by).filter(q=>q.s&&q.n>=3).map(q=>({s:q.s,r:q.ok/q.n,n:q.n})).sort((a,b)=>b.r-a.r||b.n-a.n).slice(0,7);
 const pod=[top[1],top[0],top[2]].filter(Boolean),hs=[110,150,84],cs=['#7dd3fc','#f5b50a','#fda4af'];
 const exs=[...S.exams].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4);
 const sc=id=>{const r=S.exam_scores.filter(x=>x.exam_id===id&&x.score!=null);return r.length?r.reduce((a,x)=>a+Number(x.score),0)/r.length:null};
 el.insertAdjacentHTML('beforeend',`<div class="bento">
 <div class="card b7"><h3><span class="grow">${ar?'الأداء المالي':'Financial performance'}</span><span class="legend"><span><i style="background:#7c6bf0"></i>${t('revenue')}</span><span><i style="background:#f5b50a"></i>${t('expense')}</span></span></h3>${areaChart(d.months)}</div>
 <div class="card b5"><h3>${ic('trend')} <span class="grow">${ar?'مستوى الحضور بالمجموعات':'Attendance by group'}</span></h3>${gA.length>=3?radar(gA):''}</div>
 <div class="card b5"><h3>${ic('star')} <span class="grow">${ar?'لوحة الشرف (الحضور آخر 30 يوم)':'Honor board (30-day attendance)'}</span></h3>
  <div class="podium">${pod.map((q,i)=>`<div class="pd" style="--h:${hs[i]}px;--c:${cs[i]};--i:${i}">${avatar(q.s.name)}<small>${esc(q.s.name.split(' ').slice(0,2).join(' '))}</small><div class="bar"><b>${pct(q.r)}</b></div></div>`).join('')}</div>
  <div class="list">${top.slice(3).map((q,i)=>`<a class="row sp" href="#/students/${q.s.id}"><div class="who"><span class="rk">${i+4}</span>${avatar(q.s.name)}<b>${esc(q.s.name)}</b></div><span class="badge ok">${pct(q.r)}</span></a>`).join('')}</div></div>
 <div class="card b7"><h3>${ic('receipt')} <span class="grow">${ar?'آخر الامتحانات':'Recent exams'}</span><a class="btn sm" href="#/exams">${ar?'عرض الكل':'See all'}</a></h3>
  <table class="tbl"><thead><tr><th>${ar?'الامتحان':'Exam'}</th><th>${t('groups')}</th><th>${ar?'المتوسط':'Average'}</th><th>${ar?'الحالة':'Status'}</th></tr></thead><tbody>${exs.map(e=>{const a=sc(e.id),mx=Number(e.max_score||100),p=a==null?null:a/mx;return `<tr><td><b>${esc(e.title)}</b><div class="mut" style="font-size:12px">${fdate(e.date)}</div></td><td>${esc(IX.group[e.group_id]?.name||'')}</td><td>${a==null?'—':`<div class="mbar"><i style="width:${Math.round(p*100)}%"></i></div>${Math.round(a)}/${mx}`}</td><td><span class="badge ${p==null?'':p>=.75?'ok':p>=.5?'warn':'bad'}">${p==null?(ar?'قادم':'Upcoming'):p>=.75?(ar?'ممتاز':'Great'):p>=.5?(ar?'جيد':'Fair'):(ar?'يحتاج متابعة':'Needs help')}</span></td></tr>`}).join('')}</tbody></table></div></div>`);
}
