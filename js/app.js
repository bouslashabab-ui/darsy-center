function setAccent(c){localStorage.setItem('acc',c);const r=document.documentElement.style;r.setProperty('--acc',c);r.setProperty('--acc2',`color-mix(in srgb,${c} 70%,#a855f7)`);r.setProperty('--accsoft',`color-mix(in srgb,${c} 12%,var(--card))`)}
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';document.title=t('app')+' | '+t('tag')}
document.documentElement.dataset.theme=localStorage.getItem('theme')||'light';
if(localStorage.getItem('acc'))setAccent(localStorage.getItem('acc'));
applyLang();
const root=document.getElementById('root');
const NAV=[['sec_main'],['dashboard','home'],['sec_acad'],['students','users'],['teachers','teacher'],['groups','layers'],['schedule','cal'],['attendance','checkc'],['exams','star'],['sec_fin'],['fees','wallet'],['expenses','receipt'],['reports','chart'],['sec_sys'],['settings','cog']];
let user=null;
function loginView(){
 applyLang();
 root.innerHTML=`<div class="login"><div class="login-art"><div class="brand"><span class="logo">${ic('book')}</span>${t('app')}</div><div><h1>${t('art_h')}</h1><p class="sub">${t('art_s')}</p></div><div class="feat"><div>${ic('checkc')}${t('f1')}</div><div>${ic('wallet')}${t('f2')}</div><div>${ic('cal')}${t('f3')}</div><div>${ic('chart')}${t('f4')}</div></div></div>
 <div class="login-form"><form id="lf"><div class="row sp" style="margin-bottom:24px"><span></span><button type="button" class="btn sm" id="lg">${ic('globe','sm')} ${LANG==='ar'?'English':'العربية'}</button></div><h2>${t('login_t')}</h2><p class="mut">${t('login_s')}</p><div id="le"></div>
 <div class="field"><label>${t('email')}</label><input class="inp" type="email" name="email" required autocomplete="username" dir="ltr"></div><div class="field"><label>${t('password')}</label><input class="inp" type="password" name="pw" required autocomplete="current-password" dir="ltr"></div><button class="btn pri wide" id="lb">${t('signin')}</button></form></div></div>`;
 $('#lg').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);loginView()};
 $('#lf').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);$('#lb').disabled=true;$('#lb').textContent=t('signing');
  const{error}=await sb.auth.signInWithPassword({email:f.get('email').trim(),password:f.get('pw')});
  if(error){$('#le').innerHTML=`<div class="err">${t('badlogin')}</div>`;$('#lb').disabled=false;$('#lb').textContent=t('signin');return}
  boot()};
}
function shell(){
 applyLang();
 root.innerHTML=`<div class="app"><aside class="side" id="side"><div class="brand"><span class="logo">${ic('book')}</span><div><span id="bn">${esc(centerName())}</span><small>${t('app')} · ${t('tag')}</small></div></div>
 <nav class="nav">${NAV.map(n=>n[1]?`<a href="#/${n[0]}" data-r="${n[0]}">${ic(n[1])}<span>${t(n[0])}</span></a>`:`<div class="sec">${t(n[0])}</div>`).join('')}</nav>
 <div class="foot"><div class="me">${avatar(user.email)}<div style="flex:1;min-width:0"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block" dir="ltr">${esc(user.email.split('@')[0])}</b><small>Admin</small></div><button class="btn ic" id="lo" title="${t('logout')}">${ic('logout','sm')}</button></div></div></aside>
 <div class="main"><header class="top"><button class="btn ic burger" id="bg">${ic('menu')}</button><h1 id="pt"></h1><div class="search" id="ps">${ic('search','sm')}<span>${t('search_ph')}</span><kbd>Ctrl K</kbd></div><button class="btn ic" id="lgb" title="${t('language')}">${ic('globe')}</button><button class="btn ic" id="thb">${ic(document.documentElement.dataset.theme==='dark'?'sun':'moon')}</button></header><main class="page" id="pg"></main></div></div>`;
 $('#lo').onclick=async()=>{await sb.auth.signOut();location.hash='';loginView()};
 $('#bg').onclick=()=>$('#side').classList.toggle('open');
 $('#lgb').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);shell()};
 $('#thb').onclick=()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;localStorage.setItem('theme',d);$('#thb').innerHTML=ic(d==='dark'?'sun':'moon')};
 $('#ps').onclick=palette;
 rerender();
}
function rerender(){
 const[r,...rest]=(location.hash.replace(/^#\//,'')||'dashboard').split('/');const v=VIEWS[r]?r:'dashboard';
 $$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===v));
 $('#pt').textContent=t(v);$('#side')?.classList.remove('open');
 const pg=$('#pg');const sy=window.scrollY;
 try{VIEWS[v](pg,rest.join('/'))}catch(e){console.error(e);pg.innerHTML=`<div class="err">${esc(e.message)}</div>`}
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
