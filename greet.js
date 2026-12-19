/* SGS Logistics Egypt: a calm spoken greeting with soft bells, festive on special days.
   Home page: played from a button. Portal: once a day, right after someone signs in.
   It never plays by surprise: browsers need a tap first, and the choice to keep it off is remembered.
   FEST: [from, to, greeting]. Dates of Ramadan and the Eids are expected ones; change them when confirmed. */
(function(){
"use strict";
var FEST=[
 ["2026-12-15","2027-01-05","Season's greetings, and a happy new year ahead."],
 ["2027-01-06","2027-01-08","Merry Christmas to everyone celebrating."],
 ["2027-02-08","2027-03-09","Ramadan Kareem."],
 ["2027-03-10","2027-03-13","Eid Mubarak. A happy Eid to you and your family."],
 ["2027-05-03","2027-05-03","Happy Sham El Nessim."],
 ["2027-05-16","2027-05-20","Eid Mubarak. A blessed Eid al-Adha to you and your family."],
 ["2027-12-15","2028-01-05","Season's greetings, and a happy new year ahead."]
];
var syn=window.speechSynthesis||null,AC=window.AudioContext||window.webkitAudioContext,still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function cairo(){var p={};new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});return{d:p.year+"-"+p.month+"-"+p.day,h:+p.hour}}
function fest(){var d=cairo().d;return(FEST.filter(function(f){return d>=f[0]&&d<=f[1]})[0]||[])[2]||""}
function lines(name){var h=cairo().h,g=h>=5&&h<12?"Good morning":h>=12&&h<17?"Good afternoon":"Good evening";return[g+(name?", "+name:"")+".",fest(),"Welcome to Sutherland transport. We wish you a calm and safe ride."].filter(Boolean)}

/* the calmest female English voice on this device */
function voice(){if(!syn)return null;var v=syn.getVoices().filter(function(x){return/^en/i.test(x.lang)}),no=/\b(male|daniel|david|mark|george|guy|ryan|christopher|eric|james|thomas|fred|alex|aaron|arthur|oliver|rishi)\b/i,w=[/(sonia|libby|aria|jenny|emma|ava|michelle|serena|samantha).*(natural|online|neural|premium|enhanced)/i,/google uk english female/i,/serena|samantha|karen|moira|tessa|hazel|zira|aria|jenny|sonia|female/i];
  for(var i=0;i<w.length;i++){var f=v.filter(function(x){return w[i].test(x.name)&&!no.test(x.name)})[0];if(f)return f}return v.filter(function(x){return!no.test(x.name)})[0]||null}

var css=document.createElement("style");css.textContent=[
".gr-b{display:inline-flex;align-items:center;gap:10px;min-height:48px;margin-top:14px;padding:0 20px 0 14px;border:0;border-radius:999px;background:rgba(255,210,122,.16);color:#FFE3AE;font:600 16px/1.2 inherit;font-family:inherit;cursor:pointer}html[data-theme=light] .gr-b{background:#FFF0CF;color:#5E3F00}",
".gr-b svg,.sgr button svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".sgr{position:fixed;z-index:9300;left:50%;top:max(14px,env(safe-area-inset-top));width:min(440px,calc(100% - 24px));transform:translateX(-50%);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:center;padding:18px 14px 18px 22px;border-radius:30px;overflow:hidden;color:#FFF7E6;background:linear-gradient(120deg,#3A1F63,#1D1A52 60%,#14304A);box-shadow:0 30px 70px -24px rgba(0,0,0,.8);font-family:Inter,system-ui,sans-serif}",
".sgr p{position:relative;margin:0;font-size:17px;line-height:1.45}.sgr p span{opacity:.72;transition:opacity .4s}.sgr p span.on{opacity:1}",
".sgr .bt{position:relative;display:flex;gap:6px}.sgr button{width:44px;height:44px;border:0;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);color:#fff;cursor:pointer}",
".sgr i{position:absolute;width:7px;height:7px;border-radius:50%;background:#FFD27A;box-shadow:0 0 14px 3px rgba(255,210,122,.6);animation:grl 3.4s ease-in-out infinite alternate}@keyframes grl{from{opacity:.15;transform:translateY(6px)}to{opacity:.9;transform:none}}",
".sgr button:focus-visible,.gr-b:focus-visible{outline:3px solid #FFD27A;outline-offset:2px}@media(prefers-reduced-motion:reduce){.sgr i{animation:none;opacity:.5}}"
].join("\n");document.head.appendChild(css);

/* soft bells over a warm pad, about eight seconds, quiet under the voice */
function bells(ac){var t0=ac.currentTime+.05,out=ac.createGain(),lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=3200;out.gain.setValueAtTime(0,t0);out.gain.linearRampToValueAtTime(.5,t0+.6);out.gain.setValueAtTime(.5,t0+2.2);out.gain.linearRampToValueAtTime(.2,t0+3);out.gain.setValueAtTime(.2,t0+7);out.gain.linearRampToValueAtTime(0,t0+10);lp.connect(out);out.connect(ac.destination);
  [[130.8,0],[196,0],[261.6,0],[329.6,4],[174.6,4],[220,4]].forEach(function(n){var o=ac.createOscillator(),g=ac.createGain(),s=t0+n[1];o.type="sine";o.frequency.value=n[0];g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.07,s+1.6);g.gain.linearRampToValueAtTime(0,s+6);o.connect(g);g.connect(lp);o.start(s);o.stop(s+6.1)});
  [[784,.2],[988,.75],[1175,1.3],[1568,1.9],[1319,3],[1175,4.1],[988,5.2],[1568,6.4]].forEach(function(n){[[1,.1],[2.76,.025],[5.4,.008]].forEach(function(p){var o=ac.createOscillator(),g=ac.createGain(),s=t0+n[1];o.frequency.value=n[0]*p[0];g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(p[1],s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+2.2/p[0]);o.connect(g);g.connect(lp);o.start(s);o.stop(s+2.4)})});
  return out}

var open=null;
function greet(name){
  if(open)open.end();var L=lines(name),d=document.createElement("div"),ac=null,out=null,dead=false,tm=[];d.className="sgr";d.setAttribute("role","status");
  d.innerHTML=[[12,14],[34,80],[58,10],[78,74],[90,22]].map(function(p,i){return'<i aria-hidden="true" style="left:'+p[0]+"%;top:"+p[1]+"%;animation-delay:-"+i*.7+'s"></i>'}).join("")+"<p></p><div class=\"bt\"><button type=\"button\" class=\"m\" aria-label=\"Keep greetings off\" title=\"Keep greetings off\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6\"/></svg></button><button type=\"button\" class=\"x\" aria-label=\"Close\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button></div>";
  var p=d.querySelector("p"),sp=L.map(function(t,i){var s=document.createElement("span");s.textContent=t;if(i)p.appendChild(document.createTextNode(" "));p.appendChild(s);return s});
  document.body.appendChild(d);if(!still&&d.animate)d.animate([{transform:"translateX(-50%) translateY(-120%)"},{transform:"translateX(-50%)"}],{duration:700,easing:"cubic-bezier(.32,.72,0,1)"});
  function end(){if(dead)return;dead=true;open=null;tm.forEach(clearTimeout);if(syn)syn.cancel();if(out&&ac){out.gain.cancelScheduledValues(ac.currentTime);out.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(function(){ac.close().catch(function(){})},1200)}
    var rm=function(){d.remove()};if(!still&&d.animate){d.animate([{transform:"translateX(-50%)",opacity:1},{transform:"translateX(-50%) translateY(-130%)",opacity:0}],{duration:380,easing:"ease-in",fill:"forwards"}).onfinish=rm}else rm()}
  open={end:end};d.querySelector(".x").onclick=end;d.querySelector(".m").onclick=function(){set("sgs_greet_off","1");end()};
  try{if(AC){ac=new AC();if(ac.resume)ac.resume();out=bells(ac)}}catch(e){}
  function say(i){if(dead)return;if(i>=L.length){tm.push(setTimeout(end,2200));return}sp[i].classList.add("on");
    var v=voice(),next=function(){if(!went){went=true;clearTimeout(g);tm.push(setTimeout(function(){say(i+1)},420))}},went=false,g=setTimeout(next,syn&&v?9000:2400);tm.push(g);
    if(syn&&v){var u=new SpeechSynthesisUtterance(L[i]);u.voice=v;u.lang=v.lang;u.rate=.84;u.pitch=1.02;u.volume=.95;u.onend=next;u.onerror=function(){setTimeout(next,1800)};syn.speak(u)}}
  tm.push(setTimeout(function(){say(0)},1500));
}
window.SGSGreet=greet;if(syn)syn.getVoices();

/* home page: a button under the sign-in buttons */
var act=document.querySelector(".hero-actions");
if(act){var b=document.createElement("button");b.type="button";b.className="gr-b";b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4M12 3v2"/></svg>'+(fest()?"Hear our season's greeting":"Hear our greeting");b.onclick=function(){greet("")};act.after(b)}
/* portal: once a day, after a real sign-in tap */
if(typeof window.enter==="function"&&document.getElementById("v-home")){var oe=window.enter;window.enter=function(u,pin){oe(u,pin);
  var k="sgs_greet_day",today=cairo().d,ua=navigator.userActivation;if(get("sgs_greet_off")==="1"||get(k)===today||(ua&&!ua.hasBeenActive)||String(pin||"").indexOf("tok:")===0)return;set(k,today);setTimeout(function(){greet(String(u&&u.name||"").split(" ")[0])},500)}}
})();
