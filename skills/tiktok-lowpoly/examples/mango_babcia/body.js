// ================= POUCHER MANGO LIGHT (low-poly): babcia pierwszy raz kroi mango =================
seed = 5151;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x120c06); scene.fog = new THREE.Fog(0x120c06, 7, 16);
const hemi = new THREE.HemisphereLight(0xfff0d8, 0x2a2010, .7); scene.add(hemi);
const keyL = new THREE.SpotLight(0xfff0d0, 7, 10, .85, .5, 1.1); keyL.position.set(0, 3.2, 1.0); keyL.target.position.set(0, .8, -.3); scene.add(keyL, keyL.target);
keyL.castShadow = true; keyL.shadow.mapSize.set(512, 512); keyL.shadow.bias = -.002;
const winL = new THREE.DirectionalLight(0xb8d0ff, .5); winL.position.set(-4, 3, 2); scene.add(winL);
const fillL = new THREE.PointLight(0xffc88a, 1.2, 4, 1.2); fillL.position.set(1.6, 1.8, 1.6); scene.add(fillL);
const heroL = new THREE.PointLight(0xffa21a, 0, 2.4, 1.3); scene.add(heroL);
const T = {};
T.wall = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xe8dcb8, .03); for (let i = 2; i < 16; i += 6) px(g, i, 3, '#c8a86a', 2, 2); for (let i = 5; i < 16; i += 6) px(g, i, 11, '#c8a86a', 2, 2); }, true);
T.floor = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, ((x >> 2) + (y >> 3)) % 2 ? '#8a5a2a' : '#7a4a20'); }, true);
T.cloth = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, ((x >> 2) + (y >> 2)) % 2 ? '#f8f4e8' : '#c83a3a'); }, true);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#0a0806', 64, 64); g.strokeStyle = '#ff9a1a'; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 29, 0, 7); g.stroke(); g.strokeStyle = '#6ac83a'; g.lineWidth = 1; g.beginPath(); g.arc(32, 32, 25, 0, 7); g.stroke();
  ptext(g, 'ML', 32, 13, 8, '#ffffff'); ptext(g, 'POUCHER', 32, 24, 11, '#ffffff'); ptext(g, 'MANGO', 32, 34, 8, '#ffb21a'); px(g, 21, 39, '#5a5aff', 22, 7); ptext(g, 'LIGHT', 32, 43, 6, '#ffffff'); px(g, 20, 48, '#e8601a', 24, 8); ptext(g, '111', 32, 52, 7, '#ffffff'); }, false);
T.side = tex(32, 8, (g) => { px(g, 0, 0, '#0a0806', 32, 8); px(g, 0, 0, '#ff9a1a', 32, 1); px(g, 0, 7, '#6ac83a', 32, 1); ptext(g, 'POUCHER', 16, 4, 6, '#ffb21a'); }, true);
T.coin = tex(32, 32, (g) => { px(g, 0, 0, '#ffd400', 32, 32); px(g, 2, 2, '#e0a800', 28, 1); px(g, 2, 29, '#e0a800', 28, 1); ptext(g, '-10%', 16, 16, 11, '#111111'); }, false);
T.marg = tex(32, 16, (g) => { px(g, 0, 0, '#ffe85a', 32, 16); px(g, 0, 0, '#2a8a3a', 32, 4); ptext(g, 'MARGARYNA', 16, 9, 4, '#2a6a1a'); ptext(g, 'LIGHT', 16, 13, 4, '#e81a1a'); }, false);
const M = {
  wall: lam({ map: T.wall }), floor: lam({ map: T.floor }), cloth: lam({ map: T.cloth }), wood: lam({ color: 0x7a4a1a }), woodD: lam({ color: 0x4a2a10 }), glassC: lam({ color: 0xd8e8f0, transparent: true, opacity: .5 }), cream: lam({ color: 0xfff8e8 }),
  mango: lam({ color: 0xff9a1a }), mangoR: lam({ color: 0xe8401a }), mangoG: lam({ color: 0x8ac83a }), flesh: lam({ color: 0xffb81a }), pit: lam({ color: 0xe8dcb0 }), juice: basic({ color: 0xffa81a }),
  steel: lam({ color: 0xd0d4dc }), handle: lam({ color: 0x3a2a1a }), por: lam({ color: 0xf8f6f0 }), plate: lam({ color: 0x3a6ac8 }),
  black: lam({ color: 0x0a0806 }), lid: lam({ map: T.lid }), side: lam({ map: T.side }), pouch: lam({ color: 0xf8f6f0 }), coin: lam({ map: T.coin }), coinE: lam({ color: 0xe0a800 }), marg: lam({ map: T.marg }), margS: lam({ color: 0xffe85a }),
};
function mango(p, s = 1) { const g = grp(p); const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.07, 1), M.mango); b.scale.set(1.0, 1.35, .8); g.add(b); const r = new THREE.Mesh(new THREE.IcosahedronGeometry(.055, 0), M.mangoR); r.position.set(.02, .035, .01); g.add(r); box(g, .03, .03, .03, M.mangoG, -.03, -.06, 0); box(g, .012, .03, .012, M.woodD, 0, .1, 0); g.scale.setScalar(s); return g; }
function tin(p, s = 1) { const g = grp(p); cyl(g, .16, .16, .045, 14, M.side, 0, .0225, 0); g.lid = grp(g, 0, .045, 0); const L = new THREE.Mesh(new THREE.CylinderGeometry(.163, .163, .02, 14), [M.black, M.lid, M.black]); L.position.set(0, .01, 0); g.lid.add(L);
  g.ps = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; const q = box(g, .06, .012, .025, M.pouch, Math.cos(a) * .1, .05, Math.sin(a) * .1); q.rotation.y = -a; q.visible = false; g.ps.push(q); } g.scale.setScalar(s); return g; }
// ---- kitchen
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 8), 8, 8), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -.002, 1); scene.add(fl);
const bw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(7, 4), 7, 4), M.wall); bw.position.set(0, 2, -2.0); scene.add(bw);
for (const sx of [-1, 1]) { const w = new THREE.Mesh(uvs(new THREE.PlaneGeometry(6, 4), 6, 4), M.wall); w.position.set(sx * 2.6, 2, 1); w.rotation.y = -sx * Math.PI / 2; scene.add(w); }
box(scene, 5.2, .1, 6, M.cream, 0, 3.4, 1);
const kred = grp(scene, -1.1, 0, -1.7); box(kred, 1.2, .85, .5, M.wood, 0, .425, 0); box(kred, 1.24, .04, .54, M.woodD, 0, .87, 0); box(kred, 1.2, .9, .3, M.wood, 0, 1.6, -.1); box(kred, 1.1, .75, .02, M.glassC, 0, 1.6, .06); box(kred, 1.24, .05, .36, M.woodD, 0, 2.07, -.1);
for (let i = 0; i < 4; i++) cyl(kred, .07, .05, .03, 10, M.plate, -.4 + i * .27, 1.3, -.05).rotation.x = 1.3;
const KX = -1.1 + .35, KY = .89, KZ = -1.6; // tin spot on kredens
const table = grp(scene); box(table, 1.8, .05, .9, M.wood, 0, .74, 0); for (const [x, z] of [[-.82, -.38], [.82, -.38], [-.82, .38], [.82, .38]]) box(table, .07, .72, .07, M.woodD, x, .36, z); box(table, 1.9, .012, 1.0, M.cloth, 0, .772, 0);
const TY = .78; const board = box(scene, .4, .02, .26, M.wood, 0, TY + .01, .1);
const mBig = mango(scene, 1.0); const knife = grp(scene); box(knife, .2, .01, .035, M.steel, .1, 0, 0); box(knife, .1, .02, .03, M.handle, -.05, 0, 0);
const halves = [0, 1].map(j => { const g = grp(scene); const h = new THREE.Mesh(new THREE.IcosahedronGeometry(.07, 1), M.mango); h.scale.set(.5, 1.35, .8); h.position.x = (j ? 1 : -1) * .02; g.add(h); box(g, .01, .17, .1, M.flesh, 0, 0, 0); g.visible = false; return g; });
const pit = new THREE.Mesh(new THREE.IcosahedronGeometry(.07, 1), M.pit); pit.scale.set(.35, 1.4, 1.0); scene.add(pit);
const splats = []; for (let i = 0; i < 16; i++) { const s = box(scene, .06 + rnd() * .08, .06 + rnd() * .08, .01, M.juice); s.userData = { x: (rnd() - .5) * 3.6, y: .6 + rnd() * 1.8, w: rnd() < .5 }; s.visible = false; splats.push(s); }
const drops = []; for (let i = 0; i < 14; i++) { const d = box(scene, .02, .02, .02, M.juice); d.userData = { a: rnd() * 6.28, o: rnd() }; d.visible = false; drops.push(d); }
const marg = grp(scene); box(marg, .26, .1, .16, M.margS, 0, .05, 0); const mf = new THREE.Mesh(new THREE.PlaneGeometry(.26, .1), M.marg); mf.position.set(0, .05, .081); marg.add(mf);
const tin1 = tin(scene), tin2 = tin(scene);
const coin = grp(scene); const cc = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .02, 14), [M.coinE, M.coin, M.coin]); cc.rotation.x = Math.PI / 2; coin.add(cc);
const glow = sparkleSet(16, 0xffa21a), hearts = sparkleSet(10, 0xffe01a), stars = sparkleSet(12, 0xffffff);
const dice = []; for (let i = 0; i < 9; i++) { const c = box(scene, .035, .035, .035, M.flesh); c.visible = false; dice.push(c); }
// ---- people
const babcia = person({ shirt: 0x8a4a8a, hair: 0xd8d8d8, skin: 0xf0c4a0, pants: 0x3a3a4a }); box(babcia.head, .18, .14, .14, lam({ color: 0xd8d8d8 }), 0, .4, -.12); box(babcia.g, .34, .5, .02, lam({ color: 0xf8f0e0 }), 0, .85, .12);
const ja = person({ shirt: 0xff8a1a, hair: 0x2a1a12, cap: 0x1a1a1e, skin: 0xe8b48a });
const PP = [babcia, ja]; PP.forEach(P => scene.add(P.g));
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function stand(P, x, z, ry = 0) { resetPose(P); P.g.visible = true; P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function chestHold(P, k) { P.shR.rotation.x = lerp(0, -1.1, k); P.elR.rotation.x = lerp(0, -1.1, k); P.shR.rotation.z = lerp(0, -.45, k); }
function both(P, k) { P.shR.rotation.x = P.shL.rotation.x = lerp(0, -1.1, k); P.elR.rotation.x = P.elL.rotation.x = lerp(0, -.9, k); P.shR.rotation.z = lerp(0, -.25, k); P.shL.rotation.z = lerp(0, .25, k); }
function holdObj(o, P, up = .03, fz = .05, side = 'R') { o.visible = true; P.g.updateMatrixWorld(true); const h = handPos(P, side); o.position.set(h.x, h.y + up, h.z + fz); return h; }

function renderAt(t) {
  seed = 11; const k = (a, b) => rg(t, a, b);
  PP.forEach(P => { P.g.visible = false; resetPose(P); P.setFace('n'); P.g.rotation.set(0, 0, 0); P.head.rotation.set(0, 0, 0); });
  [mBig, knife, pit, marg, tin1, tin2, coin, ...halves].forEach(o => o.visible = false); [splats, drops, dice].forEach(a => a.forEach(p => p.visible = false)); [glow, hearts, stars].forEach(a => a.forEach(p => p.visible = false));
  [tin1, tin2].forEach(o => { o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.lid.rotation.set(0, 0, 0); o.lid.position.set(0, .045, 0); o.ps.forEach(p => p.visible = false); }); heroL.intensity = 0; mBig.scale.setScalar(1);
  let shake = 0;
  const splatOn = (n) => splats.forEach((s, i) => { s.visible = i < n; if (s.userData.w) s.position.set(s.userData.x, s.userData.y, -1.98); else { s.position.set(-2.58, s.userData.y, s.userData.x * .5); s.rotation.y = Math.PI / 2; } });

  if (t < 3.7) { // przywiozlem babci mango
    stand(ja, .55, .45, -.6); ja.setFace('happy'); stand(babcia, -.45, .45, .6); babcia.setFace(t > 2.1 ? 'shock' : 'n');
    chestHold(ja, eo(k(.3, .7))); holdObj(mBig, ja, .02, .1); mBig.scale.setScalar(1.6); mBig.rotation.y = t; if (t > .8) sparkle(glow, t, mBig.position.x, mBig.position.y, mBig.position.z, .2);
    const c = eio(k(0, 3.7)); setCam([0, lerp(1.7, 1.6, c), lerp(3.6, 3.1, c)], [0, 1.25, .3], 52);
  } else if (t < 6.35) { // obraca jak granat
    stand(babcia, 0, .25); babcia.setFace('shock'); both(babcia, 1); babcia.g.updateMatrixWorld(true); const hl = handPos(babcia, 'L'), hr = handPos(babcia, 'R');
    mBig.visible = true; mBig.scale.setScalar(1.7); mBig.position.set((hl.x + hr.x) / 2, (hl.y + hr.y) / 2 + .06, (hl.z + hr.z) / 2 + .05); mBig.rotation.set(t * 3, t * 2, Math.sin(t * 4));
    babcia.head.rotation.z = Math.sin(t * 3) * .15;
    const c = eio(k(3.7, 6.35)); setCam([lerp(.3, .15, c), 1.55, lerp(2.2, 1.9, c)], [0, 1.3, .25], 50);
  } else if (t < 10.95) { // kroi jak ziemniaka -> pestka
    stand(babcia, 0, -.55); babcia.setFace(t > 9.3 ? 'shock' : 'n'); chestHold(babcia, 1); babcia.shR.rotation.x = -1.0 + Math.sin(t * 9) * .25 * (t < 8.6 ? 1 : 0);
    const kh = holdObj(knife, babcia, -.02, .05); knife.rotation.set(0, 1.4, Math.sin(t * 9) * .3 * (t < 8.6 ? 1 : 0));
    const cut = eio(k(8.6, 9.3));
    if (cut <= 0) { mBig.visible = true; mBig.scale.setScalar(1.6); mBig.position.set(0, TY + .12, .1); mBig.rotation.set(0, 0, 1.57); }
    else { halves.forEach((h, j) => { h.visible = true; h.scale.setScalar(1.6); h.position.set((j ? 1 : -1) * cut * .14, TY + .12, .1); h.rotation.set(0, 0, 1.57); }); pit.visible = true; pit.scale.set(.35 * 1.8, 1.4 * 1.8, 1.0 * 1.8); pit.position.set(0, TY + .13 + cut * .08, .1); pit.rotation.set(0, 0, 1.57); sparkle(stars, t, 0, TY + .3, .1, .2); }
    shake = t > 9.3 && t < 9.7 ? .01 : 0;
    const c = eio(k(6.35, 10.95)); setCam([lerp(.5, .2, c), lerp(1.65, 1.5, c), lerp(2.5, 1.8, c)], [0, lerp(1.25, 1.0, c), -.2], 50);
  } else if (t < 13.25) { // to oszustwo!
    stand(babcia, 0, -.55); babcia.setFace('angry'); babcia.shL.rotation.x = babcia.shR.rotation.x = -2.6; babcia.shL.rotation.z = .5; babcia.shR.rotation.z = -.5; holdObj(pit, babcia, .06, 0); pit.scale.set(.35 * 1.8, 1.4 * 1.8, 1.8); pit.rotation.set(0, t * 2, 0);
    halves.forEach((h, j) => { h.visible = true; h.scale.setScalar(1.6); h.position.set((j ? 1 : -1) * .2, TY + .12, .1); h.rotation.set(0, 0, 1.57); }); shake = .008;
    const c = eio(k(10.95, 13.25)); setCam([0, lerp(1.6, 1.7, c), lerp(2.4, 2.1, c)], [0, 1.45, -.4], 50);
  } else if (t < 16.85) { // pol godziny walki, kuchnia w soku
    stand(babcia, 0, -.55); babcia.setFace('angry'); babcia.shR.rotation.x = -1.4 + Math.sin(t * 14) * .5; babcia.shL.rotation.x = -1.2 + Math.cos(t * 12) * .4;
    mBig.visible = true; mBig.scale.setScalar(1.5); mBig.position.set(Math.sin(t * 7) * .1, TY + .14 + Math.abs(Math.sin(t * 9)) * .1, .1); mBig.rotation.set(t * 4, t * 3, 0);
    drops.forEach(d => { const u = d.userData; const ph = (t * 1.5 + u.o) % 1; d.visible = true; d.position.set(Math.cos(u.a) * ph * .9, TY + .2 + Math.sin(ph * Math.PI) * .5, .1 + Math.sin(u.a) * ph * .6); });
    splatOn(Math.floor(k(13.3, 16.0) * 16)); shake = .006;
    const c = eio(k(13.25, 16.85)); setCam([lerp(.2, .1, c), lerp(1.7, 1.9, c), lerp(2.6, 3.6, c)], [0, 1.1, -.6], 52);
  } else if (t < 22.2) { // Poucher Mango Light
    splatOn(16); stand(ja, .5, .45, -.3); ja.setFace('happy'); chestHold(ja, 1); holdObj(tin1, ja, -.38, .18); tin1.rotation.set(.55, 0, 0); heroL.intensity = 1.8; heroL.position.set(.5, 1.4, 1.3);
    stand(babcia, -.5, .4, .4); babcia.setFace(t > 18.5 ? 'happy' : 'tired'); if (t > 17.2) sparkle(glow, t, tin1.position.x, tin1.position.y + .1, tin1.position.z, .25);
    if (t > 20.3) { [0, 1].forEach(j => { const g = halves[j]; g.visible = true; g.scale.setScalar(1.4); g.position.set(-.25 + j * .25, TY + .12, .15); g.rotation.set(0, 0, 1.57); }); pit.visible = true; pit.scale.set(.6, 2.5, 1.8); pit.position.set(0, TY + .14, .15); knife.visible = true; knife.position.set(.25, TY + .03, .15);
      const xa = eo(k(20.4, 20.7)); [pit, knife].forEach(o => o.scale.multiplyScalar(1 - .999 * eo(k(21.2, 21.6)))); }
    const c = eio(k(16.85, 22.2)); setCam([0, lerp(1.7, 1.65, c), lerp(4.0, 3.8, c)], [0, 1.3, .3], 52);
  } else if (t < 26.4) { // babcia czyta: light -> jak margaryna
    splatOn(16); stand(babcia, 0, .3); babcia.setFace(t > 25.0 ? 'happy' : 'n'); chestHold(babcia, 1); holdObj(tin1, babcia, -.36, .18); tin1.rotation.set(.75, 0, 0); babcia.head.rotation.x = t < 24.9 ? .35 : 0;
    marg.visible = t > 25.2; marg.position.set(.35, TY, .1); marg.scale.setScalar(eo(k(25.2, 25.5)) * 1.3 + .001); if (t > 25.3) sparkle(stars, t, .35, TY + .2, .1, .2);
    const c = eio(k(22.2, 26.4)); setCam([lerp(.3, .2, c), lerp(1.7, 1.65, c), lerp(3.1, 2.9, c)], [.1, 1.3, .2], 50);
  } else if (t < 35.75) { // fakty: hero tin
    splatOn(16); heroL.intensity = 2.2; heroL.position.set(0, 1.3, .6); tin1.visible = true; tin1.position.set(0, TY + .05 + Math.sin(t * 1.5) * .01, .1); tin1.rotation.set(0, t * .35, 0); tin1.scale.setScalar(1.15);
    dice.forEach((d, i) => { d.visible = true; const a = i / 9 * 6.28 + t * .3; d.position.set(Math.cos(a) * .3, TY + .03 + Math.sin(t * 2 + i) * .02, .1 + Math.sin(a) * .22); d.rotation.y = a; });
    sparkle(glow, t, 0, TY + .2, .1, .35); const a = lerp(-.5, .5, eio(k(26.4, 35.75))); setCam([Math.sin(a) * .95, lerp(1.3, 1.2, k(26.4, 35.75)), .1 + Math.cos(a) * .95], [0, TY + .08, .1], 48);
  } else if (t < 41.9) { // 2 puszki -10%, druga na kredensie
    splatOn(16); stand(ja, .45, .3, -.2); ja.setFace('happy'); stand(babcia, -.45, .3, .3); babcia.setFace('happy');
    tin1.visible = tin2.visible = true; tin1.position.set(-.18, TY, .32); tin2.position.set(.18, TY, .32);
    const cp = k(36.5, 37.0); coin.visible = t > 36.45 && t < 38.2; coin.scale.setScalar(1.4); coin.position.set(0, lerp(2.0, 1.15, cp * cp) + (cp >= 1 ? Math.abs(Math.sin((t - 37.0) * 7)) * .04 * Math.max(0, 1 - (t - 37.0)) : 0), .75); coin.rotation.y = Math.sin(t * 2) * .4;
    if (t > 38.2) { chestHold(ja, eo(k(38.2, 38.55))); if (t > 38.5) { holdObj(tin2, ja, -.38, .18); tin2.rotation.set(.5, 0, 0); } }
    if (t > 39.2) { const w = eio(k(39.2, 40.2)); tin1.position.set(lerp(-.18, KX, w), lerp(TY, KY, w) + Math.sin(w * Math.PI) * .4, lerp(.1, KZ, w)); tin1.rotation.set(0, w * 3, 0); if (w >= 1) { heroL.intensity = 1.8; heroL.position.set(KX, 1.4, KZ + .5); sparkle(stars, t, KX, KY + .15, KZ, .25); } }
    const c = eio(k(35.75, 41.9)); if (t < 40.0) setCam([0, lerp(1.7, 1.65, c), lerp(3.9, 4.0, c)], [0, 1.25, .2], 52); else setCam([KX + .3, 1.35, KZ + 1.3], [KX, 1.05, KZ], 50);
  } else { // jez czy plasterki? + CTA
    splatOn(16); stand(babcia, 0, -.55); babcia.setFace('happy'); mBig.visible = true; mBig.scale.setScalar(1.6); mBig.position.set(-.2, TY + .12, .1); mBig.rotation.y = t;
    halves.forEach((h, j) => { h.visible = j === 1; h.scale.setScalar(1.6); h.position.set(.2, TY + .12, .1); h.rotation.set(0, t, 1.57); });
    dice.forEach((d, i) => { d.visible = true; d.position.set(-.2 + (i % 3 - 1) * .045, TY + .25 + Math.floor(i / 3) * .045, .2); });
    const c = eio(k(41.9, 49.6)); setCam([0, lerp(1.6, 1.65, c), lerp(2.5, 2.3, c)], [0, 1.2, -.25], 50);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('bm', .2, 3.7); P('pr', 2.1, 3.7); P('gr', 3.8, 6.35); P('zi', 6.5, 10.95); P('pe', 9.4, 10.95); P('os', 11.0, 13.25); P('ka', 12.4, 13.25);
  P('wa', 13.9, 16.85); P('so', 15.3, 16.85); P('pml', 18.1, 22.2); P('bez', 19.5, 22.2); P('li', 23.5, 26.4); P('ma', 25.3, 26.4);
  P('f1', 26.5, 30.1); P('f2', 28.0, 30.1); P('f3', 30.2, 35.75); P('f4', 32.5, 35.75); P('f5', 33.5, 35.75); P('f6', 34.6, 35.75);
  P('k2', 35.85, 41.9); P('dm', 38.2, 41.9); P('oz', 40.0, 41.9); P('je', 42.4, 47.12); P('vv', 44.6, 47.12); P('pl', 44.9, 47.12); P('kom', 45.9, 47.12);
  const cta = rg(t, 47.12, 47.52); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(47.2); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 47.7 ? 1 : 0)));
  const c3 = pop(47.45); show('kupcta', c3, 0, (.85 + .15 * c3)); show('warn', pop(47.65) * .95, 0, 1);
  captions(t);
}
