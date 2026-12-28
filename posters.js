/* SGS Logistics Egypt: ten auto-playing transport posters, drawn from the SMART Transport app screens */
(function(){
"use strict";
var hero=document.querySelector("header.hero");if(!hero)return;

/* ---------- SMART app screen pieces (sample screens) ---------- */
var LOGO='<img class="sx-logo" src="img/4.png" alt="">',SUTH='<img class="sx-suth" src="https://www.sutherlandglobal.com/wp-content/uploads/sites/2/2023/08/sutherland-logo.png" alt="">';
var top='<div class="sx-top"><span class="sx-pill">'+LOGO+'</span></div>';
function scr(inner){return'<div class="sx-phone" aria-hidden="true"><div class="sx-screen"><i class="sx-notch"></i>'+inner+'<div class="sx-foot">'+SUTH+'</div></div></div>'}
var star='<svg viewBox="0 0 46 46"><polygon points="23,2 29,17 45,17 32,27 37,43 23,33 9,43 14,27 1,17 17,17"/></svg>';
/* the real SMART app signs, from signs.js */
function sg(k,c){return window.SGSign?'<i class="sx-sg '+(c||"")+'">'+SGSign.svg(k)+"</i>":""}
var FBK='<i class="sx-sg"><svg viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#fff"/><path d="M92 118h328q34 0 34 34v168q0 34-34 34H250l-88 76v-76H92q-34 0-34-34V152q0-34 34-34z" fill="#2C7BE5"/><path d="M256 150l25 54 59 7-44 40 12 58-52-29-52 29 12-58-44-40 59-7z" fill="#FFC93C"/></svg></i>';
var S={
login:scr('<div class="sx-login"><p class="sx-word">'+LOGO+'</p><p class="sx-in">SE + ID number</p><p class="sx-in">ID number</p><p class="sx-link">Forgot Password?</p><p class="sx-btn">Sign In</p></div>'),
board:scr(top+'<p class="sx-hi rw">'+sg("board","sm")+'Today\'s trip</p><div class="sx-card"><p class="sx-k">Pickup</p><p class="sx-v">07:30</p><p class="sx-k">Vehicle</p><p class="sx-v sm">Reg. no.</p><p class="sx-k">Show</p><p class="sx-v sm">Your Sutherland ID</p></div><p class="sx-btn go">Board</p>'),
call:scr(top+'<p class="sx-hi">Your cab</p><div class="sx-tiles"><div class="sx-tile on">'+sg("call")+'<span>IVR call</span></div><div class="sx-tile">'+sg("cab")+'<span>Where is My Cab</span></div><div class="sx-tile">'+sg("cancel")+'<span>Trip Cancellation</span></div><div class="sx-tile">'+FBK+'<span>Feedback</span></div></div><p class="sx-note">IVR shows 60 minutes before pickup, once a cab is allocated.</p>'),
cab:scr(top+'<p class="sx-hi rw">'+sg("cab","sm")+'Where is My Cab</p><div class="sx-map"><svg viewBox="0 0 200 180"><path d="M0 40H200M0 100H200M0 150H200M50 0V180M120 0V180M170 0V180" stroke="#E3E8F0" stroke-width="6"/><path class="sx-route" d="M20 160L50 100L120 100L120 40L180 20" fill="none" stroke="#29B6F6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle class="sx-cab" r="9" fill="#D6206E"><animateMotion dur="6s" repeatCount="indefinite" path="M20 160L50 100L120 100L120 40L180 20"/></circle><circle cx="180" cy="20" r="7" fill="#1FD14B"/></svg></div><p class="sx-note">Active 30 minutes before your first pickup.</p>'),
cancel:scr(top+'<div class="sx-menu"><p class="sx-mh">Emp ID</p><p>Home</p><p>Profile</p><p>View Roster</p><p class="hl rw">'+sg("cancel","xs")+'Route Cancellation</p><p>Rate Us</p><p>Tag Geocode</p><p>Travel Preference</p><p>Logout</p></div>'),
geo:scr(top+'<p class="sx-hi">Tag Geocode</p><div class="sx-map"><svg viewBox="0 0 200 180"><path d="M0 50H200M0 120H200M60 0V180M150 0V180" stroke="#E3E8F0" stroke-width="7"/><path d="M100 46c-15 0-26 11-26 25 0 19 26 45 26 45s26-26 26-45c0-14-11-25-26-25z" fill="#D6206E"/><circle cx="100" cy="71" r="9" fill="#fff"/></svg></div><p class="sx-in">Choose the nearest point</p><p class="sx-btn">Save</p>'),
rate:scr(top+'<div class="sx-pop"><p class="sx-ph">How was your last trip?</p><div class="sx-kv"><span>Trip type</span><b>Drop</b></div><div class="sx-kv"><span>Vehicle</span><b>Reg. no.</b></div><div class="sx-stars">'+star+star+star+star+star+'</div><p class="sx-ok">Excellent</p><p class="sx-in">Leave your comment</p><p class="sx-btn">Submit</p></div>'),
panic:scr(top+'<p class="sx-hi">On board</p><div class="sx-sos">'+sg("sos","big")+'</div><div class="sx-tiles"><div class="sx-tile">'+sg("deboard")+'<span>De-Board</span></div><div class="sx-tile on">'+sg("home")+'<span>Safe Reach Home</span></div></div>'),
rules:scr(top+'<p class="sx-hi">In the car</p><ul class="sx-no"><li>No smoking</li><li>No food or drinks</li><li>No rubbish</li><li>No personal favours</li><li>No personal questions</li><li>Trip numbers only</li></ul>'),
feed:scr(top+'<p class="sx-hi">Feedback</p><div class="sx-seg"><span>Suggestion</span><span class="on">Complaint</span><span>Appreciation</span></div><p class="sx-in">Category</p><p class="sx-in">Sub-category</p><p class="sx-in tall">Tell us what happened</p><p class="sx-btn">Submit</p>')
};

/* ---------- the ten posters ---------- */
var P=[
{t:"Sign in.",c:"Get started",l:"User name: SE + your ID number. Password: your ID number.",b:"Get the app",h:"portal.html?guest=1",s:"login",g:"linear-gradient(150deg,#8ED1FC 0%,#4FA7E8 55%,#2C5FB8 100%)"},
{t:"Board.",c:"Every trip",l:"Show your Sutherland ID, then press Board in the app.",b:"Watch the sessions",h:"inductions.html",s:"board",g:"linear-gradient(150deg,#FF5C9A 0%,#D6206E 50%,#7A1446 100%)"},
{t:"15 min.",c:"Before pickup",l:"Call the vendor team 15 minutes before the trip starts.",b:"How to ride",h:"portal.html?guest=1",s:"call",g:"linear-gradient(150deg,#FFC46B 0%,#F08A3E 55%,#B8471F 100%)"},
{t:"Track it.",c:"Live cab",l:"Where is My Cab opens 30 minutes before your first pickup.",b:"Open the map",h:"map.html",s:"cab",g:"linear-gradient(150deg,#3A3489 0%,#24215A 55%,#0F0E2D 100%)"},
{t:"Cancel early.",c:"Cancellations",l:"A pickup 6 hours before your shift. A drop 2 hours before it ends.",b:"Trip rules",h:"portal.html?guest=1",s:"cancel",g:"linear-gradient(150deg,#B9A2F0 0%,#7B5BD6 55%,#3E2A8C 100%)"},
{t:"Pin home.",c:"Your address",l:"Update your address, then tag your geocode so the cab finds you.",b:"Set my profile",h:"portal.html",s:"geo",g:"linear-gradient(150deg,#6FE3C1 0%,#1FA88A 55%,#0B5B57 100%)"},
{t:"Rate it.",c:"After every ride",l:"Tap the stars, add a comment, Submit. We read every one.",b:"See how",h:"portal.html?guest=1",s:"rate",g:"linear-gradient(150deg,#C9F27A 0%,#58C35A 55%,#1E7A3E 100%)"},
{t:"Safe home.",c:"Safety",l:"Panic button from boarding to drop. Press Safe Reach Home when you arrive.",b:"Call 01000094944",h:"tel:01000094944",s:"panic",g:"linear-gradient(150deg,#FF8A7A 0%,#E0393E 55%,#7E1424 100%)"},
{t:"Keep it clean.",c:"In the car",l:"No smoking, food, rubbish or personal favours. For riders and the vendor team.",b:"Read the rules",h:"portal.html?guest=1",s:"rules",g:"linear-gradient(150deg,#5FD0F0 0%,#1C8FB8 55%,#0B4A6E 100%)"},
{t:"48 hours.",c:"Feedback",l:"Report anything in the app within 48 hours. Pick a category and subject.",b:"Contact us",h:"portal.html?guest=1#contact",s:"feed",g:"linear-gradient(150deg,#F7A8D8 0%,#B44AA8 55%,#4E1F6E 100%)"}
];

/* ---------- styles ---------- */
var css=document.createElement("style");
css.textContent=[
".px{position:relative;z-index:2;padding:34px 0 10px;overflow:hidden}",
".px-h{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}",
".px-track{display:flex;gap:14px;transition:transform .9s cubic-bezier(.65,0,.25,1);will-change:transform}",
".px-s{position:relative;flex:0 0 var(--pw);aspect-ratio:1240/660;border-radius:6px;overflow:hidden;color:#fff;isolation:isolate;transition:filter .6s}",
".px-s:not(.on){filter:brightness(.55) saturate(.8)}",
".px-s::before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(120% 80% at 85% 10%,rgba(255,255,255,.28),transparent 55%),radial-gradient(90% 70% at 10% 100%,rgba(0,0,0,.35),transparent 60%)}",
".px-s::after{content:'';position:absolute;inset:0;z-index:-1;opacity:.18;background-image:radial-gradient(rgba(255,255,255,.5) 1px,transparent 1.4px);background-size:22px 22px;mask-image:linear-gradient(90deg,#000,transparent 70%)}",
".px-t{position:absolute;left:7%;top:50%;transform:translateY(-58%);margin:0;max-width:58%;font:900 clamp(46px,9.2vw,148px)/.86 var(--font,system-ui);letter-spacing:-.055em;text-shadow:0 10px 40px rgba(0,0,0,.18)}",
".px-s.on .px-t{animation:pxt 1.1s cubic-bezier(.2,.8,.2,1) both}",
"@keyframes pxt{from{opacity:0;transform:translateY(-50%) scale(.94);filter:blur(6px)}to{opacity:1;transform:translateY(-58%)}}",
".px-brand{position:absolute;right:4%;top:6%;font:800 clamp(16px,2.1vw,30px)/1 var(--font,system-ui);letter-spacing:.06em}",
".px-brand small{display:block;font-size:.42em;letter-spacing:.32em;font-weight:700;opacity:.85;margin-top:4px}",
".px-foot{position:absolute;left:5.6%;bottom:7%;right:40%;display:flex;align-items:center;gap:18px;flex-wrap:wrap}",
".px-cta{display:inline-flex;align-items:center;padding:12px 22px;border-radius:999px;background:#fff;color:#16143F;font:600 16px/1 var(--font,system-ui);white-space:nowrap;transition:transform .2s}",
".px-cta:hover{transform:scale(1.04)}.px-cta:focus-visible,.px-ctl button:focus-visible{outline:3px solid #8ED1FC;outline-offset:3px}",
".px-line{font:500 clamp(14px,1.45vw,19px)/1.35 var(--font,system-ui);text-shadow:0 1px 10px rgba(0,0,0,.25);flex:1 1 220px}",
".px-line b{font-weight:700}",
".px-ctl{display:flex;justify-content:center;align-items:center;gap:14px;margin-top:16px}",
".px-dots{display:flex;gap:8px}",
".px-dots button{width:8px;height:8px;padding:0;border:0;border-radius:999px;background:rgba(255,255,255,.3);cursor:pointer;transition:width .4s,background .3s}",
".px-dots button.on{width:34px;background:#fff}",
".px-ctl .px-b{width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;cursor:pointer;display:grid;place-items:center;padding:0}",
".px-ctl svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}",
".px-sample{text-align:center;color:var(--muted-2,#8389b0);font-size:12px;margin-top:8px}",
/* phone + SMART screens */
".sx-phone{position:absolute;right:7%;bottom:-6%;width:clamp(150px,22%,270px);aspect-ratio:9/18.5;border-radius:34px;background:#0d0d14;padding:9px;box-shadow:0 30px 60px -20px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.12) inset;transform:rotate(6deg)}",
".px-s.on .sx-phone{animation:pxp 1.2s .15s cubic-bezier(.2,.8,.2,1) both}",
"@keyframes pxp{from{opacity:0;transform:translateY(40px) rotate(10deg)}to{opacity:1;transform:rotate(6deg)}}",
".sx-screen{position:relative;height:100%;border-radius:26px;background:#F4F7FB;color:#1C2B3A;overflow:hidden;font:500 clamp(8px,.9vw,12px)/1.3 system-ui,sans-serif;display:flex;flex-direction:column;gap:6%;padding-bottom:8%}",
".sx-notch{position:absolute;top:6px;left:50%;width:34%;height:14px;margin-left:-17%;border-radius:10px;background:#0d0d14}",
".sx-top{background:linear-gradient(180deg,#1E88E5,#29B6F6);color:#fff;padding:26px 10px 8px}",
".sx-pill{display:inline-flex;background:#fff;border-radius:7px;padding:3px 6px}.sx-pill img{height:1.6em;display:block}",
".sx-word img{height:4em;max-width:86%}",
".sx-foot{margin-top:auto;display:flex;justify-content:center;padding:0 10px}.sx-suth{height:1.3em;filter:brightness(0) opacity(.55)}",
".px-brand img{height:clamp(22px,3vw,40px);display:block;background:#fff;border-radius:10px;padding:6px 10px;box-shadow:0 8px 24px -10px rgba(0,0,0,.4)}",
".sx-hi{margin:0 12px;font-weight:700;font-size:1.25em}",
".sx-card{margin:0 12px;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,.06)}",
".sx-k{margin:0;color:#7A8899;font-size:.85em}.sx-v{margin:0 0 6px;font-weight:800;font-size:1.6em}.sx-v.sm{font-size:1.05em;font-weight:700}",
".sx-btn{margin:0 12px;background:#29B6F6;color:#fff;text-align:center;font-weight:700;padding:9px;border-radius:9px}",
".sx-btn.go{background:#1FD14B}",
".sx-in{margin:0 12px;background:#fff;border:1.5px solid #E3E8F0;border-radius:8px;padding:8px 10px;color:#7A8899}",
".sx-in.tall{padding-bottom:28px}",
".sx-link{margin:0 12px;color:#29B6F6;text-align:right;font-weight:600}",
".sx-login{display:flex;flex-direction:column;gap:7%;padding-top:30%;height:100%}",
".sx-word{margin:0;text-align:center;color:#29B6F6;font-weight:900;font-size:2.4em;letter-spacing:.12em}",
".sx-sub{margin:-6% 0 4%;text-align:center;letter-spacing:.4em;color:#7A8899;font-weight:700}",
".sx-tiles{margin:0 12px;display:grid;grid-template-columns:1fr 1fr;gap:8px}",
".sx-tile{background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:6px;font-weight:600;box-shadow:0 2px 8px rgba(0,0,0,.05)}",
".sx-tile.on{outline:2.5px solid #1FD14B}",
".sx-sg{display:block;width:3.4em;height:3.4em}.sx-sg svg{display:block;width:100%;height:100%}.sx-sg.sm{width:2.6em;height:2.6em;flex:none}.sx-sg.xs{width:1.9em;height:1.9em;flex:none}.sx-sg.big{width:56%;height:auto;margin:0 auto}.rw{display:flex!important;align-items:center;gap:.5em}.sx-sos .sx-sg{animation:sxr 1.6s ease-in-out infinite}",
".px-sign{position:absolute;z-index:2;left:clamp(22px,7%,90px);top:clamp(14px,4.5%,34px);width:clamp(50px,7.4vw,96px);filter:drop-shadow(0 16px 26px rgba(0,0,0,.35))}.px-sign svg{display:block;width:100%;height:auto}.px-s.on .px-sign{animation:pxsg .9s .25s cubic-bezier(.2,1.3,.4,1) both}@keyframes pxsg{from{opacity:0;transform:scale(.5) rotate(-12deg)}to{opacity:1;transform:none}}",
"@media(max-width:760px){.px-sign{top:34%;left:6%;width:64px}}",
"@media(prefers-reduced-motion:reduce){.px-s.on .px-sign,.sx-sos .sx-sg{animation:none}}",
".sx-ic{width:26px;height:26px;border-radius:8px;background:#29B6F6;display:block}",
".sx-ic.ph{background:#1FD14B url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23fff' d='M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z'/%3E%3C/svg%3E\") center/60% no-repeat}",
".sx-tile.on .sx-ic{animation:sxr 1.4s ease-in-out infinite}",
"@keyframes sxr{50%{transform:scale(1.15) rotate(-8deg)}}",
".sx-note{margin:0 12px;color:#7A8899;font-size:.9em}",
".sx-map{margin:0 12px;background:#fff;border-radius:12px;overflow:hidden}.sx-map svg{display:block;width:100%}",
".sx-menu{margin:0;padding:0 0 0 12px;display:flex;flex-direction:column;gap:2px;background:#fff;flex:1}",
".sx-menu p{margin:0;padding:6px 8px;border-radius:8px 0 0 8px}.sx-menu .sx-mh{font-weight:800;color:#29B6F6;padding-top:10px}",
".sx-menu .hl{background:#29B6F6;color:#fff;font-weight:700}",
".sx-pop{margin:4% 10px 0;background:#fff;border-radius:12px;padding:12px 0;display:flex;flex-direction:column;gap:7px;box-shadow:0 8px 20px rgba(0,0,0,.12)}",
".sx-ph{margin:0 12px;font-weight:800;font-size:1.1em}.sx-kv{display:flex;justify-content:space-between;margin:0 12px;color:#7A8899}.sx-kv b{color:#1C2B3A}",
".sx-stars{display:flex;justify-content:center;gap:4px;margin:4px 12px}.sx-stars svg{width:18%;fill:#1FD14B}",
".px-s.on .sx-stars svg{animation:sxs .5s cubic-bezier(.34,1.56,.64,1) both}",
".sx-stars svg:nth-child(2){animation-delay:.6s!important}.sx-stars svg:nth-child(3){animation-delay:.75s!important}.sx-stars svg:nth-child(4){animation-delay:.9s!important}.sx-stars svg:nth-child(5){animation-delay:1.05s!important}.sx-stars svg:nth-child(1){animation-delay:.45s!important}",
"@keyframes sxs{from{transform:scale(0)}to{transform:none}}",
".sx-ok{margin:0;text-align:center;color:#1FD14B;font-weight:800}",
".sx-panic{margin:2% auto;width:58%;aspect-ratio:1;border-radius:50%;background:#E53935;display:grid;place-items:center;color:#fff;font-weight:900;font-size:1.5em;letter-spacing:.06em;box-shadow:0 0 0 10px rgba(229,57,53,.18)}",
".px-s.on .sx-panic{animation:sxp 1.8s ease-out infinite}",
"@keyframes sxp{0%{box-shadow:0 0 0 0 rgba(229,57,53,.5)}100%{box-shadow:0 0 0 22px rgba(229,57,53,0)}}",
".sx-no{list-style:none;margin:0 12px;padding:0;display:flex;flex-direction:column;gap:6px}",
".sx-no li{background:#fff;border-radius:8px;padding:7px 8px 7px 30px;position:relative;font-weight:600}",
".sx-no li::before{content:'';position:absolute;left:8px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:#E53935 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M4 4l6 6M10 4l-6 6' stroke='%23fff' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E\") center no-repeat}",
".sx-seg{margin:0 12px;display:flex;background:#E3E8F0;border-radius:8px;padding:2px;font-size:.82em}.sx-seg span{flex:1;text-align:center;padding:6px 0;border-radius:6px}.sx-seg .on{background:#29B6F6;color:#fff;font-weight:700}",
"@media(max-width:760px){",
".px-s{aspect-ratio:4/5}",
".px-t{top:8%;transform:none;max-width:90%;font-size:clamp(38px,12vw,72px)}",
".px-s.on .px-t{animation:none}",
".px-brand{top:auto;bottom:4.5%;right:5%;font-size:15px}",
".px-foot{right:5%;bottom:auto;top:auto;left:6%;bottom:5%;flex-direction:column;align-items:flex-start;gap:10px;max-width:56%}",
".px-line{font-size:13px;flex:none}.px-cta{padding:10px 16px;font-size:14px}",
".sx-phone{width:32%;right:5%;bottom:15%;border-radius:22px;padding:6px}.sx-screen{border-radius:17px;font-size:6.5px}",
"}",
"@media(prefers-reduced-motion:reduce){.px-track{transition:none}.px-s.on .px-t,.px-s.on .sx-phone,.px-s.on .sx-stars svg,.px-s.on .sx-panic,.sx-tile.on .sx-ic{animation:none}}"
].join("\n");
document.head.appendChild(css);

/* ---------- build ---------- */
var sec=document.createElement("section");sec.className="px";sec.setAttribute("aria-roledescription","carousel");sec.setAttribute("aria-label","Ride smart: ten transport tips");
var h='<h2 class="px-h">Ride smart: ten transport tips</h2><div class="px-track" id="pxT">';
P.forEach(function(p,i){
  var ext=p.h.indexOf("tel:")===0;
  h+='<article class="px-s" role="group" aria-roledescription="slide" aria-label="'+(i+1)+' of '+P.length+': '+p.t+'" style="background:'+p.g+'">'+
    '<p class="px-brand" aria-hidden="true"><img src="img/4.png" alt=""></p>'+
    ({board:1,call:1,cab:1,cancel:1,panic:1}[p.s]&&window.SGSign?'<div class="px-sign" aria-hidden="true">'+SGSign.svg(p.s==="panic"?"sos":p.s)+'</div>':'')+
    '<h3 class="px-t">'+p.t+'</h3>'+S[p.s]+
    '<div class="px-foot"><a class="px-cta" href="'+p.h+'"'+(ext?'':' tabindex="-1"')+'>'+p.b+'</a><p class="px-line"><b>'+p.c+'</b> · '+p.l+'</p></div></article>';
});
h+='</div><div class="px-ctl"><button class="px-b" id="pxP" type="button" aria-label="Previous tip"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><div class="px-dots" id="pxD">'+
  P.map(function(p,i){return'<button type="button" aria-label="Tip '+(i+1)+': '+p.t+'"></button>'}).join("")+
  '</div><button class="px-b" id="pxN" type="button" aria-label="Next tip"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>'+
  '<button class="px-b" id="pxA" type="button" aria-label="Pause the slides"><svg viewBox="0 0 24 24" id="pxAi"></svg></button></div>'+
  '<p class="px-sample">Sample SMART app screens. Your own trips and details show in the app.</p>';
sec.innerHTML=h;
hero.parentNode.insertBefore(sec,hero.nextSibling);

var tr=sec.querySelector("#pxT"),sl=[].slice.call(tr.children),dots=[].slice.call(sec.querySelectorAll("#pxD button")),i=0,timer=0;
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,auto=true,hold=false,DELAY=5000;
function size(){var w=sec.clientWidth,pw=w<760?Math.round(w*.86):Math.min(1240,Math.round(w*.8));sec.style.setProperty("--pw",pw+"px");return{w:w,pw:pw}}
function go(n){
  i=(n+P.length)%P.length;var z=size();
  tr.style.transform="translateX("+Math.round((z.w-z.pw)/2-i*(z.pw+14))+"px)";
  sl.forEach(function(s,k){var on=k===i;s.classList.toggle("on",on);s.setAttribute("aria-hidden",on?"false":"true");var a=s.querySelector(".px-cta");a.tabIndex=on?0:-1;
    if(on){/* restart the poster's entrance */var t=s.querySelector(".px-t");t.style.animation="none";void t.offsetWidth;t.style.animation=""}});
  dots.forEach(function(d,k){d.classList.toggle("on",k===i);d.setAttribute("aria-current",k===i?"true":"false")});
  arm();
}
function arm(){clearTimeout(timer);if(auto&&!hold&&!document.hidden)timer=setTimeout(function(){go(i+1)},DELAY)}
function icon(){sec.querySelector("#pxAi").innerHTML=auto?'<path d="M9 5v14M15 5v14"/>':'<path d="M8 5l11 7-11 7z"/>';sec.querySelector("#pxA").setAttribute("aria-label",auto?"Pause the slides":"Play the slides")}
sec.querySelector("#pxP").onclick=function(){go(i-1)};
sec.querySelector("#pxN").onclick=function(){go(i+1)};
sec.querySelector("#pxA").onclick=function(){auto=!auto;icon();arm()};
dots.forEach(function(d,k){d.onclick=function(){go(k)}});
sl.forEach(function(s,k){s.addEventListener("click",function(e){if(k!==i){e.preventDefault();go(k)}})});
/* keeps moving all the time; the pause button stops it */
sec.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){go(i+1)}else if(e.key==="ArrowLeft"){go(i-1)}});
var x0=null;
tr.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;hold=true},{passive:true});
tr.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-x0;hold=false;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));else arm();x0=null});
document.addEventListener("visibilitychange",arm);
window.addEventListener("resize",function(){go(i)});
icon();go(0);
})();
