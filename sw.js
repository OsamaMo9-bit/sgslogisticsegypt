/* SGS Logistics Egypt: shows pickup/drop reminders and team alerts on the phone, with sound */
self.addEventListener("install", function () { self.skipWaiting(); });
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
      body: d.body || "", icon: "icon-192.png", badge: "icon-192.png", tag: tag || undefined,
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
  var url = new URL((e.notification.data && e.notification.data.url) || "portal.html", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if (list[i].url.indexOf(self.registration.scope) === 0 && "focus" in list[i]) { list[i].navigate(url); return list[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
