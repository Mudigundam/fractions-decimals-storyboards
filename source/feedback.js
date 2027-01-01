// ===== feedback count and list =====
// one item for each line comment and for each frame with a drawing or a note
function fbItems(s){const o=Object.entries(load(CK(s))).filter(([k,v])=>s.L[k]!==undefined&&typeof v==='string'&&v.trim()).map(([k,v])=>({i:+k,x:frames(s).find(x=>x.i===+k),t:v.trim(),c:1}));
 const a=inks(s);Object.keys(a).forEach(k=>{const x=has(a[k])&&frameOf(s,k);if(x)o.push({i:x.i,x,t:a[k].n.trim(),d:a[k].s.length,v:a[k]})});return o.sort((p,q)=>p.x.t-q.x.t||(p.c?-1:1))}
const many=(n,w)=>n+' '+w+(n===1?'':'s');
const fbSum=I=>{const d=I.filter(o=>o.d).length,t=I.filter(o=>o.t).length;return[d&&many(d,'frame')+' drawn on',t&&many(t,'written comment')].filter(Boolean).join(', ')};
const fbScope=()=>S0?[S0]:SBS;
function fbShow(){const n=fbScope().reduce((a,s)=>a+count(s),0),b=$(S0?'#fp':'#fa');if(!b)return;if(n)b.dataset.n=n;else delete b.dataset.n;b.dataset.tip=n?'See all '+n+' feedback':'No feedback yet';b.setAttribute('aria-label',b.dataset.tip);
 $('#fdots').innerHTML=S0?fbItems(S0).map(o=>`<button style="--x:${o.x.t/S0.T.total}" data-t="${o.x.t}" aria-label="Feedback on line ${o.i+1}"></button>`).join(''):''}
function fbOpen(){au.pause();const L=$('#fbl');let n=0;L.innerHTML='';fbScope().forEach(s=>{const I=fbItems(s);if(!I.length)return;n+=I.length;
  const g=document.createElement('section');g.innerHTML=`<h3>${esc(s.name)} <small>${fbSum(I)}</small></h3>`;L.append(g);
  I.forEach(o=>{const b=document.createElement('button');b.className='fbr';b.innerHTML=`<div class="th" aria-hidden="true"><div></div>${o.v?inkSvg(o.v.s):''}</div><span><strong>Line ${o.i+1} <small>${fmt(o.x.t)}</small></strong><span>${o.t?esc(o.t):'Drawing, no words'}</span></span>`;g.append(b);
   const e=b.querySelector('.th').firstChild;s.mk(e);e.classList.add('jump');s.draw(e,o.x.st,false);
   b.onclick=()=>{$('#fb').close();if(S0===s){jump(o.x.t+.002);scrollTo({top:0,behavior:'smooth'})}else location.hash=s.id+'/'+s.B.indexOf(o.x)}})});
 if(!n)L.innerHTML='<p class="fb0">No feedback yet. Draw on a frame, or write under a line, and it will be listed here.</p>';
 $('#fbt').textContent=n+' feedback'+(S0?' in this storyboard':' in all storyboards');$('#fbc').hidden=!n;$('#fb').showModal();fit()}
$('#fa').onclick=$('#fp').onclick=fbOpen;$('#fbx').onclick=()=>$('#fb').close();$('#fb').onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.close()};
$('#fbc').onclick=e=>copy(fbScope().map(said).filter(Boolean).join('\n\n'),e.currentTarget);
$('#fdots').onclick=e=>{const t=e.target.dataset.t;if(t){au.pause();jump(+t+.002)}};
addEventListener('storage',()=>{if(S0)fbShow();else if(!$('#home').hidden)home()});
