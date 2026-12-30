(function(){
var b=document.getElementById('theme'),r=document.documentElement;
b.addEventListener('click',function(){
var dark=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
r.setAttribute('data-theme',dark?'light':'dark');
});
var home=document.title;
function route(){
var h=location.hash.slice(1),site=document.getElementById('site'),found=false;
[].forEach.call(document.querySelectorAll('.detail'),function(a){var on=a.id===h;a.hidden=!on;if(on)found=true;});
site.hidden=found;
document.getElementById('details').hidden=!found;
document.title=found?document.querySelector('#'+h+' h1').textContent+' – Rishu Raj':home;
if(found){window.scrollTo(0,0);var head=document.querySelector('#'+h+' h1');head.tabIndex=-1;head.focus({preventScroll:true});}else if(h){var t=document.getElementById(h);if(t)t.scrollIntoView();}
}
window.addEventListener('hashchange',route);route();
})();

(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var all=function(s){return [].slice.call(document.querySelectorAll(s));};

/* scroll progress */
var bar=document.querySelector('.progress');
function progress(){
var max=document.documentElement.scrollHeight-innerHeight;
bar.style.transform='scaleX('+(max>0?Math.min(scrollY/max,1):0)+')';
}
addEventListener('scroll',progress,{passive:true});progress();

/* cursor spotlight on cards */
all('.flow-card,.proj,.job,.sg,.two>div').forEach(function(el){
el.classList.add('spot');
el.addEventListener('pointermove',function(e){
var r=el.getBoundingClientRect();
el.style.setProperty('--mx',(e.clientX-r.left)+'px');
el.style.setProperty('--my',(e.clientY-r.top)+'px');
});
});

if(!('IntersectionObserver' in window))return;

/* highlight the current section in the nav */
var spy=new IntersectionObserver(function(es){
es.forEach(function(e){
var a=document.querySelector('nav a[href="#'+e.target.id+'"]');
if(a)a.classList.toggle('active',e.isIntersecting);
});
},{rootMargin:'-45% 0px -50% 0px'});
all('section[id]').forEach(function(s){spy.observe(s);});

if(still)return;

/* fade in on scroll, and count the stats up */
function count(el){
var end=el.textContent,n=parseFloat(end),dp=(end.split('.')[1]||'').length,start=null;
requestAnimationFrame(function step(t){
if(start===null)start=t;
var p=Math.min((t-start)/1200,1);
el.textContent=p<1?(n*(1-Math.pow(1-p,3))).toFixed(dp):end;
if(p<1)requestAnimationFrame(step);
});
}
var io=new IntersectionObserver(function(es){
es.forEach(function(e){
if(!e.isIntersecting)return;
e.target.classList.add('in');
var b=e.target.querySelector(':scope>b');
if(b&&e.target.classList.contains('stat'))count(b);
io.unobserve(e.target);
});
},{threshold:.1});
all('.stat,section h2,.eyebrow,.about p:not(.eyebrow),.flow-card,.proj,.job,.sg,.two>div,#contact .wrap').forEach(function(el){
el.style.setProperty('--d',([].indexOf.call(el.parentNode.children,el)%4)*.08+'s');
el.classList.add('reveal');
io.observe(el);
});
})();

(function(){
var btn=document.getElementById('burger'),menu=document.getElementById('menu');
function set(open){menu.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);}
btn.addEventListener('click',function(){set(!menu.classList.contains('open'));});
document.addEventListener('click',function(e){
if(!btn.contains(e.target)&&(!menu.contains(e.target)||e.target.closest('a')))set(false);
});
document.addEventListener('keydown',function(e){
if(e.key==='Escape'&&menu.classList.contains('open')){set(false);btn.focus();}
});
})();
