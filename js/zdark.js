/* Zain Dark: pointer tilt + glow on cards */
(function(){let cur=null;
 document.addEventListener('pointermove',e=>{if(document.documentElement.dataset.skin!=='zdark')return;const c=e.target.closest&&e.target.closest('.card');
  if(cur&&cur!==c){cur.classList.remove('mv');cur.style.setProperty('--rx','0deg');cur.style.setProperty('--ry','0deg');cur=null}
  if(!c||c.closest('.modal'))return;cur=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.classList.add('mv');c.style.setProperty('--rx',(-y*5).toFixed(2)+'deg');c.style.setProperty('--ry',(x*6).toFixed(2)+'deg')});
 document.addEventListener('pointerleave',()=>{if(cur){cur.classList.remove('mv');cur.style.setProperty('--rx','0deg');cur.style.setProperty('--ry','0deg');cur=null}},true);
})();
