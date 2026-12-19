/* SGS Logistics Egypt: profile photos for employees (portal) and admins.
   A photo is cropped on the device to a small square before it is sent. Employees see only their own;
   the Logistics team sees photos in chat, Reports and the Team room. */
(function(){
"use strict";
if(typeof U==="undefined"||typeof K==="undefined")return;
function q(s,r){return(r||document).querySelector(s)}
function qa(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function noop(){}
var ADMIN=!!q("#t-set")||!!q("#tb"),mine=null;
function F(fn,o){if(!window.cr)return Promise.reject(new Error("Sign in first."));var x={login:cr.login,pin:cr.pin};if(ADMIN)x.as="admin";for(var k in o)x[k]=o[k];
  return fetch(U+"/rest/v1/rpc/sgs_call_f",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({fn:fn,a:[x]})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"Something went wrong.");return j})},function(){throw new Error("No connection. Check your internet and try again.")})}
function ini(n){return String(n||"?").trim().split(/\s+/).map(function(w){return w[0]||""}).slice(0,2).join("").toUpperCase()||"?"}
function face(el,name,img){el.textContent=img?"":ini(name);el.style.backgroundImage=img?'url("'+img+'")':"";el.classList.toggle("has",!!img)}

var css=document.createElement("style");css.textContent=[
".phv{flex:none;display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#2C4F9E center/cover no-repeat;color:#fff;font-weight:700;font-size:15px;line-height:1;letter-spacing:0}",
".ph-b{display:flex;align-items:center;gap:18px;margin-top:20px;flex-wrap:wrap}.ph-b .phv{width:104px;height:104px;font-size:34px}.ph-b .tx{flex:1;min-width:210px}.ph-b h3{margin:0;font-size:19px}.ph-b p{margin:4px 0 10px;font-size:15px;color:var(--soft)}.ph-b .bt{display:flex;gap:8px;flex-wrap:wrap}",
".ph-b button,.ph-d button{min-height:44px;padding:0 18px;border:0;border-radius:999px;font:600 15px/1 inherit;cursor:pointer;background:rgba(142,209,252,.2);color:var(--ink)}.ph-b button.p,.ph-d button.p{background:#D6206E;color:#fff}.ph-b .phm{margin:8px 0 0;min-height:20px;font-size:14px;color:var(--bad)}.ph-b .phm.ok{color:var(--ok)}",
"nav .phn{width:26px;height:26px;border-radius:50%;background:center/cover no-repeat;display:block;margin:0 auto}",
".ph-o{position:fixed;inset:0;z-index:9100;display:grid;place-items:center;padding:16px;background:rgba(10,9,32,.78)}",
".ph-d{width:min(360px,100%);max-height:calc(100dvh - 32px);overflow:auto;padding:22px;border-radius:28px;background:#201D54;color:#F7F6FB;--ink:#F7F6FB}.ph-d h3{margin:0 0 4px;font-size:21px;color:#F7F6FB}.ph-d p{margin:0 0 14px;font-size:15px;color:#DCDAF0}",
".ph-d canvas{display:block;width:100%;aspect-ratio:1;border-radius:50%;touch-action:none;cursor:grab;background:#0F0E2D}.ph-d label{display:block;margin:16px 0;font-size:15px;color:#DCDAF0}.ph-d input{width:100%;height:44px;padding:0;accent-color:#D6206E;background:none;border:0}.ph-d .bt{display:flex;gap:8px}.ph-d .bt button{flex:1}",
".ph-d button:focus-visible,.ph-d canvas:focus-visible,.ph-b button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
"#cl .cl.wph{display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:12px}#cl .cl.wph>*{grid-column:2}#cl .cl.wph>.phv{grid-column:1;grid-row:1/4;align-self:center}",
"#rvT td .phv{width:36px;height:36px;font-size:13px;float:left;margin:2px 10px 2px 0}#cv .tc-ch .phv{margin-right:10px}#cv .tc-ch>b,#cv .tc-ch>#ct{flex:1}",
"#t-room .mem i.has{background-size:cover!important;background-position:center!important}"
].join("\n");document.head.appendChild(css);

/* ---------- crop: drag to move, slide to zoom ---------- */
function crop(file){return new Promise(function(done,fail){
  if(!/^image\//.test(file.type)&&!/\.(jpe?g|png|webp|heic)$/i.test(file.name))return fail(new Error("Choose a photo (JPG or PNG)."));
  var im=new Image(),u=URL.createObjectURL(file);im.onerror=function(){URL.revokeObjectURL(u);fail(new Error("This photo can't be opened here. Try a JPG or PNG."))};
  im.onload=function(){
    var o=document.createElement("div"),S=640,from=document.activeElement;o.className="ph-o";
    o.innerHTML='<div class="ph-d" role="dialog" aria-modal="true" aria-labelledby="phH"><h3 id="phH">Place your photo</h3><p>Drag to move. Use the slider to zoom.</p><canvas width="640" height="640" tabindex="0" aria-label="Photo preview. Use the arrow keys to move it."></canvas><label>Zoom<input type="range" min="1" max="4" step="0.01" value="1"></label><div class="bt"><button type="button" class="c">Cancel</button><button type="button" class="p">Use photo</button></div></div>';
    document.body.appendChild(o);var cv=q("canvas",o),g=cv.getContext("2d"),base=S/Math.min(im.naturalWidth,im.naturalHeight),z=1,x=0,y=Math.max(0,(im.naturalHeight*base-S)/2)*.75,zi=q("input",o); /* tall photos start near the top, where the face is */
    function draw(){var w=im.naturalWidth*base*z,h=im.naturalHeight*base*z;x=Math.max(-(w-S)/2,Math.min((w-S)/2,x));y=Math.max(-(h-S)/2,Math.min((h-S)/2,y));g.fillStyle="#0F0E2D";g.fillRect(0,0,S,S);g.drawImage(im,(S-w)/2+x,(S-h)/2+y,w,h)}
    draw();zi.oninput=function(){var k=+zi.value/z;z=+zi.value;x*=k;y*=k;draw()};
    var d=null;cv.onpointerdown=function(e){d=[e.clientX,e.clientY];try{cv.setPointerCapture(e.pointerId)}catch(_){}};cv.onpointermove=function(e){if(!d)return;var k=S/cv.clientWidth;x+=(e.clientX-d[0])*k;y+=(e.clientY-d[1])*k;d=[e.clientX,e.clientY];draw()};cv.onpointerup=cv.onpointercancel=function(){d=null};
    cv.onkeydown=function(e){var m={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(m){e.preventDefault();x+=m[0];y+=m[1];draw()}};
    function end(v){URL.revokeObjectURL(u);o.remove();if(from&&from.focus)from.focus();done(v)}
    q(".c",o).onclick=function(){end(null)};
    o.onkeydown=function(e){if(e.key==="Escape"){e.stopPropagation();end(null)}else if(e.key==="Tab"){var f=qa("canvas,input,button",o),a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}};
    q(".p",o).onclick=function(){var t=document.createElement("canvas");t.width=t.height=320;t.getContext("2d").drawImage(cv,0,0,320,320);var v=t.toDataURL("image/jpeg",.84);if(v.length>190000)v=t.toDataURL("image/jpeg",.6);end(v)};
    q(".p",o).focus()};
  im.src=u})}

/* ---------- my photo: the block in Profile (portal) and Settings (admin) ---------- */
var blk=document.createElement("div");blk.className="ph-b";
blk.innerHTML='<span class="phv" role="img" aria-label="Your photo"></span><div class="tx"><h3>Profile photo</h3><p>'+(ADMIN?"Shown to the Logistics team in the Team room.":"Only you and the Logistics team can see it.")+'</p><div class="bt"><button type="button" class="p">Upload photo</button><button type="button" class="x" hidden>Remove</button></div><div class="phm" role="status"></div></div><input type="file" accept="image/*" hidden aria-label="Choose a profile photo">';
var big=q(".phv",blk),up=q(".p",blk),rmv=q(".x",blk),ms=q(".phm",blk),inp=q("input",blk);
function tell(t,good){ms.textContent=t||"";ms.className="phm"+(good?" ok":"")}
function paint(){var n=window.me&&me.name||"";face(big,n,mine);up.textContent=mine?"Change photo":"Upload photo";rmv.hidden=!mine;
  if(!ADMIN){var b=q('nav button[data-t="profile"]');if(b){var i=q(".phn",b),s=q("svg",b);if(mine){if(!i){i=document.createElement("i");i.className="phn";b.insertBefore(i,b.firstChild)}i.style.backgroundImage='url("'+mine+'")';if(s)s.style.display="none"}else{if(i)i.remove();if(s)s.style.display=""}}}}
function load(){var who=window.cr&&cr.login;if(!who)return;F("mine").then(function(r){if(!window.cr||cr.login!==who)return;mine=r.img||null;paint()}).catch(noop)}
function clear(){mine=null;tell("");paint()}
up.onclick=function(){inp.click()};
inp.onchange=function(){var f=inp.files[0];inp.value="";if(!f)return;tell("");crop(f).then(function(v){if(!v)return;up.disabled=true;tell("Saving…",true);return F("set",{img:v}).then(function(){mine=v;paint();tell("Your photo is saved.",true);if(ADMIN&&cr)PH["adm:"+cr.login.toUpperCase()]=v})}).catch(function(x){tell(x.message)}).then(function(){up.disabled=false})};
rmv.onclick=function(){if(!confirm("Remove your profile photo?"))return;rmv.disabled=true;F("del").then(function(){mine=null;paint();tell("Your photo is removed.",true)}).catch(function(x){tell(x.message)}).then(function(){rmv.disabled=false})};

var so=q("#so"),PH={};
if(so)so.addEventListener("click",function(){PH={};clear()});
if(!ADMIN){
  var v=q("#v-profile"),form=v&&q("#zpF",v);if(!form)return;form.parentNode.insertBefore(blk,form);paint();
  var oe=window.enter;window.enter=function(u,p){oe(u,p);clear();load()};if(window.cr)load();return;
}

/* ---------- admin: photos beside people ---------- */
blk.classList.add("c");var set=q("#t-set");q("h2",set).after(blk);paint();
var want={},tm=0;
function ask(id){if(id in PH)return PH[id];want[id]=1;clearTimeout(tm);tm=setTimeout(fetchAll,80);return null}
function fetchAll(){var ids=Object.keys(want).slice(0,60);if(!ids.length||!window.cr)return;ids.forEach(function(i){delete want[i];PH[i]=null});
  F("many",{ids:ids}).then(function(r){Object.keys(r.items).forEach(function(i){PH[i]=r.items[i]});all();if(Object.keys(want).length)fetchAll()}).catch(function(){ids.forEach(function(i){delete PH[i]})})}
function add(host,id,name,before){var a=q(":scope>.phv",host);if(!a){a=document.createElement("span");a.className="phv";a.setAttribute("aria-hidden","true");host.insertBefore(a,before||host.firstChild)}
  var im=ask(id),k=id+(im?im.length:0)+name;if(a.dataset.k!==k){a.dataset.k=k;face(a,name,im)}}
/* a face anywhere: <span class="phv" data-face="ID" data-name="Name"> */
window.SGSFace=function(e){var im=ask(e.dataset.face),k=im?im.length:0;if(e.dataset.k!==String(k)){e.dataset.k=k;face(e,e.dataset.name,im)}};
function all(){
  qa("[data-face]").forEach(SGSFace);
  qa("#cl .cl[data-t]").forEach(function(c){var b=q("b",c);c.classList.add("wph");add(c,c.dataset.t,b&&b.firstChild?b.firstChild.nodeValue:"")});
  qa("#rvT tr[data-id]").forEach(function(r){var b=q("td>b",r);if(b)add(b.parentNode,r.dataset.id,b.textContent)});
  qa("#rMem div[data-id]").forEach(function(d){var i=q("i",d),im=ask("adm:"+d.dataset.id);if(im&&i.dataset.k!==String(im.length)){i.dataset.k=String(im.length);face(i,"",im);i.style.backgroundSize="cover"}});
  var h=q("#cv .tc-ch"),ct=q("#ct");if(h&&ct&&window.th&&ct.textContent)add(h,window.th,ct.textContent);
}
["#cl","#rvT","#rMem","#ct"].forEach(function(s){var e=q(s);if(e)new MutationObserver(all).observe(e,{childList:true})});
setInterval(function(){if(!document.hidden)PH={}},3e5);
var ot=window.tab,who="";window.tab=function(t){ot(t);if(window.cr&&cr.login!==who){who=cr.login;load()}};
if(so)so.addEventListener("click",function(){who=""});
})();
