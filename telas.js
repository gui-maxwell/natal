/* ===== Os quatro presentes. Etiqueta (tag) provisória: star, bolt, wave ou dia ===== */
const GIFTS=[
  {id:'livro',tag:'star',f:RED,rb:YE,fc:CR,e:'shut',w:92,h:82,x:20,row:0,game:'quadrinhos',orn:'book',cor:PK,ray:'#FFB4D0',art:'book',nome:'da estrela',
   t:'PRETO<br>NO BRANCO',p:'As cores sumiram. Põe tudo em ordem que elas voltam.',r:'PERSÉPOLIS<br>É SEU!',o:'Enfeite novo: livrinho',ol:'A nossa história também dá um livro.'},
  {id:'kit',tag:'bolt',f:YE,rb:VI,fc:BR,e:'open',w:86,h:76,x:196,row:0,game:'panela',orn:'pot',cor:TL,ray:'#86E7DE',art:'food',nome:'do raio',
   t:'PRONTO<br>EM MINUTOS',p:'São três missões, uma atrás da outra. Dá conta?',r:'KIT HOLYFOODS<br>É SEU!',o:'Enfeite novo: panelinha',ol:'Acabou o “o que a gente vai comer?”.'},
  {id:'luna',tag:'wave',f:PK,rb:RED,fc:WN,e:'wink',w:84,h:72,x:96,row:1,game:'pocao',orn:'moon',cor:VI,ray:'#4A3CEB',art:'perf',nome:'da onda',
   t:'SÓ QUANDO<br>ESCURECE',p:'Vai cair de tudo do céu. Pega só o que combina.',r:'O LUNA<br>É SEU!',o:'Enfeite novo: lua',ol:'Abraço cheiroso garantido.'},
  {id:'camisa',tag:'dia',f:VI,rb:PK,fc:CR,e:'shut',w:92,h:84,x:262,row:1,game:'trevo',orn:'clover',cor:'#54B968',ray:'#66C57A',art:'shirt',nome:'do losango',
   t:'UM EM<br>UM MILHÃO',p:'Tem um diferente no meio de um monte igual. Acha ele para mim?',r:'A CAMISA SORTE<br>É SUA!',o:'Enfeite novo: trevo',get ol(){return entregue()?'A sorte é toda minha.':'A camisa está a caminho.<br>Sorte grande demora um pouquinho, belezura.'},get vem(){return !entregue()}} /* vem: a entrega atrasou, então o jogo não manda procurar o pacote */
];
const FIFTH={f:TL,rb:YE,fc:BR,e:'wink',w:64,h:58};
const byId=id=>GIFTS.find(g=>g.id===id);
/* contas do casal */
const DIAS=Math.round((Date.parse(CFG.entrega)-Date.parse(CFG.namoro))/864e5),SEM=Math.floor(DIAS/7),fmt=n=>n.toLocaleString('pt-BR');

/* ===== Coração: dorme no centro, acorda no toque, sobe, pede a senha, volta ao centro e abre ===== */
const PINK2='#F27FAC',PINK3='#FFC6DB';
/* peças do rosto: cada humor troca olhos e boca, o corpo continua o mesmo */
const OLHO={
  dorme:'<path d="M-10-1q10 9 20 0"/>',
  aberto:`<g class="pisca"><ellipse rx="7.500" ry="9.500" fill="${WN}" stroke="none"/><circle cx="-2.300" cy="-3.400" r="2.800" fill="${CR}" stroke="none"/></g>`,
  susto:`<ellipse rx="9" ry="11.500" fill="${WN}" stroke="none"/><circle cx="-2.600" cy="-4" r="3.300" fill="${CR}" stroke="none"/>`,
  feliz:'<path d="M-11 4q11-14 22 0"/>',
  meio:`<path d="M-8 0h16a8 8 0 0 1-16 0z" fill="${WN}" stroke="none"/><path d="M-11 0h22"/>`
};
const HUMOR={
  dorme:[OLHO.dorme,OLHO.dorme,`<ellipse class="ronco" cy="3" rx="5" ry="4" fill="${WN}" stroke="none"/>`],
  espia:[OLHO.dorme,OLHO.meio,'<path d="M-6 3h12"/>'],
  aberto:[OLHO.aberto,OLHO.aberto,'<path d="M-10 0q10 11 20 0"/>'],
  susto:[OLHO.susto,OLHO.susto,`<ellipse cy="4" rx="6.500" ry="8" fill="${WN}" stroke="none"/>`],
  feliz:[OLHO.feliz,OLHO.feliz,`<path d="M-13-1h26q-1 15-13 15t-13-15z" fill="${WN}"/><path d="M-6 11q6-5 12 0-3 2.500-6 2.500t-6-2.500z" fill="#FF6E9F" stroke="none"/>`],
  nao:['<path d="M-8-7l13 7-13 7"/>','<path d="M8-7l-13 7 13 7"/>','<path d="M-11 5q5.500-8 11 0t11 0"/>'],
  forca:['<path d="M-8-7l13 7-13 7"/>','<path d="M8-7l-13 7 13 7"/>','<path d="M-9 3h18"/>']
};
const rosto=h=>{const[a,b,c]=HUMOR[h];return `<g transform="translate(-28 -20)">${a}</g><g transform="translate(28 -20)">${b}</g><g transform="translate(0 -5)">${c}</g>`};
const cadeado=`<svg width="200" height="210" viewBox="0 0 200 210" aria-hidden="true"><clipPath id="hc"><path transform="translate(100 132) scale(1.83)" d="${HEART}"/></clipPath>
  <g class="shk"><g fill="none" stroke-linecap="round"><path d="M66 88V50a34 34 0 0 1 68 0V88" stroke="#E3CF9C" stroke-width="17"/><path d="M64.500 88V49a34 34 0 0 1 66-7" stroke="${CR}" stroke-width="11"/></g></g>
  <g class="corpo"><path transform="translate(100 132) scale(1.83)" fill="${PINK2}" d="${HEART}"/><g clip-path="url(#hc)"><path transform="translate(94.500 126) scale(1.83)" fill="${PK}" d="${HEART}"/><path d="M34 88q3-21 23-25" fill="none" stroke="${PINK3}" stroke-width="10" stroke-linecap="round"/><circle cx="33" cy="104" r="5" fill="${PINK3}"/></g>
  <g transform="translate(100 132)"><ellipse cx="-52" cy="-3" rx="11" ry="7.500" fill="#FF6E9F"/><ellipse cx="52" cy="-3" rx="11" ry="7.500" fill="#FF6E9F"/><g class="olhar"><g class="rosto" fill="none" stroke="${WN}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${rosto('dorme')}</g></g>
  <g class="fech"><circle cy="25" r="7.500" fill="${WN}"/><path d="M0 24l-6 21h12z" fill="${WN}" stroke="${WN}" stroke-width="2" stroke-linejoin="round"/></g>
  <g transform="translate(9 -2)"><g class="bolha"><circle cx="20" cy="7" r="18" fill="#FFE9F1" fill-opacity=".78" stroke="${CR}" stroke-width="3"/><path d="M10 1q3-7 10-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></g></g></g></svg>`;
SCREENS.coracao=(cx,p)=>{
  const el=cx.el;el.style.background=RED;el.classList.add('dorme');
  const yC=H/2-105,sC=1.32,chao=H-470,sB=Math.max(.6,Math.min(1.28,(chao-16)/187)),yB=chao-105-90*sB;
  const pos=(y,s,r=0)=>`translate(95px,${y}px) scale(${s}) rotate(${r}deg)`;
  const tecla$=k=>k===''?'<span></span>':`<button class="key a${k==='x'?' del':''}" data-k="${k}" aria-label="${k==='x'?'Apagar':k}">${k==='x'?`<svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><path d="M10 2h15q3 0 3 3v12q0 3-3 3H10L2 11zM15 8l6 6M21 8l-6 6" fill="none" stroke="${BR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:k}</button>`;
  el.innerHTML=`<button class="hw" aria-label="Coração dormindo. Toque para acordar." style="transform:${pos(yC,sC)}"><span class="jig">${cadeado}</span></button>
  <div class="abs kp" style="left:0;right:0;bottom:16px;visibility:hidden"><div class="fala a"><svg width="30" height="16" viewBox="0 0 30 16" aria-hidden="true"><path d="M0 16C9 15 12 9 15 0c3 9 6 15 15 16z" fill="${CR}"/></svg><p aria-live="polite"></p></div>
  <div class="a sl">${'<div class="slot"></div>'.repeat(4)}</div>
  <div class="keys">${[1,2,3,4,5,6,7,8,9,'',0,'x'].map(tecla$).join('')}</div></div>`;
  const hw=$('.hw',el),jig=$('.jig',el),R=$('.rosto',el),olhar=$('.olhar',el),shk=$('.shk',el),kp=$('.kp',el),slots=$$('.slot',el),fala=$('.fala p',el);
  let st='dorme',lock=true,pin='',miss=0;
  /* o coração é o guarda do presente, não é o Gui: fala com a Bea, cita o Gui como quem preparou os presentes e nunca entrega a senha */
  const DICA=['Hmm, não é essa, Bea. Pensa numa festa com fogueira e bandeirinha.','Ainda não. É o dia em que você e Gui começaram a namorar. E o dia em que se casaram!','Mais que isso eu não posso contar. Pergunta para o Gui!','Não adianta fazer charme. Pergunta para o Gui!'];
  const humor=h=>{R.innerHTML=rosto(h);kf(R,[{transform:'scale(1.12,.7)'},{transform:'none'}],340,{easing:E.pop})};
  const olha=(x,y)=>olhar.style.transform=`translate(${x}px,${y}px)`;
  const diz=t=>{fala.innerHTML=t.split(' ').map(w=>`<span>${w}</span>`).join(' ');$$('span',fala).forEach((s,i)=>kf(s,[{opacity:0,transform:'translateY(9px) scale(.8)'},{opacity:1,transform:'none'}],330,{easing:E.pop,delay:i*34,fill:'backwards'}))};
  /* dormindo: de vez em quando ele espia, para convidar o toque sem escrever nada */
  (function espia(){cx.later(()=>{if(st!=='dorme')return;humor('espia');kf(jig,[0,-5,4,-3,0].map(r=>({transform:`rotate(${r}deg)`})),620,{easing:'ease-in-out'});cx.later(()=>{if(st==='dorme'){humor('dorme');espia()}},900)},4200)})();
  function acorda(){
    if(st!=='dorme')return;st='acordando';
    const b=$('.bolha',el),[bx,by]=mid(b);b.remove();FX.burst(bx,by,11,{cs:['#FFE9F1',CR],k:'c',v:230,life:.5,size:8,g:250});FX.ring(bx,by,CR,4,14);
    SFX.plop();SFX.t(250,.34,{to:820,k:'sine',v:.12,at:.05});buzz([14,40,24]);
    el.classList.remove('dorme');humor('susto');
    /* susto: achata, pula esticado, cai e amortece */
    kf(jig,[{transform:'none'},{transform:'scale(1.2,.74)',offset:.14,easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY(-54px) scale(.87,1.18)',offset:.4,easing:'cubic-bezier(.5,0,.8,.4)'},{transform:'scale(1.17,.8)',offset:.66},{transform:'scale(.96,1.05)',offset:.84},{transform:'none'}],720,{easing:'ease-out'});
    kf(shk,[{transform:'none'},{transform:'translateY(7px)',offset:.2},{transform:'translateY(-15px)',offset:.52},{transform:'translateY(5px)',offset:.76},{transform:'none'}],820);
    cx.later(()=>{SFX.t(150,.12,{to:90,v:.12});buzz(18);humor('aberto');olha(-5,0)},480);
    cx.later(()=>olha(5,0),760);cx.later(()=>olha(0,4),1000);cx.later(sobe,1060);
  }
  function sobe(já){
    st='senha';hw.setAttribute('aria-label','Coração trancado');
    if(!já)kf(jig,[{transform:'none'},{transform:'scale(1.12,.86)',offset:.2},{transform:'scale(.93,1.1)',offset:.45},{transform:'none'}],620);
    to(hw,{transform:pos(yC,sC)},{transform:pos(yB,sB)},já?1:820,E.soft,já?0:110);
    cx.later(()=>{kp.style.visibility='visible';SFX.whoosh();rise($$('.a',kp),34,80);cx.later(()=>diz(ST.ja||ST.hung.length?'Oi de novo, Bea! Guardei tudo direitinho. A senha continua a mesma, viu?':'Opa, cochilei! Oi, Bea. Eu guardo os seus presentes. A senha é uma data que marcou você e Gui. Duas vezes!'),160);cx.later(()=>{lock=false;olha(0,0);humor('aberto')},420)},já?0:240);
  }
  hw.addEventListener('click',()=>{if(st==='dorme')acorda();else if(st==='senha'&&!lock){squash(jig);humor('feliz');SFX.pop();buzz(8);const[x,y]=mid(hw);FX.burst(x,y-50*sB,4,{k:'h',cs:[CR,PINK3],size:11,v:220,life:.9});cx.later(()=>st==='senha'&&!lock&&humor('aberto'),800)}});
  const cora=(w=30)=>`<svg width="${w}" height="${w*.93}" viewBox="-46 -46 92 86" aria-hidden="true"><path fill="${CR}" d="${HEART}"/></svg>`;
  const draw=()=>slots.forEach((s,i)=>{const on=i<pin.length;s.classList.toggle('vez',i===pin.length&&!lock);if(on&&!s.firstChild){s.innerHTML=cora();kf(s.firstChild,[{transform:'scale(0) rotate(-40deg)'},{transform:'none'}],460,{easing:E.pop});kf(s,[{transform:'scale(1.12)'},{transform:'none'}],300,{easing:E.pop})}else if(!on)s.innerHTML=''});
  function tecla(k,b){
    if(st!=='senha'||lock)return;
    if(b){const[x,y]=mid(b);olha((x-195)/22,Math.min(6,(y-H*.3)/60));clearTimeout(tecla.t);tecla.t=cx.later(()=>olha(0,0),700)}
    if(k==='x'){SFX.tap();buzz(6);pin=pin.slice(0,-1);draw();return}
    SFX.pop(pin.length*2);buzz(10);pin+=k;draw();kf(jig,[{transform:'none'},{transform:'scale(1.05,.95)',offset:.3},{transform:'none'}],240);
    if(pin.length<4)return;lock=true;draw();cx.later(pin===CFG.senha?certo:errado,240);
  }
  function errado(){
    humor('nao');SFX.no();buzz([40,40,40]);kf(jig,[0,-11,10,-8,6,-3,0].map((r,i)=>({transform:`translateX(${r}px) rotate(${r*.6}deg)`})),520);
    slots.forEach(s=>s.classList.add('erro'));nope($('.sl',el));
    cx.later(()=>{pin='';slots.forEach(s=>s.classList.remove('erro'));lock=false;draw();humor('aberto');diz(DICA[miss<3?miss:2+miss%2]);miss++},720);
  }
  function certo(){
    st='abrindo';olha(0,3);humor('susto');diz('É essa, Bea! Os presentes são todos seus.');
    /* os quatro números entram na fechadura, um de cada vez */
    slots.forEach((s,i)=>cx.later(()=>{const a=mid(s),f=mid($('.fech',el));s.innerHTML='';toss(cx,cora(),[a[0],a[1]],[f[0],f[1]],{w:30,h:28,up:46,ms:340,end:.35,rot:120}).then(()=>{SFX.good(i*2);buzz(12);kf(jig,[{transform:'none'},{transform:`scale(${1.07+i*.02},${1.05+i*.02})`,offset:.3},{transform:'none'}],200);kf($('.fech',el),[{transform:'none'},{transform:'scale(1.5)',offset:.4},{transform:'none'}],220)})},i*120));
    /* o teclado sai e ele volta para o centro */
    cx.later(()=>{$$('.a',kp).reverse().forEach((a,i)=>to(a,{transform:'none',opacity:1},{transform:'translateY(110px) scale(.9)',opacity:0},280,E.in,i*13));SFX.whoosh();to(hw,{transform:pos(yB,sB)},{transform:pos(yC,sC*1.06)},760,E.soft,120);cx.later(()=>olha(0,0),200)},840);
    /* prende a respiração e faz força */
    cx.later(()=>{kp.remove();humor('forca');let i=0;(function tr(){if(i>8||!cx.alive)return;const a=1.5+i*.55;kf(jig,[{transform:`translate(${-a}px,0) scale(${1+i*.008},${1-i*.011})`},{transform:`translate(${a}px,0) scale(${1+i*.008},${1-i*.011})`},{transform:'none'}],62);SFX.t(150+i*34,.05,{k:'square',v:.025});buzz(6);i++;cx.later(tr,62)})()},1700);
    /* estalo: pausa curta no impacto e a alça pula */
    cx.later(()=>{humor('feliz');SFX.t(1250,.07,{k:'square',v:.06});SFX.t(90,.2,{to:50,v:.2});buzz([50,30,90]);
      to(shk,{transform:'none'},{transform:'translate(-3px,-19px) rotate(-38deg)'},820,E.wob);
      kf(jig,[{transform:'scale(1.16,.84)'},{transform:'translateY(-20px) scale(.92,1.12)',offset:.3},{transform:'scale(1.05,.95)',offset:.6},{transform:'none'}],620,{delay:80,fill:'backwards'});
      cx.later(()=>{SFX.win();FX.ring(195,H/2,CR,7,80);FX.burst(195,H/2-20,46,{k:'h',cs:[CR,PINK3,YE],size:15,v:620,life:1.7})},80);ST.open=ST.ja=true;save()},2350);
    /* a máscara: some o rosto, a alça voa e a árvore aparece dentro do coração */
    cx.later(()=>{const s=sC*1.06*1.83,x=195,y=yC+105+(132-105)*sC*1.06;
      kf(shk,[{transform:'translate(-3px,-19px) rotate(-38deg)',opacity:1},{transform:'translate(-60px,-190px) rotate(-150deg)',opacity:0}],420,{easing:'cubic-bezier(.3,.2,.6,1)',fill:'forwards'});
      go('arvore',{entra:980,...(ST.volta?{pendura:ST.volta}:{})},{mask:{x,y,s},force:true});$('.corpo',el).style.opacity=0},3420);
  }
  $$('.key',el).forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();tecla(b.dataset.k,b)});b.addEventListener('click',e=>{if(e.detail===0)tecla(b.dataset.k,b)})});
  const kd=e=>{const k=/^\d$/.test(e.key)?e.key:e.key==='Backspace'?'x':0;if(k)tecla(k,$(`.key[data-k="${k}"]`,el))};addEventListener('keydown',kd);cx.end.push(()=>removeEventListener('keydown',kd));
  /* veio do botão de trancar: a alça bate, ele confere, boceja e volta a dormir */
  if(p.tranca){st='trancando';el.classList.remove('dorme');const bo=$('.bolha',el);bo.style.display='none';R.innerHTML=rosto('feliz');const ab='translate(-3px,-19px) rotate(-38deg)';
    if(RM.matches){el.classList.add('dorme');R.innerHTML=rosto('dorme');st='dorme';bo.style.display=''}
    else{shk.style.transform=ab;cx.later(()=>{shk.style.transform='';kf(shk,[{transform:ab},{transform:'translateY(9px)',offset:.7},{transform:'none'}],260,{easing:'cubic-bezier(.6,0,.9,.6)'}).then(()=>{SFX.t(1250,.06,{k:'square',v:.06});SFX.t(100,.18,{to:52,v:.22});buzz([45,30,20]);humor('forca');kf(jig,[{transform:'scale(1.15,.84)'},{transform:'scale(.95,1.07)',offset:.45},{transform:'none'}],520);FX.ring(195,yC+60,CR,6,50)})},1080);
      cx.later(()=>humor('aberto'),1900);cx.later(()=>olha(-5,0),2150);cx.later(()=>olha(5,0),2500);cx.later(()=>{olha(0,0);humor('susto')},2950);cx.later(()=>{humor('dorme');el.classList.add('dorme');bo.style.display='';st='dorme'},3500)}}
  if(p.teclado||p.abre){$('.bolha',el).remove();el.classList.remove('dorme');sobe(true);if(p.abre)cx.later(()=>{pin='2606';lock=true;draw();certo()},900)}
};

/* ===== Árvore =====
   Fluxo: escolher um pacote, chacoalhar se quiser, jogar, voltar e pendurar o enfeite com o dedo.
   A cada enfeite o céu escurece e a árvore acende. Com quatro, o último presente cai do céu na frente dela. */
const FRASE=['Escolhe um presente, amor.','Um já foi. Qual é o próximo?','Metade da árvore acesa!','Só falta um, belezura.','EITA, CAIU<br>MAIS UM DO CÉU!'];
const CEU=[['#6BDDD3','#58CABF'],['#66C6E8','#52B1D6'],['#5D97EE','#4B83DA'],['#4A57E4','#3B47CC'],['#3A2BE0','#2C1FBE']];
/* cada pacote reage do seu jeito, mas ninguém conta o que tem dentro */
const SOM={
  livro:{o:'TUM TUM',c:'Esse aí sabe guardar segredo.',s(){SFX.t(105,.14,{to:62,v:.26});SFX.t(92,.14,{to:55,v:.2,at:.12})}},
  kit:{o:'CHAC CHAC',c:'Opa, quase soltou a tampa!',s(){for(let i=0;i<7;i++)SFX.t(1700+Math.random()*1500,.035,{k:'square',v:.022,at:i*.032});SFX.t(240,.06,{v:.09})}},
  luna:{o:'PLIM PLIM',c:'Ficou tonto, tadinho.',s(){SFX.t(1175,.22,{v:.11});SFX.t(1568,.26,{v:.09,at:.1})}},
  camisa:{o:'HI HI HI',c:'Ele sente cócegas, belezura.',s(){[620,740,680].forEach((f,i)=>SFX.t(f,.08,{to:f*1.25,v:.1,at:i*.09}))}}
};
/* os olhos de quem está em cena acompanham o ponto tocado */
function olham(raiz,x,y){$$('.olh',raiz).forEach(o=>{const r=o.getBoundingClientRect(),s=stage.getBoundingClientRect(),cx=(r.left+r.width/2-s.left)/K,cy=(r.top+r.height/2-s.top)/K,d=Math.hypot(x-cx,y-cy)||1,m=Math.min(3,d/40);o.style.transform=`translate(${((x-cx)/d*m).toFixed(1)}px,${((y-cy)/d*m).toFixed(1)}px)`})}
const POSY=g=>g.row?H-172-(g.h-72)*.2:H-278;
function arvoreBase(cx,o={}){
  const el=cx.el,n=ST.hung.length,noite=n>=4,vemAi=ST.done&&!cx.estrela&&(cx.repete||!entregue()),ink=n>=3?CR:BR,[ceu,longe]=CEU[n];
  const t=Math.min(.97,(H-286)/456),base=H-224,tx=195-195*t,ty=base-476*t,q5=1.5*Math.min(1,t/.95),q6=1.2*Math.min(1,t/.95);
  const pin=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-70Q3-74 6-68L22-40H14L32-12H20L38 14H-26L-8-12H-20L-2-40H-10Z" fill="${longe}" stroke="${longe}" stroke-width="6" stroke-linejoin="round"/>`;
  el.style.background=ceu;
  el.innerHTML=`${svg(W,H,`${n>=3?Array.from({length:noite?30:12},(_,i)=>`<circle class="fb" cx="${(i*83+20)%386}" cy="${(i*127+50)%(H-280)+24}" r="${1.8+i%3*.7}" fill="${CR}" style="animation:twinkle ${1.7+i%4*.5}s infinite ${i%5*.4}s"/>`).join(''):''}${ST.done?`<g class="raios" opacity=".6"><g style="transform-origin:195px ${ty+54*t}px;animation:spin 80s linear infinite">${rays(195,ty+54*t,16,900,'#5043F2')}</g></g>`:''}${pin(42,base-20,.7)}${pin(82,base-18,.95)}${pin(314,base-20,.9)}${pin(350,base-24,.72)}<path d="M-5 ${base-8}q70-34 160-24t240-20V${H+10}H-5Z" fill="${noite?'#D9CDEB':'#EFE0B8'}"/><path d="M-5 ${base+14}q100-30 200-20t200-8V${H+10}H-5Z" fill="${CR}"/><ellipse cx="195" cy="${base+2}" rx="${78*t}" ry="13" fill="${DARK[CR]}"/>`,'class="abs cena" style="left:0;top:0"')}
  <div class="abs tw" style="left:${tx}px;top:${ty}px;width:${390*t}px;height:${480*t}px"><svg class="tree" width="${390*t}" height="${480*t}" viewBox="0 0 390 480" role="img" aria-label="Árvore de Natal com pisca-pisca, ${n} de 4 enfeites">${treeSVG({hung:ST.hung,top:ST.done})}</svg></div>
  ${svg(W,H,Array.from({length:14},(_,i)=>`<circle class="floco" cx="${(i*61+17)%380+5}" cy="-10" r="${2+i%3}" fill="${CR}" style="--q:${H+30}px;animation-duration:${8+i%5*1.7}s;animation-delay:${-i*1.3}s"/>`).join(''),'class="abs" style="left:0;top:0;pointer-events:none"')}
  ${noite&&!ST.fifth?`<button class="gift g5" aria-label="Abrir o último presente" style="left:${195-(FIFTH.w/2+8)*q5}px;top:${base+36-(FIFTH.h+42)*q5}px"><svg class="som" style="bottom:-7px" width="${(FIFTH.w+16)*q5}" height="20" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="10" rx="47" ry="9" fill="${DARK[CR]}"/></svg><span class="pl">${svg((FIFTH.w+16)*q5,(FIFTH.h+42)*q5,`<g transform="scale(${q5})">${gift(FIFTH)}</g>`)}</span></button>`:''}
  ${vemAi?`<button class="abs cam" aria-label="O caminhão da entrega chegou" style="left:${195-112*q6}px;top:${base+44-137*q6}px;width:${224*q6}px;height:${138*q6}px"><span class="cm" style="display:block"><svg width="${224*q6}" height="${138*q6}" viewBox="0 0 150 92" style="overflow:visible" aria-hidden="true"><ellipse cx="74" cy="88" rx="72" ry="6" fill="${DARK[CR]}"/>${CAMINHAO}</svg></span></button>`:ST.done?`<button class="abs dois" aria-label="Gui e Bea de mãos dadas" style="left:${195-120}px;top:${base+50-160*q6}px;width:240px;height:${170*q6}px">${svg(240,170*q6,`<g transform="translate(120 ${62*q6}) scale(${.62*q6})">${nosNatal()}</g>`)}</button><div class="lat"><button class="ic bm" aria-label="Ver o mural de fotos">${FOTOS}</button><button class="ic bj" aria-label="Jogar os desafios de novo">${CONTROLE}</button>${entregue()?`<button class="ic bc" aria-label="Ver a entrega da camisa de novo">${CARRETO}</button>`:''}</div>`:''}
  <div class="top"><div class="pill" role="img" aria-label="${n} de 4 presentes abertos"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><rect x="3" y="10" width="16" height="10" rx="2.500" fill="${RED}"/><rect x="1.500" y="6" width="19" height="6" rx="2.200" fill="${RED}"/><path d="M9 6h4v14H9z" fill="${YE}"/><path d="M11 6C6 6 5 1.500 8 1.500S11 6 11 6s0-4.500 3-4.500S16 6 11 6" fill="none" stroke="${YE}" stroke-width="2.400"/></svg><span class="ct"><b>${n}</b> de 4</span></div><div class="menu"><button class="snd" aria-label="Ligar ou desligar o som">${VOICE()}</button><i></i><button class="trc" aria-label="Trancar e voltar para o cadeado">${TRANCA}</button></div></div>
  ${(noite?[]:GIFTS).map(g=>{const y=POSY(g),z=g.w*1.14,on=ST.hung.includes(g.orn);return on?`<button class="gift gw" data-id="${g.id}" aria-label="Presente ${g.nome}, já aberto" style="left:${g.x+8-(z-g.w)/2}px;top:${y+g.h+40-z*1.12+(z-g.w)*.1}px"><svg class="som" width="${z}" height="16" viewBox="0 0 ${g.w} 16" aria-hidden="true"><ellipse cx="${g.w/2}" cy="8" rx="${g.w*.42}" ry="7" fill="${DARK[CR]}"/></svg><span class="pl"><svg width="${z}" height="${z*1.12}" viewBox="0 0 161 190" aria-hidden="true">${DES[g.art]}</svg></span></button>`:`<button class="gift gg" data-id="${g.id}" aria-label="Presente ${g.nome}" style="left:${g.x}px;top:${y}px"><svg class="som" width="${g.w+16}" height="16" viewBox="0 0 ${g.w+16} 16" aria-hidden="true"><ellipse cx="${g.w/2+10}" cy="8" rx="${g.w*.56}" ry="7.500" fill="${DARK[CR]}"/></svg><span class="pl">${svg(g.w+16,g.h+42,gift(g))}</span></button>`}).join('')}
  <div class="abs msg" style="left:20px;right:20px;bottom:${noite?20:13}px;text-align:center">${noite&&!ST.fifth?`<h2 style="font-size:28px;line-height:1.05;font-weight:900;letter-spacing:-.5px;margin-bottom:16px">${FRASE[4]}</h2><button class="btn red b5">Abrir o último presente</button>`:vemAi?`<h2 style="font-size:27px;line-height:1.05;font-weight:900;letter-spacing:-.5px;margin-bottom:6px">OLHA QUEM CHEGOU!</h2><p class="txt" style="font-weight:700;margin-bottom:12px">Tem novidade na sua entrega, amor.</p><button class="btn red rast">Rastrear</button>`:ST.done?`<h2 style="font-size:27px;line-height:1.05;font-weight:900;letter-spacing:-.5px;margin-bottom:14px">FELIZ NATAL, AMOR!</h2><div class="par"><button class="btn br">Ver a nossa retrospectiva</button><button class="btn soft rz" aria-label="Recomeçar tudo do zero">${DENOVO}</button></div>`:`<p class="txt" aria-live="polite" style="font-weight:700">${noite?'Essa aqui é a mais importante, amor.<br>Leva a estrela até o topo.':FRASE[n]}</p>`}</div>`;
  press($('.trc',el),()=>{if(busy)return;const v=ST.at&&ST.at.p&&ST.at.p.pendura;ST.volta=v||null;ST.open=false;const s=1.32;go('coracao',{tranca:1},{fecha:{x:195,y:H/2+27*s,s:s*1.83}})});
  press($('.snd',el),()=>{ST.mudo=!ST.mudo;save();$('.snd',el).innerHTML=VOICE();SFX.pop(3)});
  /* tocar na árvore: ela ri, balança e solta neve; tocar no enfeite: ele balança e dá uma nota */
  const tree=$('.tree',el);
  tree.addEventListener('pointerdown',e=>{if(cx.pend)return;const[x,y]=at(e),o=e.target.closest('.orn');
    if(o){const i=Object.keys(PADRAO).indexOf(o.dataset.k);SFX.good(i*2);buzz(10);kf($('.bal',o),[0,24,-19,13,-8,4,0].map(r=>({transform:`rotate(${r}deg)`})),1100,{easing:'ease-in-out'});FX.burst(x,y,5,{v:170,cs:[YE,CR],k:'c',life:.6,size:7});return}
    ri(cx,x,y)});
  return{t,tx,ty,base,topo:[tx+195*t,ty+54*t],em:i=>[tx+SLOTS[i][0]*t,ty+SLOTS[i][1]*t]};
}
function cara(el,e){const c=$('.cara',el);if(c)c.innerHTML=face(195,150,1.75,BR,e,'#F08DB0')}
function ri(cx,x,y,forte){
  const el=cx.el,A=$$('.andar',el);SFX.t(520,.09,{to:700,v:.08});SFX.t(640,.09,{to:860,v:.08,at:.09});buzz(12);cara(el,'shut');clearTimeout(ri.t);ri.t=cx.later(()=>cara(el,ST.hung.length>=4?'shut':'open'),1100);
  const d=x<195?1:-1,a=forte?5:3;A.forEach((g,i)=>{const k=[1.25,.9,.55][+g.classList[1][1]];kf(g,[0,a*k*d,-a*.8*k*d,a*.5*k*d,-a*.25*k*d,0].map(r=>({transform:`rotate(${r}deg)`})),900,{delay:(2-+g.classList[1][1])*45,easing:'ease-in-out'})});
  $$('.bal',el).forEach((b,i)=>kf(b,[0,15,-12,8,-4,0].map(r=>({transform:`rotate(${r*d}deg)`})),1200,{delay:60+i*50,easing:'ease-in-out'}));
  FX.burst(x,y,forte?18:8,{v:220,cs:[CR],k:'c',life:.9,size:8,g:420});
}
/* pulo com preparação, queda e sombra que encolhe */
function pulo(b,alt=26,ms=760){if(b.caindo)return Promise.resolve();const p=$('.pl',b),s=$('.som',b);kf(s,[{transform:'none',opacity:1},{transform:'scaleX(1.08)',offset:.18},{transform:'scaleX(.72)',opacity:.6,offset:.46},{transform:'scaleX(1.08)',opacity:1,offset:.74},{transform:'none'}],ms);return kf(p,[{transform:'none'},{transform:'scale(1.09,.87)',offset:.18},{transform:`translateY(${-alt}px) rotate(${Math.random()<.5?-5:5}deg) scale(.95,1.08)`,offset:.46},{transform:'translateY(0) scale(1.08,.9)',offset:.74},{transform:'scale(.98,1.03)',offset:.88},{transform:'none'}],ms)}
SCREENS.arvore=(cx,p)=>{
  const el=cx.el,pend=p.pendura&&byId(p.pendura),falta=pend&&!ST.hung.includes(pend.orn);cx.repete=p.entrega;let G=arvoreBase(cx);
  /* o último presente: a árvore olha para cima, a sombra cresce no chão, ele cai, quica e assenta */
  const cai=()=>{
    const g=$('.g5',el),p=$('.pl',g),s=$('.som',g),m=$('.msg',el),y0=-(H*.95),D=.84;g.caindo=true;ST.caiu=true;save();
    cara(el,'open');olham(el,195,-600);SFX.t(1500,.78,{to:300,k:'sine',v:.07});
    kf(s,[{transform:'scale(.12)',opacity:0},{transform:'scale(.5)',opacity:.5,offset:.6},{transform:'none',opacity:1}],D*1000,{easing:'ease-in'});
    for(let i=0;i<9;i++)cx.later(()=>FX.add({x:195+(Math.random()-.5)*70,y:Math.max(0,(H-330)*(i/9)**2-30),vy:40,g:60,k:'c',c:CR,size:5+Math.random()*7,life:.8}),i*72);
    /* quadro a quadro, no próprio elemento: nenhuma outra animação consegue cortar a queda, e se o celular engasgar ela só fica mais lenta */
    const poe=k=>p.style.transform=`translateY(${(y0*(1-k)).toFixed(1)}px) rotate(${(-16*(1-k)).toFixed(2)}deg) scale(.86,1.16)`;p.getAnimations().forEach(a=>a.cancel());p.style.willChange='transform';poe(0);g.style.visibility='';let u=0;
    new Promise(ok=>cx.loop(dt=>{u=Math.min(1,u+dt/D);poe(u**2.1);if(u>=1){ok();return false}})).then(()=>{if(!cx.alive)return;
      p.style.transform=p.style.willChange='';cx.later(()=>g.caindo=false,1400);SFX.t(130,.3,{to:46,k:'sine',v:.34});SFX.plop();buzz([45,60,20]);const[x,y]=mid(g),b=g.offsetTop+g.offsetHeight-6;
      for(const d of[-1,1])FX.burst(x+d*34,b,15,{a:d<0?-2.75:-.4,sp:.9,v:330,cs:[CR,'#FFFFFF',DARK[CR]],k:'c',g:760,life:.75,size:12});
      kf(p,[{transform:'scale(1.3,.62)'},{transform:'translateY(-44px) rotate(4deg) scale(.93,1.1)',offset:.3},{transform:'scale(1.13,.85)',offset:.54},{transform:'translateY(-11px) scale(.98,1.03)',offset:.7},{transform:'scale(1.04,.96)',offset:.85},{transform:'none'}],980);
      kf(s,[{transform:'scaleX(1.18)'},{transform:'scaleX(.74)',opacity:.65,offset:.3},{transform:'scaleX(1.08)',opacity:1,offset:.54},{transform:'none'}],980);
      $('.lid',g)&&kf($('.lid',g),[{transform:'none'},{transform:'translateY(-9px) rotate(-5deg)',offset:.25},{transform:'none'}],420);
      kf(el,[{transform:'none'},{transform:'scale(1.03) translateY(7px)',offset:.18},{transform:'scale(1.02) translateY(-5px)',offset:.42},{transform:'scale(1.01) translateY(2px)',offset:.7},{transform:'none'}],420);
      kf($('.tree',el),[{transform:'none'},{transform:'translateY(-15px) scale(.97,1.05)',offset:.28},{transform:'scale(1.05,.93)',offset:.56},{transform:'scale(.99,1.02)',offset:.78},{transform:'none'}],760);
      cara(el,'wow');$$('.bal',el).forEach((o,i)=>kf(o,[0,26,-20,13,-7,0].map(r=>({transform:`rotate(${i%2?r:-r}deg)`})),1300,{easing:'ease-in-out'}));
      cx.later(()=>cara(el,'shut'),1300);m.style.visibility='';rise([m],0,40,520);cx.later(()=>SFX.pop(5),560)})};
  const vida=()=>{
    const gs=$$('.gg,.g5',el);
    (function anda(){cx.later(()=>{const g=gs[Math.random()*gs.length|0];if(g&&g.style.visibility!=='hidden'&&!$('.dim',el))pulo(g);anda()},1700+Math.random()*1500)})();
    el.addEventListener('pointerdown',e=>olham(el,...at(e)));el.addEventListener('pointermove',e=>olham(el,...at(e)));
    $$('.gg,.gw',el).forEach(b=>press(b,()=>convite(cx,b,byId(b.dataset.id),b.classList.contains('gw'))));
    const f=()=>go('quinto');press($('.b5',el),f);press($('.br',el),()=>go('retro'));press($('.bj',el),()=>rejogo(cx));press($('.bc',el),()=>parte(cx));press($('.bm',el),()=>go('quinto'));press($('.rz',el),()=>confirma(cx));
    const dd=$('.dois',el);dd&&dd.addEventListener('click',()=>{SFX.good(4);SFX.good(6);buzz(14);kf($('.nos',dd),[{transform:'none'},{transform:'scale(1.06,.9)',offset:.2},{transform:'translateY(-13px) scale(.97,1.05)',offset:.5},{transform:'none'}],560);const[x,y]=mid(dd);FX.burst(x,y-40,9,{k:'h',cs:[RED,PK,CR],size:14,v:300,life:1.1,g:260})});
    const es=$('.est',el);es&&es.addEventListener('pointerdown',()=>{SFX.good(8);buzz(10);kf(es,[{transform:'none'},{transform:'scale(1.25) rotate(18deg)',offset:.35},{transform:'none'}],600,{easing:E.wob});FX.burst(G.topo[0],G.topo[1],14,{k:'c',cs:[YE,CR],v:260,size:8,life:.8})});
    press($('.g5',el),f);
  };
  const solEst=ST.hung.length>=4&&ST.fifth&&!ST.done;
  if(solEst){cx.pend=true;$('.msg',el).style.visibility='hidden';rise([$('.top',el)],0,-30,(p.entra||0)+200);cx.later(()=>poeEstrela(cx,G,()=>{G=arvoreBase(cx);return G},vida),(p.entra||0)+(p.entra?520:0));return}
  if(!falta){
    const d0=p.entra||0,cair=ST.hung.length===4&&!ST.fifth&&!ST.caiu&&!RM.matches; /* recarregou antes de ver a queda: ela acontece agora */
    rise($$(cair?'.gg,.gw':'.gg,.gw,.g5',el),80,70,d0+240);if(cair){$('.g5',el).caindo=true;$('.g5',el).style.visibility=$('.msg',el).style.visibility='hidden';cx.later(cai,d0+1300)}rise([$('.top',el)],0,-30,d0+200);
    if(d0){kf($('.tw',el).firstElementChild,[{transform:'scale(.86,.8)'},{transform:'none'}],1100,{easing:E.wob,delay:d0-240,fill:'backwards'});if(!cair)rise([$('.msg',el)],0,30,d0+640)}
    vida();chegaCaminhao(cx,d0+500);return}
  /* pendurar: ela arrasta o enfeite até uma vaga. Tocar na vaga ou no enfeite também funciona */
  cx.pend=true;$$('.gg,.gw',el).forEach(b=>b.style.visibility='hidden');$('.msg',el).style.visibility=p.entra?'hidden':'';rise([$('.top',el)],0,-30,(p.entra||0)+200);
  p.entra?cx.later(pendurar,p.entra+520):pendurar();
  function pendurar(){$('.msg',el).style.visibility='';
  const msg=$('.msg .txt',el),s=96,ox=195,oy=H-128;msg.textContent='Arrasta o enfeite para onde você quiser, amor.';
  el.insertAdjacentHTML('beforeend',`<div class="abs base" style="left:${ox-66}px;top:${oy+34}px;width:132px;height:22px;border-radius:50%;background:${DARK[CR]}"></div><button class="abs novo" aria-label="${pend.o}. Toque para pendurar" style="left:0;top:0;width:${s}px;height:${s}px;z-index:30;touch-action:none"><span style="display:block"><svg width="${s}" height="${s}" viewBox="-14.500 -17 29 31" aria-hidden="true" style="overflow:visible">${ORN[pend.orn]}</svg></span></button>`);
  const nv=$('.novo',el),dn=nv.firstElementChild,pos=(x,y,k=1,r=0)=>`translate(${x-s/2}px,${y-s/2}px) scale(${k}) rotate(${r}deg)`,vagas=()=>$$('.vaga',el);
  nv.style.transform=pos(ox,oy);kf(nv,[{transform:pos(ox,-80)},{transform:pos(ox,oy)}],900,{easing:E.soft,delay:350,fill:'backwards'});cx.later(()=>{SFX.plop();buzz(16);kf(dn,[{transform:'scale(1.14,.86)'},{transform:'none'}],500,{easing:E.wob})},760);
  dn.style.animation='bob 2s ease-in-out infinite 1.3s';el.classList.add('pendurando');rise([$('.msg',el)],0,30,600);
  let x=ox,y=oy,vx=0,drag=false,moveu=0,alvo=-1,feito=false,lx=ox;
  const perto=(X,Y,r)=>{let b=-1,m=r;vagas().forEach(v=>{const i=+v.dataset.i,[a,c]=G.em(i),d=Math.hypot(a-X,c-Y);if(d<m){m=d;b=i}});return b};
  const marca=i=>{if(i===alvo)return;alvo=i;vagas().forEach(v=>v.classList.toggle('quente',+v.dataset.i===i));if(i>=0){SFX.tap();buzz(8)}};
  const solta=i=>{if(feito)return;feito=true;marca(-1);const[a,c]=G.em(i),k=44*G.t/s*1.02;dn.style.animation='none';SFX.whoosh();
    const de=pos(x,y,drag?1.12:1,0),f=[];for(let q=0;q<=12;q++){const u=q/12,up=drag?0:110;f.push({transform:pos(x+(a-x)*u,y+(c-y)*u-4*up*u*(1-u),1+(k-1)*u,drag?0:360*u)})}
    (RM.matches?Promise.resolve():nv.animate(f,{duration:drag?230:640,easing:'cubic-bezier(.4,.1,.5,1)',fill:'forwards'}).finished).then(()=>cx.alive&&pronto(i))};
  nv.addEventListener('pointerdown',e=>{if(feito)return;e.preventDefault();drag=true;moveu=0;try{nv.setPointerCapture(e.pointerId)}catch(_){}dn.style.animation='none';SFX.pop(1);buzz(10);const h=$('.hand',el);h&&h.remove()});
  nv.addEventListener('pointermove',e=>{if(!drag||feito)return;const[a,b]=at(e);moveu+=Math.hypot(a-x,b-y);vx=vx*.7+(a-lx)*.3;lx=a;const i=perto(a,b-24,58);marca(i);x=a;y=b-24;if(i>=0){const g=G.em(i);x+=(g[0]-x)*.45;y+=(g[1]-y)*.45}nv.style.transform=pos(x,y,1.12,Math.max(-24,Math.min(24,vx*3.5)));olham(el,x,y)});
  const fim=()=>{if(!drag||feito)return;if(moveu<9){drag=false;x=ox;y=oy;nv.style.transform=pos(x,y);solta(+vagas()[0].dataset.i);return}
    const i=alvo>=0?alvo:perto(x,y,120);if(i>=0){solta(i);return}
    drag=false;SFX.t(300,.2,{to:180,v:.08});to(nv,{transform:pos(x,y,1.12)},{transform:pos(ox,oy)},620,E.pop);x=ox;y=oy;cx.later(()=>{if(!feito)dn.style.animation='bob 2s ease-in-out infinite'},640);msg.textContent='Quase! Solta em cima de um dos círculos.'};
  nv.addEventListener('pointerup',fim);nv.addEventListener('pointercancel',fim);nv.addEventListener('click',e=>{if(e.detail===0&&!feito)solta(+vagas()[0].dataset.i)});
  vagas().forEach(v=>v.addEventListener('pointerdown',()=>{if(!drag&&!feito)solta(+v.dataset.i)}));
  const v0=vagas()[0];if(v0){const[a,c]=G.em(+v0.dataset.i);cx.later(()=>!feito&&!moveu&&hand(cx,[{transform:`translate(${ox-10}px,${oy}px)`,opacity:1},{transform:`translate(${a-8}px,${c+6}px)`,opacity:1,offset:.7},{transform:`translate(${a-8}px,${c+6}px)`,opacity:0,offset:.85},{transform:`translate(${ox-10}px,${oy}px)`,opacity:0}],2300),1700)}
  function pronto(i){
    ST.lug={...(ST.lug||{}),[pend.orn]:i};ST.hung.push(pend.orn);ST.at={s:'arvore',p:{}};save();
    const n=ST.hung.length,last=n===4,[X,Y]=G.em(i),antes=CEU[n-1][0];el.classList.remove('pendurando');cx.pend=false;
    G=arvoreBase(cx);el.animate([{backgroundColor:antes},{backgroundColor:CEU[n][0]}],{duration:RM.matches?1:1300,easing:'ease-in-out'});
    const o=$(`.orn[data-k="${pend.orn}"]`,el);kf($('.bal',o),[{transform:'scale(1.5)'},{transform:'none'}],600,{easing:E.wob});
    SFX.good(n+3);SFX.t(1568,.3,{at:.08,v:.06});buzz([20,40,20]);FX.ring(X,Y,YE,7,24);FX.burst(X,Y,30,{v:420});ri(cx,X,Y,true);
    /* onda de luz: as lâmpadas pulsam em sequência e a árvore estufa */
    kf($('.tree',el),[{transform:'none'},{transform:'scale(1.04,.94)',offset:.16},{transform:'scale(.97,1.05)',offset:.4},{transform:'scale(1.015,.985)',offset:.68},{transform:'none'}],900);
    $$('.lamp',el).reverse().forEach((f,j)=>kf(f,[{transform:'none'},{transform:'scale(1.55)',offset:.3},{transform:'none'}],440,{delay:120+j*20}));
    const ct=$('.ct b',el);ct.textContent=n-1;cx.later(()=>{ct.textContent=n;kf(ct,[{transform:'translateY(14px) scale(.6)',opacity:0},{transform:'none',opacity:1}],520,{easing:E.pop});kf($('.pill',el),[{transform:'scale(1)'},{transform:'scale(1.16)',offset:.3},{transform:'scale(1)'}],560);SFX.pop(5);const[a,b]=mid($('.pill',el));FX.burst(a,b,9,{v:200,life:.7})},520);
    rise($$('.gg,.gw',el),80,90,700);if(!last)rise([$('.msg',el)],0,30,900);
    if(last){cx.later(()=>{SFX.win();FX.cannons();FX.rain(70)},500);if(!RM.matches){$('.g5',el).caindo=true;$('.g5',el).style.visibility=$('.msg',el).style.visibility='hidden';cx.later(cai,2700)}}
    vida();
  }
  }
};
/* a estrela: arrastar até o topo escurece a cena; quando encaixa, tudo apaga e ela acende a árvore inteira */
function poeEstrela(cx,G,refaz,vida){cx.estrela=true;
  const el=cx.el,msg=$('.msg',el),s=150,ox=195,oy=H-140,[X,Y]=G.topo,kf1=100*G.t/s,D=Math.hypot(ox-X,oy-Y);
  msg.style.visibility='';el.insertAdjacentHTML('beforeend',`<div class="abs breu" style="inset:0;background:#0E0838;opacity:0;pointer-events:none;z-index:3"></div><div class="abs base" style="left:${ox-62}px;top:${oy+46}px;width:124px;height:20px;border-radius:50%;background:${DARK[CR]}"></div><button class="abs novo" aria-label="Estrela. Toque para colocar no topo da árvore" style="left:0;top:0;width:${s}px;height:${s}px;z-index:30;touch-action:none"><span style="display:block">${svg(s,s,`<g transform="translate(75 75) scale(1.5)">${ESTRELA('shut')}</g>`)}</span></button>`);
  const nv=$('.novo',el),dn=nv.firstElementChild,breu=$('.breu',el),pos=(x,y,k=1,r=0)=>`translate(${x-s/2}px,${y-s/2}px) scale(${k}) rotate(${r}deg)`;
  nv.style.transform=pos(ox,oy);kf(nv,[{transform:pos(ox-150,-120,.5,-220)},{transform:pos(ox,oy)}],1100,{easing:E.soft,delay:250,fill:'backwards'});cx.later(()=>{SFX.plop();SFX.good(6);buzz(18);FX.burst(ox,oy,16,{k:'c',cs:[YE,CR],v:280,size:8,life:.8})},820);
  dn.style.animation='bob 2.4s ease-in-out infinite 1.4s';rise([msg],0,30,700);el.classList.add('mirando');
  let x=ox,y=oy,vx=0,lx=ox,drag=false,moveu=0,quente=false,feito=false;
  const prox=()=>{const q=Math.max(0,1-Math.hypot(x-X,y-Y)/D);breu.style.opacity=(q*.62).toFixed(3);olham(el,x,y);return q};
  const solta=()=>{if(feito)return;feito=true;dn.style.animation='none';SFX.whoosh();const f=[];for(let q=0;q<=14;q++){const u=q/14,up=drag?0:46;f.push({transform:pos(x+(X-x)*u+(drag?0:Math.sin(u*3.14)*up),y+(Y-y)*u,1+(kf1*(1/1.0)-1)*u,drag?0:360*u)})}
    if(!drag)breu.animate([{opacity:breu.style.opacity},{opacity:.62}],{duration:760,fill:'forwards'});
    (RM.matches?Promise.resolve():nv.animate(f,{duration:drag?260:760,easing:'cubic-bezier(.4,.1,.5,1)',fill:'forwards'}).finished).then(()=>cx.alive&&encaixa())};
  nv.addEventListener('pointerdown',e=>{if(feito)return;e.preventDefault();drag=true;moveu=0;try{nv.setPointerCapture(e.pointerId)}catch(_){}dn.style.animation='none';SFX.pop(3);buzz(12);const h=$('.hand',el);h&&h.remove()});
  nv.addEventListener('pointermove',e=>{if(!drag||feito)return;const[a,b]=at(e);moveu+=Math.hypot(a-x,b-y);vx=vx*.7+(a-lx)*.3;lx=a;x=a;y=b-20;const d=Math.hypot(x-X,y-Y),pe=d<72;if(pe!==quente){quente=pe;el.classList.toggle('noTopo',pe);if(pe){SFX.tap();buzz(12)}}
    if(pe){x+=(X-x)*.55;y+=(Y-y)*.55}const q=prox();nv.style.transform=pos(x,y,1-(1-kf1)*q*.9,Math.max(-22,Math.min(22,vx*3)))});
  const fim=()=>{if(!drag||feito)return;if(moveu<9){drag=false;x=ox;y=oy;solta();return}
    if(Math.hypot(x-X,y-Y)<115){solta();return}
    drag=false;SFX.t(300,.2,{to:180,v:.08});to(nv,{transform:nv.style.transform},{transform:pos(ox,oy)},640,E.pop);x=ox;y=oy;to(breu,{opacity:breu.style.opacity},{opacity:0},400);breu.style.opacity=0;$('.txt',msg).textContent='Quase! É lá no topo, na pontinha.'};
  nv.addEventListener('pointerup',fim);nv.addEventListener('pointercancel',fim);nv.addEventListener('click',e=>{if(e.detail===0)solta()});
  $('.vtopo',el).addEventListener('pointerdown',()=>{if(!drag)solta()});
  cx.later(()=>!feito&&!moveu&&hand(cx,[{transform:`translate(${ox-10}px,${oy+4}px)`,opacity:1},{transform:`translate(${X-6}px,${Y+10}px)`,opacity:1,offset:.7},{transform:`translate(${X-6}px,${Y+10}px)`,opacity:0,offset:.85},{transform:`translate(${ox-10}px,${oy+4}px)`,opacity:0}],2600),2100);
  function encaixa(){
    ST.done=true;ST.at={s:'arvore',p:{}};save();el.classList.remove('mirando','noTopo');G=refaz();cx.pend=false;
    const M=$('.msg',el),dois=$('.dois',el),R=$('.raios',el),est=$('.est',el),arv=$('.tree',el);
    if(RM.matches){vida();return}
    const lat=$('.lat',el);M.style.visibility=dois.style.visibility=lat.style.visibility='hidden';R.style.opacity=0;el.classList.add('apagada');cara(el,'open');est.innerHTML=ESTRELA('shut');
    el.insertAdjacentHTML('beforeend','<div class="abs breu" style="inset:0;background:#0E0838;opacity:.62;pointer-events:none;z-index:3"></div>');const b=$('.breu',el);
    /* 1. encaixe: um clique e tudo apaga */
    SFX.t(1400,.06,{k:'square',v:.05});SFX.t(120,.25,{to:50,v:.24});buzz([40,60,10]);b.style.opacity=.86;b.animate([{opacity:.62},{opacity:.86}],160);
    kf(est,[{transform:'scale(1.3,.75)'},{transform:'none'}],520,{easing:E.wob});kf(arv,[{transform:'none'},{transform:'scale(1.05,.93)',offset:.25},{transform:'none'}],420);
    /* 2. silêncio, depois ela abre os olhos e acende */
    cx.later(()=>{for(let i=0;i<9;i++)SFX.t(330*1.122**i,.09,{v:.05+i*.008,at:i*.055})},420);
    cx.later(()=>{est.innerHTML=ESTRELA('open');const[a,q]=G.topo;SFX.win();SFX.t(60,.6,{to:34,k:'sine',v:.3});buzz([60,40,30,40,120]);
      b.animate([{opacity:.86},{opacity:0}],{duration:900,easing:'ease-out',fill:'forwards'}).finished.then(()=>b.remove());
      FX.ring(a,q,CR,16,30);cx.later(()=>FX.ring(a,q,YE,12,30),130);FX.burst(a,q,44,{k:'c',cs:[YE,CR,'#FFE08A'],v:620,size:10,life:1.3,g:220});
      kf(est,[{transform:'scale(.7)'},{transform:'scale(1.7) rotate(24deg)',offset:.3},{transform:'scale(.94) rotate(-6deg)',offset:.62},{transform:'none'}],1000);
      R.animate([{opacity:0},{opacity:1,offset:.3},{opacity:.6}],{duration:1700,fill:'forwards'});R.style.opacity=.6;
      /* a luz desce pela árvore, lâmpada por lâmpada */
      el.classList.remove('apagada');const L=$$('.lamp',el).map(l=>[mid(l)[1],l]).sort((m,n)=>m[0]-n[0]);L.forEach(([,l],j)=>{const h=$('.halo',l);h&&h.animate([{opacity:0},{opacity:0}],{duration:j*26+1});kf(l,[{transform:'scale(1)'},{transform:'scale(2)',offset:.35},{transform:'none'}],520,{delay:j*26});if(j%4===0)cx.later(()=>SFX.t(700+j*24,.07,{v:.04}),j*26)});
      cx.later(()=>{ri(cx,195,G.ty+200*G.t,true);cara(el,'shut');kf(arv,[{transform:'none'},{transform:'scale(1.06,.93)',offset:.2},{transform:'translateY(-14px) scale(.97,1.05)',offset:.45},{transform:'scale(1.03,.97)',offset:.7},{transform:'none'}],820)},520)},1080);
    /* 3. fogos no céu */
    const P=[[70,.2,RED,YE],[322,.15,TL,CR],[120,.09,PK,YE],[290,.27,YE,RED],[52,.33,GR,CR],[338,.36,PK,CR],[195,.08,TL,YE]];P.forEach(([a,q,c,d],i)=>cx.later(()=>FX.fogo(a,H*q+20,c,d),1650+i*330));
    cx.later(()=>{FX.cannons();FX.rain(50,3)},2300);
    /* 4. cada um chega pulando de um lado e os dois se encontram de mãos dadas */
    cx.later(()=>{dois.style.visibility='';const mã=$('.maos',dois);mã.style.opacity=0;
      [['.gu',-1],['.be',1]].forEach(([q,d])=>{const f=[],N=4;for(let i=0;i<=40;i++){const u=i/40,y=-Math.abs(Math.sin(u*N*Math.PI))*46*(1-u*.45),ch=Math.abs(Math.cos(u*N*Math.PI))>.93&&i<40;f.push({transform:`translate(${d*330*(1-u)}px,${y}px) scale(${ch?1.05:1},${ch?.93:1})`})}kf($(q,dois),f,1500,{easing:'cubic-bezier(.3,.4,.6,1)'})});
      for(let i=1;i<=4;i++)cx.later(()=>{SFX.t(260+i*50,.07,{to:180,v:.1});buzz(9)},i*375-90);
      cx.later(()=>{mã.style.opacity=1;SFX.good(5);SFX.good(8);buzz([14,40,30]);kf($('.nos',dois),[{transform:'none'},{transform:'scale(1.05,.93)',offset:.2},{transform:'translateY(-9px) scale(.98,1.04)',offset:.5},{transform:'none'}],560);const[a,q]=mid(dois);FX.burst(a,q-46,14,{k:'h',cs:[RED,PK,CR],size:14,v:330,life:1.3,g:240})},1520)},2700);
    cx.later(()=>{M.style.visibility='';rise([...M.children],110,44)},4300);
    cx.later(()=>{lat.style.visibility='';[...lat.children].forEach((q,i)=>{kf(q,[{transform:`translateX(${i?80:-80}px) rotate(${i?40:-40}deg) scale(.5)`,opacity:0},{transform:'none',opacity:1}],560,{easing:E.pop,delay:i*110,fill:'backwards'});cx.later(()=>SFX.pop(3+i),i*110+60)})},4800);
    vida();
  }
}
/* recomeçar: confirma num modal, a árvore se desmonta e o jogo volta para o cadeado, como na primeira vez */
function confirma(cx){
  const el=cx.el;if($('.modal',el)||busy)return;const foco=document.activeElement;
  el.insertAdjacentHTML('beforeend',`<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="mt" aria-describedby="mp"><div class="dim"></div><div class="caixa"><span class="topo-m">${svg(112,112,`<g transform="translate(56 58) scale(1.18)">${ESTRELA('wow')}</g>`)}</span><h1 id="mt" style="font-size:30px">RECOMEÇAR<br>TUDO?</h1><p id="mp" class="txt">Todo o progresso vai ser apagado: os enfeites saem da árvore, os presentes se fecham e o cadeado tranca de novo.</p><button class="btn red sim">Sim, começar do zero</button><button class="btn soft nao">Deixar como está</button></div></div>`);
  const M=$('.modal',el),c=$('.caixa',M),d=$('.dim',M);SFX.pop(2);buzz(12);
  to(d,{opacity:0},{opacity:1},240,'ease-out');to(c,{transform:'translateY(40px) scale(.8)',opacity:0},{transform:'none',opacity:1},520,E.pop);kf($('.topo-m',M),[{transform:'translateY(60px) scale(.2) rotate(-60deg)'},{transform:'none'}],700,{easing:E.pop,delay:120,fill:'backwards'});
  $('.nao',M).focus({preventScroll:true});
  let foi=false;const tira=()=>{foi=true;M.style.pointerEvents='none';removeEventListener('keydown',tecla);to(c,{transform:'none',opacity:1},{transform:'translateY(30px) scale(.86)',opacity:0},220,E.in);return to(d,{opacity:1},{opacity:0},240).then(()=>M.remove())};
  const fica=()=>{if(foi)return;SFX.pop(0);tira().then(()=>foco&&foco.focus&&foco.focus({preventScroll:true}))};
  const tecla=e=>{if(e.key==='Escape')fica();if(e.key==='Tab'){e.preventDefault();(document.activeElement===$('.nao',M)?$('.sim',M):$('.nao',M)).focus()}};addEventListener('keydown',tecla);cx.end.push(()=>removeEventListener('keydown',tecla));
  press($('.nao',M),fica);d.addEventListener('click',fica);press($('.sim',M),()=>{if(foi)return;tira();desmonta(cx)});
}
function desmonta(cx){
  const el=cx.el,s=1.32,vai=()=>go('coracao',{tranca:1},{fecha:{x:195,y:H/2+27*s,s:s*1.83}});
  ST={...ZERO,mudo:ST.mudo};save();el.style.pointerEvents='none';
  if(RM.matches){vai();return}
  const some=(q,f,ms,delay=0)=>q&&kf(q,f,ms,{delay,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'});
  /* botões saem, os dois vão embora pulando, cada um para um lado */
  some($('.msg',el),[{transform:'none',opacity:1},{transform:'translateY(90px)',opacity:0}],320);$$('.ic',el).forEach((q,i)=>some(q,[{transform:'none',opacity:1},{transform:`translateX(${i?90:-90}px)`,opacity:0}],320));
  const mã=$('.maos',el);if(mã)mã.style.opacity=0;
  [['.gu',-1],['.be',1]].forEach(([q,d])=>{const f=[];for(let i=0;i<=36;i++){const u=i/36;f.push({transform:`translate(${d*340*u}px,${-Math.abs(Math.sin(u*4*Math.PI))*38}px)`})}kf($(q,el),f,1150,{easing:'cubic-bezier(.5,0,.7,.7)',fill:'forwards'})});for(let i=0;i<4;i++)cx.later(()=>SFX.t(300-i*22,.07,{to:190,v:.09}),i*260);
  /* a estrela pula fora e os enfeites despencam um por um */
  cx.later(()=>{cara(el,'wow');SFX.t(900,.5,{to:260,k:'sine',v:.1});buzz(20);kf($('.est',el),[{transform:'none'},{transform:'scale(1.2,.75)',offset:.15},{transform:'translate(40px,-70px) rotate(120deg)',offset:.45},{transform:'translate(170px,1100px) rotate(620deg)'}],1250,{easing:'ease-in',fill:'forwards'}).then(()=>{const q=$('.topo',el);if(q)q.style.visibility='hidden'});const R=$('.raios',el);R&&R.animate([{opacity:.6},{opacity:0}],{duration:500,fill:'forwards'})},420);
  $$('.orn .bal',el).forEach((b,i)=>cx.later(()=>{SFX.good(6-i*2);buzz(10);const ct=$('.ct b',el);ct.textContent=3-i;kf(ct,[{transform:'translateY(-10px) scale(1.4)'},{transform:'none'}],260,{easing:E.pop});some(b,[{transform:'none'},{transform:'translateY(-14px) rotate(-14deg)',offset:.2},{transform:`translateY(620px) rotate(${i%2?260:-260}deg)`}],820).then(()=>{b.style.visibility='hidden'})},800+i*150));
  /* as luzes apagam de baixo para cima e o céu volta a ser dia */
  $$('.lamp',el).forEach((l,j)=>{const a=$('.halo',l);a&&cx.later(()=>{a.style.display='none'},900+j*16)});
  cx.later(()=>{el.animate([{backgroundColor:CEU[4][0]},{backgroundColor:CEU[0][0]}],{duration:800,fill:'forwards'});ri(cx,195,H*.4);cara(el,'open')},1750);
  cx.later(vai,2750);
}
/* o nome do desafio é a própria charada do convite */
const nomeJogo=g=>{const s=g.t.replace('<br>',' ').toLowerCase();return s[0].toUpperCase()+s.slice(1)};
function rejogo(cx){
  const el=cx.el;if($('.dim',el)||busy)return;el.insertAdjacentHTML('beforeend',`<div class="dim"></div><div class="sheet" style="padding-top:30px" role="dialog" aria-label="Jogar de novo"><h1 style="font-size:28px">QUAL DESAFIO?</h1>${GIFTS.map(g=>`<button class="btn soft" data-g="${g.game}">${nomeJogo(g)}</button>`).join('')}<button class="btn ghost">Voltar</button></div>`);
  abreFolha(cx);$$('[data-g]',el).forEach(b=>press(b,()=>go(b.dataset.g)));
}
/* o caminhãozinho engata, buzina e sai da tela; a entrega recomeça com ele chegando na árvore */
function parte(cx){
  const el=cx.el,b=$('.bc',el);if(b.foi||busy||$('.dim',el))return;b.foi=true;const vai=()=>go('arvore',{entrega:1});buzina();buzz(14);
  if(RM.matches){vai();return}
  kf($('svg',b),[{transform:'none'},{transform:'translateX(-11px) rotate(-5deg)',offset:.35,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'translateX(120px)'}],620,{fill:'forwards'});cx.later(()=>SFX.whoosh(),230);cx.later(vai,520);
}
function abreFolha(cx,ao){
  const el=cx.el,d=$('.dim',el),s=$('.sheet',el);const atras=[...el.children].filter(n=>n!==d&&n!==s&&!n.classList.contains('pac')&&!n.inert);atras.forEach(n=>n.inert=true); /* nada atrás da folha responde enquanto ela está aberta */
  to(d,{opacity:0},{opacity:1},260,'ease-out');to(s,{transform:'translateY(100%)'},{transform:'none'},640,E.soft);rise([...s.children],50,30,140);
  let foi=false;const f=()=>{if(foi)return;foi=true;removeEventListener('keydown',tecla);ao&&ao();SFX.whoosh();to(s,{transform:'none'},{transform:'translateY(110%)'},300,E.in);to(d,{opacity:1},{opacity:0},300).then(()=>{s.remove();d.remove();atras.forEach(n=>n.inert=false)})};
  const tecla=e=>{if(e.key==='Escape')f()};addEventListener('keydown',tecla);cx.end.push(()=>removeEventListener('keydown',tecla));
  d.addEventListener('click',f);press($('.ghost',s),f);return f;
}
/* convite: o pacote salta para a frente e dá para chacoalhar antes de decidir */
function convite(cx,b,g,feito){
  if($('.dim',cx.el))return;const el=cx.el,S=SOM[g.id];SFX.pop(2);
  const p0=$('.pl',b),[x,y,w,h]=mid(p0);
  el.insertAdjacentHTML('beforeend',`<div class="dim"></div><div class="sheet" role="dialog" aria-label="Presente ${g.nome}">${feito?'':`<div class="dica"><span aria-live="polite">Chacoalha o pacote para ouvir</span></div>`}<h1 style="font-size:32px">${feito?'ESSE JÁ<br>É SEU':g.t}</h1><p class="txt" style="font-size:17px">${feito?'Mas dá para jogar de novo só pela diversão, belezura.':g.p}</p><button class="btn" style="margin-top:6px">${feito?'Jogar de novo':'Bora!'}</button><button class="btn ghost">${feito?'Voltar':'Agora não'}</button></div>`);
  const sh=$('.sheet',el),k=(feito?160:178)/h,topo=H-(sh.offsetHeight-60),dica=$('.dica span',el);
  const c=document.createElement('div');c.className='pac';c.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px`;c.innerHTML=`<div class="chx">${p0.innerHTML}</div>`;el.append(c);b.style.visibility='hidden';
  const dx=195-x,dy=topo-y-h*k/2+(feito?58:62),chx=c.firstElementChild,fim=`translate(${dx}px,${dy}px) scale(${k})`;
  /* arco com preparação: agacha, salta girando e pousa na folha */
  c.style.transform=fim;const f=[];for(let i=0;i<=16;i++){const u=i/16;f.push({transform:`translate(${dx*u}px,${dy*u-4*70*u*(1-u)}px) scale(${1+(k-1)*u}) rotate(${Math.sin(u*3.14)*(dx<0?-12:12)}deg)`})}
  kf(chx,[{transform:'none'},{transform:'scale(1.14,.8)'}],130,{easing:'ease-out'});kf(c,f,480,{delay:110,easing:'cubic-bezier(.35,.1,.5,1)',fill:'backwards'}).then(()=>{if(!c.isConnected)return;SFX.plop();buzz(16);kf(chx,[{transform:'scale(1.16,.82)'},{transform:'none'}],760,{easing:E.wob})});
  $$('.gg',el).forEach(o=>o!==b&&cx.later(()=>{const[a,q]=mid(c);olham(o,a,q)},500));
  let n=0,ult=0;
  const bate=(d=1)=>{const t=performance.now();if(t-ult<230)return;ult=t;n++;S.s();buzz([14,30,14]);kf(chx,[0,-11*d,10*d,-7*d,4*d,0].map((r,i)=>({transform:`rotate(${r}deg) translateY(${i%2?-6:0}px)`})),420);
    const L=$('.lid',c);kf(L,[{transform:'none'},{transform:'translateY(-7px) rotate(4deg)',offset:.3},{transform:'none'}],300);
    const[a,q]=mid(c),l=document.createElement('div');l.className='ono';l.textContent=S.o;l.style.cssText=`left:${a+(n%2?-150:20)}px;top:${q-70}px`;el.append(l);const r=n%2?-10:9;kf(l,[{transform:`scale(.3) rotate(${r*3}deg)`,opacity:0},{transform:`scale(1.08) rotate(${r}deg)`,opacity:1,offset:.25},{transform:`scale(1) rotate(${r}deg)`,opacity:1,offset:.7},{transform:`translateY(-26px) scale(.9) rotate(${r}deg)`,opacity:0}],900).then(()=>l.remove());if(RM.matches)cx.later(()=>l.remove(),900);
    if(dica&&n===2){kf(dica,[{opacity:1},{opacity:0}],120).then(()=>{dica.textContent=S.c;kf(dica,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],360,{easing:E.pop})})}};
  let on=false,lx=0,dir=0,ac=0;
  c.addEventListener('pointerdown',e=>{on=true;lx=at(e)[0];ac=0;dir=0;try{c.setPointerCapture(e.pointerId)}catch(_){}if(feito){SFX.pop(3);kf(chx,[{transform:'scale(1.1,.88)'},{transform:'none'}],600,{easing:E.wob})}else bate(1)});
  c.addEventListener('pointermove',e=>{if(!on||feito)return;const X=at(e)[0],d=X-lx;lx=X;ac+=d;chx.style.transform=`translateX(${Math.max(-16,Math.min(16,(X-195)*.25))/k}px)`;if(Math.abs(ac)>16){const nd=Math.sign(ac);if(nd!==dir){dir=nd;bate(nd)}ac=0}});
  const solta=()=>{if(!on)return;on=false;to(chx,{transform:chx.style.transform||'none'},{transform:'none'},420,E.pop)};c.addEventListener('pointerup',solta);c.addEventListener('pointercancel',solta);
  const volta=()=>{c.style.pointerEvents='none';to(c,{transform:fim},{transform:'none'},460,E.soft).then(()=>{c.remove();b.style.visibility='';pulo(b,8,420)})};
  abreFolha(cx,volta);
  press($('.sheet .btn',el),()=>{const[a,q]=mid(c);kf(chx,[{transform:'none'},{transform:'scale(1.16,.8)',offset:.35},{transform:'translateY(-14px) scale(.94,1.12)'}],240);cx.later(()=>go(g.game,{},{from:[a,q]}),200)});
}

/* ===== Venceu: a etiqueta do pacote de verdade ===== */
SCREENS.etiqueta=(cx,p)=>{
  const g=byId(p.id),el=cx.el,ja=ST.hung.includes(g.orn);el.style.background=RED;
  const s=Math.min(1,(H-430)/330);
  el.innerHTML=`<h1 class="abs t" style="left:20px;right:20px;top:${H*.075}px;color:${CR};font-size:42px">MANDOU BEM,<br>AMOR!</h1>
  <div class="abs tg" style="left:65px;top:${H*.075+100}px;transform-origin:130px 50px"><div style="transform-origin:130px 40px;animation:swing 2.6s ease-in-out infinite">${svg(260,300*s,`<g transform="translate(${130-130*s} 0) scale(${s})">${[-1,1].map(q=>`<path d="M130 50C${130+q*10} 14 ${130+q*52} 4 ${130+q*54} 28 ${130+q*54} 48 ${130+q*22} 54 130 50Z" fill="${YE}"/><path d="M${130+q*12} 44C${130+q*20} 26 ${130+q*42} 18 ${130+q*42} 29 ${130+q*41} 40 ${130+q*24} 45 ${130+q*12} 44Z" fill="${DARK[YE]}"/>`).join('')}<path d="M130 50v44" stroke="${DARK[YE]}" stroke-width="5"/><rect x="118" y="38" width="24" height="20" rx="8" fill="${YE}"/><path d="M125 43h8" stroke="${LITE[YE]}" stroke-width="4" stroke-linecap="round"/><path d="M62 80h136q16 0 16 16v182q0 16-16 16H62q-16 0-16-16V96q0-16 16-16z" fill="${DARK[CR]}"/><path d="M62 72h136q16 0 16 16v180q0 16-16 16H62q-16 0-16-16V88q0-16 16-16z" fill="${CR}"/><path d="M58 96v52" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="130" cy="94" r="11" fill="${DARK[CR]}"/><circle cx="130" cy="95.500" r="8.500" fill="${BR}"/><g transform="translate(0 6)">${sym(g.tag,130,190,g.tag==='star'?58:62,DARK[YE])}</g>${sym(g.tag,130,190,g.tag==='star'?58:62,YE)}${g.tag==='star'||g.tag==='dia'?face(130,192,1.7,BR,'shut','#FF8A5C'):''}</g>`)}</div></div>
  <div class="abs card b" style="left:20px;right:20px;bottom:18px;display:flex;flex-direction:column;gap:14px"><p class="txt" style="font-size:17px">${ja?(g.id==='camisa'?'De novo! Essa sorte já é sua, belezura.':'De novo! Só que esse presente você já abriu, belezura.'):g.vem?'Só que esse aqui teve um imprevisto: a entrega não chegou a tempo. Mas você ganhou, <strong>então já pode ver o que é.</strong>':g.id==='camisa'?'Essa sorte já chegou e já é sua, belezura. <strong>Mas dá para ver de novo.</strong>':'Agora é de verdade: acha embaixo da nossa árvore o pacote com esta etiqueta. <strong>Pode abrir!</strong>'}</p><button class="btn">${ja?'Voltar para a árvore':g.id==='camisa'?'Quero ver!':'Já abri!'}</button></div>`;
  kf($('.t',el),[{transform:'scale(.3) rotate(-8deg)',opacity:0},{transform:'none',opacity:1}],760,{easing:E.pop,delay:200,fill:'backwards'});
  kf($('.tg',el),[{transform:'translateY(-420px) rotate(24deg)'},{transform:'none'}],1100,{easing:E.pop,delay:320,fill:'backwards'});
  to($('.b',el),{transform:'translateY(260px)'},{transform:'none'},720,E.soft,620);cx.later(()=>FX.rain(60),500);
  press($('.btn',el),()=>ja?go('arvore'):go('revelacao',{id:g.id}));
};
/* selo de entrega: recortado em ondas, com o caminhãozinho */
const SELO=(()=>{const P=(k,o)=>{let d='';for(let i=0;i<=72;i++){const a=i/72*6.2832,R=k+2.6*Math.cos(a*14);d+=(i?'L':'M')+(R*Math.cos(a)).toFixed(1)+' '+(R*Math.sin(a)+o).toFixed(1)}return d+'Z'};
  return `<svg width="116" height="120" viewBox="-58 -58 116 120" aria-hidden="true"><path d="${P(52,5)}" fill="${DARK[RED]}"/><path d="${P(52,0)}" fill="${RED}"/><circle r="43" fill="none" stroke="${LITE[RED]}" stroke-width="2.500" stroke-dasharray="1 6" stroke-linecap="round"/>
  <g transform="translate(-1 -12)"><path d="M-29-15H6V10H-29Z" fill="${DARK[CR]}"/><rect x="-29" y="-17" width="35" height="24" rx="4" fill="${CR}"/><path d="M8-9h11q3 0 5 3l5 8v9H8Z" fill="${YE}"/><path d="M12-5h7l4 7H12Z" fill="${BR}"/><path d="M-29 8H29v3.500H-29Z" fill="${DARK[YE]}"/>${heart(-11.500,-4,.15,RED)}${[-17,17].map(x=>`<circle cx="${x}" cy="12" r="6.500" fill="${BR}"/><circle cx="${x}" cy="12" r="2.500" fill="${CR}"/>`).join('')}<path d="M-43-10h8M-46-2h11M-42 6h7" stroke="${CR}" stroke-width="3" stroke-linecap="round"/></g><text y="25" text-anchor="middle" style="font:900 13px Rubik;letter-spacing:-.1px" fill="${CR}">A CAMINHO</text></svg>`})();
/* ===== Revelação: a caixa treme, a tampa voa, o presente sai ===== */
/* brilho girando: nasce do presente, só quando ele abre */
const brilho=(cy,n,cor,seg,aberto)=>`<div class="abs glo" style="inset:0;transform-origin:195px ${cy}px;${aberto?'':'opacity:0'}">${svg(W,H,rays(195,cy,n,900,cor),`class="abs" style="left:0;top:0;transform-origin:195px ${cy}px;animation:spin ${seg}s linear infinite"`)}</div>`;
const acendeBrilho=el=>{const g=$('.glo',el);if(g){g.style.opacity=1;kf(g,[{opacity:0,transform:'scale(.05) rotate(-50deg)'},{opacity:1,offset:.35},{opacity:1,transform:'none'}],900,{easing:E.out})}};
SCREENS.revelacao=(cx,p)=>{
  const g=byId(p.id),el=cx.el,esc=g.cor===VI,ink=esc?CR:BR,cy=H*.43;el.style.background=g.cor;
  const z=Math.min(1.75,(H-430)/150);
  el.innerHTML=`${brilho(cy,12,g.ray,40)}<h1 class="abs t" style="left:16px;right:16px;top:${H*.07}px;font-size:${/HOLY|CAMISA/.test(g.r)?38:44}px;color:${ink};visibility:hidden">${g.r}</h1>
  <div class="abs cx" style="left:${195-(g.w+16)*.95}px;top:${cy-96}px">${svg((g.w+16)*1.9,(g.h+42)*1.9,`<g transform="scale(1.9)">${gift(g,'wow')}</g>`)}</div>
  <div class="abs ob" style="left:${195-80.5*z}px;top:${cy-95*z}px;visibility:hidden"><div style="animation:bob 2.8s ease-in-out infinite">${svg(161*z,190*z,`<g transform="scale(${z})">${DES[g.art]}</g>`)}${g.vem?`<div class="abs selo" role="img" aria-label="A caminho" style="left:${137*z-58}px;top:${163*z-58}px">${SELO}</div>`:''}</div></div>
  <div class="abs card b" style="left:20px;right:20px;bottom:18px;display:flex;flex-direction:column;gap:10px;visibility:hidden"><div style="display:flex;align-items:center;gap:14px;margin-bottom:4px"><svg class="oi" width="54" height="54" viewBox="-13 -13 26 26" aria-hidden="true">${ORN[g.orn]}</svg><p style="font-size:16px;line-height:1.35;font-weight:500;text-wrap:balance"><strong>${g.o}</strong><br>${g.ol}</p></div><button class="btn">Pendurar na árvore</button></div>`;
  const bx=$('.cx',el),ob=$('.ob',el);
  kf(bx,[{transform:'translateY(-500px)'},{transform:'none'}],760,{easing:E.soft,delay:240,fill:'backwards'});cx.later(()=>{SFX.plop();buzz(20)},620);
  const tr=RM.matches?0:1100;cx.later(()=>{let i=0;(function shake(){if(!cx.alive||i>8)return;const a=2+i*.9;kf(bx,[{transform:'none'},{transform:`rotate(${-a}deg) translateY(${-i}px)`},{transform:`rotate(${a}deg)`},{transform:'none'}],120);SFX.t(160+i*46,.06,{k:'square',v:.03});buzz(8);i++;cx.later(shake,112)})()},RM.matches?0:900);
  cx.later(()=>{
    const lid=$('.lid',bx);kf(lid,[{transform:'none'},{transform:'translate(60px,-320px) rotate(220deg)'}],620,{easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'});
    acendeBrilho(el);SFX.win();buzz([40,30,80]);FX.ring(195,cy,CR,9,60);FX.burst(195,cy,80,{v:680,life:1.9});FX.cannons();
    kf(bx,[{transform:'none',opacity:1},{transform:'scale(1.2,.6) translateY(80px)',opacity:0}],380,{fill:'forwards',delay:120}).then(()=>bx.remove());if(RM.matches)bx.remove();
    [ob,$('.t',el),$('.b',el)].forEach(e=>e.style.visibility='visible');
    kf(ob,[{transform:'translateY(60px) scale(.1) rotate(-30deg)'},{transform:'none'}],1000,{easing:E.pop,delay:90,fill:'backwards'});
    kf($('.t',el),[{transform:'scale(.2)',opacity:0},{transform:'none',opacity:1}],820,{easing:E.pop,delay:260,fill:'backwards'});
    const se=$('.selo',el);if(se){kf(se,[{transform:'scale(3) rotate(40deg)',opacity:0},{transform:'rotate(-10deg)',opacity:1}],380,{easing:E.in,delay:1250,fill:'both'});cx.later(()=>{SFX.plop();buzz(26);kf(ob,[{transform:'none'},{transform:'scale(1.05,.94)',offset:.3},{transform:'none'}],420)},1630)}
    kf($('.b',el),[{transform:'translateY(300px)'},{transform:'none'}],760,{easing:E.soft,delay:520,fill:'backwards'});
  },RM.matches?0:900+tr);
  press($('.btn',el),()=>go('arvore',{pendura:g.id}));
};
/* ===== Quinto presente ===== */
/* ===== Último presente: na verdade é do Gui. As fotos saem da caixa e montam o mural ===== */
SCREENS.quinto=(cx,p)=>{
  const el=cx.el;el.style.background=RED;
  const R=ab=>brilho(H*.42,14,'#F2401B',60,ab);
  const cy=H*.52,caixa=`<button class="abs gx" aria-label="Abrir o último presente" style="left:75px;top:${cy-150}px;z-index:3">${svg(240,300,`<g transform="scale(3)">${gift(FIFTH)}</g>`)}</button>`;
  function antes(){
    el.innerHTML=`${R(false)}<div class="abs tit" style="left:20px;right:20px;top:${H*.1}px;text-align:center;color:${CR}"><h1 style="font-size:42px">OPA, ESSE<br>AQUI É MEU</h1></div>${caixa}<p class="abs txt sub" style="left:30px;right:30px;bottom:${H*.08}px;color:${CR};font-size:19px;font-weight:700">Mas eu deixo você abrir, belezura.</p>`;
    const b=$('.gx',el);b.firstElementChild.style.animation='bob 2s ease-in-out infinite';kf(b,[{transform:'scale(0)'},{transform:'none'}],900,{easing:E.pop,delay:300,fill:'backwards'});rise([$('.tit',el)],0,-40,200);rise([$('.sub',el)],0,40,500);
    b.addEventListener('click',async()=>{if(b.x)return;b.x=1;SFX.pop(3);buzz(20);
      for(let i=0;i<7;i++){await kf(b,[{transform:'none'},{transform:`rotate(${-3-i}deg) scale(${1+i*.02})`},{transform:`rotate(${3+i}deg)`},{transform:'none'}],130);SFX.t(200+i*50,.05,{k:'square',v:.03})}
      if(!cx.alive)return;ST.fifth=true;save();depois(true)});
  }
  function depois(sai){
    const baixo=H<700,tH=baixo?98:112,topo=baixo?16:Math.max(20,(H-700)*.16+18),cH=baixo?194:232,mT=topo+tH,mB=H-cH-14,area=mB-mT,w=Math.max(104,Math.min(124,(area-14)/2.36)),dx=(W-50-w)/2,g=Math.max(0,(area-w*2.4)/3);
    el.innerHTML=`${R(true)}<div class="abs tit" style="left:16px;right:16px;top:${topo}px;text-align:center;color:${CR}"><h1 style="font-size:${baixo?27:30}px;letter-spacing:-.7px">O MELHOR PRESENTE<br>QUEM GANHOU FUI EU</h1><p style="margin-top:7px;font-size:14px;font-weight:700">Só alguns registros da nossa história</p></div>
    ${CENAS.map((c,i)=>{const k=i%3,l=i/3|0,x=25+k*dx,y=mT+g+l*(w*1.2+g)+(k===1?(l?6:-4):(l?-4:5)),r=[-5,3,6,4,-4,-6][i];return `<button class="abs ft" data-i="${i}" aria-label="Ver de perto: ${c.l}" style="left:${x}px;top:${y}px;width:${w}px;height:${w*1.2}px;--r:${r}deg;z-index:${k===1?2:1}"><span class="gira" style="transform:rotate(${r}deg)">${polaroid(c,w)}</span></button>`}).join('')}
    <div class="abs cartao" style="left:20px;right:20px;bottom:${baixo?84:90}px${baixo?';padding-top:13px':''}"><span class="alian"${baixo?' hidden':''}><svg width="52" height="52" viewBox="-33 -30 66 60" aria-hidden="true">${ALIANCA}</svg></span><p class="txt" style="font-size:15.5px;line-height:1.38">Os outros quatro são seus, amor. Mas quem saiu ganhando fui eu: tenho você do meu lado em mais um Natal, e esse é o primeiro com a gente casado!</p><p style="margin-top:5px;text-align:center;font-weight:700;font-size:15px">Do seu doce, Gui</p></div>
    <div class="abs bt" style="left:20px;right:20px;bottom:16px"><button class="btn">${ST.done?'Voltar para a árvore':'Pegar o último enfeite'}</button></div>`;
    const F=$$('.ft',el),tit=$('.tit',el),ca=$('.cartao',el),bt=$('.bt',el);
    F.forEach(f=>press(f,()=>abre(+f.dataset.i)));press($('.btn',bt),()=>go('arvore'));
    if(!sai||RM.matches){rise([tit],0,-30,200);rise(F,60,60,240);rise([ca,bt],100,60,520);return}
    el.insertAdjacentHTML('beforeend',caixa);const b=$('.gx',el);b.style.pointerEvents='none';[tit,ca,bt].forEach(q=>q.style.visibility='hidden');F.forEach(f=>f.style.visibility='hidden');
    acendeBrilho(el);SFX.t(90,.3,{to:44,k:'sine',v:.3});SFX.whoosh();buzz([30,30,70]);FX.ring(195,cy-60,CR,10,50);FX.burst(195,cy-70,34,{k:'h',cs:[PK,CR,YE],size:14,v:560,life:1.5});
    $('.lid',b).style.opacity=0;kf($('.lid',b),[{transform:'none',opacity:1},{transform:'translate(46px,-190px) rotate(200deg)',opacity:1,offset:.8},{transform:'translate(56px,-230px) rotate(240deg)',opacity:0}],640);
    kf(b,[{transform:'none'},{transform:'scale(1.14,.8)',offset:.2},{transform:'scale(.95,1.06)',offset:.5},{transform:'none'}],420);
    /* cada foto pula da caixa, gira e prende na parede com um clique de câmera */
    F.forEach((f,i)=>cx.later(()=>{const[x,y]=mid(f),x0=195-x,y0=cy-50-y,q=[];f.style.visibility='';f.style.zIndex=5;for(let j=0;j<=14;j++){const u=j/14;q.push({transform:`translate(${x0*(1-u)}px,${y0*(1-u)-4*90*u*(1-u)}px) scale(${.15+1.05*Math.sin(u*1.57)-(u>.9?.2*(u-.9)*10:0)}) rotate(${(1-u)*(i%2?-260:260)}deg)`})}
      kf(b,[{transform:'none'},{transform:'scale(1.07,.9)',offset:.3},{transform:'none'}],240);SFX.pop(i);
      kf(f,q,620,{easing:'cubic-bezier(.3,.3,.5,1)'}).then(()=>{f.style.zIndex=i%3===1?2:1;SFX.t(2100,.03,{k:'square',v:.04});SFX.t(1300,.04,{k:'square',v:.035,at:.05});buzz(12);kf($('.gira',f),[{transform:'rotate(var(--r)) scale(1.14)'},{transform:'rotate(var(--r))'}],420,{easing:E.wob});FX.ring(x,y,CR,3.4,34)})},480+i*300));
    cx.later(()=>{SFX.t(260,.3,{to:120,v:.08});to(b,{transform:'none'},{transform:`translateY(${H*.7}px) rotate(14deg)`},520,E.in).then(()=>b.remove())},480+6*300+420);
    cx.later(()=>{[tit,ca,bt].forEach(q=>q.style.visibility='');kf(tit,[{transform:'scale(.4)',opacity:0},{transform:'none',opacity:1}],700,{easing:E.pop});SFX.win();buzz([40,30,80]);FX.cannons();rise([ca,bt],160,60,420);cx.later(()=>$('.alian',ca).hidden||kf($('.alian',ca),[{transform:'scale(0) rotate(-90deg)'},{transform:'none'}],800,{easing:E.pop}),760)},480+6*300+760);
  }
  /* de perto: a foto cresce; arrastar ou usar as setas troca. Tocar nela não faz nada */
  function abre(i){
    if($('.perto',el))return;const f=$(`.ft[data-i="${i}"]`,el),w=Math.min(310,(H-190)/1.2);let j=i;
    const miolo=c=>`${polaroid(c,w)}`;
    el.insertAdjacentHTML('beforeend',`<div class="abs perto" style="inset:0;z-index:20" role="dialog" aria-label="Foto de perto"><div class="dim" style="background:rgba(42,20,8,.78)"></div><div class="abs gde" style="left:${(W-w)/2}px;top:${(H-w*1.2)/2-34}px;width:${w}px;height:${w*1.2}px">${miolo(CENAS[i])}</div><div class="abs" style="left:20px;right:20px;bottom:${Math.max(22,H*.06)}px;display:flex;align-items:center;gap:12px"><button class="round an" aria-label="Foto anterior">${BACK}</button><button class="btn soft fe" style="height:48px;margin:0;flex:1">Voltar para o mural</button><button class="round px" aria-label="Próxima foto"><span style="transform:scaleX(-1)">${BACK}</span></button></div></div>`);
    const P=$('.perto',el),g=$('.gde',P),[a,b,c]=mid(f),k=c/w,[x,y]=[195,(H)/2-34];SFX.pop(4);buzz(10);
    to($('.dim',P),{opacity:0},{opacity:1},260,'ease-out');f.style.visibility='hidden';
    kf(g,[{transform:`translate(${a-x}px,${b-y}px) scale(${k}) rotate(var(--r0,0deg))`},{transform:'none'}],620,{easing:E.soft});rise([P.lastElementChild],0,60,160);
    const troca=d=>{j=(j+d+6)%6;SFX.whoosh();SFX.t(2100,.03,{k:'square',v:.04});kf(g,[{transform:'none',opacity:1},{transform:`translateX(${-d*330}px) rotate(${-d*14}deg)`,opacity:0}],190,{easing:E.in}).then(()=>{$$('.ft',el).forEach((q,n)=>q.style.visibility=n===j?'hidden':'');g.innerHTML=miolo(CENAS[j]);kf(g,[{transform:`translateX(${d*330}px) rotate(${d*14}deg)`,opacity:0},{transform:'none',opacity:1}],480,{easing:E.soft})})};
    let sx=null;g.addEventListener('pointerdown',e=>sx=at(e)[0]);g.addEventListener('pointerup',e=>{if(sx===null)return;const[q,z]=at(e),d=q-sx;sx=null;if(Math.abs(d)>40)troca(d<0?1:-1)});
    const fecha=()=>{P.style.pointerEvents='none';const h=$(`.ft[data-i="${j}"]`,el),[a,b,c]=mid(h);SFX.pop(1);to($('.dim',P),{opacity:1},{opacity:0},300);P.lastElementChild.style.visibility='hidden';to(g,{transform:'none'},{transform:`translate(${a-x}px,${b-y}px) scale(${c/w})`},360,E.soft).then(()=>{h.style.visibility='';P.remove()})};
    press($('.fe',P),fecha);$('.dim',P).addEventListener('click',fecha);press($('.an',P),()=>troca(-1));press($('.px',P),()=>troca(1));
  }
  ST.fifth||p.aberto?depois(false):antes();
};
/* ===== Cards: um desenho só para a tela e para a imagem salva (1080 x 1920). Margem de 64 = 20 px no celular ===== */
const T=(t,x,y,s,w=700,o={})=>({t,x,y,s,w,c:BR,a:'middle',ls:0,...o});
const bloco=(x,y,w,h,r,c,k=16)=>`<rect x="${x}" y="${y+k}" width="${w}" height="${h}" rx="${r}" fill="${DARK[c]}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const obj=(k,x,y,w,cl)=>`<g transform="translate(${x} ${y})"><g class="fbb ${cl}"><svg width="${w}" height="${w*1.18}" viewBox="0 0 161 190" style="overflow:visible">${DES[k]}</svg></g></g>`;
const dedos=(x,y,[p,s],cl)=>`<g transform="translate(${x} ${y})"><g class="fbb ${cl}">${[0,1,2,3].map(i=>`<rect x="${i*37-73}" y="${[-20,-28,-26,-16][i]}" width="34" height="${[62,72,70,58][i]}" rx="17" fill="${s}"/><rect x="${i*37-73}" y="${[-20,-28,-26,-16][i]}" width="34" height="${[54,64,62,50][i]}" rx="17" fill="${p}"/>`).join('')}</g></g>`;
function cards(){
  const ass=(c=BR)=>T('Bea e Gui, Natal de 2026',540,1822,42,700,{c}),q=4.2,sx=DIAS%7;
  const cora=`<g transform="translate(540 214)"><g class="fb k-heart"><g class="bate3 fb">${heart(0,9,1.9,DARK[RED])}${heart(0,0,1.9,RED)}<path d="M-58-22q4-26 28-30" fill="none" stroke="${LITE[RED]}" stroke-width="13" stroke-linecap="round"/></g></g></g>`;
  return [
   {nome:'nossos-numeros',bg:YE,luz:'#FFE7AC',lip:'#D98E00',art:rays(540,640,14,1900,'#FFBB38')+cora+`<g transform="translate(338 572) scale(${q})"><g class="k-gui">${gui({cam:TL,esc:DARK[TL],e:'shut'})}</g></g><g transform="translate(742 584) scale(${q})"><g class="k-bea">${bea({cam:PK,esc:DARK[PK],e:'shut'})}</g></g><g class="k-pan">${bloco(64,900,952,420,76,RED,18)}<path d="M112 962q6-24 32-26" fill="none" stroke="${LITE[RED]}" stroke-width="13" stroke-linecap="round"/></g>${dedos(212,900,PELE.g,'k-m1')}${dedos(868,900,PELE.b,'k-m2')}<g class="fb k-t1">${bloco(64,1396,464,292,64,CR)}</g><g class="fb k-t2">${bloco(552,1396,464,292,64,PK)}</g>`,
    tx:[T(fmt(DIAS),540,1158,280,900,{ls:-13,c:CR}),T('DIAS JUNTOS',540,1266,88,900,{ls:-2,c:CR}),T(sx?`+ de ${SEM}`:String(SEM),110,1508,92,900,{a:'start',ls:-2}),T(sx?'semanas de nós dois,':'semanas exatas,',110,1580,40,500,{a:'start'}),T(sx?'e contando':'de sexta a sexta',110,1632,40,500,{a:'start'}),T('26/06',598,1508,92,900,{a:'start',ls:-2}),T('2015, o namoro',598,1580,40,500,{a:'start'}),T('2026, o casamento',598,1632,40,500,{a:'start'}),ass()]},
   {nome:'nosso-2026',bg:PK,luz:'#FFDCE8',lip:'#D9648F',art:rays(540,900,12,1900,'#FFB4D0')+`<g transform="rotate(-2.500 540 930)"><g class="fb k-foto"><rect x="104" y="458" width="872" height="1000" rx="40" fill="${DARK[PK]}"/><rect x="104" y="440" width="872" height="1000" rx="40" fill="${CR}"/><clipPath id="c26"><rect width="784" height="736" rx="24"/></clipPath><g transform="translate(148 484)"><g clip-path="url(#c26)"><g transform="scale(4.907)">${HISTORIA[5]()}</g></g></g><rect x="420" y="398" width="240" height="84" rx="8" fill="${TL}" opacity=".9" transform="rotate(3 540 440)"/></g></g><g transform="translate(894 1446)"><g class="fb k-anel"><circle cy="12" r="100" fill="${DARK[VI]}"/><circle r="100" fill="${VI}"/><path d="M-76-26q10-34 40-46" fill="none" stroke="${LITE[VI]}" stroke-width="11" stroke-linecap="round"/><g transform="translate(0 6) scale(2.700)">${ALIANCA}</g></g></g>`,
    tx:[T('NOSSO 2026',540,318,142,900,{ls:-5}),T('26/06/2026, o nosso sim',478,1358,52,700,{r:-2.5}),T('A gente casou, comprou o apê',540,1640,56,700),T('e ainda sobrou ano para o Natal.',540,1714,56,700),ass()]},
   {nome:'presentes',bg:TL,luz:'#D2F5F1',lip:'#36A79C',art:rays(540,900,12,1900,'#7FE5DC')+`<path d="M0 1450Q540 1320 1080 1450V1920H0Z" fill="#43BFB4"/><path d="M0 1450Q540 1320 1080 1450V1476Q540 1346 0 1476Z" fill="#5BD0C5"/><g transform="translate(138 442)"><g class="fbb k-arv"><svg width="804" height="990" viewBox="0 0 390 480" style="overflow:visible">${treeSVG({hung:['book','pot','moon','clover'],top:true})}</svg></g></g><ellipse cx="540" cy="1628" rx="470" ry="26" fill="#2FA096"/>${obj('book',64,1346,246,'k-o0')}${obj('food',300,1346,246,'k-o1')}${obj('perf',536,1346,246,'k-o2')}${obj('shirt',772,1346,246,'k-o3')}`,
    tx:[T('OS QUATRO',540,226,134,900,{ls:-4}),T('DA ÁRVORE',540,386,134,900,{ls:-4}),T('E o quinto era meu: você.',540,1722,58,700),ass()]},
   {nome:'quem-ganhou-fui-eu',bg:RED,luz:'#FFD6C9',lip:'#B82A0C',art:rays(540,960,14,1900,'#F2401B')+`<g transform="translate(540 158)"><g class="fb k-est"><g transform="scale(2.500)">${ESTRELA('shut')}</g></g></g>`+CENAS.map((c,i)=>{const r=[-5,3,5,4,-4,-5][i];return `<g transform="translate(${[226,540,854][i%3]} ${(i<3?828:1252)+(i%3===1?-24:12)}) rotate(${r}) scale(.9)"><g class="fb k-p${i}"><rect x="-172" y="-194" width="344" height="412" rx="22" fill="#A92508"/><rect x="-172" y="-206" width="344" height="412" rx="22" fill="${CR}"/><g transform="translate(-151 -185)">${cena(c,302)}</g><rect x="-56" y="-228" width="112" height="42" rx="6" fill="${c.fita}" opacity=".92" transform="rotate(${-r*1.4})"/></g></g>`}).join(''),
    tx:[T('QUEM GANHOU',540,386,122,900,{ls:-4,c:CR}),T('FUI EU',540,548,170,900,{ls:-6,c:CR}),T('Nosso primeiro Natal casados.',540,1644,62,700,{c:CR}),ass(CR)]},
   ...(entregue()?[cartaoSorte()]:[])
  ];
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cardSVG=(c,i)=>`<svg viewBox="0 0 1080 1920" role="img" aria-label="${esc(c.tx.map(t=>t.t).join(' '))}" preserveAspectRatio="xMidYMid slice"><rect width="1080" height="1920" fill="${c.bg}"/>${c.art.replaceAll('c26','c26'+i)}${c.tx.map((t,j)=>`<g${t.r?` transform="rotate(${t.r} ${t.x} ${t.y})"`:''}><text class="fb x${j}" x="${t.x}" y="${t.y}" font-size="${t.s}" font-weight="${t.w}" fill="${t.c}" text-anchor="${t.a}" letter-spacing="${t.ls}" font-family="Rubik,sans-serif">${esc(t.t)}</text></g>`).join('')}</svg>`;
const img=s=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=s});
async function cardPNG(c){
  const k=document.createElement('canvas');k.width=1080;k.height=1920;const g=k.getContext('2d');await document.fonts.ready;
  g.drawImage(await img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="${c.bg}"/>${c.art}</svg>`)),0,0);
  for(const t of c.tx){g.save();g.translate(t.x,t.y);g.rotate((t.r||0)/57.296);g.font=`${t.w} ${t.s}px Rubik`;try{g.letterSpacing=t.ls+'px'}catch(e){}g.textAlign=t.a==='start'?'left':'center';g.fillStyle=t.c;g.fillText(t.t,0,0);g.restore()}
  return k;
}
/* ===== Retrospectiva ===== */
const MANDA=`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7 8.500L12 3.500l5 5M5 13v5.500q0 2 2 2h10q2 0 2-2V13" fill="none" stroke="${BR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BAIXA=`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500v11M7 10l5 5 5-5M5 20.500h14" fill="none" stroke="${BR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
SCREENS.retro=(cx,p)=>{
  const el=cx.el,C=cards();let cur=0;
  const av=H-74-134,cw=Math.min(326,av*9/16),ch=cw*16/9,top=74+(av-ch)/2;
  el.style.background=C[0].luz;el.classList.add('retro');
  el.innerHTML=`<div class="top"><button class="round" aria-label="Voltar para a árvore">${BACK}</button><h1 class="tj">RETROSPECTIVA</h1><span style="width:44px"></span></div><div class="track" style="top:${top}px;height:${ch+14}px;padding:0 ${(W-cw)/2}px"></div><div class="dots" style="top:${top+ch+26}px"></div><div class="abs bt" style="left:20px;right:20px;bottom:16px;display:flex;gap:10px"><button class="btn sh" style="flex:1.55">${MANDA}<span>Compartilhar</span></button><button class="btn cre sv" style="flex:1">${BAIXA}<span>Salvar</span></button></div>`;
  const tr=$('.track',el),dt=$('.dots',el),passo=cw+14;
  tr.innerHTML=C.map((c,i)=>`<div style="width:${cw}px;height:${ch}px;background:${i===2?'#43BFB4':c.bg};box-shadow:0 9px 0 ${c.lip}">${cardSVG(c,i)}</div>`).join('');dt.innerHTML=C.map((c,i)=>`<button aria-label="Cartão ${i+1} de ${C.length}"><i></i></button>`).join('');
  const D=[...tr.children];
  [...dt.children].forEach((b,i)=>b.addEventListener('click',()=>tr.scrollTo({left:i*passo,behavior:'smooth'})));
  /* cada cartão se monta sozinho na primeira vez que chega ao centro */
  const cena1=C.map(()=>({a:[],f:[]})),visto=new Set();
  const an=(i,s,fr,ms,d,ez=E.pop)=>{if(RM.matches)return;const n=$(s,D[i]);if(!n)return;const a=n.animate(fr,{duration:ms,delay:d,easing:ez,fill:'backwards'});a.pause();cena1[i].a.push(a)};
  const quando=(i,d,f)=>cena1[i].f.push([d,f]);
  const some=[{transform:'scale(0)'},{transform:'none'}],sobe=y=>[{transform:`translateY(${y}px)`,opacity:0},{transform:'none',opacity:1}];
  /* 1. números: os dois sobem por trás do painel e a conta corre até o total */
  an(0,'.k-pan',[{transform:'translateY(1100px)'},{transform:'none'}],620,0,E.soft);an(0,'.k-gui',[{transform:'translateY(190px)'},{transform:'none'}],760,420);an(0,'.k-bea',[{transform:'translateY(190px)'},{transform:'none'}],760,560);an(0,'.k-m1',[{transform:'scale(1,0)'},{transform:'none'}],320,700);an(0,'.k-m2',[{transform:'scale(1,0)'},{transform:'none'}],320,820);an(0,'.k-heart',some,620,1000);
  an(0,'.x0',some,520,380);an(0,'.x1',sobe(50),420,560,E.soft);an(0,'.k-t1',some,560,2150);an(0,'.k-t2',some,560,2300);[2,3,4].forEach(j=>an(0,'.x'+j,sobe(30),340,2330+j*45,E.soft));[5,6,7].forEach(j=>an(0,'.x'+j,sobe(30),340,2380+j*45,E.soft));
  quando(0,420,()=>SFX.pop(2));quando(0,560,()=>SFX.pop(4));quando(0,2150,()=>SFX.pop(5));quando(0,2300,()=>SFX.pop(7));
  if(!RM.matches){const n=$('.x0',D[0]);n.textContent='0';quando(0,480,()=>{let t=0,lt=0;const pr=cx.loop(dt=>{if(t>=1)return false;t=Math.min(1,t+dt/1.55);const v=Math.round(DIAS*(1-Math.pow(1-t,3)));n.textContent=fmt(v);if(t-lt>.055){lt=t;SFX.t(480+t*620,.035,{k:'square',v:.025})}
    if(t>=1){n.textContent=fmt(DIAS);SFX.good(6);buzz([12,30,24]);kf(n,[{transform:'none'},{transform:'scale(1.12)',offset:.3},{transform:'none'}],460);['.k-gui .cab','.k-bea .cab'].forEach((q,i)=>kf($(q,D[0]),[{transform:'none'},{transform:`translateY(-7px) rotate(${i?6:-6}deg)`,offset:.35},{transform:'none'}],620,{delay:i*90}));const[a,b]=mid(n);if(cur===0)FX.burst(a,b-20,34,{v:460})}})})}
  /* 2. o ano: a foto cai e gruda, as alianças carimbam */
  an(1,'.x0',some,560,60);an(1,'.k-foto',[{transform:'translateY(-1500px) rotate(16deg)'},{transform:'none'}],780,240,E.soft);an(1,'.x1',sobe(26),380,980,E.soft);an(1,'.k-anel',[{transform:'scale(3) rotate(-40deg)',opacity:0},{transform:'none',opacity:1}],460,1200,E.in);an(1,'.x2',sobe(50),460,1500,E.soft);an(1,'.x3',sobe(50),460,1620,E.soft);
  quando(1,60,()=>SFX.pop(4));quando(1,280,()=>SFX.whoosh());quando(1,1640,()=>{SFX.plop();buzz(24);const[a,b]=mid($('.k-anel',D[1]));FX.burst(a,b,26,{cs:[YE,CR,VI],v:360})});
  /* 3. a árvore cresce do jeito que ela montou e os presentes pulam na frente */
  an(2,'.x0',some,520,40);an(2,'.x1',some,520,140);an(2,'.k-arv',[{transform:'scale(.3,0)'},{transform:'none'}],820,260);[...D[2].querySelectorAll('.orn')].forEach((o,i)=>{if(RM.matches)return;const a=$('.bal',o).animate(some,{duration:480,delay:900+i*150,easing:E.pop,fill:'backwards'});a.pause();cena1[2].a.push(a);quando(2,900+i*150,()=>SFX.pop(i+2))});an(2,'.topo .est',some,640,1560);quando(2,1560,()=>SFX.good(6));
  [0,1,2,3].forEach(i=>{an(2,'.k-o'+i,[{transform:'translateY(620px)'},{transform:'translateY(-90px) scale(.96,1.06)',offset:.55},{transform:'scale(1.08,.9)',offset:.8},{transform:'none'}],640,1750+i*140,'ease-out');quando(2,2200+i*140,()=>SFX.plop())});an(2,'.x2',sobe(40),460,2700,E.soft);
  /* 4. as fotos chegam de fora, uma por uma, e termina em fogos */
  an(3,'.k-est',[{transform:'scale(0) rotate(-200deg)'},{transform:'none'}],760,60);an(3,'.x0',some,520,260);an(3,'.x1',some,560,400);CENAS.forEach((_,i)=>{an(3,'.k-p'+i,[{transform:`translate(${[-900,0,900][i%3]}px,${i<3?-1500:1500}px) rotate(${i%2?120:-120}deg)`},{transform:'none'}],620,760+i*170,E.soft);quando(3,800+i*170,()=>SFX.t(2100+i*90,.03,{k:'square',v:.035}))});an(3,'.x2',sobe(40),480,2050,E.soft);
  quando(3,60,()=>SFX.good(3));quando(3,2100,()=>{SFX.win();buzz([20,50,20,50,60]);FX.cannons()});[[80,.24,YE],[310,.18,TL],[195,.3,PK]].forEach(([a,q,c],i)=>quando(3,2350+i*360,()=>FX.fogo(a,H*q,c,CR)));
  /* 5. os números: o bilhete cai, as bolinhas pulam em ordem e a camisa chega */
  if(C[4]){an(4,'.x0',some,520,60);an(4,'.x1',some,560,180);an(4,'.k-bil',[{transform:'translateY(1500px) rotate(-14deg)'},{transform:'none'}],760,300,E.soft);an(4,'.x2',sobe(30),380,820,E.soft);NORD.forEach((_,j)=>{an(4,'.k-n'+j,some,520,960+j*130);an(4,'.x'+(3+j),some,520,1000+j*130);quando(4,980+j*130,()=>SFX.pop(j+2))});an(4,'.k-cam',[{transform:'translateY(700px)'},{transform:'none'}],720,1850,E.soft);[9,10].forEach(j=>an(4,'.x'+j,sobe(40),440,2150+j*20,E.soft));quando(4,2300,()=>{SFX.win();FX.cannons()})}
  const toca=i=>{if(visto.has(i))return;visto.add(i);cena1[i].a.forEach(a=>a.play());if(!RM.matches)cena1[i].f.forEach(([d,f])=>cx.later(()=>{if(cur===i||d<600)f()},d))};
  /* a imagem do cartão fica pronta antes do toque: o iPhone só abre o compartilhar se for na hora */
  const pronto=[],prep=i=>pronto[i]||(pronto[i]=cardPNG(C[i]).then(c=>new Promise(r=>c.toBlob(b=>r({c,f:new File([b],`${C[i].nome}.png`,{type:'image/png'})}),'image/png'))).catch(e=>{pronto[i]=null;throw e}));
  let calmo=0;
  const marca=()=>{const s=tr.scrollLeft/passo;cur=Math.max(0,Math.min(C.length-1,Math.round(s)));[...dt.children].forEach((d,i)=>d.classList.toggle('on',i===cur));D.forEach((d,i)=>{const f=Math.min(1,Math.abs(s-i));d.style.transform=`scale(${1-f*.07}) rotate(${(i-s)*1.5}deg)`});el.style.background=C[cur].luz;clearTimeout(calmo);calmo=cx.later(()=>{if(Math.abs(tr.scrollLeft/passo-cur)<.12){toca(cur);cx.later(()=>prep(cur).catch(()=>{}),2600)}},visto.size?90:520)};
  tr.addEventListener('scroll',()=>{const a=cur;marca();if(cur!==a){SFX.tap();buzz(6)}},{passive:true});marca();
  tr.addEventListener('click',e=>{const[x,y]=at(e);SFX.pop(3);buzz(8);FX.burst(x,y,14,{k:'c',v:260,cs:[RED,PK,CR],life:.8,size:13})});
  D.forEach((d,i)=>kf(d,[{transform:'translateY(300px) rotate(14deg)',opacity:0},{transform:i?'scale(.93) rotate(1.5deg)':'none',opacity:1}],700,{easing:E.soft,delay:120+i*110,fill:'backwards'}));rise([...$('.bt',el).children],90,40,420);rise([$('.top',el)],60,-20,80);
  const aviso=(b,t)=>{const s=$('span',b),a=b.dataset.t||(b.dataset.t=s.textContent);s.textContent=t;cx.later(()=>s.textContent=a,1800)};
  const mostra=c=>{el.insertAdjacentHTML('beforeend',`<div class="dim fo" style="z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:rgba(42,20,8,.9)"><img alt="Cartão pronto para salvar" style="height:${Math.min(H-190,620)}px;border-radius:22px;user-select:auto;-webkit-user-select:auto;-webkit-touch-callout:default"><p class="txt" style="color:${CR};font-weight:700;padding:0 28px;text-align:center;text-wrap:balance">Segura na imagem para salvar ou compartilhar.</p><button class="btn soft" style="width:200px">Fechar</button></div>`);const f=$('.fo',el);$('img',f).src=c.toDataURL('image/png');to(f,{opacity:0},{opacity:1},220,'ease-out');kf($('img',f),[{transform:'scale(.7) rotate(-6deg)'},{transform:'none'}],520,{easing:E.pop});press($('.btn',f),()=>to(f,{opacity:1},{opacity:0},180).then(()=>f.remove()))};
  let dl=null;try{window.claude&&claude.use&&claude.use('downloads').then(d=>dl=d,()=>{})}catch(e){}
  const fora=()=>window.top===window.self;
  press($('.sv',el),async()=>{const b=$('.sv',el);let r;try{r=await prep(cur)}catch(e){aviso(b,'Tenta de novo');return}const{c,f}=r;FX.burst(195,top+ch/2,24);SFX.good(5);
    if(dl){try{await dl.save({filename:f.name,data:f});aviso(b,'Salvo!');return}catch(e){}}
    if(fora()){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);aviso(b,'Salvo!')}else mostra(c)});
  press($('.sh',el),async()=>{let r;try{r=await prep(cur)}catch(e){aviso($('.sh',el),'Tenta de novo');return}const{c,f}=r;try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}mostra(c)});
  press($('.round',el),sai);
  if(p.i){const k=Math.min(p.i,C.length-1);tr.style.scrollSnapType='none';tr.scrollLeft=k*passo;marca();cx.later(()=>tr.style.scrollSnapType='',900)}
};
/* ===== Atalhos de revisão ===== */
function revisao(){
  const n=$('#rev');if(!CFG.revisao){n.remove();$('#revb').remove();return}
  const all=GIFTS.map(g=>g.orn),set=(h,o={})=>{ST={...ZERO,open:true,mudo:ST.mudo,hung:h,won:[],...o};save()};
  const L=[['Entrega: árvore',()=>{_ent=false;set(all,{fifth:true,done:true});go('arvore')}],['Entrega: rastreio',()=>{_ent=false;go('entrega')}],['Entrega: mochila',()=>go('mochila')],['Entrega: entregue',()=>go('entregue')],['Entrega: números',()=>go('numeros')],['Coração',()=>{ST={...ZERO,mudo:ST.mudo};save();go('coracao')}],['Coração: senha',()=>{ST={...ZERO,mudo:ST.mudo};save();go('coracao',{teclado:1})}],['Coração: abrindo',()=>{ST={...ZERO,mudo:ST.mudo};save();go('coracao',{abre:1})}],['Árvore, começo',()=>{set([]);go('arvore')}],['Desafio: preto no branco',()=>go('quadrinhos')],['Desafio: pronto em minutos',()=>go('panela')],['Desafio: só quando escurece',()=>go('pocao')],['Desafio: um em um milhão',()=>go('trevo')],['Etiqueta do pacote',()=>{set([]);go('etiqueta',{id:'livro'})}],['Revelação',()=>{set(['pot']);go('revelacao',{id:'luna'})}],['Árvore: pendurar o 1º',()=>{set([]);go('arvore',{pendura:'luna'})}],['Árvore: metade',()=>{set(['moon','book']);go('arvore')}],['Árvore: pendurar o 4º',()=>{set(all.slice(0,3));go('arvore',{pendura:'camisa'})}],['Último presente',()=>{set(all);go('quinto')}],['Mural de fotos',()=>{set(all,{fifth:true});go('quinto')}],['Árvore: a estrela',()=>{set(all,{fifth:true});go('arvore')}],['Árvore completa',()=>{set(all,{fifth:true,done:true});go('arvore')}],['Retrospectiva',()=>{set(all,{fifth:true,done:true});go('retro')}],['Recomeçar do zero',()=>{ST={...ZERO,mudo:ST.mudo};save();go('coracao')}]];
  n.innerHTML='<h2>Atalhos de revisão</h2>'+L.map((l,i)=>`<button type="button" data-i="${i}">${l[0]}</button>`).join('');
  $$('button',n).forEach(b=>b.addEventListener('click',()=>{n.classList.remove('on');L[b.dataset.i][1]()}));$('#revb').addEventListener('click',()=>n.classList.toggle('on'));
  const pos=()=>{if(innerWidth>=900){const x=(innerWidth-W*K)/2;Object.assign(n.style,{left:Math.max(8,x-250)+'px',top:'50%',width:'220px',transform:'translateY(-50%)'})}else n.removeAttribute('style')};pos();addEventListener('resize',pos);
}
/* ===== Início: volta de onde parou ===== */
fit();let lw=innerWidth,lh=innerHeight,rt;
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const dw=Math.abs(innerWidth-lw),dh=Math.abs(innerHeight-lh);fit();if((dw>40||dh>120)&&CUR&&!/^(quadrinhos|panela|pocao|trevo|quinto)$/.test(CUR.name)&&ST.at){const a=ST.at;const o=CUR;CUR=null;o.alive=false;o.end.forEach(f=>f());o.el.remove();busy=false;go(a.s,a.p||{})}lw=innerWidth;lh=innerHeight},180)});
document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='IMG')e.preventDefault()});
try{indexedDB.deleteDatabase(CFG.chave)}catch(e){} // versões antigas guardavam fotos aqui
(async()=>{await Promise.race([document.fonts.load('900 20px Rubik').catch(()=>{}),new Promise(r=>setTimeout(r,1500))]);revisao();
  /* link da entrega: começa na árvore pronta, com o caminhão chegando, mesmo que o progresso tenha se perdido */
  const em=ST.at&&ST.at.s;
  if(new URLSearchParams(location.search).has('entrega')){
    if(!ST.done||!ST.open)ST={...ST,open:true,ja:true,won:GIFTS.map(g=>g.id),hung:GIFTS.map(g=>g.orn),fifth:true,caiu:true,done:true};
    go(!entregue()?(em==='mochila'?em:'arvore'):/^(entregue|numeros)$/.test(em)?em:'arvore');return}
  if(ST.done&&!entregue()&&em!=='mochila'&&ST.open){go('arvore');return}
  if(!ST.open)go('coracao');else if(ST.at&&SCREENS[ST.at.s]&&ST.at.s!=='coracao'){const v=ST.at.p||{};go(ST.at.s,v)}else go('arvore')})();
