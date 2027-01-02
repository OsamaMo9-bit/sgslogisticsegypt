/* SGS Logistics Egypt admin: alarm for new messages, Meet and Tickets tabs, employee data inside Reports,
   trip alerts as cards in the Team room, and Settings with admin accounts and access levels.
   Access is enforced by the database; hiding a tab here is only for tidiness. Runs last. */
(function(){
"use strict";
if(typeof api!=="function"||typeof tab!=="function")return;
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function noop(){}
function E(fn,o){if(!cr)return Promise.reject(new Error("Sign in first."));var x={login:cr.login,pin:cr.pin};for(var k in o)x[k]=o[k];
  return fetch(U+"/rest/v1/rpc/sgs_call_e",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({fn:fn,a:[x]})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"Something went wrong.");return j})},function(){throw new Error("No connection.")})}
function cz(d,o){o.timeZone="Africa/Cairo";return new Date(d).toLocaleString("en-GB",o)}
function dt(d){return d?cz(d,{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"Never"}
function seenTxt(d){if(!d)return'<span class="lsn">Not seen yet</span>';var ms=Date.now()-new Date(d).getTime(),day=function(x){return cz(x,{year:"numeric",month:"2-digit",day:"2-digit"})};
  if(ms<12e4)return'<span class="lsn on">Online now</span>';
  var t=cz(d,{hour:"2-digit",minute:"2-digit"});return'<span class="lsn">Last seen '+(day(d)===day(Date.now())?t:day(d)===day(Date.now()-864e5)?"yesterday "+t:dt(d))+"</span>"}
window.seenTxt=seenTxt;
function openChat(id,name){tab("chat");window.th=id;window.lastRow=0;q("#cv").classList.remove("hide");q("#ct").textContent=(name||"")+" "+id;loadThread()}
window.SGSOpenChat=openChat;

var css=document.createElement("style");css.textContent=[
".lsn{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:500;color:var(--soft)}.lsn.on{color:var(--ok)}.lsn.on::before{content:'';width:8px;height:8px;border-radius:50%;background:#1FD14B}html.day .lsn.on{color:#0B6B2A}",
"#t-room .mem .lsn{font-size:11px;line-height:1.2;text-align:center;display:block}#t-room .mem .lsn::before{display:none}",
".sg3{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}.sg3 button{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid var(--line);background:none;color:var(--ink);font-weight:600}.sg3 button[aria-pressed=true]{background:#F7F6FB;color:#16143F;border-color:#F7F6FB}html.day .sg3 button[aria-pressed=true]{background:#16143F;color:#fff}",
".tw{overflow-x:auto;margin-top:12px;border:1px solid var(--line);border-radius:18px}.tw table{border-collapse:collapse;width:100%;min-width:760px;font-size:14px}.tw th,.tw td{padding:12px 14px;text-align:left;vertical-align:middle;border-top:1px solid var(--line)}.tw thead th{border-top:0;font-size:13px;color:var(--soft);font-weight:600;white-space:nowrap}.tw td small{display:block;color:var(--soft)}.tw td b{font-weight:650}.tw a{color:var(--sky)}html.day .tw a{color:#0B6AA8}html.day .tw{background:#fff}",
".tw input{width:96px;min-height:44px;padding:8px 10px}.tw .b,.t3 .b,.ad .b{min-height:44px}",
".t3{margin-top:12px}.t3 h3{font-size:17px}.t3 p{margin:8px 0 0;white-space:pre-wrap}.t3 .hd{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}",
"#tb .cnt{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--mag);color:#fff;font-size:12px;font-weight:700}#tb .on .cnt{background:#fff;color:#16143F}",
/* trip alerts in the team room */
"#rm .bub.trp{align-self:stretch;max-width:100%;margin:4px 8px 8px;padding:12px 14px;border-radius:20px;background:rgba(142,209,252,.14)!important;color:var(--ink)!important;display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:2px 14px;align-items:center;white-space:normal}#rm .bub.trp::before{display:none}",
"#rm .trp .ic{grid-row:span 2;width:56px}#rm .trp .ic svg{width:56px;height:56px;display:block}#rm .trp h4{margin:0;font-size:16px}#rm .trp .nm{font-size:14px;color:var(--soft)}#rm .trp .go{grid-row:1/3;grid-column:3;display:flex;gap:8px;flex-wrap:wrap}#rm .trp .go>*{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:none;color:var(--ink);font:600 14px/1 inherit;text-decoration:none;cursor:pointer}",
"#rm .bub.trp.sos{background:#8E1B1B!important;color:#fff!important}#rm .trp.sos .nm{color:#FFE1DF}#rm .trp.sos .go>*{color:#fff;border-color:rgba(255,255,255,.6)}",
"@media(max-width:560px){#rm .bub.trp{grid-template-columns:56px minmax(0,1fr)}#rm .trp .go{grid-row:auto;grid-column:1/-1;margin-top:8px}}",
/* alarm banner */
".al3{position:fixed;z-index:8800;top:max(14px,env(safe-area-inset-top));right:14px;width:min(400px,calc(100% - 28px));display:grid;gap:10px}",
".al3>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:14px 14px 14px 18px;border-radius:22px;background:#201D54;color:#F7F6FB;box-shadow:0 24px 60px -20px rgba(0,0,0,.8);animation:al3 .45s cubic-bezier(.2,.9,.25,1.1)}@keyframes al3{from{transform:translateY(-30px);opacity:0}}",
".al3 .sos{background:#8E1B1B}.al3 b{font-size:16px}.al3 p{margin:0;font-size:14px;color:#DCDAF0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.al3 .rw{grid-column:2;grid-row:1/3;display:flex;gap:6px}.al3 button{min-height:44px;padding:0 14px;border:0;border-radius:999px;background:#F7F6FB;color:#16143F;font-weight:650}.al3 button.x{background:rgba(255,255,255,.18);color:#fff;width:44px;padding:0;font-size:20px}",
/* settings */
".ad h3{font-size:18px}.ad .hd{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.ad form{display:grid;gap:4px;margin-top:8px}.ad .ars{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:4px 14px;margin:8px 0 4px;padding:0;border:0}.ad .ars legend{padding:0;font-size:14px;color:var(--soft)}.ad .ars label,.ad .sw{display:flex;align-items:center;gap:10px;min-height:44px;margin:0;color:var(--ink);font-size:15px}.ad .ars input,.ad .sw input{width:22px;height:22px;flex:none;accent-color:#D6206E}",
".ad ul{margin:8px 0 0;padding:0;list-style:none;font-size:14px;color:var(--soft)}.ad li{padding:6px 0}",
".ad form[hidden],.ad .ars[hidden],.ev form[hidden]{display:none}",
/* the top bar fits a phone */
"@media(max-width:560px){.top{flex-wrap:wrap;gap:10px;justify-content:flex-end}.top>span:first-child{flex:1 1 100%}}",
"@media(prefers-reduced-motion:reduce){.al3>div{animation:none}}"
].join("\n");document.head.appendChild(css);

/* ================= sounds ================= */
var AC=null,snd=true;try{snd=localStorage.getItem("sgs_adm_snd")!=="0"}catch(e){}
function wake(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}}
["pointerdown","keydown"].forEach(function(e){document.addEventListener(e,wake,{passive:true})});
function beep(seq,type){if(!snd)return;wake();if(!AC)return;seq.forEach(function(n){var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+n[1];o.type=type||"sine";o.frequency.setValueAtTime(n[0],t);if(n[3])o.frequency.linearRampToValueAtTime(n[3],t+n[2]);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.02);g.gain.setValueAtTime(.22,t+n[2]*.6);g.gain.exponentialRampToValueAtTime(.001,t+n[2]);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+n[2]+.02)})}
var SN={chat:function(){beep([[880,0,.16],[1175,.18,.16],[1568,.36,.3],[880,.9,.16],[1175,1.08,.16],[1568,1.26,.3]])},soft:function(){beep([[988,0,.14],[1319,.14,.2]])},trip:function(){beep([[659,0,.2],[880,.22,.34]])},sos:function(){beep([[620,0,.5,1080],[1080,.5,.5,620],[620,1,.5,1080]],"triangle")}};

/* ================= tabs ================= */
var app=q("#app"),tb=q("#tb"),AREA={rep:["rep","ppl"],auto:["auto"],ref:["ref"],chat:["chat"],tix:["tix"],not:["not"],room:["room"],meet:["meet"],hot:["hot"]};
function can(a){return!!window.me&&(!me.access||me.level==="owner"||me.access.indexOf(a)>-1)}
function canTab(t){return!AREA[t]||AREA[t].some(can)}
function addTab(k,label,icon){var b=document.createElement("button");b.dataset.t=k;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg>'+label;b.onclick=function(){tab(k)};tb.appendChild(b);return b}
addTab("meet","Meet","M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M9 15h6");
addTab("tix","Tickets","M4 7h16v4a2 2 0 000 4v4H4v-4a2 2 0 000-4zM14 7v12").insertAdjacentHTML("beforeend",'<span class="cnt hide" id="txN"></span>');
addTab("task","Tasks","M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2").insertAdjacentHTML("beforeend",'<span class="cnt hide" id="tkN"></span>');
addTab("hot","Hotline Cloud","M4 14v-2a8 8 0 0116 0v2M4 14h3v6H5a1 1 0 01-1-1zM20 14h-3v6h2a1 1 0 001-1zM19 20c0 1-2 2-5 2").insertAdjacentHTML("beforeend",'<span class="cnt hide" id="hcN"></span>');
var hs=document.createElement("div");hs.id="t-hot";hs.className="hide";app.appendChild(hs);
var pb=q('[data-t="ppl"]',tb);if(pb)pb.remove();
["rep","hot","chat","room","task","tix","meet","ref","not","auto","set"].forEach(function(k){var b=q('[data-t="'+k+'"]',tb);if(b)tb.appendChild(b)});
var tx=document.createElement("div");tx.id="t-tix";tx.className="hide";
tx.innerHTML='<h2>Tickets</h2><p style="color:var(--soft);margin-top:6px">Feedback employees send from the portal. They get a chat message when you change a ticket.</p><div class="sg3" id="txS"></div><div class="msg" id="txE" role="status"></div><div id="txL"></div>';
app.appendChild(tx);
var MINE={meet:"t-meet",tix:"t-tix",task:"t-task",hot:"t-hot"},prev=window.tab,now="";
window.tab=function(t){
  if(!canTab(t))t=first();now=t;
  ["t-meet","t-tix","t-task","t-hot"].forEach(function(i){var e=q("#"+i);if(e)e.classList.toggle("hide",MINE[t]!==i)});
  if(MINE[t]){prev("__none");qa('#app > div[id^="t-"]').forEach(function(e){if(e.id!==MINE[t])e.classList.add("hide")})}else prev(t);
  qa("#tb button").forEach(function(b){var on=b.dataset.t===t;b.classList.toggle("on",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  if(t==="meet"&&window.SGSMeet)SGSMeet();if(t==="task"&&window.SGSTasks)SGSTasks();if(t==="hot"&&window.SGSHot)SGSHot();if(t==="tix")loadTix();if(t==="rep")view(VW);if(t==="set")loadSet();
};
function paintTabs(){qa("#tb button").forEach(function(b){b.classList.toggle("hide",!canTab(b.dataset.t))})}
function first(){var b=qa("#tb button").filter(function(x){return canTab(x.dataset.t)})[0];return b?b.dataset.t:"set"}
/* admin.html asks this right after sign in */
window.firstTab=function(){base=marks=null;paintTabs();paintRep();pulse();if(me&&me.starting){setTimeout(function(){say(q("#sM"),"Choose your own PIN now. Your starting PIN stops working 8 hours after it was given.")},300);return"set"}return first()};

/* ================= alarm: one small check every 5 seconds ================= */
var base=null,marks=null,box=document.createElement("div"),title=document.title,unread=0,siren=0;box.className="al3";box.setAttribute("aria-live","assertive");document.body.appendChild(box);
function banner(cls,h,p,go){var d=document.createElement("div");d.className=cls;d.innerHTML="<b></b><p></p><div class=\"rw\"><button type=\"button\">Open</button><button type=\"button\" class=\"x\" aria-label=\"Dismiss\">&times;</button></div>";q("b",d).textContent=h;q("p",d).textContent=p;
  var end=function(){d.remove();if(cls==="sos"&&!q(".sos",box)){clearInterval(siren);siren=0}};qa("button",d)[0].onclick=function(){end();go()};qa("button",d)[1].onclick=end;
  while(box.children.length>3){var o=q(":scope>div:not(.sos)",box);if(!o)break;o.remove()}box.appendChild(d);if(cls!=="sos")setTimeout(end,12000)}
function mark(){unread++;if(document.hidden)document.title="("+unread+") New message · "+title}
document.addEventListener("visibilitychange",function(){if(!document.hidden){unread=0;document.title=title;pulse()}});
function strip(t){return String(t||"").replace(/\s*Location: \S+/,"").replace(/\s+/g," ").trim()}
function pulse(){if(!window.cr)return;
  E("pulse",{vis:!document.hidden}).then(function(r){
    if(!window.me)return;
    if(JSON.stringify(r.access)!==JSON.stringify(me.access||null)||r.level!==me.level){me.access=r.access;me.level=r.level;paintTabs();paintRep();if(now&&!canTab(now))tab(first())}
    var n=q("#txN");n.textContent=r.tix>99?"99+":r.tix;n.classList.toggle("hide",!r.tix);var tn=q("#tkN");tn.textContent=r.todo>99?"99+":r.todo;tn.classList.toggle("hide",!r.todo);
    /* tell the room, the chat and the call watcher only when there is something new */
    var nr=marks&&r.mr!==marks.mr,nc=marks&&r.mc!==marks.mc&&can("chat");marks={mr:r.mr,mc:r.mc};
    if(nr||nc){document.dispatchEvent(new CustomEvent("sgs-new",{detail:{room:!!nr&&can("room"),chat:!!nc}}));if(nc&&now==="chat"){loadThreads();if(window.th)loadThread(true)}}
    var c=r.chat||{row:0},m=r.room||{row:0},s=r.sos||{row:0};
    if(!base){base={c:c.row,m:m.row,s:s.row};return}
    if(s.row>base.s){base.s=s.row;mark();SN.sos();clearInterval(siren);var k=0;siren=setInterval(function(){if(++k>30){clearInterval(siren);siren=0;return}SN.sos()},2200);banner("sos","SOS: "+(s.name||s.thread),"Needs help now. Call them.",function(){can("chat")?openChat(s.thread,s.name):tab("room")});base.c=Math.max(base.c,c.row);base.m=Math.max(base.m,m.row);return}
    var did=false;
    if(m.row>base.m){base.m=m.row;var here=now==="room"&&!document.hidden,call=/(voice|video) call/i.test(m.text);
      if(!call){did=m.by==="TRIP";mark();here?SN.soft():did?SN.trip():SN.chat();if(!here)banner("",did?"Trip alert":(m.name||m.by)+" in Team room",strip(m.text)||"Sent a file",function(){tab("room")})}}
    if(c.row>base.c){base.c=c.row;var seeing=now==="chat"&&window.th===c.thread&&!document.hidden;
      if(!did&&!/talk on a (voice|video) call/i.test(c.text)){mark();seeing?SN.soft():SN.chat();if(!seeing)banner("",c.name||c.thread,strip(c.text)||"Sent a photo",function(){openChat(c.thread,c.name)})}}
  }).catch(function(x){if(/Wrong admin|expired|turned off|Too many/.test(x.message)&&window.cr){q("#so").click();say(q("#mi"),x.message)}})}
setInterval(pulse,5000);
q("#so").addEventListener("click",function(){base=null;now="";clearInterval(siren);siren=0;box.innerHTML="";document.title=title;window.th=null;q("#cv").classList.add("hide")});

/* ================= trip alerts as cards in the team room ================= */
var rm=q("#rm"),KD=[[/^Boarded/,"board","Boarded"],[/^Late cab/,"late","Late cab"],[/^SOS/,"sos","SOS, needs help now"],[/^Arrived/,"arrived","Arrived safe"],[/^Shared/,"cab","Shared their trip"]];
function trips(){qa('.bub[data-by="TRIP"]:not(.trp)',rm).forEach(function(b){
  var t=[].filter.call(b.childNodes,function(n){return n.nodeType===3||n.nodeName==="A"||n.nodeName==="SPAN"}).map(function(n){return n.textContent}).join(""),l=t.split("\n"),w=/^(.*) \(([^)]+)\)$/.exec(l[0].trim())||[0,l[0],""],k=KD.filter(function(x){return x[0].test(l[1]||"")})[0]||KD[0],map=/https:\/\/maps\.google\.com\/\?q=[-\d.,]+/.exec(t),sm=q("small",b);
  b.classList.add("trp");if(k[1]==="sos")b.classList.add("sos");
  b.innerHTML='<div class="ic">'+(window.SGSign?SGSign.svg(k[1]):"")+"</div><h4>"+esc(k[2])+'</h4><div class="nm">'+esc(w[1])+(w[2]?", ID "+esc(w[2]):"")+", "+esc(sm?sm.textContent:"")+'</div><div class="go">'+(map?'<a target="_blank" rel="noopener" href="'+esc(map[0])+'">Map</a>':"")+(w[2]&&can("chat")?'<button type="button">Open chat</button>':"")+"</div>";
  var g=q(".go button",b);if(g)g.onclick=function(){openChat(w[2],w[1])}})}
if(rm)new MutationObserver(trips).observe(rm,{childList:true});

/* ================= Reports: overview, sign-in data, pickups, trip details ================= */
var rep=q("#t-rep"),VW="over",people=[],tripD=1,trItems=[],OVER=[".lv","#rpK","#rpC","#rpE"];
var bar=document.createElement("div");bar.className="sg3";bar.id="rpS";bar.setAttribute("role","group");bar.setAttribute("aria-label","Report");
bar.innerHTML=[["over","Overview"],["sign","Sign-in data"],["pick","Pickups"],["trip","Trip details"]].map(function(x){return'<button type="button" data-v="'+x[0]+'">'+x[1]+"</button>"}).join("");
q("h2",rep).after(bar);
var pv=document.createElement("div");pv.id="rpV";pv.className="hide";
pv.innerHTML='<div class="r"><input id="rvQ" placeholder="Search by name, ID or mobile" aria-label="Search employees"><span class="sg3 hide" id="rvD" style="margin:0"></span><button class="b g" id="rvX" type="button">Export to Excel</button></div><div class="msg" id="rvE" role="status"></div><div id="rvT"></div>';
rep.appendChild(pv);
q("#rvD").innerHTML=[[1,"Today"],[7,"7 days"],[30,"30 days"]].map(function(d){return'<button type="button" data-d="'+d[0]+'">'+d[1]+"</button>"}).join("");
function paintRep(){q('[data-v="over"]',bar).classList.toggle("hide",!can("rep"));["sign","pick","trip"].forEach(function(v){q('[data-v="'+v+'"]',bar).classList.toggle("hide",!can("ppl"))});if(VW==="over"&&!can("rep"))VW="sign";if(VW!=="over"&&!can("ppl"))VW="over"}
function view(v){VW=v;paintRep();v=VW;qa("button",bar).forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.v===v))});
  OVER.forEach(function(s){var e=q(s,rep);if(e)e.classList.toggle("hide",v!=="over")});pv.classList.toggle("hide",v==="over");if(v==="over")return;
  q("#rvQ").classList.toggle("hide",v==="trip");q("#rvD").classList.toggle("hide",v!=="trip");q("#rvT").innerHTML='<p style="color:var(--soft)">Loading…</p>';loadV()}
bar.onclick=function(e){var b=e.target.closest("button");if(b)view(b.dataset.v)};
q("#rvD").onclick=function(e){var b=e.target.closest("button");if(b){tripD=+b.dataset.d;loadV()}};
var db=0;q("#rvQ").oninput=function(){clearTimeout(db);db=setTimeout(loadV,300)};
function loadV(){say(q("#rvE"),"");var v=VW;
  (v==="trip"?E("tripList",{days:tripD}).then(function(r){trItems=r.items}):E("pplList",{q:q("#rvQ").value}).then(function(r){people=r.items})).then(function(){if(v===VW)drawV()}).catch(function(x){say(q("#rvE"),x.message);q("#rvT").innerHTML=""})}
function table(h,rows,none){return rows.length?'<div class="tw" tabindex="0" role="region" aria-label="Table"><table><thead><tr>'+h.map(function(x){return"<th scope=\"col\">"+x+"</th>"}).join("")+"</tr></thead><tbody>"+rows.join("")+"</tbody></table></div>":'<p style="color:var(--soft)">'+none+"</p>"}
function nm(u){return'<td><b><button type="button" class="lk" data-a="manage">'+esc(u.name||"No name")+"</button></b><small>"+esc(u.id)+"</small></td>"}
function day(u){var t=u.today;return t?(t.on?esc(t.start)+" to "+esc(t.end):"Day off"):u.start?esc(u.start)+" to "+esc(u.end):"Not set"}
function drawV(){var T=q("#rvT");
  if(VW==="sign")T.innerHTML=table(["Employee","Mobile","Status","Registered","Last sign-in","Last seen","Phone alerts",""],people.map(function(u){var b=u.status==="Blocked";return'<tr data-id="'+esc(u.id)+'">'+nm(u).replace("</td>",(u.level&&u.level!=="Employee"?'<span class="lv2">'+esc(u.level)+"</span>":"")+"</td>")+"<td>"+esc(u.phone)+'</td><td><span class="chip '+(b?"bad":"ok")+'">'+esc(u.status)+"</span></td><td>"+dt(u.registered)+"</td><td>"+dt(u.signin)+"</td><td>"+seenTxt(u.seen)+"</td><td>"+(u.alerts?"On":"Off")+'</td><td><button type="button" class="b g" data-a="manage">Manage'+(u.tasks?" ("+u.tasks+")":"")+"</button></td></tr>"}),"No one found.");
  else if(VW==="pick")T.innerHTML=table(["Employee","Pickup time","Shift today","Office","Address","Location",""],people.map(function(u){return'<tr data-id="'+esc(u.id)+'">'+nm(u)+'<td><input value="'+esc(u.pickup||"")+'" placeholder="07:30" aria-label="Pickup time for '+esc(u.name)+'"></td><td>'+day(u)+"</td><td>"+esc(u.office||u.city||"")+"</td><td>"+esc(u.address||"Not saved")+(u.landmark?"<small>Near "+esc(u.landmark)+"</small>":"")+"</td><td>"+(u.lat!=null?'<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(u.lat+","+u.lng)+'">Open map</a>':"Not saved")+'</td><td><button type="button" class="b g" data-a="pick">Save</button></td></tr>'}),"No one found.");
  else{qa("#rvD button").forEach(function(b){b.setAttribute("aria-pressed",String(+b.dataset.d===tripD))});
    T.innerHTML=table(["Time","Employee","Update","Location",""],trItems.map(function(t){return'<tr data-id="'+esc(t.id)+'"><td>'+dt(t.at)+"</td>"+nm(t)+'<td><span class="chip '+(t.kind==="SOS"?"bad":t.kind==="Late cab"?"w":"ok")+'">'+esc(t.kind)+"</span></td><td>"+(t.map?'<a target="_blank" rel="noopener" href="'+esc(t.map)+'">Open map</a>':"Not shared")+"</td><td>"+(can("chat")?'<button type="button" class="b g" data-a="chat">Open chat</button>':"")+"</td></tr>"}),"No trip updates in this period.")}}
q("#rvT").addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(!b)return;var tr=b.closest("tr"),id=tr.dataset.id,u=people.filter(function(x){return x.id===id})[0],a=b.dataset.a,bad=function(x){b.disabled=false;say(q("#rvE"),x.message)};
  if(a==="chat"){var t=trItems.filter(function(x){return x.id===id})[0];return openChat(id,t&&t.name)}
  if(a==="pick"){b.disabled=true;return api("userSet",{id:id,pickup:q("input",tr).value.trim()}).then(function(){b.disabled=false;say(q("#rvE"),"Pickup time saved for "+u.name+".",true)}).catch(bad)}
  if(a==="manage"&&window.SGSUser)SGSUser(id,loadV)});
q("#rvX").onclick=function(){var r=VW==="trip"?[["Time","Employee ID","Name","Update","Location"]].concat(trItems.map(function(t){return[dt(t.at),t.id,t.name,t.kind,t.map]})):VW==="pick"?[["Employee ID","Name","Mobile","Pickup time","Shift today","Office","Address","Landmark","Latitude","Longitude"]].concat(people.map(function(u){return[u.id,u.name,u.phone,u.pickup,day(u),u.office||u.city,u.address,u.landmark,u.lat,u.lng]})):[["Employee ID","Name","Mobile","Level","Job title","City","Status","Registered","Last sign-in","Last seen","Phone alerts","Account","Wave","Inductions"]].concat(people.map(function(u){return[u.id,u.name,u.phone,u.level,u.title,u.city,u.status,dt(u.registered),dt(u.signin),dt(u.seen),u.alerts?"On":"Off",u.account,u.wave,u.training]}));
  var o="\ufeff"+r.map(function(x){return x.map(function(v){v=v==null?"":String(v);if(/^[=+\-@]/.test(v)&&isNaN(v))v="'"+v;return/[",\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(",")}).join("\r\n"),l=document.createElement("a");l.href=URL.createObjectURL(new Blob([o],{type:"text/csv;charset=utf-8"}));l.download="sgs-"+({sign:"sign-ins",pick:"pickups",trip:"trips"})[VW]+"-"+new Date().toISOString().slice(0,10)+".csv";document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(l.href);l.remove()},600);say(q("#rvE"),(r.length-1)+" rows exported.",true)};

/* ================= Tickets ================= */
var tS="Open",tI=[];
function loadTix(){E("tixList",{status:tS}).then(function(r){tI=r.items;var c=r.counts||{};
  q("#txS").innerHTML=["Open","In progress","Closed"].map(function(s){return'<button type="button" data-s="'+s+'" aria-pressed="'+(s===tS)+'">'+s+" ("+(c[s]||0)+")</button>"}).join("");
  q("#txL").innerHTML=tI.length?tI.map(function(t){return'<div class="c t3" data-r="'+esc(t.ref)+'"><div class="hd"><h3>'+esc(t.category.split(" > ").pop())+'</h3><span class="chip '+(t.status==="Closed"?"ok":t.status==="Open"?"w":"")+'">'+esc(t.status)+"</span></div><small>"+esc(t.ref)+", "+esc(t.name||t.thread)+" (ID "+esc(t.thread)+"), "+dt(t.opened)+"</small><small>"+esc(t.kind)+", "+esc(t.category.split(" > ")[0])+(t.by_name?". Last changed by "+esc(t.by_name):"")+"</small><p>"+esc(t.body)+'</p><div class="r"><input maxlength="600" placeholder="Note to the employee (optional)" aria-label="Note to the employee">'+(t.status==="Open"?'<button type="button" class="b g" data-a="In progress">Start working</button>':"")+(t.status==="Closed"?'<button type="button" class="b g" data-a="Open">Open again</button>':'<button type="button" class="b" data-a="Closed">Close ticket</button>')+(can("chat")?'<button type="button" class="b g" data-a="chat">Open chat</button>':"")+"</div></div>"}).join(""):'<p style="color:var(--soft)">'+(tS==="Open"?"No open tickets. New feedback from the portal appears here.":"Nothing here.")+"</p>"}).catch(function(x){say(q("#txE"),x.message)})}
q("#txS").onclick=function(e){var b=e.target.closest("button");if(b){tS=b.dataset.s;say(q("#txE"),"");loadTix()}};
q("#txL").onclick=function(e){var b=e.target.closest("button[data-a]");if(!b)return;var c=b.closest(".t3"),t=tI.filter(function(x){return x.ref===c.dataset.r})[0];if(b.dataset.a==="chat")return openChat(t.thread,t.name);b.disabled=true;
  E("tixAct",{ref:t.ref,status:b.dataset.a,note:q("input",c).value}).then(function(){say(q("#txE"),"Ticket "+t.ref+" is now: "+b.dataset.a+". The employee was told in chat.",true);loadTix();pulse()}).catch(function(x){b.disabled=false;say(q("#txE"),x.message)})};
setInterval(function(){if(now==="tix"&&!document.hidden&&!q("#txL").contains(document.activeElement))loadTix()},20000);

/* ================= Settings ================= */
var NAMES={rep:"Reports overview",ppl:"Employee data: sign-ins, pickups, trips",ref:"Refunds",chat:"Employee chat and calls",tix:"Tickets",not:"Notices and alerts to everyone",auto:"Automations",room:"Team room",meet:"Meet",task:"Give tasks to others",hot:"Hotline Cloud: phone calls to 01000094944"};
/* ready-made levels; each one is only a set of areas, so the owner can still fine-tune */
var LV={man:["Manager",Object.keys(NAMES)],sup:["Supervisor",["rep","ppl","chat","tix","not","room","meet","task","hot"]],age:["Agent",["chat","tix","room","meet"]],vie:["Viewer",["rep"]]};
function lvOf(a){if(a.level==="owner")return"own";var s=(a.access||LV.man[1]).slice().sort().join();return Object.keys(LV).filter(function(k){return LV[k][1].slice().sort().join()===s})[0]||"cus"}
function lvName(a){var k=lvOf(a);return k==="own"?"Owner":LV[k]?LV[k][0]:"Custom"}
window.SGSLv={of:lvOf,name:lvName,areas:function(k){return LV[k][1].slice()}};
function lvSel(v,own){return'<label>Level<select name="level"><option value="man">Manager: opens everything</option><option value="sup">Supervisor: team, employees, tasks and reports</option><option value="age">Agent: chat, tickets, Team room and Meet</option><option value="vie">Viewer: reports only</option><option value="cus">Custom: choose below</option>'+(own?'<option value="own">Owner: everything, and controls other admins</option>':"")+"</select></label>"}
function lvWire(f,v){var s=f.elements.level,bx=q(".ars",f);s.value=v;bx.hidden=v==="own";s.onchange=function(){bx.hidden=s.value==="own";if(LV[s.value])qa("input",bx).forEach(function(i){i.checked=LV[s.value][1].indexOf(i.value)>-1})};bx.onchange=function(){s.value=lvOf({access:picked(f)})}}
var set=q("#t-set"),dev=document.createElement("div"),own=document.createElement("div"),AD=[];
dev.className="c ad";dev.innerHTML='<h3>Alarm on this device</h3><label class="sw"><input type="checkbox" id="s3S"> Play a sound for new messages, trip alerts and SOS</label><div class="r"><button type="button" class="b g" id="s3T">Play the alarm</button><button type="button" class="b g" id="s3O">Play the SOS alarm</button><button type="button" class="b g" data-al id="s3A">Turn on alerts</button></div><p style="color:var(--soft);font-size:14px;margin:10px 0 0">The sound plays while this page is open. Alerts also reach this device when it is closed.</p><div class="msg" id="s3M" role="status"></div>';
own.className="hide";q("h2",set).after(dev,own);
q("#s3S").checked=snd;q("#s3S").onchange=function(){snd=this.checked;try{localStorage.setItem("sgs_adm_snd",snd?"1":"0")}catch(e){}if(snd)SN.soft()};
q("#s3T").onclick=function(){var w=snd;snd=true;SN.chat();snd=w};q("#s3O").onclick=function(){var w=snd;snd=true;SN.sos();snd=w};
q("#s3A").onclick=function(){if(window.SGSAlerts)SGSAlerts.toggle()};
function ars(sel,id){return'<fieldset class="ars"><legend>What this admin can open</legend>'+Object.keys(NAMES).map(function(k){return'<label><input type="checkbox" value="'+k+'"'+(!sel||sel.indexOf(k)>-1?" checked":"")+"> "+NAMES[k]+"</label>"}).join("")+"</fieldset>"}
own.innerHTML='<div class="c ad"><div class="hd"><h3>Admins and access</h3><button type="button" class="b" id="adN" aria-expanded="false">Add an admin</button></div><form id="adF" hidden autocomplete="off"><label>Admin ID<input name="id" maxlength="12" required autocapitalize="characters"></label><label>Full name<input name="name" maxlength="60" required></label><label>Starting PIN, 4 to 8 digits<input name="npin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" autocomplete="new-password" required></label>'+lvSel()+ars(["chat","tix","room","meet"])+'<div class="r"><button class="b">Add admin</button></div></form><div class="msg" id="adE" role="status"></div></div><div id="adL"></div><div class="c ad"><h3>Recent changes</h3><ul id="adG"></ul></div>';
function loadSet(){if(window.SGSAlerts)SGSAlerts.find();own.classList.toggle("hide",!me||me.level!=="owner");if(me&&me.level==="owner")loadAdm()}
function loadAdm(){E("admList").then(function(r){AD=r.items;
  q("#adL").innerHTML=AD.map(function(a){var full=a.level==="owner"||!a.access;return'<div class="c ad" data-id="'+esc(a.id)+'"><div class="hd"><div><h3>'+esc(a.name)+(a.me?" (you)":"")+"</h3><small>ID "+esc(a.id)+". "+(full?"Opens everything":"Opens "+a.access.length+" of "+Object.keys(NAMES).length+" areas")+". "+(a.pin==="own"?"Own PIN set":a.pin==="start"?"Starting PIN, valid until "+dt(a.until):"Starting PIN expired")+"</small>"+seenTxt(a.seen)+'</div><span class="chip '+(a.blocked?"bad":a.level==="owner"?"ok":"")+'">'+(a.blocked?"Turned off":lvName(a))+'</span></div><div class="r"><button type="button" class="b g" data-a="edit">Edit</button>'+(a.me||a.level==="owner"?"":'<button type="button" class="b g" data-a="pin">New starting PIN</button><button type="button" class="b g" data-a="block">'+(a.blocked?"Turn on":"Turn off")+'</button><button type="button" class="b g" data-a="del">Remove</button>')+'</div><form hidden autocomplete="off"></form></div>'}).join("");
  q("#adG").innerHTML=r.log.map(function(l){return"<li>"+esc(l.what)+". "+esc(l.by)+", "+dt(l.at)+"</li>"}).join("")||"<li>No changes yet.</li>"}).catch(function(x){say(q("#adE"),x.message)})}
function picked(f){return qa(".ars input:checked",f).map(function(i){return i.value})}
function done(p,t,b){b.disabled=true;say(q("#adE"),"");return p.then(function(){b.disabled=false;say(q("#adE"),t,true);loadAdm();return true}).catch(function(x){b.disabled=false;say(q("#adE"),x.message);q("#adE").scrollIntoView({block:"center"})})}
lvWire(q("#adF"),"age");q("#adF").addEventListener("reset",function(){var f=this;setTimeout(function(){lvWire(f,"age");f.elements.level.onchange()},0)});
q("#adN").onclick=function(){var f=q("#adF");f.hidden=!f.hidden;this.textContent=f.hidden?"Add an admin":"Close";this.setAttribute("aria-expanded",String(!f.hidden))};
q("#adF").onsubmit=function(e){e.preventDefault();var f=this,n=f.elements.name.value;done(E("admSave",{"new":true,id:f.elements.id.value,name:n,npin:f.elements.npin.value,access:picked(f)}),n+" is added. Give them their ID and starting PIN yourself. They have 8 hours to choose their own PIN.",q("button",f)).then(function(ok){if(ok){f.reset();q("#adN").click()}})};
q("#adL").addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(!b)return;var c=b.closest(".c"),a=AD.filter(function(x){return x.id===c.dataset.id})[0],f=q("form",c),k=b.dataset.a;
  if(k==="edit"||k==="pin"){if(!f.hidden&&f.dataset.k===k){f.hidden=true;return}f.dataset.k=k;f.hidden=false;
    f.innerHTML=k==="pin"?'<label>Starting PIN, 4 to 8 digits<input name="npin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" autocomplete="new-password" required></label><div class="r"><button class="b">Set starting PIN</button></div>':'<label>Full name<input name="name" maxlength="60" required value="'+esc(a.name)+'"></label>'+(a.me?"":lvSel("",true)+ars(a.access))+'<div class="r"><button class="b">Save</button></div>';
    if(f.elements.level)lvWire(f,lvOf(a));
    q("input",f).focus();return}
  if(k==="block"){if(!a.blocked&&!confirm("Turn off "+a.name+"'s account? They are signed out and cannot sign in until you turn it on."))return;done(E("admBlock",{id:a.id,on:!a.blocked}),a.name+(a.blocked?" can sign in again.":" is turned off."),b)}
  if(k==="del"&&confirm("Remove "+a.name+" from the admins? This cannot be undone. Their old messages stay."))done(E("admDel",{id:a.id}),a.name+" is removed.",b)});
q("#adL").addEventListener("submit",function(e){e.preventDefault();var f=e.target,c=f.closest(".c"),a=AD.filter(function(x){return x.id===c.dataset.id})[0],b=q("button",f);
  if(f.dataset.k==="pin")return done(E("admPin",{id:a.id,npin:f.elements.npin.value}),"Done. Give "+a.name+" the starting PIN yourself. It works for 8 hours, until they choose their own.",b);
  var lv=f.elements.level?(f.elements.level.value==="own"?"owner":"admin"):a.level;if(lv==="owner"&&a.level!=="owner"&&!confirm("Make "+a.name+" an owner? They will control every admin, including access and PINs."))return;
  done(E("admSave",{id:a.id,name:f.elements.name.value,level:lv,access:picked(f)}),"Saved. The change works at once.",b)});
})();
