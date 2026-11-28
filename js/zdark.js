/* Zain Dark: pointer tilt + glow on cards */
(function(){let cur=null;
 document.addEventListener('pointermove',e=>{if(document.documentElement.dataset.skin!=='zdark')return;const c=e.target.closest&&e.target.closest('.card');
  if(cur&&cur!==c){cur.classList.remove('mv');cur.style.setProperty('--rx','0deg');cur.style.setProperty('--ry','0deg');cur=null}
  if(!c||c.closest('.modal'))return;cur=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.classList.add('mv');c.style.setProperty('--rx',(-y*5).toFixed(2)+'deg');c.style.setProperty('--ry',(x*6).toFixed(2)+'deg')});
 document.addEventListener('pointerleave',()=>{if(cur){cur.classList.remove('mv');cur.style.setProperty('--rx','0deg');cur.style.setProperty('--ry','0deg');cur=null}},true);
})();

/* filter pills: turn status selects into animated pill tabs (select stays as the source of truth) */
(function(){
 function pillify(){
  document.querySelectorAll('select#ss,select#fs').forEach(sel=>{
   if(sel.dataset.pl)return;sel.dataset.pl=1;
   const wrap=document.createElement('div');wrap.className='pills';
   const draw=()=>{wrap.innerHTML='';[...sel.options].forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o.value?o.textContent:(o.textContent.split(':').pop().trim());if(sel.value===o.value)b.className='on';b.onclick=()=>{sel.value=o.value;sel.dispatchEvent(new Event('change'));[...wrap.children].forEach(x=>x.classList.remove('on'));b.classList.add('on');};wrap.appendChild(b)})};
   draw();sel.style.display='none';sel.after(wrap);
  });
 }
 new MutationObserver(()=>{clearTimeout(pillify.t);pillify.t=setTimeout(pillify,30)}).observe(document.body,{childList:true,subtree:true});
})();

/* LED strip frame around the login panel: bulbs chase along the border */
(function(){
 const NS='http://www.w3.org/2000/svg';
 function build(card){
  if(!window.CFG||!CFG.ledFrame||card.querySelector(':scope>.led'))return;
  const s=document.createElementNS(NS,'svg');s.setAttribute('class','led');
  const mk=(cls,off)=>{const r=document.createElementNS(NS,'rect');r.setAttribute('class',cls);r.setAttribute('pathLength','102');r.style.strokeDashoffset=off;s.appendChild(r);return r};
  mk('ledb',0);mk('ledl l1',0);mk('ledl l2',-1);mk('ledl l3',-2);
  card.appendChild(s);
  const fit=()=>{const w=card.offsetWidth+22,h=card.offsetHeight+22;s.setAttribute('width',w);s.setAttribute('height',h);s.querySelectorAll('rect').forEach(r=>{r.setAttribute('x',3);r.setAttribute('y',3);r.setAttribute('width',w-6);r.setAttribute('height',h-6);r.setAttribute('rx',32)})};
  fit();new ResizeObserver(fit).observe(card);
 }
 new MutationObserver(()=>{const c=document.querySelector('.login.zl .zl-card');if(c)build(c)}).observe(document.body,{childList:true,subtree:true});
})();
