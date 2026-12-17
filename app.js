const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EX=[SITE.ext,...['jpg','jpeg','png','webp'].filter(x=>x!==SITE.ext)];
/* لو الصورة مش موجودة بامتداد معين بيجرّب الباقي، ولو مفيش بيسيب مكان شيك */
window.fb=m=>{const k=(+m.dataset.k||0)+1;if(k<EX.length){m.dataset.k=k;m.src=m.dataset.b+'.'+EX[k]}else m.remove()};
const IM=(c,i,e)=>`<img ${e?'':'loading="lazy" '}decoding="async" alt="${c.t} ${i}" data-b="images/${c.id}/${i}" src="images/${c.id}/${i}.${EX[0]}" onerror="fb(this)" onload="this.classList.add('ok')">`;
const wa=t=>`https://wa.me/${SITE.phone}?text=${encodeURIComponent(t)}`;
const hello=wa('أهلاً ياقوت 👋 عايز أستفسر عن شغلكم');
const label=n=>n===1?'تصميم واحد':n===2?'تصميمين':n<=10?n+' تصميمات':n+' تصميم';

/* content */
$('#tag').textContent=SITE.tagline;$('#abt').textContent=SITE.about;$('#cr').textContent=SITE.credit;$('#yr').textContent=new Date().getFullYear();
['#hwa','#hwa2','#fab'].forEach(s=>$(s).href=hello);
$('#mq').innerHTML=(CATS.map(c=>`<span>${c.t}</span>`).join('')).repeat(2);
$('#grid').innerHTML=CATS.map((c,i)=>`<a class="tile rv${i%6===0?' wide':''}" href="#/${c.id}"><div class="ti"><div class="ph">${IM(c,1)}</div><div class="ov"><em>${c.e}</em><h3>${c.t}</h3></div></div></a>`).join('');
const L=SITE.links;
$('#cc').innerHTML=[[hello,'💬','#25d366','واتساب مباشر'],[`tel:${SITE.phoneShow}`,'📞','#b3123a',SITE.phoneShow],[L.group,'👥','#128c7e','جروب واتساب'],[L.fb,'f','#1877f2','جروب فيسبوك'],[L.tt,'♪','#111','تيك توك']]
 .map(x=>`<a href="${x[0]}" target="_blank" rel="noopener"><b style="background:${x[2]}">${x[1]}</b>${x[3]}</a>`).join('');

/* scroll reveal: fade + slide-up متتابع (opacity + transform بس) */
function reveal(els,o={}){
 if(RM){els.forEach(e=>e.classList.add('on'));return null}
 const base=o.base||0,gap=o.gap||90,io=new IntersectionObserver(es=>{
  es.filter(e=>e.isIntersecting).sort((a,b)=>Math.round(a.boundingClientRect.top/10)-Math.round(b.boundingClientRect.top/10)||b.boundingClientRect.left-a.boundingClientRect.left)
  .forEach((e,i)=>{const t=e.target,d=base+Math.min(i*gap,540);t.style.transitionDelay=d+'ms';t.classList.add('on');io.unobserve(t);setTimeout(()=>t.style.transitionDelay='',d+700)})
 },{root:o.root||null,threshold:.12,rootMargin:'0px 0px -6% 0px'});
 els.forEach(e=>io.observe(e));return io}
document.querySelectorAll('.feat>div,.cc>a').forEach(e=>e.classList.add('rv'));
reveal([...document.querySelectorAll('main .rv')]);
/* sparkles + header + hero parallax */
if(!RM)for(let i=0;i<18;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s;--s:${.5+Math.random()}`;$('#sp').appendChild(s)}
const hero=$('.hero');let tk=0;
addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{tk=0;const y=scrollY;$('#hd').classList.toggle('sc',y>40);if(!RM&&y<hero.offsetHeight*1.2)hero.style.setProperty('--sy',y)})},{passive:true});
/* tilt (ديسكتوب بالماوس بس) */
if(!RM)document.querySelectorAll('.tile').forEach(t=>{t.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=t.getBoundingClientRect();t.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');t.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*10+'deg')});t.addEventListener('pointerleave',()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')})});

/* category overlay */
let cur=0,ln=1,GIO=null;
function openCV(k){const c=CATS[k];cur=k;
 $('#cve').textContent=c.e;$('#cvn').textContent=c.t;$('#cvd').textContent=c.d;$('#cvc').textContent=label(c.n);$('#cvw').href=wa(`أهلاً ياقوت 👋\nعايز أستفسر عن: ${c.t}`);
 const g=$('#gal');g.className='g '+(c.n===1?'single':c.l);
 g.innerHTML=Array.from({length:c.n},(_,i)=>`<figure class="rv" data-n="${i+1}"><div class="ph">${IM(c,i+1)}</div></figure>`).join('');
 GIO&&GIO.disconnect();const ie=[...document.querySelectorAll('.intro>*')];ie.forEach(e=>{e.classList.add('rv');e.classList.remove('on');void e.offsetWidth});
 GIO=reveal([...ie,...g.children],{root:$('#cv'),base:260,gap:80});
 $('#cv').classList.add('on');document.body.classList.add('lock')}
function closeCV(){$('#cv').classList.remove('on');$('#lb').classList.remove('on');document.body.classList.remove('lock')}
/* lightbox */
function paint(){const c=CATS[cur];$('#ls').innerHTML=`<div class="ph">${IM(c,ln,1)}</div>`;$('#lc').textContent=`${ln} / ${c.n}`;
 $('#lw').href=wa(`أهلاً ياقوت 👋\nعاجبني التصميم رقم ${ln} في قسم: ${c.t}\nعايز أطلب زيه`)}
function step(d){const n=CATS[cur].n;ln=(ln-1+d+n)%n+1;history.replaceState({in:1},'',`#/${CATS[cur].id}/${ln}`);paint()}
function openLB(n){ln=n;paint();$('#lb').classList.add('on')}
/* routing (بتخلّي زرار الرجوع في الموبايل يشتغل صح) */
function route(){const m=location.hash.match(/^#\/([\w-]+)(?:\/(\d+))?/);
 if(!m){closeCV();return}
 const k=CATS.findIndex(c=>c.id===m[1]);if(k<0)return closeCV();
 if(!$('#cv').classList.contains('on')||cur!==k)openCV(k);
 m[2]&&+m[2]<=CATS[k].n?openLB(+m[2]):$('#lb').classList.remove('on')}
const go=h=>{history.pushState({in:1},'',h);route()};
const back=()=>history.state&&history.state.in?history.back():(history.replaceState(null,'',location.pathname+location.search),route());
addEventListener('popstate',route);addEventListener('hashchange',route);
document.addEventListener('click',e=>{const a=e.target.closest('a.tile');if(a){e.preventDefault();go(a.getAttribute('href'));return}
 const f=e.target.closest('#gal figure');if(f)go(`#/${CATS[cur].id}/${f.dataset.n}`)});
$('#back').onclick=back;$('#lx').onclick=back;
$('#nx').onclick=()=>{history.replaceState({in:1},'',`#/${CATS[(cur+1)%CATS.length].id}`);route();$('#cv').scrollTop=0};
$('#pv').onclick=()=>{history.replaceState({in:1},'',`#/${CATS[(cur-1+CATS.length)%CATS.length].id}`);route();$('#cv').scrollTop=0};
$('#ln').onclick=()=>step(1);$('#lp').onclick=()=>step(-1);
addEventListener('keydown',e=>{if(!$('#lb').classList.contains('on'))return;if(e.key==='Escape')back();if(e.key==='ArrowLeft')step(1);if(e.key==='ArrowRight')step(-1)});
let sx=0;$('#lb').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
$('#lb').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)step(d<0?1:-1)});
route();
