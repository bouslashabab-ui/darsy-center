const IC={
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2 .7 3.5 2.5 3.5 5.7"/>',
teacher:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
layers:'<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5"/><path d="m2 17.5 10 5 10-5" opacity=".5"/>',
cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
checkc:'<circle cx="12" cy="12" r="9.5"/><path d="m8 12 3 3 5-6"/>',
wallet:'<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H19v3"/><path d="M3 7.5V18a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5.5A2.5 2.5 0 0 1 3 7.5z"/><circle cx="16.5" cy="14.5" r="1.2"/>',
file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
receipt:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
trash:'<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3 2"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
msg:'<path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.5-5.2A8.5 8.5 0 1 1 21 12z"/>',
sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
printer:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
trend:'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.01"/>',
globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/>',
book:'<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V4.5"/>',
star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.2 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3"/>',
db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24">${IC[n]||''}</svg>`;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>Math.round(Number(n)||0).toLocaleString('en-US');
const money=n=>num(n)+' '+t('egp');
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>ymd(new Date());
const mkey=d=>{const x=typeof d==='string'?new Date(d+'T12:00:00'):d;return `${x.getFullYear()}-${pad(x.getMonth()+1)}-01`};
const MONTHS_AR=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const MONTHS_EN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const mname=(k,full)=>{const m=+k.slice(5,7)-1;return (LANG==='ar'?MONTHS_AR:MONTHS_EN)[m]+(full?' '+k.slice(0,4):'')};
const addM=(k,n)=>{const d=new Date(k+'T12:00:00');d.setMonth(d.getMonth()+n);return mkey(d)};
const fdate=s=>{if(!s)return '';const d=new Date(String(s).length<=10?s+'T12:00:00':s);return d.toLocaleDateString(LANG==='ar'?'ar-EG-u-nu-latn':'en-GB',{day:'numeric',month:'short',year:'numeric'})};
const hm=s=>s?String(s).slice(0,5):'';
const hm12=s=>{if(!s)return '';let[h,m]=s.split(':').map(Number);const ap=h>=12?(LANG==='ar'?'م':'PM'):(LANG==='ar'?'ص':'AM');h=h%12||12;return `${h}:${pad(m)} ${ap}`};
const COLORS=['#6366f1','#8b5cf6','#0ea5e9','#10b981','#f59e0b','#ec4899','#ef4444','#14b8a6','#3b82f6','#a855f7'];
const initials=n=>{const p=String(n).replace(/^(أ\.|د\.)\s*/,'').trim().split(/\s+/);return (p[0]?.[0]||'')+(p[1]?.[0]||'')};
const avc=n=>COLORS[[...String(n)].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
const avatar=(n,z)=>`<span class="av" style="${z?`width:${z}px;height:${z}px;font-size:${z*.36}px;border-radius:${z*.3}px;`:''}background:linear-gradient(135deg,${avc(n)},${avc(n+'x')})">${esc(initials(n))}</span>`;
const waLink=(ph,msg)=>{let p=String(ph||'').replace(/\D/g,'');if(p.startsWith('0'))p='20'+p.slice(1);return `https://wa.me/${p}?text=${encodeURIComponent(msg||'')}`};
const dayOrder=[6,0,1,2,3,4,5];
const dname=d=>t('d'+d);
const dshort=d=>LANG==='ar'?dname(d):dname(d).slice(0,3);
/* ---------- data ---------- */
const sb=supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'darsy-auth'}});
{const _si=sb.auth.signInWithPassword.bind(sb.auth);sb.auth.signInWithPassword=o=>{let e=(o.email||'').trim();if(e&&!e.includes('@'))e=e.toLowerCase()+'@zaincenter.app';return _si({...o,email:e})}}
const S={};const TABLES=['teachers','rooms','groups','students','enrollments','attendance','payments','exams','exam_scores','expenses','settings'];
let IX={};
async function fetchAll(tb){let all=[],from=0;for(;;){const{data,error}=await sb.from(tb).select('*').range(from,from+999);if(error)throw error;all=all.concat(data);if(data.length<1000)break;from+=1000}return all}
async function loadAll(){const r=await Promise.all(TABLES.map(fetchAll));TABLES.forEach((tb,i)=>S[tb]=r[i]);reindex()}
function reindex(){
 const m=a=>Object.fromEntries(a.map(x=>[x.id,x]));
 IX={student:m(S.students),teacher:m(S.teachers),room:m(S.rooms),group:m(S.groups),exam:m(S.exams)};
 IX.set=Object.fromEntries(S.settings.map(s=>[s.key,s.value]));
 IX.enrByGroup={};IX.enrByStudent={};
 S.enrollments.forEach(e=>{(IX.enrByGroup[e.group_id]??=[]).push(e);(IX.enrByStudent[e.student_id]??=[]).push(e)});
}
async function dbSave(tb,obj,pk='id'){
 const o={...obj};let res;
 if(o[pk]!=null&&S[tb].some(x=>x[pk]===o[pk])){const id=o[pk];delete o[pk];res=await sb.from(tb).update(o).eq(pk,id).select().single()}
 else{delete o[pk];res=await sb.from(tb).insert(o).select().single()}
 if(res.error)throw res.error;
 const i=S[tb].findIndex(x=>x[pk]===res.data[pk]);if(i>=0)S[tb][i]=res.data;else S[tb].push(res.data);reindex();return res.data;
}
async function dbDel(tb,id){const{error}=await sb.from(tb).delete().eq('id',id);if(error)throw error;S[tb]=S[tb].filter(x=>x.id!==id);if(tb==='students'||tb==='groups'||tb==='exams'){await loadAll()}else reindex()}
async function dbSetting(key,value){const{error}=await sb.from('settings').upsert({key,value});if(error)throw error;const i=S.settings.findIndex(s=>s.key===key);if(i>=0)S.settings[i].value=value;else S.settings.push({key,value});reindex()}
/* ---------- business logic ---------- */
const centerName=()=>IX.set.center?.name||t('app');
function enrFee(e){return e.fee_override!=null?Number(e.fee_override):Number(IX.group[e.group_id]?.fee||0)}
function duesFor(mk){
 const end=addM(mk,1);const pays={};
 S.payments.forEach(p=>{if(p.month===mk){const k=p.student_id+'_'+p.group_id;pays[k]=(pays[k]||0)+Number(p.amount)}});
 const rows=[];
 S.enrollments.forEach(e=>{
  const st=IX.student[e.student_id],g=IX.group[e.group_id];if(!st||!g||!e.active||st.status!=='active'||!g.active)return;
  if(e.started_on>=end)return;
  const fee=enrFee(e),paid=pays[e.student_id+'_'+e.group_id]||0;
  rows.push({e,st,g,fee,paid,rem:Math.max(0,fee-paid),status:paid>=fee?'paid':paid>0?'partial':'unpaid'});
 });
 return rows;
}
const monthIncome=mk=>S.payments.filter(p=>p.month===mk).reduce((a,p)=>a+Number(p.amount),0);
const monthCash=mk=>S.payments.filter(p=>mkey(p.paid_at.slice(0,10))===mk).reduce((a,p)=>a+Number(p.amount),0);
const monthExp=mk=>S.expenses.filter(x=>mkey(x.date)===mk).reduce((a,x)=>a+Number(x.amount),0);
function teacherEarn(tid,mk){
 const T=IX.teacher[tid];if(!T)return 0;
 if(T.pay_type==='fixed')return Number(T.pay_value);
 const gids=new Set(S.groups.filter(g=>g.teacher_id===tid).map(g=>g.id));
 const inc=S.payments.filter(p=>p.month===mk&&gids.has(p.group_id)).reduce((a,p)=>a+Number(p.amount),0);
 return inc*Number(T.pay_value)/100;
}
function attStats(filter){let n=0,ok=0;S.attendance.forEach(a=>{if(filter(a)){n++;if(a.status==='present'||a.status==='late')ok++}});return{n,ok,rate:n?ok/n:null}}
const pct=r=>r==null?'—':Math.round(r*100)+'%';
function stuDue(sid,mk){return duesFor(mk).filter(r=>r.st.id===sid).reduce((a,r)=>a+r.rem,0)}
/* ---------- ui ---------- */
function toast(msg,bad){const d=document.createElement('div');d.className='toast'+(bad?' bad':'');d.innerHTML=(bad?ic('alert'):ic('checkc'))+esc(msg);document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function modal({title,body,foot,lg,onOpen}){
 const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="modal ${lg?'lg':''}"><div class="mh"><h2>${title}</h2><button class="btn ic" data-x>${ic('x')}</button></div><div class="mb">${body}</div>${foot?`<div class="mf">${foot}</div>`:''}</div>`;
 const close=()=>ov.remove();
 ov.addEventListener('mousedown',e=>{if(e.target===ov)close()});
 $('[data-x]',ov).onclick=close;
 const esck=e=>{if(e.key==='Escape'){close();document.removeEventListener('keydown',esck)}};document.addEventListener('keydown',esck);
 document.body.appendChild(ov);onOpen&&onOpen(ov,close);
 const f=$('input:not([type=hidden]),select',ov);f&&setTimeout(()=>f.focus(),50);
 return{ov,close};
}
function formModal({title,fields,values={},onSave,lg,extra}){
 const v=values;
 const fh=fields.map(f=>{
  if(f.type==='html')return f.html;
  const val=v[f.k]??f.def??'';let inp;
  if(f.type==='select')inp=`<select class="sel" name="${f.k}" ${f.req?'required':''}>${f.opts.map(o=>`<option value="${esc(o[0])}" ${String(o[0])===String(val)?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
  else if(f.type==='textarea')inp=`<textarea class="txt" name="${f.k}">${esc(val)}</textarea>`;
  else if(f.type==='days')inp=`<div class="dayc">${dayOrder.map(d=>`<label><input type="checkbox" name="${f.k}" value="${d}" ${(val||[]).includes(d)?'checked':''}><span>${dname(d)}</span></label>`).join('')}</div>`;
  else if(f.type==='color')inp=`<div class="sw">${COLORS.map(c=>`<label><input type="radio" name="${f.k}" value="${c}" hidden ${c===(val||COLORS[0])?'checked':''}><button type="button" style="background:${c}" class="${c===(val||COLORS[0])?'on':''}" data-c="${c}"></button></label>`).join('')}</div>`;
  else inp=`<input class="inp" name="${f.k}" type="${f.type||'text'}" value="${esc(val)}" ${f.req?'required':''} ${f.step?`step="${f.step}"`:''} ${f.min!=null?`min="${f.min}"`:''} ${f.ph?`placeholder="${esc(f.ph)}"`:''}>`;
  return `<div class="field" style="${f.full?'grid-column:1/-1':''}"><label>${f.l}</label>${inp}</div>`;
 }).join('');
 const m=modal({title,lg,body:`<form id="mf"><div class="f2">${fh}</div>${extra||''}</form>`,foot:`<button class="btn" data-x2>${t('cancel')}</button><button class="btn pri" form="mf">${ic('check','sm')} ${t('save')}</button>`,
 onOpen:(ov,close)=>{
  $('[data-x2]',ov).onclick=close;
  $$('.sw button',ov).forEach(b=>b.onclick=()=>{$$('.sw button',ov).forEach(x=>x.classList.remove('on'));b.classList.add('on');b.previousElementSibling.checked=true});
  $('#mf',ov).onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),o={};
   fields.forEach(f=>{if(f.type==='html')return;if(f.type==='days')o[f.k]=fd.getAll(f.k).map(Number);else{let x=fd.get(f.k);if(f.type==='number')x=x===''?null:Number(x);else if(x==='')x=f.nullable===false?'':null;o[f.k]=x}});
   const btn=$('button.pri',ov);btn.disabled=true;
   try{await onSave(o,fd);close();toast(t('saved'))}catch(er){console.error(er);toast(er.message||t('err'),true);btn.disabled=false}};
 }});
 return m;
}
const confirmDel=(fn)=>{if(confirm(t('confirm_del')))fn()};
const guard=async fn=>{try{await fn()}catch(e){console.error(e);toast(e.message||t('err'),true)}};
const ILL=`<svg class="ill" viewBox="0 0 160 120"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--acc)"/><stop offset="1" stop-color="var(--acc2)"/></linearGradient></defs><ellipse cx="80" cy="104" rx="52" ry="7" fill="var(--line)"/><rect x="38" y="34" width="84" height="64" rx="12" fill="var(--accsoft)" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 5"/><rect x="50" y="22" width="60" height="44" rx="9" fill="url(#eg)" opacity=".9"><animate attributeName="y" values="22;16;22" dur="3s" repeatCount="indefinite"/></rect><path d="M64 44h32M64 54h20" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="124" cy="30" r="4" fill="var(--acc2)"><animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite"/></circle><circle cx="30" cy="52" r="3" fill="var(--acc)"><animate attributeName="opacity" values=".2;1;.2" dur="2.4s" repeatCount="indefinite"/></circle></svg>`;
const empty=(m)=>`<div class="empty">${ILL}<b>${m||t('empty_t')}</b></div>`;
const cntv=v=>String(v).replace(/\d[\d,]*/,m=>`<span class="cnt" data-n="${m.replace(/,/g,'')}">${m}</span>`);
const kpi=(tone,icon,v,l,d)=>{let h=0;for(const c of String(l)+tone)h=(h*31+c.charCodeAt(0))>>>0;const r=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};let y=26,pts=[];for(let i=0;i<9;i++){y=Math.max(5,Math.min(34,y+(r()-.6)*20));pts.push([i*15,y])}
 const d2=pts.map((q,i)=>(i?'L':'M')+q[0]+' '+q[1].toFixed(1)).join(' ');
 return `<div class="card kpi tone-${tone}"><div class="ico">${ic(icon)}</div><div class="v">${cntv(v)}</div><div class="l">${l}</div>${d?`<div class="d">${d}</div>`:''}<svg class="spk" viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><path class="spk-a" d="${d2} L120 40 L0 40Z"/><path class="spk-l" d="${d2}" pathLength="1"/></svg></div>`};
const gchip=g=>`<span class="chip" style="background:${g.color}">${esc(g.name)}</span>`;
function csv(name,rows){const b=new Blob(['\ufeff'+rows.map(r=>r.map(c=>`"${String(c??'').replace(/"/g,'""')}"`).join(',')).join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click()}
const statusBadge=s=>`<span class="badge ${s==='paid'?'ok':s==='partial'?'warn':'bad'}">${t(s)}</span>`;

function animateCounters(root=document){$$('.cnt',root).forEach(el=>{const n=+el.dataset.n,t0=performance.now(),d=900;if(document.documentElement.dataset.lite){return}const step=t=>{const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=Math.round(n*e).toLocaleString('en-US');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
const SKINS=[['zdark','سنتر زين الداكن','Zain Dark',['#0a131c','#38bdf8','#818cf8']],['zain','سنتر زين الداكن','Zain Dark',['#0b1620','#38bdf8','#ffffff']],['lightbox','لايت بوكس','Lightbox 3D',['#ececee','#8672cf','#ffd21f']],['aurora','أورورا','Aurora',['#eef0fb','#6366f1','#fff']],['midnight','منتصف الليل','Midnight',['#070b1a','#7c83ff','#c084fc']],['paper','ورقي','Paper',['#f6f1e7','#b4532a','#2b2118']],['mint','نعناع','Mint',['#e9f7f3','#0d9488','#facc15']],['brutal','جريء','Brutal',['#fff7d6','#ff4d8d','#111']],['sunset','غروب','Sunset',['#fff3ea','#f97316','#ec4899']],['ocean','محيط','Ocean',['#04141d','#22d3ee','#0a2c3c']],['neon','نيون','Neon',['#05050a','#a3e635','#22d3ee']],['royal','ملكي','Royal',['#f4efe2','#b8892b','#0f1f4b']],['clay','طين لافندر','Lavender Clay',['#efeafb','#8b6fe0','#f5c9a6']],['pearl','لؤلؤ زجاجي','Pearl Glass',['#e8edf7','#6d7ff0','#ffffff']],['soft','باستيل ثلاثي الأبعاد','Soft 3D',['#eef0f4','#7c6bf0','#f5b50a']],['dusk','غسق','Dusk 3D',['#14122a','#a78bfa','#fbbf24']],['peach','خوخ','Peach 3D',['#fbefe9','#f0743c','#fb7185']],['educare','إديوكير أخضر','Educare 3D',['#0b0f0d','#86d0a0','#2f8f5b']],['notebook','كراسة','Notebook',['#f7f3ea','#ec4a86','#14183a']],['chalk','سبورة','Chalkboard',['#0f1f1b','#ffd23f','#7ee0c3']],['ledger','دفتر الديوان','Diwan Ledger',['#F6F4EF','#B85D19','#14362E']],['hissa','خط الحصة','Hissa Timeline',['#F2F6F8','#0D9488','#0F4C81']],['pulse','نبض المركز','Markaz Pulse',['#FAF7F5','#E06D3B','#1E3A5F']],['qalam','قلم داكن','Qalam Dark',['#0B0F17','#38BDF8','#F59E0B']]];
const DSK=SKINS.filter(x=>x[0]!=='lightbox'&&x[0]!=='zain');
const DARKSK=['zdark','educare','midnight','ocean','neon','qalam','chalk','dusk'];const SOFTSK=['zdark','educare','clay','pearl','soft','dusk','peach'];const NEWSK=['notebook','chalk'];
function setSkin(s,boot){if(!SKINS.some(x=>x[0]===s))s='soft';if(!boot)localStorage.setItem('skin2',s);const r=document.documentElement;r.dataset.skin=s;r.dataset.theme=DARKSK.includes(s)?'dark':'light';r.style.removeProperty('--acc');r.style.removeProperty('--acc2');r.style.removeProperty('--accsoft')}
function setLite(on){localStorage.setItem('lite',on?'1':'0');if(on)document.documentElement.dataset.lite='1';else delete document.documentElement.dataset.lite}

const ART2=`<svg viewBox="0 0 420 330" class="a2"><defs><filter id="sh"><feDropShadow dx="0" dy="10" stdDeviation="8" flood-opacity=".25"/></filter></defs>
<g class="fl2" filter="url(#sh)"><g transform="rotate(-8 150 170)"><rect x="60" y="60" width="190" height="240" rx="14" fill="#4f46e5"/><rect x="72" y="60" width="178" height="240" rx="12" fill="#fff"/><g stroke="#c7cdf5" stroke-width="2"><path d="M92 110h140M92 140h140M92 170h140M92 200h140M92 230h140M92 260h140"/></g><path d="M92 92h90" stroke="#ec4a86" stroke-width="6" stroke-linecap="round"/><path d="M96 150l14 14 28-32" fill="none" stroke="#16a34a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 212l14 14 28-32" fill="none" stroke="#16a34a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><g fill="#1e1b4b"><circle cx="64" cy="100" r="6"/><circle cx="64" cy="150" r="6"/><circle cx="64" cy="200" r="6"/><circle cx="64" cy="250" r="6"/></g></g></g>
<g class="fl" filter="url(#sh)"><g transform="rotate(32 300 150)"><rect x="270" y="40" width="34" height="210" rx="4" fill="#ffd23f"/><rect x="270" y="40" width="34" height="34" rx="4" fill="#ec4a86"/><path d="M270 250l17 38 17-38z" fill="#f5d6a8"/><path d="M280 272l7 16 7-16z" fill="#1e1b4b"/><path d="M287 40v210" stroke="#e0aa00" stroke-width="3"/></g></g>
<g class="fl2" filter="url(#sh)"><rect x="196" y="262" width="200" height="34" rx="6" fill="#7ee0c3" transform="rotate(-4 296 279)"/><g stroke="#0f766e" stroke-width="3" transform="rotate(-4 296 279)"><path d="M216 262v14M240 262v10M264 262v14M288 262v10M312 262v14M336 262v10M360 262v14"/></g></g>
<g class="fl" filter="url(#sh)"><path d="M300 92l60-30 60 30-60 30z" fill="#14183a"/><path d="M324 106v26c0 8 16 14 36 14s36-6 36-14v-26" fill="#1e1b4b"/><path d="M420 92v34" stroke="#ffd23f" stroke-width="4"/><circle cx="420" cy="130" r="6" fill="#ffd23f"/></g>
<path class="sp1" d="M60 40l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#ffd23f"/><path class="sp2" d="M380 190l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#ec4a86"/><circle cx="40" cy="260" r="8" fill="#ec4a86"/><circle cx="410" cy="40" r="6" fill="#7ee0c3"/></svg>`;

const ART3=`<svg viewBox="0 0 520 640" class="a3"><defs>
<radialGradient id="gY" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#fff4b8"/><stop offset=".5" stop-color="#f7bd1c"/><stop offset="1" stop-color="#c27d00"/></radialGradient>
<radialGradient id="gB" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#e3f6ff"/><stop offset=".5" stop-color="#6cc5ec"/><stop offset="1" stop-color="#2b86b5"/></radialGradient>
<radialGradient id="gL" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#f3efff"/><stop offset=".45" stop-color="#b9a9f5"/><stop offset="1" stop-color="#6d58d0"/></radialGradient>
<radialGradient id="gG" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#eafff7"/><stop offset=".5" stop-color="#7fe0c0"/><stop offset="1" stop-color="#2f9f84"/></radialGradient>
<radialGradient id="gP" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#fff0f6"/><stop offset=".5" stop-color="#ff9cc2"/><stop offset="1" stop-color="#d44a86"/></radialGradient>
<radialGradient id="gGl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".75" stop-color="#cfeaff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></radialGradient>
<linearGradient id="gT" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#f09a00"/></linearGradient>
<filter id="dsh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#5b4bb5" flood-opacity=".28"/></filter>
<filter id="blur2"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
<ellipse cx="260" cy="590" rx="190" ry="26" fill="#6d58d0" opacity=".14" filter="url(#blur2)"/>
<g class="fl2" filter="url(#dsh)"><circle cx="150" cy="130" r="58" fill="url(#gY)"/><ellipse cx="128" cy="104" rx="22" ry="12" fill="#fff" opacity=".7" transform="rotate(-35 128 104)"/></g>
<g class="fl" filter="url(#dsh)"><circle cx="400" cy="92" r="34" fill="url(#gB)"/><ellipse cx="389" cy="79" rx="11" ry="6" fill="#fff" opacity=".75" transform="rotate(-35 389 79)"/></g>
<g class="fl2"><circle cx="70" cy="300" r="62" fill="url(#gGl)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><path d="M34 280a42 42 0 0 1 36-26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/></g>
<g class="fl"><circle cx="440" cy="270" r="40" fill="url(#gGl)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><path d="M414 258a28 28 0 0 1 24-16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<g class="fl" filter="url(#dsh)"><g transform="rotate(-10 250 330)"><rect x="120" y="215" width="260" height="190" rx="64" fill="url(#gL)"/><rect x="138" y="232" width="224" height="64" rx="32" fill="#fff" opacity=".22"/><path d="M250 232v158" stroke="#5a45c0" stroke-opacity=".35" stroke-width="5"/><path d="M164 266h64M164 306h64M164 346h52M272 266h64M272 306h64" stroke="#fff" stroke-opacity=".75" stroke-width="12" stroke-linecap="round"/><ellipse cx="190" cy="238" rx="48" ry="10" fill="#fff" opacity=".55"/><circle cx="342" cy="370" r="9" fill="#fff" opacity=".4"/></g></g>
<g class="fl2" filter="url(#dsh)"><text x="96" y="486" font-family="Lalezar,Cairo,sans-serif" font-size="150" fill="url(#gP)" stroke="#d44a86" stroke-width="2" transform="rotate(-8 70 486)">A+</text><text x="90" y="478" font-family="Lalezar,Cairo,sans-serif" font-size="150" fill="none" stroke="#fff" stroke-width="3" opacity=".5" transform="rotate(-8 70 486)">A+</text></g>
<g class="fl" filter="url(#dsh)"><g transform="rotate(34 400 470)"><rect x="340" y="360" width="62" height="250" rx="31" fill="url(#gG)"/><path d="M340 420h62M340 470h62M340 520h62" stroke="#fff" stroke-opacity=".35" stroke-width="10"/><rect x="350" y="372" width="12" height="200" rx="6" fill="#fff" opacity=".6"/></g></g>
<g class="fl2" filter="url(#dsh)"><path d="M250 540c60 40 140 10 150-40s-60-44-100-14" fill="none" stroke="#d58800" stroke-width="54" stroke-linecap="round"/><path d="M250 540c60 40 140 10 150-40s-60-44-100-14" fill="none" stroke="url(#gT)" stroke-width="46" stroke-linecap="round"/><path d="M262 530c52 28 110 4 122-32" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="9" stroke-linecap="round"/></g>
<g class="fl" filter="url(#dsh)"><path d="M215 150l92-44 92 44-92 44z" fill="url(#gL)"/><path d="M247 172v44c0 14 26 24 60 24s60-10 60-24v-44" fill="#5a45c0"/><path d="M247 172v44c0 14 26 24 60 24" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="5"/><path d="M399 150v52" stroke="#f7bd1c" stroke-width="6"/><circle cx="399" cy="208" r="10" fill="url(#gY)"/><path d="M240 138l50-22" stroke="#fff" stroke-opacity=".7" stroke-width="8" stroke-linecap="round"/></g>
<g class="fl"><circle cx="470" cy="430" r="26" fill="url(#gGl)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/></g>
<path class="sp1" d="M60 190l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#fff"/><path class="sp2" d="M470 350l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#fff"/>
</svg>`;

const ART4=`<svg viewBox="0 0 640 720" class="a4" preserveAspectRatio="xMidYMax slice"><defs>
<radialGradient id="cSk" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ffe3cc"/><stop offset=".6" stop-color="#f4bf9a"/><stop offset="1" stop-color="#d9946a"/></radialGradient>
<radialGradient id="cHr" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#9a6a4a"/><stop offset=".6" stop-color="#6b4430"/><stop offset="1" stop-color="#432a1c"/></radialGradient>
<radialGradient id="cSw" cx=".3" cy=".2" r=".95"><stop offset="0" stop-color="#d9c8ff"/><stop offset=".55" stop-color="#a68af0"/><stop offset="1" stop-color="#6f52c9"/></radialGradient>
<radialGradient id="cGr" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#c6f3ae"/><stop offset=".6" stop-color="#6cc25a"/><stop offset="1" stop-color="#3d8f3c"/></radialGradient>
<radialGradient id="cWd" cx=".3" cy=".2" r=".95"><stop offset="0" stop-color="#fff2d9"/><stop offset="1" stop-color="#f1d3a0"/></radialGradient>
<linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d6f7"/><stop offset="1" stop-color="#dff1fb"/></linearGradient>
<filter id="cSh" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#6a4fb8" flood-opacity=".28"/></filter></defs>
<g class="fl2"><g filter="url(#cSh)"><path d="M400 70h140a0 0 0 0 1 0 0v300H400z" fill="none"/><path d="M390 380V170a95 95 0 0 1 190 0v210z" fill="url(#cWd)"/><path d="M410 380V172a75 75 0 0 1 150 0v208z" fill="url(#cSky)"/><path d="M485 96v284M410 200h150" stroke="url(#cWd)" stroke-width="12"/><ellipse cx="440" cy="150" rx="30" ry="13" fill="#fff"/><ellipse cx="520" cy="230" rx="34" ry="14" fill="#fff"/><ellipse cx="455" cy="270" rx="26" ry="11" fill="#fff" opacity=".9"/></g></g>
<g class="fl" filter="url(#cSh)"><rect x="262" y="120" width="86" height="112" rx="18" fill="url(#cSw)"/><rect x="278" y="150" width="54" height="10" rx="5" fill="#fff" opacity=".85"/><rect x="278" y="172" width="40" height="10" rx="5" fill="#fff" opacity=".6"/><circle cx="305" cy="200" r="12" fill="#ff9cc2"/><rect x="290" y="106" width="30" height="22" rx="9" fill="#cdbbf7"/><ellipse cx="286" cy="138" rx="16" ry="8" fill="#fff" opacity=".5"/></g>
<g filter="url(#cSh)"><rect x="30" y="430" width="250" height="26" rx="13" fill="url(#cWd)"/><rect x="58" y="330" width="26" height="100" rx="10" fill="#ffc2d4"/><rect x="90" y="344" width="22" height="86" rx="9" fill="#b9a4f2"/><rect x="118" y="336" width="24" height="94" rx="9" fill="#ffe08f"/>
<g class="fl2"><path d="M200 430c-30-4-52-30-44-70 22 8 34 30 44 70z" fill="url(#cGr)"/><path d="M204 430c10-40 36-66 66-62-4 36-26 58-66 62z" fill="url(#cGr)"/><path d="M200 430c-8-50 4-92 32-110 12 40 4 82-32 110z" fill="url(#cGr)"/><rect x="176" y="414" width="56" height="30" rx="12" fill="#f6b8a0"/></g></g>
<ellipse cx="320" cy="700" rx="240" ry="26" fill="#6a4fb8" opacity=".16"/>
<g class="fl" filter="url(#cSh)"><path d="M130 720c0-120 80-190 190-190s190 70 190 190z" fill="url(#cSw)"/><ellipse cx="232" cy="590" rx="60" ry="26" fill="#fff" opacity=".28" transform="rotate(-24 232 590)"/>
<g><rect x="255" y="478" width="130" height="70" rx="34" fill="url(#cSk)"/></g>
<circle cx="320" cy="400" r="118" fill="url(#cSk)"/><path d="M200 396c-10-96 60-150 130-148 78 2 128 62 112 150-26-60-70-88-122-88-48 0-92 28-120 86z" fill="url(#cHr)"/><circle cx="214" cy="410" r="38" fill="url(#cHr)"/><circle cx="428" cy="410" r="38" fill="url(#cHr)"/>
<circle cx="320" cy="405" r="116" fill="none"/><ellipse cx="270" cy="350" rx="34" ry="16" fill="#fff" opacity=".35" transform="rotate(-30 270 350)"/>
<ellipse cx="276" cy="414" rx="15" ry="19" fill="#2b1b16"/><ellipse cx="364" cy="414" rx="15" ry="19" fill="#2b1b16"/><circle cx="281" cy="406" r="6" fill="#fff"/><circle cx="369" cy="406" r="6" fill="#fff"/><circle cx="272" cy="420" r="3" fill="#fff" opacity=".7"/>
<ellipse cx="240" cy="450" rx="20" ry="13" fill="#ff9a9a" opacity=".55"/><ellipse cx="400" cy="450" rx="20" ry="13" fill="#ff9a9a" opacity=".55"/><path d="M296 454q24 22 48 0" fill="none" stroke="#8b3a2e" stroke-width="7" stroke-linecap="round"/>
<g><rect x="372" y="540" width="120" height="86" rx="16" fill="#ff8fb4" transform="rotate(8 432 583)"/><rect x="382" y="548" width="100" height="70" rx="12" fill="#fff4f8" transform="rotate(8 432 583)"/><path d="M398 572h64M398 590h46" stroke="#d9a4bb" stroke-width="7" stroke-linecap="round" transform="rotate(8 432 583)"/><circle cx="372" cy="600" r="22" fill="url(#cSk)"/></g></g>
<path class="sp1" d="M80 200l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#fff"/><path class="sp2" d="M560 430l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#fff"/><circle cx="110" cy="120" r="12" fill="#ffd1e1"/><circle cx="580" cy="60" r="9" fill="#cdbbf7"/>
</svg>`;
