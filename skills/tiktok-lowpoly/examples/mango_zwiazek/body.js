// ================= POUCHER MANGO LIGHT (low-poly): związek — mango czy mocne =================
seed = 7311;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
const BG = new THREE.Color(0xe8dcc8); scene.background = BG.clone(); scene.fog = new THREE.Fog(0xe8dcc8, 9, 22);
const hemi = new THREE.HemisphereLight(0xfff6e8, 0x5a4a3a, .75); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffeccc, 1.3); sun.position.set(-3, 5, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.002;
const sc = sun.shadow.camera; sc.left = sc.bottom = -5; sc.right = sc.top = 5; sc.near = .5; sc.far = 16; scene.add(sun, sun.target);
const heroL = new THREE.PointLight(0xff9a2a, 0, 2.6, 1.3); scene.add(heroL);
const pinkL = new THREE.PointLight(0xff2a8a, 0, 2.4, 1.3); scene.add(pinkL);
const redL = new THREE.PointLight(0xff2a1a, 0, 5, 1.2); scene.add(redL);
const T = {};
T.wood = tex(16, 16, (g) => { for (let y = 0; y < 16; y += 4) { noise(g, 0, y, 16, 4, 0xb88a5a, .07); px(g, 0, y + 3, '#8a6038', 16, 1); px(g, (y * 5) % 16, y, '#8a6038', 1, 4); } }, true);
T.wall = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xf0e6d4, .02); }, true);
T.rug = tex(32, 32, (g) => { px(g, 0, 0, '#c84a3a', 32, 32); px(g, 2, 2, '#f0d8a8', 28, 28); px(g, 4, 4, '#c84a3a', 24, 24); for (let i = 6; i < 26; i += 4) px(g, i, 6, '#f0d8a8', 2, 20); }, false);
T.win = tex(32, 48, (g) => { for (let y = 0; y < 48; y++) px(g, 0, y, col(0x8ac8f8, 1.1 - y / 140), 32, 1); px(g, 0, 36, '#6aa85a', 32, 12); px(g, 15, 0, '#f4f0e8', 2, 48); px(g, 0, 23, '#f4f0e8', 32, 2); }, false);
T.clock = tex(32, 32, (g) => { px(g, 0, 0, '#000', 32, 32); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(16, 16, 15, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; px(g, 16 + Math.cos(a) * 12 | 0, 16 + Math.sin(a) * 12 | 0, '#2a2a2a', 2, 2); } }, false);
T.wc = tex(16, 16, (g) => { px(g, 0, 0, '#2a6ac8', 16, 16); ptext(g, 'WC', 8, 8, 8, '#ffffff'); }, false);
T.photo = tex(16, 12, (g) => { px(g, 0, 0, '#f8f0e0', 16, 12); px(g, 1, 1, '#8ac8f8', 14, 10); px(g, 4, 5, '#ff9a2a', 3, 6); px(g, 9, 5, '#2a4aa8', 3, 6); px(g, 4, 3, '#f0c8a8', 3, 2); px(g, 9, 3, '#f0c8a8', 3, 2); px(g, 7, 4, '#e83a5a', 2, 2); }, false);
T.lidM = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64);
  g.fillStyle = '#ff8a1a'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#7ae83a'; g.beginPath(); g.arc(32, 32, 30, 2.2, 3.6); g.lineTo(32, 32); g.fill(); g.fillStyle = '#0a0604'; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.fill();
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 20 + rnd() * 8; px(g, 32 + Math.cos(a) * r | 0, 32 + Math.sin(a) * r | 0, rnd() < .5 ? '#ffb43a' : '#9aff5a'); }
  ptext(g, 'ML', 32, 12, 9, '#ffffff'); ptext(g, 'POUCHER', 32, 24, 11, '#ffffff'); ptext(g, 'MANGO', 32, 33, 8, '#ffb020');
  px(g, 21, 37, '#3a7aff', 22, 6); px(g, 32, 37, '#c83aff', 11, 6); ptext(g, 'LIGHT', 32, 40, 5, '#ffffff'); px(g, 20, 45, '#e8601a', 24, 8); ptext(g, '111', 32, 49, 7, '#ffffff'); }, false);
T.lidP = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64);
  g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#0a0408'; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.fill();
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 20 + rnd() * 8; px(g, 32 + Math.cos(a) * r | 0, 32 + Math.sin(a) * r | 0, rnd() < .5 ? '#ff5ab0' : '#ffffff'); }
  ptext(g, 'ML', 32, 13, 10, '#ffffff'); ptext(g, 'POUCHER', 32, 26, 11, '#ffe0f0'); ptext(g, 'EXTREME', 32, 37, 6, '#ff4aa8'); px(g, 20, 45, '#c8105a', 24, 9); ptext(g, '333', 32, 49, 7, '#ffffff'); }, false);
T.sky = tex(8, 64, (g) => { for (let y = 0; y < 64; y++) px(g, 0, y, `rgb(${255},${150 + y * 1.4 | 0},${80 + y * 1.2 | 0})`, 8, 1); }, false);
const M = {
  wood: lam({ map: T.wood }), wall: lam({ map: T.wall }), rug: lam({ map: T.rug }), win: basic({ map: T.win }), trim: lam({ color: 0xf8f4ec }),
  couch: lam({ color: 0x5a7a9a }), couchD: lam({ color: 0x4a6a8a }), pillowO: lam({ color: 0xffa83a }), pillowB: lam({ color: 0xe8e0d0 }), table: lam({ color: 0x8a5a3a }), dark: lam({ color: 0x2a2420 }),
  fridge: lam({ color: 0xf4f4f8 }), fridgeIn: basic({ color: 0xf8fff8 }), shelf: lam({ color: 0xc8d8e0 }), door: lam({ color: 0xa8784a }), knob: lam({ color: 0xd8c060 }), wc: basic({ map: T.wc }), clock: basic({ map: T.clock }), hand: basic({ color: 0x111111 }),
  photo: basic({ map: T.photo }), frame: lam({ color: 0x3a2a1a }), plant: lam({ color: 0x3a8a3a }), pot: lam({ color: 0xd88a5a }),
  tape: basic({ color: 0xffd400 }), tapeR: lam({ color: 0xffc800 }),
  lidM: lam({ map: T.lidM }), lidP: lam({ map: T.lidP }), tin: lam({ color: 0x0b0b0b }), tinIn: lam({ color: 0x1a1a1a }), pouch: lam({ color: 0xffffff }), black: lam({ color: 0x0a0a0a }), glint: basic({ color: 0xffffff }), flag: lam({ color: 0xffffff }), stick: lam({ color: 0x8a6a3a }),
  sand: lam({ color: 0xf0d090 }), sea: lam({ color: 0x2a9ad8 }), sunD: basic({ color: 0xfff0a0 }), trunk: lam({ color: 0x8a5a2a }), leaf: lam({ color: 0x2a9a3a }), mango: lam({ color: 0xffa020 }), mangoG: lam({ color: 0x8ac83a }), sky: basic({ map: T.sky }),
};
// ---- apartment
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(10, 10), 10, 10), M.wood); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 1); scene.add(fl);
const backW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(10, 3.4), 8, 1), M.wall); backW.position.set(0, 1.7, -2.4); scene.add(backW);
const leftW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(10, 3.4), 8, 1), M.wall); leftW.position.set(-2.9, 1.7, 1.5); leftW.rotation.y = Math.PI / 2; scene.add(leftW);
const rightW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(10, 3.4), 8, 1), M.wall); rightW.position.set(3.2, 1.7, 1.5); rightW.rotation.y = -Math.PI / 2; scene.add(rightW);
box(scene, 10, .1, 10, M.wall, 0, 3.4, 1); box(scene, 6.1, .1, .04, M.trim, .15, .05, -2.38);
const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), M.win); win.position.set(-1.3, 1.75, -2.38); scene.add(win); box(scene, 1.25, .06, .1, M.trim, -1.3, 1.08, -2.36);
const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.4), M.rug); rug.rotation.x = -Math.PI / 2; rug.position.set(-1.25, .004, -.75); scene.add(rug);
const couch = grp(scene, -1.3, 0, -1.75); box(couch, 1.9, .36, .8, M.couch, 0, .2, 0); box(couch, 1.9, .55, .22, M.couchD, 0, .55, -.32); for (const s of [-1, 1]) box(couch, .2, .55, .8, M.couchD, s * .95, .3, 0);
const p1 = box(couch, .3, .3, .1, M.pillowO, -.62, .53, -.17); p1.rotation.z = .2; const p2 = box(couch, .3, .3, .1, M.pillowB, .62, .53, -.17); p2.rotation.z = -.2;
const table = grp(scene, -1.3, 0, -.55); box(table, .9, .05, .5, M.table, 0, .42, 0); for (const [x, z] of [[-.4, -.2], [.4, -.2], [-.4, .2], [.4, .2]]) box(table, .05, .4, .05, M.dark, x, .2, z);
const frames = [[-2.1, 1.9], [-.55, 2.05]].map(([x, y]) => { const f = grp(scene, x, y, -2.37); box(f, .44, .34, .03, M.frame); const p = new THREE.Mesh(new THREE.PlaneGeometry(.38, .28), M.photo); p.position.z = .017; f.add(p); return f; });
const clock = new THREE.Mesh(new THREE.CircleGeometry(.22, 16), M.clock); clock.position.set(.4, 2.45, -2.37); scene.add(clock);
const hMin = grp(scene, .4, 2.45, -2.36), hHr = grp(scene, .4, 2.45, -2.362); box(hMin, .02, .18, .005, M.hand, 0, .085, 0); box(hHr, .025, .11, .005, M.hand, 0, .05, 0);
const plant = grp(scene, -2.5, 0, -2.0); cyl(plant, .18, .14, .35, 8, M.pot, 0, .175, 0); for (let i = 0; i < 7; i++) { const l = box(plant, .1, .5, .03, M.plant, 0, .55, 0); l.rotation.set((rnd() - .5) * .9, i, (rnd() - .5) * .9); }
// her half: fridge + bathroom door
const fridge = grp(scene, 1.35, 0, -2.0); box(fridge, .72, 1.75, .06, M.fridge, 0, .875, -.27); for (const sx of [-.33, .33]) box(fridge, .06, 1.75, .6, M.fridge, sx, .875, 0); box(fridge, .72, .06, .6, M.fridge, 0, 1.72, 0); box(fridge, .72, .1, .6, M.fridge, 0, .05, 0); const fin = new THREE.Mesh(new THREE.PlaneGeometry(.6, 1.6), M.fridgeIn); fin.position.set(0, .88, -.235); fridge.add(fin); const fLight = new THREE.PointLight(0xe8fff8, 0, 1.5, 1); fLight.position.set(0, 1.2, .1); fridge.add(fLight);
for (const y of [.45, .85, 1.25]) box(fridge, .62, .02, .4, M.shelf, 0, y, .08); const fFood = [0xff9a2a, 0x3ac85a, 0xe83a3a, 0xffd400, 0xf8f8f8, 0x8a5aff]; fFood.forEach((c, i) => box(fridge, .1, .14, .1, lam({ color: c }), -.22 + (i % 3) * .22, .53 + (i / 3 | 0) * .4, .12));
const fDoor = grp(fridge, -.36, 0, .3); box(fDoor, .72, 1.75, .05, M.fridge, .36, .875, .025); box(fDoor, .04, .4, .04, M.knob, .66, 1.1, .07);
const bDoor = grp(scene, 2.45, 0, -2.36); box(bDoor, .82, 1.95, .05, M.door, 0, .975, 0); box(bDoor, .06, .06, .06, M.knob, .3, 1.0, .05); const wcS = new THREE.Mesh(new THREE.PlaneGeometry(.2, .2), M.wc); wcS.position.set(0, 1.55, .03); bDoor.add(wcS);
box(scene, .95, .06, .08, M.trim, 2.45, 1.98, -2.36);
// tape line through the middle of the apartment
const TAPE_X = .35; const tape = box(scene, .07, .006, 1, M.tape, TAPE_X, .006, 0); const tapeWall = box(scene, .07, 1, .006, M.tape, TAPE_X, 1, -2.375); const tapeRoll = grp(scene); cyl(tapeRoll, .07, .07, .045, 12, M.tapeR, 0, 0, 0).rotation.z = Math.PI / 2;
// ---- beach set (vacation flash)
const B = grp(scene, 30, 0, 0); const sand = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), M.sand); sand.rotation.x = -Math.PI / 2; sand.position.set(0, .002, 1); B.add(sand);
const sea = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), M.sea); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.02, -18); B.add(sea);
const skyP = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), M.sky); skyP.position.set(0, 8, -30); B.add(skyP); const sunD = new THREE.Mesh(new THREE.CircleGeometry(2.4, 20), M.sunD); sunD.position.set(-1.5, 3.4, -28); B.add(sunD);
function palm(x, z, h) { const p = grp(B, x, 0, z); for (let i = 0; i < 6; i++) { const s = cyl(p, .1 - i * .008, .12 - i * .008, h / 6, 6, M.trunk, i * .05, h / 12 + i * h / 6, 0); s.rotation.z = -.05; }
  for (let i = 0; i < 6; i++) { const l = grp(p, .3, h, 0); l.rotation.y = i / 6 * 6.28; const lf = box(l, .2, .03, 1.1, M.leaf, 0, -.15, .5); lf.rotation.x = .35; } return p; }
palm(-1.7, -1.2, 2.8); palm(2.0, -2.2, 3.3);
const chairB = grp(B, .2, 0, -.4); box(chairB, .6, .05, 1.2, lam({ color: 0xff5a3a }), 0, .3, 0).rotation.x = -.15;
// ---- people
const ona = person({ shirt: 0xff9a2a, pants: 0x2a4a8a, hair: 0x7a3a1a, skin: 0xf0c8a8 }); scene.add(ona.g); box(ona.head, .34, .42, .08, lam({ color: 0x7a3a1a }), 0, .14, -.15); box(ona.head, .06, .3, .06, lam({ color: 0x7a3a1a }), -.17, .1, -.05); box(ona.head, .06, .3, .06, lam({ color: 0x7a3a1a }), .17, .1, -.05);
const on = person({ shirt: 0x3a4a8a, pants: 0x2a2f3a, hair: 0x2a1a10, skin: 0xe8b48a }); scene.add(on.g);
const shades = grp(on.head, 0, .2, .16); box(shades, .3, .05, .02, M.black, 0, 0, 0); box(shades, .11, .07, .02, M.black, -.07, -.02, 0); box(shades, .11, .07, .02, M.black, .07, -.02, 0); const sgl = box(shades, .03, .015, .005, M.glint, -.09, 0, .012);
const bulge = box(on.head, .1, .04, .02, lam({ color: 0xe8b48a }), 0, .15, .155);
const flag = grp(scene); box(flag, .025, .8, .025, M.stick, 0, .4, 0); const flagC = box(flag, .4, .28, .01, M.flag, .2, .65, 0);
// ---- props
function mkTin(lid) { const tin = grp(scene); cyl(tin, .06, .06, .026, 18, M.tin, 0, .013, 0); const lidG = grp(tin, 0, .026, -.06); cyl(lidG, .062, .062, .012, 18, M.tin, 0, .006, .06);
  const lf = new THREE.Mesh(new THREE.CircleGeometry(.062, 18), lid); lf.rotation.x = -Math.PI / 2; lf.position.set(0, .0125, .06); lidG.add(lf); cyl(tin, .055, .055, .003, 18, M.tinIn, 0, .024, 0);
  const ps = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = i ? .033 : 0; const p = box(tin, .03, .008, .018, M.pouch, Math.cos(a) * r, .026, Math.sin(a) * r); p.rotation.y = a; ps.push(p); } tin.lidG = lidG; tin.ps = ps; return tin; }
const tinM = mkTin(M.lidM), tinM2 = mkTin(M.lidM), tinP = mkTin(M.lidP); const pouch = box(scene, .03, .008, .018, M.pouch);
const mangoF = grp(scene); const mf = cyl(mangoF, .09, .08, .2, 10, M.mango); mf.scale.set(1, 1, .8); mf.rotation.z = Math.PI / 2; box(mangoF, .03, .05, .03, M.mangoG, -.1, .05, 0);
const glow = sparkleSet(16, 0xffb020), spk = sparkleSet(14, 0xffd400), spkP = sparkleSet(12, 0xff4aa8);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
fin.castShadow = false;
// ---- helpers
function seat(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, -.44, z); sit(P); P.shL.rotation.z = .1; P.shR.rotation.z = -.1; }
function stand(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function crossArms(P) { P.shL.rotation.x = P.shR.rotation.x = -.95; P.shL.rotation.z = .3; P.shR.rotation.z = -.3; P.elL.rotation.x = P.elR.rotation.x = -1.2; P.elL.rotation.y = .9; P.elR.rotation.y = -.9; }
function hold(P, obj, side = 'R', dy = .04, s = 1) { P.g.updateMatrixWorld(true); const h = handPos(P, side); obj.visible = true; obj.scale.setScalar(s); obj.position.set(h.x, h.y + dy, h.z); }
function raise(P, side, k) { P['sh' + side].rotation.x = lerp(0, -1.25, k); P['el' + side].rotation.x = lerp(0, -.9, k); P['sh' + side].rotation.z = (side === 'R' ? -.3 : .3) * k; }
function clockAt(min) { hMin.rotation.z = -min / 60 * 6.283; hHr.rotation.z = -(7 + min / 60) / 12 * 6.283; }
function setTape(k) { tape.visible = k > 0; tape.scale.z = Math.max(.001, k * 4.4); tape.position.z = -2.4 + k * 2.2; tapeWall.visible = true; }

function renderAt(t) {
  seed = 11;
  [ona, on].forEach(P => { P.g.visible = true; P.g.rotation.set(0, 0, 0); resetPose(P); P.setFace('n'); });
  shades.visible = false; bulge.visible = false; flag.visible = false; mangoF.visible = false;
  [tinM, tinM2, tinP].forEach(x => { x.visible = false; x.scale.setScalar(1); x.rotation.set(0, 0, 0); x.lidG.rotation.x = 0; x.lidG.position.set(0, .026, -.06); x.ps[0].visible = true; });
  pouch.visible = false; pouch.scale.setScalar(1); tapeRoll.visible = false; fDoor.rotation.y = 0; fLight.intensity = 0;
  [glow, spk, spkP].forEach(a => a.forEach(p => p.visible = false)); heroL.intensity = 0; heroL.color.set(0xff9a2a); pinkL.intensity = 0; redL.intensity = 0; hemi.intensity = .75; sun.intensity = 1.3;
  scene.background.copy(BG); scene.fog.color.copy(BG); scene.fog.near = 9; scene.fog.far = 22; sun.position.set(-3, 5, 4); sun.target.position.set(0, 0, 0);
  clockAt(0); setTape(t > 12.2 ? eio(rg(t, 12.2, 13.8)) : 0); tapeWall.visible = t > 12.0;
  seat(ona, -.95, -1.6); seat(on, -1.7, -1.6);
  let shake = 0;

  if (t < 4.3) { // pół roku razem... pierwszy kryzys
    const turn = smooth(1.8, 2.4, t); on.head.rotation.y = .55 * turn; ona.head.rotation.y = -.55 * turn; on.setFace(t < 2.4 ? 'happy' : t < 3.4 ? 'meh' : 'angry'); ona.setFace(t < 2.4 ? 'happy' : t < 3.4 ? 'meh' : 'angry');
    if (t > 3.4) { redL.intensity = 1.0 * smooth(3.4, 3.8, t); redL.position.set(-1.3, 2.2, -.4); shake = t < 3.8 ? .008 : 0; }
    const k = eio(rg(t, 0, 4.3)); setCam([lerp(-.9, -1.2, k), lerp(1.8, 1.6, k), lerp(2.6, 1.9, k)], [-1.3, lerp(1.0, .95, k), -1.6], 50);
  } else if (t < 6.35) { // Ona: tylko mango
    on.head.rotation.y = .55; on.setFace('angry'); ona.setFace('happy'); const r = eo(rg(t, 4.3, 4.7)); raise(ona, 'R', r); ona.head.rotation.y = -.2;
    hold(ona, tinM, 'R', .06, 2.8); tinM.rotation.set(1.25, 0, 0); heroL.intensity = 1.2; heroL.position.set(-.6, 1.4, -.6); sparkle(glow, t, tinM.position.x, tinM.position.y - .1, tinM.position.z, .35);
    const k = eio(rg(t, 4.3, 6.35)); setCam([lerp(-.55, -.6, k), lerp(1.4, 1.35, k), lerp(1.75, 1.45, k)], [-.85, 1.05, -1.55], 46);
  } else if (t < 8.9) { // Ja: tylko mocne
    ona.head.rotation.y = -.55; ona.setFace('angry'); on.setFace('angry'); const r = eo(rg(t, 6.35, 6.75)); raise(on, 'R', r); on.head.rotation.y = .15;
    hold(on, tinP, 'R', .06, 2.8); tinP.rotation.set(1.25, 0, 0); pinkL.intensity = 1.3; pinkL.position.set(-1.5, 1.4, -.6); sparkle(spkP, t, tinP.position.x, tinP.position.y - .1, tinP.position.z, .35);
    const k = eio(rg(t, 6.35, 8.9)); setCam([lerp(-2.0, -1.95, k), lerp(1.4, 1.35, k), lerp(1.75, 1.45, k)], [-1.6, 1.05, -1.55], 46);
  } else if (t < 11.6) { // 3 godziny kłótni
    stand(ona, 1.05, -.7, -Math.PI / 2 + .25); stand(on, -.35, -.7, Math.PI / 2 - .25); ona.setFace('angry'); on.setFace('angry');
    const a = Math.sin(t * 9), b = Math.sin(t * 9 + 1.6); ona.shR.rotation.x = -1.3 + a * .5; ona.elR.rotation.x = -.6; ona.shL.rotation.x = -.6 - b * .4; on.shR.rotation.x = -1.3 + b * .5; on.elR.rotation.x = -.6; on.shL.rotation.x = -.6 - a * .4;
    ona.head.rotation.x = .1 * Math.sin(t * 11); on.head.rotation.x = .1 * Math.sin(t * 11 + 2); clockAt(180 * eio(rg(t, 9.2, 11.4)));
    redL.intensity = 1.4; redL.position.set(.35, 2.4, .4); hemi.intensity = .55; shake = .006;
    const k = eio(rg(t, 8.9, 11.6)); setCam([.35, lerp(1.75, 1.85, k), lerp(3.9, 3.5, k)], [.35, lerp(1.3, 1.45, k), -1.2], 48);
  } else if (t < 14.2) { // taśma przez środek mieszkania
    stand(ona, 1.25, -.1, -.15); stand(on, -.55, -.1, .15); crossArms(ona); crossArms(on); ona.setFace('angry'); on.setFace('angry'); ona.head.rotation.y = -.3; on.head.rotation.y = .3;
    const k2 = eio(rg(t, 12.2, 13.8)); tapeRoll.visible = t < 13.9; tapeRoll.position.set(TAPE_X, .07, -2.4 + k2 * 4.4); tapeRoll.rotation.x = t * 6;
    const k = eio(rg(t, 11.6, 14.2)); setCam([lerp(.3, .4, k), lerp(3.05, 3.15, k), lerp(3.4, 3.2, k)], [.38, .2, lerp(-.9, -.8, k)], 55);
  } else if (t < 16.8) { // jej połowa: lodówka i łazienka
    on.g.visible = false; stand(ona, 2.05, -.6, -.35); ona.setFace('happy'); fDoor.rotation.y = -1.9 * eo(rg(t, 14.4, 15.0)); fLight.intensity = 1.2 * eo(rg(t, 14.4, 15.0));
    const p1 = smooth(14.5, 14.8, t), p2 = smooth(15.9, 16.2, t); ona.shR.rotation.x = -1.4 * p1 * (1 - p2); ona.shR.rotation.z = .6 * p1 * (1 - p2); ona.shL.rotation.x = -1.4 * p2; ona.shL.rotation.z = -.6 * p2; ona.head.rotation.y = lerp(.5 * p1, -.5, p2);
    sparkle(spk, t, 1.35, 1.1, -1.6, .5);
    const k = eio(rg(t, 14.2, 16.8)); setCam([lerp(1.5, 1.65, k), lerp(1.75, 1.65, k), lerp(3.1, 2.7, k)], [1.75, 1.0, -1.5], 50);
  } else if (t < 20.1) { // moja: kanapa i... nic więcej
    ona.g.visible = false; seat(on, -1.3, -1.6); on.setFace(t < 18.9 ? 'meh' : 'tired'); on.head.rotation.x = t > 18.9 ? .25 : 0; on.shL.rotation.x = on.shR.rotation.x = -.3;
    const d = smooth(18.9, 19.5, t); hemi.intensity = lerp(.75, .35, d); sun.intensity = lerp(1.3, .5, d);
    const k = eio(rg(t, 16.8, 20.1)); setCam([-1.3, lerp(1.6, 1.4, k), lerp(2.3, 1.3, k)], [-1.3, .95, -1.6], 50);
  } else if (t < 21.3) { // a powód?
    on.g.visible = false; ona.g.visible = false; tinM.visible = true; tinM.position.set(-1.3, .445, -.5); tinM.scale.setScalar(1.6); heroL.intensity = .8; heroL.position.set(-1.3, 1.0, 0);
    const k = eo(rg(t, 20.1, 20.7)); setCam([lerp(-.3, -1.3, k), lerp(1.6, .85, k), lerp(1.2, .25, k)], [-1.3, .5, -.5], 46);
  } else if (t < 31.0) { // hero: Mango Light 111 mg/g, 66,6 mg, 0 nik, 0 tyt
    on.g.visible = false; ona.g.visible = false; tinM.visible = true; tinM.scale.setScalar(2.2); tinM.position.set(-1.3, .445, -.5); const lo = eo(rg(t, 21.4, 21.85));
    tinM.position.y = .445 + .12 * lo + Math.sin(t * 1.6) * .012; tinM.rotation.set(.5 * lo, Math.sin(t * .7) * .25, 0);
    mangoF.visible = true; mangoF.position.set(-1.68, .53, -.66); mangoF.rotation.y = .6;
    pouch.visible = true; const r = eo(rg(t, 21.6, 22.3)); pouch.position.set(-1.3 + r * .3, .47 + r * .22, -.45); pouch.rotation.set(Math.sin(t * 1.3) * .4, t * 1.2, Math.cos(t) * .3); pouch.scale.setScalar(1.6 * (1 + r * .7));
    heroL.intensity = .45; heroL.position.set(-1.2, 1.1, .2); heroL.color.set(0xffd0a0); sparkle(glow, t, -1.3, .55, -.5, .35); hemi.intensity = .85; sun.intensity = 1.0;
    if (t < 25.1) { const k = rg(t, 21.3, 25.1); const a = lerp(-.5, .2, eio(k)); setCam([-1.3 + Math.sin(a) * 1.25, lerp(1.1, 1.0, k), -.5 + Math.cos(a) * 1.25], [-1.33, .55, -.5], 46); }
    else if (t < 28.6) { const k = rg(t, 25.1, 28.6); setCam([lerp(-.85, -.9, k), .78, lerp(.0, -.1, k)], [-1.0, .69, -.45], 44); }
    else { const k = rg(t, 28.6, 31.0); const a = lerp(.3, .8, eio(k)); setCam([-1.3 + Math.sin(a) * 1.3, lerp(1.05, 1.1, k), -.5 + Math.cos(a) * 1.3], [-1.33, .55, -.5], 46); }
  } else if (t < 34.3) { // ona: light to nie wstyd, tylko rozsądek
    on.g.visible = false; stand(ona, 1.1, -.6, -.35); ona.setFace('happy'); crossArms(ona); ona.head.rotation.y = .1;
    if (t > 32.6) { ona.shR.rotation.set(-2.5, 0, -.2 + Math.sin(t * 14) * .25); ona.elR.rotation.set(-.2, 0, 0); ona.setFace('n'); }
    hold(ona, tinM, 'L', .02, 1.4); tinM.rotation.set(.5, 0, 0); heroL.intensity = .7; heroL.position.set(1.0, 1.4, .3);
    const k = eio(rg(t, 31.0, 34.3)); setCam([lerp(.7, .75, k), lerp(1.65, 1.6, k), lerp(2.3, 1.9, k)], [1.05, 1.3, -.6], 46);
  } else if (t < 36.35) { // ja: light to...
    ona.g.visible = false; stand(on, -.4, -.5, .3); on.setFace(t < 35.6 ? 'angry' : 'shock'); const r = eo(rg(t, 34.4, 34.7)); on.shR.rotation.x = -2.6 * r; on.elR.rotation.x = -.2 * r;
    if (t > 35.6) { on.head.rotation.x = -.08; shake = t < 35.8 ? .01 : 0; }
    const k = eio(rg(t, 34.3, 36.35)); setCam([lerp(.0, -.05, k), lerp(1.65, 1.6, k), lerp(2.1, 1.8, k)], [-.35, 1.35, -.5], 46);
  } else if (t < 38.0) { // dobra, spróbowałem
    ona.g.visible = false; stand(on, -.4, -.5, .3); on.setFace(t > 37.4 ? 'happy' : 'meh'); on.shL.rotation.x = -1.0; on.elL.rotation.x = -.9; on.shL.rotation.z = .35;
    hold(on, tinM, 'L', .03, 1.2); tinM.lidG.rotation.x = -1.9; tinM.ps[0].visible = false; const tp = tinM.position.clone();
    const s = smooth(36.5, 37.0, t); on.shR.rotation.x = lerp(0, -1.5, s); on.elR.rotation.x = lerp(0, -1.55, s); on.shR.rotation.z = lerp(0, .45, s);
    on.g.updateMatrixWorld(true); const hp = handPos(on, 'R'); const mouth = new THREE.Vector3(0, 1.73, .16).applyMatrix4(on.g.matrixWorld); const q2 = smooth(36.5, 36.8, t), q = smooth(36.95, 37.3, t);
    pouch.visible = t < 37.35; pouch.scale.setScalar(2); pouch.position.set(lerp(tp.x, hp.x, q2), lerp(tp.y + .03, hp.y + .07, q2), lerp(tp.z, hp.z, q2)); pouch.position.lerp(mouth, q); pouch.rotation.set(0, t * 2, .3);
    bulge.visible = t > 37.35; heroL.intensity = .9; heroL.position.set(-.2, 1.7, .4);
    const k = rg(t, 36.35, 38.0); setCam([lerp(-.05, -.1, k), lerp(1.7, 1.68, k), lerp(1.9, 1.7, k)], [-.38, 1.45, -.5], 44);
  } else if (t < 39.6) { // smakuje jak wakacje
    ona.g.visible = false; stand(on, 30.2, .1, -.15); on.setFace('happy'); shades.visible = true; bulge.visible = true; sgl.visible = Math.sin(t * 5) > .2;
    const u = eo(rg(t, 38.0, 38.35)); on.shL.rotation.x = on.shR.rotation.x = -2.8 * u; on.shL.rotation.z = .35 * u; on.shR.rotation.z = -.35 * u; on.g.position.y = Math.abs(Math.sin(t * 7)) * .05;
    scene.background.set(0xffc080); scene.fog.color.set(0xffc080); scene.fog.near = 20; scene.fog.far = 60; hemi.intensity = 1.0; sun.intensity = 1.5; sun.position.set(27, 5, 4); sun.target.position.set(30, 0, 0);
    sparkle(spk, t, 30.2, 1.4, .1, .9);
    const k = eio(rg(t, 38.0, 39.6)); setCam([lerp(30.6, 30.4, k), lerp(1.3, 1.35, k), lerp(3.4, 3.0, k)], [30.2, lerp(1.45, 1.5, k), -.3], 50);
  } else if (t < 41.15) { // przegrałem
    stand(on, -.3, -.5, .35); stand(ona, 1.1, -.65, -.45); on.setFace('meh'); bulge.visible = true; ona.setFace('happy');
    const u = eo(rg(t, 39.6, 39.9)); on.shR.rotation.x = -1.9 * u; flag.visible = true; on.g.updateMatrixWorld(true); const h = handPos(on, 'R'); flag.position.set(h.x, h.y - .45, h.z); flag.rotation.set(0, .4, Math.sin(t * 6) * .15); flagC.rotation.y = Math.sin(t * 9) * .3;
    ona.shL.rotation.x = ona.shR.rotation.x = -2.8; ona.shL.rotation.z = .3; ona.shR.rotation.z = -.3; ona.g.position.y = Math.abs(Math.sin(t * 8)) * .07; sparkle(glow, t, 1.1, 1.6, -.65, .7);
    const k = eio(rg(t, 39.6, 41.15)); setCam([lerp(.4, .4, k), lerp(1.75, 1.7, k), lerp(4.2, 3.9, k)], [.4, 1.45, -.6], 50);
  } else if (t < 44.0) { // 2 puszki = 10% taniej
    on.g.visible = false; ona.g.visible = false; tinM.visible = tinM2.visible = true; const a = eo(rg(t, 41.2, 41.65)), b = eo(rg(t, 41.8, 42.25));
    tinM.scale.setScalar(1.6); tinM2.scale.setScalar(1.6); tinM.position.set(lerp(-1.9, -1.42, a), .445, -.5); tinM.rotation.y = (1 - a) * 4; tinM2.position.set(lerp(-.6, -1.17, b), .445, -.5); tinM2.rotation.y = -(1 - b) * 4;
    heroL.intensity = 1.1; heroL.position.set(-1.3, 1.0, .1); sparkle(glow, t, -1.3, .52, -.5, .4); if (t > 42.3) sparkle(spk, t * 1.4, -1.3, .6, -.5, .5);
    const k = rg(t, 41.15, 44.0); setCam([lerp(-1.3, -1.3, k), lerp(.92, .88, k), lerp(.35, .22, k)], [-1.3, .5, -.5], 46);
  } else if (t < 49.0) { // mango czy mocne? — split apartment
    stand(on, -.45, -.3, .25); stand(ona, 1.15, -.3, -.25); on.setFace('angry'); ona.setFace('angry'); bulge.visible = true;
    const r = eo(rg(t, 44.2, 44.6)); raise(on, 'R', r); raise(ona, 'L', r); on.shR.rotation.z = -.3 * r; ona.shL.rotation.z = .3 * r; hold(on, tinP, 'R', .06, 2.6); hold(ona, tinM, 'L', .06, 2.6); tinP.rotation.x = tinM.rotation.x = 1.0;
    on.head.rotation.y = ona.head.rotation.y = 0; if (t > 46.2) { on.head.rotation.y = .5; ona.head.rotation.y = -.5; }
    heroL.intensity = 1.0; heroL.position.set(1.3, 1.9, .3); pinkL.intensity = 1.0; pinkL.position.set(-.6, 1.9, .3);
    const k = eio(rg(t, 44.0, 49.0)); setCam([.35, lerp(2.0, 1.9, k), lerp(4.3, 4.0, k)], [.35, 1.15, -.6], 50);
  } else { // CTA backdrop
    on.g.visible = false; ona.g.visible = false; tinM.visible = tinM2.visible = true; tinM.scale.setScalar(1.6); tinM2.scale.setScalar(1.6); tinM.position.set(-1.42, .445, -.5); tinM2.position.set(-1.17, .445, -.5);
    heroL.intensity = 1.2; heroL.position.set(-1.3, 1.0, .1); sparkle(glow, t, -1.3, .52, -.5, .4);
    const k = rg(t, 49.0, 52.0); setCam([-1.3, lerp(1.05, 1.0, k), lerp(.5, .4, k)], [-1.3, .6, -.5], 46);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('pol', .3, 3.3); P('kryz', 3.4, 4.3); P('tm', 5.1, 6.35); P('tmo', 7.4, 8.9); P('h3', 9.9, 11.6); P('tas', 12.4, 14.2); P('jej', 15.2, 16.8); P('moja', 17.5, 18.95); P('nic', 19.0, 20.1); P('pow', 20.4, 21.3);
  P('nm', 21.4, 31.0); P('t111', 22.7, 31.0); P('t66', 25.2, 31.0); P('nik', 29.1, 31.0); P('tyt', 30.1, 31.0); P('roz', 31.5, 34.3); P('lto', 35.2, 36.35); P('spr', 36.9, 38.0); P('wak', 38.1, 39.6); P('prz', 40.0, 41.15);
  P('kup2', 41.9, 44.0); P('tmg', 46.2, 49.0); P('vs', 46.6, 49.0); P('tmc', 46.9, 49.0); P('kom', 47.6, 49.0);
  const cta = rg(t, 49.0, 49.4); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(49.08); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 49.5 ? 1 : 0)));
  const c3 = pop(49.3); show('kupcta', c3, 0, (.85 + .15 * c3) * (1 + .04 * Math.sin(t * 7 + 1) * (t > 49.8 ? 1 : 0)));
  show('warn', pop(49.5) * .95, 0, 1);
  captions(t);
}
