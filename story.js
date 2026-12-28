{
const $=id=>document.getElementById(id),pages=[...document.querySelectorAll('section[id^=p]')],first=2,last=40;
const list=$('list'),links=[...list.querySelectorAll('a')],lang=$('lang').getAttribute('href');
let now=0;
const want=()=>Math.min(last,Math.max(first,parseInt(location.hash.slice(1),10)||first));
const show=()=>{
  const n=want(),start=!now;if(n===now)return;
  document.querySelectorAll('video').forEach(v=>v.pause());
  now=n;pages.forEach((p,i)=>p.classList.toggle('on',i+first===n));
  links.forEach((a,i)=>i+first===n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('now').textContent=n+' / '+last;$('bar').style.width=n/last*100+'%';
  $('next').style.visibility=n===last?'hidden':'';
  $('lang').href=lang+'#'+n;
  scrollTo(0,0);
  if(!start)pages[n-first].querySelector('h2').focus({preventScroll:true});
  const next=pages[n-first+1]?.querySelector('img');if(next)next.loading='eager';
};
const go=d=>{const n=now+d;if(n<first)location.href='../';else if(n<=last)location.hash=n};
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
$('toc').onclick=()=>{list.showModal();list.querySelector('[aria-current]')?.scrollIntoView({block:'center'})};
$('close').onclick=()=>list.close();
list.onclick=e=>{if(e.target===list||e.target.closest('a'))list.close()};
addEventListener('hashchange',show);
addEventListener('keydown',e=>{
  if(list.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('video'))return;
  if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(1)}
  if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(-1)}
});
let t=null;
const main=document.querySelector('main');
main.addEventListener('touchstart',e=>{t=e.touches.length===1&&!e.target.closest('video')&&(window.visualViewport?.scale||1)<1.05?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
main.addEventListener('touchend',e=>{if(!t)return;const x=e.changedTouches[0].clientX-t[0],y=e.changedTouches[0].clientY-t[1];t=null;if(Math.abs(x)>60&&Math.abs(x)>2*Math.abs(y))go(x<0?1:-1)},{passive:true});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)d.scrollIntoView({block:'nearest'})}));
show();
}
