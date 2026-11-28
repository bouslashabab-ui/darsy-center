/* Alerts, AI-style assistant, dark toggle, automation */
IC.bell='<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>';
IC.spark='<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>';
IC.moon='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
const L2=(a,e)=>LANG==='ar'?a:e;
function computeAlerts(){
 const A=[],mk=mkey(new Date()),td=today();
 const dues=duesFor(mk).filter(r=>r.rem>0);
 const byS={};dues.forEach(r=>{(byS[r.st.id]??={st:r.st,rem:0,gs:[]}).rem+=r.rem;byS[r.st.id].gs.push(r.g.name)});
 Object.values(byS).sort((a,b)=>b.rem-a.rem).forEach(o=>A.push({k:'fee',sev:o.rem>=500?'high':'mid',st:o.st,t:L2(`${o.st.name} عليه مصروفات متأخرة`,`${o.st.name} has unpaid fees`),d:`${money(o.rem)} · ${o.gs.join('، ')}`,
  wa:waLink(o.st.parent_phone||o.st.phone,L2(`السلام عليكم، تذكير بمصروفات ${o.st.name} لهذا الشهر: ${o.rem} جنيه. شكراً لحضرتك.`,`Hello, a reminder of ${o.st.name}'s fees this month: ${o.rem} EGP. Thank you.`))}));
 const since=ymd(new Date(Date.now()-30*864e5));const per={};
 S.attendance.forEach(a=>{if(a.date>=since){const p=per[a.student_id]??={n:0,ok:0,abs:[]};p.n++;if(a.status==='present'||a.status==='late')p.ok++;else p.abs.push(a.date)}});
 Object.entries(per).forEach(([id,p])=>{const st=IX.student[id];if(!st||st.status!=='active'||p.n<4)return;const r=p.ok/p.n;
  if(r<.7)A.push({k:'att',sev:r<.5?'high':'mid',st,t:L2(`${st.name} حضوره ضعيف`,`${st.name} has low attendance`),d:L2(`حضر ${p.ok} من ${p.n} حصة في آخر 30 يوم (${Math.round(r*100)}%)`,`Attended ${p.ok} of ${p.n} sessions in 30 days (${Math.round(r*100)}%)`),
   wa:waLink(st.parent_phone||st.phone,L2(`السلام عليكم، لاحظنا غياب ${st.name} في الفترة الأخيرة. نتمنى أن يكون بخير.`,`Hello, we noticed ${st.name} missed several sessions recently. We hope all is well.`))})});
 const in7=ymd(new Date(Date.now()+7*864e5));
 S.exams.filter(x=>x.date>=td&&x.date<=in7).forEach(x=>{const g=IX.group[x.group_id];A.push({k:'exam',sev:'low',t:L2(`اختبار قريب: ${x.title||x.name||''}`,`Upcoming exam: ${x.title||x.name||''}`),d:`${g?g.name+' · ':''}${x.date}`,h:'#/exams'})});
 const inact=S.groups.filter(g=>g.active&&!(IX.enrByGroup[g.id]||[]).some(e=>e.active));
 inact.forEach(g=>A.push({k:'grp',sev:'low',t:L2(`مجموعة بدون طلاب: ${g.name}`,`Empty group: ${g.name}`),d:'',h:'#/groups/'+g.id}));
 const o={high:0,mid:1,low:2};return A.sort((a,b)=>o[a.sev]-o[b.sev]);
}
VIEWS.alerts=el=>{
 const A=computeAlerts();const tabs=[['all',L2('الكل','All')],['fee',L2('مصروفات','Fees')],['att',L2('حضور','Attendance')],['exam',L2('اختبارات','Exams')],['grp',L2('مجموعات','Groups')]];
 let f='all';
 const draw=()=>{const l=A.filter(a=>f==='all'||a.k===f);
  el.innerHTML=`<div class="card alr-hero"><div><h2>${ic('bell')} ${L2('مركز التنبيهات','Alert center')}</h2><p>${L2('الأمور التي تحتاج انتباهك اليوم، محسوبة تلقائياً من بيانات السنتر.','Things that need your attention today, computed automatically from your center data.')}</p></div><div class="alr-n"><b class="cnt" data-n="${A.length}">0</b><small>${L2('تنبيه','alerts')}</small></div></div>
  <div class="tabs">${tabs.map(([k,n])=>`<button class="tab${f===k?' on':''}" data-k="${k}">${n} <i>${k==='all'?A.length:A.filter(a=>a.k===k).length}</i></button>`).join('')}</div>
  <div class="alr-list">${l.length?l.map(a=>`<div class="alr ${a.sev}"><span class="alr-i">${ic(a.k==='fee'?'wallet':a.k==='att'?'checkc':a.k==='exam'?'star':'layers')}</span><div class="alr-b"><b>${esc(a.t)}</b><small>${esc(a.d)}</small></div>${a.wa?`<a class="btn sm" target="_blank" rel="noopener" href="${a.wa}">${L2('رسالة واتساب','WhatsApp')}</a>`:''}${a.st?`<a class="btn sm ghost" href="#/students/${a.st.id}">${L2('فتح','Open')}</a>`:a.h?`<a class="btn sm ghost" href="${a.h}">${L2('فتح','Open')}</a>`:''}</div>`).join(''):`<div class="card" style="text-align:center;padding:40px">✅ ${L2('كل شيء تمام. مفيش تنبيهات.','All clear. No alerts.')}</div>`}</div>`;
  $$('.tab',el).forEach(b=>b.onclick=()=>{f=b.dataset.k;draw()});animateCounters(el)};
 draw();
};
T.alerts=['التنبيهات','Alerts'];
/* assistant */
function aiAnswer(q){
 const s=q.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي'),has=(...w)=>w.some(x=>s.includes(x)),mk=mkey(new Date());
 const act=S.students.filter(x=>x.status==='active');
 if(has('تنبيه','alert','محتاج انتباه','attention')){const A=computeAlerts();return L2(`عندك ${A.length} تنبيه. أهمها:\n`,`You have ${A.length} alerts. Top ones:\n`)+A.slice(0,5).map(a=>'• '+a.t+' ('+a.d+')').join('\n')+'\n#/alerts'}
 if(has('متاخر','مديون','لم يدفع','متاخرات','unpaid','overdue','owe','due')){const d=duesFor(mk).filter(r=>r.rem>0),tot=d.reduce((a,r)=>a+r.rem,0);const m={};d.forEach(r=>m[r.st.name]=(m[r.st.name]||0)+r.rem);const top=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5);return L2(`المتأخرات هذا الشهر ${money(tot)} على ${Object.keys(m).length} طالب. الأعلى:\n`,`Outstanding this month: ${money(tot)} across ${Object.keys(m).length} students. Highest:\n`)+top.map(x=>'• '+x[0]+': '+money(x[1])).join('\n')+'\n#/fees'}
 if(has('ايراد','دخل','تحصيل','income','revenue','collected')){return L2(`المحصّل عن هذا الشهر ${money(monthIncome(mk))}. المتوقع ${money(duesFor(mk).reduce((a,r)=>a+r.fee,0))}.`,`Collected for this month: ${money(monthIncome(mk))}. Expected ${money(duesFor(mk).reduce((a,r)=>a+r.fee,0))}.`)+'\n#/reports'}
 if(has('مصروف','expense','spent')&&!has('مصروفات الطالب')){return L2(`مصاريف السنتر هذا الشهر ${money(monthExp(mk))}.`,`Center expenses this month: ${money(monthExp(mk))}.`)+'\n#/expenses'}
 if(has('ربح','صافي','profit','net')){const p=monthIncome(mk)-monthExp(mk)-S.teachers.reduce((a,t)=>a+teacherEarn(t.id,mk),0);return L2(`صافي الربح التقريبي بعد المصاريف ومرتبات المدرسين: ${money(Math.round(p))}.`,`Approx. net profit after expenses and teacher pay: ${money(Math.round(p))}.`)+'\n#/reports'}
 if(has('حضور','غياب','attendance','absent')){const a=attStats(()=>true),t2=attStats(x=>x.date===today());return L2(`نسبة الحضور الإجمالية ${pct(a.rate)} (بيانات تجريبية غالباً مرتفعة). اليوم: ${t2.n?pct(t2.rate):'لم يُسجّل بعد'}.`,`Overall attendance ${pct(a.rate)}. Today: ${t2.n?pct(t2.rate):'not recorded yet'}.`)+'\n#/attendance'}
 if(has('كم طالب','عدد الطلاب','students count','how many student')||(has('طلاب','students')&&has('كم','عدد','how many'))){return L2(`عدد الطلاب النشطين ${act.length} من ${S.students.length}، موزعين على ${S.groups.filter(g=>g.active).length} مجموعة و${S.teachers.length} مدرس.`,`${act.length} active students of ${S.students.length}, in ${S.groups.filter(g=>g.active).length} groups with ${S.teachers.length} teachers.`)}
 if(has('مدرس','teacher','مرتب','salary')){return S.teachers.map(t=>'• '+t.name+': '+money(Math.round(teacherEarn(t.id,mk)))).join('\n')+'\n#/teachers'}
 if(has('اختبار','امتحان','exam')){const u=S.exams.filter(x=>x.date>=today()).sort((a,b)=>a.date>b.date?1:-1).slice(0,5);return u.length?L2('الاختبارات القادمة:\n','Upcoming exams:\n')+u.map(x=>'• '+(x.title||x.name||'')+' · '+x.date).join('\n'):L2('مفيش اختبارات قادمة.','No upcoming exams.')}
 if(has('جدول','حصص اليوم','schedule','today')){return L2('افتح الجدول الأسبوعي من هنا.','Open the weekly schedule here.')+'\n#/schedule'}
 const hit=S.students.find(x=>x.name&&s.includes(x.name.toLowerCase().replace(/[أإآ]/g,'ا').split(' ')[0])&&x.name.split(' ').length>0&&s.length>3);
 if(hit){const due=stuDue(hit.id,mk),a=attStats(x=>x.student_id===hit.id);return L2(`${hit.name}: ${(IX.enrByStudent[hit.id]||[]).length} مجموعة، حضور ${pct(a.rate)}، متبقي هذا الشهر ${money(due)}.`,`${hit.name}: ${(IX.enrByStudent[hit.id]||[]).length} groups, attendance ${pct(a.rate)}, due this month ${money(due)}.`)+'\n#/students/'+hit.id}
 return L2('أقدر أجاوب عن: المتأخرات، الإيرادات، المصاريف، الربح، الحضور، عدد الطلاب، مرتبات المدرسين، الاختبارات، التنبيهات، أو اكتب اسم طالب.','I can answer about: dues, income, expenses, profit, attendance, student counts, teacher pay, exams, alerts, or type a student name.')
}
function mountAssistant(){
 if($('#aib'))return;
 const b=document.createElement('button');b.id='aib';b.className='aib';b.innerHTML=ic('spark');b.title=L2('المساعد الذكي','Assistant');document.body.appendChild(b);
 const p=document.createElement('div');p.id='aip';p.className='aip';p.innerHTML=`<div class="aih"><span>${ic('spark')}</span><div><b>${L2('مساعد دارسي','Darsy assistant')}</b><small>${L2('اسألني عن بيانات السنتر','Ask about your center data')}</small></div><button id="aix">×</button></div><div class="aim" id="aim"></div><div class="aic" id="aic">${[L2('مين متأخر في الدفع؟','Who is overdue?'),L2('إيراد الشهر','Income this month'),L2('الحضور','Attendance'),L2('التنبيهات','Alerts')].map(x=>`<button>${x}</button>`).join('')}</div><form class="aif" id="aif"><input id="aiq" autocomplete="off" placeholder="${L2('اكتب سؤالك...','Type your question...')}"><button>${ic('msg')}</button></form>`;document.body.appendChild(p);
 const add=(c,tx)=>{const d=document.createElement('div');d.className='ai-'+c;const m=String(tx).match(/\n(#\/[^\s]+)$/);if(m)tx=tx.slice(0,m.index);d.textContent=tx;if(m){const a=document.createElement('a');a.href=m[1];a.textContent=L2('فتح الصفحة ←','Open page →');a.onclick=()=>p.classList.remove('open');d.appendChild(document.createElement('br'));d.appendChild(a)}$('#aim').appendChild(d);$('#aim').scrollTop=1e9};
 const ask=q=>{if(!q.trim())return;add('u',q);setTimeout(()=>add('b',aiAnswer(q)),250)};
 b.onclick=()=>{p.classList.toggle('open');if(!$('#aim').children.length)add('b',L2('أهلاً! أنا مساعد دارسي. اسألني عن المتأخرات أو الإيراد أو الحضور أو أي طالب.','Hi! I am the Darsy assistant. Ask about dues, income, attendance or any student.'));$('#aiq').focus()};
 $('#aix').onclick=()=>p.classList.remove('open');
 $('#aif').onsubmit=e=>{e.preventDefault();const v=$('#aiq').value;$('#aiq').value='';ask(v)};
 $$('#aic button').forEach(x=>x.onclick=()=>ask(x.textContent));
}
