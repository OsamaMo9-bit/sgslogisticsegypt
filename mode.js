/* SGS Logistics Egypt: one dark / day switch for every page.
   Load it in <head> (no defer) right after mode.css, so the saved mode is set before the page paints.
   Sets <html data-theme="light|dark">, remembers the choice in localStorage ("sgs-theme"),
   opens dark until someone picks, and keeps open tabs in step. */
(function () {
  "use strict";
  /* older browsers: count everything as on screen, so nothing waits for a feature they do not have */
  if (!window.IntersectionObserver) window.IntersectionObserver = function (f) {
    var me = this; this.observe = function (el) { setTimeout(function () { f([{ target: el, isIntersecting: true, intersectionRatio: 1 }], me); }, 0); };
    this.unobserve = this.disconnect = function () {};
  };
  /* a picture from another site that this network blocks: no broken-picture box. The logo becomes the company name. */
  addEventListener("error", function (e) {
    var i = e.target; if (!i || i.tagName !== "IMG" || !i.src || i.src.indexOf(location.origin + "/") === 0) return;
    if (/sutherland-logo/.test(i.src) && i.parentNode) {
      i.onerror = null; var t = document.createElement("span"); t.textContent = "SUTHERLAND"; t.className = i.className;
      t.style.cssText = "font-weight:700;letter-spacing:.14em;font-size:15px;white-space:nowrap"; i.parentNode.replaceChild(t, i);
    } else i.style.visibility = "hidden";
  }, true);
  addEventListener("load", function (e) { var i = e.target; if (i && i.tagName === "IMG" && i.style.visibility === "hidden") i.style.visibility = ""; }, true);

  /* a slow device (it can't keep up with 60 pictures a second, or saves data): the moving backgrounds draw less often */
  window.SGSLITE = !!(navigator.connection && navigator.connection.saveData);
  addEventListener("load", function () { setTimeout(function () {
    var n = 0, late = 0, was = 0;
    requestAnimationFrame(function f(t) { if (document.hidden) return; if (was && t - was > 24) late++; was = t; if (++n < 60) requestAnimationFrame(f); else if (late > 20) window.SGSLITE = true; });
  }, 1500); });

  var KEY = "sgs-theme", root = document.documentElement;

  /* which page group this is, for the day styles in mode.css */
  var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (file.indexOf(".") < 0) file += ".html";
  var PG = { "index.html": "site", "home.html": "site", "portal.html": "app", "map.html": "app",
             "admin.html": "admin", "gate-classic.html": "gate", "inductions.html": "ind" };
  if (PG[file]) root.setAttribute("data-pg", PG[file]);
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: light)") : null;

  function read() {
    var v = "";
    try {
      v = localStorage.getItem(KEY) || "";
      if (!v) { /* carry over the admin page's old day / night choice */
        var old = localStorage.getItem("sgs_admin_theme");
        if (old === "day" || old === "night") { v = old === "day" ? "light" : "dark"; localStorage.setItem(KEY, v); }
      }
    } catch (e) {}
    return v === "light" || v === "dark" ? v : "";
  }
  function device() { return "dark"; } /* always opens dark, until someone picks day mode */
  function current() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }

  var meta = document.querySelector('meta[name="theme-color"]'), metaDark = meta ? meta.getAttribute("content") : "";
  function apply(t) {
    root.setAttribute("data-theme", t);
    root.style.colorScheme = t;
    root.classList.toggle("day", t === "light"); /* the admin page's own day styles key off this class */
    if (meta) meta.setAttribute("content", t === "light" ? "#F2F2F7" : metaDark);
    var b = document.querySelectorAll(".sgs-mode");
    for (var i = 0; i < b.length; i++) label(b[i], t);
  }
  apply(read() || device());

  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
  function label(b, t) {
    var toDay = t === "dark", txt = toDay ? "Switch to day mode" : "Switch to dark mode";
    b.innerHTML = toDay ? SUN : MOON;
    b.setAttribute("aria-label", txt);
    b.title = txt;
  }

  function set(t) {
    try { localStorage.setItem(KEY, t); } catch (e) {}
    root.classList.add("sgs-mode-anim");
    apply(t);
    setTimeout(function () { root.classList.remove("sgs-mode-anim"); }, 400);
  }

  /* where the switch goes: the trailing end of each page's top bar */
  var HOSTS = [
    ["#dock .t", "dock"],       /* index.html tab bar */
    [".lnav > div", "lnav"],    /* inductions.html */
    [".w > .top", "row"],       /* admin.html */
    [".wrap > .mark", "row"],   /* portal.html, map.html */
    [".hero > .nav", "row"]     /* home.html */
  ];
  function mount() {
    if (document.querySelector(".sgs-mode")) return;
    var b = document.createElement("button"), host = null, kind = "float";
    b.type = "button";
    b.className = "sgs-mode";
    for (var i = 0; i < HOSTS.length; i++) { host = document.querySelector(HOSTS[i][0]); if (host) { kind = HOSTS[i][1]; break; } }
    if (!host) host = document.body;
    b.classList.add("sgs-mode--" + kind);
    if (kind === "row") host.classList.add("sgs-mode-host");
    host.appendChild(b);
    label(b, current());
    b.addEventListener("click", function () { set(current() === "light" ? "dark" : "light"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();

  /* follow the device until someone picks, and keep other open tabs in step */
  if (mq) {
    var onDev = function () { if (!read()) apply(device()); };
    if (mq.addEventListener) mq.addEventListener("change", onDev); else if (mq.addListener) mq.addListener(onDev);
  }
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(read() || device()); });
  /* pages kept in the back/forward cache pick up a change made on another page */
  window.addEventListener("pageshow", function () { var t = read(); if (t && t !== current()) apply(t); });

  window.sgsTheme = { get: current, set: set };

  /* keep the site's own files on the device (sw.js), so the next visit opens at once */
  if ("serviceWorker" in navigator && location.protocol === "https:" && window.top === window)
    window.addEventListener("load", function () { setTimeout(function () { navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(function () {}); }, 1500); });
  var used = false, told = false, born = Date.parse(document.lastModified) || 0;
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (n) { window.addEventListener(n, function () { used = true; }, { passive: true, capture: true }); });
  function newer(now) {
    if (told) return; told = true;
    if (now) { location.reload(); return; }
    var b = document.createElement("button"); b.type = "button"; b.id = "sgs-new"; b.textContent = "New version. Refresh";
    b.style.cssText = "position:fixed;left:50%;top:calc(64px + env(safe-area-inset-top));transform:translateX(-50%);z-index:9999;padding:11px 18px;border:0;border-radius:999px;background:#D6206E;color:#fff;font:600 14px Inter,system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.35);cursor:pointer;white-space:nowrap";
    b.onclick = function () { location.reload(); }; document.body.appendChild(b);
  }
  /* ask the web for the page's date: soon after opening, and when a tab left open is looked at again (at most every 5 minutes) */
  var asked = 0;
  function check() {
    if (told || document.hidden || !born || Date.now() - asked < 300000) return; asked = Date.now();
    fetch(location.pathname, { method: "HEAD", cache: "no-store" }).then(function (a) {
      var d = a.ok ? Date.parse(a.headers.get("last-modified") || "") : 0; if (!d || d < born + 60000) return;
      /* one try by itself for each new version, so it can never go round in circles */
      var again = false; try { again = sessionStorage.getItem("sgs-try") === String(d); sessionStorage.setItem("sgs-try", String(d)); } catch (e) { again = true; }
      if (!again) newer(!used);
    }).catch(function () {});
  }
  if (window.top === window && /^http/.test(location.protocol)) {
    window.addEventListener("load", function () { setTimeout(check, 4000); });
    document.addEventListener("visibilitychange", check);
  }
  /* a newer page arrived after the kept copy opened: refresh at once if nobody has touched the page yet, otherwise offer a small button */
  if ("serviceWorker" in navigator && window.top === window) {
    navigator.serviceWorker.addEventListener("message", function (e) { if (e.data && e.data.type === "sgs-new") newer(!used); });
    if (navigator.serviceWorker.startMessages) navigator.serviceWorker.startMessages();
  }
  /* once a visit, when the page is quiet: save the main pages too, so opening the next one does not wait for the network */
  if ("serviceWorker" in navigator && window.top === window && !(navigator.connection && navigator.connection.saveData))
    window.addEventListener("load", function () { setTimeout(function () {
      try { if (sessionStorage.getItem("sgs-warm")) return; sessionStorage.setItem("sgs-warm", "1"); } catch (e) {}
      navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage({ type: "sgs-warm" }); });
    }, 3000); });
  /* fetch a page as soon as someone points at its link */
  var seen = {}, net = navigator.connection;
  function ahead(e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (!a || a.origin !== location.origin || !/\.html$/.test(a.pathname) || a.pathname === location.pathname || seen[a.href] || (net && net.saveData)) return;
    seen[a.href] = 1;
    var l = document.createElement("link"); l.rel = "prefetch"; l.href = a.href.split("#")[0]; document.head.appendChild(l);
  }
  document.addEventListener("pointerover", ahead, { passive: true });
  document.addEventListener("touchstart", ahead, { passive: true });
})();
