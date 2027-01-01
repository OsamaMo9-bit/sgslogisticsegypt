/* SGS Logistics Egypt home: real branch pins on the Egypt map, and a branch sheet whose routes
   open in the Map app (branches.js v2).
   Office locations, checked 2026-12-19:
   - Cairo TAW: "TAW Development, 64 Banks Center St, New Cairo 1" (sutherlandglobal.com/locations);
     pin from Google Maps' Sutherland Global Services listing at that address.
   - Alexandria Post Office: "Main Post Office Building, 1 Mahmoud Said St, Shohada Square"
     (sutherlandglobal.com/locations, jobs.sutherlandglobal.com/egypt); pin from Google Maps'
     Sutherland listing beside Shohada Square (Mahatet Misr).
   - Alexandria Matajer: Osama confirmed (2026-12-19) it is the Smouha office, "51 & 61 Fawzy Moaz St"
     (sutherlandglobal.com/locations); pin from Google Maps' Sutherland listing there.
   Routes: map.html has no office field per route, so routes are grouped by city
   (Cairo: 19 FY27 routes; Alexandria: 25 routes, A1 to A25). Keep ids in step with RC / RA in map.html.
   Needs the hook in index.html's map loop: window.__mapLayer(P, zoomed). */
(function(){
"use strict";
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");
function still(){return !!(RM&&RM.matches)||!document.documentElement.animate}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

var ROUTES={
 cai:[["1","Shorouk – Rehab – 1st Settlement","D6206E"],["1-1","Madinaty","8ED1FC"],["2","5th & 3rd Settlement","F0A35E"],["3","Obour – 10th of Ramadan","B9A2F0"],["4","Masr El Gedida – Gesr El Suez","6FD3A8"],["5-1","Maadi","F2D16B"],["5-2","Helwan – 15th of May","FF8FB8"],["6-1","Haram","7FB2FF"],["6-2","Omraneya","D6206E"],["6-3","Faisal","8ED1FC"],["7","October & Hadayek El Ahram","F0A35E"],["8","Sheikh Zayed","B9A2F0"],["9","Shubra – Wust El Balad","6FD3A8"],["10","Mohandessin","F2D16B"],["11","Nasr City","FF8FB8"],["12","Mokattam","7FB2FF"],["13","El Qawmeya – Ring Road","D6206E"],["14","Old Cairo – El Manial","8ED1FC"],["15","Shubra El Kheima","F0A35E"]],
 alx:[["A1","El Geish Road (Corniche)","D6206E"],["A2","Tosson Road","8ED1FC"],["A3","El Eisawy","F0A35E"],["A4","Gamal Abdel Nasser St 1","B9A2F0"],["A5","Gamal Abdel Nasser St 2","6FD3A8"],["A6","Sidi Bishr Qebli","F2D16B"],["A7","El Asafra Qebli","FF8FB8"],["A8","Abu Qir St 1","7FB2FF"],["A9","Abu Qir St 2","D6206E"],["A10","Mostafa Kamel St","8ED1FC"],["A11","Scott Road","F0A35E"],["A12","El Seyouf","B9A2F0"],["A13","Mohsen","6FD3A8"],["A14","Tram line 2","F2D16B"],["A15","Tram line 1","FF8FB8"],["A16","Bab Sharq","7FB2FF"],["A17","El Attarin","D6206E"],["A18","Bahary","8ED1FC"],["A19","Agami – El Bitash","F0A35E"],["A20","Agami – El Hanoville","B9A2F0"],["A21","Agami – Kilo 21","6FD3A8"],["A22","El Wardian","F2D16B"],["A23","Karmouz","FF8FB8"],["A24","El Hadara El Gedida","7FB2FF"],["A25","Moharam Bek","D6206E"]]
};
var BR=[
 {id:"taw",n:"Cairo TAW",c:"cai",city:"Cairo",lat:30.0179293,lon:31.4196399,exact:true,
  addr:"TAW Development, 64 Banks Center St, New Cairo 1, Cairo",
  maps:"https://www.google.com/maps/search/?api=1&query=Sutherland+Global+Services&query_place_id=ChIJmTA_RKM9WBQRRXbfTf3NAjI",
  lab:[44,-58],ae:0},
 {id:"post",n:"Alexandria Post Office",c:"alx",city:"Alexandria",lat:31.1941607,lon:29.8844133,exact:true,
  addr:"Main Post Office Building, 1 Mahmoud Said St, Shohada Square (Mahatet Misr), Alexandria",
  maps:"https://www.google.com/maps/search/?api=1&query=Sutherland+Global+Services&query_place_id=ChIJt1ZNJ87D9RQRDY7yal88wzg",
  lab:[-150,56],ae:1},
 {id:"matajer",n:"Alexandria Matajer",c:"alx",city:"Alexandria",lat:31.2116531,lon:29.9395106,exact:true,
  addr:"51 & 61 Fawzy Moaz St, Smouha, Alexandria",
  maps:"https://www.google.com/maps/search/?api=1&query=Sutherland+Global+Services&query_place_id=ChIJ8VVeb53F9RQRsw4_rpkkF3M",
  lab:[40,-64],ae:1}
];
window.SGS_BRANCHES=BR;

/* ---------- styles ---------- */
var st=document.createElement("style");st.textContent=[
/* map pins */
"#brl{position:fixed;inset:0;z-index:30;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s}",
"body.zoomed #brl{opacity:1;visibility:visible;transition:opacity .6s .35s}body.aerial #brl{display:none}",
".brp{position:absolute;left:0;top:0;width:0;height:0}",
".brp .dot{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(214,32,110,.9),0 0 18px 6px rgba(214,32,110,.7)}",
".brp.ap .dot{background:transparent;border:2px dashed #fff;box-shadow:0 0 0 3px rgba(214,32,110,.5)}",
".brp .ring{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;border:2px solid #D6206E;animation:brr 2.2s ease-out infinite}",
".brp .ring+.ring{animation-delay:.7s;border-color:#8ED1FC}",
"@keyframes brr{from{transform:scale(1);opacity:.9}to{transform:scale(4.2);opacity:0}}",
".brp .ln{position:absolute;left:0;top:0;height:1.5px;transform-origin:0 50%;background:linear-gradient(90deg,rgba(255,255,255,.9),rgba(142,209,252,.7))}",
".brp button{position:absolute;pointer-events:auto;min-height:44px;display:flex;align-items:center;gap:8px;padding:6px 14px 6px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(15,14,45,.82);-webkit-backdrop-filter:blur(14px) saturate(1.5);backdrop-filter:blur(14px) saturate(1.5);color:#fff;font:600 13px/1.2 Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.45);transition:transform .25s cubic-bezier(.34,1.56,.64,1),background .2s}",
".brp button:hover{transform:scale(1.05);background:rgba(34,31,85,.92)}.brp button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
".brp button i{width:28px;height:28px;border-radius:50%;flex:none;display:grid;place-items:center;background:linear-gradient(160deg,#D6206E,#7A2A8F);font-style:normal;font-size:12px}",
".brp button small{display:block;font-weight:500;font-size:11px;color:#C9C7E6}",
/* zoom card branch buttons */
".brz{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}.brz button{min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(214,32,110,.18);color:#fff;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}.brz button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
/* office cards */
".oc .ocd[data-br]{cursor:pointer}.oc .ocd[data-br]:focus-visible{outline:3px solid #8ED1FC;outline-offset:3px}",
".oc .ocd .brgo{position:absolute;right:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:rgba(214,32,110,.92);color:#fff;font:600 12px Inter,system-ui,sans-serif;box-shadow:0 8px 20px rgba(214,32,110,.45)}",
/* sheet */
"#brs{position:fixed;inset:0;z-index:95;display:none}#brs.on{display:block}",
"#brs .bk{position:absolute;inset:0;background:rgba(4,6,15,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}",
"#brs .stk{position:absolute;left:8px;right:8px;bottom:8px;max-height:min(82vh,720px);display:flex}",
"#brs .ly{position:absolute;inset:0;border-radius:34px}#brs .ly1{background:#D6206E}#brs .ly2{background:#7A2A8F}",
"#brs .sh{position:relative;flex:1;display:flex;flex-direction:column;border-radius:34px;background:#16143F;color:#F4F3FA;border:1px solid rgba(255,255,255,.14);box-shadow:0 30px 80px rgba(0,0,0,.6);overflow:hidden;font-family:Inter,system-ui,sans-serif}",
"#brs .gb{width:36px;height:5px;border-radius:3px;background:rgba(255,255,255,.3);margin:8px auto 0}",
"#brs .bar{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;padding:6px 12px 4px}",
"#brs .bar h2{margin:0;text-align:center;font:600 17px/22px Inter,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
"#brs .x{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:22px;line-height:1;cursor:pointer}#brs .x:focus-visible,#brs a:focus-visible,#brs .ab:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
"#brs .bd{overflow:auto;padding:6px 18px 20px;-webkit-overflow-scrolling:touch}",
"#brs .tg{display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(142,209,252,.16);color:#8ED1FC;font:600 12px Inter,sans-serif}#brs .tg.ap{background:rgba(255,194,102,.16);color:#FFC266}",
"#brs .ad{margin:10px 0 4px;font-size:15px;line-height:21px;color:#DCDAF0}",
"#brs .acts{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 4px}",
"#brs .ab{min-height:44px;display:inline-flex;align-items:center;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;text-decoration:none;font:600 14px Inter,sans-serif;cursor:pointer}#brs .ab.p{background:#D6206E;border-color:#D6206E}",
"#brs h3{margin:18px 0 4px;font:600 15px Inter,sans-serif;color:#fff}#brs .nt{margin:0 0 8px;font-size:13px;line-height:18px;color:#8E8BB3}",
"#brs ul{list-style:none;margin:0;padding:0;border-radius:16px;overflow:hidden;background:rgba(255,255,255,.05)}",
"#brs li a{display:flex;align-items:center;gap:12px;min-height:52px;padding:8px 14px;color:#fff;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.08)}#brs li:last-child a{border-bottom:0}#brs li a:hover{background:rgba(255,255,255,.06)}",
"#brs li .cd{width:12px;height:12px;border-radius:50%;flex:none;box-shadow:0 0 10px currentColor}#brs li b{font-weight:700;min-width:44px}#brs li span{flex:1;font-size:15px}#brs li svg{width:18px;height:18px;flex:none;fill:none;stroke:#8E8BB3;stroke-width:2}",
"#brs .src{margin-top:14px;font-size:12px;color:#8E8BB3}",
"@media(min-width:720px){#brs .stk{left:50%;right:auto;bottom:auto;top:50%;width:min(540px,calc(100% - 48px));transform:translate(-50%,-50%)}#brs .gb{display:none}}",
"@media (prefers-reduced-motion:reduce){.brp .ring{animation:none;display:none}#brl{transition:none}}"
].join("\n");document.head.appendChild(st);

/* ---------- pins on the home map ---------- */
var cv=document.getElementById("planet"),L=null,pins=[];
if(cv){
 L=document.createElement("div");L.id="brl";L.setAttribute("role","group");L.setAttribute("aria-label","Sutherland branches on the map");
 BR.forEach(function(b){var p=document.createElement("div");p.className="brp"+(b.exact?"":" ap");
  p.innerHTML='<span class="ring"></span><span class="ring"></span><span class="dot"></span><span class="ln"></span><button type="button" data-br="'+b.id+'"><i aria-hidden="true">'+(b.c==="cai"?"C":"A")+'</i><span>'+esc(b.n)+'<small>'+(b.exact?ROUTES[b.c].length+" routes · tap to choose":"Approximate spot · "+ROUTES[b.c].length+" routes")+'</small></span></button>';
  L.appendChild(p);pins.push(p)});
 document.body.appendChild(L);
 var lastW=0;
 window.__mapLayer=function(P,zoomed){
  if(!zoomed)return;
  var phone=innerWidth<560;
  BR.forEach(function(b,i){var q=P(b.lon,b.lat),el=pins[i],btn=el.lastChild,ln=el.children[3],o=b.lab;
   if(phone)o=[o[0]<0?-Math.min(150,innerWidth*.42):o[0]*.6,o[1]*.9];
   el.style.transform="translate("+q[0].toFixed(1)+"px,"+q[1].toFixed(1)+"px)";
   var w=btn.offsetWidth||170,h=btn.offsetHeight||44,bx=o[0]<0?o[0]-w+40:o[0],by=o[1]-h/2;
   /* keep the label on screen */
   var ax=q[0]+bx;if(ax<8)bx+=8-ax;if(ax+w>innerWidth-8)bx-=ax+w-innerWidth+8;
   btn.style.transform="translate("+bx.toFixed(1)+"px,"+by.toFixed(1)+"px)";
   var ex=bx+(o[0]<0?w-20:20),ey=o[1],len=Math.hypot(ex,ey);ln.style.width=len.toFixed(1)+"px";ln.style.transform="rotate("+Math.atan2(ey,ex)+"rad)"})
 };
 L.addEventListener("click",function(e){var b=e.target.closest("button[data-br]");if(b){e.stopPropagation();open(b.dataset.br,b,e)}});
 /* zoom card: branch buttons as a list alternative */
 var zc=document.getElementById("zc");if(zc){var sp=zc.querySelector("span");if(sp)sp.textContent="Tap a branch pin to choose one of its routes, or tap Cairo or Alexandria for the view from above.";
  var z=document.createElement("div");z.className="brz";z.innerHTML=BR.map(function(b){return'<button type="button" data-br="'+b.id+'">'+esc(b.n)+' routes</button>'}).join("");
  var za=zc.querySelector(".za");zc.insertBefore(z,za);z.addEventListener("click",function(e){var b=e.target.closest("button[data-br]");if(b)open(b.dataset.br,b,e)})}
}

/* ---------- office cards (offices.js) open the same sheet ---------- */
function cards(){[].forEach.call(document.querySelectorAll(".logos-row .ocd"),function(c){if(c.dataset.br)return;var t=c.querySelector("b");if(!t)return;
 var b=BR.filter(function(x){return x.n===t.textContent.trim()})[0];if(!b)return;
 c.dataset.br=b.id;c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-label",b.n+": see its routes");
 var g=document.createElement("span");g.className="brgo";g.setAttribute("aria-hidden","true");g.textContent="Routes →";c.appendChild(g)})}
cards();setTimeout(cards,600);
document.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".ocd[data-br]");if(c&&!e.target.closest("a"))open(c.dataset.br,c,e)});
document.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".ocd[data-br]")){e.preventDefault();open(e.target.dataset.br,e.target)}});

/* ---------- branch sheet ---------- */
var S=document.createElement("div");S.id="brs";S.innerHTML='<div class="bk"></div><div class="stk"><div class="ly ly1"></div><div class="ly ly2"></div><div class="sh" role="dialog" aria-modal="true" aria-labelledby="brsT"><div class="gb" aria-hidden="true"></div><div class="bar"><button class="x" type="button" aria-label="Close">&times;</button><h2 id="brsT"></h2><span></span></div><div class="bd" id="brsB"></div></div></div>';
document.body.appendChild(S);
var last=null,openId=null,chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
function body(b){var r=ROUTES[b.c],h='<span class="tg'+(b.exact?"":" ap")+'">'+(b.exact?b.city:"Approximate location · "+b.city)+'</span>'+
 '<p class="ad">'+esc(b.addr)+'</p><div class="acts"><a class="ab p" href="'+b.maps+'" target="_blank" rel="noopener">Directions</a>'+
 (document.querySelector('[data-city="'+b.ae+'"]')?'<button class="ab" type="button" data-ae="'+b.ae+'">'+b.city+' from above</button>':"")+'</div>'+
 '<h3>Choose a route</h3><p class="nt">'+(b.c==="cai"?"Cairo FY27 routes. Pick one to see its pickup points in the Map app.":"Alexandria routes, A1 to A25. Pick one to see its pickup and drop-off area in the Map app. Both Alexandria offices share this list.")+'</p>'+
 '<ul>'+r.map(function(x){return'<li><a href="map.html#route='+b.c+":"+encodeURIComponent(x[0])+'&from='+b.id+'"><span class="cd" style="color:#'+x[2]+';background:#'+x[2]+'"></span><b>#'+esc(x[0])+'</b><span>'+esc(x[1])+'</span>'+chev+'</a></li>'}).join("")+'</ul>'+
 '<p class="src">'+(b.exact?"Address from Sutherland's Egypt locations page.":"This office isn't listed publicly under this name yet, so the pin shows the city.")+'</p>';return h}
function open(id,from,ev){var b=BR.filter(function(x){return x.id===id})[0];if(!b)return;
 last=from||document.activeElement;openId=id;
 document.getElementById("brsT").textContent=b.n;document.getElementById("brsB").innerHTML=body(b);document.getElementById("brsB").scrollTop=0;
 S.classList.add("on");document.documentElement.style.overflow="hidden";
 if(!still()){var stk=S.querySelector(".stk"),wide=innerWidth>=720,base=wide?"translate(-50%,-50%)":"";
  S.querySelector(".bk").animate([{opacity:0},{opacity:1}],{duration:300,easing:"ease-out"});
  /* three layers: magenta, violet, then the sheet, each landing a beat later */
  [S.querySelector(".ly1"),S.querySelector(".ly2"),S.querySelector(".sh")].forEach(function(el,k){
   el.animate([{transform:"translateY("+(wide?60:140)+"px) scale(.94)",opacity:0},{opacity:1,offset:.4},{transform:k<2?"translateY("+(-(2-k)*7)+"px) scale("+(1-(2-k)*.03)+")":"none",opacity:k<2?.0:1}],{duration:560+k*60,delay:k*70,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"})});
  [].forEach.call(S.querySelectorAll(".bd > *, .bd li"),function(el,k){if(k>22)return;el.animate([{transform:"translateY(14px)",opacity:0,filter:"blur(4px)"},{transform:"none",opacity:1,filter:"blur(0)"}],{duration:460,delay:180+k*35,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"})});
  stk.style.transform=base}
 setTimeout(function(){S.querySelector(".x").focus()},40)}
function close(){if(!S.classList.contains("on"))return;S.classList.remove("on");document.documentElement.style.overflow="";openId=null;if(last&&last.focus)last.focus()}
S.querySelector(".bk").addEventListener("click",close);S.querySelector(".x").addEventListener("click",close);
S.addEventListener("click",function(e){var a=e.target.closest("[data-ae]");if(a){var n=a.getAttribute("data-ae");close();var c=document.querySelector('.za [data-city="'+n+'"]')||document.querySelector('[data-city="'+n+'"]');if(c)c.click()}});
document.addEventListener("keydown",function(e){if(!openId)return;if(e.key==="Escape"){e.stopPropagation();e.preventDefault();close();return}
 if(e.key==="Tab"){var f=[].slice.call(S.querySelectorAll("button,a[href]")).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}},true);
/* deep link: index.html#branch=taw opens that branch */
var m=/branch=([a-z]+)/.exec(location.hash);if(m)setTimeout(function(){open(m[1])},500);
})();
