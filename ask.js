/* SGS Logistics Egypt portal: the Ask tab.
   A searchable, tappable question bank grouped by topic. Every answer repeats a fact that is
   already on this site (Policy FAQ, SPOC guide and FAQ, Refund FAQ, Library, Trip rules).
   If the answer is not here, "Didn't find it?" leads to the Help chat, the internet call and the hotline.
   "Asked most" taps open six common answers, and a "Have a question?" card on Home opens Ask.
   Ask is the first set inside the FAQ tab (Ask, Policy FAQ, SPOC FAQ). Load after portal2.js and faq.js. Colours follow the Sutherland Kit and mode.js day / dark. */
(function () {
"use strict";
if (typeof show !== "function") return;
function q(s, r) { return (r || document).querySelector(s); }
function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
var HOT = "01000094944";

/* topics */
var T = [
  ["pol", "Transport policy", "M4 6h16M4 12h16M4 18h10"],
  ["app", "SMART app", "M7 3h10v18H7zM11 18h2"],
  ["ref", "Refunds", "M12 21a9 9 0 100-18 9 9 0 000 18zM14.5 9.5c-.6-.8-1.5-1-2.5-1-1.4 0-2.3.7-2.3 1.7 0 2.3 5 1.1 5 3.4 0 1-1 1.8-2.7 1.8-1.1 0-2-.4-2.6-1.2M12 6.5v1.8M12 15.7v1.8"],
  ["spoc", "SPOCs", "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"],
  ["cut", "Pickups and cut-offs", "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2"]
];

/* where each answer comes from on this site: [label, how to open it] */
var SRC = {
  faq: ["Policy FAQ", function () { SUB("faq"); }],
  spf: ["SPOC FAQ", function () { SUB("spf"); }],
  spg: ["SPOC guide", function () { show("guide"); SUB("spg"); }],
  lib: ["Library", function () { show("guide"); SUB("lib"); }],
  rul: ["Trip rules", function () { show("guide"); SUB("pol"); }],
  com: ["How to communicate", function () { show("guide"); SUB("com"); }],
  rfq: ["Refund FAQ", function () { var b = q('nav [data-t="refund"]'); if (b && !document.body.classList.contains("out")) b.click(); else show("auth"); }]
};

/* the bank: [topic, question, answer, source, extra search words] */
var B = [
/* Transport policy */
["pol", "Who gets free transport?", "Brick-and-mortar (B&M) employees up to Level 4.5, and contract or contingent staff, travel free of charge. You must be active and tagged as B&M in SAP SuccessFactors. New hires become eligible once they appear there.", "faq", "eligible eligibility free level b&m"],
["pol", "I am Level 5 or above. Can I use the cabs?", "Level 5 and above are not eligible for regular transport. For airport transfers, local travel or similar business needs, submit a special cab request on the Web Portal with origin, destination, date and time, approved by your supervisor at least 24 hours in advance.", "faq", "special cab airport level 5 manager"],
["pol", "I am not tagged as B&M. What happens?", "Employees not tagged as B&M are served on a manual request from their program.", "faq", "wfh hybrid tag manual"],
["pol", "How far from the office does transport go?", "Boundary limits: Cairo 60 km; Alexandria Post Office and Smouha 35 km. Within the boundary you get home pickup and drop. Outside it, pickup and drop are from designated boundary points only, with prior approval from the BU Head and Site BHR Head.", "faq", "boundary distance km limit outside"],
["pol", "I live in a restricted area. Do I get door-to-door?", "No. In the restricted areas listed in the Policy FAQ, employees board at the designated collection point. Door-to-door service is not available there.", "faq", "restricted area collection point door"],
["pol", "Where am I dropped at night?", "Female employees: door-to-door, 24 hours a day. Male employees: the collection point from 7 AM to 7 PM, and within 1 km of home from 8 PM to 6 AM.", "faq", "drop women female male night home"],
["pol", "How long can the drop journey take?", "Up to 1 hour 30 minutes within 50 km, and up to 2 hours beyond 50 km.", "faq", "drop journey time duration long"],
["pol", "What counts as a no-show?", "A no-show is recorded when you do not board, do not cancel in time, or do not confirm boarding. An automatic email goes to you and your manager.", "faq", "no show noshow missed"],
["pol", "Is there a penalty for no-shows?", "Two no-shows per calendar month carry no penalty. From the third no-show in a month, 100 EGP applies to every no-show that month, including the first two (for example, 3 × 100 = 300 EGP). Transport continues without suspension, and counts reset each month.", "faq", "no show penalty fine egp deduction"],
["pol", "How do I dispute a no-show?", "Raise any concern within 24 hours of the no-show date. Disputes go to the Logistics team within 3 working days.", "faq", "no show dispute appeal wrong"],
["pol", "My cab broke down. What now?", "A replacement is sent as soon as possible. Where none is available, approved commuting costs are reimbursed after hotline confirmation, so call " + HOT + " at once.", "faq", "breakdown broke down replacement"],
["pol", "When can I get an emergency cab?", "For medical emergencies only, within the transport window and approved by the BU Head. Emergency cabs are not provided for personal trips, stations or airports, a missed pickup, or addresses outside the boundary.", "faq", "emergency medical hospital"],
["pol", "What is not allowed in the car?", "No smoking, food or drinks, and keep the car clean. Use trip phone numbers only, ask no personal questions, and make no personal requests of drivers.", "rul", "rules smoking food drink conduct phone"],
["pol", "I left something in the car.", "The vendor and Logistics teams are not responsible for items left in the vehicle.", "rul", "lost item forgot bag phone"],
["pol", "I disagree with the driver. What should I do?", "Don't argue. Call the hotline on the spot and let the team handle it.", "rul", "driver argue fight disagreement behaviour"],
["pol", "How do I make a complaint?", "Call the hotline " + HOT + ", then document the case and email it within the next business day, or use the Feedback window in the SMART Transport app. Feedback is answered within 48 hours. Complaints that do not follow these steps are not considered.", "faq", "complaint report feedback 48 hours"],
["pol", "What happens after misconduct?", "Misconduct toward the support team, or while using the service, is referred to HR within 48 hours, and your transport is on hold until the investigation ends.", "rul", "misconduct hr suspended behaviour"],
["pol", "How does the hotline menu work?", "Call " + HOT + ". Press 1 for Alexandria or 2 for Cairo, then 1 for questions and information, 2 for complaints and recommendations, 3 for trip tracking, 4 for urgent matters with a transport admin. If all lines are busy, the team calls you back.", "com", "hotline ivr call phone number press menu"],
["pol", "How do I change my home address?", "Record your mailing address and mobile number (phone type: Mobile) in SAP SuccessFactors; the address update takes 48 hours. Then tag your location in the app with Tag Geocode, which also takes 48 hours.", "faq", "address move house change geocode location"],
["pol", "My shift starts at an odd time. Which cab do I get?", "Transport follows the standard shifts uploaded for each site. A shift outside the standard times moves to the next standard shift, for example 1:45 AM becomes 2:00 AM.", "faq", "shift time schedule standard"],

/* SMART app */
["app", "How do I get the SMT Employee app?", "Android: Google Play. iPhone: App Store. Or scan the codes in the Guide, under How to start.", "lib", "download install app store google play iphone android"],
["app", "How do I sign in to the app?", "User ID: SE plus your mobile number or employee ID. Password: your employee ID. Change your password after your first login.", "lib", "login sign in user id password"],
["app", "I forgot my app password.", "On the sign-in screen, tap Forgot Password. To change it later, open the Menu and tap Change Password.", "lib", "forgot reset password change"],
["app", "Why can't I see any trips in the app?", "Trips show only when you are active as B&M in SAP SuccessFactors. If your transport is not planned, ask your Manager or Business SPOC: usually an eligibility flag on your profile needs fixing.", "lib", "no trips missing empty not planned"],
["app", "Where do I see my cab, driver and pickup time?", "In My Routes, tap + for today's cab, driver and pickup time. Pull down to refresh if the driver changes.", "lib", "my routes driver cab car pickup time"],
["app", "How do I confirm I boarded?", "Tap Board in the app, or give your OTP to the driver. No confirmation counts as a no-show.", "lib", "board boarding otp confirm"],
["app", "How do I rate a trip?", "Tap the stars, add a comment and Submit. Follow it in Menu, Feedback Details.", "lib", "rate rating stars feedback"],
["app", "Where is my roster?", "Self roster shows your schedule. Managers see their team's roster by date.", "lib", "roster schedule shift"],
["app", "How do I set my facility or trip mode?", "Use Travel Preference in the menu to set your facility and trip mode by date.", "lib", "travel preference facility mode office"],
["app", "I forgot my PIN for this site.", "Message the Logistics team in the Help tab, or call " + HOT + ". Never share your PIN.", "lib", "pin portal site forgot"],

/* Refunds */
["ref", "When can I ask for a refund?", "When a cab was late or no cab came. Send the trip within 7 days of the date it happened, from the Refund tab.", "rfq", "refund money back late no cab 7 days"],
["ref", "What do I need to apply for a refund?", "The trip date, whether it was a pickup or a drop, the amount in EGP, how you want to be paid, what happened, and up to 3 photos such as a receipt.", "rfq", "refund apply form receipt photo"],
["ref", "How is a refund paid?", "Choose InstaPay (address or linked mobile), Vodafone Cash, or Bank card. For a bank card you give the bank name and the last 4 digits of the card only.", "rfq", "refund payment instapay vodafone cash bank card"],
["ref", "What are the refund terms?", "Call the hotline " + HOT + " when it happens and send the trip within 7 days. Only commuting costs the Logistics team approves are reimbursed, after hotline confirmation. The details you give must be true.", "rfq", "refund terms conditions rules"],
["ref", "My cab is more than 15 minutes late.", "Call the hotline, choose your city, then press 3 for trip tracking. After 15 minutes the transport admin validates another cab (Uber access) for you.", "rfq", "late delay uber 15 minutes tracking"],
["ref", "Can I take a taxi at night?", "Female employees must not take a taxi during the night window. Call the hotline and a replacement is arranged.", "rfq", "taxi night female women"],
["ref", "What does not qualify for a refund?", "Emergency cabs are only for medical emergencies inside the transport window, approved by the BU Head; not for personal trips, stations or airports, a missed pickup, or addresses outside the boundary. Logistics and vendors are not responsible for trips requested outside your schedule.", "rfq", "refund rejected not qualify outside schedule"],
["ref", "Where do I follow my refund request?", "Under Your requests, at the bottom of the Refund tab.", "rfq", "refund status track follow"],

/* SPOCs */
["spoc", "What does a Business SPOC do?", "A Business SPOC manages employee contact number, transport address, collection point, geo-code, adhoc pickup and drop requests, cancellation requests and request status, in Smart Transport.", "spg", "spoc role business smart transport"],
["spoc", "How is a SPOC different from a Manager?", "The functions are the same; the scope differs. A Manager covers direct reportees, a Business SPOC covers the entire business account.", "spf", "spoc manager difference scope"],
["spoc", "Can employees raise their own adhoc requests?", "No. Employees can view their requests and cancel, but adhoc requests are raised by Managers and Business SPOCs.", "spf", "adhoc employee raise request"],
["spoc", "What are the six eligibility checks?", "Employee Status: Active. WAH Type: B&M (WFH or Hybrid means no transport). Transport Status: Yes. Address and Contact updated. Geo-code set and saved. Pickup Point selected and saved. An employee is planned only when all six are correct and green.", "spg", "eligibility checks flags green planned"],
["spoc", "How do I set an employee's geo-code?", "Update and save the address on the edit screen. Click the green Update Geocode on Map button, set the pointer, click Save on the top right, then the green Update button at the bottom. Select the nearest pickup point from the drop-down and click Save.", "spg", "geocode geo-code map pin pickup point"],
["spoc", "How fast does a profile change reach trips?", "Any change to the profile or master data takes 24 hours to reflect in trips.", "spg", "sla master data 24 hours profile"],
["spoc", "An employee uses their own transport.", "Set their Transport Status to No. This avoids vehicle allocation and incorrect no-show records.", "spg", "own transport car status no"],
["spoc", "How do I reset an employee's password?", "In User Management, use the last button next to the pen (edit) icon.", "spg", "reset password user management"],
["spoc", "An employee has two shifts on the same day.", "Raise an adhoc request in Smart Transport for the extra leg, within the cut-off and validation rules.", "spg", "two shifts double same day"],
["spoc", "Where do I open Smart Transport?", "From the SPOC guide in this portal: tap Open Smart Transport (ETS).", "spg", "ets smart transport link open"],

/* Pickups and cut-offs */
["cut", "When should I be at my pickup point?", "Be ready 15 minutes before the pickup time, and call your driver at least 15 minutes before the trip starts.", "faq", "pickup ready early 15 minutes"],
["cut", "How long will the driver wait?", "5 minutes at the first point and 1 minute at each later point.", "faq", "driver wait waiting minutes"],
["cut", "I forgot my Sutherland ID.", "You may board only if a colleague in the vehicle confirms you are a Sutherland employee.", "faq", "id card badge forgot"],
["cut", "When do drop cabs leave?", "35 minutes after shift logout. Be at the drop parking 15 minutes before departure. Cabs do not wait past departure time.", "faq", "drop leave departure logout parking"],
["cut", "What are the cancellation cut-offs?", "Cancel a pickup at least 6 hours before your shift starts, and a drop at least 2 hours before it ends, in the app (Route Cancellation) or by IVR.", "faq", "cancel cancellation cut-off 6 hours 2 hours"],
["cut", "How early must an adhoc trip be booked?", "Your Manager or SPOC raises it: an adhoc pickup at least 6 hours ahead, an adhoc drop at least 2 hours ahead.", "faq", "adhoc extra trip book overtime"],
["cut", "I missed my pickup. Do I still get a drop?", "A pickup no-show removes you from that day's drop roster. Your supervisor must raise an adhoc drop request in the app at least 2 hours before shift end.", "faq", "missed pickup drop roster no show"],
["cut", "My shift was extended.", "Employees whose shift is extended use the next available drop.", "faq", "extended overtime late shift drop"],
["cut", "What is the IROZ cut-off?", "Friday at 11:30 PM. That sync carries the schedule for the following Monday to Sunday. Anything known before then goes in IROZ; current-week changes go through a Smart Transport adhoc request.", "spf", "iroz wfm friday weekly cut-off"],
["cut", "What gap is needed between two requests?", "At least 6 hours between two pickups and 6 hours between two drops. A change to an existing trip counts as a replacement.", "spf", "gap overlap 6 hours between"],
["cut", "Is there a cab for a solo daytime trip?", "No cab is assigned for solo daytime trips at collection points.", "faq", "solo alone daytime collection point"],
["cut", "How long do requests take?", "Address update, schedule upload, temporary facility change and tag geocode: 48 hours each. Pickup cancellation: 6 hours before shift start. Drop cancellation: 2 hours before shift end. Adhoc pickup: 6 hours. Adhoc drop: 2 hours.", "faq", "turnaround tat how long sla"]
];

/* styles: Sutherland Kit, dark by default, day mode follows mode.js */
var css = [
"#v-faq{--ak-navy:#16143F;--ak-deep:#0F0E2D;--ak-mag:#D6206E;--ak-sky:#8ED1FC;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}",
"#v-faq .ak-hd{position:relative;overflow:hidden;margin:4px 0 18px;padding:22px 20px;border-radius:26px;background:linear-gradient(140deg,var(--ak-navy) 0%,var(--ak-deep) 70%);border:1px solid rgba(142,209,252,.22);box-shadow:0 22px 50px -24px rgba(0,0,0,.7)}",
"#v-faq .ak-hd::after{content:'';position:absolute;right:-60px;top:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(214,32,110,.55),transparent 70%);pointer-events:none}",
"#v-faq .ak-hd .eye{color:var(--ak-sky)}",
"#v-faq .ak-hd h3{color:#fff;font-size:22px}",
"#v-faq .ak-hd .lead{color:#C9C6E6;font-size:17px}",
"#v-faq .ak-sw{position:relative;margin-top:16px}",
"#v-faq .ak-sw svg{position:absolute;left:16px;top:50%;width:20px;height:20px;margin-top:-10px;fill:none;stroke:var(--ak-sky);stroke-width:2;stroke-linecap:round;pointer-events:none}",
"#v-faq #akS{padding-left:46px;min-height:52px;background:rgba(255,255,255,.08);border-color:rgba(142,209,252,.35);color:#fff}",
"#v-faq #akS::placeholder{color:#A9A6CF}",
"#v-faq #akS:focus{border-color:var(--ak-sky);box-shadow:0 0 0 4px rgba(142,209,252,.22)}",
"#v-faq .ak-c{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -22px 6px;padding:4px 22px 8px}",
"#v-faq .ak-c::-webkit-scrollbar{display:none}",
"#v-faq .ak-c button{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid rgba(142,209,252,.3);background:rgba(255,255,255,.05);color:var(--ink);font-family:inherit;font-weight:600;font-size:14px;line-height:1;cursor:pointer;transition:background .2s,border-color .2s,transform .25s cubic-bezier(.34,1.56,.64,1)}",
"#v-faq .ak-c button svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
"#v-faq .ak-c button i{font-style:normal;font-weight:700;font-size:12px;opacity:.7}",
"#v-faq .ak-c button[aria-pressed=true]{background:var(--ak-mag);border-color:var(--ak-mag);color:#fff}",
"#v-faq .ak-c button[aria-pressed=true] i{opacity:.9}",
"#v-faq .ak-c button:active{transform:scale(.95)}",
"#v-faq .ak-n{margin:4px 2px 0;font-size:14px;color:var(--soft)}",
"#v-faq .ak-g{margin-top:20px}",
"#v-faq .ak-g h3{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:17px;color:var(--ink)}",
"#v-faq .ak-g h3 span{display:grid;place-items:center;width:32px;height:32px;border-radius:11px;background:rgba(142,209,252,.14);color:var(--ak-sky)}",
"#v-faq .ak-g h3 svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
"#v-faq .ak-l{display:grid;gap:10px}",
"#v-faq .ak-q{border-radius:20px;border:1px solid rgba(142,209,252,.22);background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02));transition:border-color .25s,box-shadow .25s}",
"#v-faq .ak-q[open]{border-color:rgba(214,32,110,.7);box-shadow:0 14px 34px -18px rgba(214,32,110,.55)}",
"#v-faq .ak-q summary{list-style:none;display:flex;align-items:center;gap:12px;min-height:56px;padding:14px 16px;cursor:pointer;font-weight:600;font-size:16px;line-height:1.3;border-radius:20px}",
"#v-faq .ak-q summary::-webkit-details-marker{display:none}",
"#v-faq .ak-q summary b{flex:1;font-weight:600}",
"#v-faq .ak-q summary::after{content:'';flex:none;width:9px;height:9px;border-right:2px solid var(--ak-sky);border-bottom:2px solid var(--ak-sky);transform:rotate(45deg) translate(-2px,-2px);transition:transform .25s}",
"#v-faq .ak-q[open] summary::after{transform:rotate(225deg) translate(-2px,-2px)}",
"#v-faq .ak-q summary:focus-visible,#v-faq .ak-c button:focus-visible,#v-faq .ak-a button:focus-visible,#v-faq .ak-x a:focus-visible,#v-faq .ak-x button:focus-visible{outline:3px solid var(--ak-sky);outline-offset:2px}",
"#v-faq .ak-a{padding:0 16px 16px;color:var(--soft);font-size:16px;line-height:1.5}",
"#v-faq .ak-a p{margin:0}",
"#v-faq .ak-a button{display:inline-flex;align-items:center;gap:6px;margin-top:10px;min-height:36px;padding:0 12px;border-radius:999px;border:1px solid rgba(142,209,252,.35);background:transparent;color:var(--ak-sky);font-family:inherit;font-weight:600;font-size:13px;line-height:1;cursor:pointer}",
"#v-faq .ak-a button svg{flex:none;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
"#v-faq .ak-a button{white-space:nowrap;width:auto;max-width:100%}",
"#v-faq mark{background:rgba(214,32,110,.35);color:inherit;border-radius:4px;padding:0 2px}",
"#v-faq .ak-e{margin-top:18px;padding:18px;border-radius:20px;border:1px dashed rgba(142,209,252,.4);color:var(--soft);text-align:center}",
"#v-faq .ak-x{margin-top:26px;padding:20px;border-radius:26px;background:linear-gradient(150deg,var(--ak-navy),var(--ak-deep));border:1px solid rgba(214,32,110,.45);color:#fff}",
"#v-faq .ak-x h3{color:#fff;font-size:20px}",
"#v-faq .ak-x p{color:#C9C6E6;font-size:15px;margin-top:6px}",
"#v-faq .ak-xb{display:grid;gap:10px;margin-top:14px}",
"#v-faq .ak-xb a,#v-faq .ak-xb button{display:flex;align-items:center;gap:12px;min-height:56px;padding:10px 16px;border-radius:18px;border:1px solid rgba(142,209,252,.28);background:rgba(255,255,255,.06);color:#fff;font-family:inherit;font-weight:600;font-size:16px;line-height:1.2;text-align:left;text-decoration:none;cursor:pointer;transition:transform .25s cubic-bezier(.34,1.56,.64,1),border-color .2s}",
"#v-faq .ak-xb a:hover,#v-faq .ak-xb button:hover{border-color:var(--ak-mag);transform:translateY(-2px)}",
"#v-faq .ak-xb span.i{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--ak-mag)}",
"#v-faq .ak-xb span.i.s{background:var(--ak-sky);color:var(--ak-navy)}",
"#v-faq .ak-xb svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
"#v-faq .ak-xb small{display:block;font-weight:400;font-size:13px;color:#C9C6E6;margin-top:3px}",
"#v-faq .ak-xb [hidden]{display:none}",
"@media(min-width:720px){#v-faq .ak-xb{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}#v-faq .ak-xb a,#v-faq .ak-xb button{flex-direction:column;align-items:flex-start;min-height:120px;padding:16px}}",
".ak-pulse{animation:akp 1.6s ease-out 2}@keyframes akp{0%{box-shadow:0 0 0 0 rgba(214,32,110,.7)}100%{box-shadow:0 0 0 18px rgba(214,32,110,0)}}",
"@media(prefers-reduced-motion:reduce){#v-faq *{transition:none!important}.ak-pulse{animation:none}}",
/* day mode: navy text on white cards; the header and the help panel stay navy as brand blocks */
"html[data-theme=light] #v-faq .ak-c button{border-color:rgba(22,20,63,.28);background:#fff;color:#16143F}",
"html[data-theme=light] #v-faq .ak-c button[aria-pressed=true]{background:#D6206E;border-color:#D6206E;color:#fff}",
"html[data-theme=light] #v-faq .ak-q{background:#fff;border-color:rgba(22,20,63,.14);box-shadow:0 10px 30px -22px rgba(22,20,63,.35)}",
"html[data-theme=light] #v-faq .ak-q[open]{border-color:#D6206E}",
"html[data-theme=light] #v-faq .ak-q summary{color:#16143F}",
"html[data-theme=light] #v-faq .ak-q summary::after{border-color:#0B6AA8}",
"html[data-theme=light] #v-faq .ak-a{color:#3E3C63}",
"html[data-theme=light] #v-faq .ak-a button{color:#0B6AA8;border-color:rgba(11,106,168,.4)}",
"html[data-theme=light] #v-faq .ak-g h3{color:#16143F}",
"html[data-theme=light] #v-faq .ak-g h3 span{background:rgba(11,106,168,.1);color:#0B6AA8}",
"html[data-theme=light] #v-faq mark{background:rgba(214,32,110,.18)}",
"html[data-theme=light] #v-faq .ak-e{border-color:rgba(22,20,63,.25);color:#55537A}",
"html[data-theme=light] #v-faq .ak-n{color:#55537A}"
].join("\n");
var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

/* icons */
function ico(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
var I = {
  find: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  chat: ico("M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z"),
  call: ico("M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"),
  wifi: ico("M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M2 9a15 15 0 0120 0M12 19.5h.01"),
  key: ico("M15 7a4 4 0 11-3.9 4.9L3 20v-3h3v-3h3l2.1-2.1A4 4 0 0115 7z"),
  go: ico("M5 12h14M13 6l6 6-6 6")
};

/* Ask lives inside the FAQ tab (faq.js), as the first of its sets: Ask | Policy FAQ | SPOC FAQ */
var v = q("#v-faq"), fc = v && q("#fC", v), pf = q("#sv-faq"), sf = q("#sv-spf"); if (!v || !fc || !pf || !sf) return;
var chips = '<button type="button" data-k="" aria-pressed="true">All <i>' + B.length + "</i></button>" +
  T.map(function (t) { var n = B.filter(function (b) { return b[0] === t[0]; }).length; return '<button type="button" data-k="' + t[0] + '" aria-pressed="false">' + ico(t[2]) + esc(t[1]) + " <i>" + n + "</i></button>"; }).join("");
var pane = document.createElement("div"); pane.className = "hp"; pane.id = "sv-ask"; pane.setAttribute("role", "tabpanel");
pane.innerHTML =
  '<div class="ak-hd"><h3>Ask a question</h3><p class="lead">Type a question or tap a topic. Every answer comes from this site.</p>' +
  '<div class="ak-sw">' + I.find + '<input id="akS" type="search" autocomplete="off" enterkeyhint="search" placeholder="Try no-show or refund" aria-label="Search the questions" aria-controls="akR"></div></div>' +
  '<div class="ak-c" role="group" aria-label="Topics">' + chips + "</div>" +
  '<p class="ak-n" id="akN" aria-live="polite"></p><div id="akR"></div>' +
  '<p class="ak-e" id="akE" hidden>Nothing matches yet. Try a shorter word, pick another topic, or ask us below.</p>';
fc.insertAdjacentElement("afterend", pane);
/* "Didn't find it?" sits under all three sets */
var xp = document.createElement("div"); xp.className = "ak-x"; xp.id = "akX";
xp.innerHTML = '<h3>Didn\u2019t find it?</h3><p>Ask the Logistics team. Reports get a response within 48 hours at most; for anything urgent, call.</p><div class="ak-xb">' +
  '<button type="button" id="akM" data-in="1"><span class="i">' + I.chat + "</span><span>Message the team<small>Chat in the Help tab</small></span></button>" +
  '<button type="button" id="akV" data-in="1"><span class="i">' + I.wifi + "</span><span>Internet call<small>Free over Wi-Fi or data, from Help</small></span></button>" +
  '<button type="button" id="akI" data-out="1" hidden><span class="i">' + I.key + "</span><span>Sign in to chat or call<small>Help is for signed-in employees</small></span></button>" +
  '<a id="akH" href="tel:' + HOT + '"><span class="i s">' + I.call + "</span><span>Call the hotline<small>" + HOT + ": 1 Alexandria, 2 Cairo</small></span></a>" +
  "</div>";
v.appendChild(xp);
var ld = q(".lead", v); if (ld) ld.textContent = "Ask a question, or open the full Policy FAQ and SPOC FAQ.";

/* search */
var S = q("#akS", v), R = q("#akR", v), N = q("#akN", v), EM = q("#akE", v), topic = "", P = null;
function norm(s) { return String(s).toLowerCase().replace(/[\u2019']/g, "").replace(/[-_]/g, " "); }
function words(s) { return norm(s).split(/\s+/).filter(Boolean); }
B.forEach(function (b) { b.hay = norm([b[1], b[2], b[4], SRC[b[3]][0]].join(" ")); });
function mark(text, ws) {
  var h = esc(text); if (!ws.length) return h;
  var re = new RegExp("(" + ws.map(function (w) { return esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).sort(function (a, b) { return b.length - a.length; }).join("|") + ")", "gi");
  /* only outside tags and entities: split on them */
  return h.split(/(<[^>]*>|&[a-z#0-9]+;)/i).map(function (p, i) { return i % 2 ? p : p.replace(re, "<mark>$1</mark>"); }).join("");
}
function render() {
  var ws = words(S.value), n = 0, h = "";
  function hit(b) { return (!topic || b[0] === topic) && ws.every(function (w) { return b.hay.indexOf(w) > -1; }); }
  var total = B.filter(hit).length;
  T.forEach(function (t) {
    if (topic && topic !== t[0]) return;
    var rows = B.filter(function (b) { return b[0] === t[0] && hit(b); });
    if (!rows.length) return; n += rows.length;
    h += '<div class="ak-g"><h3><span>' + ico(t[2]) + "</span>" + esc(t[1]) + '</h3><div class="ak-l">' + rows.map(function (b) {
      var open = ws.length && total <= 3 ? " open" : "";
      return '<details class="ak-q"' + open + '><summary><b>' + mark(b[1], ws) + '</b></summary><div class="ak-a"><p>' + mark(b[2], ws) + '</p><button type="button" data-src="' + b[3] + '">From the ' + esc(SRC[b[3]][0]) + " " + I.go + "</button></div></details>";
    }).join("") + "</div></div>";
  });
  R.innerHTML = h;
  EM.hidden = n > 0;
  var tn = topic ? T.filter(function (t) { return t[0] === topic; })[0][1] : "";
  N.textContent = n ? (n + (n === 1 ? " answer" : " answers") + (tn ? " in " + tn : "") + (ws.length ? " for \u201c" + S.value.trim() + "\u201d" : "")) : "No answers found.";
  if (P) P.hidden = !!(ws.length || topic);
}
var tmr; S.addEventListener("input", function () { clearTimeout(tmr); tmr = setTimeout(render, 90); });
S.addEventListener("keydown", function (e) { if (e.key === "Escape") { S.value = ""; render(); } });
qa(".ak-c button", v).forEach(function (b) {
  b.addEventListener("click", function () {
    topic = b.dataset.k;
    qa(".ak-c button", v).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    render();
  });
});
R.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-src]"); if (!b) return;
  var s = SRC[b.dataset.src]; if (s) { s[1](); window.scrollTo({ top: 0 }); }
});
/* only one card open at a time keeps the list short on a phone */
R.addEventListener("toggle", function (e) {
  if (!e.target.open || S.value.trim()) return;
  qa("details.ak-q[open]", R).forEach(function (d) { if (d !== e.target) d.open = false; });
}, true);

/* Didn't find it? */
function toHelp(after) {
  show("help");
  setTimeout(function () { window.scrollTo({ top: 0 }); after(); }, 60);
}
q("#akM", v).onclick = function () {
  toHelp(function () { var t = q("#cT"); if (t) { t.scrollIntoView({ block: "center" }); t.focus({ preventScroll: true }); } });
};
q("#akV", v).onclick = function () {
  toHelp(function () {
    var c = q(".pc-card"), g = q("#pcGo"); if (!c) return;
    c.scrollIntoView({ block: "center" }); c.classList.remove("ak-pulse"); void c.offsetWidth; c.classList.add("ak-pulse");
    if (g) g.focus({ preventScroll: true });
  });
};
q("#akI", v).onclick = function () { show("auth"); };
function who() {
  var out = document.body.classList.contains("out");
  qa("[data-in]", v).forEach(function (b) { b.hidden = out; });
  qa("[data-out]", v).forEach(function (b) { b.hidden = !out; });
}
new MutationObserver(who).observe(document.body, { attributes: true, attributeFilter: ["class"] }); who();

/* the Ask chip, first in the FAQ tab's set picker */
var cb = document.createElement("button"); cb.type = "button"; cb.setAttribute("role", "tab"); cb.dataset.f = "sv-ask"; cb.textContent = "Ask";
fc.insertBefore(cb, fc.firstChild);
function askOn() {
  qa("button", fc).forEach(function (b) { var on = b === cb; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
  pf.classList.remove("on"); sf.classList.remove("on"); pane.classList.add("on");
}
cb.onclick = askOn;
/* faq.js's own picker shows the Policy or SPOC set: then Ask steps aside */
var mo = new MutationObserver(function () { if (pf.classList.contains("on") || sf.classList.contains("on")) pane.classList.remove("on"); });
mo.observe(pf, { attributes: true, attributeFilter: ["class"] }); mo.observe(sf, { attributes: true, attributeFilter: ["class"] });
if (!/^#faq/.test(location.hash)) askOn();

/* older links to an "ask" tab open the FAQ tab on Ask */
var oShow = window.show;
window.show = function (x) { if (x === "ask") { oShow("faq"); askOn(); window.scrollTo({ top: 0 }); return; } oShow(x); };

/* "Asked most": six common questions, one tap opens the answer (shown before any search or topic) */
var POP = ["My cab is more than 15 minutes late.", "What are the cancellation cut-offs?", "Is there a penalty for no-shows?", "When can I ask for a refund?", "I forgot my app password.", "Who gets free transport?"]
  .filter(function (t) { return B.some(function (b) { return b[1] === t; }); });
if (POP.length) {
  P = document.createElement("div"); P.className = "ak-p"; P.id = "akP";
  P.innerHTML = '<p class="ak-ph">Asked most</p><div class="ak-pp">' + POP.map(function (t) { return '<button type="button" data-q="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") + "</div>";
  q(".ak-c", pane).insertAdjacentElement("afterend", P);
  P.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button[data-q]"); if (!b) return;
    var d = qa("details.ak-q", R).filter(function (x) { var s = q("summary", x); return s && s.textContent === b.dataset.q; })[0]; if (!d) return;
    d.open = true;
    try { d.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (x) { d.scrollIntoView(); }
    var su = q("summary", d); if (su) su.focus({ preventScroll: true });
  });
}
/* "Have a question?" card on Home opens Ask with the search box ready */
var hs = q("#v-home .stats");
if (hs && !q("#akHm")) {
  var hm = document.createElement("button"); hm.type = "button"; hm.className = "ak-hm"; hm.id = "akHm";
  hm.innerHTML = '<span class="i">' + I.find + '</span><span><b>Have a question?</b><small>Search ' + B.length + " quick answers</small></span>" + I.go;
  hm.onclick = function () { show("ask"); setTimeout(function () { S.focus(); }, 350); };
  hs.insertAdjacentElement("beforebegin", hm);
}
var st2 = document.createElement("style"); st2.textContent = [
"#v-faq .ak-p{margin:6px 0 4px}",
"#v-faq .ak-ph{margin:0 2px 8px;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--soft)}",
"#v-faq .ak-pp{display:flex;flex-wrap:wrap;gap:8px}",
"#v-faq .ak-pp button{min-height:44px;padding:10px 14px;border-radius:16px;border:1.5px solid rgba(142,209,252,.3);background:rgba(255,255,255,.05);color:var(--ink);font:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer;transition:transform .3s cubic-bezier(.34,1.56,.64,1),border-color .2s}",
"#v-faq .ak-pp button:hover{border-color:#D6206E}",
"#v-faq .ak-pp button:active{transform:scale(.96)}",
"#v-faq .ak-pp button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
".ak-hm{display:flex;align-items:center;gap:14px;width:100%;margin:18px 0 0;min-height:64px;padding:12px 16px;border-radius:22px;border:1px solid rgba(142,209,252,.3);background:linear-gradient(140deg,#16143F,#0F0E2D);color:#fff;font:inherit;text-align:left;cursor:pointer;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}",
".ak-hm:active{transform:scale(.98)}",
".ak-hm:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}",
".ak-hm .i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#D6206E}",
".ak-hm svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".ak-hm>span:nth-child(2){flex:1;display:grid;gap:2px}",
".ak-hm b{font-size:17px;font-weight:700}",
".ak-hm small{font-size:14px;color:#C9C6E6}",
".ak-hm>svg{opacity:.7}",
"html[data-theme=light] #v-faq .ak-pp button{border-color:rgba(22,20,63,.28);background:#fff;color:#16143F;box-shadow:0 10px 26px -20px rgba(22,20,63,.4)}",
"html[data-theme=light] #v-faq .ak-pp button:focus-visible{outline-color:#D6206E}",
"html[data-theme=light] .ak-hm:focus-visible{outline-color:#D6206E}",
"@media(prefers-reduced-motion:reduce){#v-faq .ak-pp button,.ak-hm{transition:none}}"
].join("\n"); document.head.appendChild(st2);

render();
/* deep links: #ask, or #ask=words to open with a search */
var m = /^#ask(?:=(.*))?$/.exec(location.hash);
if (m) { if (m[1]) { try { S.value = decodeURIComponent(m[1]); } catch (e) { S.value = m[1]; } render(); } show("ask"); }
window.SGSAsk = { bank: B, topics: T };
})();
