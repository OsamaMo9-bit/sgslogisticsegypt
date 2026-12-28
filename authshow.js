/* SGS Logistics Egypt: the employee sign-in gate. The photos fill the page and the sign-in panel sits on them.
   Opening (once per visit): all photos appear as a wall, then the first one grows to fill the page.
   The strip keeps every photo in view; a photo you choose grows out of its small picture.
   Any tap or key ends the opening at once. "Reduce motion" on the device turns the movement off.
   Photos: Pexels (free licence, stock models, not Sutherland staff). Each was looked at before use. */
(function () {
"use strict";
var box = document.querySelector("#v-auth"); if (!box) return;
/* photo id, where to keep the crop, title, one line, alt, height of the crop on a computer (0 top, 100 bottom), move to the right in % so the words do not cover a face */
var S = [
  ["8866802", "50% 30%", "We are here to help", "Call the Logistics team on 01000094944.", "Four support agents with headsets in a bright office", 30, 14],
  ["6699529", "74% 40%", "Take your seat", "Be ready at your pickup point on time.", "A smiling passenger sitting on a bright bus, looking at a phone", 100],
  ["5357606", "60% 40%", "Relax on the way", "Your pickup and drop are planned for you.", "A passenger using a phone in the back seat of a car", 15],
  ["8867382", "60% 40%", "Learn it together", "Short inductions explain every step.", "Two colleagues with headsets looking at a screen"],
  ["7222316", "50% 30%", "Something wrong on the trip?", "Call the Logistics team straight away.", "A passenger making a phone call in the back seat", 42],
  ["8204382", "45% 30%", "Change of plan?", "Cancel a pickup at least 6 hours before.", "A smiling support agent with a headset, holding a paper", 38, 20],
  ["7658431", "35% 50%", "Your week in one place", "See your trips after you sign in.", "Colleagues working on laptops in an office"],
  ["20451108", "50% 25%", "Tell us how it went", "Report a problem within 48 hours.", "Two colleagues talking as they walk through the office", 37, 14]
];
function px(id, w) { return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + w }
var EASE = "cubic-bezier(.32,.72,0,1)", G = "html body:has(#v-auth.on) ", L = "html[data-theme=light] body:has(#v-auth.on) ";
var css = document.createElement("style"); css.textContent = [
/* the photo stage behind the page */
".gt{position:fixed;inset:0;z-index:0;overflow:hidden;background:#0B0A24;opacity:0;visibility:hidden;transition:opacity .5s,visibility .5s;contain:strict}html[data-theme=light] .gt{background:#D9DCE6}" + G + ".gt{opacity:1;visibility:visible}",
".gt-s,.gt-s img,.gt-w{position:absolute;inset:0;width:100%;height:100%}.gt img{object-fit:cover;display:block;max-width:none;border-radius:0!important;clip-path:none!important}.gt-s{overflow:hidden;visibility:hidden}.gt-s.gt-on,.gt-s.gt-was{visibility:visible}.gt-s.gt-on{z-index:2}.gt-s.gt-was{z-index:1}.gt-s .gt-b{filter:blur(34px) saturate(1.15);transform:scale(1.18)}",
"@keyframes gtA{from{transform:scale(1.01)}to{transform:scale(1.09)}}@keyframes gtB{from{transform:scale(1.09)}to{transform:scale(1.01)}}.gt-s .gt-m{transform-origin:40% 40%}.gt-s.gt-on .gt-m,.gt-s.gt-was .gt-m{animation:gtA 11s linear both}.gt-s:nth-child(even) .gt-m{animation-name:gtB!important}.gt.gt-off .gt-m{animation-play-state:paused!important}",
/* shade so the logo, the words and the footer stay readable on any photo */
".gt::after{content:\"\";position:absolute;inset:0;z-index:5;pointer-events:none;background:linear-gradient(rgba(5,4,20,.78),rgba(5,4,20,0) 210px),linear-gradient(0deg,rgba(5,4,20,.86),rgba(5,4,20,.42) 24%,rgba(5,4,20,0) 52%),rgba(5,4,20,.14)}html[data-theme=light] .gt::after{background:linear-gradient(rgba(242,242,247,.95) 70px,rgba(242,242,247,0) 230px),linear-gradient(0deg,rgba(0,0,0,.76),rgba(0,0,0,.36) 24%,rgba(0,0,0,0) 50%)}",
/* the wall of all photos */
".gt-w{z-index:4;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);gap:6px;opacity:0;pointer-events:none;background:inherit}.gt-w img{width:100%;height:100%;min-height:0;min-width:0}@media(max-width:899px){.gt-w{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(4,1fr);gap:4px}}",
/* the panel */
G + "#v-auth.si{display:flex;flex-direction:column;position:relative;margin-top:0!important;padding:26px 24px 28px;isolation:isolate}" + G + "#v-auth.si::before{content:\"\";position:absolute;inset:0;z-index:-1;border-radius:32px;background:rgba(17,15,50,.8);-webkit-backdrop-filter:blur(30px) saturate(1.6);backdrop-filter:blur(30px) saturate(1.6);border:1px solid rgba(255,255,255,.14)}" + L + "#v-auth.si::before{background:rgba(255,255,255,.88);border-color:rgba(255,255,255,.7)}",
G + "#v-auth.si form," + L + "#v-auth.si form{padding:0;background:none;box-shadow:none;border:0;max-width:none}" + G + "#v-auth .si-h{margin:0 0 14px}" + G + "#v-auth .si-h img{width:72px;height:72px;border-radius:18px;box-shadow:none}" + G + "#v-auth .dv{margin-top:22px}",
/* words and strip */
".aw{color:#fff;display:flex;flex-direction:column;justify-content:flex-end}.aw-t b{display:block;font-size:clamp(26px,3.6vw,50px);font-weight:750;line-height:1.06;letter-spacing:-.03em;text-wrap:balance}.aw-t span{display:block;margin-top:8px;font-size:clamp(16px,1.4vw,19px);line-height:1.4;color:rgba(255,255,255,.9)}",
".aw-r{display:flex;align-items:center;gap:10px;margin-top:20px}.aw-p{flex:none;width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.24);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);display:grid;place-items:center;cursor:pointer}.aw-p svg{width:19px;height:19px;fill:#fff}",
".aw-g{flex:1;min-width:0;display:flex;gap:6px}.aw-g button{flex:1 1 0;min-width:0;height:62px;padding:0;border:0;border-radius:13px;overflow:hidden;cursor:pointer;background:rgba(255,255,255,.2);opacity:.78;transition:flex-grow .6s " + EASE + ",opacity .4s,box-shadow .4s}.aw-g img{width:100%;height:100%;object-fit:cover;display:block}.aw-g button:hover{opacity:1}.aw-g button[aria-current=true]{flex-grow:2.1;opacity:1;box-shadow:0 0 0 2.5px #fff}.aw button:focus-visible{outline:3px solid #8ED1FC;outline-offset:4px}",
/* footer on the photo */
G + ".sf{border-top-color:rgba(255,255,255,.26)}" + G + ".sf :is(a,button,small)," + L + ".sf :is(a,button,small)," + L + ".sf .sg a{color:#fff}" + L + ".sf img{filter:none!important}",
/* opening: words and panel come in after the wall */
".gt-in #v-auth.si,.gt-in .aw{opacity:0}#v-auth.si,.aw{transition:opacity .7s " + EASE + "}",
/* phones: a shorter panel, with the logo beside the name and the two buttons in one row */
"@media(max-width:899px){.gt-s .gt-m{height:max(430px,54vh);-webkit-mask-image:linear-gradient(#000 74%,transparent);mask-image:linear-gradient(#000 74%,transparent)}" + G + "#v-auth.si{display:grid;grid-template-columns:auto 1fr;column-gap:14px;align-items:center;margin-top:178px!important;padding:20px 18px 20px}" + G + "#v-auth.si>*:not(.si-h,#aH){grid-column:1/-1}" + G + "#v-auth .si-h{margin:0}" + G + "#v-auth .si-h img{width:50px;height:50px;border-radius:13px}" + G + "#v-auth #aH{text-align:left;font-size:27px!important;margin:0}" + G + "#v-auth #aP{text-align:left;font-size:15px;max-width:none;margin:10px 0 14px}" + G + "#v-auth #fa:not(.hide){display:grid;grid-template-columns:1fr 1fr;gap:12px 10px}" + G + "#v-auth #fa>*{grid-column:1/-1;margin:0}" + G + "#v-auth #fa>.btn{grid-column:auto;padding-left:8px;padding-right:8px;font-size:16px;line-height:1.15}" + G + "#v-auth #fa .msg{min-height:0}" + G + "#v-auth #fa .msg:empty," + G + "#v-auth #gstN{display:none}" + G + "#v-auth #fa :is(.lead,.fg){text-align:left;font-size:14px!important;line-height:1.4}" + G + "#v-auth .dv{margin-top:16px}.aw{position:absolute;left:4px;right:4px;bottom:calc(100% + 16px);height:150px}.aw-r{margin-top:14px;gap:8px}.aw-g{gap:4px}.aw-g button{height:44px;border-radius:9px}.aw-p{width:44px;height:44px}.aw-t b{font-size:27px}.aw-t span{margin-top:4px}.gt::after{background:linear-gradient(rgba(5,4,20,.72),rgba(5,4,20,.12) 180px,rgba(5,4,20,.62) 330px,rgba(5,4,20,.7))}html[data-theme=light] .gt::after{background:linear-gradient(rgba(242,242,247,.95) 60px,rgba(242,242,247,0) 170px),linear-gradient(transparent 130px,rgba(0,0,0,.6) 330px,rgba(0,0,0,.62))}}",
/* computers: a wide, low panel along the bottom, and the whole page fits one screen */
"@media(min-width:900px){html body .wrap:has(>#v-auth.on){display:flex;flex-direction:column;width:100%;max-width:1320px!important;min-height:calc(100dvh - 90px);padding-left:28px!important;padding-right:28px!important;padding-bottom:14px!important}" + G + ".mark{margin-bottom:172px}" + G + "#v-auth.si{display:grid;grid-template-columns:200px minmax(0,1fr);grid-template-rows:auto auto 1fr;column-gap:34px;align-items:start;max-width:none;width:100%;min-height:0;margin:auto 0 0!important;padding:22px 28px}" +
  G + "#v-auth .si-h{grid-area:1/1;text-align:left;margin:0 0 10px}" + G + "#v-auth .si-h img{width:54px;height:54px;border-radius:14px}" + G + "#v-auth #aH{grid-area:2/1;text-align:left;font-size:27px!important;margin:0 0 4px}" + G + "#v-auth #aP{grid-area:3/1;text-align:left;font-size:15px;line-height:1.4;margin:0}" +
  G + "#v-auth form:not(.hide){grid-area:1/2/4/3;display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;align-items:start;width:100%}" + G + "#v-auth form :is(.f,.btn,.lead,.fg,.chk){margin:0}" + G + "#v-auth form .msg{grid-column:1/-1;order:3;min-height:0;margin:0}" + G + "#v-auth form .msg:empty{display:none}" + G + "#v-auth #fa :is(.lead,.fg){order:4;text-align:left;font-size:14px!important;line-height:1.4}" + G + "#v-auth #gstN{display:none}" +
  G + "#v-auth #fr:not(.hide){grid-template-columns:repeat(3,1fr)}" + G + "#v-auth #rW:not(.hide){grid-column:1/-1;display:grid!important;grid-template-columns:1fr 1fr;gap:12px 16px}" + G + "#v-auth #fr .chk{align-self:center}" + G + "#v-auth:has(#fr:not(.hide)) .dv{display:none}" +
  G + "#v-auth .dv{grid-column:1/-1;margin:16px 0 0}" + G + "#v-auth .dv>div{max-width:none}" + G + "#v-auth .dv a{min-height:54px;padding:8px 2px 7px;gap:3px;border-radius:14px}" + G + "#v-auth .dv svg{width:21px;height:21px}" + G + "#v-auth .dv small{display:none}" + G + "#v-auth .dv p{font-size:14px;margin:0 0 6px;text-align:left}" +
  ".aw{position:absolute;left:4px;right:4px;bottom:calc(100% + 20px);pointer-events:none}.aw-t{max-width:460px;text-shadow:0 1px 18px rgba(0,0,0,.5)}.aw-t b{font-size:clamp(28px,2.9vw,42px)}.aw-t span{margin-top:5px}.aw-r{width:440px;margin-top:14px;pointer-events:auto}.aw-g button{height:48px;border-radius:11px}.aw-p{width:44px;height:44px}" +
  ".gt-s .gt-m{object-position:var(--y)!important}.gt-s .gt-r{left:var(--x);-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%);mask-image:linear-gradient(90deg,transparent,#000 22%)}html .gt::after{background:linear-gradient(rgba(5,4,20,.72),rgba(5,4,20,0) 190px),linear-gradient(0deg,rgba(5,4,20,.8),rgba(5,4,20,0) 45%),linear-gradient(75deg,rgba(5,4,20,.72),rgba(5,4,20,0) 46%)}html[data-theme=light] .gt::after{background:linear-gradient(rgba(242,242,247,.95) 70px,rgba(242,242,247,0) 190px),linear-gradient(0deg,rgba(0,0,0,.6),rgba(0,0,0,0) 40%),linear-gradient(75deg,rgba(0,0,0,.62),rgba(0,0,0,0) 46%)}" +
  G + ".sf{display:flex;align-items:center;justify-content:space-between;gap:24px;margin:14px 4px 0;padding:0;border:0}" + G + ".sf :is(.sl,.sg,small,p){margin:0!important}" + G + ".sf img{height:20px}}",
"@media(min-width:1160px){" + G + "#v-auth.si:not(:has(#fr:not(.hide))){grid-template-columns:210px minmax(0,1fr) 230px}" + G + "#v-auth .dv{grid-area:1/3/4/4;margin:0}" + G + "#v-auth .dv>div{grid-template-columns:repeat(3,1fr)}}",
/* one even, see-through top bar over the photo */
G.replace("html ", "html:not([data-theme=light]) ") + "nav{background:rgba(12,10,40,.55)!important;-webkit-backdrop-filter:blur(22px) saturate(1.6);backdrop-filter:blur(22px) saturate(1.6)}" + G.replace("html ", "html:not([data-theme=light]) ") + "nav .t{background:none!important;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}",
"@media(prefers-reduced-motion:reduce){.gt-s .gt-m{animation:none!important}.aw-g button,#v-auth.si,.aw{transition:none}}"
].join("\n"); document.head.appendChild(css);

var st = document.createElement("div"); st.className = "gt"; st.innerHTML = '<div class="gt-w" aria-hidden="true"></div>'; document.body.insertBefore(st, document.body.firstChild);
var w = document.createElement("div"); w.className = "aw"; w.setAttribute("role", "region"); w.setAttribute("aria-label", "Photo gallery");
w.innerHTML = '<div class="aw-t"><b></b><span></span></div><div class="aw-r"><button type="button" class="aw-p"></button><div class="aw-g">' + S.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-label="Show photo ' + (i + 1) + ": " + s[2] + '"><img alt="" decoding="async" style="object-position:' + s[1] + '"></button>' }).join("") + "</div></div>";
box.appendChild(w);
var wall = st.firstChild, t = w.querySelector(".aw-t"), p = w.querySelector(".aw-p"), B = [].slice.call(w.querySelectorAll(".aw-g button")), I = [], cur = -1, ask = -1, still = matchMedia("(prefers-reduced-motion: reduce)").matches, run = !still, begun = false, busy = false, due = 0, BIG = innerWidth * Math.min(devicePixelRatio || 1, 2) > 1000 ? 1600 : 1000, root = document.documentElement;
function shown() { return box.classList.contains("on") && !document.hidden }

function slide(i) {
  if (I[i]) return I[i];
  var d = document.createElement("div"), b = new Image(), m = new Image(); d.className = "gt-s"; d.dataset.i = i; b.className = "gt-b"; m.className = "gt-m"; b.alt = ""; m.alt = S[i][4]; m.decoding = "async";
  b.style.objectPosition = m.style.objectPosition = S[i][1]; m.style.setProperty("--y", "50% " + (S[i][5] || 80) + "%"); if (S[i][6]) { m.classList.add("gt-r"); m.style.setProperty("--x", S[i][6] + "%") } b.src = px(S[i][0], 480); m.src = px(S[i][0], BIG); d.append(b, m); st.appendChild(d); d.pic = m; return I[i] = d;
}
/* bring photo i forward: out of the box "from" when there is one, otherwise a slow fade */
function show(i, from, then) {
  if (i === cur) { due = Date.now() + 8000; return then && then() }
  var d = slide(i), done = false; ask = i; due = Date.now() + 8000;
  function go() {
    if (done || ask !== i) return; done = true; var old = cur; cur = i; due = Date.now() + 8000;
    I.forEach(function (x, k) { x.classList.toggle("gt-was", k === old); x.classList.toggle("gt-on", k === i); x.setAttribute("aria-hidden", k !== i) });
    t.firstChild.textContent = S[i][2]; t.lastChild.textContent = S[i][3]; B.forEach(function (b, k) { b.setAttribute("aria-current", k === i) });
    if (!still && d.animate) {
      if (from) { var r = from.getBoundingClientRect(); d.animate([{ clipPath: "inset(" + r.top + "px " + (innerWidth - r.right) + "px " + (innerHeight - r.bottom) + "px " + r.left + "px round 14px)" }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }], { duration: 950, easing: EASE }) }
      else if (old >= 0) d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1300, easing: "ease-in-out" });
      if (old >= 0) t.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: EASE });
    }
    if (then) then(); setTimeout(function () { if (run) slide((i + 1) % S.length) }, 1500);
  }
  if (d.pic.complete && d.pic.naturalWidth) go(); else { d.pic.onload = go; setTimeout(go, 2500) }
}

/* the wall: every photo appears one after the other, then photo n grows out of its place */
function wallTo(n, first) {
  busy = true; if (!wall.children.length) S.forEach(function (s) { var m = new Image(); m.alt = ""; m.src = px(s[0], 480); m.style.objectPosition = s[1]; wall.appendChild(m) });
  var T = [].slice.call(wall.children), ended = false; slide(n);
  function end() {
    if (ended) return; ended = true; st.style.zIndex = "";
    show(n, T[n], function () { root.classList.remove("gt-in"); I[n].style.zIndex = 6; wall.style.zIndex = 5; setTimeout(function () { wall.style.opacity = 0; wall.style.zIndex = I[n].style.zIndex = ""; busy = false }, 960) });
    setTimeout(function () { root.classList.remove("gt-in") }, 700);
  }
  wallTo.end = end;
  var ready = Promise.all(T.map(function (m) { return m.decode ? m.decode().catch(function () {}) : 0 }));
  Promise.race([ready, new Promise(function (r) { setTimeout(r, 1400) })]).then(function () {
    if (ended) return; wall.style.opacity = 1;
    if (!first) wall.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" });
    T.forEach(function (m, k) { m.animate([{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 750, delay: k * 85, easing: EASE, fill: "backwards" }) });
    setTimeout(end, 85 * 7 + 750 + (first ? 350 : 1100));
  });
}

function mark() { st.classList.toggle("gt-off", !run); p.setAttribute("aria-label", run ? "Pause the photos" : "Play the photos"); p.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (run ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z") + '"/></svg>' }
p.onclick = function () { run = !run; due = Date.now() + 2500; mark() };
w.querySelector(".aw-g").onclick = function (e) { var b = e.target.closest("button"); if (b && !busy) show(+b.dataset.i, b) };
/* swipe over the words on a phone */
var x0 = null; w.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX }, { passive: true });
w.addEventListener("touchend", function (e) { if (x0 === null || cur < 0 || busy) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 44) show((cur + (d < 0 ? 1 : S.length - 1)) % S.length) }, { passive: true });
mark();

function begin() {
  if (begun || !shown()) return; begun = true;
  B.forEach(function (b, i) { b.firstChild.src = px(S[i][0], 480) });
  var was = 0; try { was = sessionStorage.getItem("sgs-gate"); sessionStorage.setItem("sgs-gate", 1) } catch (e) {}
  if (still || was || !st.animate || (navigator.connection && navigator.connection.saveData)) return show(0);
  root.classList.add("gt-in"); wallTo(0, true); setTimeout(function () { root.classList.remove("gt-in") }, 4200);
  function skip() { if (root.classList.contains("gt-in")) { root.classList.remove("gt-in"); wallTo.end() } }
  ["pointerdown", "keydown", "focusin"].forEach(function (n) { addEventListener(n, skip, { once: true, passive: true }) });
}
/* someone already signed in is taken to their page in a moment: do not load photos for them */
var back = 0; try { back = sessionStorage.getItem("sgs") ? 1 : 0 } catch (e) {}
if (back) setTimeout(begin, 2500); else begin();
new MutationObserver(begin).observe(box, { attributes: true, attributeFilter: ["class"] }); document.addEventListener("visibilitychange", begin);
setInterval(function () { if (!run || busy || !shown() || cur < 0 || Date.now() < due) return; var n = (cur + 1) % S.length; if (n) show(n); else wallTo(0) }, 500);
})();
