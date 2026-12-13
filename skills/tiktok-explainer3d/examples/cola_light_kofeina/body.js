// ===== POUCHER COLA LIGHT explainer (smooth 3D): ile kofeiny w saszetce? 0,6 g x 111 = 66,6 mg ~ 2 puszki coli; puszka czy szklo? =====
seed = 91;
const S = studio(0x140606, 0x22100c, 2.4); S.floor.scale.setScalar(4); scene.fog.color.set(0x140606);
const rdL = new THREE.PointLight(0xff4a1a, 0, 6, 1.5); scene.add(rdL);
const gnL = new THREE.PointLight(0x7ad81a, 0, 6, 1.5); scene.add(gnL);
const T = {};
T.lid = imgTex('prodraw'); T.lid.repeat.set(.92, .92); T.lid.offset.set(.037, .045);
T.ext = tex(512, 512, (g) => { g.fillStyle = '#050805'; g.fillRect(0, 0, 512, 512); const gr = g.createRadialGradient(256, 256, 170, 256, 256, 256); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.75, 'rgba(90,190,20,.5)'); gr.addColorStop(1, 'rgba(170,255,60,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#eaffc8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 96px sans-serif'; g.fillText('POUCHER', 256, 230); g.fillStyle = '#b8f060'; g.font = 'bold 44px sans-serif'; g.fillText('EXTREME', 256, 300);
  g.fillStyle = '#5aa81a'; g.fillRect(166, 340, 180, 64); g.fillStyle = '#fff'; g.font = 'bold 44px sans-serif'; g.fillText('333', 256, 374); });
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
T.can = tex(512, 256, (g) => { g.fillStyle = '#c8101a'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#fff'; g.lineWidth = 14; g.beginPath(); for (let x = 0; x <= 512; x += 8) g.lineTo(x, 170 + Math.sin(x / 512 * Math.PI * 4) * 18); g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COLA', 128, 100); g.fillText('COLA', 384, 100); g.font = 'bold 26px sans-serif'; g.fillText('330 ml', 128, 220); g.fillText('330 ml', 384, 220); });
T.lcd = tex(256, 96, (g) => { g.fillStyle = '#9ad87a'; g.fillRect(0, 0, 256, 96); }); const lcdCv = T.lcd.image; let lcdLast = '';
function drawLcd(s) { if (s === lcdLast) return; lcdLast = s; const g = lcdCv.getContext('2d'); g.fillStyle = '#9ad87a'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#10200c'; g.font = 'bold 66px monospace'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(s, 200, 50); g.font = 'bold 36px monospace'; g.fillText('g', 240, 58); T.lcd.needsUpdate = true; }
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), ext: std({ map: T.ext, roughness: .3 }), tray: std({ color: 0x141014, roughness: .6 }), pouch: std({ color: 0xf8f4ee, roughness: .85 }),
  glow: basicM({ color: 0xff4a1a, transparent: true, opacity: 0, depthWrite: false }), glowG: basicM({ color: 0x7ad81a, transparent: true, opacity: 0, depthWrite: false }),
  barR: std({ color: 0xff4a1a, roughness: .2, emissive: 0xd02a00, emissiveIntensity: .35 }), barG: std({ color: 0x5ab81a, roughness: .2, emissive: 0x3a9a0a, emissiveIntensity: .35 }), seg: basicM({ color: 0xffffff }),
  steel: std({ color: 0xd8dce4, roughness: .2, metalness: .9 }), lcd: basicM({ map: T.lcd }), ped: std({ color: 0x2a1a16, roughness: .3, metalness: .5 }),
  can: std({ map: T.can, roughness: .25, metalness: .55 }), alu: std({ color: 0xd0d4dc, roughness: .2, metalness: .95 }),
  glass: glassM({ opacity: .2 }), glassE: std({ color: 0xe8f0ff, roughness: .05, transparent: true, opacity: .4 }), cola: std({ color: 0x3a1206, roughness: .15, transparent: true, opacity: .92 }), foam: std({ color: 0xe8d8c0, roughness: .8 }),
  ice: std({ color: 0xe0f4ff, roughness: .05, transparent: true, opacity: .55 }), bub: basicM({ color: 0xffd8b0, transparent: true, opacity: .7 }),
  bglass: glassM({ color: 0x9ad8b0, opacity: .3 }), cap: std({ color: 0xc8101a, roughness: .3, metalness: .6 }),
  coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }), motes: basicM({ color: 0xff8a4a }),
};
function tinM(parent, lidM = M.lid, glowM = M.glow) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), lidM, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, glowM, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
const pouchG = (parent, s = 1) => { const g = grp(parent); rbox(g, .13, .022, .052, .011, M.pouch); g.scale.setScalar(s); return g; };
function colaCan(parent, s = 1) { const g = grp(parent); cyl(g, .1, .1, .3, M.can, 0, .17, 0, 48); lathe(g, [[0, .32], [.085, .32], [.1, .3], [.1, .02], [.085, 0], [0, 0]], M.alu, 0, 0, 0, 48).scale.set(1.001, 1, 1.001);
  const top = cyl(g, .086, .086, .006, M.alu, 0, .323, 0, 40); const tab = tor(g, .022, .005, M.alu, .03, .328, 0); tab.rotation.x = Math.PI / 2; tab.scale.set(1.4, 1, 1); g.scale.setScalar(s); return g; }
// ---- x=0 intro tin (lid close-up)
const INTRO = tinM(scene); INTRO.ps.forEach(p => p.visible = false);
// ---- x=20 digital scale + pouch
const SCL = grp(scene, 20, 0, 0); rbox(SCL, .9, .08, .62, .03, M.steel, 0, .04, 0); rbox(SCL, .7, .012, .46, .006, std({ color: 0x1a1a1e, roughness: .3, metalness: .4 }), 0, .085, -.02); const disp = mesh(SCL, new THREE.PlaneGeometry(.3, .11), M.lcd, 0, .045, .312);
const sP = pouchG(scene, 3.2);
// ---- x=30 pouch vs 2 cans
const CMP = grp(scene, 30, 0, 0); cyl(CMP, .2, .22, .2, M.ped, -.45, .1, 0, 48); const cP = pouchG(CMP, 2.6); const cans = [0, 1].map(() => colaCan(CMP, 1.15));
const eq = [0, 1].map(i => rbox(CMP, .14, .022, .022, .01, std({ color: 0xffd400, roughness: .3, emissive: 0x806000 }), -.12, .4 + (i ? .03 : -.03), 0));
// ---- x=40 glass of cola (bubbles, ice) + dry pouch
const GL = grp(scene, 40, 0, 0); const GH = .5;
lathe(GL, [[0, .0], [.15, 0], [.17, GH], [.162, GH], [.142, .012], [0, .012]], M.glass, 0, 0, 0, 64); const rimG = tor(GL, .166, .004, M.glassE, 0, GH, 0); rimG.rotation.x = Math.PI / 2;
const liq = lathe(GL, [[0, .014], [.14, .014], [.155, .4], [0, .4]], M.cola, 0, 0, 0, 64); const foamT = cyl(GL, .156, .156, .012, M.foam, 0, .405, 0, 48);
const ices = [0, 1, 2].map(i => { const c = rbox(GL, .09, .09, .09, .018, M.ice, Math.cos(i * 2.1) * .06, .38 + (i % 2) * .03, Math.sin(i * 2.1) * .06); c.rotation.set(i, i * .7, .3); return c; });
const bubs = partSet(40, new THREE.SphereGeometry(.007, 8, 6), M.bub); const gP = pouchG(scene, 2.4);
// ---- x=50 bars 111 vs 333
const BC = grp(scene, 50, 0, 0); const BH = 1.2;
const tL = tinM(BC); tL.position.set(-.42, 0, .55); tL.scale.setScalar(.55); tL.ps.forEach(p => p.visible = false); const tX = tinM(BC, M.ext, M.glowG); tX.position.set(.42, 0, .55); tX.scale.setScalar(.55); tX.ps.forEach(p => p.visible = false);
const barL = rbox(BC, .36, 1, .36, .04, M.barR, -.42, 0, 0), barX = rbox(BC, .36, 1, .36, .04, M.barG, .42, 0, 0);
const segs = [1, 2].map(i => box(BC, .4, .012, .4, M.seg, .42, BH * i / 3, 0));
// ---- x=60 two tins + coin; x=70 hero; x=80 can vs glass bottle
const TW = grp(scene, 60, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const HERO = tinM(scene); HERO.position.set(70, 0, 0); HERO.ps.forEach(p => p.visible = false);
const VS = grp(scene, 80, 0, 0); const vCan = colaCan(VS, 2.0); vCan.position.set(-.42, 0, 0);
const BOT = grp(VS, .42, 0, 0); const bp = [[0, 0], [.1, 0], [.112, .02], [.112, .34], [.1, .42], [.05, .56], [.04, .7], [.046, .72], [.04, .74], [0, .74]];
lathe(BOT, bp, M.bglass, 0, 0, 0, 48); lathe(BOT, [[0, .015], [.102, .015], [.102, .34], [.09, .42], [.044, .55], [0, .55]], M.cola, 0, 0, 0, 48); cyl(BOT, .045, .045, .03, M.cap, 0, .755, 0, 24);
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), M.motes); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [INTRO, SCL, sP, CMP, GL, gP, BC, TW, coin, HERO, VS].forEach(o => o.visible = false); [bubs, motes, conf].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; M.glowG.opacity = 0; rdL.intensity = 0; gnL.intensity = 0; scene.background.set(0x140606);
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });

  if (t < 7.35) { // intro tin -> lid top view (111 mg/g)
    INTRO.visible = true; keyAt(0); M.glow.opacity = .6 + .3 * Math.sin(t * 3); rdL.intensity = 2.2; rdL.position.set(0, .6, .8); moteFx(0, .2, 0, .6);
    INTRO.rotation.y = -.5 + t * .12; INTRO.position.y = .05 + Math.sin(t * 1.5) * .02; INTRO.rotation.z = t > 1.2 && t < 1.6 ? Math.sin((t - 1.2) * 40) * .02 : 0;
    const c = eio(k(4.2, 5.4)); setCam([lerp(.15, 0, c), lerp(1.4, 2.05, c), lerp(2.0, .36, c)], [0, .08, 0], 38);
  } else if (t < 14.0) { // scale: 0,6 g
    SCL.visible = sP.visible = true; keyAt(20, .2); rdL.intensity = 1.6; rdL.position.set(20.3, .7, .8);
    const d = k(8.1, 8.55); const land = d >= 1; const bnc = land ? Math.abs(Math.sin((t - 8.55) * 12)) * .03 * Math.max(0, 1 - (t - 8.55) * 2.5) : 0;
    sP.position.set(20, lerp(1.4, .1, d * d) + bnc, -.02); sP.rotation.set(0, .4 + (1 - d) * 2.5, (1 - d) * .6);
    drawLcd(t < 8.55 ? '0.0' : (t < 8.9 ? (Math.min(.6, (t - 8.55) * 2)).toFixed(1) : '0.6'));
    const c = eio(k(7.35, 14.0)); setCam([20 + lerp(.3, -.08, c), lerp(1.25, 1.15, c), lerp(2.45, 2.25, c)], [20, -.08, 0], 40);
  } else if (t < 22.5) { // pouch vs 2 cans
    CMP.visible = true; keyAt(30, .3); rdL.intensity = 1.4; rdL.position.set(30, .9, 1);
    cP.position.set(-.45, .23 + Math.sin(t * 1.4) * .02, 0); cP.rotation.set(.35, -.4 + t * .2, .1);
    cans.forEach((cn, j) => { const a = eo(k(j ? 20.9 : 15.3, (j ? 20.9 : 15.3) + .4)); cn.visible = a > 0; cn.scale.setScalar(1.15 * a + .001); cn.position.set(j ? .5 : .2, (1 - a) * .3, 0); cn.rotation.y = (1 - a) * 3 - 1.57; });
    eq.forEach(e => e.visible = t > 18.6); moteFx(30, .3, 0, .9);
    const c = eio(k(14.0, 22.5)); setCam([30 + lerp(-.1, .02, c), lerp(1.1, 1.05, c), lerp(3.6, 3.7, c)], [30 + lerp(-.08, .02, c), .25, 0], 40);
  } else if (t < 27.0) { // glass: bez gazu, bez lodu, bez lepiacych rak
    GL.visible = gP.visible = true; keyAt(40, .3); scene.background.set(0x160806); rdL.intensity = 1.3; rdL.position.set(40.2, .8, .8);
    const gas = t < 24.15; bubs.forEach(b => { const u = b.userData; b.visible = gas; const ph = (t * .6 + u.o) % 1; b.position.set(40 + Math.cos(u.a) * .12 * u.r, .03 + ph * .37, Math.sin(u.a) * .12 * u.r); });
    ices.forEach((c, i) => { const a = 1 - eo(k(24.95 + i * .1, 25.25 + i * .1)); c.visible = a > .01; c.scale.setScalar(a); c.position.y = .38 + (i % 2) * .03 + Math.sin(t * 2 + i) * .008; });
    foamT.visible = gas; const sw = t > 25.7 ? eo(k(25.7, 26.4)) : 0; GL.rotation.z = 0; GL.position.x = 40 - .2 - sw * .1;
    gP.position.set(40.32, .1 + Math.sin(t * 1.4) * .02 + sw * .15, .1); gP.rotation.set(.3, -.6 + t * .3, .1); if (t > 25.7) moteFx(40.32, .2, .1, .3);
    const c = eio(k(22.5, 27.0)); setCam([40 + lerp(.04, .08, c), lerp(.85, .8, c), lerp(2.5, 2.35, c)], [40.04, .22, 0], 40);
  } else if (t < 30.4) { // light 111 vs extreme 333
    BC.visible = true; keyAt(50, .5); rdL.intensity = 1.6; rdL.position.set(49.3, 1.0, 1.0); gnL.intensity = t > 28.5 ? 1.6 : 0; gnL.position.set(50.7, 1.2, 1.0); M.glow.opacity = .7; M.glowG.opacity = t > 28.5 ? .7 : 0;
    const hl = Math.max(.001, BH / 3 * eo(k(27.2, 28.1))), hx = Math.max(.001, BH * eo(k(28.6, 29.5))); barL.scale.y = hl; barL.position.y = hl / 2; barX.scale.y = hx; barX.position.y = hx / 2; barL.visible = hl > .002; barX.visible = hx > .002 && t > 28.5; tX.visible = t > 28.5;
    segs.forEach((s, i) => { const a = eo(k(29.6 + i * .2, 29.9 + i * .2)); s.visible = a > 0; s.scale.set(a, 1, a); });
    const c = eio(k(27.0, 30.4)); setCam([50 + lerp(-.2, .03, c), 1.15, lerp(4.1, 4.3, c)], [50, .55, .2], 40);
  } else if (t < 32.8) { // 2 puszki = 10% taniej
    TW.visible = true; keyAt(60, .2); rdL.intensity = .8; rdL.position.set(60, .3, 1.2); M.glow.opacity = .6;
    [tA, tB].forEach((tt, j) => { const a = eio(k(30.45 + j * .25, 30.95 + j * .25)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a; tt.ps.forEach(p => p.visible = a > .9); });
    coin.visible = t > 31.3; const d = k(31.35, 31.85); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 31.85) * 7)) * .05 * Math.max(0, 1 - (t - 31.85) * 1.5);
    coin.position.set(60, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15);
    conf.forEach(p => { const u = p.userData; p.visible = t > 31.7; const tt = t - 31.7; p.position.set(60 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(30.4, 32.8)); setCam([60, lerp(2.5, 2.35, c), lerp(3.4, 3.2, c)], [60, .3, .05], 40);
  } else if (t < 36.0) { // warning hero
    HERO.visible = true; HERO.rotation.y = (t - 32.8) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); rdL.intensity = 2.5; rdL.position.set(70, .6, .7); moteFx(70, .2, 0, .6); keyAt(70);
    const c = eio(k(32.8, 36.0)); setCam([70 + lerp(.1, 0, c), lerp(1.3, 1.4, c), lerp(1.5, 1.3, c)], [70, .1, 0], 38);
  } else { // puszka vs szklo + CTA backdrop
    VS.visible = true; keyAt(80, .4); rdL.intensity = 1.8; rdL.position.set(79.5, .9, .9); gnL.intensity = 1.2; gnL.position.set(80.5, .9, .9);
    const a = eo(k(36.1, 36.6)), b = eo(k(36.4, 36.9)); vCan.scale.setScalar(2.0 * a + .001); BOT.scale.setScalar(b + .001); vCan.rotation.y = -1.57 + Math.sin(t * .6) * .4; BOT.rotation.y = -t * .3;
    vCan.position.y = Math.sin(t * 1.5) * .02; BOT.position.y = Math.sin(t * 1.5 + 2) * .02; moteFx(80, .4, 0, .9);
    const c = eio(k(36.0, 46.6)); setCam([80, lerp(.85, .9, c), lerp(3.6, 3.4, c)], [80, .42, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tq', .2, 3.4); tag('tlic', 3.5, 4.3); tag('t111', 5.3, 7.35);
  tag('t06', 8.7, 14.0); tag('tmul', 10.4, 14.0); tag('t66', 12.0, 14.0);
  tag('tpor', 14.1, 18.4); callout('cp', t > 14.3 && t < 22.5 ? rg(t, 14.3, 14.7) : 0, vtx.set(29.55, .3, 0), -10, -260);
  callout('c1', t > 16.3 && t < 22.5 ? rg(t, 16.3, 16.7) : 0, vtx.set(30.2, .38, 0), -40, -300); callout('c2', t > 21.2 && t < 22.5 ? rg(t, 21.2, 21.6) : 0, vtx.set(30.5, .38, 0), -60, -180);
  tag('t2c', 18.5, 22.5);
  tag('tsm', 22.6, 27.0); tag('tgaz', 24.1, 27.0); tag('tlod', 24.9, 27.0); tag('trak', 25.7, 27.0);
  tag('tlig', 27.1, 30.4); tag('text', 28.6, 30.4); tag('t3x', 29.6, 30.4);
  tag('t2p', 30.5, 32.8); tag('tkup', 31.4, 32.8);
  show('twarn', t > 32.85 && t < 36.0 ? pop(32.85) : 0, 0, 1);
  tag('tq2', 36.1, 38.2); tag('vl', 38.3, 42.1); tag('vv', 38.6, 42.1); tag('vx', 39.0, 42.1); tag('tkom', 40.8, 42.1);
  const cta = rg(t, 42.1, 42.5); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(42.16); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 42.7 ? 1 : 0)));
  const c3 = pop(42.4); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(42.6), 0, 1);
  captions(t);
}
