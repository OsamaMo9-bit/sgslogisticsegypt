/* SGS Logistics Gate, Library Hub: posters on the inside of a curve (curve.js v2). Own code, no libraries.
   The row drifts and loops, slows under the pointer, and brings the poster you point at forward. Drag or swipe to spin it.
   Each poster is painted once, then drawn as thin upright slices, so the picture itself bends.
   SGSCurve(canvas, {paint(i) -> {svg, ink, title, done}, open(i), quiet() -> bool}) returns {set(ids)} */
(function () {
"use strict";
var STEP = .36, BACK = .15, FILL = .93, TW = 400, TH = 600, DRIFT = .075, NARROW = 1, PAD = 4;
window.SGSCurve = function (cv, o) {
  var g = cv.getContext("2d"), box = cv.parentElement, tip = box.querySelector(".rl-tip"), calm = matchMedia("(prefers-reduced-motion: reduce)");
  var ids = [], art = {}, lift = {}, W = 0, H = 0, D = 1, F = 400, col = [], pos = 0, v = DRIFT, raf = 0, last = 0, seen = true, slow = 0, late = 0, CELL = 1, px = null, py = 0, hot = null, drag = null, tx = 0, ty = 0;
  function mod(a, n) { return ((a % n) + n) % n }
  function wrap(t, max) { var out = [], line = ""; t.split(" ").forEach(function (w) { var n = line ? line + " " + w : w; if (line && g2.measureText(n).width > max) { out.push(line); line = w } else line = n }); out.push(line); return out }
  var g2;
  /* one flat poster: picture, title, tick. A clear rim at top and bottom keeps the bent edge smooth */
  function print(i) {
    var c = art[i] || (art[i] = document.createElement("canvas")), d = o.paint(i), im = new Image(); c.width = TW; c.height = TH;
    im.onload = function () {
      g2 = c.getContext("2d"); g2.clearRect(0, 0, TW, TH); g2.save(); g2.beginPath(); if (g2.roundRect) g2.roundRect(1, PAD, TW - 2, TH - 2 * PAD, 26); else g2.rect(1, PAD, TW - 2, TH - 2 * PAD); g2.clip();
      g2.drawImage(im, 0, 0, TW, TH);
      var z = d.title.length > 20 ? 51 : 58, L; g2.save(); g2.scale(NARROW, 1); g2.fillStyle = d.ink; g2.textBaseline = "alphabetic";
      do { g2.font = "800 " + z + "px \"Archivo Tight\", Inter, sans-serif"; L = wrap(d.title, 340 / NARROW) } while ((L.length > 3 || L.some(function (x) { return g2.measureText(x).width * NARROW > 344 })) && (z -= 3) > 26);
      L.forEach(function (x, k) { g2.fillText(x, 32 / NARROW, TH - 48 - (L.length - 1 - k) * z * .95) }); g2.restore();
      if (d.done) { g2.fillStyle = "#fff"; g2.beginPath(); g2.arc(350, 50, 25, 0, 7); g2.fill(); g2.strokeStyle = "#16143F"; g2.lineWidth = 6; g2.lineCap = g2.lineJoin = "round"; g2.beginPath(); g2.moveTo(339, 51); g2.lineTo(347, 59); g2.lineTo(362, 42); g2.stroke() }
      g2.restore(); draw()
    };
    im.src = "data:image/svg+xml," + encodeURIComponent(d.svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" '));
  }
  /* where every upright slice of the screen lands on the curve */
  function size() {
    var w = box.clientWidth; if (!w) return; W = w; F = Math.max(350, Math.min(540, W / 3.1)); H = Math.round(F * (W < 700 ? .62 : 1.05)); D = slow ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.round(W * D); cv.height = Math.round(H * D); cv.style.height = H + "px"; col = []; CELL = slow > 1 ? 3 : slow || W < 700 || cv.width > 1700 ? 2 : 1;
    for (var x = 0; x < cv.width; x += CELL) { var u = ((x + CELL / 2) / D - W / 2) / F, a = Math.atan(u) + Math.asin(Math.max(-1, Math.min(1, u * BACK / Math.sqrt(1 + u * u)))); col.push([x, a, (1 + BACK) / (Math.cos(a) + BACK)]) }
    draw();
  }
  function at(a) { var s = (a + pos) / STEP + .5, n = Math.floor(s), k = lift[n] || 0, f = FILL + k * .07, q = (s - n - .5) / f + .5; return { n: n, q: q, k: k } }
  function draw() {
    if (!W || !ids.length) return; g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingQuality = "high";
    var h0 = F * STEP * FILL / (1 + BACK) * 1.5 * D, mid = cv.height * .5, sw = 0;
    for (var j = 0; j < col.length; j++) {
      var c = col[j], p = at(c[1]); if (p.q < 0 || p.q >= 1) continue;
      var n = j + 1 < col.length ? at(col[j + 1][1]) : p; sw = n.n === p.n && n.q > p.q ? (n.q - p.q) * TW : sw || 4;
      var h = h0 * c[2] * (1 + p.k * .1), sx = Math.min(TW - .5, p.q * TW);
      g.drawImage(art[ids[mod(p.n, ids.length)]], sx, 0, Math.min(sw, TW - sx), TH, c[0], mid - h / 2, CELL, h);
    }
  }
  function find() {
    if (px === null || !W || drag && drag.far) return null; var c = col[Math.min(col.length - 1, Math.max(0, Math.floor(px * D / CELL)))], p = at(c[1]), h = F * STEP * FILL / (1 + BACK) * 1.5 * c[2];
    return p.q >= 0 && p.q < 1 && Math.abs(py - H / 2) < h / 2 ? p.n : null;
  }
  function live() { return seen && !document.hidden && !o.quiet() }
  function tick(t) {
    raf = 0; /* the quiet drift needs 30 pictures a second; a hand on it gets every one */ if (px === null && !drag && !keys && t - last < (window.SGSLITE ? 45 : 30) && Math.abs(v) < DRIFT * 1.3) { raf = requestAnimationFrame(tick); return }
    /* a slow computer gets fewer, wider slices */ if (slow < 2) { late = Math.max(0, late + (t - last > (px === null && !drag && !keys ? 62 : 26) && t - last < 400 ? 1 : -1)); if (late > 24) { slow++; late = 0; size() } } var dt = Math.min(.05, (t - last) / 1000 || .016); last = t; hot = find();
    var goal = calm.matches ? 0 : hot !== null ? 0.006 : px !== null ? DRIFT * .4 : DRIFT, busy = false;
    if (keys && aim !== null && !drag) { v = 0; var gap = aim * STEP - pos; pos += calm.matches ? gap : gap * Math.min(1, dt * 9); if (Math.abs(gap) > .001) busy = true; hot = aim } else if (!drag) { v += (goal - v) * Math.min(1, dt * 3.2); pos += v * dt }
    if (hot !== null) lift[hot] = lift[hot] || 0;
    for (var n in lift) { var to = +n === hot ? 1 : 0; lift[n] += (to - lift[n]) * Math.min(1, dt * 9); if (!to && lift[n] < .004) delete lift[n]; else if (Math.abs(to - lift[n]) > .004) busy = true }
    if (tip) { tx += (px === null ? 0 : (px - tx) * Math.min(1, dt * 16)); ty += (px === null ? 0 : (py - ty) * Math.min(1, dt * 16)); tip.style.transform = "translate(" + tx + "px," + ty + "px) translate(-50%,-50%) scale(" + (hot !== null && mouse && !keys ? 1 : 0) + ")" }
    cv.style.cursor = hot !== null ? "pointer" : "grab"; draw();
    if (live() && (!calm.matches || busy || drag || px !== null || Math.abs(v) > .002)) raf = requestAnimationFrame(tick);
  }
  function run() { if (!raf && live()) { last = performance.now(); raf = requestAnimationFrame(tick) } }
  var mouse = false;
  function put(e) { var r = cv.getBoundingClientRect(); if (px === null) { tx = e.clientX - r.left; ty = e.clientY - r.top } px = e.clientX - r.left; py = e.clientY - r.top; mouse = e.pointerType === "mouse" }
  cv.addEventListener("pointermove", function (e) {
    put(e); if (drag) { var dx = e.clientX - drag.x, s = performance.now(), a = -dx / F; if (Math.abs(e.clientX - drag.x0) > 6 && !drag.far) { drag.far = true; try { cv.setPointerCapture(e.pointerId) } catch (x) { } } if (drag.far) { pos += a; v = Math.max(-3, Math.min(3, a / Math.max(.008, (s - drag.t) / 1000))) } drag.x = e.clientX; drag.t = s } run()
  });
  cv.addEventListener("pointerdown", function (e) { if (e.button) return; put(e); keys = false; aim = null; drag = { x: e.clientX, x0: e.clientX, t: performance.now(), far: false }; run() });
  addEventListener("pointerup", function (e) { if (!drag) return; var d = drag; if (d.far && performance.now() - d.t > 90) v = 0; drag = null; if (!d.far && e.target === cv) { put(e); var n = find(); if (n !== null) o.open(ids[mod(n, ids.length)]) } if (e.pointerType !== "mouse") px = null; run() });
  cv.addEventListener("pointercancel", function () { drag = null; px = null; run() });
  cv.addEventListener("pointerleave", function () { if (!drag) px = null; run() });
  /* keyboard: the arrows bring the next poster to the middle, Enter opens it */
  var keys = false, aim = null;
  function middle() { return Math.floor(pos / STEP + .5) }
  function name() { if (ids.length) cv.setAttribute("aria-label", o.paint(ids[mod(aim === null ? middle() : aim, ids.length)]).title + ". Left and right arrows change the session, Enter opens it") }
  cv.addEventListener("focus", function () { if (!cv.matches(":focus-visible")) return; keys = true; aim = middle(); name(); run() });
  cv.addEventListener("blur", function () { keys = false; aim = null; run() });
  cv.addEventListener("keydown", function (e) {
    var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (aim === null) aim = middle(); keys = true;
    if (k) { e.preventDefault(); aim += k; name(); run() } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); o.open(ids[mod(aim, ids.length)]) }
  });
  if (window.ResizeObserver) new ResizeObserver(size).observe(box); else addEventListener("resize", size);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run() }).observe(cv);
  document.addEventListener("visibilitychange", run); if (calm.addEventListener) calm.addEventListener("change", run);
  if (document.fonts && document.fonts.load) { var redo = function () { ids.forEach(print) }; document.fonts.load('800 58px "Archivo Tight"').then(redo, redo); document.fonts.addEventListener && document.fonts.addEventListener("loadingdone", redo) }
  size();
  return { run: run, set: function (list) { var same = ids.join() === list.join(); ids = list.slice(); ids.forEach(print); if (!same) { pos = 0; lift = {} } name(); draw(); run() } }
};
})();
