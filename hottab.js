/* SGS Logistics Gate: the Hotline tab and the call window, the same on every page.
   Hotline tab, or any link to 01000094944: on a computer, opens hotline.html in its own window, so the call goes on while people move between pages.
   On a phone, or when the browser blocks new windows, it opens over the page, in the middle.
   Nothing is loaded until someone taps. Emergency links (class "sos") are left alone, so they dial at once. */
(function () {
"use strict";
if (window.SGSTab || window.top !== window) return;
var N = "01000094944", IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0116 0v2M4 14a2 2 0 012-2h1v7H6a2 2 0 01-2-2zM20 14a2 2 0 00-2-2h-1v7h1a2 2 0 002-2zM18 19a3 3 0 01-3 3h-3"/></svg>';
function q(s, r) { return (r || document).querySelector(s); }
var css = document.createElement("style"); css.textContent = [
".ht-b{position:fixed;inset:0;z-index:8700;background:rgba(6,5,24,.6);opacity:0;transition:opacity .35s}.ht-b.on{opacity:1}.ht-b[hidden],.ht-p[hidden],.ht-m[hidden]{display:none!important}",
".ht-p{position:fixed;z-index:8701;left:50%;top:50%;width:420px;height:min(800px,calc(100vh - 40px));margin:calc(max(-400px,-50vh + 20px)) 0 0 -210px;border-radius:38px;overflow:hidden;background:#12103A;box-shadow:0 40px 90px -30px rgba(0,0,0,.85),0 0 0 1px rgba(142,209,252,.22);transform:translateY(40px);opacity:0;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .3s}.ht-p.on{transform:none;opacity:1}",
".ht-p iframe{display:block;width:100%;height:100%;border:0}.ht-x{position:absolute;top:14px;right:14px;width:44px;height:44px;border:0;border-radius:15px;display:grid;place-items:center;background:rgba(28,29,58,.9);color:#fff;cursor:pointer;padding:0}.ht-x svg,.ht-m svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
"@media(max-width:560px){.ht-p{inset:0;width:auto;height:auto;margin:0;border-radius:0}}",
".ht-m{position:fixed;z-index:8701;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:10px;min-height:52px;padding:0 22px;border:0;border-radius:18px;background:#157A33;color:#fff;font:600 16px/1.2 Inter,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 20px 50px -18px rgba(0,0,0,.8)}",
/* hidden but still running, so the sound goes on */
".ht-p.mini{left:-9999px;right:auto;width:400px;visibility:hidden}",
".ht-t{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:rgba(142,209,252,.16);color:inherit;font:600 15px/1 Inter,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;letter-spacing:0;text-decoration:none;cursor:pointer;flex:none;white-space:nowrap}.ht-t svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}html[data-theme=light] .ht-t{background:#E0E3EE}",
".hero>.nav{position:relative;z-index:2}.hero>.nav>.ht-t{margin-left:auto;margin-right:10px}@media(max-width:560px){.hero>.nav{gap:8px!important}.hero>.nav>.ht-t{margin-right:0}.hero>.nav>.brand{min-width:0;overflow:hidden}.hero>.nav>.brand img{max-width:120px;height:auto}.hero>.nav>.btn{padding-left:14px;padding-right:14px}.lnav>div>h1{display:none}}@media(max-width:360px){.hero>.nav>.brand *{letter-spacing:.04em!important;font-size:13px!important}}.ht-f{position:absolute!important;z-index:5;top:12px;left:16px}nav .t a.ht-n{flex:1 1 0;min-width:0;white-space:nowrap;padding-left:0!important;padding-right:0!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-decoration:none;cursor:pointer}@media(max-width:560px){body>nav .t{gap:2px!important}body>nav .t>button,body>nav .t>a.ht-n{flex:1 1 0!important;min-width:0!important;padding-left:0!important;padding-right:0!important}}nav .t a.ht-n svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}",
".ht-x:focus-visible,.ht-m:focus-visible,.ht-t:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}html[data-theme=light] .ht-t:focus-visible{outline-color:#0066CC}@media(max-width:560px){.ht-t.sm{width:44px;padding:0}.ht-t.sm span{display:none}}@media(prefers-reduced-motion:reduce){.ht-b,.ht-p{transition:none}}"
].join("\n"); document.head.appendChild(css);

var back, pan, mini, fr, last = null, call = false;
function make() {
  back = document.createElement("div"); back.className = "ht-b"; back.hidden = true; back.onclick = shut;
  pan = document.createElement("div"); pan.className = "ht-p"; pan.hidden = true; pan.setAttribute("role", "dialog"); pan.setAttribute("aria-modal", "true"); pan.setAttribute("aria-label", "Transport hotline");
  fr = document.createElement("iframe"); fr.title = "Transport hotline"; fr.allow = "microphone; camera; autoplay; screen-wake-lock"; fr.src = "hotline.html?in=1"; pan.appendChild(fr);
  var x = document.createElement("button"); x.type = "button"; x.className = "ht-x"; x.onclick = shut; pan.appendChild(x);
  mini = document.createElement("button"); mini.type = "button"; mini.className = "ht-m"; mini.hidden = true; mini.innerHTML = IC + "<span>On a hotline call. Tap to return</span>"; mini.onclick = open;
  document.body.append(back, pan, mini); look();
}
function look() { var x = q(".ht-x", pan); pan.classList.toggle("call", call); x.setAttribute("aria-label", call ? "Keep talking and go back to the page" : "Close"); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (call ? "M6 9l6 6 6-6" : "M6 6l12 12M18 6L6 18") + '"/></svg>'; }
var win = null;
/* true when the call has its own window. A window that is already open comes to the front, and its call is not touched. */
function own() {
  if (pan || !matchMedia("(min-width:821px) and (hover:hover)").matches) return false;
  try {
    if (!win || win.closed) {
      var w = 420, h = Math.min(820, screen.availHeight - 70), x = Math.round(screenX + (outerWidth - w) / 2), y = Math.round(Math.max(0, screenY + (outerHeight - h) / 2));
      win = (window.sgsOpen || window.open.bind(window))("", "sgsHotline", "popup=yes,width=" + w + ",height=" + h + ",left=" + x + ",top=" + y);
      if (!win) return false;
      if (!/hotline\.html/.test(win.location.href)) win.location.replace(new URL("hotline.html?w=1", location.href).href);
    }
    win.focus(); return true;
  } catch (e) { win = null; return false; }
}
function open() {
  if (own()) return;
  if (!pan) make(); if (!pan.classList.contains("mini")) last = document.activeElement;
  back.hidden = pan.hidden = false; mini.hidden = true; pan.classList.remove("mini");
  requestAnimationFrame(function () { requestAnimationFrame(function () { back.classList.add("on"); pan.classList.add("on"); }); }); q(".ht-x", pan).focus();
}
function shut() {
  back.classList.remove("on"); back.hidden = true;
  if (call) { pan.classList.add("mini"); mini.hidden = false; }
  else { pan.classList.remove("on"); pan.hidden = true; mini.hidden = true; }
  try { last && last.focus(); } catch (e) {}
}
addEventListener("message", function (e) {
  if (!fr || e.source !== fr.contentWindow || e.origin !== location.origin || !e.data) return;
  if (e.data.sgsHot === "call") { call = true; look(); }
  else if (e.data.sgsHot === "end") { call = false; look(); if (pan.classList.contains("mini")) open(); }
  else if (e.data.sgsHot === "close") shut();
});
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && pan && !pan.hidden && !pan.classList.contains("mini")) { e.stopPropagation(); shut(); } }, true);
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a[href]"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  var h = a.getAttribute("href");
  if (h === "hotline.html" || h === "tel:" + N && !a.classList.contains("sos") && navigator.onLine !== false) { e.preventDefault(); open(); }
});
window.SGSTab = { open: open };

/* the tab itself, in each page's own top bar */
function link(c, sm) { var a = document.createElement("a"); a.href = "hotline.html"; a.className = c; a.innerHTML = IC + (c ? "<span>Hotline</span>" : "Hotline"); if (sm) a.setAttribute("aria-label", "Hotline"); return a; }
function put() {
  var p, x;
  if ((p = q("#dock .t"))) { x = q('a[href="portal.html"]', p); p.insertBefore(link(""), x || null); return true; }
  if ((p = q("body > nav .t")) && q("[data-t]", p)) { /* the same look as the tabs beside it */
    var b = link("ht-n"), g = q('[data-t="guide"]', p), same = function () { var s = getComputedStyle(g), v = getComputedStyle(q("svg", g)), i = q("svg", b); ["color", "font", "minHeight", "padding", "borderRadius", "letterSpacing", "opacity"].forEach(function (k) { b.style[k] = s[k]; }); i.style.width = v.width; i.style.height = v.height; };
    x = q('[data-t="more"]', p); p.insertBefore(b, x && getComputedStyle(x).display !== "none" ? x : g.nextSibling); same();
    addEventListener("resize", same); new MutationObserver(function () { setTimeout(same, 450); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); return true; }
  if ((p = q(".lnav > div"))) { p.insertBefore(link("ht-t sm", 1), q("#playTop", p)); return true; }
  if ((p = q(".hero > .nav"))) { x = q('a[href="map.html"]', p); p.insertBefore(link("ht-t sm", 1), x); return true; }
  if ((p = q(".wrap > .mark"))) { x = link("ht-t sm", 1); x.style.marginLeft = "auto"; x.style.marginRight = "10px"; p.insertBefore(x, p.children[1] || null); return true; }
  if (/gate-classic/.test(location.pathname)) { document.body.appendChild(link("ht-t ht-f")); return true; }
  return false;
}
if (document.readyState === "complete") put(); else addEventListener("DOMContentLoaded", put);
if (/[?&]hotline=1/.test(location.search)) addEventListener("load", open);
})();
