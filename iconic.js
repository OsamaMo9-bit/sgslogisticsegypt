/* SGS Logistics Gate admin: our own colour icons. One shape and one colour for each place, drawn for this site.
   Works on the admin bar (#tb) and the Hotline Cloud views (#hcT). Loads after the scripts that make the tabs. */
(function(){
"use strict";
var tb=document.querySelector("#tb");if(!tb)return;
/* solid white shapes; class "s" is the softer second tone */
var G={
rep:["#37D67A","#0B8F4D",'<rect x="3.500" y="12" width="4.600" height="8.500" rx="1.600"/><rect class="s" x="9.700" y="7.500" width="4.600" height="13" rx="1.600"/><rect x="15.900" y="3.500" width="4.600" height="17" rx="1.600"/>'],
hot:["#FF5FA2","#C4125F",'<path d="M6.800 10.600a14.600 14.600 0 006.600 6.600l2.100-2.100a1.200 1.200 0 011.200-.3c1 .3 2.100.5 3.200.5a1.100 1.100 0 011.100 1.100V20a1.100 1.100 0 01-1.100 1.100A16.900 16.900 0 013 4.100 1.100 1.100 0 014.100 3h3.600a1.100 1.100 0 011.100 1.100c0 1.100.2 2.200.5 3.200a1.200 1.200 0 01-.3 1.200z"/><path class="s" d="M13.500 2.500a8 8 0 018 8h-2.300a5.700 5.700 0 00-5.700-5.700zM13.500 6.600a3.900 3.900 0 013.900 3.900h-3.900z"/>'],
chat:["#4CC2FF","#0A63D6",'<path class="s" d="M9.500 8.500h9A3.500 3.500 0 0122 12v4a3.500 3.500 0 01-2 3.200V22l-3-2.500h-5A3.500 3.500 0 018.500 16z"/><path d="M5.500 2.500h8A3.500 3.500 0 0117 6v4.500a3.500 3.500 0 01-3.500 3.500H8.500L5 17v-3.100A3.500 3.500 0 012 10.500V6a3.500 3.500 0 013.500-3.500z"/>'],
room:["#FFB648","#D96400",'<circle class="s" cx="5.800" cy="9" r="2.800"/><circle class="s" cx="18.200" cy="9" r="2.800"/><path class="s" d="M1 18.500c0-3 2-5 4.800-5s4.800 2 4.800 5zM13.400 18.500c0-3 2-5 4.800-5s4.800 2 4.800 5z"/><circle cx="12" cy="7.300" r="3.800"/><path d="M5.500 20.500c0-4.200 2.800-7 6.500-7s6.500 2.800 6.500 7z"/>'],
task:["#9B8CFF","#5334D1",'<rect class="s" x="4" y="3.500" width="16" height="18" rx="3.500"/><rect x="8" y="1.800" width="8" height="4.400" rx="1.800"/><path class="k" d="M8 13.300l2.800 2.800L16.300 10"/>'],
tix:["#FFD24A","#C98300",'<path d="M4.500 6H13v12H4.500A2.500 2.500 0 012 15.500v-1.300a2.300 2.300 0 000-4.400V8.500A2.500 2.500 0 014.500 6z"/><path class="s" d="M14.800 6h4.700A2.500 2.500 0 0122 8.500v1.300a2.300 2.300 0 000 4.400v1.300a2.500 2.500 0 01-2.500 2.500h-4.700z"/>'],
meet:["#3FE0C5","#007F86",'<rect x="2" y="6" width="13.500" height="12.500" rx="3.500"/><path class="s" d="M17 10.800l3.700-2.400a.9.900 0 011.300.8v6.100a.9.900 0 01-1.300.8L17 13.700z"/>'],
ref:["#63DB5B","#1D8A2E",'<rect class="s" x="2" y="9" width="20" height="11.500" rx="2.800"/><circle cx="12" cy="14.700" r="3.300"/><path d="M5.500 6.500L9.700 2.500v2.700h4.800c2.300 0 3.500 1 3.500 2.600h-2.600c-.2-.3-.5-.4-1-.4H9.700v2.700z"/>'],
not:["#FF7B6B","#D0261C",'<path d="M3.500 9h4L18 3.800A1.200 1.200 0 0119.700 5v13a1.200 1.200 0 01-1.700 1.200L7.500 14h-4A1.500 1.500 0 012 12.500v-2A1.500 1.500 0 013.500 9z"/><path class="s" d="M6 15.300h3.500l1.300 5.200a1 1 0 01-1 1.200H8a1 1 0 01-1-.8zM21 9a2.700 2.700 0 010 5z"/>'],
auto:["#C77DFF","#7A1FC2",'<path d="M13.700 1.800L4.300 13.300a.9.900 0 00.7 1.500h5.300l-1.200 7a.6.600 0 001.100.4l9.500-11.600a.9.900 0 00-.7-1.500h-5.300l1.100-6.900a.6.600 0 00-1.100-.4z"/>'],
set:["#A9B4CC","#4B5875",'<path fill-rule="evenodd" d="M10.300 2h3.400l.6 2.700 1.800.8 2.400-1.500 2.400 2.400-1.500 2.400.8 1.800 2.800.6v3.400l-2.800.6-.8 1.800 1.500 2.400-2.400 2.400-2.400-1.500-1.800.8-.6 2.700h-3.400l-.6-2.700-1.800-.8-2.400 1.500-2.400-2.400L4.600 17l-.8-1.800L1 14.600v-3.400l2.800-.6.8-1.800-1.500-2.400L5.500 4l2.400 1.500 1.800-.8zM12 8.800a3.600 3.600 0 100 7.200 3.600 3.600 0 000-7.200z"/>'],
/* administrator: a person with a tie, and a small gear */
adm:["#7C8CFF","#2A2FA8",'<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.800" cy="6.800" r="4"/><path d="M2.300 20.500v-1.200c0-3.400 3-5.600 7.500-5.600 1.300 0 2.500.2 3.500.5M8.600 13.800l1.200 1.700 1.200-1.700M9.800 15.500l-1 3.300 1 1.700 1-1.700zM2.300 20.500h10"/><circle cx="17.700" cy="17.200" r="2.300"/><path d="M17.700 13.300v1.300M17.700 19.800v1.300M21.600 17.200h-1.300M15.100 17.200h-1.300M20.500 14.400l-.9.900M15.800 19.100l-.9.900M20.500 20l-.9-.9M15.800 15.300l-.9-.9"/></g>'],
/* Hotline Cloud views */
live:["#37D67A","#0B8F4D",null],log:["#4CC2FF","#0A63D6",null],crm:["#3FE0C5","#007F86",null],team:["#FFB648","#D96400",null],menu:["#FF5FA2","#C4125F",null],link:["#C77DFF","#7A1FC2",null]};
var css=document.createElement("style");css.textContent=[
/* the tile: colour, a soft light from the top, and a thin bright edge */
".icq{position:relative;flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:linear-gradient(165deg,var(--a),var(--b));box-shadow:0 8px 16px -8px var(--b),inset 0 1px 0 rgba(255,255,255,.5),inset 0 -2px 4px rgba(0,0,0,.16);overflow:hidden;transition:transform .45s cubic-bezier(.34,1.7,.5,1)}.icq::before{content:'';position:absolute;left:-15%;right:-15%;top:-52%;height:100%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.34),rgba(255,255,255,.06))}",
"#tb .icq svg,#hcT .icq svg{position:relative;width:27px;height:27px;fill:#fff;stroke:none;color:#fff;filter:drop-shadow(0 1.500px 1px rgba(0,0,0,.25))}.icq .s{opacity:.62}.icq .k{fill:none;stroke:#fff;stroke-width:2.600;stroke-linecap:round;stroke-linejoin:round}",
"#tb{gap:2px!important;padding:10px 8px 8px!important;border-radius:26px!important}#tb button{position:relative;flex-direction:column;gap:7px!important;min-width:72px;padding:6px 6px 8px!important;font-size:14px;line-height:1.15;border-radius:20px!important}#tb button:hover{background:none!important}#tb button.on{color:var(--ink)!important}#tb .tbp{border-radius:20px!important;background:rgba(255,255,255,.14)!important}html.day #tb .tbp{background:#E4E6F0!important}",
"#tb .cnt{position:absolute;z-index:2;top:0;left:calc(50% + 11px);margin:0!important;min-width:22px;height:22px;background:#E0245E!important;color:#fff!important;font-size:13px;box-shadow:0 0 0 2.500px #14123A}html.day #tb .cnt{box-shadow:0 0 0 2.500px #fff}#tb .cnt.hide{display:none}",
"#tb button:hover .icq,#hcT button:hover .icq{transform:translateY(-3px)}#tb button:active .icq,#hcT button:active .icq{transform:scale(.84);transition-duration:.12s}#tb button:focus-visible{outline:3px solid #8ED1FC;outline-offset:-2px}html.day #tb button:focus-visible{outline-color:#0060C7}",
"@media(max-width:560px){#tb button{min-width:62px;padding-left:3px!important;padding-right:3px!important}}",
"@media(min-width:900px){#tb{flex-wrap:nowrap!important;justify-content:space-between}#tb button{flex:1 1 auto}}",
"#hcT .icq{width:38px;height:38px;border-radius:12px}#hcT .icq .hc-i{width:22px;height:22px}#hcT button{min-height:56px;padding:0 16px 0 9px}@media(max-width:560px){#hcT button{min-height:74px;padding:0}#hcT .icq{width:42px;height:42px}}",
".icq.ad1{width:36px;height:36px;border-radius:11px;margin-right:-5px}.icq.ad1 svg{width:24px;height:24px}.icq.ad1 svg{position:relative}",
"@media(prefers-reduced-motion:no-preference){#tb button.on.tap .icq,#hcT button.tap .icq{animation:icq .6s cubic-bezier(.3,1.5,.5,1)}@keyframes icq{0%{transform:scale(.84)}45%{transform:scale(1.14) rotate(-5deg)}70%{transform:scale(.97) rotate(3deg)}100%{transform:none}}}@media(prefers-reduced-motion:reduce){.icq{transition:none}}"
].join("\n");document.head.appendChild(css);
function tile(k,inner){var g=G[k],i=document.createElement("i");i.className="icq";i.setAttribute("aria-hidden","true");i.style.setProperty("--a",g[0]);i.style.setProperty("--b",g[1]);if(inner)i.appendChild(inner);else i.innerHTML='<svg viewBox="0 0 24 24">'+g[2]+"</svg>";return i}
function bar(){[].forEach.call(tb.querySelectorAll("button[data-t]"),function(b){if(!G[b.dataset.t]||b.querySelector(".icq"))return;var s=b.querySelector("svg");if(s)s.remove();b.insertBefore(tile(b.dataset.t),b.firstChild)})}
function views(){var h=document.querySelector("#hcT");if(h)[].forEach.call(h.querySelectorAll("button[data-v]"),function(b){if(G[b.dataset.v]&&!b.querySelector(".icq")){var s=b.querySelector("svg");b.insertBefore(tile(b.dataset.v,s),b.firstChild)}})}
bar();views();
var at=document.querySelector(".top b"),t;
if(at){t=tile("adm");t.classList.add("ad1");at.parentNode.insertBefore(t,at)}
new MutationObserver(bar).observe(tb,{childList:true});
var h=document.querySelector("#hcT");if(h)new MutationObserver(views).observe(h,{childList:true});
function pop(b){if(!b)return;b.classList.add("tap");setTimeout(function(){b.classList.remove("tap")},650)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#tb button,#hcT button");if(!b)return;var v=b.dataset.v;if(v)setTimeout(function(){pop(document.querySelector('#hcT [data-v="'+v+'"]'))},0);else pop(b)},true);
/* the moving highlight measures the tabs: tell it that they changed size */
requestAnimationFrame(function(){dispatchEvent(new Event("resize"))});
})();
