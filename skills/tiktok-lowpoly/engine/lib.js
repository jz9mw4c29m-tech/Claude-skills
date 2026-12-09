// ===== shared low-poly lib =====
const RW = 360, RH = 640, DUR = Number(document.getElementById('root').dataset.duration);
let seed = 1234;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, k) => a + (b - a) * k;
const rg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const eo = x => 1 - Math.pow(1 - x, 3);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: false });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, RW / RH, 0.05, 120);
scene.add(camera);
const SNX = (RW / 2).toFixed(1), SNY = (RH / 2).toFixed(1);
function ps1(m) {
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      if (gl_Position.w > 0.0) { vec2 sn = vec2(${SNX}, ${SNY});
        gl_Position.xy = floor(gl_Position.xy / gl_Position.w * sn + 0.5) / sn * gl_Position.w; }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      { const float BY[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
        ivec2 q = ivec2(mod(gl_FragCoord.xy, 4.0));
        float th = (BY[q.x + q.y * 4] + 0.5) / 16.0 - 0.5;
        gl_FragColor.rgb = clamp(floor(gl_FragColor.rgb * 31.0 + th + 0.5) / 31.0, 0.0, 1.0); }`);
  };
  m.customProgramCacheKey = () => 'ps1';
  return m;
}
const lam = (o) => ps1(new THREE.MeshLambertMaterial(Object.assign({ flatShading: true }, o)));
const basic = (o) => ps1(new THREE.MeshBasicMaterial(o));
function tex(w, h, draw, rep = true) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; draw(g, w, h);
  const t = new THREE.CanvasTexture(cv);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const rgbOf = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const col = (h, k = 1) => { const [r, g, b] = rgbOf(h); return `rgb(${clamp(r * k, 0, 255) | 0},${clamp(g * k, 0, 255) | 0},${clamp(b * k, 0, 255) | 0})`; };
const px = (g, x, y, c, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const noise = (g, x0, y0, w, h, base, j) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) px(g, x, y, col(base, 1 + (rnd() * 2 - 1) * j)); };
function uvs(geo, sx, sy) { const a = geo.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * sx, a.getY(i) * sy); return geo; }
// crisp pixel text: draw then threshold alpha
function ptext(g, s, x, y, size, color, align = 'center') {
  const w = g.canvas.width, h = g.canvas.height;
  const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const q = c2.getContext('2d');
  q.font = `bold ${size}px monospace`; q.textAlign = align; q.textBaseline = 'middle'; q.fillStyle = color; q.fillText(s, x, y);
  const d = q.getImageData(0, 0, w, h); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0; q.putImageData(d, 0, 0);
  g.drawImage(c2, 0, 0);
}
function box(parent, w, h, d, m, x = 0, y = 0, z = 0) { const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); g.position.set(x, y, z); parent.add(g); return g; }
function cyl(parent, rt, rb, h, seg, m, x = 0, y = 0, z = 0) { const g = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); g.position.set(x, y, z); parent.add(g); return g; }
function grp(parent, x = 0, y = 0, z = 0) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }

// ---- faces
function faceTex(skin, kind) {
  return tex(16, 16, (g) => {
    let base = skin; if (kind === 'strain') base = 0xe07a6a; if (kind === 'sour') base = 0xd8cc88;
    noise(g, 0, 0, 16, 16, base, .03);
    const K = '#1a1210', Wt = '#ffffff';
    if (kind === 'n' || kind === 'sip') { px(g, 3, 6, K, 3, 3); px(g, 10, 6, K, 3, 3); px(g, 4, 6, Wt); px(g, 11, 6, Wt); px(g, 3, 4, col(0x3a2418), 3, 1); px(g, 10, 4, col(0x3a2418), 3, 1); }
    if (kind === 'n') px(g, 6, 11, col(0x8a3a30), 4, 1);
    if (kind === 'sip') { px(g, 7, 11, col(0x5a1a18), 2, 2); }
    if (kind === 'strain') { px(g, 2, 6, K, 4, 1); px(g, 10, 6, K, 4, 1); px(g, 3, 5, K, 2, 1); px(g, 11, 5, K, 2, 1); px(g, 4, 10, K, 8, 4); px(g, 5, 11, Wt, 6, 2); px(g, 3, 3, K, 3, 1); px(g, 10, 3, K, 3, 1); }
    if (kind === 'happy') { px(g, 3, 7, K, 1, 1); px(g, 4, 6, K, 2, 1); px(g, 6, 7, K, 1, 1); px(g, 10, 7, K); px(g, 11, 6, K, 2, 1); px(g, 13, 7, K); px(g, 5, 10, K, 1, 1); px(g, 6, 11, K, 4, 1); px(g, 10, 10, K); px(g, 2, 9, col(0xe88a80), 2, 1); px(g, 12, 9, col(0xe88a80), 2, 1); }
    if (kind === 'meh') { px(g, 3, 6, K, 3, 2); px(g, 10, 6, K, 3, 2); px(g, 3, 6, col(base, .7), 3, 1); px(g, 10, 6, col(base, .7), 3, 1); px(g, 2, 4, K, 4, 1); px(g, 10, 5, K, 4, 1); px(g, 7, 11, K, 5, 1); }
    if (kind === 'shock') { px(g, 2, 5, Wt, 4, 4); px(g, 10, 5, Wt, 4, 4); px(g, 3, 6, K, 2, 2); px(g, 11, 6, K, 2, 2); px(g, 6, 10, K, 4, 4); px(g, 7, 11, col(0x8a2a28), 2, 2); px(g, 2, 3, K, 4, 1); px(g, 10, 3, K, 4, 1); }
    if (kind === 'angry') { px(g, 3, 6, K, 3, 2); px(g, 10, 6, K, 3, 2); px(g, 2, 3, K, 2, 1); px(g, 4, 4, K, 2, 1); px(g, 12, 3, K, 2, 1); px(g, 10, 4, K, 2, 1); px(g, 5, 11, K, 6, 2); px(g, 6, 11, Wt, 4, 1); }
    if (kind === 'stuffed') { px(g, 3, 6, K, 3, 3); px(g, 10, 6, K, 3, 3); px(g, 4, 6, Wt); px(g, 11, 6, Wt); px(g, 0, 9, col(base, .85), 4, 4); px(g, 12, 9, col(base, .85), 4, 4); px(g, 7, 11, K, 2, 1); px(g, 4, 12, col(0xf4ead8), 1, 1); px(g, 11, 13, col(0xd8a060), 1, 1); px(g, 9, 13, col(0xf4ead8), 1, 1); }
    if (kind === 'zombie') { px(g, 3, 6, col(0xeeeecc), 3, 3); px(g, 10, 6, col(0xeeeecc), 3, 3); px(g, 4, 7, K); px(g, 11, 7, K); px(g, 3, 9, col(0x6a5a7a), 3, 1); px(g, 10, 9, col(0x6a5a7a), 3, 1); px(g, 5, 12, K, 6, 2); px(g, 6, 12, col(0x9a2a28), 3, 1); }
    if (kind === 'sour') { px(g, 2, 5, K, 1, 1); px(g, 3, 6, K, 2, 1); px(g, 2, 7, K, 1, 1); px(g, 13, 5, K, 1, 1); px(g, 11, 6, K, 2, 1); px(g, 13, 7, K, 1, 1); px(g, 2, 3, K, 4, 1); px(g, 10, 3, K, 4, 1); px(g, 7, 10, K, 2, 3); px(g, 6, 11, K, 1, 1); px(g, 9, 11, K, 1, 1); px(g, 1, 9, col(0x9ac840), 3, 2); px(g, 12, 9, col(0x9ac840), 3, 2); px(g, 4, 9, col(base, .8), 1, 3); px(g, 11, 9, col(base, .8), 1, 3); }
    if (kind === 'tired') { px(g, 3, 7, K, 3, 1); px(g, 10, 7, K, 3, 1); px(g, 3, 8, col(0x9a7a8a), 3, 1); px(g, 10, 8, col(0x9a7a8a), 3, 1); px(g, 6, 11, K, 4, 1); px(g, 5, 12, K, 1, 1); }
  }, false);
}
function person(o) {
  const P = {}; const root = new THREE.Group(); P.g = root;
  const skin = o.skin ?? 0xe8b48a;
  const mSkin = lam({ color: skin }), mShirt = lam({ color: o.shirt }), mPants = lam({ color: o.pants ?? 0x2a2f3a }), mShoe = lam({ color: o.shoe ?? 0x202020 });
  const mArm = o.tank ? mSkin : mShirt; const W = o.wide ?? 1;
  for (const s of [-1, 1]) {
    const hip = grp(root, s * 0.12, 0.86, 0); box(hip, 0.18, 0.44, 0.2, mPants, 0, -0.22, 0);
    const knee = grp(hip, 0, -0.43, 0); box(knee, 0.17, 0.4, 0.19, mPants, 0, -0.2, 0); box(knee, 0.19, 0.09, 0.3, mShoe, 0, -0.39, 0.05);
    P[s < 0 ? 'hipL' : 'hipR'] = hip; P[s < 0 ? 'kneeL' : 'kneeR'] = knee;
  }
  box(root, 0.46 * W, 0.12, 0.28, mPants, 0, 0.92, 0);
  P.torso = box(root, 0.52 * W, 0.6, 0.3, mShirt, 0, 1.2, 0);
  if (o.tank) { box(root, 0.3, 0.1, 0.31, mSkin, 0, 1.46, 0); }
  if (o.scarf) { box(root, 0.36, 0.1, 0.34, lam({ color: o.scarf }), 0, 1.52, 0); box(root, 0.1, 0.28, 0.04, lam({ color: o.scarf }), 0.08, 1.35, 0.17); }
  if (o.zip) box(root, 0.02, 0.56, 0.02, lam({ color: 0x111111 }), 0, 1.2, 0.155);
  box(root, 0.12, 0.08, 0.12, mSkin, 0, 1.53, 0);
  const head = grp(root, 0, 1.56, 0); P.head = head;
  P.faces = {}; for (const k of ['n', 'strain', 'happy', 'meh', 'shock', 'tired', 'sip', 'angry', 'stuffed', 'zombie', 'sour']) P.faces[k] = ps1(new THREE.MeshLambertMaterial({ map: faceTex(skin, k), flatShading: true }));
  const hm = [mSkin, mSkin, mSkin, mSkin, P.faces.n, mSkin];
  P.face = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.3), hm); P.face.position.y = 0.17; head.add(P.face);
  P.setFace = (k) => { P.face.material[4] = P.faces[k] || P.faces.n; };
  const mHair = lam({ color: o.hair ?? 0x2a1a12 });
  if (o.beanie) { const mb = lam({ color: o.beanie }); box(head, 0.35, 0.16, 0.33, mb, 0, 0.36, 0); box(head, 0.36, 0.05, 0.34, lam({ color: 0xeeeeee }), 0, 0.28, 0); P.pom = box(head, 0.1, 0.1, 0.1, lam({ color: 0xeeeeee }), 0, 0.48, 0); }
  else if (o.cap) { const mc = lam({ color: o.cap }); box(head, 0.34, 0.1, 0.32, mc, 0, 0.36, 0); box(head, 0.28, 0.03, 0.16, mc, 0, 0.32, -0.22); }
  else { box(head, 0.34, 0.08, 0.32, mHair, 0, 0.36, 0); box(head, 0.34, 0.18, 0.06, mHair, 0, 0.26, -0.13); }
  box(head, 0.04, 0.08, 0.06, mSkin, -0.18, 0.17, 0); box(head, 0.04, 0.08, 0.06, mSkin, 0.18, 0.17, 0);
  if (o.beard) { box(head, 0.32, 0.05, 0.04, mHair, 0, 0.02, 0.15); box(head, 0.04, 0.12, 0.04, mHair, -0.14, 0.08, 0.15); box(head, 0.04, 0.12, 0.04, mHair, 0.14, 0.08, 0.15); }
  for (const s of [-1, 1]) {
    const sh = grp(root, s * (0.26 * W + 0.08), 1.44, 0);
    box(sh, 0.15 * (o.tank ? 1.15 : 1), 0.36, 0.16, mArm, 0, -0.17, 0);
    if (o.tank) box(sh, 0.17, 0.12, 0.18, mShirt, 0, -0.02, 0);
    const el = grp(sh, 0, -0.34, 0); box(el, 0.14, 0.3, 0.15, o.sleeveShort ? mSkin : mArm, 0, -0.15, 0);
    const hand = grp(el, 0, -0.33, 0); box(hand, 0.12, 0.1, 0.13, o.gloves ? lam({ color: o.gloves }) : mSkin, 0, 0, 0);
    P[s < 0 ? 'shL' : 'shR'] = sh; P[s < 0 ? 'elL' : 'elR'] = el; P[s < 0 ? 'handL' : 'handR'] = hand;
  }
  return P;
}
function resetPose(P) { for (const k of ['hipL', 'hipR', 'kneeL', 'kneeR', 'shL', 'shR', 'elL', 'elR', 'head']) P[k].rotation.set(0, 0, 0); }
function sit(P) { P.hipL.rotation.x = P.hipR.rotation.x = -Math.PI / 2; P.kneeL.rotation.x = P.kneeR.rotation.x = Math.PI / 2; }

// ---- captions (word groups from the voiceover)
const capEl = document.getElementById('cap');
let lastCap = '';
function captions(t) {
  const gI = CAPG.findIndex(c => t >= c[0] && t < c[1]);
  let html = '';
  if (gI >= 0) html = CAPG[gI][2].map(([w, s]) => `<span class="${t >= s ? 'on' : ''}${HOT.has(w.toLowerCase().replace(/[^a-ząćęłńóśźż0-9]/g, '')) ? ' hot' : ''}">${w}</span>`).join(' ');
  if (html !== lastCap) { capEl.innerHTML = html; lastCap = html; }
}
const $ = (id) => document.getElementById(id);
function show(id, a, dy = 0, sc = 1) { const e = $(id); e.style.opacity = a; e.style.transform = `translate(-50%, ${dy}px) scale(${sc})`; }

function setCam(p, l, fov = 55) { camera.position.set(...p); camera.lookAt(...l); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); } }
const _v = new THREE.Vector3();
function handPos(P, side = 'R') { P.g.updateMatrixWorld(true); P['hand' + side].getWorldPosition(_v); return _v.clone(); }
function dog(parent, c = 0xc8904a) { const m = lam({ color: c }), d = lam({ color: 0x3a2414 }), D = grp(parent); D.body = box(D, .3, .26, .55, m, 0, .38, 0);
  D.headG = grp(D, 0, .5, .3); box(D.headG, .24, .22, .24, m, 0, .05, .08); box(D.headG, .14, .1, .14, m, 0, 0, .24); box(D.headG, .05, .05, .04, d, 0, .03, .32);
  for (const s of [-1, 1]) { const e = box(D.headG, .06, .12, .04, lam({ color: 0x8a5a2a }), s * .1, .2, .04); e.rotation.z = s * .3; box(D.headG, .03, .03, .02, d, s * .06, .1, .2); }
  for (const [x, z] of [[-.1, .2], [.1, .2], [-.1, -.2], [.1, -.2]]) box(D, .07, .26, .07, m, x, .13, z);
  D.tail = grp(D, 0, .47, -.27); box(D.tail, .04, .04, .2, m, 0, .02, -.1); return D; }
function sparkleSet(n, c = 0xfff6c0) { const a = []; for (let i = 0; i < n; i++) { const p = box(scene, .03, .03, .03, basic({ color: c })); p.userData = { a: rnd() * 6.28, r: .3 + rnd() * .3, y: rnd(), s: .5 + rnd() }; p.visible = false; a.push(p); } return a; }
function sparkle(arr, t, cx, cy, cz, sc = 1) { arr.forEach(p => { p.visible = true; const a = p.userData.a + t * p.userData.s; p.position.set(cx + Math.cos(a) * p.userData.r * sc, cy + p.userData.y * sc + Math.sin(t * 3 + a) * .04, cz + Math.sin(a) * p.userData.r * sc); p.scale.setScalar((.5 + .5 * Math.sin(t * 8 + a * 3)) * sc); }); }
