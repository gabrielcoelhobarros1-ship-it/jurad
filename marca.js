/* JuRad: a morcega Eco (enxerga por ultrassom e tem asa de raio X), as paradas da trilha e o voo entre as lições. Não toca em questões nem no progresso. */
(function(){
const PEL='#FF7D66',PELE='#E85F49',ESC='#08303B',CIA='#7FE3EE',BR='#FFFFFF';
const st=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* asas com os ossos dos dedos à mostra, orelhas com ondas de eco, focinho curto */
const osso=(x1,y1,x2,y2,w=5)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#E9FCFF" stroke-width="${w}" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="${w*.85}" fill="#E9FCFF"/><circle cx="${x2}" cy="${y2}" r="${w*.75}" fill="#E9FCFF"/>`;
const espelho=g=>g+`<g transform="matrix(-1 0 0 1 256 0)">${g}</g>`;
const MINI=espelho(`<path d="M92 196C70 170 46 150 24 146C8 162 0 190 4 226C16 214 30 216 38 230C48 216 62 218 70 232C76 224 84 222 94 226Z" fill="#17798A"/>`+osso(76,186,25,157,7)+osso(25,157,13,208,6)+osso(25,157,42,212,6));
const ORELHA=`<path d="M122 104C112 60 82 22 46 16C24 13 14 30 17 56C22 98 44 132 74 146Z" fill="${PEL}"/><path d="M104 102C94 70 72 44 50 39C39 37 34 46 36 60C41 88 56 112 76 124Z" fill="${ESC}"/>${st('M52 66Q68 62 78 78',CIA,8)}${st('M64 92Q74 88 82 98',CIA,8)}`;
const CAB=`${espelho(ORELHA)}<path d="M128 78C188 78 224 112 224 158C224 206 182 238 128 238C74 238 32 206 32 158C32 112 68 78 128 78Z" fill="${PEL}"/><path d="M104 84Q112 60 122 76Q128 52 136 76Q146 60 152 84Z" fill="${PEL}"/><ellipse cx="60" cy="184" rx="14" ry="9" fill="${PELE}"/><ellipse cx="196" cy="184" rx="14" ry="9" fill="${PELE}"/>`;
const olho=(x,y=146,r=21)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ESC}"/><circle cx="${x+6}" cy="${y-7}" r="6.5" fill="${BR}"/>`;
const NAR=`<path d="M128 166C140 166 147 171 144 179C141 187 134 191 128 191C122 191 115 187 112 179C109 171 116 166 128 166Z" fill="${ESC}"/>`;
const presa=(x,y)=>`<path d="M${x-6} ${y}L${x} ${y+12}L${x+6} ${y}Z" fill="${BR}"/>`;
const SOR=st('M104 206Q128 224 152 206',ESC,7)+presa(114,210)+presa(142,210);
const F={
 neutro:CAB+olho(88)+olho(168)+NAR+SOR,
 mini:CAB+olho(86,150,25)+olho(170,150,25)+NAR+st('M106 208Q128 224 150 208',ESC,8),
 acertou:CAB+st('M68 154Q88 128 108 154',ESC,11)+st('M148 154Q168 128 188 154',ESC,11)+NAR+`<path d="M98 202H158Q154 229 128 229Q102 229 98 202Z" fill="${ESC}"/>`+presa(112,202)+presa(144,202),
 errou:CAB+olho(88,152)+olho(168,152)+st('M66 130L98 120',ESC,8)+st('M190 130L158 120',ESC,8)+NAR+st('M108 218Q128 203 148 218',ESC,7),
 piscou:CAB+olho(88)+st('M148 150Q168 134 188 150',ESC,11)+NAR+SOR,
 surpreso:CAB+olho(88,146,23)+olho(168,146,23)+NAR+`<ellipse cx="128" cy="214" rx="10" ry="12" fill="${ESC}"/>`,
 sono:CAB+st('M68 146Q88 164 108 146',ESC,10)+st('M148 146Q168 164 188 146',ESC,10)+NAR+st('M116 212H140',ESC,7),
 lupa:CAB+olho(88)+olho(168)+NAR+SOR+`<circle cx="168" cy="148" r="36" fill="${CIA}" opacity=".28"/><circle cx="168" cy="148" r="36" fill="none" stroke="${CIA}" stroke-width="10"/>`+st('M194 176L222 208',CIA,14)
};
/* voo: asas translúcidas com os ossos dos dedos à mostra */
const ASA=`<path d="M96 116C78 92 62 62 40 44C18 58 4 96 4 142C16 132 28 134 36 150C44 138 56 140 64 156C72 144 86 146 96 158Z" fill="#2B8FA0" stroke="${CIA}" stroke-width="4" stroke-linejoin="round"/>${osso(92,122,62,88,7)}${osso(62,88,42,54,6)}${osso(42,54,24,88)}${osso(24,88,10,126,4)}${osso(42,54,38,98)}${osso(38,98,37,138,4)}${osso(42,54,56,104)}${osso(56,104,65,144,4)}`;
const voo=k=>`${ASA}<g transform="matrix(-1 0 0 1 256 0)">${ASA}</g><ellipse cx="128" cy="164" rx="30" ry="40" fill="${PELE}"/><g transform="translate(55 6) scale(.57)">${F[k]}</g>`;
const N={neutro:voo('neutro'),feliz:voo('acertou')};
F.marca=MINI+`<g transform="translate(23 0) scale(.82)">${F.mini}</g>`;
const svg=(g,s,c)=>'<svg class="'+(c||'')+'" viewBox="0 0 256 256" width="'+s+'" height="'+s+'" aria-hidden="true">'+g+'</svg>';
const face=(k,s)=>svg(F[k]||F.neutro,s,'pato');
const nave=k=>'<svg viewBox="0 0 256 226" aria-hidden="true">'+N[k||'neutro']+'</svg>';
/* parada com o ícone do tema e uma onda de eco em volta */
function planet(icon,col,edge,state,i){
 const lock=state==='lock',f=lock?'#17424e':col,e=lock?'#12343d':edge;
 let s='<svg viewBox="-12 -8 104 100" aria-hidden="true">';
 if(i%3===1)s+=st('M-6 22A50 50 0 0 0 -6 60','#A9E6EE',4)+st('M86 22A50 50 0 0 1 86 60','#A9E6EE',4);
 s+='<circle cx="40" cy="41" r="37" fill="'+(lock?'#23606e':BR)+'" opacity="'+(lock?1:.92)+'"/><circle cx="40" cy="41" r="34" fill="'+e+'"/><circle cx="40" cy="38" r="31" fill="'+f+'"/>';
 s+='<g transform="translate(8.8 7.8) scale(.78)"'+(lock?' opacity=".45"':'')+'>'+icon+'</g>';
 if(state==='done')s+='<circle cx="70" cy="70" r="14" fill="'+PEL+'" stroke="'+ESC+'" stroke-width="3"/>'+st('M63.5 70.5l4.5 4.5 8.5-9',ESC,3.6);
 return s+'</svg>';
}
/* rota e viagem */
const NS='http://www.w3.org/2000/svg';let raf=0;
const calm=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function pts(sp){const o=sp.getBoundingClientRect();return [...sp.querySelectorAll('.node')].map(n=>{const r=n.getBoundingClientRect();return {id:n.dataset.les,n,x:r.left-o.left+r.width/2,y:r.top-o.top+r.height*.49,r:r.height*.37}})}
const seg=(a,b,m)=>{const h=(b.y-a.y)*.5;return (m?'M'+a.x.toFixed(1)+' '+a.y.toFixed(1):'')+'C'+a.x.toFixed(1)+' '+(a.y+h).toFixed(1)+' '+b.x.toFixed(1)+' '+(b.y-h).toFixed(1)+' '+b.x.toFixed(1)+' '+b.y.toFixed(1)};
const mk=(d,c)=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class',c);return p};
const LIFT=34;
function put(sh,x,y,r,tilt){sh.style.transform='translate('+(x-42).toFixed(1)+'px,'+(y-r-LIFT-37).toFixed(1)+'px) rotate('+(tilt||0).toFixed(1)+'deg)'}
/* sp = área da trilha; at = lição onde a nave está; from = de onde ela sai (ou nada) */
function route(sp,at,from,done,arrive){
 cancelAnimationFrame(raf);
 const P=pts(sp);if(!P.length)return;
 const old=sp.querySelector('.rota');if(old)old.remove();
 const g=document.createElementNS(NS,'svg');g.setAttribute('class','rota');g.setAttribute('aria-hidden','true');sp.prepend(g);
 const ia=P.findIndex(p=>p.id===at),fi=P.findIndex(p=>p.id===from);
 for(let i=0;i<P.length-1;i++){const d=done(P[i].id)&&(done(P[i+1].id)||i+1===ia)&&!(fi>=0&&i>=Math.min(fi,ia)&&i<Math.max(fi,ia));g.append(mk(seg(P[i],P[i+1],1),d?'feito':'')) }
 const sh=sp.querySelector('.nave');if(!sh)return;
 const A=P[ia<0?P.length-1:ia];sh.hidden=false;
 if(fi<0||fi===ia||calm()){put(sh,A.x,A.y,A.r);sp.classList.remove('voando');if(fi>=0&&fi!==ia&&arrive)arrive(false);return}
 const st=Math.sign(ia-fi);let d='';for(let i=fi;i!==ia;i+=st)d+=seg(P[i],P[i+st],i===fi);
 const tr=mk(d,'rastro');g.append(tr);const len=tr.getTotalLength();tr.style.strokeDasharray=len;tr.style.strokeDashoffset=len;
 const R0=P[fi].r,dur=Math.min(3200,1500+len*1.6),top=()=>sp.getBoundingClientRect().top+scrollY;
 sp.classList.add('voando');let t0=0,vx=0,px=P[fi].x;put(sh,P[fi].x,P[fi].y,R0);
 const y0=Math.max(0,top()+P[fi].y-innerHeight*.45);scrollTo(0,y0);
 let hold=true;const let_go=()=>{hold=false};addEventListener('wheel',let_go,{once:true,passive:true});addEventListener('touchmove',let_go,{once:true,passive:true});
 function step(t){
  if(!sh.isConnected)return;
  if(!t0)t0=t+350;const k=Math.max(0,Math.min(1,(t-t0)/dur)),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  const q=tr.getPointAtLength(len*e),r=R0+(A.r-R0)*e,bob=Math.sin(k*Math.PI)*10;
  vx=vx*.8+(q.x-px)*.2;px=q.x;put(sh,q.x,q.y-bob,r,Math.max(-16,Math.min(16,vx*7)));
  tr.style.strokeDashoffset=len*(1-e);
  if(hold)scrollTo(0,Math.max(0,top()+q.y-innerHeight*.45));
  if(k<1)raf=requestAnimationFrame(step);else{put(sh,A.x,A.y,A.r);sp.classList.remove('voando');sp.classList.add('chegou');removeEventListener('wheel',let_go);removeEventListener('touchmove',let_go);if(arrive)arrive(true)}
 }
 raf=requestAnimationFrame(step);
}
window.PATO={face,nave,planet,route,calm};
})();
