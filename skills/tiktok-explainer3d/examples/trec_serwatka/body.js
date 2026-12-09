// ===== TREC GOOD PROTEIN explainer (smooth 3D): białko = resztka po serze? =====
seed = 91;
const S = studio(0x140e08, 0x20180f, 2.4); S.floor.scale.setScalar(4); scene.fog.color.set(0x140e08);
const warmL = new THREE.PointLight(0xffc070, 0, 6, 1.5); scene.add(warmL);
const coolL = new THREE.PointLight(0x9ad8ff, 0, 6, 1.5); scene.add(coolL);
const T = {};
T.bag = imgTex('prodraw'); T.bag.repeat.set(.82, .862); T.bag.offset.set(.10, .063);
T.cheese = tex(256, 256, (g) => { g.fillStyle = '#f4c838'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 18; i++) { const x = rnd() * 256, y = rnd() * 256, r = 6 + rnd() * 16; g.fillStyle = '#d8a420'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#c89418'; g.beginPath(); g.arc(x + 2, y + 2, r * .7, 0, 7); g.fill(); } }, true);
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 104px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-5%', 128, 134); });
T.lcd = tex(256, 96, (g) => { g.fillStyle = '#1a2a1a'; g.fillRect(0, 0, 256, 96); }); const lcdCv = T.lcd.image;
function drawLcd(n) { const g = lcdCv.getContext('2d'); g.fillStyle = '#9ad87a'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#10200c'; g.font = 'bold 66px monospace'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(String(n), 200, 50); g.font = 'bold 36px monospace'; g.fillText('g', 240, 58); T.lcd.needsUpdate = true; }
const M = {
  milk: new THREE.MeshPhysicalMaterial({ color: 0xfbfaf4, roughness: .3, transparent: true, opacity: .92 }), whey: new THREE.MeshPhysicalMaterial({ color: 0xe8e0a0, roughness: .15, transparent: true, opacity: .7 }),
  water: new THREE.MeshPhysicalMaterial({ color: 0x5ab4ff, roughness: .05, transparent: true, opacity: .55 }), shake: new THREE.MeshPhysicalMaterial({ color: 0xd8b48a, roughness: .35, transparent: true, opacity: .95 }),
  curd: std({ color: 0xfffbea, roughness: .85 }), glass: glassM({ color: 0xe8f4ff, opacity: .2 }), cheese: std({ map: T.cheese, roughness: .6 }), rind: std({ color: 0xe8b020, roughness: .5 }),
  powder: std({ color: 0xe8d2a8, roughness: .95 }), scoop: std({ color: 0xf8f8f8, roughness: .3 }), lid: std({ color: 0x1a1a1e, roughness: .4 }), wood: std({ color: 0x7a4a24, roughness: .7 }),
  bag: std({ map: T.bag, roughness: .5 }), bagS: std({ color: 0xc8a272, roughness: .45, metalness: .15 }), bagK: std({ color: 0xb08a5a, roughness: .5 }),
  nut: std({ color: 0x9a5a24, roughness: .45 }), nutC: std({ color: 0xc8925a, roughness: .7 }), gold: std({ color: 0xffc040, roughness: .25, metalness: .6, emissive: 0x6a3a00, emissiveIntensity: .3 }),
  banana: std({ color: 0xfff0b0, roughness: .6 }), bananaS: std({ color: 0xf4d030, roughness: .5 }), oat: std({ color: 0xe8d4a8, roughness: .9 }), bowl: std({ color: 0xf4f0ea, roughness: .25 }), bowlB: std({ color: 0x2a6a8a, roughness: .3 }),
  steel: std({ color: 0xd8dce4, roughness: .2, metalness: .9 }), black: std({ color: 0x161618, roughness: .4 }), lcd: basicM({ map: T.lcd }), coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }),
  carton: std({ color: 0xf4f8ff, roughness: .5 }), cartonB: std({ color: 0x3a7ad8, roughness: .5 }),
};
function pouch(parent) { const b = grp(parent); mesh(b, new RoundedBoxGeometry(.62, .66, .15, 6, .045), [M.bagK, M.bagK, M.bagS, M.bagS, M.bag, M.bagS], 0, .33, 0); rbox(b, .62, .05, .06, .02, M.bagS, 0, .66, 0); return b; }
function nut(parent, s = 1) { const n = grp(parent); sph(n, .05 * s, M.nut, 0, 0, 0, 20).scale.set(1, .9, 1); const c = sph(n, .046 * s, M.nutC, 0, -.018 * s, 0, 18); c.scale.set(1, .5, 1); const tip = cap(n, .008 * s, .02 * s, M.nut, 0, .05 * s, 0); return n; }
// ---- x=0 INTRO: cheese wheel with a cut wedge + bag
const IN = grp(scene, 0, 0, 0);
const wheel = mesh(IN, new THREE.CylinderGeometry(.42, .42, .26, 64, 1, false, .5, Math.PI * 2 - .9), [M.rind, M.cheese, M.cheese], -.05, .13, 0);
for (const s of [0, 1]) { const f = mesh(IN, new THREE.PlaneGeometry(.42, .26), M.cheese); const a = s ? .5 : .5 + Math.PI * 2 - .9; f.position.set(-.05 + Math.sin(a) * .21, .13, Math.cos(a) * .21); f.rotation.y = a + (s ? -Math.PI / 2 : Math.PI / 2); f.material = M.cheese; }
const wedge = mesh(IN, new THREE.CylinderGeometry(.42, .42, .26, 16, 1, false, 0, .8), [M.rind, M.cheese, M.cheese], .25, .13, .35); wedge.rotation.y = -.3;
const qm = grp(IN, .1, .9, 0);
// ---- x=10 CURDLE: glass pot of milk -> curds to mold (left), whey to jug (right)
const CU = grp(scene, 10, 0, 0); lathe(CU, [[0, 0], [.32, 0], [.34, .02], [.36, .5], [.33, .5], [.31, .03], [0, .03]], M.glass, 0, 0, 0).castShadow = false;
const potLiq = cyl(CU, .32, .31, .44, M.milk, 0, .25, 0, 48); potLiq.castShadow = false;
const curds = []; for (let i = 0; i < 34; i++) { const g = new THREE.IcosahedronGeometry(.035 + rnd() * .03, 1); const c = mesh(CU, g, M.curd); c.userData = { x: (rnd() - .5) * .45, y: .12 + rnd() * .3, z: (rnd() - .5) * .45, s: rnd(), mx: (rnd() - .5) * .22, my: rnd() * .12, mz: (rnd() - .5) * .22 }; curds.push(c); }
const mold = grp(CU, -.72, 0, .1); lathe(mold, [[0, 0], [.22, 0], [.23, .3], [.21, .3], [.2, .02], [0, .02]], std({ color: 0x3a8ad8, roughness: .4, transparent: true, opacity: .55 }), 0, 0, 0);
const cheeseB = cyl(mold, .19, .19, .24, M.cheese, 0, .14, 0, 40);
const jug = grp(CU, .72, 0, .1); lathe(jug, [[0, 0], [.17, 0], [.19, .45], [.21, .5], [.18, .5], [.165, .03], [0, .03]], M.glass, 0, 0, 0).castShadow = false; const jugLiq = cyl(jug, .16, .17, 1, M.whey, 0, .03, 0, 40); jugLiq.castShadow = false;
const stream = cyl(CU, .025, .025, 1, M.whey, 0, 0, 0, 12); stream.castShadow = false;
// ---- x=20 DRY: whey glass -> powder in bowl
const DR = grp(scene, 20, 0, 0); lathe(DR, [[0, 0], [.18, 0], [.2, .5], [.18, .5], [.165, .03], [0, .03]], M.glass, -.4, 0, 0).castShadow = false; const dLiq = cyl(DR, .16, .17, 1, M.whey, -.4, .03, 0, 40); dLiq.castShadow = false;
lathe(DR, [[0, 0], [.18, 0], [.3, .16], [.28, .17], [.16, .02], [0, .02]], M.bowl, .42, 0, 0); const heap = mesh(DR, new THREE.SphereGeometry(.25, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.powder, .42, .08, 0);
const vap = partSet(40, new THREE.SphereGeometry(.012, 8, 6), basicM({ color: 0xfff4d0, transparent: true, opacity: .6 }));
const arrow = grp(DR, 0, .35, 0); cyl(arrow, .02, .02, .3, M.gold, -.04, 0, 0).rotation.z = Math.PI / 2; const ah = cyl(arrow, 0, .05, .1, M.gold, .15, 0, 0); ah.rotation.z = -Math.PI / 2;
// ---- x=30 BAG hero (+ scale at x=80)
const BG = grp(scene, 30, 0, 0); const bag = pouch(BG);
const nuts = []; for (let i = 0; i < 16; i++) { const n = nut(scene, 1.3); n.userData = { o: i / 16, x: (rnd() - .5) * .9, z: (rnd() - .5) * .5, s: rnd() }; n.visible = false; nuts.push(n); }
const motes = partSet(40, new THREE.SphereGeometry(.007, 8, 6), basicM({ color: 0xffd080 }));
// ---- x=40 HAZELNUT pile
const HZ = grp(scene, 40, 0, 0); for (let i = 0; i < 26; i++) { const n = nut(HZ, 1.4); const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .35; n.position.set(Math.cos(a) * r, .06 + (1 - r / .35) * .12 + rnd() * .03, Math.sin(a) * r); n.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); }
// ---- x=50 SHAKER
const SH = grp(scene, 50, 0, 0); const shk = grp(SH, 0, 0, 0); lathe(shk, [[0, 0], [.2, 0], [.22, .02], [.24, .7], [0, .7]], M.glass).castShadow = false;
const shLiq = cyl(shk, .205, .225, 1, M.milk, 0, .02, 0, 48); shLiq.castShadow = false; const shPow = mesh(shk, new THREE.SphereGeometry(.15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.powder, 0, .02, 0);
const shLid = grp(SH, 0, 0, 0); cyl(shLid, .25, .25, .12, M.lid, 0, 0, 0, 48); cyl(shLid, .06, .06, .06, M.lid, .1, .09, 0, 24);
const scoop = grp(SH, 0, 0, 0); lathe(scoop, [[0, 0], [.09, 0], [.11, .02], [.115, .1], [.105, .1], [.1, .03], [.08, .01], [0, .01]], M.scoop); rbox(scoop, .03, .015, .22, .007, M.scoop, 0, .09, -.2).rotation.x = -.3;
const scHeap = mesh(scoop, new THREE.SphereGeometry(.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.powder, 0, .09, 0); scHeap.scale.y = .6;
const carton = grp(SH, 0, 0, 0); rbox(carton, .2, .36, .2, .015, M.carton, 0, .18, 0); rbox(carton, .202, .1, .202, .01, M.cartonB, 0, .12, 0); const roof = box(carton, .2, .08, .14, M.carton, 0, .4, 0); roof.rotation.x = 0; cyl(carton, .025, .025, .03, M.cartonB, 0, .45, .05, 16);
const pourS = cyl(scene, .018, .018, 1, M.milk, 0, 0, 0, 12); pourS.castShadow = false;
const dust = partSet(40, new THREE.SphereGeometry(.009, 8, 6), M.powder);
// ---- x=60 BLENDER
const BL = grp(scene, 60, 0, 0); rbox(BL, .44, .3, .4, .05, M.black, 0, .15, 0); const jar = grp(BL, 0, .3, 0); lathe(jar, [[0, 0], [.15, 0], [.22, .62], [.2, .62], [.135, .02], [0, .02]], M.glass).castShadow = false;
const blLiq = lathe(jar, [[0, 0], [.14, 0], [.195, .45], [0, .45]], new THREE.MeshPhysicalMaterial({ color: 0xe8c89a, roughness: .35, transparent: true, opacity: .5, depthWrite: false })); blLiq.castShadow = false; cyl(jar, .23, .23, .05, M.black, 0, .64, 0, 40);
const slices = []; for (let i = 0; i < 10; i++) { const s = grp(scene); cyl(s, .045, .045, .018, M.banana, 0, 0, 0, 24); tor(s, .045, .005, M.bananaS, 0, 0, 0).rotation.x = Math.PI / 2; s.userData = { o: i / 10, a: rnd() * 6.28, r: .05 + rnd() * .1, y: rnd() }; slices.push(s); }
const banana = grp(BL, .3, 0, .38); const bcurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-.18, .1, 0), new THREE.Vector3(0, .05, 0), new THREE.Vector3(.18, .1, 0)]); mesh(banana, new THREE.TubeGeometry(bcurve, 20, .045, 16), M.bananaS);
// ---- x=70 OATMEAL
const OA = grp(scene, 70, 0, 0); lathe(OA, [[0, 0], [.16, 0], [.3, .17], [.29, .18], [.15, .02], [0, .02]], M.bowlB); const porr = cyl(OA, .27, .2, .1, M.oat, 0, .1, 0, 40);
for (let i = 0; i < 60; i++) { const o = sph(OA, .022, M.oat, 0, 0, 0, 10); const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .25; o.position.set(Math.cos(a) * r, .155, Math.sin(a) * r); o.scale.set(1, .35, .7); o.rotation.y = rnd() * 6; }
for (let i = 0; i < 7; i++) { const n = nut(OA, .8); const a = i / 7 * 6.28; n.position.set(Math.cos(a) * .12, .17, Math.sin(a) * .12); }
const sprink = partSet(30, new THREE.SphereGeometry(.01, 8, 6), M.powder);
// ---- x=80 SCALE with bag (510 g)
const SC = grp(scene, 80, 0, 0); rbox(SC, .8, .08, .6, .03, M.steel, 0, .04, 0); const disp = mesh(SC, new THREE.PlaneGeometry(.3, .11), M.lcd, 0, .06, .301); const bag2 = pouch(SC); bag2.position.y = .08;
// ---- x=90 TWO bags + coin
const TW = grp(scene, 90, 0, 0); const bA = pouch(TW), bB = pouch(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
// ---- x=100 WATER vs MILK
const VS = grp(scene, 100, 0, 0); const glasses = [M.water, M.milk].map((m, j) => { const g = grp(VS, j ? .3 : -.3, 0, .15); lathe(g, [[0, 0], [.14, 0], [.16, .5], [.145, .5], [.13, .02], [0, .02]], M.glass).castShadow = false; const l = cyl(g, .13, .145, .42, m, 0, .23, 0, 40); l.castShadow = false; return g; });
const vBag = pouch(VS); vBag.position.set(0, 0, -.55); vBag.scale.setScalar(.8);
banana.visible = false;
const ALL = [IN, CU, DR, BG, HZ, SH, BL, OA, SC, TW, VS, coin];
drawLcd(0);

function renderAt(t) {
  seed = 7; const k = (a, b) => rg(t, a, b); M.milk.color.set(0xfbfaf4);
  ALL.forEach(o => o.visible = false); [nuts, slices].forEach(a => a.forEach(n => n.visible = false)); [vap, motes, dust, sprink, conf].forEach(a => a.forEach(m => m.visible = false)); stream.visible = false; pourS.visible = false;
  warmL.intensity = 0; coolL.intensity = 0; scene.background.set(0x140e08);
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });

  if (t < 5.4) { // białko = resztka po serze?
    IN.visible = true; keyAt(0); warmL.intensity = 2; warmL.position.set(.4, .8, .9); IN.rotation.y = -.5 + t * .12; wedge.position.y = .13 + (t > 4.7 ? Math.abs(Math.sin((t - 4.7) * 9)) * .05 * Math.max(0, 1 - (t - 4.7) * 2) : 0); moteFx(0, .3, 0, .7);
    const c = eio(k(0, 5.4)); setCam([lerp(.3, .05, c), lerp(1.55, 1.3, c), lerp(3.1, 2.7, c)], [0, .2, 0], 40);
  } else if (t < 10.55) { // milk curdles: curds -> mold (left), whey -> jug (right)
    CU.visible = true; keyAt(10, .2); warmL.intensity = 1.2; warmL.position.set(10, 1.0, 1.0);
    const cd = eo(k(5.6, 6.6)), go = eio(k(6.8, 8.0)), wy = eio(k(8.3, 10.0));
    M.milk.color.setRGB(lerp(.98, .91, cd), lerp(.98, .88, cd), lerp(.96, .63, cd)); potLiq.material = cd > .5 ? M.whey : M.milk;
    curds.forEach((c, i) => { const u = c.userData; c.visible = cd > 0 && go < .98; c.scale.setScalar(cd * (1 - go * .3)); const bob = Math.sin(t * 2 + i) * .01;
      const sx = u.x, sy = u.y + bob, sz = u.z; const tx = -.72 + u.mx * .8, ty = .2 + u.my, tz = .1 + u.mz * .8; const arc = Math.sin(go * Math.PI) * .55; c.position.set(lerp(sx, tx, go), lerp(sy, ty, go) + arc, lerp(sz, tz, go)); });
    cheeseB.visible = go > .9; cheeseB.scale.set(1, Math.max(.01, k(7.8, 8.3)), 1);
    const lv = .44 * (1 - wy * .85); potLiq.scale.y = lv / .44; potLiq.position.y = .03 + lv / 2;
    const jl = .02 + wy * .36; jugLiq.scale.y = jl; jugLiq.position.y = .03 + jl / 2; stream.visible = wy > 0 && wy < 1;
    if (stream.visible) { const a = new THREE.Vector3(10.3, .52, .05), b = new THREE.Vector3(10.72, .03 + jl + .04, .1); const d = b.clone().sub(a); stream.position.copy(a).add(b).multiplyScalar(.5).sub(CU.position); stream.scale.set(1, d.length(), 1); stream.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
    const px = lerp(lerp(0, -.36, eio(k(6.7, 7.4))), .36, eio(k(8.2, 8.9))); setCam([10 + px, lerp(1.6, 1.5, eio(k(5.4, 10.55))), 3.0], [10 + px, .3, 0], 40);
  } else if (t < 13.4) { // whey -> powder (koncentrat)
    DR.visible = true; keyAt(20, .2); warmL.intensity = 1.6; warmL.position.set(20, 1.0, .9); const d = eio(k(10.8, 13.0));
    const l = .42 * (1 - d * .9); dLiq.scale.y = l; dLiq.position.y = .03 + l / 2; heap.scale.set(.3 + .7 * d, (.3 + .7 * d) * .55, .3 + .7 * d);
    vap.forEach(p => { const u = p.userData; const ph = (t * .5 + u.o) % 1; p.visible = d > 0 && d < 1; p.position.set(19.6 + lerp(0, .82, ph) + Math.cos(u.a) * .05, .45 + Math.sin(ph * Math.PI) * .25 + u.y * .05, Math.sin(u.a) * .08); p.scale.setScalar(.6 + u.s); });
    arrow.position.y = .5 + Math.sin(t * 3) * .02; const c = eio(k(10.55, 13.4)); setCam([20, lerp(1.4, 1.3, c), lerp(3.1, 2.9, c)], [20, .25, 0], 40);
  } else if (t < 19.25) { // bag hero: 21 g, kreatyna, błonnik
    BG.visible = true; keyAt(30, .3); warmL.intensity = 1.8; warmL.position.set(30.4, .9, .9); BG.rotation.y = lerp(-.6, .25, eio(k(13.4, 15.0))) + Math.sin(t * .7) * .06; BG.position.y = Math.sin(t * 1.3) * .015; moteFx(30, .3, 0, .7);
    const c = eio(k(13.4, 19.25)); setCam([30 + lerp(.25, .05, c), lerp(.8, .7, c), lerp(2.3, 2.1, c)], [30, .4, 0], 40);
  } else if (t < 21.6) { // golden hazelnut
    HZ.visible = true; keyAt(40); warmL.intensity = 2.6; warmL.position.set(40.3, .9, .8); scene.background.set(0x1e1206);
    nuts.forEach((n, i) => { const u = n.userData; const ph = (t * .6 + u.o) % 1; n.visible = true; n.position.set(40 + u.x * .6, lerp(1.5, .2, ph), u.z * .6); n.rotation.set(t * 2 + i, t * 1.5, i); });
    moteFx(40, .4, 0, .6); const c = eio(k(19.25, 21.6)); const a = lerp(-.4, .3, c); setCam([40 + Math.sin(a) * 1.5, lerp(1.0, .9, c), Math.cos(a) * 1.5], [40, .3, 0], 40);
  } else if (t < 26.5) { // scoop -> shaker, milk/water, shake
    SH.visible = true; keyAt(50, .3); coolL.intensity = 1.2; coolL.position.set(49.5, 1.0, .8);
    const sc = k(21.7, 22.9); scoop.visible = t < 23.0; const tilt = eio(k(22.2, 22.7)); scoop.position.set(lerp(-.55, -.12, eio(k(21.7, 22.2))), lerp(.65, .95, eio(k(21.7, 22.2))), 0); scoop.rotation.set(0, Math.PI / 2, -tilt * 2.2); scHeap.visible = tilt < .6;
    const pw = eo(k(22.4, 22.9)); shPow.scale.set(pw, pw * .5, pw); shPow.visible = pw > 0;
    dust.forEach(p => { const u = p.userData; const ph = (t * 1.6 + u.o) % 1; p.visible = t > 22.35 && t < 22.95; p.position.set(49.95 + (u.r - .5) * .12, lerp(.9, .1, ph), (u.s - .5) * .12); });
    const fill = eio(k(23.3, 24.6)); const lv = .02 + fill * .44; shLiq.scale.y = lv; shLiq.position.y = .02 + lv / 2; shLiq.visible = fill > 0; shPow.position.y = .02 + lv * .6;
    carton.visible = t > 23.0 && t < 24.9; const ct = eio(k(23.0, 23.35)) * (1 - eio(k(24.6, 24.9))); carton.position.set(.45, .95, 0); carton.rotation.set(0, 0, ct * 1.9);
    pourS.visible = fill > 0 && fill < 1; if (pourS.visible) { const a = new THREE.Vector3(50.2, 1.05, .05), b = new THREE.Vector3(50.05, .02 + lv, 0); const d = b.clone().sub(a); pourS.position.copy(a).add(b).multiplyScalar(.5); pourS.scale.set(1, d.length(), 1); pourS.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
    const ld = eio(k(24.7, 25.0)); shLid.visible = t > 24.6; shLid.position.set(0, lerp(1.2, .76, ld), 0);
    const sk = t > 25.0 ? Math.sin((t - 25) * 26) : 0; SH.position.y = t > 25.0 ? Math.abs(sk) * .08 : 0; SH.rotation.z = sk * .12; if (t > 25.2) { shLiq.material = M.shake; shPow.visible = false; } else shLiq.material = M.milk;
    const c = eio(k(21.6, 26.5)); setCam([50 + lerp(.2, 0, c), lerp(1.4, 1.15, c), lerp(2.3, 2.2, c)], [50, lerp(.55, .45, c), 0], 40);
  } else if (t < 28.15) { // blender with banana
    BL.visible = true; keyAt(60, .4); warmL.intensity = 1.4; warmL.position.set(60.3, 1.1, .9);
    slices.forEach((s, i) => { const u = s.userData; const ph = (t * .9 + u.o) % 1; s.visible = true; const a = u.a + t * 9; const r = u.r; s.position.set(60 + Math.cos(a) * r, .38 + u.y * .38, Math.sin(a) * r); s.rotation.set(t * 4 + i, t * 3, 0); });
    jar.rotation.y = t * 2; const c = eio(k(26.5, 28.15)); setCam([60 + lerp(.4, .15, c), lerp(1.2, 1.1, c), lerp(2.2, 2.0, c)], [60, .55, 0], 40);
  } else if (t < 29.25) { // oatmeal
    OA.visible = true; keyAt(70); warmL.intensity = 1.6; warmL.position.set(70.2, .9, .7);
    sprink.forEach(p => { const u = p.userData; const ph = (t * 1.2 + u.o) % 1; p.visible = true; p.position.set(70 + (u.r - .5) * .3, lerp(.8, .16, ph), (u.s - .5) * .3); });
    const c = eio(k(28.15, 29.25)); setCam([70, lerp(1.15, 1.05, c), lerp(1.45, 1.3, c)], [70, .12, 0], 40);
  } else if (t < 31.0) { // 510 g on the scale
    SC.visible = true; keyAt(80, .3); warmL.intensity = 1.6; warmL.position.set(80.4, .9, .9); const d = eio(k(29.25, 29.6)); bag2.position.y = .08 + (1 - d) * .6;
    const n = Math.round(510 * eo(k(29.55, 30.4))); drawLcd(n); SC.rotation.y = -.25;
    const c = eio(k(29.25, 31.0)); setCam([80 + lerp(.1, 0, c), lerp(1.0, .95, c), lerp(2.4, 2.25, c)], [80, .42, 0], 40);
  } else if (t < 33.2) { // two bags = 5% taniej
    TW.visible = true; keyAt(90, .3); warmL.intensity = 1.2; warmL.position.set(90, .9, 1.2);
    [bA, bB].forEach((b, j) => { const a = eio(k(31.05 + j * .25, 31.55 + j * .25)); b.position.set((j ? .36 : -.36) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); b.rotation.y = (j ? -1 : 1) * ((1 - a) * 3 + .18); });
    coin.visible = t > 32.1; const d = k(32.15, 32.6); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 32.6) * 7)) * .05 * Math.max(0, 1 - (t - 32.6) * 1.5);
    coin.position.set(90, .95 + bounce, .3); coin.rotation.set(Math.PI / 2 - .2, 0, Math.sin(t * 2) * .12);
    conf.forEach(p => { const u = p.userData; p.visible = t > 32.5; const tt = t - 32.5; p.position.set(90 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), 1.1 + u.y * .5 + tt * .4 - tt * tt * .6, .3 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(31.0, 33.2)); setCam([90, lerp(1.2, 1.1, c), lerp(3.4, 3.2, c)], [90, .55, 0], 40);
  } else if (t < 37.0) { // water vs milk?
    VS.visible = true; keyAt(100, .3); coolL.intensity = 1.6; coolL.position.set(99.5, .9, .8); warmL.intensity = 1.4; warmL.position.set(100.5, .9, .8);
    glasses.forEach((g, j) => { const a = eo(k(33.3 + j * .4, 33.7 + j * .4)); g.scale.setScalar(.001 + a); g.position.y = Math.sin(t * 1.6 + j * 2) * .015; });
    const c = eio(k(33.2, 37.0)); setCam([100, lerp(1.15, 1.1, c), lerp(2.75, 2.6, c)], [100, .3, -.1], 40);
  } else { // CTA backdrop: bag hero
    BG.visible = true; keyAt(30, .3); warmL.intensity = 1.8; warmL.position.set(30.4, .9, .9); BG.rotation.y = (t - 37) * .35; BG.position.y = 0; moteFx(30, .3, 0, .7);
    setCam([30, .8, 2.3], [30, .4, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tq', .2, 4.7); tag('tser', 4.7, 5.4);
  tag('tsci', 5.6, 10.55); const vt = new THREE.Vector3();
  callout('cser', t > 7.6 && t < 10.55 ? rg(t, 7.6, 8.0) : 0, vt.set(9.28, .3, .1), -20, -260); callout('cwhey', t > 9.1 && t < 10.55 ? rg(t, 9.1, 9.5) : 0, vt.set(10.72, .3, .1), 20, -330);
  tag('tkon', 10.7, 13.4); tag('t21', 14.7, 19.25); tag('tkre', 17.2, 19.25); tag('tbl', 18.2, 19.25);
  tag('torz', 19.5, 21.6); tag('tshk', 21.7, 23.3); tag('tmw', 23.5, 25.0); tag('tpot', 24.9, 26.5); tag('tban', 26.6, 28.15); tag('tow', 28.2, 29.25);
  tag('t510', 29.6, 31.0); tag('t2p', 31.2, 33.2); tag('t5', 32.2, 33.2);
  tag('vw', 33.4, 37.0); tag('vv', 33.6, 37.0); tag('vm', 33.8, 37.0); tag('tkom', 35.7, 37.0);
  const cta = rg(t, 37.0, 37.4); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(37.06); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 37.6 ? 1 : 0)));
  const c3 = pop(37.3); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(37.5), 0, 1);
  captions(t);
}
