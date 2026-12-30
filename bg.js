(function(){
var RMq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;window.__PAUSE=RMq;var cv=document.createElement('canvas');cv.id='bgm';cv.setAttribute('aria-hidden','true');document.body.insertBefore(cv,document.body.firstChild);if(!cv.getContext)return;
var cx=cv.getContext('2d'),W=0,H=0,DPR=1,base=60,stars=[];
var EG=[[25.0,31.6],[27.2,31.35],[29.0,31.05],[29.92,31.25],[30.4,31.5],[31.2,31.6],[31.8,31.5],[32.3,31.27],[34.25,31.3],[34.9,29.5],[34.25,27.73],[33.1,29.05],[32.55,29.95],[32.4,29.6],[32.65,29.1],[33.1,28.35],[33.8,27.25],[34.9,25.07],[35.5,23.9],[36.9,22.0],[25.0,22.0]];
var NILE=[[32.9,22.0],[32.89,24.09],[32.65,25.7],[32.3,26.4],[31.2,27.18],[30.75,28.1],[31.1,29.07],[31.24,30.05]];
var DELTA=[[[31.24,30.05],[31.1,30.5],[30.85,31.0],[30.4,31.45]],[[31.24,30.05],[31.4,30.55],[31.55,31.0],[31.8,31.5]]];
var ROADS=[[[31.24,30.05],[30.9,30.4],[30.4,30.8],[29.92,31.2]],[[31.24,30.05],[31.0,30.78],[30.5,31.0],[29.92,31.2]],[[31.24,30.05],[32.0,30.0],[32.55,29.97]],[[31.24,30.05],[31.8,30.4],[32.27,30.6],[32.3,31.27]],[[29.92,31.2],[28.5,30.95],[27.24,31.35]]];
var CITIES=[['Cairo',31.24,30.05],['Alexandria',29.92,31.2]];
var K=Math.cos(27*Math.PI/180),TW=0,last=performance.now(),zoomed=false;
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function samp(st,p){if(p<=st[0].p)return st[0].v;for(var i=0;i<st.length-1;i++){var a=st[i],b=st[i+1];if(p<=b.p){var t=(p-a.p)/(b.p-a.p);t=t*t*(3-2*t);return a.v+(b.v-a.v)*t}}return st[st.length-1].v}
var SX=[{p:0,v:0},{p:.32,v:-.24},{p:.64,v:.24},{p:1,v:0}],SY=[{p:0,v:.97},{p:.32,v:.5},{p:.64,v:.5},{p:1,v:.5}],SZ=[{p:0,v:.9},{p:.32,v:1.15},{p:.64,v:1.1},{p:1,v:1}];
var cam={lon:31,lat:27.6,z:1.08,ox:.5,oy:.5,pr:0};
var lens=ROADS.map(function(r){var c=[0];for(var i=1;i<r.length;i++)c.push(c[i-1]+Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]));return c});
function along(ri,t){var r=ROADS[ri],c=lens[ri],d=t*c[c.length-1];for(var i=1;i<c.length;i++){if(d<=c[i]){var u=(d-c[i-1])/(c[i]-c[i-1]);return[r[i-1][0]+(r[i][0]-r[i-1][0])*u,r[i-1][1]+(r[i][1]-r[i-1][1])*u]}}return r[r.length-1]}
function size(){DPR=1;W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);base=Math.min(H*.72/9.8,W*.9/10.8);stars=[];for(var i=0;i<150;i++)stars.push([Math.random()*W,Math.random()*H,Math.random()*1.2+.3,Math.random()*.5+.2])}
size();addEventListener('resize',size);
var S=1;
function P(lo,la){return[(lo-cam.lon)*K*S+cam.ox*W,-(la-cam.lat)*S+cam.oy*H]}
function path(pts,close){cx.beginPath();for(var i=0;i<pts.length;i++){var q=P(pts[i][0],pts[i][1]);if(i)cx.lineTo(q[0],q[1]);else cx.moveTo(q[0],q[1])}if(close)cx.closePath()}
function inEG(x,y){var c=false;for(var i=0,j=EG.length-1;i<EG.length;j=i++){var xi=EG[i][0],yi=EG[i][1],xj=EG[j][0],yj=EG[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function draw(){
 cx.setTransform(DPR,0,0,DPR,0,0);
 var g=cx.createRadialGradient(W/2,H*.55,0,W/2,H*.55,Math.max(W,H)*.8);g.addColorStop(0,'#0b1030');g.addColorStop(1,'#04060f');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 cx.fillStyle='#cfe0ff';for(var i=0;i<stars.length;i++){var s=stars[i];cx.globalAlpha=s[3]*(.7+.3*Math.sin(TW*1.5+i));cx.fillRect(s[0],s[1],s[2],s[2])}cx.globalAlpha=1;
 S=base*cam.z;var sz=clamp(Math.sqrt(cam.z),1,2.6);
 var vp=[];for(var r0=0;r0<ROADS.length;r0++){for(var v0=0;v0<2;v0++){var ph0=(TW*(.035+.008*r0)+v0*.5)%2;var t0=ph0>1?2-ph0:ph0;var q0=along(r0,t0);vp.push(P(q0[0],q0[1]))}}
 var gn=clamp(Math.round(Math.log(11/S/.03)/Math.LN2),0,4),gs=.03*Math.pow(2,gn);
 var lo0=cam.lon-(cam.ox*W)/(K*S)-gs,lo1=cam.lon+((1-cam.ox)*W)/(K*S)+gs,la1=cam.lat+(cam.oy*H)/S+gs,la0=cam.lat-((1-cam.oy)*H)/S-gs;
 lo0=Math.max(lo0,24.9);lo1=Math.min(lo1,37);la0=Math.max(la0,21.9);la1=Math.min(la1,31.7);
 var rad=clamp(S*gs*.16,1,3.2);cx.fillStyle='rgba(142,209,252,.5)';var hot=[];
 for(var gl=Math.ceil(la0/gs)*gs;gl<=la1;gl+=gs){for(var go=Math.ceil(lo0/gs)*gs;go<=lo1;go+=gs){if(!inEG(go,gl))continue;var pp=P(go,gl),hit=0;for(var h=0;h<vp.length;h++){var ddx=pp[0]-vp[h][0],ddy=pp[1]-vp[h][1],d2=ddx*ddx+ddy*ddy;if(d2<3600)hit=Math.max(hit,1-Math.sqrt(d2)/60)}
  if(hit>0)hot.push([pp[0],pp[1],hit]);else cx.fillRect(pp[0]-rad/2,pp[1]-rad/2,rad,rad)}}
 for(var hh=0;hh<hot.length;hh++){var ht=hot[hh];cx.fillStyle='rgba(255,120,190,'+(.35+.65*ht[2])+')';cx.beginPath();cx.arc(ht[0],ht[1],rad*(1+ht[2]*1.4)/2+.5,0,6.283);cx.fill()}
 path(EG,true);cx.lineWidth=1;cx.strokeStyle='rgba(142,209,252,.28)';cx.stroke();
 cx.lineCap='round';cx.lineJoin='round';cx.shadowColor='rgba(142,209,252,.9)';cx.shadowBlur=10;cx.strokeStyle='rgba(142,209,252,.85)';cx.lineWidth=2.2*sz;path(NILE,false);cx.stroke();cx.lineWidth=1.6*sz;for(var k=0;k<DELTA.length;k++){path(DELTA[k],false);cx.stroke()}cx.shadowBlur=0;
 cx.setLineDash([6*sz,6*sz]);cx.lineDashOffset=-TW*14;cx.lineWidth=2*sz;cx.strokeStyle='rgba(232,48,124,.9)';
 for(var r=0;r<ROADS.length;r++){path(ROADS[r],false);cx.stroke()}cx.setLineDash([]);
 for(var r2=0;r2<ROADS.length;r2++){for(var v=0;v<2;v++){var ph=(TW*(.035+.008*r2)+v*.5)%2;var t=ph>1?2-ph:ph;var q=along(r2,t),p=P(q[0],q[1]);cx.shadowColor='#E8307C';cx.shadowBlur=14;cx.fillStyle='#fff';cx.beginPath();cx.arc(p[0],p[1],3.2*sz,0,6.283);cx.fill();cx.shadowBlur=0;cx.fillStyle='#D6206E';cx.beginPath();cx.arc(p[0],p[1],1.6*sz,0,6.283);cx.fill()}}
 for(var n=0;n<CITIES.length;n++){var ct=CITIES[n],cp=P(ct[1],ct[2]);var pr=(TW*.6+n*.4)%1;cx.strokeStyle='rgba(255,210,122,'+(1-pr)*.8+')';cx.lineWidth=1.5;cx.beginPath();cx.arc(cp[0],cp[1],(5+pr*16)*sz,0,6.283);cx.stroke();cx.fillStyle='#ffd27a';cx.shadowColor='#ffd27a';cx.shadowBlur=12;cx.beginPath();cx.arc(cp[0],cp[1],4*sz,0,6.283);cx.fill();cx.shadowBlur=0;
  cx.font='600 '+Math.round(clamp(12*sz,12,20))+'px Inter,system-ui,sans-serif';cx.fillStyle='#f3f6ff';cx.textAlign='left';cx.fillText(ct[0],cp[0]+9*sz,cp[1]+4)}
}
/* a faint moving backdrop: 15 pictures a second is enough, and saves the phone's battery */
function frame(now){requestAnimationFrame(frame);if(document.hidden||now-last<(window.SGSLITE?200:62))return;var dt=Math.min(.1,(now-last)/1000);last=now;if(!window.__PAUSE)TW+=dt;
 var ms=document.documentElement.scrollHeight-innerHeight,pT=ms>0?clamp(scrollY/ms,0,1):0;cam.pr+=(pT-cam.pr)*Math.min(1,dt*4.5);
 var side=clamp(W/1200,.3,1),tl,tt,tz,tx,ty;
 if(false){tl=30.58;tt=30.62;tz=5.2;tx=.5;ty=.46}else{tl=31;tt=27.6;tz=1.08;tx=.5;ty=.5}
 var k=Math.min(1,dt*(zoomed?3:4));cam.lon+=(tl-cam.lon)*k;cam.lat+=(tt-cam.lat)*k;cam.z=Math.exp(Math.log(cam.z)+(Math.log(tz)-Math.log(cam.z))*k);cam.ox+=(tx-cam.ox)*k;cam.oy+=(ty-cam.oy)*k;
 draw()}
requestAnimationFrame(frame);

})();
