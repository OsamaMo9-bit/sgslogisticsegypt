/* SGS Logistics Egypt: sign-in that looks and works like an app, for the portal (#v-auth) and the admin page (#in).
   Only the look changes: the forms, their checks and the sign-in itself stay as they were. */
(function () {
"use strict";
var ADMIN = !!document.querySelector("#fi"), box = document.querySelector(ADMIN ? "#in" : "#v-auth"), form = document.querySelector(ADMIN ? "#fi" : "#fa"), pin = document.querySelector(ADMIN ? "#pi" : "#pn"); if (!box || !form || !pin) return;
box.classList.add("si");
var css = document.createElement("style"); css.textContent = [
".si{max-width:440px;margin-inline:auto!important}.si .si-h{text-align:center;margin:10px 0 20px}.si .si-h img{width:88px;height:88px;border-radius:22px;box-shadow:0 18px 44px -18px rgba(214,32,110,.75)}.si h1,.si>h2{text-align:center;font-size:clamp(28px,7vw,34px)!important;margin:0 0 6px}.si #aP{text-align:center;font-size:17px;margin:0 auto 18px;max-width:34ch}",
".si form{padding:20px;border-radius:26px;background:#15133C;box-shadow:0 30px 70px -44px #000}html[data-theme=light] .si form{background:#fff;box-shadow:0 24px 60px -40px rgba(22,20,63,.5)}.si form label:first-of-type{margin-top:0}.si form .btn,.si form .b{width:100%;margin-top:18px;min-height:52px;font-size:17px}",
".si .pw{position:relative;display:block}.si .pw input{padding-right:62px;width:100%}.si .pw button{position:absolute;right:4px;bottom:3px;width:48px;height:44px;border:0;border-radius:12px;background:none;color:#8ED1FC;display:grid;place-items:center;cursor:pointer}html[data-theme=light] .si .pw button{color:#0B5A91}.si .pw svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.900;stroke-linecap:round;stroke-linejoin:round}.si .pw button:focus-visible{outline:3px solid #8ED1FC;outline-offset:-3px}",
".si .fg{margin:14px 0 0;text-align:center;font-size:15px;line-height:1.5;color:var(--soft)}.si .fg a{color:#8ED1FC;font-weight:600}html[data-theme=light] .si .fg a{color:#0B5A91}.si .dv{margin-top:26px}.si .dv p{text-align:center}"
].join("\n"); document.head.appendChild(css);
var h = document.createElement("div"); h.className = "si-h"; h.innerHTML = '<img src="app-mask-192.png?v=1" alt="" width="88" height="88">'; box.insertBefore(h, box.firstChild);
if (!ADMIN) { document.querySelector("#aH").textContent = "SGS Logistics Egypt"; document.querySelector("#aP").textContent = "Sign in with your employee ID or mobile number and your PIN." }
var wrap = document.createElement("span"), eye = document.createElement("button"); wrap.className = "pw"; pin.parentNode.insertBefore(wrap, pin); wrap.append(pin, eye); eye.type = "button";
function draw() { var on = pin.type === "text"; eye.setAttribute("aria-label", on ? "Hide the PIN" : "Show the PIN"); eye.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' + (on ? '<path d="M4 4l16 16"/>' : "") + "</svg>" } draw();
eye.onclick = function (e) { e.preventDefault(); pin.type = pin.type === "text" ? "password" : "text"; draw(); pin.focus() };
form.addEventListener("submit", function () { pin.type = "password"; draw() }, true);
var f = document.createElement("p"); f.className = "fg"; f.innerHTML = ADMIN ? "Forgot your PIN? Ask the owner for a new starting PIN." : 'Forgot your PIN? Call the Logistics team on <a href="tel:01000094944">01000094944</a>.'; form.appendChild(f);
})();
