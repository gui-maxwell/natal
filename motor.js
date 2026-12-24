/* ===== O que dá para ajustar sem mexer no resto ===== */
const CFG = {
  senha: '2606',
  namoro: '2015-06-26',
  entrega: '2026-12-25',      // dia da entrega: muda a conta de dias
  revisao: false,             // atalhos de revisão, só para testes
  chave: 'nosso-natal-v1'
};
/* ===== Cores e desenho ===== */
const BR='#2A1408',CR='#FFF6DC',RED='#FF4B26',PK='#FF9EC2',YE='#FFAE12',GR='#2FA55A',TL='#6BDDD3',VI='#3A2BE0',WN='#8E1240';
const HEART='M0 34C-5.5 34-9.9 30.7-16.4 25.2C-34 11-46-2.2-46-18.6C-46-34-34.5-43.8-21.4-43.8C-12-43.8-4.4-39.4 0-31.8C4.4-39.4 12-43.8 21.4-43.8C34.5-43.8 46-34 46-18.6C46-2.2 34 11 16.4 25.2C9.9 30.7 5.5 34 0 34Z';
/* o mesmo coração como contorno em pixels, para virar máscara */
const HN=HEART.match(/-?[\d.]+/g).map(Number);
const heartPath=(x,y,s)=>{const p=HN.map((n,i)=>((i%2?y:x)+n*s).toFixed(1));let d=`M${p[0]} ${p[1]}`;for(let i=2;i<p.length;i+=6)d+=`C${p.slice(i,i+6).join(' ')}`;return d+'Z'};
const svg=(w,h,b,a='')=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true" ${a}>${b}</svg>`;
const heart=(x,y,s,f,a='')=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${f}" d="${HEART}" ${a}/>`;
function face(x,y,s=1,c=BR,e='shut',ck=''){
  const eyes={shut:'<path d="M-15-3q4-5 8 0M7-3q4-5 8 0"/>',open:`<g class="eyes" fill="${c}" stroke="none"><ellipse cx="-11" cy="-4" rx="3.300" ry="4.200"/><ellipse cx="11" cy="-4" rx="3.300" ry="4.200"/>${c===CR?'':`<g fill="${CR}"><circle cx="-12" cy="-5.600" r="1.300"/><circle cx="10" cy="-5.600" r="1.300"/></g>`}</g>`,wink:`<path d="M7-3q4-5 8 0"/><ellipse cx="-11" cy="-4" rx="3.300" ry="4.200" fill="${c}" stroke="none"/>${c===CR?'':`<circle cx="-12" cy="-5.600" r="1.300" fill="${CR}" stroke="none"/>`}`,ugh:'<path d="M-15-7l7 4-7 4M15-7l-7 4 7 4"/>',wow:`<g fill="${c}" stroke="none"><circle cx="-11" cy="-5" r="3.6"/><circle cx="11" cy="-5" r="3.6"/></g>`}[e];
  const m=e==='ugh'?'<path d="M-7 9q3.500-6 7 0t7 0"/>':e==='wow'?`<ellipse cy="7" rx="4" ry="5" fill="${c}" stroke="none"/>`:'<path d="M-7 4q7 8 14 0"/>';
  return `<g class="face" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ck?`<g fill="${ck}" stroke="none"><ellipse cx="-19" cy="5" rx="5" ry="3.500"/><ellipse cx="19" cy="5" rx="5" ry="3.500"/></g>`:''}<g class="olh">${eyes}</g>${m}</g>`;
}
const LEAF='M0 0C-5-6-15-13-14-22C-13-30-4-31 0-25C4-31 13-30 14-22C15-13 5-6 0 0Z';
const clover=(n,f,fc,stem=true,e='open')=>(stem?`<path d="M0 0q3 26-6 46" fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round"/>`:'')+Array.from({length:n},(_,i)=>`<path transform="rotate(${n===4?45+i*90:i*120})" fill="${f}" d="${LEAF}"/>`).join('')+`<circle r="13" fill="${f}"/>`+face(0,1,.62,fc,e);
function star(x,y,r,f){let p='';for(let i=0;i<10;i++){const R=i%2?r*.48:r;p+=`${(x+R*Math.sin(Math.PI*i/5)).toFixed(1)},${(y-R*Math.cos(Math.PI*i/5)).toFixed(1)} `}return `<polygon points="${p}" fill="${f}" stroke="${f}" stroke-width="${r*.22}" stroke-linejoin="round"/>`}
function sym(k,x,y,s,f){
  if(k==='star')return star(x,y,s,f);
  const t=`transform="translate(${x} ${y}) scale(${s/12})"`;
  if(k==='bolt')return `<path ${t} d="M3-13L-8 2H-1L-3 13 8-3H1Z" fill="${f}" stroke="${f}" stroke-width="2" stroke-linejoin="round"/>`;
  if(k==='wave')return `<path ${t} d="M-11-4q5.500-7 11 0t11 0M-11 5q5.500-7 11 0t11 0" fill="none" stroke="${f}" stroke-width="4" stroke-linecap="round"/>`;
  return `<path ${t} d="M0-12L10 0 0 12-10 0Z" fill="${f}" stroke="${f}" stroke-width="2" stroke-linejoin="round"/>`;
}
/* tons de sombra e luz de cada cor: é o que dá volume sem sair do chapado */
const DARK={[RED]:'#D63614',[YE]:'#E48F00',[PK]:'#EC7DA8',[VI]:'#2A1EB4',[TL]:'#45BFB4',[CR]:'#E6D4A4',[GR]:'#1F8445'};
const LITE={[RED]:'#FF7E60',[YE]:'#FFCB62',[PK]:'#FFC6DB',[VI]:'#6457F5',[TL]:'#A8F0E9',[CR]:'#FFFFFF',[GR]:'#5CC97F'};
let UID=0;
/* presente: caixa e tampa em grupos separados, para poder abrir */
function gift(g,e){
  const {w,h,f,rb,fc,tag}=g,m=w/2,id='gf'+(++UID),D=DARK[f],L=LITE[f],rd=DARK[rb];
  const laco=s=>`<path d="M${m} ${-h-8}C${m+s*8} ${-h-32} ${m+s*34} ${-h-36} ${m+s*33} ${-h-20}C${m+s*32} ${-h-8} ${m+s*14} ${-h-6} ${m} ${-h-8}Z" fill="${rb}"/><path d="M${m+s*8} ${-h-12}C${m+s*13} ${-h-23} ${m+s*25} ${-h-26} ${m+s*25} ${-h-19}C${m+s*24} ${-h-13} ${m+s*14} ${-h-11} ${m+s*8} ${-h-12}Z" fill="${rd}"/>`;
  return `<g transform="translate(8 ${h+40})"><g class="box"><clipPath id="${id}"><rect y="${-h}" width="${w}" height="${h}" rx="13"/></clipPath><rect y="${-h}" width="${w}" height="${h}" rx="13" fill="${f}"/><g clip-path="url(#${id})"><path d="M${w-13} ${-h}h20v${h+4}H-4v-12h${w-3}q8 0 8-9z" fill="${D}"/><rect y="${-h}" width="${w}" height="22" fill="${D}"/></g><path d="M9 ${-h+34}v${h*.24}" stroke="${L}" stroke-width="6" stroke-linecap="round"/><path d="M${m-8} ${-h+8}h16v28l-8-7-8 7z" fill="${rb}"/><rect x="4" y="${-h+2}" width="${w-8}" height="11" rx="5.500" fill="${BR}" opacity=".55"/>${face(tag?w*.4:m,-h*.3,1.06,fc,e||g.e,D)}</g><g class="lid fbb"><g fill="${rb}">${laco(-1)}${laco(1)}</g><rect x="-7" y="${-h-8}" width="${w+14}" height="24" rx="10" fill="${f}"/><path d="M-7 ${-h+5}v1q0 10 10 10h${w-6}q10 0 10-10v-1q-3 4-10 4H3q-7 0-10-4z" fill="${D}"/><path d="M4 ${-h-1}h${w*.22}" stroke="${L}" stroke-width="5" stroke-linecap="round"/><rect x="${m-8}" y="${-h-8}" width="16" height="24" fill="${rb}"/><rect x="${m-8}" y="${-h+9}" width="16" height="7" fill="${rd}"/><rect x="${m-9}" y="${-h-15}" width="18" height="13" rx="6" fill="${rb}"/><path d="M${m-3} ${-h-11}h5" stroke="${LITE[rb]}" stroke-width="3.500" stroke-linecap="round"/></g>${tag?`<g transform="translate(${w-14} ${-h+36})"><g class="tag"><path d="M0-15V-24" stroke="${BR}" stroke-width="2"/><rect x="-14" y="-15" width="29" height="36" rx="8" fill="${DARK[CR]}"/><rect x="-15" y="-16" width="28" height="35" rx="8" fill="${CR}"/><circle cx="-1" cy="-9" r="2.500" fill="${BR}"/>${sym(tag,-1,6,8,BR)}</g></g>`:''}</g>`;
}
/* enfeites: bola com sombra, brilho e ganchinho */
const bola=(f,b)=>`<path d="M-3-17a3.500 3.500 0 1 1 6 0" fill="none" stroke="#C97F00" stroke-width="1.700"/><rect x="-4.500" y="-17" width="9" height="6" rx="2" fill="#F2B632"/><path d="M1.500-17H3q1.500 0 1.500 2v2q0 2-1.500 2H1.500z" fill="#D9941A"/><circle r="13" fill="${f}"/><path d="M9.200-9.200A13 13 0 0 1-9.200 9.200A16.500 16.500 0 0 0 9.200-9.200Z" fill="${DARK[f]}"/><path d="M-10-2.500a10 10 0 0 1 4-5.500" fill="none" stroke="${LITE[f]}" stroke-width="2.300" stroke-linecap="round"/>${b}`;
const ORN={
  moon:bola(VI,`<path d="M2.500-8.200A8.300 8.300 0 1 0 8.300 3.600 6.800 6.800 0 0 1 2.500-8.200Z" fill="${DARK[YE]}" transform="translate(-.6 1.500)"/><path d="M2.500-8.200A8.300 8.300 0 1 0 8.300 3.600 6.800 6.800 0 0 1 2.500-8.200Z" fill="${YE}" transform="translate(-.6 .3)"/><g transform="translate(5.300 -4.200)">${star(0,0,2,CR)}</g>`),
  pot:bola(YE,`<path d="M-9.300-.6h3M6.300-.6h3" stroke="${BR}" stroke-width="2.600" stroke-linecap="round"/><path d="M-7-2.500H7V2.500Q7 8 1.500 8H-1.500Q-7 8-7 2.500Z" fill="${RED}"/><path d="M7-2.500V2.500Q7 8 1.500 8H0Q4.500 7.500 4.500 2.500V-2.500Z" fill="${DARK[RED]}"/><rect x="-8" y="-4.300" width="16" height="3.200" rx="1.600" fill="${LITE[RED]}"/><path d="M-6-4.500Q0-9.500 6-4.500Z" fill="${RED}"/><circle cy="-8" r="1.500" fill="${BR}"/><path d="M-3.300 2.300q1-1.100 2 0M1.300 2.300q1-1.100 2 0M-1.400 4.300q1.400 1.300 2.800 0" fill="none" stroke="${CR}" stroke-width="1" stroke-linecap="round"/>`),
  book:bola(PK,`<g transform="rotate(-7)"><path d="M-6-6.500q0-1.500 1.500-1.500h10.500v16h-10.500q-1.500 0-1.500-1.500z" fill="#8E1F1A"/><path d="M-5 5.500h10.500v2h-10.500z" fill="${CR}"/><path d="M-6.500-7q0-2 2-2h10v14.500h-10q-2 0-2 1.500z" fill="${RED}"/><path d="M-6.500-7q0-2 2-2h.8v14.500h-.8q-2 0-2 1.500z" fill="${DARK[RED]}"/><path d="M-1.500-6h5q1 0 1 1v3q0 1-1 1h-2.500l-1.700 1.700v-1.700h-.8q-1 0-1-1v-3q0-1 1-1z" fill="${CR}"/>${heart(1,-3.200,.036,RED)}<path d="M-1.300 2.800h5" stroke="${CR}" stroke-width="1.300" stroke-linecap="round"/></g>`),
  clover:bola(TL,`<g transform="translate(0 -1) scale(.3)"><path d="M2 6q5 16-4 32" fill="none" stroke="#14693A" stroke-width="6.500" stroke-linecap="round"/><g transform="translate(0 3.500)" fill="#14693A">${[45,135,225,315].map(a=>`<path transform="rotate(${a})" d="${LEAF}"/>`).join('')}</g><g fill="${GR}">${[45,135,225,315].map(a=>`<path transform="rotate(${a})" d="${LEAF}"/>`).join('')}<circle r="8"/></g></g>`)
};
const FEST=[YE,PK,RED,CR,TL];
function garland(x0,x1,y,sag,n,k,s,lit,F=FEST){
  const cx=(x0+x1)/2,cy=y+sag*2;let o=`<path d="M${x0} ${y}Q${cx} ${cy} ${x1} ${y}" fill="none" stroke="${BR}" stroke-width="2.200" stroke-linecap="round"/>`;
  for(let i=0;i<n;i++){const t=(i+.5)/n,X=(1-t)**2*x0+2*t*(1-t)*cx+t*t*x1,Y=(1-t)**2*y+2*t*(1-t)*cy+t*t*y,a=Math.atan2(2*(1-t)*(cy-y)+2*t*(y-cy),x1-x0)*57.3,c=F[(i+k)%5];
    o+=`<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${s})"><g class="flag" style="animation-delay:${(-i*.21).toFixed(2)}s"><path d="M-9 0h18v22l-9-7-9 7z" fill="${c}"/><path d="M4.500 0h4.500v22l-4.500-3.500z" fill="${DARK[c]||c}"/></g></g>`}
  return o;
}
/* pisca-pisca: fio em ondas com lampadinhas. A cada enfeite pendurado, mais lâmpadas acendem */
const LUZ=[RED,YE,TL,PK,CR];
function pisca(pts,sag,por,k,n,s){
  let fio='',o='',i=k;
  for(let a=0;a<pts.length-1;a++){const [x0,y0]=pts[a],[x1,y1]=pts[a+1],cx=(x0+x1)/2,cy=(y0+y1)/2+sag*2;fio+=`${a?'':`M${x0} ${y0}`}Q${cx} ${cy} ${x1} ${y1}`;
    for(let j=0;j<por;j++,i++){const u=(j+.5)/por,X=(1-u)**2*x0+2*u*(1-u)*cx+u*u*x1,Y=(1-u)**2*y0+2*u*(1-u)*cy+u*u*y1,g=Math.atan2(2*(1-u)*(cy-y0)+2*u*(y1-cy),x1-x0)*40,c=LUZ[i%5],on=(i*3)%5<=n;
      o+=`<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${s})"><g class="lamp">${on?`<g class="halo" style="animation-delay:${(-(i%3)*.6).toFixed(1)}s"><circle cy="13" r="17" fill="${c}" opacity=".2"/><circle cy="13" r="11.500" fill="${c}" opacity=".35"/></g>`:''}<path d="M-4.600 6C-9 11-6 21 0 23C6 21 9 11 4.600 6Z" fill="${on?c:DARK[c]}"/><path d="M-2.800 11q-1.600 3.500 .4 6.500" fill="none" stroke="${on?'#FFFFFF':LITE[c]}" stroke-width="2.200" stroke-linecap="round" opacity="${on?.95:.45}"/><rect x="-4.200" y="-1.500" width="8.400" height="8" rx="2" fill="#0E3A22"/></g></g>`}}
  return `<path d="${fio}" fill="none" stroke="#0E3A22" stroke-width="2.600" stroke-linecap="round"/>${o}`;
}
/* a estrela: o último enfeite. Dorme até chegar ao topo */
const pontas=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const R=i%2?r*.5:r;p+=`${(x+R*Math.sin(Math.PI*i/5)).toFixed(1)},${(y-R*Math.cos(Math.PI*i/5)).toFixed(1)} `}return p};
const ESTRELA=(e='shut')=>`<g class="aura"><circle r="56" fill="${YE}" opacity=".14"/><circle r="44" fill="${YE}" opacity=".2"/></g><g stroke-linejoin="round" stroke-width="9"><polygon points="${pontas(0,4,33)}" fill="#D98200" stroke="#D98200"/><polygon points="${pontas(0,0,33)}" fill="#FFBE2E" stroke="#FFBE2E"/></g><path d="M-3.500-27L-10-12.500L-25-10" fill="none" stroke="#FFE08A" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>${face(0,3,.92,BR,e,'#FF8A5C')}`;
/* bengalinha doce e laço com sinos: enchem os vazios sem disputar com os enfeites da Bea */
const BENGALA=`<g class="bal"><g transform="rotate(10)"><path d="M6 20V-6a7 7 0 0 0-14 0v3" fill="none" stroke="${CR}" stroke-width="7.500" stroke-linecap="round"/><path d="M2.500 17l7-4M2.500 8l7-4M2.500-1l7-4M-1-9l4-5M-11.500-7l7 2" stroke="${RED}" stroke-width="3.400"/></g></g>`;
const SINOS=`<g class="bal"><g transform="translate(-8 9) rotate(16)"><path d="M-8 9q2-3 2-9a6 6 0 0 1 12 0q0 6 2 9z" fill="${YE}"/><path d="M3-5a6 6 0 0 1 3 5q0 6 2 9H3z" fill="${DARK[YE]}"/><circle cy="11" r="2.800" fill="#A86400"/></g><g transform="translate(8 9) rotate(-16)"><path d="M-8 9q2-3 2-9a6 6 0 0 1 12 0q0 6 2 9z" fill="${YE}"/><path d="M3-5a6 6 0 0 1 3 5q0 6 2 9H3z" fill="${DARK[YE]}"/><circle cy="11" r="2.800" fill="#A86400"/></g><path d="M0-3C-6-14-20-13-18-3S-5 3 0-3C6-14 20-13 18-3S5 3 0-3Z" fill="${RED}"/><path d="M-4-3q-7-5-9 0 3 4 9 0zM4-3q7-5 9 0-3 4-9 0z" fill="${DARK[RED]}"/><rect x="-4" y="-7.500" width="8" height="8.500" rx="3.500" fill="${LITE[RED]}"/></g>`;
/* neve acumulada nas pontas dos galhos */
const neve=(x,y,l,s)=>`<path transform="translate(${x} ${y}) scale(${s} 1)" d="M-3 2Q${l*.35}-17 ${l}-24Q${l+7}-22 ${l+2}-14Q${l-3}-8 ${l-10}-9Q${l-13} 1 ${l-24}-1Q${l-29} 9 ${l*.24} 8Q-8 12-3 2Z" fill="${CR}"/>`;
/* lugares para pendurar: x, y e o andar da árvore onde ficam */
const SLOTS=[[146,262,1],[244,262,1],[112,362,2],[278,362,2]],PADRAO={moon:0,book:1,pot:2,clover:3};
const lugar=k=>(ST.lug&&ST.lug[k]!=null)?ST.lug[k]:PADRAO[k];
function treeSVG(st){ // st.hung: enfeites já pendurados; st.top: estrela no topo
  const n=st.hung.length,x=195,occ={};st.hung.forEach(k=>occ[lugar(k)]=k);
  /* a cada enfeite a árvore fica mais viva: [base, sombra, luz] de cima para baixo */
  const P=[[['#33A060','#227C46','#5DBE82'],['#298A50','#1B6A3A','#4AA76E'],['#1F7443','#155630','#3B9160']],[['#37AA66','#25854B','#64C98B'],['#2C9456','#1D723F','#50B277'],['#217D48','#175E35','#409B67']],[['#3BB46C','#288D50','#6BD293'],['#2F9D5B','#1F7944','#56BC7E'],['#24864D','#196539','#45A46D']],[['#3FBD71','#2A9454','#72DB9A'],['#32A560','#217F48','#5CC585'],['#268E52','#1A6B3D','#4AAD73']],[['#45C878','#2D9C59','#7DE5A4'],['#36AF66','#23874D','#63CF8D'],['#299757','#1B7241','#50B87B']]][n];
  const forma=(cy,w,h,c)=>{const yb=cy+h*.9,st=(2*w-8)/c;let d=`M${x-9} ${cy+9}Q${x} ${cy-5} ${x+9} ${cy+9}C${x+w*.36} ${cy+h*.42} ${x+w*.66} ${cy+h*.66} ${x+w} ${yb-8}Q${x+w+10} ${yb+7} ${x+w-4} ${yb+9}`;
    let px=x+w-4,u=i=>yb+9+13*(1-((i/c)*2-1)**2);for(let i=1;i<=c;i++){const nx=x+w-4-i*st,ny=u(i),oy=u(i-1);d+=`Q${(px+nx)/2} ${(oy+ny)/2+19} ${nx} ${ny}`;px=nx}
    return d+`Q${x-w-10} ${yb+7} ${x-w} ${yb-8}C${x-w*.66} ${cy+h*.66} ${x-w*.36} ${cy+h*.42} ${x-9} ${cy+9}Z`};
  const T=[[72,100,148,5],[150,138,174,6],[232,170,200,7]],F=T.map(a=>forma(...a)),id='tr'+(++UID);
  const risco=(i,L)=>[[[-24,70],[34,64],[-46,96],[52,98]],[[-30,88],[62,96],[-84,126],[0,112],[92,132]],[[-46,112],[74,108],[-116,152],[-10,134],[120,156],[40,152]]][i].map(([a,b])=>`<path d="M${x+a} ${T[i][0]+b}q-3 9-12 11" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`).join('');
  const vaga=(i)=>{const[a,b]=SLOTS[i],k=occ[i];return `<g transform="translate(${a} ${b})">${k?`<g class="orn" data-k="${k}"><g class="bal"><g transform="scale(1.7)">${ORN[k]}</g></g></g>`:`<g class="vaga" data-i="${i}"><circle r="30" fill="transparent"/><circle class="va" r="21" fill="rgba(42,20,8,.16)" stroke="${CR}" stroke-width="3" stroke-dasharray="5 6.200" stroke-linecap="round"/></g>`}</g>`};
  const andar=(i,extra)=>{const[c,d,l]=P[i];return `<g class="andar a${i}"><clipPath id="${id+i}"><path d="${F[i]}"/></clipPath><path d="${F[i]}" fill="${d}"/><g clip-path="url(#${id+i})"><path transform="translate(${-T[i][1]*.1} -11)" d="${F[i]}" fill="${c}"/>${i?`<path transform="translate(0 15)" d="${F[i-1]}" fill="${d}"/>`:''}${risco(i,l)}</g>${extra}</g>`};
  return `<g class="tronco"><path d="M172 415h46v52q0 9 5 13h-56q5-4 5-13z" fill="#7A4521"/><path d="M203 415h15v52q0 9 5 13h-20z" fill="#5E3216"/><path d="M182 440v18" stroke="#9A5C31" stroke-width="5" stroke-linecap="round"/></g>`
  +andar(2,`<g transform="translate(195 352) scale(1.1)">${SINOS}</g>`+pisca([[26,384],[110,392],[195,396],[280,392],[364,384]],13,3,1,n,.82)+vaga(2)+vaga(3))
  +andar(1,`<g transform="translate(195 256)">${BENGALA}</g>`+pisca([[62,286],[151,295],[239,295],[328,286]],12,3,3,n,.78)+vaga(0)+vaga(1))
  +andar(0,pisca([[102,186],[195,196],[288,186]],10,4,0,n,.72)+`<g class="cara">${face(195,150,1.75,BR,st.cara||(n>=4?'shut':'open'),n>=4?PK:'#F08DB0')}</g>`
  +(st.top?`<g class="topo" transform="translate(195 54)"><g class="est">${ESTRELA(st.dorme?'shut':'open')}</g></g>`:`<g class="vtopo" transform="translate(195 54)"><polygon class="va" points="${pontas(0,0,35)}" fill="rgba(42,20,8,.12)" stroke="${CR}" stroke-width="3.500" stroke-dasharray="6 6.500" stroke-linecap="round" stroke-linejoin="round"/></g>`));
}
const ball=(x,y,r,c,fc,ck,e)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${face(x,y+2,r/24,fc,e||'shut',ck)}`;
const casal=(s=1)=>`<g transform="scale(${s})">${ball(66,74,54,VI,CR,'#7A6DFF')}${ball(166,74,54,PK,WN,'#FF6E9F')}${heart(116,24,.42,RED)}</g>`;
const rays=(cx,cy,n,r,c)=>{let o='';for(let i=0;i<n;i++){const a=6.2832*i/n,b=6.2832*(i+.5)/n;o+=`<path d="M${cx} ${cy}L${(cx+r*Math.cos(a)).toFixed(0)} ${(cy+r*Math.sin(a)).toFixed(0)}L${(cx+r*Math.cos(b)).toFixed(0)} ${(cy+r*Math.sin(b)).toFixed(0)}Z" fill="${c}"/>`}return o};
/* ===== Estado salvo no aparelho ===== */
const ZERO={open:false,won:[],hung:[],fifth:false,done:false,at:null,mudo:false};
let ST={...ZERO};
try{ST={...ZERO,...JSON.parse(localStorage.getItem(CFG.chave)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(CFG.chave,JSON.stringify(ST))}catch(e){}};
/* ===== Palco: 390 de largura lógica, altura variável ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const stage=$('#stage'),W=390;let H=800,K=1;
function fit(){
  const vw=innerWidth,vh=innerHeight,desk=vw>=900||vw/vh>.85;
  if(desk){H=Math.max(660,Math.min(844,vh-32));K=Math.min(1,(vh-16)/H)}
  else{K=vw/W;H=vh/K;if(H<620){H=620;K=vh/H}}
  stage.style.cssText=`--h:${H}px;transform:translate(${(vw-W*K)/2}px,${desk?(vh-H*K)/2:0}px) scale(${K});border-radius:${desk?36:0}px`;
  const c=$('#fx'),d=Math.min(2,devicePixelRatio||1);c.width=W*K*d;c.height=H*K*d;FX.s=K*d;
}
const at=e=>{const r=stage.getBoundingClientRect();return[(e.clientX-r.left)/K,(e.clientY-r.top)/K]};
const mid=el=>{const r=el.getBoundingClientRect(),s=stage.getBoundingClientRect();return[(r.left+r.width/2-s.left)/K,(r.top+r.height/2-s.top)/K,r.width/K,r.height/K]};
/* ===== Movimento: molas de verdade ===== */
const RM=matchMedia('(prefers-reduced-motion:reduce)');
function spring(bounce,n=44){const z=1-bounce,w=9,p=[];for(let i=0;i<=n;i++){const t=i/n,d=w*Math.sqrt(1-z*z);p.push((1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))).toFixed(4))}p[n]=1;return `linear(${p.join(',')})`}
const LIN=CSS.supports('transition-timing-function','linear(0,1)');
const E={soft:LIN?spring(.35):'cubic-bezier(.3,1.3,.5,1)',pop:LIN?spring(.58):'cubic-bezier(.3,1.7,.5,1)',wob:LIN?spring(.76):'cubic-bezier(.3,2,.5,1)',out:'cubic-bezier(.16,1,.3,1)',in:'cubic-bezier(.6,0,.9,.3)',io:'cubic-bezier(.65,0,.35,1)'};
/* leva o elemento até o estado final e deixa ele lá */
function to(el,a,b,ms=500,ease=E.soft,delay=0){
  if(!el)return Promise.resolve();
  Object.assign(el.style,b);
  if(RM.matches)return Promise.resolve();
  return el.animate([a,b],{duration:ms,easing:ease,delay,fill:'backwards'}).finished.catch(()=>{});
}
const kf=(el,f,ms=500,o={})=>!el||RM.matches?Promise.resolve():el.animate(f,{duration:ms,easing:'ease-out',...o}).finished.catch(()=>{});
const nope=el=>kf(el,[0,-9,8,-6,5,-2,0].map(x=>({transform:`translateX(${x}px)`})),420);
const squash=el=>kf(el,[{transform:'scale(1)'},{transform:'scale(1.16,.8)',offset:.18},{transform:'scale(.88,1.16)',offset:.42},{transform:'scale(1.05,.95)',offset:.68},{transform:'scale(1)'}],520);
const rise=(els,d=60,y=26,base=0)=>els.forEach((el,i)=>to(el,{transform:`translateY(${y}px) scale(.94)`,opacity:0},{transform:'none',opacity:1},620,E.soft,base+i*d));
/* ===== Partículas ===== */
const FX={s:1,p:[],on:false,
  add(o){if(this.p.length<620)this.p.push({vx:0,vy:0,g:900,r:0,vr:0,life:1.4,t:0,size:9,drag:.985,k:'r',c:YE,...o});if(!this.on){this.on=true;this.l=performance.now();requestAnimationFrame(t=>this.tick(t))}},
  tick(t){const dt=Math.max(0,Math.min(.034,(t-this.l)/1000));this.l=t;const c=$('#fx').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);
    this.p=this.p.filter(q=>(q.t+=dt)<q.life&&q.y<H+40);
    for(const q of this.p){if(q.t<0)continue;const f=Math.pow(q.drag,dt*60);q.vx*=f;if(q.vt){q.vy=q.vt+(q.vy-q.vt)*f;q.x+=Math.cos(q.t*q.w+q.ph)*q.am*dt}else q.vy=q.vy*f+q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vr*dt;
      const a=Math.min(1,(q.life-q.t)*(q.vt?1.6:4))*(q.vt?Math.max(0,Math.min(1,(H*.9-q.y)/(H*.16))):1);if(a<=0)continue;const s=q.size*(q.grow?1+q.t*q.grow:Math.min(1,q.t*14));c.setTransform(this.s,0,0,this.s,q.x*this.s,q.y*this.s);c.rotate(q.r);c.globalAlpha=a;c.fillStyle=c.strokeStyle=q.c;
      if(q.k==='r'){c.scale(1,Math.cos(q.t*(q.fw||9)+(q.ph||q.r)));const e=q.as||.5;c.fillRect(-s*.7,-s*.7*e,s*1.4,s*1.4*e)}
      else if(q.k==='h'){c.scale(s/46,s/46);c.fill(this.H)}
      else if(q.k==='o'){c.lineWidth=Math.max(.5,7*(1-q.t/q.life));c.beginPath();c.arc(0,0,s,0,7);c.stroke()}
      else{c.beginPath();c.arc(0,0,s*.5,0,7);c.fill()}}
    c.globalAlpha=1;if(this.p.length)requestAnimationFrame(t=>this.tick(t));else this.on=false},
  H:new Path2D(HEART),
  /* papel picado: sai com força, perde velocidade no ar e plana até sumir, cada um no seu ritmo */
  papel(o){const h=Math.random()<.13;this.add({k:h?'h':Math.random()<.2?'c':'r',size:h?11+Math.random()*7:5+Math.random()*8,as:.28+Math.random()*.45,vt:70+Math.random()*150,drag:.94+Math.random()*.03,w:1.4+Math.random()*2.6,ph:Math.random()*6.28,am:20+Math.random()*60,fw:4+Math.random()*8,r:Math.random()*6.28,vr:(Math.random()-.5)*7,...o})},
  burst(x,y,n=26,o={}){if(RM.matches)return;const cs=o.cs||[RED,YE,PK,TL,GR,VI];for(let i=0;i<n;i++){const a=(o.a??-Math.PI/2)+(Math.random()-.5)*(o.sp??6.28),v=(o.v||420)*(.35+Math.random()*.75);
    if(!o.k&&o.g==null){const u=v*(.6+Math.random()*1.1);this.papel({x,y,vx:Math.cos(a)*u,vy:Math.sin(a)*u-u*.25,c:cs[Math.random()*cs.length|0],life:(o.life||1.6)*(.8+Math.random()*.8)});continue}
    this.add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6,vr:(Math.random()-.5)*14,c:cs[i%cs.length],size:(o.size||9)*(.7+Math.random()*.6),k:o.k||'c',life:o.life||1.3+Math.random()*.6,g:o.g??900})}},
  /* fogo de artifício: sobe, estoura em círculo cheio e cai apagando */
  fogo(x,y,c,c2=CR){if(RM.matches)return;for(let i=0;i<10;i++)this.add({x:x+(Math.random()-.5)*4,y:H*.62,vy:-(H*.62-y)*2.1,vx:0,drag:.965,g:0,k:'c',c:CR,size:6-i*.45,life:.5,t:-i*.018});
    setTimeout(()=>{SFX.t(90,.35,{to:40,k:'sine',v:.2});for(let i=0;i<7;i++)SFX.t(1800+Math.random()*1600,.05,{v:.022,at:.12+i*.045});this.ring(x,y,c2,6,20);for(const[n,v,q]of[[26,330,c],[16,200,c2],[9,95,c]])for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.12,u=v*(.92+Math.random()*.16);this.add({x,y,vx:Math.cos(a)*u,vy:Math.sin(a)*u,drag:.952,g:105,k:'c',c:q,size:6+Math.random()*4,life:1.1+Math.random()*.55})}},430)},
  ring(x,y,c=CR,grow=5,size=22){if(!RM.matches)this.add({x,y,k:'o',c,size,grow,life:.5,g:0})},
  /* chuva: a largura é preenchida por igual (passo de ouro) e as saídas são espalhadas no tempo */
  rain(n=90,dur=3.2){if(RM.matches)return;const f0=Math.random();for(let i=0;i<n;i++)this.papel({x:((f0+i*.618034)%1)*(W+40)-20,y:-20,vx:0,vy:60,vt:90+Math.random()*170,t:-(i/n)*dur-Math.random()*.35,c:[RED,YE,PK,TL,GR,CR][Math.random()*6|0],life:9})},
  /* canhões: leque aberto e em três sopros, para não subir tudo num bolo só */
  cannons(){if(RM.matches)return;const f=H/3.1*2.7;for(const l of[0,1])for(let i=0;i<54;i++){const a=.62+Math.random()*.86,v=f*(.35+Math.random()*1.25)*2.1;this.papel({x:l?W+8:-8,y:H*(.62+Math.random()*.14),vx:Math.cos(a)*v*(l?-1:1)*.62,vy:-Math.sin(a)*v,t:-(i%3)*.17-Math.random()*.14,c:[RED,YE,PK,TL,GR,CR][Math.random()*6|0],life:2.6+Math.random()*2.6})}}};
/* ===== Som e vibração ===== */
const SFX={c:null,morto:false,toque:-1e9,prova:null,
  /* o iPhone interrompe o áudio ao bloquear a tela, trocar de app ou receber ligação, e nem sempre devolve:
     ao sair da página o canal é descartado e o primeiro toque na volta abre um novo */
  sai(){this.morto=true;this.prova=null;const c=this.c;this.c=null;if(c)try{const p=c.close();p&&p.catch(()=>{})}catch(e){}},
  abre(){try{this.c=new(window.AudioContext||webkitAudioContext)();this.morto=false}catch(e){}},
  retoma(){const c=this.c;if(c&&c.state!=='running')try{const p=c.resume();p&&p.catch(()=>{})}catch(e){}},
  acorda(){this.toque=performance.now();if(ST.mudo)return;
    /* diz que está tocando, mas o relógio parou: também é canal morto */
    const c=this.c,p=this.prova;if(c&&c.state==='running'){if(p&&p[0]===c&&this.toque-p[1]>1000&&c.currentTime===p[2])this.sai();else if(!p||p[0]!==c||c.currentTime!==p[2])this.prova=[c,this.toque,c.currentTime]}
    if(this.c&&this.c.state!=='running'&&this.c.state!=='suspended')this.sai();
    if(this.morto||!this.c)this.abre();this.retoma()},
  ok(){if(ST.mudo||this.morto)return null;if(!this.c)this.abre();this.retoma();const c=this.c;
    /* parado e sem toque recente: não acumula sons para tocarem todos juntos depois */
    return c&&(c.state==='running'||performance.now()-this.toque<400)?c:null},
  t(f,d=.12,o={}){const c=this.ok();if(!c)return;const w=c.currentTime+(o.at||0),g=c.createGain(),s=c.createOscillator();s.type=o.k||'triangle';s.frequency.setValueAtTime(f,w);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,w+d);g.gain.setValueAtTime(0.0001,w);g.gain.exponentialRampToValueAtTime(o.v||.16,w+.008);g.gain.exponentialRampToValueAtTime(.0001,w+d);s.connect(g).connect(c.destination);s.start(w);s.stop(w+d+.02)},
  pop(i=0){this.t(420*1.122**i,.11,{to:760*1.122**i})},tap(){this.t(300,.05,{to:220,v:.1})},no(){this.t(190,.2,{to:130,k:'square',v:.05})},
  good(i=0){const n=[523,587,659,784,880,1047,1175,1319,1568][Math.min(i,8)];this.t(n,.2);this.t(n*1.5,.22,{at:.05,v:.08})},
  win(){[523,659,784,1047,1319].forEach((f,i)=>this.t(f,.34,{at:i*.085,v:.13}));this.t(262,.7,{at:.34,v:.12});this.t(1568,.6,{at:.45,v:.07})},
  whoosh(){this.t(180,.26,{to:520,k:'sine',v:.08})},plop(){this.t(620,.14,{to:180,k:'sine',v:.18})}};
for(const e of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(e,()=>SFX.acorda(),{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')SFX.sai()});addEventListener('pagehide',()=>SFX.sai());
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* ===== Telas: a próxima abre em círculo a partir do toque ===== */
const SCREENS={};let CUR=null,lastTap=[195,400],busy=false;
addEventListener('pointerdown',e=>{lastTap=at(e)},true);
function go(name,p={},o={}){
  if(busy&&!o.force)return;busy=true;
  const el=document.createElement('div');el.className='screen';el.dataset.s=name;
  const cx={el,name,alive:true,later:(f,ms)=>setTimeout(()=>cx.alive&&f(),ms),loop(f){let l=performance.now();const t=n=>{if(!cx.alive)return;const d=Math.max(0,Math.min(.034,(n-l)/1000));l=n;if(f(d,n)!==false)requestAnimationFrame(t)};requestAnimationFrame(t)},end:[]};
  const old=CUR;CUR=cx;if(old){old.alive=false;old.end.forEach(f=>f())}
  if(o.fecha&&old)$('#screens').prepend(el);else $('#screens').append(el);SCREENS[name](cx,p);
  ST.at=/^(quadrinhos|panela|pocao|trevo)$/.test(name)?{s:'arvore'}:{s:name,p:{...(p.id?{id:p.id}:{}),...(p.pendura?{pendura:p.pendura}:{})}};save();
  const [x,y]=o.from||lastTap,done=()=>{if(old)old.el.remove();busy=false};
  if(!old||RM.matches){done();return}
  if(o.fecha){fechaCoracao(old.el,o.fecha,done);return}
  if(o.mask){mascara(el,old.el,o.mask,done);return}
  SFX.whoosh();
  el.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(W,H)}px at ${x}px ${y}px)`}],{duration:620,easing:'cubic-bezier(.5,0,.15,1)'}).finished.then(done,done);
  old.el.animate([{transform:'none'},{transform:'scale(1.06)'}],{duration:620,easing:E.out});
}
/* o contrário da máscara: a tela inteira encolhe até caber no coração, que então se fecha */
function fechaCoracao(velho,{x,y,s},done){
  const S=Math.max(15,H/42),b1=s*.8,z1=b1*92/W*1.06,D=900,t0=performance.now(),io=t=>t<.5?4*t**3:1-(2-2*t)**3/2;
  const ar=document.createElement('div');ar.className='abs';ar.style.cssText='inset:0;pointer-events:none';ar.innerHTML=`<svg width="${W}" height="${H}" aria-hidden="true"><path fill="${PK}"/></svg>`;velho.before(ar);const aro=$('path',ar);
  velho.style.pointerEvents='none';velho.style.transformOrigin=`${x}px ${y}px`;SFX.t(900,.8,{to:260,k:'sine',v:.09});SFX.whoosh();buzz([10,30,30]);
  (function q(n){const t=Math.min(1,Math.max(0,n-t0)/D),k=io(t),b=S*(b1/S)**k,a=S*1.25*(s/(S*1.25))**k,z=Math.max(z1,Math.min(1,b*92/W*1.06)),dy=46*Math.min(1,(1-z)/(1-z1));
    aro.setAttribute('d',heartPath(x,y,a));velho.style.transform=`translateY(${dy.toFixed(1)}px) scale(${z.toFixed(4)})`;velho.style.clipPath=`path("${heartPath(x,y-dy/z,b/z)}")`;
    if(t<1)requestAnimationFrame(q);else{ar.animate([{opacity:1},{opacity:0}],{duration:170,fill:'forwards'});velho.animate([{opacity:1},{opacity:0}],{duration:170,fill:'forwards'}).finished.then(()=>{ar.remove();done()})}})(t0);
}
/* máscara de coração: a próxima tela aparece dentro dele, ele toma fôlego e cresce até cobrir tudo */
function mascara(novo,velho,{x,y,s},done){
  const S=Math.max(15,H/42),ar=document.createElement('div');ar.className='abs';ar.style.cssText='inset:0;z-index:20;pointer-events:none';
  ar.innerHTML=`<svg width="${W}" height="${H}" aria-hidden="true"><path fill="${PK}"/></svg>`;velho.append(ar);const aro=$('path',ar);
  /* a tela nova começa em miniatura, do tamanho do coração, e cresce junto com ele (z) */
  const io=t=>t<.5?2.6*t**2.4*1.0157:1-(2-2*t)**2.4/2,back=t=>1+2.2*(t-1)**3+1.2*(t-1)**2,t0=performance.now(),A=340,B=150,C=1080,b0=s*.82,z0=Math.min(1,b0*92/W*1.06);
  let som=false,cheio=0;novo.style.transformOrigin=`${x}px ${y}px`;novo.style.clipPath=`path("${heartPath(x,y,0)}")`;SFX.pop(6);
  (function q(n){const t=Math.max(0,n-t0);let a=s,b;
    if(t<A){a=s*(1+.05*Math.sin(t/A*3.14));b=b0*back(t/A)}
    else if(t<A+B){const k=Math.sin((t-A)/B*1.57);a=s*(1-.08*k);b=b0*(1-.05*k)}
    else{if(!som){som=true;SFX.whoosh();SFX.t(330,.6,{to:990,k:'sine',v:.09});buzz([10,30,40])}const k=io(Math.min(1,(t-A-B)/C)),a1=s*.92,b1=b0*.95;a=a1*(S*1.25/a1)**k;b=b1*(S/b1)**k}
    b=Math.max(0,b);let z=Math.max(z0,b*92/W*1.06);if(z>=1){cheio=cheio||t;const d=t-cheio;z=1+.05*Math.exp(-d/150)*Math.sin(d/70)}
    aro.setAttribute('d',heartPath(x,y,a));const dy=46*Math.max(0,Math.min(1,(1-z)/(1-z0||1)));novo.style.transform=`translateY(${dy.toFixed(1)}px) scale(${z.toFixed(4)})`;novo.style.clipPath=`path("${heartPath(x,y-dy/z,b/z)}")`;
    if(t<A+B+C)requestAnimationFrame(q);else{novo.style.clipPath=novo.style.transform=novo.style.transformOrigin='';done()}})(t0);
}
const press=(el,f)=>el&&el.addEventListener('click',e=>{SFX.tap();buzz(8);f(e)});
const VOICE=()=>`<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 8.500v5h3.500L11 17.500v-13L6.500 8.500z" fill="${BR}" stroke="${BR}" stroke-width="1.500" stroke-linejoin="round"/>${ST.mudo?`<path d="M14.500 8.500l5 5M19.500 8.500l-5 5" stroke="${BR}" stroke-width="2.200" stroke-linecap="round"/>`:`<path d="M14 8q2.500 3 0 6M16.800 5.500q5 5.500 0 11" fill="none" stroke="${BR}" stroke-width="2.200" stroke-linecap="round"/>`}</svg>`;
const TRANCA=`<svg width="28" height="30" viewBox="0 0 28 30" aria-hidden="true"><path d="M8 15V9.500a6 6 0 0 1 12 0V15" fill="none" stroke="${BR}" stroke-width="3" stroke-linecap="round"/><path transform="translate(14 20.500) scale(.245)" d="${HEART}" fill="${PK}" stroke="${BR}" stroke-width="10" stroke-linejoin="round"/><circle cx="14" cy="17.600" r="1.900" fill="${BR}"/><path d="M14 17.500v4" stroke="${BR}" stroke-width="2" stroke-linecap="round"/></svg>`;
/* ícones soltos em forma de adesivo: contorno creme e a mesma sombra dos botões do topo */
const adesivo=(w,h,forma,arte)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g transform="translate(0 4)" opacity=".2" fill="${BR}" stroke="${BR}" stroke-width="8" stroke-linejoin="round">${forma}</g><g fill="${CR}" stroke="${CR}" stroke-width="8" stroke-linejoin="round">${forma}</g>${arte}</svg>`;
const FOTOS=(()=>{const A='<rect x="24" y="9" width="31" height="40" rx="4" transform="rotate(12 39 27)"/>',B='<rect x="10" y="13" width="33" height="43" rx="4" transform="rotate(-7 26 33)"/>';return adesivo(68,66,A+B,`<g transform="rotate(12 39 27)"><rect x="24" y="12" width="31" height="37" rx="4" fill="${DARK[PK]}"/><rect x="24" y="9" width="31" height="37" rx="4" fill="${PK}"/><rect x="28" y="13" width="23" height="22" rx="2" fill="${LITE[PK]}"/></g><g transform="rotate(-7 26 33)"><rect x="10" y="17" width="33" height="39" rx="4" fill="${DARK[RED]}"/><rect x="10" y="13" width="33" height="39" rx="4" fill="${RED}"/><rect x="14" y="17" width="25" height="23" rx="2.500" fill="${TL}"/><path d="M14 35q7-9 13-3 5-5 12 1v4.500q0 2.500-2.500 2.500h-20q-2.500 0-2.500-2.500z" fill="${GR}"/><circle cx="33" cy="22.500" r="3.200" fill="${YE}"/>${heart(26.500,46.500,.085,CR)}<path d="M13 47V20" stroke="${LITE[RED]}" stroke-width="2.200" stroke-linecap="round"/></g>`)})();
const CONTROLE=(()=>{const F='M21 13H49C59 13 63 23 64 36C65 48 60 52 54 51C48 50 47 42 42 42H28C23 42 22 50 16 51C10 52 5 48 6 36C7 23 11 13 21 13Z';return adesivo(70,66,[0,1,2,3,4].map(y=>`<path transform="translate(0 ${y})" d="${F}"/>`).join(''),`<path transform="translate(0 4)" d="${F}" fill="${DARK[YE]}"/><path d="${F}" fill="${YE}"/><path d="M27 16.800H40" fill="none" stroke="${LITE[YE]}" stroke-width="4" stroke-linecap="round"/><path d="M22 22v13M15.500 28.500h13" stroke="${DARK[YE]}" stroke-width="7" stroke-linecap="round" transform="translate(0 1.500)"/><path d="M22 22v13M15.500 28.500h13" stroke="${BR}" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="34" r="4.600" fill="${DARK[RED]}"/><circle cx="45" cy="32.500" r="4.600" fill="${RED}"/><circle cx="53.500" cy="26" r="4.600" fill="${DARK[TL]}"/><circle cx="53.500" cy="24.500" r="4.600" fill="${TL}"/>`)})();
const DENOVO=`<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M22.600 16.500A9 9 0 1 1 20.500 7.800" fill="none" stroke="${BR}" stroke-width="3.400" stroke-linecap="round"/><path d="M21.800 2.800V9.300H15.300" fill="none" stroke="${BR}" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BACK=`<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" fill="none" stroke="${BR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const HANDSVG=`<svg width="54" height="60" viewBox="0 0 54 60" aria-hidden="true"><path d="M20 6q5-5 10 0v20q14-1 18 6 3 6-1 15-3 9-15 9-10 0-15-7L6 36q-3-5 2-7 5-1 8 4l4 4z" fill="${CR}" stroke="${BR}" stroke-width="3.500" stroke-linejoin="round"/></svg>`;
/* mão que mostra o gesto até o primeiro toque */
function hand(cx,frames,ms){$$('.hand',cx.el).forEach(h=>h.remove());const h=document.createElement('div');h.className='hand';h.innerHTML=HANDSVG;cx.el.append(h);
  if(RM.matches){Object.assign(h.style,frames[0])}else h.animate(frames,{duration:ms,iterations:Infinity,easing:'ease-in-out'});
  const off=()=>{h.animate([{opacity:1},{opacity:0}],180).finished.then(()=>h.remove());cx.el.removeEventListener('pointerdown',off,true)};cx.later(()=>cx.el.addEventListener('pointerdown',off,true),300);return h}
