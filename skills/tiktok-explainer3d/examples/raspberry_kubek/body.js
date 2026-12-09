// ===== POUCHER SWEET RASPBERRY explainer #2 (smooth 3D): dry pouch vs a mug of coffee =====
seed = 77;
const S = studio(0x10060c, 0x1c0c16, 2.4); S.floor.scale.setScalar(3); scene.fog.color.set(0x10060c);
const pinkL = new THREE.PointLight(0xff2a8a, 0, 6, 1.5); scene.add(pinkL);
const T = {};
T.lid = imgTex('prodraw'); T.lid.repeat.set(.735, .735); T.lid.offset.set(.132, .15);
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
T.wood = tex(512, 256, (g) => { g.fillStyle = '#6a4228'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${40 + rnd() * 40},${20 + rnd() * 20},10,.35)`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); const y = rnd() * 256; g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * .02 + i) * 6); g.stroke(); } }, true);
T.keys = tex(512, 160, (g) => { g.fillStyle = '#1a1c20'; g.fillRect(0, 0, 512, 160); for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) { g.fillStyle = '#2e3238'; g.fillRect(8 + c * 36, 10 + r * 36, 30, 30); g.fillStyle = '#4a5058'; g.fillRect(10 + c * 36, 12 + r * 36, 26, 4); } });
T.paper = tex(256, 340, (g) => { g.fillStyle = '#f6f4ee'; g.fillRect(0, 0, 256, 340); g.fillStyle = '#9aa0a8'; for (let y = 40; y < 320; y += 18) g.fillRect(24, y, 160 + rnd() * 50, 5); g.fillStyle = '#2a3a5a'; g.fillRect(24, 16, 120, 12); });
T.denim = tex(256, 256, (g) => { g.fillStyle = '#2c4a78'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.12)'; g.fillRect(rnd() * 256, rnd() * 256, 3, 1); } for (let y = 0; y < 256; y += 4) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, 256, 1); } }, true);
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x141014, roughness: .6 }), pouch: std({ color: 0xf6f2f4, roughness: .85 }),
  pouchX: std({ color: 0xf6f2f4, roughness: .85, transparent: true, opacity: 0, depthWrite: false }), glow: basicM({ color: 0xff2a8a, transparent: true, opacity: 0, depthWrite: false }),
  crys: std({ color: 0xffffff, roughness: .06, emissive: 0xff3a9a, emissiveIntensity: .35 }), slab: std({ color: 0x140a10, roughness: .12, metalness: .3 }),
  wood: std({ map: T.wood, roughness: .45 }), keys: std({ map: T.keys, roughness: .5 }), kb: std({ color: 0x24262a, roughness: .4 }), paper: std({ map: T.paper, roughness: .9 }), mug: std({ color: 0xf4f4f0, roughness: .2 }),
  coffee: std({ color: 0x3a1c0c, roughness: .05, metalness: .1 }), sleeve: std({ color: 0x3a4a6a, roughness: .85 }), skin: std({ color: 0xe0a888, roughness: .55 }),
  smoke: new THREE.MeshStandardMaterial({ color: 0x9a9aa0, roughness: 1, transparent: true, opacity: .0, depthWrite: false }), red: std({ color: 0xff2030, roughness: .3, emissive: 0x600008 }),
  rasp: std({ color: 0xd8104a, roughness: .22, emissive: 0x2a0010 }), raspD: std({ color: 0xa80a3a, roughness: .3 }), leaf: std({ color: 0x2f9a4a, roughness: .5, side: THREE.DoubleSide }), aroma: basicM({ color: 0xff6ab0, transparent: true, opacity: .8, depthWrite: false }),
  denim: std({ map: T.denim, roughness: .9 }), stitch: std({ color: 0xe8a040, roughness: .6 }), coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }),
};
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
// ---- macro: 200 mg crystal pile -> pouch (x = 0)
const MAC = grp(scene); rbox(MAC, 1.2, .04, 1.2, .02, M.slab, 0, .02, 0);
const crys = []; for (let i = 0; i < 150; i++) { const r = Math.sqrt(rnd()) * .16, a = rnd() * 6.28, h = (1 - r / .16) * .09; const c = mesh(MAC, new THREE.OctahedronGeometry(.007 + rnd() * .004), M.crys); c.scale.set(.6, 1.7 + rnd(), .6); c.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); c.castShadow = false;
  c.userData = { p: new THREE.Vector3(Math.cos(a) * r, .045 + rnd() * h, Math.sin(a) * r), q: new THREE.Vector3((rnd() - .5) * .22, .2 + (rnd() - .5) * .025, (rnd() - .5) * .08), d: rnd(), a }; crys.push(c); }
const bigP = grp(MAC, 0, .2, 0); const bigShell = rbox(bigP, .13, .022, .052, .011, M.pouchX); bigP.scale.setScalar(2.0);
// ---- desk (x = 10)
const DK = grp(scene, 10, 0, 0); rbox(DK, 2.2, .06, 1.2, .02, M.wood, 0, .7, 0); for (const [x, z] of [[-1, -.5], [1, -.5], [-1, .5], [1, .5]]) rbox(DK, .06, .7, .06, .02, M.wood, x, .35, z);
const kb = grp(DK, -.25, .73, .05); rbox(kb, .7, .03, .24, .012, M.kb, 0, .015, 0); const kt = mesh(kb, new THREE.PlaneGeometry(.66, .2), M.keys, 0, .031, 0); kt.rotation.x = -Math.PI / 2;
const pap = mesh(DK, new THREE.PlaneGeometry(.32, .42), M.paper, .35, .731, .2); pap.rotation.set(-Math.PI / 2, 0, .2); const pap2 = mesh(DK, new THREE.PlaneGeometry(.32, .42), M.paper, .42, .732, .12); pap2.rotation.set(-Math.PI / 2, 0, -.1);
const mug = grp(scene); lathe(mug, [[0, 0], [.07, 0], [.075, .17], [.07, .17], [.065, .012], [0, .012]], M.mug); const coffeeTop = cyl(mug, .068, .068, .004, M.coffee, 0, .15, 0); const hdl = tor(mug, .04, .01, M.mug, .08, .085, 0); hdl.rotation.z = Math.PI / 2;
const splash = partSet(90, new THREE.SphereGeometry(.012, 10, 8), M.coffee); const puddle = mesh(scene, new THREE.CircleGeometry(.4, 48), M.coffee); puddle.rotation.x = -Math.PI / 2;
const arm = grp(scene); const fore = cap(arm, .07, .5, M.sleeve, 0, 0, 0); fore.rotation.z = Math.PI / 2; const elbowB = sph(arm, .075, M.sleeve, -.32, 0, 0, 20);
const deskTin = tinM(scene); deskTin.scale.setScalar(.3);
// ---- smoke (x = 20)
const SM = grp(scene, 20, 0, 0); const smPouch = rbox(SM, .13, .022, .052, .011, M.pouch, 0, .5, 0); smPouch.scale.setScalar(2.4);
const puffs = []; for (let i = 0; i < 55; i++) { const p = sph(SM, .06 + rnd() * .08, M.smoke, 0, 0, 0, 16); p.castShadow = false; p.userData = { a: rnd() * 6.28, r: rnd(), y: rnd(), s: rnd() }; puffs.push(p); }
// ---- raspberry (x = 30)
const RB = grp(scene, 30, .5, 0); for (let i = 0; i < 90; i++) { const y = 1 - (i + .5) / 90 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; if (y > .82) continue; sph(RB, .038, i % 7 ? M.rasp : M.raspD, Math.cos(a) * r * .16, y * .19, Math.sin(a) * r * .16, 20); }
const calyx = grp(RB, 0, .17, 0); for (let i = 0; i < 6; i++) { const l = sph(calyx, .06, M.leaf, 0, 0, 0, 16); l.scale.set(1.8, .12, .55); l.position.set(Math.cos(i * 1.05) * .07, .01, Math.sin(i * 1.05) * .07); l.rotation.y = -i * 1.05; l.rotation.z = .35; }
const RB2 = RB.clone(); RB2.position.set(29.72, .3, -.2); RB2.scale.setScalar(.7); scene.add(RB2);
const aroma = partSet(70, new THREE.SphereGeometry(.008, 8, 6), M.aroma); const rPouch = rbox(scene, .13, .022, .052, .011, M.pouch, 30.42, .8, .1); rPouch.scale.setScalar(2.2);
// ---- tin + hand + pocket (x = 40)
const HT = tinM(scene); HT.position.set(40, 0, 0);
const HAND = grp(scene, 40, .2, 0); const palm = rbox(HAND, .95, .14, .95, .07, M.skin, 0, 0, 0); const fingers = []; for (let i = 0; i < 4; i++) { const f = grp(HAND, -.33 + i * .22, 0, -.47); const c = cap(f, .085, .42 - Math.abs(i - 1.5) * .06, M.skin, 0, 0, -.25); c.rotation.x = Math.PI / 2; fingers.push(f); }
const thumb = grp(HAND, .5, 0, .1); const tc = cap(thumb, .095, .38, M.skin, .2, 0, -.05); tc.rotation.set(Math.PI / 2, 0, -.9); const wrist = cap(HAND, .3, .3, M.sleeve, 0, -.02, .75); wrist.rotation.x = Math.PI / 2; wrist.scale.set(1.3, 1, .6);
const PK = grp(scene, 46, 0, 0); rbox(PK, 1.6, 2.0, .1, .05, M.denim, 0, 1.0, -.12); const pocket = rbox(PK, .95, .8, .08, .04, M.denim, 0, .75, .07);
for (const [x, y, w, h] of [[0, 1.13, .9, .012], [0, .37, .9, .012], [-.46, .75, .012, .74], [.46, .75, .012, .74]]) rbox(PK, w, h, .01, .004, M.stitch, x, y, .112);
const PT = tinM(scene);
// ---- two tins + coin (x = 56)
const TW = grp(scene, 56, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const HERO = tinM(scene); HERO.ps.forEach(p => p.visible = false);
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), basicM({ color: 0xff7ac0 })); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [MAC, DK, mug, puddle, arm, deskTin, SM, RB, RB2, rPouch, HT, HAND, PK, PT, TW, coin, HERO].forEach(o => o.visible = false); [splash, aroma, motes, conf].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; pinkL.intensity = 0; S.key.position.set(3, 6, 4); S.key.target.position.set(0, 0, 0); scene.background.set(0x10060c);
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };

  if (t < 5.4) { // 200 mg of caffeine -> fits in one small pouch
    MAC.visible = true; pinkL.intensity = 1.8; pinkL.position.set(.3, .5, .5); moteFx(0, .15, 0, .4);
    const w = eio(k(3.0, 4.6)); crys.forEach(c => { const u = c.userData; const m = eio(k(3.0 + u.d * .5, 4.2 + u.d * .5)); const p = u.p.clone().lerp(u.q, m); p.y += Math.sin(m * Math.PI) * .12; c.position.copy(p); c.rotation.y += 0; });
    M.pouchX.opacity = .88 * k(4.3, 5.1); bigP.rotation.y = t * .15;
    const c = eio(k(0, 5.4)); const a = lerp(-.5, .4, c); setCam([Math.sin(a) * lerp(1.0, 1.15, c), lerp(.5, .6, c), Math.cos(a) * lerp(1.0, 1.15, c)], [0, lerp(.08, .18, c), 0], 36);
  } else if (t < 8.4) { // dry: shake it upside down, nothing drips
    MAC.visible = true; crys.forEach(c => c.visible = false); M.pouchX.opacity = 1; pinkL.intensity = 1.6; pinkL.position.set(0, .7, .6);
    const f = eio(k(5.6, 6.4)); bigP.position.set(0, .2 + f * .25 + Math.sin(t * 14) * .02 * f, 0); bigP.rotation.set(f * Math.PI + Math.sin(t * 14) * .2 * f, t * .2, Math.sin(t * 11) * .15 * f);
    const c = eio(k(5.4, 8.4)); setCam([lerp(.2, .1, c), lerp(.55, .5, c), lerp(1.2, 1.1, c)], [0, .38, 0], 36);
  } else if (t < 12.1) { // mug of coffee + one elbow nudge = disaster (slow-mo)
    DK.visible = mug.visible = arm.visible = true; keyAt(10, .7); const tip = eio(k(10.4, 11.3));
    const ap = smooth(9.6, 10.45, t); const back = smooth(10.6, 11.3, t); arm.position.set(10 + lerp(1.3, .74, ap) + back * .6, .84, .2); arm.scale.setScalar(.8); arm.rotation.y = .2;
    mug.position.set(10 + .48 - tip * .06, .73 + Math.sin(tip * Math.PI) * .02, .2); mug.rotation.set(0, 0, tip * 1.75); coffeeTop.visible = tip < .3;
    splash.forEach(p => { const u = p.userData; const tt = t - 10.75; if (tt < 0) return; p.visible = true; const vx = -.35 - u.r * .5, vy = .25 + u.y * .4, vz = (u.s - .5) * .5; const sl = .55;
      let y = .9 + vy * tt * sl - 2.4 * tt * tt * sl * sl; const x = 10.42 + vx * tt * sl, z = .2 + vz * tt * sl; if (y < .735) y = .735; p.position.set(x, y, z); p.scale.set(1 + (y <= .735 ? 1.4 : 0), y <= .735 ? .25 : 1, 1 + (y <= .735 ? 1.4 : 0)); });
    puddle.visible = t > 10.95; puddle.position.set(10.12, .732, .18); puddle.scale.set(eo(k(10.95, 12.0)) * 1.0, eo(k(10.95, 12.0)) * .55, 1);
    const c = eio(k(8.4, 12.1)); setCam([10 + lerp(.4, .25, c), lerp(1.45, 1.35, c), lerp(2.1, 1.9, c)], [10.3, .8, .15], 40);
  } else if (t < 14.2) { // the pouch tin? doesn't even flinch
    DK.visible = arm.visible = deskTin.visible = true; keyAt(10, .7); const ap = smooth(12.2, 12.9, t); const back2 = smooth(13.15, 13.7, t); arm.position.set(10 + lerp(1.3, .74, ap) + back2 * .6, .84, .2); arm.rotation.y = .2; arm.scale.setScalar(.8);
    deskTin.position.set(10.48 - smooth(12.85, 13.1, t) * .015, .73, .2); deskTin.rotation.y = smooth(12.85, 13.1, t) * .05; pinkL.intensity = 1.4; pinkL.position.set(10.5, 1.1, .7);
    const c = eio(k(12.1, 14.2)); setCam([10 + lerp(.05, .1, c), lerp(1.15, 1.1, c), lerp(1.25, 1.15, c)], [10.5, .78, .2], 40);
  } else if (t < 17.0) { // no smoke, no nicotine, no tobacco
    SM.visible = true; keyAt(20, .5); smPouch.rotation.set(.35, t * .25, 0); pinkL.intensity = 1.6; pinkL.position.set(20.2, .9, .6);
    const clear = eio(k(14.5, 16.4)); M.smoke.opacity = .55 * (1 - clear);
    puffs.forEach(p => { const u = p.userData; const a = u.a + t * .25; const r = .15 + u.r * .35 + clear * .9; p.position.set(Math.cos(a) * r, .5 + (u.y - .4) * .5 + clear * .4 * u.y, Math.sin(a) * r * .6); p.scale.setScalar(1 + clear * 1.5); });
    const c = eio(k(14.2, 17.0)); setCam([20 + lerp(.2, .05, c), lerp(.75, .7, c), lerp(1.9, 1.6, c)], [20, .5, 0], 38);
  } else if (t < 19.15) { // sweet raspberry aroma
    RB.visible = RB2.visible = rPouch.visible = true; keyAt(30, .5); scene.background.set(0x14040a); RB.rotation.y = t * .3; pinkL.intensity = 2.2; pinkL.position.set(30.3, .9, .6); rPouch.rotation.set(.4, -.5 + t * .2, .2);
    aroma.forEach(p => { const u = p.userData; p.visible = true; const ph = (t * .35 + u.o) % 1; const a = u.a + ph * 6; const r = .25 * (1 - ph) + .02;
      p.position.set(lerp(30, 30.42, ph) + Math.cos(a) * r, lerp(.5, .8, ph) + Math.sin(a) * r * .4, lerp(0, .1, ph) + Math.sin(a) * r); p.scale.setScalar(.6 + Math.sin(ph * Math.PI) * 1.2); });
    const c = eio(k(17.0, 19.15)); setCam([30 + lerp(.05, .25, c), lerp(.8, .85, c), lerp(2.2, 2.0, c)], [30.2, .62, 0], 40);
  } else if (t < 21.5) { // the whole tin: 20 pouches
    HT.visible = true; keyAt(40); M.glow.opacity = .7; pinkL.intensity = 2; pinkL.position.set(40, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(19.3 + i * .07, 19.55 + i * .07)); p.visible = a > 0; p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    const c = eio(k(19.15, 21.5)); setCam([40 + lerp(.12, -.05, c), lerp(1.55, 1.45, c), lerp(.95, .85, c)], [40, .08, 0], 38);
  } else if (t < 23.0) { // smaller than a palm
    HAND.visible = HT.visible = true; keyAt(40, .2); HT.lid.position.set(0, .1, 0); HT.lid.rotation.x = 0; HT.ps.forEach(p => p.visible = false); M.glow.opacity = .6; pinkL.intensity = 1.6; pinkL.position.set(40, .9, .6);
    const d = eo(k(21.6, 22.2)); HT.position.set(40, .27 + (1 - d) * .5, .05); HT.rotation.y = (1 - d) * 2; HAND.rotation.set(-.1, 0, 0); fingers.forEach((f, i) => f.rotation.x = -.15 - d * .2);
    const c = eio(k(21.5, 23.0)); setCam([40 + lerp(.1, 0, c), lerp(2.2, 2.05, c), lerp(1.5, 1.4, c)], [40, .2, .05], 40);
  } else if (t < 24.75) { // ...and slides into any pocket
    PK.visible = PT.visible = true; keyAt(46, .8); PT.scale.setScalar(.7); PT.ps.forEach(p => p.visible = false); M.glow.opacity = .5;
    const a = eio(k(23.1, 24.2)); PT.position.set(46 + lerp(.4, 0, a), lerp(1.9, 1.0, a), -.03); PT.rotation.set(Math.PI / 2 - .05, 0, lerp(.6, 0, a));
    const c = eio(k(23.0, 24.75)); setCam([46 + lerp(.25, .1, c), lerp(1.2, 1.05, c), lerp(3.2, 3.0, c)], [46, .95, 0], 38);
  } else if (t < 28.5) { // two tins: 40 pouches and 10% off
    TW.visible = true; keyAt(56, .2); pinkL.intensity = .6; pinkL.position.set(56, .3, 1.2);
    [tA, tB].forEach((tt, j) => { const a = eio(k(24.8 + j * .35, 25.5 + j * .35)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a;
      tt.ps.forEach((p, i) => { const s = eo(k(25.9 + (j * 20 + i) * .025, 26.1 + (j * 20 + i) * .025)); p.visible = s > 0; p.scale.setScalar(s * (1 + .3 * Math.sin(s * Math.PI))); }); });
    coin.visible = t > 26.9; const d = k(27.0, 27.6); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 27.6) * 7)) * .05 * Math.max(0, 1 - (t - 27.6) * 1.5);
    coin.position.set(56, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15 + (1 - d) * 6);
    conf.forEach(p => { const u = p.userData; p.visible = t > 27.4; const tt = t - 27.4; p.position.set(56 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(24.75, 28.5)); setCam([56 + lerp(-.08, .08, c), lerp(2.5, 2.35, c), lerp(3.4, 3.2, c)], [56, .3, .05], 40);
  } else { // hero + warning + CTA backdrop
    HERO.visible = true; HERO.rotation.y = (t - 28.5) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); pinkL.intensity = 2.5; pinkL.position.set(0, .6, .7); moteFx(0, .2, 0, .6);
    const c = eio(k(28.5, 37)); setCam([lerp(.1, 0, c), lerp(1.2, 1.4, c), lerp(1.45, 1.2, c)], [0, .1, 0], 38);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('t200', .9, 3.0); callout('cWor', t > 4.6 && t < 5.4 ? rg(t, 4.6, 5.0) : 0, new THREE.Vector3(.1, .22, 0), -60, -300); tag('t0k', 6.6, 8.4);
  tag('tslow', 10.4, 12.1); tag('tsucho', 13.0, 14.2); tag('tdym', 14.8, 17.0); tag('tnik', 15.3, 17.0); tag('ttyt', 16.25, 17.0);
  callout('cAr', t > 17.6 && t < 19.15 ? rg(t, 17.6, 18.0) : 0, new THREE.Vector3(30.42, .82, .1), -180, -260); tag('t20', 20.3, 21.5); tag('tdlon', 22.0, 23.0); tag('tkiesz', 23.6, 24.75);
  tag('t40', 26.0, 28.5); tag('tkup', 27.2, 28.5);
  show('twarn', t > 30.2 && t < 33.6 ? pop(30.2) : 0, 0, 1);
  const cta = rg(t, 33.6, 34.0); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(33.7); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 34.2 ? 1 : 0)));
  const c3 = pop(34.0); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(34.2), 0, 1);
  captions(t);
}
