/* SGS Logistics Gate, portal Contact: one guided chooser (contact.js v1)
   - A short photo banner with the 24/7 hotline note replaces the tall van picture.
   - "What do you need?" is one table of choices. Tap a row and it opens with a photo,
     the steps to follow and the button that does it (call, chat, email, admins).
   - The mailbox form, admin and hotline cards keep their details, with even buttons.
   Contact details and policy wording are the site's own. Nothing moves with reduced motion. */
(function () {
"use strict";
var D = document, tries = 0, IOS = "cubic-bezier(.32,.72,0,1)";
var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");
function still() { return !!(RM && RM.matches) || !D.documentElement.animate }
var HOT = "01000094944", MAIL = "transportationegypt@sutherlandglobal.com";
var PX = function (id, w) { return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + w };
var VAN = "https://nplrkrpovsiflkqnvejr.supabase.co/storage/v1/object/public/site/van-contact.webp";
function sv(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>' }
var IC = {
  sos: sv("M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"),
  call: sv("M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"),
  mail: sv("M4 4h16v16H4zM4 6l8 7 8-7"),
  chat: sv("M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z"),
  admin: sv("M16 11a4 4 0 10-8 0 4 4 0 008 0zM4 21a8 8 0 0116 0"),
  chev: sv("M9 6l6 6-6 6")
};
/* each choice: key, icon, colour, title, when to use it, photo, alt, focus, steps, actions */
var C = [
  ["sos", "sos", "#E53935", "Emergency or unsafe right now", "Call first, then share where you are", VAN, "A white Toyota HiAce with the Sutherland logo", "50% 60%",
    ["Call the hotline " + HOT + ".", "Press 1 for Alexandria or 2 for Cairo.", "Press 4 for urgent admin."],
    [["tel", "Call " + HOT, "tel:" + HOT, "red"]]],
  ["late", "call", "#1FD14B", "My cab is late or there is a problem on the trip", "Hotline, 24/7", PX(8121753, 900), "A colleague on the phone outside the office", "40% 8%",
    ["Call the hotline " + HOT + " on the spot and choose your city: 1 Alexandria, 2 Cairo.", "Then press 1 for information or 2 for complaints.", "If your cab is more than 15 minutes late, the transport admin validates another cab for you.", "Report what happened in the app within 48 hours."],
    [["tel", "Call the hotline", "tel:" + HOT, ""]]],
  ["mail", "mail", "#7A2A8F", "A question about my route, pickup point or refund", "Logistics team mailbox, replies within 48 hours", PX(7582648, 900), "Two colleagues writing notes together at a table", "50% 12%",
    ["Pick a subject in the mailbox form below.", "Write your message with your route number and date.", "Press Write the email, then send it from your mail app."],
    [["form", "Open the mailbox form", "#", ""], ["mailto", "Email the team", "mailto:" + MAIL, "s"]]],
  ["chat", "chat", "#0A84FF", "Chat with the Logistics team", "Message us in the portal", "img/13-s.webp", "A smiling colleague in a bright office", "50% 30%",
    ["Open the chat.", "Write your question. Add your route number if it is about a trip.", "The team replies in the chat within 48 hours."],
    [["chat", "Open the chat", "#", ""]]],
  ["adm", "admin", "#C2185B", "Reach a Logistics Egypt admin", "Call or email an admin directly", PX(8938637, 900), "A colleague working on a laptop at a table", "60% 45%",
    ["See the admin cards below.", "Call or email the admin you need."],
    [["admins", "Show the admins", "#", ""]]]
];

function init() {
  var v = D.getElementById("v-contact"), cg = v && v.querySelector(".cg"), ctq = v && v.querySelector(".ctq");
  if (!v || !cg || !ctq) { if (++tries < 80) setTimeout(init, 100); return }
  if (v.hasAttribute("data-guided")) return; v.setAttribute("data-guided", "");

  var css = D.createElement("style"); css.id = "ctg-css"; css.textContent = [
    /* banner */
    "#v-contact .ill.pic{display:none!important}#v-contact .ctq{display:none}",
    "#v-contact .ctbn{position:relative;overflow:hidden;margin:18px 0 0;border-radius:22px;height:clamp(140px,20vw,210px);background:#16143F}",
    "#v-contact .ctbn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 58%}",
    "#v-contact .ctbn::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,14,45,.92),rgba(15,14,45,.55) 48%,rgba(15,14,45,.05))}",
    "#v-contact .ctbn>div{position:absolute;z-index:1;left:clamp(16px,3vw,28px);top:50%;transform:translateY(-50%);max-width:min(420px,70%)}",
    "#v-contact .ctbn h3{margin:0;font-size:clamp(22px,3vw,30px);line-height:1.15;color:#fff}",
    "#v-contact .ctbn .ctb{margin-top:10px;color:#E6E4F7}",
    "#v-contact .ctbn a.phc{position:absolute;z-index:1;right:10px;bottom:8px;font-size:10px;color:#fff;opacity:.7;text-decoration:none}",
    /* the table of choices */
    "#v-contact .ctg{margin:22px 0 0}#v-contact .ctg>h3{margin:0 0 4px;font-size:21px}#v-contact .ctg>p{margin:0 0 12px;color:var(--soft);font-size:15px}",
    "#v-contact .ctl{border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05)}",
    "#v-contact .ctr+.ctr{border-top:1px solid rgba(255,255,255,.09)}",
    "#v-contact .ctr>button{display:grid;grid-template-columns:40px 1fr 20px;gap:14px;align-items:center;width:100%;min-height:68px;padding:12px 16px;border:0;background:none;color:inherit;text-align:left;font:inherit;cursor:pointer}",
    "#v-contact .ctr>button:focus-visible{outline:3px solid var(--sky);outline-offset:-3px}",
    "#v-contact .ctr i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-style:normal}",
    "#v-contact .ctr i svg,#v-contact .ctr .cv svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
    "#v-contact .ctr b{display:block;font-size:16px;line-height:1.3}#v-contact .ctr small{display:block;margin-top:2px;font-size:13px;color:var(--soft)}",
    "#v-contact .ctr .cv svg{stroke:var(--soft);transition:transform .4s " + IOS + "}#v-contact .ctr.open .cv svg{transform:rotate(90deg)}",
    "#v-contact .ctr.ct-sos>button b{color:#FF8A8A}",
    "#v-contact .ctp{display:none;overflow:hidden}#v-contact .ctr.open .ctp{display:block}",
    "#v-contact .ctp>div{display:grid;gap:16px;padding:2px 16px 18px}@media(min-width:700px){#v-contact .ctp>div{grid-template-columns:minmax(0,220px) 1fr;align-items:start}}",
    "#v-contact .ctp img{width:100%;height:150px;object-fit:cover;border-radius:16px;display:block;background:#1D1A52}",
    "#v-contact .ctp ol{margin:0;padding:0;list-style:none;counter-reset:s;display:grid;gap:9px}",
    "#v-contact .ctp li{counter-increment:s;display:grid;grid-template-columns:26px 1fr;gap:10px;font-size:15px;line-height:1.45}",
    "#v-contact .ctp li::before{content:counter(s);width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:rgba(142,209,252,.16);color:var(--sky);font-weight:700;font-size:13px}",
    "#v-contact .ctp .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}",
    "#v-contact .ctp .row .btn{flex:1 1 200px;margin:0;min-height:48px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:16px;word-break:break-word}",
    "#v-contact .ctp .btn.red{background:#E53935;border-color:#E53935;color:#fff}",
    /* even buttons and tidy cards below */
    "#v-contact .ctw{margin:28px 0 0;font-size:21px}",
    "#v-contact .cc .row .btn{flex:1 1 0;min-width:130px;min-height:48px;margin:0;display:flex;align-items:center;justify-content:center;font-size:16px;line-height:1.2}",
    "#v-contact .cc.ctflash{animation:ctfl 1.6s " + IOS + "}@keyframes ctfl{0%,40%{box-shadow:0 0 0 3px var(--sky)}100%{box-shadow:0 0 0 0 transparent}}",
    /* day mode */
    "html[data-theme=light] #v-contact .ctl{background:#fff;border-color:rgba(60,60,67,.14)}html[data-theme=light] #v-contact .ctr+.ctr{border-color:rgba(60,60,67,.12)}",
    "html[data-theme=light] #v-contact .ctr small,html[data-theme=light] #v-contact .ctg>p{color:#55537A}html[data-theme=light] #v-contact .ctr .cv svg{stroke:#8E8E93}",
    "html[data-theme=light] #v-contact .ctr.ct-sos>button b{color:#C0262D}html[data-theme=light] #v-contact .ctp li::before{background:rgba(11,106,168,.1);color:#0B6AA8}",
    "@media(prefers-reduced-motion:reduce){#v-contact .ctr .cv svg{transition:none}#v-contact .cc.ctflash{animation:none}}"
  ].join("\n"); D.head.appendChild(css);

  /* banner, with the 24/7 note moved onto it */
  var pic = v.querySelector(".ill.pic"), badge = v.querySelector(".ctb"), credit = pic && pic.querySelector("a.phc");
  var bn = D.createElement("div"); bn.className = "ctbn";
  bn.innerHTML = '<img src="' + VAN + '" alt="A white Toyota HiAce with the Sutherland logo" decoding="async"><div><h3>How can we help?</h3></div>';
  if (badge) bn.querySelector("div").appendChild(badge);
  if (credit) bn.appendChild(credit);
  ctq.parentNode.insertBefore(bn, ctq);

  /* the chooser */
  var g = D.createElement("section"); g.className = "ctg"; g.setAttribute("aria-label", "Choose how to reach us");
  g.innerHTML = "<h3>What do you need?</h3><p>Tap one. We show you the steps and the right button.</p>" +
    '<div class="ctl">' + C.map(function (c, i) {
      return '<div class="ctr ct-' + c[0] + '"><button type="button" aria-expanded="false" aria-controls="ctp-' + c[0] + '" id="ctb-' + c[0] + '"><i style="background:' + c[2] + '">' + IC[c[1]] + "</i><span><b>" + c[3] + "</b><small>" + c[4] + '</small></span><span class="cv">' + IC.chev + "</span></button>" +
        '<div class="ctp" id="ctp-' + c[0] + '" role="region" aria-labelledby="ctb-' + c[0] + '"><div><img alt="' + c[6] + '" loading="lazy" decoding="async" data-src="' + c[5] + '" style="object-position:' + c[7] + '" onerror="this.remove()"><div><ol>' +
        c[8].map(function (s) { return "<li><span>" + s + "</span></li>" }).join("") + '</ol><div class="row">' +
        c[9].map(function (a) { return '<a class="btn ' + a[3] + '" data-do="' + a[0] + '" href="' + a[2] + '">' + a[1] + "</a>" }).join("") + "</div></div></div></div></div>";
    }).join("") + "</div>";
  bn.parentNode.insertBefore(g, ctq.nextSibling);

  var w = D.createElement("h3"); w.className = "ctw"; w.textContent = "Write to the team or call an admin"; cg.parentNode.insertBefore(w, cg);

  var R = [].slice.call(g.querySelectorAll(".ctr"));
  function close(r) {
    var p = r.querySelector(".ctp"), b = r.querySelector("button");
    b.setAttribute("aria-expanded", "false");
    if (still()) { r.classList.remove("open"); return }
    var h = p.offsetHeight; p.animate([{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 300, easing: IOS }).onfinish = function () { r.classList.remove("open") };
  }
  function open(r) {
    var p = r.querySelector(".ctp"), b = r.querySelector("button"), im = p.querySelector("img[data-src]");
    if (im) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src") }
    r.classList.add("open"); b.setAttribute("aria-expanded", "true");
    if (still()) return;
    var h = p.offsetHeight;
    p.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 420, easing: IOS });
    [].slice.call(p.querySelectorAll("img,li,.row")).forEach(function (n, i) {
      n.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 70 + i * 40, easing: IOS, fill: "backwards" });
    });
  }
  R.forEach(function (r) {
    r.querySelector("button").addEventListener("click", function () {
      var was = r.classList.contains("open");
      R.forEach(function (x) { if (x !== r && x.classList.contains("open")) close(x) });
      if (was) close(r); else open(r);
    });
  });

  function flash(el) { if (!el) return; el.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "center" }); el.classList.remove("ctflash"); void el.offsetWidth; el.classList.add("ctflash") }
  g.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-do]"); if (!a) return;
    var k = a.getAttribute("data-do");
    if (k === "form") { e.preventDefault(); var dl = v.querySelector(".cc.dl"); flash(dl); var m = D.getElementById("ctM"); if (m) setTimeout(function () { m.focus({ preventScroll: true }) }, 400) }
    else if (k === "admins") { e.preventDefault(); var cards = [].slice.call(cg.querySelectorAll(".cc:not(.dl)")).filter(function (c) { return /Logistics Egypt admin/.test(c.textContent) }); flash(cards[0]); cards.slice(1).forEach(function (c) { c.classList.remove("ctflash"); void c.offsetWidth; c.classList.add("ctflash") }) }
    else if (k === "chat") { e.preventDefault(); var go = ctq.querySelector('[data-go="help"]'); if (go) go.click(); else if (typeof window.show === "function") window.show("help") }
  });
}
if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init); else init();
})();
