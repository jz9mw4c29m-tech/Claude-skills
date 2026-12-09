// ===== POUCHER SWEET RASPBERRY explainer #3 (smooth 3D): how much caffeine is too much? (EFSA 400 mg/day) =====
seed = 91;
const S = studio(0x0a0810, 0x161220, 2.4); S.floor.scale.setScalar(3); scene.fog.color.set(0x0a0810);
const pinkL = new THREE.PointLight(0xff2a8a, 0, 6, 1.5); scene.add(pinkL);
const redL = new THREE.PointLight(0xff2020, 0, 5, 1.4); scene.add(redL);
const T = {};
T.lid = imgTex('prodraw'); T.lid.repeat.set(.735, .735); T.lid.offset.set(.132, .15);
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
T.can = tex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, '#1a3a8a'); gr.addColorStop(.5, '#2a6ae8'); gr.addColorStop(1, '#1a3a8a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#c8ff3a'; g.beginPath(); g.moveTo(140, 40); g.lineTo(90, 140); g.lineTo(130, 140); g.lineTo(110, 220); g.lineTo(175, 110); g.lineTo(135, 110); g.closePath(); g.fill(); });
T.stop = tex(256, 256, (g) => { g.fillStyle = '#e8101e'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; g.lineTo(128 + Math.cos(a) * 124, 128 + Math.sin(a) * 124); } g.closePath(); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 10; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; g.lineTo(128 + Math.cos(a) * 106, 128 + Math.sin(a) * 106); } g.closePath(); g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 74px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 128, 134); });
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x141014, roughness: .6 }), pouch: std({ color: 0xf6f2f4, roughness: .85 }),
  pouchF: std({ color: 0xf6f2f4, roughness: .85, transparent: true, opacity: 1 }), glow: basicM({ color: 0xff2a8a, transparent: true, opacity: 0, depthWrite: false }),
  glass: glassM({ opacity: .18 }), glassE: std({ color: 0xdfe8ff, roughness: .05, transparent: true, opacity: .45 }), base: std({ color: 0x1a1620, roughness: .25, metalness: .6 }),
  fill: std({ color: 0xff2a8a, roughness: .15, emissive: 0xff2a8a, emissiveIntensity: .55, transparent: true, opacity: .85 }), tick: basicM({ color: 0xffffff }), lim: basicM({ color: 0xff2a2a }),
  half: basicM({ color: 0xffd400 }), mug: std({ color: 0xf4f4f0, roughness: .2 }), coffee: std({ color: 0x3a1c0c, roughness: .05, metalness: .1 }), tea: std({ color: 0xb8621a, roughness: .05 }),
  porc: std({ color: 0xf8f6f2, roughness: .15 }), can: std({ map: T.can, roughness: .25, metalness: .6 }), canT: std({ color: 0xc8ccd4, roughness: .2, metalness: .9 }), stop: std({ map: T.stop, roughness: .4, side: THREE.DoubleSide }),
  barrier: std({ color: 0xff2030, roughness: .2, emissive: 0xff1020, emissiveIntensity: .7, transparent: true, opacity: 0 }), plus: std({ color: 0xffd400, roughness: .3, emissive: 0x6a5000 }),
  rasp: std({ color: 0xd8104a, roughness: .22, emissive: 0x2a0010 }), raspD: std({ color: 0xa80a3a, roughness: .3 }), leaf: std({ color: 0x2f9a4a, roughness: .5, side: THREE.DoubleSide }), aroma: basicM({ color: 0xff6ab0, transparent: true, opacity: .8, depthWrite: false }),
  coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }), red: std({ color: 0xff2030, roughness: .3, emissive: 0x600008 }),
};
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
// ---- the daily-limit tube (x = 0)
const TB = grp(scene); const TH = 1.2, Y0 = .08, Y400 = 1.0, Y200 = (Y0 + 1.0) / 2;
cyl(TB, .3, .32, .08, M.base, 0, .04, 0, 64); const tube = cyl(TB, .24, .24, TH, M.glass, 0, .08 + TH / 2, 0, 64); tube.castShadow = false;
const rimT = tor(TB, .24, .008, M.glassE, 0, .08 + TH, 0); rimT.rotation.x = Math.PI / 2;
for (let i = 1; i <= 8; i++) { const y = Y0 + (Y400 - Y0) * i / 8; const tk = tor(TB, .242, i % 4 ? .002 : .004, i === 8 ? M.lim : i === 4 ? M.half : M.tick, 0, y, 0, i % 4 ? Math.PI * .35 : Math.PI * 2); tk.rotation.x = Math.PI / 2; tk.rotation.z = i % 4 ? Math.PI * .32 : 0; }
const limBand = cyl(TB, .246, .246, .012, M.lim, 0, Y400, 0, 64); const halfBand = cyl(TB, .244, .244, .008, M.half, 0, Y200, 0, 64);
const fill = cyl(TB, .225, .225, 1, M.fill, 0, 0, 0, 64); fill.castShadow = false;
const barrier = cyl(TB, .27, .27, .02, M.barrier, 0, .08 + TH + .02, 0, 64); const stopS = mesh(TB, new THREE.CircleGeometry(.17, 8), M.stop, 0, 1.6, .05);
const dropP = [0, 1, 2].map(() => { const p = grp(scene); rbox(p, .13, .022, .052, .011, M.pouchF); p.scale.setScalar(2.4); return p; });
// sources around the tube
const SRC = grp(scene);
const mug = grp(SRC); lathe(mug, [[0, 0], [.07, 0], [.075, .17], [.07, .17], [.065, .012], [0, .012]], M.mug); cyl(mug, .068, .068, .004, M.coffee, 0, .15, 0); const mh = tor(mug, .04, .01, M.mug, .08, .085, 0); mh.rotation.z = Math.PI / 2;
const tcup = grp(SRC); cyl(tcup, .11, .09, .012, M.porc, 0, .006, 0); lathe(tcup, [[0, .012], [.05, .012], [.085, .09], [.08, .09], [.045, .02], [0, .02]], M.porc); cyl(tcup, .078, .078, .004, M.tea, 0, .08, 0); const th = tor(tcup, .028, .007, M.porc, .09, .055, 0); th.rotation.z = Math.PI / 2;
const can = grp(SRC); cyl(can, .06, .06, .2, M.can, 0, .1, 0, 40); cyl(can, .052, .06, .02, M.canT, 0, .21, 0, 40); cyl(can, .06, .052, .015, M.canT, 0, .0075, 0, 40);
const pluses = [0, 1, 2].map(() => { const p = grp(SRC); rbox(p, .09, .025, .025, .008, M.plus); rbox(p, .025, .09, .025, .008, M.plus); return p; });
// ---- tin with 20 pouches (x = 10)
const HT = tinM(scene); HT.position.set(10, 0, 0); const pick = grp(scene); rbox(pick, .13, .022, .052, .011, M.pouch); pick.scale.setScalar(1.6);
// ---- raspberry + pouch (x = 20)
const RB = grp(scene, 20, .5, 0); for (let i = 0; i < 90; i++) { const y = 1 - (i + .5) / 90 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; if (y > .82) continue; sph(RB, .038, i % 7 ? M.rasp : M.raspD, Math.cos(a) * r * .16, y * .19, Math.sin(a) * r * .16, 20); }
const calyx = grp(RB, 0, .17, 0); for (let i = 0; i < 6; i++) { const l = sph(calyx, .06, M.leaf, 0, 0, 0, 16); l.scale.set(1.8, .12, .55); l.position.set(Math.cos(i * 1.05) * .07, .01, Math.sin(i * 1.05) * .07); l.rotation.y = -i * 1.05; l.rotation.z = .35; }
const aroma = partSet(70, new THREE.SphereGeometry(.008, 8, 6), M.aroma); const rPouch = rbox(scene, .13, .022, .052, .011, M.pouch, 20.42, .8, .1); rPouch.scale.setScalar(2.2);
const xs = [0, 1].map(() => { const g = grp(scene); const a = rbox(g, .32, .05, .05, .02, M.red); a.rotation.z = .785; const b = rbox(g, .32, .05, .05, .02, M.red); b.rotation.z = -.785; return g; });
// ---- two tins + coin (x = 30)
const TW = grp(scene, 30, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const HERO = tinM(scene); HERO.position.set(40, 0, 0); HERO.ps.forEach(p => p.visible = false);
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), basicM({ color: 0xff7ac0 })); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [TB, SRC, HT, pick, RB, rPouch, TW, coin, HERO, ...dropP, ...xs].forEach(o => o.visible = false); [aroma, motes, conf].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; pinkL.intensity = 0; redL.intensity = 0; S.key.position.set(3, 6, 4); S.key.target.position.set(0, 0, 0); scene.background.set(0x0a0810);
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const setFill = (lv) => { fill.visible = lv > .002; const h = Math.max(.001, (Y400 - Y0) * lv); fill.scale.set(1, h, 1); fill.position.y = Y0 + h / 2; };
  const drop = (p, t0, t1) => { const d = k(t0, t1); p.visible = d > 0 && d < 1; const y = lerp(2.0, Y0 + .1, d * d); p.position.set(0, y, 0); p.rotation.set(.3 + d * 2, d * 4, .2); M.pouchF.opacity = 1; return d; };
  M.barrier.opacity = 0; stopS.visible = false; M.fill.color.set(0xff2a8a); M.fill.emissive.set(0xff2a8a); limBand.scale.setScalar(1); halfBand.scale.setScalar(1);

  if (t < 11.8) { // how much is too much? EFSA: up to 400 mg/day for healthy adults, all sources together
    TB.visible = true; keyAt(0, .6); setFill(0); pinkL.intensity = 1.2; pinkL.position.set(.5, 1.2, .9);
    const lb = 1 + .25 * Math.max(0, Math.sin((t - 6.9) * 6)) * (t > 6.9 && t < 9.6 ? 1 : 0); limBand.scale.set(lb, 1, lb); redL.intensity = t > 7.7 ? 1.2 : 0; redL.position.set(0, 1.1, .6);
    if (t > 9.9) { SRC.visible = true; const s = eo(k(9.9, 10.6)); [[mug, -.36, .35], [tcup, .36, .35], [can, 0, .5]].forEach(([o, x, z], i) => { const si = eo(k(9.9 + i * .2, 10.5 + i * .2)); o.visible = si > 0; o.scale.setScalar(si * 1.2); o.position.set(x, .02, z); o.rotation.y = t * .4 + i; });
      pluses.forEach((p, i) => { const pi = eo(k(10.5 + i * .25, 10.9 + i * .25)); p.visible = pi > 0; p.scale.setScalar(pi * 1.8); const [x, z] = [[-.36, .35], [.36, .35], [0, .5]][i]; p.position.set(x, .38 + Math.sin(t * 3 + i) * .02, z); p.rotation.y = t; }); }
    const c = eio(k(0, 11.8)); const a = lerp(-.35, .25, c); const dd = lerp(3.0, 2.75, c) + .5 * eio(k(9.6, 10.6)); setCam([Math.sin(a) * dd, lerp(1.2, .95, c) + .15 * eio(k(9.6, 10.6)), Math.cos(a) * dd], [0, lerp(.75, .6, c), 0], 40);
  } else if (t < 20.95) { // pouch 1 -> 200 mg (half); pouch 2 -> 400 mg (limit); pouch 3 -> STOP
    TB.visible = true; keyAt(0, .6); pinkL.intensity = 1.6; pinkL.position.set(.5, 1.2, .9);
    const d1 = drop(dropP[0], 12.0, 12.6), d2 = drop(dropP[1], 17.05, 17.65);
    const lv = .5 * eo(k(12.55, 13.6)) + .5 * eo(k(17.6, 18.6)); setFill(lv);
    if (t > 18.3) { const w = smooth(18.3, 18.8, t); M.fill.color.setRGB(1, lerp(.16, .55, w), lerp(.54, .05, w)); M.fill.emissive.setRGB(1, lerp(.16, .4, w), lerp(.54, .0, w)); }
    if (t > 19.45) { const p = dropP[2]; p.visible = true; const d = k(19.45, 19.95); const bounce = t < 19.95 ? lerp(2.1, 1.42, d * d) : 1.42 + Math.abs(Math.sin((t - 19.95) * 9)) * .18 * Math.max(0, 1 - (t - 19.95) * 1.4);
      p.position.set(0, bounce, 0); p.rotation.set(.3, t * 1.5, .2 + Math.sin(t * 20) * .1 * (t > 19.95 ? 1 : 0)); M.barrier.opacity = .85 * smooth(19.85, 20.0, t); stopS.visible = t > 20.3; stopS.scale.setScalar(eo(k(20.3, 20.6)));
      redL.intensity = 3 * smooth(19.9, 20.1, t) * (1 + .3 * Math.sin(t * 18)); redL.position.set(0, 1.5, .7); }
    const c = eio(k(11.8, 20.95)); const ty = t < 19.4 ? lerp(.62, .7, c) : lerp(.7, .92, eio(k(19.4, 20.3))); const dist = t < 19.4 ? lerp(2.6, 2.35, c) : lerp(2.35, 3.2, eio(k(19.4, 20.3)));
    setCam([lerp(.25, -.2, c), ty + .35, dist], [0, ty, 0], 40);
  } else if (t < 25.05) { // coffee, tea and energy drinks count too
    TB.visible = SRC.visible = true; keyAt(0, .6); setFill(.5); pinkL.intensity = 1.4; pinkL.position.set(.5, 1.2, .9);
    [[mug, -.36, .35, 22.1], [tcup, .36, .35, 22.68], [can, 0, .5, 23.36]].forEach(([o, x, z, tt], i) => { o.visible = true; o.scale.setScalar(1.2); const j = Math.max(0, Math.sin((t - tt) * 10)) * .06 * (t > tt && t < tt + .35 ? 1 : 0); o.position.set(x, .02 + j, z); o.rotation.y = t * .3 + i; });
    pluses.forEach((p, i) => { const tt = [22.1, 22.68, 23.36][i]; const pi = eo(k(tt, tt + .3)); p.visible = pi > 0; p.scale.setScalar(pi * 1.8 * (1 + .2 * Math.sin(t * 6))); const [x, z] = [[-.36, .35], [.36, .35], [0, .5]][i]; p.position.set(x, .38, z); p.rotation.y = t; });
    const add = .12 * eo(k(22.2, 22.7)) + .1 * eo(k(22.8, 23.3)) + .14 * eo(k(23.4, 23.9)); setFill(.5 + add);
    const c = eio(k(20.95, 25.05)); setCam([lerp(-.4, .4, c), lerp(1.25, 1.2, c), lerp(3.3, 3.2, c)], [0, .58, .15], 40);
  } else if (t < 30.3) { // pouches portioned separately: 20 per tin, you know exactly how much
    HT.visible = true; keyAt(10); M.glow.opacity = .7; pinkL.intensity = 2; pinkL.position.set(10, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(25.6 + i * .06, 25.85 + i * .06)); p.visible = a > 0 && !(i === 0 && t > 28.4); p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    if (t > 28.4) { pick.visible = true; const u = eo(k(28.4, 29.1)); pick.position.set(10 + .2, .112 + u * .32, 0); pick.rotation.set(u * .5, t * .8, u * .3); }
    const c = eio(k(25.05, 30.3)); setCam([10 + lerp(.12, -.05, c), lerp(1.95, 1.8, c), lerp(1.35, 1.2, c)], [10, .12, 0], 38);
  } else if (t < 33.88) { // 0 nicotine, 0 tobacco, raspberry aroma
    RB.visible = rPouch.visible = true; keyAt(20, .5); scene.background.set(0x14040a); RB.rotation.y = t * .3; pinkL.intensity = 2.2; pinkL.position.set(20.3, .9, .6); rPouch.rotation.set(.4, -.5 + t * .2, .2);
    aroma.forEach(p => { const u = p.userData; p.visible = t > 32.5; const ph = (t * .35 + u.o) % 1; const a = u.a + ph * 6; const r = .25 * (1 - ph) + .02;
      p.position.set(lerp(20, 20.42, ph) + Math.cos(a) * r, lerp(.5, .8, ph) + Math.sin(a) * r * .4, lerp(0, .1, ph) + Math.sin(a) * r); p.scale.setScalar(.6 + Math.sin(ph * Math.PI) * 1.2); });
    const c = eio(k(30.3, 33.88)); setCam([20 + lerp(.05, .25, c), lerp(.8, .85, c), lerp(2.3, 2.1, c)], [20.2, .62, 0], 40);
  } else if (t < 36.75) { // two tins: 10% less
    TW.visible = true; keyAt(30, .2); pinkL.intensity = .6; pinkL.position.set(30, .3, 1.2);
    [tA, tB].forEach((tt, j) => { const a = eio(k(33.9 + j * .3, 34.5 + j * .3)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a;
      tt.ps.forEach((p, i) => { const s = eo(k(34.7 + (j * 20 + i) * .02, 34.9 + (j * 20 + i) * .02)); p.visible = s > 0; p.scale.setScalar(s * (1 + .3 * Math.sin(s * Math.PI))); }); });
    coin.visible = t > 35.4; const d = k(35.45, 36.0); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 36.0) * 7)) * .05 * Math.max(0, 1 - (t - 36.0) * 1.5);
    coin.position.set(30, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15 + (1 - d) * 6);
    conf.forEach(p => { const u = p.userData; p.visible = t > 35.8; const tt = t - 35.8; p.position.set(30 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(33.88, 36.75)); setCam([30 + lerp(-.08, .08, c), lerp(2.5, 2.35, c), lerp(3.4, 3.2, c)], [30, .3, .05], 40);
  } else { // hero + warning + CTA backdrop
    HERO.visible = true; HERO.rotation.y = (t - 36.75) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); pinkL.intensity = 2.5; pinkL.position.set(40, .6, .7); moteFx(40, .2, 0, .6); keyAt(40);
    const c = eio(k(36.75, 42.8)); setCam([40 + lerp(.1, 0, c), lerp(1.2, 1.4, c), lerp(1.45, 1.2, c)], [40, .1, 0], 38);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tq', .2, 2.4); tag('tefsa', 2.5, 9.9); tag('t400', 7.7, 9.9); tag('tall', 10.2, 11.8);
  callout('c400', t > 7.8 && t < 20.95 ? rg(t, 7.8, 8.2) : 0, vtx.set(.25, Y400, 0), 70, -90); callout('c200', t > 13.0 && t < 25.05 ? rg(t, 13.0, 13.4) : 0, vtx.set(.25, Y200, 0), 70, -60);
  tag('t1w', 12.0, 16.9); tag('t50', 15.5, 16.9); tag('t2w', 17.1, 19.45); tag('tgr', 18.6, 19.45); tag('tstop', 20.3, 20.95);
  tag('tkawa', 22.1, 25.05); tag('therb', 22.68, 25.05); tag('tener', 23.36, 25.05);
  tag('t20', 26.8, 28.4); tag('t1', 28.6, 30.3); tag('tnik', 30.6, 33.88); tag('ttyt', 31.5, 33.88); callout('cAr', t > 32.6 && t < 33.88 ? rg(t, 32.6, 33.0) : 0, vtx.set(20.42, .82, .1), -60, -150);
  tag('t2p', 34.2, 36.75); tag('tkup', 35.5, 36.75);
  show('twarn', t > 36.8 && t < 40.24 ? pop(36.8) : 0, 0, 1);
  const cta = rg(t, 40.24, 40.64); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(40.3); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 40.8 ? 1 : 0)));
  const c3 = pop(40.6); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(40.8), 0, 1);
  captions(t);
}
