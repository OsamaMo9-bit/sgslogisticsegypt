/* SGS Logistics Egypt portal: trip buttons, share my trip, my week, alerts on this phone */
(function(){
"use strict";
if(typeof api!=="function"||typeof show!=="function"||!window.SGSign)return;
var home=document.getElementById("v-home");if(!home)return;
["weekGet","weekSave","pushSave","pushOff","pushTest","tripEvent"].forEach(function(k){BF[k]=1});
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function who(){return{login:cr.login,pin:cr.pin}}
var DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],WEEK=null,KEY=null,S=window.SGSign;

var css=document.createElement("style");css.textContent=[
".tp{margin-top:28px;display:grid;gap:26px}",
".tp h3{font-size:22px;margin-bottom:4px}.tp .lead{font-size:15px;margin-top:4px}",
".tp-btns{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}",
".tp-btns button{border:0;background:none;color:var(--ink);font:600 13px/1.2 inherit;display:grid;justify-items:center;gap:7px;cursor:pointer;padding:0}",
".tp-btns svg{width:100%;max-width:84px;height:auto;filter:drop-shadow(0 8px 16px rgba(0,0,0,.35));transition:transform .2s}",
".tp-btns button:active svg{transform:scale(.92)}",
".tp-btns button:disabled{opacity:.5}",
".tp-msg{min-height:20px;font-size:14px;color:var(--ok);margin-top:8px}.tp-msg.err{color:var(--bad)}",
".tp-share{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}",
".wk{display:grid;gap:8px;margin-top:12px}",
".wk-r{display:grid;grid-template-columns:110px 1fr;gap:6px 10px;align-items:center;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid var(--line)}",
".wk-r.off{opacity:.6}",
".wk-r label.d{display:flex;align-items:center;gap:8px;font-weight:650}",
".wk-r .t{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
".wk-r input[type=time]{width:auto;padding:8px 10px;border-radius:10px;font-size:15px}",
".wk-r .pd{grid-column:2;display:flex;gap:14px;font-size:14px;color:var(--soft)}",
".wk-r input[type=checkbox]{width:18px;height:18px;accent-color:#D6206E}",
".wk-r.off .t,.wk-r.off .pd{display:none}",
".al{padding:16px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid var(--line)}",
".al b{display:block;font-size:16px}.al p{font-size:14px;color:var(--soft);margin:6px 0 0}",
"@media(max-width:420px){.wk-r{grid-template-columns:1fr}.wk-r .pd{grid-column:1}}"
].join("\n");document.head.appendChild(css);

var sec=document.createElement("div");sec.className="tp hide";sec.id="tpS";
sec.innerHTML=
'<div><h3>On your trip</h3><p class="lead">Tap a sign to tell the Logistics team. Share my trip tells them too. Your location is added when your phone allows it.</p>'+
'<div class="tp-btns">'+["board","late","sos","arrived"].map(function(k){return'<button type="button" data-k="'+k+'">'+S.svg(k)+"<span>"+S.label[k]+"</span></button>"}).join("")+'</div>'+
'<div class="tp-share"><button type="button" class="btn s" id="tpSh">Share my trip</button></div><div class="tp-msg" id="tpM" role="status"></div></div>'+
'<div><h3>My week</h3><p class="lead">Set your working days and shift times. We use them for your pickup and drop reminders. Your calendar can remind you too, even when the portal is closed.</p><div class="wk" id="wk"></div>'+
'<div class="tp-share"><button type="button" class="btn s" id="wkS">Save my week</button><button type="button" class="btn s g" id="wkH">Share my week</button><button type="button" class="btn s g" id="wkC">Add to my calendar</button></div><div class="msg" id="wkM" role="alert"></div></div>'+
'<div class="al"><b>Alerts on this phone</b><p id="alT">Get a reminder before every pickup and drop, and urgent alerts from the Logistics team.</p>'+
'<div class="tp-share"><button type="button" class="btn s" id="alB">Turn on alerts</button><button type="button" class="btn s g" id="alS">Play reminder sound</button></div><div class="msg" id="alM" role="alert"></div></div>';
home.appendChild(sec);

function say2(el,t,ok){el.textContent=t||"";el.className=el.className.replace(/\b(err|ok)\b/g,"").trim()+(t?(ok?" ok":" err"):"")}
function loc(){return new Promise(function(res){if(!navigator.geolocation)return res({});var done=false;setTimeout(function(){if(!done){done=true;res({})}},8000);
  navigator.geolocation.getCurrentPosition(function(p){if(done)return;done=true;res({lat:p.coords.latitude.toFixed(6),lng:p.coords.longitude.toFixed(6)})},function(){if(!done){done=true;res({})}},{enableHighAccuracy:true,timeout:7500,maximumAge:60000})})}

/* trip buttons */
var TXT={board:"Sent: you are on board.",late:"Sent: the team knows your cab is late. Call the vendor team too; at 15 minutes call 01000094944.",sos:"SOS sent to the Logistics team. Calling the hotline now.",arrived:"Sent: you arrived safe."};
qa(".tp-btns button",sec).forEach(function(b){b.onclick=function(){
  var k=b.dataset.k,m=q("#tpM");if(!cr)return;
  if(k==="sos"&&!confirm("Send SOS to the Logistics team and call the hotline 01000094944?"))return;
  qa(".tp-btns button",sec).forEach(function(x){x.disabled=true});say2(m,"Sending…",true);
  loc().then(function(p){var o=who();o.kind=k;if(p.lat){o.lat=p.lat;o.lng=p.lng}return api("tripEvent",[o])}).then(function(){
    qa(".tp-btns button",sec).forEach(function(x){x.disabled=false});say2(m,TXT[k],true);if(k==="arrived")clearNote("trip");
    if(k==="sos")location.href="tel:01000094944";
    if(k==="arrived"&&navigator.share)navigator.share({text:"I arrived home safe with Sutherland transport."}).catch(function(){});
  },function(x){qa(".tp-btns button",sec).forEach(function(y){y.disabled=false});say2(m,x.message);if(k==="sos")location.href="tel:01000094944"})}});

/* share my trip */
q("#tpSh").onclick=function(){var m=q("#tpM"),d=new Date(new Date().toLocaleString("en-US",{timeZone:"Africa/Cairo"})).getDay(),w=WEEK&&WEEK[d];
  say2(m,"Getting your location…",true);
  loc().then(function(p){
    var t="I'm on my way with Sutherland transport"+(me&&me.name?" ("+me.name.split(" ")[0]+")":"")+"."+(w&&w.on?" My shift today is "+w.start+" to "+w.end+".":"")+(p.lat?" My location: https://maps.google.com/?q="+p.lat+","+p.lng:"");
    var tell=function(){if(!cr)return Promise.resolve();var o=who();o.kind="shared";if(p.lat){o.lat=p.lat;o.lng=p.lng}return api("tripEvent",[o]).catch(function(){})};
    if(navigator.share)return navigator.share({title:"My trip",text:t}).then(function(){return tell().then(function(){say2(q("#tpM"),"Shared. The Logistics team can see it too.",true);sharedNote(w)})},function(){say2(q("#tpM"),"")});
    return tell().then(function(){sharedNote(w);
    location.href="https://wa.me/?text="+encodeURIComponent(t);say2(q("#tpM"),"")})})};

/* my week */
function drawWeek(items){
  WEEK=DAYS.map(function(_,i){var it=(items||[]).filter(function(x){return x.d===i})[0]||{};return{on:!!it.on,start:it.start||"",end:it.end||"",pick:it.pick!==false,drop:it.drop!==false}});
  q("#wk").innerHTML=WEEK.map(function(w,i){return'<div class="wk-r'+(w.on?"":" off")+'" data-d="'+i+'"><label class="d"><input type="checkbox" class="on"'+(w.on?" checked":"")+'>'+DAYS[i]+'</label>'+
    '<div class="t"><input type="time" class="s" value="'+w.start+'" aria-label="'+DAYS[i]+' shift starts"> to <input type="time" class="e" value="'+w.end+'" aria-label="'+DAYS[i]+' shift ends"></div>'+
    '<div class="pd"><label><input type="checkbox" class="p"'+(w.pick?" checked":"")+'> Pickup</label><label><input type="checkbox" class="dr"'+(w.drop?" checked":"")+'> Drop</label></div></div>'}).join("");
  qa("#wk .on").forEach(function(c){c.onchange=function(){c.closest(".wk-r").classList.toggle("off",!c.checked)}});
}
function loadWeek(){if(!cr)return;api("weekGet",[who()]).then(function(r){KEY=r.key;drawWeek(r.items);alStatus()}).catch(function(){})}
q("#wkS").onclick=function(){var b=this,m=q("#wkM");if(!cr)return;
  var items=readWeek(),ask=canPush&&Notification.permission==="default"&&items.some(function(w){return w.on})?turnOn().then(function(){return true},function(){return false}):Promise.resolve(false);
  b.disabled=true;say(m,"");var o=who();o.items=items;
  api("weekSave",[o]).then(function(r){b.disabled=false;drawWeek(r.items);say(m,"Saved. Reminders follow this week every week.",true);
    return ask.then(function(){alStatus();var n=nextTrip(WEEK);note("Your week is saved",n?"Next pickup: "+n:"No working days are set.","week")})},function(x){b.disabled=false;say(m,x.message)})};

/* the week as it is on the screen, saved or not */
function readWeek(){return qa("#wk .wk-r").map(function(r){return{on:q(".on",r).checked,start:q(".s",r).value,end:q(".e",r).value,pick:q(".p",r).checked,drop:q(".dr",r).checked}})}
function ready(){var w=readWeek();return w.some(function(x){return x.on&&x.start&&x.end})?w:null}
/* the date of the next given weekday at hh:mm, today included if that time is still to come */
function nextAt(d,hm){var n=new Date(),p=hm.split(":"),x=new Date(n.getFullYear(),n.getMonth(),n.getDate()+(d-n.getDay()+7)%7,+p[0],+p[1]);if(x<=n)x.setDate(x.getDate()+7);return x}
function nextTrip(W){var l=W.map(function(w,i){return w.on&&w.pick&&w.start?{t:nextAt(i,w.start),d:i,s:w.start}:null}).filter(Boolean).sort(function(a,b){return a.t-b.t})[0];return l?DAYS[l.d]+", for your "+l.s+" shift.":""}
var NOWEEK="Tick your working days and set the times first.";
q("#wkH").onclick=function(){var m=q("#wkM"),w=ready();if(!w)return say(m,NOWEEK);say(m,"");
  var t="My Sutherland shifts"+(me&&me.name?" ("+me.name.split(" ")[0]+")":"")+":\n"+w.map(function(x,i){return x.on&&x.start&&x.end?DAYS[i]+": "+x.start+" to "+x.end:""}).filter(Boolean).join("\n");
  var done=function(){say(m,"Shared.",true);note("Your week was shared","Next pickup: "+(nextTrip(w)||"none set."),"week")};
  if(navigator.share)return navigator.share({title:"My week",text:t}).then(done,function(){});
  done();window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")};
/* calendar file: one weekly event per pickup and drop, with the phone's own alarm. Times are local, so they follow the phone's clock */
function two(n){return("0"+n).slice(-2)}
function stamp(d){return d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())+"T"+two(d.getHours())+two(d.getMinutes())+"00"}
function calendar(W){var BY=["SU","MO","TU","WE","TH","FR","SA"],now=new Date().toISOString().replace(/[-:]|\.\d+/g,""),L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SGS Logistics Egypt//My week//EN","CALSCALE:GREGORIAN"];
  function ev(id,at,title,min,txt){L.push("BEGIN:VEVENT","UID:"+id+"@sgslogisticsegypt","DTSTAMP:"+now,"DTSTART:"+stamp(at),"DURATION:PT15M","RRULE:FREQ=WEEKLY;BYDAY="+BY[at.getDay()],"SUMMARY:"+title,"DESCRIPTION:Transport hotline 01000094944","TRANSP:TRANSPARENT","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+txt,"TRIGGER:-PT"+min+"M","END:VALARM","END:VEVENT")}
  W.forEach(function(w,i){if(!w.on||!w.start||!w.end)return;
    if(w.pick)ev("pick"+i,nextAt(i,w.start),"Shift starts: Sutherland",90,"Get ready for your pickup");
    /* a shift that ends at or before its start time ends the next day */
    if(w.drop)ev("drop"+i,nextAt((i+(w.end<=w.start?1:0))%7,w.end),"Shift ends: Sutherland",30,"Get ready for your drop")});
  L.push("END:VCALENDAR");return L.join("\r\n")+"\r\n"}
q("#wkC").onclick=function(){var m=q("#wkM"),w=ready();if(!w)return say(m,NOWEEK);if(!w.some(function(x){return x.on&&(x.pick||x.drop)}))return say(m,"Tick Pickup or Drop for at least one day.");
  var u=URL.createObjectURL(new Blob([calendar(w)],{type:"text/calendar"})),a=document.createElement("a");a.href=u;if(!ios)a.download="my-week.ics";
  document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},60000);
  say(m,ios?"Tap Add All to put the reminders in your calendar.":"Open my-week.ics to add the reminders to your calendar. If your times change, remove the old ones first.",true)};

/* a notification on this same device; if they are not allowed or turned off, a banner inside the portal */
function off(){try{return localStorage.getItem("sgs-alerts-off")==="1"}catch(e){return false}}
function setOff(v){try{v?localStorage.setItem("sgs-alerts-off","1"):localStorage.removeItem("sgs-alerts-off")}catch(e){}}
function reg(){return "serviceWorker" in navigator?navigator.serviceWorker.getRegistration("./"):Promise.resolve(null)}
function note(title,body,tag,actions){
  if(!("Notification" in window)||Notification.permission!=="granted"||off()){toast(title,body);return Promise.resolve()}
  return reg().then(function(r){if(!r||!r.active)throw 0;return r.showNotification(title,{body:body,icon:"app-192.png",badge:"icon-192.png",tag:tag,renotify:true,vibrate:[250,100,250],data:{url:"portal.html",act:tag},actions:actions||[]})}).catch(function(){toast(title,body)})}
function clearNote(tag){reg().then(function(r){return r?r.getNotifications({tag:tag}):[]}).then(function(l){l.forEach(function(n){n.close()})}).catch(function(){})}
function sharedNote(w){return note("Trip shared at "+new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),(w&&w.on&&w.end?"Shift today "+w.start+" to "+w.end+". ":"")+"Tap Arrived safe when you get there.","trip",[{action:"open",title:"Arrived safe"}])}
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",function(e){var d=e.data||{};if(d.type!=="sgs-open"||!cr)return;show("home");
  var el=d.act==="week"?q("#wk"):q('.tp-btns [data-k="arrived"]');el.scrollIntoView({block:"center"});if(d.act!=="week")el.focus()});

/* alerts */
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches);
var canPush="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
function u8(b){var p="=".repeat((4-b.length%4)%4),s=atob((b+p).replace(/-/g,"+").replace(/_/g,"/")),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function getSub(){return navigator.serviceWorker.getRegistration("./").then(function(r){return r?r.pushManager.getSubscription():null})}
function alStatus(){var t=q("#alT"),b=q("#alB");
  if(!canPush){if(ios&&!standalone){t.textContent="On iPhone: tap Share, then Add to Home Screen. Open the portal from the new icon and turn alerts on here.";b.hidden=true}else{t.textContent="This browser can't show alerts. Try Chrome or Safari.";b.hidden=true}return}
  b.hidden=false;getSub().then(function(s){var on=!!s&&Notification.permission==="granted";b.dataset.on=on?"1":"";b.textContent=on?"Turn off alerts":"Turn on alerts";
    t.textContent=on?"Alerts are on for this phone: a reminder about 90 minutes before pickup and 30 minutes before your shift ends.":"Get a reminder before every pickup and drop, and urgent alerts from the Logistics team."}).catch(function(){})}
q("#alB").onclick=function(){var b=this,m=q("#alM");if(!cr)return;say(m,"");b.disabled=true;
  if(b.dataset.on){getSub().then(function(s){if(!s)return;var ep=s.endpoint;return s.unsubscribe().then(function(){setOff(true);var o=who();o.endpoint=ep;return api("pushOff",[o])})}).then(function(){b.disabled=false;say(m,"Alerts are off for this phone.",true);alStatus()},function(x){b.disabled=false;say(m,x.message||"Try again.")});return}
  if(!KEY){b.disabled=false;return say(m,"Alerts are not ready yet. Try again in a minute.")}
  turnOn().then(function(){return api("pushTest",[who()])}).then(function(){
    b.disabled=false;say(m,"Alerts are on. A test alert is on its way.",true);alStatus()},function(x){b.disabled=false;say(m,x.message||"This phone could not turn on alerts.")})};
/* asks for permission, then links this phone to the reminders the server sends */
function turnOn(){return Notification.requestPermission().then(function(p){if(p!=="granted")throw new Error("Allow notifications for this site in your phone settings, then try again.");setOff(false);
    return navigator.serviceWorker.register("sw.js",{scope:"./"})}).then(function(){return navigator.serviceWorker.ready}).then(function(r){
    if(!KEY)throw new Error("Alerts are not ready yet. Try again in a minute.");
    return r.pushManager.getSubscription().then(function(s){return s||r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(KEY)})})}).then(function(s){
    var j=s.toJSON(),o=who();o.endpoint=j.endpoint;o.p256dh=j.keys.p256dh;o.auth=j.keys.auth;return api("pushSave",[o])})}

/* ---------- reminder sound ---------- */
/* a short three-note chime, made in the browser (no sound file to download) */
var AC=null;
function ctx(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==="suspended")AC.resume();return AC}
["pointerdown","keydown"].forEach(function(ev){document.addEventListener(ev,function un(){ctx();document.removeEventListener(ev,un)},{once:true})});
function chime(times){var c=ctx();if(!c)return;var t=c.currentTime+.05;
  for(var r=0;r<(times||1);r++){[[880,0],[1175,.16],[1568,.32]].forEach(function(n){
    var o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain();o.type="sine";o2.type="triangle";o.frequency.value=n[0];o2.frequency.value=n[0]*2;
    var s=t+n[1];g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.32,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+.9);
    var g2=c.createGain();g2.gain.value=.12;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(c.destination);o.start(s);o2.start(s);o.stop(s+1);o2.stop(s+1)});t+=1.1}
  if(navigator.vibrate)navigator.vibrate([300,120,300])}
var tcss=document.createElement("style");tcss.textContent=".sgs-toast{position:fixed;left:50%;top:max(14px,env(safe-area-inset-top));z-index:60;transform:translate(-50%,-140%);width:min(440px,calc(100% - 28px));display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:18px;background:rgba(22,20,63,.96);border:1px solid rgba(142,209,252,.4);box-shadow:0 20px 50px -18px rgba(0,0,0,.8);color:#fff;transition:transform .5s cubic-bezier(.2,1.2,.3,1)}.sgs-toast.on{transform:translate(-50%,0)}.sgs-toast i{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(160deg,#D6206E,#7A2A8F);font-style:normal;font-size:20px}.sgs-toast b{display:block;font-size:15px}.sgs-toast span{font-size:14px;color:#C9C6E6}";document.head.appendChild(tcss);
function toast(title,body){qa(".sgs-toast").forEach(function(x){x.remove()});var t=document.createElement("div");t.className="sgs-toast";t.setAttribute("role","alert");t.innerHTML='<i aria-hidden="true">🔔</i><div><b></b><span></span></div>';t.querySelector("b").textContent=title;t.querySelector("span").textContent=body;
  document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add("on")});t.onclick=function(){t.classList.remove("on")};setTimeout(function(){t.classList.remove("on");setTimeout(function(){t.remove()},600)},8000)}
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",function(e){var d=e.data||{};if(d.type!=="sgs-push")return;chime(d.reminder?2:1);toast(d.title,d.body)});
q("#alS").onclick=function(){chime(2);toast("Pickup soon","This is the reminder sound you'll hear before every pickup and drop.")};

/* show for signed-in employees only */
function sync(){sec.classList.toggle("hide",!cr);if(cr&&!WEEK)loadWeek()}
var oEnter=window.enter;window.enter=function(u,p){oEnter(u,p);WEEK=null;sync()};
var so=q("#so");if(so)so.addEventListener("click",function(){WEEK=null;KEY=null;sync()});
drawWeek([]);WEEK=null;sync();
})();
