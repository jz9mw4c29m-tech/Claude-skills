// ===== smooth 3D explainer lib (soft shadows, PBR, env reflections) =====
const RW = 720, RH = 1280, DUR = Number(document.getElementById('root').dataset.duration);
let seed = 1234;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, k) => a + (b - a) * k;
const rg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const eo = x => 1 - Math.pow(1 - x, 3);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, RW / RH, 0.01, 200); scene.add(camera);
const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: .5, metalness: 0 }, o));
const glassM = (o) => new THREE.MeshStandardMaterial(Object.assign({ color: 0xffffff, roughness: .05, metalness: 0, transparent: true, opacity: .25, depthWrite: false }, o));
const basicM = (o) => new THREE.MeshBasicMaterial(o);
function tex(w, h, draw, rep = false) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function imgTex(id) { const t = new THREE.Texture($(id)); t.colorSpace = THREE.SRGBColorSpace; const up = () => { t.needsUpdate = true; }; if ($(id).complete) up(); else $(id).onload = up; return t; }
function sh(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function mesh(parent, geo, m, x = 0, y = 0, z = 0) { const o = sh(new THREE.Mesh(geo, m)); o.position.set(x, y, z); parent.add(o); return o; }
const box = (p, w, h, d, m, x, y, z) => mesh(p, new THREE.BoxGeometry(w, h, d), m, x, y, z);
const rbox = (p, w, h, d, r, m, x, y, z) => mesh(p, new RoundedBoxGeometry(w, h, d, 4, r), m, x, y, z);
const cyl = (p, rt, rb, h, m, x, y, z, seg = 40) => mesh(p, new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z);
const sph = (p, r, m, x, y, z, s = 32) => mesh(p, new THREE.SphereGeometry(r, s, Math.max(8, s * .6 | 0)), m, x, y, z);
const cap = (p, r, l, m, x, y, z) => mesh(p, new THREE.CapsuleGeometry(r, l, 8, 20), m, x, y, z);
const tor = (p, r, tube, m, x, y, z, arc = Math.PI * 2) => mesh(p, new THREE.TorusGeometry(r, tube, 16, 48, arc), m, x, y, z);
function lathe(p, pts, m, x = 0, y = 0, z = 0, seg = 48) { return mesh(p, new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg), m, x, y, z); }
function grp(parent, x = 0, y = 0, z = 0) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }
function setCam(p, l, fov = 40) { camera.position.set(...p); camera.lookAt(...l); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); } }
const _v = new THREE.Vector3();
function wpos(o) { o.updateWorldMatrix(true, false); return o.getWorldPosition(new THREE.Vector3()); }
function studio(bg = 0x0e1418, floorC = 0x1a2228, keyI = 2.6) {
  scene.background = new THREE.Color(bg); scene.fog = new THREE.Fog(bg, 8, 26);
  const hemi = new THREE.HemisphereLight(0xdfefff, 0x20262c, .55); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, keyI); key.position.set(3, 6, 4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = .02;
  const sc = key.shadow.camera; sc.left = sc.bottom = -4; sc.right = sc.top = 4; sc.near = .5; sc.far = 20; scene.add(key); scene.add(key.target);
  const rim = new THREE.DirectionalLight(0x9fd8ff, 1.2); rim.position.set(-4, 3, -4); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), std({ color: floorC, roughness: .35, metalness: .1 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  return { hemi, key, rim, floor };
}
// ---- smooth stylised human (mannequin + face)
function human(o = {}) {
  const P = {}; const root = new THREE.Group(); P.g = root; scene.add(root);
  const skin = std({ color: o.skin ?? 0xd99c7a, roughness: .6 }), shirt = std({ color: o.shirt ?? 0x3a6ea8, roughness: .8 }), pants = std({ color: o.pants ?? 0x2a2f3a, roughness: .85 }), shoe = std({ color: o.shoe ?? 0x1c1c1c, roughness: .5 });
  P.mSkin = skin; P.mShirt = shirt;
  for (const s of [-1, 1]) { const hip = grp(root, s * .11, .9, 0); cap(hip, .085, .32, pants, 0, -.22, 0); const knee = grp(hip, 0, -.44, 0); cap(knee, .075, .32, pants, 0, -.2, 0); rbox(knee, .14, .09, .28, .04, shoe, 0, -.42, .05); P[s < 0 ? 'hipL' : 'hipR'] = hip; P[s < 0 ? 'kneeL' : 'kneeR'] = knee; }
  P.torso = cap(root, .2, .36, shirt, 0, 1.22, 0); P.torso.scale.set(1.15, 1, .72); cap(root, .19, .08, pants, 0, .95, 0).scale.set(1.15, 1, .75);
  cyl(root, .055, .06, .12, skin, 0, 1.55, 0);
  const head = grp(root, 0, 1.6, 0); P.head = head;
  const skull = sph(head, .16, skin, 0, .15, 0); skull.scale.set(.95, 1.08, 1);
  const hair = std({ color: o.hair ?? 0x2a1a12, roughness: .9 }); P.hair = sph(head, .165, hair, 0, .2, -.015); P.hair.scale.set(1, .9, 1); P.hair.geometry = new THREE.SphereGeometry(.165, 32, 20, 0, Math.PI * 2, 0, Math.PI * .5);
  sph(head, .035, skin, -.155, .14, 0, 12).scale.set(.6, 1, 1); sph(head, .035, skin, .155, .14, 0, 12).scale.set(.6, 1, 1);
  const white = std({ color: 0xffffff, roughness: .2 }), iris = std({ color: o.eyes ?? 0x3a2a1a, roughness: .2 }), dark = std({ color: 0x2a1410, roughness: .6 });
  P.eyes = []; for (const s of [-1, 1]) { const e = grp(head, s * .055, .17, .118); sph(e, .028, white, 0, 0, 0, 16); const ir = sph(e, .014, iris, 0, 0, .019, 12); P.eyes.push({ e, ir }); const lid = sph(e, .03, skin, 0, .006, 0, 16); lid.geometry = new THREE.SphereGeometry(.031, 16, 10, 0, Math.PI * 2, 0, Math.PI * .5); e.lid = lid; P.eyes[P.eyes.length - 1].lid = lid; }
  P.brows = [-1, 1].map(s => { const b = rbox(head, .06, .012, .02, .005, hair, s * .055, .215, .14); return b; });
  const nose = cap(head, .016, .035, skin, 0, .125, .158); nose.rotation.x = -.35;
  P.lip = std({ color: o.lipC ?? 0xc0705e, roughness: .45 });
  P.mouth = grp(head, 0, .065, .14); P.mouthIn = sph(P.mouth, .03, dark, 0, 0, -.004, 16); P.mouthIn.scale.set(1.2, .25, .45);
  P.upLip = tor(P.mouth, .034, .009, P.lip, 0, -.012, 0, Math.PI); P.upLip.scale.set(1.2, .55, 1); P.loLip = tor(P.mouth, .03, .01, P.lip, 0, .012, 0, Math.PI); P.loLip.rotation.z = Math.PI; P.loLip.scale.set(1.15, .5, 1);
  for (const s of [-1, 1]) { const sh_ = grp(root, s * .27, 1.44, 0); cap(sh_, .062, .24, o.sleeveShort ? skin : shirt, 0, -.15, 0); const el = grp(sh_, 0, -.31, 0); cap(el, .055, .22, skin, 0, -.13, 0); const hand = grp(el, 0, -.29, 0); sph(hand, .055, skin, 0, 0, 0, 16).scale.set(.9, 1.1, .7);
    P[s < 0 ? 'shL' : 'shR'] = sh_; P[s < 0 ? 'elL' : 'elR'] = el; P[s < 0 ? 'handL' : 'handR'] = hand; }
  P.expr = (k, t = 0) => { // n, happy, shock, think, sad, smile
    const blink = (Math.sin(t * 1.3) > .985) ? 1 : 0; P.eyes.forEach(({ lid }) => { lid.rotation.x = blink ? 0 : -1.2; });
    let my = .25, mx = 1.2, by = .215, br = 0;
    if (k === 'happy') { my = .5; mx = 1.6; by = .225; } if (k === 'shock') { my = 1.4; mx = 1.0; by = .24; } if (k === 'think') { my = .15; mx = .8; br = .25; } if (k === 'sad') { my = .2; br = -.25; by = .205; } if (k === 'smile') { my = .3; mx = 1.7; }
    P.mouthIn.scale.set(mx, my, .45); P.upLip.position.y = -.012 + my * .006 + .004; P.loLip.position.y = .012 - my * .018 - .004; P.upLip.scale.x = P.loLip.scale.x = .9 + mx * .25; P.brows.forEach((b, i) => { b.position.y = by; b.rotation.z = (i ? -1 : 1) * br; });
  };
  P.expr('n'); return P;
}
function resetPose(P) { for (const k of ['hipL', 'hipR', 'kneeL', 'kneeR', 'shL', 'shR', 'elL', 'elR', 'head']) P[k].rotation.set(0, 0, 0); P.g.position.y = 0; }
function sit(P) { P.hipL.rotation.x = P.hipR.rotation.x = -Math.PI / 2; P.kneeL.rotation.x = P.kneeR.rotation.x = Math.PI / 2; }
function handPos(P, side = 'R') { P.g.updateMatrixWorld(true); return P['hand' + side].getWorldPosition(new THREE.Vector3()); }
// ---- particles helpers
function partSet(n, geo, m) { const a = []; for (let i = 0; i < n; i++) { const p = new THREE.Mesh(geo, m); p.userData = { a: rnd() * 6.28, r: rnd(), y: rnd(), s: rnd(), o: rnd() }; p.visible = false; scene.add(p); a.push(p); } return a; }
// ---- captions
const capEl = document.getElementById('cap'); let lastCap = '';
function captions(t) {
  const gI = CAPG.findIndex(c => t >= c[0] && t < c[1]); let html = '';
  if (gI >= 0) html = CAPG[gI][2].map(([w, s]) => `<span class="${t >= s ? 'on' : ''}${HOT.has(w.toLowerCase().replace(/[^a-ząćęłńóśźż0-9]/g, '')) ? ' hot' : ''}">${w}</span>`).join(' ');
  if (html !== lastCap) { capEl.innerHTML = html; lastCap = html; }
}
const $ = (id) => document.getElementById(id);
function show(id, a, dy = 0, sc = 1) { const e = $(id); e.style.opacity = a; e.style.transform = `translate(-50%, ${dy}px) scale(${sc})`; }
const proj = new THREE.Vector3();
function scr(v) { proj.copy(v).project(camera); return [(proj.x + 1) / 2 * 1080, (1 - proj.y) / 2 * 1920]; }
// callout label pinned to a 3D point (dot + line + label)
function callout(id, a, v, dx = 160, dy = -140) { const e = $(id); if (!e) return; e.style.opacity = a; if (a <= 0) return; const [x, y] = scr(v); e.style.left = x + 'px'; e.style.top = y + 'px'; const ln = e.querySelector('.ln'), lb = e.querySelector('.lb'); const L = Math.hypot(dx, dy) * eo(a); ln.style.width = L + 'px'; ln.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`; lb.style.left = dx + 'px'; lb.style.top = dy + 'px'; lb.style.opacity = rg(a, .6, 1); }
