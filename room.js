/* SGS Logistics Egypt admin: the Team room as an organised, Messages-style chat.
   Topics on the left (General, Shift handover, Urgent, Trip alerts, Pinned, Photos and files), chat on the right;
   on phones the chat slides in over the list. Reactions, replies, pins, delete, search, unread counts.
   team.js still downloads and sends; this file draws. Loads after photo.js. */
(function(){
"use strict";
var room=document.querySelector("#t-room"),rm=document.querySelector("#rm");if(!room||!rm||typeof api!=="function")return;
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function noop(){}
var still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var EASE="cubic-bezier(.32,.72,0,1)",POP=window.CSS&&CSS.supports&&CSS.supports("transition-timing-function","linear(0,1)")?"linear(0,.32 10%,.78 22%,1.02 34%,1.06 42%,1.03 54%,.995 70%,1)":"cubic-bezier(.2,1.3,.4,1)";
function ani(e,k,o){if(!still&&e&&e.animate)return e.animate(k,o);return null}
function G(fn,o){var x={as:"admin",login:cr.login,pin:cr.pin};for(var k in o)x[k]=o[k];return fetch(U+"/rest/v1/rpc/sgs_call_g",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({fn:fn,a:[x]})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"Something went wrong.");return j})},function(){throw new Error("No connection.")})}
function cz(d,o){o.timeZone="Africa/Cairo";return new Date(d).toLocaleString("en-GB",o)}
function ic(p){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+"</svg>"}

var CH=[
 {k:"general",n:"General",d:"Everyday team talk",c:"#0A84FF",i:'<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z"/>',w:1,f:function(m){return m.ch==="general"}},
 {k:"shifts",n:"Shift handover",d:"What the next shift needs to know",c:"#5E5CE6",i:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',w:1,f:function(m){return m.ch==="shifts"}},
 {k:"urgent",n:"Urgent",d:"Needs the team now",c:"#D70015",i:'<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',w:1,f:function(m){return m.ch==="urgent"}},
 {k:"trips",n:"Trip alerts",d:"Board, late cab, SOS and arrived",c:"#248A3D",i:'<path d="M4 16V9l2-4h9l5 5v6zM4 11h15"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',f:function(m){return m.ch==="trips"}},
 {k:"pins",n:"Pinned",d:"Kept for later",c:"#B25000",i:'<path d="M9 3h6l-1 7 4 3v2H6v-2l4-3zM12 15v6"/>',f:function(m){return m.pin}},
 {k:"media",n:"Photos and files",d:"Everything the team shared",c:"#0071A4",i:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 16l5-5 5 5 3-3 5 4"/><circle cx="16" cy="9" r="1.5"/>',f:function(m){return!!m.media}}
];
function chOf(k){return CH.filter(function(c){return c.k===k})[0]}
var cur="general",ALL=[],seen=null,reply=null,pend=[],nodes={},firstDraw=true,fresh=0,find="";

var css=document.createElement("style");css.textContent=[
"#t-room>p{display:none}.im{--imb:rgba(22,20,63,.72);--imr:rgba(255,255,255,.08);position:relative;display:grid;grid-template-columns:300px minmax(0,1fr);height:min(calc(100dvh - 280px),780px);min-height:500px;margin-top:16px;border-radius:26px;overflow:hidden;background:var(--imb);border:1px solid var(--line)}html.day .im{--imb:#fff;--imr:#F1F1F6}",
".im-l{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--line);padding:16px 10px 10px}.im-l h3{margin:0 8px 10px;font-size:26px}.im-s{margin:0 6px 10px;width:calc(100% - 12px)!important;min-height:44px;border-radius:14px!important}",
"#t-room .im .mem{padding:4px 6px 10px;border-bottom:1px solid var(--line);margin-bottom:8px}#t-room .im .mem div{width:62px}#t-room .im .mem i{width:46px;height:46px;font-size:16px}",
".im-li{flex:1;overflow-y:auto;margin:0;padding:0;list-style:none;scrollbar-width:thin}.im-li button{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:2px 12px;align-items:center;width:100%;padding:10px;border:0;border-radius:18px;background:none;color:var(--ink);text-align:left;font:inherit;transition:background .25s,transform .25s}.im-li button:hover{background:var(--imr)}.im-li button:active{transform:scale(.98)}.im-li button[aria-current=true]{background:rgba(10,132,255,.26)}html.day .im-li button[aria-current=true]{background:#DCEBFF}",
".im-li .ci{grid-row:span 2;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff}.im svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.im-li b{font-size:16px;font-weight:650}.im-li time{font-size:13px;color:var(--soft)}.im-li small{display:block;font-size:14px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.im-li .n{justify-self:end;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#0A84FF;color:#fff;font:700 13px/22px system-ui;text-align:center}",
".im-m{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0}.im-h{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--line)}.im-h .ci{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff}.im-h b{display:block;font-size:17px}.im-h span{font-size:14px;color:var(--soft)}.im-bk{display:none;width:44px;height:44px;border:0;background:none;color:#4DA3FF;border-radius:50%;margin-left:-8px}html.day .im-bk{color:#0060C7}",
"#t-room .im .c{flex:1;display:flex;flex-direction:column;min-height:0;margin:0;padding:0 12px 10px;border:0!important;border-radius:0;background:none!important;box-shadow:none!important}",
"#t-room .im #rm{position:relative;flex:1;max-height:none;min-height:0;margin:0;padding:14px 4px 10px;gap:0;overflow-x:hidden;overscroll-behavior:contain}",
"#rm .bub{animation:none;margin:1px 8px 1px 46px;padding:9px 14px;max-width:min(74%,520px);font-size:16px}#rm .bub.me{margin-left:8px}#rm .bub:not(.lst)::before{display:none}#rm .bub.lst{margin-bottom:10px}#rm .bub.me{background:#0A76E8}#rm .bub.hr{margin-top:20px}#rm .bub small{font-size:12px;opacity:.85;margin-top:3px}#rm .bub a:not(.fl){color:inherit}",
"#rm .bub.urg.o{background:#8E1B1B;color:#fff}#rm .bub.del{background:none!important;border:1px dashed var(--line);color:var(--soft);font-style:italic}#rm .bub.del::before{display:none}#rm .bub.wait{opacity:.65}",
"#rm .fac{position:absolute;left:-40px;bottom:0;width:32px;height:32px;font-size:12px}#rm .qt{display:block;width:100%;margin:0 0 6px;padding:6px 10px;border:0;border-left:3px solid currentColor;border-radius:8px;background:rgba(255,255,255,.16);color:inherit;font:inherit;font-size:14px;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html.day #rm .bub.o>b{color:#0B5A91!important}html.day #rm .bub.o .qt{background:rgba(0,0,0,.07)}",
"#rm .rx2{position:absolute;top:-15px;padding:3px 8px;border-radius:999px;background:#3A3880;border:2px solid #1b1950;font-size:14px;line-height:1.3;white-space:nowrap}#rm .bub.me .rx2{left:-10px}#rm .bub.o .rx2{right:-10px}html.day #rm .rx2{background:#E9E9EE;border-color:#fff}#rm .pn{position:absolute;top:50%;width:20px;height:20px;margin-top:-10px;color:#FFB23F}#rm .pn svg{width:18px;height:18px}#rm .bub.me .pn{left:-26px}#rm .bub.o .pn{right:-26px}",
"#rm .mb{position:absolute;top:50%;width:36px;height:36px;margin-top:-18px;border:0;border-radius:50%;background:var(--imr);color:var(--ink);opacity:0;transition:opacity .2s;display:grid;place-items:center}#rm .bub.me .mb{left:-44px}#rm .bub.o .mb{right:-44px}#rm .bub:hover .mb,#rm .bub:focus-within .mb,#rm .mb:focus-visible{opacity:1}@media(hover:none){#rm .mb{display:none}}",
"#rm .bub.flash{box-shadow:0 0 0 3px #FFD27A}#rm .bub{-webkit-touch-callout:none;transition:box-shadow .3s}#rm .bub.trp{margin:4px 8px 8px!important;max-width:none}#rm .none{margin:auto;text-align:center;color:var(--soft);font-size:16px}#rm .none b{display:block;color:var(--ink);font-size:19px;margin-bottom:4px}",
".im-dn{position:absolute;z-index:3;left:50%;bottom:84px;transform:translateX(-50%);min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#0A76E8;color:#fff;font:650 15px/1 inherit;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)}.im-dn[hidden]{display:none}",
".im-rp{display:flex;align-items:center;gap:10px;margin-top:8px;padding:8px 8px 8px 14px;border-radius:16px;background:var(--imr);font-size:14px}.im-rp[hidden]{display:none}.im-rp span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.im-rp button{width:44px;height:44px;border:0;border-radius:50%;background:none;color:inherit;font-size:22px}.im-ro{margin:10px 8px 4px;font-size:15px;color:var(--soft);text-align:center}.im-ro[hidden]{display:none}",
"#t-room .im .cmp[hidden]{display:none}#t-room .im textarea{font-size:16px;max-height:130px}#t-room .im .cmp .ib{width:44px;height:44px}#t-room .im .msg{margin:4px 8px 0;min-height:0}",
/* the press menu */
".im-o{position:fixed;inset:0;z-index:9200;background:rgba(8,7,30,.5);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}.im-o>*{position:absolute}.im-o .bub{margin:0!important;max-width:none!important;pointer-events:none;overflow:hidden}.im-o .rb{display:flex;gap:2px;padding:6px;border-radius:999px;background:#2C2A5E}.im-o .rb button{width:46px;height:46px;border:0;border-radius:50%;background:none;font-size:25px;line-height:1;transition:transform .3s "+POP+"}.im-o .rb button:hover{transform:scale(1.25)}.im-o .rb button.on{background:#0A76E8}",
".im-o .ac{width:240px;border-radius:18px;overflow:hidden;background:#2C2A5E;color:#fff}.im-o .ac button{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:48px;padding:0 16px;border:0;border-top:1px solid rgba(255,255,255,.12);background:none;color:inherit;font:500 16px/1.2 inherit;text-align:left}.im-o .ac button:first-child{border-top:0}.im-o .ac button:hover,.im-o .ac button:focus-visible{background:rgba(255,255,255,.12)}.im-o .ac .dg{color:#FF9C94}.im-o .ac svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".im button:focus-visible,.im-o button:focus-visible,#rm .bub:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}html.day .im button:focus-visible,html.day #rm .bub:focus-visible{outline-color:#0060C7}",
"@media(max-width:820px){.im{display:block;height:calc(100dvh - 150px);min-height:460px}.im-l,.im-m{position:absolute;inset:0;background:#16143F;transition:transform .48s "+EASE+",filter .48s}html.day .im-l,html.day .im-m{background:#fff}.im-l{border:0}.im-m{transform:translateX(100%);box-shadow:-20px 0 60px -20px rgba(0,0,0,.7);visibility:hidden;transition:transform .48s "+EASE+",visibility 0s .48s}.im.in .im-m{transform:none;visibility:visible;transition:transform .48s "+EASE+"}.im.in .im-l{transform:translateX(-28%);filter:brightness(.6);visibility:hidden;transition:transform .48s "+EASE+",filter .48s,visibility 0s .48s}.im-bk{display:grid;place-items:center}#rm .bub{max-width:78%}}",
"@media(prefers-reduced-motion:reduce){.im-l,.im-m,.im.in .im-l,.im.in .im-m,.im-li button{transition:none}}"
].join("\n");document.head.appendChild(css);

/* ---------- layout ---------- */
var box=q(".c",room)||rm.parentNode,im=document.createElement("div");im.className="im";
im.innerHTML='<div class="im-l"><h3>Chats</h3><input class="im-s" type="search" placeholder="Search messages" aria-label="Search messages"><ul class="im-li"></ul></div><div class="im-m"><div class="im-h"><button class="im-bk" type="button" aria-label="Back to chats">'+ic('<path d="M15 5l-7 7 7 7"/>')+'</button><div class="ci"></div><div><b></b><span></span></div></div><button class="im-dn" type="button" hidden></button></div>';
box.parentNode.insertBefore(im,box);q(".im-m",im).appendChild(box);
var mem=q("#rMem");if(mem)q(".im-l",im).insertBefore(mem,q(".im-s",im));
var li=q(".im-li",im),dn=q(".im-dn",im),cmp=q(".cmp",box),rx=q("#rx"),rp=document.createElement("div"),ro=document.createElement("p");rp.className="im-rp";rp.hidden=true;rp.innerHTML='<span></span><button type="button" aria-label="Cancel the reply">&times;</button>';ro.className="im-ro";ro.hidden=true;
cmp.parentNode.insertBefore(rp,cmp);cmp.parentNode.insertBefore(ro,cmp);q("button",rp).onclick=function(){setReply(null);rx.focus()};
function grow(){rx.style.height="44px";rx.style.height=Math.min(130,Math.max(44,rx.scrollHeight))+"px"}rx.addEventListener("input",grow);
function small(){return matchMedia("(max-width:820px)").matches}

/* ---------- what is unread ---------- */
function sk(){return"sgs_im_"+(cr&&cr.login||"")}
function seenGet(){if(seen)return seen;try{seen=JSON.parse(localStorage.getItem(sk())||"null")}catch(e){}if(!seen){seen={};var top=ALL.reduce(function(a,m){return Math.max(a,m.row)},0);CH.forEach(function(c){seen[c.k]=top})}return seen}
function mark(){if(!cr||document.hidden||room.classList.contains("hide")||(small()&&!im.classList.contains("in")))return;var s=seenGet(),t=ALL.filter(chOf(cur).f).reduce(function(a,m){return Math.max(a,m.row)},0);if(t>(s[cur]||0)){s[cur]=t;try{localStorage.setItem(sk(),JSON.stringify(s))}catch(e){}}}
function prev(m){if(!m)return"";var t=String(m.text||"").replace(/\s*Join:?\s*#call-\S+/i,"").replace(/\s*Location: \S+/,"").replace(/\n/g,", ");if(m.kind==="deleted")t="Message deleted";else if(m.media&&!t)t=m.kind==="image"?"Photo":m.kind==="video"?"Video":m.kind==="audio"?"Voice note":m.file||"File";return(m.by==="TRIP"?"":m.mine?"You: ":String(m.name||"").split(" ")[0]+": ")+t}
function when(d){var n=Date.now()-new Date(d).getTime(),f=function(x){return cz(x,{day:"2-digit",month:"2-digit",year:"numeric"})};return f(d)===f(Date.now())?cz(d,{hour:"2-digit",minute:"2-digit"}):n<5184e5?cz(d,{weekday:"short"}):cz(d,{day:"numeric",month:"short"})}

function list(){
  if(find){var r=ALL.filter(function(m){return m.kind!=="deleted"&&(String(m.text||"")+" "+(m.name||"")+" "+(m.file||"")).toLowerCase().indexOf(find)>-1}).reverse().slice(0,40);
    li.innerHTML=r.length?r.map(function(m){var c=chOf(m.ch)||CH[0];return'<li><button type="button" data-go="'+m.row+'"><span class="ci" style="background:'+c.c+'">'+ic(c.i)+"</span><b>"+c.n+"</b><time>"+when(m.at)+"</time><small>"+esc(prev(m))+"</small></button></li>"}).join(""):'<li style="padding:16px;color:var(--soft)">No message matches.</li>';return}
  var s=seenGet();
  li.innerHTML=CH.map(function(c){var l=ALL.filter(c.f),m=l[l.length-1],n=c.k==="pins"||c.k==="media"?0:l.filter(function(x){return x.row>(s[c.k]||0)&&!x.mine}).length;
    return'<li><button type="button" data-c="'+c.k+'" aria-current="'+(c.k===cur&&(!small()||im.classList.contains("in")))+'"><span class="ci" style="background:'+c.c+'">'+ic(c.i)+"</span><b>"+c.n+"</b><time>"+(m?when(m.at):"")+"</time><small>"+esc(m?prev(m):c.d)+"</small>"+(n?'<span class="n" aria-label="'+n+' unread">'+(n>99?"99+":n)+"</span>":"")+"</button></li>"}).join("")}
li.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.go){var m=byRow(+b.dataset.go);q(".im-s",im).value=find="";pick(chOf(m.ch)?m.ch:"general");setTimeout(function(){jump(m.row)},small()?520:120)}else pick(b.dataset.c)});
q(".im-s",im).addEventListener("input",function(){find=this.value.trim().toLowerCase();list()});
q(".im-bk",im).onclick=function(){im.classList.remove("in");list();var b=q('[data-c="'+cur+'"]',li);if(b)b.focus({preventScroll:true})};
function head(){var c=chOf(cur);var h=q(".im-h",im);q(".ci",h).style.background=c.c;q(".ci",h).innerHTML=ic(c.i);q("b",h).textContent=c.n;q("span",h).textContent=c.d;
  cmp.hidden=!c.w;ro.hidden=!!c.w;ro.textContent=c.k==="trips"?"Trip alerts arrive by themselves from the portal.":c.k==="pins"?"Press and hold a message, or right-click it, to pin it.":"To share a photo or file, open one of the chats.";rx.placeholder=c.k==="urgent"?"Urgent message to everyone":c.k==="shifts"?"Note for the next shift":"Message the team"}
function pick(k){var ch=k!==cur;cur=k;if(ch){setReply(null);fresh=0}im.classList.add("in");head();draw(ch);mark();list();if(ch&&!small()&&!still)ani(rm,[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:420,easing:EASE});if(!small()&&chOf(k).w)rx.focus({preventScroll:true});if(small())im.scrollIntoView({block:"end",behavior:still?"auto":"smooth"})}

/* ---------- messages ---------- */
var MD={};
function byRow(r){return ALL.filter(function(m){return m.row===r})[0]}
function link(t){return esc(t).replace(/https?:\/\/[^\s<]+/g,function(u){return'<a href="'+u+'" target="_blank" rel="noopener">'+u+"</a>"})}
function kb(n){return n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB"}
function media(m){var s=MD[m.media];if(!s)return'<button class="ld" type="button">'+(m.kind==="image"?"Photo":m.kind==="video"?"Video":m.kind==="audio"?"Voice note":esc(m.file||"File"))+(m.size?", "+kb(m.size):"")+"</button>";
  return m.kind==="image"?'<img src="'+s+'" alt="Photo from '+esc(m.name||"")+'">':m.kind==="video"?'<video src="'+s+'" controls playsinline></video>':m.kind==="audio"?'<audio src="'+s+'" controls></audio>':'<a class="fl" href="'+s+'" download="'+esc(m.file||"file")+'"><span>'+esc(String(m.file||"").split(".").pop().slice(0,4).toUpperCase()||"FILE")+"</span>"+esc(m.file||"File")+"</a>"}
function fetchMedia(m){if(MD[m.media])return Promise.resolve();return api("roomMedia",{id:m.media}).then(function(r){if(r&&r.data){MD[m.media]=r.data;draw()}}).catch(noop)}
var eye=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){eye.unobserve(e.target);var m=byRow(+e.target.dataset.r);if(m)fetchMedia(m)}})},{root:rm,rootMargin:"200px"}):null;
var KD=[[/^Boarded/,"board","Boarded"],[/^Late cab/,"late","Late cab"],[/^SOS/,"sos","SOS, needs help now"],[/^Arrived/,"arrived","Arrived safe"],[/^Shared/,"cab","Shared their trip"]];
function trip(b,m){var l=String(m.text).split("\n"),w=/^(.*) \(([^)]+)\)$/.exec(l[0].trim())||[0,l[0],""],k=KD.filter(function(x){return x[0].test(l[1]||"")})[0]||KD[0],map=/https:\/\/maps\.google\.com\/\?q=[-\d.,]+/.exec(m.text);
  b.classList.add("trp");if(k[1]==="sos")b.classList.add("sos");b.innerHTML='<div class="ic">'+(window.SGSign?SGSign.svg(k[1]):"")+"</div><h4>"+k[2]+'</h4><div class="nm">'+esc(w[1])+(w[2]?", ID "+esc(w[2]):"")+", "+cz(m.at,{hour:"2-digit",minute:"2-digit"})+'</div><div class="go">'+(map?'<a target="_blank" rel="noopener" href="'+esc(map[0])+'">Map</a>':"")+(w[2]&&window.SGSOpenChat?'<button type="button" class="oc">Open chat</button>':"")+"</div>";
  var g=q(".oc",b);if(g)g.onclick=function(){SGSOpenChat(w[2],w[1])}}
function bubble(m,first,last){var b=document.createElement("div"),mx=(m.kind==="image"||m.kind==="video")&&MD[m.media];
  b.className="bub "+(m.mine?"me":"o")+(last?" lst":"")+(mx?" mx":"")+(m.ch==="urgent"?" urg":"")+(m.kind==="deleted"?" del":"")+(m.wait?" wait":"");b.dataset.r=m.row;b.dataset.by=m.by||"";
  if(m.by==="TRIP")trip(b,m);
  else{var rq=m.reply&&byRow(m.reply);
    b.innerHTML=(first&&!m.mine?"<b>"+esc(m.name||m.by)+"</b>":"")+(rq?'<button type="button" class="qt" aria-label="Go to the message this answers">'+esc(prev(rq))+"</button>":"")+(m.kind==="deleted"?"Message deleted":m.media?media(m)+(m.text?'<div style="margin-top:6px">'+link(m.text)+"</div>":""):link(m.text))+(last||m.wait?"<small>"+(m.wait?"Sending…":cz(m.at,{hour:"2-digit",minute:"2-digit"}))+"</small>":"");
    if(!m.mine&&last){var f=document.createElement("span");f.className="phv fac";f.setAttribute("aria-hidden","true");f.dataset.face="adm:"+m.by;f.dataset.name=m.name||"";b.appendChild(f);if(window.SGSFace)SGSFace(f)}
    var qt=q(".qt",b);if(qt)qt.onclick=function(){jump(m.reply)};var ld=q(".ld",b);if(ld)ld.onclick=function(){ld.textContent="Opening…";fetchMedia(m)};if(eye&&m.kind==="image"&&!MD[m.media]&&(m.size||0)<9e5)setTimeout(function(){eye.observe(b)},0)}
  if(m.re&&m.re.length){var r=document.createElement("span"),u={};m.re.forEach(function(x){u[x.e]=(u[x.e]||0)+1});r.className="rx2";r.textContent=Object.keys(u).map(function(e){return e+(u[e]>1?" "+u[e]:"")}).join(" ");b.classList.add("hr");b.appendChild(r)}
  if(m.pin){var p=document.createElement("span");p.className="pn";p.title="Pinned";p.innerHTML=ic(chOf("pins").i);b.appendChild(p)}
  if(m.kind!=="deleted"&&!m.wait){b.tabIndex=0;var o=document.createElement("button");o.type="button";o.className="mb";o.setAttribute("aria-label","Message options");o.innerHTML=ic('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>');o.onclick=function(e){e.stopPropagation();menu(b,m)};b.appendChild(o)}
  return b}
function draw(reset){
  var L=ALL.filter(chOf(cur).f).concat(pend.filter(function(p){return p.ch===cur})),near=rm.scrollHeight-rm.scrollTop-rm.clientHeight<120,was=nodes,nx={},want=[],day="",add=[];
  if(reset){was={};rm.innerHTML="";near=true}
  if(!L.length){var e=document.createElement("div");e.className="none";e.innerHTML="<b>"+chOf(cur).n+"</b>"+(chOf(cur).w?"No messages yet. Write the first one.":"Nothing here yet.");rm.innerHTML="";rm.appendChild(e);nodes={};return}
  L.forEach(function(m,i){var d=cz(m.at,{weekday:"long",day:"numeric",month:"long"}),a=L[i-1],z=L[i+1],same=function(x){return x&&x.by===m.by&&Math.abs(new Date(x.at)-new Date(m.at))<3e5&&x.kind!=="deleted"&&m.kind!=="deleted"};
    if(d!==day){day=d;var dk="d"+d;nx[dk]=was[dk]||{h:"",e:Object.assign(document.createElement("div"),{className:"day",textContent:d})};want.push(nx[dk].e);a=null}
    var f=!same(a),l=!same(z)||m.by==="TRIP",h=[f,l,m.text,m.kind,m.pin,JSON.stringify(m.re),m.media&&!!MD[m.media],m.reply&&!!byRow(m.reply),m.wait].join("|"),k="m"+m.row,o=was[k];
    if(o&&o.h===h)nx[k]=o;else{nx[k]={h:h,e:bubble(m,f,l)};if(!o)add.push([nx[k].e,m]);else if(document.activeElement===o.e)setTimeout(function(){nx[k].e.focus({preventScroll:true})},0)}
    want.push(nx[k].e)});
  var at=rm.firstChild;want.forEach(function(e){if(at===e)at=at.nextSibling;else rm.insertBefore(e,at)});while(at){var n=at.nextSibling;rm.removeChild(at);at=n}
  nodes=nx;
  if(reset||firstDraw){rm.scrollTop=rm.scrollHeight;firstDraw=false;requestAnimationFrame(function(){requestAnimationFrame(function(){rm.scrollTop=rm.scrollHeight})})}
  else{var mineNew=add.some(function(x){return x[1].mine});add.forEach(function(x){var b=x[0],m=x[1];if(m.was)return;if(m.mine)ani(b,[{transform:"translateY(56px) scale(.9)",opacity:.2},{transform:"none",opacity:1}],{duration:520,easing:POP});else{b.style.transformOrigin="0 100%";ani(b,[{transform:"scale(.4)",opacity:0},{transform:"none",opacity:1}],{duration:520,easing:POP})}});
    if(add.length){if(near||mineNew){rm.scrollTo({top:rm.scrollHeight,behavior:still?"auto":"smooth"});fresh=0}else fresh+=add.length}}
  below()}
function below(){var b=rm.scrollHeight-rm.scrollTop-rm.clientHeight>240;dn.hidden=!b;dn.textContent=fresh?fresh+" new message"+(fresh>1?"s":""):"Go to newest";if(!b)fresh=0}
rm.addEventListener("scroll",below,{passive:true});dn.onclick=function(){rm.scrollTo({top:rm.scrollHeight,behavior:still?"auto":"smooth"})};
function jump(r){var n=nodes["m"+r];if(!n){var m=byRow(r);if(!m)return;cur=chOf(m.ch)?m.ch:"general";head();draw(true);list();n=nodes["m"+r];if(!n)return}n.e.scrollIntoView({block:"center",behavior:still?"auto":"smooth"});n.e.classList.add("flash");setTimeout(function(){n.e.classList.remove("flash")},1600)}
function setReply(m){reply=m;rp.hidden=!m;if(m){q("span",rp).textContent="Replying to "+prev(m);ani(rp,[{transform:"translateY(16px)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:EASE});rx.focus()}}

/* ---------- press and hold, right-click, or the dots ---------- */
var EM=["❤️","👍","👎","😂","‼️","❓"],NM=["Love","Like","Dislike","Laugh","Emphasise","Question"];
function act(p,ok){p.then(function(){if(ok)ok();if(window.SGSRoomLoad)SGSRoomLoad()}).catch(function(x){say(q("#rE"),x.message)})}
function menu(b,m){
  var r=b.getBoundingClientRect(),o=document.createElement("div"),cl=b.cloneNode(true),vw=innerWidth,vh=innerHeight,own=(m.re||[]).filter(function(x){return x.mine})[0],cp=String(m.text||"").replace(/\s*Join:?\s*#call-\S+/i,"");
  var A=[];if(m.ch!=="trips")A.push(["Reply",'<path d="M9 7l-5 5 5 5M4 12h10a6 6 0 016 6"/>',function(){if(chOf(cur).w!==1||cur!==m.ch)pick(m.ch);setReply(m)}]);
  if(cp)A.push(["Copy",'<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',function(){navigator.clipboard&&navigator.clipboard.writeText(cp).catch(noop)}]);
  A.push([m.pin?"Unpin":"Pin",chOf("pins").i,function(){act(G("roomPin",{row:m.row,on:!m.pin}))}]);
  if(window.SGSNewTask)A.push(["Make it a task",'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',function(){SGSNewTask({title:cp.replace(/\s+/g," ").slice(0,110)})}]);
  if((m.mine||window.me&&me.level==="owner")&&m.by!=="TRIP")A.push(["Delete",'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',function(){if(confirm("Delete this message for everyone?"))act(G("roomDel",{row:m.row}))},"dg"]);
  o.className="im-o";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Message options");
  var mh=A.length*49,h=Math.min(r.height,vh-mh-110),top=Math.max(72,Math.min(r.top,vh-mh-h-24)),left=r.left,mine=m.mine;
  qa(".mb,.rx2",cl).forEach(function(x){x.remove()});cl.id="";cl.style.cssText="position:fixed;left:"+left+"px;top:"+top+"px;width:"+r.width+"px;max-height:"+h+"px";
  var wrap=document.createElement("div");wrap.id="rm";wrap.style.cssText="position:static";
  var rb=document.createElement("div"),ac=document.createElement("div");rb.className="rb";rb.innerHTML=EM.map(function(e,i){return'<button type="button" aria-label="'+NM[i]+'"'+(own&&own.e===e?' class="on"':"")+' data-e="'+e+'">'+e+"</button>"}).join("");
  var bx=Math.max(10,Math.min(mine?r.right-292:r.left,vw-302)),ax=Math.max(10,Math.min(mine?r.right-240:r.left,vw-250));rb.style.cssText="left:"+bx+"px;top:"+(top-66)+"px";ac.className="ac";ac.style.cssText="left:"+ax+"px;top:"+(top+h+10)+"px";
  ac.innerHTML=A.map(function(a,i){return'<button type="button" data-i="'+i+'" class="'+(a[3]||"")+'">'+a[0]+ic(a[1])+"</button>"}).join("");
  wrap.appendChild(cl);o.appendChild(wrap);o.appendChild(rb);o.appendChild(ac);document.body.appendChild(o);if(navigator.vibrate&&matchMedia("(hover:none)").matches)navigator.vibrate(8);
  ani(o,[{opacity:0},{opacity:1}],{duration:220});ani(cl,[{transform:"translateY("+(r.top-top)+"px)"},{transform:"scale(1.03)",offset:.5},{transform:"none"}],{duration:420,easing:EASE});
  rb.style.transformOrigin=ac.style.transformOrigin=mine?"100% 100%":"0 100%";ac.style.transformOrigin=mine?"100% 0":"0 0";ani(rb,[{transform:"scale(.3)",opacity:0},{transform:"none",opacity:1}],{duration:460,easing:POP});ani(ac,[{transform:"scale(.4)",opacity:0},{transform:"none",opacity:1}],{duration:420,delay:40,easing:POP,fill:"backwards"});
  var gone=false;function end(){if(gone)return;gone=true;var a=ani(o,[{opacity:1},{opacity:0}],{duration:180,fill:"forwards"});if(a)a.onfinish=function(){o.remove()};else o.remove();if(b.isConnected)b.focus({preventScroll:true})}
  o.onclick=function(e){var t=e.target.closest("button");if(!t){end();return}end();if(t.dataset.e){var x=own&&own.e===t.dataset.e?"":t.dataset.e;m.re=(m.re||[]).filter(function(z){return!z.mine}).concat(x?[{e:x,mine:true}]:[]);draw();var n=nodes["m"+m.row],c=n&&q(".rx2",n.e);if(c)ani(c,[{transform:"scale(0)"},{transform:"none"}],{duration:480,easing:POP});act(G("roomReact",{row:m.row,e:x}))}else A[+t.dataset.i][2]()};
  o.onkeydown=function(e){var f=qa("button",o),i=f.indexOf(document.activeElement);if(e.key==="Escape"){e.stopPropagation();end()}else if(e.key==="Tab"||/^Arrow/.test(e.key)){e.preventDefault();f[(i+((e.shiftKey&&e.key==="Tab")||e.key==="ArrowUp"||e.key==="ArrowLeft"?-1:1)+f.length)%f.length].focus()}};
  q("button",ac).focus({preventScroll:true})}
var hold=0,hx=0,hy=0;
rm.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"||e.target.closest("a,button,audio,video"))return;var b=e.target.closest(".bub[tabindex]");if(!b)return;hx=e.clientX;hy=e.clientY;clearTimeout(hold);ani(b,[{transform:"none"},{transform:"scale(.97)"}],{duration:360});hold=setTimeout(function(){var m=byRow(+b.dataset.r);if(m)menu(b,m)},380)});
["pointerup","pointercancel","scroll"].forEach(function(n){rm.addEventListener(n,function(){clearTimeout(hold)},{passive:true})});rm.addEventListener("pointermove",function(e){if(Math.abs(e.clientX-hx)+Math.abs(e.clientY-hy)>12)clearTimeout(hold)},{passive:true});
rm.addEventListener("contextmenu",function(e){var b=e.target.closest(".bub[tabindex]");if(!b||e.target.closest("a,img,video"))return;e.preventDefault();if(q(".im-o"))return;var m=byRow(+b.dataset.r);if(m)menu(b,m)});
rm.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.matches(".bub[tabindex]")){e.preventDefault();var m=byRow(+e.target.dataset.r);if(m)menu(e.target,m)}});

/* ---------- called by team.js ---------- */
var tmp=0;
window.SGSRoom={
  paint:function(items){items=items.slice().sort(function(a,b){return a.row-b.row});
    pend=pend.filter(function(p){var hit=items.filter(function(m){return m.mine&&m.text===p.text&&m.row>p.after})[0];if(hit)hit.was=true;return!hit&&Date.now()-p.t<15000});
    ALL=items;head();draw();mark();list()},
  /* add the topic and the answered message, and show the bubble at once */
  tag:function(o){o.ch=chOf(cur).w?cur:"general";if(reply)o.reply=reply.row;
    if(o.text&&!o.data)pend.push({row:"p"+(++tmp),ch:o.ch,text:o.text,kind:"text",mine:true,by:cr.login,at:new Date().toISOString(),reply:o.reply,wait:true,after:ALL.reduce(function(a,m){return Math.max(a,m.row)},0),t:Date.now()});
    setReply(null);if(o.text){rx.value="";grow();draw()}},
  fail:function(t){var p=pend.pop();draw();if(p&&!rx.value){rx.value=p.text;grow()}}
};
q("#so").addEventListener("click",function(){ALL=[];pend=[];nodes={};seen=null;firstDraw=true;cur="general";im.classList.remove("in");rm.innerHTML="";li.innerHTML=""});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&cr){mark();list()}});
head();
})();
