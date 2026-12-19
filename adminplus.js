/* SGS Logistics Egypt admin: video calls, alerts on this device, meetings and events in the Team room,
   and reactions with read receipts in employee chats. Runs after teamcall.js. */
(function(){
"use strict";
if(typeof api!=="function"||!window.SGSCall||!document.querySelector("#t-room"))return;
var V=window.SGSCall,room=document.querySelector("#t-room");
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function noop(){}
function callD(fn,o){if(!cr)return Promise.reject(new Error("Sign in first."));var x={as:"admin",login:cr.login,pin:cr.pin};for(var k in o)x[k]=o[k];
  return fetch(U+"/rest/v1/rpc/sgs_call_d",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({fn:fn,a:[x]})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"Something went wrong.");return j})},function(){throw new Error("No connection.")})}
function who(){return{id:cr&&cr.login||"admin",name:me&&me.name||cr&&cr.login||"Admin"}}
var VI='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="13" height="12" rx="3"/><path d="M15 11l7-4v10l-7-4z"/></svg>';

var css=document.createElement("style");css.textContent=[
".tc-btn.vid{background:#2C7BE5;box-shadow:none}.tc-btn.al{background:rgba(142,209,252,.16);color:var(--ink);box-shadow:none;border:1px solid var(--line)}",
".ap-b{display:flex;gap:8px;flex-wrap:wrap}.ap-b .tc-btn,#cv .tc-btn{min-height:44px}",
".ev h3{margin:0;font-size:20px}.ev .hd{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}",
".ev ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}",
".ev li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:4px 16px;padding:14px;border-radius:18px;background:rgba(142,209,252,.1)}",
".ev .dt{grid-row:span 2;align-self:start;text-align:center;border-radius:14px;overflow:hidden;background:#fff;color:#16143F}.ev .dt i{display:block;padding:3px 0;background:#D6206E;color:#fff;font:600 13px/1.4 inherit;font-style:normal}.ev .dt b{display:block;font-size:25px;line-height:1.45}",
".ev li p{margin:2px 0 0;font-size:15px;color:var(--soft)}.ev li h4{margin:0;font-size:17px}",
".ev .ac{grid-column:2;display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.ev .ac button{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:none;color:var(--ink);font:600 14px/1 inherit;cursor:pointer}.ev .ac button[aria-pressed=true]{background:#0E7F2E;border-color:#0E7F2E;color:#fff}.ev .ac button.no[aria-pressed=true]{background:#B3261E;border-color:#B3261E}.ev .ac button.j{background:#1FD14B;border-color:#1FD14B;color:#05290F}",
".ev form{margin-top:14px;display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}.ev form label{margin:0}.ev form .wd{grid-column:1/-1}.ev form input,.ev form select{width:100%;min-height:46px}",
"@media(max-width:480px){.ev li{grid-template-columns:54px minmax(0,1fr)}.ev .ac{grid-column:1/-1}}",
".bub[data-r]{position:relative;cursor:pointer}.tbk{position:absolute;z-index:5;bottom:calc(100% + 4px);display:flex;gap:2px;padding:4px;border-radius:999px;background:#2C2A5E;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)}.bub.me .tbk{right:0}.bub.o .tbk{left:0}.tbk button{width:40px;height:40px;border:0;border-radius:50%;background:none;font-size:20px;cursor:pointer}.tbk button:hover,.tbk button.on{background:#0A84FF}",
".bub .rx{position:absolute;top:-13px;padding:3px 7px;border-radius:999px;background:#2C2A5E;font-size:14px;line-height:1.2}.bub.me .rx{left:-8px}.bub.o .rx{right:-8px}.bub.hasrx{margin-top:16px!important}.rdl{align-self:flex-end;text-align:right;font-size:13px;color:var(--soft);margin:0 8px 6px}",
".tbk button:focus-visible,.ev button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}"
].join("\n");document.head.appendChild(css);

/* ---------- video calls ---------- */
var tc=q("#tcCall"),bar=document.createElement("div");bar.className="ap-b";
if(tc){tc.parentNode.insertBefore(bar,tc);bar.appendChild(tc);tc.lastChild.nodeValue="Voice call";
  bar.insertAdjacentHTML("beforeend",'<button class="tc-btn vid" id="apV" type="button">'+VI+'Video call</button><button class="tc-btn al" id="apA" type="button">Turn on alerts</button>');
  q("#apV").onclick=function(){if(V.active()){V.show();return}var b=this,code=V.code();b.disabled=true;
    api("roomSend",{text:V.text(who().name+" started a team video call.",code)}).then(function(){b.disabled=false;V.open({room:code,video:true,title:"Logistics team room",me:who(),waitText:"Waiting for the team to join. They see your call in the team room."})}).catch(function(x){b.disabled=false;say(q("#rE"),x.message)})};
}
var te=q("#tcEmp");
if(te){var ev=document.createElement("button");ev.className="tc-btn vid";ev.type="button";ev.innerHTML=VI+"Video";var g=document.createElement("div");g.className="ap-b";te.parentNode.insertBefore(g,te);g.appendChild(te);g.appendChild(ev);
  ev.onclick=function(){if(!th)return;if(V.active()){V.show();return}var id=th,nm=q("#ct").textContent.replace(/\s+\S*\d\S*$/,"").trim()||id,code=V.code();ev.disabled=true;
    api("supportReply",{thread:id,text:V.text("Voice call from the Logistics team, with video. Open Help in the portal to answer.",code)}).then(function(){ev.disabled=false;
      V.open({room:code,video:true,title:nm,me:who(),waitText:"Calling "+nm+"… They see it in Help, and their phone gets an alert if they turned alerts on."});
      api("pushSend",{id:id,title:"Logistics team is calling",body:"Open Help in the portal to answer the video call."}).catch(noop);lastRow=0;loadThread()}).catch(function(x){ev.disabled=false;say(q("#cE"),x.message)})};
}

/* ---------- alerts on this device: new messages, calls, meetings ---------- */
var can="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window,ab=q("#apA"),sub=null;
function u8(s){var p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/")),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function alUI(on){[ab].concat(qa("[data-al]")).forEach(function(b){if(b){b.textContent=on?"Alerts are on":"Turn on alerts";b.setAttribute("aria-pressed",String(on))}})}
/* messages show in the Team room and in Settings */
function alSay(t,ok){say(q("#rE"),t,ok);var s=q("#s3M");if(s)say(s,t,ok)}
window.SGSAlerts={toggle:function(){if(ab)ab.click()},find:function(){if(cr)findSub()}};
function save(s){var j=s.toJSON();return callD("alertOn",{endpoint:s.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth}).then(function(){sub=s;remember(cr.login);alUI(true)})}
if(ab)ab.onclick=function(){
  if(!can)return alSay("This browser can't show alerts. On iPhone, add the site to the Home Screen first.");
  ab.disabled=true;alSay("");
  var done=function(){ab.disabled=false};
  if(sub){callD("alertOff",{endpoint:sub.endpoint}).then(function(){sub=null;remember("");alUI(false);alSay("Alerts are off on this device.",true)}).catch(function(x){alSay(x.message)}).then(done);return}
  Notification.requestPermission().then(function(p){if(p!=="granted")throw new Error("Allow notifications for this site in your browser, then try again.");return navigator.serviceWorker.register("sw.js",{scope:"./"})})
   .then(function(){return Promise.all([navigator.serviceWorker.ready,callD("alertKey")])})
   .then(function(a){return a[0].pushManager.getSubscription().then(function(s){return s||a[0].pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(a[1].key)})})})
   .then(save).then(function(){alSay("Alerts are on. This device now gets team alerts for messages, calls and meetings.",true)})
   .catch(function(x){alSay(x.message||"Alerts could not be turned on.")}).then(done);
};
function remember(v){try{v?localStorage.setItem("sgs_adm_al",v):localStorage.removeItem("sgs_adm_al")}catch(e){}}
/* show the right label when this admin already turned alerts on here */
function findSub(){if(!can)return;sub=null;var on=false;try{on=localStorage.getItem("sgs_adm_al")===cr.login}catch(e){}
  alUI(false);if(!on||Notification.permission!=="granted")return;
  navigator.serviceWorker.getRegistration("./").then(function(g){return g?g.pushManager.getSubscription():null}).then(function(s){if(s){sub=s;alUI(true)}}).catch(noop)}

/* ---------- meetings and events ---------- */
var card=document.createElement("div");card.className="c ev";
card.innerHTML='<div class="hd"><h3>Meetings and events</h3><button class="b g" id="evN" type="button" aria-expanded="false">Plan one</button></div>'+
 '<form id="evF" hidden><label>Type<select id="evK"><option>Meeting</option><option>Event</option></select></label><label class="wd">Title<input id="evT" maxlength="80" required placeholder="For example: Shift handover"></label>'+
 '<label>Date and time (Cairo)<input id="evW" type="datetime-local" required></label><label>Length<select id="evM"><option value="15">15 minutes</option><option value="30" selected>30 minutes</option><option value="60">1 hour</option><option value="120">2 hours</option><option value="480">All day</option></select></label>'+
 '<label>Place<input id="evP" maxlength="80" placeholder="Online call, or an office"></label><label class="wd">Note<input id="evO" maxlength="300"></label><div class="r wd"><button class="b" id="evS">Save and tell the team</button></div></form>'+
 '<div class="msg" id="evE" role="status"></div><ul id="evL"></ul>';
/* its own tab, Meet (admin3.js adds the button) */
var ms=document.createElement("div");ms.id="t-meet";ms.className="hide";ms.innerHTML='<h2>Meet</h2><p style="color:var(--soft);margin-top:6px">Plan meetings and events, say if you are going, and join the call from here.</p>';ms.appendChild(card);q("#app").appendChild(ms);
var items=[];
function cz(d,o){o.timeZone="Africa/Cairo";return new Date(d).toLocaleString("en-GB",o)}
function cairoNow(){var p={};new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});return p.year+"-"+p.month+"-"+p.day+"T"+p.hour+":"+p.minute}
function paintEv(){
  q("#evL").innerHTML=items.length?items.map(function(e){var s=new Date(e.starts).getTime(),live=Date.now()>s-10*6e4&&Date.now()<s+e.mins*6e4+18e5;
    return'<li data-id="'+e.id+'"><div class="dt"><i>'+cz(s,{month:"short"})+"</i><b>"+cz(s,{day:"numeric"})+"</b></div><div><h4>"+esc(e.title)+"</h4><p>"+cz(s,{weekday:"long",hour:"2-digit",minute:"2-digit"})+", "+(e.mins>=480?"all day":e.mins+" min")+(e.place?", "+esc(e.place):"")+"</p>"+(e.note?"<p>"+esc(e.note)+"</p>":"")+"<p>"+esc(e.kind)+" by "+esc(e.by)+". "+(e.yes.length?"Going: "+esc(e.yes.join(", ")):"Nobody has confirmed yet")+(e.no?". Can't: "+e.no:"")+"</p></div>"+
    '<div class="ac">'+(live?'<button class="j" data-a="join" type="button">Join the call</button>':"")+'<button data-a="yes" type="button" aria-pressed="'+(e.me==="yes")+'">Going</button><button class="no" data-a="no" type="button" aria-pressed="'+(e.me==="no")+'">Can\'t go</button><button data-a="ics" type="button">Add to calendar</button>'+(e.can?'<button data-a="del" type="button">Cancel it</button>':"")+"</div></li>"}).join(""):'<li style="display:block"><p style="margin:0">Nothing planned. Use Plan one to set a meeting or an event.</p></li>';
}
var sig="";function loadEv(force){if(!cr)return;callD("evList").then(function(r){items=r.items||[];var n=JSON.stringify(items)+Math.floor(Date.now()/6e4);if(!force&&n===sig)return;sig=n;if(!card.querySelector("#evL").contains(document.activeElement)||force)paintEv()}).catch(noop)}
q("#evN").onclick=function(){var f=q("#evF");f.hidden=!f.hidden;this.setAttribute("aria-expanded",String(!f.hidden));this.textContent=f.hidden?"Plan one":"Close";if(!f.hidden){q("#evW").min=cairoNow();q("#evT").focus()}};
q("#evF").onsubmit=function(e){e.preventDefault();var b=q("#evS");b.disabled=true;say(q("#evE"),"");
  callD("evSave",{kind:q("#evK").value,title:q("#evT").value,when:q("#evW").value.slice(0,16),mins:q("#evM").value,place:q("#evP").value,note:q("#evO").value}).then(function(){b.disabled=false;q("#evF").reset();q("#evN").click();say(q("#evE"),"Saved. Teammates with alerts on are told now, and again 15 minutes before.",true);loadEv(true)}).catch(function(x){b.disabled=false;say(q("#evE"),x.message)})};
q("#evL").addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(!b)return;var id=+b.closest("li").dataset.id,v=items.filter(function(x){return x.id===id})[0],a=b.dataset.a;if(!v)return;
  if(a==="join")return V.open({room:v.room,title:v.title,me:who(),waitText:"Waiting for the others to join."});
  if(a==="ics")return ics(v);
  if(a==="del"&&!confirm("Cancel “"+v.title+"”? The team is told."))return;
  b.disabled=true;callD(a==="del"?"evDel":"evGo",{id:id,go:a}).then(function(){loadEv(true)}).catch(function(x){b.disabled=false;say(q("#evE"),x.message)})});
function ics(v){var f=function(d){return new Date(d).toISOString().replace(/[-:]|\.\d{3}/g,"")},t=function(s){return String(s||"").replace(/([\\;,])/g,"\\$1").replace(/\r?\n/g,"\\n")},s=new Date(v.starts).getTime();
  var x=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SGS Logistics Egypt//EN","BEGIN:VEVENT","UID:sgs-"+v.id+"@sgslogisticsegypt","DTSTAMP:"+f(Date.now()),"DTSTART:"+f(s),"DTEND:"+f(s+v.mins*6e4),"SUMMARY:"+t(v.title),"LOCATION:"+t(v.place),"DESCRIPTION:"+t(v.note),"BEGIN:VALARM","TRIGGER:-PT15M","ACTION:DISPLAY","DESCRIPTION:"+t(v.title),"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  var l=document.createElement("a");l.href=URL.createObjectURL(new Blob([x],{type:"text/calendar"}));l.download="meeting.ics";document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(l.href);l.remove()},800)}
setInterval(function(){if(cr&&!ms.classList.contains("hide"))loadEv()},20000);
window.SGSMeet=function(){loadEv(true)};
var ot=window.tab;window.tab=function(t){ot(t);if(t==="room"&&cr)findSub()};

/* ---------- employee chat: reactions and read receipts ---------- */
var EM=["❤️","👍","👎","😂","‼️","❓"],NM=["Love","Like","Dislike","Laugh","Emphasise","Question"],cm=q("#cm"),state={seen:0,reacts:[]},forT=null;
function deco(){if(forT!==th)return;var by={};state.reacts.forEach(function(r){(by[r.row]=by[r.row]||[]).push(r.e)});
  qa(".bub[data-r]",cm).forEach(function(b){var t=(by[b.dataset.r]||[]).join(""),o=q(".rx",b);b.tabIndex=0;if((o?o.textContent:"")===t)return;if(o)o.remove();b.classList.toggle("hasrx",!!t);if(t){o=document.createElement("span");o.className="rx";o.textContent=t;b.appendChild(o)}});
  var mine=qa(".bub.me[data-r]",cm),m=mine[mine.length-1],r=q(".rdl",cm);if(!m)return;if(!r){r=document.createElement("div");r.className="rdl"}
  var x=+m.dataset.r<=state.seen?"Read"+(state.seenAt?" "+cz(state.seenAt,{hour:"2-digit",minute:"2-digit"}):""):"Delivered";if(r.textContent!==x)r.textContent=x;if(m.nextSibling!==r)m.after(r)}
function meta(){if(!cr||!th||document.hidden||q("#t-chat").classList.contains("hide"))return;var t=th,b=qa(".bub[data-r]",cm).pop();callD("meta",{thread:t,read:b?+b.dataset.r:0}).then(function(r){if(t!==th)return;state=r;forT=t;deco();var l=q("#apSeen");if(!l){l=document.createElement("div");l.id="apSeen";q("#cv .tc-ch").after(l)}if(window.seenTxt)l.innerHTML=seenTxt(r.last)}).catch(noop)}
setInterval(meta,6000);
if(cm){new MutationObserver(function(l){if(l.some(function(m){return[].some.call(m.addedNodes,function(n){return n.classList&&n.classList.contains("bub")})})){deco();meta()}}).observe(cm,{childList:true});
  var tray=function(b){var o=q(".tbk");if(o){var same=o.parentNode===b;o.remove();if(same)return}var cur=(state.reacts.filter(function(r){return r.mine&&String(r.row)===b.dataset.r})[0]||{}).e,t=document.createElement("div");t.className="tbk";
    t.innerHTML=EM.map(function(e,i){return'<button type="button" aria-label="'+NM[i]+'" class="'+(e===cur?"on":"")+'" data-e="'+e+'">'+e+"</button>"}).join("");b.appendChild(t);
    t.onclick=function(x){x.stopPropagation();var k=x.target.closest("button");if(!k)return;t.remove();b.focus();callD("react",{thread:th,row:+b.dataset.r,e:k.dataset.e===cur?"":k.dataset.e}).then(meta).catch(function(er){say(q("#cE"),er.message)})}};
  cm.addEventListener("click",function(e){if(e.target.closest("a,button,img"))return;var b=e.target.closest(".bub[data-r]");if(b)tray(b)});
  cm.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.matches(".bub[data-r]")){e.preventDefault();tray(e.target);var f=q(".tbk button");if(f)f.focus()}else if(e.key==="Escape"){var o=q(".tbk");if(o)o.remove()}});
  document.addEventListener("click",function(e){var o=q(".tbk");if(o&&!o.parentNode.contains(e.target))o.remove()})}
})();
