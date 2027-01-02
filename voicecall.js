/* SGS Logistics Egypt: free internet voice calls.
   Audio goes straight between the people in the call (WebRTC, encrypted by the browser).
   Supabase Realtime (already part of the portal's backend) only passes the short set-up
   messages, so no new account, table or paid service is needed.
   Use: SGSCall.open({room, me:{id,name}, title, waitText, onLeave, extra:[{id,label,icon,title,make(body,call)}], hold}), SGSCall.peek(room, cb),
   SGSCall.code(), SGSCall.find(text). */
(function(){
"use strict";
if(window.SGSCall)return;
var SB_URL=window.U||"https://nplrkrpovsiflkqnvejr.supabase.co",
    SB_KEY=window.K||"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5wbHJrcnBvdnNpZmxrcW52ZWpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NDEyNzcsImV4cCI6MjExMzAxNzI3N30.Uz0tKbhLEdiCm86At-zrqxoZi5WfAadRZWTUlce-vtg",
    LIBS=["vendor/supabase.js?v=2.120.1","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js","https://unpkg.com/@supabase/supabase-js@2.120.1/dist/umd/supabase.js"],
    ICE=[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]},{urls:"stun:stun.cloudflare.com:3478"}],
    MAX=8,MARK=/#call-([a-z0-9]{8,24})/i;

function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ini(n){return String(n||"?").trim().split(/\s+/).map(function(w){return w[0]||""}).slice(0,2).join("").toUpperCase()||"?"}
function rid(n){var a=new Uint8Array(n),s="",c="abcdefghijkmnpqrstuvwxyz23456789";crypto.getRandomValues(a);for(var i=0;i<n;i++)s+=c[a[i]%c.length];return s}
function noop(){}

/* ---------- signalling: Supabase Realtime broadcast + presence ---------- */
var libP=null,client=null;
function loadLib(){
  if(window.supabase&&window.supabase.createClient)return Promise.resolve();
  if(libP)return libP;
  libP=LIBS.reduce(function(p,src){return p.catch(function(){return new Promise(function(ok,no){var s=document.createElement("script");s.src=src;s.async=true;s.crossOrigin="anonymous";s.onload=function(){window.supabase&&window.supabase.createClient?ok():no()};s.onerror=no;document.head.appendChild(s)})})},Promise.reject());
  libP.catch(function(){libP=null});
  return libP;
}
var peekClient=null;
var nC=0;function mkClient(){return window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:"sgs-call-"+(nC++)},realtime:{params:{eventsPerSecond:30}}})}
/* calls and "who is in the call" peeks use separate connections: one connection can hold each room only once */
function sb(peek){return peek?(peekClient||(peekClient=mkClient())):(client||(client=mkClient()))}
function supaTransport(room,key,h){
  var ch=null,dead=false,meta=null;
  var cl=null;
  var ready=loadLib().then(function(){
    if(dead)return;
    cl=sb(!key);
    ch=cl.channel("sgs-call-"+room,{config:{broadcast:{self:false,ack:false},presence:{key:key||"peek-"+rid(6)}}});
    ch.on("broadcast",{event:"sig"},function(m){h.signal&&h.signal(m.payload)});
    ch.on("presence",{event:"sync"},function(){var st=ch.presenceState(),out=[];
      Object.keys(st).forEach(function(k){var m=st[k]&&st[k][0];if(m&&m.name)out.push({id:k,name:m.name,muted:!!m.muted,cam:!!m.cam,at:m.at||0})});
      h.peers&&h.peers(out)});
    ch.subscribe(function(s){
      if(s==="SUBSCRIBED"){if(key&&meta)ch.track(meta);h.status&&h.status("ok")}
      else if(s==="CHANNEL_ERROR"||s==="TIMED_OUT")h.status&&h.status("error")});
  },function(){h.status&&h.status("nolib")});
  ready.catch(function(){h.status&&h.status("error")});
  return{
    send:function(m){if(ch&&!dead)ch.send({type:"broadcast",event:"sig",payload:m}).catch(noop)},
    track:function(m){meta=m;if(ch&&!dead&&ch.state==="joined")ch.track(m).catch(noop)},
    leave:function(){dead=true;if(ch){try{if(key)ch.untrack().catch(noop)}catch(e){}var c=ch;setTimeout(function(){cl.removeChannel(c).catch(noop)},200)}}
  };
}
function transport(room,key,h){return(window.SGS_CALL_TRANSPORT||supaTransport)(room,key,h)}

/* ---------- look ---------- */
var CSS=[
".vc-o{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;color:#F7F6FB;font:16px/1.4 -apple-system,BlinkMacSystemFont,'SF Pro Text',Inter,'Segoe UI',Roboto,sans-serif;background:#0F0E2D;opacity:0;transform:scale(1.03);transition:opacity .45s cubic-bezier(.2,.8,.2,1),transform .55s cubic-bezier(.2,.8,.2,1);overflow:hidden;-webkit-font-smoothing:antialiased}",
".vc-o.on{opacity:1;transform:none}.vc-o[hidden]{display:none}",
".vc-fx{position:absolute;inset:-20%;pointer-events:none;filter:blur(60px) saturate(140%)}",
".vc-fx i{position:absolute;border-radius:50%;opacity:.55;mix-blend-mode:screen;animation:vcf 18s ease-in-out infinite alternate}",
".vc-fx i:nth-child(1){width:55vmax;height:55vmax;left:-5%;top:-10%;background:radial-gradient(circle,#D6206E,transparent 65%)}",
".vc-fx i:nth-child(2){width:50vmax;height:50vmax;right:-10%;top:15%;background:radial-gradient(circle,#2C7BE5,transparent 65%);animation-duration:22s;animation-delay:-6s}",
".vc-fx i:nth-child(3){width:45vmax;height:45vmax;left:25%;bottom:-25%;background:radial-gradient(circle,#8ED1FC,transparent 60%);opacity:.35;animation-duration:26s;animation-delay:-12s}",
".vc-fx i:nth-child(4){width:30vmax;height:30vmax;left:45%;top:30%;background:radial-gradient(circle,#7A2A8F,transparent 65%);animation-duration:15s}",
"@keyframes vcf{0%{transform:translate(0,0) scale(1)}50%{transform:translate(6vmax,-4vmax) scale(1.15)}100%{transform:translate(-5vmax,5vmax) scale(.9)}}",
".vc-grain{position:absolute;inset:0;pointer-events:none;opacity:.08;background-image:radial-gradient(rgba(255,255,255,.6) 1px,transparent 1px);background-size:3px 3px;mix-blend-mode:overlay}",
".vc-o>*{position:relative}",
".vc-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:max(18px,env(safe-area-inset-top)) 22px 0}",
".vc-hd small{display:flex;align-items:center;gap:8px;font-size:13px;color:#C9C6E6;letter-spacing:.02em}",
".vc-hd small b{width:8px;height:8px;border-radius:50%;background:#1FD14B;box-shadow:0 0 0 0 rgba(31,209,75,.6);animation:vcp 1.8s infinite}",
".vc-hd small b.w{background:#FFB23F;box-shadow:none;animation:none}",
"@keyframes vcp{70%{box-shadow:0 0 0 8px rgba(31,209,75,0)}}",
".vc-hd h2{margin:4px 0 0;font-size:clamp(24px,5vw,34px);font-weight:700;letter-spacing:-.025em;line-height:1.1}",
".vc-tm{font-variant-numeric:tabular-nums;font-size:15px;color:#C9C6E6;margin-top:4px}",
".vc-min{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;display:grid;place-items:center;cursor:pointer;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}",
".vc-min svg,.vc-bt svg,.vc-pill svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".vc-st{min-height:22px;margin:10px 22px 0;font-size:15px;color:#C9C6E6}",
".vc-st.bad{color:#FF8A9E}",
".vc-g{flex:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));align-content:center;justify-items:center;gap:26px 14px;padding:20px 22px;overflow-y:auto;max-width:900px;width:100%;margin:0 auto}",
".vc-g.solo{grid-template-columns:1fr}",
".vc-t{display:grid;justify-items:center;align-content:start;align-self:start;gap:10px;text-align:center;animation:vcin .6s cubic-bezier(.2,.9,.25,1.2) both}",
"@keyframes vcin{from{opacity:0;transform:scale(.7) translateY(14px)}}",
".vc-a{--lv:0;position:relative;width:104px;height:104px;border-radius:50%;display:grid;place-items:center;font:700 34px/1 -apple-system,BlinkMacSystemFont,Inter,sans-serif;letter-spacing:-.02em;color:#fff;background:linear-gradient(150deg,#8ED1FC,#2C7BE5 55%,#16143F);box-shadow:0 18px 40px -16px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.35)}",
".vc-g.solo .vc-a{width:150px;height:150px;font-size:48px}",
".vc-t.me .vc-a{background:linear-gradient(150deg,#FF6B9A,#D6206E 55%,#5B2266)}",
".vc-a::before,.vc-a::after{content:'';position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(142,209,252,.85);opacity:calc(var(--lv)*1.6);transform:scale(calc(1 + var(--lv)*.35));transition:opacity .12s,transform .12s}",
".vc-a::after{inset:-14px;border-width:1px;opacity:calc(var(--lv)*1.1);transform:scale(calc(1 + var(--lv)*.6))}",
".vc-t.me .vc-a::before,.vc-t.me .vc-a::after{border-color:rgba(255,107,154,.85)}",
".vc-t.talk .vc-a{box-shadow:0 0 0 3px rgba(142,209,252,.9),0 0 40px rgba(142,209,252,.45)}",
".vc-t.me.talk .vc-a{box-shadow:0 0 0 3px rgba(255,107,154,.9),0 0 40px rgba(214,32,110,.5)}",
".vc-t.wait .vc-a{opacity:.55;filter:saturate(.5)}",
".vc-a em{position:absolute;right:2px;bottom:2px;width:30px;height:30px;border-radius:50%;background:#fff;color:#16143F;display:none;place-items:center}",
".vc-a em svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}",
".vc-t.mu .vc-a em{display:grid}",
".vc-g .vc-t.cam{width:100%}.vc-g .vc-t.cam .vc-a{width:min(100%,420px);height:auto;aspect-ratio:4/3;border-radius:26px;overflow:hidden}.vc-g.solo .vc-t.cam .vc-a{width:min(100%,560px)}.vc-a video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#0A0920}.vc-t.me .vc-a video{transform:scaleX(-1)}.vc-t.cam .vc-a em{z-index:1;right:10px;bottom:10px}",
".vc-t b{font-size:16px;font-weight:600;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".vc-t span{font-size:13px;color:#C9C6E6;margin-top:-6px}",
".vc-ring{position:absolute;inset:-30px;border-radius:50%;border:1px solid rgba(142,209,252,.35);animation:vcr 2.6s cubic-bezier(.2,.6,.3,1) infinite;pointer-events:none}",
".vc-ring+.vc-ring{animation-delay:1.3s}",
"@keyframes vcr{from{transform:scale(.7);opacity:1}to{transform:scale(1.6);opacity:0}}",
".vc-ctl{display:flex;justify-content:center;gap:clamp(14px,4vw,28px);padding:18px 22px max(26px,env(safe-area-inset-bottom));flex-wrap:wrap}",
".vc-bt{display:grid;justify-items:center;gap:8px;border:0;background:none;color:#F7F6FB;font:500 12px/1.2 inherit;cursor:pointer;min-width:64px;padding:0}",
".vc-bt i{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);backdrop-filter:blur(24px) saturate(160%);-webkit-backdrop-filter:blur(24px) saturate(160%);transition:background .25s,transform .35s cubic-bezier(.34,1.56,.64,1),color .25s}",
".vc-bt:hover i{background:rgba(255,255,255,.26)}.vc-bt:active i{transform:scale(.9)}",
".vc-bt[aria-pressed=true] i{background:#F7F6FB;color:#16143F}",
".vc-bt.end i{background:#FF3B30}.vc-bt.end:hover i{background:#FF5147}.vc-bt.end svg{transform:rotate(135deg)}",
".vc-bt:focus-visible i,.vc-min:focus-visible,.vc-pill button:focus-visible{outline:3px solid #8ED1FC;outline-offset:3px}",
".vc-snd{margin:0 auto 4px;border:0;border-radius:999px;padding:10px 18px;background:#F7F6FB;color:#16143F;font:600 15px inherit;cursor:pointer}",
".vc-pill{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));z-index:8999;transform:translate(-50%,140%);display:flex;align-items:center;gap:6px;padding:6px 6px 6px 16px;border-radius:999px;color:#fff;font:600 14px/1 -apple-system,BlinkMacSystemFont,Inter,sans-serif;background:rgba(22,20,63,.86);border:1px solid rgba(142,209,252,.25);backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);box-shadow:0 20px 50px -18px rgba(0,0,0,.7);transition:transform .55s cubic-bezier(.2,.9,.25,1.15)}",
".vc-pill.on{transform:translate(-50%,0)}",
".vc-pill .d{width:9px;height:9px;border-radius:50%;background:#1FD14B;animation:vcp 1.8s infinite}",
".vc-pill .tx{display:flex;flex-direction:column;gap:3px;padding:0 6px;cursor:pointer;border:0;background:none;color:inherit;font:inherit;text-align:left}",
".vc-pill .tx small{font-weight:500;font-size:12px;color:#C9C6E6;font-variant-numeric:tabular-nums}",
".vc-pill button.c{width:38px;height:38px;border-radius:50%;border:0;display:grid;place-items:center;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}",
".vc-pill button.c[aria-pressed=true]{background:#F7F6FB;color:#16143F}",
".vc-pill button.c.end{background:#FF3B30}.vc-pill button.c.end svg{transform:rotate(135deg);width:18px;height:18px}",
".vc-pill button.c svg{width:18px;height:18px}",
".vc-card{display:flex;align-items:center;gap:12px;padding:4px 2px;min-width:200px}",
".vc-card .ic{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(150deg,#1FD14B,#0E9F38);color:#fff}",
".vc-card .ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".vc-card .tx{flex:1;min-width:0}.vc-card .tx b{display:block;font-size:15px;color:inherit!important;margin:0!important}.vc-card .tx span{display:block;font-size:12px;opacity:.8}",
".vc-card .jn{flex:none;border:0;border-radius:999px;padding:9px 16px;font:700 14px -apple-system,BlinkMacSystemFont,Inter,sans-serif;background:#1FD14B;color:#05290F;cursor:pointer}",
".vc-card .jn:disabled{background:rgba(255,255,255,.2);color:inherit;cursor:default}",
".vc-ft{background:linear-gradient(#3D4470,#1B1D3A 52%,#0C0D1C)}.vc-ft .vc-fx,.vc-ft .vc-grain{display:none}.vc-ft .vc-hd,.vc-ft .vc-st,.vc-ft .vc-ctl,.vc-ft #vcSnd{z-index:3}",
".vc-ft .vc-hd{display:block;text-align:center;padding:max(22px,env(safe-area-inset-top)) 72px 0}.vc-ft .vc-hd small{justify-content:center;color:#D5D8EE;letter-spacing:0}.vc-ft .vc-hd h2{margin-top:8px;font-size:30px;font-weight:600;overflow-wrap:anywhere}.vc-ft .vc-tm{display:none;font-size:17px;color:#E6E8F6}.vc-ft.live .vc-tm{display:block}.vc-ft .vc-st{text-align:center;margin-top:6px;font-size:17px;color:#E6E8F6}.vc-ft .vc-st.bad{color:#FFB3BF}",
".vc-ft .vc-min{position:absolute;left:16px;top:max(18px,env(safe-area-inset-top));width:44px;height:44px}.vc-ft.route .vc-min{display:none}",
".vc-ft .vc-bt:focus-visible{outline:0!important}.vc-ft .vc-ctl{margin-top:auto;flex-wrap:nowrap;gap:clamp(10px,4vw,22px);padding-top:22px}.vc-ft .vc-bt{min-width:0;width:72px;font-size:13px}.vc-ft .vc-bt i{width:68px;height:68px;background:rgba(255,255,255,.2)}.vc-ft .vc-bt i svg{width:26px;height:26px}.vc-ft .vc-bt[aria-pressed=true] i{background:#fff;color:#111}.vc-ft .vc-bt.end i{background:#FF3B30}@media(max-width:360px){.vc-ft .vc-bt{width:62px;font-size:12px}.vc-ft .vc-bt i{width:58px;height:58px}}",
".vc-ft.duo .vc-g{position:absolute;inset:0;max-width:none;margin:0;padding:0;display:grid;grid-template-columns:1fr;place-items:center;place-content:center;overflow:hidden}.vc-ft.duo .vc-t{align-self:center}.vc-ft.duo .vc-t>b,.vc-ft.duo .vc-t>span,.vc-ft.duo .vc-t.me:not(.cam){display:none}.vc-ft.duo .vc-t .vc-a{width:168px;height:168px;font-size:60px;font-weight:500;background:linear-gradient(#A9B2CC,#7C86A6);box-shadow:none}.vc-ft.duo .vc-t.wait .vc-a{opacity:1;filter:none}.vc-ft .vc-a svg.ag{width:76px;height:76px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}@media(max-height:560px){.vc-ft.duo .vc-t .vc-a{width:96px;height:96px;font-size:36px}.vc-ft .vc-a svg.ag{width:44px;height:44px}}",
".vc-ft.duo .vc-g .vc-t.cam,.vc-ft.duo .vc-g .vc-t.cam .vc-a{position:absolute;inset:0;width:100%;height:100%;max-width:none;aspect-ratio:auto;border-radius:0}.vc-ft.duo .vc-g .vc-t.cam{animation:none}.vc-ft.duo .vc-g .vc-t.cam .vc-a::before{display:none}.vc-ft.duo .vc-g .vc-t.cam .vc-a::after{inset:0;border:0;border-radius:0;transform:none;opacity:1;z-index:1;background:linear-gradient(rgba(0,0,0,.55),transparent 26%,transparent 68%,rgba(0,0,0,.6))}",
".vc-ft.duo:not(.alone) .vc-g .vc-t.me.cam{inset:auto 16px calc(150px + env(safe-area-inset-bottom)) auto;width:108px;height:156px;z-index:2}.vc-ft.duo:not(.alone) .vc-g .vc-t.me.cam .vc-a{border-radius:20px;box-shadow:0 14px 34px -12px rgba(0,0,0,.8)}.vc-ft.duo:not(.alone) .vc-g .vc-t.me.cam .vc-a::after{display:none}.vc-ft.alone .vc-t.me.cam~.vc-t{display:none}",
".vc-in{position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));z-index:9001;font:15px/1.3 -apple-system,BlinkMacSystemFont,Inter,'Segoe UI',Roboto,sans-serif}.vc-in .av{flex:none;border-radius:50%;display:grid;place-items:center}.vc-in .tx{flex:1;min-width:0}.vc-in .tx b{overflow:hidden}.vc-in button{border:0;cursor:pointer}",
".vc-in{--c:#1FD14B;display:block;width:min(420px,calc(100% - 20px));padding:16px;border-radius:38px;border:0;color:#fff;background:#08080D;box-shadow:0 0 0 1.5px var(--c),0 30px 80px -20px rgba(0,0,0,.9);transform:translate(-50%,-30px);opacity:0;visibility:hidden;transition:transform .35s,opacity .3s,visibility 0s .35s}.vc-in.alx{--c:#8ED1FC}.vc-in.cai{--c:#FF6BA6}.vc-in.on{transform:translate(-50%,0);opacity:1;visibility:visible;transition:transform .35s,opacity .2s;animation:vcopen .85s cubic-bezier(.2,.9,.2,1) both}",
"@keyframes vcopen{0%{clip-path:inset(0 32% calc(100% - 44px) 32% round 22px)}35%{clip-path:inset(0 32% calc(100% - 44px) 32% round 22px)}100%{clip-path:inset(-90px -90px -120px -90px round 38px)}}",
".vc-in .kd{display:flex;align-items:center;justify-content:center;gap:10px;min-height:20px;font-size:15px;font-weight:600;color:var(--c)}.vc-in .wv{display:flex;align-items:center;gap:3px;height:18px}.vc-in .wv i{width:3px;height:18px;border-radius:2px;background:var(--c);transform:scaleY(.3);animation:vcwv .9s ease-in-out infinite alternate}.vc-in .wv i:nth-child(2){animation-delay:-.5s}.vc-in .wv i:nth-child(3){animation-delay:-.2s}.vc-in .wv i:nth-child(4){animation-delay:-.7s}@keyframes vcwv{to{transform:scaleY(1)}}",
".vc-in .who{display:flex;align-items:center;gap:16px;margin:14px 4px 16px}.vc-in .av{position:relative;width:76px;height:76px;font-size:27px;font-weight:600;background:linear-gradient(#A9B2CC,#6C7698);animation:none}.vc-in .av>svg.ph{width:32px;height:32px;fill:#fff;stroke:none}.vc-in .av>svg.tm{position:absolute;inset:-7px;width:90px;height:90px;transform:rotate(-90deg);fill:none;stroke-width:4;stroke-linecap:round}.vc-in .tm circle{stroke:rgba(255,255,255,.16)}.vc-in .tm circle+circle{stroke:var(--c);stroke-dasharray:264;animation:vctm linear both}@keyframes vctm{to{stroke-dashoffset:264}}",
".vc-in .tx b{white-space:normal;font-size:23px;line-height:1.15;letter-spacing:-.02em;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.vc-in .tx span{display:block;margin-top:4px;font-size:15px;color:#D5D7E2}",
".vc-in .ac{display:grid;grid-template-columns:1fr 1fr;gap:10px}.vc-in .ac button{display:flex;align-items:center;justify-content:center;gap:10px;width:auto;height:58px;border-radius:24px;font:650 17px/1 -apple-system,BlinkMacSystemFont,Inter,'Segoe UI',Roboto,sans-serif;color:#fff;transition:transform .25s cubic-bezier(.34,1.56,.64,1)}.vc-in .ac button:active{transform:scale(.95)}.vc-in .ac svg{width:24px;height:24px;fill:#fff;stroke:none}.vc-in .no{background:#D92D20}.vc-in .yes{background:#157A33}.vc-in .yes svg{transform-origin:50% 50%;animation:vcsh 1.3s ease-in-out infinite}.vc-in button:focus-visible{outline:3px solid #fff;outline-offset:2px}@keyframes vcsh{0%,55%,100%{transform:none}62%,76%{transform:rotate(-14deg)}69%,83%{transform:rotate(14deg)}}",
"@media (prefers-reduced-motion:reduce){.vc-in.on,.vc-in .wv i,.vc-in .yes svg{animation:none}.vc-in .wv i:nth-child(odd){transform:scaleY(.7)}}",
".vc-ft{--g1:#8E1F5C;--g2:#3A2A8C;background:radial-gradient(90% 52% at 12% 0,var(--g1),transparent 72%),radial-gradient(95% 60% at 100% 34%,var(--g2),transparent 74%),#0C0C1F}.vc-ft.cai{--g1:#A04A1C;--g2:#6A2358}.vc-ft.alx{--g1:#1C6C9C;--g2:#2B3A9A}",
".vc-ft.wp .vc-hd h2,.vc-ft .vc-hd h2{font-size:clamp(28px,8.6vw,36px);font-weight:700;letter-spacing:-.035em}.vc-ft .vc-hd,.vc-ft .vc-st{text-shadow:0 1px 14px rgba(0,0,0,.55)}.vc-ft.route .vc-hd{padding-left:20px;padding-right:20px;padding-top:max(44px,env(safe-area-inset-top))}.vc-ft .vc-hd small{color:#fff}",
".vc-ft.duo .vc-g{padding:124px 0 196px}.vc-ft.duo .vc-t:not(.cam) .vc-a,.vc-ft.duo .vc-t.wait:not(.cam) .vc-a{width:min(212px,28vh);height:min(212px,28vh);min-width:112px;min-height:112px;font-size:min(72px,10vh);font-weight:600;background:#14142E;box-shadow:0 30px 70px -24px rgba(0,0,0,.8)}",
".vc-ft .vc-t:not(.cam) .vc-a::before,.vc-ft .vc-t:not(.cam) .vc-a::after{inset:-13px;border:0;padding:6px;background:linear-gradient(40deg,#FFB13B,#F0317F 42%,#8A3FFC 72%,#2BA6FF);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:1;transform:scale(calc(1 + var(--lv)*.1))}.vc-ft .vc-t:not(.cam) .vc-a::after{inset:-24px;padding:3px;opacity:calc(var(--lv)*1.6);transform:scale(calc(1 + var(--lv)*.22))}.vc-ft .vc-ring{display:none}.vc-ft .vc-t.talk .vc-a{box-shadow:0 30px 70px -24px rgba(0,0,0,.8)}",
"@media(prefers-reduced-motion:no-preference){.vc-ft .vc-t.wait:not(.cam) .vc-a::before{animation:vcsp 2.4s linear infinite}@keyframes vcsp{to{transform:rotate(1turn)}}}",
".vc-dk{z-index:3;display:grid;gap:14px;width:calc(100% - 20px);max-width:430px;margin:auto auto max(10px,env(safe-area-inset-bottom));padding:14px 12px;border-radius:36px;background:rgba(24,24,52,.72);backdrop-filter:blur(26px) saturate(170%);-webkit-backdrop-filter:blur(26px) saturate(170%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}.vc-ft .vc-dk .vc-ctl{margin:0;padding:0;justify-content:space-around;gap:4px}.vc-ft .vc-dk .vc-bt{width:74px;font-size:13px}.vc-ft .vc-dk .vc-bt i{width:60px;height:60px}",
".vc-xt{display:none;grid-template-columns:repeat(3,1fr);gap:8px}.vc-ft.dc .vc-xt{display:grid}.vc-xb{position:relative;display:flex;align-items:center;justify-content:center;gap:7px;min-height:46px;padding:0 6px;border:0;border-radius:23px;background:rgba(255,255,255,.14);color:#fff;font-family:inherit;font-size:14px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;transition:background .25s,transform .35s cubic-bezier(.34,1.56,.64,1)}.vc-xb:hover{background:rgba(255,255,255,.24)}.vc-xb:active{transform:scale(.95)}.vc-xb svg{width:20px;height:20px;fill:currentColor}.vc-xb[aria-pressed=true],.vc-xb[aria-expanded=true]{background:#fff;color:#16143F}.vc-xb u{position:absolute;right:4px;top:-6px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#D6206E;color:#fff;font-size:13px;line-height:22px;text-decoration:none;text-align:center}.vc-xb u[hidden]{display:none}.vc-ft .vc-xb:focus-visible,.vc-rx button:focus-visible,.vc-ch button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
"@media(max-width:350px){.vc-xb{font-size:13px;gap:5px}.vc-xb svg{width:17px;height:17px}.vc-ft .vc-dk .vc-bt{width:64px}.vc-ft .vc-dk .vc-bt i{width:54px;height:54px}}",
"@media(min-width:760px){.vc-dk{grid-auto-flow:column;align-items:center;gap:22px;width:max-content;max-width:calc(100% - 40px);margin-bottom:22px;padding:14px 22px}.vc-ft .vc-dk .vc-ctl{gap:10px}.vc-xb{padding:0 16px}.vc-ft.duo .vc-g{padding:130px 0 150px}}",
".vc-o>.vc-rx{position:absolute;z-index:5;left:50%;bottom:calc(206px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:2px;padding:6px;border-radius:30px;background:#26264C;box-shadow:0 20px 50px -14px rgba(0,0,0,.8),inset 0 0 0 1px rgba(255,255,255,.14);animation:vcpop .4s cubic-bezier(.2,.9,.25,1.2)}.vc-o>.vc-rx[hidden]{display:none}.vc-rx button{width:46px;height:46px;border:0;border-radius:50%;background:none;font-size:27px;line-height:1;cursor:pointer;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}.vc-rx button:hover{transform:scale(1.2)}@keyframes vcpop{from{opacity:0;transform:translateX(-50%) scale(.7)}}",
".vc-o>.vc-fl{position:absolute;width:max-content;z-index:4;bottom:210px;display:grid;justify-items:center;gap:4px;font-size:46px;line-height:1;pointer-events:none;animation:vcfl 2.8s cubic-bezier(.2,.7,.4,1) both}.vc-fl b{white-space:nowrap;padding:4px 10px;border-radius:12px;background:rgba(12,12,31,.75);font-size:13px;font-weight:600}@keyframes vcfl{0%{opacity:0;transform:translateY(30px) scale(.4)}14%{opacity:1;transform:translateY(0) scale(1.15)}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx,20px),-46vh) scale(1)}}",
".vc-o>.vc-ch{position:absolute;z-index:6;left:0;right:0;bottom:var(--kb,0px);display:flex;flex-direction:column;height:min(64%,520px);border-radius:32px 32px 0 0;background:#1A1A36;box-shadow:0 -24px 60px -20px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.14);animation:vcup .5s cubic-bezier(.2,.9,.25,1)}.vc-o>.vc-ch[hidden]{display:none}@keyframes vcup{from{transform:translateY(100%)}}.vc-ch header{display:flex;align-items:center;justify-content:space-between;padding:14px 14px 6px 22px;font-size:20px;font-weight:700;letter-spacing:-.02em}.vc-ch header button{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;cursor:pointer}.vc-ch header svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}",
".vc-lg{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:3px;padding:6px 16px 12px;overscroll-behavior:contain}.vc-lg p{margin:auto;max-width:24em;text-align:center;color:#C9CBE4;font-size:15px}.vc-bb{position:relative;max-width:78%;padding:9px 14px;border-radius:20px;font-size:16px;line-height:1.35;overflow-wrap:anywhere;white-space:pre-wrap}.vc-bb.me{align-self:flex-end;background:#0A6CD6;border-bottom-right-radius:6px}.vc-bb.ot{align-self:flex-start;background:#3A3B5E;border-bottom-left-radius:6px}.vc-lg .vc-bb{animation:vcbb .4s cubic-bezier(.2,.9,.25,1.2)}@keyframes vcbb{from{opacity:0;transform:translateY(14px) scale(.85)}}.vc-lg small{margin:8px 14px 2px;font-size:13px;color:#C9CBE4}",
".vc-qk{display:flex;gap:8px;overflow-x:auto;padding:4px 16px 8px;scrollbar-width:none}.vc-qk::-webkit-scrollbar{display:none}.vc-qk button{flex:none;min-height:40px;padding:0 15px;border:0;border-radius:20px;background:rgba(255,255,255,.12);color:#fff;font-family:inherit;font-size:15px;font-weight:500;cursor:pointer}.vc-ch form{display:flex;gap:8px;padding:4px 12px max(14px,env(safe-area-inset-bottom))}.vc-ch input,html[data-theme] .vc-ch input{flex:1;min-width:0;height:48px;margin:0;padding:0 18px;border:1.5px solid rgba(255,255,255,.34)!important;border-radius:24px;background:#12122A!important;color:#fff!important;font-family:inherit;font-size:16px;outline:0}.vc-ch input::placeholder{color:#B9BBD6;opacity:1}.vc-ch input:focus{border-color:#8ED1FC!important}.vc-ch .sd{flex:none;display:grid;place-items:center;width:48px;height:48px;border:0;border-radius:50%;background:#0A6CD6;color:#fff;cursor:pointer}.vc-ch .sd svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}",
".vc-o>.vc-ps{position:absolute;z-index:4;left:16px;bottom:calc(208px + env(safe-area-inset-bottom));max-width:min(74%,320px);border:0;color:#fff;font-family:inherit;text-align:left;cursor:pointer;box-shadow:0 16px 40px -12px rgba(0,0,0,.8);animation:vcbb .45s cubic-bezier(.2,.9,.25,1.2)}.vc-ps b{display:block;font-size:13px;color:#D5D8EE}",
"@media(min-width:760px){.vc-o>.vc-ch{left:auto;right:20px;bottom:20px;top:20px;width:360px;height:auto;border-radius:30px}.vc-o>.vc-rx,.vc-o>.vc-ps{bottom:132px}.vc-o>.vc-fl{bottom:130px}@keyframes vcup{from{opacity:0;transform:translateX(40px)}}}",
".vc-ft:not(.duo) .vc-g{grid-template-columns:repeat(2,minmax(0,1fr));align-content:center;gap:10px;max-width:1040px;padding:16px 12px}.vc-ft:not(.duo) .vc-t,.vc-ft:not(.duo) .vc-g .vc-t.cam{position:relative;width:100%;aspect-ratio:1;align-self:stretch;display:grid;place-items:center;place-content:center;border-radius:28px;overflow:hidden;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}.vc-ft:not(.duo) .vc-t:not(.cam) .vc-a{width:84px;height:84px;font-size:28px;background:#14142E}.vc-ft:not(.duo) .vc-t:not(.cam) .vc-a::before{inset:-8px;padding:4px}.vc-ft:not(.duo) .vc-t:not(.cam) .vc-a::after{display:none}.vc-ft:not(.duo) .vc-g .vc-t.cam .vc-a{position:absolute;inset:0;width:100%;height:100%;border-radius:0;aspect-ratio:auto}.vc-ft:not(.duo) .vc-t.cam .vc-a::before,.vc-ft:not(.duo) .vc-t.cam .vc-a::after{display:none}.vc-ft:not(.duo) .vc-t>b{position:absolute;z-index:2;left:10px;bottom:10px;max-width:calc(100% - 20px);padding:5px 9px;border-radius:12px;background:rgba(12,12,31,.78);font-size:13px}.vc-ft:not(.duo) .vc-t>span{position:absolute;z-index:2;left:10px;top:10px;margin:0;padding:3px 9px;border-radius:11px;background:rgba(12,12,31,.78);color:#fff}.vc-ft:not(.duo) .vc-t::after{content:'';position:absolute;z-index:3;inset:0;border-radius:28px;border:4px solid #2FD35F;opacity:0;transition:opacity .2s;pointer-events:none}.vc-ft:not(.duo) .vc-t.talk::after{opacity:1}@media(min-width:760px){.vc-ft:not(.duo) .vc-g{grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}.vc-ft:not(.duo) .vc-t,.vc-ft:not(.duo) .vc-g .vc-t.cam{aspect-ratio:4/3}.vc-ft:not(.duo) .vc-t:not(.cam) .vc-a{width:116px;height:116px;font-size:38px}}",
".vc-hn{position:absolute;z-index:3;right:-4px;top:-4px;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#FFD25E;font-size:28px;font-style:normal;line-height:1}.vc-ft:not(.duo) .vc-hn,.vc-ft .vc-t.cam .vc-hn{right:10px;top:10px;width:42px;height:42px;font-size:22px}.vc-ft.duo:not(.alone) .vc-g .vc-t.me.cam{bottom:calc(214px + env(safe-area-inset-bottom))}.vc-ft.duo .vc-t.cam:not(.me) .vc-hn{top:190px}@media(min-width:760px){.vc-ft.duo:not(.alone) .vc-g .vc-t.me.cam{bottom:140px;right:22px;width:150px;height:200px}}",
"@media(min-width:760px){.vc-ft.vcch{padding-right:390px}.vc-ft.vcch.duo .vc-g{right:390px;width:auto}.vc-ft.vcch .vc-dk{grid-auto-flow:row;gap:14px;width:calc(100% - 20px);max-width:430px;padding:14px 12px}.vc-ft.vcch .vc-xb{padding:0 6px}.vc-o.vcch>.vc-fl{bottom:216px}.vc-o.vcch>.vc-rx{left:calc(50% - 195px);bottom:216px}}",
"@media(prefers-reduced-motion:reduce){.vc-o>.vc-ch,.vc-o>.vc-rx,.vc-o>.vc-ps,.vc-lg .vc-bb{animation:none}.vc-o>.vc-fl{animation:vcfd 2.6s both}@keyframes vcfd{0%,100%{opacity:0}15%,80%{opacity:1}}}",
".orb{--lv:inherit;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,#4A2BD6,#1A1060 70%);box-shadow:0 0 70px -6px rgba(150,70,255,.75),0 26px 60px -20px rgba(0,0,0,.8)}.orb i{position:absolute;border-radius:50%;filter:blur(11px);will-change:transform}.orb i:nth-child(1){inset:-12%;background:conic-gradient(from 20deg,#FF2D8A,#8B3DFF 22%,#19C8FF 42%,#2456FF 58%,#FF8A3D 78%,#FF2D8A)}.orb i:nth-child(2){width:74%;height:62%;left:-8%;top:42%;background:#FF3D9A;opacity:.85;transform-origin:78% 12%}.orb i:nth-child(3){width:66%;height:58%;left:44%;top:-8%;background:#2FE0FF;opacity:.8;transform-origin:8% 96%}.orb i:nth-child(4){width:60%;height:60%;left:20%;top:20%;background:#3A1FB8;opacity:.9}.orb::after{content:'';position:absolute;inset:0;border-radius:50%;background:radial-gradient(60% 38% at 42% 10%,rgba(255,255,255,.62),transparent 72%);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.34),inset 0 -14px 34px rgba(20,8,80,.5)}.orb .lg{position:relative;z-index:1;width:44%;height:44%;overflow:visible;filter:drop-shadow(0 2px 8px rgba(20,8,80,.55))}.bars rect{transform-box:fill-box;transform-origin:50% 50%}@media(prefers-reduced-motion:no-preference){.orb i:nth-child(1){animation:orb 9s linear infinite}.orb i:nth-child(2){animation:orb 7s linear infinite reverse}.orb i:nth-child(3){animation:orb 11s linear infinite}.orb i:nth-child(4){animation:orb4 4.5s ease-in-out infinite alternate}@keyframes orb{to{transform:rotate(1turn)}}@keyframes orb4{from{transform:translate(-10%,-6%) scale(.85)}to{transform:translate(12%,8%) scale(1.15)}}}",
".vc-a .orb,.av .orb{position:absolute;inset:0;transform:scale(calc(1 + var(--lv,0)*.12));transition:transform .12s linear}.vc-t.cam .orb{display:none}.vc-in .orb{box-shadow:none}.vc-in .orb i{filter:blur(6px)}.vc-ft .vc-t:not(.cam) .vc-a:has(.orb)::before{opacity:0}.vc-ft .vc-t:not(.cam) .vc-a:has(.orb)::after{inset:-16px}.orb .bars rect{transition:transform .1s linear;transform:scaleY(calc(.38 + var(--lv,0)*1))}.orb .bars .b2{transform:scaleY(calc(.32 + var(--lv,0)*1.35))}.orb .bars .b3{transform:scaleY(calc(.26 + var(--lv,0)*1.5))}@media(prefers-reduced-motion:no-preference){.vc-t.wait .orb{animation:vcob 1.5s ease-in-out infinite}@keyframes vcob{50%{transform:scale(1.07)}}.vc-t.wait .orb i:nth-child(1){animation-duration:3.5s}.vc-t.wait .orb .bars rect{animation:eq .7s ease-in-out infinite alternate}.vc-t.wait .orb .bars rect:nth-child(2){animation-delay:-.55s}.vc-t.wait .orb .bars rect:nth-child(3){animation-delay:-.2s}.vc-t.wait .orb .bars rect:nth-child(4){animation-delay:-.7s}.vc-t.wait .orb .bars rect:nth-child(5){animation-delay:-.38s}@keyframes eq{from{transform:scaleY(.3)}to{transform:scaleY(1)}}}",
".vc-ft .vc-bt i svg{fill:currentColor;stroke:none!important;transform:none!important;filter:drop-shadow(0 1.500px 1px rgba(0,0,0,.22))}.vc-ft .vc-bt i{position:relative;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,.34),0 10px 20px -12px rgba(0,0,0,.7)}.vc-ft .vc-bt i::before{content:'';position:absolute;left:-10%;right:-10%;top:-50%;height:100%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.2),rgba(255,255,255,.03))}.vc-ft .vc-bt i svg{position:relative}.vc-ft .vc-bt.end i{background:linear-gradient(165deg,#FF6A5E,#D3180C)}.vc-ft .vc-bt:active i{transform:scale(.86)}",
".vc-ti{position:relative;flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:9px;color:#fff;background:linear-gradient(165deg,var(--a),var(--b));box-shadow:inset 0 1px 0 rgba(255,255,255,.5);overflow:hidden;transition:transform .45s cubic-bezier(.34,1.7,.5,1)}.vc-ti::before{content:'';position:absolute;left:-15%;right:-15%;top:-52%;height:100%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.34),rgba(255,255,255,.06))}.vc-xb .vc-ti svg{position:relative;width:18px;height:18px}.vc-xb:active .vc-ti{transform:scale(.8)}@media(max-width:350px){.vc-ti{width:24px;height:24px;border-radius:8px}.vc-xb .vc-ti svg{width:15px;height:15px}.vc-ft .vc-xb{font-size:12px;gap:4px;padding:0 2px}}@media(prefers-reduced-motion:reduce){.vc-ti{transition:none}}",
".vc-ft.ag .vc-dk{grid-auto-flow:row;gap:10px;width:calc(100% - 20px);max-width:430px;padding:12px}.vc-ft.ag.duo .vc-g{padding-bottom:236px}.vc-xt.vc-ex{display:grid}.vc-xt.vc-ex[data-n='2']{grid-template-columns:1fr 1fr}.vc-ex .vc-xb svg.ln{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.vc-ft.ag .vc-dk .vc-bt i{width:54px;height:54px}.vc-ft.ag .vc-xb{min-height:44px;padding:0 6px}.vc-ft.ag>.vc-rx,.vc-ft.ag>.vc-ps{bottom:calc(262px + env(safe-area-inset-bottom))}.vc-ft.held .vc-g{opacity:.45}.vc-g{transition:opacity .3s}.vc-sb{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:4px 18px max(18px,env(safe-area-inset-bottom))}.vc-o>.vc-sh{height:min(72%,620px)}.vc-sh form{display:block;padding:0}@media(max-width:759px){.vc-ft.ag.vcch .vc-dk{visibility:hidden}}@media(min-width:760px){.vc-o>.vc-sh{height:auto}}",
"@media (max-width:520px){.vc-a{width:88px;height:88px;font-size:28px}.vc-g{grid-template-columns:repeat(2,1fr);gap:22px 10px}.vc-g.solo{grid-template-columns:1fr}.vc-bt i{width:58px;height:58px}}",
"@media (prefers-reduced-motion:reduce){.vc-fx i,.vc-ring,.vc-hd small b,.vc-pill .d,.vc-in .av{animation:none}.vc-o,.vc-pill,.vc-in,.vc-t{transition:none;animation:none}}"
].join("\n");
var I={
  sMic:'<rect x="8.300" y="2" width="7.400" height="12.500" rx="3.700"/><path d="M5.200 10.200a1.100 1.100 0 012.200 0v.9a4.600 4.600 0 009.200 0v-.9a1.100 1.100 0 012.200 0v.9a6.800 6.800 0 01-5.700 6.700v2h2.300a1.100 1.100 0 010 2.200H8.600a1.100 1.100 0 010-2.200h2.300v-2a6.800 6.800 0 01-5.700-6.700z"/>',
  sMicOff:'<path d="M8.300 7.800l7 7a3.700 3.700 0 01-7-1.700zM15.700 12V5.700a3.700 3.700 0 00-7.100-1.500z"/><path d="M5.200 10.200a1.100 1.100 0 012.200 0v.9a4.600 4.600 0 007 3.900l1.600 1.600a6.700 6.700 0 01-2.900 1.200v2h2.300a1.100 1.100 0 010 2.200H8.600a1.100 1.100 0 010-2.200h2.300v-2a6.800 6.800 0 01-5.700-6.700zM16.500 12.100l1.700 1.700a6.600 6.600 0 00.6-2.700v-.9a1.100 1.100 0 00-2.200 0v.9z"/><path d="M2.700 3.900a1 1 0 011.400-1.400l17 17a1 1 0 01-1.400 1.400z"/>',
  sCam:'<rect x="1.500" y="5.500" width="14" height="13" rx="3.600"/><path d="M17 10.700l3.900-2.600a1 1 0 011.600.9v6a1 1 0 01-1.600.9L17 13.300z"/>',
  sSpk:'<path d="M11.300 3.800a.9.900 0 011.500.7v15a.9.900 0 01-1.500.7L6.600 16H4a2 2 0 01-2-2v-4a2 2 0 012-2h2.600z"/><path d="M15.300 8.400a1.100 1.100 0 011.600-.1 5.200 5.200 0 010 7.400 1.100 1.100 0 01-1.600-1.500 3 3 0 000-4.300 1.100 1.100 0 010-1.500zM18 5.200a1.100 1.100 0 011.600 0 9.600 9.600 0 010 13.600 1.100 1.100 0 01-1.600-1.500 7.400 7.400 0 000-10.500 1.100 1.100 0 010-1.600z"/>',
  sSpkOff:'<path d="M11.300 3.800a.9.900 0 011.500.7v15a.9.900 0 01-1.500.7L6.600 16H4a2 2 0 01-2-2v-4a2 2 0 012-2h2.600z"/><path d="M15.600 9.100a1.100 1.100 0 011.500 0l1.600 1.500 1.500-1.500a1.100 1.100 0 011.600 1.500L20.200 12l1.600 1.500a1.100 1.100 0 01-1.600 1.600l-1.500-1.600-1.600 1.600a1.100 1.100 0 01-1.500-1.600l1.500-1.500-1.500-1.500a1.100 1.100 0 010-1.400z"/>',
  sEnd:'<path d="M12 8.500c-4 0-7.500 1.300-9.800 3.300a1.800 1.800 0 00-.1 2.500l1.800 2a1.800 1.800 0 002.300.2l2.300-1.500c.5-.3.800-.9.800-1.400v-1.300a12 12 0 015.400 0v1.300c0 .6.300 1.100.8 1.400l2.300 1.500a1.800 1.800 0 002.300-.2l1.800-2a1.800 1.800 0 00-.1-2.500C19.500 9.800 16 8.500 12 8.500z"/>',
  mic:'<path d="M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3z"/><path d="M19 11a7 7 0 01-14 0M12 18v3"/>',
  micOff:'<path d="M3 3l18 18M9 9v3a3 3 0 005.1 2.1M15 9.3V6a3 3 0 00-5.9-.7"/><path d="M17 16.9A7 7 0 015 11M19 11a7 7 0 01-.1 1.2M12 18v3"/>',
  spk:'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/>',
  spkOff:'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>',
  end:'<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/>',
  phone:'<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/>',
  cam:'<rect x="2" y="6" width="13" height="12" rx="3"/><path d="M15 11l7-4v10l-7-4z"/>',
  min:'<path d="M6 9l6 6 6-6"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  msg:'<path d="M12 3C6.500 3 2 6.700 2 11.200c0 2.600 1.500 4.900 3.800 6.400-.1 1.100-.6 2.200-1.500 3.100 1.700-.1 3.300-.7 4.600-1.600 1 .2 2 .3 3.100.3 5.500 0 10-3.700 10-8.200S17.500 3 12 3z"/>',
  heart:'<path d="M12 21S2.500 15 2.500 8.700A5.200 5.200 0 0112 5.800a5.200 5.200 0 019.500 2.900C21.500 15 12 21 12 21z"/>',
  pause:'<path d="M7 4.500h3.500v15H7zM13.500 4.500H17v15h-3.500z"/>',
  play:'<path d="M7 4.200l12.500 7.800L7 19.800z"/>',
  hand:'<path d="M8 11V5.300a1.400 1.400 0 012.800 0V10h.6V3.400a1.400 1.400 0 012.800 0V10h.6V4.900a1.400 1.400 0 012.800 0V14c0 4.500-2.700 7.500-6.700 7.500-3.300 0-5-1.700-6.600-4.800L2.500 13a1.500 1.500 0 012.500-1.600L8 14.500z"/>'
};
var LOGO='<div class="orb"><i></i><i></i><i></i><i></i><svg class="lg" viewBox="0 0 100 100" aria-hidden="true"><g class="bars" fill="#fff"><rect x="6" y="34" width="12" height="32" rx="6"/><rect class="b2" x="25" y="20" width="12" height="60" rx="6"/><rect class="b3" x="44" y="6" width="12" height="88" rx="6"/><rect class="b2" x="63" y="20" width="12" height="60" rx="6"/><rect x="82" y="34" width="12" height="32" rx="6"/></g></svg></div>',RX=["\u2764\uFE0F","\uD83D\uDC4D","\uD83D\uDC4F","\uD83D\uDE02","\uD83D\uDE2E","\uD83C\uDF89"];
function face(n){return/^(Logistics|Hotline) ?(Sutherland|team)/i.test(n||"")?LOGO:esc(ini(n))}
/* a colour tile, the same look as the admin icons */
function tl(a,b,g){return'<i class="vc-ti" aria-hidden="true" style="--a:'+a+";--b:"+b+'">'+g+"</i>"}
function svg(p){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+"</svg>"}
var styled=false;function style(){if(styled)return;styled=true;var s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s)}

/* ---------- call sounds: start, waiting, joined, left, mute, unmute, hang up, busy ---------- */
var sx=null,SEQ={ring:[[659,0,.16],[784,.15,.16],[1047,.3,.34],[784,.7,.16],[1047,.85,.4]],start:[[523,0,.12],[784,.14,.22]],wait:[[425,0,.9]],join:[[660,0,.1],[990,.11,.2]],hold:[[523,0,.5],[659,.55,.5],[784,1.1,.9]],left:[[660,0,.1],[440,.11,.2]],mute:[[520,0,.08],[350,.09,.13]],unmute:[[350,0,.08],[520,.09,.13]],msg:[[880,0,.07],[1175,.08,.12]],end:[[494,0,.14],[392,.16,.14],[262,.32,.3]],busy:[[480,0,.32],[480,.55,.32],[480,1.1,.32],[480,1.65,.32]]};
function play(k){try{sx=sx||new(window.AudioContext||window.webkitAudioContext)();if(sx.state==="suspended")sx.resume();var v=k==="wait"||k==="hold"?.05:.13;
  (SEQ[k]||[]).forEach(function(n){var o=sx.createOscillator(),g=sx.createGain(),t=sx.currentTime+n[1];o.type="sine";o.frequency.value=n[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.setValueAtTime(v,t+n[2]*.7);g.gain.linearRampToValueAtTime(0,t+n[2]);o.connect(g);g.connect(sx.destination);o.start(t);o.stop(t+n[2]+.02)})}catch(e){}}
function waiting(c){c.ringN=0;c.ringT=setInterval(function(){if(c.ended||c.t0||c.roster.length||++c.ringN>15){clearInterval(c.ringT);return}play("wait")},4000)}
/* tell a caller you are busy, without joining the call */
function busy(room,name){var m={t:"busy",to:"*",name:String(name||"").slice(0,60)};
  if(window.SGS_CALL_TRANSPORT){var x=transport(room,"",{status:function(s){if(s==="ok"){x.send(m);setTimeout(x.leave,300)}},peers:noop});return}
  loadLib().then(function(){var cl=mkClient(),ch=cl.channel("sgs-call-"+room,{config:{broadcast:{self:false,ack:true}}});
    ch.subscribe(function(s){if(s==="SUBSCRIBED")ch.send({type:"broadcast",event:"sig",payload:m}).catch(noop).then(function(){cl.removeAllChannels().catch(noop)})})}).catch(noop)}
function onBusy(c,m){if(c.roster.length)return;clearInterval(c.ringT);play("busy");status((String(m.name||"").split(" ")[0]||"The other person")+" is busy right now. Stay on the line, or leave and send a message.",true)}

/* ---------- one call at a time ---------- */
var C=null;
function fmt(ms){var s=Math.max(0,Math.floor(ms/1000));var h=Math.floor(s/3600),m=Math.floor(s/60)%60;return(h?h+":"+String(m).padStart(2,"0"):m)+":"+String(s%60).padStart(2,"0")}

/* the team's own row of buttons: hold, and sheets such as Transfer and Customer */
function ex(o){if(!o.extra&&!o.hold)return"";var L=o.extra||[];return'<div class="vc-xt vc-ex" data-n="'+(L.length+(o.hold?1:0))+'">'+L.map(function(x){return'<button class="vc-xb" type="button" data-x="'+esc(x.id)+'" aria-expanded="false">'+(x.tone?tl(x.tone[0],x.tone[1],x.icon):x.icon)+esc(x.label)+"</button>"}).join("")+(o.hold?'<button class="vc-xb" id="vcHo" type="button" aria-pressed="false">'+tl("#FFA04D","#C94E00",svg(I.pause))+"<span>Hold</span></button>":"")+"</div>"}
function sheet(id){var c=C;if(!c||!c.extra)return;var x=c.extra.filter(function(x){return x.id===id})[0],s=c.q("vcSh");if(x&&!c.q("vcCh").hidden)chat(false);
  var was=c.sh;c.sh=x?id:"";s.hidden=!x;c.ov.classList.toggle("vcch",!!x);[].forEach.call(c.ov.querySelectorAll("[data-x]"),function(b){b.setAttribute("aria-expanded",String(b.dataset.x===c.sh))});
  if(!x){var b=was&&c.ov.querySelector('[data-x="'+was+'"]');if(b)b.focus();return}
  c.q("vcSt2").textContent=x.title||x.label;c.q("vcSb").innerHTML="";x.make(c.q("vcSb"),c);c.q("vcSx").focus()}
function sound(c){var on=!c.muted&&!c.hold;if(c.stream)c.stream.getAudioTracks().forEach(function(t){t.enabled=on});Object.keys(c.peers).forEach(function(k){var a=c.peers[k].audio;if(a)a.muted=c.deaf||c.hold})}
function hold(on){var c=C;if(!c||c.hold===on)return;c.hold=on;sound(c);tell(c,{k:"hold",on:on});c.ov.classList.toggle("held",on);play(on?"mute":"unmute");var b=c.q("vcHo");if(b){b.setAttribute("aria-pressed",String(on));b.innerHTML=tl(on?"#37D67A":"#FFA04D",on?"#0B8F4D":"#C94E00",svg(on?I.play:I.pause))+"<span>"+(on?"Resume":"Hold")+"</span>"}status(on?"On hold. They can't hear you, and you can't hear them.":"");if(on&&c.cam)camera(false)}
/* the caller's side: a soft tone while the team has them on hold */
function held(c,on){clearInterval(c.hoT);if(on){status("You are on hold. Please stay on the line.");play("hold");c.hoT=setInterval(function(){if(c.ended){clearInterval(c.hoT);return}play("hold")},6000)}else status("")}

function open(o){
  style();
  if(C){if(C.room===o.room){show(true);return C}C.leave(true)}
  var c={room:o.room,title:o.title||"Voice call",me:{id:String(o.me&&o.me.id||"guest"),name:String(o.me&&o.me.name||"Guest")},key:"",peers:{},roster:[],muted:false,deaf:false,cam:false,vt:null,vls:null,vids:{},at:Date.now(),t0:0,stream:null,ctx:null,ana:{},raf:0,tx:null,ended:false,wake:null,timers:[]};
  c.key=c.me.id.replace(/[^a-zA-Z0-9_-]/g,"")+"-"+rid(6);
  C=c;
  /* screen */
  var ov=document.createElement("div");ov.className="vc-o vc-ft duo alone"+(o.extra||o.hold?" ag":"")+(o.route?" route":"")+(o.route&&/^(Cairo|Alexandria)$/.test(o.route.city)?" "+(o.route.city==="Cairo"?"cai":"alx"):"");c.route=o.route||null;c.extra=o.extra||null;c.hold=false;c.sh="";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label",c.title+" voice call");
  ov.innerHTML='<div class="vc-fx" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="vc-grain" aria-hidden="true"></div>'+
   '<div class="vc-hd"><div><small><b class="w" id="vcDot"></b><span id="vcKind">Internet call · encrypted</span></small><h2>'+esc(c.title)+'</h2><div class="vc-tm" id="vcTm">Connecting…</div></div>'+
   '<button class="vc-min" id="vcMin" type="button" aria-label="Minimise the call and keep talking">'+svg(I.min)+"</button></div>"+
   '<div class="vc-st" id="vcSt" role="status" aria-live="polite"></div>'+
   '<div class="vc-g solo" id="vcG"></div>'+
   '<div id="vcSnd"></div>'+
   '<div class="vc-rx" id="vcRx" role="group" aria-label="Send a reaction" hidden>'+RX.map(function(e,i){return'<button type="button" data-i="'+i+'" aria-label="'+["Love","Thumbs up","Clap","Laugh","Surprised","Celebrate"][i]+'">'+e+"</button>"}).join("")+'</div>'+
   '<div class="vc-dk"><div class="vc-xt"><button class="vc-xb" id="vcMs" type="button" aria-expanded="false">'+tl("#4CC2FF","#0A63D6",svg(I.msg))+'Message<u id="vcUn" hidden></u></button><button class="vc-xb" id="vcRe" type="button" aria-expanded="false">'+tl("#FF6FA8","#C4125F",svg(I.heart))+'React</button><button class="vc-xb" id="vcHa" type="button" aria-label="Raise hand" aria-pressed="false">'+tl("#FFC94A","#C77800",svg(I.hand))+'Hand</button></div>'+ex(o)+
   '<div class="vc-ctl"><button class="vc-bt" id="vcMu" type="button" aria-pressed="false"><i>'+svg(I.sMic)+'</i><span>Mute</span></button>'+
   '<button class="vc-bt" id="vcCam" type="button" aria-pressed="false"><i>'+svg(I.sCam)+'</i><span>Camera</span></button>'+
   '<button class="vc-bt" id="vcSp" type="button" aria-pressed="false"><i>'+svg(I.sSpk)+'</i><span>Sound on</span></button>'+
   '<button class="vc-bt end" id="vcEnd" type="button"><i>'+svg(I.sEnd)+'</i><span>Leave</span></button></div></div>'+
   '<section class="vc-ch" id="vcCh" aria-label="Messages in this call" hidden><header>Messages<button type="button" id="vcCx" aria-label="Close messages">'+svg(I.x)+'</button></header><div class="vc-lg" id="vcLg" role="log" aria-live="polite"><p>Only people in this call see these. They disappear when the call ends.</p></div><div class="vc-qk">'+(o.route?["I am at the pickup point","My ride is late","I can't hear you","Thank you"]:["I can't hear you","One moment, please","Call me back","Thank you"]).map(function(t){return'<button type="button">'+esc(t)+"</button>"}).join("")+'</div><form><input id="vcTx" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Message" aria-label="Write a message"><button class="sd" aria-label="Send">'+svg(I.up)+'</button></form></section>'+(o.extra?'<section class="vc-ch vc-sh" id="vcSh" aria-labelledby="vcSt2" hidden><header><span id="vcSt2"></span><button type="button" id="vcSx" aria-label="Close">'+svg(I.x)+'</button></header><div class="vc-sb" id="vcSb"></div></section>':"");
  document.body.appendChild(ov);c.ov=ov;
  var pill=document.createElement("div");pill.className="vc-pill";pill.setAttribute("role","region");pill.setAttribute("aria-label","Call in progress");
  pill.innerHTML='<i class="d" aria-hidden="true"></i><button class="tx" type="button" id="vcBack"><span>'+esc(c.title)+'</span><small id="vcPt">Tap to return</small></button>'+
    '<button class="c" id="vcPm" type="button" aria-pressed="false" aria-label="Mute">'+svg(I.mic)+'</button><button class="c end" id="vcPe" type="button" aria-label="Leave the call">'+svg(I.end)+"</button>";
  document.body.appendChild(pill);c.pill=pill;
  c.q=function(s){return document.getElementById(s)};
  c.prevFocus=document.activeElement;
  requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add("on")})});
  c.q("vcMin").onclick=function(){show(false)};
  c.q("vcBack").onclick=function(){show(true)};
  c.q("vcEnd").onclick=c.q("vcPe").onclick=function(){c.leave()};
  c.q("vcMu").onclick=c.q("vcPm").onclick=function(){mute(!c.muted)};
  c.q("vcSp").onclick=function(){deaf(!c.deaf)};
  c.q("vcCam").onclick=function(){camera(!c.cam)};
  c.hand=false;c.un=0;
  c.q("vcMs").onclick=function(){chat(true)};c.q("vcCx").onclick=function(){chat(false)};
  if(o.extra){ov.querySelector(".vc-ex").onclick=function(e){var b=e.target.closest("[data-x]");if(b)sheet(c.sh===b.dataset.x?"":b.dataset.x)};c.q("vcSx").onclick=function(){sheet("")};c.sheet=sheet}
  if(o.hold){c.q("vcHo").onclick=function(){hold(!c.hold)};c.setHold=hold}
  c.say=function(t,bad){if(C===c)status(t,bad)};
  c.q("vcRe").onclick=function(){rx(c.q("vcRx").hidden)};
  c.q("vcRx").onclick=function(e){var b=e.target.closest("button");if(!b)return;tell(c,{k:"rx",i:+b.dataset.i});fly(c,+b.dataset.i,"You");rx(false);c.q("vcRe").focus()};
  c.q("vcHa").onclick=function(){c.hand=!c.hand;this.setAttribute("aria-pressed",String(c.hand));tell(c,{k:"hand",on:c.hand});paint()};
  ov.querySelector(".vc-ch form").onsubmit=function(e){e.preventDefault();say(c,c.q("vcTx").value);c.q("vcTx").value="";c.q("vcTx").focus()};
  ov.querySelector(".vc-qk").onclick=function(e){if(e.target.tagName==="BUTTON")say(c,e.target.textContent)};
  c.vv=window.visualViewport;c.onVv=function(){ov.style.setProperty("--kb",Math.max(0,Math.round(window.innerHeight-c.vv.height-c.vv.offsetTop))+"px")};if(c.vv)c.vv.addEventListener("resize",c.onVv);
  c.onKey=function(e){if(C!==c||c.ov.hidden)return;
    if(e.key==="Tab"){var box=window.innerWidth<760&&!c.q("vcCh").hidden?c.q("vcCh"):window.innerWidth<760&&c.sh?c.q("vcSh"):c.ov,f=[].filter.call(box.querySelectorAll("button,input,select,textarea,a[href]"),function(n){return !n.disabled&&n.offsetParent}),a=f[0],z=f[f.length-1],at=document.activeElement;if(!a)return;if(!box.contains(at)||at===(e.shiftKey?a:z)){e.preventDefault();(e.shiftKey?z:a).focus()}return}if(e.key==="Escape"){e.preventDefault();if(!c.q("vcRx").hidden){rx(false);c.q("vcRe").focus()}else if(!c.q("vcCh").hidden)chat(false);else if(c.sh)sheet("");else show(false)}else if((e.key==="m"||e.key==="M")&&!/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||"")){mute(!c.muted)}};
  document.addEventListener("keydown",c.onKey);
  c.onHide=function(){c.leave(true)};window.addEventListener("pagehide",c.onHide);
  setTimeout(function(){c.q("vcMu").focus()},80);
  c.waitText=o.waitText||"Waiting for others to join.";
  c.onLeave=o.onLeave||noop;
  c.leave=function(silent){leave(c,silent)};
  paint();
  status("Turning on your microphone…");
  /* microphone */
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.RTCPeerConnection){status("This browser can't make internet calls. Try Chrome, Edge or Safari.",true);return c}
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false}).then(function(st){
    if(c.ended){st.getTracks().forEach(function(t){t.stop()});return}
    c.stream=st;
    try{c.ctx=new(window.AudioContext||window.webkitAudioContext)();c.ctx.resume&&c.ctx.resume()}catch(e){}
    meter(c.me.id,st);
    if(navigator.wakeLock&&navigator.wakeLock.request)navigator.wakeLock.request("screen").then(function(w){c.wake=w}).catch(noop);
    status("Connecting…");
    c.tx=transport(c.room,c.key,{
      signal:function(m){onSignal(c,m)},
      peers:function(list){onPeers(c,list)},
      status:function(s){if(s==="ok"){status(c.waitText);c.q("vcDot").classList.remove("w")}
        else if(s==="nolib")status("Couldn't reach the call service. Check your internet and try again.",true);
        else status("The connection dropped. Trying again…",true)}
    });
    track(c);play("start");waiting(c);
    tick();
    if(o.video)camera(true);
  }).catch(function(e){
    var m=e&&e.name==="NotAllowedError"?"Allow the microphone for this site, then try again. You'll find it in the address bar or your phone's settings.":e&&e.name==="NotFoundError"?"No microphone was found on this device.":"Your microphone couldn't start. Close other apps that use it and try again.";
    status(m,true);
  });
  return c;
}
function show(full){var c=C;if(!c)return;
  if(full){c.ov.hidden=false;if(!c.q("vcCh").hidden)chat(true);requestAnimationFrame(function(){c.ov.classList.add("on")});c.pill.classList.remove("on");setTimeout(function(){c.q("vcMu").focus()},60)}
  else{c.ov.classList.remove("on");setTimeout(function(){if(C===c&&!c.ov.classList.contains("on"))c.ov.hidden=true},450);c.pill.classList.add("on");try{c.prevFocus&&c.prevFocus.focus&&c.prevFocus.focus()}catch(e){}}
}
function status(t,bad){var c=C;if(!c)return;var e=c.q("vcSt");e.textContent=t||"";e.classList.toggle("bad",!!bad)}
function mute(on){var c=C;if(!c)return;if(c.muted!==on)play(on?"mute":"unmute");c.muted=on;sound(c);
  ["vcMu","vcPm"].forEach(function(id){var b=c.q(id);b.setAttribute("aria-pressed",String(on));b.querySelector("svg").outerHTML=svg(id==="vcMu"?on?I.sMicOff:I.sMic:on?I.micOff:I.mic)});
  c.q("vcMu").querySelector("span").textContent=on?"Unmute":"Mute";c.q("vcPm").setAttribute("aria-label",on?"Unmute":"Mute");
  track(c);
  paint();
}
function deaf(on){var c=C;if(!c)return;c.deaf=on;sound(c);
  var b=c.q("vcSp");b.setAttribute("aria-pressed",String(on));b.querySelector("svg").outerHTML=svg(on?I.sSpkOff:I.sSpk);b.querySelector("span").textContent=on?"Sound off":"Sound on"}

/* ---------- messages, reactions, raised hands: sent inside the encrypted call, never saved ---------- */
function tell(c,m,only){var t=JSON.stringify(m);Object.keys(c.peers).forEach(function(k){var d=c.peers[k].dc;if((!only||only===k)&&d&&d.readyState==="open")try{d.send(t)}catch(e){}})}
function lines(c){c.ov.classList.toggle("dc",Object.keys(c.peers).some(function(k){var d=c.peers[k].dc;return d&&d.readyState==="open"}))}
function link(c,p){try{var d=p.dc=p.pc.createDataChannel("sgs",{negotiated:true,id:1});
  d.onopen=function(){lines(c);if(c.hand)tell(c,{k:"hand",on:true},p.id);if(c.hold)tell(c,{k:"hold",on:true},p.id)};d.onclose=function(){lines(c)};
  d.onmessage=function(e){var m;if(c.ended||C!==c||c.peers[p.id]!==p||typeof e.data!=="string"||e.data.length>4000)return;try{m=JSON.parse(e.data)}catch(x){return}if(!m)return;
    if(m.k==="say"&&typeof m.x==="string"&&m.x.trim())bubble(c,m.x.slice(0,500),name(c,p.id));
    else if(m.k==="rx"&&RX[m.i])fly(c,m.i,name(c,p.id));
    else if(m.k==="hold"){if(c.route){p.hold=!!m.on;held(c,Object.keys(c.peers).some(function(k){return c.peers[k].hold})&&Object.keys(c.peers).every(function(k){return c.peers[k].hold||c.peers[k].state!=="connected"}))}}
    else if(m.k==="hand"){p.hand=!!m.on;if(p.hand)play("msg");paint()}}}catch(e){}}
function say(c,t){t=String(t||"").trim().slice(0,500);if(!t)return;if(!c.ov.classList.contains("dc")){note(c,"Not sent. Nobody else is in the call.");return}tell(c,{k:"say",x:t});bubble(c,t)}
function note(c,t){var l=c.q("vcLg"),n=document.createElement("small");n.textContent=t;l.appendChild(n);l.scrollTop=l.scrollHeight}
function bubble(c,t,from){var l=c.q("vcLg"),p=l.querySelector("p"),b=document.createElement("div");if(p)p.remove();
  if(from&&c.lastBy!==from&&c.roster.length>1)note(c,from);c.lastBy=from||"";
  b.className="vc-bb "+(from?"ot":"me");b.textContent=t;l.appendChild(b);while(l.children.length>200)l.firstChild.remove();l.scrollTop=l.scrollHeight;
  if(!from)return;play("msg");if(!c.q("vcCh").hidden&&!c.ov.hidden)return;
  c.un++;var u=c.q("vcUn");u.hidden=false;u.textContent=c.un>9?"9+":c.un;
  var o=c.ov.querySelector(".vc-ps");if(o)o.remove();o=document.createElement("button");o.type="button";o.className="vc-ps vc-bb ot";o.innerHTML="<b>"+esc(from)+"</b>"+esc(t.length>120?t.slice(0,118)+"\u2026":t);o.onclick=function(){chat(true)};c.ov.appendChild(o);setTimeout(function(){o.remove()},6000);pill(c)}
function pill(c){var t=c.t0?fmt(Date.now()-c.t0):"";c.q("vcPt").textContent=c.ov.hidden&&c.un?c.un+(c.un>1?" new messages":" new message"):t?t+" \u00B7 tap to return":"Tap to return"}
function chat(on){var c=C;if(!c)return;rx(false);if(on&&c.sh)sheet("");c.q("vcCh").hidden=!on;c.ov.classList.toggle("vcch",on);c.q("vcMs").setAttribute("aria-expanded",String(on));
  if(on){c.un=0;c.q("vcUn").hidden=true;var o=c.ov.querySelector(".vc-ps");if(o)o.remove();var l=c.q("vcLg");l.scrollTop=l.scrollHeight;c.q("vcTx").focus()}else c.q(c.ov.classList.contains("dc")?"vcMs":"vcMu").focus()}
function rx(on){var c=C;if(!c)return;c.q("vcRx").hidden=!on;c.q("vcRe").setAttribute("aria-expanded",String(on))}
function fly(c,i,who){if(c.ov.querySelectorAll(".vc-fl").length>11)return;var f=document.createElement("div");f.className="vc-fl";f.style.left=8+Math.random()*44+"%";f.style.setProperty("--dx",Math.round(Math.random()*60-30)+"px");f.innerHTML=RX[i]+"<b>"+esc(who)+"</b>";c.ov.appendChild(f);setTimeout(function(){f.remove()},2800)}

/* ---------- camera ---------- */
function track(c){if(c.tx)c.tx.track({name:c.me.name,muted:c.muted,cam:c.cam,at:c.at,uid:c.me.id})}
function sendCam(c){Object.keys(c.peers).forEach(function(k){var s=c.peers[k].vs;if(s)s.replaceTrack(c.vt).catch(noop)})}
function camUI(c){var b=c.q("vcCam");b.disabled=false;b.setAttribute("aria-pressed",String(c.cam));b.querySelector("span").textContent=c.cam?"Camera on":"Camera"}
function camera(on){var c=C;if(!c||!c.tx)return;
  if(!on){if(c.vt){c.vt.onended=null;c.vt.stop()}c.vt=c.vls=null;c.cam=false;sendCam(c);camUI(c);track(c);paint();return}
  c.q("vcCam").disabled=true;
  navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}).then(function(st){
    var t=st.getVideoTracks()[0];if(c.ended){t.stop();return}
    c.vt=t;c.vls=st;c.cam=true;t.onended=function(){if(C===c)camera(false)};sendCam(c);camUI(c);track(c);paint();
  }).catch(function(e){if(c.ended)return;camUI(c);status(e&&e.name==="NotAllowedError"?"Allow the camera for this site to show your video. You can keep talking.":e&&e.name==="NotFoundError"?"No camera was found. You can keep talking.":"Your camera couldn't start. You can keep talking.",true)});
}
function showCams(c,g,list){
  list.forEach(function(p){var k=p.key,st=p.me?c.vls:c.peers[k]&&c.peers[k].vst,tile=[].filter.call(g.children,function(n){return n.dataset.k===k})[0];
    if(!tile)return;if(!p.cam||!st){delete c.vids[k];return}
    var v=c.vids[k];if(!v){v=c.vids[k]=document.createElement("video");v.muted=true;v.autoplay=true;v.setAttribute("playsinline","")}
    if(v.srcObject!==st)v.srcObject=st;tile.classList.add("cam");tile.querySelector(".vc-a").insertBefore(v,tile.querySelector(".vc-a em"));var r=v.play();if(r&&r.catch)r.catch(noop)});
}

/* ---------- people in the call ---------- */
function onPeers(c,list){
  if(c.ended)return;
  var seen={},was=c.roster.length;list.forEach(function(p){seen[p.id]=p});
  c.roster=list.filter(function(p){return p.id!==c.key}).sort(function(a,b){return a.at-b.at});
  if(c.roster.length>was){clearInterval(c.ringT);play("join")}else if(c.roster.length<was)play("left");
  if(c.roster.length>=MAX)status("This call is full ("+MAX+" people). Some people may not hear everyone.",true);
  c.roster.forEach(function(p){if(!c.peers[p.id]&&c.key<p.id)connect(c,p.id,true)});
  Object.keys(c.peers).forEach(function(id){if(!seen[id])drop(c,id)});
  paint();
}
function connect(c,id,init,sid){
  var p=c.peers[id];if(p)close(p);
  var pc=new RTCPeerConnection({iceServers:ICE});
  p=c.peers[id]={id:id,pc:pc,init:init,sid:sid||rid(8),cand:[],state:"new",audio:null,timer:0};
  if(c.stream)c.stream.getTracks().forEach(function(t){pc.addTrack(t,c.stream)});
  if(init){try{p.vs=pc.addTransceiver("video",{direction:"sendrecv"}).sender;if(c.vt)p.vs.replaceTrack(c.vt).catch(noop)}catch(e){}}
  link(c,p);
  pc.onicecandidate=function(e){if(e.candidate)c.tx.send({t:"ice",to:id,from:c.key,s:p.sid,c:e.candidate.toJSON?e.candidate.toJSON():e.candidate})};
  pc.ontrack=function(e){if(e.track.kind==="video"){p.vst=new MediaStream([e.track]);paint();return}var st=e.streams&&e.streams[0]||new MediaStream([e.track]);if(p.audio&&p.audio.srcObject===st)return;
    var a=p.audio||document.createElement("audio");a.autoplay=true;a.setAttribute("playsinline","");a.srcObject=st;a.muted=c.deaf||c.hold;p.audio=a;if(!a.parentNode){a.style.display="none";c.ov.appendChild(a)}
    var pr=a.play();if(pr&&pr.catch)pr.catch(function(){needTap(c)});meter(id,st)};
  pc.onconnectionstatechange=function(){var s=pc.connectionState;p.state=s;
    if(s==="connected"){clearTimeout(p.timer);if(!c.t0)c.t0=Date.now();status("")}
    if(s==="failed"&&p.init&&c.peers[id]===p){status("Reconnecting to "+name(c,id)+"…",true);setTimeout(function(){if(c.peers[id]===p&&!c.ended)connect(c,id,true)},1200)}
    paint()};
  if(init){
    pc.createOffer({offerToReceiveAudio:true}).then(function(o){return pc.setLocalDescription(o)}).then(function(){c.tx.send({t:"offer",to:id,from:c.key,s:p.sid,sdp:pc.localDescription.sdp})}).catch(noop);
    p.timer=setTimeout(function(){if(c.peers[id]===p&&p.state!=="connected"&&!c.ended&&c.roster.some(function(r){return r.id===id}))connect(c,id,true)},12000);
  }
  return p;
}
function flush(p){var l=p.cand;p.cand=[];l.forEach(function(x){p.pc.addIceCandidate(x).catch(noop)})}
function onSignal(c,m){
  if(m&&m.t==="busy"&&!c.ended){onBusy(c,m);return}
  if(!m||m.to!==c.key||c.ended)return;
  var p=c.peers[m.from];
  if(m.t==="offer"){
    if(!p||p.sid!==m.s)p=connect(c,m.from,false,m.s);
    p.pc.setRemoteDescription({type:"offer",sdp:m.sdp}).then(function(){flush(p);p.pc.getTransceivers().forEach(function(t){if(t.receiver.track.kind!=="video")return;t.direction="sendrecv";p.vs=t.sender;if(c.vt)t.sender.replaceTrack(c.vt).catch(noop)});return p.pc.createAnswer()}).then(function(a){return p.pc.setLocalDescription(a)}).then(function(){c.tx.send({t:"answer",to:m.from,from:c.key,s:p.sid,sdp:p.pc.localDescription.sdp})}).catch(noop);
  }else if(m.t==="answer"){
    if(p&&p.sid===m.s&&p.pc.signalingState==="have-local-offer")p.pc.setRemoteDescription({type:"answer",sdp:m.sdp}).then(function(){flush(p)}).catch(noop);
  }else if(m.t==="ice"){
    if(!p||p.sid!==m.s)return;
    if(p.pc.remoteDescription&&p.pc.remoteDescription.type)p.pc.addIceCandidate(m.c).catch(noop);else p.cand.push(m.c);
  }else if(m.t==="bye"){if(p)drop(c,m.from);if(c.roster.some(function(r){return r.id===m.from}))play("left");c.roster=c.roster.filter(function(r){return r.id!==m.from});paint()}
}
function close(p){clearTimeout(p.timer);if(p.dc)p.dc.onopen=p.dc.onclose=p.dc.onmessage=null;try{p.pc.ontrack=p.pc.onicecandidate=p.pc.onconnectionstatechange=null;p.pc.close()}catch(e){}if(p.audio){p.audio.srcObject=null;p.audio.remove()}}
function drop(c,id){var p=c.peers[id];if(!p)return;close(p);delete c.peers[id];if(p.hold&&!c.ended)held(c,false);lines(c);if(!c.ov.classList.contains("dc"))rx(false);if(c.ana[id]){try{c.ana[id].src.disconnect()}catch(e){}delete c.ana[id]}}
function name(c,id){var r=c.roster.filter(function(x){return x.id===id})[0];return r?r.name:"someone"}
function needTap(c){var w=c.q("vcSnd");if(w.firstChild)return;w.innerHTML='<div style="text-align:center"><button class="vc-snd" type="button">Tap to hear the call</button></div>';
  w.querySelector("button").onclick=function(){Object.keys(c.peers).forEach(function(k){var a=c.peers[k].audio;if(a)a.play().catch(noop)});if(c.ctx&&c.ctx.resume)c.ctx.resume();w.innerHTML=""}}

/* ---------- tiles and voice levels ---------- */
function paint(){
  var c=C;if(!c)return;var g=c.q("vcG");
  var list=[{id:c.me.id,key:c.key,name:c.me.name,me:true,muted:c.muted,cam:c.cam,hand:c.hand}].concat(c.roster.map(function(r){return{id:r.id,key:r.id,name:r.name,muted:r.muted,cam:r.cam,hand:c.peers[r.id]&&c.peers[r.id].hand,st:c.peers[r.id]?c.peers[r.id].state:"new"}}));
  g.classList.toggle("solo",list.length===1);
  var html=list.map(function(p){
    var sub=p.me?(p.muted?"You · muted":"You"):p.st==="connected"?(p.muted?"Muted":""):p.st==="failed"?"Can't connect":"Connecting…";
    return'<div class="vc-t'+(p.me?" me":"")+(p.muted?" mu":"")+(!p.me&&p.st!=="connected"?" wait":"")+'" data-k="'+esc(p.key)+'"><div class="vc-a">'+(list.length===1?'<span class="vc-ring"></span><span class="vc-ring"></span>':"")+(c.route&&!p.me?LOGO:face(p.name))+"<em>"+svg(I.micOff)+"</em>"+(p.hand?'<i class="vc-hn" role="img" aria-label="Hand raised">\u270B</i>':"")+"</div><b>"+esc(p.name)+"</b>"+(sub?"<span>"+esc(sub)+"</span>":"")+"</div>"}).join("");
  /* nobody else yet: show who is being called */
  c.ov.classList.toggle("duo",list.length<3);c.ov.classList.toggle("alone",list.length===1);
  if(list.length===1)html+='<div class="vc-t wait" data-k="stop"><div class="vc-a"><span class="vc-ring"></span><span class="vc-ring"></span>'+(c.route?LOGO:face(c.title))+"</div></div>";
  /* keep tiles that did not change, so the pop-in plays only for new people */
  var keep={};[].forEach.call(g.children,function(n){keep[n.dataset.k]=n});
  var tmp=document.createElement("div");tmp.innerHTML=html;
  [].forEach.call(tmp.children,function(n){var o=keep[n.dataset.k];if(o){o.className=n.className;o.innerHTML=n.innerHTML;o.style.animation="none"}});
  var frag=document.createDocumentFragment();[].slice.call(tmp.children).forEach(function(n){frag.appendChild(keep[n.dataset.k]||n)});
  g.innerHTML="";g.appendChild(frag);showCams(c,g,list);
  var connected=c.roster.filter(function(r){return c.peers[r.id]&&c.peers[r.id].state==="connected"}).length;
  if(c.tx&&!c.roster.length&&!c.ended){var s=c.q("vcSt");if(!s.classList.contains("bad"))s.textContent=c.waitText}
  c.q("vcKind").textContent=connected?"Internet call · encrypted · "+(connected+1)+" in call":"Internet call · encrypted";
}
function meter(id,st){
  var c=C;if(!c||!c.ctx)return;
  try{var src=c.ctx.createMediaStreamSource(st),an=c.ctx.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.6;src.connect(an);c.ana[id]={src:src,an:an,buf:new Uint8Array(an.fftSize),lv:0}}catch(e){}
  if(!c.raf)loop();
}
function loop(){
  var c=C;if(!c||c.ended)return;
  c.raf=requestAnimationFrame(loop);
  Object.keys(c.ana).forEach(function(id){var a=c.ana[id];a.an.getByteTimeDomainData(a.buf);var s=0;for(var i=0;i<a.buf.length;i+=4){var v=(a.buf[i]-128)/128;s+=v*v}
    var rms=Math.sqrt(s/(a.buf.length/4)),lv=Math.min(1,rms*5);a.lv=a.lv*.7+lv*.3;
    var key=id===c.me.id?c.key:id;if(id===c.me.id&&c.muted)a.lv=0;
    var t=c.ov.querySelector('.vc-t[data-k="'+key+'"]');if(t){t.querySelector(".vc-a").style.setProperty("--lv",a.lv.toFixed(3));t.classList.toggle("talk",a.lv>.08)}});
}
function tick(){var c=C;if(!c||c.ended)return;var t=c.t0?fmt(Date.now()-c.t0):c.roster.length?"Connecting…":"Waiting";c.q("vcTm").textContent=t;c.ov.classList.toggle("live",!!c.t0);pill(c);c.timers.push(setTimeout(tick,1000))}

function leave(c,silent){
  if(c.ended)return;c.ended=true;clearInterval(c.ringT);clearInterval(c.hoT);if(!silent)play("end");
  Object.keys(c.peers).forEach(function(id){if(c.tx)c.tx.send({t:"bye",to:id,from:c.key});drop(c,id)});
  if(c.tx)c.tx.leave();
  if(c.vt){c.vt.onended=null;c.vt.stop();c.vt=null}
  if(c.stream)c.stream.getTracks().forEach(function(t){t.stop()});
  if(c.ctx&&c.ctx.close)c.ctx.close().catch(noop);
  if(c.wake)c.wake.release().catch(noop);
  cancelAnimationFrame(c.raf);c.timers.forEach(clearTimeout);
  document.removeEventListener("keydown",c.onKey);window.removeEventListener("pagehide",c.onHide);if(c.vv)c.vv.removeEventListener("resize",c.onVv);
  c.ov.classList.remove("on");c.pill.classList.remove("on");
  setTimeout(function(){c.ov.remove();c.pill.remove()},500);
  if(C===c)C=null;
  try{c.prevFocus&&c.prevFocus.focus&&c.prevFocus.focus()}catch(e){}
  if(!silent)c.onLeave({seconds:c.t0?Math.round((Date.now()-c.t0)/1000):0});
}

/* ---------- see who is in a call without joining ---------- */
function peek(room,cb){var dead=false,tx=transport(room,"",{peers:function(l){if(!dead)cb(l)},status:noop});return function(){dead=true;tx.leave()}}

/* ---------- incoming call banner with a soft ring ---------- */
var ringer=null;
function ring(on){
  if(!on){if(ringer){clearInterval(ringer.iv);clearTimeout(ringer.off);ringer=null}return}
  if(ringer)return;
    function beep(){play("ring");try{navigator.vibrate&&navigator.vibrate([160,90,160])}catch(e){}}
  beep();ringer={iv:setInterval(beep,2600)};
  ringer.off=setTimeout(function(){ring(false)},45000);
}
var inDone=null,PHF='<svg class="ph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></svg>';
/* o: title, sub, from, kind, city, yes, no, secs (how long it rings), focus, sound, onYes, onNo. Returns a function that closes it. */
function incoming(o){
  style();if(inDone)inDone();
  var b=document.createElement("div"),secs=o.secs||45,name=String(o.from||""),page=document.title,t;b.className="vc-in"+(o.city==="Alexandria"?" alx":o.city==="Cairo"?" cai":"");b.setAttribute("role","alertdialog");b.setAttribute("aria-label",(o.kind||"Incoming call")+": "+o.title);
  b.innerHTML='<div class="kd"><span class="wv" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>'+esc(o.kind||"Incoming call")+(o.city?", "+esc(o.city):"")+'</span></div><div class="who"><div class="av" aria-hidden="true">'+(/[^\d+\s]/.test(name)?face(name):PHF)+'<svg class="tm" viewBox="0 0 90 90"><circle cx="45" cy="45" r="42"/><circle cx="45" cy="45" r="42" style="animation-duration:'+secs+'s"/></svg></div><div class="tx"><b>'+esc(o.title)+"</b><span>"+esc(o.sub||"Internet voice call")+'</span></div></div><div class="ac"><button class="no" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9c-3.9 0-7.400 1.200-9.700 3.200a1.500 1.500 0 00-.1 2.100l1.900 2a1.500 1.500 0 001.900.2l2.400-1.500c.4-.3.700-.700.700-1.200v-1.600a11.600 11.600 0 015.800 0v1.600c0 .5.3.9.7 1.200l2.400 1.500c.6.4 1.400.3 1.900-.2l1.900-2a1.500 1.500 0 00-.1-2.100C19.400 10.200 15.900 9 12 9z"/></svg>'+esc(o.no||"Not now")+'</button><button class="yes" type="button">'+PHF+esc(o.yes||"Answer")+"</button></div>";
  document.body.appendChild(b);requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add("on")})});
  document.title="\u260E "+o.title;
  if(o.sound!==false)ring(true);
  function done(){if(inDone!==done)return;inDone=null;clearTimeout(t);ring(false);document.title=page;b.classList.remove("on");b.inert=true;setTimeout(function(){b.remove()},400)}
  inDone=done;
  b.querySelector(".no").onclick=function(){done();o.onNo&&o.onNo()};
  b.querySelector(".yes").onclick=function(){done();o.onYes&&o.onYes()};
  if(o.focus!==false)setTimeout(function(){b.querySelector(".yes").focus()},100);
  t=setTimeout(done,secs*1000);
  return done;
}

/* ---------- a "Join" card inside chat bubbles ---------- */
function card(code,label,onJoin){
  var d=document.createElement("div");d.className="vc-card";
  d.innerHTML='<span class="ic" aria-hidden="true">'+svg(I.phone)+'</span><span class="tx"><b>'+esc(label||"Voice call")+'</b><span>Internet call · free</span></span><button class="jn" type="button">Join</button>';
  d.querySelector(".jn").onclick=function(e){e.stopPropagation();onJoin(code)};
  return d;
}
/* turn "…#call-abc…" text inside bubbles into a card; safe to call again after a repaint */
function decorate(root,sel,label,onJoin){
  if(!root)return;style();
  [].forEach.call(root.querySelectorAll(sel),function(bub){
    if(bub.querySelector(".vc-card"))return;
    var walker=document.createTreeWalker(bub,NodeFilter.SHOW_TEXT,null),n;
    while((n=walker.nextNode())){var m=MARK.exec(n.nodeValue);if(!m)continue;
      var code=m[1].toLowerCase(),before=n.nodeValue.slice(0,m.index).replace(/\s*(Join|join)\s*:?\s*$/,"").trim();
      var after=n.nodeValue.slice(m.index+m[0].length);
      n.nodeValue=after;
      var lab=typeof label==="function"?label(bub,before):label;
      n.parentNode.insertBefore(card(code,lab||before||"Voice call",onJoin),n);
      break}
  });
}

window.SGSCall={
  open:open,busy:busy,sound:play,peek:peek,incoming:incoming,decorate:decorate,
  code:function(){return rid(12)},
  find:function(t){var m=MARK.exec(String(t||""));return m?m[1].toLowerCase():null},
  text:function(lead,code){return lead+" Join: #call-"+code},
  active:function(){return C?C.room:null},
  show:function(){show(true)}
};
})();
