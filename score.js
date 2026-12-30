/* SGS Logistics Egypt: background music for the Library Hub sessions (score.js v4).
   Every session has its own piece: key, speed, chords and melody. It is played by the browser itself, so there is
   nothing to download and no licence to pay. It drops under the guide's voice and comes back up when she stops.
   SGSScore.play(session, shelf) / stop() / duck(yes). notes() and build() are separate so the pieces can be checked. */
(function () {
"use strict";
/* two styles, both on real-sounding strings: "guitar" is a slow, calm nylon-string guitar, "piano" is a soft, slow piano */
var STYLE = "guitar";
var BPM = { guitar: [60, 66, 63], piano: [68, 74, 71] };
var ROADS = [[[0, 4, 5, 3], [0, 3, 0, 4], [0, 5, 3, 4], [0, 2, 3, 4]], [[0, 3, 4, 3], [3, 4, 0, 5], [0, 4, 3, 4], [0, 5, 1, 4]], [[0, 1, 3, 0], [0, 3, 5, 4], [3, 0, 4, 0], [0, 4, 1, 3]]];
var ROOT = [48, 50, 52, 47, 45, 53, 43], MAJOR = [0, 2, 4, 5, 7, 9, 11];
/* which chord tone the fingers pick on each eighth note, and a slow tune above it; "." is a rest */
var PICK = [".2.4.2..", "..2.4.2.", ".4.2..4.", "..4.2..2", ".2..4.2."], TUNE = ["4.......", "7.....4.", "....2...", "4...7...", "......2.", "2.......", "....4..."];
function hz(n) { return 440 * Math.pow(2, (n - 69) / 12) }
function piece(i, shelf, style) { var y = style || STYLE; shelf = ROADS[shelf] ? shelf : 0; return { y: y, cut: y === "piano" ? 3200 : 2400, beat: 60 / (BPM[y][shelf] + i % 4), root: ROOT[i % 7], road: ROADS[shelf][(i * 3 + 1) % 4], pick: PICK[i % 5], turn: PICK[(i + 2) % 5], tune: TUNE[(i * 2 + 1) % 7], tune2: TUNE[(i * 2 + 4) % 7] } }
/* everything that sounds in one bar: [kind, seconds from the start of the bar, note, length, strength] */
function notes(p, bar) {
  var out = [], d = p.road[bar % 4], b = p.beat, part = Math.floor(bar / 4) % 4, last = bar % 4 === 3, pick = last ? p.turn : p.pick, tune = bar % 2 ? p.tune2 : p.tune, e, k = p.y;
  function n(q) { var o = Math.floor(q / 7); return p.root + 12 * o + MAJOR[q - 7 * o] }
  /* a player is never exactly on the beat, and never plays two notes equally hard */
  function hum(x) { return (Math.sin(bar * 7.3 + x * 3.1) + 1) * .007 }
  out.push([k, hum(9), n(d) - (k === "piano" ? 12 : 0), b * 3, .95]); out.push([k, b * 2 + hum(8), n(d + 4) - (k === "piano" ? 12 : 0), b * 2, .7]);
  for (e = 0; e < 8; e++) {
    if (pick[e] !== "." && !(k === "piano" && e % 2 && part === 0)) out.push([k, e * b / 2 + hum(e), n(d + +pick[e]) + (k === "piano" ? 0 : 12), b * 2, .42 + .12 * Math.sin(bar * 1.7 + e * 2.3)]);
    if (part && !(part === 3 && last) && tune[e] !== ".") out.push([k, e * b / 2 + hum(e + 20), n(d + +tune[e]) + (k === "piano" ? 24 : 12), b * 3, .8]);
  }
  if (part > 1) [0, 2, 4].forEach(function (q) { out.push(["pad", 0, n(d + q) + 12, b * 4.3, .5]) });
  return out;
}
/* one plucked string or one piano note, worked out once and then reused for the notes around it */
var KEPT = {};
function string(c, kind, note) {
  var id = kind + note; if (KEPT[id]) return KEPT[id];
  var R = 22050, f = hz(note), len = Math.round(R * (kind === "piano" ? 3.2 : 4)), buf = c.createBuffer(1, len, R), d = buf.getChannelData(0), k, z, top = 0, real = f;
  if (kind === "guitar") {
    /* a string is a loop of noise that loses its brightness each time it travels round */
    var N = Math.round(R / f + .5), ring = [], low = 0, keep = Math.pow(.001, 1 / (f * (f > 300 ? 3 : 4.4))); real = R / (N - .5);
    for (k = 0; k < N; k++) { low += ((Math.random() * 2 - 1) - low) * .2; ring.push(low) }
    var at = Math.max(1, Math.round(N * .22)), was = ring.slice(); for (k = 0; k < N; k++) ring[k] = was[k] - .8 * was[(k + N - at) % N];
    for (k = 0, z = 0; k < len; k++) { var nx = (z + 1) % N, v = ring[z]; ring[z] = keep * .5 * (v + ring[nx]); d[k] = v; z = nx }
  } else for (var h = 1; h < 9; h++) [-.35, .35].forEach(function (off) {
    /* a piano note is many pure tones; the high ones start softer and fade first */
    var g = f * h * Math.sqrt(1 + .0004 * h * h) + off * h * .5; if (g > R * .45) return;
    var w = 2 * Math.PI * g / R, co = 2 * Math.cos(w), a = 0, b = Math.sin(w), amp = Math.pow(h, -1.75) * (h === 7 ? .3 : 1), fall = Math.exp(-(1.1 + h * .75 + f / 420) / R);
    for (var q = 0; q < len; q++) { d[q] += a * amp; amp *= fall; var t = co * b - a; a = b; b = t }
  });
  var soft = Math.round(R * (kind === "piano" ? .006 : .005)), tail = Math.round(R * .3);
  for (k = 0; k < len; k++) { if (k < soft) d[k] *= k / soft; if (k > len - tail) d[k] *= (len - k) / tail; top = Math.max(top, Math.abs(d[k])) }
  for (k = 0; k < len; k++) d[k] /= top || 1;
  return KEPT[id] = { buf: buf, f: real };
}
/* the room: a short, soft echo made from fading noise */
function room(c) {
  var len = Math.round(c.sampleRate * 2), buf = c.createBuffer(2, len, c.sampleRate);
  for (var ch = 0; ch < 2; ch++) { var d = buf.getChannelData(ch), low = 0; for (var k = 0; k < len; k++) { low += ((Math.random() * 2 - 1) - low) * .35; d[k] = low * Math.pow(1 - k / len, 2.6) } }
  return buf;
}
function build(c, out, p, lite) {
  var bus = c.createGain(), tone = c.createBiquadFilter(), wet = null; tone.type = "lowpass"; tone.frequency.value = p.cut; tone.Q.value = .3; bus.connect(tone); tone.connect(out);
  if (!lite && c.createConvolver) { var r = c.createConvolver(); wet = c.createGain(); wet.gain.value = .5; r.buffer = room(c); tone.connect(r); r.connect(wet); wet.connect(out) }
  function voice(type, f, t, up, len, peak, pan, hold) {
    var o = c.createOscillator(), g = c.createGain(), end = t + len; o.type = type; o.frequency.value = f; g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + up);
    if (hold) { g.gain.setValueAtTime(peak, Math.max(t + up, end - len * .35)); g.gain.linearRampToValueAtTime(0, end) } else { g.gain.exponentialRampToValueAtTime(Math.max(peak * .002, 1e-5), end); g.gain.linearRampToValueAtTime(0, end + .03) }
    o.connect(g); if (pan && c.createStereoPanner) { var s = c.createStereoPanner(); s.pan.value = pan; g.connect(s); s.connect(bus) } else g.connect(bus);
    o.start(t); o.stop(end + .05);
  }
  return { bus: bus, off: function () { try { bus.disconnect(); tone.disconnect(); if (wet) wet.disconnect() } catch (e) {} },
    bar: function (n, t) { notes(p, n).forEach(function (x) { var k = x[0], at = t + x[1], f = hz(x[2]), l = x[3], v = x[4];
      if (k === "pad") return voice("triangle", f, at, l * .3, l, .014 * v, 0, 1);
      var src = string(c, k, Math.round(x[2] / 3) * 3), o = c.createBufferSource(), g = c.createGain(), end = at + l; o.buffer = src.buf; o.playbackRate.value = f / src.f;
      g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime((k === "piano" ? .15 : .22) * v, at + .004); g.gain.setValueAtTime((k === "piano" ? .15 : .22) * v, end - .02); g.gain.linearRampToValueAtTime(0, end + .6);
      o.connect(g); if (c.createStereoPanner) { var s = c.createStereoPanner(); s.pan.value = (x[2] - 60) / 60; g.connect(s); s.connect(bus) } else g.connect(bus); o.start(at); o.stop(end + .65) }) } };
}
/* the voice comes first: under her the music sits at a quarter of its level, with a dip where speech is clearest.
   It drops quickly, stays down between her sentences, and comes back slowly */
var C = null, out = null, dip = null, now = null, ducked = false, LOUD = 1, LOW = .24;
function wake() { if (C && now && C.state !== "running" && !document.hidden && C.resume) { var q = C.resume(); if (q && q.catch) q.catch(function () {}) } }
function stop(slow) {
  if (!now) return; var a = now; now = null; clearInterval(a.timer); a.b.bus.gain.cancelScheduledValues(C.currentTime); a.b.bus.gain.setTargetAtTime(0, C.currentTime, slow || .45);
  setTimeout(function () { a.b.off(); if (!now && C.suspend) { var q = C.suspend(); if (q && q.catch) q.catch(function () {}) } }, 2600);
}
function play(i, shelf) {
  var A = window.AudioContext || window.webkitAudioContext; if (!A) return; if (now && now.i === i) return wake();
  try { if (!C) { C = new A(); var lim = C.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 8; out = C.createGain(); out.gain.value = ducked ? LOW : LOUD; dip = C.createBiquadFilter(); dip.type = "peaking"; dip.frequency.value = 1800; dip.Q.value = .6; dip.gain.value = ducked ? -9 : 0; out.connect(dip); dip.connect(lim); lim.connect(C.destination) } } catch (e) { return }
  stop(.8);
  var p = piece(i, shelf), b = build(C, out, p, !!window.SGSLITE), n = 0, next = 0, me = now = { i: i, b: b };
  b.bus.gain.value = 0; wake();
  /* write the next bar shortly before it is due; nothing is written while the browser still blocks sound */
  function ahead() { if (now !== me || C.state !== "running") return; if (!next) { next = C.currentTime + .15; b.bus.gain.setTargetAtTime(1, C.currentTime, 1.2) } if (next < C.currentTime) next = C.currentTime + .1; while (next < C.currentTime + 1.5) { b.bar(n++, next); next += p.beat * 4 } }
  ahead(); me.timer = setInterval(ahead, 350);
}
function duck(yes) {
  yes = !!yes; if (yes === ducked) return; ducked = yes; if (!out) return;
  var t = C.currentTime + (yes ? 0 : 1.1), k = yes ? .09 : 1.1;
  [[out.gain, yes ? LOW : LOUD], [dip.gain, yes ? -9 : 0]].forEach(function (x) { var v = x[0].value; x[0].cancelScheduledValues(C.currentTime); x[0].setValueAtTime(v, C.currentTime); x[0].setTargetAtTime(x[1], t, k) });
}
/* browsers allow sound only after a tap or a key: start then. Never play on in a hidden tab */
["pointerdown", "keydown", "touchend"].forEach(function (k) { document.addEventListener(k, wake, { capture: true, passive: true }) });
document.addEventListener("visibilitychange", function () { if (!C) return; if (document.hidden) { if (C.suspend) { var q = C.suspend(); if (q && q.catch) q.catch(function () {}) } } else wake() });
window.SGSScore = { play: play, stop: stop, duck: duck, piece: piece, notes: notes, build: build, state: function () { return { on: !!now, i: now ? now.i : null, ctx: C ? C.state : null, ducked: ducked, level: out ? out.gain.value : null } } };
})();
