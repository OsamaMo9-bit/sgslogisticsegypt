/* SGS Logistics Egypt: background music for the Library Hub sessions (score.js v2).
   Every session has its own piece: key, speed, chords and melody. It is played by the browser itself, so there is
   nothing to download and no licence to pay. It drops under the guide's voice and comes back up when she stops.
   SGSScore.play(session, shelf) / stop() / duck(yes). notes() and build() are separate so the pieces can be checked. */
(function () {
"use strict";
/* the sound of a learning video: light wooden mallets, a soft plucked string, round bass and a quiet tick. Always in a major key.
   policy is relaxed, the app is the liveliest, the SPOC tools sit between */
var MOOD = [
  { bpm: 92, roads: [[0, 4, 5, 3], [0, 3, 0, 4], [0, 5, 3, 4], [0, 2, 3, 4]] },
  { bpm: 104, roads: [[0, 3, 4, 3], [3, 4, 0, 5], [0, 4, 3, 4], [0, 5, 1, 4]] },
  { bpm: 97, roads: [[0, 1, 3, 0], [0, 3, 5, 4], [3, 0, 4, 0], [0, 4, 1, 3]] }
];
var ROOT = [48, 50, 53, 47, 51, 45, 52], MAJOR = [0, 2, 4, 5, 7, 9, 11];
/* the little tune on the mallets: a step of the chord for each eighth note, "." is a rest */
var TUNE = ["0.24.2.4", "4.2.0.2.", "0.4.7.42", "2.4.42.0", "7.4.2.4.", "02.4.7.4", "4..24.7."], PLUCK = ["..x..x.x", "x..x..x.", "..x.x.x.", ".x..x..x"];
function hz(n) { return 440 * Math.pow(2, (n - 69) / 12) }
function piece(i, shelf) { var m = MOOD[shelf] || MOOD[0]; return { m: m, cut: 5200, beat: 60 / (m.bpm + i % 4), root: ROOT[i % 7], road: m.roads[(i * 3 + 1) % 4], tune: TUNE[i % 7], turn: TUNE[(i + 3) % 7], pluck: PLUCK[(i * 3 + 2) % 4] } }
/* everything that sounds in one bar: [kind, seconds from the start of the bar, note, length, strength]. It builds up part by part, then thins out again */
function notes(p, bar) {
  var out = [], d = p.road[bar % 4], b = p.beat, part = Math.floor(bar / 4) % 4, tune = bar % 4 === 3 ? p.turn : p.tune, e;
  function n(k) { var o = Math.floor(k / 7); return p.root + 12 * o + MAJOR[k - 7 * o] }
  [0, 2, 4].forEach(function (k) { out.push(["pad", 0, n(d + k) + 12, b * 4.3, .6]) });
  out.push(["bass", 0, n(d) - 12, b * 1.6, 1]); out.push(["bass", b * 2, n(d + (part % 2 ? 4 : 0)) - 12, b * 1.2, .75]);
  for (e = 0; e < 8; e++) {
    if (tune[e] !== ".") out.push(["mallet", e * b / 2, n(d + +tune[e]) + 24, b * .9, (e % 4 ? .62 : .9) + .08 * Math.sin(bar * 2.1 + e)]);
    if (part && p.pluck[e] === "x") [0, 2, 4].forEach(function (k, z) { out.push(["pluck", e * b / 2 + z * .012, n(d + k) + 12, b * .7, .6]) });
    if (part > 0 && e % 2) out.push(["tick", e * b / 2, 0, .05, e % 4 === 3 ? .8 : .5]);
  }
  if (part > 1) { out.push(["thud", 0, 0, .2, 1]); out.push(["thud", b * 2, 0, .2, .8]) }
  if (part === 2 && bar % 2) out.push(["mallet", b * 3, n(d + 7) + 24, b * 1.4, .55]);
  return out;
}
/* the room: a short, soft echo made from fading noise */
function room(c) {
  var len = Math.round(c.sampleRate * .9), buf = c.createBuffer(2, len, c.sampleRate);
  for (var ch = 0; ch < 2; ch++) { var d = buf.getChannelData(ch), low = 0; for (var k = 0; k < len; k++) { low += ((Math.random() * 2 - 1) - low) * .35; d[k] = low * Math.pow(1 - k / len, 2.6) } }
  return buf;
}
function build(c, out, p, lite) {
  var bus = c.createGain(), tone = c.createBiquadFilter(), wet = null; tone.type = "lowpass"; tone.frequency.value = p.cut; tone.Q.value = .3; bus.connect(tone); tone.connect(out);
  if (!lite && c.createConvolver) { var r = c.createConvolver(); wet = c.createGain(); wet.gain.value = .28; r.buffer = room(c); tone.connect(r); r.connect(wet); wet.connect(out) }
  var hiss = c.createBuffer(1, Math.round(c.sampleRate * .07), c.sampleRate), hd = hiss.getChannelData(0); for (var z = 0; z < hd.length; z++) hd[z] = Math.random() * 2 - 1;
  function voice(type, f, t, up, len, peak, pan, hold) {
    var o = c.createOscillator(), g = c.createGain(), end = t + len; o.type = type; o.frequency.value = f; g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + up);
    if (hold) { g.gain.setValueAtTime(peak, Math.max(t + up, end - len * .35)); g.gain.linearRampToValueAtTime(0, end) } else { g.gain.exponentialRampToValueAtTime(Math.max(peak * .002, 1e-5), end); g.gain.linearRampToValueAtTime(0, end + .03) }
    o.connect(g); if (pan && c.createStereoPanner) { var s = c.createStereoPanner(); s.pan.value = pan; g.connect(s); s.connect(bus) } else g.connect(bus);
    o.start(t); o.stop(end + .05);
  }
  return { bus: bus, off: function () { try { bus.disconnect(); tone.disconnect(); if (wet) wet.disconnect() } catch (e) {} },
    bar: function (n, t) { notes(p, n).forEach(function (x) { var k = x[0], at = t + x[1], f = hz(x[2]), l = x[3], v = x[4];
      if (k === "pad") voice("triangle", f, at, l * .2, l, .018 * v, 0, 1);
      else if (k === "bass") { voice("sine", f, at, .012, l, .15 * v, 0); voice("triangle", f * 2, at, .008, l * .4, .025 * v, 0) }
      else if (k === "mallet") { voice("sine", f, at, .004, l, .1 * v, .2); voice("sine", f * 3.93, at, .003, .09, .028 * v, .2) }
      else if (k === "pluck") { voice("triangle", f, at, .005, l, .034 * v, -.3); if (!lite) voice("sine", f * 2, at, .004, l * .4, .012 * v, -.3) }
      else if (k === "thud") { var o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(110, at); o.frequency.exponentialRampToValueAtTime(48, at + .1); g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12 * v, at + .006); g.gain.exponentialRampToValueAtTime(.0004, at + l); g.gain.linearRampToValueAtTime(0, at + l + .02); o.connect(g); g.connect(bus); o.start(at); o.stop(at + l + .04) }
      else { var q = c.createBufferSource(), h = c.createBiquadFilter(), w = c.createGain(); q.buffer = hiss; h.type = "highpass"; h.frequency.value = 3800; w.gain.value = 0; w.gain.setValueAtTime(0, at); w.gain.linearRampToValueAtTime(.022 * v, at + .002); w.gain.exponentialRampToValueAtTime(.0003, at + l); q.connect(h); h.connect(w); w.connect(bus); q.start(at); q.stop(at + l + .01) } }) } };
}
var C = null, out = null, now = null, ducked = false, LOUD = 1.6, LOW = .62;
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
