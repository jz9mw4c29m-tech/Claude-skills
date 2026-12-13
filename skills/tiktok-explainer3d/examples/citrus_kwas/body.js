// ===== POUCHER CITRUS explainer (smooth 3D): dlaczego cytryna jest kwaśna? kwas, pH, limonka, olejki -> puszka =====
seed = 71;
const S = studio(0x0c1206, 0x18200e, 2.4); S.floor.scale.setScalar(4); scene.fog.color.set(0x0c1206);
const gL = new THREE.PointLight(0xc8ff3a, 0, 6, 1.5); scene.add(gL);
const yL = new THREE.PointLight(0xffe05a, 0, 6, 1.5); scene.add(yL);
const T = {};
T.lid = tex(512, 512, (g) => { g.fillStyle = '#060805'; g.fillRect(0, 0, 512, 512); const gr = g.createRadialGradient(256, 256, 170, 256, 256, 256); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.75, 'rgba(120,200,20,.35)'); gr.addColorStop(1, 'rgba(200,255,40,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.fillText('CAFFEINE POUCHES', 256, 110); g.font = 'bold 70px sans-serif'; g.fillText('ML', 256, 170);
  g.font = 'bold 92px sans-serif'; g.fillStyle = '#f0ff9a'; g.fillText('POUCHER', 256, 265); g.fillStyle = '#c8f01a'; g.font = 'bold 40px sans-serif'; g.fillText('CITRUS', 256, 322); g.fillStyle = '#ddd'; g.font = '24px sans-serif'; g.fillText('EXTREME STRENGTH', 256, 362);
  g.fillStyle = '#6aa81a'; g.fillRect(176, 388, 160, 62); g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.fillText('333 MG/G', 256, 420); });
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
const sliceTex = (rind, pith, pulp, seg) => tex(256, 256, (g) => { g.fillStyle = rind; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.fillStyle = pith; g.beginPath(); g.arc(128, 128, 116, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { const a0 = i / 9 * 6.283 + .04, a1 = (i + 1) / 9 * 6.283 - .04; g.fillStyle = pulp; g.beginPath(); g.moveTo(128 + Math.cos((a0 + a1) / 2) * 10, 128 + Math.sin((a0 + a1) / 2) * 10); g.arc(128, 128, 104, a0, a1); g.closePath(); g.fill();
    g.strokeStyle = seg; g.lineWidth = 2; for (let r = 30; r < 100; r += 14) { g.beginPath(); g.arc(128, 128, r, a0 + .1, a1 - .1); g.stroke(); } } g.fillStyle = pith; g.beginPath(); g.arc(128, 128, 12, 0, 7); g.fill(); });
T.lemS = sliceTex('#ffd21a', '#fff8d8', '#ffe45a', 'rgba(255,255,255,.5)'); T.limS = sliceTex('#3a9a1a', '#e8f8c8', '#a8e05a', 'rgba(255,255,255,.45)');
T.ph = tex(1024, 64, (g) => { const cs = ['#e8202a', '#f0401a', '#f8781a', '#fcb41a', '#f0e01a', '#a8d81a', '#5ac81a', '#1aa83a', '#1aa88a', '#1a8ac8', '#1a5ac8', '#3a3ab8', '#5a2aa8', '#6a1a8a']; cs.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 1024 / 14, 0, 1024 / 14 + 1, 64); }); });
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x101410, roughness: .6 }), pouch: std({ color: 0xf8f4ee, roughness: .85 }),
  glow: basicM({ color: 0xc8ff3a, transparent: true, opacity: 0, depthWrite: false }),
  lemon: std({ color: 0xf2b800, roughness: .5 }), lime: std({ color: 0x4aa81a, roughness: .5 }), lemS: std({ map: T.lemS, roughness: .4 }), limS: std({ map: T.limS, roughness: .4 }), pith: std({ color: 0xfff6d8, roughness: .7 }), pithL: std({ color: 0xe8f8c8, roughness: .7 }),
  glass: glassM({ opacity: .22 }), juice: std({ color: 0xffe866, roughness: .15, transparent: true, opacity: .75 }), cryst: std({ color: 0xffffff, roughness: .2, metalness: .1 }),
  cola: std({ color: 0x2a0e04, roughness: .08 }), ice: glassM({ opacity: .5 }), ph: basicM({ map: T.ph }), arrow: std({ color: 0xffffff, roughness: .3 }),
  coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }), motes: basicM({ color: 0xe8ff8a }), oil: basicM({ color: 0xfff27a, transparent: true, opacity: .9 }), oilG: basicM({ color: 0xb8ff5a, transparent: true, opacity: .9 }),
};
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
const pouchG = (s = 1) => { const g = grp(scene); rbox(g, .13, .022, .052, .011, M.pouch); g.scale.setScalar(s); return g; };
function fruit(p, m, s = 1) { const g = grp(p); const b = sph(g, .2, m, 0, 0, 0, 40); b.scale.set(1.3, 1, 1); for (const sx of [-1, 1]) { const n = sph(g, .05, m, sx * .25, 0, 0, 16); n.scale.set(1.2, .7, .7); } g.scale.setScalar(s); return g; }
function half(p, m, face, pith) { const g = grp(p); const h = mesh(g, new THREE.SphereGeometry(.2, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), m); h.scale.set(1, 1.3, 1); h.rotation.x = -Math.PI / 2;
  const f = mesh(g, new THREE.CircleGeometry(.198, 48), face, 0, 0, .001); return g; }
// ---- lemon intro / halves (x=0)
const L0 = fruit(scene, M.lemon); const hA = half(scene, M.lemon, M.lemS), hB = half(scene, M.lemon, M.lemS);
// ---- beaker (x=10)
const BK = grp(scene, 10, 0, 0); lathe(BK, [[0, 0], [.22, 0], [.22, .7], [.235, .72]], M.glass); const jc = cyl(BK, .21, .21, .62, M.juice, 0, .32, 0, 48); const cr = grp(BK, 0, 0, 0); const crys = [];
for (let i = 0; i < 26; i++) { const c = rbox(cr, .045, .045, .045, .008, M.cryst, (rnd() - .5) * .3, .03 + rnd() * .03, (rnd() - .5) * .3); c.rotation.set(rnd() * 3, rnd() * 3, 0); crys.push(c); }
// ---- pH scale + cola (x=20)
const PH = grp(scene, 20, 0, 0); const bar = rbox(PH, 1.4, .1, .12, .03, M.ph, 0, .05, 0); const arw = grp(PH); cyl(arw, .0, .06, .14, M.arrow, 0, 0, 0, 24).rotation.x = Math.PI;
const nums = []; const colaG = grp(PH, .42, .1, -.35); lathe(colaG, [[0, 0], [.12, 0], [.13, .4], [.135, .41]], M.glass); cyl(colaG, .115, .118, .32, M.cola, 0, .17, 0, 32); for (let i = 0; i < 3; i++) { const ic = rbox(colaG, .07, .07, .07, .015, M.ice, (i - 1) * .05, .3, (i % 2) * .03); ic.rotation.set(i, i * 2, 0); }
const lemPH = fruit(PH, M.lemon, .55);
// ---- lemon vs lime (x=30)
const LL = fruit(scene, M.lemon), LM = fruit(scene, M.lime, .85);
// ---- peel / oils (x=40)
const PEEL = grp(scene, 40, 0, 0); const pl = fruit(PEEL, M.lemon, 1.2); const oils = partSet(40, new THREE.SphereGeometry(.012, 8, 6), M.oil); const oilsG = partSet(30, new THREE.SphereGeometry(.012, 8, 6), M.oilG);
const lmP = fruit(PEEL, M.lime, .9);
// ---- tins / pouch
const HT = tinM(scene); const P1 = pouchG(4.2); const TW = grp(scene, 60, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const slc = grp(scene); const sl1 = cyl(slc, .3, .3, .04, M.pith, 0, 0, 0, 48); const sf1 = mesh(slc, new THREE.CircleGeometry(.29, 48), M.lemS, 0, .0205, 0); sf1.rotation.x = -Math.PI / 2;
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), M.motes); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [L0, hA, hB, BK, PH, LL, LM, PEEL, HT, P1, TW, coin, slc].forEach(o => o.visible = false); [motes, conf, oils, oilsG].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; gL.intensity = 0; yL.intensity = 0; scene.background.set(0x0c1206); HT.scale.setScalar(1); HT.rotation.set(0, 0, 0); HT.lid.position.set(0, .1, 0); HT.lid.rotation.set(0, 0, 0); HT.ps.forEach(p => { p.visible = false; p.scale.setScalar(1); });
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });

  if (t < 4.45) { // cytryna -> przekrojona
    keyAt(0, .4); yL.intensity = 2.2; yL.position.set(.3, 1.0, 1.0); moteFx(0, .4, 0, .7);
    const cut = eio(k(2.5, 3.3));
    if (cut <= 0) { L0.visible = true; L0.position.set(0, .4 + Math.sin(t * 2) * .02, 0); L0.rotation.set(.2, t * .8, .1); L0.scale.setScalar(eo(k(0, .5))); }
    else { hA.visible = hB.visible = true; hA.position.set(-.04 - cut * .16, .4, 0); hA.rotation.set(0, .35 * cut, 0); hB.position.set(.04 + cut * .16, .4, 0); hB.rotation.set(0, -.35 * cut, 0); }
    const c = eio(k(0, 4.45)); setCam([lerp(.15, 0, c), lerp(.7, .65, c), lerp(2.3, 2.2, c)], [0, .4, 0], 40);
  } else if (t < 7.3) { // ok. 5% kwasu w soku
    BK.visible = true; keyAt(10, .35); yL.intensity = 1.8; yL.position.set(10.4, .9, .8); const a = eo(k(4.5, 5.0)); BK.scale.setScalar(.3 + .7 * a); jc.scale.y = eo(k(4.7, 5.6)) + .001; jc.position.y = .01 + .31 * jc.scale.y;
    crys.forEach((c, i) => c.visible = t > 5.9 + i * .03); BK.rotation.y = t * .2;
    const c = eio(k(4.45, 7.3)); setCam([10 + lerp(.1, 0, c), lerp(.85, .75, c), lerp(2.9, 2.6, c)], [10, .38, 0], 40);
  } else if (t < 11.45) { // pH 2,5 ~ cola
    PH.visible = true; keyAt(20, .2); yL.intensity = 1.6; yL.position.set(20, .9, .9); bar.scale.x = eo(k(7.3, 7.8)) + .001;
    const ap = eio(k(7.9, 8.9)); const ax = lerp(.6, -.7 + 2.5 / 14 * 1.4, ap); arw.position.set(ax, .3 + Math.abs(Math.sin(t * 4)) * .02, 0); arw.visible = t > 7.9;
    lemPH.position.set(ax, .48, 0); lemPH.visible = t > 7.9; lemPH.rotation.y = t;
    colaG.visible = t > 9.7; colaG.scale.setScalar(eo(k(9.7, 10.1)) + .001); colaG.position.set(-.7 + 2.5 / 14 * 1.4 + .32, .1, -.25);
    const c = eio(k(7.3, 11.45)); setCam([20, lerp(1.1, 1.0, c), lerp(3.8, 3.6, c)], [20, .25, 0], 40);
  } else if (t < 15.95) { // limonka rownie kwasna, pachnie zielono
    keyAt(30, .35); yL.intensity = 1.6; yL.position.set(29.6, .9, .8); gL.intensity = t > 13.6 ? 2.2 : 0; gL.position.set(30.4, .9, .8);
    LL.visible = LM.visible = true; LL.position.set(29.72, .38 + Math.sin(t * 2) * .02, 0); LL.rotation.set(.1, t * .5, .1); LL.scale.setScalar(.8);
    LM.position.set(30.3, .36 + Math.sin(t * 2 + 1) * .02, 0); LM.rotation.set(-.1, -t * .5, 0); LM.scale.setScalar(.7 * eo(k(11.45, 11.9)) + .001);
    if (t > 13.6) oilsG.forEach(o => { const u = o.userData; const ph = (t * .5 + u.o) % 1; o.visible = true; o.position.set(30.3 + Math.cos(u.a) * (.15 + ph * .4), .4 + ph * .55, Math.sin(u.a) * (.15 + ph * .3)); o.scale.setScalar(1.6 * (1 - ph)); });
    const c = eio(k(11.45, 15.95)); setCam([30, lerp(.75, .7, c), lerp(3.1, 2.9, c)], [30, .4, 0], 40);
  } else if (t < 22.0) { // zapach != smak; olejki ze skorki
    PEEL.visible = true; keyAt(40, .35); yL.intensity = 2; yL.position.set(40.3, 1.0, .9); pl.position.set(-.2, .38, 0); pl.rotation.set(.1, t * .3, 0); lmP.position.set(.32, .3, .1); lmP.rotation.y = -t * .3; lmP.visible = t < 18.5;
    const sq = t > 18.5 ? .06 * Math.max(0, Math.sin(t * 9)) : 0; pl.scale.set(1.2 - sq, 1.2 + sq, 1.2);
    if (t > 18.5) oils.forEach(o => { const u = o.userData; const ph = (t * .7 + u.o) % 1; o.visible = true; const a = u.a; o.position.set(40 - .2 + Math.cos(a) * (.27 + ph * .5), .38 + Math.sin(a) * .2 + ph * .25, .1 + Math.abs(Math.sin(a * 3)) * .2 + ph * .2); o.scale.setScalar(1.4 * (1 - ph * .7)); });
    const c = eio(k(15.95, 22.0)); setCam([40 + lerp(.1, -.05, c), lerp(.8, .7, c), lerp(2.9, 2.6, c)], [40, .4, 0], 40);
  } else if (t < 28.0) { // aromat -> puszka Poucher Citrus
    HT.visible = true; HT.position.set(50, 0, 0); keyAt(50); M.glow.opacity = .7; gL.intensity = 2.2; gL.position.set(50, .7, .8); yL.intensity = 1.2; yL.position.set(50.6, .6, .4);
    const ds = eio(k(22.0, 24.0)); HT.lid.position.set(0, .1 + (1 - eo(k(24.6, 25.2))) * .35, 0); HT.rotation.y = -.3 + (t - 22) * .12;
    if (t < 25.0) [...oils.slice(0, 20), ...oilsG.slice(0, 20)].forEach((o, i) => { const u = o.userData; const ph = (t * .6 + u.o) % 1; o.visible = true; const r = (1 - ph) * .9; o.position.set(50 + Math.cos(u.a + ph * 3) * r, .15 + (1 - ph) * .6, Math.sin(u.a + ph * 3) * r * .6); o.scale.setScalar(1.3); });
    moteFx(50, .2, 0, .6);
    const c = eio(k(22.0, 28.0)); setCam([50 + lerp(.2, 0, c), lerp(1.4, 1.3, c), lerp(2.0, 1.55, c)], [50, .15, 0], 38);
  } else if (t < 32.75) { // 333 mg/g -> ~200 mg saszetka
    if (t < 30.7) { HT.visible = true; HT.position.set(50, 0, 0); keyAt(50); M.glow.opacity = .8; gL.intensity = 2.4; gL.position.set(50, .7, .7); HT.rotation.y = .2 + (t - 28) * .1; const c = eio(k(28.0, 30.7)); setCam([50, lerp(1.6, 1.95, c), lerp(1.2, .75, c)], [50, .1, 0], 38); }
    else { P1.visible = true; keyAt(70, .3); scene.background.set(0x0e1408); gL.intensity = 2.2; gL.position.set(70.4, .8, .8); P1.position.set(70, .35 + Math.sin(t * 1.4) * .03, 0); P1.rotation.set(.35 + Math.sin(t * .8) * .1, -.5 + (t - 30.7) * .25, .15); moteFx(70, .1, 0, .5);
      const c = eio(k(30.7, 32.75)); setCam([70 + lerp(.25, -.05, c), lerp(.95, .85, c), lerp(1.75, 1.5, c)], [70, .35, 0], 38); }
  } else if (t < 34.75) { // 0 nikotyny 0 tytoniu
    HT.visible = true; HT.position.set(80, 0, 0); keyAt(80); M.glow.opacity = .7; gL.intensity = 2; gL.position.set(80, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(32.8 + i * .04, 33.0 + i * .04)); p.visible = a > 0; p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    const c = eio(k(32.75, 34.75)); setCam([80 + lerp(.12, -.05, c), lerp(1.95, 1.85, c), lerp(1.45, 1.35, c)], [80, .12, 0], 38);
  } else if (t < 37.65) { // ostrzezenie
    HT.visible = true; HT.position.set(90, 0, 0); HT.rotation.y = (t - 34.75) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); gL.intensity = 2.5; gL.position.set(90, .6, .7); moteFx(90, .2, 0, .6); keyAt(90);
    const c = eio(k(34.75, 37.65)); setCam([90 + lerp(.1, 0, c), lerp(1.3, 1.4, c), lerp(1.6, 1.4, c)], [90, .1, 0], 38);
  } else if (t < 39.9) { // 2 puszki -10%
    TW.visible = true; keyAt(60, .2); gL.intensity = .8; gL.position.set(60, .3, 1.2); M.glow.opacity = .6;
    [tA, tB].forEach((tt, j) => { const a = eio(k(37.7 + j * .25, 38.2 + j * .25)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a; tt.ps.forEach(p => p.visible = a > .9); });
    coin.visible = t > 38.5; const d = k(38.55, 39.05); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 39.05) * 7)) * .05 * Math.max(0, 1 - (t - 39.05) * 1.5);
    coin.position.set(60, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15);
    conf.forEach(p => { const u = p.userData; p.visible = t > 38.9; const tt = t - 38.9; p.position.set(60 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(37.65, 39.9)); setCam([60, lerp(2.7, 2.55, c), lerp(3.7, 3.5, c)], [60, .3, .05], 40);
  } else { // wyzwanie: plasterek bez skrzywienia + CTA
    slc.visible = true; keyAt(100, .4); yL.intensity = 2.4; yL.position.set(100.3, 1.0, 1.0); slc.position.set(100, .45 + Math.sin(t * 2) * .03, 0); slc.rotation.set(1.2 + Math.sin(t) * .15, 0, Math.sin(t * .7) * .3); slc.scale.setScalar(eo(k(39.9, 40.4)) + .001);
    moteFx(100, .45, 0, .8); const c = eio(k(39.9, 47.6)); setCam([100, lerp(.6, .65, c), lerp(2.2, 2.0, c)], [100, .45, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tq', .1, 2.5); tag('tkw', 2.7, 4.45); tag('t5', 5.9, 7.3); tag('tph', 8.6, 11.45); tag('tcola', 10.0, 11.45);
  tag('tlim', 11.6, 15.95); tag('tziel', 13.7, 15.95); tag('tzap', 16.1, 22.0); tag('tol', 18.6, 22.0);
  tag('tcl', 23.5, 28.0); tag('tpc', 25.3, 28.0); tag('t333', 28.9, 32.75); tag('t200', 30.8, 32.75); tag('tnik', 32.85, 34.75); tag('ttyt', 33.9, 34.75);
  show('twarn', t > 34.8 && t < 37.65 ? pop(34.8) : 0, 0, 1); tag('t2p', 37.7, 39.9); tag('tkup', 38.55, 39.9);
  tag('twyz', 40.0, 45.2); tag('tq2', 41.3, 45.2); tag('tozn', 43.8, 45.2);
  const cta = rg(t, 45.2, 45.6); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(45.26); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 45.8 ? 1 : 0)));
  const c3 = pop(45.5); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(45.7), 0, 1);
  captions(t);
}
