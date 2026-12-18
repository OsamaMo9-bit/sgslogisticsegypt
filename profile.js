/* SGS Logistics Egypt portal: stay signed in, Profile tab, and chat unlocked by a complete profile */
(function(){
"use strict";
if(typeof api!=="function"||typeof show!=="function")return;
BF.sessionStart=BF.sessionEnd=BF.profileGet=BF.profileSave=1;
var KEEP="sgs_keep",PF=null,map=null,pin=null,pos=null;
var CITY={"Cairo TAW":[30.0444,31.2357],"Alexandria Matajer":[31.2001,29.9187],"Alexandria Post Office":[31.2001,29.9187]};
function q(s){return document.querySelector(s)}
function keepGet(){try{return JSON.parse(localStorage.getItem(KEEP)||"null")}catch(e){return null}}
function keepDrop(){try{localStorage.removeItem(KEEP)}catch(e){}}
function isTok(p){return String(p||"").indexOf("tok:")===0}
function who(){return{login:cr.login,pin:cr.pin}}

/* ---------- stay signed in: a 90-day token on this device, never the PIN ---------- */
var oSave=window.save;
window.save=function(){oSave();try{if(cr&&isTok(cr.pin))localStorage.setItem(KEEP,JSON.stringify({u:me,c:cr}))}catch(e){}};
var oEnter=window.enter;
window.enter=function(u,p){
  oEnter(u,p);
  if(!isTok(p))api("sessionStart",[{login:u.id,pin:p}]).then(function(r){if(r&&r.token&&cr&&cr.login===u.id){cr.pin="tok:"+r.token;save()}}).catch(function(){});
  loadPF();
};
var so=q("#so");
if(so)so.addEventListener("click",function(){var k=keepGet();keepDrop();PF=null;if(k&&k.c)api("sessionEnd",[{login:k.c.login,pin:k.c.pin}]).catch(function(){})});

/* ---------- Profile tab ---------- */
var css=document.createElement("style");
css.textContent=[
"#v-profile .pfm{display:flex;align-items:center;gap:12px;margin-top:18px;color:var(--soft);font-size:15px}",
"#v-profile .pfm i{flex:1;height:8px;border-radius:4px;background:var(--line);overflow:hidden}",
"#v-profile .pfm b{display:block;height:100%;width:0;background:var(--mag);transition:width .6s var(--ease)}",
"#v-profile .pfm b.done{background:var(--ok)}",
"#v-profile .two{display:grid;grid-template-columns:1fr 1fr;gap:12px}",
"#v-profile .two .f{margin-top:18px}",
"#pfMap{height:260px;border-radius:18px;margin-top:8px;border:1.5px solid var(--line);overflow:hidden;background:#1D1A52}",
"#pfMapNote{font-size:14px;color:var(--soft);margin-top:8px}",
"#pfMiss{margin-top:16px;font-size:15px;color:#FFD27A}",
"#pfGate{margin:18px 0}",
"#pfGate p{color:var(--soft);margin-top:8px}",
"nav button[data-t=profile]{position:relative}",
"nav button[data-t=profile].due::after{content:'';position:absolute;top:6px;right:calc(50% - 16px);width:9px;height:9px;border-radius:50%;background:var(--mag);box-shadow:0 0 0 2px var(--deep)}",
"@media(max-width:420px){#v-profile .two{grid-template-columns:1fr}#v-profile .two .f+.f{margin-top:0}}"
].join("\n");
document.head.appendChild(css);

var sec=document.createElement("section");sec.className="view";sec.id="v-profile";
sec.innerHTML='<p class="eye">Transport Level Up</p><h2>Your profile</h2>'+
'<p class="lead">Complete every detail so the Logistics team can plan your rides. Chat with the team opens once your profile is complete.</p>'+
'<div class="pfm"><i><b id="pfB"></b></i><span id="pfC"></span></div>'+
'<form id="pfF" novalidate>'+
'<label class="f"><span>Full name</span><input id="pfN" autocomplete="name" maxlength="60"></label>'+
'<label class="f"><span>Mobile number</span><input id="pfP" inputmode="tel" autocomplete="tel" placeholder="01012345678"></label>'+
'<label class="f"><span>Job title</span><select id="pfT"></select></label>'+
'<label class="f"><span>Account</span><select id="pfA"></select></label>'+
'<label class="f"><span>Office</span><select id="pfO"></select></label>'+
'<div class="two"><label class="f"><span>Shift starts</span><input id="pfS1" type="time"></label><label class="f"><span>Shift ends</span><input id="pfS2" type="time"></label></div>'+
'<label class="f"><span>Home address</span><textarea id="pfAd" maxlength="200" placeholder="Building, street, area, city" style="min-height:80px"></textarea></label>'+
'<label class="f"><span>Nearest landmark</span><input id="pfL" maxlength="120" placeholder="For example: next to City Stars, gate 2"></label>'+
'<div class="f"><span>Pickup location</span><div id="pfMap" role="application" aria-label="Map: tap to set your pickup location"></div>'+
'<p id="pfMapNote">Tap the map or drag the pin to your pickup point.</p>'+
'<button type="button" class="btn g s" id="pfGeo" style="margin-top:10px">Use my current location</button></div>'+
'<div id="pfMiss"></div>'+
'<button class="btn" id="pfSv">Save profile</button><div class="msg" id="pfM" role="alert"></div>'+
'</form>';
var help=q("#v-help");(help&&help.parentNode?help.parentNode:document.body).insertBefore(sec,help?help.nextSibling:null);

var nav=q("nav .t");
if(nav){var nb=document.createElement("button");nb.dataset.t="profile";
  nb.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>Profile';
  nb.onclick=function(){show("profile")};nav.appendChild(nb)}

/* gate in Help */
var cH=q("#cH");
if(cH){var g=document.createElement("div");g.id="pfGate";g.className="card hide";
  g.innerHTML='<h3>Finish your profile to chat</h3><p id="pfGateT"></p><button type="button" class="btn" id="pfGo">Complete my profile</button>';
  cH.parentNode.insertBefore(g,cH);q("#pfGo").onclick=function(){show("profile")}}

function opts(sel,list,val,ph){sel.innerHTML='<option value="">'+ph+"</option>"+(list||[]).map(function(x){return"<option"+(x===val?" selected":"")+">"+esc(x)+"</option>"}).join("")}
function missing(){return PF&&PF.missing?PF.missing:[]}
function meter(){
  var m=missing(),total=9,d=total-m.length,b=q("#pfB");
  b.style.width=(d/total*100)+"%";b.classList.toggle("done",!m.length);
  q("#pfC").textContent=m.length?d+" of "+total+" done":"Complete";
  q("#pfMiss").textContent=m.length?"Still needed: "+m.join(", ")+".":"";
  var nb=q('nav button[data-t="profile"]');if(nb)nb.classList.toggle("due",!!m.length);
  gate();
}
function gate(){
  var g=q("#pfGate"),comp=q("#v-help .comp");if(!g)return;
  var locked=!!(cr&&PF&&missing().length);
  g.classList.toggle("hide",!locked);if(comp)comp.classList.toggle("hide",locked);
  if(locked)q("#pfGateT").textContent="The Logistics team needs these details first: "+missing().join(", ")+".";
}
function fill(){
  var p=PF.profile||{};
  q("#pfN").value=p.name||"";q("#pfP").value=p.phone||"";
  opts(q("#pfT"),PF.titles,p.title,"Choose your job title");
  opts(q("#pfA"),PF.accounts,p.account,"Choose your account");
  opts(q("#pfO"),PF.offices,p.office,"Choose your office");
  q("#pfS1").value=p.shiftStart||"";q("#pfS2").value=p.shiftEnd||"";
  q("#pfAd").value=p.address||"";q("#pfL").value=p.landmark||"";
  pos=p.lat!=null&&p.lng!=null?[p.lat,p.lng]:null;
  meter();
}
function loadPF(){
  if(!cr)return;
  api("profileGet",[who()]).then(function(r){PF=r;fill();if(tab==="profile")mapUp()}).catch(function(){});
}

/* map: Leaflet + OpenStreetMap, loaded only when the Profile tab opens */
function leaflet(cb){
  if(window.L)return cb();
  var l=document.createElement("link");l.rel="stylesheet";l.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";document.head.appendChild(l);
  var s=document.createElement("script");s.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";s.onload=cb;
  s.onerror=function(){q("#pfMapNote").textContent="The map could not load. Check your connection, then open this tab again."};
  document.head.appendChild(s);
}
function setPin(ll,fly){
  pos=[+ll[0].toFixed(6),+ll[1].toFixed(6)];
  if(!pin){pin=L.marker(pos,{draggable:true,keyboard:true,title:"Pickup location"}).addTo(map);pin.on("dragend",function(){var c=pin.getLatLng();pos=[+c.lat.toFixed(6),+c.lng.toFixed(6)]})}
  else pin.setLatLng(pos);
  if(fly)map.setView(pos,16);
  q("#pfMapNote").textContent="Pin set. Drag it if it is not exactly at your pickup point.";
}
function mapUp(){
  leaflet(function(){
    var c=pos||CITY[q("#pfO").value]||CITY["Cairo TAW"];
    if(!map){
      map=L.map("pfMap",{zoomControl:true}).setView(c,pos?16:11);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap"}).addTo(map);
      map.on("click",function(e){setPin([e.latlng.lat,e.latlng.lng])});
    }
    setTimeout(function(){map.invalidateSize();if(pos)setPin(pos,true);else map.setView(c,11)},60);
  });
}
q("#pfO").addEventListener("change",function(){if(map&&!pos){var c=CITY[this.value];if(c)map.setView(c,11)}});
q("#pfGeo").onclick=function(){
  var b=this;if(!navigator.geolocation){q("#pfMapNote").textContent="This device cannot share its location. Tap the map instead.";return}
  b.disabled=true;q("#pfMapNote").textContent="Finding you…";
  navigator.geolocation.getCurrentPosition(function(p){b.disabled=false;leaflet(function(){setPin([p.coords.latitude,p.coords.longitude],true)})},
    function(){b.disabled=false;q("#pfMapNote").textContent="Location is off or not allowed. Tap the map to set your pickup point."},{enableHighAccuracy:true,timeout:15000});
};
q("#pfF").onsubmit=function(e){
  e.preventDefault();var b=q("#pfSv"),m=q("#pfM");if(!cr)return;b.disabled=true;say(m,"");
  var o=who();
  o.name=q("#pfN").value;o.phone=q("#pfP").value;o.title=q("#pfT").value;o.account=q("#pfA").value;o.office=q("#pfO").value;
  o.shiftStart=q("#pfS1").value;o.shiftEnd=q("#pfS2").value;o.address=q("#pfAd").value;o.landmark=q("#pfL").value;
  o.lat=pos?String(pos[0]):"";o.lng=pos?String(pos[1]):"";
  api("profileSave",[o]).then(function(r){
    b.disabled=false;PF=r;meter();
    if(me&&r.profile){me.name=r.profile.name;try{home()}catch(x){}save()}
    say(m,missing().length?"Saved. Still needed: "+missing().join(", ")+".":"Saved. Your profile is complete, and chat with the Logistics team is open.",!missing().length);
  }).catch(function(x){b.disabled=false;say(m,x.message)});
};

/* hook views */
var oShow=window.show;
window.show=function(t){oShow(t);if(t==="profile"){if(!cr){oShow("auth");return}if(!PF)loadPF();else mapUp()}if(t==="help")gate()};

/* resume a kept session when this tab has none */
var hasTab=false;try{hasTab=!!sessionStorage.getItem("sgs")}catch(e){}
if(cr)loadPF();
else if(!hasTab){
  var k=keepGet();
  if(k&&k.c&&isTok(k.c.pin))api("userSignIn",[{login:k.c.login,pin:k.c.pin}]).then(function(r){
    if(r&&r.status==="ok")enter(r.user,k.c.pin);else keepDrop();
  }).catch(function(){});
}
})();
