/* ===== Base comum dos desafios ===== */
function game(cx,o){
  cx.el.style.background=o.bg;
  cx.el.insertAdjacentHTML('beforeend',`<div class="top"><button class="round" aria-label="Voltar para a árvore">${BACK}</button><h1 class="tj" style="color:${o.ink||BR}">${o.title}</h1><div class="pips${o.n>6?' mini':''}" role="img">${'<i class="pip"></i>'.repeat(o.n)}</div></div><div class="say"><span aria-live="polite" style="color:${o.ink||BR}"></span></div>`);
  press($('.round',cx.el),()=>go('arvore'));
  const pips=$$('.pip',cx.el),box=$('.pips',cx.el),say=$('.say span',cx.el);
  const G={n:0,over:false,
    say(t,now){if(say.textContent===t)return;if(now){say.textContent=t;return}kf(say,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-8px)'}],110).then(()=>{say.textContent=t;kf(say,[{opacity:0,transform:'translateY(12px) scale(.94)'},{opacity:1,transform:'none'}],380,{easing:E.pop})})},
    step(){const p=pips[G.n++];if(p){p.classList.add('on');kf(p,[{transform:'scale(1)'},{transform:'scale(2.3)',offset:.3},{transform:'scale(1)'}],460)}box.setAttribute('aria-label',`${G.n} de ${o.n}`)},
    win(msg,ms=2100){if(G.over)return;G.over=true;G.say(msg);SFX.win();buzz([20,50,20,50,60]);FX.cannons();cx.later(()=>{if(!ST.won.includes(o.id))ST.won.push(o.id);save();go('etiqueta',{id:o.id},{from:[195,H*.5]})},ms)}};
  box.setAttribute('aria-label',`0 de ${o.n}`);G.say(o.say,true);
  rise([$('.top',cx.el),say],80,-20,120);
  return G;
}
/* arco: leva um clone de um ponto ao outro, como se fosse arremessado */
function toss(cx,html,a,b,o={}){
  const d=document.createElement('div');d.className='abs';d.style.cssText=`left:0;top:0;z-index:${o.z||8};pointer-events:none`;d.innerHTML=html;cx.el.append(d);
  const w=o.w||0,h=o.h||0,up=o.up??140,f=[];for(let i=0;i<=14;i++){const t=i/14,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t-4*up*t*(1-t);f.push({transform:`translate(${x-w/2}px,${y-h/2}px) rotate(${(o.rot??200)*t}deg) scale(${1+((o.end??1)-1)*t})`})}
  return (RM.matches?Promise.resolve():d.animate(f,{duration:o.ms||520,easing:'cubic-bezier(.35,.1,.6,1)',fill:'forwards'}).finished).then(()=>d.remove());
}
/* ===== 1. Preto no branco: tocar os quadros na ordem e devolver a cor ===== */
const HIST=['Faculdade','Estágio juntos','Festa junina','Shows e viagens','Servidora pública','Casa e casamento'];
const ELOGIO=['Isso! Foi lá que tudo começou.','A gente nem disfarçava, né?','Melhor festa junina da história.','E a gente ainda quer ver mais show.','Que orgulho que eu tenho de você.'];
SCREENS.quadrinhos=cx=>{
  const G=game(cx,{id:'livro',bg:PK,title:'PRETO NO<br>BRANCO',n:6,say:'Toca nos quadros na ordem em que tudo aconteceu, amor.'}),el=cx.el;
  /* retícula de gibi, só no pé da tela */
  let ret='';for(let l=0;l<9;l++)for(let c=0;c<21;c++)ret+=`<circle cx="${c*20-5+(l%2)*10}" cy="${H-l*17+4}" r="${(7.6-l*.85).toFixed(2)}"/>`;
  el.insertAdjacentHTML('afterbegin',svg(W,H,`<g fill="#F78BB5">${ret}</g>`,'class="abs" style="left:0;top:0"'));
  const ord=[2,4,0,5,3,1];
  el.insertAdjacentHTML('beforeend',`<div class="grid">${ord.map(i=>{const p=svg(163,150,HISTORIA[i](),'preserveAspectRatio="xMidYMid slice"');return `<button class="panel" data-i="${i}" aria-label="${HIST[i]}"><span class="pic"><span class="pb">${p}</span><span class="cor">${p}</span></span><b>${HIST[i]}</b></button>`}).join('')}</div>`);
  const ps=$$('.panel',el);let miss=0;
  /* os quadros são jogados na mesa, um a um */
  ps.forEach((b,k)=>{kf(b,[{transform:`translate(${k%2?160:-160}px,${H*.6}px) rotate(${k%2?26:-26}deg)`},{transform:'none'}],640,{easing:E.soft,delay:240+k*85,fill:'backwards'});cx.later(()=>{SFX.t(210+k*22,.05,{to:130,v:.09});buzz(6)},440+k*85)});
  ps.forEach(b=>b.addEventListener('click',e=>{
    const i=+b.dataset.i;if(G.over)return;
    if(i<G.n){SFX.pop(i);kf(b,[{transform:'none'},{transform:'scale(1.04) rotate(-1.500deg)',offset:.4},{transform:'none'}],340);return}
    const pic=$('.pic',b),q=pic.getBoundingClientRect(),x=e.clientX?(e.clientX-q.left)/K:80,y=e.clientY?(e.clientY-q.top)/K:60;
    if(i!==G.n){
      nope(b);SFX.no();buzz([30,40,30]);miss++;G.say(miss>2?`Uma dica: agora é "${HIST[G.n]}".`:['Esse veio depois, amor.','Ainda não chegou a hora desse.'][miss%2]);
      if(miss>2){miss=0;const c=ps.find(o=>+o.dataset.i===G.n);cx.later(()=>{SFX.pop(4);kf(c,[0,-3,3,-2,2,0].map((r,j)=>({transform:`rotate(${r}deg) scale(${j%5?1.05:1})`})),760,{easing:'ease-in-out'})},380)}
      return}
    miss=0;
    /* a tinta se espalha a partir do toque, a moldura vira clara e a cena ganha vida */
    to($('.cor',b),{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(270px at ${x}px ${y}px)`},760,E.out);b.classList.add('ok');b.setAttribute('aria-label',`${i+1}. ${HIST[i]}`);
    b.insertAdjacentHTML('beforeend',`<i>${i+1}</i>`);kf($('i',b),[{transform:'scale(0) rotate(-120deg)'},{transform:'none'}],620,{easing:E.pop,delay:160,fill:'backwards'});
    b.style.zIndex=3;kf(b,[{transform:'scale(.93)'},{transform:'scale(1.07) rotate(1.500deg)',offset:.35},{transform:'none'}],560).then(()=>b.style.zIndex='');
    SFX.good(i);SFX.t(1568,.25,{at:.09,v:.05});buzz(18);const[mx,my]=lastTap;FX.ring(mx,my);FX.burst(mx,my,16,{v:320,life:.9});
    G.step();
    if(G.n<6){G.say(ELOGIO[i]);return}
    /* fim: os quadros vão sozinhos para a ordem certa e a história passa em onda */
    G.over=true;G.say('Olha a nossa história ficando em ordem.');
    cx.later(()=>{const gr=$('.grid',el),de=new Map(ps.map(p=>[p,p.getBoundingClientRect()]));ps.sort((m,n)=>m.dataset.i-n.dataset.i).forEach(p=>gr.append(p));SFX.whoosh();
      ps.forEach((p,k)=>{const o=de.get(p),n=p.getBoundingClientRect(),X=(o.left-n.left)/K,Y=(o.top-n.top)/K;p.style.zIndex=9-k;kf(p,[{transform:`translate(${X}px,${Y}px)`},{transform:`translate(${X*.5}px,${Y*.5-22}px) scale(1.06) rotate(${k%2?3:-3}deg)`,offset:.5},{transform:'none'}],820,{delay:k*70,easing:'cubic-bezier(.4,0,.2,1)',fill:'backwards'}).then(()=>{p.style.zIndex='';SFX.t(240+k*24,.05,{to:150,v:.09});buzz(6)})});
      cx.later(()=>{ps.forEach((p,k)=>{kf(p,[{transform:'none'},{transform:'translateY(-13px) scale(1.05)',offset:.35},{transform:'none'}],460,{delay:k*95});cx.later(()=>SFX.good(k),k*95)});cx.later(()=>{G.over=false;G.win('E o melhor capítulo é o próximo.')},620)},1420)},900);
  }));
};
/* ===== 2. Poção da lua: pegar o que cheira bem ===== */
const lua=(r,c)=>`<path d="M${r*.3} ${-r*.954}A${r} ${r} 0 1 1 ${-r*.5} ${r*.866}A${r*1.15} ${r*1.15} 0 0 0 ${r*.3} ${-r*.954}Z" fill="${c}"/>`;
const FEDE=`<g class="fede" fill="none" stroke="#B9E36A" stroke-width="4.500" stroke-linecap="round">`;
const folha=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0Q4-13 19-11 17 3 0 0Z" fill="${GR}"/><path d="M0 0Q9-8 19-11 17 3 0 0Z" fill="${DARK[GR]}"/></g>`;
const cereja=`<path d="M-13 6Q-10-18 8-29M14 9Q15-14 8-29" fill="none" stroke="${GR}" stroke-width="4.500" stroke-linecap="round"/>${folha(8,-28,8)}<g transform="translate(15 13)"><circle r="14" fill="${DARK[RED]}"/><path d="M-7-5q2-4 6-5" fill="none" stroke="${LITE[RED]}" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(-10 11)"><circle r="18" fill="${RED}"/>${lua(18,DARK[RED])}<path d="M-12-5q2-6 7-8" fill="none" stroke="${LITE[RED]}" stroke-width="4" stroke-linecap="round"/>${face(-1,2,.66,CR,'shut','#FF8A6E')}</g>`;
const pessego=`<path d="M0-18Q-1-26 4-30" fill="none" stroke="#8A5129" stroke-width="4.500" stroke-linecap="round"/>${folha(2,-21,12)}<circle cy="3" r="22" fill="#FFB38A"/><g transform="translate(0 3)">${lua(22,'#F08C62')}</g><path d="M1-18q-8 5-7 13" fill="none" stroke="#F08C62" stroke-width="3" stroke-linecap="round"/><path d="M-15-3q2-7 7-10" fill="none" stroke="#FFE0CC" stroke-width="4.500" stroke-linecap="round"/>${face(-2,7,.74,BR,'shut','#FF7F6B')}`;
const ameixa=`<path d="M0-17Q0-25 5-29" fill="none" stroke="${GR}" stroke-width="4.500" stroke-linecap="round"/>${folha(3,-22,6)}<ellipse cy="4" rx="20" ry="22" fill="#A44FE0"/><g transform="translate(0 4) scale(.91 1)">${lua(22,'#7A30B4')}</g><path d="M-13-3q1-7 6-10" fill="none" stroke="#D7A0FA" stroke-width="4.500" stroke-linecap="round"/>${face(-2,7,.72,CR,'shut','#D07AF0')}`;
const flor=(c,d,l)=>{const P=(r,k)=>Array.from({length:6},(_,a)=>`<ellipse transform="rotate(${a*60+k}) translate(0 -17)" rx="9.500" ry="12" fill="${r}"/>`).join('');return `<g transform="translate(1.500 3)">${P(d,0)}</g>${P(c,0)}<path d="M-16-15q-3 3-3 7M-3-27q3-2 6 0" fill="none" stroke="${l}" stroke-width="3" stroke-linecap="round"/><circle r="12.500" fill="${YE}"/>${lua(12.5,DARK[YE])}${face(-.5,1,.56,BR,'shut','#FF8A3D')}`};
const baunilha=`<g fill="none" stroke-linecap="round"><path d="M-5 4Q-22 22-13 38M7 4Q20 20 13 38" stroke="#3E1C09" stroke-width="8.500"/><path d="M-6 4Q-23 22-14 36M6 4Q19 20 12 36" stroke="#7A421E" stroke-width="4"/></g><g transform="translate(1.500 -1)">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0 0Q-13-12 0-29 13-12 0 0Z" fill="#E8C98B"/>`).join('')}</g><g transform="translate(0 -4)">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0 0Q-13-12 0-29 13-12 0 0Z" fill="${CR}"/>`).join('')}<circle r="10.500" fill="#FFD36B"/>${lua(10.5,'#EDB23E')}${face(-.5,1,.5,BR,'shut','#FF9E57')}</g>`;
const meia=`<g transform="rotate(-10)"><path d="M-15-30H15V0Q15 8 24 11 37 15 32 26 28 32 17 32H1Q-15 32-15 15Z" fill="#54B968"/><path d="M15-20V0Q15 8 24 11 37 15 32 26 28 32 17 32H4Q19 27 13 14 6 9 6 0V-20Z" fill="#37924B"/><path d="M34 19Q35 32 17 32H13Q15 18 34 19Z" fill="${RED}"/><path d="M-15 15Q-15 32 1 32 2 17-15 15Z" fill="${RED}"/><rect x="-18" y="-34" width="36" height="13" rx="5" fill="${CR}"/><path d="M9-34h4q5 0 5 5v3q0 5-5 5H9z" fill="${DARK[CR]}"/><path d="M-10-14v9" stroke="#8FDC9C" stroke-width="4" stroke-linecap="round"/>${face(0,3,.68,BR,'ugh')}</g>${FEDE}<path d="M-31-12q-7-7 0-14t0-13M30-18q7-7 0-14"/></g>`;
const alho=`<path d="M-3-20Q-4-30-8-35L5-37Q3-30 5-20Z" fill="${DARK[CR]}"/><path d="M0-26C4-13 27-11 27 9Q27 28 0 28T-27 9C-27-11-4-13 0-26Z" fill="${CR}"/><path d="M0-26C4-13 27-11 27 9Q27 28 0 28 20 20 18 5 14-10 0-26Z" fill="#E5D3A4"/><path d="M-10 25Q-20 8-3-14" fill="none" stroke="#E5D3A4" stroke-width="3" stroke-linecap="round"/><path d="M-21 6q1-7 7-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${face(-1,9,.72,BR,'ugh')}${FEDE}<path d="M-30-14q-7-7 0-14M30-12q7-7 0-14"/></g>`;
const peixe=`<path d="M16 0L37-17Q32 0 37 17Z" fill="#5A98D0"/><path d="M-6-16Q4-30 14-13Z" fill="#5A98D0"/><path d="M-32 2Q-8-26 22 0-8 28-32 2Z" fill="#9CCBF2"/><path d="M-26 8Q-2 16 22 0-8 28-32 2Z" fill="#5A98D0"/><path d="M-20-6q6-6 12-7" fill="none" stroke="#DDF0FF" stroke-width="4" stroke-linecap="round"/><path d="M5-7q5 6 0 13" fill="none" stroke="#5A98D0" stroke-width="3.500" stroke-linecap="round"/>${face(-11,1,.6,BR,'ugh')}${FEDE}<path d="M-20-20q-7-7 0-14M20-20q7-7 0-14"/></g>`;
const FR='M-12-92H12V-82C15-64 40-52 40-26 40-4 26 0 0 0S-40-4-40-26C-40-52-15-64-12-82Z';
const FRASCO=`<ellipse cy="1" rx="36" ry="6" fill="#120A5C" opacity=".55"/><clipPath id="bk"><path d="${FR}"/></clipPath><path d="${FR}" fill="#FFE6EF"/><g clip-path="url(#bk)"><g class="lq"><path d="M-105 0q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0v130H-105z" fill="#FFC3D8" transform="translate(12 -5)"/><path class="lc" d="M-105 0q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0v130H-105z" fill="#FF7F7A"/></g><path d="M12-92C15-64 40-52 40-26 40-4 26 0 0 0H-8C16-2 25-9 25-28 25-50 4-62 2-92Z" fill="#B8245E" opacity=".2"/><g class="bolhas" fill="#fff" opacity=".7"><circle cx="-20" cy="-8" r="3"/><circle cx="14" cy="-6" r="2.300"/><circle cx="-4" cy="-4" r="2"/></g></g><path d="M-30-38Q-32-26-29-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-25" cy="-48" r="3.200" fill="#fff"/><rect x="-14" y="-85" width="28" height="9" rx="2" fill="${DARK[YE]}"/><rect x="-19" y="-97" width="38" height="13" rx="6.500" fill="${YE}"/><path d="M8-97h4.500a6.500 6.500 0 0 1 0 13H8z" fill="${DARK[YE]}"/><path d="M-12-92.500h9" stroke="${LITE[YE]}" stroke-width="3.500" stroke-linecap="round"/><g class="bf">${face(0,-28,1.12,WN,'open','#FF6E9F')}</g>`;
const nuvem=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="vai" style="animation-delay:${-x/20|0}s"><path d="M-46 14Q-60 14-60 2T-44-11Q-40-28-20-27-6-42 13-33 24-30 27-19 47-24 54-9 66 14 44 14Z" fill="${c}"/><path d="M-59 4Q-48 8-34 3-18 11 0 4 20 11 36 3 48 7 57 1 60 14 44 14H-46Q-58 14-59 4Z" fill="${d}"/></g></g>`;
SCREENS.pocao=cx=>{
  const G=game(cx,{id:'luna',bg:VI,ink:CR,title:'SÓ QUANDO<br>ESCURECE',n:9,say:'Arrasta o frasco e pega só o que cheira bem.'});
  const R=58,MY=188,FY=H-88,HL=H-104,NO='#FFC3DD';
  const FRU=[cereja,pessego,ameixa],FLO=[flor(PK,DARK[PK],'#FFD6E5'),flor(CR,DARK[CR],'#fff'),flor('#FFA58F','#F0785F','#FFD9CF')],BAU=[baunilha],goods=[FRU,FLO,BAU],bads=[meia,alho,peixe];
  /* contador: fruta, flor e baunilha, cada uma enche em três */
  $('.pips',cx.el).className='pips recs';$('.recs',cx.el).innerHTML=[cereja,FLO[0],baunilha].map(q=>`<span class="rec"><svg viewBox="-40 -42 80 84">${q}</svg><svg class="ch" viewBox="-40 -42 80 84">${q}</svg></span>`).join('');
  const recs=$$('.rec',cx.el);
  const est=[],az=n=>{const s=Math.sin(n*12.9898)*43758.5453;return s-Math.floor(s)};for(let i=0;i<200&&est.length<24;i++){const x=20+az(i+3)*350,y=130+az(i+71)*Math.max(120,HL-230);if(Math.hypot(x-195,y-MY)>R+26&&est.every(q=>Math.hypot(q[0]-x,q[1]-y)>46))est.push([x,y,est.length])}
  const predio=`<g transform="translate(324 ${HL-22})"><rect x="-22" y="-62" width="44" height="80" rx="4" fill="#2C1FB8"/><path d="M8-62h10q4 0 4 4v76H8z" fill="#23188F"/><rect x="-26" y="-66" width="52" height="9" rx="4" fill="#3A2BD0"/>${[[-14,-48],[1,-48],[-14,-30],[1,-30],[-14,-12],[1,-12]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="9" height="11" rx="2" fill="${i===1||i===2?YE:'#4739DC'}"/>`).join('')}</g>`;
  const arv=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-20" stroke="#1C1278" stroke-width="6" stroke-linecap="round"/><path d="M0-66Q20-44 20-30A20 18 0 0 1-20-30Q-20-44 0-66Z" fill="#2C1FB8"/><path d="M0-66Q20-44 20-30A20 18 0 0 1-2-12Q12-26 0-66Z" fill="#23188F"/></g>`;
  const mato=(x,y)=>`<path d="M${x-7} ${y}q0-8-5-12M${x} ${y}v-15M${x+7} ${y}q0-8 5-12" fill="none" stroke="#3426C6" stroke-width="4" stroke-linecap="round"/>`;
  cx.el.insertAdjacentHTML('beforeend',`<svg class="full" viewBox="0 0 390 ${H}" aria-hidden="true"><g class="clar fb" opacity=".5"><circle cx="195" cy="${MY}" r="${R+92}" fill="#4032E6"/><circle cx="195" cy="${MY}" r="${R+56}" fill="#4A3CEB"/><circle cx="195" cy="${MY}" r="${R+26}" fill="#5749F0"/></g>
  ${est.map(([x,y,i])=>i%4===1?`<path class="fb" transform="translate(${x} ${y})" d="M0-8Q1.500-1.500 8 0 1.500 1.500 0 8-1.500 1.500-8 0-1.500-1.500 0-8Z" fill="${i%8===1?YE:CR}"/>`:`<circle class="fb" cx="${x}" cy="${y}" r="${2+i%3*.6}" fill="${CR}" style="animation:twinkle ${1.6+i%5*.5}s infinite ${i%7*.3}s"/>`).join('')}
  <g class="lu" style="transform-origin:195px ${MY}px"><g transform="translate(195 ${MY})"><g class="moon fb"><circle r="${R}" fill="#23188F"/>${lua(R,'#1B1177')}<g fill="#1B1177"><circle cx="-30" cy="-26" r="8"/><circle cx="22" cy="-36" r="6"/><circle cx="-12" cy="38" r="6"/></g><clipPath id="mk"><path class="mf" d="M-150 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0v170H-150z" transform="translate(0 ${R+8})"/></clipPath><g class="m1">${face(0,6,1.5,YE,'open')}</g><g clip-path="url(#mk)"><circle r="${R}" fill="${YE}"/>${lua(R,DARK[YE])}<g fill="${DARK[YE]}"><circle cx="-30" cy="-26" r="8"/><circle cx="22" cy="-36" r="6"/><circle cx="-12" cy="38" r="6"/></g><path d="M${-R*.78} ${-R*.2}Q${-R*.7} ${-R*.56} ${-R*.42} ${-R*.72}" fill="none" stroke="${LITE[YE]}" stroke-width="6" stroke-linecap="round"/><g class="mface">${face(0,6,1.5,BR,'open','#FF7F3D')}</g></g><circle r="${R+2}" fill="none" stroke="${YE}" stroke-width="5"/></g></g></g>
  <g class="nus">${nuvem(88,H*.42,.78,'#5144EE','#4538E4')}${nuvem(306,H*.55,.7,'#5144EE','#4538E4')}</g>
  <path d="M-20 ${HL-18}Q70 ${HL-62} 180 ${HL-22}T410 ${HL-40}V${H+20}H-20Z" fill="#2E21BE"/>${arv(38,HL-26,.9)}${arv(74,HL-32,.62)}${predio}${arv(366,HL-22,.72)}
  <g class="par"></g>
  <path d="M-20 ${HL+8}Q195 ${HL-28} 410 ${HL+8}V${H+20}H-20Z" fill="#23188F"/><path d="M-20 ${HL+8}Q195 ${HL-28} 410 ${HL+8}V${HL+17}Q195 ${HL-19}-20 ${HL+17}Z" fill="#3426C6"/>${mato(34,HL+44)}${mato(352,HL+56)}${mato(300,HL+30)}
  <g class="its"></g><g class="pot"><g class="sq fbb">${FRASCO}</g></g><g class="aroma"></g></svg>`);
  const S=$('.full',cx.el),pot=$('.pot',S),liq=$('.lq',S),its=$('.its',S),mf=$('.mf',S),moon=$('.moon',S),halo=$('.clar',S),sq=$('.sq',S);
  let x=195,tx=195,v=0,tilt=0,items=[],next=.6,bad=0,lvl=-4,tl=-4,T=0,stun=0,wave=0,last=195,ml=R+8,mt=R+8,volta=0;
  const cara=(e,ms)=>{$('.bf',S).innerHTML=face(0,-28,1.12,WN,e,'#FF6E9F');clearTimeout(cara.t);if(ms)cara.t=cx.later(()=>$('.bf',S).innerHTML=face(0,-28,1.12,WN,'open','#FF6E9F'),ms)};
  const luaCara=(e,ms)=>{const f=k=>{$('.m1',S).innerHTML=face(0,6,1.5,YE,k);$('.mface',S).innerHTML=face(0,6,1.5,BR,k,'#FF7F3D')};f(e);clearTimeout(luaCara.t);if(ms)luaCara.t=cx.later(()=>{if(G.n<9)f('open')},ms)};
  const FASE=()=>['Arrasta o frasco e pega só o que cheira bem.','Fruta tem. Agora quero flor!','Falta a baunilha para fechar.'][Math.min(2,G.n/3|0)];
  const mv=e=>{if(!G.over)tx=Math.max(62,Math.min(328,at(e)[0]))};
  S.addEventListener('pointerdown',e=>{mv(e);try{S.setPointerCapture(e.pointerId)}catch(_){}});S.addEventListener('pointermove',mv);
  hand(cx,[{transform:`translate(96px,${H-78}px)`},{transform:`translate(262px,${H-78}px)`},{transform:`translate(96px,${H-78}px)`}],2200);
  pot.setAttribute('transform',`translate(195 ${FY})`);
  kf(sq,[{transform:'translateY(160px)'},{transform:'none'}],760,{easing:E.soft,delay:300,fill:'backwards'});kf(moon,[{transform:'scale(.2)',opacity:0},{transform:'none',opacity:1}],760,{easing:E.pop,delay:160,fill:'backwards'});
  const spawn=()=>{const ph=Math.min(2,G.n/3|0),good=bad>=2||Math.random()<.6;bad=good?0:bad+1;const g=document.createElementNS('http://www.w3.org/2000/svg','g'),L=good?goods[ph]:bads;if(!good)g.dataset.bad=1;g.innerHTML=L[Math.random()*L.length|0];its.append(g);
    let X;do X=60+Math.random()*270;while(Math.abs(X-last)<54);last=X;items.push({g,good,ph,x:X,z0:0,y:Math.abs(X-195)<R+42?MY+R+44:160,s:150+T*2.2+Math.random()*40,r:Math.random()*30-15,w:(Math.random()-.5)*44,p:Math.random()*6})};
  cx.loop(dt=>{
    T+=dt;stun=Math.max(0,stun-dt);
    const a=(tx-x)*(stun?60:210)-v*22;v+=a*dt;x+=v*dt;tilt+=((-v*.035)-tilt)*Math.min(1,dt*12);
    pot.setAttribute('transform',`translate(${x.toFixed(1)} ${FY}) rotate(${Math.max(-20,Math.min(20,tilt)).toFixed(1)}) scale(1.06)`);
    lvl+=(tl-lvl)*Math.min(1,dt*5);ml+=(mt-ml)*Math.min(1,dt*4);wave=(wave+dt*70+Math.abs(v)*dt*.5)%60;liq.setAttribute('transform',`translate(${(wave-30).toFixed(1)} ${lvl.toFixed(1)}) rotate(${(-tilt*.8).toFixed(1)})`);
    mf.setAttribute('transform',`translate(${(30-wave*.999%60).toFixed(1)} ${ml.toFixed(1)})`);
    if(volta>0&&!G.over){volta-=dt;if(volta<=0)G.say(FASE())}
    if(!G.over){next-=dt;if(next<0){spawn();next=Math.max(.52,.92-T*.008)}}
    items=items.filter(o=>{o.z0=Math.min(1,o.z0+dt*4);o.y+=o.s*dt*o.z0;o.r+=o.w*dt;const X=o.x+Math.sin(o.p+o.y/60)*7;
      if(o.got){o.k=(o.k||1)-dt*6;if(o.k<=0){o.g.remove();return false}o.x+=(x-o.x)*.4;o.y=Math.min(o.y,FY-70);o.g.setAttribute('transform',`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${(o.r+(1-o.k)*160).toFixed(0)}) scale(${o.k.toFixed(2)})`);return true}
      const q=o.z0<1?1-Math.pow(1-o.z0,3)*Math.cos(o.z0*7):1,s=G.over?Math.max(0,(o.z=(o.z??1.06)-dt*3)):1.06*q;o.g.setAttribute('transform',`translate(${X.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.r.toFixed(1)}) scale(${s.toFixed(3)})`);
      if(!G.over&&o.y>FY-120&&o.y<FY-56&&Math.abs(X-x)<48){o.got=true;o.x=X;hit(o);return true}
      if(o.y>H+50||s<=0){o.g.remove();return false}return true});
  });
  function hit(o){
    if(o.good){const ph=G.n/3|0,k=G.n%3+1;SFX.good(G.n);SFX.plop();buzz(14);G.step();cara('shut',700);luaCara('shut',900);volta=0;
      kf(sq,[{transform:'scale(1)'},{transform:'scale(1.18,.84)',offset:.25},{transform:'scale(.92,1.1)',offset:.55},{transform:'scale(1)'}],420);
      FX.burst(x,FY-98,14,{v:260,sp:1.7,cs:[[RED,'#FFB38A',CR],[PK,CR,YE],[CR,'#FFD36B','#E8C98B']][ph],k:'c',life:.75,size:8});tl=-4-G.n*6.4;$('.lc',S).style.fill=['#FF7F7A','#FF8FB4',PK][Math.min(2,G.n/3|0)];
      const r=recs[Math.min(2,ph)];$('.ch',r).style.clipPath=`inset(${100-k*33.4}% 0 0 0)`;kf(r,[{transform:'none'},{transform:'scale(1.45) rotate(-10deg)',offset:.3},{transform:'none'}],480);
      mt=R-G.n/9*(2*R+8);halo.style.opacity=.5+G.n/18;kf(halo,[{transform:'scale(1)'},{transform:'scale(1.09)',offset:.35},{transform:'scale(1)'}],560);
      kf(moon,[{transform:'scale(1)'},{transform:'scale(1.1)',offset:.35},{transform:'scale(1)'}],480);
      if(G.n===9){G.over=true;tx=195;clearTimeout(luaCara.t);clearTimeout(cara.t);cx.later(final,520)}
      else if(k===3){G.say(FASE());FX.ring(195,MY,YE,5,R)}}
    else{stun=.5;SFX.no();buzz([40,30,40]);cara('ugh',900);luaCara('ugh',900);kf(sq,[0,-14,12,-8,6,0].map(r=>({transform:`rotate(${r}deg)`})),480);FX.burst(x,FY-102,14,{v:150,cs:['#B9E36A','#8CC63F'],k:'c',g:-120,life:1,size:15});G.say(['Eca! Isso não, amor.','Credo, esse é chulé.','Esse não entra na poção!'][bads.findIndex(b=>o.g.querySelector('path').getAttribute('d')===(/ d="([^"]+)"/.exec(b)||[])[1])===0?1:Math.random()<.5?0:2]);volta=1.9}
  }
  /* final: a lua cheia cresce e os dois aparecem na colina para sentir o cheiro */
  function final(){
    const e=Math.min(1.4,(H-360)/330),topo=HL-206*e/1.42,LR=Math.min(136,(topo-126)/2+20),LY=126+LR,z=LR/R;
    G.say('Lua cheia! Que cheiro bom, amor.');$('.m1',S).remove();$('.mface',S).innerHTML=face(0,4,1.5,BR,'shut','#FF7F3D');mt=-R-40;SFX.whoosh();buzz(20);kf($('.nus',S),[{opacity:1},{opacity:0}],420,{fill:'forwards'});
    kf($('.lu',S),[{transform:'none'},{transform:`translateY(${LY-MY}px) scale(${z})`}],1100,{easing:E.soft,fill:'forwards'});
    halo.style.transformOrigin='50% 50%';kf(halo,[{transform:'none',opacity:1},{transform:`translateY(${LY-MY}px) scale(${z*.86})`,opacity:1}],1100,{easing:E.soft,fill:'forwards'});
    $('.par',S).innerHTML=`<g transform="translate(103 ${HL-76*e}) scale(${e})"><g class="s1">${gui({cam:TL,esc:DARK[TL],e:'shut'})}</g></g><g transform="translate(287 ${HL-72*e}) scale(${e})"><g class="s2">${bea({cam:RED,esc:DARK[RED],e:'shut'})}</g></g>`;
    [['.s1',420],['.s2',560]].forEach(([q,d])=>{kf($(q,S),[{transform:'translateY(230px)'},{transform:'translateY(-12px)',offset:.6},{transform:'none'}],680,{delay:d,fill:'backwards'});cx.later(()=>{SFX.pop(d>500?5:3)},d+120)});
    /* cheiro subindo do frasco */
    const AR=$('.aroma',S),bY=FY-108;
    AR.innerHTML=`<g fill="none" stroke-linecap="round" stroke-width="6">${[[`M195 ${bY}q-26-22 0-44t0-44q-16-20 0-34`,CR],[`M184 ${bY+2}q-34-10-24-36t-14-40`,NO],[`M206 ${bY+2}q34-10 24-36t14-40`,'#FFD36B']].map(([d,c],i)=>`<path class="fio" d="${d}" stroke="${c}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" data-i="${i}"/>`).join('')}</g>`;
    const solta=()=>{$$('.fio',AR).forEach((p,i)=>kf(p,[{strokeDashoffset:1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.45},{strokeDashoffset:-1,opacity:1}],2300,{delay:i*220,easing:'ease-in-out',fill:'forwards'}))};
    cx.later(solta,1250);cx.later(solta,3900);
    [cereja,FLO[0],baunilha,FLO[1],pessego].forEach((q,i)=>cx.later(()=>{
      const g=document.createElementNS('http://www.w3.org/2000/svg','g');AR.append(g);g.innerHTML=q;const an=[172,8,143,37,90][i]/57.296,dx=Math.cos(an)*(LR+8),dy=LY+Math.sin(an)*(LR+(i===4?30:8))-bY;SFX.pop(i+1);
      g.animate(Array.from({length:13},(_,j)=>{const t=j/12;return{transform:`translate(${195+dx*Math.sin(t*1.57)+Math.sin(t*6.3+i)*9}px,${bY+dy*t}px) rotate(${(i%2?-1:1)*(1-t)*140}deg) scale(${.2+.62*Math.sin(Math.min(1,t*1.6)*1.57)})`}}),{duration:RM.matches?1:1700,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'})},1250+i*150));
    cara('shut');
    cx.later(()=>{FX.ring(195,LY,YE,7,LR);FX.burst(195,LY,40,{cs:[YE,CR,PK],v:520});G.over=false;G.win('Lua cheia! Que cheiro bom, amor.',3700)},1150);
    cx.later(()=>$$('.s1 .cab,.s2 .cab',S).forEach((q,i)=>kf(q,[{transform:'none'},{transform:'translateY(-4px) rotate('+(i?-5:5)+'deg)',offset:.5},{transform:'none'}],1300,{delay:i*160,easing:'ease-in-out'})),1900);
  }
};
/* ===== 3. Pronto em minutos: três pedidos, três gestos ===== */
const brilha=(p,w=4)=>`<path d="${p}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${w}" stroke-linecap="round"/>`;
const ING={
  cenoura:`<g transform="rotate(28)"><path d="M0-19q-9-9-13-20M0-19q0-11 3-21M0-19q8-7 15-15" stroke="${DARK[GR]}" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(1.500 1)"/><path d="M0-19q-9-9-13-20M0-19q0-11 3-21M0-19q8-7 15-15" stroke="${GR}" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M-14-16q14-9 28 0q-2 33-14 46q-12-13-14-46z" fill="#FF8A2B"/><path d="M4-20q6 1 10 4-2 33-14 46-2-2-4-5Q6 8 4-20z" fill="#E86E12"/><path d="M-11 12l6 1M9 3l-5 1M-7 19l5 1" stroke="#C95A08" stroke-width="2.200" stroke-linecap="round"/>${brilha('M-9-12v9',3.500)}${face(-1,-3,.68,BR,'shut','#FFB27A')}</g>`,
  batata:`<path d="M-27 3q-3-27 22-26 31-3 32 21 0 25-29 25-23 0-25-20z" fill="#DDA75F"/><path d="M12-22Q27-16 27-2 27 23-2 23-14 23-20 17 14 22 17-2 18-14 12-22Z" fill="#BE843F"/><g fill="#A56E30"><circle cx="-16" cy="-11" r="2.300"/><circle cx="18" cy="11" r="2.500"/><circle cx="-13" cy="13" r="1.800"/></g>${brilha('M-20-3q1-8 7-12')}${face(-2,0,.82,BR,'shut','#E88C5A')}`,
  cebola:`<path d="M-4-24q-3-6-1-12M2-24q1-7 5-10" stroke="${GR}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M0-30q3 12 14 17 15 7 15 20 0 19-29 19t-29-19q0-13 15-20 11-5 14-17z" fill="#D07BCB"/><path d="M8-17q3 2 6 4 15 7 15 20 0 19-29 19 18-4 18-20 0-14-10-23z" fill="#A9519F"/><path d="M-13 21q-9-17 4-32" stroke="#EFB3EB" stroke-width="3" fill="none" stroke-linecap="round"/>${face(1,8,.78,CR,'shut','#F09CC0')}`,
  bota:`<path d="M-15-28h23v32q15 2 20 9 3 5 0 11h-43z" fill="#8A5129"/><path d="M0-28h8v32q15 2 20 9 3 5 0 11H12Q20 14 4 10 0 8 0 0z" fill="#6A3A1B"/><path d="M-16 23h45v7q0 2-2 2h-8v-4H2v4h-16q-2 0-2-2z" fill="${BR}"/><path d="M-18-32h29v9h-29z" fill="#C98A52"/><path d="M3-32h8v9H3z" fill="#A9683A"/><path d="M2-15h6M2-8h6" stroke="${CR}" stroke-width="2.600" stroke-linecap="round"/>${face(-5,4,.56,CR,'open')}`,
  picole:`<path d="M-5 12h10v18q0 4-5 4t-5-4z" fill="#E8C48A"/><path d="M1 12h4v18q0 4-5 4 1-1 1-4z" fill="#C79C5C"/><path d="M-19-22q0-13 19-13t19 13v26q0 9-9 9h-20q-9 0-9-9z" fill="${PK}"/><path d="M6-34.500q13 2 13 12.500v26q0 9-9 9H2q8-1 8-10v-26q0-8-4-11.500z" fill="${DARK[PK]}"/><path d="M-19-14v-8q0-13 19-13t19 13v5q-4 6-8 0-4 8-10 1-5 8-10-1-5 7-10 3z" fill="#8E3B2A"/>${brilha('M-13-24q3-5 9-6',3.500)}${face(-1,-3,.72,WN,'shut','#FF6E9F')}`,
  pato:`<path d="M-24 7q0 20 25 20 27 0 27-24-10 4-14-2 2-24-16-24-16 0-16 15 0 6 3 9-6 3-10-1 0 4 1 7z" fill="${YE}"/><path d="M28 3q0 24-27 24-10 0-17-4 26 3 31-16 5 0 13-4z" fill="${DARK[YE]}"/><path d="M0 11q9 7 17-3-1 11-9 11-7 0-8-8z" fill="${DARK[YE]}"/><path d="M-17-7l-14 3 13 7z" fill="${RED}"/><path d="M-30-3l12 5 1-3z" fill="${DARK[RED]}"/><ellipse cx="-6" cy="-9" rx="3" ry="3.800" fill="${BR}"/><circle cx="-7" cy="-10.500" r="1.200" fill="#fff"/><ellipse cx="-3" cy="-1" rx="4" ry="2.600" fill="#FF8A5C"/>${brilha('M-9-17q4-3 8-1',3)}`
};
/* panela: fundo, conteúdo, frente. O conteúdo fica entre a borda de trás e a da frente */
const POT=(e='open',cont='')=>`<g><rect x="-126" y="-46" width="36" height="20" rx="10" fill="${BR}"/><rect x="90" y="-46" width="36" height="20" rx="10" fill="${BR}"/><path d="M-119-41h14M105-41h14" stroke="#6B4632" stroke-width="4" stroke-linecap="round"/></g><ellipse cy="-62" rx="102" ry="19" fill="${LITE[RED]}"/><ellipse cy="-62" rx="94" ry="14.500" fill="#7A1A08"/><g class="cont">${cont}</g><path d="M-98-62A98 17 0 0 0 98-62V4q0 64-64 64H-34q-64 0-64-64z" fill="${RED}"/><path d="M98-62V4q0 64-64 64H8Q66 62 66 2V-49.500Q98-54 98-62z" fill="${DARK[RED]}"/><path d="M-102-62A102 19 0 0 0 102-62V-54A102 19 0 0 1-102-54Z" fill="${LITE[RED]}"/><path d="M62-47.500A102 19 0 0 0 102-62V-54A102 19 0 0 1 62-39.500Z" fill="${RED}"/><path d="M-80-28V4" stroke="${LITE[RED]}" stroke-width="9" stroke-linecap="round"/><circle cx="-79" cy="22" r="4.500" fill="${LITE[RED]}"/><g class="pf">${face(-6,8,2.1,CR,e,'#FF8A6E')}</g>`;
const liq=(c,l)=>`<ellipse class="liq" cy="-58" rx="92" ry="12.500" fill="${c}"/><ellipse class="liq2" cx="-22" cy="-60" rx="46" ry="4" fill="${l}"/>`;
/* fogão embaixo da panela: grade, pés e chamas do tamanho do vão */
const fogao=(y,g)=>`<g transform="translate(195 ${y})"><ellipse cy="${g+3}" rx="124" ry="9" fill="#B87400" opacity=".55"/>${[-60,-30,0,30,60].map((x,i)=>`<g transform="translate(${x} ${g}) scale(1 ${Math.max(.5,g/40)})"><path class="fogo" style="animation-delay:${-i*.17}s" d="M0-34Q13-18 10-8 7 0 0 0T-10-8Q-11-16-5-22-3-26 0-34Z" fill="#FF6A2B"/><path class="fogo" style="animation-delay:${-i*.23}s" d="M0-20Q7-10 5-4 3 0 0 0T-5-4Q-5-9 0-20Z" fill="#FFE59A"/></g>`).join('')}<path d="M-104 1V${g+2}M104 1V${g+2}" stroke="#3B2A22" stroke-width="9" stroke-linecap="round"/><rect x="-114" y="-3" width="228" height="10" rx="5" fill="#3B2A22"/><path d="M-106 0H40" stroke="#6B4632" stroke-width="3" stroke-linecap="round"/></g>`;
const vapor=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75">${[-34,0,34].map((q,i)=>`<path class="fumaca" style="animation-delay:${-i*.7}s" d="M${q} 0q-9-10 0-20t0-20"/>`).join('')}</g>`;
/* touca de chef */
const TOUCA=`<path d="M-24-30V-46Q-42-50-37-65-31-78-16-73-10-86 4-83 17-85 21-74 37-76 39-62 40-50 25-46V-30Z" fill="#fff"/><path d="M12-81Q19-81 21-74 37-76 39-62 40-50 25-46V-30H12V-46Q24-52 22-62 20-68 12-69Z" fill="#D9E2EC"/><path d="M-27-37Q0-29 28-37V-25Q0-18-27-25Z" fill="#fff"/><path d="M-27-28Q0-20 28-28V-25Q0-18-27-25Z" fill="#C3CEDB"/>`;
SCREENS.panela=cx=>{
  const G=game(cx,{id:'kit',bg:YE,title:'PRONTO EM<br>MINUTOS',n:3,say:'Pedido 1: sopa! Joga na panela só o que vai na sopa.'});
  const BY=Math.round(H*.63);
  /* cozinha: azulejo, bancada e armário */
  let az='';for(let y=118;y<BY;y+=44)az+=`M0 ${y}H390`;for(let y=118,l=0;y<BY;y+=44,l++)for(let x=(l%2)*32.500;x<=390;x+=65)az+=`M${x} ${y}V${Math.min(BY,y+44)}`;
  cx.el.insertAdjacentHTML('afterbegin',`<svg class="abs" style="left:0;top:0" width="390" height="${H}" viewBox="0 0 390 ${H}" aria-hidden="true"><path d="${az}" stroke="#F59F00" stroke-width="3" fill="none"/><path d="M0 ${BY}h390V${H+9}H0z" fill="#E08E00"/><path d="M0 ${BY+26}h390v12H0z" fill="#C97A00"/><path d="M0 ${BY-2}h390v28H0z" fill="${CR}"/><path d="M0 ${BY+16}h390v10H0z" fill="${DARK[CR]}"/>${[20,203].map(x=>`<rect x="${x}" y="${BY+50}" width="167" height="${H}" rx="14" fill="#EB9A08"/><rect x="${x+3.500}" y="${BY+53.500}" width="160" height="${H}" rx="11" fill="none" stroke="#C97A00" stroke-width="3"/>`).join('')}</svg>`);
  cx.el.insertAdjacentHTML('beforeend','<div class="work" style="position:absolute;inset:0"></div>');
  const wk=$('.work',cx.el),PY=Math.round(H*.5);
  const swap=f=>{kf(wk,[{transform:'none',opacity:1},{transform:'translateX(-60px)',opacity:0}],260,{easing:E.in}).then(()=>{wk.innerHTML='';f();kf(wk,[{transform:'translateX(70px)',opacity:0},{transform:'none',opacity:1}],620,{easing:E.soft})})};
  const ok=(m,f)=>{G.step();SFX.good(G.n+3);buzz(25);FX.burst(195,PY-60,26,{v:460,sp:2.2});if(G.n===3){G.win(m);return}G.say(m);cx.later(()=>swap(f),1250)};
  const potEl=(y=PY,cont='')=>{wk.insertAdjacentHTML('beforeend',`<svg class="full" style="pointer-events:none" viewBox="0 0 390 ${H}" aria-hidden="true">${fogao(y+70,Math.max(18,BY-y-68))}</svg><svg class="abs pt" style="left:65px;top:${y-92}px;transform-origin:50% 100%" width="260" height="170" viewBox="-130 -92 260 170" aria-hidden="true">${POT('open',cont)}</svg>`);return $('.pt',wk)};
  const mood=(p,e,ms)=>{const f=$('.pf',p);f.innerHTML=face(-6,8,2.1,CR,e,'#FF8A6E');if(ms)cx.later(()=>f.innerHTML=face(-6,8,2.1,CR,'open','#FF8A6E'),ms)};
  /* pedido 1: tocar */
  (function(){
    const p=potEl(PY,liq('#7FD3EE','#C5F0FC')),want=['cenoura','batata','cebola'];let n=0;
    const names=['bota','cenoura','picole','cebola','pato','batata'],lbl={picole:'picolé'};
    wk.insertAdjacentHTML('beforeend',`<div class="abs" style="left:21px;right:21px;bottom:${Math.max(18,H*.045)}px;--ih:${H<720?76:88}px;display:grid;grid-template-columns:repeat(3,1fr);gap:${H<720?12:14}px 12px;justify-items:center">${names.map(k=>`<button class="ing" data-k="${k}" aria-label="${lbl[k]||k}"><svg width="76" height="76" viewBox="-38 -38 76 76" aria-hidden="true">${ING[k]}</svg></button>`).join('')}</div>`);
    const vao=PY-92-122,ch=Math.min(100,vao-10),CT=Math.round(122+(vao-ch)/2);
    wk.insertAdjacentHTML('beforeend',`<div class="abs cmd" style="left:88px;top:${CT}px;width:214px;height:${ch}px">${svg(214,ch,`<g transform="translate(0 5)" opacity=".2" fill="${BR}"><path d="M8 0H206q8 0 8 8V${ch-9}l-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8L0 ${ch-9}V8Q0 0 8 0Z"/></g><path d="M8 0H206q8 0 8 8V${ch-9}l-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8-10.700-8-10.700 8L0 ${ch-9}V8Q0 0 8 0Z" fill="${CR}"/><rect x="84" y="-9" width="46" height="17" rx="5" fill="${RED}"/><path d="M84 3h46q0 5-5 5H89q-5 0-5-5z" fill="${DARK[RED]}"/>`,'class="abs" style="left:0;top:0"')}<b>SOPA</b><div>${want.map(()=>'<span class="vg"></span>').join('')}</div></div>`);
    const vg=$$('.vg',wk);kf($('.cmd',wk),[{transform:'translateY(-60px) rotate(-10deg)',opacity:0},{transform:'none',opacity:1}],700,{easing:E.pop,delay:200,fill:'backwards'});
    rise($$('.ing',wk),55,60,240);
    const NAO={bota:'Bota na sopa não, amor!',picole:'Picolé vai derreter aí dentro.',pato:'O pato é amigo, deixa ele.'};
    $$('.ing',wk).forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.k;if(b.used||G.over)return;
      if(!want.includes(k)){nope(b);SFX.no();buzz([30,40,30]);mood(p,'ugh',700);G.say(NAO[k]);return}
      b.used=true;const[x,y]=mid(b);SFX.tap();to(b,{opacity:1,transform:'none'},{opacity:.35,transform:'scale(.86)'},260,E.out);b.firstElementChild.style.opacity=0;
      toss(cx,`<svg width="76" height="76" viewBox="-38 -38 76 76">${ING[k]}</svg>`,[x,y],[195,PY-56],{w:76,h:76,up:150,end:.7}).then(()=>{if(!cx.alive)return;SFX.plop();buzz(16);squash(p);mood(p,'shut',600);$('.cont',p).insertAdjacentHTML('beforeend',`<g transform="translate(${[-48,44,-2][n]} -66) scale(.62)"><g class="boia" style="animation-delay:${-n*.6}s">${ING[k]}</g></g>`);{const L=$('.liq',p),M=$('.liq2',p),c=[['#A8D8C0','#D9F2E2'],['#F2C36B','#FFE3A6'],['#FF9A3D','#FFC98A']][n];L.style.fill=c[0];M.style.fill=c[1]}FX.burst(195,PY-66,16,{v:300,sp:1.8,cs:['#FFD36B',CR,'#FF8A2B'],k:'c',life:.8});
        const s=vg[n];s.innerHTML=`<svg width="40" height="40" viewBox="-38 -38 76 76" aria-hidden="true">${ING[k]}</svg>`;s.classList.add('ok');kf(s,[{transform:'scale(0) rotate(-60deg)'},{transform:'none'}],560,{easing:E.pop});
        if(++n===3){wk.insertAdjacentHTML('beforeend',`<svg class="full" style="pointer-events:none" viewBox="0 0 390 ${H}">${vapor(195,PY-86,.9)}</svg>`);ok('Sopa no fogo!',agua)}else G.say(n===1?'Boa! Faltam dois.':'Só mais um.')})}));
  })();
  /* pedido 2: segurar e soltar na linha */
  function agua(){
    G.say('Pedido 2: macarrão! Segura para pôr água e solta na faixa verde.');
    const QY=Math.max(PY,384),GY=Math.round((Math.max(BY+26,QY+100)+H)/2),p=potEl(QY,`<ellipse class="liq" cy="-54" rx="88" ry="9" fill="#7FD3EE" opacity="0"/><g class="massa" stroke-linecap="round">${Array.from({length:13},(_,i)=>`<path d="M${-72+i*7} -50L${-104+i*9.500} ${-116-(i*37%17)}" stroke="${i%2?'#FFD66B':'#F2B93B'}" stroke-width="6"/>`).join('')}</g>`);
    wk.insertAdjacentHTML('beforeend',`<svg class="full wt" viewBox="0 0 390 ${H}"><g transform="translate(195 ${QY})"><path class="jet" d="M-12-150C6-146 4-110 4-66" fill="none" stroke="#9CEBFF" stroke-width="14" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g><g transform="translate(195 ${GY})"><circle cy="7" r="53" fill="#A86400"/><g class="gota"><circle r="53" fill="${CR}"/><circle r="44" fill="none" stroke="#FFE3A6" stroke-width="4"/><path d="M0-29Q21-3 21 9A21 21 0 0 1-21 9Q-21-3 0-29Z" fill="#4CC9F0"/><path d="M0-29Q21-3 21 9A21 21 0 0 1-4 29.500Q12 24 12 6 12-10-2-26Z" fill="#2BA7D2"/><path d="M-12 8q0 8 7 11" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/></g></g><g class="kt" style="transform-origin:118px ${QY-190}px"><g transform="translate(118 ${QY-186})"><path d="M-27-38Q-4-76 21-38" fill="none" stroke="${BR}" stroke-width="10" stroke-linecap="round"/><path d="M-18-52Q-5-62 9-55" fill="none" stroke="#6B4632" stroke-width="3.500" stroke-linecap="round"/><path d="M26-10l36-16q4 0 6 4l2 6L30 18z" fill="${TL}"/><path d="M30 18L70-16l-2-6L30 6z" fill="${DARK[TL]}"/><path d="M-42-16q0-24 38-24t38 24V10q0 13-13 13h-50q-13 0-13-13z" fill="${TL}"/><path d="M14-37Q34-32 34-16V10q0 13-13 13H-6Q20 20 20-6 20-26 14-37z" fill="${DARK[TL]}"/><path d="M-24-39h40q4 0 4 4t-4 4h-40q-4 0-4-4t4-4z" fill="${LITE[TL]}"/><circle cx="-4" cy="-44" r="6" fill="${RED}"/><path d="M-33-14v10" stroke="${LITE[TL]}" stroke-width="6" stroke-linecap="round"/>${face(-7,-6,1.1,BR,'open',PK)}</g></g>
    <g transform="translate(340 ${QY-60})"><clipPath id="tk"><rect x="-19" y="-100" width="38" height="200" rx="19"/></clipPath><rect x="-26" y="-103" width="52" height="214" rx="26" fill="${BR}" opacity=".18"/><rect x="-26" y="-107" width="52" height="214" rx="26" fill="${CR}"/><rect x="-19" y="-100" width="38" height="200" rx="19" fill="${DARK[CR]}"/><g clip-path="url(#tk)"><rect x="-19" y="-64" width="38" height="34" fill="#7BD98F"/><rect class="nv" x="-19" y="100" width="38" height="200" fill="#4CC9F0" opacity=".88"/><path d="M-11-86V84" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/><path d="M19-10H9M19 20H12M19 50H9M19 80H12" stroke="${BR}" stroke-opacity=".28" stroke-width="3"/></g><path d="M-19-64h38M-19-30h38" stroke="${DARK[GR]}" stroke-width="3.500"/><g class="mira" transform="translate(-26 -47)"><path d="M-13-9L1 0L-13 9Q-16 0-13-9Z" fill="${GR}" stroke="${CR}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/></g></g></svg>`);
    const S=$('.wt',wk),kt=$('.kt',S),jet=$('.jet',S),nv=$('.nv',S);let l=0,on=false,lock=false,open=false,snd=0;
    const lift=v=>{to(kt,{transform:v?'rotate(0deg)':'rotate(24deg)'},{transform:v?'rotate(24deg)':'rotate(0deg)'},420,E.soft)};
    const got=$('.gota',S),dn=e=>{if(lock)return;on=true;lift(1);got.style.transform='translateY(6px) scale(.96)';mood(p,'wow');jet.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:RM.matches?1:170,fill:'forwards'})};
    const up=()=>{if(!on)return;on=false;lift(0);got.style.transform='';jet.animate([{strokeDashoffset:0},{strokeDashoffset:-1}],{duration:RM.matches?1:170,fill:'forwards'});
      if(l>=.65&&l<=.82){lock=true;mood(p,'shut');squash(p);kf($('.massa',p),[{transform:'none'},{transform:'translate(26px,52px) scale(1,.35)'}],520,{easing:E.in,fill:'forwards'}).then(()=>{const c=$('.cont',p);if(!c)return;$('.massa',p).remove();c.insertAdjacentHTML('beforeend',`<path d="M-86-58q10-16 24-5 9-15 24-4 10-14 24-3 12-14 25 0 11-13 24 1 12-11 24 3 13-9 17 8z" fill="#FFD66B"/><path d="M-72-58q8-10 15 0M-44-59q8-11 16 0M-14-60q8-11 16 0M16-59q8-10 16 1M46-57q8-10 15 1" fill="none" stroke="#E9A92C" stroke-width="3.500" stroke-linecap="round"/>`);SFX.plop();S.insertAdjacentHTML('beforeend',vapor(195,QY-84,.9))});ok('Na medida! Tá craque.',mexe)}else if(l<.65){mood(p,'open');G.say(l>.45?'Quase! Só mais um golinho.':'Põe mais água, amor.')}};
    S.addEventListener('pointerdown',e=>{try{S.setPointerCapture(e.pointerId)}catch(_){}dn(e)});S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);
    hand(cx,[{transform:`translate(190px,${GY+16}px) scale(1.12)`},{transform:`translate(190px,${GY+6}px) scale(.94)`,offset:.2},{transform:`translate(190px,${GY+6}px) scale(.94)`,offset:.8},{transform:`translate(190px,${GY+16}px) scale(1.12)`}],1900);
    cx.loop(dt=>{if(!S.isConnected)return false;
      if(on){l+=dt*(.2+l*.14);snd-=dt;if(snd<0){SFX.t(260+l*420,.07,{k:'sine',v:.06});snd=.07}if(Math.random()<.5)FX.burst(199,QY-64,1,{v:130,sp:2,cs:['#9CEBFF'],k:'c',life:.4,size:7});
        if(l>1){on=false;lock=true;lift(0);got.style.transform='';jet.animate([{strokeDashoffset:0},{strokeDashoffset:-1}],{duration:170,fill:'forwards'});SFX.no();buzz([60,40,60]);nope(p);mood(p,'ugh');FX.burst(195,QY-70,40,{v:420,sp:2.6,cs:['#9CEBFF','#4CC9F0'],k:'c'});G.say('Transbordou! Respira e tenta de novo.');cx.later(()=>{open=true},700)}}
      if(open){l=Math.max(0,l-dt*1.2);if(!l){open=lock=false;mood(p,'open')}}
      nv.setAttribute('y',(100-l*200).toFixed(1));const q=$('.liq',p);if(q)q.setAttribute('opacity',Math.min(1,l*3).toFixed(2))});
  }
  /* pedido 3: girar */
  function mexe(){
    G.say('Pedido 3: risoto! Mexe em círculos sem parar.');
    const CY=Math.round(H*.55),R=128,need=5*6.283,FT=Math.max(134,CY-206),FB=Math.min(H-22,CY+252);
    const grains=Array.from({length:46},(_,i)=>{const a=i*2.4,r=12+Math.sqrt(i)*13.4;return{a,r,c:[CR,'#FFE7A8','#FFF1C9'][i%3],o:i*37%360}});
    wk.insertAdjacentHTML('beforeend',`<svg class="full mx" viewBox="0 0 390 ${H}"><rect x="-200" y="118" width="800" height="${H}" fill="#EFA00C"/><path d="M-200 118H600" stroke="#D88C00" stroke-width="6"/><rect x="20" y="${FT+8}" width="350" height="${FB-FT}" rx="34" fill="#A86400" opacity=".55"/><rect x="20" y="${FT}" width="350" height="${FB-FT}" rx="34" fill="${CR}"/><rect x="29" y="${FT+9}" width="332" height="${FB-FT-18}" rx="26" fill="none" stroke="${DARK[CR]}" stroke-width="4"/>${FB-CY>232?[78,156,234,312].map((x,i)=>`<g transform="translate(${x} ${FB-36})"><circle cy="4" r="17" fill="${DARK[CR]}"/><circle r="17" fill="${i===1?RED:'#5A4033'}"/><path transform="rotate(${i===1?48:0})" d="M0-3V-12" stroke="${CR}" stroke-width="4.500" stroke-linecap="round"/></g>`).join(''):''}<g transform="translate(195 ${CY})"><g stroke="#5A4033" stroke-width="11" stroke-linecap="round">${[0,45,90,135].map(a=>`<path transform="rotate(${a})" d="M-172 0H172"/>`).join('')}</g><circle r="166" fill="none" stroke="#5A4033" stroke-width="9"/><ellipse cy="13" rx="${R+24}" ry="${R+22}" fill="${BR}" opacity=".18"/><rect x="-175" y="-19" width="350" height="38" rx="17" fill="${BR}"/><path d="M-165-9h14M151-9h14" stroke="#6B4632" stroke-width="5" stroke-linecap="round"/><circle r="${R+23}" fill="${DARK[RED]}"/><circle cy="-3" r="${R+21}" fill="${RED}"/><path d="M${-(R+12)*.9} ${-(R+12)*.5}A${R+12} ${R+12} 0 0 1 ${-(R+12)*.4} ${-(R+12)*.93}" fill="none" stroke="${LITE[RED]}" stroke-width="6" stroke-linecap="round"/><circle r="${R+9}" fill="none" stroke="#7A1A08" stroke-opacity=".45" stroke-width="11"/><circle class="arc" r="${R+9}" fill="none" stroke="${CR}" stroke-width="11" stroke-linecap="round" pathLength="1" stroke-dasharray="0 1" transform="rotate(-90)"/><circle r="${R}" fill="#7A1A08"/><circle class="cr" cy="3" r="${R-7}" fill="#F3C65B"/><g class="gs">${grains.map((g,i)=>i%9===4?`<g><circle r="7.500" fill="${GR}"/><circle cx="-2" cy="-2.500" r="2.300" fill="${LITE[GR]}"/></g>`:i%11===7?`<g><path d="M-10 3q0-12 10-12t10 12z" fill="#C98A52"/><path d="M-4 3h8v7h-8z" fill="#F1D9B5"/></g>`:`<g><ellipse cy="1.500" rx="8.500" ry="4.500" fill="#D9A23C"/><ellipse rx="8.500" ry="4.500" fill="${g.c}"/></g>`).join('')}</g><g class="rf" opacity="0">${face(0,0,2.6,BR,'shut','#FFB38A')}</g><g class="sp"><ellipse cx="5" cy="7" rx="21" ry="26" fill="${BR}" opacity=".18"/><path d="M0-18L36-152" stroke="#8A5129" stroke-width="16" stroke-linecap="round"/><path d="M-2-18L33-152" stroke="#BE7A43" stroke-width="10" stroke-linecap="round"/><ellipse rx="20" ry="26" fill="#BE7A43"/><ellipse cx="2" cy="3" rx="13" ry="18" fill="#8A5129"/><path d="M-14-8q2-10 9-13" fill="none" stroke="#E3A871" stroke-width="4" stroke-linecap="round"/></g></g></svg>`);
    const S=$('.mx',wk),sp=$('.sp',S),gs=[...$('.gs',S).children],arc=$('.arc',S),cr=$('.cr',S);
    let on=false,ang=-1.2,la=0,sum=0,sv=0,rot=0,px=60,py=-40,qx=60,qy=-40,half=false,fin=false,tk=0;
    const pos=e=>{const[x,y]=at(e);let dx=x-195,dy=y-CY;const d=Math.hypot(dx,dy)||1,m=Math.min(d,R-34);qx=dx/d*m;qy=dy/d*m;return[Math.atan2(dy,dx),d]};
    S.addEventListener('pointerdown',e=>{if(fin)return;try{S.setPointerCapture(e.pointerId)}catch(_){}on=true;la=pos(e)[0]});
    S.addEventListener('pointermove',e=>{if(!on||fin)return;const[a,d]=pos(e);let da=a-la;if(da>3.1416)da-=6.2832;if(da<-3.1416)da+=6.2832;la=a;if(d<22)return;da=Math.max(-.6,Math.min(.6,da));sum+=Math.abs(da);sv+=da*3.2});
    const up=()=>on=false;S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);
    const ring=[];for(let i=0;i<=12;i++){const a=i/12*6.283-1.57;ring.push({transform:`translate(${195+76*Math.cos(a)-14}px,${CY+76*Math.sin(a)-4}px)`})}
    hand(cx,ring,1900);
    cx.loop(dt=>{if(!S.isConnected)return false;
      sv*=Math.pow(.05,dt);rot+=sv*dt*2;px+=(qx-px)*Math.min(1,dt*18);py+=(qy-py)*Math.min(1,dt*18);
      const k=Math.min(1,sum/need);sp.setAttribute('transform',`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${Math.max(-14,Math.min(14,sv*2)).toFixed(1)})`);
      arc.setAttribute('stroke-dasharray',`${k} 1`);cr.setAttribute('fill',`rgb(${243+k*12|0},${198+k*26|0},${91+k*49|0})`);
      gs.forEach((g,i)=>{const q=grains[i],a=q.a+rot*(1.25-q.r/R*.6),s=1+k*.45;g.setAttribute('transform',`translate(${(q.r*Math.cos(a)).toFixed(1)} ${(q.r*Math.sin(a)).toFixed(1)}) rotate(${(q.o+a*57).toFixed(0)}) scale(${s})`)});
      const n=sum/6.283|0;if(n>tk&&!fin){tk=n;SFX.good(n);buzz(10);FX.burst(195+px,CY+py,7,{v:190,cs:['#FFE7A8',CR],k:'c',life:.6,size:7})}
      if(k>.5&&!half){half=true;G.say('Tá ficando cremoso, continua!')}
      if(k>=1&&!fin){fin=true;on=false;to(sp,{opacity:1},{opacity:0},300,E.out);const f=$('.rf',S);f.setAttribute('opacity',1);kf(f,[{opacity:0},{opacity:1}],300);G.step();FX.burst(195,CY,40,{v:520,k:'h',cs:[RED,PK,CR],size:15});SFX.good(7);G.over=true;G.say('Prontinho! Pode servir.');cx.later(servir,1250)}});
  }
  /* final: a chef serve e o Gui já está de garfo na mão */
  function servir(){
    const MY=Math.round(H*.7),e=Math.min(1.42,(MY-150)/210);SFX.whoosh();
    kf(wk,[{transform:'none',opacity:1},{transform:'scale(.9)',opacity:0}],240,{easing:E.in}).then(()=>{
      wk.innerHTML=`<svg class="full" viewBox="0 0 390 ${H}" aria-hidden="true"><g transform="translate(112 ${MY-88*e}) scale(${e})"><g class="s1">${gui({cam:'#3F7BE0',esc:'#2F5FB4',e:'shut'})}<path d="M-46 78Q-60 60-55 38" fill="none" stroke="#2F5FB4" stroke-width="17" stroke-linecap="round"/><path d="M-55 30V-12M-62-12V-24M-55-12V-26M-48-12V-24M-62-14Q-62-4-55-4T-48-14" fill="none" stroke="#C9D2DE" stroke-width="4.500" stroke-linecap="round"/><circle cx="-55" cy="28" r="9.500" fill="${PELE.g[0]}"/></g></g><g transform="translate(272 ${MY-84*e}) scale(${e})"><g class="s2">${bea({cam:'#fff',esc:'#CBD5E2',chapeu:TOUCA,extra:`<path d="M-13 50Q0 64 13 50L9 64Q0 70-9 64Z" fill="${RED}"/><g fill="${RED}"><circle cx="-9" cy="80" r="2.600"/><circle cx="9" cy="80" r="2.600"/><circle cx="-9" cy="94" r="2.600"/><circle cx="9" cy="94" r="2.600"/></g>`})}</g></g>
        <path d="M-40 ${MY}H430V${H+20}H-40Z" fill="${RED}"/><path d="M-40 ${MY}H430V${MY+15}H-40Z" fill="${LITE[RED]}"/><g fill="#fff" opacity=".28">${Array.from({length:7},(_,i)=>`<rect x="${-20+i*64}" y="${MY+15}" width="32" height="${H}"/>`).join('')}${Array.from({length:6},(_,i)=>`<rect x="-40" y="${MY+40+i*64}" width="480" height="32"/>`).join('')}</g>
        <g class="s3"><g transform="translate(195 ${MY+62})"><ellipse cy="16" rx="124" ry="27" fill="${BR}" opacity=".22"/><ellipse cy="6" rx="120" ry="30" fill="#CBD5E2"/><ellipse rx="120" ry="30" fill="#fff"/><ellipse cy="1" rx="88" ry="20" fill="#E4EAF1"/><path d="M-78 2Q-70-40-30-44 0-58 34-43 72-38 78 2 60 17 0 17T-78 2Z" fill="#F6D27A"/><path d="M34-43Q72-38 78 2 60 17 0 17 48 10 48-12 48-32 34-43Z" fill="#DDA93F"/>${[[-50,-10,20],[-22,-28,-15],[10,-36,30],[38,-20,-30],[-40,4,-20],[28,2,12],[58,-4,40],[-8,-46,0]].map(([x,y,a])=>`<ellipse transform="translate(${x} ${y}) rotate(${a})" rx="8" ry="4" fill="#FFF1C9"/>`).join('')}${[[-34,-18],[20,-26],[50,-12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${GR}"/>`).join('')}${face(-2,-9,1.35,BR,'shut','#FFB38A')}</g>${vapor(195,MY+8,.8)}</g></svg>`;
      wk.getAnimations().forEach(q=>q.cancel());
      kf($('.s1',wk),[{transform:'translateY(260px)'},{transform:'translateY(-12px)',offset:.6},{transform:'none'}],620,{delay:120,fill:'backwards'});kf($('.s2',wk),[{transform:'translateY(260px)'},{transform:'translateY(-12px)',offset:.6},{transform:'none'}],620,{delay:260,fill:'backwards'});
      kf($('.s3',wk),[{transform:'translateX(420px)'},{transform:'none'}],760,{easing:E.soft,delay:560,fill:'backwards'});cx.later(()=>{SFX.pop(3)},260);cx.later(()=>{SFX.pop(5)},400);cx.later(()=>{SFX.plop();buzz(20)},960);
      cx.later(()=>{G.over=false;G.win('Tá na mesa! Quem cozinhou hoje foi você.',3000)},1500);cx.later(()=>{$$('.s1 .cab,.s2 .cab',wk).forEach((q,i)=>kf(q,[{transform:'none'},{transform:'translateY(3px)',offset:.5},{transform:'none'}],420,{delay:i*90}))},1700)});
  }
};
/* ===== 4. Ache o trevo: três rodadas e uma raspadinha ===== */
const VT=[['#23833F','#145A2A','#55B473'],['#2F9654','#1D6E3B','#6CC78A'],['#1B6C38','#0F4A24','#459F60']];
const ANG=n=>Array.from({length:n},(_,i)=>n===4?45+i*90:i*120);
const trevo=(n,[c,d,l],e='shut',pe=true)=>{const F=ANG(n).map(a=>`<path transform="rotate(${a})" d="${LEAF}"/>`).join('');return `${pe?`<path d="M1 6q5 20-5 40" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/><path d="M0 6q5 20-5 38" fill="none" stroke="${c}" stroke-width="3.500" stroke-linecap="round"/>`:''}<g fill="${d}" transform="translate(0 3.200)">${F}<circle r="13"/></g><g fill="${c}">${F}<circle r="13"/></g>${ANG(n).map(a=>`<path transform="rotate(${a})" d="M-8-21.500Q0-13 8-21.500" fill="none" stroke="${l}" stroke-width="2.800" stroke-linecap="round"/>`).join('')}<g class="tf">${e?face(0,1,.62,CR,e,l):''}</g>`};
/* os numerinhos que contam as folhas, uma por uma */
function contaFolhas(g,n,rot=0,ms=130,ini=0){
  ANG(n).forEach((a,i)=>{const r=a/57.296,q=document.createElementNS('http://www.w3.org/2000/svg','g');q.setAttribute('transform',`translate(${(Math.sin(r)*20).toFixed(1)} ${(-Math.cos(r)*20).toFixed(1)}) rotate(${-rot})`);
    q.innerHTML=`<g class="fbb"><circle r="9.500" fill="${CR}"/><text y="4.800" text-anchor="middle" style="font:900 13.500px Rubik" fill="${BR}">${i+1}</text></g>`;g.append(q);
    kf(q.firstChild,[{transform:'scale(0)'},{transform:'none'}],320,{easing:E.pop,delay:ini+i*ms,fill:'backwards'});setTimeout(()=>SFX.t(520+i*130,.09,{v:.09}),ini+i*ms);
    setTimeout(()=>to(q.firstChild,{transform:'none',opacity:1},{transform:'scale(0)',opacity:0},180,E.in).then(()=>q.remove()),ini+n*ms+620)});
}
const joaninha=`<g fill="none" stroke="${BR}" stroke-width="2.500" stroke-linecap="round"><path d="M-9 8l-4 5M0 10v6M9 8l4 5M-14-3q-6-3-6-8M-10-7q-2-6 1-10"/></g><circle cx="-12" cy="1" r="7.500" fill="${BR}"/><path d="M-11 9Q-11-12 5-12 18-11 18 9Z" fill="${RED}"/><path d="M5-12Q18-11 18 9H8Q12-3 3-12Z" fill="${DARK[RED]}"/><g fill="${BR}"><circle cx="-2" cy="1" r="3"/><circle cx="8" cy="-3" r="2.600"/><circle cx="9" cy="5" r="2.300"/></g><circle cx="-14.500" cy="0" r="1.600" fill="#fff"/>`;
function jardim(){
  const az=n=>{const s=Math.sin(n*12.9898)*43758.5453;return s-Math.floor(s)};let o='';
  for(let y=T0J,i=0;y<H+60;y+=96,i++){const s=i%2?1:-1;o+=`<path d="M-20 ${y}q105 ${-26*s} 215 0t215 0V${y+100}H-20Z" fill="${i%2?'#54B968':'#5FC374'}"/>`}
  for(let i=0;i<26;i++){const x=24+az(i+5)*342,y=T0J+26+az(i+90)*(H-T0J-50);o+=i%3?`<path d="M${x-6} ${y}q0-6-4-9M${x} ${y}v-12M${x+6} ${y}q0-6 4-9" fill="none" stroke="#43A459" stroke-width="3.500" stroke-linecap="round"/>`:`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle transform="rotate(${a})" cy="-5.500" r="4.200" fill="${i%2?CR:PK}"/>`).join('')}<circle r="3.400" fill="${YE}"/></g>`}
  return o;
}
const T0J=112;
SCREENS.trevo=cx=>{
  const G=game(cx,{id:'camisa',bg:'#54B968',title:'UM EM<br>UM MILHÃO',n:3,say:'Só um tem quatro folhas. Acha ele!'});
  cx.el.insertAdjacentHTML('afterbegin',svg(W,H,jardim()+`<g class="joa">${joaninha}</g>`,'class="abs jar" style="left:0;top:0"'));
  const joa=$('.joa',cx.el);kf(joa,[[372,H-30,1],[300,H-44,1],[190,H-26,1],[80,H-42,1],[34,H-30,1],[34,H-30,-1],[150,H-40,-1],[260,H-26,-1],[356,H-38,-1],[372,H-30,1]].map(([x,y,s])=>({transform:`translate(${Math.min(354,x)}px,${y}px) scale(${s*1.1},1.1)`})),26000,{iterations:Infinity,easing:'linear'});
  $('.pips',cx.el).className='pips recs';const mini=`<svg viewBox="-32 -32 64 66">${trevo(4,VT[1],'shut',false)}</svg>`;$('.recs',cx.el).innerHTML=`<span class="rec">${mini}${mini.replace('<svg','<svg class="ch"')}</span>`.repeat(3);const recs=$$('.rec',cx.el);
  const T0=T0J,box=document.createElement('div');box.className='abs';box.style.cssText=`left:0;right:0;top:${T0}px;bottom:0;touch-action:none`;cx.el.append(box);
  const RND=[{c:4,r:4,s:1.3},{c:5,r:6,s:.98},{c:5,r:6,s:.98,esc:1}];
  const NAO=['Esse tem três, amor.','Quase me enganou também.','Conta de novo as folhas.','Três folhas. Bonito, mas não.'];
  function round(n){
    const R=RND[n],A=H-T0-34,cw=350/R.c,ch=A/R.r,tot=R.c*R.r,lucky=(tot*.25+Math.random()*tot*.7)|0;
    const S=Math.min(R.s,cw/64,ch/84);box.innerHTML='';box.style.transform='none';
    for(let i=0;i<tot;i++){const q=i%R.c,l=i/R.c|0,w=64*S,h=82*S,x=20+q*cw+(cw-w)/2+(Math.random()-.5)*(cw-w)*.8,y=8+l*ch+(ch-h)/2+(Math.random()-.5)*Math.max(4,ch-h)*.6,ok=i===lucky,b=document.createElement('button'),rot=ok?(Math.random()*16-8|0):(i*53%36)-18,col=VT[i%3];
      b.className='clv';b.setAttribute('aria-label',ok?'Trevo de quatro folhas':'Trevo de três folhas');b.dataset.rot=rot;b.dataset.i=i;b.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
      b.innerHTML=`<svg width="${w}" height="${h}" viewBox="-32 -34 64 82" style="overflow:visible" aria-hidden="true"><ellipse cx="-4" cy="45" rx="13" ry="3.500" fill="#3B9A52"/><g style="transform-origin:0 46px;animation:sway2 ${2+i%4*.35}s infinite ${-i*.2}s"><g class="tv" transform="rotate(${rot})">${trevo(ok?4:3,col,i%4?'open':'shut')}</g></g></svg>`;
      b.addEventListener('click',()=>ok?found(b,n,col,rot):wrong(b));box.append(b)}
    $$('.clv',box).forEach((b,i)=>kf(b,[{transform:'scale(0)'},{transform:'none'}],620,{easing:E.pop,delay:120+(i%R.c+(i/R.c|0))*45,fill:'backwards'}));
    if(R.esc){const d=document.createElement('div');d.className='abs';const RL=80;d.style.cssText=`inset:0;pointer-events:none;z-index:3;--x:195px;--y:${H*.5}px`;
      const at0=`circle ${RL}px at var(--x) var(--y)`;d.innerHTML=`<i class="abs" style="inset:0;background:radial-gradient(${at0},rgba(255,214,107,.10) 0 68%,rgba(255,214,107,.26) 69% 95%,${YE} 96% 99%,rgba(8,34,34,.955) 100%)"></i>`+Array.from({length:9},(_,i)=>`<i class="vaga-lume" style="left:${28+(i*.618%1)*330}px;top:${150+(i*.7549%1)*(H-210)}px;animation-delay:${-i*.7}s,${-i*.43}s"></i>`).join('');
      cx.el.append(d);kf(d,[{opacity:0},{opacity:1}],500);SFX.t(300,.25,{to:90,v:.08});
      const mv=e=>{const[x,y]=at(e);d.style.setProperty('--x',Math.max(20,Math.min(370,x))+'px');d.style.setProperty('--y',(y-(e.pointerType==='touch'?34:0))+'px')};cx.el.addEventListener('pointermove',mv);cx.el.addEventListener('pointerdown',mv);box.dark=d;$('.say span',cx.el).style.color=$('.top h1',cx.el).style.color=CR;
      $('.say',cx.el).style.zIndex=6;hand(cx,[{transform:`translate(90px,${H*.45}px)`},{transform:`translate(260px,${H*.6}px)`},{transform:`translate(90px,${H*.45}px)`}],2600)}
  }
  let lock=false,ni=0;
  const wrong=b=>{if(lock||b.oc)return;b.oc=1;cx.later(()=>b.oc=0,900);SFX.no();buzz(25);const v=$('.tv',b),f=$('.tf',b),l=VT[b.dataset.i%3][2],z=f.innerHTML;b.style.zIndex=2;f.innerHTML=face(0,1,.62,CR,'ugh',l);cx.later(()=>{f.innerHTML=z;b.style.zIndex=''},1100);
    kf(b,[0,-14,12,-8,5,0].map(r=>({transform:`rotate(${r}deg) scale(${r?1.12:1})`})),520);contaFolhas(v,3,+b.dataset.rot);G.say(NAO[ni++%4])};
  function found(b,n,col,rot){if(lock)return;lock=true;const[x,y,w,h]=mid(b);SFX.good(4+n*2);buzz([15,30,30]);FX.ring(x,y,CR,6,26);FX.burst(x,y,26,{cs:[YE,CR,'#9BE36A'],v:420});$$('.hand',cx.el).forEach(q=>q.remove());
    if(box.dark){const d=box.dark;box.dark=null;kf(d,[{opacity:1},{opacity:0}],450).then(()=>d.remove());$('.say span',cx.el).style.color=$('.top h1',cx.el).style.color=BR}
    b.style.visibility='hidden';$$('.clv',box).forEach(o=>o!==b&&to(o,{transform:'none',opacity:1},{transform:'scale(.5)',opacity:0},380,E.in,Math.random()*160));
    const d=document.createElement('div');d.className='abs';d.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;z-index:9;width:${w}px`;d.innerHTML=`<svg width="${w}" height="${h}" viewBox="-32 -34 64 82" style="overflow:visible"><g class="tv">${trevo(4,col,'shut')}</g></svg>`;cx.el.append(d);
    const Z=210/w,cen=`translate(${195-x}px,${H*.5-y}px) scale(${Z}) rotate(360deg)`,[rx,ry]=mid(recs[n]);
    to(d,{transform:`rotate(${rot}deg)`},{transform:cen},820,E.soft).then(()=>{if(!cx.alive)return;FX.burst(195,H*.5-20,30,{cs:[YE,CR,'#B9F0A0'],v:460});
      contaFolhas($('.tv',d),4,0,150);
      to(d,{transform:cen,opacity:1},{transform:`translate(${rx-x}px,${ry-y}px) scale(${26/w}) rotate(720deg)`,opacity:1},460,E.in,1330).then(()=>{d.remove();if(!cx.alive)return;G.step();SFX.pop(n+3);buzz(12);$('.ch',recs[n]).style.clipPath='inset(0)';kf(recs[n],[{transform:'none'},{transform:'scale(1.5) rotate(-14deg)',offset:.3},{transform:'none'}],480)});
      cx.later(()=>{lock=false;if(n<2){G.say(n===0?'Achou! Agora tem mais gente no jardim.':'Ih, apagaram a luz. Arrasta a lanterna!');round(n+1)}else raspa()},1900)});
    G.say(['Achou! Que olho bom.','De novo! Tá com sorte hoje.','Até no escuro!'][n])}
  /* bilhete com picote: o topo vermelho, a área de raspar embaixo */
  function raspa(){
    G.say('Sua sorte merece uma raspadinha. Passa o dedo!');box.innerHTML='';
    const TW=350,h=Math.min(476,H-T0-70),ny=66,top=(H-T0-h)/2-12,w=TW-36,ah=h-ny-38,e=Math.min(1.5,(ah-112)/152);
    const bil=`M28 0H${TW-28}A28 28 0 0 1 ${TW} 28V${ny-12}a12 12 0 0 0 0 24V${h-28}A28 28 0 0 1 ${TW-28} ${h}H28A28 28 0 0 1 0 ${h-28}V${ny+12}a12 12 0 0 0 0-24V28A28 28 0 0 1 28 0Z`;
    const tq=(x,y,s,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${c}">${ANG(4).map(a=>`<path transform="rotate(${a})" d="${LEAF}"/>`).join('')}<circle r="8"/></g>`;
    box.insertAdjacentHTML('beforeend',`<div class="abs rc" style="left:20px;top:${top}px;width:${TW}px;height:${h}px"><svg class="abs" style="left:0;top:0;overflow:visible" width="${TW}" height="${h}" aria-hidden="true"><path d="${bil}" transform="translate(0 9)" fill="#2F8A45"/><clipPath id="bil"><path d="${bil}"/></clipPath><path d="${bil}" fill="${CR}"/><g clip-path="url(#bil)"><path d="M0 0H${TW}V${ny}H0Z" fill="${RED}"/><path d="M${TW-54} 0H${TW}V${ny}H${TW-84}Z" fill="${DARK[RED]}"/></g><path d="M22 ${ny}H${TW-22}" stroke="${CR}" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>${[[38],[TW-38]].map(([x])=>`<g transform="translate(${x} ${ny/2-1}) scale(.58)">${trevo(4,VT[1],'shut',false)}</g>`).join('')}<text x="${TW/2}" y="${ny/2+6.5}" text-anchor="middle" style="font:900 18.500px Rubik;letter-spacing:-.3px" fill="${CR}">RASPADINHA DA SORTE</text></svg>
    <div class="abs ar" style="left:18px;top:${ny+18}px;width:${w}px;height:${ah}px;border-radius:20px;overflow:hidden">${svg(w,ah,`<rect width="${w}" height="${ah}" fill="#BFEFC2"/>${[[30,30,1,12],[282,38,.8,-20],[24,150,.8,-14],[292,150,1,16],[157,128,.7,8]].map(a=>tq(...a,'#A5E3AC')).join('')}<circle cx="${w/2}" cy="${ah+20}" r="${ah*.62}" fill="#8FD99B"/><g text-anchor="middle" fill="${BR}" style="font:900 34px Rubik;letter-spacing:-.8px"><text x="${w/2}" y="48">SORTE FOI</text><text x="${w/2}" y="82">ACHAR VOCÊ</text></g><g transform="translate(${w/2-62} ${ah-74*e}) scale(${e})"><g class="s1">${gui({cam:VI,esc:DARK[VI],e:'shut'})}</g></g><g transform="translate(${w/2+66} ${ah-70*e}) scale(${e})"><g class="s2">${bea({cam:RED,esc:DARK[RED],e:'shut'})}</g></g>`)}<canvas width="${w*2}" height="${ah*2}" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas></div></div>
    <div class="abs moeda" style="left:0;top:0;pointer-events:none;opacity:0"><svg width="64" height="68" viewBox="-32 -32 64 68" aria-hidden="true"><circle cy="4" r="29" fill="#B96F00"/><circle r="29" fill="${YE}"/>${`<path d="M8.700-27.700A29 29 0 1 1-14.500 25.100 33 33 0 0 0 8.700-27.700Z" fill="${DARK[YE]}"/>`}<circle r="22" fill="none" stroke="${LITE[YE]}" stroke-width="3"/>${face(0,1,.95,BR,'shut','#FF7F3D')}</svg></div>`);
    const card=$('.rc',box),ar=$('.ar',card),c=$('canvas',card),g=c.getContext('2d'),mo=$('.moeda',box);kf(card,[{transform:'translateY(70px) rotate(-9deg) scale(.7)',opacity:0},{transform:'none',opacity:1}],760,{easing:E.pop});SFX.whoosh();
    g.scale(2,2);g.fillStyle='#F2B632';g.fillRect(0,0,w,ah);g.fillStyle='#FFC94D';for(let i=-ah;i<w;i+=48){g.beginPath();g.moveTo(i,ah);g.lineTo(i+24,ah);g.lineTo(i+24+ah,0);g.lineTo(i+ah,0);g.fill()}
    const L=new Path2D(LEAF);for(let l=0,y=34;y<ah+10;y+=62,l++)for(let x=l%2?72:26;x<w+10;x+=92){g.save();g.translate(x,y);g.rotate((x+y)%50/90);g.scale(.72,.72);g.fillStyle='#E09E1C';for(const a of ANG(4)){g.save();g.rotate(a/57.296);g.fill(L);g.restore()}g.restore()}
    g.fillStyle='#B96F00';g.beginPath();g.roundRect(w/2-108,ah/2-26,216,60,30);g.fill();g.fillStyle=CR;g.beginPath();g.roundRect(w/2-108,ah/2-32,216,60,30);g.fill();g.fillStyle=BR;g.font='900 26px Rubik';g.textAlign='center';g.fillText('RASPA AQUI',w/2,ah/2+7);g.globalCompositeOperation='destination-out';g.lineWidth=56;g.lineCap=g.lineJoin='round';
    const med=document.createElement('canvas');med.width=32;med.height=36;const mg=med.getContext('2d',{willReadFrequently:true});
    let on=false,p=null,fin=false,n=0,sn=0,rt=0;
    const xy=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/K,(e.clientY-r.top)/K]};
    const poe=(x,y)=>{mo.style.transform=`translate(${Math.max(20,Math.min(306,x-32))}px,${y-T0-62}px) rotate(${rt}deg)`};
    const draw=e=>{if(fin)return;const q=xy(e);g.beginPath();g.moveTo(...(p||q));g.lineTo(q[0]+.1,q[1]);g.stroke();const dx=p?q[0]-p[0]:0;p=q;const[x,y]=at(e);rt+=(Math.max(-26,Math.min(26,dx*2.4))-rt)*.35;poe(x,y);if(n%2===0)FX.burst(x,y,2,{v:170,cs:['#F2B632','#FFC94D','#E09E1C'],life:.7,size:7});if(performance.now()-sn>60){sn=performance.now();SFX.t(900+Math.random()*500,.03,{k:'sawtooth',v:.02});buzz(4)}
      if(++n%7===0){mg.clearRect(0,0,32,36);mg.drawImage(c,0,0,32,36);const d=mg.getImageData(0,0,32,36).data;let z=0;for(let i=3;i<d.length;i+=4)if(d[i]<90)z++;if(z/1152>.52)fim()}};
    const solta=()=>{if(!on)return;on=false;p=null;if(!fin)mo.style.opacity=0};
    c.addEventListener('pointerdown',e=>{if(fin)return;on=true;p=null;try{c.setPointerCapture(e.pointerId)}catch(_){}mo.style.opacity=1;kf(mo.firstChild,[{transform:'scale(.3)'},{transform:'none'}],320,{easing:E.pop});draw(e)});c.addEventListener('pointermove',e=>on&&draw(e));c.addEventListener('pointerup',solta);c.addEventListener('pointercancel',solta);
    hand(cx,[{transform:`translate(90px,${H*.62}px)`},{transform:`translate(240px,${H*.55}px)`},{transform:`translate(90px,${H*.62}px)`}],1300);
    /* final: a tinta some, os dois pulam e chove trevo de quatro folhas */
    function fim(){fin=true;on=false;const m=mo.style.transform;to(mo,{transform:m,opacity:1},{transform:m.replace(/,([-\d.]+)px\)/,(_,y)=>`,${+y-240}px)`)+' rotate(540deg) scale(.4)',opacity:0},620,E.out);to(c,{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.08)'},420,E.out);
      kf(card,[{transform:'none'},{transform:'scale(1.05) rotate(1.500deg)',offset:.3},{transform:'none'}],640);
      [['.s1',120],['.s2',230]].forEach(([q,d],i)=>{kf($(q,ar),[{transform:'none'},{transform:'translateY(-15px)',offset:.32},{transform:'translateY(3px)',offset:.62},{transform:'none'}],560,{delay:d});kf($(q,ar),[{transform:'none'},{transform:'translateY(-9px)',offset:.35},{transform:'none'}],520,{delay:d+1100});kf($(q+' .cab',ar),[{transform:'none'},{transform:`rotate(${i?-7:7}deg)`,offset:.5},{transform:'none'}],1300,{delay:d+1900,easing:'ease-in-out'});cx.later(()=>SFX.pop(4+i*2),d+40)});
      if(!RM.matches)for(let i=0;i<16;i++){const q=document.createElement('div'),s=34+i*7%22,x=20+(i*.618%1)*(350-s);q.className='abs';q.style.cssText=`left:${x}px;top:0;z-index:8;pointer-events:none`;q.innerHTML=`<svg width="${s}" height="${s}" viewBox="-32 -32 64 66">${trevo(4,VT[i%3],i%3?null:'shut',false)}</svg>`;cx.el.append(q);
        const v=i%2?1:-1;q.animate(Array.from({length:9},(_,j)=>({transform:`translate(${Math.sin(j*1.1+i)*12}px,${-60+j/8*(H+120)}px) rotate(${v*(j*38+i*20)}deg)`})),{duration:2300+i*83%900,delay:200+i*95,easing:'linear',fill:'both'}).finished.then(()=>q.remove(),()=>{})}
      G.win('A melhor sorte da minha vida.',3700)}
  }
  round(0);
};
