/* SGS Logistics Egypt: a stronger connection for the portal and the admin page. Load it before the page's own script.
   - reading (lists, chats, sign in): gives up after 15 seconds and tries again, twice, by itself
   - writing (send, save, delete): sent once only, so nothing is ever sent two times
   - shows a small bar while there is no internet, and refreshes when it is back
   - offers the installable app (app.html) while the page is open in a browser */
(function () {
"use strict";
var real = window.fetch, ADMIN = /admin/.test(location.pathname);
if (!real) return;
var READ = /^(userSignIn|adminSignIn|getTraining|getAnnouncement|waInfo|pulse|meta|mine|many|insights|taskPeople|empInfo|adminMedia|dashStats|pushStats|myTasks|[a-z]+List|[a-z]+Get|supportThreads?|supportMine|roomMedia|refundMine|listUsers|alertKey)$/;
function nap(ms) { return new Promise(function (r) { setTimeout(r, ms) }) }
window.fetch = function (u, o) {
  var url = typeof u === "string" ? u : u && u.url || "", fn = "";
  if (url.indexOf("/rest/v1/rpc/") < 0 || !o || typeof o.body !== "string" || o.signal) return real.apply(this, arguments);
  var m = /^\{"fn":"(\w+)"/.exec(o.body); fn = m ? m[1] : "";
  if (!READ.test(fn)) return real.call(window, u, o).then(up, function (e) { look(); throw e });
  var n = 0;
  function go() {
    var c = window.AbortController ? new AbortController() : null, t = c && setTimeout(function () { c.abort() }, 15000), x = {};
    for (var k in o) x[k] = o[k]; if (c) x.signal = c.signal;
    return real.call(window, u, x).then(function (r) { clearTimeout(t); if (r.status >= 502 && r.status <= 504 && n < 2) { n++; return nap(700 * n).then(go) } return up(r) },
      function (e) { clearTimeout(t); if (n < 2 && navigator.onLine !== false && fn !== "pulse") { n++; return nap(700 * n).then(go) } look(); throw e });
  }
  return go();
};
var bar = null, down = false;
function show(t, ok) {
  if (!document.body) return;
  if (!bar) { bar = document.createElement("div"); bar.setAttribute("role", "status"); bar.style.cssText = "position:fixed;z-index:9600;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:calc(100% - 24px);padding:12px 20px;border-radius:999px;color:#fff;font:600 15px/1.3 system-ui,sans-serif;box-shadow:0 14px 40px -12px rgba(0,0,0,.7)"; document.body.appendChild(bar) }
  bar.textContent = t; bar.style.background = ok ? "#1E7E34" : "#8E1B1B"; bar.hidden = false;
}
function look() { if (navigator.onLine === false) off() }
function off() { down = true; show("No internet. We will reconnect by ourselves.") }
function up(r) { if (down && navigator.onLine !== false) back(); return r }
function back() { if (!down) return; down = false; show("You are connected again.", true); setTimeout(function () { if (!down && bar) bar.hidden = true }, 2500); document.dispatchEvent(new CustomEvent("sgs-new", { detail: { room: true, chat: true } })) }
addEventListener("offline", off); addEventListener("online", back);

/* ---------- the installable app ---------- */
var inApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
document.addEventListener("DOMContentLoaded", function () {
  if (inApp) return;
  function link(host, where) {
    if (!host) return;
    var a = document.createElement("a"); a.href = "app.html" + (ADMIN ? "?for=admin" : "");
    a.style.cssText = "display:flex;align-items:center;gap:12px;margin:18px 0 0;padding:12px 16px;min-height:48px;border-radius:18px;background:rgba(142,209,252,.14);color:inherit;text-decoration:none;font:600 16px/1.35 inherit;font-family:inherit";
    a.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 7v7m-3-3l3 3 3-3"/></svg><span>Get the app for your phone or computer</span>';
    host.insertAdjacentElement(where, a);
  }
  if (ADMIN) link(document.querySelector("#fi"), "afterend"); else { link(document.querySelector("#fa"), "afterend"); link(document.querySelector("#v-home"), "beforeend") }
});
})();
