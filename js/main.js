const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ICON={eye:'<circle cx="24" cy="24" r="8"/><path d="M3 24s8-14 21-14 21 14 21 14-8 14-21 14S3 24 3 24z"/>',mic:'<rect x="18" y="4" width="12" height="24" rx="6"/><path d="M10 22a14 14 0 0 0 28 0M24 36v8M16 44h16"/>',heart:'<path d="M24 42S6 31 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/>'};
const page=document.body.dataset.page, WA='https://wa.me/554388433334?text='+encodeURIComponent('Olá, vi o site da FOZ FILMS e gostaria de saber mais sobre o filme do nosso casamento.');
const nav=$('#top'),links=$('.links'),burger=$('.burger'),hero=$('.hero');
const solid=()=>nav.classList.toggle('solid',!hero||scrollY>60||links.classList.contains('open'));addEventListener('scroll',solid,{passive:true});solid();
burger.onclick=()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);solid()};
$$('a',links).forEach(a=>a.onclick=()=>{links.classList.remove('open');solid()});
$$('[data-icon]').forEach(e=>e.innerHTML=`<svg viewBox="0 0 48 48">${ICON[e.dataset.icon]}</svg>`);
$$('[data-wa]').forEach(a=>{a.href=WA;a.target='_blank';a.rel='noopener'});
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
/* Modal: abre a partir do card; o resto da página fica inerte (foco preso); foco volta ao card */
const modal=$('#modal'),pl=$('#pl'),box=$('.box',modal);let last;
const lock=on=>{[...document.body.children].forEach(e=>{if(e!==modal&&e.tagName!=='SCRIPT')e.inert=on});document.body.style.overflow=on?'hidden':''};
function play(v,from){last=from;const r=from.getBoundingClientRect();box.style.setProperty('--ox',r.left+r.width/2-box.offsetLeft+'px');box.style.setProperty('--oy',r.top+r.height/2-box.offsetTop+'px');
const s=v.type==='vm'?`https://player.vimeo.com/video/${v.id}?autoplay=1`:`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`;
pl.innerHTML=`<iframe src="${s}" allow="autoplay;fullscreen;picture-in-picture" allowfullscreen title="${v.t}"></iframe>`;modal.classList.add('open');lock(true);$('.x',modal).focus()}
function stop(){if(!modal.classList.contains('open'))return;modal.classList.remove('open');lock(false);setTimeout(()=>pl.innerHTML='',220);last&&last.focus()}
modal.onclick=e=>{if(!e.target.closest('iframe')&&!e.target.closest('.box')||e.target.closest('.x'))stop()};addEventListener('keydown',e=>e.key==='Escape'&&stop());
const card=(v,i)=>`<button class="card" data-i="${i}" aria-label="Assistir ${v.t}"><div class="thumb"><img src="${v.img}" alt="${v.t}" width="700" height="875" loading="lazy"><span class="play"></span><span class="dur">${v.d}</span></div><h3>${v.t}</h3><small>${v.s}</small></button>`;
function fill(el,list){el.innerHTML=list.map(v=>card(v,VIDEOS.indexOf(v))).join('');$$('.card',el).forEach(c=>c.onclick=()=>play(VIDEOS[c.dataset.i],c))}
/* Home: filme principal + lista editorial */
const lf=$('#lead');if(lf){const F=VIDEOS.filter(v=>v.cat==='filme'),L=F[0];lf.setAttribute('aria-label','Assistir '+L.t);
lf.innerHTML=`<img src="${L.img.replace('w=700','w=1400')}" alt="" width="1400" height="788"><span class="play"></span><span class="cap"><h3>${L.t}</h3><small>${L.s} · <span class="num">${L.d}</span></small></span>`;lf.onclick=()=>play(L,lf);
$('#rows').innerHTML=F.slice(1,5).map((v,i)=>`<button class="row" data-i="${i+1}"><span class="n">0${i+2}</span><h3>${v.t}</h3><span class="v">${v.s}</span><span class="d">${v.d}</span></button>`).join('');
$$('.row').forEach(r=>r.onclick=()=>play(F[r.dataset.i],r));
const q=$('#bq');if(q){q.textContent=DEPOS[0][0];$('#who').textContent=DEPOS[0][1]}}
/* Manifesto: as palavras acendem com a rolagem (único momento de assinatura) */
const lit=$('[data-lit]');if(lit&&!matchMedia('(prefers-reduced-motion:reduce)').matches){lit.innerHTML=lit.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');const ws=$$('.w',lit);let t=0;
const u=()=>{t=0;const r=lit.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.25)));ws.forEach((w,i)=>w.style.opacity=.18+.82*Math.min(1,Math.max(0,p*ws.length*1.15-i)))};
addEventListener('scroll',()=>t||(t=requestAnimationFrame(u)),{passive:true});u()}
const pf=$('#pf');if(pf){const draw=c=>fill(pf,VIDEOS.filter(v=>c==='all'||v.cat===c));draw('all');$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(b.dataset.f)})}
const tg=$('#tg');if(tg){const n=+(tg.dataset.n||DEPOS.length);tg.innerHTML=DEPOS.slice(0,n).map(([q,c])=>`<figure class="t fx"><blockquote>“${q}”</blockquote><cite>${c}</cite></figure>`).join('')}
const f=$('#form');if(f)f.onsubmit=e=>{e.preventDefault();const b=$('button',f);b.disabled=true;b.textContent='Enviando…';setTimeout(()=>{b.textContent='Mensagem enviada';$('#ok').classList.add('show');f.reset()},900)};
const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),io.unobserve(x.target))),{threshold:.12});$$('.fx').forEach(e=>io.observe(e));
/* Inclinação 3D com brilho (só mouse; decorativa, com inércia) */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
$$('.lead-film').forEach(e=>{e.classList.add('tilt');e.dataset.tilt=3});
new MutationObserver(()=>$$('.thumb:not(.tilt)').forEach(e=>{e.classList.add('tilt');e.dataset.tilt=6})).observe(document.body,{childList:true,subtree:true});
const S=new Map();let raf=0;
const tick=()=>{raf=0;for(const[e,s]of S){s.x+=(s.tx-s.x)*.12;s.y+=(s.ty-s.y)*.12;const rest=Math.abs(s.tx-s.x)<.01&&Math.abs(s.ty-s.y)<.01;
if(rest&&!s.tx&&!s.ty){e.style.transform='';e.classList.remove('on');S.delete(e)}else e.style.transform=`perspective(900px) rotateX(${s.y}deg) rotateY(${s.x}deg)`}
if(S.size)raf=requestAnimationFrame(tick)};
addEventListener('pointermove',ev=>{const e=ev.target.closest?.('.tilt');S.forEach((s,k)=>{if(k!==e){s.tx=0;s.ty=0}});if(!e)return;
const r=e.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width,py=(ev.clientY-r.top)/r.height,m=+e.dataset.tilt;
const s=S.get(e)||{x:0,y:0,tx:0,ty:0};s.tx=(px-.5)*2*m;s.ty=-(py-.5)*2*m;S.set(e,s);e.classList.add('on');e.style.setProperty('--mx',px*100+'%');e.style.setProperty('--my',py*100+'%');raf||(raf=requestAnimationFrame(tick))},{passive:true});
document.addEventListener('pointerleave',()=>S.forEach(s=>{s.tx=0;s.ty=0}));}
