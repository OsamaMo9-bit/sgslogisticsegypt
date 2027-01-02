/* SGS Logistics Egypt admin: flexible tab bar, live Reports dashboard, day / night mode */
(function(){
"use strict";
if(typeof api!=="function"||typeof tab!=="function")return;
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}

/* ---------- day / night mode ---------- */
var css=document.createElement("style");css.textContent=[
"html.day{--ink:#16143F;--soft:#5A5F7A;--line:#D9DCE8;--bg:#F3F4F8}",
"html.day{background:linear-gradient(160deg,#F7F8FC,#ECEEF6) fixed!important}html.day body{background:transparent!important;color:#16143F}",
"html.day #bgm{opacity:.18;filter:invert(1) hue-rotate(180deg)}",
"html.day .c,html.day #ei,html.day .kp,html.day .ch{background:#fff!important;border-color:#E1E4EE!important;box-shadow:0 10px 30px -18px rgba(22,20,63,.25)}",
"html.day input,html.day select,html.day textarea{background:#fff;color:#16143F;border-color:#D9DCE8}",
"html.day .b.g{background:#E9EBF3;color:#16143F}",
"#cm{gap:3px;font:16px/1.35 -apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Roboto,sans-serif}#cm .bub{position:relative;max-width:76%;padding:8px 14px 7px;border-radius:19px;margin-bottom:6px}#cm .bub.me{background:#0A6CD6;color:#fff;margin-right:8px}#cm .bub.o{background:#3A3A3C;color:#fff;margin-left:8px}#cm .bub::before{content:'';position:absolute;bottom:0;width:18px;height:18px}#cm .bub.me::before{right:-6px;background:#0A6CD6;clip-path:path('M0 0 Q2 14 18 18 Q6 18 0 13 Z')}#cm .bub.o::before{left:-6px;background:#3A3A3C;clip-path:path('M18 0 Q16 14 0 18 Q12 18 18 13 Z')}html.day #cm .bub.o::before{background:#E9E9EB}#cm .bub.me small{color:#fff!important;opacity:.9}#cs{background:#0A6CD6!important;color:#fff}#cx{border-radius:22px;min-height:44px;padding:0 18px}",
"html.day #rm .bub.o,html.day #cm .bub.o{background:#E9E9EB!important;color:#111}html.day #rm .bub.o::before{background:#E9E9EB}",
"html.day .top b{color:#5A5F7A}html.day .hl{filter:invert(1) hue-rotate(180deg)}",
"html.day #t-room .cmp{background:#fff}html.day #t-room .cmp .ib{background:#E9EBF3;color:#16143F}",
"html.day .sf img{filter:invert(1) hue-rotate(180deg)}",
".thm{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.08);color:var(--ink);cursor:pointer;margin-right:8px}",
".thm svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}",
/* flexible tab bar */
"#tb{position:sticky;top:0;z-index:5;display:flex;flex-wrap:nowrap;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px;margin:0 -8px 18px;border-radius:20px;background:rgba(15,14,45,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}",
"html.day #tb{background:rgba(255,255,255,.85);box-shadow:0 8px 24px -16px rgba(22,20,63,.3)}",
"#tb::-webkit-scrollbar{display:none}",
"#tb button{flex:none;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:14px;border:0;background:transparent;color:var(--soft);font-weight:600;white-space:nowrap;transition:background .2s,color .2s}",
"#tb button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}",
"#tb button:hover{background:rgba(255,255,255,.08);color:var(--ink)}html.day #tb button:hover{background:#EEF0F7}",
"#tb button.on{background:linear-gradient(160deg,#D6206E,#7A2A8F);color:#fff;box-shadow:0 8px 20px -10px rgba(214,32,110,.8)}",
"@media(min-width:900px){#tb{flex-wrap:wrap;overflow:visible}}",
/* reports */
"#t-rep .lv{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--soft);margin-top:4px}",
"#t-rep .lv i{width:9px;height:9px;border-radius:50%;background:#1FD14B;animation:lvp 1.6s infinite}",
"@keyframes lvp{50%{box-shadow:0 0 0 6px rgba(31,209,75,.2)}}",
".kps{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-top:16px}",
".kp{position:relative;padding:16px;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid var(--line);overflow:hidden}",
".kp b{display:block;font-size:34px;font-weight:800;letter-spacing:-.02em;line-height:1.1}",
".kp span{font-size:13px;color:var(--soft)}",
".kp em{position:absolute;right:14px;top:14px;font-style:normal;font-size:12px;font-weight:700;padding:3px 8px;border-radius:999px;background:rgba(31,209,75,.15);color:#1FD14B}",
".kp.warn em{background:rgba(255,178,63,.18);color:#FFB23F}.kp.bad em{background:rgba(229,57,53,.18);color:#FF6B5E}",
".kp .bar{height:6px;border-radius:3px;background:var(--line);margin-top:10px;overflow:hidden}.kp .bar i{display:block;height:100%;background:linear-gradient(90deg,#8ED1FC,#D6206E);transition:width 1s cubic-bezier(.2,.8,.2,1)}",
".chs{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:12px}",
".ch{padding:16px;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid var(--line)}",
".ch h3{font-size:15px;margin-bottom:10px}.ch svg{width:100%;height:auto;display:block}",
".ch .hb{display:grid;grid-template-columns:110px 1fr 40px;gap:8px;align-items:center;font-size:13px;margin:6px 0}",
".ch .hb i{display:block;height:10px;border-radius:5px;background:linear-gradient(90deg,#8ED1FC,#2C7BE5);transition:width 1s}",
".ch .tr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center}",
".ch .tr div{padding:10px 4px;border-radius:14px;background:rgba(255,255,255,.05)}.ch .tr b{display:block;font-size:26px}.ch .tr span{font-size:12px;color:var(--soft)}",
".sosl{margin:0;padding:0;list-style:none}.sosl li{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:12px;background:rgba(229,57,53,.12);color:#FF8A80;margin-top:6px;font-size:14px}"
].join("\n");document.head.appendChild(css);

/* day / night: the shared switch in mode.js now sets html.day and data-theme on every page */

/* ---------- tab icons ---------- */
var IC={ref:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",chat:"M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z",ppl:"M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8",not:"M3 11l18-8v18L3 13zM7 12v6",set:"M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z",room:"M17 20h5v-2a3 3 0 00-5.4-1.8M17 20H7m10 0v-2c0-.7-.1-1.3-.4-1.8M7 20H2v-2a3 3 0 015.4-1.8M7 20v-2c0-.7.1-1.3.4-1.8m0 0a5 5 0 019.2 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",rep:"M3 3v18h18M7 15l4-4 3 3 6-6"};
var tbar=q("#tb");
var rb=document.createElement("button");rb.dataset.t="rep";rb.textContent="Reports";tbar.insertBefore(rb,tbar.firstChild);
qa("#tb button").forEach(function(b){var p=IC[b.dataset.t];if(p&&!q("svg",b))b.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>')});

/* ---------- live reports ---------- */
var sec=document.createElement("div");sec.id="t-rep";sec.className="hide";
sec.innerHTML='<h2>Reports and analysis</h2><div class="lv"><i></i><span id="rpU">Live · loading…</span></div><div class="kps" id="rpK"></div><div class="chs" id="rpC"></div><div class="msg" id="rpE"></div>';
q("#app").insertBefore(sec,q("#t-ref"));
var rpT=null,firstShow=true;
function num(el,to){var from=+el.dataset.v||0;el.dataset.v=to;if(from===to){el.textContent=to.toLocaleString("en-GB");return}
  var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/700),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));el.textContent=v.toLocaleString("en-GB");if(k<1)requestAnimationFrame(f)})(t0)}
function kp(id,label,val,tag,cls,pct){return'<div class="kp '+(cls||"")+'" id="'+id+'"><b data-v="0">0</b><span>'+label+"</span>"+(tag?"<em>"+tag+"</em>":"")+(pct!=null?'<div class="bar"><i style="width:'+pct+'%"></i></div>':"")+"</div>"}
function bars(list,h){var max=Math.max(1,Math.max.apply(null,list.map(function(x){return x.n}))),w=100/list.length;
  return'<svg viewBox="0 0 100 '+(h+12)+'" preserveAspectRatio="none" role="img">'+list.map(function(x,i){var bh=x.n/max*h;return'<rect x="'+(i*w+w*.18).toFixed(2)+'" y="'+(h-bh).toFixed(2)+'" width="'+(w*.64).toFixed(2)+'" height="'+Math.max(bh,.6).toFixed(2)+'" rx="1" fill="url(#rpg)"><title>'+x.d+": "+x.n+"</title></rect>"}).join("")+
  '<defs><linearGradient id="rpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6206E"/><stop offset="1" stop-color="#8ED1FC"/></linearGradient></defs>'+
  list.map(function(x,i){return i%Math.ceil(list.length/7)===0?'<text x="'+(i*w+w/2).toFixed(2)+'" y="'+(h+10)+'" font-size="4" text-anchor="middle" fill="currentColor" opacity=".6">'+x.d.slice(8)+"/"+x.d.slice(5,7)+"</text>":""}).join("")+"</svg>"}
function hbars(rows){var max=Math.max(1,Math.max.apply(null,rows.map(function(r){return r[1]})));return rows.map(function(r){return'<div class="hb"><span>'+esc(r[0])+'</span><i style="width:'+(r[1]/max*100)+'%"></i><b>'+r[1]+"</b></div>"}).join("")||'<p style="color:var(--soft)">No data yet.</p>'}
function draw(s){
  var pct=s.employees?Math.round(s.profilesComplete/s.employees*100):0,ref=s.refunds||{},pend=ref.Pending||0;
  var K=q("#rpK");
  if(firstShow){K.innerHTML=kp("k1","Employees",0,s.newToday?"+"+s.newToday+" today":"")+kp("k2","Signed in today",0)+kp("k3","Profiles complete",0,pct+"%","",pct)+kp("k4","Phones with alerts",0)+kp("k5","Chats waiting for a reply",0,s.waiting?"Reply":"",s.waiting?"warn":"")+kp("k6","Refunds pending",0,s.refundPending?Math.round(s.refundPending)+" EGP":"",pend?"warn":"")+kp("k7","Inductions passed",0)+kp("k8","Working weeks set",0);firstShow=false}
  [["k1",s.employees],["k2",s.signinsToday],["k3",s.profilesComplete],["k4",s.alertsOn],["k5",s.waiting],["k6",pend],["k7",s.trainingPassed],["k8",s.weekPlanned]].forEach(function(p){num(q("#"+p[0]+" b"),p[1]||0)});
  var bar=q("#k3 .bar i");if(bar)bar.style.width=pct+"%";var em=q("#k3 em");if(em)em.textContent=pct+"%";
  var t=s.trip||{};
  q("#rpC").innerHTML=
   '<div class="ch"><h3>Trips today</h3><div class="tr"><div><b>'+(t.boarded||0)+'</b><span>Boarded</span></div><div><b>'+(t.late||0)+'</b><span>Late cab</span></div><div style="'+(t.sos?"background:rgba(229,57,53,.18)":"")+'"><b>'+(t.sos||0)+'</b><span>SOS</span></div><div><b>'+(t.arrived||0)+"</b><span>Arrived safe</span></div></div>"+
     ((s.sosList||[]).length?'<ul class="sosl">'+s.sosList.map(function(x){return"<li><span>SOS · "+esc(x.name||x.id)+"</span><span>"+new Date(x.at).toLocaleTimeString("en-GB",{timeZone:"Africa/Cairo",hour:"2-digit",minute:"2-digit"})+"</span></li>"}).join("")+"</ul>":"")+"</div>"+
   '<div class="ch"><h3>Chat messages, last 7 days</h3>'+bars(s.messages7||[],40)+"</div>"+
   '<div class="ch"><h3>New sign-ups, last 14 days</h3>'+bars(s.signups14||[],40)+"</div>"+
   '<div class="ch"><h3>Employees by city</h3>'+hbars(Object.keys(s.byCity||{}).map(function(k){return[k,s.byCity[k]]}))+"</div>"+
   '<div class="ch"><h3>Employees by account</h3>'+hbars((s.byAccount||[]).map(function(a){return[a.k,a.n]}))+"</div>"+
   '<div class="ch"><h3>Refunds by status</h3>'+hbars(Object.keys(ref).map(function(k){return[k,ref[k]]}))+"</div>";
  q("#rpU").textContent="Live · updated "+new Date().toLocaleTimeString("en-GB",{timeZone:"Africa/Cairo",hour:"2-digit",minute:"2-digit",second:"2-digit"});
}
function loadRep(){api("dashStats",{}).then(function(s){say(q("#rpE"),"");draw(s)}).catch(function(x){say(q("#rpE"),x.message)})}

/* ---------- automations ---------- */
IC.auto="M13 2L4 14h7l-1 8 9-12h-7z";
var ab=document.createElement("button");ab.dataset.t="auto";ab.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC.auto+'"/></svg>Automations';tbar.insertBefore(ab,rb.nextSibling);
var as=document.createElement("div");as.id="t-auto";as.className="hide";
as.innerHTML='<h2>Automations</h2><p style="color:var(--soft);margin-top:6px">Alerts the portal sends by itself to employees who turned on alerts on their phone. Checked every 5 minutes.</p>'+
'<div class="kps" id="auK"></div><div class="chs">'+
'<div class="ch"><h3>Pickup reminder</h3><p style="color:var(--soft);font-size:14px;margin:0 0 10px">Before each working day\'s shift start, from the employee\'s My week.</p><label class="sw"><input type="checkbox" id="auP"> On</label><label style="margin-top:10px">Send it<select id="auPm">'+[30,45,60,75,90,120,150,180].map(function(m){return'<option value="'+m+'">'+m+" minutes before the shift</option>"}).join("")+'</select></label></div>'+
'<div class="ch"><h3>Drop reminder</h3><p style="color:var(--soft);font-size:14px;margin:0 0 10px">Before the shift ends, reminding them the cab leaves 35 minutes after logout.</p><label class="sw"><input type="checkbox" id="auD"> On</label><label style="margin-top:10px">Send it<select id="auDm">'+[15,20,30,45,60,90].map(function(m){return'<option value="'+m+'">'+m+" minutes before the shift ends</option>"}).join("")+'</select></label></div>'+
'</div><div class="r"><button class="b" id="auS" type="button">Save automations</button></div><div class="msg" id="auE"></div>'+
'<div class="ch" style="margin-top:14px"><h3>Recent alerts sent</h3><div id="auL"></div></div>';
q("#app").insertBefore(as,q("#t-ref"));
var cs2=document.createElement("style");cs2.textContent=".sw{display:flex!important;align-items:center;gap:10px;color:var(--ink)!important;font-weight:600}.sw input{width:22px;height:22px;accent-color:#D6206E}#auL .al{display:grid;grid-template-columns:1fr auto;grid-template-areas:'k t' 'm m';gap:6px 12px;align-items:center;padding:12px 0;border-top:1px solid var(--line);font-size:14px}#auL .al em{grid-area:k;justify-self:start}#auL .al i{grid-area:t;text-align:right}#auL .al>div{grid-area:m;min-width:0}@media(min-width:720px){#auL .al{grid-template-columns:130px 1fr auto;grid-template-areas:'k m t'}}#auL .al:first-child{border-top:0}#auL .al em{font-style:normal;font-size:12px;font-weight:700;padding:3px 8px;border-radius:999px;background:rgba(142,209,252,.15);color:#8ED1FC;white-space:nowrap}#auL .al span{color:var(--soft);font-size:13px}#auL .al b{font-weight:600}#auL .al i{font-style:normal;font-size:12px;color:var(--soft);white-space:nowrap}";document.head.appendChild(cs2);
function drawAuto(r){var c=r.cfg||{},p=c.pick||{},d=c.drop||{};
  q("#auP").checked=p.on!==false;q("#auPm").value=String(p.mins||90);q("#auD").checked=d.on!==false;q("#auDm").value=String(d.mins||30);
  q("#auK").innerHTML=kp("au1","Employees with alerts on",0)+kp("au2","Phones receiving alerts",0)+kp("au3","Working weeks set",0);
  num(q("#au1 b"),r.people||0);num(q("#au2 b"),r.phones||0);num(q("#au3 b"),r.weeks||0);
  q("#auL").innerHTML=(r.recent||[]).map(function(a){return'<div class="al"><em>'+esc(a.kind)+'</em><div><b>'+esc(a.title)+" → "+esc(a.to)+"</b><br><span>"+esc(a.body)+"</span></div><i>"+new Date(a.at).toLocaleString("en-GB",{timeZone:"Africa/Cairo",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})+" · "+esc(a.result||(a.sent?"sent":"waiting"))+"</i></div>"}).join("")||'<p style="color:var(--soft)">No alerts sent yet.</p>'}
function loadAuto(){api("autoGet",{}).then(drawAuto).catch(function(x){say(q("#auE"),x.message)})}
q("#auS").onclick=function(){var b=this;b.disabled=true;say(q("#auE"),"");
  api("autoSave",{cfg:{pick:{on:q("#auP").checked,mins:+q("#auPm").value},drop:{on:q("#auD").checked,mins:+q("#auDm").value}}}).then(function(r){b.disabled=false;drawAuto(r);say(q("#auE"),"Saved. The next check runs within 5 minutes.",true)},function(x){b.disabled=false;say(q("#auE"),x.message)})};

var prev=window.tab,OWN={rep:"t-rep",auto:"t-auto"};
window.tab=function(t){
  clearInterval(rpT);q("#t-rep").classList.toggle("hide",t!=="rep");q("#t-auto").classList.toggle("hide",t!=="auto");
  if(!OWN[t])return prev(t);
  prev("__none");
  qa('#app > div[id^="t-"]').forEach(function(e){if(e.id!==OWN[t])e.classList.add("hide")});
  qa("#tb button").forEach(function(b){b.classList.toggle("on",b.dataset.t===t)});
  if(t==="rep"){loadRep();rpT=setInterval(function(){if(!document.hidden)loadRep()},30000)}else loadAuto();
};
rb.onclick=function(){tab("rep")};ab.onclick=function(){tab("auto")};
q("#so").addEventListener("click",function(){clearInterval(rpT);firstShow=true;q("#rpK").innerHTML=""});
qa("#tb button").forEach(function(b){b.addEventListener("click",function(){b.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})})});
})();
