/* SGS Logistics Egypt inductions: a 3D night drive (Three.js) and page motion (GSAP).
   The page works without this file: if a library or WebGL is missing, nothing is hidden and nothing breaks. */
const GSAP = 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js';
const GSAP_SRI = 'sha384-HOvlOYPIs/zjoIkWUGXkVmXsjr8GuZLV+Q+rcPwmJOVZVpvTSXQChiN4t9Euv9Vc';
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

/* shared motion values, so everything on the page moves the same way */
const M = { quick: .35, base: .7, slow: 1.4, out: 'power3.out', drive: 'power2.inOut', step: .06 };
const C = { night: 0x0F0E2D, navy: 0x16143F, mag: 0xD6206E, sky: 0x8ED1FC, ink: 0xF7F6FB, road: 0x1d1a4a };
const still = matchMedia('(prefers-reduced-motion: reduce)');
const $ = s => document.querySelector(s);
const role = () => { const b = $('#roles [aria-selected=true]'); return b ? +b.dataset.r : 0 };

const css = document.createElement('style');
css.textContent = `
header{position:relative}
header>*{position:relative;z-index:1}
header>.drive3{z-index:0;pointer-events:none;height:190px;margin:0 calc(-1*max(16px,5vw)) 6px}
.drive3 canvas{display:block;width:100%;height:100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
@media(min-width:960px){header>.drive3{position:absolute;right:0;top:0;width:46%;height:100%;margin:0}
header>h1,header>p,header>.meter{max-width:50%}}`;
document.head.appendChild(css);

function loadGsap() {
  if (window.gsap) return Promise.resolve(window.gsap);
  return new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = GSAP; s.integrity = GSAP_SRI; s.crossOrigin = 'anonymous';
    s.onload = () => ok(window.gsap); s.onerror = no;
    document.head.appendChild(s);
  });
}

/* ---------- the 3D drive ---------- */
function buildDrive(T, box) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  box.appendChild(renderer.domElement);
  const scene = new T.Scene();
  scene.fog = new T.Fog(C.night, 13, 30);
  const cam = new T.PerspectiveCamera(32, 2, .1, 60);
  scene.add(new T.HemisphereLight(0xbfd8ff, 0x1a1440, 1.5));
  const moon = new T.DirectionalLight(0xffffff, 2.2); moon.position.set(4, 8, 7); scene.add(moon);

  const mat = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .5, metalness: .1, ...o });
  const glow = color => new T.MeshBasicMaterial({ color });
  const add = (geo, m, x, y, z, to = scene) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); to.add(o); return o };

  add(new T.BoxGeometry(70, .1, 4.6), mat(C.road, { roughness: .9 }), 0, -.05, 0);
  [-2.3, 2.3].forEach(z => add(new T.BoxGeometry(70, .12, .1), mat(0x5a52a8), 0, 0, z));

  /* the cab: a side profile pushed out to a solid body */
  const cab = new T.Group(); scene.add(cab);
  const solid = (pts, depth, bevel, m) => {
    const s = new T.Shape(); pts.forEach(([x, y], k) => k ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 8 });
    g.translate(0, 0, -depth / 2);
    const o = new T.Mesh(g, m); cab.add(o); return o;
  };
  solid([[-1.75, .38], [1.75, .38], [1.8, .78], [1.5, .96], [.95, 1.02], [-1.45, 1.02], [-1.78, .86]], 1.25, .1, mat(C.mag, { roughness: .28, metalness: .25 }));
  solid([[-1.2, 1.02], [.85, 1.02], [.3, 1.56], [-.85, 1.56]], 1.02, .08, mat(C.mag, { roughness: .28, metalness: .25 }));
  solid([[-.98, 1.1], [-.2, 1.1], [-.2, 1.48], [-.78, 1.48]], 1.2, .01, mat(C.sky, { roughness: .15, emissive: C.sky, emissiveIntensity: .28 }));
  solid([[-.08, 1.1], [.62, 1.1], [.25, 1.48], [-.08, 1.48]], 1.2, .01, mat(C.sky, { roughness: .15, emissive: C.sky, emissiveIntensity: .28 }));
  add(new T.BoxGeometry(.5, .16, .3), glow(0xfff3d0), -.25, 1.74, 0, cab);
  const wheels = [];
  [[-1.08, .72], [1.1, .72], [-1.08, -.72], [1.1, -.72]].forEach(([x, z]) => {
    const w = new T.Group(); w.position.set(x, .36, z); cab.add(w); wheels.push(w);
    const t = add(new T.CylinderGeometry(.36, .36, .24, 28), mat(0x0a0920, { roughness: .9 }), 0, 0, 0, w); t.rotation.x = Math.PI / 2;
    const h = add(new T.CylinderGeometry(.18, .18, .26, 6), mat(C.ink, { metalness: .5 }), 0, 0, 0, w); h.rotation.x = Math.PI / 2;
  });
  [.45, -.45].forEach(z => {
    add(new T.SphereGeometry(.1, 14, 10), glow(0xfff3d0), 1.86, .72, z, cab);
    add(new T.BoxGeometry(.05, .12, .24), glow(0xff3b4e), -1.87, .78, z, cab);
    const beam = add(new T.ConeGeometry(.62, 4.2, 24, 1, true), new T.MeshBasicMaterial({ color: 0xfff3d0, transparent: true, opacity: .1, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }), 3.98, .6, z, cab);
    beam.rotation.z = Math.PI / 2;
  });

  /* things that pass by; each wraps round when it leaves the view */
  const SPAN = 40, passing = [];
  const pass = (o, x, speed = 1) => { o.position.x = x; scene.add(o); passing.push({ o, speed }) };
  for (let k = 0; k < 14; k++) { const d = new T.Mesh(new T.BoxGeometry(1.3, .02, .1), glow(0xC9C6E6)); d.position.y = .02; pass(d, k * SPAN / 14 - SPAN / 2) }
  const lit = document.createElement('canvas'); lit.width = 64; lit.height = 128;
  const x2 = lit.getContext('2d'); x2.fillStyle = '#1b1850'; x2.fillRect(0, 0, 64, 128);
  for (let r = 0; r < 10; r++) for (let c = 0; c < 4; c++) { x2.fillStyle = (r * 7 + c * 5) % 4 === 0 ? '#ffe2a0' : (r + c * 3) % 5 === 0 ? '#8ED1FC' : '#2a2668'; x2.fillRect(6 + c * 14, 6 + r * 12, 8, 7) }
  const tex = new T.CanvasTexture(lit); tex.colorSpace = T.SRGBColorSpace;
  const wall = new T.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: .45, roughness: .9 });
  for (let k = 0; k < 13; k++) {
    const h = 2.2 + ((k * 37) % 10) * .42, b = new T.Mesh(new T.BoxGeometry(2, h, 2), wall);
    b.position.set(0, h / 2, -5.6 - (k % 3) * 1.5); pass(b, k * SPAN / 13 - SPAN / 2, .55);
  }
  for (let k = 0; k < 6; k++) {
    const l = new T.Group();
    add(new T.CylinderGeometry(.04, .06, 3, 8), mat(0x6d66b8), 0, 1.5, -2.7, l);
    add(new T.BoxGeometry(.08, .06, .8), mat(0x6d66b8), 0, 3, -2.35, l);
    add(new T.SphereGeometry(.13, 12, 10), glow(0xfff3d0), 0, 2.93, -1.98, l);
    pass(l, k * SPAN / 6 - SPAN / 2);
  }
  /* pickup points: the same pin shape as the portal map */
  const pins = [];
  for (let k = 0; k < 3; k++) {
    const p = new T.Group(), b = new T.Group(); p.add(b);
    add(new T.SphereGeometry(.36, 24, 18), mat(C.sky, { emissive: C.sky, emissiveIntensity: .35 }), 0, 1.5, 2.75, b);
    const c = add(new T.ConeGeometry(.32, .75, 24), mat(C.sky, { emissive: C.sky, emissiveIntensity: .35 }), 0, 1.02, 2.75, b); c.rotation.x = Math.PI;
    add(new T.SphereGeometry(.15, 16, 12), glow(C.ink), 0, 1.5, 2.99, b);
    pins.push(b); pass(p, k * SPAN / 3 - SPAN / 2 + 4);
  }

  /* one camera position per role */
  const VIEW = [{ x: 4.6, y: 2.7, z: 9.2, ty: 1.1 }, { x: 6.6, y: 1.7, z: 7, ty: 1 }, { x: -3.6, y: 5, z: 9.4, ty: .7 }];
  const st = { ...VIEW[role()], speed: 4.6, tilt: 0 };
  let last = 0, seen = true, raf = 0, dist = 0;
  const size = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix() };
  const draw = dt => {
    const go = st.speed * dt; dist += go;
    passing.forEach(({ o, speed }) => { o.position.x -= go * speed; if (o.position.x < -SPAN / 2) o.position.x += SPAN });
    wheels.forEach(w => { w.rotation.z -= go / .36 });
    pins.forEach((p, k) => { p.position.y = Math.sin(dist * .45 + k * 2) * .1 });
    cab.position.y = Math.sin(dist * 1.7) * .015; cab.rotation.z = st.tilt;
    /* narrow boxes need the camera further back to keep the whole cab in view */
    const far = Math.max(1, 1.75 / cam.aspect);
    cam.position.set(st.x * far, st.y * far, st.z * far); cam.lookAt(.3, st.ty, 0);
    renderer.render(scene, cam);
  };
  const tick = t => { raf = 0; const dt = Math.min((t - last) / 1000, .05); last = t; draw(dt); run() };
  const run = () => { if (!raf && seen && !still.matches && !document.hidden && $('#player').hidden) raf = requestAnimationFrame(tick) };
  const wake = () => { if (!raf) last = performance.now(); run() };
  size(); draw(0);
  new ResizeObserver(() => { size(); draw(0) }).observe(box);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; wake() }).observe(box);
  new MutationObserver(wake).observe($('#player'), { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('visibilitychange', wake);
  still.addEventListener('change', wake);
  renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); box.remove() });
  wake();
  return {
    turn(gsap, r) {
      if (still.matches) { Object.assign(st, VIEW[r]); draw(0); return }
      gsap.killTweensOf(st);
      gsap.to(st, { ...VIEW[r], duration: M.slow, ease: M.drive });
      gsap.timeline().to(st, { speed: 13, tilt: .035, duration: M.quick, ease: M.out }).to(st, { speed: 4.6, tilt: 0, duration: M.slow, ease: M.out });
    }
  };
}

/* ---------- page motion ---------- */
function slide(gsap, els, vars) {
  if (still.matches || !els.length) return;
  /* position only, never opacity: the content stays readable whatever happens to the animation */
  gsap.fromTo(els, { ...vars, transition: 'none' }, { x: 0, y: 0, duration: M.base, ease: M.out, stagger: M.step, overwrite: true, clearProps: 'transform,transition' });
}
const cards = () => document.querySelectorAll('#reel .trk:not([hidden]) .frame');

(async () => {
  const gsap = await loadGsap().catch(() => null);
  let drive = null;
  if (gsap) slide(gsap, document.querySelectorAll('header h1, header>p, #roles'), { y: 26 });

  let now = role();
  new MutationObserver(() => {
    const r = role(); if (r === now) return;
    const side = r > now ? 1 : -1; now = r;
    if (!gsap) return;
    slide(gsap, cards(), { x: 70 * side });
    if (drive) drive.turn(gsap, r);
  }).observe($('#roles'), { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });

  if (gsap) new MutationObserver(() => { if (!$('#a').hidden) slide(gsap, [$('#a')], { y: 16 }) }).observe($('#a'), { attributes: true, attributeFilter: ['hidden'] });

  /* the 3D library is large: skip it when the viewer asked their browser to save data */
  if (navigator.connection && navigator.connection.saveData) return;
  const box = document.createElement('div');
  box.className = 'drive3'; box.setAttribute('aria-hidden', 'true');
  $('header .back').insertAdjacentElement('afterend', box); /* keep its place now, so the title does not jump later */
  try {
    const T = await import(THREE_URL);
    drive = buildDrive(T, box);
  } catch (e) { box.remove(); console.warn('3D drive not available:', e.message) }
})();
