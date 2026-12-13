// ================= POUCHER CITRUS (low-poly): sąsiedzi z działek – team cytryna vs team limonka =================
seed = 3131;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x8ac8f0); scene.fog = new THREE.Fog(0x8ac8f0, 9, 22);
const hemi = new THREE.HemisphereLight(0xfff8e0, 0x4a6a2a, .8); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0c8, 1.6); sun.position.set(3, 6, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.002;
for (const k of ['left', 'bottom']) sun.shadow.camera[k] = -4; for (const k of ['right', 'top']) sun.shadow.camera[k] = 4; scene.add(sun);
const heroL = new THREE.PointLight(0xe8ff9a, 0, 2.4, 1.3); scene.add(heroL);
const T = {};
T.grass = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x5a9a3a, .12); for (let i = 0; i < 10; i++) px(g, (i * 7) % 16, (i * 5) % 16, '#7ab84a', 1, 2); }, true);
T.plank = tex(16, 32, (g) => { noise(g, 0, 0, 16, 32, 0xd8c8a0, .05); px(g, 0, 0, '#a89870', 1, 32); }, true);
T.shedA = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x3a7ab8, .05); for (let x = 0; x < 32; x += 4) px(g, x, 0, '#2a5a8a', 1, 32); px(g, 10, 12, '#f8f0d8', 12, 10); px(g, 15, 12, '#2a5a8a', 1, 10); }, false);
T.shedB = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0xb84a3a, .05); for (let x = 0; x < 32; x += 4) px(g, x, 0, '#8a2a1a', 1, 32); px(g, 10, 12, '#f8f0d8', 12, 10); px(g, 15, 12, '#8a2a1a', 1, 10); }, false);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#0a0a08', 64, 64); g.strokeStyle = '#8ae81a'; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 29, 0, 7); g.stroke(); g.strokeStyle = '#3a6a0a'; g.lineWidth = 1; g.beginPath(); g.arc(32, 32, 25, 0, 7); g.stroke();
  ptext(g, 'ML', 32, 15, 9, '#ffffff'); ptext(g, 'POUCHER', 32, 28, 11, '#e8ff5a'); ptext(g, 'CITRUS', 32, 38, 8, '#c8f01a'); px(g, 20, 44, '#5aa81a', 24, 9); ptext(g, '333', 32, 49, 8, '#ffffff'); }, false);
T.side = tex(32, 8, (g) => { px(g, 0, 0, '#0a0a08', 32, 8); px(g, 0, 0, '#3a6a0a', 32, 1); px(g, 0, 7, '#3a6a0a', 32, 1); ptext(g, 'POUCHER', 16, 4, 6, '#c8f01a'); }, true);
T.coin = tex(32, 32, (g) => { px(g, 0, 0, '#ffd400', 32, 32); px(g, 2, 2, '#e0a800', 28, 1); px(g, 2, 29, '#e0a800', 28, 1); ptext(g, '-10%', 16, 16, 11, '#111111'); }, false);
const M = {
  grass: lam({ map: T.grass }), plank: lam({ map: T.plank }), shedA: lam({ map: T.shedA }), shedB: lam({ map: T.shedB }), roof: lam({ color: 0x3a3a3a }), wood: lam({ color: 0x8a5a2a }),
  lemon: lam({ color: 0xffd81a }), lemonD: lam({ color: 0xe8b80a }), lime: lam({ color: 0x5ab81a }), limeD: lam({ color: 0x3a8a0a }), juice: basic({ color: 0xc8ff5a }),
  grill: lam({ color: 0x1a1a1e }), coal: basic({ color: 0xff6a1a }), saus: lam({ color: 0xb8582a }), sausD: lam({ color: 0x7a3a1a }), smoke: basic({ color: 0xd8d8d8 }),
  black: lam({ color: 0x0a0a08 }), lid: lam({ map: T.lid }), side: lam({ map: T.side }), pouch: lam({ color: 0xf8f6f0 }), coin: lam({ map: T.coin }), coinE: lam({ color: 0xe0a800 }),
  tom: lam({ color: 0xd8281a }), leaf: lam({ color: 0x3a8a2a }), table: lam({ color: 0xf0f0f0 }),
};
function fruitM(p, m, md, s = 1) { const g = grp(p); const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.06, 1), m); b.scale.set(1.3, .95, .95); g.add(b); box(g, .03, .025, .025, md, .08, 0, 0); box(g, .03, .025, .025, md, -.08, 0, 0); g.scale.setScalar(s); return g; }
function tin(p, s = 1) { const g = grp(p); cyl(g, .16, .16, .045, 14, M.side, 0, .0225, 0); g.lid = grp(g, 0, .045, 0); const L = new THREE.Mesh(new THREE.CylinderGeometry(.163, .163, .02, 14), [M.black, M.lid, M.black]); L.position.set(0, .01, 0); g.lid.add(L);
  g.ps = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; const q = box(g, .06, .012, .025, M.pouch, Math.cos(a) * .1, .05, Math.sin(a) * .1); q.rotation.y = -a; q.visible = false; g.ps.push(q); } g.scale.setScalar(s); return g; }
// ---- dzialki
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(14, 14), 14, 14), M.grass); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0); scene.add(fl);
const fence = grp(scene); for (let i = 0; i < 10; i++) box(fence, .08, .9, .03, M.plank, 0, .45, -2.2 + i * .25); box(fence, .04, .05, 2.4, M.wood, 0, .7, -1.05); box(fence, .04, .05, 2.4, M.wood, 0, .25, -1.05);
const shA = grp(scene, -1.9, 0, -1.9); box(shA, 1.2, 1.3, 1.0, M.shedA, 0, .65, 0); const ra = box(shA, 1.35, .08, 1.15, M.roof, 0, 1.36, 0); ra.rotation.z = .12;
const shB = grp(scene, 1.9, 0, -1.9); box(shB, 1.2, 1.3, 1.0, M.shedB, 0, .65, 0); const rb = box(shB, 1.35, .08, 1.15, M.roof, 0, 1.36, 0); rb.rotation.z = -.12;
const tomG = grp(scene, -1.6, 0, -.6); for (let i = 0; i < 3; i++) { box(tomG, .03, .7, .03, M.wood, i * .3, .35, 0); box(tomG, .16, .25, .12, M.leaf, i * .3, .4, 0); box(tomG, .06, .06, .06, M.tom, i * .3 + .05, .35, .06); }
const treeB = grp(scene, 2.4, 0, -.4); box(treeB, .12, 1.0, .12, M.wood, 0, .5, 0); box(treeB, .7, .6, .7, M.leaf, 0, 1.25, 0); for (let i = 0; i < 4; i++) { const l = fruitM(treeB, M.lime, M.limeD, .8); l.position.set(Math.cos(i * 1.6) * .3, 1.1 + (i % 2) * .2, .36); }
// grill on fence line (Zbyszek's side)
const grill = grp(scene, -.45, 0, .1); for (const [x, z] of [[-.15, -.1], [.15, -.1], [0, .15]]) box(grill, .025, .7, .025, M.grill, x, .35, z); const kettle = cyl(grill, .24, .16, .14, 10, M.grill, 0, .72, 0); cyl(grill, .22, .22, .01, 10, M.coal, 0, .78, 0);
const sauss = []; for (let i = 0; i < 3; i++) { const s = cap0(grill, i); sauss.push(s); }
function cap0(p, i) { const s = box(p, .2, .04, .04, M.saus, 0, .81, -.08 + i * .08); return s; }
const smoke = []; for (let i = 0; i < 8; i++) { const s = box(scene, .07, .07, .07, M.smoke); s.userData = { o: i / 8 }; s.visible = false; smoke.push(s); }
const tbl = grp(scene, .8, 0, .9); box(tbl, .7, .04, .5, M.table, 0, .72, 0); for (const [x, z] of [[-.3, -.2], [.3, -.2], [-.3, .2], [.3, .2]]) box(tbl, .03, .72, .03, M.table, x, .36, z);
// flying fruit
const shots = []; for (let i = 0; i < 12; i++) { const f = i % 2 ? fruitM(scene, M.lime, M.limeD, 1.2) : fruitM(scene, M.lemon, M.lemonD, 1.2); f.userData = { o: i / 12, d: i % 2 ? -1 : 1, z: (rnd() - .5) * 1.0, h: .9 + rnd() * .6 }; f.visible = false; shots.push(f); }
const drops = []; for (let i = 0; i < 10; i++) { const d = box(scene, .014, .02, .014, M.juice); d.userData = { o: i / 10, x: (rnd() - .5) * .03 }; d.visible = false; drops.push(d); }
const hLem = fruitM(scene, M.lemon, M.lemonD, 1.4), hLim = fruitM(scene, M.lime, M.limeD, 1.4);
const tin1 = tin(scene), tin2 = tin(scene), tin3 = tin(scene);
const coin = grp(scene); const cc = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .02, 14), [M.coinE, M.coin, M.coin]); cc.rotation.x = Math.PI / 2; coin.add(cc);
const glow = sparkleSet(16, 0xc8ff1a), hearts = sparkleSet(10, 0xffe01a), angerA = sparkleSet(8, 0xff3a1a);
// ---- people
const zby = person({ shirt: 0xe8c81a, hair: 0x5a4a3a, cap: 0xffffff, skin: 0xe8a880, wide: 1.12, pants: 0x3a4a6a }); box(zby.head, .22, .05, .03, lam({ color: 0x5a4a3a }), 0, .09, .16);
const hen = person({ shirt: 0x3a8a3a, hair: 0xd8d8d0, skin: 0xe0a880, wide: 1.08, pants: 0x5a4a3a }); box(hen.head, .26, .06, .26, lam({ color: 0xe0a880 }), 0, .36, 0);
const ja = person({ shirt: 0x1a1a1e, hair: 0x2a1a12, cap: 0xc8ff1a, skin: 0xf0c4a0 });
const PP = [zby, hen, ja]; PP.forEach(P => scene.add(P.g));
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function stand(P, x, z, ry = 0) { resetPose(P); P.g.visible = true; P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function crossArms(P) { P.shL.rotation.x = P.shR.rotation.x = -.95; P.shL.rotation.z = .3; P.shR.rotation.z = -.3; P.elL.rotation.x = P.elR.rotation.x = -1.2; P.elL.rotation.y = .9; P.elR.rotation.y = -.9; }
function chestHold(P, k) { P.shR.rotation.x = lerp(0, -1.1, k); P.elR.rotation.x = lerp(0, -1.1, k); P.shR.rotation.z = lerp(0, -.45, k); }
function raise(P, k) { P.shR.rotation.x = -2.6 * k; P.shR.rotation.z = -.2 * k; }
function holdObj(o, P, up = .03, fz = .05) { o.visible = true; P.g.updateMatrixWorld(true); const h = handPos(P, 'R'); o.position.set(h.x, h.y + up, h.z + fz); return h; }
function duo(fz = 'n', fh = 'n') { stand(zby, -.6, .35, .5); stand(hen, .6, .35, -.5); zby.setFace(fz); hen.setFace(fh); }

function renderAt(t) {
  seed = 11; const k = (a, b) => rg(t, a, b);
  PP.forEach(P => { P.g.visible = false; resetPose(P); P.setFace('n'); P.g.rotation.set(0, 0, 0); P.head.rotation.set(0, 0, 0); });
  [hLem, hLim, tin1, tin2, tin3, coin].forEach(o => o.visible = false); [shots, drops, smoke].forEach(a => a.forEach(p => p.visible = false)); [glow, hearts, angerA].forEach(a => a.forEach(p => p.visible = false));
  [tin1, tin2, tin3].forEach(o => { o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.lid.rotation.set(0, 0, 0); o.lid.position.set(0, .045, 0); o.ps.forEach(p => p.visible = false); }); heroL.intensity = 0; sauss.forEach(s => s.material = M.saus);
  let shake = 0;
  smoke.forEach((s, i) => { const ph = (t * .4 + s.userData.o) % 1; s.visible = true; s.position.set(-.45 + Math.sin(i * 2 + t) * .05, .85 + ph * 1.0, .1); s.scale.setScalar(1 - ph * .6); });

  if (t < 6.1) { // dwoch sasiadow
    duo(t > 2.4 && t < 4.2 ? 'happy' : 'n', t > 4.2 ? 'happy' : 'n');
    if (t > 2.4) { raise(zby, eo(k(2.4, 2.8))); holdObj(hLem, zby, .05, 0); hLem.rotation.y = t * 2; }
    if (t > 4.2) { raise(hen, eo(k(4.2, 4.6))); holdObj(hLim, hen, .05, 0); hLim.rotation.y = -t * 2; }
    const c = eio(k(0, 6.1)); if (t < 2.4) setCam([lerp(.3, 0, c * 2.5), lerp(2.4, 2.1, c * 2.5), lerp(6.4, 5.6, c * 2.5)], [0, 1.0, -.4], 52);
    else if (t < 4.2) setCam([-.55, 1.65, 2.9], [-.6, 1.5, .35], 50); else setCam([.55, 1.65, 2.9], [.6, 1.5, .35], 50);
  } else if (t < 10.0) { // dzieli ich plot
    duo('angry', 'angry'); crossArms(zby); crossArms(hen); zby.g.rotation.y = 1.2; hen.g.rotation.y = -1.2; zby.g.position.x = -.4; hen.g.position.x = .4;
    sparkle(angerA, t, 0, 1.9, .35, .2);
    const c = eio(k(6.1, 10.0)); setCam([0, lerp(1.7, 1.75, c), lerp(3.6, 3.1, c)], [0, 1.5, .35], 50);
  } else if (t < 13.75) { // limonka na kielbase
    stand(zby, -.95, .2, .6); stand(hen, .3, .2, -1.3); hen.setFace('happy'); zby.setFace(t > 12.9 ? 'shock' : 'happy');
    const r = eo(k(11.0, 11.5)); hen.shR.rotation.x = -1.4 * r; hen.shR.rotation.z = .3 * r; const h = holdObj(hLim, hen, 0, 0); hLim.scale.setScalar(1.4 - .2 * Math.max(0, Math.sin(t * 20)) * (t > 11.6 ? 1 : 0));
    if (t > 11.6) drops.forEach(d => { const ph = (t * 2.2 + d.userData.o) % 1; d.visible = true; d.position.set(h.x + d.userData.x, lerp(h.y - .04, .82, ph), h.z); });
    if (t > 12.4) sauss.forEach(s => s.material = M.juice);
    if (t > 12.9) { zby.shL.rotation.x = zby.shR.rotation.x = -2.5; zby.shL.rotation.z = .4; zby.shR.rotation.z = -.4; shake = t < 13.4 ? .012 : 0; }
    const c = eio(k(10.0, 13.75)); setCam([lerp(-.1, -.3, c), lerp(1.7, 1.6, c), lerp(3.6, 3.2, c)], [-.35, 1.1, .1], 52);
  } else if (t < 17.65) { // wojna
    stand(zby, -1.3, .3, 1.2); stand(hen, 1.3, .3, -1.2); zby.setFace('angry'); hen.setFace('angry');
    const sw = Math.sin(t * 10); zby.shR.rotation.x = -2.2 + sw * .8; hen.shR.rotation.x = -2.2 - sw * .8;
    shots.forEach(f => { const u = f.userData; const ph = (t * .9 + u.o) % 1; f.visible = t > 13.9; const x0 = -1.2 * u.d; f.position.set(lerp(x0, -x0, ph), .9 + Math.sin(ph * Math.PI) * u.h, .3 + u.z); f.rotation.set(t * 5, t * 3, 0); });
    shake = .01; const c = eio(k(13.75, 17.65)); setCam([0, lerp(1.7, 1.8, c), lerp(5.4, 5.7, c)], [0, 1.15, .2], 52);
  } else if (t < 25.2) { // ja z Poucher Citrus -> zgoda
    const enter = eo(k(17.65, 18.4)); stand(ja, 0, lerp(1.8, 1.0, enter)); ja.setFace('happy'); chestHold(ja, 1); holdObj(tin1, ja, -.3, .16); tin1.rotation.set(.55, 0, 0); heroL.intensity = 1.6; heroL.position.set(0, 1.4, 1.6);
    if (t > 18.6) sparkle(glow, t, tin1.position.x, tin1.position.y + .1, tin1.position.z, .25);
    const calm = t > 22.3; duo(calm ? 'happy' : 'shock', calm ? 'happy' : 'shock'); zby.g.position.set(-.75, 0, .5); hen.g.position.set(.75, 0, .5);
    if (calm) { const s = eo(k(22.3, 22.8)); zby.shR.rotation.x = -1.2 * s; zby.shR.rotation.z = -.5 * s; hen.shR.rotation.x = -1.2 * s; hen.shR.rotation.z = .5 * s; hen.g.rotation.y = -.9; zby.g.rotation.y = .9; sparkle(hearts, t, 0, 1.75, .55, .3); }
    const c = eio(k(17.65, 25.2)); setCam([0, lerp(1.65, 1.6, c), lerp(4.9, 4.6, c)], [0, 1.2, .6], 52);
  } else if (t < 32.4) { // hero tin facts on table
    heroL.intensity = 2.2; heroL.position.set(.8, 1.3, 1.4); tin1.visible = true; tin1.position.set(.8, .74 + .05 + Math.sin(t * 1.5) * .01, .9); tin1.rotation.set(0, t * .35, 0); tin1.scale.setScalar(1.15);
    hLem.visible = hLim.visible = true; hLem.position.set(.55, .8, .95); hLim.position.set(1.05, .8, .95); hLem.scale.setScalar(1.1); hLim.scale.setScalar(1.1); hLem.rotation.y = t; hLim.rotation.y = -t;
    sparkle(glow, t, .8, .95, .9, .35);
    const a = lerp(-.5, .5, eio(k(25.2, 32.4))); setCam([.8 + Math.sin(a) * .95, lerp(1.3, 1.2, k(25.2, 32.4)), .9 + Math.cos(a) * .95], [.8, .84, .9], 48);
  } else if (t < 38.45) { // 2 puszki -10%, po jednej dla sasiada
    stand(ja, -.25, .9); ja.setFace('happy'); duo('happy', 'happy'); zby.g.position.set(-1.05, 0, .55); hen.g.position.set(1.0, 0, .3); zby.g.rotation.y = .4; hen.g.rotation.y = -.4;
    tin2.visible = tin3.visible = true; tin2.position.set(.62, .74, .9); tin3.position.set(.98, .74, .9);
    const cp = k(33.0, 33.5); coin.visible = t > 32.95 && t < 35.1; coin.scale.setScalar(1.4); coin.position.set(.8, lerp(2.0, 1.15, cp * cp) + (cp >= 1 ? Math.abs(Math.sin((t - 33.5) * 7)) * .04 * Math.max(0, 1 - (t - 33.5)) : 0), 1.0); coin.rotation.y = Math.sin(t * 2) * .4;
    if (t > 35.2) { chestHold(zby, eo(k(35.2, 35.55))); if (t > 35.5) { holdObj(tin2, zby, -.3, .16); tin2.rotation.set(.5, 0, 0); } }
    if (t > 36.0) { chestHold(hen, eo(k(36.0, 36.35))); if (t > 36.3) { holdObj(tin3, hen, -.3, .16); tin3.rotation.set(.5, 0, 0); } }
    if (t > 36.5) sparkle(hearts, t, 0, 1.8, .6, .4);
    const c = eio(k(32.4, 38.45)); setCam([lerp(.1, 0, c), lerp(1.65, 1.6, c), lerp(5.4, 5.6, c)], [0, 1.15, .6], 52);
  } else { // cytryna czy limonka? + CTA backdrop
    duo('happy', 'happy'); zby.g.position.x = -.48; hen.g.position.x = .48; raise(zby, 1); raise(hen, 1); holdObj(hLem, zby, .05, 0); holdObj(hLim, hen, .05, 0); hLem.rotation.y = t * 2; hLim.rotation.y = -t * 2; hLem.scale.setScalar(1.6); hLim.scale.setScalar(1.6);
    const c = eio(k(38.45, 44.4)); setCam([0, lerp(1.7, 1.75, c), lerp(3.9, 3.7, c)], [0, 1.5, .35], 52);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('dz', .2, 2.4); P('zb', 2.5, 4.2); P('he', 4.3, 6.1); P('pl', 6.3, 10.0); P('tem', 8.2, 10.0);
  P('gr', 10.1, 13.75); P('lk', 12.0, 13.75); P('wo', 13.9, 17.65); P('gra', 14.8, 17.65);
  P('pc', 18.6, 25.2); P('cl', 20.1, 25.2); P('zg', 23.3, 25.2);
  P('f1', 25.4, 29.1); P('f2', 26.9, 29.1); P('f3', 29.15, 32.4); P('f4', 30.2, 32.4); P('f5', 31.1, 32.4);
  P('k2', 32.55, 38.45); P('dz1', 35.3, 38.45); P('dz2', 36.1, 38.45); P('vc', 39.2, 41.88); P('vv', 39.7, 41.88); P('vl', 39.9, 41.88); P('kom', 40.6, 41.88);
  const cta = rg(t, 41.88, 42.28); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(41.95); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 42.4 ? 1 : 0)));
  const c3 = pop(42.2); show('kupcta', c3, 0, (.85 + .15 * c3)); show('warn', pop(42.4) * .95, 0, 1);
  captions(t);
}
