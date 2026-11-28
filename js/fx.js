/* Living 3D layer: tilt, parallax, floating shapes, click bursts, ripples, page transitions */
(function(){
 const lite=()=>document.documentElement.dataset.lite==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 let mx=0,my=0,raf=0;
 const SH=[['sphere','#ffd45e','#f59e0b'],['sphere','#7dd3fc','#2563eb'],['sphere','#f9a8d4','#db2777'],['cube','#c4b5fd','#6d28d9'],['ring','#fff','#a78bfa'],['sphere','#86efac','#16a34a'],['cube','#fdba74','#ea580c'],['ring','#fff','#38bdf8']];
 function spawn(host,n){
  if(!host||host.querySelector(':scope>.fxl')||lite())return;
  const L=document.createElement('div');L.className='fxl';
  for(let i=0;i<n;i++){const s=SH[i%SH.length],d=document.createElement('i');d.className='fx3 '+s[0];const sz=22+Math.random()*44,dp=.3+Math.random()*1.1;
   d.style.cssText=`--c1:${s[1]};--c2:${s[2]};width:${sz}px;height:${sz}px;inset-inline-start:${(i*37+8)%92}%;top:${(i*53+6)%86}%;--dp:${dp};animation-delay:${-i*1.3}s;animation-duration:${6+i%4*1.7}s`;
   d.dataset.dp=dp;d.onclick=e=>{e.stopPropagation();burst(e.clientX,e.clientY,s[1],s[2]);d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')};L.appendChild(d)}
  if(getComputedStyle(host).position==='static')host.style.position='relative';host.appendChild(L);
 }
 function burst(x,y,a,b){
  if(lite())return;for(let i=0;i<14;i++){const p=document.createElement('i');p.className='fxp';const ang=Math.random()*6.28,dist=40+Math.random()*80;
   p.style.cssText=`left:${x}px;top:${y}px;background:${i%2?a:b};--dx:${Math.cos(ang)*dist}px;--dy:${Math.sin(ang)*dist}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),800)}
 }
 function scan(){
  document.querySelectorAll('.ls-art,.hero').forEach(h=>spawn(h,h.classList.contains('hero')?5:7));
  document.querySelectorAll('.ls-art svg,.hero .art,.bk3d').forEach(a=>{if(!a.dataset.fx){a.dataset.fx=1;a.classList.add('fxart');a.addEventListener('click',e=>{burst(e.clientX,e.clientY,'#fbbf24','#a78bfa');a.classList.remove('wob');void a.offsetWidth;a.classList.add('wob')})}});
 }
 function frame(){
  raf=0;const w=innerWidth/2,h=innerHeight/2,nx=(mx-w)/w,ny=(my-h)/h;
  document.querySelectorAll('.fx3').forEach(e=>{const d=+e.dataset.dp;e.style.setProperty('--tx',(nx*-26*d).toFixed(1)+'px');e.style.setProperty('--ty',(ny*-20*d).toFixed(1)+'px')});
  document.querySelectorAll('.fxart').forEach(e=>{e.style.setProperty('--rx',(ny*-7).toFixed(2)+'deg');e.style.setProperty('--ry',(nx*9).toFixed(2)+'deg');e.style.setProperty('--px',(nx*12).toFixed(1)+'px')});
 }
 document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(!raf)raf=requestAnimationFrame(frame);
  if(lite())return;const c=e.target.closest&&e.target.closest('.card,.kpi,.alr,.gcard');
  document.querySelectorAll('.tilt').forEach(x=>{if(x!==c){x.classList.remove('tilt');x.style.transform=''}});
  if(c&&!c.closest('.modal,.aip')){const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.classList.add('tilt');c.style.transform=`perspective(900px) rotateX(${(-py*6).toFixed(2)}deg) rotateY(${(px*8).toFixed(2)}deg) translateZ(0)`;c.style.setProperty('--gx',(px+.5)*100+'%');c.style.setProperty('--gy',(py+.5)*100+'%')}
 },{passive:true});
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.btn,.tab,.nav a,.mbtn');if(!b||lite())return;const r=b.getBoundingClientRect(),s=document.createElement('i');s.className='rip';const d=Math.max(r.width,r.height)*2;s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;if(getComputedStyle(b).position==='static')b.style.position='relative';b.style.overflow='hidden';b.appendChild(s);setTimeout(()=>s.remove(),600)});
 new MutationObserver(()=>{clearTimeout(scan.t);scan.t=setTimeout(scan,120)}).observe(document.body,{childList:true,subtree:true});
 window.addEventListener('hashchange',()=>{const pg=document.getElementById('pg');if(pg&&!lite()){pg.classList.remove('pgin');void pg.offsetWidth;pg.classList.add('pgin')}});
 function loginClk(){const l=document.querySelector('.login');let c=document.getElementById('lgclk');if(!l){if(c)c.remove();return}['aib','aip'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});if(!c){c=document.createElement('div');c.id='lgclk';c.className='clk';document.body.appendChild(c);if(window.clock)clock('lgclk')}}
 new MutationObserver(()=>{clearTimeout(loginClk.t);loginClk.t=setTimeout(loginClk,60)}).observe(document.body,{childList:true,subtree:true});loginClk();

 window.LOGSK=['zain','lightbox','peach','soft','clay','pearl','dusk','educare','notebook','chalk'];
 function loginSw(){const l=document.querySelector('.login');let c=document.getElementById('lgsw');if(c)c.remove();return;
  const cur=document.documentElement.dataset.skin;
  if(c&&c.dataset.cur===cur&&c.dataset.lang===LANG)return;if(c)c.remove();
  c=document.createElement('div');c.id='lgsw';c.dataset.cur=cur;c.dataset.lang=LANG;
  c.innerHTML='<span class="lgsw-t">'+(LANG==='ar'?'التصميم':'Design')+'</span>'+LOGSK.map(k=>{const s=SKINS.find(z=>z[0]===k);if(!s)return'';const nm=LANG==='ar'?s[1]:s[2];return '<button type="button" data-k="'+k+'" class="'+(k===cur?'on':'')+'"><i style="background:linear-gradient(135deg,'+s[3][1]+','+(s[3][2]||s[3][1])+')"></i>'+nm+'</button>'}).join('');
  c.onclick=e=>{const b=e.target.closest('button');if(!b)return;setSkin(b.dataset.k);loginView()};
  document.body.appendChild(c)}
 new MutationObserver(()=>{clearTimeout(loginSw.t);loginSw.t=setTimeout(loginSw,60)}).observe(document.body,{childList:true,subtree:true});loginSw();
 scan();
})();
