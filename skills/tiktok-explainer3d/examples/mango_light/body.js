// ===== POUCHER MANGO LIGHT explainer (smooth 3D): "light to dla słabych?" — 111 vs 333, balance scale =====
seed = 77;
const S = studio(0x120a04, 0x1e140c, 2.4); S.floor.scale.setScalar(4); scene.fog.color.set(0x120a04);
const orL = new THREE.PointLight(0xff8a1a, 0, 6, 1.5); scene.add(orL);
const puL = new THREE.PointLight(0x9a4aff, 0, 6, 1.5); scene.add(puL);
const T = {};
T.lid = imgTex('prodraw'); T.lid.repeat.set(.56, .56); T.lid.offset.set(.297, .235);
T.ext = tex(512, 512, (g) => { g.fillStyle = '#060408'; g.fillRect(0, 0, 512, 512); const gr = g.createRadialGradient(256, 256, 170, 256, 256, 256); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.75, 'rgba(110,40,220,.55)'); gr.addColorStop(1, 'rgba(170,90,255,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 96px sans-serif'; g.fillText('POUCHER', 256, 230); g.fillStyle = '#c8a8ff'; g.font = 'bold 44px sans-serif'; g.fillText('EXTREME', 256, 300);
  g.fillStyle = '#6a2ad8'; g.fillRect(166, 340, 180, 64); g.fillStyle = '#fff'; g.font = 'bold 44px sans-serif'; g.fillText('333', 256, 374); });
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), ext: std({ map: T.ext, roughness: .3 }), tray: std({ color: 0x141014, roughness: .6 }), pouch: std({ color: 0xf8f4ee, roughness: .85 }),
  pouchX: std({ color: 0xe4d8ff, roughness: .8 }), glow: basicM({ color: 0xff8a1a, transparent: true, opacity: 0, depthWrite: false }), glowP: basicM({ color: 0x9a4aff, transparent: true, opacity: 0, depthWrite: false }),
  barO: std({ color: 0xff8a1a, roughness: .2, emissive: 0xff6a00, emissiveIntensity: .35 }), barP: std({ color: 0x7a3aff, roughness: .2, emissive: 0x5a1ae8, emissiveIntensity: .35 }), seg: basicM({ color: 0xffffff }),
  metal: std({ color: 0xd8d0c0, roughness: .18, metalness: .9 }), gold: std({ color: 0xe8b84a, roughness: .2, metalness: .85 }), base: std({ color: 0x1e1612, roughness: .25, metalness: .6 }), str: basicM({ color: 0xc8c0b0 }),
  mango: std({ color: 0xe06a00, roughness: .5 }), mangoR: std({ color: 0xe8401a, roughness: .35 }), mangoIn: std({ color: 0xf09000, roughness: .55 }), leaf: std({ color: 0x2f9a4a, roughness: .5, side: THREE.DoubleSide }),
  aroma: basicM({ color: 0xffb040, transparent: true, opacity: .85, depthWrite: false }), red: std({ color: 0xff2030, roughness: .3, emissive: 0x600008 }),
  coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }),
};
function tinM(parent, lidM = M.lid, glowM = M.glow) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), lidM, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, glowM, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
const pouchG = (m = M.pouch, s = 1) => { const g = grp(scene); rbox(g, .13, .022, .052, .011, m); g.scale.setScalar(s); return g; };
// ---- x=0 intro tin
const INTRO = tinM(scene); INTRO.position.set(0, 0, 0); INTRO.ps.forEach(p => p.visible = false);
// ---- x=10 bar chart 111 vs 333 (bars are 1 unit tall per 333)
const BC = grp(scene, 10, 0, 0); const BH = 1.2;
const tL = tinM(BC); tL.position.set(-.42, 0, .55); tL.scale.setScalar(.55); tL.ps.forEach(p => p.visible = false); const tX = tinM(BC, M.ext, M.glowP); tX.position.set(.42, 0, .55); tX.scale.setScalar(.55); tX.ps.forEach(p => p.visible = false);
const barL = rbox(BC, .36, 1, .36, .04, M.barO, -.42, 0, 0), barX = rbox(BC, .36, 1, .36, .04, M.barP, .42, 0, 0);
const segs = [1, 2].map(i => { const s = box(BC, .4, .012, .4, M.seg, .42, BH * i / 3, 0); return s; });
// ---- x=20 single pouch macro
const P1 = pouchG(M.pouch, 4.2); const mini = [];
// ---- x=30 balance scale
const SC = grp(scene, 30, 0, 0); cyl(SC, .32, .38, .06, M.base, 0, .03, 0, 64); cyl(SC, .035, .045, 1.15, M.metal, 0, .6, 0); sph(SC, .06, M.gold, 0, 1.2, 0);
const beam = grp(SC, 0, 1.18, 0); rbox(beam, 1.04, .04, .05, .018, M.metal, 0, 0, 0); sph(beam, .035, M.gold, -.5, 0, 0); sph(beam, .035, M.gold, .5, 0, 0);
const needle = cyl(beam, .012, .004, .32, M.gold, 0, -.17, .03); const pans = [-1, 1].map(s => { const h = grp(SC); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.28; const st = cyl(h, .003, .003, .5, M.str, Math.cos(a) * .09, -.25, Math.sin(a) * .09, 6); st.rotation.z = -Math.cos(a) * .36; st.rotation.x = Math.sin(a) * .36; }
  lathe(h, [[0, -.5], [.19, -.5], [.215, -.46], [.2, -.465], [0, -.48]], M.metal, 0, 0, 0, 64); return h; });
const sp = [0, 1, 2].map(() => pouchG(M.pouch, 1.25)); const spX = pouchG(M.pouchX, 1.25);
// ---- x=40 mango + aroma
const MG = grp(scene, 40, .45, 0); const mBody = sph(MG, .26, M.mango, 0, 0, 0, 48); mBody.scale.set(1, 1.25, .85); const blush = sph(MG, .2, M.mangoR, -.12, .12, .07, 40); blush.scale.set(.9, 1.1, .7);
const stem = cyl(MG, .015, .02, .06, std({ color: 0x5a3a1a }), 0, .34, 0); const lf = sph(MG, .08, M.leaf, .09, .36, 0, 16); lf.scale.set(1.8, .12, .6); lf.rotation.z = .4;
const half = grp(scene, 40.55, .3, .25); const hb = sph(half, .2, M.mangoIn, 0, 0, 0, 40); hb.scale.set(1, 1.2, .5); const cube = []; for (let i = 0; i < 6; i++) cube.push(rbox(scene, .07, .07, .07, .012, M.mangoIn, 0, 0, 0));
const aroma = partSet(70, new THREE.SphereGeometry(.008, 8, 6), M.aroma); const mPouch = pouchG(M.pouch, 2.2);
const xs = [0, 1].map(() => { const g = grp(scene); const a = rbox(g, .32, .05, .05, .02, M.red); a.rotation.z = .785; const b = rbox(g, .32, .05, .05, .02, M.red); b.rotation.z = -.785; return g; });
// ---- x=50 open tin 20; x=60 two tins + coin; x=70 hero; x=80 light vs extreme
const HT = tinM(scene); HT.position.set(50, 0, 0);
const TW = grp(scene, 60, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const HERO = tinM(scene); HERO.position.set(70, 0, 0); HERO.ps.forEach(p => p.visible = false);
const VS = grp(scene, 80, 0, 0); const vL = tinM(VS), vX = tinM(VS, M.ext, M.glowP); [vL, vX].forEach(v => v.ps.forEach(p => p.visible = false));
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), basicM({ color: 0xffb040 })); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [INTRO, BC, P1, SC, ...sp, spX, MG, half, ...cube, mPouch, HT, TW, coin, HERO, VS, ...xs].forEach(o => o.visible = false); [aroma, motes, conf].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; M.glowP.opacity = 0; orL.intensity = 0; puL.intensity = 0; scene.background.set(0x120a04);
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });
  const bars = (l, x) => { const hl = Math.max(.001, BH / 3 * l), hx = Math.max(.001, BH * x); barL.scale.y = hl; barL.position.y = hl / 2; barX.scale.y = hx; barX.position.y = hx / 2; barL.visible = l > .002; barX.visible = x > .002; };

  if (t < 2.85) { // light to dla słabych?
    INTRO.visible = true; keyAt(0); M.glow.opacity = .6 + .3 * Math.sin(t * 3); orL.intensity = 2.2; orL.position.set(0, .6, .8); INTRO.rotation.y = -.4 + t * .25; INTRO.position.y = .05 + Math.sin(t * 1.5) * .02; moteFx(0, .2, 0, .6);
    const sq = t > 1.2 && t < 1.6 ? Math.sin((t - 1.2) * 40) * .02 : 0; INTRO.rotation.z = sq;
    const c = eio(k(0, 2.85)); setCam([lerp(.15, 0, c), lerp(1.5, 1.25, c), lerp(1.9, 1.5, c)], [0, .08, 0], 38);
  } else if (t < 11.9) { // 111 vs 333 -> 3x mniej
    BC.visible = true; keyAt(10, .5); orL.intensity = 1.6; orL.position.set(9.3, 1.0, 1.0); puL.intensity = t > 7.0 ? 1.6 : 0; puL.position.set(10.7, 1.2, 1.0); M.glow.opacity = .7; M.glowP.opacity = t > 7.0 ? .7 : 0;
    bars(eo(k(3.4, 4.8)), eo(k(7.3, 8.9))); tX.visible = t > 7.0; barX.visible = barX.visible && t > 7.0;
    segs.forEach((s, i) => { const a = eo(k(10.2 + i * .35, 10.5 + i * .35)); s.visible = a > 0; s.scale.set(a, 1, a); });
    const c = eio(k(2.85, 11.9)); setCam([10 + lerp(-.6, .05, c), lerp(1.1, 1.05, c), lerp(3.3, 3.8, c)], [10 + lerp(-.3, 0, c), .45, .2], 40);
  } else if (t < 16.0) { // 66,6 mg w woreczku
    P1.visible = true; keyAt(20, .3); scene.background.set(0x160c04); orL.intensity = 2.4; orL.position.set(20.4, .8, .8); P1.position.set(20, .35 + Math.sin(t * 1.4) * .03, 0); P1.rotation.set(.35 + Math.sin(t * .8) * .1, -.5 + (t - 11.9) * .25, .15);
    moteFx(20, .1, 0, .5); const c = eio(k(11.9, 16.0)); setCam([20 + lerp(.25, -.1, c), lerp(.95, .8, c), lerp(1.75, 1.45, c)], [20, .35, 0], 38);
  } else if (t < 26.1) { // balance: 3 light vs 1 extreme -> equilibrium
    SC.visible = true; keyAt(30, .6); orL.intensity = 1.5; orL.position.set(29.3, 1.1, .9); puL.intensity = t > 18.6 ? 1.5 : 0; puL.position.set(30.7, 1.1, .9);
    let ang = .18 * eo(k(17.1, 18.4)); if (t > 19.15) { const tt = t - 19.15; ang = .18 * Math.cos(tt * 7) * Math.exp(-tt * 2.6); } beam.rotation.z = ang; // positive = left pan down
    pans.forEach((h, j) => { const s = j ? 1 : -1; const e = new THREE.Vector3(s * .5, 0, 0).applyEuler(beam.rotation); h.position.set(e.x, 1.18 + e.y, 0); });
    const panTop = (j) => { const h = pans[j]; return [30 + h.position.x, h.position.y - .465]; };
    sp.forEach((p, i) => { const t0 = 16.9 + i * .4; const d = k(t0, t0 + .45); p.visible = d > 0; const [px, py] = panTop(0); p.position.set(px + (i - 1) * .07, lerp(py + 1.2, py + .02 + (i === 1 ? .018 : 0), d * d), (i - 1) * .04); p.rotation.set(0, .3 * i + (1 - d) * 3, 0); });
    { const d = k(18.7, 19.15); spX.visible = d > 0; const [px, py] = panTop(1); spX.position.set(px, lerp(py + 1.2, py + .025, d * d), 0); spX.rotation.set(0, (1 - d) * 3 + .2, 0); }
    if (t > 20.5) moteFx(30, .9, 0, .9);
    const c = eio(k(16.0, 26.1)); const a = lerp(-.12, .15, c); const dd = lerp(3.2, 3.0, c) + (t > 21.4 ? .3 * eio(k(21.4, 23)) : 0); setCam([30 + Math.sin(a) * dd, lerp(1.25, 1.2, c), Math.cos(a) * dd], [30, .78, 0], 40);
  } else if (t < 30.35) { // 0 nikotyny, 0 tytoniu, aromat mango
    MG.visible = half.visible = mPouch.visible = true; keyAt(40, .4); scene.background.set(0x1a0c02); orL.intensity = 1.1; orL.position.set(40.3, .9, .7); MG.rotation.y = t * .3;
    mPouch.position.set(40.5, .72, .1); mPouch.rotation.set(.4, -.5 + t * .2, .2);
    cube.forEach((c, i) => { c.visible = true; c.position.set(40.55 + Math.cos(i + t * .5) * .32, .25 + (i % 3) * .1 + Math.sin(t * 1.4 + i) * .03, .25 + Math.sin(i + t * .5) * .2); c.rotation.set(t * .5 + i, t * .4, i); });
    xs.forEach((x, i) => { const a = eo(k(26.5 + i * 1.0, 26.8 + i * 1.0)); x.visible = a > 0 && t < 28.6; x.scale.setScalar(a); x.position.set(40.5 + (i ? .25 : -.25), 1.05, .15); });
    aroma.forEach(p => { const u = p.userData; p.visible = t > 28.6; const ph = (t * .35 + u.o) % 1; const a = u.a + ph * 6; const r = .25 * (1 - ph) + .02;
      p.position.set(lerp(40, 40.5, ph) + Math.cos(a) * r, lerp(.45, .72, ph) + Math.sin(a) * r * .4, lerp(0, .1, ph) + Math.sin(a) * r); p.scale.setScalar(.6 + Math.sin(ph * Math.PI) * 1.2); });
    const c = eio(k(26.1, 30.35)); setCam([40 + lerp(.1, .3, c), lerp(1.05, 1.0, c), lerp(3.3, 3.0, c)], [40.25, .6, 0], 40);
  } else if (t < 32.25) { // 20 woreczków
    HT.visible = true; keyAt(50); M.glow.opacity = .7; orL.intensity = 2; orL.position.set(50, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(30.5 + i * .05, 30.75 + i * .05)); p.visible = a > 0; p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    const c = eio(k(30.35, 32.25)); setCam([50 + lerp(.12, -.05, c), lerp(1.95, 1.8, c), lerp(1.35, 1.2, c)], [50, .12, 0], 38);
  } else if (t < 34.5) { // weź dwie = 10% taniej
    TW.visible = true; keyAt(60, .2); orL.intensity = .8; orL.position.set(60, .3, 1.2); M.glow.opacity = .6;
    [tA, tB].forEach((tt, j) => { const a = eio(k(32.3 + j * .25, 32.8 + j * .25)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a; tt.ps.forEach(p => p.visible = a > .9); });
    coin.visible = t > 33.1; const d = k(33.15, 33.65); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 33.65) * 7)) * .05 * Math.max(0, 1 - (t - 33.65) * 1.5);
    coin.position.set(60, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15);
    conf.forEach(p => { const u = p.userData; p.visible = t > 33.5; const tt = t - 33.5; p.position.set(60 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(32.25, 34.5)); setCam([60, lerp(2.5, 2.35, c), lerp(3.4, 3.2, c)], [60, .3, .05], 40);
  } else if (t < 38.1) { // warning (hero)
    HERO.visible = true; HERO.rotation.y = (t - 34.5) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); orL.intensity = 2.5; orL.position.set(70, .6, .7); moteFx(70, .2, 0, .6); keyAt(70);
    const c = eio(k(34.5, 38.1)); setCam([70 + lerp(.1, 0, c), lerp(1.3, 1.4, c), lerp(1.5, 1.3, c)], [70, .1, 0], 38);
  } else { // light czy extreme? + CTA backdrop
    VS.visible = true; keyAt(80); M.glow.opacity = .7; M.glowP.opacity = .7; orL.intensity = 2.0; orL.position.set(79.4, .7, .8); puL.intensity = 2.0; puL.position.set(80.6, .7, .8);
    [vL, vX].forEach((v, j) => { const a = eo(k(38.15 + j * .2, 38.6 + j * .2)); v.position.set((j ? .37 : -.37), .05 + Math.sin(t * 1.5 + j * 2) * .02 + (1 - a) * .6, 0); v.rotation.set(.55 * a, (j ? -.25 : .25), 0); v.scale.setScalar(.5 * a + .001); });
    moteFx(80, .2, 0, .9); const c = eio(k(38.1, 45.0)); setCam([80, lerp(1.1, 1.15, c), lerp(3.1, 2.95, c)], [80, .2, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tq', .2, 1.7); tag('tspr', 1.75, 2.85);
  callout('c111', t > 4.6 && t < 11.9 ? rg(t, 4.6, 5.0) : 0, vtx.set(9.58, BH / 3 + .02, 0), -40, -150); callout('c333', t > 8.7 && t < 11.9 ? rg(t, 8.7, 9.1) : 0, vtx.set(10.42, BH + .02, 0), 40, -110);
  tag('tlig', 3.0, 6.9); tag('text', 7.0, 10.0); tag('t3x', 10.1, 11.9);
  tag('t66', 12.3, 16.0); tag('t1w', 13.3, 16.0);
  callout('cl', t > 17.9 && t < 26.1 ? rg(t, 17.9, 18.3) : 0, vtx.set(29.5, .7, 0), 130, 230); callout('cx', t > 19.4 && t < 26.1 ? rg(t, 19.4, 19.8) : 0, vtx.set(30.5, .7, 0), -150, 230);
  tag('tbal', 20.5, 26.1); tag('tns', 21.6, 26.1); tag('tkon', 23.6, 26.1);
  tag('tnik', 26.5, 30.35); tag('ttyt', 27.5, 30.35); callout('cAr', t > 28.7 && t < 30.35 ? rg(t, 28.7, 29.1) : 0, vtx.set(40.5, .75, .1), -60, -150);
  tag('t20', 30.5, 32.25); tag('t2p', 32.4, 34.5); tag('tkup', 33.3, 34.5);
  show('twarn', t > 34.55 && t < 38.1 ? pop(34.55) : 0, 0, 1);
  tag('vl', 38.3, 40.3); tag('vv', 38.6, 40.3); tag('vx', 38.8, 40.3); tag('tkom', 39.3, 40.3);
  const cta = rg(t, 40.3, 40.7); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(40.36); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 40.9 ? 1 : 0)));
  const c3 = pop(40.6); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(40.8), 0, 1);
  captions(t);
}
