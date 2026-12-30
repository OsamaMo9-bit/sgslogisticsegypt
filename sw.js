/* SGS Logistics Egypt: shows pickup/drop reminders and team alerts on the phone, with sound */
self.addEventListener("install", function () { self.skipWaiting(); });
/* speed: the site's own files are kept on the device.
   name.js?v=N    : kept until N changes (so always raise N when a file changes)
   other files    : shown from the device, refreshed quietly for next time
   pages (.html)  : always the newest from the web; the kept copy is only for when there is no connection */
var STORE = "sgs-files-1";
self.addEventListener("fetch", function (e) {
  var r = e.request; if (r.method !== "GET") return;
  var u = new URL(r.url), root = new URL("./", self.registration.scope);
  if (u.origin !== root.origin || u.pathname.indexOf(root.pathname) !== 0) return;
  if (r.mode === "navigate") {
    /* a slow network gets the kept copy after 1.5 seconds; the new one is still saved for next time */
    var web = fetch(r).then(function (a) { if (a.ok) { var c = a.clone(); e.waitUntil(caches.open(STORE).then(function (s) { return s.put(u.origin + u.pathname, c); })); } return a; });
    var kept = function () { return caches.match(u.origin + u.pathname); };
    e.waitUntil(web.catch(function () {}));
    e.respondWith(new Promise(function (yes) {
      setTimeout(function () { kept().then(function (k) { if (k) yes(k); }); }, 1500);
      web.then(yes, function () { kept().then(function (k) { yes(k || Response.error()); }); });
    }));
    return;
  }
  if (!/\.(js|css|woff2|webp|jpg|png|webmanifest)$/.test(u.pathname) || /\/sw\.js$/.test(u.pathname) || r.cache === "no-store" || r.cache === "reload") return;
  var fixed = /^\?v=[\w.]+$/.test(u.search); if (!fixed && u.search) return;
  e.respondWith(caches.open(STORE).then(function (s) {
    return s.match(r).then(function (hit) {
      if (hit && fixed) return hit;
      var web = fetch(r).then(function (a) {
        if (a.ok && a.type === "basic") { var c = a.clone(); e.waitUntil(s.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { var x = new URL(k.url); return x.pathname === u.pathname && x.search !== u.search; }).map(function (k) { return s.delete(k); })); }).then(function () { return s.put(r, c); })); }
        return a;
      });
      if (hit) { e.waitUntil(web.catch(function () {})); return hit; }
      return web;
    });
  }));
});
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  var tag = d.tag || "", reminder = /^(pick|drop):/.test(tag);
  var title = d.title || "SGS Logistics Egypt";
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
    for (var i = 0; i < list.length; i++) { if (list[i].url.indexOf(self.registration.scope) === 0 && "focus" in list[i]) { if (act && /portal\.html/.test(list[i].url)) { list[i].postMessage({ type: "sgs-open", act: act }); return list[i].focus(); } list[i].navigate(url); return list[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
