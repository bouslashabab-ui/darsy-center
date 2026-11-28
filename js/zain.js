/* Zain dark login: reference scene, living students, glass card */
const ZK=[[100,83],[200,93],[290,43],[400,28],[520,48],[625,58],[740,53]];
function zLogo(){return `<svg viewBox="0 0 64 64" class="zl-logo"><defs><linearGradient id="zlg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#22d3ee"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="18" fill="url(#zlg)"/><rect x="2" y="2" width="60" height="30" rx="18" fill="#fff" opacity=".16"/><path d="M32 38C26 34 18 33 13 35v12c5-2 13-1 19 3z" fill="#fff"/><path d="M32 38c6-4 14-5 19-3v12c-5-2-13-1-19 3z" fill="#fff" opacity=".88"/><path d="M32 22l2.4 5.6 5.6 2.4-5.6 2.4L32 38l-2.4-5.6L24 30l5.6-2.4z" fill="#ffe27a"/></svg>`}
function zShapes(){return `<svg class="zl-shapes" viewBox="0 0 1376 768" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="zs1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6b7480"/><stop offset="1" stop-color="#1c2631"/></linearGradient>
<linearGradient id="zs2" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#222d39"/><stop offset=".5" stop-color="#8a95a2"/><stop offset="1" stop-color="#2a3541"/></linearGradient></defs>
<g class="zl-sh" style="--d:10;--t:12s"><path d="M100 170V90a60 70 0 0 1 120 0v80h-34V92a26 36 0 0 0-52 0v78z" fill="url(#zs1)" transform="rotate(-20 160 110)"/></g>
<g class="zl-sh" style="--d:6;--t:9s"><path d="M420 100l16 8v18l-16 8-16-8v-18z" fill="#aab4c0" opacity=".8"/></g>
<g class="zl-sh" style="--d:8;--t:10s"><path d="M945 70a40 40 0 0 1 60 36l-18 3a24 24 0 0 0-36-22z" fill="url(#zs1)"/></g>
<g class="zl-sh" style="--d:14;--t:13s"><g transform="rotate(-32 1250 150)"><rect x="1200" y="62" width="100" height="22" rx="4" fill="url(#zs2)"/><rect x="1214" y="84" width="72" height="150" fill="url(#zs2)"/><rect x="1204" y="234" width="92" height="20" rx="4" fill="url(#zs2)"/></g></g>
<g class="zl-sh" style="--d:9;--t:11s"><g transform="rotate(-14 790 300)"><rect x="752" y="230" width="76" height="16" rx="3" fill="url(#zs2)"/><rect x="762" y="246" width="56" height="110" fill="url(#zs2)"/></g></g></svg>`}
function loginZain(lu,last){
 const ar=LANG==='ar';
 const lay=ZK.map((k,i)=>`<div class="zl-k" data-i="${i}" style="left:${k[0]-80}px;background-position:-${k[0]-80}px 0;--t:${(4+i*.55).toFixed(2)}s;--o:-${(i*.8).toFixed(1)}s"></div>`).join('');
 root.innerHTML=`<div class="login zl"><div class="zl-stage" id="zst"><div class="zl-bg"></div>${zShapes()}
 <div class="zl-intro"><h2>${ar?'سنتر زين':'Zain Center'}</h2><p>${ar?'نظام ويب متكامل لإدارة السنتر: الطلاب والحضور والمصروفات والجداول والاختبارات في مكان واحد.':'An all-in-one web app to run your center: students, attendance, fees, timetables and exams in one place.'}</p></div>
 <div class="zl-scene" id="zsc"><div class="zl-sc"><div class="zl-base"></div>${lay}<div id="zbub"></div></div></div>
 <div class="zl-card" id="zcard"><div class="zl-glow"></div><form id="lf"><div class="zl-top"><button type="button" class="zl-lang" id="lg">${ar?'English':'العربية'}</button></div>
 <div class="zl-brand">${zLogo()}<b>${ar?'سنتر زين':'Zain Center'}</b><small>${ar?'ZAIN CENTER':'سنتر زين'}</small></div>
 ${lu?`<div class="lg-remember" id="rm">${avatar(lu.email)}<div style="flex:1"><b>${t('welcome_back')}</b><small>${esc(lu.email.replace('@zaincenter.app',''))}</small></div><button type="button" class="btn sm" id="nu">${t('not_you')}</button></div>`:`<h3>${ar?'مرحباً بك في رحلتك التعليمية':'Welcome to your learning journey'}</h3>`}<div id="le"></div>
 <label class="zl-f" ${lu?'style="display:none"':''}><input type="text" name="email" required autocomplete="username" dir="ltr" placeholder="${t('email')}" value="${lu?esc(lu.email.replace('@zaincenter.app','')):''}"></label>
 <label class="zl-f"><input type="password" name="pw" required autocomplete="current-password" dir="ltr" placeholder="${t('password')}"></label>
 <label class="zl-chk"><input type="checkbox" name="rem" ${lu||!last?'checked':''}> ${t('remember')}</label><button class="zl-btn" id="lb">${t('signin')}</button></form></div></div></div>`;
 const st=$('#zst'),sc=$('#zsc'),inner=$('.zl-sc'),card=$('#zcard');
 const fit=()=>{if(!document.body.contains(st))return removeEventListener('resize',fit);const land=innerWidth/innerHeight>1.1;
  document.querySelector('.login.zl').classList.toggle('land',land);
  st.style.setProperty('--s',land?Math.min(innerWidth/1376,innerHeight/768):1);
  inner.style.setProperty('--k',land?1:sc.getBoundingClientRect().width/830)};
 fit();addEventListener('resize',fit);setTimeout(fit,300);
 const bub=$('#zbub');
 const laugh=i=>{const el=$$('.zl-k')[i];if(!el||el.classList.contains('lau'))return;el.classList.add('lau');setTimeout(()=>el.classList.remove('lau'),950);
  const b=document.createElement('span');b.className='zl-b';b.textContent=['ههه','😄','هاهاها','😂'][Math.floor(Math.random()*4)];b.style.left=(ZK[i][0]-10)+'px';b.style.top=(ZK[i][1]-30)+'px';bub.appendChild(b);setTimeout(()=>b.remove(),1700);
  try{window.SFX&&SFX.pop&&SFX.pop()}catch(e){}};
 $$('.zl-k').forEach((el,i)=>{el.addEventListener('pointerenter',()=>laugh(i));el.addEventListener('click',()=>laugh(i))});
 const iv=setInterval(()=>{if(!document.body.contains(st)){clearInterval(iv);return}laugh(Math.floor(Math.random()*7));if(Math.random()<.4)setTimeout(()=>laugh(Math.floor(Math.random()*7)),350)},2600);
 setTimeout(()=>laugh(3),900);
 const mvf=e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.classList.add('mv');card.style.setProperty('--rx',(-y*12).toFixed(2)+'deg');card.style.setProperty('--ry',(x*14).toFixed(2)+'deg');card.style.setProperty('--mx',((x+.5)*100)+'%');card.style.setProperty('--my',((y+.5)*100)+'%')};
 const rst=()=>{card.classList.remove('mv');card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');card.style.setProperty('--sc','1')};
 card.addEventListener('pointermove',mvf);card.addEventListener('pointerleave',rst);card.addEventListener('pointerdown',e=>{mvf(e);card.style.setProperty('--sc','.972')});card.addEventListener('pointerup',()=>{card.classList.remove('mv');card.style.setProperty('--sc','1.015');setTimeout(()=>card.style.setProperty('--sc','1'),160)});card.addEventListener('pointercancel',rst);
 const pm=e=>{if(!document.body.contains(st))return removeEventListener('pointermove',pm);const x=(e.clientX/innerWidth-.5)*2,y=(e.clientY/innerHeight-.5)*2;st.style.setProperty('--px',x);st.style.setProperty('--py',y)};addEventListener('pointermove',pm);
 $('#lg').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);loginView()};
 if(lu){$('#nu').onclick=()=>{localStorage.removeItem('lastUser');loginView()};setTimeout(()=>$('input[name=pw]').focus(),100)}
 $('#lf').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);$('#lb').disabled=true;$('#lb').textContent=t('signing');
  const{error}=await sb.auth.signInWithPassword({email:f.get('email').trim(),password:f.get('pw')});
  if(error){$('#le').innerHTML=`<div class="err">${t('badlogin')}</div>`;$('#lb').disabled=false;$('#lb').textContent=t('signin');return}
  if(f.get('rem'))localStorage.setItem('lastUser',JSON.stringify({email:f.get('email').trim()}));else localStorage.removeItem('lastUser');
  boot()};
}
