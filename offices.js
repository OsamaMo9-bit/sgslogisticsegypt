/* SGS Logistics Egypt home: cinematic office cards */
(function(){
"use strict";
var row=document.querySelector(".logos-row");if(!row)return;
/* img: set a file in img/ when the picture exists; until then the card shows a drawn skyline */
var O=[
 {n:"Cairo TAW",c:"Cairo",img:"https://d8j0ntlcm91z4.cloudfront.net/user_3NCT5XsloSCUNIjvoFAFDULY4lk/hf_20261218_044215_de983cd0-4767-49f6-97a3-5c9533a559b8.2ab64c178714b0bfb7ec733c28a8dceb5414f3541830c97fd587ecf499b5fe02.png",alt:"The road to the Giza pyramids at golden hour"},
 {n:"Alexandria Matajer",c:"Alexandria",img:"",alt:"Alexandria Matajer office"},
 {n:"Alexandria Post Office",c:"Alexandria",img:"",alt:"Alexandria seafront"}
];
var SKY={
 "Alexandria Matajer":'<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="om1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B3A6B"/><stop offset=".65" stop-color="#E9895B"/><stop offset="1" stop-color="#F6C27A"/></linearGradient></defs><rect width="400" height="225" fill="url(#om1)"/><g fill="#0E1838"><rect x="120" y="70" width="160" height="155"/><rect x="100" y="120" width="200" height="105"/><rect x="40" y="160" width="60" height="65"/><rect x="300" y="150" width="70" height="75"/></g><g fill="#F6C27A" opacity=".75">'+Array.from({length:30},function(_,i){return'<rect x="'+(132+(i%6)*24)+'" y="'+(84+Math.floor(i/6)*22)+'" width="14" height="9"/>'}).join("")+'</g><path d="M0 214H400" stroke="#F6C27A" stroke-opacity=".5" stroke-width="2"/></svg>',
 "Alexandria Post Office":'<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="om2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FB4E8"/><stop offset=".55" stop-color="#BFE3F5"/><stop offset=".56" stop-color="#1F6FA8"/><stop offset="1" stop-color="#0D3F66"/></linearGradient></defs><rect width="400" height="225" fill="url(#om2)"/><path d="M0 124 Q100 112 200 120 T400 116 V140 H0Z" fill="#E8D9B5"/><g fill="#F3EBDD">'+[[10,70,40],[54,60,36],[94,78,30],[130,52,44],[178,72,32],[214,58,40],[258,76,34],[296,62,38],[338,70,50]].map(function(b){return'<rect x="'+b[0]+'" y="'+b[1]+'" width="'+b[2]+'" height="'+(124-b[1])+'"/>'}).join("")+'</g><g fill="#F2C230"><rect x="60" y="150" width="34" height="14" rx="4"/><rect x="250" y="170" width="34" height="14" rx="4"/></g><path d="M0 145 Q200 135 400 148" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/></svg>'
};
var css=document.createElement("style");css.textContent=[
".logos-row.oc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;width:100%;max-width:1100px;margin:14px auto 0}",
".oc .ocd{position:relative;aspect-ratio:16/9;border-radius:20px;overflow:hidden;isolation:isolate;box-shadow:0 24px 50px -24px rgba(0,0,0,.8);border:1px solid rgba(255,255,255,.14);text-align:left}",
".oc .ocd img,.oc .ocd svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform 6s ease}",
".oc .ocd:hover img,.oc .ocd:hover svg{transform:scale(1.07)}",
".oc .ocd::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(4,6,15,0) 35%,rgba(4,6,15,.85))}",
".oc .ocd b{position:absolute;left:16px;bottom:30px;font-size:clamp(16px,1.8vw,22px);color:#fff;letter-spacing:-.01em}",
".oc .ocd small{position:absolute;left:16px;bottom:12px;font-size:12px;color:rgba(255,255,255,.75)}",
"@media(max-width:720px){.logos-row.oc{grid-template-columns:1fr;max-width:420px}}"
].join("\n");document.head.appendChild(css);
row.classList.add("oc");
row.innerHTML=O.map(function(o){return'<div class="ocd">'+(o.img?'<img src="'+o.img+'" alt="'+o.alt+'" loading="lazy">':SKY[o.n])+"<b>"+o.n+"</b><small>"+o.c+"</small></div>"}).join("");
})();
