/* SGS Logistics Egypt: one voice tone for each guide, always a woman when the device has one.
   The team sets them in Admin, Automations. Shared by inductions.html and the admin page. */
window.SGSVoices = {
  def: { guide: { a: "uk", p: "low", r: "n" }, blonde: { a: "us", p: "high", r: "n" }, m: "g", c: "s", w: "0", v: "1", d: "guide" },
  mix: function (s) { var o = {}, d = this.def; for (var k in d) o[k] = s && s[k] !== undefined ? s[k] : d[k]; return o },
  pitch: { low: .94, mid: 1.02, high: 1.14 }, rate: { s: .82, n: .94, f: 1.06 },
  pick: function (o) {
    if (!window.speechSynthesis) return null;
    var all = speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang) }), male = /\b(male|daniel|david|mark|george|guy|ryan|christopher|eric|james|thomas|fred|alex|aaron|arthur|oliver|rishi|brian|andrew|roger|steffan|liam|william)\b/i,
      w = all.filter(function (v) { return !male.test(v.name) }), uk = o.a === "uk", n = uk ? /google uk english female|libby|sonia|maisie|hazel|serena|kate|martha|stephanie/i : /google us english|jenny|aria|emma|ava|michelle|samantha|zira|allison|susan|joanna/i, l = uk ? /en.GB/i : /en.US/i, best = /natural|online|neural|premium|enhanced|google/i;
    function f(t) { return w.filter(t)[0] }
    return f(function (v) { return n.test(v.name) && best.test(v.name) }) || f(function (v) { return n.test(v.name) }) || f(function (v) { return l.test(v.lang) }) || w[0] || all[0] || null;
  }
};
