/* SGS Logistics Egypt: moving photo window and gallery beside the employee sign-in.
   Photos: Pexels (free licence, stock models, not Sutherland staff). Each was looked at before use. */
(function () {
"use strict";
var box = document.querySelector("#v-auth"); if (!box) return;
/* photo id, where to keep the crop, title, one line, alt */
var S = [
  ["8866802", "50% 30%", "We are here to help", "Call the Logistics team on 01000094944.", "Four support agents with headsets in a bright office"],
  ["6699529", "74% 40%", "Take your seat", "Be ready at your pickup point on time.", "A smiling passenger sitting on a bright bus, looking at a phone"],
  ["5357606", "60% 40%", "Relax on the way", "Your pickup and drop are planned for you.", "A passenger using a phone in the back seat of a car"],
  ["8867382", "60% 40%", "Learn it together", "Short inductions explain every step.", "Two colleagues with headsets looking at a screen"],
  ["7222316", "50% 30%", "Something wrong on the trip?", "Call the Logistics team straight away.", "A passenger making a phone call in the back seat"],
  ["8204382", "45% 30%", "Change of plan?", "Cancel a pickup at least 6 hours before.", "A smiling support agent with a headset, holding a paper"],
  ["7658431", "35% 50%", "Your week in one place", "See your trips after you sign in.", "Colleagues working on laptops in an office"],
  ["20451108", "50% 25%", "Tell us how it went", "Report a problem within 48 hours.", "Two colleagues talking as they walk through the office"]
];
function px(id, w) { return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + w }
var css = document.createElement("style"); css.textContent = [
".aw{margin:34px 0 0}.aw-f{position:relative;height:430px;border-radius:28px;overflow:hidden;background:#1B1856;box-shadow:0 34px 80px -46px #000;isolation:isolate}",
".aw-f img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;border-radius:0!important;clip-path:none!important;transition:opacity 1s ease}.aw-f img.aw-on{opacity:1}",
"@keyframes awA{from{transform:scale(1.02)}to{transform:scale(1.13) translate(-1.5%,-1.5%)}}@keyframes awB{from{transform:scale(1.13) translate(1.5%,1%)}to{transform:scale(1.02)}}.aw-f img.aw-on,.aw-f img.aw-was{animation:awA 9s linear both}.aw-f img.aw-b.aw-on,.aw-f img.aw-b.aw-was{animation-name:awB}.aw.aw-off .aw-f img{animation-play-state:paused}",
".aw-f::after{content:\"\";position:absolute;inset:35% 0 0;z-index:1;background:linear-gradient(transparent,rgba(12,10,46,.92));pointer-events:none}",
".aw-t{position:absolute;z-index:2;left:26px;right:120px;bottom:26px;color:#fff}.aw-t b{display:block;font-size:clamp(24px,2.6vw,30px);line-height:1.15;letter-spacing:-.02em;text-wrap:balance}.aw-t span{display:block;margin-top:7px;font-size:17px;line-height:1.4;color:#E4E6FF}",
".aw-p{position:absolute;z-index:2;right:22px;bottom:24px;width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.18);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:grid;place-items:center;cursor:pointer}.aw-p svg{width:20px;height:20px;fill:#fff}",
".aw-g{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}.aw-g button{position:relative;padding:0;border:0;height:84px;border-radius:16px;overflow:hidden;cursor:pointer;background:#1B1856}.aw-g img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}.aw-g button:hover img{transform:scale(1.06)}.aw-g button[aria-current=true]{box-shadow:0 0 0 3px #05041A,0 0 0 6px #D6206E}html[data-theme=light] .aw-g button[aria-current=true]{box-shadow:0 0 0 3px #fff,0 0 0 6px #D6206E}.aw button:focus-visible{outline:3px solid #8ED1FC;outline-offset:3px}",
"@media(min-width:1280px){.wrap:has(>#v-auth.on){max-width:1180px}#v-auth.si .aw .aw-f{height:600px}#v-auth.si{min-height:880px}}",
"@media(min-width:900px){#v-auth.si{position:relative;max-width:none;min-height:850px;padding-left:calc(53% + 44px)}#v-auth .aw{position:absolute;left:0;top:10px;width:53%;margin:0}.aw-f{height:560px}.aw-g button{height:88px}}",
"@media(prefers-reduced-motion:reduce){.aw-f img{transition:none;animation:none!important}.aw-g img{transition:none}}"
].join("\n"); document.head.appendChild(css);

var w = document.createElement("div"); w.className = "aw"; w.setAttribute("role", "region"); w.setAttribute("aria-label", "Photo gallery");
w.innerHTML = '<div class="aw-f"><div class="aw-t"><b></b><span></span></div><button type="button" class="aw-p"></button></div><div class="aw-g">' + S.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-label="Show photo ' + (i + 1) + ": " + s[2] + '"><img src="' + px(s[0], 260) + '" alt="" loading="lazy" decoding="async" style="object-position:' + s[1] + '"></button>' }).join("") + "</div>";
box.appendChild(w);
var f = w.querySelector(".aw-f"), t = w.querySelector(".aw-t"), p = w.querySelector(".aw-p"), B = w.querySelectorAll(".aw-g button"), I = [], cur = -1, still = matchMedia("(prefers-reduced-motion: reduce)").matches, run = !still, seen = false, due = 0;
function pic(i) { if (I[i]) return I[i]; var m = new Image(); m.decoding = "async"; m.alt = S[i][4]; m.style.objectPosition = S[i][1]; if (i % 2) m.className = "aw-b"; m.src = px(S[i][0], 1000); f.insertBefore(m, t); return I[i] = m }
function show(i) {
  var m = pic(i); due = Date.now() + 7000;
  function go() { if (cur === i) return; I.forEach(function (x, k) { x.classList.toggle("aw-was", k === cur); x.classList.toggle("aw-on", k === i); x.setAttribute("aria-hidden", k !== i) }); cur = i; t.firstChild.textContent = S[i][2]; t.lastChild.textContent = S[i][3]; B.forEach(function (b, k) { b.setAttribute("aria-current", k === i) }) }
  if (m.complete && m.naturalWidth) go(); else m.onload = go;
}
function mark() { w.classList.toggle("aw-off", !run); p.setAttribute("aria-label", run ? "Pause the photos" : "Play the photos"); p.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (run ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z") + '"/></svg>' }
p.onclick = function () { run = !run; due = Date.now() + 2500; mark() };
w.querySelector(".aw-g").onclick = function (e) { var b = e.target.closest("button"); if (b) show(+b.dataset.i) };
/* swipe the big photo on a phone */
var x0 = null; f.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX }, { passive: true });
f.addEventListener("touchend", function (e) { if (x0 === null || cur < 0) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 44) show((cur + (d < 0 ? 1 : S.length - 1)) % S.length) }, { passive: true });
mark();
new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen && cur < 0) show(0) }, { rootMargin: "200px" }).observe(w);
setInterval(function () { if (run && seen && !document.hidden && cur >= 0 && Date.now() > due) show((cur + 1) % S.length) }, 500);
})();
