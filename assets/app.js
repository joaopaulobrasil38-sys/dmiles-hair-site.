
const IMG={"p1": "img/p1.webp", "p2": "img/p2.webp", "p3": "img/p3.webp", "p4": "img/p4.webp", "p5": "img/p5.webp", "p6": "img/p6.webp", "p7": "img/p7.webp", "p8": "img/p8.webp", "p9": "img/p9.webp"};
const WA='https://wa.me/5511979552508?text='+encodeURIComponent('Olá! Conheci o Studio Dmiles Hair pelo site e gostaria de saber mais sobre os serviços e agendar um horário.');
const waFor=n=>'https://wa.me/5511979552508?text='+encodeURIComponent('Olá! Conheci o Studio Dmiles Hair pelo site e gostaria de saber mais sobre '+n+'.');
const S=[['p1','Progressiva','Alisamento de alta performance','Fios lisos, alinhados e sem frizz por muito mais tempo, com brilho intenso e redução de volume.'],
['p2','Botox capilar','Tratamento profundo','Repõe massa e nutrientes, restaura a fibra capilar e devolve brilho, maciez e vitalidade aos fios.'],
['p3','Luzes','Efeito iluminado natural','Clareamento de mechas de forma personalizada e estratégica, com leveza, movimento e dimensão.'],
['p4','Morena iluminada','Sun kissed','Reflexos suaves e naturais nos fios escuros, trazendo luz ao rosto com elegância e discrição.'],
['p5','Make','Realce sua beleza','Maquiagem profissional para noivas, madrinhas, crianças, 15 anos e make social.'],
['p6','Penteados','Elegância em cada detalhe','Penteados personalizados do clássico ao moderno, para cada ocasião especial.'],
['p7','Design de sobrancelha','Harmonia e simetria','Técnica personalizada que valoriza o formato do rosto e realça o olhar.'],
['p8','Depilação de buço na cera','Pele lisa e macia','Remoção dos pelos do buço com cera de alta qualidade, com resultado seguro e confortável.']];
document.querySelectorAll('img[data-i]').forEach(i=>i.src=IMG[i.dataset.i]);
document.getElementById('sv').innerHTML=S.map(s=>`<article class="card rv"><div class="im"><img src="${IMG[s[0]]}" alt="${s[1]}" loading="lazy"></div><div class="b"><span class="tag">${s[2].toUpperCase()}</span><h3>${s[1]}</h3><p>${s[3]}</p><div class="row"><a class="btn ghost" target="_blank" rel="noopener" href="${waFor(s[1])}">Consultar</a><a class="btn gold" target="_blank" rel="noopener" href="${WA}">Agendar</a></div></div></article>`).join('');
const G=[['p4','a','Morena iluminada'],['p9','b','Progressiva e selagem'],['p6','c','Penteados'],['p2','d','Botox capilar'],['p5','e','Make'],['p8','f','Depilação de buço na cera']];
document.getElementById('gl').innerHTML=G.map(g=>`<button class="${g[1]}" aria-label="${g[2]}"><img src="${IMG[g[0]]}" alt="${g[2]}" loading="lazy"></button>`).join('');
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=WA;a.target='_blank';a.rel='noopener noreferrer'});
const lb=document.getElementById('lb'),li=lb.querySelector('img');
document.getElementById('gl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=b.querySelector('img');li.src=i.src;li.alt=i.alt;lb.classList.add('on')});
lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('on'));
const m=document.getElementById('menu'),bg=document.getElementById('bg');
bg.onclick=()=>{const o=m.classList.toggle('open');bg.setAttribute('aria-expanded',o)};m.onclick=e=>e.target.closest('a')&&m.classList.remove('open');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const h=document.querySelector('.hero'),fr=document.getElementById('fr'),os=[...h.querySelectorAll('.orb')];
h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(matchMedia('(min-width:861px)').matches)fr.style.transform=`rotateY(${x*18}deg) rotateX(${-y*12}deg)`;os.forEach(o=>o.style.transform=`translate(${x*o.dataset.d*1000}px,${y*o.dataset.d*1000}px)`)});
h.addEventListener('pointerleave',()=>{fr.style.transform='';os.forEach(o=>o.style.transform='')});
let tk=0;addEventListener('scroll',()=>{if(tk||scrollY>1000)return;tk=1;requestAnimationFrame(()=>{h.style.setProperty('--sy',scrollY*.15+'px');tk=0})},{passive:true})}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&matchMedia('(hover:hover)').matches){const T='#sv .card,.gal button';
document.addEventListener('pointermove',e=>{const c=e.target.closest(T);if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transition='transform .2s';c.style.transform=`perspective(800px) rotateX(${-y*12}deg) rotateY(${x*14}deg) translateZ(14px)`});
document.addEventListener('pointerout',e=>{const c=e.target.closest(T);if(c&&!c.contains(e.relatedTarget))c.style.transform=''})}
const pl=document.getElementById('pre'),pgb=document.getElementById('pg');
setTimeout(()=>pl.classList.add('off'),900);
addEventListener('scroll',()=>{pgb.style.transform=`scaleX(${scrollY/Math.max(1,document.body.scrollHeight-innerHeight)})`},{passive:true});
document.querySelector('.mq div').innerHTML=(t=>t+t)(S.map(s=>`<span>${s[1]}</span>`).join(''));
const L=[...document.querySelectorAll('.frame img')];[1,2,0,3,4].forEach((s,n)=>L[n].dataset.s=s);let lock=0;
const bring=e=>{const im=e.currentTarget,s=im.dataset.s;if(s==='0'||Date.now()<lock)return;lock=Date.now()+700;const f=L.find(x=>x.dataset.s==='0');f.dataset.s=s;im.dataset.s='0'};
const FR=document.getElementById('fr');
L.forEach(im=>{im.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){bring(e);FR.classList.remove('ex')}});
im.addEventListener('click',e=>{if(im.dataset.s==='0'){FR.classList.toggle('ex')}else{lock=0;bring(e);FR.classList.add('ex')}})});
document.addEventListener('click',e=>{if(!e.target.closest('.frame'))FR.classList.remove('ex')});
const RN=[['p1','Progressiva'],['p2','Botox capilar'],['p3','Luzes'],['p4','Morena iluminada'],['p5','Make'],['p6','Penteados'],['p7','Design de sobrancelha'],['p8','Depilação de buço na cera'],['p9','Progressiva e selagem']];
const ring=document.getElementById('ring'),NR=RN.length,ST=360/NR;let cur=0,rot=0;
ring.innerHTML=RN.map((r,i)=>`<button aria-label="${r[1]}" style="transform:rotateY(${i*ST}deg) translateZ(calc(var(--w)*1.75))"><img src="${IMG[r[0]]}" alt="${r[1]}" loading="lazy" draggable="false"></button>`).join('');
const rb=[...ring.children];
function go(i){let d=((i-cur)%NR+NR)%NR;if(d>NR/2)d-=NR;cur=(cur+d+NR)%NR;rot-=d*ST;ring.style.transform=`rotateY(${rot}deg)`;rb.forEach((b,k)=>b.classList.toggle('on',k===cur));document.getElementById('rcap').textContent=RN[cur][1];document.getElementById('rwa').href=waFor(RN[cur][1]);document.getElementById('rwa').target='_blank';document.getElementById('rwa').rel='noopener noreferrer'}
rb.forEach((b,k)=>b.addEventListener('click',()=>{if(k===cur){const im=b.querySelector('img');li.src=im.src;li.alt=im.alt;lb.classList.add('on')}else go(k)}));
document.getElementById('rp').onclick=()=>go(cur-1);document.getElementById('rn').onclick=()=>go(cur+1);
const rw=document.getElementById('rw');let sx=null;rw.addEventListener('pointerdown',e=>sx=e.clientX);rw.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>45)go(cur+(e.clientX<sx?1:-1));sx=null});
rw.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});go(0);
document.querySelectorAll('h2').forEach(h=>{let n=0;const w=t=>{[...t.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p.trim()){f.append(p)}else{const s=document.createElement('span');s.className='wd';s.style.setProperty('--i',n++);s.textContent=p;f.append(s)}});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')w(c)})};w(h)});
const pv=document.getElementById('privacidade'),op=()=>{if(location.hash==='#privacidade'){pv.open=true;pv.scrollIntoView()}};addEventListener('hashchange',op);op();
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const c=document.createElement('i');c.className='cur';document.body.append(c);let tx=0,ty=0,x=0,y=0;let run=0;function f(){x+=(tx-x)*.18;y+=(ty-y)*.18;c.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;if(Math.abs(tx-x)+Math.abs(ty-y)>.5)requestAnimationFrame(f);else run=0}addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;c.style.opacity=1;c.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button')));if(!run){run=1;requestAnimationFrame(f)}})}
document.querySelectorAll('img').forEach(i=>i.decoding='async');const hp=document.querySelector('.frame .l3');if(hp)hp.fetchPriority='high';
