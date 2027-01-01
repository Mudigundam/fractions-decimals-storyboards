// ===== page =====
// ===== icons: the name shows as a tip on hover and is read out by screen readers =====
const IC={note:'<path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 17h-7l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 5zM8 9.5h8M8 12.8h5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',play:'<path d="M8 4.5v15l12-7.5z" fill="currentColor"/>',pause:'<path d="M8.5 6v12M15.5 6v12" stroke-width="4"/>',prev:'<path d="M18 5v14L8.5 12z" fill="currentColor"/><path d="M5.5 5v14"/>',next:'<path d="M6 5v14l9.5-7z" fill="currentColor"/><path d="M18.5 5v14"/>',
left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',back:'<path d="M20 12H4M11 5l-7 7 7 7"/>',pen:'<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3.5 3.5L8.5 19zM14.5 6l3.5 3.5"/>',line:'<path d="M5 19L19 5"/>',arrow:'<path d="M5 19L19 5M10 5h9v9"/>',circle:'<circle cx="12" cy="12" r="8"/>',square:'<rect x="4.5" y="4.5" width="15" height="15" rx="1"/>',
undo:'<path d="M8 5L4 9l4 4M4 9h10a5.5 5.5 0 0 1 0 11h-4"/>',bin:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',ok:'<path d="M4.5 12.5l5 5L19.5 7"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>',
voice:'<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM16 9.5l5 5M21 9.5l-5 5"/>',safe:'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4M8.5 15h7"/>',none:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V13M12 16.4v.1"/>'};
const svgI=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const setI=(b,n,tip)=>{b.classList.add('ib');b.innerHTML=svgI(n);if(tip){b.dataset.tip=tip;b.setAttribute('aria-label',tip)}};
document.querySelectorAll('[data-ic]').forEach(b=>setI(b,b.dataset.ic,b.dataset.tip));
SBS.forEach(s=>{s.T=TIMES[s.id];s.B.forEach(x=>{const[t,d]=s.T.rows[x.i];x.t=x.i===0&&x.p===0?0:Math.max(0,t+d*x.p/s.L[x.i].length-(x.st.lead||0))});s.mk=nmk;s.draw=ndraw});
SBS.sort((a,b)=>a.row-b.row);
const $=q=>document.querySelector(q),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const fit=()=>document.querySelectorAll('.stage').forEach(e=>{const w=e.parentElement.clientWidth;if(w)e.style.setProperty('--k',w/1920)});
const au=$('#au'),seek=$('#seek');let S0=null,cur=-1,main=null;
const shotN={uw:'Ultra wide',c:'Mid, centre',mid:'Mid',l:'Mid, presenter left'},sn=x=>{const s=x.st.shot;return s==='mid'?(x.st.px?'l':'c'):s};
const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return{}}};
const CK=s=>s.id==='r69'?'sb-G07P1C03ST1J5-v2':'sb-'+s.code+'-v1';
const count=s=>fbItems(s).length;
function noteH(s,i){let rows=[];if(Array.isArray(s.N[i]))rows=s.N[i];else{const bs=s.B.filter(x=>x.i===i),pv=s.B[s.B.indexOf(bs[0])-1],sh=[];if(!pv)sh.push(sn(bs[0]));let p=pv?sn(pv):sn(bs[0]),cam=0;bs.forEach(x=>{const n=sn(x);if(n!==p){if(p!=='uw'&&n!=='uw')cam=1;sh.push(n);p=n}});
  if(sh.length)rows.push(['Shot',sh.map(x=>shotN[x]).join(', then ').replace(/then M/g,'then m')]);if(cam)rows.push(['Camera','Pans: background and presenter move together']);
  s.N[i].split('|').forEach(r=>{const k=r.indexOf(': ');rows.push([r.slice(0,k),esc(r.slice(k+2))])})}
 return '<dl>'+rows.map(([a,c])=>`<dt>${a}</dt><dd>${c}</dd>`).join('')+'</dl>'}
function cap(x){const s=S0.L[x.i],B=S0.B;if(x.st.lead)x=B[B.indexOf(x)+1];let n=B[B.indexOf(x)+1];if(n&&n.st.lead)n=B[B.indexOf(n)+1];const a=x.p,z=n&&n.i===x.i?n.p:s.length;return esc(s.slice(0,a))+'<mark>'+esc(s.slice(a,z).trimEnd())+'</mark> '+esc(s.slice(z))}
function go(t,live){const B=S0.B;let k=0;B.forEach((x,i)=>{if(t>=x.t-.001)k=i});if(k!==cur){const j=!live||Math.abs(k-cur)>1;main.classList.toggle('jump',j);S0.draw(main,B[k].st,!j);$('#wi').innerHTML=inkSvg(inkFor(S0,B[k]).flatMap(v=>v.s));const li=cur<0?-1:B[cur].i;cur=k;const x=B[k];$('#cap').innerHTML=cap(x);if(li!==x.i){$('#ln').textContent='Line '+(x.i+1)+' of '+S0.L.length;$('#now').innerHTML=noteH(S0,x.i);document.querySelectorAll('.card').forEach(c=>c.classList.toggle('cur',+c.dataset.i===x.i))}}
 seek.value=t;$('#tm').textContent=fmt(t)+' / '+fmt(S0.T.total)}
const jump=t=>{au.currentTime=t;go(t,false)};
const tick=()=>{if(S0&&!au.paused){go(au.currentTime,true);requestAnimationFrame(tick)}};
au.onplay=()=>{setI($('#pl'),'pause','Pause');tick()};au.onpause=()=>setI($('#pl'),'play','Play');
const play=()=>{if(au.paused){if(au.currentTime>=S0.T.total-.2)au.currentTime=0;au.play()}else au.pause()};
$('#pl').onclick=play;$('#wrap').onclick=play;seek.oninput=()=>jump(+seek.value);
const step=d=>{au.pause();const k=Math.min(S0.B.length-1,Math.max(0,cur+d));jump(S0.B[k].t+.002)};
$('#pv').onclick=()=>step(-1);$('#nx').onclick=()=>step(1);
$('#mu').onclick=e=>{au.muted=!au.muted;setI(e.currentTarget,au.muted?'mute':'voice',au.muted?'Voice is off':'Voice is on')};
$('#sp').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;au.defaultPlaybackRate=au.playbackRate=v;$('#sp').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v))};
$('#dw').onclick=()=>{let x=S0.B[cur];if(x.st.lead)x=S0.B[cur+1];inkOpen(S0,x)};
$('#gd').onclick=e=>{document.body.classList.toggle('g');e.currentTarget.setAttribute('aria-pressed',document.body.classList.contains('g'))};
document.addEventListener('keydown',e=>{if(!S0||/TEXTAREA|INPUT|BUTTON|A/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();play()}if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
function shots(s,i){const bs=s.B.filter(x=>x.i===i&&!x.st.lead),o=[];bs.forEach((x,j)=>{if(j===bs.length-1||sn(bs[j+1])!==sn(x)||inkFor(s,x).length)o.push(x)});return o}
function thumbs(c,s,i){const sh=shots(s,i),d=c.querySelector('.ths');d.innerHTML=sh.map(x=>{const v=inkFor(s,x),n=v.map(o=>o.n.trim()).filter(Boolean).join(' ');return `<div class="tw"><button class="th"><div></div>${inkSvg(v.flatMap(o=>o.s))}</button><button class="dr ib" data-tip="Draw on this frame">${svgI('pen')}</button>${n?`<p class="dn">${esc(n)}</p>`:''}</div>`}).join('');
 d.querySelectorAll('.tw').forEach((w,j)=>{const h=w.firstChild,e=h.firstChild;h.setAttribute('aria-label','Show line '+(i+1)+' in the player');s.mk(e);e.classList.add('jump');s.draw(e,sh[j].st,false);h.onclick=()=>{jump(sh[j].t+.002);scrollTo({top:0,behavior:'smooth'})};const b=w.querySelector('.dr');b.setAttribute('aria-label','Draw on this frame of line '+(i+1));b.onclick=()=>inkOpen(s,sh[j])})}
function open(s,at=0){au.pause();S0=s;cur=-1;$('#home').hidden=true;$('#board').hidden=false;document.title=s.name+' storyboard';
 $('#h1').textContent=s.name;$('#sub').textContent=`${s.code}, row ${s.row}, storyboard ${s.id==='r69'?'version 4':s.id==='r42'||s.id==='r65'||s.id==='r44'?'version 3':'version 4'}, pastel template`;
 $('#info').innerHTML=(s.info||[]).map(t=>`<li>${esc(t).replace(/\{e(\d+)\}/g,(_,n)=>{const r=s.T.rows[n-1];return fmt(r[0]+r[1])})}</li>`).join('');
 $('#wrap').innerHTML='<div></div><div id="wi"></div>';main=$('#wrap').firstChild;s.mk(main);
 if(!s.url){const b=atob(AUD[s.id]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);s.url=URL.createObjectURL(new Blob([u],{type:'audio/mp4'}))}
 au.src=s.url;setI($('#pl'),'play','Play');seek.max=s.T.total;
 const C=load(CK(s)),list=$('#list');list.innerHTML='';
 s.L.forEach((tx,i)=>{const c=document.createElement('article');c.className='card';c.dataset.i=i;
  c.innerHTML=`<div class="ths"></div><div class="bd"><h3>Line ${i+1} <small>${fmt(s.T.rows[i][0])}</small></h3><p class="vo">${esc(tx)}</p>${noteH(s,i)}<textarea aria-label="Your comment on line ${i+1}" placeholder="Your comment on line ${i+1}">${esc(C[i]||'')}</textarea></div>`;
  list.appendChild(c);thumbs(c,s,i);
  c.querySelector('textarea').oninput=e=>{C[i]=e.target.value;try{localStorage.setItem(CK(s),JSON.stringify(C))}catch{}fbShow()}});
 fit();jump(s.B[at].t+.002);scrollTo(0,0);fbShow()}
const thumb=s=>s.B.find(x=>x.st.shot!=='uw'&&!x.st.lead&&x.i>=Math.floor(s.L.length*.55)&&(x.st.els?x.st.els.length>2:Object.keys(x.st.box).length>1))||s.B[1];
function home(){au.pause();S0=null;$('#board').hidden=true;$('#home').hidden=false;document.title='Fractions and Decimals storyboards';const n=$('#names');n.innerHTML='';
 SBS.forEach((s,i)=>{const a=document.createElement('button');a.className='lrow';const c=count(s);a.innerHTML=`<i>${i+1}</i><div class="th" aria-hidden="true"><div></div></div><span><strong>${esc(s.name)}</strong><small>${s.code}, row ${s.row}</small></span><span class="mt">${fmt(s.T.total)}<br>${s.L.length} lines</span>${c?`<span class="fbn" title="${c} feedback">${svgI('note')}${c}</span>`:''}`;a.onclick=()=>{location.hash=s.id};n.appendChild(a);const e=a.querySelector('.th').firstChild;s.mk(e);e.classList.add('jump');s.draw(e,thumb(s).st,false)});fit();scrollTo(0,0);fbShow()}
const said=(s)=>{const C=load(CK(s)),r=Object.entries(C).filter(([,v])=>v.trim()).map(([k,v])=>`Line ${+k+1}: ${v.trim()}`);r.push(...inkText(s));return r.length?`${s.name} (${s.code})\n${r.join('\n')}`:''};
const copy=async(t,b)=>{const ic=b.dataset.ic,o=b.dataset.t0||(b.dataset.t0=b.dataset.tip),say=(n,m)=>{setI(b,n,m);b.classList.add('say')};if(!t)say('none','No comments yet');else try{await navigator.clipboard.writeText(t);say('ok','Copied')}catch{const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();const ok=document.execCommand('copy');x.remove();say(ok?'ok':'none',ok?'Copied':'Could not copy')}clearTimeout(b._t);b._t=setTimeout(()=>{setI(b,ic,o);b.classList.remove('say')},1800)};
$('#cp').onclick=e=>copy(said(S0),e.currentTarget);$('#ca').onclick=e=>copy(SBS.map(said).filter(Boolean).join('\n\n'),e.currentTarget);$('#bk').onclick=()=>{location.hash=''};
function route(){const h=location.hash.slice(1),[id,b]=h.split('/');if(h.startsWith('audit'))return audit(h.split('/')[1]);const s=SBS.find(x=>x.id===id);if(h.startsWith('grid-')){const s=SBS.find(x=>x.id===h.slice(5).split('/')[0]),[,a=0,z=999]=h.split('/').map(Number);document.body.innerHTML='<div id="grid"></div>';const GB=s.B.map((x,i)=>({x,i})).filter(o=>!o.x.st.lead).slice(a,z);GB.forEach(({x,i},j)=>{const d=document.createElement('div');d.className='gc';d.innerHTML='<div></div><em>'+i+' L'+(x.i+1)+'</em>';$('#grid').appendChild(d);s.mk(d.firstChild);d.firstChild.classList.add('jump')});fit();GB.forEach(({x},j)=>s.draw($('#grid').children[j].firstChild,x.st,false));return}
 s?open(s,+b||0):home()}
function audit(only){const out=[];let Q50=0;document.body.innerHTML='<div id="a" style="position:relative;width:1920px;height:1080px"><div></div></div>';const st=$('#a').firstChild;SBS.filter(s=>!only||s.id===only).forEach(s=>{const seen=new Set();s.mk(st);st.classList.add('jump');st.style.setProperty('--k',1);s.B.forEach((x,n)=>{if(x.st.lead)return;s.draw(st,x.st,false);const add=(m,key)=>{if(seen.has(key||m))return;seen.add(key||m);out.push(`${s.id} b${n} L${x.i+1} ${m}`)};
 const bx=[];st._m.forEach((el,k)=>{const e=x.st.els.find(q=>q.k===k),d=el.firstChild.firstElementChild;if(!d)return;
  const fs=q=>{const f=parseFloat(getComputedStyle(q).fontSize)*e.s;if(![50,60,75,100].some(v=>Math.abs(f-v)<1))add(`size ${f.toFixed(0)} "${q.textContent.slice(0,14)}" ${k}`,'z'+k+f.toFixed(0))};
  el.querySelectorAll('.nt,.nf b,text').forEach(q=>{if(q.textContent.trim()&&!q.querySelector('b'))fs(q)});
  el.querySelectorAll('.qb i,.qb .nf b').forEach(q=>{const f=parseFloat(getComputedStyle(q).fontSize)*e.s;Q50++;if(Math.abs(f-50)>.1)add(`QUESTION ${f} ${k}`)});
  if(d.tagName!=='DIV'&&(k==='sq'||k==='ow')){const r=d.querySelector('rect').getBoundingClientRect();bx.push({k,l:r.left,r:r.right,t:r.top,b:r.bottom,p:true,g:k==='sq'})}
  if(d.tagName==='DIV'){const r=d.getBoundingClientRect();let b={k,l:r.left,r:r.right,t:r.top,b:r.bottom,p:d.classList.contains('np'),g:!d.classList.contains('nx')&&!d.classList.contains('art')};const hd=d.querySelector('.hdg');if(hd)b.t=hd.getBoundingClientRect().top;bx.push(b);
   if(b.l<90||b.r>1830||b.b>968||b.t<98)add(`outside ${k} ${[b.l,b.t,b.r,b.b].map(Math.round)}`,'o'+k+Math.round(b.l/20)+Math.round(b.b/20));const q=x.st.shot==='l'?-560:0;if(x.st.shot!=='uw'&&b.l<1080+q&&b.r>840+q&&b.t<432)add(`FACE ${k} ${[b.l,b.t,b.r,b.b].map(Math.round)}`,'f'+k);
   if(x.st.shot==='uw')add('graphic on ultra wide '+k)}});
 bx.forEach((a,i)=>bx.slice(i+1).forEach(b=>{if(a.k==='sq'&&b.k==='ow')return;const w=Math.min(a.r,b.r)-Math.max(a.l,b.l),h=Math.min(a.b,b.b)-Math.max(a.t,b.t);if(w>4&&h>4){const P=a.p?a:b.p?b:0,q=a.p?b:a;if(P&&q.l>=P.l&&q.r<=P.r&&q.t>=P.t&&q.b<=P.b)return;add(`overlap ${a.k}/${b.k} ${Math.round(w)}x${Math.round(h)}`,'v'+a.k+b.k)}}));
 const gb=bx.filter(b=>b.g);gb.forEach((a,i)=>gb.slice(i+1).forEach(b=>{const dx=Math.max(a.l,b.l)-Math.min(a.r,b.r),dy=Math.max(a.t,b.t)-Math.min(a.b,b.b),inn=(p,q)=>q.l>=p.l&&q.r<=p.r&&q.t>=p.t&&q.b<=p.b,P=inn(a,b)?a:inn(b,a)?b:0;if(P){const q=P===a?b:a,m=Math.min(q.l-P.l,P.r-q.r,q.t-P.t,P.b-q.b);if(m<12)add(`EDGE ${q.k} in ${P.k} ${Math.round(m)}`,'e'+a.k+b.k)}else if(Math.max(dx,dy)<24)add(`GAP ${a.k}/${b.k} ${Math.round(Math.max(dx,dy))}`,'g'+a.k+b.k)}))})});document.body.innerHTML='<pre id="res">'+(out.join('\n').replace(/</g,'&lt;')||'CLEAN')+`\n${Q50} question and answer words measured`+'</pre>'}
/*INK*/
/*FB*/
addEventListener('hashchange',()=>{if(ink.dlg.open)ink.dlg.close();if($('#fb').open)$('#fb').close();route()});addEventListener('resize',fit);document.fonts.ready.then(route);
