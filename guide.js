/* SGS Logistics Egypt inductions: a photo that talks.
   The photo is bent on the graphics card, pixel by pixel: the jaw opens between the teeth and the lower lip,
   the real eyelids close, and the head turns while the office behind stays still.
   SGGuide(canvas) returns {set, speak, word, run}; it returns null when WebGL is missing. */
(function () {
"use strict";
/* measured on each photo, as fractions of its width and height (a: height / width).
   eye: centre x, half width, corner y, top y, bottom y, slope. mouth: left corner, right corner, where teeth meet the lower lip.
   side: the same woman turned to her right. nose: where it sits. low: where the lower lip dips, -1 to 1. round: how full its curve is */
var FACES = {
  guide: { f: "img/13.webp", a: .5625, cx: .501, fw: .12, chin: .4295, round: .75,
    eyes: [[.4701, .0157, .2575, .2432, .2595, 0], [.53, .0155, .2568, .2429, .2592, -.0015]], l: [.471, .3466], r: [.5306, .3454], lip: .3645,
    side: { u: "img/12.webp", a: .5625, cx: .49, nose: .472, fw: .12, chin: .4295, low: -.18, round: .7,
      eyes: [[.4503, .0133, .2572, .2444, .2594, .0003], [.507, .0165, .2544, .2428, .2586, -.0022]], l: [.4516, .3454], r: [.5077, .346], lip: .3635 } },
  blonde: { f: "img/15.webp", a: .5866, cx: .517, fw: .118, chin: .3913, low: -.12, round: .75,
    eyes: [[.4908, .015, .2239, .2126, .225, .0004], [.5491, .0157, .2182, .2073, .22, -.0032]], l: [.4903, .3062], r: [.5537, .3011], lip: .326,
    side: { u: "img/14.webp", a: .5625, cx: .505, nose: .488, fw: .115, chin: .411, low: -.33, round: .7,
      eyes: [[.4722, .0112, .2468, .2374, .2507, .0008], [.5218, .016, .2437, .2333, .2468, -.0031]], l: [.4712, .3284], r: [.5272, .3252], lip: .348 } }
};
var VS = "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}";
var FS = [
"precision highp float;varying vec2 v;uniform sampler2D t;uniform vec4 view;",            /* view: x0,y0,w,h in photo units (y already scaled by height / width) */
"uniform vec3 face;uniform float chin;uniform vec4 e1,e2;uniform vec4 e1b,e2b;uniform vec4 mo;uniform float lip;",
"uniform float open,narrow,lid,brow,yaw,pitch,roll,px,time,asp,flip,nose,low,rnd;uniform vec2 sh,gaze;uniform float br;",
/* the head as a solid: a rounded skull with a nose in front of it */
"vec2 R(){return vec2(face.z*.8,face.z*1.06);}",
"float relief(vec2 p){vec2 d=(p-face.xy)/R();float e=max(0.,1.-dot(d,d));vec2 n=(p-vec2(nose,mix(e1.z,lip,.52)))/vec2(face.z*.12,face.z*.2);return e+.26*exp(-dot(n,n));}",
"float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}",
"vec3 pic(vec2 p){return texture2D(t,vec2(p.x,p.y/asp)).rgb;}",
"void blink(inout vec2 P,vec4 e,vec4 b){float u=(P.x-e.x)/e.y;if(abs(u)>=1.)return;float k=1.-u*u,c=e.z+b.y*u,top=mix(c,e.w+b.y*u,k),bot=mix(c,b.x+b.y*u,k);",
" float z=top-face.z*.1,edge=mix(top,bot,lid);if(P.y>z&&P.y<edge)P.y=z+(P.y-z)*(top-z)/max(edge-z,1e-5);",
/* the iris slides inside the open eye */
" else if(P.y>=edge&&P.y<bot){float h=bot-top,s=(P.y-top)/max(h,1e-5),q=k*smoothstep(0.,.22,s)*(1.-smoothstep(.78,1.,s));P.x-=gaze.x*e.y*.42*q;P.y-=gaze.y*h*.22*q;}}",
"void main(){vec2 P=view.xy+vec2(mix(v.x,1.-v.x,flip),v.y)*view.zw;float fw=face.z;vec2 hc=face.xy;",
" P.y+=br*fw*smoothstep(chin,chin+fw*.9,P.y);",
/* head: turn about the neck, fading out into the hair, shoulders and background */
" float r=length((P-hc)/vec2(fw*1.15,fw*1.3));float w=1.-smoothstep(.55,1.75,r);",
" vec2 n=vec2(hc.x,chin+fw*.35),q=P-n;float s=sin(roll),c=cos(roll);P=mix(P,n+vec2(c*q.x+s*q.y,-s*q.x+c*q.y)-sh*fw,w);",
/* turning: near parts travel further than far ones, found by stepping onto the solid head */
" vec2 turn=vec2(yaw*.13,pitch*.07),P0=P;for(int i=0;i<4;i++)P=P0-turn*fw*relief(P);",
" vec2 d=(P-hc)/R();float e=max(0.,1.-dot(d,d)),shade=clamp(1.+(d.x*turn.x*2.6-d.y*turn.y*1.6)*smoothstep(0.,.35,e),.6,1.4);",
" vec2 bq=(P-vec2(hc.x,e1.w-fw*.16))/vec2(fw*.5,fw*.13);P.y+=brow*fw*.035*exp(-dot(bq,bq));",
" blink(P,e1,e1b);blink(P,e2,e2b);",
/* mouth */
" float mx=(mo.x+mo.z)*.5,hw=(mo.z-mo.x)*.5;",
" vec2 mq=(P-vec2(mx,lip))/vec2(fw*.5,fw*.3);P.x=mx+(P.x-mx)*(1.+narrow*exp(-dot(mq,mq)));",
" float x=(P.x-mx)/hw,m1=x<low?(x-low)/(1.+low):(x-low)/(1.-low),k=max(0.,1.-m1*m1),base=mix(mo.y,mo.w,clamp(x*.5+.5,0.,1.)),L=base+(lip-(mo.y+mo.w)*.5)*pow(k,rnd);",
" float g=0.,deep=0.,under=P.y>L?0.:(1.-smoothstep(0.,fw*.03,L-P.y))*min(k*4.,1.)*min(open*1.8,1.);if(P.y>L){float D=open*fw*.068,below=P.y-L,kk=smoothstep(D*pow(k,.7),chin-L,below);",
"  float m=D*mix(pow(k,.7),exp(-pow((P.x-mx)/(fw*.4),2.)),kk)*(1.-smoothstep(chin+D-fw*.02,chin+fw*.5,P.y));",
"  float y=P.y-m;deep=(L-y);g=smoothstep(0.,max(px*1.5,fw*.008),deep)*step(.001,open);deep=below/max(D,1e-5);P.y=max(y,L);}",
" vec3 inn=mix(vec3(.09,.02,.03),vec3(.45,.15,.16),smoothstep(.35,1.,deep));",
" vec3 col=mix(mix(pic(P)*shade,vec3(.09,.02,.03),under*.82),inn,g);",
/* film grade: glow from the bright lamps, soft contrast, cool shadows, warm highlights, vignette, grain */
" vec3 gl=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.0472;vec3 s=pic(P+vec2(cos(a),sin(a))*fw*.1);gl+=s*smoothstep(.84,1.,luma(s));}col+=gl/6.*vec3(.06,.05,.04);",
" float l=luma(col);col=mix(col,col*col*(3.-2.*col),.07);",
" ",
" vec2 c2=v-vec2(.5,.45);col*=1.-.28*smoothstep(.12,.72,dot(c2,c2)*1.6);",
" col+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;",
" gl_FragColor=vec4(col,1.);}"].join("\n");

/* how far the mouth opens, and how round it is, for each letter she says */
var OPEN = { a: 1, o: .8, e: .62, i: .5, u: .42, y: .42, r: .34, l: .4, w: .22, h: .4, k: .34, g: .34, c: .3, n: .28, d: .28, t: .24, s: .18, z: .18, x: .2, j: .28, q: .25, f: .07, v: .07, m: 0, b: 0, p: 0 };
var ROUND = { o: .8, u: 1, w: 1, q: .7 };
/* two letters that make one sound share one mouth shape: opening, roundness, length */
var PAIR = { th: [.2, 0, 1], sh: [.2, .5, 1.1], ch: [.22, .4, 1], ph: [.06, 0, 1], ck: [.28, 0, .9], ng: [.26, 0, 1], gh: [.1, 0, .5], wh: [.22, .9, 1], ee: [.42, 0, 1.5], ea: [.5, 0, 1.4], oo: [.4, 1, 1.5], ou: [.75, .6, 1.5], ow: [.75, .6, 1.5], ai: [.65, 0, 1.4], ay: [.65, 0, 1.4], oa: [.7, .8, 1.4], er: [.4, .25, 1.2], or: [.65, .7, 1.3], ar: [.85, 0, 1.4] };
/* camera positions, cut to in turn like an interview: zoom, how far she sits from the middle, which way she faces */
var SHOTS = [{ z: 1, x: 0, yaw: 0 }, { z: 1.22, x: .05, yaw: .75 }, { z: .92, x: -.05, yaw: -.75 }, { z: 1.3, x: 0, yaw: .15 }];
/* a guide who also has a side photo gets real side cameras, left and right; flip turns her the other way, towards the board */
var SIDES = [{ z: 1, x: 0, yaw: 0 }, { z: 1.12, x: .03, yaw: .5 }, { side: 1, flip: 1, z: 1.04, x: -.03, yaw: 0 }, { z: 1.3, x: 0, yaw: .1 }, { side: 1, z: 1.12, x: .03, yaw: 0 }];
/* the opening: far enough back to fill the whole screen, with room beside her for the title */
var WIDE = { z: .64, x: .16, yaw: 0, wide: 1 };

window.SGGuide = function (canvas) {
  var gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  var still = matchMedia("(prefers-reduced-motion: reduce)");
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s }
  var p;
  try { p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)) }
  catch (e) { console.warn("Guide:", e.message); return null }
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  var a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  var loc = {}, U = function (n) { return n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(p, n)) };
  var tex = {}, F = null, T = null, raf = 0, on = false, last = 0, speaking = false, quiet = 0;
  var S = { open: 0, narrow: 0, lid: 0, brow: 0, yaw: 0, pitch: 0, gx: 0, gy: 0, roll: 0, x: 0, y: 0, nod: 0, nodV: 0 }, seq = [], look = 0, lookAt = 0, blinkAt = 1.5, blinkT = -1, browT = 0, words = 0;
  var who = null, cam = SHOTS[0], camT = 0, aside = null, dart = 0, dartAt = 0;

  function load(f, then) {
    if (tex[f]) return then(tex[f]);
    var im = new Image(); im.crossOrigin = "anonymous";
    im.onload = function () {
      var x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]) });
      then(tex[f] = x);
    };
    im.src = f;
  }
  function draw() {
    if (!T || !F) return;
    var W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    var dpr = Math.min(devicePixelRatio || 1, window.SGSLITE ? 1 : 2), cw = Math.round(W * dpr), ch = Math.round(H * dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch }
    gl.viewport(0, 0, cw, ch);
    /* frame her like a video call: the face takes about a third of the picture */
    var share = Math.min(.4, .36 * Math.max(1, H / W * .9)), vw = F.fw / share, vh = vw * H / W;
    if (W > H) { vh = F.fw / (cam.wide ? .4 : .3); vw = vh * W / H }
    /* each shot pushes in very slowly, with a little hand-held drift */
    var now = performance.now() / 1000, moving = on && !still.matches, push = cam.z * (moving ? 1 + .1 * (1 - Math.exp(-(now - camT) / 8)) : 1);
    if (W > H * 1.2 && !cam.wide) push = Math.min(push, 1.14); /* a short, wide picture: keep her whole head in it */
    vw /= push; vh /= push;
    var A = F.a || .6, side = cam.flip ? -1 : 1;
    var z = Math.min(1, (A - .02) / vh, .96 / vw); vw *= z; vh *= z;
    var ey = (F.eyes[0][2] + F.eyes[1][2]) / 2 * A, hy = (ey + F.chin * A) / 2;
    var hx = moving ? Math.sin(now * .47) * .006 + Math.sin(now * .29 + 2) * .008 : 0, hv = moving ? Math.sin(now * .38 + 1) * .004 : 0;
    var x0 = Math.max(.01, Math.min(.99 - vw, F.cx - vw * (.5 + ((cam.wide && W < H ? 0 : cam.x - (!cam.wide && W > H * 1.2 ? .29 : 0)) + hx) * side))), y0 = Math.max(.006, Math.min(A - .006 - vh, hy - vh * (.42 + hv)));
    gl.uniform1f(U("time"), now % 1000); gl.uniform2f(U("gaze"), S.gx * side, S.gy);
    gl.uniform1f(U("asp"), A); gl.uniform1f(U("flip"), cam.flip ? 1 : 0); gl.uniform1f(U("nose"), F.nose || F.cx); gl.uniform1f(U("low"), F.low || 0); gl.uniform1f(U("rnd"), F.round || .88);
    gl.bindTexture(gl.TEXTURE_2D, T);
    gl.uniform4f(U("view"), x0, y0, vw, vh); gl.uniform1f(U("px"), vw / cw);
    gl.uniform3f(U("face"), F.cx, hy, F.fw); gl.uniform1f(U("chin"), F.chin * A);
    F.eyes.forEach(function (e, k) { gl.uniform4f(U("e" + (k + 1)), e[0], e[1], e[2] * A, e[3] * A); gl.uniform4f(U("e" + (k + 1) + "b"), e[4] * A, e[5] * A, 0, 0) });
    gl.uniform4f(U("mo"), F.l[0], F.l[1] * A, F.r[0], F.r[1] * A); gl.uniform1f(U("lip"), F.lip * A);
    ["open", "narrow", "lid", "brow", "yaw", "pitch", "roll"].forEach(function (n) { gl.uniform1f(U(n), S[n] * (n === "yaw" || n === "roll" ? side : 1)) });
    gl.uniform2f(U("sh"), S.x * side, S.y); gl.uniform1f(U("br"), S.br || 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  function ease(k, to, speed, dt) { S[k] += (to - S[k]) * (1 - Math.exp(-dt * speed)) }
  function tick(ms) {
    raf = 0; var t = ms / 1000, dt = Math.min(t - last, .05); last = t;
    /* mouth: follow the letters, rest in the gaps between sentences */
    while (seq.length && seq[0].end < t) seq.shift();
    var now = speaking && seq.length && seq[0].at <= t ? seq[0] : null;
    /* lips lead into the next sound instead of jumping to it, and close fast only for m, b, p, f and v */
    var nx = now && seq[1], mixd = now && nx ? Math.max(0, 1 - (now.end - t) / .05) * .5 : 0, aim = now ? now.o * (1 - mixd) + (nx ? nx.o : 0) * mixd : 0;
    ease("open", aim, now ? (now.o < .08 ? 30 : aim > S.open ? 19 : 15) : 9, dt); ease("narrow", now ? now.r * .17 : 0, 11, dt);
    /* eyes: a blink every few seconds, sometimes a double one */
    if (blinkT < 0 && t > blinkAt) blinkT = t;
    if (blinkT >= 0) { var b = t - blinkT; S.lid = b < .07 ? b / .07 : b < .1 ? 1 : Math.max(0, 1 - (b - .1) / .2); if (b > .3) { blinkT = -1; S.lid = 0; blinkAt = t + (Math.random() < .15 ? .12 : 2 + Math.random() * 3.4) } }
    /* head: looks at you, glances a little to the side while thinking, nods on the longer words */
    if (t > lookAt) { look = speaking ? (Math.random() * 2 - 1) * .42 : (Math.random() * 2 - 1) * .18; lookAt = t + 1.8 + Math.random() * 2.8 }
    S.nodV += (-S.nod * 130 - S.nodV * 15) * dt; S.nod += S.nodV * dt;
    var m = speaking ? 1 : .45;
    if (aside && t > aside.end) aside = null;
    var faceTo = aside ? aside.x * .9 : cam.yaw + look * .55;
    ease("yaw", faceTo + .05 * Math.sin(t * .6) + .03 * Math.sin(t * 1.37 + 1), aside ? 4 : 2, dt); ease("pitch", (aside ? aside.y * .8 : .1 * Math.sin(t * .53) + .05 * Math.sin(t * 1.21)) + S.nod * 9 + S.open * -.08, 5, dt);
    /* the eyes get there first, and stay on you while the head moves; small darts keep them alive */
    if (t > dartAt) { dart = (Math.random() * 2 - 1) * .16; dartAt = t + .5 + Math.random() * 1.4 }
    ease("gx", aside ? aside.x : -S.yaw * .75 + dart, 26, dt); ease("gy", aside ? aside.y : -S.pitch * .4, 26, dt);
    ease("roll", (look * .022 + .007 * Math.sin(t * .47) + .004 * Math.sin(t * 1.1)) * m, 2.2, dt);
    ease("x", (look * .022 + .006 * Math.sin(t * .39)) * m, 2, dt); ease("y", .005 * Math.sin(t * .8) * m + S.nod, 14, dt);
    ease("brow", t < browT ? 1 : 0, 9, dt); S.br = .022 * Math.sin(t * 1.5);
    draw(); go();
  }
  function go() { if (on && !raf && !document.hidden && !still.matches) raf = requestAnimationFrame(tick) }
  document.addEventListener("visibilitychange", function () { last = performance.now() / 1000; go() });
  if (window.ResizeObserver) new ResizeObserver(draw).observe(canvas);
  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); on = false; canvas.classList.remove("ready") });

  return {
    set: function (name) { var face = FACES[name]; if (!face || face === who) return; canvas.classList.remove("ready"); who = F = face; cam = SHOTS[0]; load(face.f, function (x) { if (who !== face) return; T = x; draw(); canvas.classList.add("ready"); go() }); if (face.side) load(face.side.u, function () {}) },
    speak: function (yes) { speaking = !!yes; if (!yes) seq = []; else { browT = performance.now() / 1000 + .5 } },
    /* called as each word starts: turn its letters into mouth shapes */
    word: function (w, perLetter) {
      if (still.matches) return;
      var t = performance.now() / 1000, step = perLetter || .062, L = w.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/\d/g, "e");
      seq = []; if (L.length > 3) L = L.replace(/e$/, ""); /* a last e is silent */
      var force = (L.length < 4 ? .42 : .6) + Math.random() * .14, beat = 0; /* small words are said lightly */
      for (var k = 0; k < L.length; k++) { var c = L[k], two = PAIR[L.substr(k, 2)], o, r, d = 1; if (!two && c === L[k - 1]) continue;
        if (two) { o = two[0]; r = two[1]; d = two[2]; k++ } else { o = OPEN[c] === undefined ? .3 : OPEN[c]; r = ROUND[c] || 0; if (o >= .5) d = 1.25 }
        if (o >= .4) o *= beat++ ? .8 : 1; /* the first vowel carries the word */
        var end = t + step * d; seq.push({ at: t, end: end, o: o * force, r: r }); t = end }
      words++; if (L.length > 7 || words % 8 === 0) S.nodV += .2 + Math.random() * .16;
      if (words % 13 === 0) browT = performance.now() / 1000 + .35;
    },
    /* cut to another camera */
    shot: function (n) { if (still.matches || !who) return;
      var list = who.side ? SIDES : SHOTS, next = n === "wide" ? WIDE : list[n % list.length];
      if (next.side && !tex[who.side.u]) next = SHOTS[1]; /* side photo still on its way */
      cam = next; F = cam.side ? who.side : who; T = tex[cam.side ? F.u : F.f] || T; camT = performance.now() / 1000; S.yaw = cam.yaw * .8; S.gx = -S.yaw * .75; draw() },
    /* look away for a moment, for example at the board beside her */
    glance: function (x, y, secs) { aside = { x: x, y: y, end: performance.now() / 1000 + secs } },
    run: function (yes) { on = !!yes; last = performance.now() / 1000; blinkAt = last + 1.2; draw(); go() },
    pose: function (o) { for (var k in o) S[k] = o[k]; draw() }
  };
};
})();
