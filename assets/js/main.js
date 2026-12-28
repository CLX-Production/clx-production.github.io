const nav=document.querySelector('.nav');
const onScroll=()=>nav.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.querySelector('.burger').addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// count-up
const fmt=(n,s)=>(n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+'M':n>=1e3?Math.round(n/1e3)+'K':n)+s;
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,t=+el.dataset.count,s=el.dataset.suffix||'';let t0;const step=ts=>{t0??=ts;const p=Math.min((ts-t0)/1400,1),v=t*(1-Math.pow(1-p,3));el.textContent=fmt(Math.round(v),s);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);cio.unobserve(el)}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
// lightbox
const items=[...document.querySelectorAll('.gal button')],lb=document.querySelector('.lb'),lbi=lb.querySelector('img');let idx=0;
const show=i=>{idx=(i+items.length)%items.length;const im=items[idx].querySelector('img');lbi.src=im.src;lbi.alt=im.alt;lb.classList.add('open')};
items.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
lb.querySelector('.x').onclick=()=>lb.classList.remove('open');
lb.querySelector('.pv').onclick=e=>{e.stopPropagation();show(idx-1)};
lb.querySelector('.nx').onclick=e=>{e.stopPropagation();show(idx+1)};
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
document.getElementById('yr').textContent=new Date().getFullYear();
