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
"#zpMap{height:260px;border-radius:18px;margin-top:8px;border:1.5px solid var(--line);overflow:hidden;background:#1D1A52}",
"#zpMapNote{font-size:14px;color:var(--soft);margin-top:8px}",
"#zpMiss{margin-top:16px;font-size:15px;color:#FFD27A}",
"#zpGate{margin:18px 0}",
"#zpGate p{color:var(--soft);margin-top:8px}",
"nav button[data-t=profile]{position:relative}",
"nav button[data-t=profile].due::after{content:'';position:absolute;top:6px;right:calc(50% - 16px);width:9px;height:9px;border-radius:50%;background:var(--mag);box-shadow:0 0 0 2px var(--deep)}",
"@media(max-width:420px){#v-profile .two{grid-template-columns:1fr}#v-profile .two .f+.f{margin-top:0}}"
].join("\n");
document.head.appendChild(css);

var sec=document.createElement("section");sec.className="view";sec.id="v-profile";
sec.innerHTML='<p class="eye">Transport Level Up</p><h2>Your profile</h2>'+
'<p class="lead">Complete every detail so the Logistics team can plan your rides. Chat with the team opens once your profile is complete.</p>'+
'<div class="pfm"><i><b id="zpB"></b></i><span id="zpC"></span></div>'+
'<form id="zpF" novalidate>'+
'<label class="f"><span>Full name</span><input id="zpN" autocomplete="name" maxlength="60"></label>'+
'<label class="f"><span>Mobile number</span><input id="zpP" inputmode="tel" autocomplete="tel" placeholder="01012345678"></label>'+
'<label class="f"><span>Job title</span><select id="zpT"></select></label>'+
'<label class="f"><span>Account</span><select id="zpA"></select></label>'+
'<label class="f"><span>Office</span><select id="zpO"></select></label>'+
'<div class="two"><label class="f"><span>Shift starts</span><input id="zpS1" type="time"></label><label class="f"><span>Shift ends</span><input id="zpS2" type="time"></label></div>'+
'<label class="f"><span>Home address</span><textarea id="zpAd" maxlength="200" placeholder="Building, street, area, city" style="min-height:80px"></textarea></label>'+
'<label class="f"><span>Nearest landmark</span><input id="zpL" maxlength="120" placeholder="For example: next to City Stars, gate 2"></label>'+
'<div class="f"><span>Pickup location</span><div id="zpMap" role="application" aria-label="Your pickup location"></div>'+
'<p id="zpMapNote"></p>'+
'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn s" id="zpEd">Choose on the map</button><button type="button" class="btn g s" id="zpGeo">Use my current location</button></div></div>'+
'<div id="zpMiss"></div>'+
'<button class="btn" id="zpSv">Save profile</button><div class="msg" id="zpM" role="alert"></div>'+
'</form>';
var help=q("#v-help");(help&&help.parentNode?help.parentNode:document.body).insertBefore(sec,help?help.nextSibling:null);

var nav=q("nav .t");
if(nav){var nb=document.createElement("button");nb.dataset.t="profile";
  nb.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>Profile';
  nb.onclick=function(){show("profile")};nav.appendChild(nb)}

/* gate in Help */
var cH=q("#cH");
if(cH){var g=document.createElement("div");g.id="zpGate";g.className="card hide";
  g.innerHTML='<h3>Finish your profile to chat</h3><p id="zpGateT"></p><button type="button" class="btn" id="zpGo">Complete my profile</button>';
  cH.parentNode.insertBefore(g,cH);q("#zpGo").onclick=function(){show("profile")}}

function opts(sel,list,val,ph){sel.innerHTML='<option value="">'+ph+"</option>"+(list||[]).map(function(x){return"<option"+(x===val?" selected":"")+">"+esc(x)+"</option>"}).join("")}
function missing(){return PF&&PF.missing?PF.missing:[]}
function meter(){
  var m=missing(),total=9,d=total-m.length,b=q("#zpB");
  b.style.width=(d/total*100)+"%";b.classList.toggle("done",!m.length);
  q("#zpC").textContent=m.length?d+" of "+total+" done":"Complete";
  q("#zpMiss").textContent=m.length?"Still needed: "+m.join(", ")+".":"";
  var nb=q('nav button[data-t="profile"]');if(nb)nb.classList.toggle("due",!!m.length);
  gate();
}
function gate(){
  var g=q("#zpGate"),comp=q("#v-help .comp");if(!g)return;
  var locked=!!(cr&&PF&&missing().length);
  g.classList.toggle("hide",!locked);if(comp)comp.classList.toggle("hide",locked);
  if(locked)q("#zpGateT").textContent="The Logistics team needs these details first: "+missing().join(", ")+".";
}
function fill(){
  var p=PF.profile||{};
  q("#zpN").value=p.name||"";q("#zpP").value=p.phone||"";
  opts(q("#zpT"),PF.titles,p.title,"Choose your job title");
  opts(q("#zpA"),PF.accounts,p.account,"Choose your account");
  opts(q("#zpO"),PF.offices,p.office,"Choose your office");
  q("#zpS1").value=p.shiftStart||"";q("#zpS2").value=p.shiftEnd||"";
  q("#zpAd").value=p.address||"";q("#zpL").value=p.landmark||"";
  pos=p.lat!=null&&p.lng!=null?[p.lat,p.lng]:null;
  meter();
}
function loadPF(){
  if(!cr)return;
  api("profileGet",[who()]).then(function(r){PF=r;fill();if(tab==="profile")mapUp();else later()}).catch(function(){});
}

/* map: Leaflet + OpenStreetMap, loaded only when the Profile tab opens */
function leaflet(cb){
  if(window.L)return cb();
  var l=document.createElement("link");l.rel="stylesheet";l.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";document.head.appendChild(l);
  var s=document.createElement("script");s.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";s.onload=cb;
  s.onerror=function(){q("#zpMapNote").textContent="The map could not load. Check your connection, then open this tab again."};
  document.head.appendChild(s);
}
function setPin(ll,fly){
  pos=[+ll[0].toFixed(6),+ll[1].toFixed(6)];
  if(!pin){pin=L.marker(pos,{draggable:true,keyboard:true,title:"Pickup location"}).addTo(map);pin.on("dragend",function(){var c=pin.getLatLng();pos=[+c.lat.toFixed(6),+c.lng.toFixed(6)]})}
  else pin.setLatLng(pos);
  if(fly)map.setView(pos,16);
  q("#zpMapNote").textContent="Pin set. Drag it if it is not exactly at your pickup point.";
}
/* Google Maps shows the saved point. "Move the pin" opens a tap map in the same place, then Google comes back. */
var fm=null,edit=false;
function note(t){q("#zpMapNote").textContent=t}
function city(){return CITY[q("#zpO").value]||CITY["Cairo TAW"]}
function mapUp(){
  if(!window.SGSMap)return tapOld();
  q("#zpEd").textContent=edit?"Done":pos?"Move the pin":"Choose on the map";if(edit)return;
  SGSMap.frame(q("#zpMap"),SGSMap.google(pos||city(),pos?17:11,!!pos),"Google Map of your pickup location");
  if(tab==="profile")SGSMap.warm();
  if(!q("#zpMapNote").textContent)note(pos?"This is your pickup point. Use Move the pin to change it.":"Press Choose on the map, then tap your pickup point.");
}
/* get Google Maps ready in the background, only when the page is quiet and the connection is good */
function later(){var c=navigator.connection;if(c&&(c.saveData||/2g|3g/.test(c.effectiveType||"")))return;setTimeout(function(){if(!cr||document.hidden||q("#zpMap iframe"))return;window.requestIdleCallback?requestIdleCallback(mapUp):mapUp()},4000)}
function moved(p){pos=p;note("Pin set. Drag it if it is not exactly at your pickup point, then press Done.")}
function stopEdit(){edit=false;if(fm){fm.stop();fm=null}if(map){map.remove();map=null;pin=null}}
q("#zpEd").onclick=function(){
  if(edit){stopEdit();mapUp();note(pos?"Press Save profile to keep this pickup point.":"");if(!pos)mapUp();return}
  edit=true;mapUp();note("Tap your pickup point, or drag the pin.");
  if(SGSMap.ok())fm=SGSMap.pick(q("#zpMap"),{center:pos||city(),zoom:pos?16:11,pos:pos,onPick:moved,onFail:function(){SGSMap.giveUp();fm=null;q("#zpMap").innerHTML="";tapOld()}});
  else{q("#zpMap").innerHTML="";tapOld()}
};
/* for browsers that cannot draw the tap map */
function tapOld(){
  leaflet(function(){
    var c=pos||CITY[q("#zpO").value]||CITY["Cairo TAW"];
    if(!map){
      map=L.map("zpMap",{zoomControl:true}).setView(c,pos?16:11);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap"}).addTo(map);
      map.on("click",function(e){setPin([e.latlng.lat,e.latlng.lng])});
    }
    setTimeout(function(){map.invalidateSize();if(pos)setPin(pos,true);else map.setView(c,11)},60);
  });
}
q("#zpO").addEventListener("change",function(){if(pos)return;var c=city();if(fm)fm.view(c,11);else if(map)map.setView(c,11);else mapUp()});
q("#zpGeo").onclick=function(){
  var b=this;if(!navigator.geolocation){q("#zpMapNote").textContent="This device cannot share its location. Tap the map instead.";return}
  b.disabled=true;q("#zpMapNote").textContent="Finding you…";
  navigator.geolocation.getCurrentPosition(function(p){b.disabled=false;var ll=[+p.coords.latitude.toFixed(6),+p.coords.longitude.toFixed(6)];if(fm){fm.set(ll,true);moved(ll)}else if(map)setPin(ll,true);else{pos=ll;mapUp();note("This is where you are now. Press Save profile to keep it, or Move the pin to adjust it.")}},
    function(){b.disabled=false;q("#zpMapNote").textContent="Location is off or not allowed. Tap the map to set your pickup point."},{enableHighAccuracy:true,timeout:15000});
};
q("#zpF").onsubmit=function(e){
  e.preventDefault();var b=q("#zpSv"),m=q("#zpM");if(!cr)return;b.disabled=true;say(m,"");
  var o=who();
  o.name=q("#zpN").value;o.phone=q("#zpP").value;o.title=q("#zpT").value;o.account=q("#zpA").value;o.office=q("#zpO").value;
  o.shiftStart=q("#zpS1").value;o.shiftEnd=q("#zpS2").value;o.address=q("#zpAd").value;o.landmark=q("#zpL").value;
  o.lat=pos?String(pos[0]):"";o.lng=pos?String(pos[1]):"";
  api("profileSave",[o]).then(function(r){
    b.disabled=false;PF=r;meter();if(edit){stopEdit();mapUp()}note(pos?"This is your pickup point. Use Move the pin to change it.":"");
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
