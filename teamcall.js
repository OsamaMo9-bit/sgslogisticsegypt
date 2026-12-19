/* SGS Logistics Egypt admin: voice calls in the team room and in employee chats,
   incoming-call banners, Spotlight search (Ctrl/Cmd + K), quick replies and Excel export.
   Needs voicecall.js, and runs after admin.html's own script and team.js. */
(function(){
"use strict";
if(typeof api!=="function"||typeof tab!=="function"||!window.SGSCall)return;
var V=window.SGSCall;
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function myName(){return(window.me&&(me.name||me.n||me.fullName))||(window.cr&&cr.login)||"Admin"}
function myId(){return window.cr&&cr.login||"admin"}
function noop(){}
var PH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg>';

var css=document.createElement("style");css.textContent=[
/* shared glass look, in Sutherland colours */
".tc-btn{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:9px 16px;font:600 14px/1 -apple-system,BlinkMacSystemFont,Inter,'Segoe UI',sans-serif;color:#fff;background:linear-gradient(160deg,#1FD14B,#0E9F38);cursor:pointer;box-shadow:0 10px 24px -12px rgba(31,209,75,.8);transition:transform .3s cubic-bezier(.34,1.56,.64,1)}",
".tc-btn:hover{transform:translateY(-1px)}.tc-btn:active{transform:scale(.96)}.tc-btn:disabled{opacity:.5}",
".tc-btn svg,.tc-ic svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}",
".tc-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}",
".tc-live{display:none;align-items:center;gap:12px;margin-top:12px;padding:12px 12px 12px 16px;border-radius:22px;background:linear-gradient(120deg,rgba(31,209,75,.16),rgba(142,209,252,.1));border:1px solid rgba(31,209,75,.35)}",
".tc-live.on{display:flex}.tc-live .d{width:10px;height:10px;border-radius:50%;background:#1FD14B;animation:tcp 1.6s infinite}",
"@keyframes tcp{70%{box-shadow:0 0 0 8px rgba(31,209,75,0)}0%{box-shadow:0 0 0 0 rgba(31,209,75,.6)}}",
".tc-live .tx{flex:1;min-width:0}.tc-live .tx b{display:block;font-size:15px}.tc-live .tx span{font-size:13px;color:var(--soft)}",
".tc-ic{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.08);color:var(--ink);cursor:pointer;margin-right:8px}",
"#cv .tc-ch{display:flex;align-items:center;justify-content:space-between;gap:10px}",
/* quick replies */
"#cv,#cl,#cv .c{min-width:0}",
".tc-qr{width:100%;max-width:100%;display:flex;gap:8px;overflow-x:auto;padding:4px 0 2px;margin-top:10px;scrollbar-width:none}.tc-qr::-webkit-scrollbar{display:none}",
".tc-qr button{flex:none;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:rgba(255,255,255,.07);color:var(--ink);border-radius:999px;padding:7px 13px;font:500 13px/1.2 -apple-system,BlinkMacSystemFont,Inter,sans-serif;cursor:pointer;max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .2s}",
".tc-qr button:hover{background:rgba(255,255,255,.14)}.tc-qr button.ad{color:var(--sky);border-style:dashed}",
".tc-qr button i{font-style:normal;opacity:.7;margin-left:2px}",
"html.day .tc-qr button{background:#fff}",
/* spotlight */
".tc-sp{position:fixed;inset:0;z-index:8500;display:flex;justify-content:center;align-items:flex-start;padding:12vh 14px 14px;background:rgba(10,9,32,0);backdrop-filter:blur(0);-webkit-backdrop-filter:blur(0);transition:background .35s,backdrop-filter .35s}",
".tc-sp[hidden]{display:none}.tc-sp.on{background:rgba(10,9,32,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}",
".tc-sb{width:min(620px,100%);border-radius:26px;overflow:hidden;color:#F7F6FB;background:rgba(29,26,82,.82);border:1px solid rgba(142,209,252,.22);backdrop-filter:blur(30px) saturate(170%);-webkit-backdrop-filter:blur(30px) saturate(170%);box-shadow:0 40px 90px -30px rgba(0,0,0,.8);transform:translateY(-14px) scale(.97);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.25,1.15),opacity .3s}",
".tc-sp.on .tc-sb{transform:none;opacity:1}",
".tc-si{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.1)}",
".tc-si svg{width:22px;height:22px;flex:none;fill:none;stroke:#C9C6E6;stroke-width:2;stroke-linecap:round}",
".tc-si input{flex:1;border:0!important;background:none!important;padding:4px 0!important;font:500 21px/1.2 -apple-system,BlinkMacSystemFont,Inter,sans-serif!important;color:#F7F6FB!important;outline:0}",
".tc-si kbd{font:600 12px system-ui;color:#C9C6E6;border:1px solid rgba(255,255,255,.2);border-radius:6px;padding:2px 6px}",
".tc-rs{max-height:56vh;overflow-y:auto;padding:8px}",
".tc-rs h4{margin:10px 12px 4px;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#C9C6E6}",
".tc-rs button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;color:inherit;text-align:left;padding:10px 12px;border-radius:14px;font:15px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;cursor:pointer}",
".tc-rs button.on,.tc-rs button:hover{background:linear-gradient(160deg,#D6206E,#7A2A8F);color:#fff}",
".tc-rs button i{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-style:normal;font-weight:700;font-size:13px;background:rgba(255,255,255,.12)}",
".tc-rs button span{flex:1;min-width:0}.tc-rs button small{display:block;color:#C9C6E6;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
".tc-rs button.on small,.tc-rs button:hover small{color:rgba(255,255,255,.8)}",
".tc-rs p{margin:14px 12px;color:#C9C6E6;font-size:14px}",
/* toast */
".tc-toast{position:fixed;left:50%;bottom:90px;z-index:8600;transform:translate(-50%,30px);opacity:0;padding:11px 18px;border-radius:999px;color:#fff;font:600 14px -apple-system,BlinkMacSystemFont,Inter,sans-serif;background:rgba(22,20,63,.92);border:1px solid rgba(142,209,252,.25);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);transition:transform .45s cubic-bezier(.2,.9,.25,1.15),opacity .3s;pointer-events:none}",
".tc-toast.on{transform:translate(-50%,0);opacity:1}",
".tc-ex{margin-left:auto}","#so{white-space:nowrap}","@media (max-width:420px){.tc-ic{width:36px;height:36px;margin-right:4px}}",
"@media (prefers-reduced-motion:reduce){.tc-live .d{animation:none}.tc-sb,.tc-toast,.tc-btn{transition:none}}"
].join("\n");document.head.appendChild(css);

function toast(t){var e=q(".tc-toast")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"tc-toast"}));e.setAttribute("role","status");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove("on")},2600)}

/* ================= team room calls ================= */
var room=q("#t-room");
function join(code,title,wait){
  V.open({room:code,title:title||"Logistics team room",me:{id:myId(),name:myName()},waitText:wait||"Waiting for the team to join. They see your call in the team room."});
}
function startTeam(){
  if(V.active()){V.show();return}
  var code=V.code(),b=q("#tcCall");b.disabled=true;
  api("roomSend",{text:V.text(myName()+" started a team voice call.",code)}).then(function(){b.disabled=false;join(code)}).catch(function(x){b.disabled=false;say(q("#rE"),x.message)});
}
if(room){
  var h2=q("h2",room),hd=document.createElement("div");hd.className="tc-hd";h2.parentNode.insertBefore(hd,h2);hd.appendChild(h2);
  hd.insertAdjacentHTML("beforeend",'<button class="tc-btn" id="tcCall" type="button">'+PH+"Start a voice call</button>");
  q("#tcCall").onclick=startTeam;
  var live=document.createElement("div");live.className="tc-live";live.id="tcLive";live.setAttribute("aria-live","polite");
  live.innerHTML='<i class="d" aria-hidden="true"></i><div class="tx"><b>Call in progress</b><span id="tcWho"></span></div><button class="tc-btn" type="button" id="tcJoin">'+PH+"Join</button>";
  var firstC=q(".c",room);room.insertBefore(live,firstC);
}
/* turn call messages into cards, in the team room and the employee chat */
function deco(){
  V.decorate(q("#rm"),".bub",function(bub,before){return before.replace(/ Join:?$/,"")||"Team voice call"},function(code){join(code)});
  V.decorate(q("#cm"),".bub",function(bub,before){return/^Voice call from/.test(before)?"Your call to "+(q("#ct").textContent||"").split(" ")[0]:"Voice call request"},function(code){join(code,q("#ct").textContent||"Employee call","Waiting for "+(q("#ct").textContent||"the employee")+" to join.")});
  /* chat list previews: hide the join code */
  qa("#cl .cl small").forEach(function(e){if(/#call-/.test(e.textContent))e.textContent=e.textContent.replace(/\s*Join:?\s*#call-[a-z0-9]+/i,"").trim()||"Voice call"});
  liveWatch();
}
var mo=new MutationObserver(function(){mo.disconnect();deco();watch()});
function watch(){["#rm","#cm","#cl"].forEach(function(s){var e=q(s);if(e)mo.observe(e,{childList:true,subtree:true})})}
watch();

/* live card: who is in the newest team call right now */
var liveCode=null,stopPeek=null,liveList=[];
function liveWatch(){
  var cards=qa("#rm .vc-card .jn");if(!cards.length)return;
  /* newest call in the room; the button's handler knows its code via the closure, so read it from the source text instead */
  var codes=lastCodes||[];var code=codes[codes.length-1];if(!code||code===liveCode)return;
  setLive(code);
}
function setLive(code){
  if(stopPeek)stopPeek();liveCode=code;liveList=[];paintLive();
  stopPeek=V.peek(code,function(list){liveList=list;paintLive()});
}
function paintLive(){
  var l=q("#tcLive");if(!l)return;var on=liveList.length>0&&V.active()!==liveCode;
  l.classList.toggle("on",on);
  if(on){var n=liveList.map(function(p){return p.name.split(" ")[0]});q("#tcWho").textContent=n.slice(0,4).join(", ")+(n.length>4?" and "+(n.length-4)+" more":"")+(n.length===1?" is":" are")+" talking now";
    q("#tcJoin").onclick=function(){join(liveCode)}}
}
setInterval(paintLive,3000);

/* ================= background: notice new calls anywhere in admin ================= */
var lastCodes=[],seenTeam=null,seenEmp=null;
function scan(){
  if(!window.cr)return;
  api("roomList",{after:0}).then(function(r){
    var items=(r.items||[]).slice().sort(function(a,b){return a.row-b.row}),codes=[];
    items.forEach(function(m){var c=V.find(m.text);if(c)codes.push({c:c,m:m})});
    lastCodes=codes.map(function(x){return x.c});
    if(codes.length&&codes[codes.length-1].c!==liveCode&&Date.now()-new Date(codes[codes.length-1].m.at).getTime()<12*3600e3)setLive(codes[codes.length-1].c);
    if(seenTeam===null){seenTeam={};codes.forEach(function(x){if(Date.now()-new Date(x.m.at).getTime()>2*60e3)seenTeam[x.c]=1})}
    codes.forEach(function(x){if(seenTeam[x.c])return;seenTeam[x.c]=1;
      if(x.m.mine||V.active()===x.c||Date.now()-new Date(x.m.at).getTime()>10*60e3)return;
      var who=x.m.name||x.m.by||"A teammate";
      V.incoming({title:who+" started a team call",sub:"Logistics team room · internet call",from:who,onYes:function(){join(x.c)},onNo:function(){V.busy(x.c,myName())}});
      if(V.active())V.busy(x.c,myName());
    });
  }).catch(noop);
  api("supportThreads").then(function(r){
    var items=r.items||[];
    if(seenEmp===null){seenEmp={};items.forEach(function(t){var c=V.find(t.text);if(c)seenEmp[c]=1});return}
    items.forEach(function(t){var c=V.find(t.text);if(!c||seenEmp[c])return;seenEmp[c]=1;
      if(t.role==="admin"||V.active()===c)return;
      if(V.active())V.busy(c,myName());
      V.incoming({title:(t.name||t.thread)+" is calling",sub:"Employee "+t.thread+" · internet call",from:t.name,onNo:function(){V.busy(c,myName())},onYes:function(){join(c,t.name||t.thread,"Connecting you to "+(t.name||"the employee")+"…")}});
    });
  }).catch(noop);
}
setInterval(scan,60000);document.addEventListener("sgs-new",scan);
var oSub=q("#fi").onsubmit;q("#fi").onsubmit=function(e){oSub.call(this,e);setTimeout(scan,1800);setTimeout(deepLink,1800)};
q("#so").addEventListener("click",function(){seenTeam=seenEmp=null;if(stopPeek)stopPeek();stopPeek=null;liveCode=null;liveList=[];paintLive();if(V.active())V.show()});

/* ================= call an employee from their chat ================= */
var ct=q("#ct");
if(ct){var wrap=document.createElement("div");wrap.className="tc-ch";ct.parentNode.insertBefore(wrap,ct);wrap.appendChild(ct);
  wrap.insertAdjacentHTML("beforeend",'<button class="tc-btn" id="tcEmp" type="button">'+PH+"Call</button>");
  q("#tcEmp").onclick=function(){
    if(!window.th)return;if(V.active()){V.show();return}
    var id=th,nm=ct.textContent.replace(/\s+\d+$/,"").trim()||id,code=V.code(),b=this;b.disabled=true;
    api("supportReply",{thread:id,text:V.text("Voice call from the Logistics team. Open Help in the portal to answer.",code)}).then(function(){
      b.disabled=false;
      join(code,nm,"Calling "+nm+"… They see it in Help, and their phone gets an alert if they turned alerts on.");
      api("pushSend",{id:id,title:"Logistics team is calling",body:"Open Help in the portal to answer the internet call."}).catch(noop);
      if(typeof loadThread==="function"){lastRow=0;loadThread()}
    }).catch(function(x){b.disabled=false;say(q("#cE"),x.message)});
  };
}

/* ================= quick replies in the employee chat ================= */
var QD=["Thanks, we're checking this now and will reply shortly.","Your cab is on the way.","Please share your pickup location in My profile so the driver can find you.","Your refund is approved and will be paid soon.","For anything urgent, please call the hotline 01000094944."];
function qKey(){return"sgs_qr_"+myId()}
function qList(){try{var l=JSON.parse(localStorage.getItem(qKey())||"null");return Array.isArray(l)?l:QD.slice()}catch(e){return QD.slice()}}
function qSave(l){try{localStorage.setItem(qKey(),JSON.stringify(l.slice(0,20)))}catch(e){}}
var cx=q("#cx");
if(cx){var qr=document.createElement("div");qr.className="tc-qr";qr.setAttribute("aria-label","Quick replies");cx.closest(".r").parentNode.insertBefore(qr,cx.closest(".r"));
  function qPaint(){qr.innerHTML=qList().map(function(t,i){return'<button type="button" data-i="'+i+'" title="'+esc(t)+'">'+esc(t)+'<i aria-label="Remove" data-x="'+i+'">×</i></button>'}).join("")+'<button type="button" class="ad" id="tcQA">+ Save reply</button>'}
  qr.addEventListener("click",function(e){var x=e.target.closest("[data-x]"),b=e.target.closest("button");if(!b)return;
    if(x){e.stopPropagation();var l=qList();l.splice(+x.dataset.x,1);qSave(l);qPaint();toast("Quick reply removed");return}
    if(b.id==="tcQA"){var t=cx.value.trim();if(!t){cx.focus();cx.placeholder="Write the reply, then press + Save reply";return}var l2=qList();if(l2.indexOf(t)<0){l2.unshift(t);qSave(l2);qPaint();toast("Saved as a quick reply")}return}
    cx.value=qList()[+b.dataset.i]||"";cx.focus()});
  qPaint();
}

/* ================= export to Excel (CSV opens in Excel, Arabic kept) ================= */
function csv(rows,name){
  var out="\ufeff"+rows.map(function(r){return r.map(function(v){v=v==null?"":String(v);if(/^[=+\-@]/.test(v))v="'"+v;return/[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(",")}).join("\r\n");
  var a=document.createElement("a"),u=URL.createObjectURL(new Blob([out],{type:"text/csv;charset=utf-8"}));
  a.href=u;a.download=name+"-"+new Date().toISOString().slice(0,10)+".csv";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},500);
}
function exBtn(where,label,fn){var r=q(where);if(!r)return;var b=document.createElement("button");b.className="b g tc-ex";b.type="button";b.textContent=label;r.appendChild(b);
  b.onclick=function(){b.disabled=true;var t=b.textContent;b.textContent="Preparing…";fn().then(function(n){toast(n+" rows exported")}).catch(function(x){toast(x.message)}).then(function(){b.disabled=false;b.textContent=t})}}
exBtn("#t-ref .r","Export to Excel",function(){return api("refundList").then(function(r){var f=q("#rf").value,it=(r.items||[]).filter(function(x){return!f||x.status===f});
  csv([["Reference","Status","Amount (EGP)","Name","Employee ID","Mobile","Trip","Trip date","Reason","Pay by","Pay to","Details","Note"]].concat(it.map(function(x){return[x.ref,x.status,x.amount,x.name,x.id,x.mobile,x.trip,x.tripDate,x.reason,x.method,x.payTo,x.details,x.note]})),"sgs-refunds"+(f?"-"+f.toLowerCase():""));return it.length})});
exBtn("#t-ppl .r","Export to Excel",function(){return api("listUsers",{q:q("#pq").value}).then(function(r){var it=r.items||[];
  csv([["Employee ID","Name","Status","Mobile","Job title","City","Account","Wave","Inductions","Pickup time"]].concat(it.map(function(u){return[u.id,u.name,u.status,u.phone,u.title,u.city,u.account,u.wave,u.training,u.pickup]})),"sgs-employees");return it.length})});

/* ================= Spotlight: Ctrl/Cmd + K ================= */
var TABS=[["rep","Reports","Live numbers for today"],["ref","Refunds","Approve, pay or reject"],["chat","Chat","Employee messages"],["ppl","People","Find and manage employees"],["not","Notice","Announcement and phone alerts"],["room","Team room","Talk to the Logistics team"],["auto","Automations","Pickup and drop reminders"]];
var sp=document.createElement("div");sp.className="tc-sp";sp.hidden=true;
sp.innerHTML='<div class="tc-sb" role="dialog" aria-modal="true" aria-label="Search"><div class="tc-si"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="tcQ" placeholder="Search employees, or jump to a tab" autocomplete="off" aria-controls="tcR"><kbd>esc</kbd></div><div class="tc-rs" id="tcR" role="listbox"></div></div>';
document.body.appendChild(sp);
var sel=0,acts=[],deb=0,reqN=0;
function spOpen(){if(!window.cr)return;sp.hidden=false;requestAnimationFrame(function(){sp.classList.add("on")});var i=q("#tcQ");i.value="";spPaint([]);setTimeout(function(){i.focus()},30)}
function spClose(){sp.classList.remove("on");setTimeout(function(){sp.hidden=true},300)}
function spPaint(people,loading){
  var t=q("#tcQ").value.trim().toLowerCase();acts=[];var h="";
  var tabs=TABS.filter(function(x){return q('#tb button[data-t="'+x[0]+'"]')&&(!t||x[1].toLowerCase().indexOf(t)>-1||x[2].toLowerCase().indexOf(t)>-1)});
  if(!t||"call voice".indexOf(t)>-1||/call|voice/.test(t)){tabs=tabs;acts.push({k:"call"})}
  if(tabs.length){h+="<h4>Go to</h4>";tabs.forEach(function(x){acts.push({k:"tab",t:x[0]})})}
  var html=[];acts.forEach(function(a,i){
    if(a.k==="call")html.push('<button role="option" data-i="'+i+'"><i>'+PH+"</i><span>Start a team voice call<small>Everyone in the team room can join</small></span></button>");
    if(a.k==="tab"){var x=TABS.filter(function(y){return y[0]===a.t})[0];html.push('<button role="option" data-i="'+i+'"><i>'+x[1][0]+"</i><span>"+esc(x[1])+"<small>"+esc(x[2])+"</small></span></button>")}
  });
  h=(acts.length?"<h4>Go to</h4>":"")+html.join("");
  if(people.length){h+="<h4>Employees</h4>";people.forEach(function(u){var i=acts.length;acts.push({k:"emp",u:u});h+='<button role="option" data-i="'+i+'"><i>'+esc(String(u.name||"?").split(/\s+/).map(function(w){return w[0]}).slice(0,2).join(""))+"</i><span>"+esc(u.name)+"<small>"+esc(u.id)+" · "+esc(u.phone||"")+" · "+esc(u.title||"")+"</small></span></button>"})}
  else if(t.length>1)h+=loading?"<p>Searching…</p>":"<p>No employee matches “"+esc(t)+"”.</p>";
  var R=q("#tcR");R.innerHTML=h;sel=Math.min(sel,Math.max(0,acts.length-1));mark();
}
function mark(){qa("#tcR button").forEach(function(b){var on=+b.dataset.i===sel;b.classList.toggle("on",on);b.setAttribute("aria-selected",String(on));if(on)b.scrollIntoView({block:"nearest"})})}
function run(a){if(!a)return;spClose();
  if(a.k==="tab")tab(a.t);
  else if(a.k==="call"){tab("room");startTeam()}
  else if(a.k==="emp"){tab("chat");th=a.u.id;lastRow=0;q("#cv").classList.remove("hide");q("#ct").textContent=a.u.name+" "+a.u.id;loadThread()}}
q("#tcQ").addEventListener("input",function(){sel=0;var t=this.value.trim();clearTimeout(deb);spPaint([],t.length>1);if(t.length<2)return;var n=++reqN;
  deb=setTimeout(function(){api("listUsers",{q:t}).then(function(r){if(n===reqN)spPaint((r.items||[]).slice(0,8))}).catch(function(){if(n===reqN)spPaint([])})},250)});
q("#tcQ").addEventListener("keydown",function(e){
  if(e.key==="ArrowDown"){e.preventDefault();sel=Math.min(acts.length-1,sel+1);mark()}
  else if(e.key==="ArrowUp"){e.preventDefault();sel=Math.max(0,sel-1);mark()}
  else if(e.key==="Enter"){e.preventDefault();run(acts[sel])}
  else if(e.key==="Escape"){e.preventDefault();spClose()}});
q("#tcR").addEventListener("click",function(e){var b=e.target.closest("button");if(b)run(acts[+b.dataset.i])});
sp.addEventListener("mousedown",function(e){if(e.target===sp)spClose()});
document.addEventListener("keydown",function(e){if((e.metaKey||e.ctrlKey)&&(e.key==="k"||e.key==="K")){e.preventDefault();sp.hidden?spOpen():spClose()}});
/* a search button beside the day / night switch */
var so=q("#so");if(so){var sb=document.createElement("button");sb.className="tc-ic hide";sb.id="tcS";sb.type="button";sb.setAttribute("aria-label","Search (Ctrl or Cmd + K)");sb.title="Search  Ctrl/⌘ K";
  sb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';sb.onclick=spOpen;so.parentNode.insertBefore(sb,so);
  new MutationObserver(function(){sb.classList.toggle("hide",so.classList.contains("hide"))}).observe(so,{attributes:true,attributeFilter:["class"]})}

/* ================= open a tab from the address, e.g. admin.html#room ================= */
function deepLink(){var h=(location.hash||"").slice(1);if(window.cr&&h&&q('#tb button[data-t="'+h+'"]'))tab(h)}
})();
