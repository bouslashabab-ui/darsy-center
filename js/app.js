function setAccent(c){localStorage.setItem('acc',c);const r=document.documentElement.style;r.setProperty('--acc',c);const cm=window.CSS&&CSS.supports&&CSS.supports('color','color-mix(in srgb,red,blue)');r.setProperty('--acc2',cm?`color-mix(in srgb,${c} 70%,#a855f7)`:c);r.setProperty('--accsoft',!cm?c+'22':`color-mix(in srgb,${c} 12%,var(--card))`)}
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';document.title=t('app')+' | '+t('tag')}
setSkin(localStorage.getItem('skin2')||'soft',true);
if(localStorage.getItem('lite')==='1'||(localStorage.getItem('lite')===null&&/Windows NT (5|6\.0|6\.1)/.test(navigator.userAgent)))setLite(true);
applyLang();
const root=document.getElementById('root');
const PRIM=['dashboard','students','groups','schedule','attendance','fees'];const NAV=[['sec_main'],['dashboard','home'],['sec_acad'],['students','users'],['teachers','teacher'],['groups','layers'],['schedule','cal'],['attendance','checkc'],['exams','star'],['alerts','bell'],['sec_fin'],['fees','wallet'],['expenses','receipt'],['reports','chart'],['sec_sys'],['settings','cog']];
let user=null;
const LART=`<div class="art"><div class="blob" style="width:380px;height:380px;background:#22d3ee;opacity:.35;inset-inline-end:-80px;top:-60px"></div><div class="blob" style="width:320px;height:320px;background:#f472b6;opacity:.4;inset-inline-start:-60px;bottom:-60px;animation-delay:-4s"></div>
<div class="gc glass" style="inset-inline-end:8%;top:16%"><div style="font-size:12px;opacity:.8">${'Revenue'}</div><div style="font-family:Outfit;font-size:26px;font-weight:700">42,850</div><svg width="120" height="34" viewBox="0 0 120 34"><path d="M2 28 22 18 42 22 64 8 86 14 118 3" fill="none" stroke="#a5f3fc" stroke-width="3" stroke-linecap="round"/></svg></div>
<div class="gc glass mid" style="inset-inline-end:26%;top:48%;animation-delay:-2s"><div style="display:flex;gap:10px;align-items:center"><span style="width:38px;height:38px;border-radius:12px;background:#34d399;display:grid;place-items:center">${ic('checkc')}</span><div><b>86</b><div style="font-size:12px;opacity:.8">Students</div></div></div></div>
<div class="gc glass" style="inset-inline-start:6%;top:12%;animation-delay:-3s"><div style="display:flex;gap:6px">${['#818cf8','#f472b6','#fbbf24','#34d399'].map(c=>`<i style="width:10px;height:44px;border-radius:5px;background:${c};opacity:.9"></i>`).join('')}</div></div></div>`;
 const lc=()=>{const e=$('#lclk');if(!e)return;e.textContent=new Date().toLocaleString(LANG==='ar'?'ar-EG':'en-GB',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',second:'2-digit'});setTimeout(lc,1000)};lc();
const LV={midnight:'center',neon:'center',ocean:'center',sunset:'center'};
function loginView(){
 setSkin(localStorage.getItem('loginSkin')||'peach',true);
 applyLang();const last=localStorage.getItem('lastUser');let lu=null;try{lu=JSON.parse(last)}catch(e){}
 const lv=LV[document.documentElement.dataset.skin]||'split';
 if(SOFTSK.includes(document.documentElement.dataset.skin)){loginSoft(lu,last);return}
 if(NEWSK.includes(document.documentElement.dataset.skin)){loginNew(lu,last);return}
 root.innerHTML=`<div class="login" data-lv="${lv}"><div class="login-art">${LART}<div class="brand"><span class="logo">${ic('book')}</span>${t('app')}</div><div><h1>${t('art_h')}</h1><p class="sub">${t('art_s')}</p></div><div class="feat"><div>${ic('checkc')}${t('f1')}</div><div>${ic('wallet')}${t('f2')}</div><div>${ic('cal')}${t('f3')}</div><div>${ic('chart')}${t('f4')}</div></div></div>
 <div class="login-form"><form id="lf"><div class="row sp" style="margin-bottom:20px"><span class="brand" style="font-size:20px;gap:10px"><span class="logo" style="width:38px;height:38px;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff">${ic('book')}</span>${t('app')}</span><button type="button" class="btn sm" id="lg">${ic('globe','sm')} ${LANG==='ar'?'English':'العربية'}</button></div>
 ${lu?`<div class="lg-remember" id="rm">${avatar(lu.email)}<div style="flex:1"><b>${t('welcome_back')}</b><small>${esc(lu.email)}</small></div><button type="button" class="btn sm" id="nu">${t('not_you')}</button></div>`:`<h2>${t('login_t')}</h2><p class="mut">${t('login_s')}</p>`}<div id="le"></div>
 <div class="field" ${lu?'style="display:none"':''}><label>${t('email')}</label><input class="inp" type="email" name="email" required autocomplete="username" dir="ltr" value="${lu?esc(lu.email):''}"></div><div class="field"><label>${t('password')}</label><input class="inp" type="password" name="pw" required autocomplete="current-password" dir="ltr"></div>
 <label class="chk"><input type="checkbox" name="rem" ${lu||!last?'checked':''}> ${t('remember')}</label><button class="btn pri wide" id="lb">${t('signin')}</button></form></div></div>`;
 $('#lg').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);loginView()};
 fitLogin();setTimeout(fitLogin,300);if(document.fonts)document.fonts.ready.then(fitLogin);if(!window._fl){window._fl=1;addEventListener('resize',()=>fitLogin())}
 if(lu){$('#nu').onclick=()=>{localStorage.removeItem('lastUser');loginView()};setTimeout(()=>$('input[name=pw]').focus(),100)}
 $('#lf').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);$('#lb').disabled=true;$('#lb').textContent=t('signing');
  const{error}=await sb.auth.signInWithPassword({email:f.get('email').trim(),password:f.get('pw')});
  if(error){$('#le').innerHTML=`<div class="err">${t('badlogin')}</div>`;$('#lb').disabled=false;$('#lb').textContent=t('signin');return}
  if(f.get('rem'))localStorage.setItem('lastUser',JSON.stringify({email:f.get('email').trim()}));else localStorage.removeItem('lastUser');
  boot()};
}

function loginNew(lu,last){
 root.innerHTML=`<div class="login ln" data-lv="new"><div class="ln-form"><div class="ln-top"><div class="ln-clock" id="lclk"></div><button type="button" class="btn sm" id="lg">${ic('globe','sm')} ${LANG==='ar'?'English':'العربية'}</button></div><form id="lf" class="ln-card"><h2>${t('login_t')}</h2><p class="mut">${t('login_s')}</p>
 ${lu?`<div class="lg-remember" id="rm">${avatar(lu.email)}<div style="flex:1"><b>${t('welcome_back')}</b><small>${esc(lu.email)}</small></div><button type="button" class="btn sm" id="nu">${t('not_you')}</button></div>`:''}<div id="le"></div>
 <div class="field" ${lu?'style="display:none"':''}><label>${t('email')}</label><input class="inp" type="email" name="email" required autocomplete="username" dir="ltr" value="${lu?esc(lu.email):''}"></div><div class="field"><label>${t('password')}</label><input class="inp" type="password" name="pw" required autocomplete="current-password" dir="ltr"></div>
 <label class="chk"><input type="checkbox" name="rem" ${lu||!last?'checked':''}> ${t('remember')}</label><button class="btn pri wide" id="lb">${t('signin')}</button><div class="ln-foot">${t('app')} · ${t('tag')}</div></form></div>
 <div class="ln-art"><span class="ln-pill"><i></i>${LANG==='ar'?'نظام إدارة السناتر':'Tutoring center OS'}</span><h1>${LANG==='ar'?'من الحصة... <mark>لنتيجة</mark> <mark class="m2">مبهرة.</mark>':'From the lesson... to <mark>real</mark> <mark class="m2">results.</mark>'}</h1><p>${LANG==='ar'?'طلاب، مجموعات، حضور، مصاريف، امتحانات وتقارير. كل سنترك في مكان واحد، بالعربي والإنجليزي.':'Students, groups, attendance, fees, exams and reports in one place.'}</p><div class="ln-steps"><div><b>01</b>${LANG==='ar'?'حضور':'Attend'}</div><span>←</span><div><b>02</b>${LANG==='ar'?'حصة':'Teach'}</div><span>←</span><div><b>03</b>${LANG==='ar'?'تحصيل':'Collect'}</div></div><div class="ln-illu">${ART2}</div></div></div>`;
 $('#lg').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);loginView()};
 if(lu){$('#nu').onclick=()=>{localStorage.removeItem('lastUser');loginView()};setTimeout(()=>$('input[name=pw]').focus(),100)}
 $('#lf').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);$('#lb').disabled=true;$('#lb').textContent=t('signing');
  const{error}=await sb.auth.signInWithPassword({email:f.get('email').trim(),password:f.get('pw')});
  if(error){$('#le').innerHTML=`<div class="err">${t('badlogin')}</div>`;$('#lb').disabled=false;$('#lb').textContent=t('signin');return}
  if(f.get('rem'))localStorage.setItem('lastUser',JSON.stringify({email:f.get('email').trim()}));else localStorage.removeItem('lastUser');
  boot()};
}

const ARTB=`<svg viewBox="0 0 360 300" class="bk3d"><defs><linearGradient id="bo" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb066"/><stop offset="1" stop-color="#e8590c"/></linearGradient><linearGradient id="bb" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3b6fd8"/><stop offset="1" stop-color="#16327a"/></linearGradient><linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5fd49a"/><stop offset="1" stop-color="#1f7a4a"/></linearGradient><linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#dfe8e3"/></linearGradient><radialGradient id="bs"><stop stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="180" cy="268" rx="150" ry="18" fill="url(#bs)"/>
<g class="bk-f"><rect x="52" y="214" width="250" height="42" rx="8" fill="url(#bg2)"/><rect x="60" y="222" width="230" height="26" rx="5" fill="url(#bw)"/><rect x="40" y="172" width="260" height="42" rx="8" fill="url(#bo)"/><rect x="50" y="180" width="238" height="26" rx="5" fill="url(#bw)"/><rect x="62" y="132" width="236" height="40" rx="8" fill="url(#bb)"/><rect x="70" y="140" width="216" height="24" rx="5" fill="url(#bw)"/>
<path d="M60 128 C100 96 150 96 178 122 C206 96 256 96 296 128 L296 134 L60 134Z" fill="url(#bw)" stroke="#cfd8d3"/><path d="M178 122 L178 134" stroke="#b9c4be"/><path d="M80 118 C110 96 146 98 170 116M190 116 C214 98 250 96 280 118" stroke="#cdd6d1" fill="none"/>
<rect x="262" y="60" width="26" height="76" rx="5" fill="#f08a24" transform="rotate(10 275 98)"/><rect x="236" y="50" width="24" height="84" rx="5" fill="#1b3f9c"/><rect x="214" y="70" width="20" height="64" rx="5" fill="#5fd49a"/></g>
<g class="bk-c"><ellipse cx="62" cy="236" rx="30" ry="9" fill="#fff"/><path d="M34 214 h56 q-2 28 -28 28 q-26 0 -28 -28z" fill="url(#bw)"/><ellipse cx="62" cy="214" rx="28" ry="7" fill="#c9833c"/></g>
<g fill="none" stroke="#111" stroke-width="4"><circle cx="232" cy="244" r="15" fill="rgba(255,255,255,.25)"/><circle cx="270" cy="244" r="15" fill="rgba(255,255,255,.25)"/><path d="M247 242 q4 -5 8 0"/></g></svg>`;
function lsArtE(ar){return `<div class="edu"><h4>${ar?'أهلاً بك':'Welcome'}</h4><b>${ar?'في دارسي':'to Darsy'}</b><p>${ar?'نظام متكامل لإدارة السنتر: حضور، مصروفات، جداول واختبارات، وكل شيء تحت سيطرتك.':'A complete center system: attendance, fees, timetables and exams, all under your control.'}</p>${ARTB}<div class="edu-d"><i class="on"></i><i></i><i></i><i></i></div></div>`}
function lsArt(ar){
 const sk=document.documentElement.dataset.skin;
 if(sk==='educare')return lsArtE(ar);
 const f=[['checkc',ar?'تسجيل الحضور بضغطة':'One-tap attendance',ar?'من الموبايل أو اللابتوب':'Phone or laptop'],['wallet',ar?'متابعة المصاريف والمتأخرات':'Fees and overdue tracking',ar?'تذكير بالمستحقات':'Dues at a glance'],['cal',ar?'جدول أسبوعي ذكي':'Smart weekly timetable',ar?'بدون تعارض':'No clashes']];
 if(sk==='clay')return ART4;
 if(sk==='pearl')return `<div class="pl"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="pl-art">${ART3}</div></div>`;
 if(sk==='dusk')return `<div class="flute"><div class="fl-glow"></div>${ART3}<div class="fl-rib"></div><div class="fl-txt"><span class="ln-pill2">${ar?'سنتر ذكي':'Smart center'}</span><h3>${ar?'كل سنترك<br>تحت السيطرة':'Your center,<br>fully in control'}</h3></div></div>`;
 if(sk==='peach')return `<div class="pph">${ART3}<div class="pp-txt"><span class="ln-pill2">${ar?'موثوق من مدرسين كتير':'Made for tutors'}</span><h3>${ar?'الطريقة الحديثة لإدارة سنترك':'The modern way to run your center'}</h3><div class="pp-f">${f.map(x=>`<div><i>${ic(x[0],'sm')}</i><span><b>${x[1]}</b><small>${x[2]}</small></span></div>`).join('')}</div></div></div>`;
 return `<div class="ind"><div class="ind-art">${ART3}</div><div class="ind-txt"><h3>${ar?'إدارة سنتر أسهل وقرارات أذكى':'Effortless center management'}</h3><p>${ar?'حضور، مصاريف وتقارير في لوحة واحدة قوية.':'Attendance, fees and reports in one powerful dashboard.'}</p></div>
 <div class="ind-prev"><div class="ip-top"><b>${ar?'نظرة عامة':'Overview'}</b><i></i><i></i><i></i></div><div class="ip-k"><div class="dk"><small>${ar?'الطلاب':'Students'}</small><b>•••</b></div><div><small>${ar?'التحصيل':'Collected'}</small><b>•••</b></div><div><small>${ar?'الحضور':'Attendance'}</small><b>•••</b></div></div>
 <svg viewBox="0 0 300 90" class="ip-c">${[30,48,40,62,52,74,60,80,66,70].map((h,i)=>`<rect x="${8+i*29}" y="${88-h}" width="16" height="${h}" rx="5" style="animation-delay:${i*80}ms"/>`).join('')}</svg></div></div>`;
}
function fitLogin(){const f=document.querySelector('.ls-form form'),w=document.querySelector('.ls-form');if(!f||!w)return;
 f.style.zoom=1;f.style.height='auto';f.style.flex='none';if(!matchMedia('(min-width:701px) and (orientation:portrait)').matches)return;
 const ph=w.clientHeight,pw=w.clientWidth*0.86,fh=f.getBoundingClientRect().height,fw=Math.min(f.getBoundingClientRect().width,460);
 f.style.zoom=Math.max(1,Math.min(ph*0.9/fh,pw/fw,2.6)).toFixed(2)}
function loginSoft(lu,last){
 const ar=LANG==='ar';
 root.innerHTML=`<div class="login ls"><div class="ls-bg"></div><div class="ls-card"><div class="ls-form"><form id="lf"><div class="row sp" style="margin-bottom:26px"><span class="brand"><span class="logo">${ic('book')}</span>${t('app')}</span><button type="button" class="btn sm" id="lg">${ic('globe','sm')} ${ar?'English':'العربية'}</button></div>
 ${lu?`<div class="lg-remember" id="rm">${avatar(lu.email)}<div style="flex:1"><b>${t('welcome_back')}</b><small>${esc(lu.email)}</small></div><button type="button" class="btn sm" id="nu">${t('not_you')}</button></div>`:`<h2>${t('login_t')}</h2><p class="mut">${t('login_s')}</p>`}<div id="le"></div>
 <div class="field" ${lu?'style="display:none"':''}><label>${t('email')}</label><input class="inp" type="email" name="email" required autocomplete="username" dir="ltr" value="${lu?esc(lu.email):''}"></div><div class="field"><label>${t('password')}</label><input class="inp" type="password" name="pw" required autocomplete="current-password" dir="ltr"></div>
 <label class="chk"><input type="checkbox" name="rem" ${lu||!last?'checked':''}> ${t('remember')}</label><button class="btn pri wide" id="lb">${t('signin')}</button><div class="ls-foot">${t('tag')}</div></form></div>
 <div class="ls-art">${lsArt(ar)}</div></div></div>`;
fitLogin();setTimeout(fitLogin,300);if(document.fonts)document.fonts.ready.then(fitLogin);
 document.querySelectorAll('.ls-art svg').forEach(s=>s.setAttribute('preserveAspectRatio',['soft','pearl','educare'].includes(document.documentElement.dataset.skin)?'xMidYMid meet':'xMidYMid slice'));
 $('#lg').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);loginView()};
 if(lu){$('#nu').onclick=()=>{localStorage.removeItem('lastUser');loginView()};setTimeout(()=>$('input[name=pw]').focus(),100)}
 $('#lf').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);$('#lb').disabled=true;$('#lb').textContent=t('signing');
  const{error}=await sb.auth.signInWithPassword({email:f.get('email').trim(),password:f.get('pw')});
  if(error){$('#le').innerHTML=`<div class="err">${t('badlogin')}</div>`;$('#lb').disabled=false;$('#lb').textContent=t('signin');return}
  if(f.get('rem'))localStorage.setItem('lastUser',JSON.stringify({email:f.get('email').trim()}));else localStorage.removeItem('lastUser');
  boot()};
}
function shell(){setSkin(localStorage.getItem("skin2")||"soft",true);
 applyLang();
 root.innerHTML=`<div class="app"><aside class="side" id="side"><div class="brand"><span class="logo">${ic('book')}</span><div><span id="bn">${esc(centerName())}</span><small>${t('app')} · ${t('tag')}</small></div></div>
 <nav class="nav">${NAV.filter(n=>n[1]&&PRIM.includes(n[0])).map(n=>`<a href="#/${n[0]}" data-r="${n[0]}">${ic(n[1])}<span>${t(n[0])}</span></a>`).join('')}<div class="mnu" id="mnu"><button type="button" class="mbtn" id="mbtn">${ic('menu','sm')}<span>${LANG==='ar'?'المزيد':'More'}</span></button><div class="pop">${NAV.filter(n=>n[1]&&!PRIM.includes(n[0])).map(n=>`<a href="#/${n[0]}" data-r="${n[0]}">${ic(n[1])}<span>${t(n[0])}</span></a>`).join('')}<a href="javascript:void 0" id="lo2">${ic('logout')||''}<span>${t('logout')}</span></a></div></div></nav>
 <div class="foot"><div class="me">${avatar(user.email)}<div style="flex:1;min-width:0"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block" dir="ltr">${esc(user.email.split('@')[0])}</b><small>Admin</small></div><button class="btn ic" id="lo" title="${t('logout')}">${ic('logout','sm')}</button></div></div></aside>
 <div class="main"><header class="top"><button class="btn ic burger" id="bg">${ic('menu')}</button><h1 id="pt"></h1><div class="search" id="ps">${ic('search','sm')}<span>${t('search_ph')}</span><kbd>Ctrl K</kbd></div><div class="clk" id="clk"></div><button class="btn ic" id="lgb" title="${t('language')}">${ic('globe')}</button><a class="btn ic bellb" href="#/alerts" title="${t('alerts')}">${ic('bell')}<i>${computeAlerts().length}</i></a><button class="btn ic" id="dkb" title="Dark">${ic('moon')}</button><button class="btn ic" id="thb" title="${t('skins')}">${ic('star')}</button></header><main class="page" id="pg"></main></div></div>`;
 $('#lo').onclick=$('#lo2').onclick=async()=>{await sb.auth.signOut();location.hash='';loginView()};
 $('#mbtn').onclick=e=>{e.stopPropagation();$('#mnu').classList.toggle('open')};document.addEventListener('click',e=>{const m=$('#mnu');if(m&&!m.contains(e.target))m.classList.remove('open')});
 $('#bg').onclick=()=>$('#side').classList.toggle('open');
 $('#lgb').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);shell()};
 $('#thb').onclick=()=>{const k=SKINS.findIndex(x=>x[0]===document.documentElement.dataset.skin);setSkin(SKINS[(k+1)%SKINS.length][0]);rerender()};
 $('#dkb').onclick=()=>{const cur=document.documentElement.dataset.skin;if(DARKSK.includes(cur)){setSkin(localStorage.getItem('lightSkin')||'soft')}else{localStorage.setItem('lightSkin',cur);setSkin('dusk')}rerender()};
 mountAssistant();
 clock();
 $('#ps').onclick=palette;
 rerender();
}
function rerender(){
 const[r,...rest]=(location.hash.replace(/^#\//,'')||'dashboard').split('/');const v=VIEWS[r]?r:'dashboard';
 $$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===v));{const m=$('#mnu');if(m){m.classList.remove('open');m.classList.toggle('has',!!m.querySelector('a.on'))}}
 $('#pt').textContent=t(v);$('#side')?.classList.remove('open');
 const pg=$('#pg');const sy=window.scrollY;
 try{VIEWS[v](pg,rest.join('/'))}catch(e){console.error(e);pg.innerHTML=`<div class="err">${esc(e.message)}</div>`}
 animateCounters(pg);
}
window.addEventListener('hashchange',()=>{if(user&&$('#pg')){rerender();window.scrollTo(0,0)}});
function palette(){
 const pages=NAV.filter(n=>n[1]).map(n=>({t:t(n[0]),k:t('pages'),h:'#/'+n[0],i:n[1]}));
 const items=[...pages,...S.students.map(s=>({t:s.name,k:t('people'),h:'#/students/'+s.id,i:'user',x:s.phone+' '+s.parent_phone+' '+s.code})),...S.groups.map(g=>({t:g.name,k:t('groups'),h:'#/groups/'+g.id,i:'layers'})),...S.teachers.map(g=>({t:g.name,k:t('teachers'),h:'#/teachers',i:'teacher'}))];
 const m=modal({title:'',body:'',onOpen:()=>{}});m.ov.querySelector('.modal').className='modal pal';m.ov.querySelector('.modal').innerHTML=`<input id="pq" placeholder="${t('search_ph')}" autocomplete="off"><div class="res" id="pr"></div>`;
 let sel=0,cur=[];const draw=()=>{const q=$('#pq').value.trim().toLowerCase();cur=(q?items.filter(i=>(i.t+' '+(i.x||'')).toLowerCase().includes(q)):items.slice(0,9)).slice(0,12);sel=Math.min(sel,Math.max(0,cur.length-1));$('#pr').innerHTML=cur.map((i,n)=>`<a class="${n===sel?'on':''}" data-h="${i.h}">${ic(i.i,'sm')}<b>${esc(i.t)}</b><small>${i.k}</small></a>`).join('')||empty();$$('#pr a').forEach(a=>a.onclick=()=>{location.hash=a.dataset.h;m.close()})};
 draw();const q=$('#pq');q.focus();q.oninput=()=>{sel=0;draw()};
 q.onkeydown=e=>{if(e.key==='ArrowDown'){sel=Math.min(sel+1,cur.length-1);draw();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);draw();e.preventDefault()}else if(e.key==='Enter'&&cur[sel]){location.hash=cur[sel].h;m.close()}};
}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&user){e.preventDefault();palette()}});
async function boot(){
 const{data:{session}}=await sb.auth.getSession();
 if(!session){loginView();return}
 user=session.user;root.innerHTML=`<div style="display:grid;place-items:center;height:100vh"><div class="logo" style="background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;animation:fade 1s infinite alternate">${ic('book')}</div></div>`;
 try{await loadAll()}catch(e){console.error(e);await sb.auth.signOut();loginView();$('#le').innerHTML=`<div class="err">${esc(e.message)}</div>`;return}
 shell();
}
boot();

function clock(id='clk'){
 const el=$('#'+id);if(!el)return;
 const tick=()=>{const e=$('#'+id);if(!e){clearInterval(iv);return}const d=new Date(),s=d.getSeconds(),m=d.getMinutes(),h=d.getHours()%12;
  if(!e.dataset.b){e.dataset.b=1;e.innerHTML=`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="var(--accsoft)" stroke="var(--acc)" stroke-width="2"/>${[0,3,6,9].map(i=>`<line x1="20" y1="4.5" x2="20" y2="7" stroke="var(--acc)" stroke-width="2" transform="rotate(${i*30} 20 20)"/>`).join('')}<line class="hh" x1="20" y1="20" x2="20" y2="11" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/><line class="mm" x1="20" y1="20" x2="20" y2="7.5" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/><line class="ss" x1="20" y1="23" x2="20" y2="6.5" stroke="var(--acc2)" stroke-width="1.2" stroke-linecap="round"/><circle cx="20" cy="20" r="2" fill="var(--acc)"/></svg><div><div class="tm"></div><small></small></div>`}
  $('.hh',e).style.transform=`rotate(${h*30+m/2}deg)`;$('.mm',e).style.transform=`rotate(${m*6+s/10}deg)`;$('.ss',e).style.transform=`rotate(${s*6}deg)`;
  $('.tm',e).textContent=d.toLocaleTimeString(LANG==='ar'?'ar-EG-u-nu-latn':'en-GB',{hour:'2-digit',minute:'2-digit',hour12:true});
  $('small',e).textContent=d.toLocaleDateString(LANG==='ar'?'ar-EG-u-nu-latn':'en-GB',{weekday:'long',day:'numeric',month:'short'})};
 tick();var iv=setInterval(tick,1000);
}
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}});
