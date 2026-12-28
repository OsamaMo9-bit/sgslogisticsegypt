/* SGS Logistics Egypt home: cinematic office cards */
(function(){
"use strict";
var row=document.querySelector(".logos-row");if(!row)return;
/* img: set a file in img/ when the picture exists; until then the card shows a drawn skyline */
var O=[
 {n:"Cairo TAW",c:"Cairo",img:"https://nplrkrpovsiflkqnvejr.supabase.co/storage/v1/object/public/site/van-cairo.webp",alt:"A white Toyota HiAce with the Sutherland logo near the Giza pyramids, edited image",cr:"Van: Ominae, CC BY-SA 4.0, edited",h:"https://commons.wikimedia.org/wiki/File:Toyota_HiAce_GL_Grandia_Tourer_side_view.jpg"},
 {n:"Alexandria Matajer",c:"Alexandria",img:"https://nplrkrpovsiflkqnvejr.supabase.co/storage/v1/object/public/site/van-matajer.webp",alt:"A white Toyota HiAce with the Sutherland logo by a modern office building, edited AI image",cr:"Van: Ominae, CC BY-SA 4.0, edited",h:"https://commons.wikimedia.org/wiki/File:Toyota_HiAce_GL_Grandia_Tourer_side_view.jpg"},
 {n:"Alexandria Post Office",c:"Alexandria",img:"https://nplrkrpovsiflkqnvejr.supabase.co/storage/v1/object/public/site/van-alexandria.webp",alt:"A white Toyota HiAce with the Sutherland logo by historic buildings in Alexandria, edited photo",cr:"Photo: R Prazeres; van: Ominae, CC BY-SA 4.0, edited",h:"https://commons.wikimedia.org/wiki/File:Alexandria_historic_buildings_DSCF5544.jpg"}
];
/* Illustrated cinematic scenes, lit like the Cairo photo: low sun, haze, grain, a white staff van in every frame */
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}
function van(x,y,s,flip){return'<g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><ellipse cx="80" cy="64" rx="92" ry="8" fill="#000" opacity=".35"/><path d="M0 50V22Q0 8 14 8h96l36 24h14q12 0 12 12v10q0 8-8 8H8Q0 62 0 50z" fill="#F4F6FA"/><path d="M110 8l36 24h-36z" fill="#C9D6E8" opacity=".55"/><rect x="18" y="16" width="30" height="16" rx="3" fill="#24324F"/><rect x="56" y="16" width="44" height="16" rx="3" fill="#24324F"/><rect x="0" y="38" width="170" height="3" fill="#D6206E" opacity=".85"/><circle cx="168" cy="46" r="4" fill="#FFE7A8"/><circle cx="36" cy="62" r="11" fill="#151A2A"/><circle cx="36" cy="62" r="5" fill="#9AA3B5"/><circle cx="134" cy="62" r="11" fill="#151A2A"/><circle cx="134" cy="62" r="5" fill="#9AA3B5"/></g>'}
function film(id){return'<filter id="'+id+'g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0"/></filter><radialGradient id="'+id+'v" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'}
function finish(id){return'<rect width="640" height="360" fill="url(#'+id+'v)"/><rect width="640" height="360" filter="url(#'+id+'g)"/>'}
function palm(x,y,h,c){var t='<path d="M'+x+' '+y+'q4 -'+h/2+' -2 -'+h+'" stroke="'+c+'" stroke-width="5" fill="none"/>',tx=x-2,ty=y-h;[[-34,8],[-26,-10],[-8,-18],[14,-16],[30,-4],[34,12]].forEach(function(f){t+='<path d="M'+tx+' '+ty+'q'+(f[0]/2)+' '+(f[1]-10)+' '+f[0]+' '+(f[1]+8)+'" stroke="'+c+'" stroke-width="4" fill="none" stroke-linecap="round"/>'});return t}

function matajer(){seed=11;var id="mj",w="",x,y;
 /* tower windows: warm lit offices at dusk */
 for(y=84;y<232;y+=13)for(x=214;x<402;x+=17){var r=rnd();if(r>.28)w+='<rect x="'+x+'" y="'+y+'" width="12" height="8" fill="'+(r>.8?"#FFE2A6":"#FFB869")+'" opacity="'+(.45+r*.5).toFixed(2)+'"/>'}
 var far="";for(x=0;x<640;x+=26+Math.floor(rnd()*30)){var h=30+Math.floor(rnd()*70);far+='<rect x="'+x+'" y="'+(250-h)+'" width="'+(20+Math.floor(rnd()*26))+'" height="'+h+'"/>'}
 var trails="";for(var i=0;i<7;i++){var yy=316+i*5;trails+='<path d="M0 '+yy+'L640 '+(yy-6)+'" stroke="'+(i%2?"#FF5A5F":"#FFE9C2")+'" stroke-width="'+(1+i%3*.6)+'" opacity="'+(.25+i*.06)+'"/>'}
 return'<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a modern office block in Alexandria at dusk"><defs>'+film(id)+
 '<linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1636"/><stop offset=".45" stop-color="#2E3F7A"/><stop offset=".72" stop-color="#C66A5C"/><stop offset=".86" stop-color="#F2A65E"/></linearGradient>'+
 '<radialGradient id="'+id+'u" cx=".78" cy=".66" r=".5"><stop offset="0" stop-color="#FFD58C" stop-opacity=".9"/><stop offset="1" stop-color="#FFD58C" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="'+id+'t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1A2758"/><stop offset=".6" stop-color="#22316A"/><stop offset="1" stop-color="#3A3F78"/></linearGradient>'+
 '<linearGradient id="'+id+'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2A65E" stop-opacity="0"/><stop offset="1" stop-color="#F2A65E" stop-opacity=".35"/></linearGradient></defs>'+
 '<rect width="640" height="360" fill="url(#'+id+'s)"/><rect width="640" height="360" fill="url(#'+id+'u)"/>'+
 '<g fill="#1A2350" opacity=".75">'+far+'</g><rect y="200" width="640" height="60" fill="url(#'+id+'h)"/>'+
 /* the office block: stone podium, glass tower with fins */
 '<rect x="200" y="70" width="214" height="180" fill="url(#'+id+'t)"/><path d="M200 70h214v6H200z" fill="#6F7BB8" opacity=".6"/>'+w+
 '<g fill="#0F1940" opacity=".9">'+[200,236,272,308,344,380,410].map(function(f){return'<rect x="'+f+'" y="70" width="4" height="180"/>'}).join("")+'</g>'+
 '<rect x="406" y="70" width="8" height="180" fill="#F2A65E" opacity=".35"/>'+
 '<rect x="170" y="238" width="290" height="62" fill="#2B2F52"/><rect x="170" y="238" width="290" height="6" fill="#4A4F7E"/>'+
 '<g fill="#FFCB7D">'+[184,232,280,328,376,424].map(function(f){return'<rect x="'+f+'" y="256" width="36" height="34" opacity=".85"/>'}).join("")+'</g>'+
 '<rect x="170" y="296" width="290" height="4" fill="#FFCB7D" opacity=".5"/>'+
 '<g>'+palm(120,300,90,"#0A1230")+palm(520,300,104,"#0A1230")+palm(590,300,76,"#0A1230")+'</g>'+
 '<rect y="300" width="640" height="60" fill="#12162E"/>'+trails+'<path d="M0 340H640" stroke="#FFCB7D" stroke-dasharray="26 22" stroke-width="2" opacity=".5"/>'+
 van(300,290,.72,false)+finish(id)+'</svg>'}

function seafront(){seed=23;var id="pf",bl="",gull="",i;
 /* Corniche facades: old balconied buildings in sandstone and cream */
 var B=[[0,96,70,"#E6D2AE"],[66,120,64,"#D9BE92"],[126,84,58,"#EBDDC0"],[180,128,56,"#CFAF80"],[232,108,50,"#E2CCA4"]];
 B.forEach(function(b){var x=b[0],top=b[1],wd=b[2];bl+='<rect x="'+x+'" y="'+top+'" width="'+wd+'" height="'+(278-top)+'" fill="'+b[3]+'"/><rect x="'+x+'" y="'+top+'" width="'+wd+'" height="5" fill="#fff" opacity=".35"/>';
  for(var yy=top+16;yy<262;yy+=22){bl+='<rect x="'+(x+4)+'" y="'+(yy+11)+'" width="'+(wd-8)+'" height="2" fill="#5C4630" opacity=".55"/>';for(var xx=x+8;xx<x+wd-10;xx+=14)bl+='<rect x="'+xx+'" y="'+yy+'" width="7" height="11" rx="2" fill="'+(rnd()>.8?"#FFD58C":"#3E5368")+'" opacity=".9"/>'}
  bl+='<rect x="'+x+'" y="'+top+'" width="'+wd+'" height="'+(278-top)+'" fill="#F6B26B" opacity=".12"/>'});
 var glint="";for(i=0;i<16;i++){var gy=200+i*5,gw=18+rnd()*40;glint+='<rect x="'+(500-gw/2+rnd()*20-10).toFixed(1)+'" y="'+gy+'" width="'+gw.toFixed(1)+'" height="2" rx="1" fill="#FFE1A6" opacity="'+(.75-i*.04).toFixed(2)+'"/>'}
 for(i=0;i<4;i++){var gx=330+i*38+rnd()*20,gyy=70+rnd()*40;gull+='<path d="M'+gx+' '+gyy+'q5 -5 10 0q5 -5 10 0" stroke="#3A3040" stroke-width="1.6" fill="none"/>'}
 function taxi(x,y,s){return'<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="44" cy="34" rx="48" ry="5" fill="#000" opacity=".35"/><path d="M0 26v-8q0-6 6-6h12l10-10h34l12 10h10q6 0 6 6v8q0 4-4 4H4q-4 0-4-4z" fill="#F2C230"/><path d="M0 22h90v8H4q-4 0-4-4z" fill="#1A1A1E"/><rect x="30" y="5" width="13" height="8" rx="2" fill="#3E5368"/><rect x="47" y="5" width="13" height="8" rx="2" fill="#3E5368"/><circle cx="20" cy="32" r="6" fill="#111"/><circle cx="72" cy="32" r="6" fill="#111"/></g>'}
 var lamps="";[300,380,460,540,620].forEach(function(x){lamps+='<path d="M'+x+' 270V222q0-6 8-6" stroke="#1E2330" stroke-width="3" fill="none"/><circle cx="'+(x+9)+'" cy="217" r="3.5" fill="#FFE7A8"/><circle cx="'+(x+9)+'" cy="217" r="12" fill="#FFE7A8" opacity=".18"/>'});
 return'<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of the Alexandria Corniche at sunset with Qaitbay Citadel on the horizon"><defs>'+film(id)+
 '<linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A6EA5"/><stop offset=".35" stop-color="#9FB6C9"/><stop offset=".62" stop-color="#F0A868"/><stop offset=".72" stop-color="#F7D38C"/></linearGradient>'+
 '<linearGradient id="'+id+'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E8DBB"/><stop offset="1" stop-color="#174A72"/></linearGradient>'+
 '<radialGradient id="'+id+'u" cx=".78" cy=".54" r=".42"><stop offset="0" stop-color="#FFE7A8"/><stop offset=".25" stop-color="#FFD08A" stop-opacity=".7"/><stop offset="1" stop-color="#FFD08A" stop-opacity="0"/></radialGradient></defs>'+
 '<rect width="640" height="200" fill="url(#'+id+'s)"/><rect width="640" height="360" fill="url(#'+id+'u)"/><circle cx="500" cy="186" r="22" fill="#FFF1C8"/>'+gull+
 /* Qaitbay Citadel on the horizon */
 '<g fill="#7A5D57" opacity=".8"><rect x="570" y="178" width="60" height="22"/><rect x="590" y="160" width="22" height="40"/><rect x="596" y="150" width="10" height="12"/><rect x="566" y="172" width="8" height="10"/><rect x="626" y="172" width="8" height="10"/></g>'+
 '<rect y="198" width="640" height="80" fill="url(#'+id+'w)"/>'+glint+
 '<path d="M0 278Q300 262 640 270V290H0Z" fill="#D9C9A8"/><path d="M0 268Q300 252 640 260" stroke="#EDE3CC" stroke-width="3" fill="none"/><g stroke="#EDE3CC" stroke-width="1.5" opacity=".8">'+Array.from({length:32},function(_,k){var x=k*20;return'<path d="M'+x+' '+(268-x*0.0125)+'v-10"/>'}).join("")+'</g>'+
 bl+lamps+
 '<rect y="290" width="640" height="70" fill="#2A2C36"/><path d="M0 324H640" stroke="#E8E2D2" stroke-dasharray="24 20" stroke-width="2" opacity=".55"/>'+
 taxi(330,300,.82)+taxi(250,322,.9)+van(620,314,.66,true)+finish(id)+'</svg>'}

var SKY={"Alexandria Matajer":matajer(),"Alexandria Post Office":seafront()};
var css=document.createElement("style");css.textContent=[
".logos-row.oc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;width:100%;max-width:1100px;margin:14px auto 0}",
".oc .ocd{position:relative;aspect-ratio:16/11.8;background:#0D1136;border-radius:20px;overflow:hidden;isolation:isolate;box-shadow:0 24px 50px -24px rgba(0,0,0,.8);border:1px solid rgba(255,255,255,.14);text-align:left}",
".oc .ocd>img,.oc .ocd>svg{position:absolute;left:0;top:0;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;z-index:-2;transform-origin:50% 0;transition:transform 6s ease}",
".oc .ocd:hover>img,.oc .ocd:hover>svg{transform:scale(1.07)}",
".oc .ocd::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(13,17,54,0) 62%,#0D1136 77%)}",
".oc .ocd b{position:absolute;left:16px;bottom:30px;font-size:clamp(16px,1.8vw,22px);color:#fff;letter-spacing:-.01em}",
".oc .ocd small{position:absolute;left:16px;bottom:12px;font-size:12px;color:rgba(255,255,255,.75)}",
".oc .occr{position:absolute;right:10px;top:8px;font-size:10px;color:rgba(255,255,255,.75);text-decoration:none;background:rgba(0,0,0,.35);padding:2px 6px;border-radius:6px}",
"@media(max-width:720px){.logos-row.oc{grid-template-columns:1fr;max-width:420px}}"
].join("\n");document.head.appendChild(css);
row.classList.add("oc");
row.innerHTML=O.map(function(o){return'<div class="ocd">'+(o.img?'<img src="'+o.img+'" alt="'+o.alt+'" loading="lazy">':SKY[o.n])+"<b>"+o.n+"</b><small>"+o.c+"</small>"+(o.cr?'<a class="occr" href="'+o.h+'" target="_blank" rel="noopener">'+o.cr+"</a>":"")+"</div>"}).join("");
/* if a photo fails to load, show the drawn scene */
[].forEach.call(row.querySelectorAll("img"),function(im,k){im.onerror=function(){var s=SKY[O[k].n];if(s)im.outerHTML=s}});
})();
