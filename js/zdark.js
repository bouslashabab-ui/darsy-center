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
   const draw=()=>{wrap.innerHTML='';[...sel.options].forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o.value?o.textContent:(o.textContent.split(':').pop().trim());if(sel.value===o.value)b.className='on';b.onclick=()=>{sel.value=o.value;sel.dispatchEvent(new Event('change'));[...wrap.children].forEach(x=>x.classList.remove('on'));b.classList.add('on');if(window.sfx)try{sfx('tick')}catch(e){}};wrap.appendChild(b)})};
   draw();sel.style.display='none';sel.after(wrap);
  });
 }
 new MutationObserver(()=>{clearTimeout(pillify.t);pillify.t=setTimeout(pillify,30)}).observe(document.body,{childList:true,subtree:true});
})();
