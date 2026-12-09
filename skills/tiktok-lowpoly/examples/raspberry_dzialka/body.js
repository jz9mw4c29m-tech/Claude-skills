// ================= POUCHER SWEET RASPBERRY (low-poly): grandpa's raspberry allotment vs the starlings =================
seed = 5150;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
const T = {};
T.sky = tex(8, 64, (g) => { for (let y = 0; y < 64; y++) px(g, 0, y, col(0x5aa8ff, .7 + y / 64 * .55), 8, 1); for (let i = 0; i < 6; i++) { const x = rnd() * 8 | 0, y = 6 + rnd() * 26 | 0; px(g, x, y, '#ffffff', 2, 1); } }, false);
scene.background = T.sky; scene.fog = new THREE.Fog(0xbfe0ff, 9, 24);
const hemi = new THREE.HemisphereLight(0xd8ecff, 0x4a6a2a, .85); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d0, 1.7); sun.position.set(3, 6, 3); sun.target.position.set(0, 0, -.5); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.002; const sc = sun.shadow.camera; sc.left = sc.bottom = -5; sc.right = sc.top = 5; sc.near = .5; sc.far = 16;
const heroL = new THREE.PointLight(0xff3a9a, 0, 2.4, 1.3); scene.add(heroL);
T.grass = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x4a8a2a, .14); for (let i = 0; i < 10; i++) px(g, rnd() * 16 | 0, rnd() * 16 | 0, '#6aa83a', 1, 2); });
T.soil = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x5a3a20, .15); });
T.plank = tex(8, 32, (g) => { noise(g, 0, 0, 8, 32, 0x9a7a4a, .1); px(g, 0, 0, '#6a4a2a', 1, 32); px(g, 3, 10, '#6a4a2a', 1, 3); });
T.shed = tex(32, 32, (g) => { for (let x = 0; x < 32; x += 4) { noise(g, x, 0, 4, 32, 0x3a7a5a, .08); px(g, x, 0, '#22503a', 1, 32); } });
T.roof = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x8a3a2a, .1); for (let y = 0; y < 16; y += 4) px(g, 0, y, '#5a2218', 16, 1); });
T.chair = tex(16, 32, (g) => { for (let x = 0; x < 16; x += 4) px(g, x, 0, (x / 4) % 2 ? '#ffffff' : '#e8402a', 4, 32); }, false);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64);
  g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#0a0408'; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.fill();
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 20 + rnd() * 8; px(g, 32 + Math.cos(a) * r | 0, 32 + Math.sin(a) * r | 0, rnd() < .5 ? '#ff5ab0' : '#ffffff'); }
  ptext(g, 'ML', 32, 13, 10, '#ffffff'); ptext(g, 'POUCHER', 32, 26, 11, '#ffe0f0'); ptext(g, 'SWEET', 32, 35, 6, '#ff4aa8'); ptext(g, 'RASPBERRY', 32, 41, 6, '#ff4aa8');
  px(g, 20, 46, '#c8105a', 24, 9); ptext(g, '333', 32, 50, 7, '#ffffff'); }, false);
T.sack = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xc8a870, .1); px(g, 4, 5, '#111', 2, 2); px(g, 10, 5, '#111', 2, 2); for (let x = 4; x < 12; x += 2) px(g, x, 11, '#3a2a1a', 1, 1); px(g, 4, 10, '#3a2a1a', 8, 1); }, false);
T.plaid = tex(16, 16, (g) => { px(g, 0, 0, '#3a5aa8', 16, 16); for (let i = 0; i < 16; i += 4) { px(g, i, 0, '#c83a2a', 2, 16); px(g, 0, i, '#c83a2a', 16, 2); } }, false);
T.sign = tex(64, 24, (g) => { noise(g, 0, 0, 64, 24, 0xe8d8a8, .05); px(g, 0, 0, '#5a3a1a', 64, 2); px(g, 0, 22, '#5a3a1a', 64, 2); ptext(g, 'DZIAŁKA 47', 32, 8, 8, '#3a2a1a'); ptext(g, 'NIE DEPTAĆ MALIN!', 32, 17, 6, '#c81a1a'); }, false);
const M = {
  grass: lam({ map: T.grass }), soil: lam({ map: T.soil }), plank: lam({ map: T.plank }), post: lam({ color: 0x6a4a2a }), shed: lam({ map: T.shed }), roof: lam({ map: T.roof }), white: lam({ color: 0xf4f4f0 }), win: basic({ color: 0x9ad8ff }),
  leaf: lam({ color: 0x3a8a2a }), leafD: lam({ color: 0x2a6a1e }), berry: lam({ color: 0xe8104a }), berryD: lam({ color: 0xa80a3a }), stem: lam({ color: 0x6a4a2a }),
  chair: lam({ map: T.chair }), metal: lam({ color: 0xb8c0c8 }), lid: lam({ map: T.lid }), tin: lam({ color: 0x0b0b0b }), tinIn: lam({ color: 0x1a1a1a }), pouch: lam({ color: 0xf8f2f4 }),
  sack: lam({ map: T.sack }), straw: lam({ color: 0xe8c860 }), plaid: lam({ map: T.plaid }), bell: lam({ color: 0xffd040 }), string: lam({ color: 0xe8e8e8 }), cam: lam({ color: 0xe8e8e8 }), camD: lam({ color: 0x2a2a2a }), led: basic({ color: 0xff2020 }),
  bird: lam({ color: 0x1a1424 }), birdS: lam({ color: 0x3a2a5a }), beak: lam({ color: 0xf0c020 }), sign: lam({ map: T.sign }), box: lam({ color: 0x8a5a2a }), lock: lam({ color: 0xd8b040 }), basket: lam({ color: 0xc8a060 }),
};
// ---- ground & allotment
const g0 = new THREE.Mesh(uvs(new THREE.PlaneGeometry(30, 30), 18, 18), M.grass); g0.rotation.x = -Math.PI / 2; scene.add(g0);
const bed = box(scene, 4.2, .06, 1.0, M.soil, 0, .03, -1.0);
for (let i = 0; i < 26; i++) { const x = -3.2 + i * .26; box(scene, .1, .8 + (i % 2) * .06, .03, M.plank, x, .42, -2.8); } box(scene, 6.8, .06, .04, M.post, 0, .62, -2.76); box(scene, 6.8, .06, .04, M.post, 0, .28, -2.76);
for (let i = 0; i < 16; i++) { const z = -2.7 + i * .26; box(scene, .03, .8, .1, M.plank, 3.3, .42, z); box(scene, .03, .8, .1, M.plank, -3.3, .42, z); }
const shed = grp(scene, -2.3, 0, -1.9); box(shed, 1.4, 1.6, 1.1, M.shed, 0, .8, 0); for (const s of [-1, 1]) { const r = box(shed, 1.6, .06, .75, M.roof, 0, 1.78, s * .3); r.rotation.x = s * .6; }
box(shed, .5, 1.1, .03, lam({ color: 0x2a5a3a }), .25, .55, .56); const sw = box(shed, .36, .3, .02, M.win, -.35, 1.0, .56); box(shed, .4, .04, .03, M.white, -.35, 1.17, .565);
const sign = new THREE.Mesh(new THREE.PlaneGeometry(.8, .3), M.sign); sign.position.set(-1.7, .95, -2.74); scene.add(sign);
// distant blocks + trees
for (let i = 0; i < 6; i++) { const b = box(scene, 1.4, 2 + rnd() * 2, 1, lam({ color: 0xd8d0c0 }), -7 + i * 2.8, 1.5, -9); } for (let i = 0; i < 9; i++) { const tr = grp(scene, -6 + i * 1.5 + rnd() * .5, 0, -4.5 - rnd() * 1.5); box(tr, .14, 1, .14, M.stem, 0, .5, 0); box(tr, .9, .9, .9, M.leafD, 0, 1.3, 0); box(tr, .6, .5, .6, M.leaf, .1, 1.85, 0); }
// raspberry bushes
const bushes = [], berries = [];
for (let b = 0; b < 4; b++) { const B = grp(scene, -1.35 + b * .9, 0, -1.0); for (let i = 0; i < 12; i++) { const s = .2 + rnd() * .14; const l = box(B, s, s, s, i % 3 ? M.leaf : M.leafD, (rnd() - .5) * .55, .3 + rnd() * .8, (rnd() - .5) * .45); l.rotation.set(rnd(), rnd(), rnd()); }
  for (let i = 0; i < 4; i++) box(B, .03, 1.0, .03, M.stem, (rnd() - .5) * .4, .5, (rnd() - .5) * .3);
  for (let i = 0; i < 22; i++) { const a = rnd() * 6.28, y = .35 + rnd() * .75; const r = box(B, .05, .06, .05, rnd() < .3 ? M.berryD : M.berry, Math.cos(a) * (.24 + rnd() * .08), y, Math.sin(a) * (.2 + rnd() * .06) + .05); r.userData = { k: rnd(), b }; berries.push(r); } bushes.push(B); }
// scarecrow
const scare = grp(scene, 2.0, 0, -1.5); box(scare, .06, 1.7, .06, M.post, 0, .85, 0); box(scare, 1.0, .06, .06, M.post, 0, 1.3, 0); box(scare, .42, .5, .22, M.plaid, 0, 1.2, 0); for (const s of [-1, 1]) { box(scare, .4, .14, .16, M.plaid, s * .38, 1.3, 0); box(scare, .1, .1, .06, M.straw, s * .6, 1.3, 0); }
const sHead = box(scare, .26, .28, .24, M.sack, 0, 1.6, 0); sHead.material = [M.sack, M.sack, M.sack, M.sack, M.sack, M.sack]; box(scare, .44, .03, .4, M.straw, 0, 1.75, 0); box(scare, .24, .14, .22, M.straw, 0, 1.83, 0);
// bells line
const bellG = grp(scene, -.45, 0, -.38); for (const x of [-1.2, 1.2]) box(bellG, .05, 1.0, .05, M.post, x, .5, 0); box(bellG, 2.4, .01, .01, M.string, 0, .95, 0);
const bells = []; for (let i = 0; i < 7; i++) { const p = grp(bellG, -.9 + i * .3, .95, 0); box(p, .008, .12, .008, M.string, 0, -.06, 0); cyl(p, .02, .04, .05, 6, M.bell, 0, -.14, 0); bells.push(p); }
// market camera
const camP = grp(scene, 2.5, 0, -.3); box(camP, .07, 2.0, .07, M.post, 0, 1.0, 0); const camH = grp(camP, -.05, 2.0, 0); box(camH, .22, .12, .12, M.cam, -.06, 0, 0); cyl(camH, .04, .04, .06, 8, M.camD, -.2, 0, 0).rotation.z = Math.PI / 2; const led = box(camH, .025, .025, .025, M.led, .0, .07, .05); box(camH, .3, .02, .16, M.cam, -.05, .08, 0);
// deckchair, garden table
const dchair = grp(scene, 1.0, 0, .9); dchair.rotation.y = Math.PI; for (const [x, z] of [[-.22, -.2], [.22, -.2], [-.22, .2], [.22, .2]]) box(dchair, .04, .44, .04, M.metal, x, .22, z);
box(dchair, .5, .04, .46, M.chair, 0, .44, 0); const fab = box(dchair, .5, .6, .04, M.chair, 0, .76, -.24); fab.rotation.x = -.15;
const table = grp(scene, 2.0, 0, 1.6); cyl(table, .45, .45, .04, 14, M.white, 0, .7, 0); for (let i = 0; i < 4; i++) { const l = box(table, .04, .7, .04, M.white, Math.cos(i * 1.57 + .78) * .3, .35, Math.sin(i * 1.57 + .78) * .3); }
const can = grp(scene, -.9, 0, .2); cyl(can, .1, .12, .25, 10, lam({ color: 0x3aa85a }), 0, .13, 0); const sp = box(can, .03, .03, .3, lam({ color: 0x3aa85a }), 0, .2, .18); sp.rotation.x = -.8;
// safe box for the spare tin
const safe = grp(scene, 1.25, .72, 1.25); box(safe, .26, .14, .2, M.box, -.12, .07, 0); const safeLid = grp(safe, -.12, .14, -.1); box(safeLid, .27, .03, .21, M.box, 0, .015, .1); const lock = grp(safe, -.12, .08, .105); box(lock, .06, .06, .02, M.lock, 0, 0, 0); tor(lock, .022, .006, M.lock, 0, .04, 0);
function tor(p, r, t, m, x, y, z) { const o = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 10, Math.PI), m); o.position.set(x, y, z); p.add(o); return o; }
// people
const dz = person({ shirt: 0xe8dcb8, pants: 0x5a5a4a, hair: 0xd0d0d0, skin: 0xe8a888, cap: 0xf0e8d0, wide: 1.12, sleeveShort: true }); scene.add(dz.g); dz.g.rotation.order = 'YXZ';
const dStache = grp(dz.head, 0, .118, .158); box(dStache, .2, .04, .02, lam({ color: 0xe0e0e0 }), 0, 0, 0); box(dStache, .05, .06, .02, lam({ color: 0xe0e0e0 }), -.1, -.02, 0); box(dStache, .05, .06, .02, lam({ color: 0xe0e0e0 }), .1, -.02, 0);
const dGl = grp(dz.head, 0, .2, .158); for (const s of [-1, 1]) { box(dGl, .1, .015, .01, M.camD, s * .07, .03, 0); box(dGl, .1, .015, .01, M.camD, s * .07, -.03, 0); }
const dBulge = box(dz.head, .1, .04, .02, lam({ color: 0xe8a888 }), 0, .15, .155);
const young = person({ shirt: 0x8ab8e8, pants: 0x3a3a5a, hair: 0x1a1008, skin: 0xe8a888, sleeveShort: true }); scene.add(young.g); const yStache = grp(young.head, 0, .118, .158); box(yStache, .2, .04, .02, lam({ color: 0x1a1008 }), 0, 0, 0);
const wn = person({ shirt: 0x2a6ad8, pants: 0x2a2f3a, hair: 0x3a2414, skin: 0xf0c0a0, cap: 0xd81a3a }); scene.add(wn.g);
const rake = grp(scene); box(rake, .03, 1.4, .03, M.post, 0, 0, 0); box(rake, .4, .04, .05, M.metal, 0, .7, 0); for (let i = 0; i < 7; i++) box(rake, .015, .1, .015, M.metal, -.18 + i * .06, .76, 0);
const basket = grp(scene); cyl(basket, .16, .12, .14, 8, M.basket, 0, .07, 0); for (let i = 0; i < 18; i++) box(basket, .045, .05, .045, M.berry, (rnd() - .5) * .22, .15 + rnd() * .05, (rnd() - .5) * .22); tor(basket, .15, .01, M.basket, 0, .14, 0).rotation.y = 0;
// tins
function mkTin() { const tin = grp(scene); cyl(tin, .06, .06, .026, 18, M.tin, 0, .013, 0); const lidG = grp(tin, 0, .026, -.06); cyl(lidG, .062, .062, .012, 18, M.tin, 0, .006, .06);
  const lf = new THREE.Mesh(new THREE.CircleGeometry(.062, 18), M.lid); lf.rotation.x = -Math.PI / 2; lf.position.set(0, .0125, .06); lidG.add(lf); cyl(tin, .055, .055, .003, 18, M.tinIn, 0, .024, 0);
  const ps = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = i ? .033 : 0; const p = box(tin, .03, .008, .018, M.pouch, Math.cos(a) * r, .026, Math.sin(a) * r); p.rotation.y = a; ps.push(p); } tin.lidG = lidG; tin.ps = ps; return tin; }
const tin = mkTin(), tin2 = mkTin(); const pouch = box(scene, .03, .008, .018, M.pouch);
// starlings
const birds = []; for (let i = 0; i < 34; i++) { const b = grp(scene); box(b, .07, .06, .14, i % 4 ? M.bird : M.birdS, 0, 0, 0); box(b, .05, .05, .05, M.bird, 0, .03, .08); box(b, .015, .015, .04, M.beak, 0, .03, .12); box(b, .05, .015, .06, M.bird, 0, -.005, -.09);
  const wl = grp(b, -.035, .02, 0), wr = grp(b, .035, .02, 0); box(wl, .14, .01, .08, M.birdS, -.07, 0, 0); box(wr, .14, .01, .08, M.birdS, .07, 0, 0); b.wl = wl; b.wr = wr; b.scale.setScalar(1.5); b.userData = { a: rnd() * 6.28, r: rnd(), y: rnd(), s: .7 + rnd() * .6, o: rnd() }; birds.push(b); }
function flap(b, t, sp = 1) { const f = Math.sin(t * 30 * sp + b.userData.o * 9) * .9; b.wl.rotation.z = f; b.wr.rotation.z = -f; }
function perch(b, t) { b.wl.rotation.z = .1; b.wr.rotation.z = -.1; }
const glow = sparkleSet(16, 0xff4aa8), spk = sparkleSet(14, 0xffd400), smell = sparkleSet(12, 0xff6ab0);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial'; o.castShadow = lit; o.receiveShadow = lit; } }); g0.castShadow = false;
// ---- helpers
function stand(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function walk(P, t, sp = 1, amp = .45) { const s = Math.sin(t * 7 * sp); P.hipL.rotation.x = s * amp; P.hipR.rotation.x = -s * amp; P.kneeL.rotation.x = Math.max(0, -s) * amp * 1.2; P.kneeR.rotation.x = Math.max(0, s) * amp * 1.2; P.shL.rotation.x = -s * amp * .8; P.shR.rotation.x = s * amp * .8; P.g.position.y = Math.abs(Math.cos(t * 7 * sp)) * .025; }
function lounge(P) { resetPose(P); P.g.rotation.set(0, Math.PI, 0); P.g.position.set(1.0, -.4, .92); sit(P); P.shL.rotation.x = P.shR.rotation.x = -.4; P.elL.rotation.x = P.elR.rotation.x = -.6; P.shL.rotation.z = .3; P.shR.rotation.z = -.3; }
function holdTin(P, side, o, rx = 1.2) { const hp = handPos(P, side); o.position.set(hp.x, hp.y + .03, hp.z); o.rotation.set(rx, 0, 0); return hp; }

function renderAt(t) {
  seed = 3;
  $('c').style.filter = 'none'; scene.fog.color.set(0xbfe0ff); hemi.intensity = .85; sun.intensity = 1.7; heroL.intensity = 0;
  [dz, young, wn].forEach(P => { P.g.visible = false; P.head.rotation.set(0, 0, 0); P.setFace('n'); }); dBulge.visible = false;
  tin.visible = tin2.visible = false; tin.scale.setScalar(1); tin2.scale.setScalar(1); tin.lidG.rotation.x = tin2.lidG.rotation.x = 0; tin.ps[0].visible = true; pouch.visible = false; rake.visible = false; basket.visible = false;
  birds.forEach(b => b.visible = false); [glow, spk, smell].forEach(a => a.forEach(p => p.visible = false)); safeLid.rotation.x = 0; lock.visible = false; safe.visible = false;
  const empty = (p) => berries.forEach(r => r.visible = r.userData.k > p); empty(-1);
  bells.forEach((b, i) => b.rotation.z = Math.sin(t * 2 + i) * .05); led.visible = Math.sin(t * 6) > 0; scare.rotation.y = 0;
  let shake = 0;

  if (t < 3.3) { // the treasure: grandpa guards his raspberries
    dz.g.visible = true; stand(dz, .15, -.25, 0); dz.setFace('happy'); dz.shR.rotation.x = -.5; dz.shR.rotation.z = .25; rake.visible = true; const hp = handPos(dz, 'R'); rake.position.set(hp.x + .02, hp.y + .05, hp.z); rake.rotation.set(0, 0, -.1);
    dz.shL.rotation.x = -.2; dz.head.rotation.y = Math.sin(t * 1.3) * .25;
    const k = eio(rg(t, 0, 3.3)); setCam([lerp(-2.2, -.6, k), lerp(3.4, 1.6, k), lerp(4.5, 2.4, k)], [lerp(0, .1, k), lerp(.5, .9, k), lerp(-1.5, -.6, k)], 50);
  } else if (t < 4.4) { // scarecrow
    scare.rotation.y = Math.sin(t * 2) * .1; const k = rg(t, 3.3, 4.4); setCam([2.0 + lerp(.5, .35, k), lerp(1.55, 1.6, k), -1.5 + lerp(1.3, 1.1, k)], [2.0, 1.45, -1.5], 50);
  } else if (t < 5.4) { // bells
    bells.forEach((b, i) => b.rotation.z = Math.sin(t * 14 + i * .8) * .45); const k = rg(t, 4.4, 5.4); setCam([lerp(-.9, -.6, k), 1.05, .55], [-.5, .85, -.38], 50);
  } else if (t < 7.1) { // market camera with the red LED
    const k = rg(t, 5.4, 7.1); camH.rotation.y = Math.sin(t * 1.5) * .5; led.visible = Math.sin(t * 9) > 0; setCam([2.5 + lerp(-1.15, -1.0, k), lerp(1.75, 1.8, k), -.3 + lerp(1.35, 1.2, k)], [2.42, 1.9, -.3], 46);
  } else if (t < 10.7) { // the starlings arrive: everything gone in one morning
    const p = rg(t, 8.3, 10.4); empty(p); hemi.intensity = lerp(.85, .55, smooth(7.1, 8.3, t)); sun.intensity = lerp(1.7, 1.0, smooth(7.1, 8.3, t)); scene.fog.color.set(0xa8c0d8);
    birds.forEach((b, i) => { const u = b.userData; b.visible = true; const arr = smooth(7.3 + u.o * .6, 8.5 + u.o * .6, t); const a = u.a + t * u.s * 1.8; const tgt = bushes[i % 4].position;
      b.position.set(lerp(-3 + u.r * 6, tgt.x + Math.cos(a) * .35, arr), lerp(3.5 + u.y, .55 + u.y * .55 + Math.sin(t * 6 + u.o * 9) * .05, arr), lerp(-3, tgt.z + Math.sin(a) * .3, arr)); b.rotation.y = -a; b.rotation.x = Math.sin(t * 9 + i) * .3; flap(b, t); });
    shake = t > 8.3 && t < 10.4 ? .006 : 0;
    dchair.visible = false; const k = rg(t, 7.1, 10.7); setCam([lerp(-.4, .1, k), lerp(1.7, 1.35, k), lerp(1.9, 1.3, k)], [0, .75, -1.0], 54);
  } else if (t < 15.4) { // grandpa in the deckchair staring at the empty bush
    empty(2); dz.g.visible = true; lounge(dz); dz.setFace(t < 13.4 ? 'tired' : 'meh'); dz.head.rotation.x = .2; hemi.intensity = .7;
    const b = birds[0]; b.visible = true; b.position.set(2.0, 1.92, -1.5); b.rotation.set(0, -.6, 0); perch(b); const b2 = birds[1]; b2.visible = true; b2.position.set(2.0 - .5, 1.38, -1.48); b2.rotation.set(0, .4 + Math.sin(t * 3) * .3, 0); perch(b2);
    if (t < 13.0) { const k = rg(t, 10.7, 13.0); setCam([lerp(1.45, 1.35, k), lerp(1.2, 1.18, k), lerp(-.75, -.6, k)], [1.0, 1.0, .9], 50); }
    else { const k = rg(t, 13.0, 15.4); setCam([lerp(2.7, 2.55, k), lerp(1.65, 1.6, k), lerp(1.7, 1.55, k)], [-.4, .7, -1.0], 48); }
  } else if (t < 17.8) { // grandson arrives with Poucher Sweet Raspberry
    empty(2); dz.g.visible = true; lounge(dz); dz.setFace('meh'); dz.head.rotation.y = -.6; wn.g.visible = true; const k = rg(t, 15.4, 17.4); stand(wn, lerp(3.2, 1.75, eo(k)), 1.05, -Math.PI / 2 - .2); if (k < 1) walk(wn, t, 1, .4);
    wn.setFace('happy'); wn.shR.rotation.x = -1.3; wn.elR.rotation.x = -.4; tin.visible = true; const hp = holdTin(wn, 'R', tin, 1.0); tin.scale.setScalar(1.6); tin.rotation.y = t * 1.5;
    heroL.intensity = 2.4; heroL.position.set(hp.x, hp.y + .25, hp.z + .4); sparkle(glow, t, hp.x, hp.y + .05, hp.z, .3);
    const c = eio(rg(t, 15.4, 17.8)); setCam([lerp(-.7, -.5, c), lerp(1.5, 1.45, c), lerp(2.9, 2.7, c)], [lerp(2.2, 1.5, c), 1.0, .95], 48);
  } else if (t < 20.45) { // pouch under the lip
    empty(2); dz.g.visible = true; lounge(dz); const s = smooth(18.2, 19.6, t); dz.shR.rotation.x = lerp(-.4, -1.7, s); dz.elR.rotation.x = lerp(-.6, -1.6, s); dz.shR.rotation.z = lerp(-.3, .4, s);
    tin.visible = true; dz.g.updateMatrixWorld(true); const hl = handPos(dz, 'L'); tin.position.set(hl.x, hl.y + .04, hl.z); tin.rotation.set(-.5, 0, 0); tin.lidG.rotation.x = -1.9; tin.ps[0].visible = false; tin.scale.setScalar(1.2);
    pouch.visible = t < 19.7; const hr = handPos(dz, 'R'); pouch.position.set(hr.x, hr.y + .04, hr.z); pouch.scale.setScalar(1.4); pouch.rotation.set(0, t * 2, .4);
    dBulge.visible = t > 19.7; dz.setFace(t > 19.9 ? 'happy' : 'n'); heroL.intensity = 1.4; heroL.position.set(.2, 1.3, .2);
    const k = rg(t, 17.8, 20.45); setCam([lerp(1.6, 1.5, k), lerp(1.3, 1.28, k), lerp(-.95, -.8, k)], [1.0, 1.02, .9], 48);
  } else if (t < 24.5) { // hero tin on the garden table: 200 mg, 0 nicotine, 0 tobacco
    empty(2); tin.visible = true; tin.position.set(2.0, .72, 1.6); tin.lidG.rotation.x = -1.9 * eo(rg(t, 20.5, 20.9));
    pouch.visible = true; const r = eo(rg(t, 20.7, 21.4)); tin.ps[0].visible = false; pouch.position.set(2.0, .745 + r * .13, 1.6); pouch.rotation.set(Math.sin(t * 1.3) * .4, t * 1.2, Math.cos(t) * .3); pouch.scale.setScalar(1 + r * .6);
    heroL.intensity = 2.4; heroL.position.set(2.0, 1.05, 1.95); sparkle(glow, t, 2.0, .82, 1.6, .25);
    const k = rg(t, 20.45, 24.5); const a = lerp(-.3, .9, eio(k)); setCam([2.0 + Math.sin(a) * .5, lerp(1.02, 1.06, k), 1.6 + Math.cos(a) * .5], [2.0, .84, 1.6], 46);
  } else if (t < 26.3) { // grandpa tastes it... and laughs
    empty(2); dz.g.visible = true; lounge(dz); dBulge.visible = true; dz.setFace(t < 25.4 ? 'n' : 'happy'); dz.head.rotation.x = .1 + (t > 26.0 ? Math.sin(t * 20) * .05 : 0);
    sparkle(smell, t * .6, 1.0, 1.2, .55, .3); const k = rg(t, 24.5, 26.3); setCam([lerp(1.32, 1.26, k), lerp(1.36, 1.34, k), lerp(-.4, -.25, k)], [1.0, 1.15, .9], 44);
  } else if (t < 29.4) { // flashback: the allotment in 1986
    $('c').style.filter = 'sepia(.85) contrast(1.1) brightness(.95)';
    young.g.visible = true; stand(young, .1, -.3, .25); young.setFace('happy'); young.shR.rotation.x = -.5; basket.visible = true; const hp = handPos(young, 'R'); basket.position.set(hp.x, hp.y - .16, hp.z + .05);
    young.shL.rotation.x = -2.6; young.shL.rotation.z = .3;
    dchair.visible = false; const k = eio(rg(t, 26.3, 29.4)); setCam([lerp(1.3, 1.0, k), lerp(1.4, 1.45, k), lerp(2.9, 2.6, k)], [0, 1.05, -.6], 48);
  } else if (t < 32.6) { // now he guards the tin and threatens the starlings with a rake
    empty(2); dz.g.visible = true; stand(dz, .6, .2, -.5); dBulge.visible = true; dz.setFace('angry'); const sh = Math.sin(t * 12);
    dz.shR.rotation.x = -2.7 + sh * .2; dz.elR.rotation.x = -.2; rake.visible = true; const hp = handPos(dz, 'R'); rake.position.set(hp.x, hp.y + .55, hp.z); rake.rotation.set(sh * .15, 0, .25);
    dz.shL.rotation.x = -1.2; dz.elL.rotation.x = -.6; tin.visible = true; holdTin(dz, 'L', tin, .3); tin.scale.setScalar(1.3); heroL.intensity = 1.2; const hl = handPos(dz, 'L'); heroL.position.set(hl.x, hl.y + .2, hl.z + .3);
    birds.forEach((b, i) => { if (i > 8) return; b.visible = true; const u = b.userData; const fl = smooth(30.9 + u.o * .4, 31.6 + u.o * .4, t); b.position.set(-2.6 + i * .6, .88 + fl * (1.8 + u.y), -2.8 - fl * 1.5); b.rotation.set(fl * -.4, Math.PI + (i % 2 ? .3 : -.3), 0); if (fl > 0) flap(b, t); else perch(b); });
    shake = .004; const k = rg(t, 29.4, 32.6); setCam([lerp(2.0, 1.8, k), lerp(1.55, 1.6, k), lerp(3.6, 3.4, k)], [.3, 1.4, -.8], 52);
  } else if (t < 35.2) { // two tins = 10% off
    empty(2); tin.visible = tin2.visible = true; const a = eo(rg(t, 32.7, 33.2)), b = eo(rg(t, 33.4, 33.9));
    tin.position.set(lerp(1.55, 1.87, a), .72, 1.6); tin.rotation.y = (1 - a) * 4; tin2.position.set(lerp(2.45, 2.13, b), .72, 1.6); tin2.rotation.y = -(1 - b) * 4;
    heroL.intensity = 2.4; heroL.position.set(2.0, 1.05, 2.0); sparkle(glow, t, 2.0, .78, 1.6, .35); if (t > 34.2) { sparkle(spk, t * 1.4, 2.0, .84, 1.6, .45); spk.forEach(p => p.visible = Math.sin(t * 30 + p.userData.a * 7) > 0); }
    const k = rg(t, 32.6, 35.2); setCam([2.0, lerp(1.2, 1.14, k), lerp(2.6, 2.45, k)], [2.0, .78, 1.6], 42);
  } else { // one for grandpa, one locked away from the starlings + CTA backdrop
    empty(2); dz.g.visible = true; stand(dz, 2.0, .98, 0); dBulge.visible = true; dz.setFace(t < 37.2 ? 'happy' : 'happy'); safe.visible = true;
    tin.visible = true; tin.position.set(1.83, .72, 1.65); const s = smooth(36.4, 37.1, t); const lc = smooth(37.2, 37.6, t);
    tin2.visible = true; tin2.position.set(lerp(2.13, 1.99, s), .72 + Math.sin(s * Math.PI) * .12 + (s >= 1 ? .03 : 0), 1.6); tin2.position.x += .0; tin2.visible = !(s >= 1 && lc > .5);
    safe.position.set(2.12, .72, 1.6); safeLid.rotation.x = s < 1 ? -1.6 : -1.6 * (1 - lc); lock.visible = lc >= 1;
    dz.shR.rotation.x = -1.1 * (1 - lc) - .3; dz.elR.rotation.x = -.6; dz.head.rotation.x = .3;
    const b = birds[2]; b.visible = true; b.position.set(2.55, .76, 1.5); b.rotation.set(0, -1.6, 0); perch(b);
    heroL.intensity = 1.4; heroL.position.set(2.0, 1.1, 2.1); sparkle(glow, t, 1.95, .8, 1.62, .35);
    const k = rg(t, 35.2, 41); setCam([lerp(2.35, 2.25, k), lerp(1.6, 1.55, k), lerp(3.9, 3.6, k)], [2.0, 1.15, 1.3], 48);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('skarb', .3, 3.3); P('o1', 3.4, 7.1); P('o2', 4.45, 7.1); P('o3', 5.45, 7.1); P('lip', 7.3, 10.7); P('str', 13.2, 15.4); P('mg', 20.6, 24.5); P('nik', 22.3, 24.5); P('tyt', 23.45, 24.5);
  P('r86', 26.4, 29.4); P('str2', 30.9, 32.6); P('kup2', 33.0, 38.0); P('zap', 36.3, 38.0);
  const cta = rg(t, 38.0, 38.4); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(38.1); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 38.6 ? 1 : 0)));
  const c3 = pop(38.4); show('kupcta', c3, 0, (.85 + .15 * c3) * (1 + .04 * Math.sin(t * 7 + 1) * (t > 38.9 ? 1 : 0)));
  show('warn', pop(38.6) * .95, 0, 1);
  captions(t);
}
