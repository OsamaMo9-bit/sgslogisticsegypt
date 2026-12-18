/* SGS Logistics Egypt portal: fits every screen, a tidy bottom bar with a More sheet, a professional Contact page */
(function(){
"use strict";
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}

var css=document.createElement("style");css.textContent=[
/* fit every screen */
"html,body{overflow-x:hidden}img,svg,video,iframe{max-width:100%}",
".wrap{padding-left:max(16px,env(safe-area-inset-left));padding-right:max(16px,env(safe-area-inset-right))}",
"@media(min-width:900px){.wrap{max-width:720px}}",
"@media(min-width:1200px){.wrap{max-width:820px}}",
"h1{font-size:clamp(32px,8vw,56px)}h2{font-size:clamp(26px,6vw,38px)}",
"a,p,span,b,dd,small{overflow-wrap:anywhere}",
/* trip signs sized for small and large screens */
".tp-btns{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:clamp(6px,2vw,14px)!important}",
".tp-btns svg{max-width:clamp(58px,18vw,96px)!important}",
".tp-btns span{font-size:clamp(11px,3vw,14px)}",
".sgs-signs{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important}",
".sgs-sign svg{max-width:min(150px,100%)!important}",
"@media(max-width:340px){.tp-btns{grid-template-columns:repeat(2,1fr)!important}}",
/* bottom bar: up to 5 buttons, the rest in More */
"nav .t button.nvh{display:none!important}",
"nav .t button[data-t=more] svg{stroke-width:2.4}",
".nvs{position:fixed;inset:0;z-index:80;display:none}.nvs.on{display:block}",
".nvs i.bk{position:absolute;inset:0;background:rgba(4,6,15,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}",
".nvs .sh{position:absolute;left:0;right:0;bottom:0;padding:10px 16px max(18px,env(safe-area-inset-bottom));border-radius:26px 26px 0 0;background:#16143F;border-top:1px solid rgba(255,255,255,.12);transform:translateY(100%);transition:transform .35s cubic-bezier(.2,.9,.2,1)}",
".nvs.on .sh{transform:none}",
".nvs .gr{width:42px;height:5px;border-radius:3px;background:rgba(255,255,255,.25);margin:0 auto 14px}",
".nvs h3{font-size:15px;color:#C9C6E6;margin:0 4px 10px}",
".nvs .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}",
".nvs .gd button{display:grid;justify-items:center;gap:8px;padding:16px 6px;border-radius:18px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05);color:#F7F6FB;font:600 13px system-ui;cursor:pointer}",
".nvs .gd button svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}",
".nvs .gd button.on{border-color:#D6206E;background:rgba(214,32,110,.15)}",
/* professional Contact page */
".ctq{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:18px 0 6px}",
"@media(min-width:620px){.ctq{grid-template-columns:repeat(4,minmax(0,1fr))}}",
".ctq a,.ctq button{display:grid;gap:6px;align-content:start;padding:14px;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#F7F6FB;text-decoration:none;text-align:left;font:inherit;cursor:pointer;min-height:96px}",
".ctq i{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-style:normal}",
".ctq i svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".ctq b{font-size:15px}.ctq small{font-size:12px;color:#C9C6E6}",
".ctq .sos{border-color:rgba(229,57,53,.5);background:rgba(229,57,53,.12)}",
".ivr{margin-top:12px;display:grid;gap:8px}.ivr div{display:flex;gap:10px;align-items:center;font-size:14px;color:#C9C6E6}",
".ivr kbd{flex:none;min-width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:rgba(142,209,252,.15);color:#8ED1FC;font:700 13px system-ui;padding:0 6px}",
".ivr .lv2{padding-left:36px}",
"#v-contact .ctb{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:4px;font-size:13px;color:#C9C6E6}",
"#v-contact .ctb span{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:rgba(31,209,75,.12);color:#5EE0A0;font-weight:600}",
"#v-contact .ctb span::before{content:'';width:7px;height:7px;border-radius:50%;background:#1FD14B}"
].join("\n");document.head.appendChild(css);

/* ---------- bottom bar: keep it to five ---------- */
var IC={home:"M3 11l9-8 9 8M5 10v10h14V10",guide:"M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 21V5M8 7h7",map:"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",ref:"M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z",refund:"M12 21a9 9 0 100-18 9 9 0 000 18zM9 12h6M12 9v6",contact:"M4 4h16v16H4zM4 6l8 7 8-7",help:"M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z",faq:"M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.2a2.6 2.6 0 015 .9c0 1.8-2.5 2.2-2.5 3.9M12 17h.01",profile:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"};
var PRI=["home","guide","help","profile","faq","map","contact","ref","refund"];
var bar=q("nav .t");
if(bar){
  var more=document.createElement("button");more.dataset.t="more";more.type="button";
  more.innerHTML='<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>More';
  more.setAttribute("aria-haspopup","dialog");bar.appendChild(more);
  var sheet=document.createElement("div");sheet.className="nvs";sheet.setAttribute("role","dialog");sheet.setAttribute("aria-label","More pages");
  sheet.innerHTML='<i class="bk"></i><div class="sh"><div class="gr"></div><h3>More</h3><div class="gd"></div></div>';document.body.appendChild(sheet);
  var close=function(){sheet.classList.remove("on")};
  q(".bk",sheet).onclick=close;document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
  more.onclick=function(){sheet.classList.add("on");var f=q(".gd button",sheet);if(f)f.focus()};
  var layout=function(){
    var all=qa("nav .t button").filter(function(b){return b!==more});
    all.forEach(function(b){b.classList.remove("nvh")});
    var vis=all.filter(function(b){return getComputedStyle(b).display!=="none"});
    var narrow=window.innerWidth<760;
    if(!narrow||vis.length<=5){more.classList.add("nvh");return}
    vis.sort(function(a,b){return(PRI.indexOf(a.dataset.t)+99)%99-(PRI.indexOf(b.dataset.t)+99)%99});
    var keep=vis.slice(0,4),rest=vis.slice(4);
    rest.forEach(function(b){b.classList.add("nvh")});more.classList.remove("nvh");
    /* keep the original order in the bar */
    q(".gd",sheet).innerHTML=rest.map(function(b){var t=b.dataset.t;return'<button type="button" data-g="'+t+'"><svg viewBox="0 0 24 24"><path d="'+(IC[t]||IC.faq)+'"/></svg>'+b.textContent.trim()+"</button>"}).join("");
    qa(".gd button",sheet).forEach(function(g){g.onclick=function(){close();var b=q('nav .t [data-t="'+g.dataset.g+'"]');if(b)b.click()}});
    var cur=all.filter(function(b){return b.classList.contains("on")})[0];more.classList.toggle("on",!!cur&&rest.indexOf(cur)>-1);
  };
  var t0=0;var later=function(){clearTimeout(t0);t0=setTimeout(layout,60)};
  window.addEventListener("resize",later);
  /* re-check on sign in / out (body class) and on every page change; never on our own class changes */
  new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:["class"]});
  if(typeof window.show==="function"){var oShow=window.show;window.show=function(t){oShow(t);later()}}
  setTimeout(layout,300);layout();
}

/* ---------- Contact: quick actions, hotline menu, availability ---------- */
var cv=q("#v-contact");
if(cv){
  var lead=q(".lead",cv)||q("h2",cv);
  var sv=function(p){return'<svg viewBox="0 0 24 24"><path d="'+p+'"/></svg>'};
  var qa2=document.createElement("div");qa2.className="ctq";
  qa2.innerHTML=
   '<a href="tel:01000094944"><i style="background:#1FD14B">'+sv("M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z")+'</i><b>Call the hotline</b><small>01000094944 · 24/7</small></a>'+
   '<button type="button" data-go="help"><i style="background:#0A84FF">'+sv("M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z")+'</i><b>Chat with us</b><small>Message the Logistics team</small></button>'+
   '<a href="mailto:transportationegypt@sutherlandglobal.com"><i style="background:#7A2A8F">'+sv("M4 4h16v16H4zM4 6l8 7 8-7")+'</i><b>Email the team</b><small>Shared transport mailbox</small></a>'+
   '<a class="sos" href="tel:01000094944"><i style="background:#E53935">'+sv("M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z")+'</i><b>Emergency</b><small>Call now, then press 1 or 2, then 4</small></a>';
  if(lead)lead.insertAdjacentElement("afterend",qa2);
  var badge=document.createElement("div");badge.className="ctb";badge.innerHTML="<span>Hotline open 24/7</span>Replies to chat and email within 48 hours.";
  qa2.insertAdjacentElement("afterend",badge);
  var go=q('[data-go="help"]',qa2);if(go)go.onclick=function(){if(typeof show==="function")show("help");var b=q('nav .t [data-t="help"]');if(b&&getComputedStyle(b).display==="none"&&typeof show==="function")show("auth")};
  /* turn the hotline sentence into a clear menu */
  qa("p",cv).forEach(function(p){if(/^01000094944 · 1 Alexandria/.test(p.textContent.trim())){
    var m=document.createElement("div");m.className="ivr";
    m.innerHTML='<div><kbd>1</kbd>Alexandria</div><div><kbd>2</kbd>Cairo</div>'+
      '<div class="lv2"><kbd>1</kbd>Information</div><div class="lv2"><kbd>2</kbd>Complaints</div><div class="lv2"><kbd>3</kbd>Trip tracking</div><div class="lv2"><kbd>4</kbd>Urgent admin</div>';
    p.textContent="01000094944, then choose:";p.insertAdjacentElement("afterend",m)}});
}
})();
