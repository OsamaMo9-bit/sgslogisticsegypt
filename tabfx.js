/* SGS Logistics Egypt: quiet iOS-style taps (tabfx.js v3)
   - Press: the thing you touch shrinks a little, then springs back when you let go.
   - Tab on the same page: a soft capsule glides to the new tab and the new view slides in gently.
   - Tab that opens another page: a short cross-fade by the browser itself, with no wait added.
   No rings, sparks, colour sweeps or sound. Nothing moves with prefers-reduced-motion. */
(function () {
"use strict";
var D = document, RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");
function still() { return !!(RM && RM.matches) || !D.documentElement.animate }
var IOS = "cubic-bezier(.32,.72,0,1)", TABS = "#dock .t a,nav .t button[data-t],#gC button";
/* a real spring where the browser knows linear(), else a soft overshoot */
var SPRING = window.CSS && CSS.supports("transition-timing-function", "linear(0,1)") ? "linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.800%,1.003 76.900%,1.004 83.800%,1)" : "cubic-bezier(.34,1.4,.64,1)";
var s = D.createElement("style"); s.id = "tfx-css"; s.textContent =
  "@view-transition{navigation:auto;types:nav}" +
  "html:active-view-transition-type(nav)::view-transition-old(root){animation:tfxO .16s ease-out both}html:active-view-transition-type(nav)::view-transition-new(root){animation:tfxN .32s " + IOS + " both}" +
  "@keyframes tfxO{to{opacity:0}}@keyframes tfxN{from{opacity:0;transform:scale(.985)}}" +
  ".tfx-c{position:fixed;z-index:2147482000;pointer-events:none;border-radius:18px;background:rgba(142,209,252,.2)}html[data-theme=light] .tfx-c{background:rgba(22,20,63,.1)}" +
  /* the pages' own older pop-in effects, so nothing plays twice */
  "html body .view.on,html body .sv.on,html body nav .t button,html body nav .t button svg,html body #gC button,html body #gC button svg{animation:none!important}" +
  "a,button,summary,[role=button]{-webkit-tap-highlight-color:transparent;touch-action:manipulation}" +
  "@media(prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}.tfx-c{display:none}}";
(D.head || D.documentElement).appendChild(s);

/* ---------- press and spring back ---------- */
var held = null;
function press(e) {
  if (e.button > 0 || still() || !e.target.closest) return;
  var el = e.target.closest("button,summary,[role=button],a"); if (!el || el.disabled) return;
  /* plain text links stay still, and so do buttons that ios.css already presses */
  var r = el.getBoundingClientRect(); if (el.tagName === "A" && getComputedStyle(el).display === "inline" || el.matches(".btn,.b,.pbtn,.chips button,.mv button") || r.width < 1) return;
  var to = String(1 - Math.min(.08, 10 / Math.max(r.width, r.height)));
  release();
  held = { el: el, to: to, a: el.animate([{ scale: "1", opacity: 1 }, { scale: to, opacity: .8 }], { duration: 110, easing: "ease-out", fill: "forwards" }) };
}
function release() {
  if (!held) return; var h = held; held = null;
  h.el.animate([{ scale: h.to }, { scale: "1" }], { duration: 480, easing: SPRING });
  h.el.animate([{ opacity: .8 }, { opacity: 1 }], { duration: 180 });
  h.a.cancel();
}
D.addEventListener("pointerdown", press, { capture: true, passive: true });
["pointerup", "pointercancel", "dragstart"].forEach(function (k) { D.addEventListener(k, release, { capture: true, passive: true }) });
addEventListener("blur", release); addEventListener("pageshow", release);

/* ---------- tabs ---------- */
function views() { return [D.querySelector(".view.on"), D.querySelector(".view.on .sv.on") || D.querySelector(".sv.on")] }
function active(t) { var b = t.closest(".t") || t.parentElement; return b && [].filter.call(b.children, function (x) { return x !== t && (x.classList.contains("on") || x.getAttribute("aria-selected") === "true" || x.getAttribute("aria-pressed") === "true" || x.getAttribute("aria-current") && x.getAttribute("aria-current") !== "false") })[0] }
var glide = null;
D.addEventListener("click", function (e) {
  var t = e.target.closest && e.target.closest(TABS); if (!t || still() || t.closest("[data-seg]")) return; /* maptabs.js moves these itself */
  if (t.tagName === "A") { if (t.getAttribute("aria-current") === "page" && !e.metaKey && !e.ctrlKey) e.preventDefault(); return }
  var was = views(), from = active(t), a = from && from.getBoundingClientRect(), z = t.getBoundingClientRect(), dir = a && z.left < a.left ? -1 : 1;
  if (a && a.width) {
    if (glide) glide.remove(); var c = glide = D.createElement("div"); c.className = "tfx-c"; D.body.appendChild(c);
    c.style.cssText = "left:" + z.left + "px;top:" + z.top + "px;width:" + z.width + "px;height:" + z.height + "px";
    c.animate([{ transform: "translate(" + (a.left - z.left) + "px," + (a.top - z.top) + "px)" }, { transform: "none" }], { duration: 380, easing: IOS });
    c.animate([{ opacity: 1 }, { opacity: 1, offset: .6 }, { opacity: 0 }], { duration: 560, fill: "forwards" }).onfinish = function () { c.remove() };
  }
  setTimeout(function () { var n = views(), v = n[0] !== was[0] ? n[0] : n[1] !== was[1] ? n[1] : null; if (v) v.animate([{ opacity: 0, translate: dir * 26 + "px 0" }, { opacity: 1, translate: "0 0" }], { duration: 360, easing: IOS }) }, 0);
}, true);
})();
