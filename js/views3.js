/* ---------- fees ---------- */
let feeM=mkey(new Date()),feeQ={s:'',st:'',g:'',tab:'dues'};
function payForm(r,mk){
 formModal({title:t('record_pay')+' - '+r.st.name,values:{amount:r.rem||r.fee,method:'cash',month:mk,paid_at:today()},
 fields:[{type:'html',html:`<div class="card" style="grid-column:1/-1;margin-bottom:14px;background:var(--card2);box-shadow:none"><div class="row sp"><span>${esc(r.g.name)}</span><b>${mname(mk,1)}</b></div><div class="row sp mut"><span>${t('fee')}: ${money(r.fee)}</span><span>${t('remaining')}: ${money(r.rem)}</span></div></div>`},
 {k:'amount',l:t('amount'),type:'number',min:1,req:1},{k:'method',l:t('method'),type:'select',opts:[['cash',t('cash')],['transfer',t('transfer')],['wallet',t('wallet')]]},{k:'paid_at',l:t('date'),type:'date'},{k:'note',l:t('notes')}],
 onSave:async o=>{const p=await dbSave('payments',{student_id:r.st.id,group_id:r.g.id,month:mk,amount:o.amount,method:o.method,paid_at:(o.paid_at||today())+'T'+new Date().toTimeString().slice(0,8),note:o.note});rerender();if(confirm(t('print')+' '+t('receipt')+'?'))printReceipt(p)}});
}
function printReceipt(p){
 const s=IX.student[p.student_id],g=IX.group[p.group_id];
 const w=window.open('','_blank','width=520,height=680');if(!w)return;
 w.document.write(`<html dir="${LANG==='ar'?'rtl':'ltr'}"><head><meta charset="utf-8"><title>${t('receipt')}</title><style>body{font-family:Cairo,Segoe UI,sans-serif;padding:30px;max-width:440px;margin:auto;color:#0f172a}.h{text-align:center;border-bottom:3px double #6366f1;padding-bottom:14px;margin-bottom:18px}h1{margin:0;color:#4f46e5}.r{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px dashed #cbd5e1}.t{font-size:26px;font-weight:800;text-align:center;margin:22px 0;color:#059669}.sg{display:flex;justify-content:space-between;margin-top:50px;color:#64748b}</style></head><body><div class="h"><h1>${esc(centerName())}</h1><div>${esc(IX.set.center?.address||'')} ${esc(IX.set.center?.phone||'')}</div><b>${t('receipt')} #${p.receipt_no}</b></div>
 <div class="r"><span>${t('date')}</span><b>${fdate(p.paid_at)}</b></div><div class="r"><span>${t('received_from')}</span><b>${esc(s?.name||'')}</b></div><div class="r"><span>${t('for_')}</span><b>${esc(g?.name||'')} - ${mname(p.month,1)}</b></div><div class="r"><span>${t('method')}</span><b>${t(p.method)}</b></div>
 <div class="t">${money(p.amount)}</div><div class="sg"><span>${t('signature')}</span><span>${esc(centerName())}</span></div><script>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close();
}
VIEWS.fees=el=>{
 const mk=feeM;let rows=duesFor(mk);
 const exp=rows.reduce((a,r)=>a+r.fee,0),col=rows.reduce((a,r)=>a+r.paid,0);
 const draw=()=>{
  const q=feeQ.s.trim().toLowerCase();
  const f=rows.filter(r=>(!q||r.st.name.toLowerCase().includes(q))&&(!feeQ.st||r.status===feeQ.st)&&(!feeQ.g||r.g.id==feeQ.g)).sort((a,b)=>b.rem-a.rem);
  $('#fb').innerHTML=f.length?f.map(r=>`<tr><td><a class="who" href="#/students/${r.st.id}">${avatar(r.st.name)}<div><b>${esc(r.st.name)}</b><small>${gradeL(r.st.grade||'')}</small></div></a></td><td><span class="chip" style="background:${r.g.color}">${esc(r.g.name)}</span></td><td class="num">${money(r.fee)}</td><td class="num">${money(r.paid)}</td><td class="num"><b>${money(r.rem)}</b></td><td>${statusBadge(r.status)}</td><td style="text-align:end;white-space:nowrap">${r.rem>0?`<a class="btn sm ic" target="_blank" title="${t('remind')}" href="${waLink(r.st.parent_phone||r.st.phone,LANG==='ar'?`السلام عليكم، نفكّر حضرتك بمصاريف ${mname(mk)} للطالب ${r.st.name} (${r.g.name}): ${num(r.rem)} ج.م. شكراً - ${centerName()}`:`Hello, a reminder about ${mname(mk)} fees for ${r.st.name} (${r.g.name}): ${num(r.rem)} EGP. Thank you - ${centerName()}`)}">${ic('msg','sm')}</a> <button class="btn sm pri" data-e="${r.e.id}">${t('collect')}</button>`:''}</td></tr>`).join(''):`<tr><td colspan="7">${empty()}</td></tr>`;
  $$('[data-e]').forEach(b=>b.onclick=()=>payForm(rows.find(r=>r.e.id==b.dataset.e),mk));
 };
 el.innerHTML=`<div class="bar"><div class="row"><button class="btn ic" id="pm">${ic('menu','sm').replace('<path d="M4 6h16M4 12h16M4 18h16"/>','<path d="m9 6 6 6-6 6"/>')}</button><b style="min-width:130px;text-align:center;font-size:18px">${mname(mk,1)}</b><button class="btn ic" id="nm">${ic('menu','sm').replace('<path d="M4 6h16M4 12h16M4 18h16"/>','<path d="m15 6-6 6 6 6"/>')}</button></div><div class="seg"><button data-tab="dues" class="${feeQ.tab==='dues'?'on':''}">${t('dues')}</button><button data-tab="log" class="${feeQ.tab==='log'?'on':''}">${t('pay_log')}</button></div></div>
 <div class="grid g4" style="margin-bottom:18px">${kpi('acc','file',money(exp),t('expected'))}${kpi('ok','wallet',money(col),t('collected'))}${kpi('bad','alert',money(exp-col),t('outstanding'))}${kpi('info','trend',pct(exp?col/exp:null),t('coll_rate'))}</div>
 ${feeQ.tab==='dues'?`<div class="bar"><div class="search" style="cursor:text;flex:1;max-width:340px">${ic('search','sm')}<input id="fq" class="inp" style="border:0;background:transparent;padding:0" placeholder="${t('search')}..." value="${esc(feeQ.s)}"></div><select class="sel" id="fs" style="width:auto"><option value="">${t('status')}: ${t('all')}</option>${['unpaid','partial','paid'].map(s=>`<option value="${s}" ${feeQ.st===s?'selected':''}>${t(s)}</option>`).join('')}</select><select class="sel" id="fg" style="width:auto"><option value="">${t('groups')}: ${t('all')}</option>${S.groups.map(g=>`<option value="${g.id}" ${feeQ.g==g.id?'selected':''}>${esc(g.name)}</option>`).join('')}</select></div>
 <div class="card tcard"><div style="overflow:auto"><table class="tbl"><thead><tr><th>${t('students')}</th><th>${t('groups')}</th><th>${t('fee')}</th><th>${t('paid')}</th><th>${t('remaining')}</th><th>${t('status')}</th><th></th></tr></thead><tbody id="fb"></tbody></table></div></div>`
 :`<div class="card tcard"><div style="overflow:auto"><table class="tbl"><thead><tr><th>#</th><th>${t('date')}</th><th>${t('students')}</th><th>${t('groups')}</th><th>${t('method')}</th><th>${t('amount')}</th><th></th></tr></thead><tbody>${S.payments.filter(p=>p.month===mk).sort((a,b)=>b.paid_at.localeCompare(a.paid_at)).map(p=>`<tr><td class="num mut">${p.receipt_no}</td><td>${fdate(p.paid_at)}</td><td>${esc(IX.student[p.student_id]?.name||'')}</td><td>${esc(IX.group[p.group_id]?.name||'')}</td><td>${t(p.method)}</td><td class="num"><b>${money(p.amount)}</b></td><td style="text-align:end"><button class="btn sm ic" data-rc="${p.id}">${ic('printer','sm')}</button> <button class="btn sm ic bad" data-dp="${p.id}">${ic('trash','sm')}</button></td></tr>`).join('')||`<tr><td colspan="7">${empty()}</td></tr>`}</tbody></table></div></div>`}`;
 $('#pm').onclick=()=>{feeM=addM(feeM,-1);rerender()};$('#nm').onclick=()=>{feeM=addM(feeM,1);rerender()};
 $$('[data-tab]').forEach(b=>b.onclick=()=>{feeQ.tab=b.dataset.tab;rerender()});
 if(feeQ.tab==='dues'){draw();$('#fq').oninput=e=>{feeQ.s=e.target.value;draw()};$('#fs').onchange=e=>{feeQ.st=e.target.value;draw()};$('#fg').onchange=e=>{feeQ.g=e.target.value;draw()}}
 $$('[data-rc]').forEach(b=>b.onclick=()=>printReceipt(S.payments.find(p=>p.id==b.dataset.rc)));
 $$('[data-dp]').forEach(b=>b.onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('payments',+b.dataset.dp);rerender()})));
};
/* ---------- exams ---------- */
let exG='';
VIEWS.exams=(el,arg)=>{
 if(arg)return examDetail(el,+arg);
 const ex=S.exams.filter(e=>!exG||e.group_id==exG).sort((a,b)=>b.date.localeCompare(a.date));
 el.innerHTML=`<div class="bar"><select class="sel" id="eg" style="width:auto"><option value="">${t('groups')}: ${t('all')}</option>${S.groups.map(g=>`<option value="${g.id}" ${exG==g.id?'selected':''}>${esc(g.name)}</option>`).join('')}</select><span class="grow"></span><button class="btn pri" id="add">${ic('plus','sm')} ${t('add_exam')}</button></div>
 <div class="grid g3">${ex.map(e=>{const g=IX.group[e.group_id],sc=S.exam_scores.filter(x=>x.exam_id===e.id&&x.score!=null);const avg=sc.length?sc.reduce((a,x)=>a+Number(x.score),0)/sc.length:null;
 return `<div class="card gcard" data-id="${e.id}"><div class="stripe" style="background:${g?.color}"></div><b style="font-size:16px">${esc(e.title)}</b><div class="mut" style="margin-bottom:10px">${esc(g?.name||'')} · ${fdate(e.date)}</div><div class="row sp"><span class="mut">${t('avg')}</span><b>${avg==null?'—':avg.toFixed(1)+' / '+e.max_score}</b></div><div class="prog" style="margin-top:8px"><i style="width:${avg==null?0:avg/e.max_score*100}%;background:${g?.color}"></i></div></div>`}).join('')||empty()}</div>`;
 $('#eg').onchange=e=>{exG=e.target.value;rerender()};
 $('#add').onclick=()=>formModal({title:t('add_exam'),fields:[{k:'group_id',l:t('groups'),type:'select',opts:S.groups.map(g=>[g.id,g.name]),req:1,full:1},{k:'title',l:t('exam_title'),req:1,full:1},{k:'date',l:t('date'),type:'date',def:today()},{k:'max_score',l:t('max_score'),type:'number',def:100,min:1}],onSave:async o=>{const r=await dbSave('exams',{...o,group_id:+o.group_id,max_score:o.max_score||100,date:o.date||today()});rerender();location.hash='#/exams/'+r.id}});
 $$('.gcard').forEach(c=>c.onclick=()=>location.hash='#/exams/'+c.dataset.id);
};
function examDetail(el,id){
 const e=IX.exam[id];if(!e){el.innerHTML=empty();return}const g=IX.group[e.group_id];
 const stu=(IX.enrByGroup[e.group_id]||[]).map(x=>IX.student[x.student_id]).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 const sc={};S.exam_scores.filter(x=>x.exam_id===id).forEach(x=>sc[x.student_id]=x.score);
 const vals=Object.values(sc).filter(v=>v!=null).map(Number);
 const avg=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:null;
 const top=stu.filter(s=>sc[s.id]!=null).sort((a,b)=>sc[b.id]-sc[a.id]).slice(0,3);
 el.innerHTML=`<div class="bar"><a class="btn" href="#/exams">${ic('x','sm')} ${t('exams')}</a><span class="grow"></span><button class="btn bad" id="dl">${ic('trash','sm')} ${t('del')}</button><button class="btn pri" id="sv">${ic('check','sm')} ${t('save')}</button></div>
 <div class="card" style="border-top:6px solid ${g?.color};margin-bottom:18px"><h2>${esc(e.title)}</h2><div class="mut">${esc(g?.name||'')} · ${fdate(e.date)} · ${t('max_score')}: ${e.max_score}</div></div>
 <div class="grid g4" style="margin-bottom:18px">${kpi('acc','chart',avg==null?'—':avg.toFixed(1),t('avg'))}${kpi('ok','star',vals.length?Math.max(...vals):'—',t('highest'))}${kpi('bad','alert',vals.length?Math.min(...vals):'—',t('lowest'))}${kpi('info','checkc',vals.length?Math.round(vals.filter(v=>v>=e.max_score/2).length/vals.length*100)+'%':'—',t('pass_rate'))}</div>
 <div class="grid g21" style="align-items:start"><div class="card"><h3>${t('enter_scores')}</h3>${stu.map(s=>`<div class="att-row"><div class="who">${avatar(s.name)}<div><b>${esc(s.name)}</b></div></div><input class="inp" type="number" min="0" max="${e.max_score}" step="0.5" data-s="${s.id}" value="${sc[s.id]??''}" style="width:110px;text-align:center"><span class="mut">/ ${e.max_score}</span></div>`).join('')||empty(t('no_students'))}</div>
 <div class="card"><h3>${ic('star')} ${t('top3')}</h3><div class="list">${top.map((s,i)=>`<div class="row"><span style="font-size:26px">${['🥇','🥈','🥉'][i]}</span><div class="who" style="flex:1">${avatar(s.name)}<b>${esc(s.name)}</b></div><span class="badge ok">${sc[s.id]}</span></div>`).join('')||empty()}</div></div></div>`;
 $('#dl').onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('exams',id);location.hash='#/exams'}));
 $('#sv').onclick=()=>guard(async()=>{const rows=$$('input[data-s]').filter(i=>i.value!=='').map(i=>({exam_id:id,student_id:+i.dataset.s,score:Number(i.value)}));
  const{data,error}=await sb.from('exam_scores').upsert(rows,{onConflict:'exam_id,student_id'}).select();if(error)throw error;
  S.exam_scores=S.exam_scores.filter(x=>x.exam_id!==id).concat(data);toast(t('saved'));rerender()});
}
/* ---------- expenses ---------- */
let expM=mkey(new Date());
VIEWS.expenses=el=>{
 const rows=S.expenses.filter(x=>mkey(x.date)===expM).sort((a,b)=>b.date.localeCompare(a.date));
 const by={};rows.forEach(x=>by[x.category]=(by[x.category]||0)+Number(x.amount));
 const parts=Object.entries(by).map(([k,v],i)=>({l:catL(k),v,c:COLORS[i%COLORS.length]}));const tot=rows.reduce((a,x)=>a+Number(x.amount),0);
 el.innerHTML=`<div class="bar"><div class="row"><button class="btn ic" id="pm">${ic('menu','sm').replace('<path d="M4 6h16M4 12h16M4 18h16"/>','<path d="m9 6 6 6-6 6"/>')}</button><b style="min-width:130px;text-align:center;font-size:18px">${mname(expM,1)}</b><button class="btn ic" id="nm">${ic('menu','sm').replace('<path d="M4 6h16M4 12h16M4 18h16"/>','<path d="m15 6-6 6 6 6"/>')}</button></div><span class="grow"></span><button class="btn pri" id="add">${ic('plus','sm')} ${t('add_expense')}</button></div>
 <div class="grid g21" style="align-items:start"><div class="card tcard"><table class="tbl"><thead><tr><th>${t('date')}</th><th>${t('category')}</th><th>${t('notes')}</th><th>${t('amount')}</th><th></th></tr></thead><tbody>${rows.map(x=>`<tr><td>${fdate(x.date)}</td><td><span class="badge acc">${esc(catL(x.category))}</span></td><td class="mut">${esc(x.note||'')}</td><td class="num"><b>${money(x.amount)}</b></td><td style="text-align:end"><button class="btn sm ic" data-ed="${x.id}">${ic('edit','sm')}</button> <button class="btn sm ic bad" data-dx="${x.id}">${ic('trash','sm')}</button></td></tr>`).join('')||`<tr><td colspan="5">${empty()}</td></tr>`}</tbody></table></div>
 <div class="card"><h3>${t('by_category')}</h3><div class="row" style="gap:18px;align-items:center">${donut(parts)}<div class="list" style="flex:1">${parts.map(p=>`<div class="row sp"><span class="row" style="gap:8px"><i style="width:10px;height:10px;border-radius:3px;background:${p.c}"></i>${esc(p.l)}</span><b>${num(p.v)}</b></div>`).join('')}</div></div></div></div>`;
 $('#pm').onclick=()=>{expM=addM(expM,-1);rerender()};$('#nm').onclick=()=>{expM=addM(expM,1);rerender()};
 const form=x=>formModal({title:t('add_expense'),values:x||{date:today(),category:'إيجار'},fields:[{k:'category',l:t('category'),type:'select',opts:Object.keys(CAT).map(c=>[c,catL(c)])},{k:'amount',l:t('amount'),type:'number',min:0,req:1},{k:'date',l:t('date'),type:'date'},{k:'note',l:t('notes')}],onSave:async o=>{await dbSave('expenses',x?{...o,id:x.id}:{...o,date:o.date||today()});rerender()}});
 $('#add').onclick=()=>form();$$('[data-ed]').forEach(b=>b.onclick=()=>form(S.expenses.find(x=>x.id==b.dataset.ed)));
 $$('[data-dx]').forEach(b=>b.onclick=()=>confirmDel(()=>guard(async()=>{await dbDel('expenses',+b.dataset.dx);rerender()})));
};
/* ---------- reports ---------- */
let repM=mkey(new Date());
VIEWS.reports=el=>{
 const mk=repM,inc=monthIncome(mk),ex=monthExp(mk);
 const tp=S.teachers.map(T=>({T,v:teacherEarn(T.id,mk)})).filter(x=>x.v>0);const tpay=tp.reduce((a,x)=>a+x.v,0);
 const gr=S.groups.map(g=>({g,v:S.payments.filter(p=>p.month===mk&&p.group_id===g.id).reduce((a,p)=>a+Number(p.amount),0),n:(IX.enrByGroup[g.id]||[]).length})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
 const months=[];for(let i=5;i>=0;i--){const k=addM(mk,-i);months.push({l:mname(k),a:monthIncome(k),b:monthExp(k)+0})}
 el.innerHTML=`<div class="bar"><div class="row"><button class="btn ic" id="pm">${ic('menu','sm').replace('<path d="M4 6h16M4 12h16M4 18h16"/>','<path d="m9 6 6 6-6 6"/>')}</button><b style="min-width:130px;text-align:center;font-size:18px">${mname(mk,1)}</b><button class="btn ic" id="nm">${ic('menu','sm').replace('<path d="M4 6h16M4 12h16M4 18h16"/>','<path d="m15 6-6 6 6 6"/>')}</button></div><span class="grow"></span><button class="btn pri" onclick="print()">${ic('printer','sm')} ${t('print_report')}</button></div>
 <div class="grid g4" style="margin-bottom:18px">${kpi('ok','wallet',money(inc),t('revenue'))}${kpi('warn','receipt',money(ex),t('expenses'))}${kpi('info','teacher',money(tpay),t('teacher_pay'))}${kpi(inc-ex-tpay>=0?'acc':'bad','trend',money(inc-ex-tpay),t('profit'),t('revenue')+' - '+t('expenses')+' - '+t('teacher_pay'))}</div>
 <div class="grid g2" style="margin-bottom:18px"><div class="card"><h3><span class="grow">${t('rev_exp')}</span></h3>${barChart(months,230)}</div>
 <div class="card"><h3>${t('by_group')}</h3><div class="list">${gr.map(x=>`<div><div class="row sp" style="margin-bottom:6px"><span class="row" style="gap:8px"><i style="width:10px;height:10px;border-radius:3px;background:${x.g.color}"></i><b>${esc(x.g.name)}</b></span><b>${money(x.v)}</b></div><div class="prog"><i style="width:${x.v/gr[0].v*100}%;background:${x.g.color}"></i></div></div>`).join('')||empty()}</div></div></div>
 <div class="card"><h3>${t('teacher_pay')}</h3><table class="tbl"><thead><tr><th>${t('teacher')}</th><th>${t('pay_type')}</th><th>${t('amount')}</th></tr></thead><tbody>${tp.map(x=>`<tr><td><div class="who">${avatar(x.T.name)}<b>${esc(x.T.name)}</b></div></td><td>${x.T.pay_type==='fixed'?t('fixed'):x.T.pay_value+'%'}</td><td class="num"><b>${money(x.v)}</b></td></tr>`).join('')||`<tr><td colspan="3">${empty()}</td></tr>`}</tbody></table></div>`;
 $('#pm').onclick=()=>{repM=addM(repM,-1);rerender()};$('#nm').onclick=()=>{repM=addM(repM,1);rerender()};
};
/* ---------- settings ---------- */
VIEWS.settings=el=>{
 const c=IX.set.center||{};const acc=localStorage.getItem('acc')||'#6366f1';
 el.innerHTML=`<div class="grid g2" style="align-items:start"><div class="grid">
 <div class="card"><h3>${ic('home')} ${t('center_info')}</h3><form id="cf"><div class="field"><label>${t('center_name')}</label><input class="inp" name="name" value="${esc(c.name||'')}"></div><div class="f2"><div class="field"><label>${t('phone')}</label><input class="inp" name="phone" value="${esc(c.phone||'')}"></div><div class="field"><label>${t('address')}</label><input class="inp" name="address" value="${esc(c.address||'')}"></div></div><button class="btn pri">${ic('check','sm')} ${t('save')}</button></form></div>
 <div class="card"><h3>${ic('key')} ${t('change_pw')}</h3><form id="pw"><div class="field"><label>${t('new_pw')}</label><input class="inp" type="password" name="p" minlength="6" required autocomplete="new-password"></div><button class="btn pri">${ic('check','sm')} ${t('save')}</button></form></div></div>
 <div class="grid"><div class="card"><h3>${ic('star')} ${t('skins')}</h3><div class="skins">${SKINS.filter(k=>k[0]!=='lightbox'&&k[0]!=='zain').map(k=>`<div class="skin ${document.documentElement.dataset.skin===k[0]?'on':''}" data-k="${k[0]}"><div class="pv" style="background:${k[3][0]}"><i style="background:${k[3][1]}"></i><span><b style="background:${k[3][1]}"></b><b style="background:${k[3][2]};opacity:.8"></b></span></div>${LANG==='ar'?k[1]:k[2]}</div>`).join('')}</div>
 <div class="row" style="gap:20px;flex-wrap:wrap;margin-top:20px"><div class="seg" id="lg"><button data-l="ar" class="${LANG==='ar'?'on':''}">العربية</button><button data-l="en" class="${LANG==='en'?'on':''}">English</button></div><label class="chk" style="margin:0"><input type="checkbox" id="lt" ${document.documentElement.dataset.lite?'checked':''}> ${t('lite')}</label></div></div>
 <div class="card"><h3>${ic('star')} ${LANG==='ar'?'تصميم واجهة الدخول':'Login screen design'}</h3><div class="skins">${LOGSK.map(k=>{const z=SKINS.find(x=>x[0]===k);if(!z)return'';return `<div class="skin lgs ${(localStorage.getItem('loginSkin')||'zain')===k?'on':''}" data-lk="${k}"><div class="pv" style="background:${z[3][0]}"><i style="background:${z[3][1]}"></i><span><b style="background:${z[3][1]}"></b><b style="background:${z[3][2]};opacity:.8"></b></span></div>${LANG==='ar'?z[1]:z[2]}</div>`}).join('')}</div><p class="mut" style="margin-top:10px;font-size:12px">${LANG==='ar'?'يظهر هذا التصميم عند تسجيل الدخول، ويبقى تصميم لوحة التحكم كما اخترته أعلاه.':'Shown on the sign-in screen. Your dashboard design stays as picked above.'}</p></div>
 <div class="card"><h3>${ic('db')} ${t('data_mgmt')}</h3><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn" id="bk">${ic('download','sm')} ${t('backup')}</button><button class="btn bad" id="cl">${ic('trash','sm')} ${t('clear_demo')}</button></div></div></div></div>`;
 $('#cf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);guard(async()=>{await dbSetting('center',{...c,name:f.get('name'),phone:f.get('phone'),address:f.get('address')});toast(t('saved'));rerender();$('#bn').textContent=centerName()})};
 $('#pw').onsubmit=e=>{e.preventDefault();guard(async()=>{const{error}=await sb.auth.updateUser({password:new FormData(e.target).get('p')});if(error)throw error;toast(t('pw_changed'));e.target.reset()})};
 $$('#lg button').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;localStorage.setItem('lang',LANG);applyLang();shell()});
 $$('.skin:not(.lgs)').forEach(b=>b.onclick=()=>{setSkin(b.dataset.k);rerender()});$$('.lgs').forEach(b=>b.onclick=()=>{localStorage.setItem('loginSkin',b.dataset.lk);toast(LANG==='ar'?'تم حفظ تصميم الدخول':'Login design saved');rerender()});$('#lt').onchange=e=>setLite(e.target.checked);
 $('#bk').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='darsy-backup-'+today()+'.json';a.click()};
 $('#cl').onclick=()=>{if(!confirm(t('clear_confirm')))return;guard(async()=>{for(const tb of ['exam_scores','exams','expenses','payments','attendance','enrollments','groups','students','teachers']){const{error}=await sb.from(tb).delete().not(tb==='exam_scores'?'exam_id':'id','is',null);if(error)throw error}await dbSetting('demo',false);await loadAll();toast(t('deleted'));rerender()})};
};
