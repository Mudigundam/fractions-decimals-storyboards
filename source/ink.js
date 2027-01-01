// ===== drawing on frames =====
// saved per storyboard as {"line:letter position":{s:[[tool/colour/thickness,x,y,...]],n:note}}, points in 1920x1080 (older marks: tool only)
const IK=s=>'ink-'+s.id+'-1',bk=x=>x.i+':'+x.p,inks=s=>load(IK(s)),frames=s=>s.B.filter(x=>!x.st.lead);
const has=v=>!!v&&(v.s.length>0||!!v.n.trim());
const frameOf=(s,key)=>{const[i,p]=key.split(':').map(Number),f=frames(s).filter(x=>x.i===i);return f.find(x=>x.p===p)||f.reduce((a,x)=>!a||Math.abs(x.p-p)<Math.abs(a.p-p)?x:a,null)};
const inkFor=(s,x)=>{const a=inks(s);return Object.keys(a).filter(k=>has(a[k])&&frameOf(s,k)===x).map(k=>a[k])};
function saveInk(s,key,v){const a=inks(s);if(has(v))a[key]=v;else delete a[key];try{localStorage.setItem(IK(s),JSON.stringify(a));fbShow();return true}catch{return false}}
const words=(s,x)=>{const t=s.L[x.i],n=frames(s).find(y=>y.i===x.i&&y.p>x.p);return t.slice(x.p,n?n.p:t.length).trim()};
function shape([m,...q]){const[t,col='#ff1744',wd=9]=m.split('/'),[a,b,c,d]=q,l=q.length,hl=26+2.2*wd;let g;
 if(t==='circle')g=`<ellipse cx="${(a+c)/2}" cy="${(b+d)/2}" rx="${Math.abs(c-a)/2}" ry="${Math.abs(d-b)/2}"/>`;
 else if(t==='square')g=`<rect x="${Math.min(a,c)}" y="${Math.min(b,d)}" width="${Math.abs(c-a)}" height="${Math.abs(d-b)}"/>`;
 else if(t==='arrow'){const r=Math.atan2(d-b,c-a),h=w=>`${(c-hl*Math.cos(r+w)).toFixed(1)} ${(d-hl*Math.sin(r+w)).toFixed(1)}`;g=`<path d="M${a} ${b}L${c} ${d}M${h(.5)}L${c} ${d}L${h(-.5)}"/>`}
 else{let p=`M${a} ${b}`;if(l<3)p+='l.1 0';for(let i=2;i<l;i+=2)p+=`L${q[i]} ${q[i+1]}`;g=`<path d="${p}"/>`}
 return `<g stroke="${col}" stroke-width="${wd}">${g}</g>`}
const inkSvg=a=>`<svg class="ink" viewBox="0 0 1920 1080" aria-hidden="true">${a.map(shape).join('')}</svg>`;
// fewer points, same line
function thin(q,e=5){const P=[];for(let i=0;i<q.length;i+=2)P.push([q[i],q[i+1]]);const keep=new Set([0,P.length-1]),st=[[0,P.length-1]];
 while(st.length){const[a,b]=st.pop();let m=0,k=-1;const[ax,ay]=P[a],[bx,by]=P[b],L=Math.hypot(bx-ax,by-ay);for(let i=a+1;i<b;i++){const[x,y]=P[i],d=L?Math.abs((bx-ax)*(ay-y)-(ax-x)*(by-ay))/L:Math.hypot(x-ax,y-ay);if(d>m){m=d;k=i}}if(m>e){keep.add(k);st.push([a,k],[k,b])}}
 return [...keep].sort((a,b)=>a-b).flatMap(i=>P[i])}
const inkText=s=>{const a=inks(s);return Object.keys(a).filter(k=>has(a[k])).map(k=>({x:frameOf(s,k),v:a[k]})).filter(o=>o.x).sort((p,q)=>p.x.t-q.x.t).map(({x,v})=>`Line ${x.i+1}, frame at ${fmt(x.t)} "${words(s,x)}" [${s.id} ${bk(x)}]: ${v.n.trim()||'(drawing only)'}`+v.s.map(q=>{let o='';for(let i=1;i<q.length;i+=2)o+=` ${q[i]},${q[i+1]}`;return `\n  ${q[0]}:${o}`}).join(''))};
const ink={s:null,F:[],k:0,tool:'pen',col:'#ff1744',wd:9,...load('pen-style'),v:null,dlg:$('#draw')};
function inkShow(){const{s,F,k}=ink,x=F[k],a=inks(s);ink.v=a[bk(x)]||{s:[],n:''};
 // drawings kept from a frame that no longer exists are moved to the nearest frame
 Object.keys(a).forEach(o=>{if(o!==bk(x)&&has(a[o])&&frameOf(s,o)===x){ink.v.s.push(...a[o].s);ink.v.n=[ink.v.n,a[o].n].filter(Boolean).join(' ');saveInk(s,o,null);saveInk(s,bk(x),ink.v)}});
 s.draw($('#dst'),x.st,false);$('#dti').textContent=`Line ${x.i+1}, frame ${k+1} of ${F.length}`;$('#dvo').innerHTML=(()=>{const t=s.L[x.i],w=words(s,x),p=x.p;return esc(t.slice(0,p))+'<mark>'+esc(w)+'</mark> '+esc(t.slice(p).trimStart().slice(w.length))})();
 $('#dno').value=ink.v.n;$('#dpv').disabled=k===0;$('#dnx').disabled=k===F.length-1;inkPaint()}
function inkPaint(t){$('#din').innerHTML=inkSvg(t?[...ink.v.s,t]:ink.v.s);$('#dun').disabled=$('#dcl').disabled=!ink.v.s.length}
const inkSave=()=>{$('#dsv').textContent=saveInk(ink.s,bk(ink.F[ink.k]),ink.v)?'Saved':'Not saved: this browser blocks saving. Copy your feedback before you close the page.'};
function inkOpen(s,x){au.pause();ink.s=s;ink.F=frames(s);ink.k=Math.max(0,ink.F.indexOf(x));$('#dst').className='jump';$('#dst').innerHTML='';s.mk($('#dst'));$('#dst').classList.add('jump');$('#dsv').textContent='';ink.dlg.showModal();inkShow();fit()}
const inkGo=d=>{const k=ink.k+d;if(k<0||k>=ink.F.length)return;ink.k=k;$('#dsv').textContent='';inkShow()};
{const pad=$('#dpad');let q=null,id=null;const at=e=>{const r=pad.getBoundingClientRect(),c=(v,m)=>Math.round(Math.max(0,Math.min(m,v)));return[c((e.clientX-r.left)/r.width*1920,1920),c((e.clientY-r.top)/r.height*1080,1080)]};
 pad.onpointerdown=e=>{if(e.button||q)return;e.preventDefault();id=e.pointerId;try{pad.setPointerCapture(id)}catch{}q=[[ink.tool,ink.col,ink.wd].join('/'),...at(e)];if(ink.tool!=='pen')q.push(...at(e));inkPaint(q)};
 pad.onpointermove=e=>{if(!q||e.pointerId!==id)return;if(ink.tool==='pen')(e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]).forEach(c=>q.push(...at(c)));else q.splice(3,2,...at(e));inkPaint(q)};
 pad.onpointerup=e=>{if(!q||e.pointerId!==id)return;const w=q;q=null;if(ink.tool==='pen')ink.v.s.push([w[0],...(w.length>3?thin(w.slice(1)):w.slice(1))]);else if(Math.hypot(w[3]-w[1],w[4]-w[2])>12)ink.v.s.push(w);inkPaint();inkSave()};
 pad.onpointercancel=()=>{q=null;inkPaint()}}
$('#dto').onclick=e=>{const t=e.target.closest('button')?.dataset.t;if(!t)return;ink.tool=t;$('#dto').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))};
// colour and thickness, remembered for next time
const styleShow=()=>{$('#dco').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===ink.col));$('#dwd').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.w===ink.wd));$('#draw').style.setProperty('--pc',ink.col)};
$('#dco').innerHTML=[['Red','#ff1744'],['Yellow','#ffd600'],['Green','#00c853'],['Blue','#2979ff'],['Black','#111111'],['White','#ffffff']].map(([n,c])=>`<button class="ib" data-c="${c}" data-tip="${n}" aria-label="${n}"><span style="background:${c}"></span></button>`).join('');
$('#dwd').innerHTML=[['Thin',5],['Medium',9],['Thick',18]].map(([n,w],i)=>`<button class="ib" data-w="${w}" data-tip="${n}" aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" style="stroke-width:${[1.5,3.5,7][i]}"/></svg></button>`).join('');
const styleSet=o=>{Object.assign(ink,o);try{localStorage.setItem('pen-style',JSON.stringify({col:ink.col,wd:ink.wd}))}catch{}styleShow()};
$('#dco').onclick=e=>{const b=e.target.closest('button');if(b)styleSet({col:b.dataset.c})};$('#dwd').onclick=e=>{const b=e.target.closest('button');if(b)styleSet({wd:+b.dataset.w})};styleShow();
const undo=()=>{if(ink.v.s.length){ink.v.s.pop();inkPaint();inkSave()}};$('#dun').onclick=undo;
$('#dcl').onclick=()=>{ink.v.s=[];inkPaint();inkSave()};
$('#dno').oninput=e=>{ink.v.n=e.target.value;inkSave()};
$('#dpv').onclick=()=>inkGo(-1);$('#dnx').onclick=()=>inkGo(1);$('#dok').onclick=()=>ink.dlg.close();
ink.dlg.addEventListener('close',()=>{const x=ink.F[ink.k];if(S0!==ink.s)return;document.querySelectorAll('.card').forEach(c=>thumbs(c,S0,+c.dataset.i));fit();cur=-1;jump(x.t+.002)});
ink.dlg.addEventListener('keydown',e=>{e.stopPropagation();if(e.target.tagName==='TEXTAREA')return;if((e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();undo()}if(e.key==='ArrowRight')inkGo(1);if(e.key==='ArrowLeft')inkGo(-1)});
