/* SGS Logistics Egypt portal: the seven-step ride (Journey and How to ride share it), trip signs in trip order,
   moving photos on Feedback and Refund, and chat extras (reactions, read receipts, unread badge, video call).
   Runs after portal.html's own script and the other portal files. */
(function(){
"use strict";
if(typeof U==="undefined"||typeof api!=="function")return;
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function noop(){}
var PIC=U+"/storage/v1/object/public/site/",still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function callD(fn,o){var x={login:cr.login,pin:cr.pin};for(var k in o)x[k]=o[k];
  return fetch(U+"/rest/v1/rpc/sgs_call_d",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({fn:fn,a:[x]})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"Something went wrong.");return j})})}

/* one list of steps, used by both tabs */
var RIDE=[
 ["Open your app","Show your trip info to the vendor team."],
 ["Show your Sutherland ID","At every pickup and drop-off."],
 ["Press Board","Confirm your boarding in the app."],
 ["Call the vendor team 15 minutes before","At least 15 minutes before the trip starts."],
 ["Cab details changed?","Pull down to refresh, or restart the app."],
 ["Confirm solo mode","Call or chat 01000094944, press your location, then press 1."],
 ["Follow the live map","It guides you to your point and the office."]
];

/* one drawing per step; set PHOTOS to true once ride-1.jpg to ride-7.jpg are in the site bucket */
var PHOTOS=false,A=function(g){return'<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">'+g+"</svg>"},PH='<rect x="58" y="22" width="84" height="156" rx="18" fill="#201D54"/>',ART=[
 A(PH+'<path d="M76 62h48M76 82h30" stroke="#8ED1FC"/><rect x="74" y="104" width="52" height="30" rx="8" fill="#D6206E" stroke="none"/><path d="M91 158h18"/>'),
 A('<path d="M74 18l26 34 26-34" stroke="#8ED1FC"/><rect x="36" y="52" width="128" height="120" rx="18" fill="#201D54"/><circle cx="76" cy="102" r="17" fill="#D6206E" stroke="none"/><path d="M52 146c4-16 44-16 48 0M118 94h28M118 116h28" /><path d="M88 68h24" stroke="#8ED1FC"/>'),
 A('<path d="M28 138V82a20 20 0 0120-20h80l38 38a18 18 0 016 14v24z" fill="#D6206E" stroke="none"/><path d="M48 80h30v24H48zM90 80h30l22 24H90z" fill="#8ED1FC" stroke="none"/><circle cx="62" cy="140" r="15" fill="#16143F"/><circle cx="138" cy="140" r="15" fill="#16143F"/><circle cx="154" cy="50" r="27" fill="#0E7F2E" stroke="none"/><path d="M142 51l9 9 16-19"/>'),
 A('<path d="M62 34h22l12 34-17 13a78 78 0 0040 40l13-17 34 12v22a16 16 0 01-17 16C96 150 50 104 46 51a16 16 0 0116-17z" fill="#201D54"/><circle cx="146" cy="58" r="33" fill="#D6206E" stroke="none"/><path d="M146 40v19l12 8"/>'),
 A(PH+'<path d="M124 92a26 26 0 10-5 22M124 74v19h-19" stroke="#8ED1FC"/><path d="M91 158h18"/>'),
 A('<path d="M30 40h116a16 16 0 0116 16v56a16 16 0 01-16 16H84l-32 28v-28H46a16 16 0 01-16-16z" fill="#201D54"/><path d="M96 56c-15 0-25 11-25 25 0 17 25 37 25 37s25-20 25-37c0-14-10-25-25-25z" fill="#D6206E" stroke="none"/><circle cx="96" cy="81" r="9" fill="#fff" stroke="none"/>'),
 A('<path d="M26 56l48-20 52 20 48-20v108l-48 20-52-20-48 20z" fill="#201D54"/><path d="M50 122c20-34 40 16 60-18s16-30 36-34" stroke="#8ED1FC" stroke-dasharray="2 15"/><circle cx="50" cy="122" r="8" fill="#fff" stroke="none"/><circle cx="148" cy="68" r="13" fill="#D6206E"/>')
];
function pic(i){return PHOTOS?'<img src="'+PIC+"ride-"+(i+1)+'.jpg" alt="" loading="lazy" onerror="this.remove()">':ART[i]}

var css=document.createElement("style");css.textContent=[
".rj-t>section>svg{position:absolute;right:6%;top:24px;width:min(46%,270px);height:auto;filter:drop-shadow(0 18px 30px rgba(0,0,0,.4))}.rj-t>section:nth-child(even){background:linear-gradient(140deg,#14304A,#16143F 50%,#3A1038)}.rj-t .now>svg{animation:rjin .8s cubic-bezier(.2,.9,.25,1.1) both}@keyframes rjin{from{transform:translateX(60px) scale(.86)}to{transform:none}}",
".rl2 .im svg{width:60px;height:60px}",
"@media(max-width:560px){.rj-t>section>svg{right:50%;transform:translateX(50%);width:190px}.rj-t .now>svg{animation:none}}@media(prefers-reduced-motion:reduce){.rj-t .now>svg{animation:none}}",
"#sv-jny .sim,#jL,#rL{display:none!important}",
".rj{position:relative;margin-top:14px;border-radius:28px;overflow:hidden;background:#16143F;color:#fff;isolation:isolate}",
".rj-t{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;outline-offset:-4px}.rj-t::-webkit-scrollbar{display:none}",
".rj-t>section{position:relative;flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;min-height:clamp(400px,62vh,540px);display:flex;flex-direction:column;justify-content:flex-end;padding:24px 24px 118px;overflow:hidden;background:linear-gradient(140deg,#2A1240,#16143F 55%,#14304A)}",
".rj-t img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.02)}",
".rj-t .now img{transform:scale(1.1);transition:transform 7s linear}",
".rj-t>section::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,9,32,.05) 25%,rgba(10,9,32,.92) 86%)}",
".rj-t>section>div{position:relative;z-index:1;max-width:560px}",
".rj-t small{display:block;font-size:15px;color:#C9E6FB!important}",
".rj-t h3{margin:4px 0 6px;font-size:clamp(27px,5vw,42px);line-height:1.08;letter-spacing:-.025em;color:#fff!important}",
".rj-t p{margin:0;font-size:18px;line-height:1.45;color:#E8E6F6!important}",
".rj-c{position:absolute;z-index:2;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:0 20px 20px}",
".rj-c button.n{flex:none;min-width:48px;height:48px;padding:0 16px;border:0;border-radius:999px;background:rgba(255,255,255,.2);color:#fff;font:600 16px/1 inherit;cursor:pointer;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}",
".rj-c button.n.p{background:#D6206E}.rj-c button:disabled{opacity:.4}",
".rj-b{flex:1;display:flex;gap:4px}.rj-b button{flex:1;height:44px;border:0;padding:0;background:none;cursor:pointer}",
".rj-b i{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.3);overflow:hidden}.rj-b i b{display:block;height:100%;width:100%;transform:scaleX(0);transform-origin:left;background:#fff}",
".rj-b .dn b{transform:none}.rj-b .on b{transform:none}.rj.play .rj-b .on b{animation:rjb 5.5s linear both}@keyframes rjb{from{transform:scaleX(0)}}",
".rj button:focus-visible,.rl2 button:focus-visible,.sl3 button:focus-visible,.tbk button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
"@media(max-width:480px){.rj-c{flex-wrap:wrap;gap:4px 8px;padding:0 16px 16px}.rj-b{order:-1;flex:0 0 100%}.rj-c button.n{flex:1}.rj-t>section{padding-bottom:132px}}",
/* the same steps as a timeline */
".rl2{list-style:none;margin:14px 0 18px;padding:0}",
".rl2 li{position:relative}.rl2 li:not(:last-child)::before{content:'';position:absolute;left:43px;top:76px;bottom:-12px;width:3px;background:#D6206E;opacity:.55}",
".rl2 button{display:flex;align-items:center;gap:16px;width:100%;padding:8px;border:0;border-radius:20px;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}.rl2 button:hover{background:rgba(142,209,252,.12)}",
".rl2 .im{position:relative;flex:none;width:72px;height:72px;border-radius:20px;overflow:hidden;background:#16143F;display:grid;place-items:center}.rl2 .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
".rl2 .im em{position:absolute;right:5px;bottom:5px;min-width:24px;height:24px;border-radius:12px;display:grid;place-items:center;background:#D6206E;color:#fff;font:700 14px/1 inherit;font-style:normal}",
".rl2 b{display:block;font-size:18px;line-height:1.25}.rl2 span.d{display:block;margin-top:3px;font-size:16px;color:var(--soft)}",
/* trip signs */
"#sv-rid .sgs-signs{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x proximity;padding:4px 2px 14px;scrollbar-width:thin}",
"#sv-rid .sgs-sign{flex:0 0 min(236px,72vw);scroll-snap-align:start;border-radius:26px;padding:16px;grid-template-rows:auto auto auto 1fr auto}",
"#sv-rid .sgs-sign svg{max-width:132px;margin:4px 0 6px}",
"#sv-rid .sgs-sign .wh{justify-self:start;padding:5px 12px;border-radius:999px;background:#D6206E;color:#fff;font-size:13px;font-weight:700}",
"#sv-rid .sgs-sign b{font-size:18px}#sv-rid .sgs-sign p{font-size:15px;line-height:1.4}#sv-rid .sgs-sign button{min-height:44px;padding:0 16px;font-size:14px}",
/* moving photos */
".sl3{position:relative;margin:14px 0 6px;border-radius:24px;overflow:hidden;aspect-ratio:16/9;max-height:380px;width:100%;background:linear-gradient(140deg,#2A1240,#16143F)}",
".sl3 .tr{display:flex;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.sl3 .tr::-webkit-scrollbar{display:none}",
".sl3 figure{position:relative;flex:0 0 100%;height:100%;margin:0;scroll-snap-align:start}",
".sl3 img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;display:block}",
".sl3 figure::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(10,9,32,.85))}",
".sl3 figcaption{position:absolute;z-index:1;left:20px;right:76px;bottom:18px;color:#fff;font-weight:700;font-size:clamp(21px,4vw,32px);line-height:1.2;letter-spacing:-.02em}",
".sl3 button{position:absolute;z-index:2;right:14px;bottom:14px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.22);color:#fff;cursor:pointer}.sl3 button svg{width:20px;height:20px;fill:currentColor}",
/* chat */
".tbk{position:absolute;z-index:5;bottom:calc(100% + 4px);display:flex;gap:2px;padding:4px;border-radius:999px;background:#2C2A5E;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)}.bub.me .tbk{right:0}.bub.o .tbk{left:0}",
".tbk button{width:40px;height:40px;border:0;border-radius:50%;background:none;font-size:20px;line-height:1;cursor:pointer}.tbk button:hover,.tbk button.on{background:#0A84FF}",
".bub[data-r]{cursor:pointer}.bub .rx{position:absolute;top:-13px;display:flex;gap:2px;padding:3px 7px;border-radius:999px;background:#2C2A5E;font-size:14px;line-height:1.2}.bub.me .rx{left:-8px}.bub.o .rx{right:-8px}.bub.hasrx{margin-top:16px!important}",
".rdl{align-self:flex-end;margin:0 12px 6px auto;text-align:right;font-size:13px;color:var(--soft)}",
".hb{position:absolute;top:2px;left:calc(50% + 6px);min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#D6206E;color:#fff;font:700 12px/20px system-ui;text-align:center}",
".pc-go.vid{background:#2C7BE5;color:#fff}",
"@media(max-width:480px){.pc-card .pc-go{flex:1;width:auto}}",
"@media(prefers-reduced-motion:reduce){.rj-t .now img{transition:none;transform:none}.rj.play .rj-b .on b{animation:none}}"
].join("\n");document.head.appendChild(css);

/* ---------- Journey: full-screen photo steps that move on their own ---------- */
var jny=q("#sv-jny"),rid=q("#sv-rid"),go=noop;
if(jny){
  var box=document.createElement("div");
  box.innerHTML='<h3>How to ride with us</h3><p class="lead" style="font-size:16px">Every trip, in this order.</p>'+
   '<div class="rj" role="group" aria-label="How to ride, step by step"><div class="rj-t" tabindex="0">'+RIDE.map(function(s,i){return'<section aria-label="Step '+(i+1)+' of '+RIDE.length+'">'+pic(i)+'<div><small>Step '+(i+1)+" of "+RIDE.length+"</small><h3>"+esc(s[0])+"</h3><p>"+esc(s[1])+"</p></div></section>"}).join("")+
   '</div><div class="rj-c"><button class="n" data-g="b" type="button">Back</button><div class="rj-b">'+RIDE.map(function(s,i){return'<button type="button" data-i="'+i+'" aria-label="Step '+(i+1)+": "+esc(s[0])+'"><i><b></b></i></button>'}).join("")+'</div><button class="n p" data-g="p" type="button">Play</button><button class="n" data-g="n" type="button">Next</button></div></div>'+
   '<a class="btn g" style="margin-top:16px" href="https://tinyurl.com/SutherlandTransportMap" target="_blank" rel="noopener">Open the live map</a>';
  jny.appendChild(box);
  var rj=q(".rj",box),tr=q(".rj-t",box),at=0,on=false,tm=0;
  var mark=function(){qa("section",tr).forEach(function(s,i){s.classList.toggle("now",i===at)});qa(".rj-b button",rj).forEach(function(b,i){b.className=i<at?"dn":i===at?"on":"";if(i===at)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")});q('[data-g=b]',rj).disabled=at===0;q('[data-g=n]',rj).disabled=at===RIDE.length-1};
  var arm=function(){clearTimeout(tm);if(on)tm=setTimeout(function(){if(!tr.offsetParent)return play(false);if(at===RIDE.length-1)return play(false);go(at+1)},5500)};
  var play=function(v){on=v;rj.classList.toggle("play",v);q('[data-g=p]',rj).textContent=v?"Pause":"Play";arm()};
  go=function(i){at=Math.max(0,Math.min(RIDE.length-1,i));tr.scrollTo({left:at*tr.clientWidth,behavior:still?"auto":"smooth"});mark();arm()};
  var sc=0;tr.addEventListener("scroll",function(){clearTimeout(sc);sc=setTimeout(function(){var i=Math.round(tr.scrollLeft/(tr.clientWidth||1));if(i!==at){at=i;mark();arm()}},140)},{passive:true});
  rj.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    if(b.dataset.i!=null){go(+b.dataset.i);return}
    if(b.dataset.g==="p"){if(!on&&at===RIDE.length-1)go(0);play(!on)}else{play(false);go(at+(b.dataset.g==="n"?1:-1))}});
  tr.addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();play(false);go(at+(e.key==="ArrowRight"?1:-1))}});
  addEventListener("resize",function(){tr.scrollLeft=at*tr.clientWidth});
  mark();
  if(window.IntersectionObserver&&!still){var first=true;new IntersectionObserver(function(x){if(x[0].isIntersecting){if(first){first=false;go(0);play(true)}}else if(on)play(false)},{threshold:.5}).observe(rj)}
}
/* ---------- How to ride: the same steps as a timeline; tap one to open it in Journey ---------- */
if(rid){
  var ol=document.createElement("ol");ol.className="rl2";
  ol.innerHTML=RIDE.map(function(s,i){return'<li><button type="button" data-i="'+i+'"><span class="im">'+pic(i)+'<em>'+(i+1)+'</em></span><span><b>'+esc(s[0])+'</b><span class="d">'+esc(s[1])+"</span></span></button></li>"}).join("");
  var old=q("#rL");old.parentNode.insertBefore(ol,old);
  ol.addEventListener("click",function(e){var b=e.target.closest("button");if(!b||typeof SUB!=="function")return;SUB("jny");setTimeout(function(){go(+b.dataset.i);q("#sv-jny").scrollIntoView({block:"start",behavior:still?"auto":"smooth"})},60)});
  /* trip signs in the order they appear during a trip */
  var WH={cancel:"Once you have a TSID",call:"60 min before pickup",cab:"30 min before pickup",sos:"While you ride",deboard:"At your destination",home:"After drop-off"};
  qa(".sgs-sign",rid).forEach(function(c){var b=q("button[data-k]",c),t=b&&WH[b.dataset.k];if(!t)return;var w=document.createElement("span");w.className="wh";w.textContent=t;c.insertBefore(w,c.firstChild)});
}

/* ---------- Feedback and Refund: three photos that move on their own ---------- */
var PA='<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',PL='<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>';
/* real photographs, free to use under the Unsplash License, served from Unsplash */
function photo(id){return"https://images.unsplash.com/photo-"+id+"?w="+(innerWidth<700?800:1100)+"&h="+(innerWidth<700?450:619)+"&fit=crop&crop=faces&q=70&auto=format"}
function slider(host,caps,label,ids){
  var old=host&&q(".ill",host);if(!old)return;
  var d=document.createElement("div");d.className="sl3";d.setAttribute("role","group");d.setAttribute("aria-label",label);
  d.innerHTML='<div class="tr" dir="ltr">'+caps.map(function(c,i){return'<figure><img loading="lazy" decoding="async" src="'+photo(ids[i])+'" alt="" onerror="this.remove()"><figcaption>'+c+"</figcaption></figure>"}).join("")+'</div><button type="button"></button>';
  old.replaceWith(d);
  var t=q(".tr",d),b=q("button",d),run=!still,paint=function(){b.innerHTML=run?PA:PL;b.setAttribute("aria-label",run?"Pause the photos":"Play the photos")};
  b.onclick=function(){run=!run;paint()};paint();
  setInterval(function(){if(!run||!d.offsetParent||document.hidden||d.matches(":focus-within"))return;var n=(Math.round(t.scrollLeft/t.clientWidth)+1)%caps.length;t.scrollTo({left:n*t.clientWidth,behavior:"smooth"})},4500);
}
slider(q("#pf"),["Your voice reaches us","Tell us what happened","We reply within 48 hours"],"Feedback photos",["1758518730784-134ce04ab48e","1713947506179-baa795d9c893","1762341114881-669da93fef88"]);
slider(q("#pr"),["Cab late, or never came?","Send your request within 7 days","Follow it on this page"],"Refund photos",["1713947505562-299114c58523","1762341122183-378b8b0238e6","1762341119683-33bd66cb7a5d"]);

/* ---------- chat: reactions, read receipts, unread badge ---------- */
var EM=["❤️","👍","👎","😂","‼️","❓"],NM=["Love","Like","Dislike","Laugh","Emphasise","Question"],cH=q("#cH"),state={seen:0,reacts:[]};
function hhmm(t){return new Date(t).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Africa/Cairo"})}
function deco(){
  var by={};state.reacts.forEach(function(r){(by[r.row]=by[r.row]||[]).push(r.e)});
  qa(".bub[data-r]",cH).forEach(function(b){var l=by[b.dataset.r],o=q(".rx",b),t=l?l.join(""):"";
    if(!b.hasAttribute("tabindex")){b.tabIndex=0;b.title="Tap to react"}
    if((o?o.textContent:"")===t)return;if(o)o.remove();b.classList.toggle("hasrx",!!t);if(t){o=document.createElement("span");o.className="rx";o.textContent=t;b.appendChild(o)}});
  var mine=qa(".bub.me[data-r]",cH),m=mine[mine.length-1],r=q(".rdl",cH);
  if(!m){if(r)r.remove();return}
  var tx=+m.dataset.r<=state.seen?"Read"+(state.seenAt?" "+hhmm(state.seenAt):""):"Delivered";
  if(!r){r=document.createElement("div");r.className="rdl"}
  if(r.textContent!==tx)r.textContent=tx;if(m.nextSibling!==r)m.after(r);
}
function badge(n){var b=q('nav button[data-t="help"]');if(!b)return;var e=q(".hb",b);if(!n){if(e)e.remove();return}if(!e){if(getComputedStyle(b).position==="static")b.style.position="relative";e=document.createElement("span");e.className="hb";b.appendChild(e)}e.textContent=n>9?"9+":n;e.setAttribute("aria-label",n+" new messages")}
function meta(){if(!window.cr||!window.me||document.hidden)return;var open=tab==="help";
  callD("meta",open&&window.last?{read:last}:{}).then(function(r){state=r;badge(open?0:r.unread);
  var ls=q("#v-help .mh span");if(ls&&r.last){var on=Date.now()-new Date(r.last).getTime()<12e4,same=new Date(r.last).toDateString()===new Date().toDateString();ls.textContent=on?"Online now":"Last seen "+(same?"":new Date(r.last).toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"Africa/Cairo"})+" ")+hhmm(r.last)}if(open)deco()}).catch(noop)}
setInterval(function(){if(tab==="help")meta()},6000);setInterval(function(){if(tab!=="help")meta()},25000);setTimeout(meta,3500);
if(cH){
  new MutationObserver(function(l){if(l.some(function(m){return[].some.call(m.addedNodes,function(n){return n.classList&&n.classList.contains("bub")})}))deco()}).observe(cH,{childList:true});
  var tray=function(b){var o=q(".tbk");if(o){var same=o.parentNode===b;o.remove();if(same)return}
    var cur=(state.reacts.filter(function(r){return r.mine&&String(r.row)===b.dataset.r})[0]||{}).e;
    var t=document.createElement("div");t.className="tbk";t.setAttribute("role","menu");t.innerHTML=EM.map(function(e,i){return'<button type="button" role="menuitem" aria-label="'+NM[i]+'" class="'+(e===cur?"on":"")+'" data-e="'+e+'">'+e+"</button>"}).join("");b.appendChild(t);
    t.onclick=function(x){x.stopPropagation();var k=x.target.closest("button");if(!k)return;var e=k.dataset.e===cur?"":k.dataset.e;t.remove();b.focus();callD("react",{row:+b.dataset.r,e:e}).then(meta).catch(function(er){var m=q("#cM");if(m){m.textContent=er.message;m.className="msg"}})}};
  cH.addEventListener("click",function(e){if(e.target.closest("a,button,img"))return;var b=e.target.closest(".bub[data-r]");if(b)tray(b)});
  cH.addEventListener("keydown",function(e){var b=e.target;if(e.key==="Enter"&&b.matches&&b.matches(".bub[data-r]")){e.preventDefault();tray(b);var f=q(".tbk button",b);if(f)f.focus()}else if(e.key==="Escape"){var o=q(".tbk");if(o){b=o.parentNode;o.remove();b.focus()}}});
  document.addEventListener("click",function(e){var o=q(".tbk");if(o&&!o.parentNode.contains(e.target))o.remove()});
}

/* ---------- video call to the Logistics team ---------- */
var pg=q("#pcGo"),V=window.SGSCall;
if(pg&&V){
  var vb=document.createElement("button");vb.type="button";vb.className="pc-go vid";vb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="13" height="12" rx="3"/><path d="M15 11l7-4v10l-7-4z"/></svg>Video';pg.after(vb);
  var t2=q(".pc-card .tx b");if(t2)t2.textContent="Call the team over Wi-Fi";
  vb.onclick=function(){if(!window.cr)return;if(V.active()){V.show();return}var code=V.code();vb.disabled=true;
    api("supportSend",[{login:cr.login,pin:cr.pin,text:V.text("I'd like to talk on a video call.",code),img:"",after:window.last||0}]).then(function(){vb.disabled=false;
      V.open({room:code,video:true,title:"Logistics team",me:{id:me.id,name:me.name},waitText:"Calling the Logistics team… They see your call in their chat. If nobody joins in a few minutes, message us here or call 01000094944."});
      if(typeof loadChat==="function")setTimeout(loadChat,400)}).catch(function(x){vb.disabled=false;var m=q("#cM");if(m){m.textContent=x.message;m.className="msg"}})};
}
/* ---------- my tasks, on Home: given by the Logistics team ---------- */
var hm=q("#v-home"),tkB=null;
function callG(fn,o,w){var x={login:cr.login,pin:cr.pin};for(var k in o)x[k]=o[k];return fetch(U+"/rest/v1/rpc/sgs_call_"+(w||"g"),{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({fn:fn,a:[x]})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"Something went wrong.");return j})})}
function tasks(){if(!window.cr||!hm)return;callG("myTasks").then(function(r){
  if(!r.items.length){if(tkB)tkB.remove();tkB=null;return}
  if(!tkB){tkB=document.createElement("div");tkB.id="tasks";tkB.className="sec";var a=q(".stats",hm);a?a.before(tkB):hm.appendChild(tkB);
    tkB.onclick=function(e){var b=e.target.closest("button");if(!b)return;var on=b.getAttribute("aria-checked")!=="true";b.setAttribute("aria-checked",String(on));callG("myTaskSet",{id:+b.dataset.id,status:on?"Done":"To do"}).then(tasks).catch(function(){b.setAttribute("aria-checked",String(!on))})}}
  var day=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Cairo"}).format(new Date());
  tkB.innerHTML="<h3>My tasks</h3>"+r.items.map(function(t){var d=t.status==="Done";return'<button type="button" class="tkr" role="checkbox" aria-checked="'+d+'" data-id="'+t.id+'"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>'+esc(t.title)+"</b>"+(t.note?"<em>"+esc(t.note)+"</em>":"")+"<em>From "+esc(t.by)+(t.due?", "+(t.due<day&&!d?"late since ":"by ")+new Date(t.due+"T12:00:00Z").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}):"")+(t.urgent&&!d?", urgent":"")+"</em></span></button>"}).join("")}).catch(noop)}
var tcs=document.createElement("style");tcs.textContent=".tkr{display:flex;gap:14px;align-items:flex-start;width:100%;margin-top:10px;padding:14px;border:1px solid var(--line);border-radius:20px;background:rgba(142,209,252,.08);color:var(--ink);font:inherit;text-align:left;cursor:pointer;transition:transform .25s}.tkr:active{transform:scale(.98)}.tkr i{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid var(--soft);display:grid;place-items:center;transition:background .3s}.tkr svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .35s}.tkr[aria-checked=true] i{background:#1E8E3E;border-color:#1E8E3E}.tkr[aria-checked=true] svg{stroke-dashoffset:0}.tkr b{display:block;font-size:17px;line-height:1.35}.tkr[aria-checked=true] b{text-decoration:line-through;color:var(--soft)}.tkr em{display:block;font-style:normal;font-size:15px;color:var(--soft);margin-top:2px}.tkr:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}";document.head.appendChild(tcs);
var os=window.show;window.show=function(t){os(t);if(t==="home")tasks()};
if(window.cr)tasks();var soB=q("#so");if(soB)soB.addEventListener("click",function(){if(tkB)tkB.remove();tkB=null});
/* an alert about a new message opens the chat */
/* the owner reset this PIN: choose your own before going on */
function ownPin(u,p){var o=document.getElementById("npO");if(o)o.remove();if(!u||!u.start)return;
  o=document.createElement("div");o.id="npO";o.style.cssText="position:fixed;inset:0;z-index:9400;display:grid;place-items:center;padding:16px;background:rgba(8,7,30,.8);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)";
  o.innerHTML='<form role="dialog" aria-modal="true" aria-labelledby="npH" autocomplete="off" style="width:min(420px,100%);padding:26px 22px;border-radius:30px;background:#1D1A52;color:#F7F6FB;font-family:inherit"><h2 id="npH" style="margin:0 0 8px;font-size:24px;color:inherit">Choose your own PIN</h2><p style="margin:0 0 16px;color:#C9C6E6;font-size:16px;line-height:1.45">You signed in with a starting PIN. Choose a new one that only you know.</p>'+[["a","New PIN, 4 to 8 digits"],["b","Write it again"]].map(function(x){return'<label style="display:block;margin:0 0 14px;font-size:15px;color:#C9C6E6">'+x[1]+'<input name="'+x[0]+'" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" autocomplete="new-password" required style="display:block;width:100%;box-sizing:border-box;min-height:50px;margin-top:6px;padding:0 14px;border:1px solid #4A4690;border-radius:14px;background:#12103A;color:#F7F6FB;font:inherit;font-size:18px"></label>'}).join("")+'<p role="alert" style="margin:0 0 10px;color:#FFB3AD;font-size:15px"></p><button style="width:100%;min-height:50px;border:0;border-radius:999px;background:#D6206E;color:#fff;font:inherit;font-weight:650;font-size:17px">Save my PIN</button><button type="button" style="width:100%;min-height:48px;margin-top:6px;border:0;background:none;color:#C9C6E6;font:inherit;font-size:16px">Sign out</button></form>';
  document.body.appendChild(o);var f=o.firstChild,m=f.querySelector("[role=alert]"),bs=f.querySelectorAll("button");setTimeout(function(){f.elements.a.focus()},60);
  bs[1].onclick=function(){o.remove();document.getElementById("so").click()};
  o.onkeydown=function(e){if(e.key!=="Tab")return;var z=document.activeElement;if(e.shiftKey&&z===f.elements.a){e.preventDefault();bs[1].focus()}else if(!e.shiftKey&&z===bs[1]){e.preventDefault();f.elements.a.focus()}};
  f.onsubmit=function(e){e.preventDefault();var n=f.elements.a.value;m.textContent="";if(n!==f.elements.b.value){m.textContent="The two PINs are not the same.";return}bs[0].disabled=true;var used=cr.pin;
    callG("myPin",{npin:n,pin:used},"h").then(function(){u.start=false;if(window.me)me.start=false;o.remove();if(String(used).indexOf("tok:")!==0)window.enter(u,n);else if(typeof save==="function")save()}).catch(function(x){bs[0].disabled=false;m.textContent=x.message})}}
var oe=window.enter;if(typeof oe==="function")window.enter=function(u,p){oe(u,p);ownPin(u,p);if(location.hash==="#help")show("help");setTimeout(meta,800)};
if(location.hash==="#help"&&window.cr)show("help");
})();
