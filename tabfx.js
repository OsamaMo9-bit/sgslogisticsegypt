/* SGS Logistics Egypt: layered tab animations (tabfx.js v1)
   Main tabs on Home (#dock), Portal (bottom tab bar) and Map (#gC chips).
   - Tap: three light rings, sparks and an icon bounce at the tab, and a sheen across the tab bar.
   - Tab that opens another page: three colour layers (magenta, violet, navy) close in from the tap,
     the next page opens, and the layers peel back on arrival.
   - Tab that switches a view on the same page: coloured light layers sweep across, and the new
     view's blocks rise in with depth.
   Respects prefers-reduced-motion: nothing moves, links open at once.
   Load in <head> without defer, so the arrival layers are up before the first paint. */
(function(){
"use strict";
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");
function still(){return !!(RM&&RM.matches)||!document.documentElement.animate}
var C=["#D6206E","#7A2A8F","#0F0E2D"],EASE="cubic-bezier(.65,0,.35,1)",OUT="cubic-bezier(.22,1,.36,1)",KEY="sgs-tabfx";
var TABS="#dock .t a,nav .t button[data-t],#gC button";

/* ---------- styles ---------- */
function css(){if(document.getElementById("tfx-css"))return;var s=document.createElement("style");s.id="tfx-css";s.textContent=[
".tfx-l{position:fixed;inset:0;z-index:2147483000;pointer-events:none}",
".tfx-l i{position:absolute;inset:0;display:block}",
".tfx-b{position:fixed;left:0;top:0;width:0;height:0;z-index:2147482990;pointer-events:none}",
".tfx-b i{position:absolute;left:0;top:0;border-radius:50%;display:block}",
".tfx-sh{position:fixed;z-index:2147482980;pointer-events:none;overflow:hidden}",
".tfx-sh i{position:absolute;top:0;bottom:0;width:45%;display:block;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28) 45%,rgba(142,209,252,.35) 55%,transparent)}",
".tfx-sw{position:fixed;left:0;right:0;z-index:4;pointer-events:none;overflow:hidden}",
".tfx-sw i{position:absolute;top:-20%;bottom:-20%;width:70%;display:block;mix-blend-mode:screen;filter:blur(18px)}",
"@media (prefers-reduced-motion:reduce){.tfx-l,.tfx-b,.tfx-sh,.tfx-sw{display:none!important}}"
].join("");(document.head||document.documentElement).appendChild(s)}
css();

function mk(cls,parent){var d=document.createElement("div");d.className=cls;(parent||document.body||document.documentElement).appendChild(d);return d}
function circ(x,y,r){return"circle("+r+" at "+x+"px "+y+"px)"}
function far(x,y){return Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+8+"px"}
function center(el){var r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r]}

/* ---------- 1. tap burst on the tab ---------- */
function burst(el,ev){
 var p=center(el),x=ev&&ev.clientX?ev.clientX:p[0],y=ev&&ev.clientY?ev.clientY:p[1],b=mk("tfx-b");
 b.style.transform="translate("+x+"px,"+y+"px)";
 var cols=["#D6206E","#8ED1FC","#B9A2F0"];
 cols.forEach(function(c,i){var r=document.createElement("i"),s=64+i*30;
  r.style.cssText="width:"+s+"px;height:"+s+"px;margin:"+(-s/2)+"px 0 0 "+(-s/2)+"px;border:2px solid "+c+";box-shadow:0 0 14px "+c;b.appendChild(r);
  r.animate([{transform:"scale(.15)",opacity:.95},{transform:"scale(1)",opacity:0}],{duration:620+i*90,delay:i*70,easing:OUT,fill:"both"})});
 var g=document.createElement("i");g.style.cssText="width:90px;height:90px;margin:-45px 0 0 -45px;background:radial-gradient(circle,rgba(214,32,110,.55),rgba(214,32,110,0) 70%)";b.appendChild(g);
 g.animate([{transform:"scale(.3)",opacity:1},{transform:"scale(1.3)",opacity:0}],{duration:520,easing:OUT,fill:"both"});
 for(var k=0;k<8;k++){var sp=document.createElement("i"),a=k/8*Math.PI*2+.3,d=34+(k%3)*12;
  sp.style.cssText="width:5px;height:5px;margin:-2.5px 0 0 -2.5px;background:"+(k%2?"#8ED1FC":"#fff")+";box-shadow:0 0 8px "+(k%2?"#8ED1FC":"#D6206E");b.appendChild(sp);
  sp.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate("+(Math.cos(a)*d).toFixed(1)+"px,"+(Math.sin(a)*d).toFixed(1)+"px) scale(.2)",opacity:0}],{duration:560,delay:40,easing:OUT,fill:"both"})}
 setTimeout(function(){b.remove()},1000);
 /* icon bounce */
 var ic=el.querySelector("svg");if(ic)ic.animate([{transform:"none"},{transform:"scale(.78) rotate(-10deg)"},{transform:"scale(1.2) rotate(5deg)"},{transform:"scale(.96)"},{transform:"none"}],{duration:560,easing:"ease-out"});
 /* sheen across the tab bar */
 var bar=el.closest(".t")||el.parentElement;if(bar){var r=bar.getBoundingClientRect(),cs=getComputedStyle(bar),sh=mk("tfx-sh"),i=document.createElement("i");
  sh.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;border-radius:"+cs.borderRadius;sh.appendChild(i);
  var fromL=x<r.left+r.width/2;i.animate([{transform:"translateX("+(fromL?"-110%":"230%")+")"},{transform:"translateX("+(fromL?"230%":"-110%")+")"}],{duration:700,easing:EASE,fill:"both"});
  setTimeout(function(){sh.remove()},760)}
}

/* ---------- 2. page to page: layers close, page opens, layers peel back ---------- */
function layers(){var l=mk("tfx-l",document.documentElement);C.forEach(function(c){var i=document.createElement("i");i.style.background=c==="#0F0E2D"?"radial-gradient(120% 90% at 50% 100%,#221F55,#0F0E2D)":c;l.appendChild(i)});return l}
function leave(a,ev){
 var p=center(a),x=ev&&ev.clientX?ev.clientX:p[0],y=ev&&ev.clientY?ev.clientY:p[1],R=far(x,y),l=layers(),done=false;
 [].forEach.call(l.children,function(i,k){i.animate([{clipPath:circ(x,y,"0px")},{clipPath:circ(x,y,R)}],{duration:520,delay:k*90,easing:EASE,fill:"both"})});
 try{sessionStorage.setItem(KEY,JSON.stringify({x:x/innerWidth,y:y/innerHeight,t:Date.now()}))}catch(e){}
 function go(){if(done)return;done=true;location.href=a.href}
 setTimeout(go,520+2*90+20);
}
function arrive(){
 var s=null;try{s=JSON.parse(sessionStorage.getItem(KEY)||"null");sessionStorage.removeItem(KEY)}catch(e){}
 if(!s||Date.now()-s.t>6000||still())return;
 var l=layers(),x=s.x*innerWidth,y=s.y*innerHeight,R=far(x,y),k=0,ch=[].slice.call(l.children).reverse();
 /* navy first, then violet, then magenta, each peeling back into the tap point */
 ch.forEach(function(i){i.animate([{clipPath:circ(x,y,R)},{clipPath:circ(x,y,"0px")}],{duration:620,delay:120+k*90,easing:EASE,fill:"both"});k++});
 setTimeout(function(){l.remove()},120+3*90+640);
}
addEventListener("pageshow",function(e){if(e.persisted)[].forEach.call(document.querySelectorAll(".tfx-l"),function(n){n.remove()})});

/* ---------- 3. same page view switch: light layers sweep, blocks rise in with depth ---------- */
function sweep(view,x){
 var r=view.getBoundingClientRect(),top=Math.max(0,r.top),h=Math.min(innerHeight,r.bottom)-top;if(h<40)return;
 var sw=mk("tfx-sw");sw.style.top=top+"px";sw.style.height=h+"px";
 var cols=["rgba(214,32,110,.45)","rgba(122,42,143,.45)","rgba(142,209,252,.35)"],fromL=x<innerWidth/2;
 cols.forEach(function(c,k){var i=document.createElement("i");i.style.background="linear-gradient(100deg,transparent,"+c+" 40%,"+c+" 60%,transparent)";sw.appendChild(i);
  i.animate([{transform:"translateX("+(fromL?"-120%":"170%")+") skewX(-14deg)",opacity:0},{opacity:1,offset:.35},{transform:"translateX("+(fromL?"170%":"-120%")+") skewX(-14deg)",opacity:0}],{duration:780,delay:k*95,easing:EASE,fill:"both"})});
 setTimeout(function(){sw.remove()},1100);
 /* depth: the view rises a touch, its blocks follow one after another */
 view.animate([{transform:"perspective(900px) translateZ(-40px)",opacity:.6},{transform:"none",opacity:1}],{duration:520,easing:OUT});
 var kids=[].slice.call(view.children).filter(function(c){return c.offsetParent!==null}).slice(0,12);
 setTimeout(function(){kids.forEach(function(c,k){if(c.classList.contains("tin"))return; /* the portal already staggers these */
  c.animate([{transform:"translateY(18px) scale(.97)",opacity:0,filter:"blur(6px)"},{transform:"none",opacity:1,filter:"blur(0)"}],{duration:560,delay:60+k*45,easing:OUT,fill:"backwards"})})},40);
 var h2=view.querySelector("h1,h2,h3");if(h2)h2.animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{duration:620,delay:120,easing:EASE,fill:"backwards"});
}
function onView(){return document.querySelector(".view.on")||document.querySelector(".sv.on")}

/* ---------- wiring ---------- */
var before=null;
document.addEventListener("click",function(e){
 var t=e.target.closest&&e.target.closest(TABS);if(!t||still())return;
 if(t.tagName==="A"){
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button>0||t.target==="_blank")return;
  if(t.classList.contains("on")||t.getAttribute("aria-current")==="page"){e.preventDefault();burst(t,e);return}
  var h=t.getAttribute("href")||"";if(!h||h.charAt(0)==="#")return;
  e.preventDefault();e.stopPropagation();burst(t,e);leave(t,e);return;
 }
 before=onView();burst(t,e);
 var x=e.clientX||center(t)[0];
 setTimeout(function(){var v=onView();if(v&&v!==before)sweep(v,x);before=null},0);
},true);

arrive(); /* runs at once from <head>, before the page paints */
})();
