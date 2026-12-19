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
"#t-room textarea{min-height:44px;height:44px;flex:1 1 200px;border-radius:22px;padding:10px 16px;resize:none;overflow:hidden}",
"#t-room .mem{display:flex;gap:14px;overflow-x:auto;padding:6px 2px 12px;scrollbar-width:none}",
"#t-room .mem div{flex:none;display:grid;justify-items:center;gap:4px;width:74px;text-align:center;font-size:12px;color:var(--soft)}",
"#t-room .mem i{position:relative;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:700 18px/1 system-ui;font-style:normal;color:#fff;background:linear-gradient(160deg,#8ED1FC,#2C7BE5)}",
"#t-room .mem i.ow{background:linear-gradient(160deg,#FF6B9A,#D6206E)}",
"#t-room .mem i.on::after{content:'';position:absolute;right:2px;bottom:2px;width:12px;height:12px;border-radius:50%;background:#1FD14B;box-shadow:0 0 0 2px var(--bg,#0F0E2D)}",
"#t-room .mem b{color:var(--ink);font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:74px}",
"#rm{gap:4px;font:15px/1.35 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}",
"#rm .bub{position:relative;max-width:78%;padding:8px 13px 7px;border-radius:19px;margin:2px 8px 6px;animation:rpop .25s cubic-bezier(.2,.8,.3,1.2) both}",
"#rm .bub.me{background:#0A84FF;color:#fff}#rm .bub.o{background:#3A3A3C;color:#fff}",
"#rm .bub::before{content:'';position:absolute;bottom:0;width:18px;height:18px}",
"#rm .bub.me::before{right:-6px;background:#0A84FF;clip-path:path('M0 0 Q2 14 18 18 Q6 18 0 13 Z')}",
"#rm .bub.o::before{left:-6px;background:#3A3A3C;clip-path:path('M18 0 Q16 14 0 18 Q12 18 18 13 Z')}",
"#rm .bub.mx{padding:4px;background:transparent!important}#rm .bub.mx::before{display:none}",
"#rm .bub img,#rm .bub video{display:block;max-width:min(320px,100%);max-height:320px;border-radius:16px;cursor:pointer}",
"#rm .bub audio{display:block;width:240px;max-width:100%}",
"#rm .fl{display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none}",
"#rm .fl span{width:38px;height:44px;border-radius:8px;background:rgba(255,255,255,.18);display:grid;place-items:center;font:700 11px system-ui}",
"#rm .ld{border:0;background:rgba(255,255,255,.16);color:inherit;border-radius:12px;padding:10px 14px;font:600 14px system-ui;cursor:pointer}",
"#t-room .cmp{display:flex;align-items:center;gap:8px;margin-top:10px;background:rgba(255,255,255,.06);border-radius:28px;padding:6px}",
"#t-room .cmp .ib{flex:none;width:40px;height:40px;border-radius:50%;border:0;display:grid;place-items:center;background:rgba(255,255,255,.14);color:var(--ink);cursor:pointer}",
"#t-room .cmp .ib svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
"#t-room .cmp .ib.snd{background:#0A84FF;color:#fff}#t-room .cmp .ib.rec{background:#E53935;color:#fff;animation:rpulse 1.2s infinite}",
"#t-room .att{display:none;gap:8px;margin-top:8px}#t-room .att.on{display:flex}",
"#t-room .att button{border:1px solid var(--line);background:rgba(255,255,255,.06);color:var(--ink);border-radius:999px;padding:8px 14px;font:600 14px system-ui;cursor:pointer}",
"#t-room .rt{font:600 14px system-ui;color:#FF8A80;min-width:52px}",
"@keyframes rpop{from{opacity:0;transform:scale(.92) translateY(6px)}}@keyframes rpulse{50%{box-shadow:0 0 0 8px rgba(229,57,53,.25)}}",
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
'<div class="c"><div class="mem" id="rMem" aria-label="Team members"></div><div class="chat" id="rm" aria-live="polite"></div>'+
'<div class="att" id="rAtt"><button type="button" data-a="image/*,video/*">Photo or video</button><button type="button" data-a="">File</button></div>'+
'<div class="cmp"><button class="ib" id="rPl" type="button" aria-label="Attach a photo, video or file"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>'+
'<textarea id="rx" maxlength="2000" placeholder="Message the team"></textarea><span class="rt hide" id="rT"></span>'+
'<button class="ib" id="rMic" type="button" aria-label="Record a voice note"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></button>'+
'<button class="ib snd" id="rs" type="button" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></div>'+
'<input type="file" id="rF" class="hide"><div class="msg" id="rE"></div></div>';
q("#t-not").parentNode.insertBefore(sec,q("#t-not").nextSibling);

var rLast=0,rPoll=null,bg=null,inRoom=false;
function seenKey(){return"sgs_room_seen_"+(cr&&cr.login||"")}
function seen(){try{return+localStorage.getItem(seenKey())||0}catch(e){return 0}}
function markSeen(n){try{localStorage.setItem(seenKey(),String(n))}catch(e){}}
function ini(n){return String(n||"?").split(/\s+/).map(function(w){return w[0]}).slice(0,2).join("").toUpperCase()}
function kb(n){return n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB"}
var MEDIA={};
function body(m){
  if(m.kind==="text"||!m.media)return esc(m.text);
  var cap=m.text?'<div style="margin-top:6px">'+esc(m.text)+"</div>":"",lab=m.kind==="image"?"Photo":m.kind==="video"?"Video":m.kind==="audio"?"Voice note":"File";
  if(MEDIA[m.media])return media(m,MEDIA[m.media])+cap;
  return'<button class="ld" type="button" data-m="'+esc(m.media)+'">'+lab+(m.size?" · "+kb(m.size):"")+" · Tap to open</button>"+cap;
}
function media(m,src){
  if(m.kind==="image")return'<img src="'+src+'" alt="Photo from '+esc(m.name||"")+'">';
  if(m.kind==="video")return'<video src="'+src+'" controls playsinline></video>';
  if(m.kind==="audio")return'<audio src="'+src+'" controls></audio>';
  return'<a class="fl" href="'+src+'" download="'+esc(m.file||"file")+'"><span>'+esc((m.file||"").split(".").pop().slice(0,4).toUpperCase()||"FILE")+"</span>"+esc(m.file||"File")+(m.size?" · "+kb(m.size):"")+"</a>";
}
function members(list){
  var now=Date.now();
  q("#rMem").innerHTML=(list||[]).map(function(p){var on=p.last&&now-new Date(p.last).getTime()<15*60000;
    return'<div data-id="'+esc(p.id)+'" title="'+esc(p.name)+(p.level==="owner"?" · owner":"")+'"><i class="'+(p.level==="owner"?"ow":"")+(on?" on":"")+'">'+esc(ini(p.name))+"</i><b>"+esc(p.me?"You":p.name.split(" ")[0])+"</b>"+(p.me||!window.seenTxt?"":seenTxt(p.last))+"</div>"}).join("");
}
function paint(items){if(window.SGSRoom){SGSRoom.paint(items);return}
  var ch=q("#rm");items=items.slice().sort(function(a,b){return new Date(a.at)-new Date(b.at)||a.row-b.row});
  var sig=items.map(function(m){return m.row}).join(",");
  if(sig===rLast&&ch.childElementCount)return;rLast=sig;
  var day="",h="",prev=null;
  if(!items.length)h='<p style="color:var(--soft)">No messages yet. Start the conversation.</p>';
  items.forEach(function(m){
    var d=new Date(m.at).toLocaleDateString("en-GB",{timeZone:"Africa/Cairo",weekday:"short",day:"2-digit",month:"short"});
    if(d!==day){day=d;h+='<div class="day">'+esc(d)+"</div>";prev=null}
    var mx=m.kind==="image"||m.kind==="video";
    h+='<div class="bub '+(m.mine?"me":"o")+(mx&&MEDIA[m.media]?" mx":"")+'" data-by="'+esc(m.by)+'">'+(m.mine||prev===m.by?"":"<b>"+esc(m.name||m.by)+"</b>")+body(m)+"<small>"+when(m.at)+"</small></div>";prev=m.by;
  });
  var atEnd=ch.scrollHeight-ch.scrollTop-ch.clientHeight<80;
  ch.innerHTML=h;if(atEnd||!ch.dataset.once){ch.scrollTop=ch.scrollHeight;ch.dataset.once="1"}
  ch.querySelectorAll(".ld").forEach(function(b){b.onclick=function(){var id=b.dataset.m;b.textContent="Opening…";
    api("roomMedia",{id:id}).then(function(r){if(!r||!r.data){b.textContent="Not available";return}MEDIA[id]=r.data;rLast="";loadRoom()}).catch(function(){b.textContent="Try again"})}});
}
var lastRow=0;
function loadRoom(){return api("roomList",{after:0}).then(function(r){
  var items=r.items||[],n=items.reduce(function(a,m){return Math.max(a,m.row)},0);lastRow=n;
  members(r.members);
  if(inRoom){paint(items);markSeen(n);badge(0)}
  else badge(items.filter(function(m){return m.row>seen()&&!m.mine}).length);
}).catch(function(){})}
function badge(k){var e=q("#rN");e.textContent=k>99?"99+":k;e.classList.toggle("hide",!k)}
window.SGSRoomLoad=function(){return loadRoom()};
function post(o,b){if(window.SGSRoom)SGSRoom.tag(o);b=b||q("#rs");b.disabled=true;say(q("#rE"),"");
  return api("roomSend",o).then(function(){b.disabled=false;if(!window.SGSRoom)q("#rx").value="";rLast="";loadRoom()}).catch(function(x){b.disabled=false;if(window.SGSRoom&&o.text)SGSRoom.fail();say(q("#rE"),x.message)})}
function send(){var t=q("#rx").value.trim();if(!t)return;post({text:t})}
q("#rs").onclick=send;
q("#rx").onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}};
/* attachments: photo, video or any file up to 8 MB */
q("#rPl").onclick=function(){q("#rAtt").classList.toggle("on")};
document.querySelectorAll("#rAtt button").forEach(function(b){b.onclick=function(){var f=q("#rF");f.accept=b.dataset.a;f.click()}});
function toData(blob){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(r.result)};r.onerror=rej;r.readAsDataURL(blob)})}
q("#rF").onchange=function(){var f=this.files[0];this.value="";q("#rAtt").classList.remove("on");if(!f)return;
  if(f.size>8*1048576)return say(q("#rE"),"Files must be under 8 MB.");
  say(q("#rE"),"Sending "+f.name+"…",true);
  toData(f).then(function(d){return post({data:d,name:f.name,text:q("#rx").value.trim()})})};
/* voice notes: tap the mic to record, then send or cancel; up to 2 minutes */
var rec=null,chunks=[],t0=0,tick=null,mStream=null,mCtx=null,mRaf=0,cancelled=false;
function pickType(){if(!window.MediaRecorder||!MediaRecorder.isTypeSupported)return"";var l=["audio/webm;codecs=opus","audio/mp4","audio/webm","audio/ogg;codecs=opus"];for(var i=0;i<l.length;i++)if(MediaRecorder.isTypeSupported(l[i]))return l[i];return""}
var rv=document.createElement("div");rv.className="rv hide";rv.id="rV";
rv.innerHTML='<button class="ib rx" id="rX" type="button" aria-label="Cancel the voice note"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg></button><span class="rd" aria-hidden="true"></span><canvas id="rW" width="320" height="40" aria-hidden="true"></canvas><span class="rt" id="rT2">0:00</span>';
q("#t-room .cmp").insertBefore(rv,q("#rMic"));
var rcss=document.createElement("style");rcss.textContent="#t-room .rv{flex:1 1 200px;display:flex;align-items:center;gap:10px;min-width:0}#t-room .rv.hide{display:none}#t-room .rv canvas{flex:1;min-width:60px;height:40px}#t-room .rv .rd{width:10px;height:10px;border-radius:50%;background:#FF3B30;animation:rpulse 1.2s infinite}#t-room .rv .rt{font:600 14px/1 system-ui;color:var(--ink);font-variant-numeric:tabular-nums;min-width:44px;text-align:right}#t-room .cmp .ib.rx{background:rgba(255,59,48,.16);color:#FF6B5E}#t-room .cmp.recording #rx,#t-room .cmp.recording #rPl{display:none}@media (prefers-reduced-motion:reduce){#t-room .rv .rd{animation:none}}";document.head.appendChild(rcss);
function micUI(on){var m=q("#rMic");q("#t-room .cmp").classList.toggle("recording",on);rv.classList.toggle("hide",!on);m.classList.toggle("rec",false);
  m.classList.toggle("snd",on);m.setAttribute("aria-label",on?"Send the voice note":"Record a voice note");
  m.innerHTML=on?'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>':'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>';
  q("#rs").classList.toggle("hide",on)}
function wave(st){try{mCtx=new(window.AudioContext||window.webkitAudioContext)();var an=mCtx.createAnalyser();an.fftSize=256;mCtx.createMediaStreamSource(st).connect(an);
  var cv=q("#rW"),g=cv.getContext("2d"),buf=new Uint8Array(an.frequencyBinCount),hist=[];
  (function draw(){mRaf=requestAnimationFrame(draw);an.getByteTimeDomainData(buf);var s=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;s+=v*v}hist.push(Math.min(1,Math.sqrt(s/buf.length)*4));
    var n=Math.floor(cv.width/5);if(hist.length>n)hist.shift();g.clearRect(0,0,cv.width,cv.height);g.fillStyle=getComputedStyle(cv).color||"#F7F6FB";
    hist.forEach(function(lv,i){var h=Math.max(3,lv*cv.height);g.globalAlpha=.45+.55*lv;g.fillRect(cv.width-(hist.length-i)*5,(cv.height-h)/2,3,h)})})()}catch(e){}}
function stopMic(){cancelAnimationFrame(mRaf);clearInterval(tick);if(mStream)mStream.getTracks().forEach(function(t){t.stop()});mStream=null;if(mCtx&&mCtx.close)mCtx.close().catch(function(){});mCtx=null;micUI(false)}
function finish(cancel){cancelled=!!cancel;if(rec&&rec.state!=="inactive"){try{rec.stop()}catch(e){stopMic()}}else stopMic()}
q("#rX").onclick=function(){finish(true);say(q("#rE"),"Voice note cancelled.",true);setTimeout(function(){if(q("#rE").textContent==="Voice note cancelled.")say(q("#rE"),"")},2000)};
q("#rMic").onclick=function(){
  if(rec&&rec.state==="recording"){finish(false);return}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder)return say(q("#rE"),"This browser can't record voice notes. Try Chrome, Edge or Safari.");
  say(q("#rE"),"");
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(s){
    mStream=s;chunks=[];cancelled=false;var type=pickType();
    try{rec=type?new MediaRecorder(s,{mimeType:type,audioBitsPerSecond:48000}):new MediaRecorder(s)}catch(e){rec=new MediaRecorder(s)}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onerror=function(){say(q("#rE"),"Recording stopped because of a microphone problem.");stopMic()};
    rec.onstop=function(){var mt=rec.mimeType||type||"audio/webm",secs=(Date.now()-t0)/1000;stopMic();
      if(cancelled)return;
      if(secs<1){say(q("#rE"),"Hold on a little longer: voice notes need at least 1 second.");return}
      var blob=new Blob(chunks,{type:mt.split(";")[0]});if(!blob.size)return say(q("#rE"),"Nothing was recorded. Check your microphone.");
      if(blob.size>8*1048576)return say(q("#rE"),"That voice note is too long to send.");
      say(q("#rE"),"Sending voice note…",true);
      toData(blob).then(function(d){return post({data:d,name:"voice-note."+(mt.indexOf("mp4")>-1?"m4a":mt.indexOf("ogg")>-1?"ogg":"webm")},q("#rMic"))}).then(function(){if(q("#rE").textContent==="Sending voice note…")say(q("#rE"),"")})};
    rec.start(250);t0=Date.now();micUI(true);wave(s);
    tick=setInterval(function(){var s2=Math.floor((Date.now()-t0)/1000),left=120-s2;q("#rT2").textContent=Math.floor(s2/60)+":"+String(s2%60).padStart(2,"0");
      if(left<=10&&left>0)q("#rT2").textContent+=" · "+left+"s left";if(s2>=120)finish(false)},250);
  }).catch(function(e){stopMic();say(q("#rE"),e&&e.name==="NotAllowedError"?"Allow the microphone for this site to record a voice note.":e&&e.name==="NotFoundError"?"No microphone was found on this device.":"The microphone couldn't start. Close other apps that use it and try again.")})};
/* leaving the room or signing out stops a recording without sending it */
document.addEventListener("visibilitychange",function(){if(document.hidden&&rec&&rec.state==="recording")finish(false)});

var oTab=window.tab;
window.tab=function(t){
  clearInterval(rPoll);if(t!=="room"&&rec&&rec.state==="recording")finish(true);inRoom=t==="room";q("#t-room").classList.toggle("hide",!inRoom);
  if(!inRoom)return oTab(t);
  clearInterval(poll);
  document.querySelectorAll("#tb button").forEach(function(b){b.classList.toggle("on",b.dataset.t==="room")});
  document.querySelectorAll('#app > div[id^="t-"]').forEach(function(e){if(e.id!=="t-room")e.classList.add("hide")});
  rLast="";loadRoom();rPoll=setInterval(function(){if(!document.hidden)loadRoom()},30000);setTimeout(function(){if(!matchMedia("(max-width:820px)").matches)q("#rx").focus({preventScroll:true})},50);
};
/* unread count while working in other tabs */
/* admin3.js says when something new arrived, so the room is not downloaded again and again */
document.addEventListener("sgs-new",function(e){if(cr&&e.detail.room)loadRoom()});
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
  if(ll)h+=window.SGSMap?'<div class="fmp"></div><a class="ma" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ll)+'">Open pickup location in Google Maps</a>':'<iframe loading="lazy" title="Pickup location of '+esc(u.name||u.id)+'" src="https://www.openstreetmap.org/export/embed.html?bbox='+encodeURIComponent(bb)+'&layer=mapnik&marker='+encodeURIComponent(ll)+'"></iframe>'+
    '<a class="ma" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ll)+'">Open pickup location in Google Maps</a>';
  else h+='<p class="nopin">No pickup location saved yet.</p>';
  h+='<div class="r"><input class="pa" maxlength="200" placeholder="Alert to this employee\'s phone, e.g. Your cab is 10 minutes away"><button class="b g pb" type="button">Send alert</button></div><div class="msg pm"></div>';
  ei.innerHTML=h;var fe=ei.querySelector(".fmp");if(fe)SGSMap.frame(fe,SGSMap.google([+u.lat,+u.lng],16,true),"Pickup location of "+(u.name||u.id));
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
