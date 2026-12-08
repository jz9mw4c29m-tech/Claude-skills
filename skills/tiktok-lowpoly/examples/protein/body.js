// ================= PROTEIN (low-poly): grandma vs. the shaker =================
seed = 7070;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x2a1e14); scene.fog = new THREE.Fog(0x2a1e14, 6, 13);
const hemi = new THREE.HemisphereLight(0xfff0d8, 0x4a3420, .7); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe0b0, 1.3); sun.position.set(-3.5, 3.4, 2.0); sun.target.position.set(0, .6, -.4); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(512, 512); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 12 }); sun.shadow.bias = -.002;
const lamp = new THREE.SpotLight(0xffd890, 7, 4.5, .9, .5, 1.3); lamp.position.set(0, 2.3, -.2); lamp.target.position.set(0, .7, -.2); scene.add(lamp, lamp.target); lamp.castShadow = true; lamp.shadow.mapSize.set(512, 512); lamp.shadow.bias = -.002;
const heroL = new THREE.PointLight(0xfff0c8, 0, 2.4, 1.3); scene.add(heroL);
const T = {};
T.floor = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x8a7a5a, .05); for (let y = 0; y < 16; y += 4) for (let x = 0; x < 16; x += 4) if (((x + y) / 4) % 2) noise(g, x, y, 4, 4, 0x6a5a40, .05); });
T.wallp = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xd8c890, .03); for (const [x, y] of [[3, 3], [11, 11], [11, 3], [3, 11]]) { px(g, x, y - 1, '#c86a6a'); px(g, x - 1, y, '#c86a6a'); px(g, x + 1, y, '#c86a6a'); px(g, x, y + 1, '#c86a6a'); px(g, x, y, '#f0d040'); px(g, x + 1, y + 2, '#6a9a5a'); } });
T.cerata = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xf4f0e0, .02); for (let i = 0; i < 4; i++) { const x = rnd() * 14 | 0, y = rnd() * 14 | 0; px(g, x, y, '#3a7ad8', 2, 2); px(g, x + 2, y + 1, '#6ab86a'); } px(g, 0, 0, '#3a7ad8', 16, 1); });
T.curtain = tex(16, 16, (g) => { px(g, 0, 0, 'rgba(255,255,255,0)', 16, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if ((x + y) % 3 === 0 || (x * y) % 7 === 1) px(g, x, y, '#ffffff'); }, true);
T.win = tex(32, 32, (g) => { for (let y = 0; y < 32; y++) px(g, 0, y, col(0xa8d8f0, 1.05 - y / 70), 32, 1); px(g, 0, 22, '#7aa85a', 32, 10); px(g, 3, 12, '#c84a3a', 8, 10); px(g, 2, 10, '#8a2a2a', 10, 2); px(g, 20, 14, '#d8d8c8', 9, 8); px(g, 19, 12, '#5a5a6a', 11, 2); }, false);
T.bag = tex(64, 96, (g) => { px(g, 0, 0, '#f6f4ee', 64, 96); px(g, 0, 0, '#d8c8a8', 8, 96); px(g, 38, 4, '#ecdcc0', 24, 30);
  for (const [x, y, r] of [[46, 14, 6], [54, 20, 5], [47, 26, 5]]) { g.fillStyle = '#e8d4a8'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  px(g, 12, 12, '#e0d0b0', 6, 20); px(g, 22, 12, '#e0d0b0', 6, 20); px(g, 12, 28, '#e0d0b0', 16, 6); ptext(g, 'OstroVit', 50, 32, 6, '#8a6a4a');
  ptext(g, 'PROTEIN', 28, 56, 11, '#222'); ptext(g, 'SHAKE', 24, 68, 11, '#222'); px(g, 10, 76, '#ccc', 20, 3); px(g, 32, 76, '#ccc', 20, 3); ptext(g, '700 g', 18, 86, 7, '#333'); }, false);
T.milk = tex(32, 48, (g) => { px(g, 0, 0, '#ffffff', 32, 48); px(g, 0, 26, '#3a7ad8', 32, 14); ptext(g, 'MLEKO', 16, 33, 8, '#fff'); px(g, 6, 8, '#3a7ad8', 20, 3); }, false);
T.apron = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xf4e0e8, .02); for (let i = 0; i < 6; i++) px(g, rnd() * 15 | 0, rnd() * 15 | 0, '#d84a6a', 2, 2); });
T.dream = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) px(g, 0, y, col(0xffc8e0, 1 - y / 60), 16, 1); });
const M = {
  floor: lam({ map: T.floor }), wallp: lam({ map: T.wallp }), cer: lam({ map: T.cerata }), wood: lam({ color: 0x7a4a24 }), woodD: lam({ color: 0x4a2a14 }), white: lam({ color: 0xf4f4ee }),
  win: basic({ map: T.win }), curtain: new THREE.MeshLambertMaterial({ map: T.curtain, transparent: true, alphaTest: .5, side: THREE.DoubleSide }), frame: lam({ color: 0xf0f0e8 }), rad: lam({ color: 0xe8e8e0 }),
  plate: lam({ color: 0xfaf8f0 }), rimB: lam({ color: 0x3a6ad8 }), pier: lam({ color: 0xf0e0b0 }), pierD: lam({ color: 0xd8b880 }), onion: lam({ color: 0xc88a3a }),
  shk: lam({ color: 0x1a1a1e, transparent: true, opacity: .55 }), shkLid: lam({ color: 0x1a1a1e }), shkCap: lam({ color: 0xe8d4a8 }), milkL: lam({ color: 0xfaf6ec }), shakeL: lam({ color: 0xf0e2c0 }),
  bag: lam({ map: T.bag }), bagS: lam({ color: 0xf0ece4 }), bagSide: lam({ color: 0xd8c8a8 }), milk: lam({ map: T.milk }), milkTop: lam({ color: 0xf0f0f0 }), scoop: lam({ color: 0xf8f8f8 }), powder: lam({ color: 0xf0e4c8 }),
  glass: basic({ color: 0xffffff }), glassF: lam({ color: 0x6a5a4a }), apron: lam({ map: T.apron }), bun: lam({ color: 0xd8d8d8 }), band: lam({ color: 0xd82a3a }), skirt: lam({ color: 0x6a3a5a }),
  cone: lam({ color: 0xd89a4a }), scoopI: [0xfff4d8, 0xffc8d8, 0xf0e0b0].map(c => lam({ color: c })), steam: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .4, depthWrite: false }),
  puff: new THREE.MeshBasicMaterial({ color: 0xfff4e0, transparent: true, opacity: .7, depthWrite: false }), dream: basic({ map: T.dream }),
};
// ---- grandma's kitchen
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 8), 8, 8), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.z = .5; scene.add(fl);
const bw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 3), 10, 4), M.wallp); bw.position.set(0, 1.5, -2); scene.add(bw);
const lw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(6, 3), 8, 4), M.wallp); lw.rotation.y = Math.PI / 2; lw.position.set(-2.5, 1.5, 1); scene.add(lw);
const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), M.win); wn.position.set(-.9, 1.6, -1.99); scene.add(wn); box(scene, 1.1, .06, .05, M.frame, -.9, 2.15, -1.98); box(scene, 1.1, .06, .05, M.frame, -.9, 1.05, -1.98); box(scene, .05, 1.1, .05, M.frame, -.9, 1.6, -1.98);
const cur = new THREE.Mesh(uvs(new THREE.PlaneGeometry(1.2, .55), 3, 1.4), M.curtain); cur.position.set(-.9, 1.85, -1.95); scene.add(cur);
box(scene, 1.2, .04, .22, M.frame, -.9, 1.0, -1.9); for (let i = 0; i < 3; i++) { cyl(scene, .06, .045, .1, 6, lam({ color: 0xc86a3a }), -1.3 + i * .4, 1.07, -1.88); for (let k = 0; k < 4; k++) box(scene, .03, .14, .02, lam({ color: 0x4a9a4a }), -1.3 + i * .4 + (k - 1.5) * .02, 1.18, -1.88).rotation.z = (k - 1.5) * .3; }
const rad = grp(scene, -.9, .3, -1.93); for (let i = 0; i < 8; i++) box(rad, .08, .55, .06, M.rad, -.35 + i * .1, .25, 0);
// credenza with plates
const cr = grp(scene, 1.3, 0, -1.75); box(cr, 1.3, .9, .45, M.wood, 0, .45, 0); box(cr, 1.3, .9, .3, M.wood, 0, 1.75, .07); box(cr, 1.2, .04, .3, M.woodD, 0, 1.3, .1); for (let i = 0; i < 5; i++) { const p = cyl(cr, .1, .1, .015, 10, M.plate, -.45 + i * .22, 1.45, .12); p.rotation.x = Math.PI / 2 - .2; }
for (const x of [-.3, .3]) box(cr, .02, .1, .02, M.white, x, .7, .23);
const clock = grp(scene, .3, 2.1, -1.98); cyl(clock, .16, .16, .04, 12, M.woodD, 0, 0, 0).rotation.x = Math.PI / 2; cyl(clock, .13, .13, .01, 12, M.white, 0, 0, .025).rotation.x = Math.PI / 2; const hand1 = box(clock, .01, .1, .01, M.woodD, 0, .04, .035);
// table + lamp
const tbl = grp(scene, 0, 0, -.2); box(tbl, 1.3, .05, .85, M.wood, 0, .74, 0); box(tbl, 1.36, .006, .91, M.cer, 0, .768, 0); for (const [x, z] of [[-.58, -.36], [.58, -.36], [-.58, .36], [.58, .36]]) box(tbl, .05, .72, .05, M.woodD, x, .36, z);
const shade = new THREE.Mesh(new THREE.ConeGeometry(.28, .2, 10, 1, true), lam({ color: 0xd86a3a, side: THREE.DoubleSide })); shade.position.set(0, 2.35, -.2); scene.add(shade); box(scene, .01, .6, .01, M.woodD, 0, 2.7, -.2); box(scene, .08, .06, .08, basic({ color: 0xfff4c0 }), 0, 2.28, -.2);
function chair(x, z, ry) { const c = grp(scene, x, 0, z); c.rotation.y = ry; box(c, .45, .05, .45, M.wood, 0, .45, 0); box(c, .45, .55, .05, M.wood, 0, .75, -.2); for (const [a, b] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) box(c, .04, .45, .04, M.woodD, a, .22, b); return c; }
chair(0, -.78, 0);
// ---- food: plates of pierogi
function pieroga(parent, x, y, z, r) { const g = new THREE.CylinderGeometry(.045, .045, .022, 8, 1, false, 0, Math.PI); const m = new THREE.Mesh(g, M.pier); m.rotation.set(Math.PI / 2, 0, r); m.position.set(x, y, z); parent.add(m);
  for (let i = 0; i < 4; i++) { const a = i / 3 * Math.PI; box(m, .01, .01, .024, M.pierD, Math.cos(a) * .045, Math.sin(a) * .045, 0); } return m; }
const plates = []; for (let p = 0; p < 3; p++) { const g = grp(scene); cyl(g, .16, .12, .02, 12, M.plate, 0, .01, 0); const rim = new THREE.Mesh(new THREE.TorusGeometry(.15, .008, 4, 16), M.rimB); rim.rotation.x = Math.PI / 2; rim.position.y = .02; g.add(rim);
  for (let i = 0; i < 9; i++) pieroga(g, (rnd() - .5) * .15, .03 + (i / 3 | 0) * .022, (rnd() - .5) * .12, rnd() * 3); for (let i = 0; i < 6; i++) box(g, .015, .01, .015, M.onion, (rnd() - .5) * .12, .1, (rnd() - .5) * .1); plates.push(g); }
const steam = []; for (let i = 0; i < 10; i++) { const s = box(scene, .03, .03, .03, M.steam.clone()); s.userData = { o: i / 10, p: i % 3, x: (rnd() - .5) * .1 }; steam.push(s); }
const fork = grp(scene); box(fork, .012, .006, .16, M.rad, 0, 0, -.08); const forkP = pieroga(fork, 0, .0, .02, 0); forkP.scale.setScalar(.9);
// ---- protein props
const shaker = grp(scene); const shkBody = cyl(shaker, .055, .048, .2, 12, M.shk, 0, .1, 0); const fillM = cyl(shaker, .05, .045, .01, 12, M.milkL, 0, .01, 0);
const shkLid = grp(shaker, 0, .2, 0); cyl(shkLid, .058, .058, .04, 12, M.shkLid, 0, .02, 0); cyl(shkLid, .022, .022, .03, 8, M.shkCap, .02, .05, 0); box(shkLid, .02, .06, .015, M.shkLid, -.06, .0, 0);
const bag = grp(scene); const bagB = new THREE.Mesh(new THREE.BoxGeometry(.26, .38, .1), [M.bagSide, M.bagSide, M.bagS, M.bagSide, M.bag, M.bagS]); bagB.position.y = .19; bag.add(bagB); box(bag, .26, .03, .04, M.bagS, 0, .395, 0);
const milk = grp(scene); const milkB = new THREE.Mesh(new THREE.BoxGeometry(.09, .2, .09), [M.milk, M.milk, M.milkTop, M.milkTop, M.milk, M.milk]); milkB.position.y = .1; milk.add(milkB); box(milk, .09, .04, .02, M.milkTop, 0, .22, 0); cyl(milk, .015, .015, .02, 6, lam({ color: 0x3a7ad8 }), .02, .21, .02);
const stream = box(scene, .014, .2, .014, M.milkL);
const scoop = grp(scene); cyl(scoop, .03, .025, .035, 8, M.scoop, 0, 0, 0); box(scoop, .012, .01, .1, M.scoop, 0, .012, -.06); const scoopP = cyl(scoop, .028, .028, .02, 8, M.powder, 0, .018, 0);
const puffs = []; for (let i = 0; i < 12; i++) { const p = box(scene, .03, .03, .03, M.puff.clone()); p.userData = { a: rnd() * 6.28, s: .5 + rnd() }; puffs.push(p); }
// ---- people
const kid = person({ shirt: 0x6a7a8a, pants: 0x2a3a5a, hair: 0x2a1a10, skin: 0xf0c8a0, wide: .72 }); scene.add(kid.g); kid.torso.scale.x = .9;
const babcia = person({ shirt: 0x8a4a6a, pants: 0x6a3a5a, hair: 0xd8d8d8, skin: 0xf0c0a0, shoe: 0x4a2a1a }); scene.add(babcia.g);
box(babcia.head, .18, .14, .14, M.bun, 0, .38, -.1); const apron = box(babcia.g, .44, .52, .02, M.apron, 0, 1.05, .16); const skirt = box(babcia.g, .52, .42, .34, M.skirt, 0, .7, 0);
const glasses = grp(babcia.head, 0, .2, .158); for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.TorusGeometry(.045, .008, 4, 8), lam({ color: 0x4a3a2a })); f.position.x = s * .075; glasses.add(f); } box(glasses, .05, .01, .01, lam({ color: 0x4a3a2a }), 0, .01, 0);
const glint = box(glasses, .02, .02, .01, M.glass, .09, .02, .01);
const band = box(babcia.head, .35, .05, .33, M.band, 0, .3, 0); const sunglass = box(babcia.head, .3, .06, .02, lam({ color: 0x111111 }), 0, .21, .165);
const dziadek = person({ shirt: 0x7a6a4a, pants: 0x4a4a3a, hair: 0xf0c0a0, skin: 0xf0c0a0, beard: false }); scene.add(dziadek.g);
for (const s of [-1, 1]) box(dziadek.head, .05, .12, .2, lam({ color: 0xe0e0e0 }), s * .17, .25, -.03); box(dziadek.head, .18, .04, .02, lam({ color: 0xe0e0e0 }), 0, .12, .158);
// dream: ice-cream cones
const dreamBg = new THREE.Mesh(new THREE.SphereGeometry(5, 12, 8), new THREE.MeshBasicMaterial({ map: T.dream, side: THREE.BackSide, fog: false })); scene.add(dreamBg);
const cones = []; for (let i = 0; i < 9; i++) { const c = grp(scene); const cn = new THREE.Mesh(new THREE.ConeGeometry(.06, .18, 6), M.cone); cn.rotation.x = Math.PI; cn.position.y = -.09; c.add(cn); const sc = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 5), M.scoopI[i % 3]); sc.position.y = .03; c.add(sc);
  c.userData = { a: i / 9 * 6.28, r: .55 + rnd() * .35, y: rnd() * .6, s: .3 + rnd() * .4 }; cones.push(c); }
const sp = sparkleSet(18, 0xfff4c0);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
cur.castShadow = true;
// ---- helpers
function seatKid(P, z = -.72) { resetPose(P); P.g.position.set(0, -.38, z); P.g.rotation.set(0, 0, 0); sit(P); P.shL.rotation.x = P.shR.rotation.x = -.9; P.elL.rotation.x = P.elR.rotation.x = -.5; }
function stand(P, x, z, ry) { resetPose(P); P.g.position.set(x, 0, z); P.g.rotation.set(0, ry, 0); }
function steamAt(t, cx, cy, cz, n = 10) { steam.forEach((s, i) => { if (i >= n) return; const ph = (t * .6 + s.userData.o) % 1; s.visible = true; s.position.set(cx + s.userData.x + Math.sin(ph * 6 + i) * .02, cy + ph * .35, cz); s.material.opacity = .35 * (1 - ph); s.scale.setScalar(.6 + ph * 1.5); }); }
function holdIn(P, obj, side = 'R', dy = -.02) { const h = handPos(P, side); obj.position.set(h.x, h.y + dy, h.z); }

function renderAt(t) {
  seed = 5;
  seatKid(kid); kid.g.visible = true; kid.setFace('n'); stand(babcia, .78, -.15, -Math.PI / 2); babcia.g.visible = true; babcia.setFace('n'); dziadek.g.visible = false;
  band.visible = false; sunglass.visible = false; glint.visible = false; dreamBg.visible = false; cones.forEach(c => c.visible = false); sp.forEach(p => p.visible = false); puffs.forEach(p => p.visible = false); steam.forEach(s => s.visible = false);
  plates.forEach((p, i) => { p.visible = false; p.position.set(-.3 + i * .3, .772, -.25); p.rotation.set(0, 0, 0); }); shaker.visible = false; shaker.rotation.set(0, 0, 0); shkLid.visible = true; shkLid.position.y = .2; fillM.visible = false;
  bag.visible = false; bag.rotation.set(0, 0, 0); milk.visible = false; milk.rotation.set(0, 0, 0); stream.visible = false; scoop.visible = false; fork.visible = false; heroL.intensity = 0;
  hemi.color.set(0xfff0d8); scene.fog.color.set(0x2a1e14); scene.fog.near = 6; scene.fog.far = 13; scene.background.set(0x2a1e14); hand1.parent.rotation.z = 0; hand1.rotation.z = -t * 2;
  let shake = 0;

  if (t < 2.5) { // "you're too thin": the cheek pinch
    babcia.g.position.set(.42, 0, -.55); babcia.g.rotation.y = -Math.PI / 2 - .3; const pinch = Math.sin(t * 9) * .05;
    babcia.shR.rotation.x = -1.4; babcia.shR.rotation.z = .3; babcia.elR.rotation.x = -.5 + pinch; babcia.setFace(t > 1.3 ? 'angry' : 'n'); kid.setFace('meh'); kid.head.rotation.z = -.12 + pinch;
    const k = rg(t, 0, 2.5); setCam([lerp(-.65, -.55, k), 1.5, lerp(.75, .6, k)], [.2, 1.3, -.6], 52);
  } else if (t < 5.82) { // three plates of pierogi slam down
    [4.16, 4.48, 4.96].forEach((a, i) => { const e = eo(rg(t, a - .18, a)); plates[i].visible = t > a - .18; plates[i].position.y = .772 + (1 - e) * .5; if (t > a && t < a + .1) shake = .01; if (t > a) steamAt(t + i, plates[i].position.x, .85, -.25, 3 + i * 3); });
    babcia.shL.rotation.x = babcia.shR.rotation.x = -1.0; kid.setFace(t > 4.5 ? 'shock' : 'meh');
    const k = rg(t, 2.5, 5.82); setCam([lerp(-.25, .2, k), lerp(1.6, 1.55, k), lerp(1.05, .95, k)], [0, 1.0, -.4], 55);
  } else if (t < 6.6) { // stuffed sigh
    plates.forEach(p => p.visible = true); kid.setFace('stuffed'); kid.head.rotation.x = .1; steamAt(t, 0, .85, -.25, 10);
    const k = rg(t, 5.82, 6.6); setCam([.05, 1.4, lerp(.45, .35, k)], [0, 1.33, -.7], 48);
  } else if (t < 8.9) { // "Grandma, today I cook" — shaker raised like a trophy
    plates.forEach(p => p.visible = true); const up = eo(rg(t, 6.7, 7.4)); resetPose(kid); kid.g.position.set(0, lerp(-.38, 0, up), -.72); if (up < 1) sit(kid); kid.hipL.rotation.x *= (1 - up); kid.hipR.rotation.x *= (1 - up); kid.kneeL.rotation.x *= (1 - up); kid.kneeR.rotation.x *= (1 - up);
    kid.shR.rotation.x = lerp(-.9, -3.0, up); kid.elR.rotation.x = 0; kid.shL.rotation.z = .3; kid.setFace('happy'); shaker.visible = true; holdIn(kid, shaker, 'R', .02);
    babcia.setFace(t > 7.6 ? 'shock' : 'n'); heroL.intensity = 3 * up; heroL.position.set(0, 2.4, -.3); sparkle(sp, t, shaker.position.x, shaker.position.y, shaker.position.z, .35);
    const k = rg(t, 6.6, 8.9); setCam([lerp(.3, .25, k), lerp(.95, .9, k), lerp(.75, .65, k)], [0, 1.55, -.6], 58);
  } else if (t < 13.45) { // prep: shaker, milk, scoop, shake
    kid.g.visible = false; babcia.g.visible = false; shaker.visible = true; shaker.position.set(.12, .772, -.1); bag.visible = true; bag.position.set(-.18, .772, -.32); bag.rotation.y = .3;
    const land = eo(rg(t, 8.95, 9.3)); shaker.position.y = .772 + (1 - land) * .3; shkLid.visible = t > 12.2; shkLid.position.y = .2 + (1 - eo(rg(t, 12.2, 12.5))) * .2;
    if (t > 9.55 && t < 10.4) { milk.visible = true; const tilt = smooth(9.55, 9.8, t) * (1 - smooth(10.2, 10.4, t)); milk.position.set(.28, .86, -.1); milk.rotation.z = 1.9 * tilt; stream.visible = tilt > .8; stream.position.set(.15, .88, -.1); }
    const lvl = rg(t, 9.75, 10.3) * .5 + rg(t, 10.9, 11.6) * .15; fillM.visible = lvl > 0; fillM.scale.y = Math.max(.01, lvl * 18); fillM.position.y = .01 + lvl * .09; fillM.material = t > 11.0 ? M.shakeL : M.milkL;
    if (t > 10.3 && t < 11.5) { scoop.visible = true; const s = smooth(10.3, 10.95, t); scoop.position.set(lerp(-.15, .12, s), .772 + .45 + Math.sin(s * Math.PI) * .08, lerp(-.25, -.1, s)); scoop.rotation.z = s > .95 ? -2.2 * smooth(10.95, 11.15, t) : 0; scoopP.visible = t < 11.05; }
    if (t > 11.05 && t < 11.8) puffs.forEach(p => { const e = (t - 11.05) * p.userData.s; p.visible = true; p.position.set(.12 + Math.cos(p.userData.a) * e * .25, .99 + e * .25, -.1 + Math.sin(p.userData.a) * e * .25); p.material.opacity = .7 * (1 - (t - 11.05) / .75); p.scale.setScalar(1 + e * 3); });
    if (t > 12.5) { const sk = Math.sin(t * 38); shaker.position.y = .8 + sk * .05; shaker.rotation.z = sk * .25; shake = .004; }
    heroL.intensity = 1.5; heroL.position.set(.3, 1.3, .4);
    const k = rg(t, 8.9, 13.45); setCam([lerp(.45, .3, k), lerp(1.12, 1.05, k), lerp(.62, .55, k)], [.02, lerp(.95, .92, k), -.15], 50);
  } else if (t < 17.45) { // hero: bag + shaker
    kid.g.visible = false; babcia.g.visible = false; bag.visible = true; bag.position.set(-.1, .772, -.2); bag.rotation.y = .15; shaker.visible = true; shaker.position.set(.15, .772, -.1); fillM.visible = true; fillM.material = M.shakeL; fillM.scale.y = 11; fillM.position.y = .07;
    heroL.intensity = 2.6; heroL.position.set(.2, 1.3, .5); sparkle(sp, t, 0, .95, -.15, .4);
    const k = rg(t, 13.45, 17.45); const a = lerp(-.45, .4, eio(k)); setCam([Math.sin(a) * .95, lerp(1.08, 1.12, k), -.15 + Math.cos(a) * .95], [0, .98, -.15], 46);
  } else if (t < 19.65) { // grandma, suspicious
    kid.g.visible = false; stand(babcia, .45, -.2, -.6); babcia.setFace('angry'); babcia.head.rotation.z = .1 * Math.sin(t * 2); shaker.visible = true; fillM.visible = true; fillM.material = M.shakeL; fillM.scale.y = 11; fillM.position.y = .07;
    babcia.shR.rotation.x = -1.1; babcia.elR.rotation.x = -.6; holdIn(babcia, shaker, 'R', -.06); glint.visible = Math.sin(t * 4) > .6; heroL.intensity = 1.2; heroL.position.set(.2, 1.8, .5);
    const k = rg(t, 17.45, 19.65); const bp = babcia.g.position; const dir = new THREE.Vector3(-Math.sin(.6), 0, Math.cos(.6));
    setCam([bp.x - .7 * dir.x * 0 + lerp(-.15, -.08, k), 1.7, bp.z + lerp(1.1, .75, eio(k))], [bp.x - .12, 1.68, bp.z], 44);
  } else if (t < 21.0) { // the sip
    kid.g.visible = false; stand(babcia, .45, -.2, -.6); const s = smooth(19.7, 20.2, t); babcia.shR.rotation.x = lerp(-1.1, -2.4, s); babcia.elR.rotation.x = lerp(-.6, -1.4, s); babcia.shR.rotation.z = lerp(0, .35, s);
    shaker.visible = true; fillM.visible = true; fillM.material = M.shakeL; fillM.scale.y = 11; fillM.position.y = .07; holdIn(babcia, shaker, 'R', -.04); shaker.rotation.z = s * 1.1; babcia.setFace(s > .6 ? 'sip' : 'angry');
    const k = rg(t, 19.65, 21.0); setCam([lerp(.05, 0, k), 1.62, lerp(.85, .8, k)], [.35, 1.55, -.2], 48);
  } else if (t < 24.85) { // ice cream from childhood: dream sequence
    kid.g.visible = false; stand(babcia, .45, -.2, -.6); babcia.setFace('happy'); dreamBg.visible = true; dreamBg.position.set(.45, 1.4, -.2); scene.fog.color.set(0xffc8e0); scene.background.set(0xffc8e0); scene.fog.near = 1.8; scene.fog.far = 5; hemi.color.set(0xffe8f4);
    babcia.shL.rotation.x = babcia.shR.rotation.x = -.5; babcia.shL.rotation.z = .7; babcia.shR.rotation.z = -.7; babcia.elL.rotation.x = babcia.elR.rotation.x = -.6; babcia.head.rotation.z = Math.sin(t * 2.5) * .12; babcia.g.position.y = Math.abs(Math.sin(t * 5)) * .03;
    cones.forEach(c => { c.visible = true; const a = c.userData.a + t * c.userData.s; c.position.set(.45 + Math.cos(a) * c.userData.r, 1.2 + c.userData.y + Math.sin(t * 2 + a) * .05, -.2 + Math.sin(a) * c.userData.r); c.rotation.set(Math.sin(t + a) * .3, a, Math.cos(t + a) * .3); });
    sparkle(sp, t, .45, 1.3, -.2, .8); heroL.intensity = 2; heroL.position.set(.2, 2.0, .6);
    const k = rg(t, 21.0, 24.85); const a = lerp(.2, -.6, eio(k)); setCam([.45 + Math.sin(a) * 2.0, lerp(1.6, 1.5, k), -.2 + Math.cos(a) * 2.0], [.45, 1.3, -.2], 50);
  } else if (t < 26.78) { // now grandma makes her own shakes (sweatband + shades)
    kid.g.visible = false; stand(babcia, .1, .6, 0); band.visible = true; sunglass.visible = true; babcia.setFace('happy'); glasses.visible = false;
    const sk = Math.sin(t * 34); babcia.shR.rotation.x = -1.9 + sk * .25; babcia.elR.rotation.x = -.9; babcia.shL.rotation.x = -1.7 - sk * .25; babcia.elL.rotation.x = -1.0;
    shaker.visible = true; holdIn(babcia, shaker, 'R', -.05); shaker.rotation.z = sk * .5; shaker.position.x -= .05; babcia.g.position.y = Math.abs(sk) * .02; shake = .003; heroL.intensity = 1.6; heroL.position.set(.4, 1.8, .9);
    const k = rg(t, 24.85, 26.78); setCam([lerp(.5, .4, k), lerp(1.45, 1.5, k), lerp(2.35, 2.15, k)], [.1, 1.4, .6], 50);
  } else if (t < 28.45) { // ...and grandpa gets the pierogi
    kid.g.visible = false; babcia.g.visible = false; dziadek.g.visible = true; seatKid(dziadek); plates.forEach((p, i) => { p.visible = true; p.position.set(-.18 + i * .18, .772 + (i === 1 ? .0 : 0), -.3 + Math.abs(i - 1) * .05); });
    const c = (t * 1.6) % 1, up = Math.sin(Math.min(c / .6, 1) * Math.PI); dziadek.shR.rotation.x = lerp(-.9, -1.75, up); dziadek.elR.rotation.x = lerp(-.5, -1.35, up); dziadek.shR.rotation.z = lerp(0, .3, up);
    fork.visible = true; holdIn(dziadek, fork, 'R', .02); fork.rotation.x = -.3 * up; forkP.visible = c < .45; dziadek.setFace(c > .5 ? 'stuffed' : 'happy'); steamAt(t, 0, .85, -.3, 8);
    const k = rg(t, 26.78, 28.45); setCam([lerp(-.5, -.42, k), lerp(1.45, 1.42, k), lerp(.8, .7, k)], [0, 1.15, -.6], 52);
  } else { // CTA backdrop: the whole family
    dziadek.g.visible = true; seatKid(dziadek); dziadek.setFace('stuffed'); kid.g.visible = false; plates.forEach((p, i) => { p.visible = true; p.position.set(-.3 + i * .14, .772, -.35); });
    stand(babcia, .9, -.2, -.9); band.visible = true; sunglass.visible = true; glasses.visible = false; babcia.setFace('happy'); babcia.shR.rotation.x = -1.4; babcia.elR.rotation.x = -.8; shaker.visible = true; holdIn(babcia, shaker, 'R', -.05);
    bag.visible = true; bag.position.set(.25, .772, -.05); bag.rotation.y = -.2; heroL.intensity = 2.2; heroL.position.set(.2, 1.4, .6);
    const k = rg(t, 28.45, 34.2); setCam([lerp(.25, .3, k), 1.3, lerp(1.4, 1.55, k)], [.15, 1.05, -.3], 52);
  }
  if (t >= 24.85) glasses.visible = !sunglass.visible; else glasses.visible = true;
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('chudy', 1.36, 2.5); P('trzy', 4.16, 5.82); P('gotuje', 7.52, 8.9); P('wan', 12.56, 13.45); P('g21', 13.52, 17.45); P('cukru', 16.0, 17.45); P('podej', 18.0, 19.65); P('lody', 21.76, 24.85); P('dziadek', 27.72, 28.45);
  const cta = rg(t, 28.4, 28.8); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(28.48); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 29.0 ? 1 : 0)));
  show('claim', pop(30.24), 0, 1);
  captions(t);
}
