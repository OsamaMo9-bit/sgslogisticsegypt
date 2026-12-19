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
var inApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true, ask = null;
addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); ask = e });
addEventListener("appinstalled", function () { document.querySelectorAll(".dv").forEach(function (n) { n.remove() }) });
document.addEventListener("DOMContentLoaded", function () {
  if (inApp) return;
  function link(host, where) {
    if (!host) return;
    var a = document.createElement("div"); a.className = "dv"; a.setAttribute("role", "group"); a.setAttribute("aria-label", "Get the app");
    a.innerHTML = "<p>Get the app</p><div>" + DV.map(function (d) { var me = d[0] === mine; return '<a href="app.html?d=' + d[0] + (ADMIN ? "&for=admin" : "") + '"' + (me ? ' class="me"' : "") + '><svg viewBox="0 0 24 24" aria-hidden="true">' + d[2] + "</svg><b>" + d[1] + "</b>" + (me ? "<small>This device</small>" : "") + "</a>" }).join("") + "</div>";
    /* on your own device the app installs straight away when the browser allows it; otherwise the steps open */
    a.addEventListener("click", function (e) { if (!ask || !e.target.closest(".me")) return; e.preventDefault(); var p = ask; ask = null; p.prompt() });
    host.insertAdjacentElement(where, a);
  }
  var ua = navigator.userAgent, pad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) || (/Android/.test(ua) && !/Mobile/.test(ua)), mine = pad ? "tab" : /iPhone|iPod/.test(ua) ? "ios" : /Android/.test(ua) ? "and" : /Macintosh/.test(ua) ? "mac" : /Windows/.test(ua) ? "win" : "",
    ln = ' fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"',
    DV = [["ios", "iPhone", '<path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>'],
      ["and", "Android", '<path fill-rule="evenodd" d="M2 18a10 10 0 0120 0zM7.500 13.200a1.200 1.200 0 100 2.400 1.200 1.200 0 000-2.400zM16.500 13.200a1.200 1.200 0 100 2.400 1.200 1.200 0 000-2.400z"/><path' + ln + ' d="M5.500 5.500l2.200 3.700M18.500 5.500l-2.200 3.700"/>'],
      ["tab", "Tablet", "<g" + ln + '><rect x="4" y="2" width="16" height="20" rx="2.500"/><path d="M10.500 18.800h3"/></g>'],
      ["win", "Windows", '<path d="M2 3.800l9-1.300v9H2zM12.500 2.300L22 1v10.500h-9.500zM2 13h9v9l-9-1.300zM12.500 13H22v10.500l-9.500-1.400z"/>'],
      ["mac", "Mac", "<g" + ln + '><rect x="4" y="4" width="16" height="11.500" rx="1.800"/><path d="M1.500 19.500h21"/></g>']],
    st = document.createElement("style");
  st.textContent = ".dv{margin:22px 0 0}.dv p{margin:0 0 10px;font-size:16px;font-weight:650;color:inherit}.dv>div{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;max-width:560px}.dv a{display:grid;justify-items:center;align-content:start;gap:7px;min-height:78px;padding:14px 2px 10px;border-radius:18px;background:rgba(142,209,252,.12);color:inherit;text-decoration:none;text-align:center;transition:transform .25s,background .25s}.dv a:hover{background:rgba(142,209,252,.24)}.dv a:active{transform:scale(.95)}.dv svg{width:28px;height:28px;fill:currentColor}.dv b{font-size:13px;font-weight:600;line-height:1.2}.dv small{font-size:12px;line-height:1.15;opacity:.95}.dv .me{background:#D6206E;color:#fff}.dv .me:hover{background:#B91A5E}.dv a:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}.dv b,.dv small{overflow-wrap:normal;word-break:normal}@media(max-width:480px){.dv>div{gap:6px}.dv a{padding:13px 0 10px}.dv b{font-size:12px;letter-spacing:-.01em}}@media(prefers-reduced-motion:reduce){.dv a{transition:none}}";
  document.head.appendChild(st);
  if (ADMIN) link(document.querySelector("#fi"), "afterend"); else { link(document.querySelector("#fa"), "afterend"); link(document.querySelector("#v-home"), "beforeend") }
});
})();
