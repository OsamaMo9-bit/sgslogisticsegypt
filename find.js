/* SGS Logistics Egypt: fast search. Press / or Ctrl+K, tap the search pill on the home page, or open ?q=words.
   Finds pages, sessions and the answers of the Ask tab (read from ask.js the first time search opens). Nothing is sent anywhere. */
(function () {
"use strict";
var HOT = "01000094944", D = null, o = null, from = null, sel = 0, hits = [];
var PAGES = [["Employee sign in", "portal.html", "portal login account pin week shift profile"], ["Routes map", "map.html", "map routes stops pickup points alexandria cairo bus"], ["Inductions, guided sessions", "inductions.html", "training learn guide video session"], ["Get the app", "app.html", "install android iphone windows apk download"], ["Chat with the Logistics team", "portal.html#help", "help support message contact complaint"], ["Call the hotline, " + HOT, "tel:" + HOT, "phone hotline call urgent sos emergency"], ["Admin sign in", "admin.html", "admin team room"]];
var S = [["Who rides", 0], ["Areas and boundaries", 1], ["Pickup", 2], ["Drop-off", 3], ["Cancellations and no-shows", 4], ["Help, respect and safety", 5], ["In the car", 6], ["Feedback and conduct", 7], ["Get the SMART app", 8], ["Tag your geocode", 9], ["SMART app home screen", 10], ["Every trip in the app", 11], ["Cancel, rate and feedback", 12], ["Your role as SPOC", 13], ["IROZ or Smart Transport", 14], ["The six eligibility checks", 15], ["Adhoc requests and cut-offs", 16], ["The icon tray", 17], ["A ride, start to finish", 18]];
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] }) }
function norm(t) { return String(t).toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim() }
function load() {
  if (D) return Promise.resolve(D);
  var base = PAGES.map(function (p) { return { k: "Page", t: p[0], u: p[1], w: norm(p[0] + " " + p[2]), h: norm(p[0]) } }).concat(S.map(function (s) { return { k: "Session", t: s[0], u: "inductions.html#s" + (s[1] + 1), w: norm(s[0] + " session induction"), h: norm(s[0]) } }));
  D = base;
  return fetch("ask.js?v=7").then(function (r) { return r.text() }).then(function (t) {
    var i = t.indexOf("var B = ["), e = t.indexOf("\n];", i), B = new Function("HOT", "return " + t.slice(i + 8, e + 2))(HOT);
    D = base.concat(B.map(function (b) { return { k: "Answer", t: b[1], a: b[2], u: "portal.html#ask=" + encodeURIComponent(b[1]), w: norm(b[1] + " " + b[2] + " " + (b[4] || "")), h: norm(b[1] + " " + (b[4] || "")) } })); return D;
  }).catch(function () { return D });
}
function find(q) {
  var ws = norm(q).split(" ").filter(Boolean); if (!ws.length) return D.slice(0, 6);
  return D.map(function (d) { var s = 0; for (var i = 0; i < ws.length; i++) { var w = ws[i], stem = w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w; if ((" " + d.h).indexOf(" " + stem) > -1) s += 6; else if (d.h.indexOf(stem) > -1) s += 4; else if (d.w.indexOf(stem) > -1) s += 1; else return null } return { d: d, s: s + (d.k === "Page" ? 1.5 : 0) } }).filter(Boolean).sort(function (a, b) { return b.s - a.s }).slice(0, 8).map(function (x) { return x.d })
}
var css = document.createElement("style"); css.textContent = [
".fq-b{display:flex;align-items:center;gap:12px;width:min(440px,100%);min-height:54px;margin:18px auto 0;padding:0 18px;border:1px solid rgba(160,170,230,.3);border-radius:999px;background:rgba(14,14,44,.62);color:#DADDF3;font:500 17px/1 inherit;font-family:inherit;cursor:text;text-align:left}.fq-b:hover{border-color:#8ED1FC}.fq-b svg,.fq svg{width:21px;height:21px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}.fq-b kbd{margin-left:auto;padding:5px 9px;border-radius:8px;background:rgba(255,255,255,.12);font:600 13px/1 inherit;font-family:inherit}html[data-theme=light] .fq-b{background:#fff;color:#3F4366;border-color:#C9CCDE}html[data-theme=light] .fq-b kbd{background:#ECEDF4}@media(hover:none){.fq-b kbd{display:none}}",
".fq-o{position:fixed;inset:0;z-index:9700;display:flex;justify-content:center;align-items:flex-start;padding:max(12vh,16px) 16px 16px;background:rgba(6,5,24,.66);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}.fq{width:min(640px,100%);max-height:76vh;display:flex;flex-direction:column;border-radius:26px;overflow:hidden;background:#1B1948;color:#F7F6FB;font:16px/1.45 Inter,system-ui,sans-serif;box-shadow:0 40px 100px -30px #000}html[data-theme=light] .fq{background:#fff;color:#16143F}",
".fq label{display:flex;align-items:center;gap:12px;padding:0 8px 0 20px;border-bottom:1px solid rgba(142,209,252,.2);margin:0}.fq input{flex:1;min-width:0;height:62px;border:0;outline:0;background:none;color:inherit;font:500 19px/1 inherit;font-family:inherit;box-shadow:none;padding:0}.fq .x{width:48px;height:48px;border:0;border-radius:50%;background:none;color:inherit;font-size:24px;cursor:pointer}.fq ul{list-style:none;margin:0;padding:8px;overflow:auto;overscroll-behavior:contain}.fq li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;padding:12px 14px;border-radius:16px;cursor:pointer}.fq li[aria-selected=true]{background:rgba(142,209,252,.16)}html[data-theme=light] .fq li[aria-selected=true]{background:#E6F0FB}.fq b{font-weight:600}.fq small{font-size:14px;color:#B9BCE0}html[data-theme=light] .fq small{color:#55597A}.fq p{grid-column:1/-1;margin:2px 0 0;font-size:15px;color:#D3D4EE;max-width:60ch}html[data-theme=light] .fq p{color:#3F4366}.fq .no{display:block;cursor:default;padding:20px 14px}.fq .no a{color:#8ED1FC}html[data-theme=light] .fq .no a{color:#0B5A91}.fq .x:focus-visible,.fq-b:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}"
].join("\n"); document.head.appendChild(css);
var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/></svg>';
function open(q) {
  if (o) return; from = document.activeElement; o = document.createElement("div"); o.className = "fq-o";
  o.innerHTML = '<div class="fq" role="dialog" aria-modal="true" aria-label="Search"><label>' + ICO + '<input type="search" autocomplete="off" spellcheck="false" placeholder="Search, for example: cancel pickup" aria-label="Search the site" role="combobox" aria-expanded="true" aria-controls="fqL"><button type="button" class="x" aria-label="Close">&times;</button></label><ul id="fqL" role="listbox" aria-label="Results"></ul></div>';
  document.body.appendChild(o); var i = o.querySelector("input"), l = o.querySelector("ul"); i.value = q || "";
  function draw() { hits = find(i.value); sel = 0; l.innerHTML = hits.length ? hits.map(function (d, n) { return '<li role="option" id="fq' + n + '" data-n="' + n + '" aria-selected="' + (n === 0) + '"><b>' + esc(d.t) + "</b><small>" + d.k + "</small>" + (d.a && i.value.trim() && n < 3 ? "<p>" + esc(d.a) + "</p>" : "") + "</li>" }).join("") : '<li class="no">Nothing found. Try one simple word, or <a href="portal.html#help">ask the Logistics team</a>.</li>'; i.setAttribute("aria-activedescendant", hits.length ? "fq0" : "") }
  function move(n) { var L = l.querySelectorAll("[data-n]"); if (!L.length) return; L[sel].setAttribute("aria-selected", "false"); sel = (n + L.length) % L.length; L[sel].setAttribute("aria-selected", "true"); L[sel].scrollIntoView({ block: "nearest" }); i.setAttribute("aria-activedescendant", "fq" + sel) }
  function go(d) { if (!d) return; var u = new URL(d.u, location.href), same = u.pathname === location.pathname; close(); location.href = d.u; if (same && u.hash) setTimeout(function () { location.reload() }, 30) }
  load(); draw(); load().then(function () { if (o) draw() }); i.oninput = draw; i.focus();
  i.onkeydown = function (e) { if (e.key === "ArrowDown") { e.preventDefault(); move(sel + 1) } else if (e.key === "ArrowUp") { e.preventDefault(); move(sel - 1) } else if (e.key === "Enter") { e.preventDefault(); go(hits[sel]) } };
  o.onkeydown = function (e) { e.stopPropagation(); if (e.key === "Escape") close(); else if (e.key === "Tab") { e.preventDefault(); (document.activeElement === i ? o.querySelector(".x") : i).focus() } };
  o.onclick = function (e) { if (e.target === o || e.target.closest(".x")) return close(); var r = e.target.closest("[data-n]"); if (r) go(hits[+r.dataset.n]) }
}
function close() { if (!o) return; o.remove(); o = null; if (from && from.isConnected) from.focus({ preventScroll: true }) }
window.SGSFind = open;
addEventListener("keydown", function (e) { var t = e.target, typing = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable), pl = document.getElementById("player"); if (pl && !pl.hidden) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" || e.key === "/" && !typing) { e.preventDefault(); open() } });
var h = document.querySelector(".hero-actions"); if (h) { var b = document.createElement("button"); b.type = "button"; b.className = "fq-b"; b.innerHTML = ICO + "<span>Search rules, routes, sessions</span><kbd>/</kbd>"; b.onclick = function () { open() }; h.insertAdjacentElement("afterend", b) }
var m = /[?&]q=([^&]*)/.exec(location.search); if (m) { var v = m[1].replace(/\+/g, " "); try { v = decodeURIComponent(v) } catch (e) { } open(v) }
})();
