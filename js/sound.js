/* Designed UI sounds: synthesized, soft, no hover sounds. Mute toggle remembered. */
(function(){
 let ac=null,master=null,on=localStorage.getItem('snd2')!=='0',last={};
 const ok=k=>{const n=performance.now(),g={key:70,nav:120,tap:90,trans:300}[k]||80;if(last[k]&&n-last[k]<g)return false;last[k]=n;return true};
 function ctx(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.9;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;master.connect(lp);lp.connect(ac.destination)}catch(e){return null}}if(ac.state==='suspended')ac.resume();return ac}
 function n(f,t0,d,v,type,sl){const a=ac,t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(sl,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.03)}
 function noise(t0,d,v,f0,f1){const a=ac,len=Math.floor(a.sampleRate*d),b=a.createBuffer(1,len,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<len;i++)x[i]=(Math.random()*2-1)*(1-i/len);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;const t=a.currentTime+t0;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);const g=a.createGain();g.gain.value=v;s.connect(f);f.connect(g);g.connect(master);s.start(t)}
 const S={
  tap:()=>{n(660,0,.09,.05,'sine',520)},
  nav:()=>{n(520,0,.1,.045,'sine');n(780,.06,.14,.04,'sine')},
  key:()=>{n(1250+Math.random()*120,0,.035,.018,'sine')},
  focus:()=>{n(440,0,.16,.04,'sine',700)},
  clock:()=>{n(880,0,.7,.07,'sine');n(1318,0,.5,.035,'sine');n(1760,.01,.35,.015,'sine')},
  brand:()=>{[523,659,784,1047].forEach((f,i)=>n(f,i*.07,.38,.05,'sine'))},
  login:()=>{[523,659,784,1047].forEach((f,i)=>n(f,i*.09,.5,.055,'triangle'));n(262,0,.6,.04,'sine')},
  logout:()=>{[784,659,523,392].forEach((f,i)=>n(f,i*.09,.45,.05,'triangle'))},
  trans:()=>{noise(0,.28,.05,500,1800)},
  on:()=>{n(600,0,.1,.05,'sine');n(900,.08,.16,.05,'sine')}
 };
 function play(k){if(!on||!ok(k)||!ctx())return;try{S[k]()}catch(e){}}
 window.Snd={play};window.SFX={tick(){},pop(){},chime(){},swoosh(){},click(){}};
 document.addEventListener('pointerdown',()=>ctx(),{capture:true});
 /* login field focus + typing */
 document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('.login')&&/INPUT/.test(e.target.tagName))play('focus')},true);
 document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('.login')&&/INPUT/.test(e.target.tagName)&&e.key.length===1)play('key')},true);
 /* taps */
 document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('#snd-t'))return;
  if(t.closest('#clk,#lgclk,.clk'))return play('clock');
  if(t.closest('.zl-brand,.lgbig,.side .brand,#bn,.brand'))return play('brand');
  if(t.closest('.login'))return t.closest('button,a')?play('tap'):0;
  if(t.closest('.nav a,.nav .mbtn,.mnu .pop a'))return play('nav');
  if(t.closest('button,.btn,.pills button,tr.click,.chip,a.row,.seg button,.card a'))play('tap')},true);
 window.addEventListener('hashchange',()=>{if(!document.querySelector('.login'))play('trans')});
 /* login / logout transitions */
 let sawApp=false,sawLogin=false;
 const chk=()=>{const L=!!document.querySelector('.login'),A=!!document.querySelector('.nav');
  if(L&&!sawLogin){sawLogin=true;if(sawApp){play('logout');sawApp=false}}
  if(!L)sawLogin=false;
  if(A&&!sawApp){sawApp=true;if(sawLoginEver)play('login')}
  if(L)sawLoginEver=true};
 let sawLoginEver=false;
 new MutationObserver(()=>{clearTimeout(chk.t);chk.t=setTimeout(chk,60)}).observe(document.body,{childList:true,subtree:true});
 /* mute toggle (login corner + app top bar), remembered */
 const ICO=m=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>'+(m?'<path d="m16 9 5 6m0-6-5 6"/>':'<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>')+'</svg>';
 function mount(){let b=document.getElementById('snd-t');if(!b){b=document.createElement('button');b.id='snd-t';b.type='button';b.setAttribute('aria-label','Sound');b.onclick=()=>{ctx();on=!on;localStorage.setItem('snd2',on?'1':'0');draw();if(on)S.on()};document.body.appendChild(b);draw()}}
 function draw(){const b=document.getElementById('snd-t');if(b){b.innerHTML=ICO(!on);b.classList.toggle('off',!on)}}
 mount();new MutationObserver(()=>{if(!document.getElementById('snd-t'))mount()}).observe(document.body,{childList:true});
})();
