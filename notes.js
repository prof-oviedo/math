// Apuntes web de la Prof. Oviedo. Lo usa index.html: NOTES.parse(texto) arma los apuntes; NOTES.body(año) dibuja la pestaña.
(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let panel=null,render=()=>{};
// ---- Apuntes web (formato en el bloque <script type="text/plain" id="ap2">) ----
// # id | unidad | título · > intro · ## tema · T: texto · H: subtítulo · R: izq :: der · E: ejemplo · Q: enunciado · P: paso · A: resultado · X: consigna · I: ejercicio || solución · DIV: 128:2|243:3
// DIV: 128:2|243:3 (divisibilidad) · DIV: @ℕ,ℤ,ℚ,I,ℝ | √49:ℕ,ℤ,ℚ,ℝ | … (filas propias) · TB: celda|celda ;; celda|celda (tabla, la primera fila es el encabezado)
const chk=v=>{let rows=null,cs=v.split('|');if(cs[0].trim()[0]==='@'){rows=cs.shift().trim().slice(1).split(',').map(s=>s.trim())}
 return {k:'div',rows,cols:cs.map(c=>{const i=c.lastIndexOf(':');return{n:c.slice(0,i).trim(),d:c.slice(i+1).split(',').map(s=>s.trim()).filter(Boolean)}})}};
const dvTable=(t,lab)=>{const R=t.rows||[2,3,5,6,10];return `<table class="dv"><thead><tr><th scope="col">${t.rows?'Número':'N.º'}</th>${t.cols.map(c=>`<th scope="col">${esc(c.n)}</th>`).join('')}</tr></thead><tbody>${R.map(d=>`<tr><th scope="row">${esc(d)}</th>${t.cols.map(c=>`<td><input type="checkbox" aria-label="${esc(c.n)} ${t.rows?'pertenece a':'divisible por'} ${esc(d)}" data-dv="${c.d.includes(String(d))?1:0}"></td>`).join('')}</tr>`).join('')}</tbody></table>`};
const parseNotes=txt=>{const out=[];let ap,sec,blk;
 for(const raw of txt.split('\n')){const l=raw.trim();if(!l)continue;
  const m=l.match(/^(##|#|>|[A-Z]+:)\s*(.*)$/);if(!m)continue;const k=m[1],v=m[2];
  if(k==='#'){const [id,unit,title,pdf]=v.split('|').map(s=>s.trim());ap={id,unit,title,pdf,intro:'',secs:[]};out.push(ap);continue}
  if(k==='>'){ap.intro=v;continue}
  if(k==='##'){sec={t:v,parts:[]};ap.secs.push(sec);blk=null;continue}
  const P=sec.parts,last=P[P.length-1];
  if(k==='V:'){const [src,dur]=v.split('|').map(x=>x.trim());sec.vid={src,dur};continue}
  if(k==='T:')P.push({k:'t',v});
  else if(k==='H:')P.push({k:'h',v});
  else if(k==='R:'){const r=v.split('::').map(s=>s.trim());if(last&&last.k==='r')last.rows.push(r);else P.push({k:'r',rows:[r]})}
  else if(k==='E:'){blk={k:'e',t:v,q:'',steps:[],a:''};P.push(blk)}
  else if(k==='Q:')blk.q=v;
  else if(k==='P:')blk.steps.push(v);
  else if(k==='A:')blk.a=v;
  else if(k==='G:')blk.g=v;
  else if(k==='X:'){blk={k:'x',t:v,items:[]};P.push(blk)}
  else if(k==='I:')blk.items.push(v.split('||').map(s=>s.trim()));
  else if(k==='DIV:')P.push(chk(v));
  else if(k==='TB:')P.push({k:'tb',rows:v.split(';;').map(r=>r.split('|').map(c=>c.trim()))});
 }
 return out};
const tri=(a,b,c)=>{const lab=(t,x,y,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc}" class="${t==='x'?'tx':''}">${esc(t)}</text>`;
 return `<svg class="tri" viewBox="-24 0 244 150" role="img" aria-label="Triángulo rectángulo con catetos ${esc(a)} y ${esc(b)} e hipotenusa ${esc(c)}"><path d="M40 125V20L190 125Z" fill="var(--card)" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/><path d="M40 111h14v14" fill="none" stroke="var(--red)" stroke-width="2"/>${lab(a,32,78,'end')}${lab(b,115,146,'middle')}${lab(c,124,64,'start')}</svg>`};
// {poly:a;r:m,r:m;Rótulo} dibuja f(x)=a·(x−r)^m·… (forma cualitativa, como en los gráficos de la profe)
const poly=spec=>{const [as,rs,cap]=spec.split(';');const a=+as,R=rs.split(',').map(t=>{const [r,m]=t.split(':');return[+r,+(m||1)]});
 const deg=R.reduce((s,r)=>s+r[1],0),rx=R.map(r=>r[0]),mn=Math.min(...rx,0),mx=Math.max(...rx,0),one=R.length===1,hw=Math.max(2,Math.abs(rx[0])+.7),lo=one?rx[0]-hw:mn-1.3,hi=one?rx[0]+hw:mx+1.3,W=220,H=150;
 const f=x=>R.reduce((p,[r,m])=>p*Math.pow(x-r,m),a),X=x=>10+(x-lo)/(hi-lo)*(W-20),N=260,pts=[];
 let M=0;for(let i=0;i<=N;i++){const x=Math.min(...rx)+(Math.max(...rx)-Math.min(...rx))*i/N;M=Math.max(M,Math.abs(f(x)))}
 if(!M)for(let i=0;i<=N;i++)M=Math.max(M,Math.abs(f(lo+(hi-lo)*i/N)));
 const k=M/3,G=Math.log1p(3),g=deg>=3?y=>Math.sign(y)*Math.log1p(Math.abs(y)/k):y=>y/M*G;
 const u=(W-20)/(hi-lo),c=deg===1?f(0)/2:0,Y=deg===1?y=>Math.max(-500,Math.min(H+500,H/2-(y-c)*u)):y=>Math.max(-500,Math.min(H+500,H/2-g(y)/G*0.36*H)),y0=Y(0);
 for(let i=0;i<=N;i++){const x=lo+(hi-lo)*i/N;pts.push(X(x).toFixed(1)+','+Y(f(x)).toFixed(1))}
 const x0=X(0),tk=rx.map(r=>`<path d="M${X(r).toFixed(1)} ${(y0-4).toFixed(1)}v8" stroke="var(--soft)"/>${Number.isInteger(r)?`<text x="${X(r).toFixed(1)}" y="${(y0+16).toFixed(1)}" text-anchor="middle" class="tl">${String(r).replace('-','−')}</text>`:''}`).join('');
 return `<span class="pw">${cap?`<b>${esc(cap)}</b>`:''}<svg class="poly" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cap||'Gráfico')}"><path d="M4 ${y0.toFixed(1)}H${W-4}M${x0.toFixed(1)} 4V${H-4}" stroke="var(--soft)" stroke-width="1.2"/><text x="${W-8}" y="${(y0-6).toFixed(1)}" class="ax">x</text>${deg===1&&Number.isInteger(f(0))?`<path d="M${(x0-4).toFixed(1)} ${Y(f(0)).toFixed(1)}h8" stroke="var(--soft)"/><text x="${(x0-7).toFixed(1)}" y="${(Y(f(0))+4).toFixed(1)}" text-anchor="end" class="tl">${String(f(0)).replace('-','−')}</text>`:''}<text x="${(x0+6).toFixed(1)}" y="14" class="ax">y</text>${tk}<polyline points="${pts.join(' ')}" fill="none" stroke="var(--blue)" stroke-width="2.4" stroke-linejoin="round"/></svg></span>`};
// {geo:W,H | 1:tipo datos rótulo | …} figura geométrica (coordenadas SVG, y hacia abajo). Como G: dentro de un ejemplo, "geo W,H | …" se arma paso a paso.
// sg/sgb/ds x1,y1,x2,y2 (segmento, azul, punteado) · ry x1,y1,x2,y2 (semirrecta) · ln (recta) · pg x,y,x,y,… (polígono) · pt x,y[,dx,dy] rótulo · tx/txr/txb x,y texto
// an/anb/ang/ano vx,vy,a1,a2,r[,rl] rótulo (arco de ángulo de a1 a a2 en grados, antihorario; rojo/azul/verde/naranja) · ra vx,vy,a,s (ángulo recto) · ca cx,cy,r,a1,a2 (arco de compás) · tk x1,y1,x2,y2,n (marcas de lados iguales)
const unesc=s=>String(s).replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
let GID=0;const geo=(spec,hide)=>{const id='g'+(++GID),P=unesc(spec).split('|').map(s=>s.trim()),head=P.shift().replace(/^geo\s*/,''),[W,H]=head.split(',').map(Number);let body='';
 const f=v=>(+v).toFixed(1),rad=a=>a*Math.PI/180,pol=(x,y,r,a)=>[x+r*Math.cos(rad(a)),y-r*Math.sin(rad(a))];
 const COL={'':'var(--red)',b:'var(--blue)',g:'#16896b',o:'#e07b00'};
 const txt=(x,y,t,cl='gl',anc='middle')=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${anc}" dominant-baseline="middle" class="${cl}">${esc(t)}</text>`;
 const arw=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),L=9;return `<path d="M${f(x2)} ${f(y2)}L${f(x2-L*Math.cos(a-.4))} ${f(y2-L*Math.sin(a-.4))}L${f(x2-L*Math.cos(a+.4))} ${f(y2-L*Math.sin(a+.4))}Z" fill="var(--ink)"/>`};
 for(const e of P){const m=e.match(/^(\d+)\s*:\s*([a-z]+)\s*(\S*)\s*(.*)$/);if(!m)continue;const s=+m[1],t=m[2],n=m[3].split(',').filter(x=>x!=='').map(Number),lb=m[4];let g='';
  if(t==='sg'||t==='sgb'||t==='ds'){const [a,b,c,d]=n;g=`<path d="M${f(a)} ${f(b)}L${f(c)} ${f(d)}" stroke="${t==='sgb'?'var(--blue)':t==='ds'?'#8a63d2':'var(--ink)'}" stroke-width="${t==='sgb'?2.6:t==='ds'?1.6:2}"${t==='ds'?' stroke-dasharray="6 4"':''} stroke-linecap="round"/>`}
  else if(t==='ry'||t==='ln'){const [a,b,c,d]=n;g=`<path d="M${f(a)} ${f(b)}L${f(c)} ${f(d)}" stroke="var(--ink)" stroke-width="2"/>`+arw(a,b,c,d)+(t==='ln'?arw(c,d,a,b):'')}
  else if(t==='pg'){const pts=[];for(let i=0;i+1<n.length;i+=2)pts.push(f(n[i])+','+f(n[i+1]));g=`<polygon points="${pts.join(' ')}" fill="var(--card)" stroke="var(--blue)" stroke-width="2.6" stroke-linejoin="round"/>`}
  else if(t==='pt'){const [x,y,dx=7,dy=-9]=n;g=`<circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="var(--ink)"/>`+(lb?txt(x+dx,y+dy,lb,'gp'):'')}
  else if(t==='tx'||t==='txr'||t==='txb'){const [x,y]=n;g=txt(x,y,lb,t==='tx'?'gt':t==='txr'?'gl':'gb')}
  else if(/^an[bgo]?$/.test(t)){const c=COL[t.slice(2)],[x,y,a1,a2,r,rl=r+14]=n,[sx,sy]=pol(x,y,r,a1),[ex,ey]=pol(x,y,r,a2),[lx,ly]=pol(x,y,rl,(a1+a2)/2);
   g=`<path d="M${f(x)} ${f(y)}L${f(sx)} ${f(sy)}A${r} ${r} 0 ${a2-a1>180?1:0} 0 ${f(ex)} ${f(ey)}Z" fill="${c}" fill-opacity=".12" stroke="none"/><path d="M${f(sx)} ${f(sy)}A${r} ${r} 0 ${a2-a1>180?1:0} 0 ${f(ex)} ${f(ey)}" fill="none" stroke="${c}" stroke-width="2.2"/>`+(lb?`<text x="${f(lx)}" y="${f(ly)}" text-anchor="middle" dominant-baseline="middle" class="gl" style="fill:${c}">${esc(lb)}</text>`:'')}
  else if(t==='ra'){const [x,y,a,z=12]=n,[p1x,p1y]=pol(x,y,z,a),[p2x,p2y]=pol(x,y,z,a+90),[qx,qy]=[p1x+p2x-x,p1y+p2y-y];g=`<path d="M${f(p1x)} ${f(p1y)}L${f(qx)} ${f(qy)}L${f(p2x)} ${f(p2y)}" fill="none" stroke="var(--red)" stroke-width="1.8"/>`}
  else if(t==='ca'){const [x,y,r,a1,a2]=n,[sx,sy]=pol(x,y,r,a1),[ex,ey]=pol(x,y,r,a2);g=`<path d="M${f(sx)} ${f(sy)}A${r} ${r} 0 ${a2-a1>180?1:0} 0 ${f(ex)} ${f(ey)}" fill="none" stroke="#8a63d2" stroke-width="1.6" stroke-dasharray="5 4"/>`}
  else if(t==='tk'){const [a,b,c,d,k=1]=n,mx=(a+c)/2,my=(b+d)/2,L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L;for(let i=0;i<k;i++){const o=(i-(k-1)/2)*5;g+=`<path d="M${f(mx+ux*o-uy*6)} ${f(my+uy*o+ux*6)}L${f(mx+ux*o+uy*6)} ${f(my+uy*o-ux*6)}" stroke="var(--ink)" stroke-width="1.8"/>`}}
  body+=`<g data-s="${s}"${hide&&s>1?' style="display:none"':''}>${g}</g>`}
 return `<svg class="plot geo" viewBox="0 0 ${W} ${H}" style="max-width:${W*1.15}px" role="img" aria-label="Figura">${body}</svg>`};
// {plot:...} o G: dentro de un ejemplo: gráfico en ejes cartesianos que se va armando con "Siguiente paso".
// Primer bloque: "x a..b y c..d" (cuadriculado) o "Q a;r:m,r:m" (polinomio, forma cualitativa). Después, separados por |, elementos "paso:tipo datos":
// pt x,y rótulo · mv x,y,dx,dy (movimiento de la pendiente) · fn coeficientes (de mayor a menor grado) · vl x rótulo (recta vertical punteada) · sg x1,y1,x2,y2 · rt (raíces: corta/toca) · ex (extremos) · oo valor (ordenada al origen) · cv (curva)
let PID=0;const plot=(spec,hide)=>{if(/^\s*geo/.test(spec))return geo(spec,hide);const id='p'+(++PID),P=spec.split('|').map(s=>s.trim()),head=P.shift(),W=320,pd=26;let X,Y,H,body='',grid='',lo,hi,R=null,qa=1,f;
 const num=s=>{s=String(s).trim();if(s.includes('/')){const [a,b]=s.split('/');return +a/+b}return +s};
 const lab=v=>{const r=Math.round(v*100)/100;return String(r).replace('-','−').replace('.',',')};
 if(head[0]==='Q'){const [as,rs]=head.slice(1).trim().split(';');qa=+as;R=rs.split(',').map(t=>{const [r,m]=t.split(':');return[+r,+(m||1)]});
  const rx=R.map(r=>r[0]);lo=Math.min(...rx,0)-1.3;hi=Math.max(...rx,0)+1.3;f=x=>R.reduce((p,[r,m])=>p*Math.pow(x-r,m),qa);H=200;
  let M=0;for(let i=0;i<=200;i++){const x=Math.min(...rx)+(Math.max(...rx)-Math.min(...rx))*i/200;M=Math.max(M,Math.abs(f(x)))}const k=M/3,G=Math.log1p(3);
  X=x=>pd+(x-lo)/(hi-lo)*(W-2*pd);Y=y=>Math.max(-500,Math.min(H+500,H/2-Math.sign(y)*Math.log1p(Math.abs(y)/k)/G*0.36*H));
  grid=`<path d="M6 ${H/2}H${W-6}M${X(0).toFixed(1)} 6V${H-6}" stroke="var(--soft)" stroke-width="1.3"/>`}
 else{const m=head.match(/x\s*(-?[\d.]+)\.\.(-?[\d.]+)\s*y\s*(-?[\d.]+)\.\.(-?[\d.]+)/),[a,b,c,d]=m.slice(1).map(Number);lo=a;hi=b;
  const ux=(W-2*pd)/(b-a);let uy=ux;H=(d-c)*uy+2*pd;if(H>420){H=420;uy=(H-2*pd)/(d-c)}if(H<200){H=200;uy=(H-2*pd)/(d-c)}
  X=x=>pd+(x-a)*ux;Y=y=>Math.max(-500,Math.min(H+500,H-pd-(y-c)*uy));
  const st=r=>r<=16?1:r<=32?2:r<=80?5:10,sx=st(b-a),sy=st(d-c);
  for(let v=Math.ceil(a);v<=b;v++)grid+=`<path d="M${X(v).toFixed(1)} ${pd-8}V${H-pd+8}" stroke="var(--grid)"/>`;
  for(let v=Math.ceil(c);v<=d;v++)if((d-c)<=40||v%sy===0)grid+=`<path d="M${pd-8} ${Y(v).toFixed(1)}H${W-pd+8}" stroke="var(--grid)"/>`;
  grid+=`<path d="M6 ${Y(0).toFixed(1)}H${W-6}M${X(0).toFixed(1)} 6V${H-6}" stroke="var(--soft)" stroke-width="1.3"/>`;
  for(let v=Math.ceil(a/sx)*sx;v<=b;v+=sx)if(v)grid+=`<text x="${X(v).toFixed(1)}" y="${(Y(0)+12).toFixed(1)}" text-anchor="middle" class="tk">${lab(v)}</text>`;
  for(let v=Math.ceil(c/sy)*sy;v<=d;v+=sy)if(v)grid+=`<text x="${(X(0)-4).toFixed(1)}" y="${(Y(v)+3).toFixed(1)}" text-anchor="end" class="tk">${lab(v)}</text>`}
 const AX=(head.match(/ejes\s+([^,\s]+),(\S+)/)||[0,'x','y']).slice(1);grid+=`<text x="${W-6}" y="${(Y(0)-6).toFixed(1)}" text-anchor="end" class="ax">${esc(AX[0])}</text><text x="${(X(0)+6).toFixed(1)}" y="14" class="ax">${esc(AX[1])}</text>`;
 const curve=(g,col='var(--blue)')=>{const pts=[];for(let i=0;i<=260;i++){const x=lo+(hi-lo)*i/260;pts.push(X(x).toFixed(1)+','+Y(g(x)).toFixed(1))}return `<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/>`};
 const txt=(x,y,t,cl='lb',anc='start')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anc}" class="${cl}">${esc(t)}</text>`;
 const dot=(x,y,c='var(--red)')=>`<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" fill="${c}" stroke="var(--paper)" stroke-width="1.5"/>`;
 for(const e of P){const m=e.match(/^(\d+)\s*:\s*(\w+)\s*(.*)$/);if(!m)continue;const s=+m[1],t=m[2],rest=m[3];let g='';
  const sp=rest.match(/^(\S*)\s*(.*)$/),nums=(sp[1]||'').split(',').filter(Boolean).map(num),lb=(sp[2]||'').replace(/-(?=\d)/g,'−');
  if(t==='pt'){const [x,y]=nums;g=dot(x,y)+(lb?txt(X(x)+7,Y(y)-7,lb):'')}
  else if(t==='mv'){const [x,y,dx,dy]=nums,x1=X(x),y1=Y(y),x2=X(x+dx),y2=Y(y+dy);g=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}H${x2.toFixed(1)}V${y2.toFixed(1)}" fill="none" stroke="#e07b00" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#${id}a)"/>`+txt((x1+x2)/2,y1+14,`avanza ${Math.abs(dx)}`,'mvt','middle')+txt(x2+5,(y1+y2)/2+4,`${dy>0?'sube':'baja'} ${Math.abs(dy)}`,'mvt')}
  else if(t==='fn'){const cs=nums;g=curve(x=>cs.reduce((p,c)=>p*x+c,0),lb||undefined)}
  else if(t==='cv')g=curve(f);
  else if(t==='vl'){const [x]=nums;g=`<path d="M${X(x).toFixed(1)} 8V${H-8}" stroke="var(--red)" stroke-width="1.8" stroke-dasharray="6 4"/>`+(lb?txt(X(x)+5,20,lb,'lbr'):'')}
  else if(t==='sg'){const [a,b,c,d]=nums;g=`<path d="M${X(a).toFixed(1)} ${Y(b).toFixed(1)}L${X(c).toFixed(1)} ${Y(d).toFixed(1)}" stroke="#e07b00" stroke-width="1.8" stroke-dasharray="4 3"/>`}
  else if(t==='rt')g=R.map(([r,mm])=>`<circle cx="${X(r).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.5" fill="var(--red)" stroke="var(--paper)" stroke-width="1.5"/>${Number.isInteger(r)?txt(X(r),Y(0)+16,lab(r),'tk','middle'):''}${txt(X(r),Y(0)-9,mm%2?'corta':(rest.trim()||'toca'),'rtl','middle')}`).join('');
  else if(t==='ex'){const deg=R.reduce((s,r)=>s+r[1],0),L=(deg%2?-1:1)*Math.sign(qa),Rr=Math.sign(qa),ar=(x,u)=>`<path d="M${x} ${u>0?60:H-60}V${u>0?14:H-14}" stroke="#2e8b57" stroke-width="3" marker-end="url(#${id}g)"/>`;g=ar(pd-12,L)+ar(W-pd+12,Rr)}
  else if(t==='oo'){const v=num(nums[0]);g=dot(0,f?f(0):v)+txt(X(0)+7,Y(f?f(0):v)+(f&&f(0)>0?-7:14),lb||('ordenada '+lab(v)))}
  body+=`<g data-s="${s}"${hide&&s>1?' style="display:none"':''}>${g}</g>`}
 return `<svg class="plot" viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="Gráfico"><defs><marker id="${id}a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#e07b00"/></marker><marker id="${id}g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2e8b57"/></marker></defs>${grid}${body}</svg>`};
// {ruf:1,3,-9,-23,-12;-4} tabla de Ruffini · {int:[-3;4)} intervalo en la recta numérica (inf = infinito) · {fig:th1|th2|th3} figuras de Thales · {tb:celda|celda ;; celda|celda:tb} tabla dentro de un paso
const neg=v=>String(v).replace('-','−');
const ruf=spec=>{const [cs,rs]=spec.split(';'),c=cs.split(',').map(Number),r=+rs,mid=[''],bot=[c[0]];for(let i=1;i<c.length;i++){mid.push(bot[i-1]*r);bot.push(c[i]+bot[i-1]*r)}
 const td=(v,cl='')=>`<td${cl?` class="${cl}"`:''}>${v===''?'':neg(v)}</td>`;
 return `<span class="scroll rw"><table class="ruf" aria-label="Regla de Ruffini con ${neg(r)}"><tr><td class="rr"></td>${c.map(v=>td(v)).join('')}</tr><tr><td class="rr">${neg(r)}</td>${mid.map(v=>td(v,'mb')).join('')}</tr><tr><td class="rr"></td>${bot.map((v,i)=>td(v,i===bot.length-1?'rest':'')).join('')}</tr></table></span>`};
const intv=spec=>{const m=spec.match(/^([\[(])\s*([^;]+);\s*([^\])]+)([\])])$/);if(!m)return esc(spec);const [,L,a,b,R]=m,ia=/inf/.test(a),ib=/inf/.test(b),W=300,H=58,y=26,x1=ia?12:70,x2=ib?W-12:W-70;
 const dot=(x,f)=>`<circle cx="${x}" cy="${y}" r="6" fill="${f?'var(--blue)':'var(--paper)'}" stroke="var(--blue)" stroke-width="2.5"/>`,lab=(x,t)=>`<text x="${x}" y="${y+24}" text-anchor="middle" class="tk2">${esc(neg(t.trim()))}</text>`;
 return `<svg class="intv" viewBox="0 0 ${W} ${H}" role="img" aria-label="Intervalo ${esc(spec)}"><path d="M4 ${y}H${W-4}" stroke="var(--soft)" stroke-width="1.4"/><path d="M${W-10} ${y-5}L${W-4} ${y}L${W-10} ${y+5}" fill="none" stroke="var(--soft)" stroke-width="1.4"/><path d="M${x1} ${y}H${x2}" stroke="var(--blue)" stroke-width="5" stroke-linecap="${ia||ib?'round':'butt'}"/>${ia?'':dot(x1,L==='[')+lab(x1,a)}${ib?'':dot(x2,R===']')+lab(x2,b)}</svg>`};
const FIG={th1:`<path d="M40 40L130 30M45 85L140 80M52 128L150 128" stroke="var(--blue)" stroke-width="2.2"/><path d="M40 40L52 128M130 30L150 128" stroke="var(--ink)" stroke-width="2"/>${[[40,40,'a',-14,0],[45,85,'b',-14,4],[52,128,'c',-4,18],[130,30,'d',8,-2],[140,80,'e',9,4],[150,128,'f',4,18]].map(([x,y,t,dx,dy])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="var(--ink)"/><text x="${x+dx}" y="${y+dy}">${t}</text>`).join('')}`,
 th2:`<path d="M20 30H170M20 130H170" stroke="var(--blue)" stroke-width="2.2"/><text x="174" y="34" class="ln">A</text><text x="174" y="134" class="ln">B</text><path d="M55 30L118 130M140 30L80 130" stroke="var(--ink)" stroke-width="2"/>${[[55,30,'a',-4,-8],[140,30,'b',-2,-8],[101,103,'c',9,0],[80,130,'e',-6,20],[118,130,'d',-2,20]].map(([x,y,t,dx,dy])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="var(--ink)"/><text x="${x+dx}" y="${y+dy}">${t}</text>`).join('')}`,
 th3:`<path d="M100 18L30 135M100 18L165 135M30 135H165" stroke="var(--ink)" stroke-width="2"/><path d="M60 85H138" stroke="var(--blue)" stroke-width="2.2"/><path d="M30 135H165" stroke="var(--blue)" stroke-width="2.2"/>${[[100,18,'c',8,0],[60,85,'a',-16,4],[138,85,'b',8,4],[30,135,'m',-16,4],[165,135,'n',8,4]].map(([x,y,t,dx,dy])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="var(--ink)"/><text x="${x+dx}" y="${y+dy}">${t}</text>`).join('')}`};
const fig=k=>FIG[k]?`<svg class="fig" viewBox="0 0 200 155" role="img" aria-label="Figura">${FIG[k]}</svg>`:'';
const fmt=s=>{let h=esc(s).replace(/\\\((.+?)\\\)/g,(m,t)=>'\\('+t.replace(/(\d),(?=\d|\\overset)/g,'$1{,}').replace(/\\frac/g,'\\dfrac')+'\\)');
 return h.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\{tri:([^,}]+),([^,}]+),([^}]+)\}/g,(m,a,b,c)=>tri(a,b,c)).replace(/\{poly:([^}]+)\}/g,(m,x)=>poly(x.replace(/&amp;/g,'&'))).replace(/\{geo:([^}]+)\}/g,(m,x)=>geo(x,false)).replace(/\{plot:([^}]+)\}/g,(m,x)=>plot(x.replace(/&amp;/g,'&'),false)).replace(/\{ruf:([^}]+)\}/g,(m,x)=>ruf(x)).replace(/\{int:([^}]+)\}/g,(m,x)=>intv(x.replace(/&amp;/g,'&'))).replace(/\{fig:(\w+)\}/g,(m,x)=>fig(x)).replace(/\{tb:(.+?):tb\}/g,(m,x)=>{const R=x.split(';;').map(r=>r.split('|').map(c=>c.trim()));return `<span class="scroll rw"><table class="tb"><thead><tr>${R[0].map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></span>`})};
const L='abcdefghijklmnopqrstuvwxyz';
const part=(p,lab)=>{
 if(p.k==='t')return `<p>${fmt(p.v)}</p>`;
 if(p.k==='h')return `<h4 class="sh">${fmt(p.v)}</h4>`;
 if(p.k==='r')return `<table class="rules"><tbody>${p.rows.map(r=>`<tr><th scope="row">${fmt(r[0])}</th><td>${fmt(r[1]||'')}</td></tr>`).join('')}</tbody></table>`;
 if(p.k==='e'){const n=p.steps.length;return `<div class="ex" data-n="1"><p class="et">${lab||'Ejemplo resuelto'}${p.t?' '+(/^\d/.test(p.t)?p.t:'· '+fmt(p.t)):''}</p>${p.q?`<div class="eq">${fmt(p.q)}</div>`:''}<ol class="ps">${p.steps.map((s,i)=>`<li${i?' hidden':''}>${fmt(s)}</li>`).join('')}</ol>${p.g?`<div class="gw">${plot(p.g,n>1)}</div>`:''}${p.a?`<p class="ea"${n>1?' hidden':''}><b>Resultado final:</b> ${fmt(p.a)}</p>`:''}${n>1?`<div class="eb"><button type="button" class="btn sm" data-step>Siguiente paso <span>(1 de ${n})</span></button><button type="button" class="lnk" data-every>${lab?'Ver toda la resolución':'Ver todo el ejemplo'}</button></div>`:''}</div>`}
 if(p.k==='x')return `<div class="px"><p class="pt">Para practicar</p>${p.t?`<p class="pc">${fmt(p.t)}</p>`:''}${p.items.length?`<ol class="its">${p.items.map((it,j)=>`<li><span class="il">${L[j]}.</span><div class="ie">${fmt(it[0])}</div><button type="button" class="sv" data-sol aria-expanded="false">Ver solución</button><div class="so" hidden>${fmt(it[1]||'')}</div></li>`).join('')}</ol><button type="button" class="lnk" data-sols>Mostrar todas las soluciones</button>`:''}</div>`;
 if(p.k==='tb')return `<div class="scroll"><table class="tb"><thead><tr>${p.rows[0].map(c=>`<th scope="col">${fmt(c)}</th>`).join('')}</tr></thead><tbody>${p.rows.slice(1).map(r=>`<tr>${r.map((c,i)=>i?`<td>${fmt(c)}</td>`:`<th scope="row">${fmt(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 if(p.k==='div')return `<div class="scroll">${dvTable(p)}</div><div class="eb"><button type="button" class="btn sm" data-dvc>Corregir</button><button type="button" class="lnk" data-dvs>Mostrar respuestas</button><span class="dvr" role="status"></span></div>`;
 return ''};
let curNote=store.get('mate-apunte')||'';
const notesBody=y=>{const N=y.notes,a=N.find(n=>n.id===curNote)||N[0],done=store.get('mate-ap-'+a.id)||[],pct=Math.round(done.length/a.secs.length*100);
 return `<div class="nl" role="group" aria-label="Elegí el apunte">${N.map(n=>{const d=(store.get('mate-ap-'+n.id)||[]).length;return `<button type="button" data-note="${n.id}" aria-pressed="${n===a}"><small>${esc(n.unit)}</small><b>${esc(n.title)}</b><span>${n.secs.length} temas${d?` · ${d} repasado${d>1?'s':''}`:''}</span></button>`}).join('')}</div>
 <article class="note"><header class="nh"><p class="hand">Material de apoyo · ${esc(y.name)}</p><h3>${esc(a.title)}</h3><p>${fmt(a.intro)}</p><div aria-hidden="true" class="prog"><i style="width:${pct}%"></i></div><div class="nbar"><span>Repasaste ${done.length} de ${a.secs.length} temas</span><button type="button" class="lnk" data-open="1">Abrir todos</button><button type="button" class="lnk" data-open="0">Cerrar todos</button></div></header>
 ${a.secs.map((s,i)=>`<details class="sec"${i===0?' open':''}><summary><span class="sn">${i+1}</span><span class="st">${fmt(s.t)}</span>${done.includes(i)?'<span class="ok">✓ repasado</span>':''}</summary><div class="sb">${s.parts.map(p=>part(p)).join('')}<label class="mk"><input type="checkbox" data-sec="${i}" data-ap="${a.id}"${done.includes(i)?' checked':''}> Ya repasé este tema</label></div></details>`).join('')}</article>`};
const mathify=el=>{if(window.renderMathInElement)try{renderMathInElement(el,{delimiters:[{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}};
const notesClick=e=>{if(e.target.closest('svg.plot'))return true;const t=e.target.closest('button');if(!t)return false;
 if(t.dataset.model){curEx=t.dataset.model;store.set('mate-modelo',curEx);render();const b=panel.querySelector(`[data-model="${curEx}"]`);if(b)b.focus();return true}
 if(t.hasAttribute('data-reset')){const f=t.closest('form');f.reset();f.classList.remove('done');f.querySelectorAll('fieldset.q').forEach(q=>{q.classList.remove('right','wrong');q.querySelector('.exp').hidden=true;q.querySelectorAll('label').forEach(l=>l.classList.remove('isok'));q.querySelectorAll('td').forEach(t=>t.className='')});f.querySelectorAll('.score,.ss').forEach(x=>x.textContent='');f.scrollIntoView({block:'start'});return true}
 if(t.hasAttribute('data-csec')){const sec=t.closest('.es'),qs=[...sec.querySelectorAll('fieldset.q')],r=grade(qs),s=sec.querySelector('.ss');s.innerHTML=`${stk(r.ok/qs.length,'excelente')}<span>En este tema: ${r.ok} de ${qs.length} bien${r.blank?` (${r.blank} sin responder)`:''}. ${msg(r.ok,qs.length)}</span>`;s.focus();return true}
 if(t.hasAttribute('data-rsec')){const sec=t.closest('.es');sec.querySelectorAll('input').forEach(i=>i.checked=false);sec.querySelectorAll('fieldset.q').forEach(q=>{q.classList.remove('right','wrong');q.querySelector('.exp').hidden=true;q.querySelectorAll('label').forEach(l=>l.classList.remove('isok'));q.querySelectorAll('td').forEach(t=>t.className='')});sec.querySelector('.ss').textContent='';sec.scrollIntoView({block:'start'});return true}
 if(t.dataset.note){curNote=t.dataset.note;store.set('mate-apunte',curNote);render();const b=panel.querySelector(`[data-note="${curNote}"]`);if(b)b.focus();return true}
 if(t.hasAttribute('data-step')||t.hasAttribute('data-every')){const ex=t.closest('.ex'),li=[...ex.querySelectorAll('.ps li')];const n=t.hasAttribute('data-every')?li.length:Math.min(li.length,+ex.dataset.n+1);ex.dataset.n=n;li.forEach((x,i)=>x.hidden=i>=n);ex.querySelectorAll('.gw [data-s]').forEach(g=>g.style.display=+g.dataset.s<=n?'':'none');const done=n>=li.length;const a=ex.querySelector('.ea');if(a)a.hidden=!done;if(done)ex.querySelector('.eb').remove();else ex.querySelector('[data-step] span').textContent=`(${n} de ${li.length})`;return true}
 if(t.hasAttribute('data-sol')){const s=t.nextElementSibling,o=s.hidden;s.hidden=!o;t.setAttribute('aria-expanded',String(o));t.textContent=o?'Ocultar':'Ver solución';return true}
 if(t.hasAttribute('data-sols')){const px=t.closest('.px'),show=t.textContent.startsWith('Mostrar');px.querySelectorAll('[data-sol]').forEach(b=>{b.nextElementSibling.hidden=!show;b.setAttribute('aria-expanded',String(show));b.textContent=show?'Ocultar':'Ver solución'});t.textContent=show?'Ocultar todas las soluciones':'Mostrar todas las soluciones';return true}
 if(t.dataset.open){const o=t.dataset.open==='1';panel.querySelectorAll('details.sec').forEach(d=>d.open=o);return true}
 if(t.hasAttribute('data-dvc')||t.hasAttribute('data-dvs')){const box=t.closest('.eb').previousElementSibling;let ok=0,all=0;box.querySelectorAll('[data-dv]').forEach(c=>{const want=c.dataset.dv==='1';if(t.hasAttribute('data-dvs'))c.checked=want;all++;const good=c.checked===want;if(good)ok++;c.parentElement.className=t.hasAttribute('data-dvs')?(want?'ok':''):(good?(want?'ok':''):'bad')});t.closest('.eb').querySelector('.dvr').textContent=t.hasAttribute('data-dvs')?'Estas son las respuestas correctas.':(ok===all?'¡Perfecto! Todo bien.':`Tenés ${ok} de ${all} casilleros bien. Revisá los marcados en rojo.`);return true}
 return false};

// ---- Modelos de evaluación (window.EX2): % id | título · @ tema · ? pregunta · + correcta · - incorrecta · = resolución ----
const parseExams=txt=>{const out=[];let m,sec,q;
 for(const raw of txt.split('\n')){const l=raw.trim();if(!l)continue;const k=l[0],v=l.slice(1).trim();
  if(k==='%'){const [id,title]=v.split('|').map(s=>s.trim());m={id,title,secs:[]};out.push(m)}
  else if(k==='@'){sec={t:v,qs:[]};m.secs.push(sec)}
  else if(k==='?'){q={q:v,opts:[],exp:''};sec.qs.push(q)}
  else if(k==='#'){q={q:v,opts:[],table:null,exp:''};sec.qs.push(q)}
  else if(k==='T')q.table=chk(v);
  else if(k==='+'||k==='-')q.opts.push({v,ok:k==='+'});
  else if(k==='=')q.exp=v}
 out.forEach(m=>{let n=0;m.secs.forEach(s=>s.qs.forEach(q=>{n++;let h=0;for(const c of m.id+n)h=(h*31+c.charCodeAt(0))>>>0;const o=q.opts;for(let i=o.length-1;i>0;i--){h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;const j=h%(i+1);[o[i],o[j]]=[o[j],o[i]]}}));m.n=n});
 return out};
let curEx=store.get('mate-modelo')||'';
// PDF para imprimir (sin respuestas) de cada modelo: pdf/modelos/<año>-anio-<título>.pdf, generados con genpdf/gen.js. Ids con PDF:
const EXPDF=new Set('p1 p2 p3 j1 j2 j3 m1 m2 m3 h1 h2 h3 c1 c2 c3 i1 i2 i3 q1 q2 q3'.split(' '));
const exPdf=(y,m)=>EXPDF.has(m.id)?`pdf/modelos/${y.n}-anio-${m.title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}.pdf`:'';
const examBody=y=>{const E=y.exams,m=E.find(e=>e.id===curEx)||E[0];let n=0;
 return `<div class="warn"><b>Importante:</b> estos modelos son para practicar. La evaluación real puede ser distinta: pueden cambiar los ejercicios, la cantidad y la forma de preguntar. Cuando acredites vas a tener que escribir todos los procedimientos, no solo elegir la respuesta.</div>
 <div class="nl" role="group" aria-label="Elegí el modelo">${E.map(e=>{const b=store.get('mate-nota-'+e.id);return `<button type="button" data-model="${e.id}" aria-pressed="${e===m}"><small>${esc(y.name)}</small><b>${esc(e.title)}</b><span>${e.n} preguntas${b!=null?` · mejor resultado ${b} de ${e.n}`:''}</span></button>`}).join('')}</div>
 <form class="exam" data-exam="${m.id}" novalidate><header class="nh"><p class="hand">Ponete a prueba</p><h3>${esc(m.title)}</h3><p>Resolvé cada ejercicio en una hoja, mostrando los procedimientos, y después marcá la opción que te dio. Podés corregir <b>tema por tema</b> con el botón que está al final de cada uno (ideal si solo tenés que acreditar algunos temas), o hacer el modelo completo y tocar <b>Corregir todo</b> al final.</p>${exPdf(y,m)?`<p class="dl"><a class="btn" href="${exPdf(y,m)}" download>Descargar el PDF para imprimir</a><span>Es el modelo solo, sin las respuestas.</span></p>`:''}</header>
 ${m.secs.map(s=>`<section class="es"><h4 class="sh">${fmt(s.t)}</h4>${s.qs.map(q=>{n++;const nm=m.id+'-'+n;if(q.table)return `<fieldset class="q qt"><legend><span class="il">${n}.</span> <span class="ie">${fmt(q.q)}</span></legend><div class="scroll" style="margin-top:12px">${dvTable(q.table)}</div><div class="exp" hidden><b>Respuesta correcta:</b> ${q.table.cols.map(c=>esc(c.n)+': '+(c.d.join(', ')||'ninguno')).join(' · ')}${q.exp?`<br>${fmt(q.exp)}`:''}</div></fieldset>`;return `<fieldset class="q"><legend><span class="il">${n}.</span> <span class="ie">${fmt(q.q)}</span></legend><div class="opts">${q.opts.map((o,j)=>`<label><input type="radio" name="${nm}" value="${j}" data-ok="${o.ok?1:0}"><span>${fmt(o.v)}</span></label>`).join('')}</div><div class="exp" hidden><b>Respuesta correcta:</b> ${fmt(q.opts.find(o=>o.ok).v)}${q.exp?`<br>${fmt(q.exp)}`:''}</div></fieldset>`}).join('')}<div class="eb"><button type="button" class="btn sm" data-csec>Corregir este tema</button><button type="button" class="lnk" data-rsec>Borrar este tema</button></div><p class="ss" role="status" tabindex="-1"></p></section>`).join('')}
 <div class="eb"><button type="submit" class="btn sm">Corregir todo</button><button type="button" class="lnk" data-reset>Empezar de nuevo</button></div><p class="score" role="status" tabindex="-1"></p></form>`};
const grade=qs=>{let ok=0,blank=0;
 qs.forEach(q=>{if(q.classList.contains('qt')){const ins=[...q.querySelectorAll('[data-dv]')];let good=true;ins.forEach(i=>{const w=i.dataset.dv==='1',g=i.checked===w;if(!g)good=false;i.parentElement.className=g?(w?'ok':''):'bad'});q.classList.remove('right','wrong');if(!ins.some(i=>i.checked))blank++;else if(good)ok++;q.classList.add(good&&ins.some(i=>i.checked)?'right':'wrong');q.querySelector('.exp').hidden=false;return}const c=q.querySelector('input:checked');q.classList.remove('right','wrong');q.querySelectorAll('label').forEach(l=>l.classList.toggle('isok',l.querySelector('input').dataset.ok==='1'));
  if(!c){blank++;q.classList.add('wrong')}else if(c.dataset.ok==='1'){ok++;q.classList.add('right')}else q.classList.add('wrong');q.querySelector('.exp').hidden=false});return{ok,blank}};
const stk=(p,top)=>`<img class="av rs" src="img/${p>=.7?top:p>=.4?'yopuedo':'pensando'}.webp" alt="" width="64" height="64">`;
const msg=(ok,tot)=>{const p=ok/tot;return p>=.7?'¡Muy bien!':p>=.4?'Vas bien. Repasá las preguntas en rojo y volvé a intentarlo.':'Conviene que repases este tema en la pestaña Aprendé y practicá.'};
const examSubmit=e=>{const f=e.target.closest('form.exam');if(!f)return false;e.preventDefault();const qs=[...f.querySelectorAll('fieldset.q')];const {ok,blank}=grade(qs);
 f.querySelectorAll('.es').forEach(sec=>{const q=[...sec.querySelectorAll('fieldset.q')],r=grade(q);sec.querySelector('.ss').textContent=`En este tema: ${r.ok} de ${q.length} bien.`});
 f.classList.add('done');const id=f.dataset.exam,b=store.get('mate-nota-'+id);if(b==null||ok>b)store.set('mate-nota-'+id,ok);
 const pct=ok/qs.length,s=f.querySelector('.score');s.innerHTML=`${stk(pct,'logramos')}<span>Tuviste ${ok} de ${qs.length} bien${blank?` (${blank} sin responder)`:''}. ${pct>=.7?'¡Muy bien! Estás bien preparado para acreditar.':pct>=.4?'Vas bien. Repasá los temas de las preguntas en rojo y volvé a intentarlo.':'Conviene que repases los temas en la pestaña Aprendé y practicá antes de volver a intentarlo.'}</span>`;s.focus();return true};
const notesChange=e=>{const c=e.target;if(c.matches('[data-dv]'))return true;if(!c.matches('[data-sec]'))return false;
 const k='mate-ap-'+c.dataset.ap,i=+c.dataset.sec;let d=store.get(k)||[];d=c.checked?[...new Set([...d,i])]:d.filter(x=>x!==i);store.set(k,d);
 const sum=c.closest('details').querySelector('summary'),ok=sum.querySelector('.ok');if(c.checked&&!ok)sum.insertAdjacentHTML('beforeend','<span class="ok">✓ repasado</span>');if(!c.checked&&ok)ok.remove();
 const n=panel.querySelectorAll('details.sec').length;panel.querySelector('.nh .prog i').style.width=Math.round(d.length/n*100)+'%';panel.querySelector('.nbar span').textContent=`Repasaste ${d.length} de ${n} temas`;
 const chip=panel.querySelector(`[data-note="${c.dataset.ap}"] span`);if(chip)chip.textContent=`${n} temas${d.length?` · ${d.length} repasado${d.length>1?'s':''}`:''}`;return true};
// ---- Materia pendiente (window.PEND). Mismo formato que los apuntes:
// # id | año | título | pdf sin respuestas (opcional) · > aclaración · ## Ejercicio (tema) · T:/TB:/R:/DIV: enunciado, que se ve siempre
// V: videos/p/<año>/<archivo>.mp4 | duración = video con la resolución (botón "Mirá el video"; al lado van .jpg y .vtt)
// E: (a, b, …) · Q: · P: pasos · G: gráfico · A: resultado = la resolución, que queda oculta hasta tocar "Ver cómo se resuelve"
const pendBody=m=>`<article class="note pend"><header class="nh"><p class="hand">${m.pdf?'Modelo de examen':'Examen de ejemplo'}</p><h3>${esc(m.title)}</h3>${m.intro?`<p>${fmt(m.intro)}</p>`:''}<p>Primero resolvé cada ejercicio en una hoja, sin mirar. Después tocá <b>Ver cómo se resuelve</b> y compará paso a paso.</p>${m.pdf?`<p class="dl"><a class="btn" href="${esc(m.pdf)}" download>Descargar el PDF para imprimir</a><span>Es el examen solo, sin las respuestas.</span></p>`:''}</header>
 ${m.secs.map((s,i)=>{const st=s.parts.filter(p=>p.k!=='e'),rs=s.parts.filter(p=>p.k==='e');return `<section class="pq"><h4><span class="sn">${i+1}</span><span>${fmt(s.t)}</span></h4>${st.map(p=>part(p)).join('')}${s.vid?`<button type="button" class="sv" data-pvid aria-expanded="false">▶ Mirá el video${s.vid.dur?` <small>(${esc(s.vid.dur)})</small>`:''}</button><div class="pvid" hidden>${(b=>`<video controls playsinline preload="none" poster="${esc(b)}.jpg"><source src="${esc(s.vid.src)}" type="video/mp4"><track kind="subtitles" srclang="es" label="Español" src="${esc(b)}.vtt"></video>`)(s.vid.src.replace(/\.mp4$/,''))}</div>`:''}${rs.length?`<button type="button" class="sv" data-how aria-expanded="false">Ver cómo se resuelve</button><div class="how" hidden>${rs.map(p=>part(p,'Resolución')).join('')}</div>`:''}</section>`}).join('')}</article>`;
const pendClick=e=>{const t=e.target.closest('button');if(!t)return false;
 if(t.hasAttribute('data-pvid')){const h=t.nextElementSibling,o=h.hidden;h.hidden=!o;t.setAttribute('aria-expanded',String(o));if(!o){const v=h.querySelector('video');if(v)v.pause()}return true}
 if(t.hasAttribute('data-how')){const h=t.nextElementSibling,o=h.hidden;h.hidden=!o;t.setAttribute('aria-expanded',String(o));t.textContent=o?'Ocultar la resolución':'Ver cómo se resuelve';return true}
 return notesClick(e)};
window.NOTES={pend:pendBody,pendClick,parse:parseNotes,body:notesBody,parseExams,exams:examBody,submit:examSubmit,click:notesClick,change:notesChange,mathify,init(o){panel=o.panel;render=o.render;window.__km=()=>mathify(panel);panel.addEventListener('submit',examSubmit)}};
})();
