/* Login stage: living background, big 3D clock, animated headline + phrases, sounds */
(function(){
 const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.lite==='1';
 /* ---- sound ---- */
 let ac=null,muted=localStorage.getItem('sfx')==='0';
 function ctx(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac}
 function tone(f,d,type,vol,sl){if(muted)return;const a=ac;if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(sl,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.06,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
 const SFX={tick:()=>tone(900,.06,'sine',.035),pop:()=>{tone(520,.14,'triangle',.07,880)},chime:()=>{tone(660,.25,'sine',.06);setTimeout(()=>tone(990,.3,'sine',.05),90)},swoosh:()=>tone(300,.22,'sawtooth',.025,900),click:()=>tone(440,.07,'square',.03)};
 window.SFX=SFX;
 document.addEventListener('pointerdown',()=>ctx(),{once:true});
 document.addEventListener('pointerover',e=>{if(!ac||!document.querySelector('.login'))return;const t=e.target.closest&&e.target.closest('.fx3,#lgsw button,.btn,.lgbig');if(t&&t!==document._lt){document._lt=t;SFX.tick()}else if(!t)document._lt=null});
 document.addEventListener('click',e=>{if(!ac||!document.querySelector('.login'))return;if(e.target.closest('.fx3'))SFX.pop();else if(e.target.closest('#lgsw button'))SFX.chime();else if(e.target.closest('.btn'))SFX.click();else if(e.target.closest('.lgbig'))SFX.chime()},true);
 /* ---- phrases ---- */
 const PH_AR=['كل يوم جديد فرصة تعلّم أكبر','سنترك ينجح بالتنظيم والمتابعة','طلابك يستاهلوا أحسن نسخة منك','الحضور المنتظم أول طريق التفوق','خطوة النهارده تفرق في نتيجة بكرة','المتابعة الذكية توفر وقتك وفلوسك','نظّم يومك وسيب الباقي على دارسي','التعليم الحلو بيبدأ من إدارة شاطرة'];
 const PH_EN=['Every new day is a chance to teach more','A well-run center is a successful center','Your students deserve your best','Steady attendance is the first step to success','Today\'s small step shapes tomorrow\'s results','Smart tracking saves time and money','Plan your day, leave the rest to Darsy','Great teaching starts with great management'];
 let phI=0;
 function setupHead(){
  const l=document.querySelector('.login');if(!l||l.dataset.hd)return;const h=l.querySelector('h2'),p=l.querySelector('p.mut');if(!h)return;l.dataset.hd=1;
  const words=h.textContent.trim().split(/\s+/);h.innerHTML=words.map((w,i)=>`<span class="hw" style="animation-delay:${i*.18}s">${w}</span>`).join(' ');h.classList.add('hwave');
  h.addEventListener('mouseenter',()=>{h.classList.remove('hrep');void h.offsetWidth;h.classList.add('hrep');if(window.SFX&&ac)SFX.swoosh()});
  if(p){const L=LANG==='ar'?PH_AR:PH_EN;p.classList.add('phr');p.innerHTML=`<span class="phi">${L[phI%L.length]}</span>`;
   const iv=setInterval(()=>{if(!document.body.contains(p)){clearInterval(iv);return}const s=p.querySelector('.phi');s.classList.add('out');setTimeout(()=>{phI++;p.innerHTML=`<span class="phi in">${L[phI%L.length]}</span>`},380)},3800)}
 }
 /* ---- stage ---- */
 const SH=[['sphere','#ffd45e','#f59e0b'],['sphere','#7dd3fc','#2563eb'],['sphere','#f9a8d4','#db2777'],['cube','#c4b5fd','#6d28d9'],['ring','#fff','#a78bfa'],['sphere','#86efac','#16a34a'],['cube','#fdba74','#ea580c'],['ring','#fff','#38bdf8'],['pyr','#fde68a','#f59e0b']];
 const POS=[[3,8],[9,22],[4,40],[11,58],[3,76],[10,90],[24,4],[38,3],[62,4],[78,3],[90,9],[96,26],[89,44],[95,62],[88,80],[96,92],[30,94],[50,95],[70,93],[18,70],[80,66],[20,12],[84,24]];
 function burst(x,y,a,b){if(reduce())return;for(let i=0;i<18;i++){const p=document.createElement('i');p.className='fxp';const ang=Math.random()*6.28,d=50+Math.random()*100;p.style.cssText=`left:${x}px;top:${y}px;background:${i%2?a:b};--dx:${Math.cos(ang)*d}px;--dy:${Math.sin(ang)*d}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),800)}}
 function setupStage(){
  const l=document.querySelector('.login');if(!l||l.querySelector(':scope>.lgst')||reduce())return;
  if(getComputedStyle(l).position==='static')l.style.position='relative';
  const st=document.createElement('div');st.className='lgst';
  POS.forEach((p,i)=>{const s=SH[i%SH.length],d=document.createElement('i'),sz=(innerWidth<700?20:34)+((i*29)%46),dp=.4+((i*17)%10)/8;
   d.className='fx3 '+s[0];d.style.cssText=`--c1:${s[1]};--c2:${s[2]};width:${sz}px;height:${sz}px;inset-inline-start:${p[0]}%;top:${p[1]}%;animation-delay:${-i*.9}s;animation-duration:${5+i%5*1.4}s`;d.dataset.dp=dp;
   d.addEventListener('click',e=>{e.stopPropagation();burst(e.clientX,e.clientY,s[1],s[2]);d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')});st.appendChild(d)});
  for(let i=0;i<22;i++){const d=document.createElement('b');d.className='lgp';d.style.cssText=`left:${(i*47)%100}%;animation-delay:${-i*1.1}s;animation-duration:${9+i%6*2}s;width:${3+i%4*2}px;height:${3+i%4*2}px`;st.appendChild(d)}
  l.insertBefore(st,l.firstChild);
 }
 /* ---- big clock ---- */
 function setupClock(){
  const l=document.querySelector('.login');let c=document.getElementById('lgbig');
  if(!l){if(c)c.remove();return}if(c)return;
  c=document.createElement('div');c.id='lgbig';c.className='lgbig';
  const tk=[...Array(12)].map((_,i)=>`<line x1="50" y1="9" x2="50" y2="${i%3?13:17}" stroke="var(--acc)" stroke-width="${i%3?2:3.4}" stroke-linecap="round" transform="rotate(${i*30} 50 50)"/>`).join('');
  c.innerHTML=`<div class="lb-orb"><i class="fx3 sphere" style="--c1:#ffd45e;--c2:#f59e0b"></i><i class="fx3 cube" style="--c1:#c4b5fd;--c2:#6d28d9"></i><i class="fx3 sphere" style="--c1:#f9a8d4;--c2:#db2777"></i></div>
  <div class="lb-face"><svg viewBox="0 0 100 100"><defs><radialGradient id="lbg" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="var(--accsoft)"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#lbg)" stroke="var(--acc)" stroke-width="4"/>${tk}<line class="lh" x1="50" y1="50" x2="50" y2="28" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><line class="lm" x1="50" y1="50" x2="50" y2="17" stroke="var(--ink)" stroke-width="3.4" stroke-linecap="round"/><line class="ls2" x1="50" y1="58" x2="50" y2="14" stroke="var(--acc2)" stroke-width="1.8" stroke-linecap="round"/><circle cx="50" cy="50" r="4.5" fill="var(--acc)"/></svg></div>
  <div class="lb-txt"><b class="lb-t"></b><small class="lb-d"></small></div>`;
  document.body.appendChild(c);
  const tick=()=>{if(!document.body.contains(c)){clearInterval(iv);return}const d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;
   c.querySelector('.lh').style.transform=`rotate(${h*30}deg)`;c.querySelector('.lm').style.transform=`rotate(${m*6}deg)`;c.querySelector('.ls2').style.transform=`rotate(${s*6}deg)`;
   const loc=LANG==='ar'?'ar-EG-u-nu-latn':'en-GB';c.querySelector('.lb-t').textContent=d.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
   c.querySelector('.lb-d').textContent=d.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
  c.querySelectorAll('svg *').forEach(e=>{if(e.classList.contains('lh')||e.classList.contains('lm')||e.classList.contains('ls2'))e.style.transformOrigin='50px 50px'});
  tick();const iv=setInterval(tick,100);
  c.querySelector('.lb-face').onclick=()=>{c.classList.remove('spin');void c.offsetWidth;c.classList.add('spin')};
 }
 function all(){setupClock();setupStage();setupHead()}
 new MutationObserver(()=>{clearTimeout(all.t);all.t=setTimeout(all,70)}).observe(document.body,{childList:true,subtree:true});all();
 /* ---- mute toggle in switcher ---- */
 const ICO=m=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>'+(m?'<path d="m16 9 5 6m0-6-5 6"/>':'<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>')+'</svg>';
new MutationObserver(()=>{const on=!!document.querySelector('.login');let b=document.getElementById('lgmute');if(!on){if(b)b.remove();return}if(b)return;b=document.createElement('button');b.id='lgmute';b.type='button';b.title='Sound';b.innerHTML=ICO(muted);b.onclick=e=>{e.stopPropagation();ctx();muted=!muted;localStorage.setItem('sfx',muted?'0':'1');b.innerHTML=ICO(muted);if(!muted)SFX.chime()};document.body.appendChild(b)}).observe(document.body,{childList:true,subtree:true});
})();
