/* JuRad: ilustrações esquemáticas autorais de raio X e ultrassom (320 x 240). Não são exames reais. */
(function(){
const D={},CAP={};
/* ---------- base ---------- */
const DEF=`<defs><filter id="jb1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1"/></filter><filter id="jb3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2"/></filter><filter id="jb8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="jgr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .8  0 0 0 0 .8  0 0 0 0 .8  .5 .5 0 0 -.38"/></filter>
<filter id="jsp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".16 .34" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 .75  0 0 0 0 .78  0 0 0 0 .8  1.5 1.2 0 0 -.95"/></filter>
<clipPath id="jfan"><path d="M130 8Q160 16 190 8L304 196Q236 236 160 236Q84 236 16 196Z"/></clipPath>
<linearGradient id="jsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".95"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient></defs>`;
const g=(o,s)=>`<g ${o}>${s}</g>`;
const pa=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const ln=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const elp=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const B1='filter="url(#jb1)"',B3='filter="url(#jb3)"',B8='filter="url(#jb8)"';
const AC='#ffd15c',CI='#7fe3ee';
/* rótulo e seta */
const tag=(x,y,t,c=AC,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Rubik,system-ui,sans-serif" font-weight="600" font-size="12" fill="${c}" stroke="#04141a" stroke-width="3" paint-order="stroke">${t}</text>`;
const num=(x,y,t,c=AC)=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><text x="${x}" y="${y+4.4}" text-anchor="middle" font-family="Rubik,system-ui,sans-serif" font-weight="700" font-size="12" fill="#08303b">${t}</text>`;
const seta=(x1,y1,x2,y2,c=AC)=>{const a=Math.atan2(y2-y1,x2-x1),p=(d)=>`${(x2-7*Math.cos(a+d)).toFixed(1)} ${(y2-7*Math.sin(a+d)).toFixed(1)}`;return ln(`M${x1} ${y1}L${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}`,c,2.4)};
const cal=(x1,y1,x2,y2,c=AC)=>{const m=(x,y)=>`M${x-4} ${y}H${x+4}M${x} ${y-4}V${y+4}`;return ln(`M${x1} ${y1}L${x2} ${y2}`,c,1.4,'stroke-dasharray="2 4"')+ln(m(x1,y1)+m(x2,y2),c,2)};
const dois=(a,b)=>`<g transform="scale(.5) translate(0 120)">${a}</g><g transform="translate(160 0) scale(.5) translate(0 120)">${b}</g>`;
/* ---------- raio X de tórax ---------- */
const PD='M150 46C128 40 104 52 92 78C78 108 72 146 72 186Q100 164 138 178C146 160 146 128 142 104C141 84 146 64 150 46Z',
      PE='M170 46C192 40 216 52 228 78C242 108 248 146 248 190Q224 172 204 184C214 160 196 132 180 118C174 100 174 66 170 46Z';
const costelas=()=>{let s='';for(let i=0;i<8;i++){const y=58+i*17,w=34+Math.min(i,5)*9;s+=ln(`M152 ${y}Q${150-w} ${y-8} ${132-w*1.02} ${y+30}`,'#cfdadd',5,'opacity=".26"')+ln(`M168 ${y}Q${170+w} ${y-8} ${188+w*1.02} ${y+30}`,'#cfdadd',5,'opacity=".26"')}return s};
const vasos=(sem)=>{let s='';const v=(x,y,k,n)=>{for(let i=0;i<n;i++){const a=(-1.1+i*2.2/(n-1)),L=46+((i*7)%3)*8;s+=ln(`M${x} ${y}q${k*L*.4} ${Math.sin(a)*L*.3} ${k*L*Math.cos(a*.7)} ${Math.sin(a)*L}`,'#cfdadd',1.8,'opacity=".34"')}};if(sem!=='d')v(140,120,-1,7);if(sem!=='e')v(184,122,1,7);return s};
function cxr(o={}){
 const cx=o.desvio||0,cor=o.coracao||`M150 104C140 116 128 140 130 176Q160 196 206 186C216 170 206 140 184 122Q172 108 172 92L150 92Z`;
 let s=DEF+`<rect width="320" height="240" fill="#050708"/>`;
 let b=pa('M126 0V26C96 36 56 44 46 74C36 110 40 180 46 240H274C280 180 284 110 274 74C264 44 224 36 194 26V0Z','#59656a',B3)+pa('M20 70Q44 40 80 40L52 150Q20 130 8 110ZM300 70Q276 40 240 40L268 150Q300 130 312 110Z','#4a555a',B3);
 b+=g(B1,pa(o.pd||PD,'#0d1316')+pa(o.pe||PE,'#0d1316'))+vasos(o.semvaso);
 b+=pa('M62 240V190Q100 162 140 178Q160 190 204 184Q230 170 258 194V240Z',o.abd||'#8e9a9e',B1);
 if(o.pre)b+=o.pre;
 b+=g(B1,pa(cor,'#a3afb3',`transform="translate(${cx} 0)"`)+pa('M150 40H170V104H150Z','#87949a',`transform="translate(${cx} 0)"`));
 b+=ln('M160 0V236','#c3ced1',17,'opacity=".28"')+ln('M160 4V236','#dfe8ea',17,'opacity=".16" stroke-dasharray="9 4" stroke-linecap="butt"');
 b+=ln(`M${160+cx*.7} 6L${159+cx} 84`,'#141b1e',10,'opacity=".9"')+ln(`M${159+cx} 84L${144+cx} 102M${159+cx} 84L${178+cx} 100`,'#1a2225',6,'opacity=".85"');
 b+=elp(142+cx,112,8,13,'#aebabd',B3)+elp(182+cx,106,8,12,'#aebabd',B3)+pa(`M170 74q12 2 10 14q-2 8 -10 10Z`,'#a3afb3',B1+` transform="translate(${cx} 0)"`);
 b+=costelas()+ln('M150 48Q112 30 74 52M170 48Q208 30 246 52','#dbe5e7',7,'opacity=".6"');
 if(o.pos)b+=o.pos;
 s+=b+`<rect width="320" height="240" filter="url(#jgr)" opacity=".16"/>`;
 if(!o.semlado)s+=tag(300,24,'E','#fff')+tag(20,24,'D','#fff');
 return s+(o.lab||'')}
const nuvem=(p,c='#c3ced1',o=.6)=>g(`${B3} opacity="${o}"`,p.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''));
D.rxnormal=()=>cxr();
D.rxmapa=()=>cxr({lab:num(160,44,1)+num(144,100,2)+num(190,86,3)+num(126,122,4)+num(196,118,4)+num(178,158,5)+num(104,180,6)+num(80,176,7)});
D.rxict=()=>cxr({lab:cal(130,164,212,164)+cal(74,196,247,196,CI)+tag(170,154,'A')+tag(160,212,'B',CI)});
D.rxcardio=()=>cxr({coracao:'M150 100C128 112 106 140 108 178Q160 202 236 190C240 164 220 132 186 116Q174 106 172 92L150 92Z'});
D.rxptx=()=>cxr({semvaso:'e',pe:PE,pre:pa('M172 66C196 70 208 92 212 122C216 146 212 166 204 182C196 160 194 134 180 118Z','#39454a',B1)+ln('M178 62C202 70 212 96 216 124C219 150 214 168 206 182','#e8f2f4',1.8)});
D.rxhiper=()=>cxr({desvio:-20,semvaso:'e',pe:'M168 44C196 34 226 48 240 76C254 108 262 160 260 214Q226 214 196 206C190 170 174 130 166 110Z',pre:pa('M168 92C182 96 188 110 184 128C180 140 172 140 168 132Z','#7f8c91',B1)});
D.rxderrame=()=>cxr({pre:pa('M56 206V140C72 160 98 172 142 174V190Q100 184 56 206Z','#a4b0b4',B1)+ln('M66 146C78 162 100 172 134 174','#c3ced1',1.6,B1)});
D.rxmacico=()=>cxr({desvio:16,pd:'M0 0',pre:pa('M150 46C128 40 104 52 92 78C78 108 66 150 60 206Q110 190 150 200V60Z','#a4b0b4',B1)});
D.rxconsol=()=>cxr({pos:nuvem([[108,132,18],[122,142,18],[98,146,15],[116,158,14],[130,128,12]])+ln('M136 132L112 142M124 137L118 150M118 140L104 138','#1b2326',2.4,'opacity=".9"')});
D.rxlobomedio=()=>cxr({pos:nuvem([[120,158,16],[132,166,16],[136,150,13],[108,164,12]],'#aebabd',.95)+pa('M126 140Q118 160 124 180L150 184V140Z','#a9b5b9',B3)});
D.rxedema=()=>cxr({coracao:'M150 100C132 112 114 140 116 178Q160 200 226 188C232 164 214 134 186 116Q174 106 172 92L150 92Z',pos:nuvem([[126,108,17],[112,122,18],[118,140,16],[202,104,17],[214,120,18],[212,140,16]],'#c3ced1',.5)+[...Array(5)].map((_,i)=>ln(`M${75-i*.4} ${150+i*6}h9M${246+i*.3} ${150+i*6}h-9`,'#e6eff1',1.3)).join('')+pa('M62 204V168Q80 184 112 180V196ZM258 204V172Q240 188 214 184V200Z','#a4b0b4',B1)});
D.rxatel=()=>cxr({desvio:-9,pre:pa('M148 42C128 38 106 50 94 76L92 82Q122 92 146 112Z','#b7c3c6',B1)+ln('M93 80Q124 86 146 110','#e6eff1',1.6)});
D.rxnodulo=()=>cxr({pos:`<circle cx="214" cy="94" r="10" fill="#c9d4d7" ${B1}/>`});
D.rxdpoc=()=>cxr({coracao:'M152 100C146 120 142 160 144 200Q160 208 182 204C188 170 180 130 172 92L152 92Z',pd:'M150 40C126 32 96 44 84 74C68 110 62 160 62 206Q100 202 142 206C146 160 146 128 142 104C141 84 146 64 150 40Z',pe:'M170 40C194 32 224 44 236 74C252 110 258 160 258 206Q220 202 184 206C188 160 180 132 176 118C174 100 174 66 170 40Z',pre:pa('M52 240V206H268V240Z','#8e9a9e',B1)});
D.rxpneumoperitonio=()=>cxr({pre:pa('M74 190Q102 166 138 181Q104 176 78 199Z','#0a0e10')+ln('M73 188Q102 163 139 179','#dbe5e7',2.2)});
const tubo=(d)=>ln(d,'#eef6f7',4.4,'opacity=".9"')+ln(d,'#3a464a',1.6);
D.rxtubook=()=>cxr({pos:tubo('M160 0L160 52')+ln('M118 0Q116 40 140 60Q149 74 149 92','#fff',2.4),lab:cal(172,52,172,84)+tag(205,72,'3 a 7 cm')+seta(110,104,145,94,CI)+tag(92,110,'CVC',CI)});
D.rxtubosel=()=>cxr({pos:tubo('M160 0L159 82L146 100L136 114'),semvaso:'e',pre:pa(PE,'#7f8c91','opacity=".75" '+B1),lab:seta(98,96,130,112)});
D.rxsonda=()=>cxr({pos:ln('M160 0V84L146 102L128 140L112 168','#fff',2.4),lab:seta(80,150,106,166)});
/* densidades */
D.densidades=()=>{const c=[['Ar','#07090a'],['Gordura','#3c4548'],['Água','#7d898d'],['Osso','#ced8da'],['Metal','#ffffff']];return DEF+`<rect width="320" height="240" fill="#0b2a33"/>`+c.map(([t,f],i)=>`<rect x="${14+i*60}" y="62" width="52" height="96" rx="8" fill="${f}" stroke="#7fe3ee" stroke-width="1.5"/>`+tag(40+i*60,182,t,'#fff')).join('')+tag(14,40,'Absorve menos raio X','#7fe3ee','start')+tag(306,40,'Absorve mais','#7fe3ee','end')+seta(150,36,214,36,CI)};
D.silhueta=()=>cxr({lab:num(118,160,1)+num(212,150,2)+num(100,184,3)+num(224,186,4)});
/* ---------- raio X de abdome ---------- */
function abd(inner,lab=''){return DEF+`<rect width="320" height="240" fill="#050708"/>`+pa('M74 0C58 60 56 150 64 240H256C264 150 262 60 246 0Z','#59656a',B3)+pa('M88 0Q90 40 120 44Q150 34 158 0Z','#87949a',B3+' opacity=".8"')+ln('M160 0V176','#c3ced1',20,'opacity=".42" stroke-linecap="butt"')+ln('M160 0V176','#e6eff1',20,'opacity=".25" stroke-dasharray="15 4" stroke-linecap="butt"')+g(B1,pa('M160 178L140 172Q104 156 80 176Q84 216 112 232L128 240H192L208 232Q236 216 240 176Q216 156 180 172Z','#aab6ba','opacity=".55"')+elp(130,234,14,10,'#59656a')+elp(190,234,14,10,'#59656a'))+inner+`<rect width="320" height="240" filter="url(#jgr)" opacity=".16"/>`+tag(300,24,'E','#fff')+tag(20,24,'D','#fff')+lab}
const gas=(x,y,rx,ry,r=0)=>elp(x,y,rx,ry,'#10181b',B1+` transform="rotate(${r} ${x} ${y})" opacity=".92"`);
D.abnormal=()=>abd(gas(208,34,22,13,-15)+gas(82,150,11,18)+gas(80,110,9,13)+gas(236,96,9,15)+gas(238,136,8,14)+gas(160,216,11,8)+gas(150,96,9,5)+gas(176,118,8,5));
const alca=(x1,x2,y,h)=>{let s=`<rect x="${x1}" y="${y}" width="${x2-x1}" height="${h}" rx="${h/2}" fill="#10181b" stroke="#a3afb3" stroke-width="1.6" ${B1}/>`;for(let x=x1+h*.45;x<x2-h*.35;x+=6.5)s+=ln(`M${x} ${y+1}V${y+h-1}`,'#b7c3c6',1.3,'opacity=".75"');return s};
D.abdelgado=()=>abd(alca(96,214,56,25)+alca(108,228,86,26)+alca(92,206,117,25)+alca(112,222,147,24));
D.abcolon=()=>{const h=(x1,y1,x2,y2,w)=>ln(`M${x1} ${y1}L${x2} ${y2}`,'#a3afb3',w+3,B1)+ln(`M${x1} ${y1}L${x2} ${y2}`,'#10181b',w);let s=h(86,170,84,72,34)+h(100,56,222,56,30)+h(238,74,240,140,28);[[72,96],[72,124],[72,150]].forEach(([x,y])=>s+=ln(`M${x-4} ${y}h14`,'#a3afb3',3));[[92,110],[92,138]].forEach(([x,y])=>s+=ln(`M${x+8} ${y}h-13`,'#a3afb3',3));[130,166,200].forEach(x=>s+=ln(`M${x} 42v12M${x+16} 71v-12`,'#a3afb3',3));return abd(s)};
D.abvolvo=()=>abd(g(B1,pa('M196 214C130 200 84 130 96 70C104 34 150 24 164 56C178 26 226 36 232 76C240 130 224 186 196 214Z','#10181b','stroke="#a3afb3" stroke-width="3"')+ln('M196 212C178 160 166 110 164 56','#c3ced1',5)));
D.abrigler=()=>{let s=pa('M78 20Q160 -6 242 20L250 150Q160 190 70 150Z','#20292d',B3+' opacity=".85"');[[120,80,46,18,-12],[194,74,42,17,14],[156,122,50,18,0],[108,124,24,15,20]].forEach(([x,y,a,b,r])=>s+=elp(x,y,a,b,'#0c1214',`stroke="#eef6f7" stroke-width="3" transform="rotate(${r} ${x} ${y})"`));return abd(s)};
D.abcalculo=()=>abd(gas(208,34,20,12,-15)+gas(82,150,10,16)+elp(118,92,20,34,'#8e9a9e',B3+' transform="rotate(14 118 92)" opacity=".8"')+elp(202,88,20,34,'#8e9a9e',B3+' transform="rotate(-14 202 88)" opacity=".8"')+elp(196,142,4,6,'#fff')+`<circle cx="120" cy="222" r="4" fill="#eef6f7"/><circle cx="120" cy="222" r="1.4" fill="#59656a"/>`,num(214,142,1)+num(102,222,2));
/* ---------- ossos ---------- */
const OS='#cfdadd',OE='#7d898d',CT='#f3f9fa';
const osso=(d,x='')=>pa(d,OS,`stroke="${CT}" stroke-width="2.6" stroke-linejoin="round" ${x}`)+'';
const filme=(s,lab='')=>DEF+`<rect width="320" height="240" fill="#050708"/>`+s+`<rect width="320" height="240" filter="url(#jgr)" opacity=".16"/>`+lab;
const longo=(x,y,w,h,r=0,meio='')=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M${-w*.72} ${-h/2}Q0 ${-h/2-8} ${w*.72} ${-h/2}Q${w*.5} ${-h*.3} ${w*.44} ${-h*.18}V${h*.18}Q${w*.5} ${h*.3} ${w*.72} ${h/2}Q0 ${h/2+8} ${-w*.72} ${h/2}Q${-w*.5} ${h*.3} ${-w*.44} ${h*.18}V${-h*.18}Q${-w*.5} ${-h*.3} ${-w*.72} ${-h/2}Z" fill="${OS}" stroke="${CT}" stroke-width="2.4"/><rect x="${-w*.2}" y="${-h*.26}" width="${w*.4}" height="${h*.52}" rx="5" fill="#6d797d"/>${meio}</g>`;
const quebra=d=>ln(d,'#0a0f11',4);
D.fratipos=()=>filme(longo(48,112,34,150,0,quebra('M-20 0H20'))+longo(122,112,34,150,0,quebra('M-19 14L19 -14'))+longo(196,112,34,150,0,quebra('M-18 22Q-4 12 2 -2T18 -24'))+longo(270,112,34,150,0,quebra('M-20 -20L4 -4L-20 18M4 -4L20 -14M4 -4L20 14')),['Transversa','Oblíqua','Espiral','Cominutiva'].map((t,i)=>tag(48+i*74,220,t,'#fff')).join(''));
D.punhonormal=()=>filme(pa('M0 98Q100 78 190 86Q260 88 320 70V178Q250 176 190 170Q100 176 0 170Z','#2b3437',B3)+osso('M0 112L128 104Q150 98 164 104Q170 126 164 142Q146 146 128 140L0 138Z')+osso('M170 106Q184 100 192 112Q194 132 178 142Q170 138 170 106Z')+osso('M198 106Q216 98 222 118Q222 138 200 142Q192 126 198 106Z')+osso('M226 110L320 88V104L230 134Z'),tag(60,206,'Rádio','#fff')+tag(214,206,'Carpo','#fff'));
D.colles=()=>filme(pa('M0 98Q100 78 160 72Q240 40 320 40V160Q250 170 190 172Q100 176 0 170Z','#2b3437',B3)+osso('M0 112L116 106L122 118L112 128L118 139L0 138Z')+g('transform="translate(0 -16) rotate(-20 140 122)"',osso('M124 106Q150 98 164 104Q170 126 164 142Q146 146 122 141L130 126Z')+osso('M170 106Q184 100 192 112Q194 132 178 142Q170 138 170 106Z')+osso('M198 106Q216 98 222 118Q222 138 200 142Q192 126 198 106Z')+osso('M226 110L320 96V112L230 134Z')),tag(60,86,'Dorsal','#fff')+tag(60,206,'Volar','#fff')+seta(146,190,128,146));
D.cotovelo=()=>filme(pa('M70 0H190V110H320V210H120Q70 200 74 120Z','#2b3437',B3)+osso('M104 0H140L144 96Q164 112 158 136Q138 154 114 142Q96 124 104 96Z')+osso('M172 116Q184 114 186 124L320 132V152L188 146Q170 146 168 134Z')+osso('M110 158Q140 168 170 152L320 160V180H150Q112 184 100 160Z')+pa('M146 56Q176 60 158 100L146 98Z','#080c0e','opacity=".95" '+B1)+pa('M100 62Q82 74 98 104Z','#080c0e','opacity=".95" '+B1),seta(210,64,172,76)+seta(40,84,86,84)+tag(228,58,'Vela','#ffd15c','start'));
const pelve=(q='')=>filme(pa('M20 0H300V240H20Z','#2b3437',B3)+osso('M160 40L122 20Q70 0 44 40Q50 84 86 100Q74 124 96 142Q112 168 150 160V150Q124 146 122 128Q136 110 150 108L160 100Z')+g('transform="matrix(-1 0 0 1 320 0)"',osso('M160 40L122 20Q70 0 44 40Q50 84 86 100Q74 124 96 142Q112 168 150 160V150Q124 146 122 128Q136 110 150 108L160 100Z'))+g('transform="matrix(-1 0 0 1 320 0)"',osso('M66 240L60 156Q44 146 48 128Q56 118 66 130L84 122Q80 102 98 98Q116 100 116 120Q110 138 94 136L84 160L88 240Z'))+q);
D.quadrilnormal=()=>pelve(osso('M66 240L60 156Q44 146 48 128Q56 118 66 130L84 122Q80 102 98 98Q116 100 116 120Q110 138 94 136L84 160L88 240Z')+ln('M86 170Q92 142 122 146L142 144','#7fe3ee',2.4,'stroke-dasharray="5 5"'));
D.colofemur=()=>pelve(osso('M84 118Q80 102 98 98Q116 100 116 120Q110 138 96 136Z')+g('transform="translate(-4 -14)"',osso('M66 254L60 156Q44 146 48 128Q56 118 66 130L80 126L88 140L84 160L88 254Z'))+ln('M80 158Q84 138 96 132M112 148Q126 148 142 144','#ffd15c',2.4,'stroke-dasharray="5 5"'));
D.weber=()=>{const t=(x,q,l)=>`<g transform="translate(${x} 0)">${osso('M-16 20H18V120Q26 132 24 150L16 152Q14 136 -16 136Z')}${osso('M-34 20H-24V120L-20 152Q-28 170 -34 154L-36 120Z')}${osso('M-18 142H12Q18 166 8 178H-14Q-22 164 -18 142Z')}${quebra(q)}${tag(-6,214,l,'#fff')}</g>`;return filme(t(66,'M-40 150L-18 144','Weber A')+t(168,'M-40 142L-20 124','Weber B')+t(272,'M-40 88L-20 74','Weber C')+ln('M16 138H304','#7fe3ee',1.4,'stroke-dasharray="4 5"'),tag(80,234,'linha: sindesmose','#7fe3ee'))};
D.salter=()=>{const o=(i,q,x=0)=>`<g transform="translate(${36+i*62} 0)"><path d="M-12 50H12V110Q14 120 24 128H-24Q-14 120 -12 110Z" fill="${OS}" stroke="${CT}" stroke-width="2"/><path d="M-24 ${138-x}H24Q26 ${156-x} 14 ${160-x}H-14Q-26 ${156-x} -24 ${138-x}Z" fill="${OS}" stroke="${CT}" stroke-width="2"/>${ln(q,'#ff7d66',3.4)}${tag(0,196,['I','II','III','IV','V'][i],'#fff')}</g>`;return filme(o(0,'M-26 133H26')+o(1,'M-26 133H8L18 108')+o(2,'M-26 133H2V162')+o(3,'M8 98L2 133V162')+o(4,'M-24 124V142M24 124V142M-26 133H26',7),tag(160,30,'Fise: a faixa escura entre os dois blocos','#7fe3ee'))};
D.joelho=()=>filme(pa('M60 0H200L230 100L214 240H90L70 110Z','#2b3437',B3)+osso('M92 0H132L144 74Q160 96 144 116Q118 130 96 112Q84 92 92 70Z')+osso('M90 132H156L142 160L136 240H104L102 160Z')+osso('M168 56Q186 60 182 94Q172 100 166 88Z')+pa('M140 20Q172 20 176 50H140Z','#59656a',B1)+pa('M134 6Q168 6 176 20H138Z','#12191c',B1)+ln('M138 20H176','#fff',2),seta(236,24,184,20)+tag(240,42,'Nível','#ffd15c','start')+tag(240,56,'gordura-líquido','#ffd15c','middle'));
/* ---------- ultrassom ---------- */
function us(inner,o={}){return DEF+`<rect width="320" height="240" fill="#04080a"/><g clip-path="url(#jfan)"><rect width="320" height="240" fill="${o.f||'#3b4346'}"/>${inner}<rect width="320" height="240" filter="url(#jsp)" opacity="${o.sp||.42}" style="mix-blend-mode:overlay"/><rect width="320" height="240" filter="url(#jgr)" opacity=".2"/>${o.sobre||''}</g>`+(o.lab||'')}
const cisto=(x,y,rx,ry,o='')=>elp(x,y,rx,ry,'#04080a',`stroke="#aab6ba" stroke-width="2" ${o}`);
const reforco=(x,y,w,h=70)=>pa(`M${x-w} ${y}L${x+w} ${y}L${x+w*1.25} ${y+h}L${x-w*1.25} ${y+h}Z`,'#dfe8ea',B3+' opacity=".42"');
const sombra=(x,y,w,h=100)=>pa(`M${x-w} ${y}H${x+w}L${x+w*1.35} ${y+h}H${x-w*1.35}Z`,'url(#jsh)',B1);
D.usartefatos=()=>us(reforco(96,128,24)+cisto(96,104,28,26)+sombra(226,104,18,136)+ln('M208 104Q226 88 244 104','#fff',6,B1),{lab:num(96,104,1)+num(96,172,2)+num(226,80,3,CI)+num(228,168,4,CI)});
D.usecog=()=>us(cisto(88,144,24,22)+elp(130,112,24,20,'#23292c',B1)+elp(192,112,24,20,'#7d898d',B1)+elp(232,144,24,22,'#dfe8ea',B1),{f:'#565f63',lab:['Anecoico','Hipo','Iso a hiper','Hiper'].map((t,i)=>tag([88,130,192,232][i],[186,152,152,186][i],t,'#fff')).join('')});
/* útero sagital */
const UT='M62 128C56 84 100 58 150 64C196 70 222 96 238 124L272 150Q282 166 268 176L238 170C196 178 176 182 142 178C100 176 66 164 62 128Z';
const EN='M92 122C108 104 150 106 184 124L232 146Q206 152 178 146C144 144 104 146 92 122Z';
const utero=(o={})=>pa('M120 20Q160 34 200 20L226 60Q160 74 94 56Z','#04080a',B1+` opacity="${o.bex===0?0:1}"`)+pa(o.ut||UT,o.uf||'#6c777b',B1)+(o.semend?'':pa(o.en||EN,o.ef||'#c3ced1',B1))+(o.x||'');
D.uteronormal=()=>us(utero(),{f:'#474f52'});
D.uterotri=()=>us(utero({en:'M88 122C108 98 152 102 190 124L232 146Q206 154 178 150C140 150 100 150 88 122Z',ef:'#30383b',x:ln('M88 122C108 98 152 102 190 124L232 146M88 122C100 150 140 150 178 150L232 146M90 122C120 122 160 126 232 146','#e6eff1',2.4,B1)}),{f:'#474f52'});
D.uteroespesso=()=>us(utero({en:'M78 122C96 82 160 88 196 118L234 146Q206 160 176 160C130 162 86 160 78 122Z',ef:'#b7c3c6',x:elp(120,118,5,4,'#30383b')+elp(150,132,6,4,'#30383b')+elp(138,108,4,3,'#30383b')+elp(166,122,4,3,'#30383b')}),{f:'#474f52',lab:cal(140,92,138,158)});
D.uterodiu=()=>us(utero({x:sombra(140,124,32,90)+ln('M108 122H176M112 116V130','#fff',4)}),{f:'#474f52'});
const mio=(x,y,r)=>sombra(x,y+r*.6,r*.6,60)+`<circle cx="${x}" cy="${y}" r="${r}" fill="#3a4346" stroke="#8e9a9e" stroke-width="2" ${B1}/>`+ln(`M${x-r*.5} ${y-r*.2}q${r*.4} ${-r*.4} ${r} 0M${x-r*.5} ${y+r*.3}q${r*.5} ${-r*.3} ${r} 0`,'#7d898d',1.6,'opacity=".8"');
D.miomaintra=()=>us(utero({x:mio(96,154,18)}),{f:'#474f52'});
D.miomasub=()=>us(utero({ut:'M56 128C50 78 100 52 150 58C200 64 226 94 240 122L272 150Q282 166 268 176L238 172C196 186 176 190 142 186C94 184 60 170 56 128Z',en:'M80 122C100 88 160 92 192 120L234 146Q206 158 178 156C140 160 90 158 80 122Z',x:mio(140,132,22)}),{f:'#474f52'});
D.miomasubser=()=>us(utero({x:mio(140,58,22)}),{f:'#474f52'});
/* mapa FIGO: corte coronal esquemático */
D.figo=()=>{const m=(x,y,r,t)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff7d66" stroke="#08303b" stroke-width="2"/>`+`<text x="${x}" y="${y+5}" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="700" font-size="13" fill="#08303b">${t}</text>`;return `<rect width="320" height="240" fill="#0b2a33"/>`+pa('M160 26C222 22 268 48 262 92C256 128 206 150 194 184L190 232H130L126 184C114 150 64 128 58 92C52 48 98 22 160 26Z','#2b8fa0','stroke="#a9e6ee" stroke-width="3"')+pa('M160 72Q206 58 226 76Q194 100 172 146L166 232H154L148 146Q126 100 94 76Q114 58 160 72Z','#08303b')+ln('M160 74V84','#ff7d66',4)+m(160,94,11,0)+m(196,72,12,1)+m(184,122,13,2)+m(128,56,10,3)+m(82,96,12,4)+m(228,44,13,5)+m(262,104,14,6)+ln('M58 74L38 62','#ff7d66',5)+m(28,56,14,7)+m(134,206,11,8)};
D.adenomiose=()=>us(utero({ut:'M48 128C40 66 96 40 152 48C208 56 232 92 244 122L274 150Q284 166 270 176L240 176C196 198 170 204 138 200C84 198 50 176 48 128Z',en:'M96 134C112 118 150 122 184 134L232 150Q206 154 178 152C144 152 108 152 96 134Z',x:[92,112,132,152,172].map(x=>sombra(x,60,3,76)).join('')+[[88,96],[116,82],[146,92],[128,104],[168,100],[76,122],[104,112]].map(([x,y])=>elp(x,y,3.4,2.8,'#04080a')).join('')+ln('M104 132L96 118M126 128L122 114M150 126L152 112M172 130L180 118','#dfe8ea',2.4,B1)}),{f:'#474f52'});
/* ovários */
const ov=(x,y,rx,ry,f='#6c777b')=>elp(x,y,rx,ry,f,B1);
D.ovnormal=()=>us(ov(160,126,58,38)+cisto(140,118,13,12)+cisto(176,112,8,7)+cisto(184,134,9,8)+cisto(154,142,7,6)+cisto(124,136,6,5));
D.ovpol=()=>us(ov(160,126,76,50)+[...Array(17)].map((_,i)=>{const a=i/17*6.283;return cisto(+(160+Math.cos(a)*62).toFixed(1),+(126+Math.sin(a)*38).toFixed(1),6.4,6)}).join('')+[[134,112],[186,114],[146,142],[176,142],[160,106]].map(([x,y])=>cisto(x,y,5,5)).join('')+elp(160,126,18,12,'#8e9a9e',B3));
D.cistosimples=()=>us(reforco(160,158,44)+ov(178,146,60,34)+cisto(156,116,52,46));
D.hemorragico=()=>us(reforco(160,160,42)+ov(180,146,60,34)+cisto(156,116,52,46)+ln('M108 108Q134 118 150 92T204 96M112 134Q142 126 152 144T200 132M132 80Q146 110 138 156M176 76Q168 112 186 150M110 120Q150 112 206 118','#9aa6aa',1.1));
D.endometrioma=()=>us(reforco(160,160,42)+ov(180,146,60,34)+elp(156,116,54,48,'#5b666a','stroke="#aab6ba" stroke-width="3"')+[[112,96],[206,128]].map(([x,y])=>elp(x,y,3.4,2.4,'#fff')).join(''),{sp:.16});
D.dermoide=()=>us(ov(176,146,60,34)+elp(156,118,58,50,'#4a5457','stroke="#aab6ba" stroke-width="2.4"')+sombra(138,122,28,110)+elp(138,110,30,24,'#f3f9fa',B1)+ln('M176 92l14 5M184 106l16 3M180 122l18 -2M176 136l16 5M192 100l10 8','#f3f9fa',1.8));
D.suspeito=()=>us(cisto(158,122,78,62)+ln('M118 74Q136 120 116 170M176 62Q168 100 196 128T222 150','#8e9a9e',4,B1)+pa('M82 132Q104 116 118 132Q138 134 128 152Q116 172 98 162Q82 156 82 132Z','#8e9a9e',B1)+pa('M212 92Q194 92 196 106Q188 118 204 120Q218 122 224 108Z','#8e9a9e',B1),{sobre:[[100,142],[112,152],[94,154],[206,106]].map(([x,y],i)=>elp(x,y,5,2.6,i%2?'#3d7bff':'#ff4a3d',`transform="rotate(${i*40} ${x} ${y})"`)).join('')});
D.hidro=()=>us(ov(66,140,26,20)+ln('M96 98C140 70 212 84 218 124C222 158 170 168 128 150','#aab6ba',35)+ln('M96 98C140 70 212 84 218 124C222 158 170 168 128 150','#04080a',31)+ln('M166 82L170 98M198 142L188 132','#aab6ba',4));
D.torcao=()=>us(ov(150,120,82,56,'#8e9a9e')+[...Array(11)].map((_,i)=>{const a=i/11*6.283;return cisto(+(150+Math.cos(a)*68).toFixed(1),+(120+Math.sin(a)*43).toFixed(1),6,5.4)}).join('')+`<circle cx="254" cy="150" r="20" fill="#59656a" stroke="#aab6ba" stroke-width="3"/><circle cx="254" cy="150" r="12" fill="none" stroke="#e6eff1" stroke-width="3"/><circle cx="254" cy="150" r="5" fill="#04080a"/>`+pa('M40 190Q120 214 200 198V240H40Z','#04080a',B1),{lab:seta(284,112,264,134)});
/* gestação inicial */
const saco=(x,y,rx,ry)=>elp(x,y,rx+7,ry+7,'#dfe8ea',B1)+elp(x,y,rx,ry,'#04080a');
const vv=(x,y,r=8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#04080a" stroke="#f3f9fa" stroke-width="2.6"/>`;
D.saco5=()=>us(utero({x:saco(136,120,13,10)+vv(138,121,4.5)}),{f:'#474f52'});
D.sacogrande=()=>us(saco(160,122,74,54)+vv(118,108,12)+pa('M140 152Q146 138 160 142Q176 136 182 148Q186 160 168 164Q148 166 140 152Z','#c3ced1',B1)+ln('M122 148Q150 102 198 134Q210 170 168 172Q128 174 122 148','#aab6ba',1.3),{f:'#5b666a',lab:num(98,92,1)+num(162,153,2)+num(204,132,3)+num(230,170,4)});
D.sacovazio=()=>us(saco(160,122,80,58),{f:'#5b666a',lab:cal(82,122,238,122)});
D.ccn=()=>us(saco(160,122,104,66)+pa('M86 128C82 98 118 88 140 106C156 100 196 100 216 112Q236 124 224 140C200 152 160 152 140 146C112 160 88 152 86 128Z','#aab6ba',B1)+ln('M150 146l-6 16M190 148l10 12M160 108l12 -12','#aab6ba',6,B1),{f:'#5b666a',lab:cal(86,126,228,126)});
const perfil=(tn)=>us(elp(160,130,140,90,'#04080a')+pa('M52 128C52 82 92 58 124 72C146 82 152 100 156 112C200 106 256 116 270 140Q276 172 240 176L150 172C126 172 118 164 108 166C92 170 82 166 82 156L72 154L74 144L62 142Z','#8e9a9e',B1)+ln('M76 132L90 128','#fff',3.4)+pa(`M126 73C148 82 154 100 158 111Q200 105 236 112L238 ${112-tn}Q196 ${103-tn} 164 ${108-tn}C158 94 148 ${76-tn*.4} 126 73Z`,'#04080a')+ln(`M126 72C148 ${76-tn*.4} 158 92 164 ${108-tn}Q196 ${103-tn} 238 ${112-tn}`,'#f3f9fa',2.2)+ln('M156 112Q200 106 238 113','#f3f9fa',2.2),{f:'#59656a',lab:cal(186,104-tn,186,107)});
D.tnnormal=()=>perfil(7);D.tnaum=()=>perfil(20);
D.ectopica=()=>us(utero({ut:'M30 128C26 92 60 72 100 76C134 80 150 100 158 120L172 140Q178 154 164 158L140 156C120 162 104 164 86 162C52 160 34 152 30 128Z',en:'M54 120C68 108 96 110 118 122L148 138Q128 142 112 138C88 138 62 138 54 120Z',bex:0})+elp(226,118,26,24,'#dfe8ea',B1)+elp(226,118,13,11,'#04080a')+vv(227,119,4.5)+ov(262,162,26,17)+cisto(268,164,9,8)+pa('M60 196Q160 176 262 196V240H60Z','#23292c',B1),{f:'#474f52',lab:num(92,122,1)+num(254,94,2)+num(160,212,3)});
D.mola=()=>us(pa('M40 120C40 50 110 30 164 34C226 38 284 72 280 130C276 190 220 214 160 212C96 212 40 190 40 120Z','#8e9a9e',B1)+[...Array(95)].map((_,i)=>{const a=i*2.4,r=Math.sqrt(i/95);return elp(+(160+Math.cos(a)*r*104).toFixed(1),+(122+Math.sin(a)*r*76).toFixed(1),2.6+(i*7%5)*.8,2.4+(i*5%4)*.8,'#04080a')}).join(''));
const gem=l=>us(elp(160,120,140,94,'#04080a')+pa('M20 180Q90 150 160 156Q230 150 300 180V240H20Z','#9aa6aa',B1)+(l?pa('M134 162Q156 142 158 104H162Q164 142 186 162Z','#9aa6aa',B1)+ln('M160 24V110','#dfe8ea',3.4):ln('M160 24V158','#dfe8ea',1.6)),{lab:l?tag(160,204,'λ'):tag(160,204,'T')});
D.lambda=()=>gem(1);D.sinalt=()=>gem(0);
/* 2º e 3º trimestres */
D.dbp=()=>us(elp(160,124,112,76,'#4a5457','stroke="#f3f9fa" stroke-width="5"')+ln('M52 124H128M196 124H268','#e6eff1',2)+`<rect x="104" y="116" width="24" height="16" fill="#04080a" stroke="#e6eff1" stroke-width="2"/>`+elp(158,112,17,10,'#30383b')+elp(158,136,17,10,'#30383b')+ln('M222 98Q244 124 222 150','#e6eff1',3),{f:'#59656a',lab:cal(160,46,160,199)+num(116,150,1)+num(180,104,2)+num(74,110,3)});
D.abdfetal=()=>us(`<circle cx="160" cy="124" r="84" fill="#737e82" stroke="#c3ced1" stroke-width="3"/>`+`<circle cx="160" cy="194" r="9" fill="#fff"/><circle cx="142" cy="196" r="5" fill="#fff"/><circle cx="178" cy="196" r="5" fill="#fff"/>`+elp(112,120,20,15,'#04080a')+ln('M172 62Q172 92 184 104Q198 112 192 128','#04080a',7),{f:'#474f52',lab:num(112,120,1)+num(204,112,2)+num(160,170,3)});
D.femur=()=>us(sombra(160,122,74,110)+ln('M88 128Q160 114 232 126','#fff',9,B1)+elp(84,130,9,10,'#dfe8ea')+elp(238,128,9,10,'#dfe8ea'),{lab:cal(90,108,232,106)});
/* placenta e colo: sagital suprapúbico esquemático */
const colo=(pl,x='')=>us(pa('M0 0H320V120Q250 80 180 96Q120 92 0 116Z','#04080a','opacity="0"')+elp(90,110,108,92,'#04080a',`stroke="#8e9a9e" stroke-width="14"`)+pa('M176 108Q196 100 276 116Q290 136 274 152Q200 160 172 146Z','#7d898d',B1)+ln('M184 127Q230 124 276 134','#04080a',2.4)+elp(68,86,44,36,'#4a5457','stroke="#dfe8ea" stroke-width="4"')+pl+x,{f:'#474f52',lab:''});
D.plnormal=()=>colo(pa('M20 60Q50 8 120 20Q160 30 176 60Q150 56 120 48Q60 40 20 60Z','#9aa6aa',B1),'').replace(/$/,num(186,112,1)+tag(100,18,'placenta','#7fe3ee'));
D.plprevia=()=>colo(pa('M190 82Q206 128 186 168Q150 204 92 200Q130 178 152 146Q168 114 170 72Z','#9aa6aa',B1),'')+num(196,127,1)+tag(118,194,'placenta','#7fe3ee');
D.plbaixa=()=>colo(pa('M182 146Q150 204 78 202Q130 178 152 148Q166 140 182 146Z','#9aa6aa',B1),'')+num(188,122,1)+tag(106,194,'placenta','#7fe3ee')+cal(200,128,190,152);
D.colonormal=()=>us(pa('M10 40H140Q156 90 140 150H10Z','#04080a',B1)+pa('M136 62Q200 50 288 76Q304 120 282 158Q200 168 132 146Z','#7d898d',B1)+ln('M150 108Q216 102 284 114','#23292c',5)+ln('M150 108Q216 102 284 114','#dfe8ea',1.4),{f:'#474f52',lab:cal(148,107,284,114)});
D.colocurto=()=>us(pa('M10 40H140L214 106L140 160H10Z','#04080a',B1)+pa('M140 44Q200 50 288 76Q304 120 282 158Q200 178 136 170L214 108Z','#7d898d',B1)+ln('M214 107L284 114','#23292c',5)+ln('M214 107L284 114','#dfe8ea',1.4),{f:'#474f52',lab:cal(214,107,284,114)+seta(120,196,160,140)});
D.ila=()=>{const b=(x,y,h)=>pa(`M${x-34} ${y}Q${x} ${y-14} ${x+34} ${y}V${y+h}Q${x} ${y+h+12} ${x-34} ${y+h}Z`,'#04141a','stroke="#7fe3ee" stroke-width="2"')+cal(x,y,x,y+h);return `<rect width="320" height="240" fill="#0b2a33"/>`+elp(160,120,140,112,'#2b8fa0','stroke="#a9e6ee" stroke-width="3"')+ln('M160 8V232M20 120H300','#e9fcff',1.6,'stroke-dasharray="6 6"')+b(98,42,46)+b(222,46,38)+b(98,142,40)+b(222,140,52)+['Q1','Q2','Q3','Q4'].map((t,i)=>tag([42,278,42,278][i],[108,108,144,144][i],t,'#fff')).join('')};
const onda=f=>{let d='';for(let i=0;i<4;i++){const x=20+i*72;d+=`${i?'L':'M'}${x} ${f===0?112:f===1?150:176}L${x+12} 44Q${x+20} 58 ${x+30} ${f===0?88:f===1?148:146}L${x+(f===2?34:40)} ${f===0?98:f===1?150:152}L${x+72} ${f===0?112:f===1?150:176}`}return `<rect width="320" height="240" fill="#04080a"/>`+pa(d+`L308 150L20 150Z`,'#c3ced1','opacity=".55"')+ln(d,'#f3f9fa',2.4)+ln('M12 150H312','#7fe3ee',1.8)+tag(300,168,'0','#7fe3ee')+tag(30,226,'Artéria umbilical, Doppler pulsado','#7fe3ee','start')};
D.dopnormal=()=>onda(0);D.dopzero=()=>onda(1);D.doprev=()=>onda(2);
D.fossapost=()=>us(elp(160,124,118,80,'#4a5457','stroke="#f3f9fa" stroke-width="5"')+pa('M216 90Q262 100 264 124Q262 148 216 160Q232 124 216 90Z','#04080a')+elp(212,106,20,17,'#8e9a9e',B1)+elp(212,142,20,17,'#8e9a9e',B1)+elp(216,124,10,8,'#dfe8ea')+pa('M96 142Q124 132 162 146Q172 156 156 160Q118 160 96 142Z','#04080a')+elp(142,152,13,5,'#f3f9fa')+ln('M50 124H120','#e6eff1',2),{f:'#59656a',lab:cal(230,124,266,124)+num(212,176,1)+num(120,164,2)});
D.acretismo=()=>us(pa('M40 0H280V46Q160 66 40 46Z','#04080a',B1)+pa('M20 46Q160 66 300 46V130Q160 158 20 130Z','#8e9a9e',B1)+[[90,84,16,9],[142,96,22,11],[204,86,18,12],[176,70,10,6],[118,70,9,6],[240,100,12,8]].map(([x,y,a,b],i)=>elp(x,y,a,b,'#04080a',`transform="rotate(${i*25} ${x} ${y})"`)).join('')+pa('M20 142Q160 170 300 142V240H20Z','#04080a',B1),{sobre:ln('M70 50q6 -8 12 0M130 56q6 -8 14 0M186 56q8 -8 14 0','#ff4a3d',4)+ln('M100 54q6 6 12 0M160 58q6 6 12 0','#3d7bff',4),lab:tag(160,26,'bexiga','#7fe3ee')});
/* abdome e pequenas partes */
const VB='M92 88Q120 58 176 76Q228 96 236 124Q232 152 190 146Q128 142 100 122Q84 108 92 88Z';
D.vbcalculo=()=>us(reforco(140,140,24,60)+pa(VB,'#04080a','stroke="#aab6ba" stroke-width="3"')+sombra(196,138,14,100)+elp(196,134,14,9,'#fff',B1),{f:'#565f63'});
D.colecistite=()=>us(pa(VB,'#23292c','stroke="#dfe8ea" stroke-width="17"')+pa(VB,'#04080a','stroke="#59656a" stroke-width="9"')+pa(VB,'#04080a')+ln('M88 150Q150 176 220 172','#04080a',7,B1)+sombra(110,110,12,120)+elp(110,106,13,9,'#fff',B1),{f:'#565f63',lab:cal(170,60,168,77)});
const rim=(p)=>us(pa('M58 122C58 76 112 58 164 60C222 62 264 86 264 122C264 162 220 180 160 180C102 180 58 164 58 122Z','#59656a',B1)+pa('M102 122C110 98 212 98 222 122C212 146 110 146 102 122Z','#dfe8ea',B1)+p,{f:'#7d898d'});
D.rimnormal=()=>rim('');
D.rimhidro=()=>rim(pa('M104 122C96 104 118 92 128 106C136 90 156 88 162 104C172 86 196 90 200 106C220 98 228 110 220 122C230 138 212 148 200 138C194 156 172 154 164 142C152 158 134 152 130 138C114 150 98 140 104 122Z','#04080a','stroke="#aab6ba" stroke-width="2"'));
D.tireoide=()=>us(pa('M40 70Q160 40 280 70V96Q160 74 40 96Z','#59656a',B1)+pa('M52 116Q100 84 146 108L144 150Q96 176 58 150ZM268 116Q220 84 174 108L176 150Q224 176 262 150Z','#aab6ba',B1)+`<path d="M142 116Q160 104 178 116V148Q160 160 142 148Z" fill="#04080a"/>`+pa('M92 108Q106 102 110 112L114 126L108 138L112 150Q98 158 90 148L84 134L90 122Z','#23292c',B1)+[[98,122],[102,134],[96,142],[104,116]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')+cisto(222,132,17,14),{f:'#474f52',lab:num(66,136,1)+num(222,132,2,CI)+tag(160,136,'T','#fff')});
/* versões sem o rótulo que entregaria a resposta: o app usa até a pessoa confirmar */
const semTexto=k=>()=>D[k]().replace(/<text[^>]*>(λ|T|3 a 7 cm|CVC|Nível|gordura-líquido)<\/text>/g,'');
for(const k of ['lambda','sinalt','rxtubook','joelho'])D[k+'_q']=semTexto(k);
/* ---------- registro ---------- */
const RX=/^(rx|ab|fra|punho|colles|cotovelo|quadril|colofemur|weber|salter|joelho|dens|silhueta)/;
window.DRAWX=D;
window.JUCAP=k=>(k=String(k).replace(/_q$/,''),1)&&/^(densidades|figo|ila|salter)$/.test(k)?'Desenho esquemático':/^dop/.test(k)?'Ilustração esquemática, Doppler espectral':RX.test(k)&&k!=='abdfetal'?'Ilustração esquemática, raio X':'Ilustração esquemática, ultrassom';
})();
