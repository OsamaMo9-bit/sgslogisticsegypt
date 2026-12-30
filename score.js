/* SGS Logistics Egypt: background music for the Library Hub sessions (score.js v1).
   Every session has its own piece: key, speed, chords and melody. It is played by the browser itself, so there is
   nothing to download and no licence to pay. It drops under the guide's voice and comes back up when she stops.
   SGSScore.play(session, shelf) / stop() / duck(yes). notes() and build() are separate so the pieces can be checked. */
(function () {
"use strict";
/* one mood for each shelf: policy is warm, the app is bright and light, the SPOC tools are calm and steady */
var MOOD = [
  { bpm: 66, scale: [0, 2, 4, 5, 7, 9, 11], roads: [[0, 5, 3, 4], [0, 4, 5, 3], [3, 0, 4, 5], [0, 2, 3, 4]], cut: 1500 },
  { bpm: 80, scale: [0, 2, 4, 5, 7, 9, 11], roads: [[3, 4, 5, 0], [0, 3, 5, 4], [5, 3, 0, 4], [0, 4, 3, 3]], cut: 2100 },
  { bpm: 72, scale: [0, 2, 3, 5, 7, 8, 10], roads: [[0, 5, 2, 6], [0, 3, 5, 4], [5, 6, 0, 0], [0, 2, 6, 3]], cut: 1700 }
];
var ROOT = [48, 50, 45, 53, 47, 52, 46], STEP = [[0, 2, 4, 7, 4, 2], [0, 4, 2, 7, 9, 7], [7, 4, 2, 4, 0, 2], [0, 2, 7, 4, 9, 4], [4, 0, 7, 2, 4, 9]];
/* eighth notes that stay silent, so the melody breathes */
var REST = [[1, 6], [3, 6, 7], [2, 5], [1, 4, 7], [3, 5, 7]];
function hz(n) { return 440 * Math.pow(2, (n - 69) / 12) }
function piece(i, shelf) { var m = MOOD[shelf] || MOOD[0]; return { m: m, beat: 60 / (m.bpm + i % 5), root: ROOT[i % 7], road: m.roads[(i * 3 + 1) % 4], step: STEP[i % 5], rest: REST[(i * 2 + 1) % 5] } }
/* everything that sounds in one bar: [kind, seconds from the start of the bar, note, length, strength] */
function notes(p, bar) {
  var s = p.m.scale, out = [], d = p.road[bar % 4], b = p.beat, part = Math.floor(bar / 4) % 4;
  function n(k) { var o = Math.floor(k / 7); return p.root + 12 * o + s[k - 7 * o] }
  [0, 2, 4].forEach(function (k) { out.push(["pad", 0, n(d + k) + 12, b * 4.6, .8]) }); if (part > 1) out.push(["pad", 0, n(d + 8) + 12, b * 4.6, .4]);
  out.push(["bass", 0, n(d) - 12, b * 2.6, 1]); if (part) out.push(["bass", b * 2.5, n(d + 4) - 12, b * 1.4, .6]);
  /* the melody enters after two bars, and rests for a bar at the end of every fourth line */
  if (bar > 1 && !(part === 3 && bar % 4 === 3)) for (var e = 0; e < 8; e++) if (p.rest.indexOf(e) < 0) out.push(["key", e * b / 2, n(d + p.step[(e + bar) % 6]) + 24, b * 2.2, (e ? .55 : .85) + .12 * Math.sin(bar * 2.1 + e * 1.7)]);
  if (part === 2 && bar % 2 === 0) out.push(["bell", b * 1.5, n(d + 9) + 24, b * 4, .5]);
  return out;
}
/* the room: a short, soft echo made from fading noise */
function room(c) {
  var len = Math.round(c.sampleRate * 1.8), buf = c.createBuffer(2, len, c.sampleRate);
  for (var ch = 0; ch < 2; ch++) { var d = buf.getChannelData(ch), low = 0; for (var k = 0; k < len; k++) { low += ((Math.random() * 2 - 1) - low) * .35; d[k] = low * Math.pow(1 - k / len, 2.6) } }
  return buf;
}
function build(c, out, p, lite) {
  var bus = c.createGain(), tone = c.createBiquadFilter(), wet = null; tone.type = "lowpass"; tone.frequency.value = p.m.cut; tone.Q.value = .3; bus.connect(tone); tone.connect(out);
  if (!lite && c.createConvolver) { var r = c.createConvolver(); wet = c.createGain(); wet.gain.value = .5; r.buffer = room(c); tone.connect(r); r.connect(wet); wet.connect(out) }
  function voice(type, f, t, up, len, peak, pan, hold) {
    var o = c.createOscillator(), g = c.createGain(), end = t + len; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + up);
    if (hold) { g.gain.setValueAtTime(peak, Math.max(t + up, end - len * .35)); g.gain.linearRampToValueAtTime(0, end) } else { g.gain.exponentialRampToValueAtTime(Math.max(peak * .002, 1e-5), end); g.gain.linearRampToValueAtTime(0, end + .03) }
    o.connect(g); if (pan && c.createStereoPanner) { var s = c.createStereoPanner(); s.pan.value = pan; g.connect(s); s.connect(bus) } else g.connect(bus);
    o.start(t); o.stop(end + .05);
  }
  return { bus: bus, off: function () { try { bus.disconnect(); tone.disconnect(); if (wet) wet.disconnect() } catch (e) {} },
    bar: function (n, t) { notes(p, n).forEach(function (x) { var k = x[0], at = t + x[1], f = hz(x[2]), l = x[3], v = x[4];
      if (k === "pad") { voice("triangle", f * .9985, at, l * .3, l, .05 * v, -.35, 1); if (!lite) voice("sine", f * 1.0015, at, l * .35, l, .05 * v, .35, 1) }
      else if (k === "bass") voice("sine", f, at, .05, l, .15 * v, 0);
      else if (k === "key") { voice("sine", f, at, .012, l, .085 * v, .15); voice("sine", f * 2, at, .008, l * .45, .022 * v, .15) }
      else { voice("sine", f, at, .01, l, .035 * v, -.2); voice("sine", f * 2.76, at, .006, l * .3, .008 * v, -.2) } }) } };
}
var C = null, out = null, now = null, ducked = false, LOUD = 1, LOW = .42;
function wake() { if (C && now && C.state !== "running" && !document.hidden && C.resume) { var q = C.resume(); if (q && q.catch) q.catch(function () {}) } }
function stop(slow) {
  if (!now) return; var a = now; now = null; clearInterval(a.timer); a.b.bus.gain.cancelScheduledValues(C.currentTime); a.b.bus.gain.setTargetAtTime(0, C.currentTime, slow || .45);
  setTimeout(function () { a.b.off(); if (!now && C.suspend) { var q = C.suspend(); if (q && q.catch) q.catch(function () {}) } }, 2600);
}
function play(i, shelf) {
  var A = window.AudioContext || window.webkitAudioContext; if (!A) return; if (now && now.i === i) return wake();
  try { if (!C) { C = new A(); var lim = C.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 8; out = C.createGain(); out.gain.value = LOUD; out.connect(lim); lim.connect(C.destination) } } catch (e) { return }
  stop(.8);
  var p = piece(i, shelf), b = build(C, out, p, !!window.SGSLITE), n = 0, next = 0, me = now = { i: i, b: b };
  b.bus.gain.value = 0; wake();
  /* write the next bar shortly before it is due; nothing is written while the browser still blocks sound */
  function ahead() { if (now !== me || C.state !== "running") return; if (!next) { next = C.currentTime + .15; b.bus.gain.setTargetAtTime(1, C.currentTime, 1.2) } if (next < C.currentTime) next = C.currentTime + .1; while (next < C.currentTime + 1.5) { b.bar(n++, next); next += p.beat * 4 } }
  ahead(); me.timer = setInterval(ahead, 350);
}
function duck(yes) { ducked = !!yes; if (out) { out.gain.cancelScheduledValues(C.currentTime); out.gain.setTargetAtTime(ducked ? LOW : LOUD, C.currentTime, ducked ? .25 : .9) } }
/* browsers allow sound only after a tap or a key: start then. Never play on in a hidden tab */
["pointerdown", "keydown", "touchend"].forEach(function (k) { document.addEventListener(k, wake, { capture: true, passive: true }) });
document.addEventListener("visibilitychange", function () { if (!C) return; if (document.hidden) { if (C.suspend) { var q = C.suspend(); if (q && q.catch) q.catch(function () {}) } } else wake() });
window.SGSScore = { play: play, stop: stop, duck: duck, piece: piece, notes: notes, build: build, state: function () { return { on: !!now, i: now ? now.i : null, ctx: C ? C.state : null, ducked: ducked, level: out ? out.gain.value : null } } };
})();
