/* SGS Logistics Egypt, Map page: a 360 degree Earth.
   Tech view: land drawn in points of light with city lights. Real view: satellite picture with day and night where they are right now.
   Drag to turn, pinch or + and - to zoom, buttons fly to Egypt, Cairo and Alexandria. Own WebGL, no library.
   Earth pictures: NASA (public domain). Without WebGL the old road picture stays. */
(function () {
"use strict";
var seg = document.getElementById("mS"), old = document.getElementById("mV"); if (!seg || !old) return;
var cv = document.createElement("canvas"), gl = cv.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false }); if (!gl) return;
var still = matchMedia("(prefers-reduced-motion: reduce)").matches, D = Math.PI / 180, day = function () { return document.documentElement.getAttribute("data-theme") === "light" };
var css = document.createElement("style"); css.textContent = [
"html[data-pg=app] body .wrap{max-width:1180px!important}.wrap h1{margin-top:6px}",
".ew .et{position:absolute;z-index:4;top:14px;left:0;right:0;width:max-content;display:flex;gap:4px;max-width:calc(100% - 16px);margin:0 auto;padding:5px;overflow-x:auto;scrollbar-width:none;border-radius:999px;background:rgba(17,15,58,.82);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 14px 40px -18px #000}.ew .et::-webkit-scrollbar{display:none}html body .ew .et button{flex:none;min-height:44px;padding:0 20px;border:0;border-radius:999px;background:none;color:#DDE3FF;font-size:16px}html body .ew .et button.on{background:#D6206E;color:#fff}html[data-theme=light] .ew .et{background:rgba(255,255,255,.92)}html[data-theme=light] body .ew .et button:not(.on){background:none;color:#16143F}",
"#sv-of .gh span{display:block}.ew .eg{position:absolute;left:0;top:78px;z-index:2;width:100%;height:calc(100% - 78px);border:0;display:none;background:#E8EAF2}.ew.lv .eg{display:block}.ew.lv .eb,.ew.lv .ez,.ew.lv .ei{display:none}",
".rg{display:grid;gap:22px}.rb>*{margin-top:14px}.rb>:first-child{margin-top:0}.ra .card{margin:0}#sv-of.on{display:grid;gap:14px}#sv-of .gh{margin:0}#sv-of h3,#sv-of .lead{margin:0}@media(min-width:900px){.rg{grid-template-columns:minmax(320px,5fr) 7fr;align-items:start}#sv-of.on{grid-template-columns:repeat(3,1fr)}#sv-of h3,#sv-of>.lead{grid-column:1/-1}#sv-of .gh{display:flex;flex-direction:column;align-items:flex-start}#sv-of .gh span{flex:1}#sv-em .card,#sv-lv .seg{max-width:640px}}@media(max-width:520px){.ew .et{gap:0;padding:4px}html body .ew .et button{padding:0 10px;font-size:14px}}",
".ew{position:relative;width:100%;margin:20px 0 0;height:min(72vh,700px);min-height:460px;border-radius:30px;overflow:hidden;background:radial-gradient(70% 90% at 50% 45%,#1B1760,#0A0927 62%,#05041A);box-shadow:0 30px 80px -40px #000;isolation:isolate}html[data-theme=light] .ew{background:radial-gradient(80% 95% at 50% 42%,#FFFFFF,#E3EEFA 62%,#D3E2F4)}",
".ew canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.ew canvas.gr{cursor:grabbing}.ew .ov{pointer-events:none}.ew canvas:focus-visible{outline:3px solid #8ED1FC;outline-offset:-5px;border-radius:30px}",
".ew .eb{position:absolute;z-index:3;left:0;right:0;bottom:14px;display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:0 12px}.ew .ez{position:absolute;z-index:3;right:14px;top:82px;display:grid;gap:8px}.ew button{min-height:44px;padding:0 16px;border:0;border-radius:999px;background:rgba(24,21,74,.86);color:#EAF4FF;font:600 15px/1 inherit;font-family:inherit;cursor:pointer;transition:transform .2s,background .2s}.ew .ez button{width:44px;padding:0;font-size:22px}.ew button:active{transform:scale(.94)}.ew button[aria-pressed=true]{background:#D6206E;color:#fff}.ew button:focus-visible{outline:3px solid #8ED1FC;outline-offset:2px}html[data-theme=light] .ew button:not([aria-pressed=true]){background:rgba(255,255,255,.94);color:#16143F}",
".ew .ei{position:absolute;z-index:3;left:20px;top:84px;max-width:calc(100% - 90px);color:#EAF4FF;font-size:15px;line-height:1.4;text-shadow:0 1px 8px rgba(5,4,26,.9);pointer-events:none}.ew .ei b{display:block;font-size:20px;letter-spacing:-.02em}html[data-theme=light] .ew .ei{color:#16143F;text-shadow:0 1px 8px rgba(255,255,255,.9)}@media(max-width:520px){.ew{height:600px}.ew button{padding:0 13px;font-size:14px}}@media(prefers-reduced-motion:reduce){.ew button{transition:none}}"
].join("\n"); document.head.appendChild(css);

/* page: the Earth takes the place of the road sketch */
var card = old.closest(".card"), note = card.nextElementSibling, h = seg.parentNode.querySelector("h3"), lead = h.nextElementSibling; card.hidden = true; card.style.display = "none"; if (note && /Schematic/.test(note.textContent)) note.style.display = "none";
var w = document.createElement("div"), ov = document.createElement("canvas"); w.className = "ew"; ov.className = "ov"; ov.setAttribute("aria-hidden", "true");
cv.tabIndex = 0; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Earth, with Cairo and Alexandria marked. Use the arrow keys to turn it, and plus and minus to zoom.");
w.innerHTML = '<div class="ei" role="status"></div><div class="ez"><button type="button" data-z="1.500" aria-label="Zoom in">+</button><button type="button" data-z=".667" aria-label="Zoom out">&minus;</button></div><div class="eb"><button type="button" data-f="spin">360&deg; view</button><button type="button" data-f="eg">Egypt</button><button type="button" data-f="cai">Cairo</button><button type="button" data-f="alx">Alexandria</button><button type="button" data-f="look">Real view</button><button type="button" data-f="live" hidden>Open live map</button></div>';
w.insertBefore(ov, w.firstChild); w.insertBefore(cv, ov);
/* one large screen for the whole page: the tabs sit on it, and Live map opens inside it */
(function () {
  var tabs = document.getElementById("gC"), h1 = document.querySelector(".wrap h1"), top = h1.nextElementSibling, rt = document.getElementById("sv-rt"), gm = document.getElementById("gM"), $ = function (i) { return document.getElementById(i) };
  h1.textContent = "Transport map"; top.textContent = "Routes, offices, live traffic and emergency contacts for Cairo and Alexandria.";
  top.after(w); w.appendChild(tabs); tabs.className = "et"; tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", "Map sections");
  if (gm) { var gc = gm.closest(".card"); w.insertBefore(gm, tabs); gm.className = "eg"; gm.removeAttribute("loading"); if (gc) gc.style.display = "none" }
  /* routes: the picture on one side, the choices and stops on the other */
  var hd = $("xH").previousElementSibling, a = document.createElement("div"), b = document.createElement("div"), g = document.createElement("div"); g.className = "rg"; a.className = "ra"; b.className = "rb"; h.remove(); lead.remove();
  a.appendChild($("xV").closest(".card"));[hd, $("xH"), seg, $("xS").closest("label"), $("xD"), $("xT")].forEach(function (n) { b.appendChild(n) }); g.append(b, a); rt.appendChild(g); hd.style.marginTop = "0";
  var T = [].slice.call(tabs.querySelectorAll("button"));
  function mark() { T.forEach(function (x) { var on = x.classList.contains("on"); x.setAttribute("role", "tab"); x.setAttribute("aria-selected", on); x.setAttribute("aria-controls", "sv-" + x.dataset.s); x.tabIndex = on ? 0 : -1 }); w.classList.toggle("lv", !!T.filter(function (x) { return x.dataset.s === "lv" && x.classList.contains("on") })[0]) }
  tabs.addEventListener("click", function (e) { var x = e.target.closest("button"); if (!x) return; mark(); x.scrollIntoView({ inline: "center", block: "nearest" }); if (x.dataset.s === "of" || x.dataset.s === "em") fly("eg") });
  tabs.addEventListener("keydown", function (e) { var i = T.indexOf(e.target), d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? T.length - 1 : 0; if (i < 0 || !d) return; e.preventDefault(); var n = T[(i + d) % T.length]; n.click(); n.focus() }); mark();
})();
function q(s) { return w.querySelector(s) }
var info = q(".ei"), cx = ov.getContext("2d");

/* view: which point of the Earth faces you, and how large it is (1 = whole Earth fits) */
var V = { lon: 30, lat: 24, z: 1 }, T = null, spin = false, real = day(), mixv = real ? 1 : 0, city = "", vx = 0, picked = false;
var PL = { eg: [30.6, 27.2, 5.2, "Egypt", "44 routes: 19 in Cairo and 25 in Alexandria"], cai: [31.24, 30.05, 15, "Cairo", "19 routes to the Cairo TAW office"], alx: [29.92, 31.2, 15, "Alexandria", "25 routes to Matajer and the Post Office"] };
var NILE = [[32.9, 22], [32.89, 24.09], [32.65, 25.7], [32.3, 26.4], [31.2, 27.18], [30.75, 28.1], [31.1, 29.07], [31.24, 30.05]], DEL = [[[31.24, 30.05], [31.1, 30.5], [30.85, 31], [30.4, 31.45]], [[31.24, 30.05], [31.4, 30.55], [31.55, 31], [31.8, 31.5]]], ROAD = [[31.24, 30.05], [30.9, 30.4], [30.4, 30.8], [29.92, 31.2]];

var FS = "precision highp float;uniform vec2 res;uniform vec2 c;uniform float R,mx,time,ready,lt,cell;uniform vec3 sun;uniform sampler2D dt,nt;" +
"vec2 uvof(float la,float lo){return vec2(fract(lo/6.2831853+.5),.5-la/3.1415927);}" +
"float land(vec2 u){vec3 p=texture2D(dt,u).rgb;return smoothstep(.0,.035,max(p.r,p.g)-p.b*.86+.012);}" +
"void main(){vec2 p=(gl_FragCoord.xy-res*.5)/R;p.y-=0.;float r=length(p);vec3 sky=vec3(.557,.82,.988),mag=vec3(.84,.125,.43);" +
"float px=1./R;if(r>1.){float g=exp(-(r-1.)*(R>res.y?30.:9.));vec3 k=mix(sky,mag,smoothstep(-.7,.9,p.x*.6-p.y*.6));gl_FragColor=vec4(mix(k,vec3(.35,.62,.95),lt),g*mix(.55,.5,lt));return;}" +
"float z=sqrt(max(0.,1.-r*r)),sl=sin(c.y),cl=cos(c.y);float la=asin(clamp(z*sl+p.y*cl,-1.,1.)),lo=c.x+atan(p.x,z*cl-p.y*sl);vec2 u=uvof(la,lo);" +
"vec3 day=texture2D(dt,u).rgb,ngt=texture2D(nt,u).rgb;vec3 n=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la));float edge=pow(1.-z,2.2);" +
/* real view: sunlight where it is now */
"float s=dot(n,sun),d=smoothstep(-.12,.22,s);vec3 rl=mix(day*.07+ngt*vec3(1.25,1.1,.85),day*(.62+.75*max(s,0.)),d);rl+=vec3(.35,.6,1.)*edge*.55;" +
/* tech view: points of light on a grid of equal steps */
"float row=floor(la/cell),lc=(row+.5)*cell,st=cell/max(cos(lc),.12),col=floor(lo/st);vec2 cc=vec2((col+.5)*st,lc);vec2 dd=vec2((lo-cc.x)*cos(lc),la-cc.y);float dist=length(dd)/cell;" +
"vec2 cu=uvof(cc.y,cc.x);float ln=land(cu),lit=dot(texture2D(nt,cu).rgb,vec3(.4,.4,.2));float aa=px*1.5/cell/max(z,.15);float rad=.24+.16*lit;float dot1=(1.-smoothstep(rad-aa,rad+aa,dist))*ln;" +
"vec3 base=mix(vec3(.05,.045,.19),vec3(.075,.1,.3),z);base=mix(base,vec3(.72,.83,.95),lt);vec3 dotc=mix(mix(vec3(.33,.45,.86),sky,.35+.4*z),vec3(1.,.42,.68),clamp(lit*2.6,0.,1.));dotc=mix(dotc,mix(vec3(.13,.16,.45),mag,clamp(lit*2.4,0.,1.)),lt);vec3 tc=mix(base,dotc,dot1*(.35+.65*z));" +
"float ge=.2617994;vec2 gd=abs(fract(vec2(lo,la)/ge+.5)-.5)*ge;float gw=px*.9/max(z,.2);float grid=max(1.-smoothstep(0.,gw,gd.x*cos(la)),1.-smoothstep(0.,gw,gd.y));tc+=mix(sky,-vec3(.25),lt)*grid*.13;" +
"float sw=fract(time*.06)*2.6-1.3;tc+=mix(sky,-vec3(.12),lt)*exp(-pow((p.y+sw)*16.,2.))*.13;tc+=mix(mix(sky,mag,.35),vec3(-.05),lt)*edge*.75;" +
"vec3 o=mix(tc,rl,mx);o=mix(base,o,ready);gl_FragColor=vec4(o,1.-smoothstep(1.-px*1.5,1.,r));}";
function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x }
var P; try { P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error("link") } catch (e) { console.warn("Earth:", e.message); w.remove(); card.hidden = false; card.style.display = ""; return }
gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); var al = gl.getAttribLocation(P, "a"); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
var L = {}; ["res", "c", "R", "mx", "time", "ready", "lt", "cell", "sun", "dt", "nt"].forEach(function (n) { L[n] = gl.getUniformLocation(P, n) });
var got = 0, ready = 0, asked = false;
function tex(i, f) { var im = new Image(); im.onload = function () { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); got++; go() }; im.src = f }

var W = 0, H = 0, dpr = 1, R = 1;
function size() { var r = w.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 1.5);[cv, ov].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr) }); go() }
function proj(lo, la) { var a = la * D, b = (lo - V.lon) * D, s = Math.sin(V.lat * D), c = Math.cos(V.lat * D), x = Math.cos(a) * Math.sin(b), y = c * Math.sin(a) - s * Math.cos(a) * Math.cos(b), z = s * Math.sin(a) + c * Math.cos(a) * Math.cos(b); return [W / 2 + x * R, H / 2 - y * R, z] }
function line(pts, col, wd, dash, off) { cx.beginPath(); var on = false; for (var i = 0; i < pts.length - 1; i++)for (var k = 0; k <= 6; k++) { var t = k / 6, p = proj(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t); if (p[2] < 0) { on = false; continue } on ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); on = true } cx.strokeStyle = col; cx.lineWidth = wd; cx.setLineDash(dash || []); cx.lineDashOffset = off || 0; cx.lineCap = cx.lineJoin = "round"; cx.stroke(); cx.setLineDash([]) }
function overlay(t) {
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H); var lt = day(), near = Math.max(0, Math.min(1, (V.z - 2.4) / 2)), light = lt && mixv < .5;
  if (near > 0) { cx.globalAlpha = near; line(NILE, light ? "#1F6FB2" : "#8ED1FC", 2.5); DEL.forEach(function (d) { line(d, light ? "#1F6FB2" : "#8ED1FC", 2) }); line(ROAD, "rgba(214,32,110,.45)", 8); line(ROAD, light ? "#B0155A" : "#FF7FB4", 2.5, [8, 9], still ? 0 : -t * 22); cx.globalAlpha = 1 }
  [["cai", 1], ["alx", -1]].forEach(function (k) { var c = PL[k[0]], p = proj(c[0], c[1]); if (p[2] < .05) return; var a = Math.min(1, p[2] * 3), f = still ? .4 : (t * .55 + (k[1] > 0 ? 0 : .5)) % 1; cx.globalAlpha = a * (1 - f); cx.beginPath(); cx.arc(p[0], p[1], 6 + f * 24, 0, 7); cx.strokeStyle = "#D6206E"; cx.lineWidth = 2; cx.stroke(); cx.globalAlpha = a; cx.beginPath(); cx.arc(p[0], p[1], 6, 0, 7); cx.fillStyle = "#D6206E"; cx.fill(); cx.lineWidth = 2.2; cx.strokeStyle = "#fff"; cx.stroke();
    cx.font = "650 15px Inter,system-ui,sans-serif"; var left = k[1] < 0, tw = cx.measureText(c[3]).width, bx = left ? p[0] - tw - 34 : p[0] + 14, by = p[1] + (left ? -26 : 2); cx.fillStyle = lt ? "rgba(255,255,255,.94)" : "rgba(15,13,52,.88)"; cx.beginPath(); cx.roundRect ? cx.roundRect(bx, by, tw + 20, 28, 14) : cx.rect(bx, by, tw + 20, 28); cx.fill(); cx.fillStyle = lt ? "#16143F" : "#fff"; cx.textBaseline = "middle"; cx.fillText(c[3], bx + 10, by + 14.500); cx.globalAlpha = 1 });
}
function sun() { var n = new Date(), hr = n.getUTCHours() + n.getUTCMinutes() / 60, d = (Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()) - Date.UTC(n.getUTCFullYear(), 0, 0)) / 864e5, la = -23.44 * Math.cos(2 * Math.PI * (d + 10) / 365) * D, lo = (12 - hr) * 15 * D; return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)] }
/* day mode: the side you look at is always lit, so the picture stays bright; dark mode keeps the real sun */
function front() { var a = Math.max(-60, Math.min(60, V.lat + 14)) * D, o = (V.lon - 24) * D; return [Math.cos(a) * Math.cos(o), Math.cos(a) * Math.sin(o), Math.sin(a)] }
var raf = 0, last = 0, seen = false, SU = sun(); setInterval(function () { SU = sun() }, 6e4);
function frame(ms) {
  raf = 0; if (!seen || document.hidden || !W) return; if (!T && !drag && Math.abs(vx) <= .01 && ms - last * 1000 < (window.SGSLITE ? 120 : spin ? 30 : 60)) { go(); return } var t = ms / 1000, dt = Math.min(.05, t - last); last = t;
  if (T) { T.k = Math.min(1, T.k + dt / T.d); var e = T.k < .5 ? 4 * T.k * T.k * T.k : 1 - Math.pow(-2 * T.k + 2, 3) / 2; V.lon = T.a[0] + T.dl * e; V.lat = T.a[1] + (T.b[1] - T.a[1]) * e; V.z = Math.exp(Math.log(T.a[2]) + (Math.log(T.b[2]) - Math.log(T.a[2])) * e); if (T.k >= 1) T = null }
  else if (spin && !drag) V.lon -= dt * 9; else if (!drag && Math.abs(vx) > .01) { V.lon -= vx * dt * 60; vx *= .93 }
  mixv += ((real ? 1 : 0) - mixv) * Math.min(1, dt * 5); if (got > 1) ready += (1 - ready) * Math.min(1, dt * 4);
  R = Math.min(W * .43, H * .37) * V.z; gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(L.res, cv.width, cv.height); gl.uniform2f(L.c, V.lon * D, V.lat * D); gl.uniform1f(L.R, R * dpr); gl.uniform1f(L.mx, mixv); gl.uniform1f(L.time, still ? 0 : t % 1000); gl.uniform1f(L.ready, ready); gl.uniform1f(L.lt, day() ? 1 : 0); gl.uniform1f(L.cell, (V.z > 9 ? .22 : V.z > 4 ? .45 : V.z > 1.9 ? .9 : 1.7) * D); gl.uniform3fv(L.sun, day() ? front() : SU); gl.uniform1i(L.dt, 0); gl.uniform1i(L.nt, 1);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); overlay(t);
  if (!still || T || drag || Math.abs(vx) > .01 || ready < .99 || Math.abs(mixv - (real ? 1 : 0)) > .01) go()
}
function go() { if (!raf && seen) raf = requestAnimationFrame(frame) }
function paint() { q('[data-f=spin]').setAttribute("aria-pressed", spin); ["eg", "cai", "alx"].forEach(function (k) { q('[data-f=' + k + ']').setAttribute("aria-pressed", city === k) }); q('[data-f=look]').textContent = real ? "Tech view" : "Real view"; q('[data-f=live]').hidden = !(city === "cai" || city === "alx"); var c = PL[city]; info.innerHTML = c ? "<b>" + c[3] + "</b>" + c[4] : "<b>Earth</b>" + (real && !day() ? "Day and night as they are right now" : "Drag to turn it") }
function fly(k, quick) { var c = PL[k], dl = ((c[0] - V.lon) % 360 + 540) % 360 - 180; spin = false; vx = 0; city = k; if (still || quick) { V.lon = c[0]; V.lat = c[1]; V.z = c[2]; T = null } else T = { a: [V.lon, V.lat, V.z], b: c, dl: dl, k: 0, d: 2.2 }; paint(); go() }
function whole() { spin = true; city = ""; T = { a: [V.lon, V.lat, V.z], b: [0, 18, 1], dl: 0, k: still ? .99 : 0, d: 1.6 }; if (still) spin = false; paint(); go() }
function zoom(f) { T = null; spin = false; V.z = Math.max(.8, Math.min(22, V.z * f)); if (V.z < 2) city = ""; paint(); go() }
w.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || !(b.dataset.f || b.dataset.z)) return; var f = b.dataset.f; if (b.dataset.z) return zoom(+b.dataset.z); if (f === "spin") return whole(); if (f === "look") { real = !real; picked = true; paint(); return go() } if (f === "live") { var c = document.querySelector('#mC [data-c="' + city + '"]'), l = document.querySelector('#gC [data-s=lv]'); if (l) l.click(); if (c) c.click(); return } fly(f); var s = seg.querySelector('[data-c="' + f + '"]'); if (s && !s.classList.contains("on")) s.click() });
seg.addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b && city !== b.dataset.c) fly(b.dataset.c) });
/* drag, throw and pinch */
var drag = false, pts = {}, px = 0, py = 0, pd = 0;
cv.addEventListener("pointerdown", function (e) { pts[e.pointerId] = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); drag = true; T = null; spin = false; vx = 0; px = e.clientX; py = e.clientY; pd = 0; cv.classList.add("gr"); paint(); go() });
cv.addEventListener("pointermove", function (e) { if (!pts[e.pointerId]) return; pts[e.pointerId] = [e.clientX, e.clientY]; var k = Object.keys(pts); if (k.length > 1) { var a = pts[k[0]], b = pts[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) V.z = Math.max(.8, Math.min(22, V.z * d / pd)); pd = d; go(); return } var g = 57.3 / R, mx = e.clientX - px, my = e.clientY - py; V.lon -= mx * g; V.lat = Math.max(-85, Math.min(85, V.lat + my * g)); vx = mx * g; px = e.clientX; py = e.clientY; if (V.z < 3 && city) { city = ""; paint() } go() });
function up(e) { delete pts[e.pointerId]; pd = 0; if (!Object.keys(pts).length) { drag = false; cv.classList.remove("gr"); if (still) vx = 0 } go() } cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
cv.addEventListener("wheel", function (e) { if (!e.ctrlKey) return; e.preventDefault(); zoom(Math.exp(-e.deltaY * .01)) }, { passive: false });
cv.addEventListener("keydown", function (e) { var s = 12 / V.z, k = e.key; if (k === "ArrowLeft") V.lon -= s; else if (k === "ArrowRight") V.lon += s; else if (k === "ArrowUp") V.lat = Math.min(85, V.lat + s); else if (k === "ArrowDown") V.lat = Math.max(-85, V.lat - s); else if (k === "+" || k === "=") return zoom(1.4); else if (k === "-") return zoom(1 / 1.4); else return; e.preventDefault(); T = null; spin = false; paint(); go() });
new MutationObserver(function () { if (!picked) real = day(); paint(); go() }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen) { if (!asked) { asked = true; tex(0, "img/earth.webp"); tex(1, "img/earth-night.webp") } last = performance.now() / 1000; go() } }, { rootMargin: "120px" }).observe(w);
document.addEventListener("visibilitychange", function () { last = performance.now() / 1000; go() });
cv.addEventListener("webglcontextlost", function () { w.style.display = "none"; card.hidden = false; card.style.display = "" });
if (window.ResizeObserver) new ResizeObserver(size).observe(w); size(); paint(); window.SGSEarth = { fly: fly, view: V };
})();
