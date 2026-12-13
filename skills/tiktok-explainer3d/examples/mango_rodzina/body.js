// ===== POUCHER MANGO LIGHT explainer (smooth 3D): mango = rodzina nerkowca i pistacji; pestka; drzewo 30 m -> puszka =====
seed = 83;
const S = studio(0x140a04, 0x22140a, 2.4); S.floor.scale.setScalar(4); scene.fog.color.set(0x140a04);
const oL = new THREE.PointLight(0xff9a2a, 0, 6, 1.5); scene.add(oL);
const gL = new THREE.PointLight(0x6aff5a, 0, 6, 1.5); scene.add(gL);
const T = {};
T.lid = tex(512, 512, (g) => { g.fillStyle = '#070503'; g.fillRect(0, 0, 512, 512); const gr = g.createRadialGradient(256, 256, 170, 256, 256, 256); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.7, 'rgba(255,120,20,.35)'); gr.addColorStop(.9, 'rgba(120,220,40,.6)'); gr.addColorStop(1, 'rgba(255,170,30,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.fillText('CAFFEINE POUCHES', 256, 105); g.font = 'bold 66px sans-serif'; g.fillText('ML', 256, 160);
  g.font = 'bold 92px sans-serif'; g.fillStyle = '#fff'; g.fillText('POUCHER', 256, 245); g.fillStyle = '#ffb21a'; g.font = 'bold 50px sans-serif'; g.fillText('MANGO', 256, 302);
  const lg = g.createLinearGradient(170, 0, 340, 0); lg.addColorStop(0, '#3a8aff'); lg.addColorStop(1, '#c83aff'); g.fillStyle = lg; g.fillRect(178, 330, 156, 44); g.fillStyle = '#fff'; g.font = 'bold 32px sans-serif'; g.fillText('LIGHT', 256, 353);
  g.fillStyle = '#e8601a'; g.fillRect(170, 390, 172, 58); g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.fillText('111 MG/G', 256, 420); });
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
T.win = tex(64, 256, (g) => { g.fillStyle = '#8a8a92'; g.fillRect(0, 0, 64, 256); for (let f = 0; f < 10; f++) for (let w = 0; w < 3; w++) { g.fillStyle = (f + w) % 3 ? '#2a3a5a' : '#ffd88a'; g.fillRect(6 + w * 20, 6 + f * 25, 12, 15); } });
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x141008, roughness: .6 }), pouch: std({ color: 0xf8f4ee, roughness: .85 }),
  glow: basicM({ color: 0xffa21a, transparent: true, opacity: 0, depthWrite: false }),
  mango: std({ color: 0xff9a1a, roughness: .4 }), mangoR: std({ color: 0xe8401a, roughness: .4 }), mangoG: std({ color: 0x8ac83a, roughness: .45 }), flesh: std({ color: 0xffb81a, roughness: .35 }), pit: std({ color: 0xe8dcb0, roughness: .8 }),
  cashew: std({ color: 0xf0dcb0, roughness: .6 }), pist: std({ color: 0xd8c8a0, roughness: .6 }), pistG: std({ color: 0x8ab83a, roughness: .5 }),
  bark: std({ color: 0x5a3a1a, roughness: .9 }), leaf: std({ color: 0x2f8a3a, roughness: .6 }), win: std({ map: T.win, roughness: .7 }), roof: std({ color: 0x5a5a62, roughness: .7 }),
  barL: std({ color: 0xffa21a, roughness: .3, emissive: 0x401800 }), barX: std({ color: 0xe82a2a, roughness: .3, emissive: 0x400808 }), line: basicM({ color: 0xffd88a }),
  coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }), motes: basicM({ color: 0xffc85a }), crown: std({ color: 0xffc81a, roughness: .2, metalness: .8 }), aroma: basicM({ color: 0xffb21a, transparent: true, opacity: .9 }),
};
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
const pouchG = (s = 1) => { const g = grp(scene); rbox(g, .13, .022, .052, .011, M.pouch); g.scale.setScalar(s); return g; };
function mango(p, s = 1) { const g = grp(p); const b = sph(g, .2, M.mango, 0, 0, 0, 40); b.scale.set(1.0, 1.35, .8); const r = sph(g, .17, M.mangoR, .04, .1, .03, 32); r.scale.set(.9, .9, .75); const gg = sph(g, .12, M.mangoG, -.06, -.14, .0, 24); gg.scale.set(.9, .8, .7);
  cyl(g, .012, .012, .06, M.bark, 0, .28, 0, 8); const l = sph(g, .07, M.leaf, .06, .3, 0, 12); l.scale.set(1.5, .2, .6); g.scale.setScalar(s); return g; }
function cashew(p, s = 1) { const g = grp(p); for (let i = 0; i < 8; i++) { const a = -1.3 + i * .37; const c = sph(g, .065 - Math.abs(i - 3.5) * .004, M.cashew, Math.sin(a) * .13, Math.cos(a) * .13 - .13, 0, 16); } g.scale.setScalar(s); return g; }
function pistachio(p, s = 1) { const g = grp(p); const a = sph(g, .1, M.pist, -.015, 0, 0, 24); a.scale.set(1.25, .85, .8); a.rotation.z = .15; const b = sph(g, .095, M.pist, .015, 0, .01, 24); b.scale.set(1.25, .85, .8); b.rotation.z = -.15; const n = sph(g, .06, M.pistG, .04, .05, .03, 16); n.scale.set(1.3, .6, .8); g.scale.setScalar(s); return g; }
// ---- intro trio (x=0)
const MG = mango(scene), CS = cashew(scene), PS = pistachio(scene);
// ---- family tree (x=10)
const FT = grp(scene, 10, 0, 0); const trunk = cyl(FT, .03, .04, .5, M.bark, 0, .25, 0, 12); const brs = [-1, 0, 1].map(i => { const b = cyl(FT, .02, .025, .45, M.bark, i * .2, .7, 0, 10); b.rotation.z = -i * .8; return b; });
const fM = mango(FT, .75), fC = cashew(FT, 1.2), fP = pistachio(FT, 1.2);
// ---- cut mango & pit (x=20)
const CUT = grp(scene, 20, 0, 0); const cA = grp(CUT), cB = grp(CUT); for (const [g, sx] of [[cA, -1], [cB, 1]]) { const h = mesh(g, new THREE.SphereGeometry(.2, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.mango); h.scale.set(1, .55, 1.35); h.rotation.z = sx * Math.PI / 2; const f = mesh(g, new THREE.CircleGeometry(.198, 48), M.flesh); f.scale.set(1, 1.35, 1); f.rotation.y = -sx * Math.PI / 2; }
const pit = sph(CUT, .16, M.pit, 0, 0, 0, 32); pit.scale.set(.25, 1.25, .85);
// ---- tree vs block (x=30)
const TB = grp(scene, 30, 0, 0); const tT = cyl(TB, .06, .1, 1.6, M.bark, -.3, .8, 0, 16); const crownT = grp(TB, -.3, 2.1, 0); for (let i = 0; i < 9; i++) { const c = sph(crownT, .32 + (i % 3) * .06, M.leaf, Math.cos(i * 1.3) * .35, Math.sin(i * 2.1) * .3, Math.sin(i * 1.3) * .25, 16); }
const blk = grp(TB, .42, 0, 0); box(blk, .5, 2.0, .45, M.win, 0, 1.0, 0); box(blk, .55, .06, .5, M.roof, 0, 2.03, 0); const tMan = []; for (let i = 0; i < 5; i++) tMan.push(mango(crownT, .35));
// ---- tins, bars
const HT = tinM(scene); const P1 = pouchG(4.2); const TW = grp(scene, 60, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const BARS = grp(scene, 80, 0, 0); const bL = rbox(BARS, .32, 1, .32, .04, M.barL, -.3, 0, 0), bX = rbox(BARS, .32, 1, .32, .04, M.barX, .3, 0, 0);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cBk = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cBk.rotation.x = Math.PI / 2;
const crown = grp(scene); cyl(crown, .14, .14, .07, M.crown, 0, 0, 0, 24); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; cyl(crown, 0, .03, .09, M.crown, Math.cos(a) * .13, .075, Math.sin(a) * .13, 8); }
const MK = mango(scene);
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), M.motes); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 })); const aro = partSet(40, new THREE.SphereGeometry(.013, 8, 6), M.aroma);
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [MG, CS, PS, FT, CUT, TB, HT, P1, TW, BARS, coin, crown, MK].forEach(o => o.visible = false); [motes, conf, aro].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; oL.intensity = 0; gL.intensity = 0; scene.background.set(0x140a04); HT.scale.setScalar(1); HT.rotation.set(0, 0, 0); HT.lid.position.set(0, .1, 0); HT.lid.rotation.set(0, 0, 0); HT.ps.forEach(p => { p.visible = false; p.scale.setScalar(1); });
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });

  if (t < 5.0) { // mango + nerkowiec + pistacja
    keyAt(0, .4); oL.intensity = 2.2; oL.position.set(.3, 1.0, 1.0); moteFx(0, .45, 0, .8);
    MG.visible = true; MG.position.set(0, .55 + Math.sin(t * 2) * .02, 0); MG.rotation.y = t * .7; MG.scale.setScalar(eo(k(0, .5)) + .001);
    CS.visible = t > 2.45; CS.position.set(-.3, .15, .25); CS.rotation.set(0, t * .8, .3); CS.scale.setScalar(eo(k(2.45, 2.8)) + .001);
    PS.visible = t > 3.3; PS.position.set(.3, .15, .25); PS.rotation.set(.3, -t * .8, 0); PS.scale.setScalar(eo(k(3.3, 3.65)) + .001);
    const c = eio(k(0, 5.0)); setCam([lerp(.1, 0, c), lerp(.8, .75, c), lerp(2.6, 2.9, c)], [0, .38, 0], 40);
  } else if (t < 9.15) { // drzewo rodzinne
    FT.visible = true; keyAt(10, .5); oL.intensity = 1.8; oL.position.set(10, 1.3, 1.0); const g = eo(k(5.0, 5.8)); trunk.scale.y = g + .001; trunk.position.y = .25 * trunk.scale.y;
    brs.forEach((b, i) => { const a = eo(k(5.6 + i * .2, 6.1 + i * .2)); b.scale.set(1, a + .001, 1); b.position.set((i - 1) * .2 * a, .5 + .2 * a, 0); });
    [[fC, -1], [fM, 0], [fP, 1]].forEach(([f, i], j) => { const a = eo(k(6.4 + j * .25, 6.8 + j * .25)); f.visible = a > 0; f.position.set(i * .42, i === 0 ? 1.05 : .9, 0); f.scale.setScalar((i === 0 ? .75 : 1.2) * a + .001); f.rotation.y = t * .5 * (j % 2 ? -1 : 1); });
    const c = eio(k(5.0, 9.15)); setCam([10, lerp(.8, .85, c), lerp(3.4, 3.2, c)], [10, .65, 0], 40);
  } else if (t < 11.85) { // pestka
    CUT.visible = true; keyAt(20, .4); oL.intensity = 2; oL.position.set(20.3, .9, 1.0); const cut = eio(k(9.4, 10.2)); cA.position.set(-.03 - cut * .2, .45, 0); cB.position.set(.03 + cut * .2, .45, 0); cA.rotation.y = .5 * cut; cB.rotation.y = -.5 * cut; pit.position.set(0, .45 + cut * .05, 0); pit.rotation.y = t * .8; pit.visible = cut > .2;
    const c = eio(k(9.15, 11.85)); setCam([20, lerp(.7, .65, c), lerp(2.2, 1.9, c)], [20, .45, 0], 40);
  } else if (t < 17.8) { // drzewo 30 m vs blok
    TB.visible = true; keyAt(30, 1.2); oL.intensity = 1.5; oL.position.set(30, 2.5, 1.5); const gr = eio(k(12.0, 14.2)); tT.scale.y = gr + .001; tT.position.y = .8 * tT.scale.y; crownT.position.y = .3 + 1.8 * gr; crownT.scale.setScalar(.2 + .8 * gr);
    tMan.forEach((m, i) => { m.position.set(Math.cos(i * 1.4) * .3, -.25 + Math.sin(i * 2) * .12, .5); });
    blk.visible = t > 15.3; blk.scale.y = eo(k(15.3, 16.0)) + .001;
    const c = eio(k(11.85, 17.8)); setCam([30, lerp(1.1, 1.4, c), lerp(4.8, 6.4, c)], [30, lerp(.9, 1.2, c), 0], 40);
  } else if (t < 23.5) { // aromat -> Poucher Mango Light
    HT.visible = true; HT.position.set(50, 0, 0); keyAt(50); M.glow.opacity = .7; oL.intensity = 2.2; oL.position.set(50, .7, .8); gL.intensity = .8; gL.position.set(50.6, .6, .4);
    HT.lid.position.set(0, .1 + (1 - eo(k(19.6, 20.2))) * .35, 0); HT.rotation.y = -.3 + (t - 17.8) * .12;
    if (t < 20.0) aro.forEach(o => { const u = o.userData; const ph = (t * .6 + u.o) % 1; o.visible = true; const r = (1 - ph) * .9; o.position.set(50 + Math.cos(u.a + ph * 3) * r, .15 + (1 - ph) * .6, Math.sin(u.a + ph * 3) * r * .6); o.scale.setScalar(1.3); });
    moteFx(50, .2, 0, .6); const c = eio(k(17.8, 23.5)); setCam([50 + lerp(.2, 0, c), lerp(1.4, 1.3, c), lerp(2.0, 1.55, c)], [50, .15, 0], 38);
  } else if (t < 27.95) { // 111 vs 333
    BARS.visible = true; keyAt(80, .5); oL.intensity = 1.6; oL.position.set(80, 1.4, 1.2); const a = eio(k(23.6, 24.6)), b = eio(k(25.9, 27.0));
    bL.scale.y = .33 * a + .001; bL.position.y = .5 * bL.scale.y; bX.scale.y = b + .001; bX.position.y = .5 * bX.scale.y;
    const c = eio(k(23.5, 27.95)); setCam([80, lerp(.85, .9, c), lerp(3.6, 3.7, c)], [80, .5, 0], 40);
  } else if (t < 29.8) { // 0 nikotyny 0 tytoniu
    HT.visible = true; HT.position.set(70, 0, 0); keyAt(70); M.glow.opacity = .7; oL.intensity = 2; oL.position.set(70, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(27.95 + i * .04, 28.15 + i * .04)); p.visible = a > 0; p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    const c = eio(k(27.95, 29.8)); setCam([70 + lerp(.12, -.05, c), lerp(1.95, 1.85, c), lerp(1.45, 1.35, c)], [70, .12, 0], 38);
  } else if (t < 32.75) { // ostrzezenie
    HT.visible = true; HT.position.set(90, 0, 0); HT.rotation.y = (t - 29.8) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); oL.intensity = 2.5; oL.position.set(90, .6, .7); moteFx(90, .2, 0, .6); keyAt(90);
    const c = eio(k(29.8, 32.75)); setCam([90 + lerp(.1, 0, c), lerp(1.3, 1.4, c), lerp(1.6, 1.4, c)], [90, .1, 0], 38);
  } else if (t < 35.2) { // 2 puszki -10%
    TW.visible = true; keyAt(60, .2); oL.intensity = .8; oL.position.set(60, .3, 1.2); M.glow.opacity = .6;
    [tA, tB].forEach((tt, j) => { const a = eio(k(32.8 + j * .25, 33.3 + j * .25)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a; tt.ps.forEach(p => p.visible = a > .9); });
    coin.visible = t > 33.7; const d = k(33.75, 34.25); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 34.25) * 7)) * .05 * Math.max(0, 1 - (t - 34.25) * 1.5);
    coin.position.set(60, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15);
    conf.forEach(p => { const u = p.userData; p.visible = t > 34.1; const tt = t - 34.1; p.position.set(60 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(32.75, 35.2)); setCam([60, lerp(2.7, 2.55, c), lerp(3.7, 3.5, c)], [60, .3, .05], 40);
  } else { // krol owocow czy przereklamowany + CTA
    MK.visible = true; keyAt(100, .5); oL.intensity = 2.2; oL.position.set(100.3, 1.0, 1.0); MK.position.set(100, .5 + Math.sin(t * 2) * .02, 0); MK.rotation.y = t * .6; MK.scale.setScalar(1.2);
    crown.visible = t > 36.9; const ca = eo(k(36.9, 37.3)); crown.position.set(100, .5 + .45 + (1 - ca) * .6, 0); crown.rotation.y = t; crown.scale.setScalar(ca + .001);
    moteFx(100, .5, 0, .9); const c = eio(k(35.2, 42.9)); setCam([100, lerp(.8, .85, c), lerp(2.6, 2.4, c)], [100, .55, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tq', .1, 5.0); tag('tner', 2.5, 5.0); tag('tpis', 3.35, 5.0); tag('tser', 4.3, 5.0);
  tag('trod', 6.9, 9.15); tag('tnan', 8.0, 9.15); tag('tpes', 9.9, 11.85); tag('t30', 14.0, 17.8); tag('tblk', 15.6, 17.8);
  tag('tarom', 18.0, 23.5); tag('tpml', 19.5, 23.5); tag('tsas', 21.2, 23.5); tag('t111', 23.7, 27.95); tag('t333', 26.0, 27.95); tag('t3x', 26.6, 27.95);
  tag('tnik', 28.0, 29.8); tag('ttyt', 29.1, 29.8);
  show('twarn', t > 29.85 && t < 32.75 ? pop(29.85) : 0, 0, 1); tag('t2p', 32.85, 35.2); tag('tkup', 33.75, 35.2);
  tag('tsz', 35.3, 40.4); tag('vl', 36.9, 40.4); tag('vv', 37.8, 40.4); tag('vx', 38.1, 40.4); tag('tkom', 39.3, 40.4);
  const cta = rg(t, 40.4, 40.8); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(40.46); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 41.0 ? 1 : 0)));
  const c3 = pop(40.7); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(40.9), 0, 1);
  captions(t);
}
