/* SGS Logistics Egypt Map app: open a route from a link (routelink.js v1)
   map.html#route=cai:6-1&from=taw  -> Cairo, route #6-1, scrolled into view with a layered glow.
   from= names the branch the person came from (see branches.js on the home page).
   Load after map.html's main script. */
(function(){
"use strict";
var FROM={taw:"Cairo TAW",post:"Alexandria Post Office",matajer:"Alexandria Matajer"};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");
function still(){return !!(RM&&RM.matches)||!document.documentElement.animate}
var st=document.createElement("style");st.textContent=[
"#rlb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0 0;padding:10px 14px;border-radius:16px;background:rgba(214,32,110,.14);border:1px solid rgba(214,32,110,.45);font-size:14px}",
"#rlb a{color:#8ED1FC;font-weight:600;min-height:44px;display:inline-flex;align-items:center}",
"@media (prefers-reduced-motion:reduce){#rlb{animation:none}}"].join("");document.head.appendChild(st);
function go(){
 var m=/route=(cai|alx):([^&]+)/.exec(location.hash);if(!m)return;
 var city=m[1],id=decodeURIComponent(m[2]),f=/from=([a-z]+)/.exec(location.hash);
 var chip=document.querySelector('#gC button[data-s="rt"]');if(chip&&!chip.classList.contains("on"))chip.click();
 var cb=document.querySelector('#mS button[data-c="'+city+'"]');if(cb&&!cb.classList.contains("on"))cb.click();
 var list=window.RT||[],i=-1;for(var k=0;k<list.length;k++)if(String(list[k][0])===id){i=k;break}
 var sel=document.getElementById("xS");if(!sel||i<0)return;
 sel.value=String(i);sel.dispatchEvent(new Event("change"));
 /* banner: where you came from, and the way back */
 var bn=document.getElementById("rlb"),nm=f&&FROM[f[1]];
 if(nm){if(!bn){bn=document.createElement("div");bn.id="rlb";var h=document.getElementById("xH");h.parentNode.insertBefore(bn,h.nextSibling)}
  bn.innerHTML="<span>Route #"+id.replace(/[<>&"]/g,"")+" for "+nm+"</span><a href=\"index.html#branch="+f[1]+"\">Other routes for this branch</a>"}
 var card=document.getElementById("xV");card=card&&card.closest(".card");
 setTimeout(function(){(bn||sel).scrollIntoView({behavior:still()?"auto":"smooth",block:"start"});
  if(still()||!card)return;
  /* layered glow: magenta, violet and sky rings pulse out from the route card */
  ["#D6206E","#7A2A8F","#8ED1FC"].forEach(function(c,k){card.animate([{boxShadow:"0 0 0 0 "+c},{boxShadow:"0 0 0 "+(14+k*8)+"px transparent"}],{duration:900,delay:250+k*160,easing:"ease-out"})});
  if(bn)bn.animate([{transform:"translateY(10px)",opacity:0},{transform:"none",opacity:1}],{duration:480,easing:"cubic-bezier(.22,1,.36,1)"})},120);
}
go();addEventListener("hashchange",go);
})();
