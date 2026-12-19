(function(){
var b=document.getElementById('theme'),r=document.documentElement;
b.addEventListener('click',function(){
var dark=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
r.setAttribute('data-theme',dark?'light':'dark');
});
function route(){
var h=location.hash.slice(1),site=document.getElementById('site'),found=false;
[].forEach.call(document.querySelectorAll('.detail'),function(a){var on=a.id===h;a.hidden=!on;if(on)found=true;});
site.hidden=found;
document.getElementById('details').hidden=!found;
if(found){window.scrollTo(0,0);}else if(h){var t=document.getElementById(h);if(t)t.scrollIntoView();}
}
window.addEventListener('hashchange',route);route();
})();
