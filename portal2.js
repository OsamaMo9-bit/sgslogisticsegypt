/* SGS Logistics Egypt portal extras: guide, feedback, map, contact */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var E=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var DL="transportationegypt@sutherlandglobal.com",HOT="01000094944";
var css=[
".ill{margin:14px 0 6px;border-radius:22px;border:1px solid var(--line);background:linear-gradient(120deg,rgba(214,32,110,.2),rgba(142,209,252,.14));overflow:hidden}",
".ill svg{display:block;width:100%;height:auto;max-height:230px}",
".fl{animation:flo 4.5s ease-in-out infinite}.fl2{animation:flo 5.5s ease-in-out -2s infinite}",
"@keyframes flo{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}",
"@media(prefers-reduced-motion:reduce){.fl,.fl2{animation:none}}",
".qrs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:14px}",
".qc{display:block;text-align:center;text-decoration:none;color:var(--ink);border:1.5px solid #5D5B78;border-radius:20px;padding:14px;transition:transform .3s,border-color .3s,box-shadow .3s}",
".qc:hover,.qc:focus-visible{transform:translateY(-4px);border-color:var(--sky);box-shadow:0 14px 34px rgba(0,0,0,.35)}",
".qc svg{width:100%;max-width:150px;height:auto;border-radius:12px;background:#fff;display:block;margin:0 auto 10px}",
".qc b{display:block;font-size:17px}.qc span{display:block;font-size:13px;color:var(--soft);margin-top:2px}.qc u{display:block;margin-top:8px;font-size:14px;font-weight:700;color:var(--sky);text-decoration:none}",
".fsearch{width:100%;margin-top:14px;padding:13px 16px;border-radius:14px;border:1.5px solid #5D5B78;background:rgba(255,255,255,.06);color:var(--ink);font:inherit}",
".areas{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0;padding:0;list-style:none}.areas li{padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.08);font-size:14px}",
".fq>details{margin-top:10px}",
".mstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px}",
".ms{border:1.5px solid #5D5B78;border-radius:18px;padding:14px 16px;background:rgba(255,255,255,.04)}.ms b{display:block;font-size:30px;line-height:1.1}.ms span{font-size:13px;color:var(--soft)}",
".ms.tot{border-color:var(--mag);background:rgba(214,32,110,.14)}",
".mgrid{display:grid;gap:16px;margin-top:16px}@media(min-width:900px){.mgrid{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}}",
".mbox{border:1px solid var(--line);border-radius:20px;background:rgba(4,6,15,.55);overflow:hidden}.mbox svg{display:block;width:100%;height:auto}",
".rl{display:grid;gap:6px;max-height:480px;overflow:auto;padding-right:4px}",
".rb{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;text-align:left;width:100%;padding:9px 12px;min-height:44px;border-radius:12px;border:1.5px solid #3b3878;background:rgba(255,255,255,.04);color:var(--ink);font:inherit;cursor:pointer}",
".rb.on{border-color:var(--mag);background:rgba(214,32,110,.16)}.rb i{width:12px;height:12px;border-radius:6px;display:block}.rb small{color:var(--soft)}",
".rbar{height:6px;border-radius:3px;background:rgba(255,255,255,.1);margin-top:5px;overflow:hidden}.rbar em{display:block;height:100%;border-radius:3px;transition:width .6s}",
".stl{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}.stl li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.05)}.stl small{color:var(--soft);display:block}",
".cg{display:grid;gap:12px;margin-top:16px}@media(min-width:760px){.cg{grid-template-columns:1fr 1fr}}",
".cc{border:1.5px solid #5D5B78;border-radius:20px;padding:18px;background:rgba(255,255,255,.04)}.cc h3{font-size:19px}.cc p{margin:6px 0 0;color:var(--soft);font-size:15px}",
".cc .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.cc .row a{flex:1 1 130px;margin:0}",
".av{width:52px;height:52px;border-radius:26px;display:flex;align-items:center;justify-content:center;font-weight:700;background:var(--mag);margin-bottom:10px}",
".cc.dl{border-color:var(--mag);background:rgba(214,32,110,.12)}@media(min-width:760px){.cc.dl{grid-column:1/-1}}",
".tkt{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:8px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.05)}.tkt small{color:var(--soft);display:block}",
"@media(min-width:720px){.wrap{max-width:900px}nav .t{max-width:760px}body{font-size:18px}.chips{margin-left:0;margin-right:0;padding-left:0;flex-wrap:wrap;overflow:visible}}",
"@media(min-width:1180px){.wrap{max-width:1140px}}"
].join("\n");
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* creative people, drawn in code */
var SK=["#F2C9A0","#C98E62","#8D5A3B","#E8B98F"],HR=["#2B2118","#4A2F1F","#1B1B1B"];
function P(x,y,sk,hr,sh,hj){var st=Math.round(x)%3,g='<g transform="translate('+x+','+y+')"><path d="M-31 74Q-31 44 0 44Q31 44 31 74Z" fill="'+sh+'"/><path d="M-6 44L0 62L6 44" stroke="#F7F6FB" stroke-width="2.4" fill="none" stroke-linejoin="round"/><rect x="-6" y="60" width="12" height="9" rx="2.5" fill="#F7F6FB"/><rect x="-3.5" y="63" width="7" height="2.4" rx="1.2" fill="#D6206E"/><rect x="-5.5" y="30" width="11" height="16" rx="5" fill="'+sk+'"/>';
if(hj)g+='<path d="M-25 16Q-25 -16 0 -16Q25 -16 25 16Q25 40 31 54Q0 64 -31 54Q-25 40 -25 16Z" fill="'+hr+'"/><ellipse cx="0" cy="14" rx="14" ry="17" fill="'+sk+'"/>';
else{if(st===0)g+='<circle cx="0" cy="-3" r="20" fill="'+hr+'"/><circle cx="-17" cy="5" r="8" fill="'+hr+'"/><circle cx="17" cy="5" r="8" fill="'+hr+'"/>';else if(st===1)g+='<circle cx="0" cy="-17" r="8" fill="'+hr+'"/>';
g+='<circle cx="-16" cy="14" r="3" fill="'+sk+'"/><circle cx="16" cy="14" r="3" fill="'+sk+'"/><circle cx="0" cy="13" r="16" fill="'+sk+'"/>';
if(st===0)g+='<path d="M-15 6Q0 -5 15 6Q8 -1 0 -1Q-8 -1 -15 6Z" fill="'+hr+'"/>';else if(st===1)g+='<path d="M-17 9Q-17 -8 0 -8Q17 -8 17 9Q8 2 0 3Q-8 2 -17 9Z" fill="'+hr+'"/><circle cx="-6" cy="14" r="5.6" fill="none" stroke="#1A1838" stroke-width="1.5"/><circle cx="6" cy="14" r="5.6" fill="none" stroke="#1A1838" stroke-width="1.5"/><path d="M-0.4 14h0.8" stroke="#1A1838" stroke-width="1.5"/>';
else g+='<path d="M-17 10Q-16 -10 2 -9Q17 -7 17 8Q10 0 -2 1Q-10 2 -17 10Z" fill="'+hr+'"/><path d="M-16 4Q0 -2 16 4" stroke="#D6206E" stroke-width="3" fill="none" stroke-linecap="round"/>'}
return g+'<circle cx="-11" cy="19" r="3" fill="#D6206E" opacity=".28"/><circle cx="11" cy="19" r="3" fill="#D6206E" opacity=".28"/><circle cx="-5.5" cy="14" r="2" fill="#1A1838"/><circle cx="5.5" cy="14" r="2" fill="#1A1838"/><circle cx="-4.9" cy="13.3" r=".7" fill="#fff"/><circle cx="6.1" cy="13.3" r=".7" fill="#fff"/><path d="M-5 21Q0 26 5 21" stroke="#1A1838" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>'}
function ph(x,y,qr){var s='<g transform="translate('+x+','+y+')"><g class="fl"><rect width="46" height="82" rx="9" fill="#0F0E2D" stroke="#8ED1FC" stroke-width="2"/><rect x="5" y="9" width="36" height="64" rx="4" fill="#F7F6FB"/>';
s+=qr?'<rect x="12" y="22" width="22" height="22" fill="#16143F"/><rect x="16" y="26" width="14" height="14" fill="#F7F6FB"/><rect x="19" y="29" width="8" height="8" fill="#16143F"/><rect x="12" y="52" width="22" height="6" rx="3" fill="#D6206E"/>':'<rect x="12" y="20" width="22" height="5" rx="2" fill="#16143F"/><rect x="12" y="31" width="22" height="5" rx="2" fill="#8ED1FC"/><rect x="12" y="42" width="16" height="5" rx="2" fill="#16143F"/><rect x="12" y="54" width="22" height="8" rx="4" fill="#D6206E"/>';
return s+'</g></g>'}
function pin(x,y,c){return '<g transform="translate('+x+','+y+')"><g class="fl2"><path d="M0 0C-16 0-24 12-24 24C-24 42 0 62 0 62C0 62 24 42 24 24C24 12 16 0 0 0Z" fill="'+c+'"/><circle cy="24" r="9" fill="#F7F6FB"/></g></g>'}
function bub(x,y,w,c){return '<g transform="translate('+x+','+y+')"><g class="fl"><rect width="'+w+'" height="38" rx="14" fill="'+c+'"/><path d="M14 38L8 52L28 38Z" fill="'+c+'"/><circle cx="'+(w/2-14)+'" cy="19" r="3.5" fill="#fff"/><circle cx="'+(w/2)+'" cy="19" r="3.5" fill="#fff"/><circle cx="'+(w/2+14)+'" cy="19" r="3.5" fill="#fff"/></g></g>'}
function doc(x,y,c){return '<g transform="translate('+x+','+y+')"><g class="fl"><rect width="70" height="88" rx="10" fill="#F7F6FB"/><rect x="10" y="14" width="50" height="6" rx="3" fill="'+c+'"/><rect x="10" y="30" width="50" height="5" rx="2.5" fill="#C9C6E6"/><rect x="10" y="42" width="38" height="5" rx="2.5" fill="#C9C6E6"/><rect x="10" y="54" width="46" height="5" rx="2.5" fill="#C9C6E6"/></g></g>'}
function chk(x,y){return '<g transform="translate('+x+','+y+')"><g class="fl2"><circle r="20" fill="#5EE0A0"/><path d="M-9 1L-3 8L10 -7" stroke="#0F0E2D" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>'}
function env(x,y){return '<g transform="translate('+x+','+y+')"><g class="fl"><rect width="76" height="52" rx="8" fill="#F7F6FB"/><path d="M0 6L38 32L76 6" stroke="#D6206E" stroke-width="4" fill="none"/></g></g>'}
function coin(x,y){return '<g transform="translate('+x+','+y+')"><g class="fl2"><circle r="22" fill="#F5C451"/><circle r="16" fill="none" stroke="#D69A1B" stroke-width="3"/><text y="6" text-anchor="middle" font-size="15" font-weight="700" fill="#8A5B00" font-family="Inter,sans-serif">E£</text></g></g>'}
function VB(){return '<ellipse cx="40" cy="48" rx="38" ry="5" fill="#000" opacity=".28"/><path d="M4 16H56V40Q56 43 53 43H7Q4 43 4 40Z" fill="#ECEAF8"/><path d="M4 16L14 7H66L56 16Z" fill="#FFFFFF"/><path d="M56 16L66 7L75 12V40Q75 43 72 43H56Z" fill="#A9A3D3"/><path d="M59 19L66 11.5L72 14.5V26H59Z" fill="#8FD0FA"/><rect x="8" y="19" width="13" height="9" rx="2" fill="#8FD0FA"/><rect x="24" y="19" width="13" height="9" rx="2" fill="#8FD0FA"/><rect x="40" y="19" width="13" height="9" rx="2" fill="#8FD0FA"/><rect x="4" y="31" width="52" height="5" fill="#D6206E"/><path d="M60 13L66 8H14L9 14" stroke="#EDEAFB" stroke-width="1" fill="none"/><circle cx="71" cy="35" r="2.6" fill="#F5C451"/><circle cx="19" cy="43" r="6.5" fill="#0F0E2D"/><circle cx="19" cy="43" r="2.8" fill="#D6206E"/><circle cx="47" cy="43" r="6.5" fill="#0F0E2D"/><circle cx="47" cy="43" r="2.8" fill="#D6206E"/><circle cx="67" cy="43" r="5" fill="#0F0E2D"/><circle cx="67" cy="43" r="2" fill="#D6206E"/>'}
function van(x,y){return '<g transform="translate('+x+','+y+')"><g class="fl2">'+VB()+'</g></g>'}
function art(){var b=VB(),s=document.getElementById("sV"),x=$(".xv");if(s)s.innerHTML='<g transform="translate(6,35) scale(.62)">'+b+'</g>';if(x)x.innerHTML='<g transform="translate(0,44) scale(.58)">'+b+'</g>'}
var SC={
start:function(){return P(78,84,SK[1],"#16143F","#D6206E",1)+ph(150,56,1)+P(278,84,SK[0],HR[0],"#16143F")+'<path d="M206 100H236" stroke="#8ED1FC" stroke-width="3" stroke-dasharray="5 5"/>'},
faq:function(){return P(84,84,SK[3],HR[1],"#16143F")+doc(150,50,"#D6206E")+chk(246,62)+P(300,84,SK[2],"#16143F","#D6206E",1)},
quiz:function(){return P(88,84,SK[0],HR[2],"#D6206E")+doc(158,46,"#16143F")+chk(256,58)+'<path d="M274 100l8 16l18-30" stroke="#F5C451" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
fb:function(){return P(84,84,SK[1],"#16143F","#16143F",1)+bub(128,28,92,"#D6206E")+bub(206,70,92,"#8ED1FC")+P(308,84,SK[0],HR[1],"#D6206E")},
ref:function(){return P(84,84,SK[2],HR[0],"#16143F")+doc(150,50,"#8ED1FC")+coin(256,70)+van(262,102)},
map:function(){return P(80,84,SK[3],"#16143F","#D6206E",1)+pin(168,36,"#D6206E")+pin(238,60,"#8ED1FC")+'<path d="M168 112Q200 130 238 112" stroke="#F7F6FB" stroke-width="3" fill="none" stroke-dasharray="5 6"/>'+P(312,84,SK[1],HR[0],"#16143F")},
con:function(){return P(82,84,SK[0],HR[1],"#16143F")+env(150,48)+ph(246,56,0)+P(320,84,SK[2],"#16143F","#D6206E",1)}
};
function scene(k){return '<div class="ill"><svg viewBox="0 0 360 160" role="img" aria-label="Illustration of Sutherland colleagues" focusable="false"><circle cx="46" cy="118" r="74" fill="#D6206E" opacity=".16"/><circle cx="318" cy="36" r="58" fill="#8ED1FC" opacity=".14"/>'+SC[k]()+'</svg></div>'}

/* QR codes drawn from packed modules */
function qr(n,b64){var raw=atob(b64),bits="",i;for(i=0;i<raw.length;i++)bits+=("00000000"+raw.charCodeAt(i).toString(2)).slice(-8);
var d="",y,x,s;for(y=0;y<n;y++){x=0;while(x<n){if(bits.charAt(y*n+x)==="1"){s=x;while(x<n&&bits.charAt(y*n+x)==="1")x++;d+="M"+s+","+y+"h"+(x-s)+"v1h-"+(x-s)+"z"}else x++}}
return '<svg viewBox="-4 -4 '+(n+8)+' '+(n+8)+'" role="img" aria-label="QR code" shape-rendering="crispEdges"><rect x="-4" y="-4" width="'+(n+8)+'" height="'+(n+8)+'" fill="#fff"/><path d="'+d+'" fill="#16143F"/></svg>'}
var QR={ios:[29,"/npz/BPuUG66wrt12aXbq6OuwXvVB/qqr+AdAwC+HdPnAzD0SuBqwevQbaRzHBYMig/G7P6TjxCXEmvD8WcCQ51p2lMpShUZKC8c+4BPNH/4vuuQUrMRuqPPpddhC+6o5v0EOluv7P9KAA=="],and:[33,"/uw9P8FacJBugAjrt1ds5dujYQLsEpPhB/qqqv4BQsQAt1r0JcyJXtvGnor3fqPxAoA2nTTH4kyjKDnS8uhyzgzsntqf7gByg9bNmPuG1oR8aTb7NcFlIfbcFH1QnO6RJVGqs81S+YBP2MY/tqzqEFvxsfuli/+t1ChQluuvjMkElMS5/pZlDgA="],site:[29,"/gmb/BEAUG6grLt1UZXbrPeuwVfVB/qqr+AXoAC+a1Pmqk38auYaQUElO6P3DEZS54/ELB+pg72jYuN7UGbCzdVjhAFJWLUVKfaF+4B3lH/4XWuQXLMRurPPrdXmyy6oSf0EojOv7X0iAA=="]};
var LINK={ios:"https://apps.apple.com/app/id1567339368",and:"https://play.google.com/store/search?q=SMT%20Employee&c=apps",site:"https://is.gd/sgslogisticsegypt"};
function qc(k,t,s,g){return '<a class="qc" href="'+LINK[k]+'" target="_blank" rel="noopener">'+qr(QR[k][0],QR[k][1])+'<b>'+t+'</b><span>'+s+'</span><u>'+g+'</u></a>'}

/* Policy FAQ: the 13 SOP sections plus the portal terms */
var AR="بدرشين|الخانكة|بدر|قليوب|القليوبية|الحوامدية|أبو النمرس|دجلة بالمز|أكتوبر الجديدة|القلج|أبو زعبل|القناطر الخيرية|أنشاص|بلبيس|التبين|كفر علو|صفط اللبن|العاصمة الإدارية|الخصوص|شبين القناطر|أوسيم|بهتيم|بشتيل|أول سهم|لعبة|دار السلام|كرداسة|عزبة النخل|كفر الجبل|كفر طهرمس|بيجام|منطي|الجبل الأصفر|منشية ناصر|الدويقة|نيو جيزة|المنصورية ترعة الجبل".split("|");
var PF=[
["Purpose and scope",["This policy sets the standard for providing safe, secure and timely transport between home and the office at Sutherland sites in Egypt.","Transport is a business enablement service provided by the Logistics team. It is not a right conferred on employees.","It applies to all eligible employees and serves as a guide for new joiners."]],
["Eligibility",["Brick-and-mortar (B&M) employees up to Level 4.5, and contract or contingent staff, travel free of charge.","Employees must be active and tagged as B&M in SAP SuccessFactors. New hires become eligible once they appear there.","Employees not tagged as B&M are served on a manual request from their program.","Level 5 and above: see section 10, Special cab."]],
["Address and schedule",["Give your full local address with the nearest landmark during induction.","Record your mailing address and mobile number (phone type: Mobile) in SAP SuccessFactors within 48 hours of receiving your credentials.","Transport follows the schedules uploaded in the workforce system for each site’s standard shifts. A shift outside the standard times moves to the next standard shift (for example, 1:45 AM becomes 2:00 AM).","Download the SMT Employee app to see your cab, driver and estimated travel time."]],
["Transport boundaries and restricted areas",["Boundary limits: Cairo 60 km; Alexandria Post Office and Smouha 35 km.","Within the boundary, employees receive home pickup and drop within the applicable time window.","Outside the boundary, pickup and drop are from designated boundary points only, with prior approval from the BU Head and Site BHR Head.","In the restricted areas listed below, employees board at the designated collection point. Door-to-door service is not available there."],AR],
["Pickup",["Pickup and drop run on predefined routes and do not deviate unless the Transport team says so. Times follow Egypt time.","Be ready at your pickup point 15 minutes before the pickup time, and contact your driver at least 15 minutes before the trip starts.","The driver waits 5 minutes at the first point and 1 minute at each later point.","Show your Sutherland ID at boarding. Without it, you may board only if a colleague in the vehicle confirms you are a Sutherland employee.","Confirm boarding by tapping Board in the app or by giving your OTP to the driver. No confirmation counts as a no-show.","No cab is assigned for solo daytime trips at collection points."]],
["Drop-off",["Cabs depart 35 minutes after shift logout. Be at the drop parking 15 minutes before departure. Cabs do not wait past departure time.","Female employees: door-to-door, 24 hours a day.","Male employees: the collection point from 7 AM to 7 PM, and within 1 km of home from 8 PM to 6 AM.","Drop journeys take up to 1 hour 30 minutes within 50 km, and up to 2 hours beyond 50 km.","Employees whose shift is extended use the next available drop."]],
["Cancellations and ad hoc requests",["Cancel a pickup at least 6 hours before shift start, and a drop at least 2 hours before shift end, in the app or by IVR. Reporting managers may also cancel within these windows.","Ad hoc pickups are requested by the reporting manager or SPOC at least 6 hours ahead; ad hoc drops at least 2 hours ahead.","A pickup no-show removes you from that day’s drop roster. Your supervisor must raise an ad hoc drop request in the app at least 2 hours before shift end."]],
["No-show",["A no-show is recorded when an employee does not board, does not cancel in time, or does not confirm boarding.","An automatic email goes to the employee and manager. Raise any concern within 24 hours of the no-show date; disputes go to the Logistics team within 3 working days.","Two no-shows per calendar month carry no penalty.","From the third no-show in a month, a penalty of 100 EGP applies to every no-show that month, including the first two (for example, 3 × 100 = 300 EGP). Transport continues without suspension. Counts reset each month."]],
["Breakdowns and emergency cabs",["If a vehicle breaks down, a replacement is sent as soon as possible. Where none is available, approved commuting costs are reimbursed after hotline confirmation.","Female employees must not take a taxi during the night window.","Emergency cabs are for medical emergencies only, within the transport window and approved by the BU Head. They are not provided for personal trips, stations or airports, a missed pickup, or addresses outside the boundary."]],
["Special cab (Level 5 and above)",["Level 5 and above are not eligible for regular transport.","For airport transfers, local travel or similar business needs, submit a special cab request on the Web Portal with origin, destination, date and time, approved by your supervisor at least 24 hours in advance."]],
["Hotline and complaints",["Hotline "+HOT+": choose your location (1 Alexandria, 2 Cairo), then 1 information, 2 complaints, 3 trip tracking, 4 urgent admin. If all lines are busy, the team calls you back.","Never argue with the driver. Call the hotline on the spot.","Document the case and email it within the next business day, or use the app’s Feedback window. Feedback is answered within 48 hours.","Complaints that do not follow these steps are not considered."]],
["Code of conduct",["No smoking, food or drinks in the vehicle; keep it clean.","Use trip phone numbers only, ask no personal questions, and make no personal requests of drivers.","The Logistics team and vendors are not responsible for items left in vehicles or for trips requested outside your schedule.","Misconduct toward the support team or while using the service is referred to HR within 48 hours, and transport is suspended until the investigation ends."]],
["Service request turnaround times",["Address update: 48 hours. You, in SAP SuccessFactors.","Schedule upload: 48 hours. WFM Scheduling team, in WFM.","Pickup cab cancellation: 6 hours before shift start. You, in the app or by IVR.","Drop cab cancellation: 2 hours before shift end. You, in the app or by IVR.","Temporary facility change: 48 hours. Logistics team, via the transport portal.","Ad hoc pickup: 6 hours. Reporting manager or SPOC.","Ad hoc drop: 2 hours. Reporting manager or SPOC.","Tag geocode: 48 hours. You, in the app after the SuccessFactors address update."]],
["Terms of use and cookies",["This portal is for Sutherland employees using the Egypt transport service.","Your employee ID, name and city are kept in the Logistics team’s sign-in record to support the transport service. The portal has no advertising or tracking cookies.","The portal summarises the transport policy. Where it differs, the official Egypt Logistics SOP and the Logistics team’s latest notice apply."]]
];
function faqBox(){var h=scene("faq")+'<h3>Policy FAQ</h3><p class="lead" style="font-size:16px">All 14 topics of the Egypt transport policy. Tap a topic to open it, or search.</p><input class="fsearch" id="fqS" type="search" placeholder="Search the policy, for example no-show or cancel" aria-label="Search the policy"><div class="fq" id="fqL">';
PF.forEach(function(s,i){h+='<details class="card les"><summary><span>'+(i+1)+". "+E(s[0])+'</span></summary><div class="in"><ul>'+s[1].map(function(p){return "<li>"+E(p)+"</li>"}).join("")+"</ul>"+(s[2]?'<ul class="areas" dir="rtl">'+s[2].map(function(a,j){return "<li>"+(j+1)+" "+E(a)+"</li>"}).join("")+"</ul>":"")+"</div></details>"});
return h+'</div><p class="tg" id="fqN" hidden>No topic matches. Try another word, or call the hotline '+HOT+'.</p>'}

function guide(){
var gC=$("#gC"),ind=$("#sv-ind"),lib=$("#sv-lib");if(!gC||!ind)return;
gC.insertAdjacentHTML("afterbegin",'<button data-s="faq" class="on">Policy FAQ</button>');
var bi=$('[data-s="ind"]',gC);bi.classList.remove("on");bi.textContent="Start your quiz";
var bl=$('[data-s="lib"]',gC);if(bl)bl.textContent="How to start";
ind.classList.remove("on");
var faq=document.createElement("div");faq.className="sv on";faq.id="sv-faq";faq.innerHTML=faqBox();ind.parentNode.insertBefore(faq,ind);
var xp=$("#xp");if(xp){xp.style.display="none";xp.setAttribute("aria-hidden","true")}
var h=$("h2",$("#tL"));if(h){h.textContent="Start your quiz";h.insertAdjacentHTML("beforebegin",scene("quiz"))}
var ld=$("#tL .lead");if(ld)ld.textContent="Open each lesson, then take the ten question quiz. You need 8 to pass.";
var q=$("#tQ");if(q)q.textContent="Start your quiz";
$$("#gC button").forEach(function(b){b.onclick=function(){SUB(b.dataset.s)}});
var fs=$("#fqS");fs.oninput=function(){var t=fs.value.trim().toLowerCase(),n=0;$$("#fqL details").forEach(function(d){var ok=!t||d.textContent.toLowerCase().indexOf(t)>-1;d.style.display=ok?"":"none";if(ok)n++;if(t&&ok)d.open=true;if(!t)d.open=false});$("#fqN").hidden=n>0};
if(lib){var h3=$("h3",lib);if(h3){h3.textContent="How to start";var lead=$(".lead",lib);if(lead)lead.textContent="Scan, install, sign in. Tap a code to open the download.";(lead||h3).insertAdjacentHTML("afterend",scene("start")+'<div class="qrs">'+qc("ios","iPhone","SMT Employee on the App Store","Open the App Store")+qc("and","Android","SMT Employee on Google Play","Open Google Play")+qc("site","This portal","SGS Logistics Egypt","Open the portal")+"</div>")}}
}

/* Feedback tickets and refund */
var CAT={"Routing, Rostering, TAT & Employee Address":["Routing Concern","Roster Cancellation","Pickup Timings","TAT (Roster Updation/Cancellation/ADHOC)","Nodal Point","Employee Address/Pickup Point"],"SMART Transport (Web Portal or Mobile App)":["Smart Portal/Web Portal/Technical","Mobile Application Technical"],"Operational/OTA/OTD":["Delay Departure - Logout","Delay Reporting - Login","Early Reporting - Login","Early Vehicle Move from Point (Pickup only)"],"Communication Channels & Behavior":["Colleague Behavior","Driver/Supervisor Behavior","Escort Marshal Behavior","SMS not Received","OTP not Received","Routine Information","TPT Team Behavior","TPT Team Response","Transport Helpdesk","Incorrect TNC/No Show"],"Vehicle Related":["Vehicle AC not working","Vehicle Capacity","Vehicle Condition","Vehicle GPS not working","Vehicle Speed"],"Safety And Security":["Driver Fatigue or Sleepy","Rude Behaviour","Stopping Midway Unauthorized","OverSpeeding","Rash Driving","Midway Refueling","Unauthorized Personnel On Board the vehicle"],"Others":["Your own subject line"]};
var RQ=[
["When can I ask for a refund?","Use the portal when a cab was late or no cab came. Send the trip within 7 days of the date it happened."],
["My cab broke down on the way.","A replacement cab is sent as soon as possible. If none is available, the commuting cost from the breakdown point to your office or home is reimbursed once the hotline confirms it. Call "+HOT+" at once."],
["My cab is more than 15 minutes late.","Call the hotline, choose your city, then press 3 for trip tracking. After 15 minutes the transport admin validates another cab (Uber access) for you."],
["Can I take a taxi at night?","Female employees must not take a taxi during the night window. Call the hotline and a replacement is arranged."],
["What does not qualify?","Emergency cabs are only for medical emergencies inside the transport window, approved by the BU Head. They are not for personal trips, stations or airports, a missed pickup, or addresses outside the boundary. Logistics and vendors are not responsible for trips requested outside your schedule."],
["What do I need to apply?","The trip date, whether it was a pickup or a drop, the amount in EGP, how you want to be paid, what happened, and up to 3 photos such as a receipt."],
["Where do I follow my request?","Under Your requests, at the bottom of the Refund tab."]
];
var RT=["I called the hotline "+HOT+" when it happened.","I am sending the trip within 7 days.","Only commuting costs the Logistics team approves are reimbursed, after hotline confirmation.","The details I give are true. Misconduct while using the service is referred to HR.","Where this summary differs, the official Egypt Logistics SOP applies."];
function ticketsKey(){return "sgsfb_"+((window.me&&me.id)||"x")}
function ticketList(){try{return JSON.parse(localStorage.getItem(ticketsKey())||"[]")}catch(e){return[]}}
function ticketPaint(){var l=ticketList(),el=$("#pfL");if(!el)return;el.innerHTML=l.length?l.map(function(t){return '<div class="tkt"><div><b>'+E(t.r)+'</b><small>'+E(t.c)+'</small></div><small>'+E(t.d)+'<br>Sent to Logistics</small></div>'}).join(""):'<p class="tg">No tickets from this device yet.</p>'}
function feedback(){var v=$("#v-ref");if(!v)return;var h2=$("h2",v),ld=$(".lead",v),ff=$("#ff"),sec=$(".sec",v);if(!ff)return;
h2.textContent="Feedback";ld.textContent="Tell us what happened. If a cab was late or never came, use the Refund tab.";
var chips=document.createElement("div");chips.className="chips";chips.id="fbC";chips.innerHTML='<button class="on" data-q="pf">Feedback</button><button data-q="pr">Refund</button>';
var pf=document.createElement("div");pf.id="pf";
pf.innerHTML=scene("fb")+'<div class="seg" id="pfT" style="margin-top:14px"><button type="button" class="on" data-v="Suggestion or complaint">Suggestion or complaint</button><button type="button" data-v="Appreciation">Appreciation</button></div>'+
'<label class="f"><span>Category</span><select id="pfC"></select></label><label class="f"><span>Sub category</span><select id="pfS"></select></label>'+
'<label class="f"><span>Comments</span><textarea id="pfM" rows="5" maxlength="4000" placeholder="Tell us what happened, where and when"></textarea><small id="pfN" style="color:var(--soft)">4000 remaining</small></label>'+
'<p class="warn"><b>Happening right now?</b> Call the hotline '+HOT+' first, then send this ticket.</p>'+
'<button class="btn" id="pfX" type="button">Send feedback</button><div class="msg" id="pfG" role="alert"></div><div class="sec"><h3>Your tickets</h3><div id="pfL"></div></div>';
var pr=document.createElement("div");pr.id="pr";pr.style.display="none";
var fq=RQ.map(function(q){return '<details class="card les"><summary><span>'+E(q[0])+'</span></summary><div class="in"><p>'+E(q[1])+'</p></div></details>'}).join("");
pr.innerHTML=scene("ref")+'<h3 style="margin-top:14px">Refund FAQ</h3><div class="fq">'+fq+'</div><div class="gh" id="rtC"><label class="chk"><input type="checkbox" id="rtA"><span>I agree to the refund terms in the Refund FAQ above.</span></label><button class="btn" id="rtB" type="button" disabled>Apply for a refund</button></div>';
v.insertBefore(chips,ff);v.insertBefore(pf,ff);v.insertBefore(pr,ff);pr.appendChild(ff);if(sec)pr.appendChild(sec);ff.style.display="none";
$$("button",chips).forEach(function(b){b.onclick=function(){$$("button",chips).forEach(function(x){x.classList.toggle("on",x===b)});pf.style.display=b.dataset.q==="pf"?"":"none";pr.style.display=b.dataset.q==="pr"?"":"none"}});
var C=$("#pfC"),S=$("#pfS");C.innerHTML='<option value="">Select a category</option>'+Object.keys(CAT).map(function(k){return "<option>"+E(k)+"</option>"}).join("");
S.innerHTML='<option value="">Select a category first</option>';C.onchange=function(){S.innerHTML='<option value="">Select a sub category</option>'+(CAT[C.value]||[]).map(function(k){return "<option>"+E(k)+"</option>"}).join("")};
$$("#pfT button").forEach(function(b){b.onclick=function(){$$("#pfT button").forEach(function(x){x.classList.toggle("on",x===b)})}});
$("#pfM").oninput=function(){$("#pfN").textContent=(4000-this.value.length)+" remaining"};
$("#pfX").onclick=function(){var m=$("#pfG"),b=this,txt=$("#pfM").value.trim(),ty=$("#pfT .on").dataset.v;
if(!window.cr||!cr.login){m.textContent="Sign in first, then send your feedback.";m.className="msg";return}
if(!C.value||!S.value){m.textContent="Choose a category and a sub category.";m.className="msg";return}
if(txt.length<5){m.textContent="Write a few words about what happened.";m.className="msg";return}
var d=new Date(),p=function(n){return String(n).padStart(2,"0")},ref="FB-"+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
var body="[Feedback "+ref+"] "+ty+" | "+C.value+" > "+S.value+"\n"+txt;b.disabled=true;m.textContent="";
api("supportSend",[{login:cr.login,pin:cr.pin,text:body,img:"",after:window.last||0}]).then(function(){b.disabled=false;var l=ticketList();l.unshift({r:ref,c:C.value+" > "+S.value,d:d.toLocaleDateString()});try{localStorage.setItem(ticketsKey(),JSON.stringify(l.slice(0,30)))}catch(e){}
$("#pfM").value="";$("#pfN").textContent="4000 remaining";ticketPaint();m.textContent="Thank you. Ticket "+ref+" is with the Logistics team. Replies arrive in the Help chat, usually within 48 hours.";m.className="msg ok"}).catch(function(x){b.disabled=false;m.textContent=x.message||"Could not send. Try again.";m.className="msg"})};
ticketPaint();
var A=$("#rtA"),B=$("#rtB");A.onchange=function(){B.disabled=!A.checked};
B.onclick=function(){ff.style.display="";var g=$("#fG");if(g){g.checked=true;var lb=g.closest("label");if(lb)lb.style.display="none"}B.style.display="none";$("#rtC").style.opacity=".7";ff.scrollIntoView({behavior:"smooth",block:"start"})}
}

/* Map analysis: Cairo and Alexandria */
var CR=[["#1","Shorouk Gate 2 – Rehab Gate 13 – 1st Settlement",[["El Shorouk Gate 2 – El Nahda Square","الشروق بوابة 2 ميدان النهضة",30.115,31.6,1],["El Rehab – Gate 13","الرحاب بوابة 13",30.066,31.505,1],["1st Settlement – Tagamoa Telephone Exchange","التجمع الأول سنترال التجمع",30.006,31.43,1]]],["#1-1","Madinaty",[["Madinaty – El Haraka Square","ميدان الحركة",30.095,31.635,1]]],["#2","5th & 3rd Settlement",[["El Andalus","الأندلس",29.996,31.46,1],["American University in Cairo","الجامعة الأمريكية",30.0193,31.4999,1],["Concord Plaza","كونكورد بلازا",30.02,31.468,1],["Arabella Roundabout","صينية ارابيلا",30.034,31.468,1],["Al Hamd Mosque","مسجد الحمد",30.03,31.453,1]]],["#3","Obour – 10th of Ramadan",[["El Rowad Roundabout","صينية الرواد",30.215,31.465,0],["Carrefour El Obour","كارفور العبور",30.19,31.47,1]]],["#4","Masr El Gedida – Gesr El Suez",[["El Tagneed – Koshary Hend","التجنيد كشري هند",30.112,31.322,0],["Alf Maskan – Sphinx Roastery","الف مسكن مقلة سفنكس",30.12,31.335,1],["El Hegaz Square","ميدان الحجاز",30.103,31.343,1],["El Arab","العرب",30.1,31.36,0],["El Garage","الجراج",30.095,31.375,0]]],["#5-1","Maadi",[["El Horreya Square","ميدان الحرية",29.9605,31.26,0],["El Gazaer Square","ميدان الجزائر",29.972,31.282,1],["Saqr Quraish","صقر القريش",29.978,31.3,1],["Adidas Stairs (Ring Road)","سلم اديداس",29.988,31.31,0]]],["#5-2","Helwan – 15th of May City",[["El Shohadaa Square","ميدان الشهداء",29.85,31.333,0],["El Maasara Stairs (Ring Road)","سلم المعصره",29.905,31.295,0]]],["#6-1","Haram",[["El Leeby Tunnel – Haram","نفق الليبي هرم",29.995,31.175,0],["El Moneib","المنيب",29.985,31.212,1]]],["#6-2","Omraneya",[["Omraneya Bridge Ramp","طلعة كوبري العمرانية",30.0,31.195,1],["El Bahr El Aazam Ramp","طلعة البحر الأعظم",30.005,31.215,1],["El Huseiniya School","مدرسة الحسينية",30.01,31.205,0]]],["#6-3","Faisal",[["Mahgoub","محجوب",30.005,31.15,0],["El Abyad","الابيض",30.01,31.14,0]]],["#7","October & Hadayek El Ahram",[["El Hosary Square","الحصري",29.973,30.944,1],["Wholesale Market","سوق الجملة",29.95,30.98,0],["El Ferdous","الفردوس",29.975,31.06,0],["Hadayek El Ahram – Horus Gate","حدائق الاهرام بوابة حورس",29.985,31.105,1],["Dar El Diafa – Wahat Rd, Mena Gate","دار الضيافة",29.951313,31.088172,1]]],["#8","Sheikh Zayed",[["Hyper One","هايبر وان",30.065,31.013,1]]],["#9","Shubra El Kheima",[["Shubra – El Khalafawy Signal","شبرا اشارة الخلفاوي",30.097,31.25,1],["Zawya & Hadayek – Koshary El Embrator","الزاوية و الحدايق كشري الأمبراطور",30.09,31.27,0],["Omra Malek El Mango","عمره ملك المانجو",30.09,31.29,0]]],["#10","Mohandessin",[["Balloon Theatre","مسرح البالون",30.053,31.218,1],["Mostafa Mahmoud Mosque","مسجد مصطفى محمود",30.0554,31.2033,1],["Sheraton Tunnel","نفق شيراتون",30.098,31.373,0]]],["#11","Nasr City",[["Rabaa – Green Hotel","رابعة الفندق الأخضر",30.065,31.327,1],["El Borg Restaurant","مطعم البرج",30.06,31.34,0],["API Petroleum Station","ابي للبترول",30.058,31.35,0],["Military Court","المحكمة العسكرية",30.065,31.355,0],["El Zahraa Telephone Exchange","سنترال الزهراء",30.05,31.365,0]]],["#12","Mokattam",[["El Nafoura Square","ميدان النافورة",30.012,31.3,1],["Misr Insurance Club","نادي مصر للتامين",30.017,31.297,1],["El Mafareq Square","ميدان المفارق",30.02,31.306,1],["Middle Plateau – Faculty of Pharmacy","الهضبة الوسطى كلية صيدلة",30.01,31.322,0]]],["#13","El Qawmeya – Ring Road",[["El Qawmeya","القومية",30.08,31.206,0],["El Warraq Exit (Ring Road)","نزلة الوراق",30.11,31.205,1],["Cairo–Alex Desert Rd Exit (Ring Road)","نزلة مصر اسكندرية الصحراوي",30.06,31.075,0],["Basous Exit (Ring Road)","نزلة باسوس",30.155,31.245,1],["El Marg","المرج",30.152,31.336,1],["El Salam – 10th of Ramadan Bus Stop","موقف السلام العاشر",30.17,31.415,0]]],["#14","Old Cairo – El Manial",[["El Malek El Saleh","الملك الصالح",30.017,31.23,1],["Athar El Nabi","اثر النبي",29.998,31.235,1]]],["#15","Shubra El Kheima",[["End of Orabi Bridge","اخر كوبري عرابي",30.125,31.248,0]]]];
var AX=[["A1","El Geish Road (Corniche)","طريق الجيش",31.243,29.972],["A2","Tosson Road","طريق طوسون",31.287,30.048],["A3","El Eisawy","العيسوى",31.268,30.012],["A4","Gamal Abdel Nasser St 1","ش جمال عبد الناصر 1",31.214,29.942],["A5","Gamal Abdel Nasser St 2","ش جمال عبد الناصر 2",31.252,30.0],["A6","Sidi Bishr Qebli","سيدى بشر قبلى",31.253,29.99],["A7","El Asafra Qebli","العصافرة قبلى",31.268,30.002],["A8","Abu Qir St 1","ش ابو قير 1",31.21,29.92],["A9","Abu Qir St 2","ش ابو قير 2",31.232,29.95],["A10","Mostafa Kamel St","ش مصطفى كامل",31.238,29.962],["A11","Scott Road","طريق اسكوت",31.222,29.952],["A12","El Seyouf","السيوف",31.258,30.02],["A13","Mohsen","محسن",31.186,29.93],["A14","Tram line 2","الترام 2",31.243,29.965],["A15","Tram line 1","الترام 1",31.222,29.938],["A16","Bab Sharq","باب شرق",31.198,29.913],["A17","El Attarin","العطارين",31.193,29.902],["A18","Bahary","بحرى",31.207,29.88],["A19","Agami – El Bitash","العجمى البيطاش",31.103,29.77],["A20","Agami – El Hanoville","العجمى الهانوفيل",31.09,29.752],["A21","Agami – Kilo 21","العجمى ال21",31.068,29.7],["A22","El Wardian","الورديان",31.16,29.852],["A23","Karmouz","كرموز",31.185,29.893],["A24","El Hadara El Gedida","الحضرة الجديد",31.196,29.937],["A25","Moharam Bek","محرم بك",31.189,29.918]];
var AO=[["Post Office site","7th floor, Main Post Building, 1 Mahmoud Said St, Mahatet Misr, Shohada Square, Alexandria",31.1941607,29.8844133,"https://maps.app.goo.gl/wG6JqMgXdJa2YB4UA"],["Matajer office","Matajer Mall, 51 Mohamed Fawzy Moaz St, Smouha, Alexandria",31.2117199,29.9395094,"https://maps.app.goo.gl/mx8UoaSUcmfL6NiEA"]];
var NC=CR.reduce(function(a,r){return a+r[2].length},0),NA=AX.length;
var gm=function(la,ln){return "https://www.google.com/maps/search/?api=1&query="+la+","+ln};
function fit(P,W,H,pad){var la=P.map(function(p){return p[0]}),ln=P.map(function(p){return p[1]}),a0=Math.min.apply(0,la),a1=Math.max.apply(0,la),n0=Math.min.apply(0,ln),n1=Math.max.apply(0,ln),k=Math.cos((a0+a1)/2*Math.PI/180),w=(n1-n0)*k||1,h=(a1-a0)||1,s=Math.min((W-2*pad)/w,(H-2*pad)/h),ox=(W-w*s)/2,oy=(H-h*s)/2;return function(p){return [ox+(p[1]-n0)*k*s,oy+(a1-p[0])*s]}}
var hue=function(i){return "hsl("+((i*37)%360)+",85%,62%)"};
function cairoSVG(sel){var W=640,H=460,P=[];CR.forEach(function(r){r[2].forEach(function(s){P.push([s[2],s[3]])})});var f=fit(P,W,H,34),o='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Map of the Cairo pickup points and routes"><rect width="'+W+'" height="'+H+'" fill="#070a1c"/>';
for(var g=1;g<8;g++)o+='<line x1="'+g*80+'" y1="0" x2="'+g*80+'" y2="'+H+'" stroke="#fff" opacity=".04"/>';
CR.forEach(function(r,i){var on=sel===null||sel===i,c=hue(i),pts=r[2].map(function(s){return f([s[2],s[3]])}),op=on?1:.2;
if(pts.length>1)o+='<polyline points="'+pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ")+'" fill="none" stroke="'+c+'" stroke-width="'+(sel===i?3.5:2)+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(sel===i?"":"6 5")+'" opacity="'+op+'"/>';
r[2].forEach(function(s,j){var p=pts[j];o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(sel===i?6.5:5)+'" fill="'+(s[4]?c:"#070a1c")+'" stroke="'+c+'" stroke-width="2" opacity="'+op+'"/>'});
if(on&&pts[0])o+='<text x="'+(pts[0][0]+8).toFixed(1)+'" y="'+(pts[0][1]-8).toFixed(1)+'" fill="#fff" font-size="12" font-weight="700" font-family="Inter,sans-serif" opacity="'+(sel===i?1:.75)+'">'+E(r[0])+'</text>'});
return o+'</svg>'}
function alexSVG(sel){var W=640,H=460,P=AX.map(function(a){return [a[3],a[4]]}).concat(AO.map(function(a){return [a[2],a[3]]})),f=fit(P,W,H,40),o='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Map of the Alexandria pickup routes and offices"><rect width="'+W+'" height="'+H+'" fill="#070a1c"/>';
o+='<path d="M0 0H'+W+'V70Q'+W/2+' 40 0 80Z" fill="#8ED1FC" opacity=".08"/>';
AO.forEach(function(a){var p=f([a[2],a[3]]);o+='<rect x="'+(p[0]-7).toFixed(1)+'" y="'+(p[1]-7).toFixed(1)+'" width="14" height="14" rx="3" fill="#8ED1FC"/><text x="'+(p[0]+11).toFixed(1)+'" y="'+(p[1]+4).toFixed(1)+'" fill="#8ED1FC" font-size="12" font-weight="700" font-family="Inter,sans-serif">'+E(a[0])+'</text>'});
AX.forEach(function(a,i){var p=f([a[3],a[4]]),on=sel===null||sel===i;o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(sel===i?9:6)+'" fill="'+(sel===i?"#fff":"#D6206E")+'" stroke="#D6206E" stroke-width="2" opacity="'+(on?1:.25)+'"/><text x="'+(p[0]+9).toFixed(1)+'" y="'+(p[1]-7).toFixed(1)+'" fill="#fff" font-size="11" font-weight="700" font-family="Inter,sans-serif" opacity="'+(on?.9:.25)+'">'+a[0]+'</text>'});
return o+'</svg>'}
function buildMap(){var v=document.createElement("section");v.className="view";v.id="v-map";
v.innerHTML='<p class="eye">Transport Level Up</p><h2>Our network</h2><p class="lead">Every Sutherland route in Egypt, with its pickup points on the map.</p>'+scene("map")+
'<div class="mstats"><div class="ms"><b>'+CR.length+'</b><span>Cairo routes · '+NC+' pickup points · 60 km</span></div><div class="ms"><b>'+NA+'</b><span>Alexandria routes (A1 to A'+NA+') · 35 km</span></div><div class="ms tot"><b>'+(CR.length+NA)+'</b><span>routes in all Egypt · '+(NC+NA)+' pickup points</span></div></div>'+
'<div class="chips" id="mpC"><button data-c="cai" class="on">Cairo</button><button data-c="alx">Alexandria</button><button data-c="all">All Egypt</button></div><div id="mpB"></div>';
var f=$("footer.sf");f.parentNode.insertBefore(v,f);
var city="cai",sel=null;
function rows(list,bar){return list.map(function(x,i){return '<button class="rb'+(sel===i?" on":"")+'" data-i="'+i+'" type="button"><i style="background:'+x.c+'"></i><span><b>'+E(x.a)+'</b> '+E(x.b)+(bar?'<span class="rbar"><em style="width:'+bar(i)+'%;background:'+x.c+'"></em></span>':"")+'</span><small>'+E(x.n)+'</small></button>'}).join("")}
function stops(arr){return '<ul class="stl">'+arr.map(function(s){return '<li><span>'+E(s[0])+'<small dir="rtl">'+E(s[1])+'</small></span><a href="'+gm(s[2],s[3])+'" target="_blank" rel="noopener">Directions</a></li>'}).join("")+"</ul>"}
function paint(){var B=$("#mpB"),h;
if(city==="cai"){var L=CR.map(function(r,i){return {a:r[0],b:r[1],n:r[2].length+(r[2].length===1?" stop":" stops"),c:hue(i)}});
h='<div class="mgrid"><div class="mbox">'+cairoSVG(sel)+'</div><div><div class="rl">'+rows(L,function(i){return CR[i][2].length/6*100})+'</div></div></div>'+
(sel===null?'<p class="tg" style="margin-top:12px">Tap a route to light it up and see its pickup points. Dashed lines join the points of one route. Hollow dots: exact spot still being confirmed.</p>':'<div class="gh"><b>'+E(CR[sel][0])+" · "+E(CR[sel][1])+'</b><span>'+CR[sel][2].length+" pickup "+(CR[sel][2].length===1?"point":"points")+'</span>'+stops(CR[sel][2])+"</div>")+
'<div class="gh"><b>Cairo TAW office</b><span>64 Banks Center St, New Cairo 1, Cairo</span><p style="margin:10px 0 0"><a href="https://www.google.com/maps/search/?api=1&query=64+Banks+Center+St+New+Cairo" target="_blank" rel="noopener">Directions</a></p></div>'}
else if(city==="alx"){var L2=AX.map(function(a){return {a:a[0],b:a[1],n:"",c:"#D6206E"}});
h='<div class="mgrid"><div class="mbox">'+alexSVG(sel)+'</div><div><div class="rl">'+rows(L2)+'</div></div></div>'+
(sel===null?'<p class="tg" style="margin-top:12px">Alexandria runs '+NA+' routes, A1 to A'+NA+'. Tap one to see where it picks up.</p>':'<div class="gh"><b>'+AX[sel][0]+" · "+E(AX[sel][1])+'</b><span dir="rtl">'+E(AX[sel][2])+'</span><p style="margin:10px 0 0"><a href="'+gm(AX[sel][3],AX[sel][4])+'" target="_blank" rel="noopener">Directions to the pickup area</a></p></div>')+
AO.map(function(a){return '<div class="gh"><b>'+E(a[0])+'</b><span>'+E(a[1])+'</span><p style="margin:10px 0 0"><a href="'+a[4]+'" target="_blank" rel="noopener">Open the office pin</a></p></div>'}).join("")}
else{h='<div class="mgrid"><div><div class="mbox">'+cairoSVG(null)+'</div><p class="tg">Cairo · '+CR.length+' routes · '+NC+' pickup points</p></div><div><div class="mbox">'+alexSVG(null)+'</div><p class="tg">Alexandria · '+NA+' routes</p></div></div>'+
'<div class="gh"><b>All Egypt: '+(CR.length+NA)+' routes</b><span>Cairo '+CR.length+' + Alexandria '+NA+' = '+(CR.length+NA)+' routes. Cairo has '+NC+' pickup points and each Alexandria route has its own pickup area: '+(NC+NA)+' in all.</span></div>'}
B.innerHTML=h+'<p class="tg">Positions are approximate. Use Directions for live navigation.</p>';
$$(".rb",B).forEach(function(b){b.onclick=function(){var i=+b.dataset.i;sel=sel===i?null:i;paint()}})}
$$("#mpC button").forEach(function(b){b.onclick=function(){$$("#mpC button").forEach(function(x){x.classList.toggle("on",x===b)});city=b.dataset.c;sel=null;paint()}});
paint()}

/* Contact */
function buildContact(){var v=document.createElement("section");v.className="view";v.id="v-contact";
var AD=[["Adham Mostafa","AM","adham.mostafa2@sutherlandglobal.com","01003933307"],["Osama Mohammed","OM","osama.mohammed@sutherlandglobal.com","01033374575"]];
v.innerHTML='<p class="eye">Transport Level Up</p><h2>Contact</h2><p class="lead">Write to the Logistics team, or reach an admin directly.</p>'+scene("con")+
'<div class="cg"><div class="cc dl"><h3>Logistics team mailbox</h3><p>The shared Egypt transportation mailbox. Write here about your route, pickup point or any ride.</p><p><b style="color:var(--ink);font-size:17px">'+DL+'</b></p>'+
'<label class="f"><span>Subject</span><select id="ctS"><option>Question about my route</option><option>Change of pickup point</option><option>Cab or driver issue</option><option>Follow-up on my refund</option><option>Something else</option></select></label>'+
'<label class="f"><span>Message</span><textarea id="ctM" rows="4" placeholder="Write your message. Add your route number and date."></textarea></label>'+
'<div class="row"><a class="btn" id="ctW" href="#">Write the email</a><a class="btn s" id="ctK" href="#">Copy the address</a></div><div class="msg" id="ctG" role="status"></div></div>'+
AD.map(function(a){return '<div class="cc"><div class="av">'+a[1]+'</div><h3>'+a[0]+'</h3><p>Logistics Egypt admin</p><p>'+a[2]+'<br>'+a[3]+'</p><div class="row"><a class="btn" href="tel:'+a[3]+'">Call</a><a class="btn s" href="mailto:'+a[2]+'">Email</a></div></div>'}).join("")+
'<div class="cc"><div class="av">24/7</div><h3>Hotline</h3><p>'+HOT+' · 1 Alexandria, 2 Cairo, then 1 information, 2 complaints, 3 trip tracking, 4 urgent admin.</p><div class="row"><a class="btn" href="tel:'+HOT+'">Call the hotline</a></div></div></div>';
var f=$("footer.sf");f.parentNode.insertBefore(v,f);
$("#ctW").onclick=function(e){e.preventDefault();var who=(window.me&&(me.name||me.id))||"";var body=$("#ctM").value+(who?"\n\n"+who:"");location.href="mailto:"+DL+"?subject="+encodeURIComponent($("#ctS").value)+"&body="+encodeURIComponent(body)};
$("#ctK").onclick=function(e){e.preventDefault();var m=$("#ctG");try{navigator.clipboard.writeText(DL).then(function(){m.textContent="Address copied.";m.className="msg ok"})}catch(x){m.textContent=DL;m.className="msg"}}}

/* Bottom bar */
function bar(){var t=$("nav .t");if(!t)return;var ref=$('[data-t="ref"]',t),gd=$('[data-t="guide"]',t);
ref.lastChild.nodeValue="Feedback";ref.querySelector("svg").innerHTML='<path d="M4 7h16v4a2 2 0 000 4v4H4v-4a2 2 0 000-4zM14 7v12"/>';
gd.insertAdjacentHTML("afterend",'<button data-t="map"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z"/></svg>Map</button>');
ref.insertAdjacentHTML("afterend",'<button data-t="contact"><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM4 7l8 6 8-6"/></svg>Contact</button>');
$$("button",t).forEach(function(b){b.onclick=function(){show(b.dataset.t)}})}

/* SPOC guide, SPOC FAQ, employee start steps, GetLayers-style Guide look */
var SPF=[
["Roles and scope",[
["What does a Business SPOC do in Smart Transport?","A Business SPOC manages transport requirements for employees across the business account. This includes employee contact numbers, transport address, collection point, geo-code, adhoc pickup and drop requests, cancellation requests and tracking request status."],
["How is a Business SPOC different from a Manager?","The functionality is identical, only the scope of employees differs. A Manager covers their direct reportees, while a Business SPOC covers the entire business account. Anything a Manager can do for their team, a Business SPOC can do for the wider account."],
["Can employees raise their own adhoc requests?","No. Employees can view their transport requests and raise cancellations, but they cannot raise adhoc requests. Raising and managing adhoc requests is done by Managers and Business SPOCs."],
["Who should employees approach if their transport is not planned?","They should approach their Manager or the Business SPOC. In most cases the issue is an eligibility flag on the employee profile, which the Manager or SPOC can correct in User Management."]]],
["IROZ vs Smart Transport",[
["Which system do I use, IROZ or Smart Transport?","Regular, planned transport requirements go into WFM / IROZ. Smart Transport is used for changes that IROZ can no longer accommodate, additional requirements and adhoc pickup or drop requests. The deciding factor is when the requirement is needed."],
["What is the IROZ cut-off?","IROZ syncs to Smart Transport every Friday at 11:30 PM, and that sync carries the schedule for the following Monday to Sunday. Any requirement known before that cut-off should be captured in IROZ."],
["What is the simple rule to remember?","Next week (Monday to Sunday) goes into IROZ before Friday 11:30 PM. Any current-week change goes through a Smart Transport adhoc request. If it is known before the Friday cut-off, put it in IROZ."],
["How does the schedule reach Smart Transport?","The two systems are connected through an API integration. At the Friday 11:30 PM sync, the IROZ roster flows into Smart Transport, which then carries out route and vehicle planning for the week."]]],
["Employee eligibility and master data",[
["What makes an employee eligible for transport?","Six checks on the employee profile must all be correct and green before the employee is planned for transport: Employee Status, WAH Type, Transport Status, Address and Contact, Geo-code and Pickup Point. If any one of them is not in order, the employee will not be included in trip planning."],
["What do Employee Status and WAH Type mean?","Employee Status must be Active; Inactive means the employee is terminated. WAH Type must be B&M, which indicates transport is applicable; WFH and Hybrid employees are not entitled to transport."],
["What should Transport Status be set to?","Transport Status must be Yes and showing green for the employee to be planned. If the employee uses their own transport, set Transport Status to No. This avoids unnecessary vehicle allocation and incorrect no-show records."],
["Why are the address, geo-code and pickup point so important?","The address and contact number must be updated, the geo-code pin must be set and saved on the map showing green, and the nearest pickup point must be selected and saved. Routing and vehicle planning are driven by these values, so incomplete data means the employee cannot be routed."],
["How quickly does a master-data change take effect?","The SLA is 24 hours. Any change to the employee profile or master data takes 24 hours to reflect in trips. Plan address, geo-code and pickup-point changes well ahead of the travel date."]]],
["Using the system (User Management)",[
["Where do I check an employee's transport set-up?","From the landing page, click User Management in the left menu. On the employee list page, search for the employee and check the six eligibility flags. Click the pen (edit) icon to change anything, which opens the employee edit page and, from there, the map page."],
["What can I change on the employee edit page?","The employee edit page is where you edit the employee and transport status. The Active toggle controls employee status and the Transport indicator shows green for Yes and red for No. Address, contact number and geo-code are also updated here."],
["How do I set the geo-code?","Update the address on the employee edit page first and save it, then click Update Geocode in the top-right menu. On the map page, click the green Update Geocode on Map button, set the pointer to the correct location, click Save on the top right, and then click the green Update button at the bottom. The geo-code must be saved and showing green before the employee can be included in trip planning."],
["How do I set the pickup point and reset a password?","On the map page, select the nearest pickup point from the drop-down and click Save. To reset an employee's password, use the last button next to the pen (edit) icon in User Management."]]],
["Adhoc requests and cut-offs",[
["When should a Business SPOC raise an adhoc request?","Raise an adhoc request for any current-week change, directly in Smart Transport and within the booking and cancellation cut-offs. For any next-week change, update IROZ before Friday 11:30 PM so the change flows into next week's schedule instead."],
["What typically triggers an adhoc request?","The common triggers are a shift swap, a shift timing change, an additional working day, overtime, and any requirement identified after the IROZ cut-off. In short, anything IROZ can no longer accommodate for the current week."],
["What are the booking and cancellation cut-offs?","Adhoc booking must be raised at least 12 hours before a pickup and 2.5 hours before a drop. Cancellations follow the same windows: 12 hours for pickup and 2.5 hours for drop. Requests raised or cancelled outside these windows cannot be honoured reliably."]]],
["Validation rules",[
["What checks happen before a new request is created?","Every new adhoc request is checked against any existing IROZ request and any existing Smart Transport request, the pickup and drop timings are compared, and the cancellation cut-off is checked. The system then decides whether the request is a new requirement, a replacement, a duplicate or an overlapping request, and creates, replaces or rejects it accordingly."],
["What is the minimum gap between requests?","There must be a minimum gap of 12 hours between two pickups and 12 hours between two drops. This applies between two separate requests; a change to an existing trip is treated as a replacement rather than a new request."],
["Why do these validations matter?","They prevent duplicate vehicle allocation, duplicate routing, incorrect no-show reporting, unnecessary transport cost and conflicting transport requirements. Accurate and timely inputs lead to better routing, better vehicle utilisation and a better employee experience."]]],
["Worked examples",[
["A change comes up after the IROZ cut-off. What do I do?","Say the roster was uploaded before the 11:30 PM cut-off and at 1:00 AM, an hour and a half later, a change is identified. IROZ can no longer be edited for that day, so raise an adhoc request in Smart Transport. If you are still within the 12-hour pickup cancellation window, the old request is cancelled or replaced and the new adhoc request becomes active. Do not simply delete the original request once the cut-off has passed, because it may be treated as a cancellation or a no-show."],
["An employee has two shifts on the same day. How is that handled?","Where an employee has two legitimate shifts in one calendar day, for example a 01:00 AM pickup, an 08:00 or 09:00 AM drop and an 11:00 PM second-shift pickup, IROZ may not be able to represent both. Raise an adhoc request in Smart Transport for the additional leg, subject to the cut-off and validation rules. Handle these carefully, because vehicle planning, routing and supplier commitments may already have been made."]]]
];
var SPG=[
["Your role",["A Business SPOC manages employee contact number, transport address, collection point, geo-code, adhoc pickup and drop requests, cancellation requests and request status.","Same capabilities as a Manager, different scope: a Manager covers direct reportees, a Business SPOC covers the entire business account."]],
["IROZ or Smart Transport?",["Next week (Monday to Sunday): put it in WFM / IROZ before Friday 11:30 PM.","Current week change, or anything IROZ can no longer take: raise an adhoc request in Smart Transport.","Any requirement known before the Friday cut-off belongs in IROZ. At 11:30 PM on Friday the roster syncs to Smart Transport for route and vehicle planning."]],
["The six eligibility checks",["Employee Status: Active (Inactive means terminated).","WAH Type: B&M means transport; WFH or Hybrid means no transport.","Transport Status: Yes (green). If the employee uses their own transport, set it to No.","Address and Contact: address and phone number updated.","Geo-code: pin set and saved on the map.","Pickup Point: nearest point selected and saved.","An employee is planned only when all six are correct and green. Review your reportees regularly."]],
["Check and change an employee",["Open User Management in the left menu of the landing page.","Screen 1: search the employee and check the six flags.","Click the pen (edit) icon to change anything (Screens 2 and 3).","Reset password: the last button next to the pen icon.","SLA: any change to the profile or master data takes 24 hours to reflect in trips."]],
["Set the geo-code",["Update the address on the edit screen and save it first.","Click the green Update Geocode on Map button.","The map opens: set the pointer to the correct location.","Click Save on the top right.","Click the green Update button at the bottom.","Select the nearest pickup point from the drop-down and click Save.","The geo-code must be saved and green before the employee can be planned."]],
["Raise an adhoc request",["Current week, any change: raise an adhoc request in Smart Transport within the cut-offs.","Next week, any change: update IROZ before Friday.","Typical triggers: shift swap, shift timing change, additional working day, overtime, a change after the IROZ cut-off.","Cut-offs: pickup 12 hours before trip time, drop 2.5 hours before trip time. Cancellations follow the same windows.","Employees can view requests and cancel, but cannot raise adhoc requests."]],
["Checks before a request is created",["The system checks the existing IROZ request, then the existing Smart Transport request.","It compares pickup and drop timing and checks the cancellation cut-off.","It decides: new requirement, replacement, duplicate or overlapping request, then creates, replaces or rejects.","Minimum gap: 12 hours between two pickups and 12 hours between two drops. A change to an existing trip is a replacement."]],
["Worked examples",["Change after the IROZ cut-off: IROZ is locked for that day, so raise an adhoc request. Inside the 12-hour pickup window the old request is replaced. Do not simply delete it, it may count as a cancellation or no-show.","Two shifts on one day, for example 01:00 AM pickup, 08:00 or 09:00 AM drop and an 11:00 PM pickup: raise an adhoc request for the extra leg."]],
["Quick reference",["IROZ sync: Friday 11:30 PM.","Master-data change: 24 hours to reflect.","Adhoc booking and cancellation: pickup 12 hours, drop 2.5 hours.","Overlap gap: 12 hours between requests.","Employees on their own transport: set Transport Status to No to avoid no-show records."]]
];
function acc(rows,open){return rows.map(function(r,i){return '<details class="card les"'+(open&&i===0?" open":"")+'><summary><span>'+E(r[0])+'</span></summary><div class="in"><ul>'+r[1].map(function(p){return "<li>"+E(p)+"</li>"}).join("")+"</ul></div></details>"}).join("")}
function lyr(){return '<svg class="lyr" viewBox="0 0 120 70" aria-hidden="true" focusable="false"><g class="fl"><path d="M60 8L112 30L60 52L8 30Z" fill="#8ED1FC" opacity=".25"/></g><g class="fl2"><path d="M60 18L112 40L60 62L8 40Z" fill="#D6206E" opacity=".4"/></g><path d="M60 28L112 50L60 72L8 50Z" fill="#16143F" stroke="#8ED1FC" stroke-width="1.5" opacity=".95"/></svg>'}
function ol(a){return "<ol>"+a.map(function(x){return "<li>"+E(x)+"</li>"}).join("")+"</ol>"}
function spoc(){
var gC=$("#gC"),lib=$("#sv-lib");if(!gC||!lib)return;
var gcss=[
"#v-guide .gh,#v-guide details.card{position:relative;border:1px solid rgba(142,209,252,.26);background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-radius:22px;box-shadow:0 1px 0 rgba(255,255,255,.14) inset,0 22px 50px rgba(0,0,0,.34);transition:transform .35s cubic-bezier(.2,.8,.2,1),border-color .3s,box-shadow .35s}",
"#v-guide .gh:hover,#v-guide details.card:hover{transform:translateY(-3px);border-color:rgba(214,32,110,.65);box-shadow:0 1px 0 rgba(255,255,255,.18) inset,0 26px 60px rgba(0,0,0,.42),0 0 38px rgba(214,32,110,.22)}",
"#v-guide details.card[open]{border-color:rgba(142,209,252,.55)}",
"#v-guide summary,#v-guide .chips button{min-height:44px}",
"#v-guide summary:focus-visible,#v-guide .chips button:focus-visible,#v-guide .qc:focus-visible,#v-guide .btn:focus-visible{outline:3px solid var(--sky);outline-offset:3px}",
".ill{position:relative;box-shadow:0 24px 60px rgba(0,0,0,.35),0 0 60px rgba(214,32,110,.14)}",
".ill::after{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.14) 1px,transparent 1.4px);background-size:14px 14px;opacity:.5}",
".lyr{width:84px;height:auto;display:block;margin:6px 0 -4px}",
"#v-guide .les .in ul,#v-guide .les .in ol{margin:8px 0 0;padding-left:20px}#v-guide .les .in li{margin:6px 0}",
".gsec{margin:22px 0 4px;font-size:15px;color:var(--sky);font-weight:700}",
"@media(min-width:900px){#v-guide .fq,#v-guide .sg{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start}#v-guide .fq>details,#v-guide .sg>details{margin-top:0}}"
].join("\n");var s2=document.createElement("style");s2.textContent=gcss;document.head.appendChild(s2);
/* SPOC sections */
var g1=document.createElement("div");g1.className="sv";g1.id="sv-spg";
g1.innerHTML=scene("faq")+lyr()+'<h3>SPOC guide</h3><p class="lead" style="font-size:16px">For Business SPOCs and managers: keep employees eligible and raise adhoc requests in Smart Transport.</p><p style="margin-top:12px"><a class="btn" href="https://se.smarttransport.co.in/ETS/dashboard" target="_blank" rel="noopener">Open Smart Transport (ETS)</a></p><div class="sg" style="margin-top:14px">'+acc(SPG,true)+"</div>";
var g2=document.createElement("div");g2.className="sv";g2.id="sv-spf";
var fh=scene("quiz")+lyr()+'<h3>SPOC FAQ</h3><p class="lead" style="font-size:16px">'+SPF.reduce(function(n,s){return n+s[1].length},0)+' answers from the Business SPOC FAQ, July 2026.</p><input class="fsearch" id="spS" type="search" placeholder="Search, for example geo-code or cut-off" aria-label="Search the SPOC FAQ">';
SPF.forEach(function(s){fh+='<p class="gsec">'+E(s[0])+'</p><div class="fq">'+s[1].map(function(q){return '<details class="card les"><summary><span>'+E(q[0])+'</span></summary><div class="in"><p>'+E(q[1])+"</p></div></details>"}).join("")+"</div>"});
g2.innerHTML=fh+'<p class="tg" id="spN" hidden>No answer matches. Try another word, or write to the Logistics team from the Contact tab.</p>';
lib.parentNode.insertBefore(g1,lib.nextSibling);g1.parentNode.insertBefore(g2,g1.nextSibling);
gC.insertAdjacentHTML("beforeend",'<button data-s="spg">SPOC guide</button><button data-s="spf">SPOC FAQ</button>');
$$("#gC button").forEach(function(b){b.onclick=function(){SUB(b.dataset.s)}});
var sp=$("#spS");sp.oninput=function(){var t=sp.value.trim().toLowerCase(),n=0;$$("#sv-spf details").forEach(function(d){var ok=!t||d.textContent.toLowerCase().indexOf(t)>-1;d.style.display=ok?"":"none";if(ok)n++;d.open=!!t&&ok});$$("#sv-spf .gsec").forEach(function(h){var f=h.nextElementSibling;h.style.display=$$("details",f).some(function(d){return d.style.display!=="none"})?"":"none"});$("#spN").hidden=n>0};
/* How to start: employee and SPOC panes */
var lC=$("#lC");if(lC){
var P=[
["sgn","Sign in",'<p class="tg">Sign in</p><div class="gh"><b>Existing users</b><span>Enter Company ID “SL” followed by your registered mobile number or Employee ID, then your password, and tap Sign In.</span></div><div class="gh"><b>New users</b><span>Tap Forgot Password and enter company ID “SL” with your registered mobile number or Employee ID. You get an OTP; once you enter it you can set your password.</span></div><p class="tg">Tag your geo code (update transport details)</p>'+ol(["Select your office city.","Select your office location.","Search for your address.","Tap Next.","Choose the nearest available point.","Tap Save."])],
["ico","Home screen icons",'<p class="tg">What the icons do</p><div class="gh"><b>Trip Cancellation</b><span>Appears once your trip sheet ID (TSID) is generated.</span></div><div class="gh"><b>IVR</b><span>Appears 60 minutes before pickup, once an active driver is allocated, so you can speak with the driver. It disappears when you board.</span></div><div class="gh"><b>Where is My Cab</b><span>Active 30 minutes before the first pickup of the trip. It disappears once you board.</span></div><div class="gh"><b>Panic Button</b><span>Active from the moment you board until you de-board.</span></div><div class="gh"><b>De-Board</b><span>When you reach your destination, tap De-Board. It is now also in the employee app, not only the driver app.</span></div><div class="gh"><b>Safe Reach Home</b><span>Appears after you de-board. Press it when you are home safe.</span></div><p class="warn"><b>All icons switch on according to their own turnaround time (TAT).</b></p>'],
["rst","Roster, adhoc, feedback",'<p class="tg">View roster history</p>'+ol(["Open the menu.","Select View Roster.","Select the date range.","Select the employee.","Tap search. Records show date by date. Supervisors can pick a team member."])+'<p class="tg">Raise an adhoc request</p>'+ol(["Tap Adhoc.","Fill in the required details.","Select the employee the request is for.","Raise the request."])+'<p class="tg">Cancel an adhoc request</p>'+ol(["Tap Adhoc, then Cancel.","Choose from the list.","Select the employee.","Cancel the request."])+'<div class="gh"><b>Feedback and trip rating</b><span>Use the Feedback tab for suggestions, complaints or appreciation, and pick the category and sub-category. After each trip you are asked to rate it.</span></div><div class="gh"><b>Profile, contact, notifications</b><span>Menu, then Profile for your details. The call icon shows the transport helpdesk number. The bell icon shows your notifications.</span></div>'],
["sps","I am a SPOC",'<p class="tg">Start as a Business SPOC</p>'+ol(["Open Smart Transport and choose User Management in the left menu.","Search each reportee and check the six eligibility flags are green.","Fix any flag with the pen icon: address, geo-code on the map, pickup point.","Plan next week in IROZ before Friday 11:30 PM.","For current-week changes raise an adhoc request: pickup 12 hours ahead, drop 2.5 hours ahead."])+'<p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><a class="btn" href="https://se.smarttransport.co.in/ETS/dashboard" target="_blank" rel="noopener">Open Smart Transport (ETS)</a><a class="btn s" href="#" id="gsg">Open the SPOC guide</a><a class="btn s" href="#" id="gsf">Open the SPOC FAQ</a></p>']];
var holder=$("#lv-ins");P.forEach(function(p,i){var d=document.createElement("div");d.className="lv";d.id="lv-"+p[0];d.innerHTML=p[2];holder.parentNode.insertBefore(d,$("#lv-run"));var b=document.createElement("button");b.dataset.l=p[0];b.textContent=p[1];lC.insertBefore(b,$('[data-l="run"]',lC))});
$$("#lC button").forEach(function(b){b.onclick=function(){$$("#lC button").forEach(function(x){x.classList.toggle("on",x===b)});$$(".lv",lib).forEach(function(v){v.classList.toggle("on",v.id==="lv-"+b.dataset.l)})}});
$("#gsg").onclick=function(e){e.preventDefault();SUB("spg")};$("#gsf").onclick=function(e){e.preventDefault();SUB("spf")}}
/* company ID follows the updated SMT user manual */
var w=document.createTreeWalker($("#v-guide"),NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/\bSE (\+|plus)/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\bSE (\+|plus)/g,"SL $1")}
}


/* Click motion: ripple on press, staggered reveal when a tab opens */
function motion(){
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(rm)return;
var s=document.createElement("style");s.textContent=[
".rip{position:absolute;border-radius:50%;pointer-events:none;background:rgba(255,255,255,.38);transform:scale(0);animation:rip .65s ease-out forwards}",
"@keyframes rip{to{transform:scale(1);opacity:0}}",
"@keyframes tin{from{opacity:0;transform:translateY(16px) scale(.985)}to{opacity:1;transform:none}}",
".tin{animation:tin .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*45ms)}",
"#gC button,nav button,.btn,.rb,.qc,.seg button{position:relative;overflow:hidden}",
"nav button.on svg{animation:navp .5s cubic-bezier(.34,1.56,.64,1)}@keyframes navp{from{transform:scale(.6) translateY(4px)}to{transform:none}}"].join("\n");document.head.appendChild(s);
document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest("#gC button,#lC button,#fbC button,#mpC button,nav button,.btn,.rb,.seg button,.qc");if(!b)return;
var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,x=document.createElement("span");x.className="rip";x.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";b.appendChild(x);setTimeout(function(){x.remove()},700)},true);
function reveal(){var roots=[".view.on",".sv.on",".lv.on","#pf","#pr","#mpB"].map(function(q){return $$(q)}).reduce(function(a,b){return a.concat(b)},[]);
roots.forEach(function(r){if(r.offsetParent===null)return;[].slice.call(r.children).slice(0,14).forEach(function(ch,i){ch.style.setProperty("--i",i);ch.classList.remove("tin");void ch.offsetWidth;ch.classList.add("tin")})})}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#gC button,#lC button,#fbC button,#mpC button,nav button"))setTimeout(reveal,30)},true)}


/* Second bottom bar for the Guide, and new tab shapes */
function subbar(){var gC=$("#gC");if(!gC)return;
var ICO={faq:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",ind:"M9 11l3 3 8-8M20 12v7H4V5h10",jny:"M6 18a2 2 0 100-4 2 2 0 000 4zM18 10a2 2 0 100-4 2 2 0 000 4zM8 16c8 0 2-6 8-6",rid:"M5 16l1.5-5h11L19 16M4 16h16v3H4zM7 19v1M17 19v1",spg:"M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.9",spf:"M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1-1.5 2.2M12 17h.01",lib:"M7 3h10v18H7zM11 18h2",pol:"M4 6h16M4 12h16M4 18h10",com:"M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z",map:"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z"};
var LB={faq:"Policy",ind:"Quiz",jny:"Journey",rid:"How to ride",spg:"SPOC",spf:"SPOC FAQ",lib:"How to start",pol:"Trip rules",com:"Communicate",map:"Inductions"},ORD=["jny","rid","spg","ind","lib","pol","com","map"];
var keys=$$("#gC button").map(function(b){return b.dataset.s});
var s=document.createElement("style");s.textContent=[
"#sbar{position:fixed;left:0;right:0;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 78px);z-index:5;display:flex;justify-content:center;padding:0 14px;pointer-events:none}",
"#sbar[hidden]{display:none}",
"#sbar .sb{pointer-events:auto;display:flex;gap:8px;max-width:760px;width:100%;overflow-x:auto;padding:8px 10px;border-radius:28px;background:rgba(28,24,86,.82);border:1px solid var(--line);-webkit-backdrop-filter:blur(22px) saturate(1.6);backdrop-filter:blur(22px) saturate(1.6);scrollbar-width:none;box-shadow:0 16px 40px rgba(0,0,0,.45)}",
"#sbar .sb::-webkit-scrollbar{display:none}",
"#sbar button{flex:0 0 auto;min-width:76px;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 10px;border:1.5px solid rgba(255,255,255,.14);border-radius:20px;background:rgba(255,255,255,.05);color:var(--soft);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;transition:transform .35s cubic-bezier(.34,1.56,.64,1),background .3s,box-shadow .3s,color .3s}",
"#sbar button svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}",
"#sbar button.on,nav .t button.on{background:linear-gradient(160deg,#D6206E,#7a2a8f);color:#fff;border-color:transparent;box-shadow:0 10px 26px rgba(214,32,110,.55),inset 0 1px 0 rgba(255,255,255,.35);transform:translateY(-4px) scale(1.04)}",
"#sbar button:focus-visible{outline:3px solid var(--sky);outline-offset:2px}",
"nav .t{border-radius:30px;gap:6px;padding:7px}",
"nav .t button{border-radius:20px;min-height:56px}",
"nav .t button svg{width:24px;height:24px}",
"#v-guide{padding-bottom:120px}",
"@media(min-width:720px){#sbar .sb{justify-content:center}#sbar button{min-width:92px}}"].join("\n");document.head.appendChild(s);
var bar=document.createElement("div");bar.id="sbar";bar.hidden=true;var h='<div class="sb">';
ORD.forEach(function(k){if(keys.indexOf(k)<0)return;h+='<button type="button" data-s="'+k+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICO[k]+'"/></svg>'+LB[k]+"</button>"});
bar.innerHTML=h+"</div>";$$("#gC [data-s=\"faq\"],#gC [data-s=\"spf\"]").forEach(function(b){b.style.display="none"});
function mark(k){$$("#sbar button").forEach(function(b){b.classList.toggle("on",b.dataset.s===k)})}
var oS=window.SUB;window.SUB=function(k){oS(k);mark(k);var a=$('#sbar [data-s="'+k+'"]');if(a&&a.scrollIntoView)a.scrollIntoView({inline:"center",block:"nearest"})};
$$("#sbar button").forEach(function(b){b.onclick=function(){SUB(b.dataset.s);window.scrollTo({top:0,behavior:"smooth"})}});
var oh=window.show;window.show=function(t){oh(t);bar.hidden=t!=="guide"};mark("jny")}

/* FAQ moved to Help, SPOC button in main bar, Map opens the Map app */
function relocate(){
var v=$("#v-help"),cH=$("#cH"),f=$("#sv-faq"),sp=$("#sv-spf");if(!v||!cH)return;
var s=document.createElement("style");s.textContent=".hp{display:none}.hp.on{display:block}#hC{margin:10px 0 14px}nav .t button{min-width:0;padding-left:2px;padding-right:2px;font-size:10.5px}";document.head.appendChild(s);
var comp=$(".comp",v),cm=$("#cM"),lead=$(".lead",v);
var pc=document.createElement("div");pc.id="hpC";pc.className="hp on";pc.appendChild(cH);pc.appendChild(comp);pc.appendChild(cm);
var ch=document.createElement("div");ch.className="chips";ch.id="hC";
var P=[["hpC","Message us"],["sv-faq","Policy FAQ"],["sv-spf","SPOC FAQ"]];
ch.innerHTML=P.map(function(p,i){return '<button type="button" data-h="'+p[0]+'"'+(i?"":' class="on"')+">"+p[1]+"</button>"}).join("");
lead.insertAdjacentElement("afterend",ch);ch.insertAdjacentElement("afterend",pc);
[f,sp].forEach(function(e){if(e){e.className="hp";v.appendChild(e)}});
$$("#hC button").forEach(function(b){b.onclick=function(){$$("#hC button").forEach(function(x){x.classList.toggle("on",x===b)});P.forEach(function(p){var e=document.getElementById(p[0]);if(e)e.classList.toggle("on",p[0]===b.dataset.h)})}});
var t=$("nav .t"),mp=$('[data-t="map"]',t),gd=$('[data-t="guide"]',t);
if(mp)mp.onclick=function(){location.href="map.html"};
gd.insertAdjacentHTML("afterend",'<button data-t="spoc"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/></svg>SPOC</button>');
var sb=$('[data-t="spoc"]',t);sb.remove();
sb.onclick=function(){show("guide");SUB("spg");window.scrollTo({top:0,behavior:"smooth"})};
var oS=window.SUB;window.SUB=function(k){oS(k);sb.classList.toggle("on",k==="spg");if(k==="spg")gd.classList.remove("on");else if(!document.getElementById("v-guide").hidden&&document.getElementById("v-guide").classList.contains("on"))gd.classList.add("on")};
SUB("jny")}

/* Guide card grid replaces the second bar; Refund gets its own main-bar button */
function gridnav(){var gC=$("#gC"),g0=$("#v-guide");if(!gC||!g0)return;
var D={jny:["M6 18a2 2 0 100-4 2 2 0 000 4zM18 10a2 2 0 100-4 2 2 0 000 4zM8 16c8 0 2-6 8-6","Journey","6 steps"],rid:["M5 16l1.5-5h11L19 16M4 16h16v3H4zM7 19v1M17 19v1","How to ride","Board safely"],spg:["M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.9","SPOC","For SPOCs"],ind:["M9 11l3 3 8-8M20 12v7H4V5h10","Quiz","10 questions"],lib:["M7 3h10v18H7zM11 18h2","How to start","Get the app"],pol:["M4 6h16M4 12h16M4 18h10","Trip rules","Do and dont"],com:["M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z","Communicate","Talk to us"],map:["M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM10 9v6l5-3z","Inductions","17 sessions"]};
var s=document.createElement("style");s.textContent=[
"#sbar,#gC{display:none!important}",
"#gG{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0 22px}",
"#gG button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:98px;padding:12px 4px;border-radius:24px;border:1.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:var(--soft);font:inherit;font-size:12px;font-weight:600;line-height:1.15;text-align:center;cursor:pointer;transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .3s,background .3s}",
"#gG .ic{width:46px;height:46px;border-radius:16px;display:grid;place-items:center;background:rgba(142,209,252,.14);color:var(--sky);transition:background .3s,color .3s}",
"#gG svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}",
"#gG small{display:none;font-weight:400;opacity:.75;font-size:12px}",
"#gG button.on{background:rgba(214,32,110,.16);border-color:rgba(214,32,110,.7);color:#fff;transform:translateY(-3px);box-shadow:0 12px 30px rgba(214,32,110,.4)}",
"#gG button.on .ic{background:linear-gradient(160deg,#D6206E,#7a2a8f);color:#fff}",
"#gG button:focus-visible{outline:3px solid var(--sky);outline-offset:2px}",
"@media(min-width:720px){#gG{gap:14px}#gG button{min-height:124px;font-size:14px}#gG small{display:block}#gG .ic{width:56px;height:56px}#gG svg{width:30px;height:30px}}"].join("\n");document.head.appendChild(s);
var keys=$$("#gC button").map(function(b){return b.dataset.s}),g=document.createElement("div");g.id="gG";g.setAttribute("role","tablist");
g.innerHTML=Object.keys(D).filter(function(k){return keys.indexOf(k)>-1}).map(function(k){return '<button type="button" data-s="'+k+'"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+D[k][0]+'"/></svg></span>'+D[k][1]+"<small>"+D[k][2]+"</small></button>"}).join("");
gC.insertAdjacentElement("beforebegin",g);
function mk(k){$$("#gG button").forEach(function(b){b.classList.toggle("on",b.dataset.s===k)})}
$$("#gG button").forEach(function(b){b.onclick=function(){SUB(b.dataset.s)}});
var oS=window.SUB;window.SUB=function(k){oS(k);mk(k)};mk("jny");
var t=$("nav .t"),fb=$('[data-t="ref"]',t),cur="fb";if(!fb)return;
fb.insertAdjacentHTML("afterend",'<button data-t="refund"><svg viewBox="0 0 24 24"><path d="M12 21a9 9 0 100-18 9 9 0 000 18zM14.5 9.5c-.6-.8-1.5-1-2.5-1-1.4 0-2.3.7-2.3 1.7 0 2.3 5 1.1 5 3.4 0 1-1 1.8-2.7 1.8-1.1 0-2-.4-2.6-1.2M12 6.5v1.8M12 15.7v1.8"/></svg>Refund</button>');
var rf=$('[data-t="refund"]',t),fc=$("#fbC");if(fc)fc.style.display="none";
function ap(){var h=$("#v-ref h2");if(h)h.textContent=cur==="rf"?"Refund":"Feedback";
$$("#fbC button").forEach(function(b){if(new RegExp("^"+(cur==="rf"?"Refund":"Feedback")).test(b.textContent.trim()))b.click()});
var on=document.getElementById("v-ref").classList.contains("on");fb.classList.toggle("on",on&&cur==="fb");rf.classList.toggle("on",on&&cur==="rf")}
fb.onclick=function(){cur="fb";show("ref");ap()};rf.onclick=function(){cur="rf";show("ref");ap()};
var oh=window.show;window.show=function(x){oh(x);if(x==="ref")ap();else rf.classList.remove("on")};
var st=document.createElement("style");st.textContent="nav .t{overflow-x:auto;scrollbar-width:none}nav .t::-webkit-scrollbar{display:none}nav .t button{flex:1 0 auto;min-width:62px}nav{top:0!important;bottom:auto!important;left:0!important;right:0!important;width:auto!important;max-width:none!important;transform:none!important;padding:0!important;border-radius:0!important;border:0!important;border-bottom:1px solid rgba(255,255,255,.1)!important;background:rgba(10,10,32,.72)!important;-webkit-backdrop-filter:saturate(1.8) blur(20px)!important;backdrop-filter:saturate(1.8) blur(20px)!important;box-shadow:none!important}nav .t{max-width:900px;margin:0 auto;border-radius:0!important;border:0!important;background:none!important;box-shadow:none!important;min-height:68px;padding:6px 0;box-sizing:border-box;align-items:center}nav .t button{border-radius:0!important;background:none!important;box-shadow:none!important;position:relative;transition:opacity .25s}nav .t:hover button:not(:hover){opacity:.55}nav .t button.on::after{content:'';position:absolute;left:20%;right:20%;bottom:0;height:2px;border-radius:2px;background:#D6206E;box-shadow:0 0 12px rgba(214,32,110,.8)}body{padding-top:76px}";document.head.appendChild(st)}


/* Guest mode: browse the platform without signing in; logos go to the main page */
function guestmode(){var b=document.body,nav=$("nav .t"),scn=$("#scn");if(!nav)return;
var s=document.createElement("style");s.textContent=["body.out nav{display:block!important;z-index:60}","body.out [data-t=help],body.out [data-t=ref],body.out [data-t=refund]{display:none!important}","#gstB{margin-top:12px;width:100%}","#gstN{margin:8px 2px 0;font-size:14px;opacity:.8}"].join("\n");document.head.appendChild(s);
var sb=$("#ba");
if(sb){sb.insertAdjacentHTML("afterend",'<button type="button" class="btn g" id="gstB">Continue as a guest</button><p id="gstN">No account needed to read the guide, see the routes map and find our contacts.</p>');
$("#gstB").onclick=function(){b.classList.add("gst");show("guide")}}
if(/[?&]guest=1/.test(location.search)&&b.classList.contains("out"))show(location.hash==="#contact"?"contact":"guide");
var hm=$('[data-t="home"]',nav);
if(hm){hm.onclick=function(){if(b.classList.contains("out"))show("auth");else show("home")};
function lab(){var out=b.classList.contains("out");if(!out&&b.classList.contains("gst"))b.classList.remove("gst");var g=out,w=hm.lastChild;if(w&&w.nodeType===3){var n=g?"Sign in":"Home";if(w.nodeValue!==n)w.nodeValue=n}}
new MutationObserver(lab).observe(b,{attributes:true,attributeFilter:["class"]});lab()}
$$('img[src*="sutherland-logo"]').forEach(function(i){var a=i.closest("a");if(a){a.href="index.html";a.removeAttribute("target");a.removeAttribute("rel")}else{i.style.cursor="pointer";i.onclick=function(){location.href="index.html"}}})}


/* Our offices on the Contact tab: each card opens the real location */
function offices(){var cg=$("#v-contact .cg");if(!cg)return;
var OF=[["Cairo TAW office","64 Banks Center St, New Cairo 1, Cairo","Cairo","https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("64 Banks Center St, New Cairo 1, Cairo, Egypt")],
["Alexandria Matajer office","Matajer Mall, 51 Mohamed Fawzy Moaz St, Smouha, Alexandria","Alexandria","https://maps.app.goo.gl/mx8UoaSUcmfL6NiEA"],
["Alexandria Post Office site","7th floor, Main Post Building, 1 Mahmoud Said St, Mahatet Misr, Shohada Square, Alexandria","Alexandria","https://maps.app.goo.gl/wG6JqMgXdJa2YB4UA"]];
var s=document.createElement("style");s.textContent=[
".ofs{margin:26px 0 8px}.ofs h3{margin:0 0 4px}.ofg{display:grid;gap:14px;grid-template-columns:1fr;margin-top:12px}",
"@media(min-width:720px){.ofg{grid-template-columns:repeat(3,1fr)}}",
".of{position:relative;display:block;overflow:hidden;padding:18px;border-radius:24px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:inherit;text-decoration:none;transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .3s,border-color .3s}",
".of:hover,.of:focus-visible{transform:translateY(-4px);border-color:rgba(214,32,110,.7);box-shadow:0 14px 34px rgba(214,32,110,.3)}",
".of:focus-visible{outline:3px solid var(--sky);outline-offset:2px}",
".of .pn{position:relative;height:84px;margin-bottom:10px;border-radius:16px;background:radial-gradient(circle,rgba(142,209,252,.18) 1.2px,transparent 1.6px) 0 0/12px 12px,rgba(15,14,45,.6);display:grid;place-items:center;overflow:hidden}",
".of .pn i{position:absolute;width:14px;height:14px;border-radius:50%;border:2px solid #D6206E;opacity:0;animation:ofr 2.4s ease-out infinite}.of .pn i+i{animation-delay:1.2s}",
"@keyframes ofr{0%{transform:scale(.4);opacity:.9}100%{transform:scale(5);opacity:0}}",
".of svg.pin{position:relative;width:34px;height:34px;fill:#D6206E;stroke:#fff;stroke-width:1.6;animation:ofb 2.4s ease-in-out infinite}",
"@keyframes ofb{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}",
".of.go svg.pin{animation:ofd .6s cubic-bezier(.34,1.56,.64,1)}@keyframes ofd{0%{transform:translateY(-40px) scale(.6)}100%{transform:none}}",
".of b{display:block;font-size:17px;color:var(--ink)}.of span.ad{display:block;margin:6px 0 12px;font-size:14px;opacity:.8}.of span.go2{font-weight:700;color:var(--sky)}",
"@media(prefers-reduced-motion:reduce){.of .pn i,.of svg.pin{animation:none}}"].join("\n");document.head.appendChild(s);
var h='<div class="ofs"><h3>Our offices</h3><p class="lead" style="font-size:16px">Tap an office to open its real location in Google Maps.</p><div class="ofg">';
OF.forEach(function(x){h+='<a class="of" href="'+x[3]+'" target="_blank" rel="noopener" aria-label="Open '+x[0]+' in Google Maps"><div class="pn"><i></i><i></i><svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.4" fill="#fff" stroke="none"/></svg></div><b>'+x[0]+'</b><span class="ad">'+x[1]+'</span><span class="go2">Open in Google Maps</span></a>'});
cg.insertAdjacentHTML("afterend",h+"</div></div>");
$$(".of").forEach(function(a){a.addEventListener("click",function(){a.classList.remove("go");void a.offsetWidth;a.classList.add("go")})})}

[guide,spoc,feedback,buildMap,buildContact,bar,subbar,relocate,gridnav,guestmode,offices,art,motion].forEach(function(fn){try{fn()}catch(e){console.error("portal2",fn.name,e)}});
})();
