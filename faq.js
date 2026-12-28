/* SGS Logistics Egypt portal: FAQ tab holding the Policy FAQ and the SPOC FAQ (moved out of Help) */
(function(){
"use strict";
if(typeof show!=="function")return;
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
var pf=q("#sv-faq"),sf=q("#sv-spf"),help=q("#v-help");if(!pf||!sf||!help)return;

/* the new view */
var v=document.createElement("section");v.className="view";v.id="v-faq";
v.innerHTML='<p class="eye">Transport Level Up</p><h2>FAQ</h2><p class="lead">Answers to the questions we hear most. Pick a set, then search or tap a topic.</p>'+
'<div class="chips" id="fC" role="tablist" aria-label="FAQ sets"><button type="button" role="tab" data-f="sv-faq" class="on" aria-selected="true">Policy FAQ</button><button type="button" role="tab" data-f="sv-spf" aria-selected="false">SPOC FAQ</button></div>';
help.parentNode.insertBefore(v,help.nextSibling);
var st=document.createElement("style");st.textContent="#fC{margin:10px 0 14px}#v-faq .hp{display:none}#v-faq .hp.on{display:block}";document.head.appendChild(st);
[pf,sf].forEach(function(e){e.className="hp";v.appendChild(e)});
v.insertAdjacentHTML("beforeend",'<p style="margin-top:22px;font-size:14px"><a href="credits.html">About the pictures on this site</a></p>');
function pick(id){
  qa("#fC button").forEach(function(b){var on=b.dataset.f===id;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
  [pf,sf].forEach(function(e){e.classList.toggle("on",e.id===id)});
}
qa("#fC button").forEach(function(b){b.onclick=function(){pick(b.dataset.f)}});
pick("sv-faq");

/* Help keeps only the chat */
qa('#hC [data-h="sv-faq"],#hC [data-h="sv-spf"]').forEach(function(b){b.remove()});
var hc=q("#hC");if(hc&&hc.children.length<2)hc.hidden=true;
var pc=q("#hpC");if(pc)pc.classList.add("on");

/* bottom bar button, shown to everyone including guests */
var t=q("nav .t"),hb=t&&q('[data-t="help"]',t);
if(t){var b=document.createElement("button");b.dataset.t="faq";
  b.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 015 .9c0 1.8-2.5 2.2-2.5 3.9M12 17h.01"/></svg>FAQ';
  b.onclick=function(){show("faq")};
  if(hb)hb.insertAdjacentElement("afterend",b);else t.appendChild(b)}

/* links that used to open the SPOC FAQ in the Guide or Help now open the FAQ tab */
var gsf=q("#gsf");if(gsf)gsf.onclick=function(e){e.preventDefault();show("faq");pick("sv-spf")};
var oSUB=window.SUB;if(typeof oSUB==="function")window.SUB=function(k){if(k==="faq"||k==="spf"){show("faq");pick(k==="spf"?"sv-spf":"sv-faq");return}oSUB(k)};
var oShow=window.show;window.show=function(t){oShow(t);if(t==="faq")window.scrollTo({top:0})};
if(/^#faq(-spoc)?$/.test(location.hash)){show("faq");if(location.hash==="#faq-spoc")pick("sv-spf")}
})();
