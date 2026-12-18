/* SGS Logistics Egypt: SMART app trip signs, vector, with 4K PNG export */
(function(){
"use strict";
var C={board:["#1FD14B","#0E9F33"],late:["#FFB23F","#E27A00"],sos:["#FF4D4D","#C4161C"],arrived:["#25C98B","#0B8F66"],call:["#29B6F6","#0A7BC2"],cab:["#7C6CF2","#4A35C9"]};
var L={board:"Board",late:"Late cab",sos:"SOS",arrived:"Arrived safe",call:"Call driver",cab:"Where's my cab"};
var M={board:"Press Board in the SMART app when you get in.",late:"Cab not there at pickup time? Call the driver, then the hotline at 15 minutes.",sos:"Panic button: from boarding until you get out. Or call 01000094944.",arrived:"Press Safe Reach Home once you are home.",call:"IVR shows 60 minutes before pickup to call your driver.",cab:"Track the cab 30 minutes before the first pickup."};
function van(x,y,s,win){return'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 104V40Q0 16 24 16h176l64 48h28q20 0 20 20v20q0 16-16 16H16Q0 120 0 104z" fill="#fff"/><rect x="34" y="32" width="56" height="34" rx="7" fill="'+win+'"/><rect x="104" y="32" width="70" height="34" rx="7" fill="'+win+'"/><circle cx="66" cy="122" r="28" fill="#fff" stroke="'+win+'" stroke-width="14"/><circle cx="232" cy="122" r="28" fill="#fff" stroke="'+win+'" stroke-width="14"/></g>'}
function badge(cx,cy,r,col,inner){return'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff"/><g stroke="'+col+'" fill="none" stroke-width="22" stroke-linecap="round" stroke-linejoin="round">'+inner+'</g>'}
function glyph(k){var c=C[k][1];switch(k){
case"board":return van(92,250,1.05,c)+badge(372,178,78,c,'<path d="M334 180l26 26 50-52"/>');
case"late":return van(92,250,1.05,c)+badge(372,178,78,c,'<path d="M372 132v48l30 20"/>');
case"sos":return'<g fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"><path d="M104 196a190 190 0 000 152M408 196a190 190 0 010 152" opacity=".55"/><path d="M146 220a130 130 0 000 104M366 220a130 130 0 010 104"/></g><text x="256" y="312" text-anchor="middle" font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" font-size="132" fill="#fff" letter-spacing="-4">SOS</text>';
case"arrived":return'<path d="M256 110L420 236v170H92V236z" fill="#fff" stroke="#fff" stroke-width="20" stroke-linejoin="round"/><path d="M196 300l44 44 84-92" fill="none" stroke="'+c+'" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>';
case"call":return'<g transform="translate(92 92) scale(13.6)"><path fill="#fff" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></g><g fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round"><path d="M300 150a90 90 0 0164 64"/><path d="M300 92a148 148 0 01122 122" opacity=".55"/></g>';
case"cab":return'<path d="M256 432c-78-82-136-150-136-226a136 136 0 01272 0c0 76-58 144-136 226z" fill="#fff"/>'+van(170,158,.62,c);
}}
function svg(k,o){o=o||{};var c=C[k],id="g"+k+(o.big?"x":"");var lab=o.label?'<text x="256" y="474" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="40" fill="#fff">'+L[k]+'</text>':"";
var g=o.label?'<g transform="translate(36 6) scale(.86)">'+glyph(k)+"</g>":glyph(k);
return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"'+(o.size?' width="'+o.size+'" height="'+o.size+'"':"")+' role="img" aria-label="'+L[k]+' sign"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><rect width="512" height="512" rx="116" fill="url(#'+id+')"/><rect x="10" y="10" width="492" height="492" rx="108" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="4"/>'+g+lab+"</svg>"}
function download(k){var s=svg(k,{label:true,big:true,size:3840}),img=new Image(),u=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}));
return new Promise(function(res,rej){img.onload=function(){var cv=document.createElement("canvas");cv.width=cv.height=3840;cv.getContext("2d").drawImage(img,0,0,3840,3840);URL.revokeObjectURL(u);
cv.toBlob(function(b){if(!b)return rej();var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="sgs-sign-"+k+"-4k.png";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);res()},"image/png")};img.onerror=rej;img.src=u})}
window.SGSign={keys:["board","late","sos","arrived","call","cab"],label:L,meaning:M,svg:svg,download:download};
})();
