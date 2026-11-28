/* Lightbox-style login: glossy pastel 3D shapes (SVG), float + mouse parallax */
function lbArt(){
 const petals=[...Array(9)].map((_,i)=>`<ellipse cx="0" cy="-46" rx="34" ry="52" transform="rotate(${i*40})" fill="url(#lbLil)" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>`).join('');
 const hl=[...Array(9)].map((_,i)=>`<ellipse cx="-8" cy="-66" rx="7" ry="20" transform="rotate(${i*40})" fill="#fff" opacity=".55"/>`).join('');
 return `<svg class="lb-svg" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
 <radialGradient id="lbYel" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6b0"/><stop offset=".45" stop-color="#ffd21f"/><stop offset="1" stop-color="#e29a00"/></radialGradient>
 <radialGradient id="lbBlu" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f0fbff"/><stop offset=".45" stop-color="#8fd3ee"/><stop offset="1" stop-color="#3f9fc8"/></radialGradient>
 <linearGradient id="lbTeal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6fff6"/><stop offset=".5" stop-color="#8fe0c4"/><stop offset="1" stop-color="#43ad90"/></linearGradient>
 <radialGradient id="lbLil" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#f6f2ff"/><stop offset=".5" stop-color="#bba9f0"/><stop offset="1" stop-color="#8672cf"/></radialGradient>
 <linearGradient id="lbAmb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset=".5" stop-color="#ffc85e"/><stop offset="1" stop-color="#ee9a1c"/></linearGradient>
 <radialGradient id="lbGl" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#eaf6f8" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".4"/></radialGradient>
 <linearGradient id="lbBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3e3"/><stop offset=".7" stop-color="#e3eeee"/><stop offset="1" stop-color="#f6f4ee"/></linearGradient>
 <radialGradient id="lbSh"><stop offset="0" stop-color="#6d8a8a" stop-opacity=".35"/><stop offset="1" stop-color="#6d8a8a" stop-opacity="0"/></radialGradient>
 <filter id="lbBlur"><feGaussianBlur stdDeviation="2"/></filter></defs>
 <rect x="-1500" y="-1500" width="3400" height="3560" fill="url(#lbBg)"/>
 <ellipse cx="200" cy="520" rx="190" ry="40" fill="url(#lbSh)"/>
 <g class="lb-p" style="--d:6"><g class="lb-f" style="--t:7s;--o:-1s"><g transform="translate(-40 -120) scale(.8)">
  <rect x="50" y="408" width="190" height="64" rx="32" fill="url(#lbTeal)" transform="rotate(48 145 440)"/>
  <rect x="62" y="418" width="26" height="140" rx="13" fill="#fff" opacity=".45" transform="rotate(48 145 440) translate(10 -40) scale(.5 .4)"/></g></g></g>
 <g class="lb-p" style="--d:10"><g class="lb-f" style="--t:8s;--o:-3s"><g transform="translate(70 -90) scale(.7)">
  <path d="M250 470c-4-60 40-90 100-70 40 14 60 50 40 90-18 34-60 38-86 16-14-12-14-28 4-34 20-6 32 6 42 22" fill="none" stroke="url(#lbAmb)" stroke-width="50" stroke-linecap="round"/>
  <path d="M262 436c24-22 70-22 96 8" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="8" stroke-linecap="round"/></g></g></g>
 <g class="lb-p" style="--d:4"><g class="lb-f" style="--t:9s;--o:-2s">
  <g transform="translate(78 285)"><circle r="62" fill="url(#lbGl)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><path d="M-40-30a52 52 0 0 1 36-24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/></g>
  <g transform="translate(70 160)"><circle r="74" fill="url(#lbGl)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><path d="M-50-38a62 62 0 0 1 44-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/><circle cx="26" cy="30" r="3" fill="#fff" opacity=".8"/></g></g></g>
 <g class="lb-p" style="--d:14"><g class="lb-f" style="--t:6s;--o:-4s">
  <circle cx="232" cy="82" r="62" fill="url(#lbYel)"/><ellipse cx="212" cy="58" rx="22" ry="12" fill="#fff" opacity=".7" transform="rotate(-30 212 58)"/></g></g>
 <g class="lb-p" style="--d:12"><g class="lb-f" style="--t:7.5s;--o:-5s">
  <circle cx="340" cy="112" r="38" fill="url(#lbBlu)"/><ellipse cx="327" cy="97" rx="13" ry="7" fill="#fff" opacity=".75" transform="rotate(-30 327 97)"/></g></g>
 <g class="lb-p" style="--d:9"><g class="lb-f" style="--t:8.5s;--o:-1.5s">
  <g transform="translate(350 240) rotate(-30)"><rect x="-90" y="-34" width="180" height="68" rx="34" fill="url(#lbAmb)"/>
  ${[-60,-30,0,30,60].map(x=>`<path d="M${x-12} -34 L${x+14} 34 L${x+30} 34 L${x+4} -34Z" fill="#fff" opacity=".85"/>`).join('')}
  <rect x="-70" y="-26" width="120" height="12" rx="6" fill="#fff" opacity=".45"/></g></g></g>
 <g class="lb-p" style="--d:8"><g class="lb-f" style="--t:10s;--o:-2.5s">
  <g transform="translate(200 232) scale(.8)"><circle r="108" fill="#8672cf" opacity=".18" filter="url(#lbBlur)" cy="26"/>${petals}<circle r="64" fill="url(#lbLil)"/>${hl}
  <ellipse cx="38" cy="14" rx="9" ry="12" fill="#2b2540"/><ellipse cx="35" cy="9" rx="3" ry="4" fill="#fff" opacity=".7"/></g></g></g>
 <g class="lb-p" style="--d:16"><g class="lb-f" style="--t:5.5s;--o:-3.5s">
  <g transform="translate(330 330) rotate(8) scale(.8)"><path d="M-34-6l30-28 40 10 6 38-30 30-40-12z" fill="#fff" fill-opacity=".35" stroke="#e9c27a" stroke-width="2.5"/><path d="M-34-6l40 14 30-32M6 8l-6 40" fill="none" stroke="#e9c27a" stroke-width="2" opacity=".8"/></g></g></g>
 <g class="lb-p" style="--d:20"><g class="lb-f" style="--t:4.5s;--o:-1s"><circle cx="372" cy="360" r="26" fill="url(#lbGl)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><circle cx="28" cy="460" r="12" fill="url(#lbGl)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/></g></g>

 <g class="lb-p" style="--d:5"><g class="lb-f" style="--t:11s;--o:-2s"><g transform="translate(0 -14)">${lbKids()}</g></g>
 ${[[60,60],[330,190],[40,380],[360,420],[150,30]].map((q,i)=>`<path class="lb-tw" style="animation-delay:${i*.7}s" d="M${q[0]} ${q[1]-9}l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6z" fill="#fff"/>`).join('')}
 </svg>`}
function lbKids(){
 const kid=(x,sk,hr,sh,hand,f)=>`<g transform="translate(${x} 430)"><path d="M-34 70v-26a34 34 0 0 1 68 0v26z" fill="${sh}"/><path d="M-26 40a28 28 0 0 1 20-12" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${hand?`<rect x="22" y="-52" width="12" height="52" rx="6" fill="${sk}" transform="rotate(14 28 0)"/>`:''}
  ${f?`<path d="M-26-6c-6-26 8-36 26-36s32 10 26 36z" fill="${hr}"/><circle cx="-26" cy="-34" r="11" fill="${hr}"/><circle cx="26" cy="-34" r="11" fill="${hr}"/>`:`<path d="M-24-4c-4-30 8-34 24-34s30 6 24 34z" fill="${hr}"/>`}
  <circle cy="-6" r="23" fill="${sk}"/><path d="M-24-12c4-22 40-24 48 0c-10-8-34-10-48 0z" fill="${hr}"/>
  <ellipse cx="-8" cy="-4" rx="2.6" ry="3.4" fill="#2b2540"/><ellipse cx="8" cy="-4" rx="2.6" ry="3.4" fill="#2b2540"/><path d="M-6 8q6 6 12 0" stroke="#b5533c" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-15" cy="4" r="4" fill="#ff9a9a" opacity=".5"/><circle cx="15" cy="4" r="4" fill="#ff9a9a" opacity=".5"/>
  <ellipse cx="-10" cy="-20" rx="9" ry="4" fill="#fff" opacity=".35"/></g>`;
 return `<ellipse cx="200" cy="520" rx="150" ry="16" fill="#6d8a8a" opacity=".25"/>
 ${kid(110,'#f5c9a0','#6a3b22','#ffd24a',0,0)}${kid(290,'#e3a97c','#2b2540','#7cc6ef',1,0)}${kid(200,'#fbd7b5','#d9783a','#ff9fb8',0,1)}
 <rect x="62" y="478" width="276" height="40" rx="20" fill="url(#lbAmb)"/><rect x="74" y="484" width="252" height="9" rx="4.5" fill="#fff" opacity=".55"/>
 <rect x="104" y="458" width="46" height="22" rx="5" fill="#8b78d0"/><rect x="104" y="458" width="46" height="6" rx="3" fill="#fff" opacity=".4"/><rect x="250" y="462" width="40" height="18" rx="5" fill="#43ad90"/><rect x="250" y="462" width="40" height="5" rx="2.5" fill="#fff" opacity=".4"/>
 <g transform="translate(335 372)"><path d="M0-30h64a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H30l-16 16v-16H0a14 14 0 0 1-14-14v-28a14 14 0 0 1 14-14z" transform="translate(-30 0)" fill="#fff" opacity=".92"/><text x="9" y="2" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="800" font-size="22" fill="#8672cf">+A</text></g>`}

function loginLB(lu,last){
 const ar=LANG==='ar';
 root.innerHTML=`<div class="login lb"><div class="lb-card"><div class="lb-form"><form id="lf"><div class="lb-top"><span class="lb-brand"><span class="logo">${ic('book')}</span>${t('app')}</span><button type="button" class="btn sm" id="lg">${ic('globe','sm')} ${ar?'English':'العربية'}</button></div>
 ${lu?`<div class="lg-remember" id="rm">${avatar(lu.email)}<div style="flex:1"><b>${t('welcome_back')}</b><small>${esc(lu.email.replace('@zaincenter.app',''))}</small></div><button type="button" class="btn sm" id="nu">${t('not_you')}</button></div>`:`<h2>${t('login_t')}</h2><p class="lb-sub">${t('login_s')}</p>`}<div id="le"></div>
 <div class="field" ${lu?'style="display:none"':''}><label>${t('email')}</label><input class="inp" type="text" name="email" required autocomplete="username" dir="ltr" value="${lu?esc(lu.email.replace('@zaincenter.app','')):''}"></div><div class="field"><label>${t('password')}</label><input class="inp" type="password" name="pw" required autocomplete="current-password" dir="ltr"></div>
 <label class="chk"><input type="checkbox" name="rem" ${lu||!last?'checked':''}> ${t('remember')}</label><button class="btn pri wide" id="lb">${t('signin')}</button><div class="lb-intro"><b>${ar?'ما هو دارسي؟':'What is Darsy?'}</b><p>${ar?'نظام ويب متكامل لإدارة سنتر الدروس: تسجيل الطلاب والحضور بضغطة، متابعة المصروفات والمتأخرات، جداول المجموعات والمدرسين، والاختبارات والتقارير في مكان واحد.':'An all-in-one web app for tutoring centers: students and one-tap attendance, fees and overdue tracking, group and teacher timetables, exams and reports in one place.'}</p></div></form></div>
 <div class="lb-art">${lbArt()}</div></div></div>`;
 const art=$('.lb-art');const mv=e=>{const r=art.getBoundingClientRect();const x=((e.clientX-r.left)/r.width-.5)*2,y=((e.clientY-r.top)/r.height-.5)*2;art.style.setProperty('--px',Math.max(-1.4,Math.min(1.4,x)));art.style.setProperty('--py',Math.max(-1.4,Math.min(1.4,y)))};
 document.addEventListener('mousemove',mv);new MutationObserver((m,o)=>{if(!document.body.contains(art)){document.removeEventListener('mousemove',mv);o.disconnect()}}).observe(root,{childList:true});
 const fit=()=>{const sv=$('.lb-svg');if(sv)sv.setAttribute('preserveAspectRatio',matchMedia('(max-width:760px)').matches?'xMidYMax slice':'xMidYMid slice')};fit();addEventListener('resize',fit);
 $('#lg').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('lang',LANG);loginView()};
 if(lu){$('#nu').onclick=()=>{localStorage.removeItem('lastUser');loginView()};setTimeout(()=>$('input[name=pw]').focus(),100)}
 $('#lf').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);$('#lb').disabled=true;$('#lb').textContent=t('signing');
  const{error}=await sb.auth.signInWithPassword({email:f.get('email').trim(),password:f.get('pw')});
  if(error){$('#le').innerHTML=`<div class="err">${t('badlogin')}</div>`;$('#lb').disabled=false;$('#lb').textContent=t('signin');return}
  if(f.get('rem'))localStorage.setItem('lastUser',JSON.stringify({email:f.get('email').trim()}));else localStorage.removeItem('lastUser');
  boot()};
}
