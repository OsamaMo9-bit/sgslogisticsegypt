/* SGS Logistics Egypt portal: call the Logistics team over the internet from Help,
   and answer when the team calls you. Needs voicecall.js and portal.html's own script. */
(function(){
"use strict";
if(!window.SGSCall||typeof api!=="function")return;
var V=window.SGSCall;
function q(s,r){return(r||document).querySelector(s)}
function noop(){}
var PH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg>';
var help=q("#v-help");if(!help)return;

var css=document.createElement("style");css.textContent=[
".pc-card{display:flex;align-items:center;gap:14px;margin:16px 0 6px;padding:16px;border-radius:24px;background:linear-gradient(135deg,rgba(31,209,75,.14),rgba(142,209,252,.08));border:1px solid rgba(31,209,75,.3)}",
".pc-card .ic{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,#1FD14B,#0E9F38);box-shadow:0 10px 24px -12px rgba(31,209,75,.9)}",
".pc-card .ic svg,.pc-go svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".pc-card .tx{flex:1;min-width:0}.pc-card .tx b{display:block;font-size:17px;letter-spacing:-.01em}.pc-card .tx span{display:block;font-size:14px;color:var(--soft,#C9C6E6);margin-top:2px}",
".pc-go{flex:none;display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:11px 18px;font:700 15px/1 -apple-system,BlinkMacSystemFont,Inter,sans-serif;background:#1FD14B;color:#05290F;cursor:pointer;min-height:44px;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}",
".pc-go:active{transform:scale(.95)}.pc-go:disabled{opacity:.55}",
"@media (max-width:480px){.pc-card{flex-wrap:wrap}.pc-go{width:100%;justify-content:center}}",
"@media (prefers-reduced-motion:reduce){.pc-go{transition:none}}"
].join("\n");document.head.appendChild(css);

var lead=q(".lead",help),card=document.createElement("div");card.className="pc-card";
card.innerHTML='<span class="ic" aria-hidden="true">'+PH+'</span><div class="tx"><b>Talk to the team by internet call</b><span>Free over Wi-Fi or mobile data. No phone credit needed.</span></div><button class="pc-go" id="pcGo" type="button">'+PH+"Call</button>";
lead.parentNode.insertBefore(card,lead.nextSibling);

function who(){return{id:(window.me&&me.id)||(window.cr&&cr.login)||"employee",name:(window.me&&me.name)||"Employee"}}
function answer(code){V.open({room:code,title:"Logistics Sutherland",me:who(),waitText:"Connecting you to Logistics Sutherland…"})}
q("#pcGo").onclick=function(){
  if(!window.cr)return;if(V.active()){V.show();return}
  var b=this,code=V.code();b.disabled=true;
  api("supportSend",[{login:cr.login,pin:cr.pin,text:V.text("I'd like to talk on a voice call.",code),img:"",after:window.last||0}]).then(function(){
    b.disabled=false;
    V.open({room:code,title:"Logistics Sutherland",me:who(),waitText:"Calling Logistics Sutherland… They see your call in their chat. If nobody joins in a few minutes, message us here or call 01000094944."});
    if(typeof loadChat==="function")setTimeout(loadChat,400);
  }).catch(function(x){b.disabled=false;var m=q("#cM");if(m){m.textContent=x.message;m.className="msg"}});
};

/* call messages in the Help chat become Join cards */
var seen={},primed=false;
function deco(){V.decorate(q("#cH"),".bub",function(bub,before){return bub.classList.contains("me")?"Your call request":"The Logistics team called you"},answer)}
var mo=new MutationObserver(function(){mo.disconnect();deco();mo.observe(q("#cH"),{childList:true,subtree:true})});
mo.observe(q("#cH"),{childList:true,subtree:true});

/* ring when the team calls, on any tab */
var hi=0,hu="",turn=0; /* only new messages are asked for, not the whole chat again */
function check(){
  if(!window.cr||!window.me)return;
  if(hu!==cr.login){hu=cr.login;hi=0}
  api("supportList",[{login:cr.login,pin:cr.pin,after:hi}]).then(function(r){(r.items||[]).forEach(function(m){hi=Math.max(hi,m.row)});
    var items=r.items||[];
    items.forEach(function(m){var c=V.find(m.text);if(!c||seen[c])return;seen[c]=1;
      if((!primed&&Date.now()-new Date(m.at).getTime()>2*60e3)||m.by===me.id||V.active()===c)return;
      if(Date.now()-new Date(m.at).getTime()>10*60e3)return;
      if(V.active())V.busy(c,me.name);
      V.incoming({onNo:function(){V.busy(c,me.name)},title:"Logistics Sutherland",kind:"Incoming call",sub:(m.name?m.name+", ":"")+"internet call",from:m.name||"Logistics",onYes:function(){answer(c)}});
    });
    primed=true;
  }).catch(noop);
}
setInterval(function(){if(!document.hidden||++turn%3===0)check()},10000);setTimeout(check,2500);
})();
