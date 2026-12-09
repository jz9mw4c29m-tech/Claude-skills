// ================= POUCHER SWEET RASPBERRY (low-poly): biuro — team kawa vs team woreczek =================
seed = 5150;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0xc8d8e8); scene.fog = new THREE.Fog(0xc8d8e8, 9, 20);
const hemi = new THREE.HemisphereLight(0xf4f8ff, 0x4a4a52, .75); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d8, 1.3); sun.position.set(-4, 5, 3); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.002;
const sc = sun.shadow.camera; sc.left = sc.bottom = -5; sc.right = sc.top = 5; sc.near = .5; sc.far = 16; scene.add(sun, sun.target);
const heroL = new THREE.PointLight(0xff3a9a, 0, 2.4, 1.3); scene.add(heroL);
const redL = new THREE.PointLight(0xff2a1a, 0, 4, 1.2); scene.add(redL);
const T = {};
T.carpet = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x5a6470, .06); px(g, 0, 0, '#4a525c', 16, 1); px(g, 0, 0, '#4a525c', 1, 16); }, true);
T.wall = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xe8e4dc, .02); px(g, 0, 14, '#b8b4ac', 16, 2); }, true);
T.win = tex(32, 48, (g) => { for (let y = 0; y < 48; y++) px(g, 0, y, col(0x8ab8e8, 1.15 - y / 120), 32, 1); for (let x = 0; x < 32; x += 7) { const h = 14 + (rnd() * 20 | 0); px(g, x, 48 - h, '#7a8a9a', 6, h); for (let yy = 48 - h + 2; yy < 46; yy += 4) for (let xx = x + 1; xx < x + 5; xx += 2) px(g, xx, yy, '#c8e0f8'); }
  px(g, 15, 0, '#d8dce0', 2, 48); px(g, 0, 23, '#d8dce0', 32, 2); }, false);
T.scr = tex(32, 20, (g) => { px(g, 0, 0, '#1a2a4a', 32, 20); px(g, 0, 0, '#2a5aa8', 32, 3); for (let y = 5; y < 18; y += 3) px(g, 2, y, '#8ab8e8', 10 + (rnd() * 16 | 0), 1); px(g, 22, 8, '#3affc0', 7, 7); }, false);
T.clock = tex(32, 32, (g) => { px(g, 0, 0, '#000', 32, 32); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(16, 16, 15, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; px(g, 16 + Math.cos(a) * 12 | 0, 16 + Math.sin(a) * 12 | 0, '#2a2a2a', 2, 2); } }, false);
T.mOk = tex(48, 16, (g) => { px(g, 0, 0, '#0a1a0a', 48, 16); ptext(g, 'GOTOWY', 24, 8, 8, '#3aff6a'); }, false);
T.mErr = tex(48, 16, (g) => { px(g, 0, 0, '#1a0a0a', 48, 16); ptext(g, 'ODKAMIEN.', 24, 5, 6, '#ff4a3a'); ptext(g, '0%', 24, 12, 6, '#ffd400'); }, false);
T.mErr2 = tex(48, 16, (g) => { px(g, 0, 0, '#1a0a0a', 48, 16); ptext(g, 'ODKAMIEN.', 24, 5, 6, '#ff4a3a'); ptext(g, '3%', 24, 12, 6, '#ffd400'); }, false);
T.sign = tex(64, 48, (g) => { px(g, 0, 0, '#fff', 64, 48); px(g, 0, 0, '#c81a1a', 64, 4); px(g, 0, 44, '#c81a1a', 64, 4); ptext(g, 'KUCHNIA', 32, 11, 9, '#111'); ptext(g, 'TYLKO DLA', 32, 21, 7, '#111'); ptext(g, 'KAWOSZY', 32, 30, 9, '#c81a1a'); ptext(g, '☕ ✗ WOREK', 32, 39, 6, '#111'); }, false);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64);
  g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#0a0408'; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.fill();
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 20 + rnd() * 8; px(g, 32 + Math.cos(a) * r | 0, 32 + Math.sin(a) * r | 0, rnd() < .5 ? '#ff5ab0' : '#ffffff'); }
  ptext(g, 'ML', 32, 13, 10, '#ffffff'); ptext(g, 'POUCHER', 32, 26, 11, '#ffe0f0'); ptext(g, 'SWEET', 32, 35, 6, '#ff4aa8'); ptext(g, 'RASPBERRY', 32, 41, 6, '#ff4aa8');
  px(g, 20, 46, '#c8105a', 24, 9); ptext(g, '333', 32, 50, 7, '#ffffff'); }, false);
const M = {
  carpet: lam({ map: T.carpet }), wall: lam({ map: T.wall }), win: basic({ map: T.win }), desk: lam({ color: 0xe8e0d0 }), deskLeg: lam({ color: 0x3a3a42 }), mon: lam({ color: 0x1a1a1e }), scr: basic({ map: T.scr }),
  chair: lam({ color: 0x2a2a32 }), plant: lam({ color: 0x3a8a3a }), pot: lam({ color: 0xc8c0b0 }), clock: basic({ map: T.clock }), hand: basic({ color: 0x111111 }), handR: basic({ color: 0xd81a1a }),
  counter: lam({ color: 0xf4f4f0 }), cab: lam({ color: 0x8a9aa8 }), mach: lam({ color: 0x2a2a2e }), machS: lam({ color: 0xb8bcc4 }), mOk: basic({ map: T.mOk }), mErr: basic({ map: T.mErr }), mErr2: basic({ map: T.mErr2 }),
  sign: basic({ map: T.sign }), mug: lam({ color: 0xffffff }), mugs: [lam({ color: 0xffffff }), lam({ color: 0xd84a3a }), lam({ color: 0x3a6ad8 }), lam({ color: 0xffd400 }), lam({ color: 0x3a3a3a })], coffee: lam({ color: 0x3a1c0c }),
  lid: lam({ map: T.lid }), tin: lam({ color: 0x0b0b0b }), tinIn: lam({ color: 0x1a1a1a }), pouch: lam({ color: 0xf8f2f4 }), black: lam({ color: 0x0a0a0a }), glint: basic({ color: 0xffffff }), paper: lam({ color: 0xf8f8f8 }),
  vapor: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5, depthWrite: false }), bub: basic({ color: 0xffffff }), bubD: basic({ color: 0x222222 }),
};
// ---- room
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(12, 12), 14, 14), M.carpet); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 1); scene.add(fl);
const backW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(12, 4), 10, 1), M.wall); backW.position.set(0, 2, -2.6); scene.add(backW);
const leftW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(12, 4), 10, 1), M.wall); leftW.position.set(-3.6, 2, 1.5); leftW.rotation.y = Math.PI / 2; scene.add(leftW);
const rightW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(12, 4), 10, 1), M.wall); rightW.position.set(4.2, 2, 1.5); rightW.rotation.y = -Math.PI / 2; scene.add(rightW);
box(scene, 12, .1, 12, M.wall, 0, 3.2, 1);
for (const x of [-2.6, -1.0, .6]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), M.win); w.position.set(x, 1.75, -2.58); scene.add(w); box(scene, 1.3, .06, .1, M.deskLeg, x, .93, -2.55); }
for (let i = 0; i < 4; i++) { const lp = box(scene, 1.2, .04, .25, basic({ color: 0xfafaff }), -1.8 + i * 1.6, 3.12, .2); }
const clock = new THREE.Mesh(new THREE.CircleGeometry(.24, 16), M.clock); clock.position.set(-1.8, 2.6, -2.57); scene.add(clock);
const hMin = grp(scene, -1.8, 2.6, -2.55), hHr = grp(scene, -1.8, 2.6, -2.552); box(hMin, .02, .19, .005, M.hand, 0, .09, 0); box(hHr, .025, .12, .005, M.hand, 0, .055, 0);
// ---- desks
function desk(x, z, ry = 0, scrOn = true) { const d = grp(scene, x, 0, z); d.rotation.y = ry; box(d, 1.2, .04, .7, M.desk, 0, .74, 0); for (const sx of [-.56, .56]) box(d, .04, .72, .64, M.deskLeg, sx, .36, 0);
  const m = grp(d, 0, .76, -.2); box(m, .07, .14, .07, M.mon, 0, .07, 0); box(m, .55, .34, .03, M.mon, 0, .3, 0); if (scrOn) { const s = new THREE.Mesh(new THREE.PlaneGeometry(.51, .3), M.scr); s.position.set(0, .3, .017); m.add(s); }
  box(d, .4, .015, .13, M.mon, 0, .77, .08); return d; }
function chair(x, z, ry) { const c = grp(scene, x, 0, z); c.rotation.y = ry; box(c, .46, .07, .44, M.chair, 0, .47, 0); box(c, .44, .5, .06, M.chair, 0, .8, -.21); cyl(c, .03, .03, .4, 6, M.deskLeg, 0, .24, 0); box(c, .5, .03, .06, M.deskLeg, 0, .03, 0); box(c, .06, .03, .5, M.deskLeg, 0, .03, 0); return c; }
// guy's desk faces the camera (he sits at z 0 looking +z); monitor back to camera
const myDesk = grp(scene, 0, 0, .55); box(myDesk, 1.3, .04, .7, M.desk, 0, .74, 0); for (const sx of [-.6, .6]) box(myDesk, .04, .72, .64, M.deskLeg, sx, .36, 0);
const myMon = grp(myDesk, -.35, .76, .2); box(myMon, .07, .14, .07, M.mon, 0, .07, 0); box(myMon, .5, .3, .03, M.mon, 0, .27, 0); myMon.rotation.y = Math.PI + .3;
box(myDesk, .35, .015, .12, M.mon, .05, .77, -.1); const papers = box(myDesk, .2, .02, .28, M.paper, .4, .77, .05); papers.rotation.y = .2;
const myChair = chair(0, -.1, Math.PI);
const desks = [desk(-2.0, -1.2), desk(-.7, -1.2), desk(-2.0, .9, Math.PI), desk(1.5, .9, Math.PI)]; const chairs = [chair(-2.0, -.7, Math.PI), chair(-.7, -.7, Math.PI), chair(-2.0, 1.4, 0), chair(1.5, 1.4, 0)];
const plants = []; for (const [x, z] of [[-3.2, -2.2], [1.6, -2.2], [-3.2, 2.0]]) { const p = grp(scene, x, 0, z); cyl(p, .18, .14, .35, 8, M.pot, 0, .175, 0); for (let i = 0; i < 6; i++) { const l = box(p, .1, .45, .03, M.plant, 0, .55, 0); l.rotation.set((rnd() - .5) * .8, i, (rnd() - .5) * .8); } plants.push(p); }
// ---- kitchen corner (back right)
const K = grp(scene, 3.0, 0, -2.0); box(K, 2.2, .9, .6, M.cab, 0, .45, 0); box(K, 2.25, .05, .65, M.counter, 0, .92, 0); box(K, 2.2, .6, .35, M.cab, 0, 2.2, -.12);
const mach = grp(K, -.3, .945, 0); box(mach, .42, .55, .38, M.mach, 0, .275, 0); box(mach, .3, .06, .1, M.machS, 0, .2, .2); box(mach, .12, .02, .12, M.machS, 0, .05, .14); const disp = new THREE.Mesh(new THREE.PlaneGeometry(.3, .1), M.mOk); disp.position.set(0, .45, .191); mach.add(disp);
const machL = new THREE.Mesh(new THREE.PlaneGeometry(.04, .04), basic({ color: 0xff2a1a })); machL.position.set(.16, .45, .192); mach.add(machL);
for (let i = 0; i < 5; i++) { const m = cyl(K, .045, .04, .1, 8, M.mugs[i], .2 + i * .14, .995, .1); }
const sign = new THREE.Mesh(new THREE.PlaneGeometry(.7, .52), M.sign); sign.position.set(1.85, 1.6, -1.45); sign.rotation.y = -.5; scene.add(sign);
const signPost = box(scene, .04, 1.35, .04, M.deskLeg, 1.85, .67, -1.47);
// ---- people
const guy = person({ shirt: 0x2a4a8a, pants: 0x2a2f3a, hair: 0x3a2414, skin: 0xe8b48a }); scene.add(guy.g);
const shades = grp(guy.head, 0, .2, .16); box(shades, .3, .05, .02, M.black, 0, 0, 0); box(shades, .11, .07, .02, M.black, -.07, -.02, 0); box(shades, .11, .07, .02, M.black, .07, -.02, 0); const sgl = box(shades, .03, .015, .005, M.glint, -.09, .0, .012);
const bulge = box(guy.head, .1, .04, .02, lam({ color: 0xe8b48a }), 0, .15, .155);
const tie = box(guy.g, .06, .32, .02, lam({ color: 0xc81a3a }), 0, 1.28, .155);
const CW = [{ shirt: 0xe8e8e8, hair: 0x1a1a1a, skin: 0xe0a880 }, { shirt: 0xd84a6a, hair: 0x8a4a1a, skin: 0xf0c8a8 }, { shirt: 0x3a8a5a, hair: 0x4a3a2a, skin: 0xc88a5a, beard: true }, { shirt: 0x8a6ac8, hair: 0xe8c860, skin: 0xf0c8a8 }, { shirt: 0x5a5a62, hair: 0x2a2a2a, skin: 0xe8b48a }, { shirt: 0xe89a3a, hair: 0x6a2a1a, skin: 0xe0a880 }].map(o => { const P = person(o); scene.add(P.g); P.g.rotation.order = 'YXZ'; return P; });
for (const i of [1, 3]) { box(CW[i].head, .34, .3, .08, lam({ color: CW[i] === CW[1] ? 0x8a4a1a : 0xe8c860 }), 0, .2, -.15); }
const cmugs = CW.map((P, i) => { const m = grp(scene); cyl(m, .045, .04, .1, 8, M.mugs[i % 5], 0, .05, 0); box(m, .015, .05, .03, M.mugs[i % 5], .05, .05, 0); cyl(m, .04, .04, .005, 8, M.coffee, 0, .1, 0); return m; });
const bubbles = [0, 1, 2].map(() => { const b = grp(scene); box(b, .28, .16, .02, M.bub, 0, 0, 0); box(b, .06, .06, .02, M.bub, -.06, -.1, 0); for (const x of [-.07, 0, .07]) box(b, .035, .035, .025, M.bubD, x, 0, .005); return b; });
// ---- props
function mkTin() { const tin = grp(scene); cyl(tin, .06, .06, .026, 18, M.tin, 0, .013, 0); const lidG = grp(tin, 0, .026, -.06); cyl(lidG, .062, .062, .012, 18, M.tin, 0, .006, .06);
  const lf = new THREE.Mesh(new THREE.CircleGeometry(.062, 18), M.lid); lf.rotation.x = -Math.PI / 2; lf.position.set(0, .0125, .06); lidG.add(lf); cyl(tin, .055, .055, .003, 18, M.tinIn, 0, .024, 0);
  const ps = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = i ? .033 : 0; const p = box(tin, .03, .008, .018, M.pouch, Math.cos(a) * r, .026, Math.sin(a) * r); p.rotation.y = a; ps.push(p); } tin.lidG = lidG; tin.ps = ps; return tin; }
const tin = mkTin(), tin2 = mkTin(); const pouch = box(scene, .03, .008, .018, M.pouch);
const bigMug = grp(scene); cyl(bigMug, .07, .06, .16, 10, M.mug, 0, .08, 0); box(bigMug, .025, .08, .05, M.mug, .08, .08, 0); cyl(bigMug, .062, .062, .005, 10, M.coffee, 0, .157, 0);
const vapor = []; for (let i = 0; i < 10; i++) { const s = box(scene, .05, .05, .05, M.vapor.clone()); s.userData = { o: i / 10 }; vapor.push(s); }
const glow = sparkleSet(16, 0xff4aa8), spk = sparkleSet(14, 0xffd400);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function seat(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, -.36, z); sit(P); P.shL.rotation.x = P.shR.rotation.x = -.9; P.elL.rotation.x = P.elR.rotation.x = -.5; P.shL.rotation.z = .12; P.shR.rotation.z = -.12; }
function stand(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function walk(P, t, sp = 1, amp = .45) { const s = Math.sin(t * 7 * sp); P.hipL.rotation.x = s * amp; P.hipR.rotation.x = -s * amp; P.kneeL.rotation.x = Math.max(0, -s) * amp * 1.2; P.kneeR.rotation.x = Math.max(0, s) * amp * 1.2;
  P.shL.rotation.x = -s * amp * .8; P.shR.rotation.x = s * amp * .8; P.g.position.y = Math.abs(Math.cos(t * 7 * sp)) * .025; }
function holdMug(P, i, side = 'R') { P.g.updateMatrixWorld(true); const h = handPos(P, side); cmugs[i].visible = true; cmugs[i].position.set(h.x, h.y - .02, h.z); }
const SEATS = [[-2.0, -.7, Math.PI], [-.7, -.7, Math.PI], [-2.0, 1.4, 0], [1.5, 1.4, 0], [-.7, 1.4, 0], [-2.6, -.7, Math.PI]];
const QUEUE = [[2.4, -1.25], [1.85, -1.1], [1.3, -.95], [.75, -.8], [.2, -.65], [-.35, -.5]];
function clockAt(min) { hMin.rotation.z = -min / 60 * 6.283; hHr.rotation.z = -(9 + min / 60) / 12 * 6.283; }

function renderAt(t) {
  seed = 11;
  [guy, ...CW].forEach(P => { P.g.visible = true; P.g.rotation.set(0, 0, 0); P.g.position.set(0, 0, 0); resetPose(P); P.setFace('n'); });
  shades.visible = false; bulge.visible = false; tin.visible = tin2.visible = false; [tin, tin2].forEach(x => { x.scale.setScalar(1); x.rotation.set(0, 0, 0); x.lidG.rotation.x = 0; x.lidG.position.set(0, .026, -.06); x.ps[0].visible = true; });
  pouch.visible = false; pouch.scale.setScalar(1); bigMug.visible = false; vapor.forEach(v => v.visible = false); cmugs.forEach(m => m.visible = false); bubbles.forEach(b => b.visible = false);
  [glow, spk].forEach(a => a.forEach(p => p.visible = false)); heroL.intensity = 0; redL.intensity = 0; hemi.intensity = .75; sun.intensity = 1.3; disp.material = M.mOk; machL.visible = false;
  seat(guy, 0, -.05, 0); clockAt(0); chairs.forEach(c => c.visible = true); myChair.visible = true; desks.forEach(d => d.visible = true);
  CW.forEach((P, i) => { const [x, z, ry] = SEATS[i]; seat(P, x, z, ry); });
  let shake = 0;

  if (t < 2.2) { // open space, 9:00
    guy.setFace('n'); CW.forEach((P, i) => P.head.rotation.x = .25);
    const k = eio(rg(t, 0, 2.2)); setCam([lerp(-.8, .2, k), lerp(2.9, 2.2, k), lerp(5.2, 4.1, k)], [lerp(-.6, -.3, k), lerp(1.3, 1.0, k), lerp(-1.4, -.6, k)], 52);
  } else if (t < 4.85) { // the whole team stands up and marches to coffee
    const k = rg(t, 2.3, 4.85); CW.forEach((P, i) => { const [x, z, ry] = SEATS[i]; const st = smooth(2.3 + i * .12, 2.8 + i * .12, t); if (st < 1) { seat(P, x, z, ry); P.g.position.y = lerp(-.36, 0, st); } else { const w = eio(rg(t, 2.8 + i * .12, 4.85));
      const [qx, qz] = QUEUE[i]; stand(P, lerp(x, qx, w), lerp(z, qz, w), Math.atan2(qx - x, qz - z)); if (w < 1) walk(P, t + i, 1, .4); } P.setFace('happy'); });
    holdMug(CW[0], 0); holdMug(CW[2], 2);
    guy.head.rotation.y = Math.sin(t * 2) * .3; guy.setFace('meh');
    const c = eio(rg(t, 2.2, 4.85)); setCam([lerp(.6, 1.0, c), lerp(2.3, 2.1, c), lerp(4.4, 4.2, c)], [lerp(-.6, 1.0, c), 1.0, lerp(-.3, -.9, c)], 50);
  } else if (t < 13.1) { // queue of 6 -> descaling -> 20 minutes of small talk
    guy.g.visible = false; CW.forEach((P, i) => { const [qx, qz] = QUEUE[i]; stand(P, qx, qz, Math.PI / 2 + .2); P.setFace(t < 7.4 ? 'happy' : t < 10 ? 'shock' : 'tired'); if (i < 5) holdMug(P, i); P.shR.rotation.x = -.5; P.elR.rotation.x = -.9; });
    if (t > 7.4) { disp.material = Math.sin(t * 8) > 0 ? M.mErr : M.mErr2; machL.visible = Math.sin(t * 12) > 0; redL.intensity = 1.2; redL.position.set(2.7, 1.5, -1.6); vapor.forEach(v => { const ph = (t * .7 + v.userData.o) % 1; v.visible = true; v.position.set(2.7 + Math.sin(ph * 7 + v.userData.o * 9) * .05, 1.5 + ph * .6, -1.85); v.material.opacity = .5 * (1 - ph); v.scale.setScalar(.6 + ph * 2.5); }); }
    if (t > 10.0) { clockAt(20 * eio(rg(t, 10.3, 12.8))); CW.forEach((P, i) => { P.head.rotation.y = Math.sin(t * 3 + i * 2) * .4; P.shL.rotation.x = -.4 - .4 * Math.max(0, Math.sin(t * 4 + i)); });
      bubbles.forEach((b, j) => { const P = CW[j * 2]; b.visible = Math.sin(t * 3 + j * 2) > -.3; P.g.updateMatrixWorld(true); const hp = new THREE.Vector3(0, 2.15, 0).applyMatrix4(P.g.matrixWorld); b.position.copy(hp); b.lookAt(camera.position); }); }
    if (t < 7.2) { const k = eio(rg(t, 4.85, 7.2)); setCam([lerp(-1.3, -1.1, k), lerp(1.85, 1.75, k), lerp(1.6, 1.4, k)], [lerp(1.6, 2.2, k), 1.2, lerp(-1.3, -1.5, k)], 46); }
    else if (t < 10.0) { const k = eio(rg(t, 7.2, 10.0)); setCam([lerp(3.45, 3.3, k), lerp(1.65, 1.6, k), lerp(-.3, -.75, k)], [2.65, 1.3, -1.9], lerp(48, 40, k)); shake = t > 8.4 && t < 8.8 ? .01 : 0; }
    else if (t < 11.6) { const k = eio(rg(t, 10.0, 11.6)); setCam([lerp(-1.5, -1.6, k), lerp(2.3, 2.4, k), lerp(-.9, -1.3, k)], [-1.8, 2.55, -2.57], 40); } else { const k = eio(rg(t, 11.6, 13.1)); setCam([lerp(3.5, 3.4, k), lerp(1.85, 1.8, k), lerp(.7, .5, k)], [lerp(1.0, .8, k), 1.45, -1.0], 46); }
  } else if (t < 15.5) { // and me? I stay at my desk (empty office)
    CW.forEach(P => P.g.visible = false); guy.setFace('happy'); guy.head.rotation.y = Math.sin(t * 1.5) * .2; shades.visible = t > 14.3; sgl.visible = Math.sin(t * 4) > .3;
    if (t > 14.3) { const s = eo(rg(t, 14.3, 14.7)); guy.shL.rotation.x = guy.shR.rotation.x = lerp(-.9, -2.6, s); guy.elL.rotation.x = guy.elR.rotation.x = lerp(-.5, -1.4, s); }
    const k = eio(rg(t, 13.1, 15.5)); setCam([lerp(-1.4, -.8, k), lerp(2.6, 1.7, k), lerp(3.6, 2.4, k)], [0, lerp(.9, 1.15, k), 0], 46);
  } else if (t < 18.0) { // pouch under the lip
    CW.forEach(P => P.g.visible = false); tin.visible = true; tin.position.set(.32, .76, .55); tin.lidG.rotation.x = -1.9; tin.ps[0].visible = false;
    const s = smooth(15.7, 16.7, t); guy.shR.rotation.x = lerp(-.9, -1.5, s); guy.elR.rotation.x = lerp(-.5, -1.55, s); guy.shR.rotation.z = lerp(-.12, .45, s);
    guy.g.updateMatrixWorld(true); const hp = handPos(guy, 'R'); const mouth = new THREE.Vector3(0, 1.3, .16).applyMatrix4(guy.g.matrixWorld); const q2 = smooth(15.7, 16.0, t), q = smooth(16.45, 16.75, t);
    pouch.visible = t < 16.8; pouch.scale.setScalar(2); pouch.position.set(lerp(.32, hp.x, q2), lerp(.79, hp.y + .07, q2), lerp(.55, hp.z, q2)); pouch.position.lerp(mouth, q); pouch.rotation.set(0, t * 2, .3);
    bulge.visible = t > 16.8; guy.setFace(t > 16.95 ? 'happy' : 'n'); heroL.intensity = 1.2; heroL.position.set(.3, 1.2, 1.0);
    const k = rg(t, 15.5, 18.0); setCam([lerp(.45, .4, k), lerp(1.45, 1.42, k), lerp(1.9, 1.75, k)], [.08, 1.12, .1], 44);
  } else if (t < 23.0) { // hero tin: 200 mg, 0 nicotine, 0 tobacco, 0 queue
    CW.forEach(P => P.g.visible = false); guy.g.visible = false; tin.visible = true; tin.position.set(.32, .76, .55); const lo = eo(rg(t, 18.0, 18.45)); tin.lidG.position.set(.14 * lo, .026 - .038 * lo + Math.sin(lo * Math.PI) * .06, -.06 - .02 * lo); tin.ps[0].visible = false;
    pouch.visible = true; const r = eo(rg(t, 18.2, 18.9)); pouch.position.set(.32, .785 + r * .13, .55); pouch.rotation.set(Math.sin(t * 1.3) * .4, t * 1.2, Math.cos(t) * .3); pouch.scale.setScalar(1 + r * .6);
    heroL.intensity = .4; heroL.position.set(.32, 1.4, 1.1); sparkle(glow, t, .32, .86, .55, .25); hemi.intensity = .5; sun.intensity = .8;
    const k = rg(t, 18.0, 23.0); const a = lerp(-.6, .7, eio(k)); setCam([.39 + Math.sin(a) * .62, lerp(1.1, 1.14, k), .55 + Math.cos(a) * .62], [.39, .82, .55], 46);
  } else if (t < 27.85) { // they're back. staring. someone whispers: traitor
    bulge.visible = true; guy.setFace(t < 25.2 ? 'n' : 'meh'); tin.visible = true; tin.position.set(.32, .76, .55);
    CW.forEach((P, i) => { const tx = -1.1 + i * .44, tz = -.95 - (i % 2) * .25; const w = eio(rg(t, 23.0 + i * .08, 24.4 + i * .08)); stand(P, lerp(tx + 1.5, tx, w), lerp(-1.6, tz, w), Math.atan2(-tx, -tz) * .5); if (w < 1) walk(P, t + i, 1, .35);
      P.setFace(t > 24.2 ? 'angry' : 'n'); if (i < 5) { P.shR.rotation.x = -.6; P.elR.rotation.x = -.9; holdMug(P, i); } P.head.rotation.x = .15; });
    guy.head.rotation.y = t > 25.2 ? Math.sin(t * 5) * .25 : 0; redL.intensity = 1.6 * smooth(25.8, 26.4, t); redL.position.set(0, 2.1, -.3); hemi.intensity = lerp(.75, .45, smooth(25.6, 26.4, t)); sun.intensity = lerp(1.3, .7, smooth(25.6, 26.4, t));
    shake = t > 26.4 && t < 26.8 ? .012 : 0;
    const k = eio(rg(t, 23.0, 27.85)); setCam([lerp(.15, .05, k), lerp(1.6, 1.5, k), lerp(4.1, 3.4, k)], [0, lerp(1.35, 1.3, k), -.5], 46);
  } else if (t < 31.15) { // persona non grata in the office kitchen
    guy.g.visible = true; stand(guy, .8, -.2, Math.PI / 2 + .45); guy.setFace('meh'); bulge.visible = true; walk(guy, t, .3, .08);
    CW.forEach((P, i) => { P.g.visible = i < 3; }); stand(CW[2], 1.45, -.85, -.785); CW[2].setFace('angry'); CW[2].shL.rotation.x = CW[2].shR.rotation.x = -.95; CW[2].elL.rotation.x = CW[2].elR.rotation.x = -1.2; CW[2].elL.rotation.y = .9; CW[2].elR.rotation.y = -.9; CW[2].shL.rotation.z = .3; CW[2].shR.rotation.z = -.3;
    stand(CW[0], 2.4, -1.5, -Math.PI / 2 - .2); CW[0].setFace('meh'); holdMug(CW[0], 0); CW[0].shR.rotation.x = -.6; CW[0].elR.rotation.x = -.9; stand(CW[1], 2.9, -1.35, -Math.PI / 2 - .5); CW[1].setFace('angry'); holdMug(CW[1], 1); CW[1].shR.rotation.x = -.6; CW[1].elR.rotation.x = -.9;
    const k = eio(rg(t, 27.85, 31.15)); setCam([lerp(3.5, 3.35, k), lerp(1.85, 1.8, k), lerp(2.6, 2.4, k)], [1.4, 1.3, -.75], 46);
  } else if (t < 33.05) { // coffee people, don't hit me
    bulge.visible = true; stand(guy, 0, .1, 0); guy.setFace('shock'); const s = eo(rg(t, 31.15, 31.5)); guy.shL.rotation.x = guy.shR.rotation.x = lerp(0, -2.7, s); guy.elL.rotation.x = guy.elR.rotation.x = lerp(0, -.3, s);
    CW.forEach((P, i) => { const tx = -1.1 + i * .44, tz = -.95 - (i % 2) * .25; stand(P, tx, tz, 0); P.setFace('angry'); if (i < 5) { holdMug(P, i); P.shR.rotation.x = -2.2 - .2 * Math.sin(t * 8 + i); P.elR.rotation.x = -.4; } });
    chairs.forEach(c => c.visible = true); myChair.visible = false;
    const k = eio(rg(t, 31.15, 33.05)); setCam([lerp(.1, 0, k), lerp(1.55, 1.5, k), lerp(3.3, 3.0, k)], [0, 1.4, -.4], 50);
  } else if (t < 37.6) { // team kawa vs team woreczek — comments
    CW.forEach(P => P.g.visible = false); guy.g.visible = false; bigMug.visible = true; bigMug.position.set(.02, .76, .55); bigMug.scale.setScalar(1.25); tin.visible = true; tin.scale.setScalar(1.7); tin.position.set(.48, .76, .55); tin.rotation.y = Math.sin(t) * .3;
    vapor.forEach(v => { const ph = (t * .8 + v.userData.o) % 1; v.visible = true; v.position.set(.02 + Math.sin(ph * 6 + v.userData.o * 9) * .03, .98 + ph * .35, .55); v.material.opacity = .4 * (1 - ph); v.scale.setScalar(.4 + ph * 1.4); });
    heroL.intensity = .3; heroL.position.set(.6, 1.3, 1.0); sparkle(glow, t, .48, .82, .55, .22); hemi.intensity = .6;
    const k = rg(t, 33.05, 37.6); setCam([.25, lerp(1.2, 1.15, k), lerp(2.05, 1.9, k)], [.25, .92, .55], 44);
  } else { // two tins = 10% off + CTA backdrop
    CW.forEach(P => P.g.visible = false); guy.g.visible = true; bulge.visible = true; guy.setFace('happy'); tin.visible = tin2.visible = true; const a = eo(rg(t, 37.65, 38.1)), b = eo(rg(t, 38.25, 38.7));
    tin.position.set(lerp(-.4, .1, a), .76, .62); tin.rotation.y = (1 - a) * 4; tin2.position.set(lerp(.9, .38, b), .76, .62); tin2.rotation.y = -(1 - b) * 4;
    heroL.intensity = 1.5; heroL.position.set(.24, 1.15, 1.1); sparkle(glow, t, .24, .82, .62, .35); if (t > 39.2) { sparkle(spk, t * 1.4, .24, .9, .62, .45); spk.forEach(p => p.visible = Math.sin(t * 30 + p.userData.a * 7) > 0); }
    const k = rg(t, 37.6, 43.6); setCam([lerp(.2, .18, k), lerp(1.55, 1.5, k), lerp(2.75, 2.6, k)], [.18, 1.05, .4], 46);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('godz', .2, 2.2); P('ryt', 2.5, 4.85); P('kol', 5.4, 7.2); P('odk', 8.4, 10.0); P('min', 10.9, 13.1); P('aja', 13.4, 15.5); P('mg', 18.0, 23.0); P('nik', 19.9, 23.0); P('tyt', 20.9, 23.0); P('kolz', 21.9, 23.0);
  P('zdr', 26.4, 27.85); P('png', 29.0, 31.15); P('nieb', 31.2, 33.05); P('tk', 34.4, 37.6); P('vs', 35.0, 37.6); P('tw', 35.3, 37.6); P('kom', 36.3, 37.6); P('kup2', 39.8, 41.17);
  const cta = rg(t, 41.17, 41.57); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(41.25); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 41.7 ? 1 : 0)));
  const c3 = pop(41.5); show('kupcta', c3, 0, (.85 + .15 * c3) * (1 + .04 * Math.sin(t * 7 + 1) * (t > 42 ? 1 : 0)));
  show('warn', pop(41.7) * .95, 0, 1);
  captions(t);
}
