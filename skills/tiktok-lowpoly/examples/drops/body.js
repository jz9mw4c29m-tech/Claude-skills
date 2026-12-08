// ================= DROPS (low-poly): the flavour wheel of fortune =================
seed = 5150;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x2a2018); scene.fog = new THREE.Fog(0x2a2018, 6, 14);
const hemi = new THREE.HemisphereLight(0xfff0d8, 0x4a3a2a, .75); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd8a0, 1.6); sun.position.set(-4, 3.6, 1.2); sun.target.position.set(.3, .6, -.6); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(512, 512); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 12 }); sun.shadow.bias = -.002;
const wheelL = new THREE.SpotLight(0xfff4d0, 0, 6, .55, .4, 1); wheelL.position.set(.6, 3.2, 1.4); wheelL.target.position.set(1.6, 1.4, -1.2); scene.add(wheelL, wheelL.target);
const heroL = new THREE.PointLight(0xffe0a0, 0, 2.2, 1.3); scene.add(heroL);
const T = {};
T.floor = tex(16, 16, (g) => { for (let y = 0; y < 16; y += 8) for (let x = 0; x < 16; x += 8) noise(g, x, y, 8, 8, ((x + y) / 8) % 2 ? 0xd8c8a8 : 0x8a6a4a, .05); });
T.wall = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xe8d8b0, .03); for (let x = 0; x < 16; x += 4) px(g, x, 0, '#dccaa0', 1, 16); });
T.tile = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xf0f4f0, .02); px(g, 0, 0, '#b8c8c8', 16, 1); px(g, 0, 0, '#b8c8c8', 1, 16); px(g, 0, 8, '#b8c8c8', 16, 1); px(g, 8, 0, '#b8c8c8', 1, 16); });
T.win = tex(32, 32, (g) => { for (let y = 0; y < 32; y++) px(g, 0, y, col(0x9ad8ff, 1.05 - y / 70), 32, 1); px(g, 0, 24, '#6ab86a', 32, 8); for (let i = 0; i < 5; i++) px(g, rnd() * 28 | 0, 18 + (rnd() * 4 | 0), '#3a8a3a', 4, 8); px(g, 4, 5, '#ffffff', 8, 2); px(g, 20, 9, '#ffffff', 6, 2); }, false);
T.cloth = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, ((x >> 2) + (y >> 2)) % 2 ? '#d83a3a' : '#f4f0e8'); });
T.oat = (c, k) => tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, c, .12); for (let i = 0; i < 12; i++) px(g, rnd() * 16 | 0, rnd() * 16 | 0, col(c, .8)); if (k) for (let i = 0; i < 6; i++) px(g, rnd() * 14 | 0, rnd() * 14 | 0, k, 2, 2); });
const OAT = { gray: T.oat(0xb8b0a0), wine: T.oat(0xc87a6a, '#8a1a2a'), coco: T.oat(0xf0ecdc, '#ffffff'), cookie: T.oat(0xd8b080, '#5a3418'), caramel: T.oat(0xe0a050, '#b86a1a'), choco: T.oat(0x8a5a3a, '#3a1a0a') };
T.cal = (n) => tex(32, 40, (g) => { px(g, 0, 0, '#fff', 32, 40); px(g, 0, 0, '#d8282a', 32, 11); ptext(g, 'DZIEŃ', 16, 6, 8, '#fff'); ptext(g, String(n), 16, 26, n > 99 ? 13 : 20, '#222'); px(g, 0, 39, '#ccc', 32, 1); }, false);
const CAL = { 1: T.cal(1), 2: T.cal(2), 300: T.cal(300), 301: T.cal(301), 302: T.cal(302) };
const FL = [['GRZANE WINO', '#b8283a', OAT.wine], ['KOKOS', '#2ab8c8', OAT.coco], ['CIASTKO', '#2a6ad8', OAT.cookie], ['KARMEL', '#e8862a', OAT.caramel], ['CZEKOLADA', '#8a3ad8', OAT.choco], ['MALINA', '#e82a8a', OAT.wine], ['BANAN', '#f0c820', OAT.coco], ['WANILIA', '#e8c870', OAT.coco]];
const NS = FL.length, SA = Math.PI * 2 / NS;
T.wheel = tex(256, 256, (g) => { g.translate(128, 128);
  FL.forEach(([n, c], i) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 124, i * SA, (i + 1) * SA); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
    g.save(); g.rotate((i + .5) * SA); g.fillStyle = '#fff'; g.font = `bold ${n.length > 8 ? 13 : 16}px monospace`; g.textAlign = 'right'; g.textBaseline = 'middle'; g.strokeStyle = '#000'; g.lineWidth = 3; g.strokeText(n, 112, 0); g.fillText(n, 112, 0); g.restore(); });
  g.fillStyle = '#ffd400'; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.fillStyle = '#b8860b'; g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fill(); }, false);
T.label = (c, n) => tex(64, 32, (g) => { px(g, 0, 0, c, 64, 32); for (let k = 0; k < 2; k++) { const o = k * 32; ptext(g, 'F**KING', o + 16, 6, 6, '#ffe23a'); ptext(g, 'DELICIOUS', o + 16, 12, 5, '#ffe23a'); ptext(g, 'DROPS', o + 16, 18, 5, '#fff'); px(g, o + 8, 22, '#fff', 16, 5); ptext(g, '50ml', o + 16, 25, 4, c); } }, true);
T.mug = tex(32, 16, (g) => { px(g, 0, 0, '#3a6ad8', 32, 16); ptext(g, 'KAWA', 16, 8, 7, '#fff'); }, true);
const M = {
  floor: lam({ map: T.floor }), wall: lam({ map: T.wall }), tile: lam({ map: T.tile }), win: basic({ map: T.win }), frame: lam({ color: 0xf8f8f0 }), wood: lam({ color: 0x8a5a2a }), woodD: lam({ color: 0x5a3a1a }), cloth: lam({ map: T.cloth }),
  bowl: lam({ color: 0xf4f0e8 }), bowlIn: lam({ color: 0x3a8ad8 }), oat: lam({ map: OAT.gray }), steel: lam({ color: 0xc8ccd4 }), cal: lam({ map: CAL[1] }), page: lam({ map: CAL[1] }),
  wheel: lam({ map: T.wheel }), rim: lam({ color: 0xd8a820 }), stand: lam({ color: 0x3a2a5a }), ptr: lam({ color: 0xffffff }), bulbOn: basic({ color: 0xfff6b0 }), bulbOff: lam({ color: 0x8a7a40 }),
  glass: lam({ color: 0xe8a838, transparent: true, opacity: .85 }), cap: lam({ color: 0xf4f4f4 }), drop: basic({ color: 0xc83a5a }), fridge: lam({ color: 0xe8ece8 }), beard: lam({ color: 0x5a3418 }), web: basic({ color: 0xffffff, transparent: true, opacity: .5 }),
  mug: lam({ map: T.mug }), coffee: lam({ color: 0x4a2a14 }), pud: lam({ color: 0xf0e0c0 }), pudTop: lam({ color: 0x8a4a2a }), cupG: lam({ color: 0xe8f4ff, transparent: true, opacity: .55 }), shelf: lam({ color: 0xf0f0f0 }),
  dust: new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: .5, depthWrite: false }), conf: [0xff3a6a, 0x3ad8ff, 0xffd400, 0x6aff6a, 0xd86aff].map(c => basic({ color: c })),
};
// ---- kitchen
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 8), 8, 8), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.z = .5; scene.add(fl);
const bw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 3), 6, 2), M.wall); bw.position.set(0, 1.5, -2); scene.add(bw);
const lw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(6, 3), 4, 2), M.wall); lw.rotation.y = Math.PI / 2; lw.position.set(-2.5, 1.5, 1); scene.add(lw);
const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.1), M.win); wn.rotation.y = Math.PI / 2; wn.position.set(-2.49, 1.6, -.4); scene.add(wn); box(scene, .08, 1.2, .06, M.frame, -2.47, 1.6, -.4).rotation.y = Math.PI / 2; box(scene, .06, .06, 1.5, M.frame, -2.47, 1.6, -.4); box(scene, .2, .05, 1.6, M.frame, -2.42, 1.02, -.4);
// counter + tiles + fridge on the back wall
const tl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(2.4, .7), 6, 2), M.tile); tl.position.set(-1.1, 1.3, -1.99); scene.add(tl);
box(scene, 2.4, .9, .6, M.frame, -1.1, .45, -1.7); box(scene, 2.45, .05, .65, M.woodD, -1.1, .92, -1.7); for (let i = 0; i < 4; i++) box(scene, .02, .3, .02, M.steel, -2.0 + i * .6, .7, -1.39);
const fr = grp(scene, -2.0, 0, -1.65); box(fr, .7, 1.9, .65, M.fridge, 0, .95, 0); box(fr, .03, .4, .03, M.steel, .28, 1.4, .33); box(fr, .69, .01, .01, M.steel, 0, 1.15, .33);
const kettle = grp(scene, -.5, .95, -1.75); cyl(kettle, .08, .1, .2, 8, M.steel, 0, .1, 0);
for (let i = 0; i < 3; i++) cyl(scene, .05, .05, .14, 8, lam({ color: [0xd83a3a, 0xf0c030, 0x3a8a3a][i] }), -1.4 + i * .14, 1.02, -1.8);
const cal = new THREE.Mesh(new THREE.PlaneGeometry(.32, .4), M.cal); cal.position.set(.55, 1.75, -1.98); scene.add(cal); box(scene, .34, .04, .02, M.woodD, .55, 1.97, -1.98);
const page = new THREE.Mesh(new THREE.PlaneGeometry(.32, .4), M.page); page.geometry.translate(0, -.2, 0); scene.add(page);
const clock = cyl(scene, .15, .15, .03, 12, M.frame, -.3, 2.2, -1.98); clock.rotation.x = Math.PI / 2;
// table + chair
const tbl = grp(scene, 0, 0, -.2); box(tbl, 1.2, .05, .8, M.wood, 0, .74, 0); const clothM = box(tbl, 1.0, .006, .62, M.cloth, 0, .768, 0); for (const [x, z] of [[-.55, -.35], [.55, -.35], [-.55, .35], [.55, .35]]) box(tbl, .05, .72, .05, M.woodD, x, .36, z);
const chairG = grp(scene, 0, 0, -.78); box(chairG, .45, .05, .45, M.wood, 0, .45, 0); box(chairG, .45, .55, .05, M.wood, 0, .75, -.2); for (const [x, z] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) box(chairG, .04, .45, .04, M.woodD, x, .22, z);
const bowl = grp(scene, 0, .772, -.15); cyl(bowl, .11, .07, .08, 12, M.bowl, 0, .04, 0); cyl(bowl, .1, .1, .005, 12, M.bowlIn, 0, .065, 0); const oat = cyl(bowl, .1, .1, .01, 12, M.oat, 0, .072, 0);
const spoon = grp(scene); box(spoon, .012, .006, .15, M.steel, 0, 0, -.07); const glop = box(spoon, .04, .02, .035, M.oat, 0, .01, .01);
const goo = box(scene, .015, .05, .015, M.oat);
// ---- the wheel
const W = grp(scene, 1.55, 0, -1.25); W.rotation.y = -.35;
box(W, .1, 1.5, .1, M.stand, 0, .75, -.08); box(W, .7, .06, .5, M.stand, 0, .03, -.08);
const disc = grp(W, 0, 1.55, 0); const face = new THREE.Mesh(new THREE.CircleGeometry(.7, 24), M.wheel); face.position.z = .03; disc.add(face); cyl(disc, .72, .72, .06, 24, M.rim, 0, 0, 0).rotation.x = Math.PI / 2;
const pegs = []; for (let i = 0; i < NS; i++) { const a = i * SA; box(disc, .03, .03, .06, M.rim, Math.cos(a) * .68, Math.sin(a) * .68, .06); }
const bulbs = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const b = box(W, .05, .05, .05, M.bulbOn, Math.cos(a) * .82, 1.55 + Math.sin(a) * .82, .02); bulbs.push(b); }
const ptr = new THREE.Mesh(new THREE.ConeGeometry(.07, .18, 4), M.ptr); ptr.rotation.z = Math.PI; ptr.position.set(0, 2.36, .08); W.add(ptr);
// ---- shelf of bottles (the "dozens")
function bottle(labM, s = 1) { const b = grp(scene); cyl(b, .045, .045, .12, 10, M.glass, 0, .06, 0); cyl(b, .047, .047, .075, 10, labM, 0, .058, 0); cyl(b, .02, .03, .03, 8, M.glass, 0, .135, 0); cyl(b, .024, .024, .05, 8, M.cap, 0, .17, 0); cyl(b, .016, .02, .05, 6, M.cap, 0, .215, 0); b.scale.setScalar(s); return b; }
const LBL = ['#e82a6a', '#2a6ad8', '#e8862a', '#2ab8c8', '#2a9a4a', '#d82a2a', '#8a3ad8', '#f0c820', '#c83a2a', '#e86a2a'].map(c => lam({ map: T.label(c, '') }));
const hero = bottle(LBL[0], 1.6); const wineB = bottle(LBL[8], 1.6);
const shelfG = grp(scene, 0, 0, -1.9); const minis = [];
for (let r = 0; r < 4; r++) { box(shelfG, 2.2, .03, .25, M.shelf, 0, .95 + r * .32, 0); for (let c = 0; c < 9; c++) { const b = bottle(LBL[(r * 9 + c) % LBL.length], .9); shelfG.add(b); b.position.set(-.96 + c * .24, .965 + r * .32, 0); minis.push(b); } }
shelfG.visible = false;
const mug = grp(scene); cyl(mug, .055, .05, .11, 10, M.mug, 0, .055, 0); box(mug, .02, .06, .04, M.frame, .065, .055, 0); cyl(mug, .05, .05, .005, 10, M.coffee, 0, .1, 0);
const pud = grp(scene); cyl(pud, .06, .045, .12, 10, M.cupG, 0, .06, 0); cyl(pud, .05, .04, .07, 10, M.pud, 0, .035, 0); cyl(pud, .055, .055, .03, 10, M.pudTop, 0, .085, 0); box(pud, .03, .03, .03, M.drop, 0, .11, 0);
const bowl2 = grp(scene); cyl(bowl2, .11, .07, .08, 12, M.bowl, 0, .04, 0); cyl(bowl2, .1, .1, .01, 12, lam({ map: OAT.cookie }), 0, .072, 0);
const drops = []; for (let i = 0; i < 2; i++) drops.push(box(scene, .018, .03, .018, M.drop));
const ripple = new THREE.Mesh(new THREE.RingGeometry(.02, .035, 12), basic({ color: 0xffffff, transparent: true, opacity: .7 })); ripple.rotation.x = -Math.PI / 2; scene.add(ripple);
// ---- the guy
const guy = person({ shirt: 0x6a8ad8, pants: 0x3a3a5a, hair: 0x5a3418, skin: 0xe8b48a, sleeveShort: true }); scene.add(guy.g);
const stripes = []; for (let i = 0; i < 3; i++) stripes.push(box(guy.g, .53, .03, .31, lam({ color: 0xf4f4ff }), 0, 1.0 + i * .16, 0));
const beard = grp(guy.head); box(beard, .3, .32, .06, M.beard, 0, -.1, .16); box(beard, .2, .2, .05, M.beard, 0, -.3, .17); const hairL = box(guy.head, .38, .5, .1, M.beard, 0, .15, -.17);
const webs = []; for (let i = 0; i < 2; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.25, .25), M.web); scene.add(w); webs.push(w); }
const dust = []; for (let i = 0; i < 18; i++) { const d = box(scene, .015, .015, .015, M.dust); d.userData = { x: rnd() * 2 - 1, y: rnd(), z: rnd(), s: .2 + rnd() * .3 }; dust.push(d); }
const conf = []; for (let i = 0; i < 40; i++) { const c = box(scene, .03, .03, .005, M.conf[i % 5]); c.userData = { x: (rnd() - .5) * 1.6, z: (rnd() - .5) * .8, s: .4 + rnd() * .5, r: rnd() * 6 }; conf.push(c); }
const sp = sparkleSet(16, 0xffe080);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function sitAt(P) { resetPose(P); P.g.position.set(0, -.38, -.72); P.g.rotation.set(0, 0, 0); sit(P); P.shL.rotation.x = P.shR.rotation.x = -.9; P.elL.rotation.x = P.elR.rotation.x = -.5; }
function eat(t, sp = 1, oatM) { const c = (t * .9 * sp) % 1, up = Math.sin(Math.min(c / .6, 1) * Math.PI); guy.shR.rotation.x = lerp(-.9, -1.75, up); guy.elR.rotation.x = lerp(-.5, -1.35, up); guy.shR.rotation.z = lerp(0, .3, up);
  const h = handPos(guy, 'R'); spoon.visible = true; spoon.position.set(h.x - .02, h.y + .02, h.z + .06); spoon.rotation.set(-.3 * up, .5 * up, 0); glop.visible = up > .2 && c < .5; glop.material = oatM || M.oat; return up; }
const SPINS = [[11.6, 12.56, 0, 5], [14.5, 15.12, 1, 3], [15.8, 16.56, 2, 3], [17.3, 17.76, 3, 2], [17.8, 18.32, 4, 2]];
function wheelAngle(t) { let prev = -.4, win = -1; const TAU = Math.PI * 2;
  for (const [a, b, i, turns] of SPINS) { const tgt = Math.PI / 2 + (i + .5) * SA; const delta = (((tgt - prev) % TAU) + TAU) % TAU; const full = prev + delta + TAU * turns;
    if (t < a) return [prev + (t < 11.6 ? Math.sin(t * 1.3) * .03 : 0), win]; if (t < b) { const k = rg(t, a, b); return [lerp(prev, full, 1 - Math.pow(1 - k, 3.2)), -2]; } prev = full; win = i; }
  return [prev, win]; }

function renderAt(t) {
  seed = 3;
  sitAt(guy); guy.g.visible = true; guy.setFace('meh'); beard.visible = false; hairL.visible = false; webs.forEach(w => w.visible = false); dust.forEach(d => d.visible = false); conf.forEach(c => c.visible = false); sp.forEach(p => p.visible = false);
  spoon.visible = false; goo.visible = false; M.oat.map = OAT.gray; M.cal.map = t < 8.4 ? CAL[1] : t < 14.45 ? CAL[300] : t < 15.76 ? CAL[301] : CAL[302]; page.visible = false; shelfG.visible = false; hero.visible = false; wineB.visible = false; mug.visible = false; pud.visible = false; bowl2.visible = false; bowl.visible = true;
  drops.forEach(d => d.visible = false); ripple.visible = false; heroL.intensity = 0; hemi.color.set(0xfff0d8); sun.color.set(0xffd8a0); sun.intensity = 1.6; scene.fog.color.set(0x2a2018);
  const [wa, win] = wheelAngle(t); disc.rotation.z = wa; const lit = t > 10.0; wheelL.intensity = lit ? 14 : 0;
  bulbs.forEach((b, i) => b.material = lit && ((i + (t * (win === -2 ? 14 : 5) | 0)) % 2) ? M.bulbOn : M.bulbOff);
  let shake = 0;
  const pageFlip = (t0, from, to) => { if (t > t0 && t < t0 + .6) { page.visible = true; M.page.map = CAL[from]; const k = rg(t, t0, t0 + .6); page.position.set(.55 + k * .3, 1.95 - k * .8, -1.97 + k * .5); page.rotation.set(-k * 2, 0, k * 1.5); } M.cal.map = CAL[t > t0 ? to : from]; };

  if (t < 2.6) { // same grey oatmeal, every day
    const up = eat(t + .3, .8); goo.visible = up > .4; const sp0 = spoon.position; goo.position.set(sp0.x, sp0.y - .04, sp0.z + .07); goo.scale.y = 1 + up;
    const k = eio(rg(t, 0, 2.6)); setCam([lerp(.2, .1, k), lerp(1.05, 1.0, k), lerp(.45, .25, k)], [0, .84, -.15], 50);
  } else if (t < 10.0) { // day 1, day 2, day 300
    const dayCam = (a) => { const k = rg(t, a, a + 1.1); setCam([.55, 1.75, lerp(-1.35, -1.45, k)], [.55, 1.75, -1.98], 50); };
    if (t < 3.7) { M.cal.map = CAL[1]; dayCam(2.6); }
    else if (t < 4.75) { eat(t, .8); guy.setFace('meh'); const k = rg(t, 3.7, 4.75); setCam([lerp(.5, .45, k), 1.35, lerp(.75, .7, k)], [0, 1.15, -.5], 52); }
    else if (t < 5.75) { pageFlip(4.8, 1, 2); dayCam(4.75); }
    else if (t < 6.85) { M.cal.map = CAL[2]; eat(t, .6); guy.setFace('tired'); guy.head.rotation.z = .15; const k = rg(t, 5.75, 6.85); setCam([lerp(-.5, -.45, k), 1.35, lerp(.75, .7, k)], [0, 1.15, -.5], 52); }
    else if (t < 8.4) { pageFlip(6.9, 2, 300); dayCam(6.85); }
    else { // day 300: beard, cobwebs, dust in the sunbeam
      M.cal.map = CAL[300]; beard.visible = true; hairL.visible = true; guy.setFace('zombie'); eat(t, .35); guy.head.rotation.x = .1; hemi.color.set(0xc8c0b0); sun.color.set(0xd8c8a8);
      webs.forEach((w, i) => { w.visible = true; w.position.set(i ? .45 : -.38, i ? 1.55 : 1.62, -.6); w.rotation.set(0, 0, i ? .8 : -.8); });
      dust.forEach(d => { d.visible = true; d.position.set(d.userData.x * .8, .9 + ((d.userData.y + t * d.userData.s * .1) % 1) * 1.1, -.2 + d.userData.z * .6); });
      const k = rg(t, 8.4, 10.0); setCam([lerp(.15, .1, k), 1.32, lerp(.95, .8, k)], [0, 1.2, -.6], 50);
    }
  } else if (t < 11.6) { // the wheel reveal
    guy.setFace('shock'); const k = eio(rg(t, 10.0, 11.0)); shake = t < 10.25 ? .01 : 0;
    setCam([lerp(.4, .55, k), lerp(1.35, 1.6, k), lerp(.7, 1.15, k)], [lerp(0, 1.5, k), lerp(1.15, 1.5, k), lerp(-.5, -1.2, k)], 55);
  } else if (t < 13.6) { // spin -> mulled wine, confetti
    guy.setFace(t > 12.56 ? 'happy' : 'shock');
    if (t > 12.56) conf.forEach(c => { const e = t - 12.56; c.visible = true; c.position.set(1.4 + c.userData.x, 2.4 - e * c.userData.s * 1.3, -.9 + c.userData.z); c.rotation.set(t * 3 + c.userData.r, t * 2, 0); });
    const k = rg(t, 11.6, 13.6); setCam([lerp(.7, .78, k), 1.62, lerp(1.05, .85, k)], [1.55, 1.58, -1.25], 50);
  } else if (t < 14.45) { // kap, kap
    M.oat.map = OAT.gray; wineB.visible = true; wineB.position.set(.02, 1.33, -.15); wineB.rotation.set(Math.PI, 0, .15);
    drops.forEach((d, i) => { const e = t - (13.68 + i * .24); d.visible = e > 0 && e < .22; d.position.set(0, lerp(.95, .85, clamp(e / .2, 0, 1) ** 2), -.15); });
    const rp = Math.max(t - 13.9, t - 14.14 > 0 ? t - 14.14 : -1); if (rp > 0) { ripple.visible = true; ripple.position.set(0, .846, -.15); ripple.scale.setScalar(1 + rp * 8); ripple.material.opacity = .7 * (1 - rp * 3); }
    if (t > 14.14) M.oat.map = OAT.wine;
    setCam([.3, 1.02, .55], [0, 1.0, -.15], 55);
  } else if (t < 19.3) { // tomorrow coconut, then cookie, caramel, chocolate
    guy.setFace(t < 15.12 ? 'shock' : 'happy'); const k = rg(t, 14.45, 19.3);
    setCam([lerp(.85, .8, k), lerp(1.68, 1.6, k), lerp(.85, .75, k)], [1.55, 1.58, -1.25], 50);
    if ([15.12, 16.56, 17.76, 18.32].some(a => t > a && t < a + .12)) shake = .008;
    const ci = win >= 0 ? win : 0; if (win >= 0) sparkle(sp, t, 1.45, 2.3, -1.0, .6);
  } else if (t < 21.05) { // dozens of flavours: the shelf fills
    shelfG.visible = true; guy.g.visible = false; minis.forEach((m, i) => { const a = eo(rg(t, 19.36 + i * .025, 19.6 + i * .025)); m.scale.setScalar(.9 * a); m.visible = a > 0; m.rotation.y = Math.sin(t * 2 + i) * .3; });
    const k = rg(t, 19.3, 21.05); setCam([lerp(-.4, .3, k), 1.45, lerp(-.35, -.45, k)], [lerp(-.3, .2, k), 1.35, -1.9], 55);
  } else if (t < 25.05) { // hero bottle
    bowl.visible = false; guy.g.visible = false; hero.visible = true; hero.position.set(0, .772, -.15); hero.rotation.y = t * .6; heroL.intensity = 2.4; heroL.position.set(.4, 1.3, .4); sparkle(sp, t, 0, .9, -.15, .35);
    const k = rg(t, 21.05, 25.05); const a = lerp(-.6, .6, eio(k)); setCam([Math.sin(a) * .8, lerp(1.05, 1.12, k), -.15 + Math.cos(a) * .8], [0, 1.0, -.15], 46);
  } else if (t < 26.9) { // coffee, oatmeal, desserts
    bowl.visible = false; mug.visible = true; guy.g.visible = false; mug.position.set(-.2, .772, -.05); bowl2.visible = true; bowl2.position.set(0, .772, -.2); pud.visible = true; pud.position.set(.2, .772, -.05); heroL.intensity = 1.5; heroL.position.set(0, 1.2, .5);
    hero.visible = true; hero.scale.setScalar(1.1); const hops = [25.28, 25.68, 26.36]; let hx = -.3, hy = 0; hops.forEach((a, i) => { if (t > a - .3) { const e = rg(t, a - .3, a); hx = lerp(i ? [-.2, 0, .2][i - 1] : -.45, [-.2, 0, .2][i], e); hy = Math.sin(e * Math.PI) * .12; } });
    hero.position.set(hx, .772 + .42 + hy, hx === 0 ? -.2 : -.05); hero.rotation.set(0, 0, Math.PI * .85); sparkle(sp, t, hx, .9, -.1, .2);
    const k = rg(t, 25.05, 26.9); setCam([0, lerp(1.35, 1.3, k), lerp(1.0, .9, k)], [0, 1.0, -.12], 52);
  } else if (t < 29.8) { // same oatmeal, different every day
    hero.scale.setScalar(1.6); hero.visible = true; hero.position.set(.32, .772, -.1); hero.rotation.set(0, .5, 0);
    const keys = [OAT.caramel, OAT.coco, OAT.choco, OAT.wine]; const oi = (t * 1.6 | 0) % 4; M.oat.map = keys[oi];
    eat(t, 1, M.oat); guy.setFace('happy'); M.cal.map = CAL[302]; sparkle(sp, t, 0, .95, -.15, .3);
    const k = rg(t, 26.9, 29.8); setCam([lerp(-.55, -.45, k), lerp(1.3, 1.35, k), lerp(.85, .75, k)], [.05, 1.05, -.4], 52);
  } else { // CTA: the wheel keeps spinning
    disc.rotation.z = wa + (t - 29.8) * 2.5; bulbs.forEach((b, i) => b.material = ((i + (t * 10 | 0)) % 2) ? M.bulbOn : M.bulbOff);
    const k = rg(t, 29.8, 33.4); setCam([lerp(.6, .7, k), 1.6, lerp(.9, 1.0, k)], [1.4, 1.5, -1.2], 55);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('kolo', 10.6, 11.6); P('wino', 12.56, 13.6); P('kap', 13.68, 14.45); P('kokos', 15.12, 15.76); P('ciastko', 16.56, 17.28); P('karmel', 17.76, 18.32); P('czeko', 18.32, 19.3); P('ml', 23.12, 25.05); P('zero', 24.32, 25.05); P('inaczej', 28.8, 29.8);
  const cta = rg(t, 29.8, 30.2); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(29.89); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 30.4 ? 1 : 0)));
  show('zakrec', pop(31.24), 0, (.7 + .3 * pop(31.24)) * (1 + .04 * Math.sin(t * 8)));
  captions(t);
}
