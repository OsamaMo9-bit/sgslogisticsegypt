/* SGS Logistics Egypt: the three Sutherland offices at their exact Google Maps places.
   Home: "Exact location" buttons under the office cards, and the view from above without the site menu on top of it.
   Map: "Show on map" in Offices opens the building inside the big map screen.
   Also keeps Google's map squares on whole pixels, so no thin lines show when the browser zoom is not 100%. */
(function () {
"use strict";
var P = {
  taw: { n: "Cairo TAW", cid: "3603669139666728517", id: "ChIJmTA_RKM9WBQRRXbfTf3NAjI" },
  matajer: { n: "Alexandria Matajer", cid: "8293137481298022067", id: "ChIJ8VVeb53F9RQRsw4_rpkkF3M" },
  post: { n: "Alexandria Post Office", cid: "4090179267096382989", id: "ChIJt1ZNJ87D9RQRDY7yal88wzg" }
};
function emb(p) { return "https://www.google.com/maps?cid=" + p.cid + "&t=k&z=18&hl=en&output=embed" }
function ext(p) { return "https://www.google.com/maps/search/?api=1&query=Sutherland+Global+Services&query_place_id=" + p.id }
function $(i) { return document.getElementById(i) }
var css = document.createElement("style");
css.textContent = "body.aerial #dock{display:none!important}.ae{overflow:hidden}.ae .ah{position:relative;z-index:1}.ae .ah #at{font-size:20px}.ae #af{flex:none;transform-origin:0 0}" +
".plc{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;margin:22px auto 0;padding:0 16px}.plc p{flex-basis:100%;margin:0 0 2px;text-align:center;font-size:16px;color:inherit;opacity:.85}.plc button{display:inline-flex;align-items:center;gap:9px;min-height:46px;padding:0 20px;border:1px solid rgba(142,209,252,.45);border-radius:999px;background:rgba(20,18,66,.86);color:#fff;font:600 16px/1 inherit;font-family:inherit;cursor:pointer;transition:background .2s,transform .2s}.plc button:hover{background:#D6206E;border-color:#D6206E}.plc button:active{transform:scale(.96)}.plc button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}.plc svg{width:18px;height:18px;fill:none;stroke:#FF7FB4;stroke-width:2}.plc button:hover svg{stroke:#fff}html[data-theme=light] .plc button:not(:hover){background:#fff;color:#16143F;border-color:#C9CDE8}html[data-theme=light] .plc button:not(:hover) svg{stroke:#D6206E}@media(max-width:520px){.plc button{width:100%;justify-content:center}}";
document.head.appendChild(css);

/* draw the map at a whole number of screen pixels per map pixel */
function fit(f, w, h) {
  var d = window.devicePixelRatio || 1, s = Math.max(1, Math.round(d)) / d;
  f.style.width = 2 * Math.ceil(w / s / 2) + "px"; f.style.height = 2 * Math.ceil(h / s / 2) + "px"; f.style.maxWidth = "none"; /* even, so the middle of the map is a whole pixel */
  f.style.transformOrigin = "0 0"; f.style.transform = Math.abs(s - 1) < .01 ? "" : "scale(" + s + ")";
}

/* Home */
var af = $("af"), at = $("at"), ao = $("ao"), ax = $("ax"), row = document.querySelector(".logos-row");
if (af && at && ax) {
  var ae = af.parentNode, back = null, one = false, lay = function () { if (!document.body.classList.contains("aerial")) return; var d = window.devicePixelRatio || 1, h = ae.querySelector(".ah").getBoundingClientRect().height; af.style.marginTop = (Math.ceil(h * d - .01) - h * d) / d + "px"; fit(af, ae.clientWidth, Math.min(ae.clientHeight, innerHeight) - h) };
  if (window.ResizeObserver) new ResizeObserver(lay).observe(ae);
  new MutationObserver(lay).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", lay);
  var open = function (p) { back = document.activeElement; one = true; at.textContent = p.n; af.src = emb(p); ao.href = ext(p); ax.textContent = "Close"; document.body.classList.add("aerial"); lay(); ax.focus() };
  ax.addEventListener("click", function () { if (one) { one = false; ax.textContent = "Back to map"; if (back) back.focus() } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("aerial")) ax.click() });
  if (row) {
    var box = document.createElement("div"); box.className = "plc"; box.innerHTML = "<p>See each building from above</p>";
    Object.keys(P).forEach(function (k) { var b = document.createElement("button"); b.type = "button"; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>' + P[k].n; b.onclick = function () { open(P[k]) }; box.appendChild(b) });
    row.after(box);
  }
}

/* Map */
var gm = $("gM"), ew = document.querySelector(".ew"), of = $("sv-of");
if (gm && ew && of) {
  var lay2 = function () { if (ew.contains(gm)) fit(gm, ew.clientWidth, ew.clientHeight - 78) };
  if (window.ResizeObserver) new ResizeObserver(lay2).observe(ew); addEventListener("resize", lay2); lay2();
  [].forEach.call(of.querySelectorAll(".gh"), function (c, i) {
    var p = P[["taw", "matajer", "post"][i]], a = c.querySelector("a"); if (!p || !a) return;
    var b = document.createElement("button"); b.type = "button"; b.className = a.className.replace(/\bg\b/, "").trim(); b.style.marginTop = "12px"; b.textContent = "Show on map"; a.before(b, " ");
    b.onclick = function () { gm.src = emb(p); gm.title = p.n + " office on Google Maps"; ew.classList.add("lv"); ew.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }) };
  });
}
})();
