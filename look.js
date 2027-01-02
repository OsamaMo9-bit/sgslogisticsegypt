/* SGS Logistics Egypt portal: Guide order, Messages-style chat with quick options, trip signs gallery */
(function(){
"use strict";
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}

/* 1. Guide: How to start is the first card, and opens first */
var gG=q("#gG"),lb=gG&&q('[data-s="lib"]',gG);
if(lb){gG.insertBefore(lb,gG.firstChild);if(typeof SUB==="function"&&!/#faq/.test(location.hash))SUB("lib")}

/* 2. Messages-style chat */
var css=document.createElement("style");css.textContent=[
"#v-help .mh{display:flex;align-items:center;gap:12px;margin:18px 0 4px;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.06)}",
"#v-help .mh i{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#8ED1FC,#2C7BE5);color:#fff;font:700 16px/1 system-ui;font-style:normal}",
"#v-help .mh{position:relative;flex-direction:column;gap:4px;text-align:center;padding:16px 64px 12px;border-radius:26px}#v-help .mh i{width:60px;height:60px;font-size:22px;font-weight:500;background:linear-gradient(#A9B2CC,#7C86A6)}#v-help .mh a{position:absolute;right:14px;top:16px;margin:0;width:44px!important;height:44px!important;background:#157A33!important}#v-help .mh b{display:block;font-size:16px}#v-help .mh span{font-size:13px;color:var(--soft)}",
"#v-help .mh a{margin-left:auto;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#1FD14B;color:#fff}",
"#v-help .mh a svg{width:20px;height:20px;fill:#fff}",
"#cH{gap:3px;margin-top:14px;padding:6px 2px;font:16px/1.35 -apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Roboto,sans-serif}",
"#cH .bub{position:relative;max-width:76%;padding:8px 14px 7px;border-radius:19px;margin-bottom:6px;animation:mpop .25s cubic-bezier(.2,.8,.3,1.2) both}",
"#cH .bub.me{background:#0A84FF;color:#fff;border-bottom-right-radius:19px;margin-right:8px}",
"#cH .bub.o{background:#3A3A3C;color:#fff;border-bottom-left-radius:19px;margin-left:8px}",
"#cH .bub::before{content:'';position:absolute;bottom:0;width:18px;height:18px}",
"#cH .bub.me::before{right:-6px;background:#0A84FF;clip-path:path('M0 0 Q2 14 18 18 Q6 18 0 13 Z')}",
"#cH .bub.o::before{left:-6px;background:#3A3A3C;clip-path:path('M18 0 Q16 14 0 18 Q12 18 18 13 Z')}",
"#cH .bub small{font-size:11px;opacity:.7;margin-top:2px}",
"#cH .bub a{color:inherit;text-decoration:underline}",
"@keyframes mpop{from{opacity:0;transform:scale(.92) translateY(6px)}}",
"#v-help .qo{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 8px;margin-top:10px;scrollbar-width:none}",
"#v-help .qo::-webkit-scrollbar{display:none}",
"#v-help .qo button{flex:none;border:1px solid rgba(10,132,255,.6);background:rgba(10,132,255,.12);color:#9BCBFF;border-radius:999px;padding:8px 14px;font:600 14px/1 system-ui;cursor:pointer}",
"#v-help .comp{align-items:center;background:rgba(255,255,255,.06);border-radius:26px;padding:5px;gap:6px}",
"#v-help .comp textarea{background:transparent;border:1.5px solid rgba(255,255,255,.18);min-height:40px;height:40px;padding:9px 14px;border-radius:20px;font-size:16px;overflow:hidden}",
"#v-help .comp .ic{width:38px;height:38px;font-size:18px;background:rgba(255,255,255,.14)}",
"#v-help .comp .ic.p{background:#0A6CD6;color:#fff!important}"
].join("\n");document.head.appendChild(css);

var hp=q("#hpC"),cH=q("#cH"),comp=q("#v-help .comp"),cT=q("#cT");
if(hp&&cH&&comp&&cT){
  var head=document.createElement("div");head.className="mh";
  head.innerHTML='<i aria-hidden="true">LT</i><div><b>Logistics team</b><span>Egypt transport, replies here</span></div><a href="tel:01000094944" aria-label="Call the hotline 01000094944"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></svg></a>';
  hp.insertBefore(head,cH);
  var opts=[["My cab is late","My cab has not arrived yet."],["Cab can't find me","The cab can't find me at my pickup point."],["I'm at my pickup point","I'm at my pickup point now."],["Cancel my trip","Please cancel my trip today."],["Change my pickup point","I need to change my pickup point."],["Share my location",null]];
  var qo=document.createElement("div");qo.className="qo";qo.setAttribute("aria-label","Quick messages");
  qo.innerHTML=opts.map(function(o,i){return'<button type="button" data-i="'+i+'">'+o[0]+"</button>"}).join("");
  comp.parentNode.insertBefore(qo,comp);
  qa("button",qo).forEach(function(b){b.onclick=function(){var o=opts[+b.dataset.i];
    if(o[1]){cT.value=o[1];cT.focus();return}
    if(!navigator.geolocation){cT.value="My location: (location not available on this phone)";return}
    b.textContent="Finding you…";navigator.geolocation.getCurrentPosition(function(p){b.textContent=o[0];cT.value="My location: https://maps.google.com/?q="+p.coords.latitude.toFixed(6)+","+p.coords.longitude.toFixed(6);cT.focus()},function(){b.textContent=o[0];cT.value="I can't share my location right now."},{enableHighAccuracy:true,timeout:12000})}});
  /* make links in messages tappable */
  new MutationObserver(function(){qa(".bub:not([data-l])",cH).forEach(function(b){b.dataset.l=1;var w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),n,list=[];while(n=w.nextNode())if(/https?:\/\/\S+/.test(n.nodeValue)&&!(n.parentNode.closest&&n.parentNode.closest("small,a")))list.push(n);
    list.forEach(function(t){var f=document.createElement("span");f.innerHTML=t.nodeValue.replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]}).replace(/https?:\/\/[^\s<]+/g,function(u){return'<a href="'+u+'" target="_blank" rel="noopener">'+u+"</a>"});t.replaceWith(f)})})}).observe(cH,{childList:true});
}

/* 2b. How to start: the site's AI guide instead of the cartoon */
var ill=q("#sv-lib .ill");
if(ill){var st=document.createElement("style");st.textContent="#sv-lib .ph{position:relative;margin:16px 0;border-radius:24px;overflow:hidden;aspect-ratio:16/8;border:1px solid var(--line)}#sv-lib .ph img{width:100%;height:100%;object-fit:cover;animation:phkb 18s ease-in-out infinite alternate}#sv-lib .ph::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(15,14,45,.7))}#sv-lib .ph span{position:absolute;left:16px;bottom:12px;z-index:1;font-weight:700;color:#fff}@keyframes phkb{to{transform:scale(1.08) translate(-2%,-1%)}}@media(prefers-reduced-motion:reduce){#sv-lib .ph img{animation:none}}";document.head.appendChild(st);
  var ph=document.createElement("div");ph.className="ph";ph.innerHTML='<img src="img/13-s.webp" alt="Your AI guide, smiling in an office" style="object-position:50% 30%"><span>Scan the code, install SMT Employee, sign in with SE + your ID number.</span>';
  ill.replaceWith(ph)}

/* 3. Trip signs gallery in How to ride */
var rid=q("#sv-rid");
if(rid&&window.SGSign){
  var S=window.SGSign,s2=document.createElement("style");s2.textContent=[
  ".sgs-signs{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:14px 0 8px}",
  "@media(min-width:640px){.sgs-signs{grid-template-columns:repeat(3,1fr)}}",
  ".sgs-sign{background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:22px;padding:14px;display:grid;gap:8px;align-content:start}",
  ".sgs-sign svg{width:100%;height:auto;max-width:150px;justify-self:center;filter:drop-shadow(0 10px 18px rgba(0,0,0,.35))}",
  ".sgs-sign b{font-size:16px}.sgs-sign p{font-size:14px;color:var(--soft);margin:0}",
  ".sgs-sign button{justify-self:start;border:1px solid var(--line);background:transparent;color:var(--sky);border-radius:999px;padding:7px 12px;font:600 13px/1 inherit;cursor:pointer}"].join("\n");document.head.appendChild(s2);
  var box=document.createElement("div");
  box.innerHTML='<h3 style="margin-top:26px">Trip signs</h3><p class="lead" style="font-size:16px">The same signs as the SMART app. Tap Download for a 4K picture to print or share.</p><div class="sgs-signs">'+
    S.keys.map(function(k){return'<div class="sgs-sign">'+S.svg(k)+"<b>"+S.label[k]+"</b><p>"+S.meaning[k]+'</p><button type="button" data-k="'+k+'">Download 4K</button></div>'}).join("")+"</div>";
  rid.appendChild(box);
  qa("button[data-k]",box).forEach(function(b){b.onclick=function(){var t=b.textContent;b.textContent="Preparing…";S.download(b.dataset.k).then(function(){b.textContent="Downloaded"},function(){b.textContent="Try again"}).then(function(){setTimeout(function(){b.textContent=t},2500)})}});
}
})();
