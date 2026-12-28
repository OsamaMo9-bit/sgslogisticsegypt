/* SGS Logistics Gate: Map tabs that move like iOS (maptabs.js v1)
   - Routes / Offices / Live map / Emergency become one segmented control: a single pink thumb
     slides under the tabs and settles on the one you pick.
   - The section you pick opens like an iOS card: it rises a little, comes into focus and fades in,
     with its parts following one after the other.
   - Live map grows in over the Earth; leaving it, the Earth comes back softly.
   Nothing moves with prefers-reduced-motion. No sound, rings or colour sweeps. */
(function () {
"use strict";
var D = document, RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)"), tries = 0;
var IOS = "cubic-bezier(.32,.72,0,1)";
function still() { return !!(RM && RM.matches) || !D.documentElement.animate }

function init() {
  var bar = D.getElementById("gC"), ew = bar && bar.closest(".ew");
  if (!bar || !ew || !bar.classList.contains("et")) { if (++tries < 60) setTimeout(init, 150); return }
  if (bar.hasAttribute("data-seg")) return;
  bar.setAttribute("data-seg", "");

  var css = D.createElement("style"); css.id = "mt-css"; css.textContent =
    ".ew .et[data-seg] .mt-th{position:absolute;left:0;top:0;width:0;height:0;border-radius:999px;background:#D6206E;box-shadow:0 8px 22px -10px rgba(214,32,110,.95),inset 0 1px 0 rgba(255,255,255,.18);pointer-events:none;z-index:0;opacity:0;will-change:transform,width}" +
    ".ew .et[data-seg].mt-ok .mt-th{opacity:1}" +
    "html body .ew .et[data-seg].mt-ok button,html body .ew .et[data-seg].mt-ok button.on{position:relative;z-index:1;background:none!important;transition:color .32s " + IOS + "}" +
    "html[data-theme=light] body .ew .et[data-seg].mt-ok button.on{color:#fff}";
  D.head.appendChild(css);

  var th = D.createElement("span"); th.className = "mt-th"; th.setAttribute("aria-hidden", "true"); bar.insertBefore(th, bar.firstChild);
  var cv = ew.querySelector("canvas"), cur = null;

  function on() { return bar.querySelector("button.on") || bar.querySelector("button") }
  function spot(b) { return { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight } }
  function put(p) { th.style.transform = "translate(" + p.x + "px," + p.y + "px)"; th.style.width = p.w + "px"; th.style.height = p.h + "px" }
  function place(b, move) {
    var to = spot(b), from = cur; cur = to; put(to); bar.classList.add("mt-ok");
    if (!move || !from || still()) return;
    th.animate([
      { transform: "translate(" + from.x + "px," + from.y + "px)", width: from.w + "px" },
      { transform: "translate(" + to.x + "px," + to.y + "px)", width: to.w + "px" }
    ], { duration: 440, easing: IOS });
  }

  /* the section opens: rises, comes into focus, fades in; its parts follow one by one */
  function open(v) {
    if (!v || still()) return;
    v.animate([{ opacity: 0, transform: "translateY(16px) scale(.985)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 520, easing: IOS });
    [].slice.call(v.children, 0, 6).forEach(function (c, i) {
      c.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 460, delay: 60 + i * 45, easing: IOS, fill: "backwards" });
    });
  }

  var wasLive = ew.classList.contains("lv");
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    place(b, true);
    var live = ew.classList.contains("lv");
    if (!still()) {
      var map = ew.querySelector(".eg");
      if (live && !wasLive && map) map.animate([{ opacity: 0, transform: "scale(1.035)", filter: "blur(4px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 560, easing: IOS });
      if (!live && wasLive && cv) cv.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 620, easing: IOS });
    }
    wasLive = live;
    open(D.querySelector(".sv.on"));
  });

  function settle() { cur = null; place(on(), false) }
  settle();
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(settle);
  addEventListener("resize", settle); addEventListener("load", settle);
}
if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init); else init();
})();
