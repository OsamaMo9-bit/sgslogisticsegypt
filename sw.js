/* SGS Logistics Gate: shows pickup/drop reminders and team alerts on the phone, with sound */
self.addEventListener("install", function () { self.skipWaiting(); });
/* speed: the site's own files are kept on the device.
   name.js?v=N    : kept until N changes (so always raise N when a file changes)
   other files    : shown from the device, refreshed quietly for next time
   pages (.html)  : the newest from the web; on a slow network the kept copy opens first and refreshes itself when a newer one arrives */
var STORE = "sgs-files-2";
/* GitHub hands out copies up to 10 minutes old and ignores ?v=N, so just after a publish the new number can bring the OLD file.
   every file of one publish carries the same date: a file older than its page is out of date, so it is never kept */
var newest = 0;
function date(a) { return Date.parse(a.headers.get("last-modified") || "") || 0; }
function known() {
  if (newest) return Promise.resolve(newest);
  return caches.open(STORE).then(function (s) { return s.match(new URL("index.html", self.registration.scope).href); }).then(function (k) { newest = Math.max(newest, k ? date(k) : 0); return newest; });
}
function old(a, page) { var d = date(a); return !!(d && page && d < page - 60000); }
/* save a page together with the scripts and styles it needs (three at a time), so the kept copy opens whole */
function keep(key, res) {
  var page = date(res), whole = true; newest = Math.max(newest, page);
  return caches.open(STORE).then(function (s) {
    /* some hosts shorten page addresses (portal.html opens as /portal): keep a plain copy, because a redirected one cannot open a page */
    var copy = res.clone(); if (res.redirected) copy = new Response(copy.body, { status: res.status, headers: res.headers });
    return res.text().then(function (h) {
      var need = [], m, x = /(?:src|href)="([\w./-]+\.(?:js|css)\?v=[\w.]+)"/g;
      while ((m = x.exec(h))) need.push(new URL(m[1], key).href);
      function next() {
        var f = need.shift(); if (!f) return null;
        return s.match(f).then(function (hit) {
          return hit || fetch(f, { cache: "no-cache" }).then(function (a) { if (a.ok && !old(a, page)) return s.put(f, a); whole = false; });
        }).catch(function () { whole = false; }).then(next);
      }
      return Promise.all([next(), next(), next()]);
    }).then(function () { return whole ? s.put(key, copy).then(function () { return true; }) : false; });
  });
}
self.addEventListener("message", function (e) {
  if (!e.data || e.data.type !== "sgs-warm") return;
  var list = ["index.html", "portal.html", "map.html", "inductions.html", "app.html"];
  e.waitUntil((function next() { var f = list.shift(); if (!f) return; var key = new URL(f, self.registration.scope).href; return fetch(key, { cache: "no-cache" }).then(function (a) { if (a.ok) return keep(key, a); }).catch(function () {}).then(next); })());
});
self.addEventListener("fetch", function (e) {
  var r = e.request; if (r.method !== "GET") return;
  var u = new URL(r.url), root = new URL("./", self.registration.scope);
  if (u.origin !== root.origin || u.pathname.indexOf(root.pathname) !== 0) return;
  if (r.mode === "navigate") {
    /* the newest page if it comes at once; otherwise the kept copy after 0.4 seconds.
       "no-cache": always ask the web if the page changed, never trust the browser's own 10-minute copy.
       if the kept copy was shown and the web has a newer page, tell the page so it can refresh itself */
    var key = u.origin + u.pathname.replace(/\/$/, "/index.html"), shown = null;
    var web = fetch(new Request(r.url, { cache: "no-cache", credentials: "same-origin" })).then(function (a) {
      /* a redirected answer cannot be used for opening a page: let the browser follow it itself */
      return a.redirected ? fetch(r) : a;
    });
    var kept = function () { return caches.open(STORE).then(function (s) { return s.match(key); }); };
    var answer = new Promise(function (yes) {
      setTimeout(function () { kept().then(function (k) { if (k && shown === null) { shown = k.clone(); yes(k); } }); }, 400);
      web.then(function (a) { if (shown === null) { shown = false; yes(a.clone()); } }, function () { kept().then(function (k) { if (shown === null) { shown = false; yes(k || Response.error()); } }); });
    });
    e.waitUntil(Promise.all([web, answer]).then(function (x) {
      var a = x[0]; if (!a.ok) return;
      var fresh = a.clone();
      return keep(key, a.clone()).then(function (whole) {
        if (!shown || !whole) return;
        return Promise.all([shown.text(), fresh.text()]).then(function (t) {
          if (t[0] !== t[1]) return self.clients.get(e.resultingClientId).then(function (c) { if (c) c.postMessage({ type: "sgs-new" }); });
        });
      });
    }).catch(function () {}));
    e.respondWith(answer);
    return;
  }
  if (!/\.(js|css|woff2|webp|jpg|png|webmanifest)$/.test(u.pathname) || /\/sw\.js$/.test(u.pathname) || r.cache === "no-store" || r.cache === "reload") return;
  var fixed = /^\?v=[\w.]+$/.test(u.search); if (!fixed && u.search) return;
  e.respondWith(caches.open(STORE).then(function (s) {
    return s.match(r).then(function (hit) {
      if (hit && fixed) return hit;
      var web = fetch(r).then(function (a) {
        if (a.ok && a.type === "basic") { var c = a.clone(); e.waitUntil(known().then(function (page) { if (fixed && old(c, page)) return; return s.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { var x = new URL(k.url); return x.pathname === u.pathname && x.search !== u.search; }).map(function (k) { return s.delete(k); })); }).then(function () { return s.put(r, c); }); })); }
        return a;
      });
      if (hit) { e.waitUntil(web.catch(function () {})); return hit; }
      return web;
    });
  }));
});
/* throw away copies kept by an earlier version of this file, then show the true files: Home reopens itself, other pages offer a refresh */
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    var gone = ks.filter(function (k) { return /^sgs-files-/.test(k) && k !== STORE; });
    return Promise.all(gone.map(function (k) { return caches.delete(k); })).then(function () { return self.clients.claim(); }).then(function () {
      if (!gone.length) return;
      return self.clients.matchAll({ type: "window" }).then(function (list) {
        list.forEach(function (c) {
          if (/\/(index\.html)?$/.test(new URL(c.url).pathname) && "navigate" in c) c.navigate(c.url).catch(function () {});
          else c.postMessage({ type: "sgs-new" });
        });
      });
    });
  }));
});
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  var tag = d.tag || "", reminder = /^(pick|drop):/.test(tag);
  var title = d.title || "SGS Logistics Gate";
  e.waitUntil(Promise.all([
    /* system notification: sound on (the phone's notification sound), strong vibration,
       pickup and drop reminders stay on screen until tapped */
    self.registration.showNotification(title, {
      body: d.body || "", icon: "app-192.png", badge: "icon-192.png", tag: tag || undefined,
      renotify: true, silent: false, requireInteraction: reminder,
      vibrate: reminder ? [400, 150, 400, 150, 700] : [250, 100, 250],
      timestamp: Date.now(), data: { url: d.url || "portal.html" },
      actions: reminder ? [{ action: "open", title: "Open my trip" }] : []
    }),
    /* if the portal is open, it plays the reminder chime and shows a banner */
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      list.forEach(function (c) { c.postMessage({ type: "sgs-push", title: title, body: d.body || "", reminder: reminder }); });
    })
  ]));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  /* "I arrived safe" or a tap on a shared-trip notification: go back to the open portal without reloading it */
  var act = (e.notification.data && e.notification.data.act) || "";
  var url = new URL((e.notification.data && e.notification.data.url) || "portal.html", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if (list[i].url.indexOf(self.registration.scope) === 0 && "focus" in list[i]) { if (act && /\/portal(\.html)?([?#]|$)/.test(list[i].url)) { list[i].postMessage({ type: "sgs-open", act: act }); return list[i].focus(); } list[i].navigate(url); return list[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
