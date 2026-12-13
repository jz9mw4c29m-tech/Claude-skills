// ===== POUCHER BUBBLE GUM explainer (smooth 3D): jaki smak ma guma balonowa? mieszanka -> puszka -> fakty =====
seed = 93;
const S = studio(0x160614, 0x241020, 2.4); S.floor.scale.setScalar(4); scene.fog.color.set(0x160614);
const pkL = new THREE.PointLight(0xff5ab8, 0, 6, 1.5); scene.add(pkL);
const blL = new THREE.PointLight(0x3ab8ff, 0, 6, 1.5); scene.add(blL);
const T = {};
T.lid = tex(512, 512, (g) => { g.fillStyle = '#07050a'; g.fillRect(0, 0, 512, 512); const gr = g.createRadialGradient(256, 256, 160, 256, 256, 256); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.7, 'rgba(200,40,200,.45)'); gr.addColorStop(.9, 'rgba(60,180,255,.7)'); gr.addColorStop(1, 'rgba(255,90,220,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.fillText('CAFFEINE POUCHES', 256, 110); g.font = 'bold 70px sans-serif'; g.fillText('ML', 256, 170);
  g.font = 'bold 92px sans-serif'; g.fillStyle = '#ffe8ff'; g.fillText('POUCHER', 256, 265); g.fillStyle = '#ff8ae0'; g.font = 'bold 40px sans-serif'; g.fillText('BUBBLE GUM', 256, 325); g.fillStyle = '#ddd'; g.font = '24px sans-serif'; g.fillText('EXTREME STRENGTH', 256, 365);
  const lg = g.createLinearGradient(180, 0, 330, 0); lg.addColorStop(0, '#c84aff'); lg.addColorStop(1, '#3ab8ff'); g.fillStyle = lg; g.fillRect(176, 390, 160, 60); g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.fillText('333 MG/G', 256, 421); });
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x141014, roughness: .6 }), pouch: std({ color: 0xf8f4ee, roughness: .85 }),
  glow: basicM({ color: 0xff5ab8, transparent: true, opacity: 0, depthWrite: false }),
  gum: std({ color: 0xff7ac8, roughness: .15, transparent: true, opacity: .55, depthWrite: false }), gumS: std({ color: 0xff8ad0, roughness: .35 }), gumC: std({ color: 0xffa8dc, roughness: .5 }),
  banana: std({ color: 0xffd83a, roughness: .5 }), banEnd: std({ color: 0x5a3a1a, roughness: .6 }), straw: std({ color: 0xe8203a, roughness: .35 }), seed: std({ color: 0xffe08a, roughness: .4 }), leaf: std({ color: 0x2f9a4a, roughness: .5 }),
  cherry: std({ color: 0xa0081a, roughness: .2 }), stem: std({ color: 0x4a6a1a, roughness: .6 }), van: std({ color: 0x3a2010, roughness: .6 }), vanF: std({ color: 0xfff4d8, roughness: .5 }),
  red: std({ color: 0xff2030, roughness: .3, emissive: 0x600008 }), lock: std({ color: 0xe8b84a, roughness: .25, metalness: .85 }), lockB: std({ color: 0xc8ccd4, roughness: .2, metalness: .9 }),
  coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }), motes: basicM({ color: 0xff9ad8 }), crown: std({ color: 0xffc81a, roughness: .2, metalness: .8 }),
};
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
const pouchG = (s = 1) => { const g = grp(scene); rbox(g, .13, .022, .052, .011, M.pouch); g.scale.setScalar(s); return g; };
function banana(p) { const g = grp(p); for (let i = 0; i < 7; i++) { const a = (i - 3) * .22; const s = cap(g, .045, .05, M.banana, Math.sin(a) * .3, -Math.cos(a) * .3 + .3, 0); s.rotation.z = a + Math.PI / 2; } cyl(g, .02, .025, .05, M.banEnd, -.2, .08, 0); return g; }
function straw(p) { const g = grp(p); const b = sph(g, .1, M.straw, 0, 0, 0, 24); b.scale.set(1, 1.15, 1); for (let i = 0; i < 14; i++) { const a = i * 2.4, y = -.07 + (i / 14) * .14; sph(g, .008, M.seed, Math.cos(a) * .095 * Math.cos(y * 4), y, Math.sin(a) * .095 * Math.cos(y * 4), 6); }
  for (let i = 0; i < 5; i++) { const l = sph(g, .04, M.leaf, Math.cos(i * 1.26) * .04, .11, Math.sin(i * 1.26) * .04, 8); l.scale.set(1.4, .25, .6); l.rotation.y = i * 1.26; } return g; }
function cherry(p) { const g = grp(p); sph(g, .07, M.cherry, -.05, 0, 0, 20); sph(g, .07, M.cherry, .06, -.01, .02, 20); const s1 = cyl(g, .005, .005, .2, M.stem, -.02, .1, 0, 6); s1.rotation.z = -.3; const s2 = cyl(g, .005, .005, .2, M.stem, .03, .1, 0, 6); s2.rotation.z = .25; return g; }
function vanilla(p) { const g = grp(p); for (let i = 0; i < 2; i++) { const v = cyl(g, .012, .012, .45, M.van, i * .03, 0, 0, 8); v.rotation.z = .5 + i * .15; } const f = grp(g, .12, .12, 0); for (let i = 0; i < 5; i++) { const pt = sph(f, .045, M.vanF, Math.cos(i * 1.26) * .04, 0, Math.sin(i * 1.26) * .04, 10); pt.scale.set(1.3, .3, .7); pt.rotation.y = i * 1.26; } sph(f, .015, M.banana, 0, .01, 0, 8); return g; }
// ---- x=0 big bubble + strawberry/banana with X
const BUB = grp(scene, 0, 0, 0); const bubble = sph(BUB, .4, M.gum, 0, .6, 0, 48); const gum0 = sph(BUB, .12, M.gumS, 0, .6, 0, 32);
const fS = straw(scene), fB = banana(scene), fC = cherry(scene), fV = vanilla(scene);
const xs = [0, 1].map(() => { const g = grp(scene); const a = rbox(g, .32, .05, .05, .02, M.red); a.rotation.z = .785; const b = rbox(g, .32, .05, .05, .02, M.red); b.rotation.z = -.785; return g; });
const lock = grp(scene); rbox(lock, .3, .24, .1, .03, M.lock, 0, 0, 0); const sh_ = tor(lock, .09, .022, M.lockB, 0, .14, 0, Math.PI); sh_.rotation.z = 0; cyl(lock, .025, .025, .11, M.black, 0, -.01, .0, 16).rotation.x = Math.PI / 2;
// ---- tins / pouch
const HT = tinM(scene); const P1 = pouchG(4.2); const TW = grp(scene, 60, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const crown = grp(scene); cyl(crown, .14, .14, .07, M.crown, 0, 0, 0, 24); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; const sp = cyl(crown, 0, .03, .09, M.crown, Math.cos(a) * .13, .075, Math.sin(a) * .13, 8); }
const gumBits = []; for (let i = 0; i < 6; i++) { const b = rbox(scene, .12, .05, .08, .02, M.gumC, 0, 0, 0); gumBits.push(b); }
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), M.motes); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
const flow = partSet(50, new THREE.SphereGeometry(.012, 8, 6), basicM({ color: 0xff8ad0, transparent: true, opacity: .9 }));
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [BUB, fS, fB, fC, fV, ...xs, lock, HT, P1, TW, coin, crown, ...gumBits].forEach(o => o.visible = false); [motes, conf, flow].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; pkL.intensity = 0; blL.intensity = 0; scene.background.set(0x160614); M.gum.opacity = .55; HT.scale.setScalar(1); HT.rotation.set(0, 0, 0); HT.lid.position.set(0, .1, 0); HT.lid.rotation.set(0, 0, 0); HT.ps.forEach(p => { p.visible = false; p.scale.setScalar(1); });
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });

  if (t < 5.7) { // big bubble; nie truskawka, nie banan, mieszanka
    BUB.visible = true; keyAt(0, .5); pkL.intensity = 2.2; pkL.position.set(0, 1.0, 1.0); const g = eo(k(0, 2.2)); bubble.scale.setScalar(.3 + .7 * g + Math.sin(t * 3) * .02); moteFx(0, .5, 0, .8);
    fS.visible = t > 2.5; fS.position.set(-.33, .22 + Math.sin(t * 2) * .02, .3); fS.scale.setScalar(eo(k(2.5, 2.8))); fS.rotation.y = t;
    fB.visible = t > 3.6; fB.position.set(.33, .2 + Math.sin(t * 2 + 1) * .02, .3); fB.scale.setScalar(.6 * eo(k(3.6, 3.9))); fB.rotation.y = -t * .6;
    xs.forEach((x, i) => { const a = eo(k(3.0 + i * 1.1, 3.25 + i * 1.1)); x.visible = a > 0; x.scale.setScalar(a); x.position.set(i ? .33 : -.33, .25, .5); });
    const c = eio(k(0, 5.7)); setCam([lerp(.1, 0, c), lerp(.9, .8, c), lerp(3.1, 3.3, c)], [0, .5, 0], 40);
  } else if (t < 13.4) { // 4 nuty wpadaja do bańki; tajemnica
    BUB.visible = true; keyAt(0, .5); pkL.intensity = 2.0; pkL.position.set(0, 1.0, 1.0); bubble.scale.setScalar(1 + Math.sin(t * 3) * .02); moteFx(0, .5, 0, .8);
    const F = [[fB, 7.44, -.33, 1.12, .5], [fS, 8.0, .33, 1.12, .9], [fC, 8.88, -.34, .12, 1.0], [fV, 9.52, .34, .12, .8]];
    F.forEach(([f, t0, x, y, s]) => { const a = eo(k(t0 - .3, t0)); const d = eio(k(t0 + .8, t0 + 1.6)); f.visible = a > 0 && d < 1; f.position.set(lerp(x, 0, d), lerp(y, .6, d), lerp(.45, 0, d)); f.scale.setScalar(s * a * (1 - d * .8)); f.rotation.y = t * .8; });
    const inside = (k(8.2, 11.0)); gum0.scale.setScalar(1 + inside * 1.6); M.gum.opacity = .55 + inside * .15;
    lock.visible = t > 10.5; const la = eo(k(10.5, 10.9)); lock.position.set(0, .6 + (1 - la) * .8, .5); lock.scale.setScalar(la); lock.rotation.y = Math.sin(t * 2) * .2;
    const c = eio(k(5.7, 13.4)); setCam([lerp(0, .05, c), lerp(.8, .85, c), lerp(3.5, 3.6, c)], [0, .6, 0], 40);
  } else if (t < 18.0) { // smak -> puszka
    HT.visible = true; HT.position.set(20, 0, 0); keyAt(20); M.glow.opacity = .7; pkL.intensity = 2.2; pkL.position.set(20, .7, .8); blL.intensity = 1.2; blL.position.set(20.6, .6, .4);
    const sq = eio(k(13.4, 15.0)); BUB.visible = sq < 1; BUB.position.set(20, lerp(0, .3, sq), 0); bubble.scale.setScalar(lerp(.8, .05, sq)); gum0.scale.setScalar(lerp(1.8, .2, sq));
    HT.lid.position.set(0, .1 + (1 - eo(k(14.6, 15.2))) * .3, 0); HT.rotation.y = -.3 + (t - 13.4) * .15; moteFx(20, .2, 0, .6);
    const c = eio(k(13.4, 18.0)); setCam([20 + lerp(.2, 0, c), lerp(1.4, 1.3, c), lerp(1.9, 1.5, c)], [20, .15, 0], 38);
  } else if (t < 24.5) { // 333 mg/g -> ~200 mg w saszetce
    if (t < 21.3) { HT.visible = true; HT.position.set(20, 0, 0); keyAt(20); M.glow.opacity = .8; pkL.intensity = 2.4; pkL.position.set(20, .7, .7); HT.rotation.y = .2 + (t - 18) * .1; const c = eio(k(18.0, 21.3)); setCam([20, lerp(1.6, 1.95, c), lerp(1.2, .75, c)], [20, .1, 0], 38); }
    else { P1.visible = true; keyAt(30, .3); scene.background.set(0x1a0816); pkL.intensity = 2.4; pkL.position.set(30.4, .8, .8); P1.position.set(30, .35 + Math.sin(t * 1.4) * .03, 0); P1.rotation.set(.35 + Math.sin(t * .8) * .1, -.5 + (t - 21.3) * .25, .15); moteFx(30, .1, 0, .5);
      const c = eio(k(21.3, 24.5)); setCam([30 + lerp(.25, -.1, c), lerp(.95, .8, c), lerp(1.75, 1.45, c)], [30, .35, 0], 38); }
  } else if (t < 28.2) { // 20 saszetek, 0 nikotyny, 0 tytoniu
    HT.visible = true; HT.position.set(50, 0, 0); keyAt(50); M.glow.opacity = .7; pkL.intensity = 2; pkL.position.set(50, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(24.6 + i * .05, 24.85 + i * .05)); p.visible = a > 0; p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    const c = eio(k(24.5, 28.2)); setCam([50 + lerp(.12, -.05, c), lerp(1.95, 1.8, c), lerp(1.45, 1.3, c)], [50, .12, 0], 38);
  } else if (t < 31.1) { // ostrzezenie
    HT.visible = true; HT.position.set(70, 0, 0); HT.rotation.y = (t - 28.2) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); pkL.intensity = 2.5; pkL.position.set(70, .6, .7); moteFx(70, .2, 0, .6); keyAt(70);
    const c = eio(k(28.2, 31.1)); setCam([70 + lerp(.1, 0, c), lerp(1.3, 1.4, c), lerp(1.6, 1.4, c)], [70, .1, 0], 38);
  } else if (t < 33.5) { // 2 puszki -10%
    TW.visible = true; keyAt(60, .2); pkL.intensity = .8; pkL.position.set(60, .3, 1.2); M.glow.opacity = .6;
    [tA, tB].forEach((tt, j) => { const a = eio(k(31.15 + j * .25, 31.65 + j * .25)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a; tt.ps.forEach(p => p.visible = a > .9); });
    coin.visible = t > 32.0; const d = k(32.05, 32.55); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 32.55) * 7)) * .05 * Math.max(0, 1 - (t - 32.55) * 1.5);
    coin.position.set(60, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15);
    conf.forEach(p => { const u = p.userData; p.visible = t > 32.4; const tt = t - 32.4; p.position.set(60 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(31.1, 33.5)); setCam([60, lerp(2.7, 2.55, c), lerp(3.7, 3.5, c)], [60, .3, .05], 40);
  } else { // najlepszy smak czy przereklamowany? + CTA
    BUB.visible = true; BUB.position.set(80, 0, 0); bubble.scale.setScalar(.75 + Math.sin(t * 2.5) * .03); gum0.scale.setScalar(1); keyAt(80, .5); pkL.intensity = 2.2; pkL.position.set(80, 1.0, 1.0); blL.intensity = 1; blL.position.set(80.6, .5, .6);
    crown.visible = t > 35.6; const ca = eo(k(35.6, 36.0)); crown.position.set(80, .6 + .32 + (1 - ca) * .6, 0); crown.rotation.y = t; crown.scale.setScalar(ca);
    moteFx(80, .5, 0, .9); const c = eio(k(33.5, 43.6)); setCam([80, lerp(.85, .9, c), lerp(2.7, 2.5, c)], [80, .6, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tq', .2, 2.5); tag('tmix', 4.8, 7.2);
  const co = (id, t0, x, y) => callout(id, t > t0 && t < 13.4 ? rg(t, t0, t0 + .3) : 0, vtx.set(x, y, .45), 0, -90);
  if (t > 5.7) { co('cb', 7.4, -.33, 1.2); co('ct', 7.95, .33, 1.25); co('cw', 8.85, -.34, .26); co('cv', 9.5, .34, .26); } else ['cb', 'ct', 'cw', 'cv'].forEach(i => callout(i, 0, vtx, 0, 0));
  ['cb', 'ct', 'cw', 'cv'].forEach(i => { if (t > 10.4) callout(i, 0, vtx, 0, 0); });
  tag('ttaj', 10.6, 13.4);
  tag('tpbg', 15.2, 18.0); tag('tsas', 16.6, 18.0); tag('t333', 19.0, 24.5); tag('t200', 22.0, 24.5);
  tag('t20', 24.6, 28.2); tag('tnik', 26.4, 28.2); tag('ttyt', 27.4, 28.2);
  show('twarn', t > 28.25 && t < 31.1 ? pop(28.25) : 0, 0, 1); tag('t2p', 31.2, 33.5); tag('tkup', 32.1, 33.5);
  tag('tsz', 33.6, 39.2); tag('vl', 35.6, 39.2); tag('vv', 36.5, 39.2); tag('vx', 36.8, 39.2); tag('tkom', 38.0, 39.2);
  const cta = rg(t, 39.2, 39.6); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(39.26); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 39.8 ? 1 : 0)));
  const c3 = pop(39.5); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(39.7), 0, 1);
  captions(t);
}
