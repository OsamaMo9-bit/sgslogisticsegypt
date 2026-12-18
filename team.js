/* SGS Logistics Egypt admin: Logistics team room, and employee details beside each employee chat */
(function(){
"use strict";
if(typeof api!=="function"||typeof tab!=="function")return;
function q(s){return document.querySelector(s)}
function when(at){return new Date(at).toLocaleString("en-GB",{timeZone:"Africa/Cairo",hour:"2-digit",minute:"2-digit",day:"2-digit",month:"short"})}

var css=document.createElement("style");
css.textContent=[
"#tb button[data-t=room]{position:relative}",
"#tb .cnt{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;margin-left:8px;border-radius:999px;background:var(--mag);color:#fff;font-size:12px;font-weight:700}",
"#t-room .chat{max-height:58vh;min-height:300px}",
"#t-room .bub small{display:block;margin-top:4px;opacity:.75;font-size:12px}",
"#t-room .bub b{display:block;font-size:13px;color:var(--sky);margin-bottom:2px}",
"#t-room .day{align-self:center;font-size:12px;color:var(--soft);padding:2px 10px;border:1px solid var(--line);border-radius:999px;margin:6px 0}",
"#t-room textarea{min-height:52px;flex:1 1 220px}",
"#ei{margin:12px 0 6px;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid var(--line)}",
"#ei .eh{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}",
"#ei dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:10px 0 0;font-size:14px}",
"#ei dt{color:var(--soft)}#ei dd{margin:0;word-break:break-word}",
"#ei iframe{width:100%;height:200px;border:0;border-radius:12px;margin-top:12px;background:#1D1A52}",
"#ei .ma{display:inline-block;margin-top:8px;font-size:14px;color:var(--sky)}",
"#ei .nopin{margin-top:10px;font-size:14px;color:#FFD27A}"
].join("\n");
document.head.appendChild(css);

/* ---------- Logistics team room ---------- */
var tb=q("#tb"),rb=document.createElement("button");rb.dataset.t="room";rb.innerHTML='Team room<span class="cnt hide" id="rN"></span>';
rb.onclick=function(){tab("room")};tb.appendChild(rb);
var sec=document.createElement("div");sec.id="t-room";sec.className="hide";
sec.innerHTML='<h2>Logistics team room</h2><p style="color:var(--soft);margin-top:6px">Private to the Logistics admin team. Hand over shifts, flag late cabs and agree on fixes here.</p>'+
'<div class="c"><div class="chat" id="rm" aria-live="polite"></div>'+
'<div class="r"><textarea id="rx" maxlength="2000" placeholder="Message the team. Enter to send, Shift+Enter for a new line"></textarea><button class="b" id="rs">Send</button></div>'+
'<div class="msg" id="rE"></div></div>';
q("#t-not").parentNode.insertBefore(sec,q("#t-not").nextSibling);

var rLast=0,rPoll=null,bg=null,inRoom=false;
function seenKey(){return"sgs_room_seen_"+(cr&&cr.login||"")}
function seen(){try{return+localStorage.getItem(seenKey())||0}catch(e){return 0}}
function markSeen(n){try{localStorage.setItem(seenKey(),String(n))}catch(e){}}
function paint(items){
  var ch=q("#rm"),n=items.length?items[items.length-1].row:0;
  if(n===rLast&&ch.childElementCount)return;rLast=n;
  var day="",h="";
  if(!items.length)h='<p style="color:var(--soft)">No messages yet. Start the conversation.</p>';
  items.forEach(function(m){
    var d=new Date(m.at).toLocaleDateString("en-GB",{timeZone:"Africa/Cairo",weekday:"short",day:"2-digit",month:"short"});
    if(d!==day){day=d;h+='<div class="day">'+esc(d)+"</div>"}
    h+='<div class="bub '+(m.mine?"me":"o")+'">'+(m.mine?"":"<b>"+esc(m.name||m.by)+"</b>")+esc(m.text)+"<small>"+esc(m.by)+" · "+when(m.at)+"</small></div>";
  });
  var atEnd=ch.scrollHeight-ch.scrollTop-ch.clientHeight<60;
  ch.innerHTML=h;if(atEnd||!ch.dataset.once){ch.scrollTop=ch.scrollHeight;ch.dataset.once="1"}
}
function loadRoom(){return api("roomList",{after:0}).then(function(r){
  var items=r.items||[],n=items.length?items[items.length-1].row:0;
  if(inRoom){paint(items);markSeen(n);badge(0)}
  else badge(items.filter(function(m){return m.row>seen()&&!m.mine}).length);
}).catch(function(){})}
function badge(k){var e=q("#rN");e.textContent=k>99?"99+":k;e.classList.toggle("hide",!k)}
function send(){
  var t=q("#rx").value.trim(),b=q("#rs");if(!t)return;b.disabled=true;say(q("#rE"),"");
  api("roomSend",{text:t}).then(function(){b.disabled=false;q("#rx").value="";loadRoom()}).catch(function(x){b.disabled=false;say(q("#rE"),x.message)});
}
q("#rs").onclick=send;
q("#rx").onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}};

var oTab=window.tab;
window.tab=function(t){
  clearInterval(rPoll);inRoom=t==="room";q("#t-room").classList.toggle("hide",!inRoom);
  if(!inRoom)return oTab(t);
  clearInterval(poll);
  document.querySelectorAll("#tb button").forEach(function(b){b.classList.toggle("on",b.dataset.t==="room")});
  document.querySelectorAll('#app > div[id^="t-"]').forEach(function(e){if(e.id!=="t-room")e.classList.add("hide")});
  rLast=-1;loadRoom();rPoll=setInterval(loadRoom,5000);setTimeout(function(){q("#rx").focus()},50);
};
/* unread count while working in other tabs */
bg=setInterval(function(){if(cr&&!inRoom)loadRoom()},20000);
q("#so").addEventListener("click",function(){clearInterval(rPoll);inRoom=false;badge(0);q("#rm").innerHTML="";delete q("#rm").dataset.once});
var oSub=q("#fi").onsubmit;
q("#fi").onsubmit=function(e){oSub.call(this,e);setTimeout(function(){if(cr)loadRoom()},1500)};

/* ---------- employee details beside the employee chat ---------- */
var box=q("#cv .c"),shown=null;
var ei=document.createElement("div");ei.id="ei";ei.className="hide";
box.insertBefore(ei,q("#cm"));
function row(k,v){return v?"<dt>"+k+"</dt><dd>"+v+"</dd>":""}
function card(u){
  if(!u){ei.innerHTML='<small style="color:var(--soft)">No profile found for this ID.</small>';return}
  var miss=u.missing||[],ll=u.lat!=null&&u.lng!=null?u.lat+","+u.lng:"";
  var h='<div class="eh"><b>'+esc(u.name||u.id)+'</b><span class="chip '+(miss.length?"w":"ok")+'">'+(miss.length?"Profile incomplete":"Profile complete")+"</span></div><dl>"+
    row("ID",esc(u.id))+
    row("Mobile",u.phone?'<a href="tel:'+esc(u.phone)+'" style="color:var(--sky)">'+esc(u.phone)+"</a>":"")+
    row("Status",esc(u.status))+
    row("Job title",esc(u.title))+
    row("Account",esc(u.account)+(u.program==="Training"&&u.wave?" · wave "+esc(u.wave):""))+
    row("Office",esc(u.office||u.city))+
    row("Shift",u.shiftStart?esc(u.shiftStart)+" – "+esc(u.shiftEnd):"")+
    row("Pickup time",esc(u.pickup))+
    row("Address",esc(u.address))+
    row("Landmark",esc(u.landmark))+
    row("Inductions",esc(u.training||"Not taken"))+
    (miss.length?row("Missing",esc(miss.join(", "))):"")+"</dl>";
  var d=.006,bb=[u.lng-d,u.lat-d,u.lng+d,u.lat+d].join(",");
  if(ll)h+='<iframe loading="lazy" title="Pickup location of '+esc(u.name||u.id)+'" src="https://www.openstreetmap.org/export/embed.html?bbox='+encodeURIComponent(bb)+'&layer=mapnik&marker='+encodeURIComponent(ll)+'"></iframe>'+
    '<a class="ma" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ll)+'">Open pickup location in Google Maps</a>';
  else h+='<p class="nopin">No pickup location saved yet.</p>';
  h+='<div class="r"><input class="pa" maxlength="200" placeholder="Alert to this employee\'s phone, e.g. Your cab is 10 minutes away"><button class="b g pb" type="button">Send alert</button></div><div class="msg pm"></div>';
  ei.innerHTML=h;
  var pa=ei.querySelector(".pa"),pb=ei.querySelector(".pb"),pm=ei.querySelector(".pm");
  pb.onclick=function(){var t=pa.value.trim();if(!t)return say(pm,"Write the alert first.");pb.disabled=true;
    api("pushSend",{id:u.id,title:"Logistics team",body:t}).then(function(r){pb.disabled=false;pa.value="";say(pm,r.phones?"Sent to "+r.phones+" phone(s).":"Saved, but this employee has not turned on alerts yet. Message them in the chat too.",!!r.phones)},function(x){pb.disabled=false;say(pm,x.message)})};
}
/* Notice tab: alert every phone */
var nt=q("#t-not");
if(nt){var ab=document.createElement("div");ab.innerHTML='<h2 style="margin-top:30px">Alert all phones</h2><p style="color:var(--soft)">Sends a notification right now to every employee who turned on alerts. <span id="apN"></span></p><textarea id="apT" maxlength="200" placeholder="For example: Heavy rain today. Cabs may be 15 minutes late."></textarea><div class="r"><button class="b" id="apS" type="button">Send to all phones</button></div><div class="msg" id="apM"></div>';
  nt.appendChild(ab);
  q("#apS").onclick=function(){var t=q("#apT").value.trim(),b=this;if(!t)return say(q("#apM"),"Write the alert first.");if(!confirm("Send this alert to every phone now?"))return;b.disabled=true;
    api("pushSend",{id:"all",title:"SGS Logistics Egypt",body:t}).then(function(r){b.disabled=false;q("#apT").value="";say(q("#apM"),"Sent to "+r.phones+" phone(s).",true)},function(x){b.disabled=false;say(q("#apM"),x.message)})};
  var oT2=window.tab;window.tab=function(t){oT2(t);if(t==="not"&&cr)api("pushStats",{}).then(function(r){q("#apN").textContent=r.people+" employee(s) have alerts on."}).catch(function(){})};
}
var oLT=window.loadThread;
window.loadThread=function(quiet){
  oLT(quiet);
  if(th&&th!==shown){shown=th;ei.classList.remove("hide");ei.innerHTML='<small style="color:var(--soft)">Loading employee details…</small>';
    var want=th;api("empInfo",{id:th}).then(function(u){if(want===th)card(u)}).catch(function(x){if(want===th)ei.textContent=x.message})}
};
})();
