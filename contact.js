/* SGS Logistics Gate, portal Contact: five slides (contact.js v4)
   - A short photo banner with the 24/7 hotline note replaces the tall van picture.
   - "What do you need?" is five slides: Emergency, Late cab, Write to us, Chat, Admins.
     Tap a name in the row above them (or swipe, or use the arrows) to move between them.
   - Each slide has its photo, the steps to follow and the button that does it.
   - "Write to us" holds the Logistics team mailbox form itself; "Admins" holds the
     admin contact cards. The hotline menu sits on the Late cab slide.
   Contact details and policy wording are the site's own. No slide moves by itself. */
(function () {
"use strict";
var D = document, tries = 0, IOS = "cubic-bezier(.32,.72,0,1)";
var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");
function still() { return !!(RM && RM.matches) || !D.documentElement.animate }
var HOT = "01000094944";
var PX = function (id, w) { return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + w };
var TOP = PX(7681562, 1600), TOPURL = "https://www.pexels.com/photo/a-group-of-people-wearing-headsets-7681562/";
function sv(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>' }
var IC = {
  sos: sv("M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"),
  call: sv("M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"),
  mail: sv("M4 4h16v16H4zM4 6l8 7 8-7"),
  chat: sv("M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z"),
  admin: sv("M16 11a4 4 0 10-8 0 4 4 0 008 0zM4 21a8 8 0 0116 0"),
  prev: sv("M15 6l-6 6 6 6"), next: sv("M9 6l6 6-6 6")
};
/* key, tab name, icon, colour, title, photo, alt, focus, steps */
var S = [
  ["sos", "Emergency", "sos", "#E53935", "Emergency or unsafe right now", PX(6415566, 900), "A woman checking her phone on a city street at night", "68% 40%",
    ["Call the hotline " + HOT + ".", "Press 1 for Alexandria or 2 for Cairo.", "Press 4 for urgent admin.", "Then share where you are."]],
  ["late", "Late cab", "call", "#1FD14B", "My cab is late or there is a problem on the trip", PX(13801669, 900), "A man in the back of a cab looking at his phone", "50% 38%",
    ["Call the hotline " + HOT + " on the spot and choose your city.", "If your cab is more than 15 minutes late, the transport admin validates another cab for you.", "Report what happened in the app within 48 hours."]],
  ["mail", "Write to us", "mail", "#7A2A8F", "Write to the Logistics team", PX(17781874, 900), "Hands typing a message on a laptop", "45% 50%",
    ["Pick a subject.", "Write your message with your route number and date.", "Press Write the email, then send it from your mail app. Replies within 48 hours."]],
  ["chat", "Chat", "chat", "#0A84FF", "Chat with the Logistics team", PX(4240541, 900), "A colleague texting on her phone at her desk", "76% 52%",
    ["Open the chat.", "Write your question. Add your route number if it is about a trip.", "The team replies in the chat within 48 hours."]],
  ["adm", "Admins", "admin", "#C2185B", "Reach a Logistics Egypt admin", PX(8867482, 900), "A support team standing together by a window", "58% 30%",
    ["Call or email the admin you need."]]
];

function init() {
  var v = D.getElementById("v-contact"), cg = v && v.querySelector(".cg"), ctq = v && v.querySelector(".ctq");
  if (!v || !cg || !ctq) { if (++tries < 80) setTimeout(init, 100); return }
  if (v.hasAttribute("data-guided")) return; v.setAttribute("data-guided", "");

  var css = D.createElement("style"); css.id = "ctg-css"; css.textContent = [
    "#v-contact .ill.pic{display:none!important}#v-contact .ctq,#v-contact .cg{display:none!important}",
    /* banner */
    "#v-contact .ctbn{position:relative;overflow:hidden;margin:18px 0 0;border-radius:22px;height:clamp(130px,18vw,190px);background:#16143F}",
    "#v-contact .ctbn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;filter:saturate(.9) contrast(1.06) brightness(.97)}",
    "#v-contact .ctbn::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,14,45,.92),rgba(15,14,45,.55) 48%,rgba(15,14,45,.05)),linear-gradient(135deg,rgba(194,24,91,.22),rgba(22,20,63,.18))}",
    "#v-contact .ctbn>div{position:absolute;z-index:1;left:clamp(16px,3vw,28px);right:16px;top:50%;transform:translateY(-50%);max-width:560px}",
    "#v-contact .ctbn h3{margin:0;font-size:clamp(22px,3vw,30px);line-height:1.15;color:#fff}",
    "#v-contact .ctbn .ctb{margin-top:10px;color:#E6E4F7}",
    "#v-contact .ctbn a.phc{position:absolute;z-index:1;right:10px;bottom:8px;font-size:10px;color:#fff;opacity:.7;text-decoration:none}",
    /* heading, tab row, arrows */
    "#v-contact .cts{margin:24px 0 0}#v-contact .cts>h3{margin:0 0 4px;font-size:21px}#v-contact .cts>p{margin:0 0 12px;color:var(--soft);font-size:15px}",
    "#v-contact .cts-bar{display:flex;align-items:center;gap:10px}",
    "#v-contact .cts-tabs{position:relative;flex:1;min-width:0;display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(255,255,255,.07);overflow-x:auto;scrollbar-width:none}#v-contact .cts-tabs::-webkit-scrollbar{display:none}",
    "#v-contact .cts-tabs button{position:relative;z-index:1;flex:1 0 auto;display:flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:0 14px;border:0;border-radius:999px;background:none;color:#DDE3FF;font:600 15px/1 inherit;white-space:nowrap;cursor:pointer;transition:color .3s " + IOS + "}",
    "#v-contact .cts-tabs button svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
    "#v-contact .cts-tabs button[aria-selected=true]{color:#fff}",
    "#v-contact .cts-th{position:absolute;left:0;top:0;height:0;border-radius:999px;background:#D6206E;box-shadow:0 8px 22px -10px rgba(214,32,110,.95);pointer-events:none}",
    "#v-contact .cts-ar{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}",
    "#v-contact .cts-ar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#v-contact .cts-ar:disabled{opacity:.35;cursor:default}",
    "#v-contact .cts-tabs button:focus-visible,#v-contact .cts-ar:focus-visible{outline:3px solid var(--sky);outline-offset:2px}",
    "@media(max-width:620px){#v-contact .cts-ar{display:none}#v-contact .cts-tabs button{padding:0 12px;font-size:14px}}",
    /* the slides */
    "#v-contact .cts-track{display:grid;grid-auto-flow:column;grid-auto-columns:100%;gap:16px;margin-top:14px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;border-radius:24px}#v-contact .cts-track::-webkit-scrollbar{display:none}",
    "#v-contact .cts-s{scroll-snap-align:start;scroll-snap-stop:always;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);min-height:400px;border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05)}",
    "#v-contact .cts-s.sos{border-color:rgba(229,57,53,.55)}",
    "#v-contact .cts-ph{position:relative;min-height:220px;background:#1D1A52}",
    "#v-contact .cts-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.9) contrast(1.06) brightness(.97)}",
    "#v-contact .cts-ph::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,9,35,.88),rgba(10,9,35,.1) 60%),linear-gradient(135deg,rgba(194,24,91,.2),rgba(22,20,63,.16))}",
    "#v-contact .cts-ph>div{position:absolute;z-index:1;left:20px;right:20px;bottom:18px;color:#fff}",
    "#v-contact .cts-ph i{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-style:normal;margin-bottom:10px;box-shadow:0 8px 20px -8px rgba(0,0,0,.6)}",
    "#v-contact .cts-ph i svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
    "#v-contact .cts-ph h4{margin:0;font-size:clamp(20px,2.4vw,26px);line-height:1.2;color:#fff}",
    "#v-contact .cts-bd{padding:22px 22px 24px;display:flex;flex-direction:column;gap:14px;min-width:0}",
    "#v-contact .cts-bd ol{margin:0;padding:0;list-style:none;counter-reset:s;display:grid;gap:10px}",
    "#v-contact .cts-bd li{counter-increment:s;display:grid;grid-template-columns:28px 1fr;gap:10px;font-size:15.5px;line-height:1.45}",
    "#v-contact .cts-bd li::before{content:counter(s);width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(142,209,252,.16);color:var(--sky);font-weight:700;font-size:13px}",
    "#v-contact .cts-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:auto}",
    "#v-contact .cts-row .btn{flex:1 1 180px;margin:0;min-height:50px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:16px;font-weight:600}",
    "#v-contact .cts-row .btn.red{background:#E53935;border-color:#E53935;color:#fff}",
    "#v-contact .cts-bd .ivr{margin:0}",
    "#v-contact .cts-bd .f{display:block;margin:0}#v-contact .cts-bd .f span{display:block;font-size:14px;color:var(--soft);margin-bottom:6px}",
    "#v-contact .cts-bd .f select,#v-contact .cts-bd .f textarea{width:100%}#v-contact .cts-bd textarea{min-height:96px}",
    "#v-contact .cts-to{margin:0;font-size:14px;color:var(--soft)}#v-contact .cts-to b{color:var(--ink);word-break:break-all}",
    "#v-contact .cts-bd .msg:empty{display:none}",
    /* admin cards */
    "#v-contact .cta{display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}#v-contact .cta-c>*{min-width:0}",
    "#v-contact .cta-c{display:grid;grid-template-columns:56px 1fr;gap:12px 14px;align-items:center;padding:16px;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}",
    "#v-contact .cta-av{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:19px;color:#fff;background:linear-gradient(135deg,#D6206E,#5B2266)}",
    "#v-contact .cta-c h5{margin:0;font-size:17px}#v-contact .cta-c p{margin:2px 0 0;font-size:13px;color:var(--soft)}",
    "#v-contact .cta-ln{grid-column:1/-1;display:grid;gap:6px;font-size:14px}#v-contact .cta-ln a{color:var(--ink);text-decoration:none;word-break:break-all}#v-contact .cta-ln span{color:var(--soft);margin-right:6px}",
    "#v-contact .cta-c .cts-row{grid-column:1/-1;margin:0}#v-contact .cta-c .cts-row .btn{flex:1 1 0;min-height:46px;min-width:0}",
    "@media(max-width:760px){#v-contact .cts-s{grid-template-columns:1fr;min-height:0}#v-contact .cts-ph{min-height:170px}#v-contact .cts-bd{padding:18px}}",
    /* day mode */
    "html[data-theme=light] #v-contact .cts-tabs{background:rgba(118,118,128,.12)}html[data-theme=light] #v-contact .cts-tabs button{color:#1C1C1E}html[data-theme=light] #v-contact .cts-tabs button[aria-selected=true]{color:#fff}",
    "html[data-theme=light] #v-contact .cts-ar{background:#fff;border-color:rgba(60,60,67,.18);color:#1C1C1E}",
    "html[data-theme=light] #v-contact .cts-s,html[data-theme=light] #v-contact .cta-c{background:#fff;border-color:rgba(60,60,67,.14)}",
    "html[data-theme=light] #v-contact .cts-bd li::before{background:rgba(11,106,168,.1);color:#0B6AA8}html[data-theme=light] #v-contact .cts>p,html[data-theme=light] #v-contact .cta-c p,html[data-theme=light] #v-contact .cta-ln span,html[data-theme=light] #v-contact .cts-to{color:#55537A}",
    "html[data-theme=light] #v-contact .cta-ln a,html[data-theme=light] #v-contact .cts-to b{color:#1A1838}",
    "@media(prefers-reduced-motion:reduce){#v-contact .cts-track{scroll-behavior:auto}#v-contact .cts-tabs button{transition:none}}"
  ].join("\n"); D.head.appendChild(css);

  /* banner, with the 24/7 note on it */
  var pic = v.querySelector(".ill.pic"), badge = v.querySelector(".ctb"), credit = pic && pic.querySelector("a.phc");
  var bn = D.createElement("div"); bn.className = "ctbn";
  bn.innerHTML = '<img src="' + TOP + '" alt="A smiling support team wearing headsets" decoding="async"><div><h3>How can we help?</h3></div>' +
    '<a class="phc" href="' + TOPURL + '" target="_blank" rel="noopener">Photo: Mikhail Nilov, Pexels</a>';
  if (badge) bn.querySelector("div").appendChild(badge);
  if (credit) credit.remove();
  ctq.parentNode.insertBefore(bn, ctq);

  /* the slides */
  var g = D.createElement("section"); g.className = "cts"; g.setAttribute("aria-roledescription", "carousel"); g.setAttribute("aria-label", "Ways to reach the Logistics team");
  g.innerHTML = "<h3>What do you need?</h3><p>Tap a choice. Each one shows the steps and the button to use.</p>" +
    '<div class="cts-bar"><button type="button" class="cts-ar" data-d="-1" aria-label="Previous">' + IC.prev + '</button><div class="cts-tabs" role="tablist" aria-label="Choices"><span class="cts-th" aria-hidden="true"></span>' +
    S.map(function (s, i) { return '<button type="button" role="tab" id="ctt-' + s[0] + '" aria-controls="cts-' + s[0] + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + IC[s[2]] + "<span>" + s[1] + "</span></button>" }).join("") +
    '</div><button type="button" class="cts-ar" data-d="1" aria-label="Next">' + IC.next + "</button></div>" +
    '<div class="cts-track" tabindex="-1">' + S.map(function (s, i) {
      return '<article class="cts-s ' + s[0] + '" id="cts-' + s[0] + '" role="tabpanel" aria-roledescription="slide" aria-labelledby="ctt-' + s[0] + '">' +
        '<div class="cts-ph"><img alt="' + s[6] + '" loading="' + (i ? "lazy" : "eager") + '" decoding="async" src="' + s[5] + '" style="object-position:' + s[7] + '" onerror="this.remove()"><div><i style="background:' + s[3] + '">' + IC[s[2]] + "</i><h4>" + s[4] + "</h4></div></div>" +
        '<div class="cts-bd"><ol>' + s[8].map(function (t) { return "<li><span>" + t + "</span></li>" }).join("") + '</ol><div class="cts-x"></div></div></article>';
    }).join("") + "</div>";
  bn.parentNode.insertBefore(g, ctq.nextSibling);
  function body(k) { return g.querySelector("#cts-" + k + " .cts-x") }
  function put(k, html) { var x = body(k); x.insertAdjacentHTML("beforebegin", html); x.remove() }

  /* emergency and late cab: call buttons; the hotline menu goes on the late cab slide */
  put("sos", '<div class="cts-row"><a class="btn red" href="tel:' + HOT + '">Call ' + HOT + "</a></div>");
  var hc = [].slice.call(cg.querySelectorAll(".cc")).filter(function (c) { return /Hotline/.test((c.querySelector("h3") || {}).textContent || "") })[0], ivr = hc && hc.querySelector(".ivr");
  if (ivr) body("late").parentNode.insertBefore(ivr, body("late"));
  put("late", '<div class="cts-row"><a class="btn" href="tel:' + HOT + '">Call the hotline</a></div>');

  /* write to us: the mailbox form itself, same fields, buttons and handlers */
  var dl = cg.querySelector(".cc.dl"), mb = body("mail");
  if (dl) {
    var to = D.createElement("p"); to.className = "cts-to"; var addr = dl.querySelector("p b"); to.innerHTML = "To <b></b>"; to.lastChild.textContent = addr ? addr.textContent : "";
    [to].concat([].slice.call(dl.querySelectorAll("label.f"))).forEach(function (n) { mb.parentNode.insertBefore(n, mb) });
    var row = dl.querySelector(".row"), msg = dl.querySelector(".msg");
    if (row) { row.className = "cts-row"; mb.parentNode.insertBefore(row, mb) }
    if (msg) mb.parentNode.insertBefore(msg, mb);
    var ol = g.querySelector("#cts-mail ol"); if (ol) ol.remove();
  }
  mb.remove();

  /* chat */
  put("chat", '<div class="cts-row"><a class="btn" href="#" data-do="chat">Open the chat</a></div>');
  g.addEventListener("click", function (e) {
    var a = e.target.closest('a[data-do="chat"]'); if (!a) return; e.preventDefault();
    var go = ctq.querySelector('[data-go="help"]'); if (go) go.click(); else if (typeof window.show === "function") window.show("help");
  });

  /* admins: contact cards built from the admin cards' own details */
  var cards = [].slice.call(cg.querySelectorAll(".cc:not(.dl)")).filter(function (c) { return /Logistics Egypt admin/.test(c.textContent) });
  var wrap = D.createElement("div"); wrap.className = "cta";
  cards.forEach(function (c) {
    var name = (c.querySelector("h3") || {}).textContent || "", ini = (c.querySelector(".av") || {}).textContent || "",
      tel = c.querySelector('a[href^="tel:"]'), mail = c.querySelector('a[href^="mailto:"]');
    var t = tel ? tel.getAttribute("href").slice(4) : "", m = mail ? mail.getAttribute("href").slice(7) : "";
    var d = D.createElement("div"); d.className = "cta-c";
    d.innerHTML = '<div class="cta-av" aria-hidden="true"></div><div><h5></h5><p>Logistics Egypt admin</p></div><div class="cta-ln"></div><div class="cts-row"></div>';
    d.querySelector(".cta-av").textContent = ini; d.querySelector("h5").textContent = name;
    var ln = d.querySelector(".cta-ln"), rw = d.querySelector(".cts-row");
    if (t) { ln.insertAdjacentHTML("beforeend", '<div><span>Mobile</span><a href="tel:' + t + '"></a></div>'); ln.lastChild.lastChild.textContent = t; rw.insertAdjacentHTML("beforeend", '<a class="btn" href="tel:' + t + '">Call</a>') }
    if (m) { ln.insertAdjacentHTML("beforeend", '<div><span>Email</span><a href="mailto:' + m + '"></a></div>'); ln.lastChild.lastChild.textContent = m; rw.insertAdjacentHTML("beforeend", '<a class="btn s" href="mailto:' + m + '">Email</a>') }
    wrap.appendChild(d);
  });
  var ab = body("adm"); ab.parentNode.insertBefore(wrap, ab); ab.remove();
  var aol = g.querySelector("#cts-adm ol"); if (aol && cards.length) aol.remove();

  /* moving between slides */
  var track = g.querySelector(".cts-track"), tabs = [].slice.call(g.querySelectorAll("[role=tab]")), th = g.querySelector(".cts-th"), slides = [].slice.call(track.children), cur = -1, last = null;
  var arrows = [].slice.call(g.querySelectorAll(".cts-ar"));
  function thumb(move) {
    var b = tabs[cur]; if (!b || !b.offsetWidth) return;
    var to = { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight };
    th.style.transform = "translate(" + to.x + "px," + to.y + "px)"; th.style.width = to.w + "px"; th.style.height = to.h + "px";
    if (move && last && !still()) th.animate([{ transform: "translate(" + last.x + "px," + last.y + "px)", width: last.w + "px" }, { transform: "translate(" + to.x + "px," + to.y + "px)", width: to.w + "px" }], { duration: 420, easing: IOS });
    last = to;
  }
  function mark(i, move) {
    if (i === cur) return; cur = i;
    tabs.forEach(function (b, k) { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1 });
    arrows[0].disabled = i === 0; arrows[1].disabled = i === S.length - 1;
    thumb(move);
    var bar = tabs[i].parentNode; if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: tabs[i].offsetLeft - (bar.clientWidth - tabs[i].offsetWidth) / 2, behavior: still() ? "auto" : "smooth" });
  }
  function go(i) { i = Math.max(0, Math.min(S.length - 1, i)); track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: still() ? "auto" : "smooth" }); mark(i, true) }
  tabs.forEach(function (b, i) { b.addEventListener("click", function () { go(i) }) });
  arrows.forEach(function (a) { a.addEventListener("click", function () { go(cur + +a.dataset.d) }) });
  g.querySelector(".cts-tabs").addEventListener("keydown", function (e) {
    var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); go(cur + d); tabs[cur].focus();
  });
  var tm = 0; track.addEventListener("scroll", function () {
    clearTimeout(tm); tm = setTimeout(function () { var w = (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth) || 1; mark(Math.max(0, Math.min(S.length - 1, Math.round(track.scrollLeft / w))), true) }, 90);
  }, { passive: true });
  function settle() { last = null; thumb(false) }
  mark(0, false);
  addEventListener("resize", settle); addEventListener("load", settle); if (D.fonts && D.fonts.ready) D.fonts.ready.then(settle);
  /* the Contact tab may open after this runs: place the thumb once it is on screen */
  new MutationObserver(function () { if (v.classList.contains("on")) setTimeout(settle, 30) }).observe(v, { attributes: true, attributeFilter: ["class"] });
}
if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init); else init();
})();
