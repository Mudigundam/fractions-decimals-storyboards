// ===== storyboard language =====
let CUR;const SBS=[];
const SB=(id,row,code,name,info)=>{CUR={id,row,code,name,info,L:[],N:[],G:[],B:[],shot:'uw',last:[]};SBS.push(CUR)};
const V=(text,note,...bs)=>{const i=CUR.L.push(text)-1;CUR.N.push(note);CUR.G.push(.45);let p=0;if(!bs.length)bs=[['',CUR.last]];
 bs.forEach(([c,els,shot])=>{let q=0;if(typeof c==='number'){q=text.indexOf(' ',Math.floor(c*text.length))+1}else if(c){q=text.indexOf(c,p);if(q<0)throw Error(CUR.id+' line '+(i+1)+' cue: '+c);p=q+1}
  const sh=shot||CUR.shot;els=[els||[]].flat(9).filter(Boolean);
  const ks=els.map(e=>e.k),d=ks.find((k,j)=>ks.indexOf(k)!==j);if(d)throw Error(CUR.id+' line '+(i+1)+' double key '+d);
  if(sh!==CUR.shot&&CUR.last.length)CUR.B.push({i,p:q,st:{shot:CUR.shot,els:[],lead:.5}});
  CUR.shot=sh;CUR.last=els;CUR.B.push({i,p:q,st:{shot:sh,els}})})};
const H=s=>{CUR.G[CUR.G.length-1]=s};
const OPS='+−×÷=<>→';
const fx=s=>s.replace(/_/g,' ').replace(/×/g,'<span class="ix">×</span>');
const fr=(a,b)=>`<span class="nf${/[a-z]/.test(a+b)?' w':''}"><b>${fx(a)}</b><b>${fx(b)}</b></span>`;
const tok=t=>{let c='';while(t.length>1&&/^[*~!^@#$]/.test(t)){c+=' '+{'*':'hl','~':'dm','$':'sk','!':'rd','^':'gn','@':'og','#':'hd'}[t[0]];t=t.slice(1)}let m,h;
 if(m=t.match(/^(\d+)_([^/]+)\/([^/]+)$/))h=`<span class="nm">${m[1]}${fr(m[2],m[3])}</span>`;
 else if(m=t.match(/^([^/]+)\/([^/]+)$/))h=fr(m[1],m[2]);
 else if(OPS.includes(t)){h=t;c+=' no'}
 else if(/^[\d.,₹()?%:]+$/.test(t))h=t;else{h=fx(t);c+=' nw'}
 return `<span class="nt${c}">${h}</span>`};
const M=s=>String(s).split('|').map(r=>`<div class="mr">${r.trim().split(/\s+/).map(tok).join('')}</div>`).join('');
const U=(note,...bs)=>V(VO[CUR.id][CUR.L.length],note,...bs);
const E=(k,x,y,h,o={})=>({k,x,y,h,o:o.o??1,s:o.s??1,r:o.r??0});
const TR='<i class="tr l"></i><i class="tr r"></i>';
// lines with "=" (or < >) stand with their signs one below the other
const SG=/^[*~!^@#]*[=<>]$/;
const MA=s=>{const R=s.split('|').map(r=>r.trim().split(/\s+/));if(R.length<2||!R.every(r=>r.some(t=>SG.test(t))))return M(s);
 return `<div class="eqg">${R.map(r=>{const i=r.findIndex(t=>SG.test(t));return `<div class="mr a">${r.slice(0,i).map(tok).join('')}</div><div class="mr">${tok(r[i])}</div><div class="mr z">${r.slice(i+1).map(tok).join('')}</div>`}).join('')}</div>`};
const FS=f=>[50,75,100].includes(f)?f:(()=>{throw Error('size '+f)})();
const B=(k,x,y,s,o={})=>E(k,x,y,`<div class="nb${o.al?' al':''}${o.f===100?' big':''}" style="font-size:${FS(o.f||75)}px;${o.w?`width:${o.w}px;`:''}">${TR}${MA(s)}</div>`,o);
// single line text box (keyword, heading)
const Lb=(k,x,y,s,o={})=>E(k,x,y,`<div class="nl${o.ti?' ti':''}${o.y?' ye':''}${o.g?' ge':''}" style="font-size:60px">${M(s)}</div>`,o);
const K=(k,x,y,s,o={})=>E(k,x,y,`<div class="nl ic" style="font-size:60px"><i>${o.ic||'+'}</i>${M(s)}</div>`,o);
// label box: small circle on the object, a line, then the box with the name
const CO=(k,ox,oy,x,y,s,o={})=>[S(k+'~',ox,oy,`<line x2="${x-ox}" y2="${y-oy}" stroke="#fff" stroke-width="10"/><line x2="${x-ox}" y2="${y-oy}" stroke="#2443e6" stroke-width="5"/><circle r="13" fill="#fff" stroke="#2443e6" stroke-width="5"/>`),Lb(k,x,y,s,o)];
// definition box: heading on the top left; paragraph box: heading in the centre
const HB=(c)=>(k,x,y,h,s,o={})=>E(k,x,y,`<div class="nb hb ${c}" style="font-size:${o.f||50}px;${o.w?`width:${o.w}px;`:''}"><div class="hdg">${M(h)}</div>${MA(s)}</div>`,o);
const DF=HB('df'),PB=HB('pb');
// image revealer: square picture in a bright blue frame, its name in a blue box below
const IR=(k,x,y,z,name,els,o={})=>E(k,x,y,`<div class="ir"><div class="irf" style="width:${z}px;height:${z}px"><svg viewBox="${-z/2} ${-z/2} ${z} ${z}">${[els].flat(9).filter(Boolean).map(e=>`<g transform="translate(${e.x} ${e.y}) rotate(${e.r}) scale(${e.s})" opacity="${e.o}">${e.h.replace(/<\/?svg[^>]*>/g,'')}</g>`).join('')}</svg></div>${name?`<div class="nl" style="font-size:60px;${name[0]==='#'?'visibility:hidden':''}">${M(name)}</div>`:''}</div>`,o);
// marked space for a library character, not a drawing of the character
const WHO=(z,t='library art')=>S('who',0,0,`<circle cy="${-z*.13}" r="${z*.15}" fill="#6f63d9"/><path d="M${-z*.29} ${z*.3}Q${-z*.29} ${z*.06} 0 ${z*.06}Q${z*.29} ${z*.06} ${z*.29} ${z*.3}Z" fill="#6f63d9"/><text y="${z*.39}" class="sn" font-size="50" style="fill:#3b16c9">${t}</text>`);
const T=(k,x,y,s,o={})=>E(k,x,y,`<div class="nx${o.bx?' bxd':''}" style="font-size:${FS(o.f||75)}px;color:${o.c||'#fff'}">${M(s)}</div>`,o);
// question / instruction box: paragraph box, Lato 50, left aligned. o.a = answer box beside it, o.rd = fills in as it is read
const QI=s=>{let i=0;return s.split('|').map(l=>'<div>'+l.split(' ').map(w=>{const y=w[0]==='*';if(y)w=w.slice(1);const f=w.match(/^(?:(\d+)_)?(\d+)\/(\d+)([^\d]*)$/);return `<i style="--i:${i++}"${y?' class="y"':''}>${f?`${f[1]||''}<span class="nf"><b>${f[2]}</b><b>${f[3]}</b></span>${f[4]}`:w}</i>`}).join(' ')+'</div>').join('')};
const QB=(k,x,y,s,o={})=>E(k,x,y,`<div class="qa"><div class="nb qb${o.rd===0?'':' rd'}">${QI(s)}</div>${o.a?`<div class="nb qb">${QI(o.a)}</div>`:''}</div>`,o);
const mv=(els,dy,dx=0)=>[els].flat(9).filter(Boolean).map(e=>({...e,x:e.x+dx,y:e.y+dy}));
const P=(k,x,y,w,h,o={})=>E(k,x,y,`<div class="nb np" style="width:${w}px;height:${h}px"></div>`,o);
// number line, as in the reference shot: white line, even marks, arrow on the right, numbers below, yellow box round the one being said
const AX=(o={})=>{const {p='',a=0,b=1,x0=260,x1=1640,y=700,ly=y+104,tk=[],lb=[],shade,f=50}=o,X=v=>x0+(v-a)/(b-a)*(x1-x0),id=v=>(+v).toFixed(5),inn=v=>v>=a-1e-9&&v<=b+1e-9;
 return [shade&&rect(p+'shd',(X(shade[0])+X(shade[1]))/2,y,X(shade[1])-X(shade[0]),20,YE,{sw:0,rx:0,o:.75}),
 S(p+'ax',x0,y,`<path d="M0 0H${x1-x0+58}M${x1-x0+40} -16l20 16l-20 16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
 tk.filter(t=>inn(t[0])).map(([v,h=24,c='#fff',w=6])=>Ln(p+'t'+id(v),X(v),y-h,X(v),y+h,c,w)),
 lb.filter(t=>inn(t[0])).map(([v,s,hl,oy=0])=>T(p+'l'+id(v),X(v),ly+oy,(hl?'*':'')+s,{f,bx:hl}))]};
const S=(k,x,y,g,o={})=>E(k,x,y,`<svg width="1" height="1">${g}</svg>`,o);
const Ln=(k,x1,y1,x2,y2,c='#fff',w=5,d='',o={})=>S(k,x1,y1,`<line x2="${x2-x1}" y2="${y2-y1}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d&&`stroke-dasharray="${d}"`}/>`,o);
const YE='#fde951',GN='#57fd84',OR='#ffb03a',BL='#35b7ff',PK='#ff8fc7';
const pt=(r,a)=>{a=(a-90)*Math.PI/180;return [(r*Math.cos(a)).toFixed(1),(r*Math.sin(a)).toFixed(1)]};
const sp=(r,a,b)=>b-a>=360?`M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z`:`M0 0L${pt(r,a)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${pt(r,b)}Z`;
const spots=(r,a,b)=>{let s='';for(let i=0;i<22;i++){const A=(i*137.5)%360,d=r*(.18+.68*((i*7)%22)/22);if(A>a+9&&A<b-9){const[x,y]=pt(d,A);s+=`<ellipse cx="${x}" cy="${y}" rx="${(r*.06+(i%3)*r*.018).toFixed(1)}" ry="${(r*.045).toFixed(1)}" fill="#b9803f" opacity=".7"/>`}}return s};
const rot=(k,x,y,r,a=0,b=360,o={})=>S(k,x,y,`<path d="${sp(r,a,b)}" fill="#f0cf93"/>${spots(r,a,b)}<path d="${b-a>=360?sp(r-r*.035,0,360):`M${pt(r*.965,a)}A${r*.965} ${r*.965} 0 ${b-a>180?1:0} 1 ${pt(r*.965,b)}`}" fill="none" stroke="#b87a34" stroke-width="${r*.07}"/>${o.n?`<text x="${pt(r*.55,(a+b)/2)[0]}" y="${pt(r*.55,(a+b)/2)[1]}" class="sn" font-size="${o.nf||r*.4}">${o.n}</text>`:''}`,o);
const sec=(k,x,y,r,a,b,f,o={})=>S(k,x,y,`<path d="${sp(r,a,b)}" fill="${f}" stroke="${o.st||'#fff'}" stroke-width="${o.sw||5}" stroke-linejoin="round"/>`,o);
const ring=(k,x,y,r,o={})=>S(k,x,y,`<circle r="${r}" fill="none" stroke="${o.c||YE}" stroke-width="${o.sw||9}" ${o.d?`stroke-dasharray="${o.d}"`:''}/>`,o);
const rect=(k,x,y,w,h,f,o={})=>S(k,x,y,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${o.rx??10}" fill="${f||'none'}" stroke="${o.c||'#fff'}" stroke-width="${o.sw??5}" ${o.d?`stroke-dasharray="${o.d}"`:''}/>`,o);
const poly=(k,x,y,pts,f,o={})=>S(k,x,y,`<polygon points="${pts.map(p=>p.join()).join(' ')}" fill="${f||'none'}" stroke="${o.c||'none'}" stroke-width="${o.sw||5}" stroke-linejoin="round"/>`,o);
const arc=(k,x1,x2,y,h,o={})=>S(k,x1,y,`<path d="M0 0Q${(x2-x1)/2} ${-2*h} ${x2-x1} 0" fill="none" stroke="${o.c||'#5a22e8'}" stroke-width="7" stroke-dasharray="14 11"/><path d="M${x2-x1} ${h>0?6:-6}l-17 ${h>0?-19:19}l27 ${h>0?-4:4}z" fill="${o.c||'#5a22e8'}"/>`,o);
const ok=(k,x,y,o={})=>S(k,x,y,`<circle r="25" fill="#12a150" stroke="#fff" stroke-width="5"/><path d="M-11 1l8 9l15-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,o);
const card=(k,x,y,s,o={})=>E(k,x,y,`<div class="nc ${o.st||''}" style="font-size:${o.f||60}px;width:${o.w||190}px;height:${o.ht||136}px">${M(s)}</div>`,o);
const brace=(k,x1,x2,y,d,c='#3b16c9')=>S(k,x1,y,`<path d="M0 0Q0 ${20*d} 20 ${20*d}H${(x2-x1)/2-20}Q${(x2-x1)/2} ${20*d} ${(x2-x1)/2} ${40*d}Q${(x2-x1)/2} ${20*d} ${(x2-x1)/2+20} ${20*d}H${x2-x1-20}Q${x2-x1} ${20*d} ${x2-x1} 0" fill="none" stroke="${c}" stroke-width="6"/>`);
const dims=(a,o=.3)=>a.flat(9).filter(Boolean).map(e=>({...e,o:e.o*o}));
// ===== stage =====
const GUIDE='<div class="guide"><span>Subtitles start here, keep clear</span></div>';
function nmk(el){el.classList.add('stage');el.innerHTML='<div class="bg uw"></div><div class="bg mid"></div><div class="pres"></div><div class="ly"></div>'+GUIDE;el._m=new Map()}
function ndraw(el,s,live){el.classList.toggle('isuw',s.shot==='uw');const px=s.shot==='l'?-560:0,ly=el.querySelector('.ly');
 el.querySelector('.pres').style.transform=`translateX(${px}px)`;el.querySelector('.bg.mid').style.transform=`translateX(${px*.62}px)`;
 const seen=new Set();s.els.forEach((e,z)=>{seen.add(e.k);let n=el._m.get(e.k),nw=!n;const tf=x=>`translate(${e.x}px,${e.y}px) rotate(${e.r}deg) scale(${e.s*x})`;
  if(nw){n=document.createElement('div');n.className='e';n.innerHTML='<div class="in"></div>';n.style.opacity=0;n.style.transform=tf(.6);ly.appendChild(n);el._m.set(e.k,n)}
  n._gone=false;n.style.zIndex=z;const q=n.firstChild;
  if(n._h!==e.h){q.innerHTML=e.h;n._h=e.h;if(!nw&&live)q.animate([{opacity:.3},{opacity:1}],{duration:280});const b=q.firstElementChild;if(b&&b.classList.contains('nb')&&!b.classList.contains('hb')&&!b.classList.contains('np'))b.classList.toggle('tri',b.offsetWidth*e.s>=640)}
  if(nw&&live)n.getBoundingClientRect();n.style.transform=tf(1);n.style.opacity=e.o});
 el._m.forEach((n,k)=>{if(seen.has(k))return;if(!live){n.remove();el._m.delete(k)}else if(!n._gone){n._gone=true;n.style.opacity=0;setTimeout(()=>{if(n._gone){n.remove();if(el._m.get(k)===n)el._m.delete(k)}},600)}})}
