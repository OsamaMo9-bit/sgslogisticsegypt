/* SGS Logistics Egypt portal, How to start: the topic tabs become tidy tiles that open a popup of swipeable slides.
   Everything shown is read from the page's own text, so editing the page updates the slides. */
(function () {
"use strict";
var lib = document.querySelector("#sv-lib"), chips = document.querySelector("#lC");
if (!lib || !chips || !window.HTMLDialogElement) return;
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e }
function ic(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>' }

var ICON = {
  ins: "M12 3v12M7 10l5 5 5-5M5 21h14", sgn: "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3",
  ico: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z", rst: "M5 5h14v16H5zM5 10h14M9 3v4M15 3v4M9 14h6",
  sps: "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8",
  run: "M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2", pin: "M5 11h14v10H5zM8 11V7a4 4 0 018 0v4",
  use: "M3 5h18v14H3zM3 9h18M7 7h.01", "new": "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"
};
/* the real SMART app signs, shown on the slides that talk about them */
var SIGN = { "Trip Cancellation": "cancel", "IVR": "call", "Where is My Cab": "cab", "Panic Button": "sos", "De-Board": "deboard", "Safe Reach Home": "home", "Press Board": "board", "Route Cancellation": "cancel" };

/* read each tab: one slide per tip, one per numbered list */
function copy(node) {
  var c = node.cloneNode(true);
  [c].concat([].slice.call(c.querySelectorAll("*"))).forEach(function (n) {
    if (n.id) { var id = n.id; n.removeAttribute("id"); n.addEventListener("click", function (e) { var o = document.getElementById(id); if (o) { e.preventDefault(); dlg.close(); o.click() } }) }
  });
  return c;
}
var topics = [].slice.call(chips.querySelectorAll("button[data-l]")).map(function (b) {
  var key = b.dataset.l, box = document.getElementById("lv-" + key); if (!box) return null;
  var slides = [], part = "";
  [].slice.call(box.children).forEach(function (n) {
    if (n.matches("p.tg")) { part = n.textContent.trim(); return }
    if (n.matches(".gh")) {
      var h = n.querySelector("b"), t = n.querySelector("span");
      slides.push({ part: part, head: h ? h.textContent.trim().replace(/^\d+\.\s*/, "") : "", body: t ? [copy(t)] : [] }); return;
    }
    if (n.matches("ol,ul")) { slides.push({ part: "", head: part, body: [copy(n)] }); return }
    if (n.matches(".warn")) { slides.push({ part: "", head: "Good to know", body: [copy(n)], warn: true }); return }
    /* buttons belong to the tip before them */
    if (slides.length) slides[slides.length - 1].body.push(copy(n)); else slides.push({ part: part, head: b.textContent.trim(), body: [copy(n)] });
  });
  return { key: key, name: b.textContent.trim(), slides: slides };
}).filter(function (t) { return t && t.slides.length });
if (!topics.length) return;

var css = el("style"); css.textContent = [
"#lC,#sv-lib>.lv{display:none!important}",
".stx{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:18px}",
"@media(max-width:620px){.stx{grid-template-columns:repeat(2,minmax(0,1fr))}.stx button:last-child:nth-child(odd){grid-column:1/-1}}",
".stx button{display:flex;align-items:center;gap:12px;min-height:72px;padding:12px 14px;border-radius:18px;border:1px solid rgba(255,255,255,.14);background:#12122f;color:#F7F6FB;font:600 16px/1.25 Inter,system-ui,sans-serif;text-align:left;cursor:pointer;transition:border-color .2s,background .2s}",
".stx button:hover{border-color:#8ED1FC;background:#191945}",
".stx i{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:rgba(142,209,252,.13);color:#8ED1FC}",
".stx .seen i{background:rgba(31,209,75,.14);color:#5EE0A0}",
".stx svg,.sd svg.i,.sd button svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
".stx small{display:block;margin-top:2px;font-size:13px;font-weight:500;color:#C9C6E6}",
".stx button:focus-visible,.sd :focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}.sd .rail:focus-visible{outline:0}.sd{color-scheme:dark}",
".sd .sd-rd svg{display:block;flex:none;stroke:#F7F6FB!important}",
"dialog.sd{width:min(760px,calc(100vw - 24px));max-width:none;height:min(600px,calc(100dvh - 24px));max-height:none;margin:auto;padding:0;border:1px solid rgba(255,255,255,.16);border-radius:28px;background:#14133a;color:#F7F6FB;overflow:hidden;font-family:Inter,system-ui,sans-serif}",
"dialog.sd[open]{display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;animation:sdin .38s cubic-bezier(.2,.9,.2,1)}",
"dialog.sd::backdrop{background:rgba(4,5,16,.72);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}",
"@keyframes sdin{from{transform:translateY(40px) scale(.97);opacity:0}}",
".sd .sd-hd{display:flex;align-items:center;gap:12px;padding:16px 16px 10px 22px}.sd .sd-hd h2{flex:1;margin:0;font-size:20px;line-height:1.2;letter-spacing:0}",
".sd .sd-rd{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer}.sd .sd-rd:hover{border-color:#8ED1FC}",
".sd .tps{display:flex;gap:6px;overflow-x:auto;padding:2px 22px 12px;scrollbar-width:none;scroll-behavior:smooth}.sd .tps::-webkit-scrollbar{display:none}",
".sd .tps button{flex:none;min-height:38px;padding:0 14px;border-radius:999px;border:0;background:rgba(255,255,255,.07);color:#C9C6E6;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}",
".sd .tps [aria-current=true]{background:#F7F6FB;color:#14133a}",
".sd .rail{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.sd .rail::-webkit-scrollbar{display:none}",
".sd .sd-sl{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;overflow-y:auto;padding:8px 26px 18px;display:grid;grid-template-columns:150px minmax(0,1fr);gap:28px;align-items:center}",
".sd .pic{width:150px;height:150px;border-radius:34px;display:grid;place-items:center;background:#D6206E;color:#fff;font-size:76px;font-weight:800;line-height:1;letter-spacing:-.04em}",
".sd .pic.w{background:#FFC24B;color:#14133a}.sd .pic svg.i{width:64px;height:64px}.sd .pic.s{background:#fff;padding:14px}.sd .pic.s svg{width:100%;height:100%}",
".sd .sd-sl h3{margin:0 0 10px;font-size:clamp(23px,4vw,32px);line-height:1.12;letter-spacing:-.02em}",
".sd .sd-sl em{display:block;margin-bottom:8px;font-style:normal;font-size:14px;font-weight:600;color:#8ED1FC}",
".sd .sd-tx{font-size:18px;line-height:1.5;color:#DAD8F0}.sd .sd-tx>*{margin:0 0 14px}.sd .sd-tx>span{display:block}.sd .sd-tx .warn{padding:0;border:0;background:none}.sd .sd-tx .warn b{font-weight:500}",
".sd .sd-tx ol,.sd .sd-tx ul{padding-left:0;list-style:none;counter-reset:n;display:grid;gap:10px}.sd .sd-tx li{counter-increment:n;display:flex;gap:12px;margin:0}.sd .sd-tx ol li::before{content:counter(n);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(142,209,252,.16);color:#8ED1FC;font-size:14px;font-weight:700}",
".sd .sd-tx p:has(.btn){display:flex;flex-wrap:wrap;gap:10px}",
".sd .sd-ft{display:flex;align-items:center;gap:14px;padding:14px 18px max(16px,env(safe-area-inset-bottom)) 22px;border-top:1px solid rgba(255,255,255,.1)}",
".sd .dots{flex:1;display:flex;gap:5px}.sd .dots button{flex:1;max-width:44px;height:24px;padding:0;border:0;background:none;cursor:pointer}.sd .dots button::after{content:'';display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.18);transition:background .25s}.sd .dots .p::after{background:#8ED1FC}",
".sd .nx{min-height:46px;padding:0 20px;border:0;border-radius:999px;background:#D6206E;color:#fff;font:700 16px Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}.sd .nx:hover{background:#B91A5E}.sd .sd-rd[disabled]{opacity:.35;cursor:default}",
"@media(max-width:620px){dialog.sd{width:100vw;height:min(640px,92dvh);margin:auto 0 0;border-radius:28px 28px 0 0;border-width:1px 0 0}.sd .sd-sl{grid-template-columns:1fr;align-content:safe center;gap:18px;padding:6px 22px 16px}.sd .pic{width:96px;height:96px;border-radius:24px;font-size:50px}.sd .pic svg.i{width:44px;height:44px}.sd .sd-tx{font-size:17px}.sd .nx{padding:0 16px}}",
"@media(prefers-reduced-motion:reduce){dialog.sd[open]{animation:none}.sd .tps{scroll-behavior:auto}}"
].join("\n"); document.head.appendChild(css);

/* ---------- popup ---------- */
var dlg = el("dialog", "sd"); dlg.setAttribute("aria-labelledby", "sdT");
dlg.innerHTML = '<div class="sd-hd"><h2 id="sdT"></h2><button type="button" class="sd-rd sd-x" aria-label="Close">' + ic("M6 6l12 12M18 6L6 18") + '</button></div><div class="tps" role="group" aria-label="Topics"></div><div class="rail" tabindex="0" aria-label="Slides"></div><div class="sd-ft"><button type="button" class="sd-rd sd-bk" aria-label="Previous slide">' + ic("M15 6l-6 6 6 6") + '</button><div class="dots"></div><button type="button" class="nx"></button></div>';
document.body.appendChild(dlg);
var q = function (s) { return dlg.querySelector(s) }, rail = q(".rail"), dots = q(".dots"), nx = q(".nx"), bk = q(".sd-bk"), tps = q(".tps");
var T = 0, at = 0, place = {}, still = matchMedia("(prefers-reduced-motion: reduce)");
var seen = {}; try { seen = JSON.parse(localStorage.getItem("sgs-start-seen") || "{}") } catch (e) {}

var grid = el("div", "stx");
var tiles = topics.map(function (t, k) {
  var n = t.slides.length, b = el("button", seen[t.key] ? "seen" : "", "<i>" + ic(ICON[t.key] || ICON.use) + "</i><span></span>");
  b.type = "button"; b.setAttribute("aria-haspopup", "dialog");
  b.lastChild.textContent = t.name; b.lastChild.appendChild(el("small", "", n + (n === 1 ? " slide" : " slides")));
  b.onclick = function () { open(k) }; grid.appendChild(b);
  var c = el("button"); c.type = "button"; c.textContent = t.name; c.onclick = function () { topic(k, 0) }; tps.appendChild(c);
  return b;
});
chips.insertAdjacentElement("beforebegin", grid);

function pic(s, n) {
  var key = SIGN[s.head];
  if (key && window.SGSign) return '<div class="pic s" aria-hidden="true">' + SGSign.svg(key, { tile: false }) + "</div>";
  if (s.warn) return '<div class="pic w" aria-hidden="true">!</div>';
  return '<div class="pic" aria-hidden="true">' + n + "</div>";
}
function topic(k, slide) {
  T = k; var t = topics[k]; q("#sdT").textContent = t.name; rail.innerHTML = ""; dots.innerHTML = "";
  t.slides.forEach(function (s, n) {
    var d = el("div", "sd-sl",pic(s, n + 1) + "<div></div>"), box = d.lastChild, h = el("h3"), bd = el("div", "sd-tx");
    d.setAttribute("role", "group"); d.setAttribute("aria-label", "Slide " + (n + 1) + " of " + t.slides.length);
    if (s.part && s.part !== s.head) { var e = el("em"); e.textContent = s.part; box.appendChild(e) }
    h.textContent = s.head; box.appendChild(h); s.body.forEach(function (x) { bd.appendChild(x) }); box.appendChild(bd); rail.appendChild(d);
    var b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Slide " + (n + 1)); b.onclick = function () { go(n) }; dots.appendChild(b);
  });
  [].forEach.call(tps.children, function (b, n) { b.setAttribute("aria-current", n === k) });
  var c = tps.children[k]; tps.scrollLeft = c.offsetLeft - tps.offsetLeft - (tps.clientWidth - c.offsetWidth) / 2;
  at = Math.min(slide || 0, t.slides.length - 1); rail.scrollTo({ left: at * rail.clientWidth, behavior: "instant" }); mark();
}
function mark() {
  var t = topics[T], end = at === t.slides.length - 1; place[t.key] = at;
  [].forEach.call(dots.children, function (b, n) { b.className = n <= at ? "p" : "" });
  [].forEach.call(rail.children, function (s, n) { s.inert = n !== at });
  bk.disabled = at === 0 && T === 0;
  nx.textContent = !end ? "Next" : T < topics.length - 1 ? topics[T + 1].name : "Done";
  if (end && !seen[t.key]) { seen[t.key] = 1; tiles[T].className = "seen"; try { localStorage.setItem("sgs-start-seen", JSON.stringify(seen)) } catch (e) {} }
}
function go(n) {
  if (n < 0) { if (T > 0) topic(T - 1, 99); return }
  if (n >= topics[T].slides.length) { if (T < topics.length - 1) topic(T + 1, 0); else dlg.close(); return }
  rail.scrollTo({ left: n * rail.clientWidth, behavior: still.matches ? "instant" : "smooth" }); at = n; mark();
}
/* opens where you left off, or from the start once you have finished the topic */
function open(k) { dlg.showModal(); var t = topics[k], p = place[t.key] || 0; topic(k, p >= t.slides.length - 1 ? 0 : p); rail.focus({ preventScroll: true }) }

var st = 0;
rail.addEventListener("scroll", function () { clearTimeout(st); st = setTimeout(function () { var n = Math.round(rail.scrollLeft / (rail.clientWidth || 1)); if (n !== at && topics[T].slides[n]) { at = n; mark() } }, 90) });
window.addEventListener("resize", function () { if (dlg.open) rail.scrollTo({ left: at * rail.clientWidth, behavior: "instant" }) });
nx.onclick = function () { go(at + 1) }; bk.onclick = function () { go(at - 1) }; q(".sd-x").onclick = function () { dlg.close() };
dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close() });
dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1) } else if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1) } });
/* anything else on the site that presses one of the old tabs opens its slides */
[].forEach.call(chips.querySelectorAll("button[data-l]"), function (b) { b.addEventListener("click", function () { topics.forEach(function (t, k) { if (t.key === b.dataset.l && !dlg.open) open(k) }) }) });
})();
