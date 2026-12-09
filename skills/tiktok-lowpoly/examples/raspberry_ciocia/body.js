// ================= POUCHER SWEET RASPBERRY (low-poly): imieniny u cioci Haliny =================
seed = 4242;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x120a06); scene.fog = new THREE.Fog(0x120a06, 7, 16);
const hemi = new THREE.HemisphereLight(0xffe6c0, 0x2a1408, .65); scene.add(hemi);
const keyL = new THREE.SpotLight(0xffe2b0, 7, 10, .75, .5, 1.1); keyL.position.set(0, 3.2, .4); keyL.target.position.set(0, .7, 0); scene.add(keyL, keyL.target);
keyL.castShadow = true; keyL.shadow.mapSize.set(512, 512); keyL.shadow.bias = -.002;
const winL = new THREE.DirectionalLight(0x8aa8e8, .5); winL.position.set(-4, 3, 2); scene.add(winL);
const fillL = new THREE.PointLight(0xffb070, 1.2, 4, 1.2); fillL.position.set(1.8, 1.8, 1.6); scene.add(fillL);
const heroL = new THREE.PointLight(0xff3a9a, 0, 2.4, 1.3); scene.add(heroL);
const redL = new THREE.PointLight(0xff2a1a, 0, 3.5, 1.2); scene.add(redL);
const T = {};
T.carpet = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x8a1a1a, .06); px(g, 0, 0, '#3a0a0a', 32, 2); px(g, 0, 30, '#3a0a0a', 32, 2); px(g, 0, 0, '#3a0a0a', 2, 32); px(g, 30, 0, '#3a0a0a', 2, 32);
  for (let i = 0; i < 4; i++) { const c = 4 + i * 2; g.strokeStyle = ['#d8a040', '#1a2a6a', '#d8a040', '#f4e0c0'][i]; g.lineWidth = 1; g.strokeRect(c + .5, c + .5, 31 - 2 * c, 31 - 2 * c); }
  px(g, 14, 14, '#f4e0c0', 4, 4); px(g, 15, 12, '#d8a040', 2, 8); px(g, 12, 15, '#d8a040', 8, 2); }, true);
T.paper = tex(16, 32, (g) => { noise(g, 0, 0, 16, 32, 0xc8a878, .04); for (let x = 0; x < 16; x += 8) px(g, x, 0, '#b08a5a', 2, 32);
  for (let y = 3; y < 32; y += 8) { px(g, 5, y, '#8a4a3a', 2, 2); px(g, 4, y + 1, '#5a7a3a', 1, 2); px(g, 12, y + 4, '#8a4a3a', 2, 2); px(g, 11, y + 5, '#5a7a3a', 1, 2); } }, true);
T.cloth = tex(32, 16, (g) => { px(g, 0, 0, '#f8f4ec', 32, 16); for (let x = 0; x < 32; x += 4) { px(g, x + 1, 12, '#d8d0c0', 2, 2); px(g, x, 14, '#e8e0d0', 1, 2); } px(g, 0, 11, '#e0d8c8', 32, 1); }, true);
T.unit = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x5a3418, .05); px(g, 2, 2, '#2a3a4a', 12, 14); px(g, 18, 2, '#2a3a4a', 12, 14);
  for (const x of [3, 6, 9, 19, 22, 25]) { px(g, x, 10, '#d8e8f8', 2, 5); px(g, x, 9, '#a8c8e8', 2, 1); } px(g, 3, 4, '#c8a04a', 3, 3); px(g, 23, 4, '#e8e0d0', 4, 3);
  px(g, 2, 18, '#3a200c', 28, 1); px(g, 2, 25, '#3a200c', 28, 1); px(g, 15, 18, '#3a200c', 1, 12); px(g, 13, 22, '#c8a04a', 1, 2); px(g, 17, 22, '#c8a04a', 1, 2); }, false);
T.banner = tex(96, 16, (g) => { px(g, 0, 0, '#c81a3a', 96, 16); for (let x = 0; x < 96; x += 6) px(g, x, 13, '#ffd400', 3, 3); ptext(g, 'STO LAT HALINKA!', 48, 7, 9, '#ffffff'); }, false);
T.win = tex(32, 48, (g) => { for (let y = 0; y < 48; y++) px(g, 0, y, col(0x1a2a58, 1 + y / 50), 32, 1); for (let i = 0; i < 14; i++) px(g, rnd() * 32 | 0, rnd() * 26 | 0, '#a8b8f0');
  for (let x = 0; x < 32; x += 6) { const h = 8 + (rnd() * 12 | 0); px(g, x, 48 - h, '#0a0e1a', 6, h); for (let k = 0; k < 3; k++) if (rnd() < .6) px(g, x + 1 + (rnd() * 4 | 0), 50 - h + k * 3, '#ffd87a'); } px(g, 15, 0, '#e8e0d0', 2, 48); px(g, 0, 23, '#e8e0d0', 32, 2); }, false);
T.dress = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x5a2a7a, .05); for (let y = 1; y < 16; y += 5) for (let x = (y % 2) * 3; x < 16; x += 6) { px(g, x, y, '#e8a8d8', 2, 2); px(g, x + 1, y + 2, '#ffe0f0'); } }, true);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64);
  g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#0a0408'; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.fill();
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 20 + rnd() * 8; px(g, 32 + Math.cos(a) * r | 0, 32 + Math.sin(a) * r | 0, rnd() < .5 ? '#ff5ab0' : '#ffffff'); }
  ptext(g, 'ML', 32, 13, 10, '#ffffff'); ptext(g, 'POUCHER', 32, 26, 11, '#ffe0f0'); ptext(g, 'SWEET', 32, 35, 6, '#ff4aa8'); ptext(g, 'RASPBERRY', 32, 41, 6, '#ff4aa8');
  px(g, 20, 46, '#c8105a', 24, 9); ptext(g, '333', 32, 50, 7, '#ffffff'); }, false);
T.tv = tex(32, 24, (g) => { px(g, 0, 0, '#1a1a1a', 32, 24); for (let y = 2; y < 22; y++) px(g, 2, y, col(0x3a5a8a, .8 + (y % 3) * .1), 22, 1); px(g, 26, 4, '#8a8a8a', 4, 4); px(g, 26, 12, '#8a8a8a', 4, 2); }, false);
const M = {
  carpet: lam({ map: T.carpet }), floor: lam({ color: 0x6a4224 }), wall: lam({ map: T.paper }), wood: lam({ color: 0x6a3a18 }), woodD: lam({ color: 0x3a1e0a }), cloth: lam({ map: T.cloth }),
  unit: lam({ map: T.unit }), banner: basic({ map: T.banner }), win: basic({ map: T.win }), curtain: lam({ color: 0xc8a04a }), por: lam({ color: 0xf8f6f0 }), porB: lam({ color: 0x3a6ac8 }),
  coffee: lam({ color: 0x2a1406 }), gold: lam({ color: 0xffc81a }), brass: lam({ color: 0xc8a04a }), bulb: basic({ color: 0xfff0c0 }), crys: lam({ color: 0xd8f0ff, transparent: true, opacity: .75 }),
  cake: lam({ color: 0xf4d8e0 }), cakeD: lam({ color: 0x6a2a1a }), cream: lam({ color: 0xfff8f0 }), rasp: lam({ color: 0xd81a5a }), raspD: lam({ color: 0x9a0a3a }), leaf: lam({ color: 0x3a8a2a }),
  lid: lam({ map: T.lid }), tin: lam({ color: 0x0b0b0b }), tinIn: lam({ color: 0x1a1a1a }), pouch: lam({ color: 0xf8f2f4 }), black: lam({ color: 0x0a0a0a }), glint: basic({ color: 0xffffff }),
  steel: lam({ color: 0xc8ccd4 }), dress: lam({ map: T.dress }), pearl: lam({ color: 0xfff8f0 }), perm: lam({ color: 0x9a3a6a }), tv: basic({ map: T.tv }), juice: lam({ color: 0xc83a1a, transparent: true, opacity: .8 }),
  vapor: new THREE.MeshBasicMaterial({ color: 0xf4f0e8, transparent: true, opacity: .5, depthWrite: false }), door: lam({ color: 0xe8dcc8 }), doorLight: basic({ color: 0xfff0c8 }),
  bal: [lam({ color: 0xff3a6a }), lam({ color: 0xffd400 }), lam({ color: 0x3a8ae8 }), lam({ color: 0xff8ad8 })], salad: lam({ color: 0xf0d860 }), green: lam({ color: 0x4aa83a }),
};
// ---- room
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(10, 10), 10, 10), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -.002, 1); scene.add(fl);
const rug = new THREE.Mesh(uvs(new THREE.PlaneGeometry(3.6, 2.6), 1, 1), M.carpet); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .002, .1); scene.add(rug);
const backW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(9, 4), 8, 1), M.wall); backW.position.set(0, 2, -2.3); scene.add(backW);
const leftW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(9, 4), 8, 1), M.wall); leftW.position.set(-2.8, 2, 1.5); leftW.rotation.y = Math.PI / 2; scene.add(leftW);
const rightW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(9, 4), 8, 1), M.wall); rightW.position.set(2.8, 2, 1.5); rightW.rotation.y = -Math.PI / 2; scene.add(rightW);
box(scene, 9, .1, 9, M.cream, 0, 3.4, 1.5); box(scene, 9, .12, .04, M.woodD, 0, .06, -2.28);
// wall unit (meblościanka) + TV + crystal
const unit = grp(scene, -.2, 0, -2.05); for (let i = -1; i <= 1; i++) { box(unit, 1.0, 2.2, .45, M.woodD, i * 1.02, 1.1, 0); const f = new THREE.Mesh(new THREE.PlaneGeometry(.94, 2.1), M.unit); f.position.set(i * 1.02, 1.1, .231); unit.add(f); }
box(unit, .5, .36, .3, M.black, 0, 1.0, .15); const tvs = new THREE.Mesh(new THREE.PlaneGeometry(.44, .3), M.tv); tvs.position.set(0, 1.0, .31); unit.add(tvs);
for (let i = 0; i < 5; i++) cyl(unit, .03, .02, .1, 6, M.crys, -1.25 + i * .12, 1.64, .26);
const banner = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .4), M.banner); banner.position.set(-.2, 2.6, -2.27); scene.add(banner);
const balloons = []; for (const [x, y, c] of [[-1.7, 2.5, 0], [-1.5, 2.7, 1], [-1.85, 2.75, 2], [1.3, 2.6, 3], [1.5, 2.45, 0], [1.15, 2.8, 1]]) { const b = grp(scene, x, y, -2.1); box(b, .22, .27, .22, M.bal[c], 0, 0, 0); box(b, .005, .35, .005, M.black, 0, -.3, 0); balloons.push(b); }
// window with curtains (left wall)
const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), M.win); win.position.set(-2.78, 1.7, .3); win.rotation.y = Math.PI / 2; scene.add(win);
box(scene, .1, .2, 1.8, M.brass, -2.75, 2.5, .3); for (const z of [-.45, 1.05]) box(scene, .08, 1.8, .4, M.curtain, -2.72, 1.55, z);
// door (right wall)
const doorG = grp(scene, 2.78, 0, 1.3); const dglow = new THREE.Mesh(new THREE.PlaneGeometry(.9, 2.1), M.doorLight); dglow.rotation.y = -Math.PI / 2; dglow.position.set(.01, 1.05, 0); doorG.add(dglow);
const doorL = grp(doorG, 0, 0, -.45); box(doorL, .06, 2.1, .9, M.door, -.03, 1.05, .45); box(doorL, .08, .05, .12, M.brass, -.08, 1.0, .8); box(scene, .08, .1, 1.05, M.wood, 2.76, 2.15, 1.3);
// chandelier
const chand = grp(scene, 0, 2.75, 0); cyl(chand, .006, .006, .6, 4, M.brass, 0, .3, 0); cyl(chand, .25, .08, .06, 10, M.brass, 0, 0, 0);
for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; box(chand, .05, .08, .05, M.bulb, Math.cos(a) * .25, .06, Math.sin(a) * .25); for (let k = 0; k < 2; k++) box(chand, .02, .06, .02, M.crys, Math.cos(a) * .25, -.06 - k * .07, Math.sin(a) * .25); }
// table
const table = grp(scene, 0, 0, 0); box(table, 2.4, .05, .9, M.wood, 0, .74, 0); for (const [x, z] of [[-1.1, -.38], [1.1, -.38], [-1.1, .38], [1.1, .38]]) box(table, .07, .72, .07, M.woodD, x, .36, z);
box(table, 2.5, .012, 1.0, M.cloth, 0, .772, 0); box(table, 2.5, .14, .012, M.cloth, 0, .71, .5); box(table, 2.5, .14, .012, M.cloth, 0, .71, -.5); box(table, .012, .14, 1.0, M.cloth, 1.25, .71, 0); box(table, .012, .14, 1.0, M.cloth, -1.25, .71, 0);
const cake = grp(table, -.35, .78, .05); cyl(cake, .2, .2, .12, 12, M.cakeD, 0, .06, 0); cyl(cake, .2, .2, .03, 12, M.cream, 0, .135, 0); cyl(cake, .14, .14, .1, 12, M.cake, 0, .2, 0); cyl(cake, .145, .145, .02, 12, M.cream, 0, .26, 0);
for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; box(cake, .035, .035, .035, M.rasp, Math.cos(a) * .17, .16, Math.sin(a) * .17); }
const bowl = grp(table, .35, .78, .15); cyl(bowl, .13, .08, .08, 10, M.crys, 0, .04, 0); box(bowl, .16, .04, .16, M.salad, 0, .07, 0); for (let i = 0; i < 6; i++) box(bowl, .03, .02, .03, M.green, (rnd() - .5) * .12, .095, (rnd() - .5) * .12);
const jug = grp(table, -.95, .78, .1); cyl(jug, .06, .07, .24, 8, M.crys, 0, .12, 0); cyl(jug, .055, .065, .18, 8, M.juice, 0, .09, 0);
function plate(x, z) { cyl(table, .12, .1, .015, 12, M.por, x, .79, z); box(table, .015, .005, .14, M.steel, x + .15, .785, z); }
for (const x of [-.75, -.05, .65]) plate(x, -.25); plate(.75, .28); plate(-.9, .3);
function cup(parent, x, y, z) { const c = grp(parent, x, y, z); cyl(c, .07, .06, .012, 10, M.por, 0, .006, 0); cyl(c, .045, .035, .07, 10, M.por, 0, .047, 0); cyl(c, .041, .041, .005, 10, M.coffee, 0, .078, 0); box(c, .015, .04, .025, M.por, .05, .05, 0); box(c, .09, .006, .01, M.porB, 0, .07, .044); return c; }
// cup towers in front of the relatives (half the family surrendered)
const towers = []; for (const [x, n] of [[-.75, 5], [-.05, 3], [.65, 6]]) { const tw = grp(table, x + .18, .78, -.12); for (let i = 0; i < n; i++) { const c = cup(tw, (rnd() - .5) * .02, i * .085, (rnd() - .5) * .02); c.rotation.y = rnd() * 3; } towers.push(tw); }
const myCup = cup(table, 1.08, .78, .02);
// chairs
function chair(x, z, ry) { const c = grp(scene, x, 0, z); c.rotation.y = ry; box(c, .44, .05, .42, M.wood, 0, .46, 0); box(c, .44, .55, .05, M.wood, 0, .76, -.2); box(c, .38, .3, .03, lam({ color: 0x8a2a3a }), 0, .78, -.17); for (const [a, b] of [[-.19, -.18], [.19, -.18], [-.19, .18], [.19, .18]]) box(c, .04, .46, .04, M.woodD, a, .23, b); return c; }
const chairs = [chair(-.75, -.78, 0), chair(-.05, -.78, 0), chair(.65, -.78, 0), chair(1.6, 0, -Math.PI / 2), chair(-.9, .78, Math.PI)];
// people
const guy = person({ shirt: 0x2a4a8a, pants: 0x2a2f3a, hair: 0x3a2414, skin: 0xe8b48a }); scene.add(guy.g);
const shades = grp(guy.head, 0, .2, .16); box(shades, .3, .05, .02, M.black, 0, 0, 0); box(shades, .11, .07, .02, M.black, -.07, -.02, 0); box(shades, .11, .07, .02, M.black, .07, -.02, 0); const sgl = box(shades, .03, .015, .005, M.glint, -.09, .0, .012);
const bulge = box(guy.head, .1, .04, .02, lam({ color: 0xe8b48a }), 0, .15, .155);
const ci = person({ shirt: 0x5a2a7a, pants: 0x5a2a7a, hair: 0x9a3a6a, skin: 0xf0c4a0, shoe: 0x2a1a1a, wide: 1.15 }); scene.add(ci.g); ci.g.rotation.order = 'YXZ';
ci.torso.material = [M.dress, M.dress, M.dress, M.dress, M.dress, M.dress];
const skirt = box(ci.g, .58, .5, .4, M.dress, 0, .7, 0);
for (const [x, y, z] of [[-.13, .42, -.02], [.13, .42, -.02], [0, .46, -.08], [-.17, .3, -.06], [.17, .3, -.06], [0, .44, .06], [-.1, .36, -.15], [.1, .36, -.15]]) box(ci.head, .13, .13, .13, M.perm, x, y, z);
const pearls = []; for (let i = 0; i < 9; i++) { const a = -1.2 + i * .3; pearls.push(box(ci.g, .035, .035, .035, M.pearl, Math.sin(a) * .15, 1.46 - Math.cos(a) * .05, .14 + Math.cos(a) * .02)); }
const cbrows = grp(ci.head, 0, .285, .158); const cbL = box(cbrows, .12, .03, .02, M.black, -.075, 0, 0), cbR = box(cbrows, .12, .03, .02, M.black, .075, 0, 0); cbL.rotation.z = -.35; cbR.rotation.z = .35;
const crown = grp(ci.head, 0, .55, 0); box(crown, .3, .07, .3, M.gold, 0, 0, 0); for (const [x, z] of [[-.12, .14], [0, .14], [.12, .14], [-.14, 0], [.14, 0]]) box(crown, .05, .09, .03, M.gold, x, .08, z); box(crown, .04, .04, .02, lam({ color: 0xd81a3a }), 0, .02, .16);
const rel = [person({ shirt: 0x3a6a3a, hair: 0xd8d8d0, skin: 0xe8b48a }), person({ shirt: 0x8a5a2a, hair: 0x4a4a4a, skin: 0xe0a880, beard: true }), person({ shirt: 0xc84a6a, hair: 0x6a3a1a, skin: 0xf0c8a8 })];
rel.forEach(r => scene.add(r.g));
const stache = box(rel[1].head, .2, .04, .03, lam({ color: 0x4a4a4a }), 0, .1, .16);
const fork = grp(scene); box(fork, .03, .012, .3, M.steel, 0, 0, 0); for (const x of [-.016, 0, .016]) box(fork, .007, .012, .09, M.steel, x, 0, .19);
// pot of coffee
const pot = grp(scene); cyl(pot, .07, .09, .2, 10, M.por, 0, .1, 0); cyl(pot, .05, .07, .05, 10, M.por, 0, .225, 0); cyl(pot, .03, .03, .02, 8, M.gold, 0, .26, 0);
const sp = box(pot, .03, .03, .12, M.por, 0, .17, .1); sp.rotation.x = -.7; box(pot, .02, .12, .05, M.por, 0, .12, -.1); box(pot, .19, .02, .01, M.porB, 0, .13, .09);
const vapor = []; for (let i = 0; i < 8; i++) { const s = box(scene, .035, .035, .035, M.vapor.clone()); s.userData = { o: i / 8 }; vapor.push(s); }
// tins
function mkTin() { const tin = grp(scene); cyl(tin, .06, .06, .026, 18, M.tin, 0, .013, 0); const lidG = grp(tin, 0, .026, -.06); cyl(lidG, .062, .062, .012, 18, M.tin, 0, .006, .06);
  const lf = new THREE.Mesh(new THREE.CircleGeometry(.062, 18), M.lid); lf.rotation.x = -Math.PI / 2; lf.position.set(0, .0125, .06); lidG.add(lf); cyl(tin, .055, .055, .003, 18, M.tinIn, 0, .024, 0);
  const ps = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = i ? .033 : 0; const p = box(tin, .03, .008, .018, M.pouch, Math.cos(a) * r, .026, Math.sin(a) * r); p.rotation.y = a; ps.push(p); } tin.lidG = lidG; tin.ps = ps; return tin; }
const tin = mkTin(), tin2 = mkTin();
const pouch = box(scene, .03, .008, .018, M.pouch);
const rasps = []; for (let i = 0; i < 12; i++) { const r = grp(scene); box(r, .03, .035, .03, M.rasp, 0, 0, 0); box(r, .012, .012, .012, M.raspD, .012, .01, .014); box(r, .012, .012, .012, M.raspD, -.01, -.008, .014); box(r, .025, .006, .025, M.leaf, 0, .02, 0); r.userData = { o: i / 12, s: rnd() }; rasps.push(r); }
const glow = sparkleSet(16, 0xff4aa8), spk = sparkleSet(14, 0xffd400);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function seat(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, -.38, z); sit(P); P.shL.rotation.x = P.shR.rotation.x = -.9; P.elL.rotation.x = P.elR.rotation.x = -.5; P.shL.rotation.z = .12; P.shR.rotation.z = -.12; }
function stand(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function walk(P, t, sp = 1, amp = .45) { const s = Math.sin(t * 7 * sp); P.hipL.rotation.x = s * amp; P.hipR.rotation.x = -s * amp; P.kneeL.rotation.x = Math.max(0, -s) * amp * 1.2; P.kneeR.rotation.x = Math.max(0, s) * amp * 1.2;
  P.shL.rotation.x = -s * amp * .8; P.shR.rotation.x = s * amp * .8; P.g.position.y = Math.abs(Math.cos(t * 7 * sp)) * .025; }
function holdPot(P, tilt = 0) { P.g.updateMatrixWorld(true); const hp = handPos(P, 'R'); pot.visible = true; pot.position.set(hp.x, hp.y - .14, hp.z); pot.rotation.set(0, P.g.rotation.y, 0); pot.rotateX(tilt); }
function steam(t, x, y, z, amt = 1) { vapor.forEach(v => { const ph = (t * .8 + v.userData.o) % 1; v.visible = amt > 0; v.position.set(x + Math.sin(ph * 6 + v.userData.o * 9) * .03, y + ph * .4, z); v.material.opacity = .45 * (1 - ph) * amt; v.scale.setScalar(.6 + ph * 2); }); }
function family(t, face = 'zombie') { [[-.75, 0], [-.05, 1], [.65, 2]].forEach(([x, i]) => { const r = rel[i]; seat(r, x, -.75, 0); r.g.visible = true; r.setFace(face); r.head.rotation.z = Math.sin(t * 13 + i * 2) * .04; }); }
function crossArms(P) { P.shL.rotation.x = P.shR.rotation.x = -.95; P.shL.rotation.z = .3; P.shR.rotation.z = -.3; P.elL.rotation.x = P.elR.rotation.x = -1.2; P.elL.rotation.y = .9; P.elR.rotation.y = -.9; }
const GUYSEAT = [1.55, 0];

function renderAt(t) {
  seed = 11;
  [guy, ci, ...rel].forEach(P => { P.g.visible = true; P.g.rotation.set(0, 0, 0); P.g.position.set(0, 0, 0); resetPose(P); P.setFace('n'); });
  shades.visible = false; bulge.visible = false; cbrows.visible = false; crown.visible = false; pot.visible = false; vapor.forEach(v => v.visible = false); fork.visible = false;
  tin.visible = tin2.visible = false; [tin, tin2].forEach(x => { x.scale.setScalar(1); x.rotation.set(0, 0, 0); x.lidG.rotation.x = 0; x.lidG.position.set(0, .026, -.06); x.ps[0].visible = true; }); pouch.visible = false; pouch.scale.setScalar(1);
  rasps.forEach(r => r.visible = false); [glow, spk].forEach(a => a.forEach(p => p.visible = false)); heroL.intensity = 0; redL.intensity = 0; keyL.intensity = 7; hemi.intensity = .55; fillL.intensity = 1.2;
  doorL.rotation.y = 0; myCup.rotation.set(0, 0, 0); myCup.position.set(1.08, .78, .02); towers.forEach(tw => tw.visible = true); chairs.forEach(c => c.visible = true);
  balloons.forEach((b, i) => { b.rotation.z = Math.sin(t * 1.3 + i) * .08; b.position.y += 0; });
  family(t, 'tired'); seat(guy, GUYSEAT[0], GUYSEAT[1], -Math.PI / 2); stand(ci, .95, 1.0, Math.PI / 2);
  let shake = 0;

  if (t < 2.15) { // establishing: imieniny
    guy.g.visible = false; family(t, 'tired'); ci.g.visible = true; stand(ci, .95, .95, -.4); ci.setFace('happy'); ci.shR.rotation.x = -.5; ci.elR.rotation.x = -.9; holdPot(ci); steam(t, pot.position.x, pot.position.y + .27, pot.position.z);
    const k = eio(rg(t, 0, 2.15)); setCam([lerp(-.6, .2, k), lerp(2.9, 2.0, k), lerp(4.6, 3.6, k)], [lerp(-.2, .2, k), lerp(1.5, .95, k), lerp(-1.0, 0, k)], 52);
  } else if (t < 5.0) { // guy walks in, ciocia already with the pot: KAWKI?
    const k = rg(t, 2.15, 3.9); const x = lerp(2.85, 2.05, eo(k)); stand(guy, x, 1.25, -Math.PI / 2 - .15); if (k < 1) walk(guy, t, .9, .35); doorL.rotation.y = -1.3 * (1 - smooth(3.6, 4.3, t)) * smooth(2.0, 2.4, t);
    stand(ci, 1.05, 1.05, Math.PI / 2 - .1); ci.setFace(t > 4.2 ? 'happy' : 'n'); const r = smooth(3.9, 4.4, t); ci.shR.rotation.x = lerp(-.5, -1.35, r); ci.elR.rotation.x = lerp(-.9, -.3, r); holdPot(ci, -.2 * r);
    steam(t, pot.position.x, pot.position.y + .27, pot.position.z); guy.setFace(t > 4.4 ? 'meh' : 'n'); family(t, 'tired');
    const c = eio(rg(t, 2.15, 5.0)); setCam([lerp(1.75, 1.6, c), lerp(1.5, 1.45, c), lerp(4.8, 4.4, c)], [lerp(1.9, 1.55, c), 1.2, 1.1], 46);
  } else if (t < 8.4) { // odmówić cioci = obraza majestatu (crown, red light, low angle)
    stand(ci, 1.05, 1.05, Math.PI / 2 - .1); guy.g.visible = false; crown.visible = t > 5.9; cbrows.visible = true; ci.setFace('angry'); ci.shR.rotation.x = -1.35; ci.elR.rotation.x = -.3; holdPot(ci, -.2); steam(t, pot.position.x, pot.position.y + .27, pot.position.z);
    ci.head.rotation.x = .2; redL.intensity = 2.2 * smooth(5.0, 5.6, t); redL.position.set(1.7, 1.2, 1.4); keyL.intensity = 3.5; hemi.intensity = .3; shake = t < 6.0 ? .01 * (1 - rg(t, 5.0, 6.0)) : 0;
    if (crown.visible) { const p = eo(rg(t, 5.9, 6.3)); crown.position.y = .55 + (1 - p) * .5; crown.rotation.y = (1 - p) * 3; }
    const k = rg(t, 5.0, 8.4); setCam([lerp(2.35, 2.25, k), lerp(.95, .9, k), lerp(2.55, 2.35, k)], [1.05, lerp(1.55, 1.7, k), 1.05], lerp(52, 48, k));
  } else if (t < 10.0) { // half the family: cup towers, zombie faces
    ci.g.visible = false; guy.g.visible = false; family(t, 'zombie'); rel.forEach((r, i) => { r.shR.rotation.x = -1.0 + Math.sin(t * 9 + i) * .05; r.elR.rotation.x = -.8; });
    const k = rg(t, 8.4, 10.0); setCam([lerp(-.45, .35, k), lerp(1.8, 1.7, k), lerp(2.3, 2.15, k)], [lerp(-.2, .1, k), .95, -.55], 50); hemi.intensity = .45; fillL.intensity = .6;
  } else if (t < 12.6) { // but this time: prepared (shades + tin)
    stand(guy, 2.0, 1.2, -.6); guy.setFace('happy'); shades.visible = true; sgl.visible = Math.sin(t * 4) > .3; ci.g.visible = false;
    guy.shR.rotation.x = -1.2; guy.elR.rotation.x = -.6; tin.visible = true; const hp = handPos(guy, 'R'); tin.position.set(hp.x, hp.y + .05, hp.z); tin.rotation.set(1.2, t * 1.3, 0); tin.scale.setScalar(1.6);
    heroL.intensity = 2.4; heroL.position.set(hp.x - .4, hp.y + .3, hp.z + .3); sparkle(glow, t, hp.x, hp.y + .06, hp.z, .35);
    const k = eio(rg(t, 10.0, 12.6)); setCam([lerp(.7, .9, k), lerp(1.5, 1.55, k), lerp(3.5, 3.1, k)], [2.15, lerp(1.25, 1.35, k), 1.2], 44);
  } else if (t < 15.55) { // pouch under the lip at the table
    ci.g.visible = false; tin.visible = true; tin.position.set(1.18, .78, .3); tin.lidG.rotation.x = -1.9; tin.ps[0].visible = false; shades.visible = false;
    const s = smooth(13.2, 14.3, t); guy.shR.rotation.x = lerp(-.9, -1.5, s); guy.elR.rotation.x = lerp(-.5, -1.55, s); guy.shR.rotation.z = lerp(-.12, .45, s);
    const q = smooth(13.2, 14.35, t); pouch.visible = t < 14.4; pouch.scale.setScalar(2.0); guy.g.updateMatrixWorld(true); const mouth = new THREE.Vector3(0, 1.32, .16).applyMatrix4(guy.g.matrixWorld);
    const hp5 = handPos(guy, 'R'); const q2 = smooth(13.2, 13.6, t); pouch.position.set(lerp(1.18, hp5.x, q2), lerp(.81, hp5.y + .07, q2), lerp(.3, hp5.z, q2)); if (q > .85) pouch.position.lerp(mouth, (q - .85) / .15); pouch.rotation.set(0, q * 3, q);
    bulge.visible = t > 14.45; guy.setFace(t > 14.6 ? 'happy' : 'n'); heroL.intensity = 1.3; heroL.position.set(1.0, 1.1, .7); glow.forEach(p => p.visible = false); if (t < 14.4) sparkle(glow, t, 1.18, .82, .3, .2);
    const k = rg(t, 12.6, 15.55); setCam([lerp(-.25, -.1, k), lerp(1.5, 1.45, k), lerp(.75, .65, k)], [1.35, 1.05, .12], 44);
  } else if (t < 19.25) { // hero tin: 200 mg, 0 nicotine, 0 tobacco
    guy.g.visible = false; ci.g.visible = false; tin.visible = true; tin.position.set(1.18, .78, .3); const lo = eo(rg(t, 15.55, 16.0)); tin.lidG.position.set(.14 * lo, .026 - .038 * lo + Math.sin(lo * Math.PI) * .06, -.06 - .02 * lo); tin.ps[0].visible = false;
    pouch.visible = true; const r = eo(rg(t, 15.8, 16.5)); pouch.position.set(1.18, .805 + r * .13, .3); pouch.rotation.set(Math.sin(t * 1.3) * .4, t * 1.2, Math.cos(t) * .3); pouch.scale.setScalar(1 + r * .6);
    heroL.intensity = .9; heroL.position.set(1.18, 1.4, .9); sparkle(glow, t, 1.18, .88, .3, .25); keyL.intensity = 4; hemi.intensity = .35; myCup.visible = true;
    const k = rg(t, 15.55, 19.25); const a = lerp(-.5, .8, eio(k)); setCam([1.25 + Math.sin(a) * .62, lerp(1.12, 1.16, k), .3 + Math.cos(a) * .62], [1.25, .84, .3], 46);
  } else if (t < 21.0) { // ciocia comes back with the pot: KAWKI?
    bulge.visible = true; tin.visible = true; tin.position.set(1.18, .78, .3); const a = eo(rg(t, 19.25, 20.1)); stand(ci, lerp(1.0, 1.2, a), lerp(1.9, .72, a), Math.PI - .45); if (a < 1) walk(ci, t, .9, .3);
    ci.setFace('happy'); const r = smooth(20.0, 20.5, t); ci.shR.rotation.x = lerp(-.5, -1.35, r); ci.elR.rotation.x = lerp(-.9, -.3, r); holdPot(ci, -.35 * r); steam(t, pot.position.x, pot.position.y + .27, pot.position.z);
    guy.setFace(t > 20.4 ? 'shock' : 'n'); guy.head.rotation.y = -.5 * smooth(19.6, 20.2, t);
    const k = rg(t, 19.25, 21.0); rel[2].g.visible = false; chairs[2].visible = false; towers[2].visible = false; setCam([lerp(.75, .85, k), lerp(2.0, 1.95, k), lerp(-1.75, -1.7, k)], [1.35, 1.4, .4], 50); camera.rotateZ(lerp(.0, .1, eio(k)));
  } else if (t < 23.2) { // dziękuję ciociu, już mam swoją — hand up, cup flipped
    bulge.visible = true; tin.visible = true; tin.position.set(1.18, .78, .3); stand(ci, 1.2, .72, Math.PI - .45); ci.setFace('shock'); ci.shR.rotation.x = -1.35; ci.elR.rotation.x = -.3; holdPot(ci, -.35);
    guy.setFace('happy'); guy.head.rotation.y = -.5; const s = eo(rg(t, 21.05, 21.5)); guy.shR.rotation.x = lerp(-.9, -1.75, s); guy.elR.rotation.x = lerp(-.5, -.1, s); guy.shR.rotation.z = lerp(-.12, .2, s);
    const f = eio(rg(t, 21.9, 22.5)); myCup.rotation.z = Math.PI * f; myCup.position.set(1.08, .78 + Math.sin(f * Math.PI) * .12 + f * .09, .02);
    const k = rg(t, 21.0, 23.2); rel[2].g.visible = false; chairs[2].visible = false; towers[2].visible = false; setCam([lerp(.85, .9, k), lerp(1.95, 1.95, k), lerp(-1.75, -1.7, k)], [1.35, 1.38, .38], 50);
  } else if (t < 25.8) { // CISZA. wujek drops his fork (slow-mo), all heads turn
    bulge.visible = true; tin.visible = true; tin.position.set(1.18, .78, .3); myCup.rotation.z = Math.PI; myCup.position.set(1.08, .87, .02); ci.g.visible = false; guy.g.visible = false;
    family(t, 'shock'); rel.forEach(r => { r.head.rotation.z = 0; r.head.rotation.y = -.35; }); hemi.intensity = .28; keyL.intensity = 4; fillL.intensity = .4;
    const w = rel[1]; w.shR.rotation.x = -1.2; w.elR.rotation.x = -.7; w.g.updateMatrixWorld(true); const hp = handPos(w, 'R'); fork.visible = true;
    const d = clamp((t - 24.4) / 1.1, 0, 1); fork.position.set(hp.x, lerp(hp.y - .05, .8, d * d), hp.z + .06 + d * .05); fork.rotation.set(d * 2.2, 0, d * 1.3); if (d >= 1) fork.position.y = .8;
    towers[1].visible = false; const k = rg(t, 23.2, 25.8); setCam([lerp(.3, .2, k), lerp(1.4, 1.32, k), lerp(1.25, .95, k)], [-.05, 1.0, -.6], lerp(52, 46, eio(k)));
  } else if (t < 28.45) { // ciocia offended... for 5 minutes (timer)
    bulge.visible = true; tin.visible = true; tin.position.set(1.18, .78, .3); stand(ci, 1.0, 1.0, -.5); crossArms(ci); ci.setFace('angry'); cbrows.visible = true; ci.head.rotation.x = -.2; ci.head.rotation.y = .3;
    pot.visible = true; pot.position.set(.75, .78, .3); pot.rotation.set(0, 0, 0); guy.setFace('meh'); guy.head.rotation.y = -.35;
    const k = rg(t, 25.8, 28.45); setCam([lerp(.35, .45, k), lerp(1.55, 1.5, k), lerp(3.8, 3.5, k)], [1.2, 1.15, .6], 46);
  } else if (t < 31.6) { // then: why does it smell like raspberries?
    bulge.visible = true; tin.visible = true; tin.position.set(1.18, .78, .3); stand(ci, 1.2, .72, Math.PI - .45); ci.g.rotation.x = .25 * smooth(28.5, 29.2, t);
    ci.head.rotation.x = -.15 + Math.sin(t * 9) * .05 * (t < 30.3 ? 1 : 0); ci.head.rotation.y = Math.sin(t * 4) * .2 * (t < 30.3 ? 1 : 0); ci.setFace(t < 30.4 ? 'meh' : 'happy');
    ci.shL.rotation.x = ci.shR.rotation.x = -.5; ci.elL.rotation.x = ci.elR.rotation.x = -.8; guy.setFace('happy'); guy.head.rotation.y = -.4;
    guy.g.updateMatrixWorld(true); const m0 = new THREE.Vector3(0, 1.3, .18).applyMatrix4(guy.g.matrixWorld); ci.g.updateMatrixWorld(true); const m1 = new THREE.Vector3(0, 1.7, .18).applyMatrix4(ci.g.matrixWorld);
    rasps.forEach(r => { const ph = (t * .45 + r.userData.o) % 1; r.visible = t > 28.9; r.position.lerpVectors(m0, m1, ph); r.position.x += Math.sin(ph * 9 + r.userData.s * 6) * .06; r.position.y += Math.sin(ph * Math.PI) * .1; r.rotation.set(t * 2 + r.userData.s, t * 3, 0); r.scale.setScalar(.9 + Math.sin(ph * Math.PI) * .6); });
    heroL.intensity = 1.0; heroL.position.set(1.3, 1.6, .7);
    const k = rg(t, 28.45, 31.6); rel[2].g.visible = false; chairs[2].visible = false; towers[2].visible = false; setCam([lerp(.8, .9, k), lerp(2.0, 1.95, k), lerp(-1.75, -1.7, k)], [1.35, 1.5, .4], 48);
  } else if (t < 33.6) { // now ciocia wants her own tin
    bulge.visible = true; stand(ci, 1.2, .72, Math.PI - .45); ci.setFace('happy'); const s = eo(rg(t, 31.7, 32.2)); ci.shR.rotation.x = lerp(-.3, -1.45, s); ci.elR.rotation.x = lerp(0, -.2, s);
    ci.shL.rotation.x = -.3; guy.setFace('meh'); guy.head.rotation.y = -.4; tin.visible = true; const g2 = eo(rg(t, 32.5, 33.1));
    ci.g.updateMatrixWorld(true); const hp = handPos(ci, 'R'); tin.position.set(lerp(1.18, hp.x, g2), lerp(.78, hp.y + .05, g2) + Math.sin(g2 * Math.PI) * .08, lerp(.3, hp.z, g2)); tin.rotation.x = g2 * 1.1;
    sparkle(glow, t, tin.position.x, tin.position.y + .05, tin.position.z, .25); heroL.intensity = 1.4; heroL.position.set(1.2, 1.4, .9);
    const k = rg(t, 31.6, 33.6); rel[2].g.visible = false; chairs[2].visible = false; towers[2].visible = false; setCam([lerp(.9, .85, k), lerp(1.95, 1.95, k), lerp(-1.75, -1.7, k)], [1.35, 1.4, .4], 50);
  } else if (t < 36.2) { // two tins = 10% off
    guy.g.visible = ci.g.visible = false; tin.visible = tin2.visible = true; const a = eo(rg(t, 33.65, 34.1)), b = eo(rg(t, 34.25, 34.7));
    tin.position.set(lerp(.4, .84, a), .78, .3); tin.rotation.y = (1 - a) * 4; tin2.position.set(lerp(1.5, 1.1, b), .78, .3); tin2.rotation.y = -(1 - b) * 4;
    heroL.intensity = 1.4; heroL.position.set(.97, 1.2, .85); sparkle(glow, t, .97, .84, .3, .35); if (t > 35.0) { sparkle(spk, t * 1.4, .97, .9, .3, .45); spk.forEach(p => p.visible = Math.sin(t * 30 + p.userData.a * 7) > 0); }
    const k = rg(t, 33.6, 36.2); towers[2].visible = false; setCam([.97, lerp(1.3, 1.25, k), lerp(1.45, 1.32, k)], [.97, .84, .3], 44);
  } else { // one for you, one for ciocia — both happy + CTA backdrop
    bulge.visible = true; stand(ci, .85, 1.15, .25); ci.setFace('happy'); stand(guy, 1.65, 1.05, -.25); guy.setFace('happy');
    ci.shR.rotation.x = -1.3; ci.elR.rotation.x = -.6; guy.shR.rotation.x = -1.3; guy.elR.rotation.x = -.6; guy.shL.rotation.x = -.2;
    tin.visible = tin2.visible = true; tin.scale.setScalar(1.4); tin2.scale.setScalar(1.4); const h1 = handPos(ci, 'R'), h2 = handPos(guy, 'R');
    tin.position.set(h1.x, h1.y + .05, h1.z); tin.rotation.set(1.1, t, 0); tin2.position.set(h2.x, h2.y + .05, h2.z); tin2.rotation.set(1.1, -t, 0);
    heroL.intensity = 1.6; heroL.position.set(1.25, 1.6, 1.9); sparkle(glow, t, 1.25, 1.3, 1.4, .5);
    const k = rg(t, 36.2, 42.6); setCam([lerp(1.2, 1.25, k), lerp(1.55, 1.5, k), lerp(4.1, 3.85, k)], [1.25, 1.25, 1.0], 46);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('imie', .2, 2.15); P('kaw1', 4.2, 5.0); P('maj', 6.0, 8.4); P('ofi', 8.5, 10.0); P('planb', 10.4, 12.6); P('mg', 15.6, 19.25); P('nik', 17.1, 19.25); P('tyt', 18.2, 19.25);
  P('kaw2', 20.3, 21.0); P('mam', 21.5, 23.2); P('cisza', 23.3, 25.8); P('tm', 26.2, 28.45); P('mal', 30.4, 31.6); P('chce', 31.8, 33.6); P('kup2', 34.85, 39.9); P('cio', 37.7, 39.9);
  if (t > 26.2 && t < 28.45) { const left = Math.max(0, 300 - Math.floor(rg(t, 26.4, 28.2) * 300)); $('tm').textContent = 'OBRAZA: ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); }
  const cta = rg(t, 39.9, 40.3); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(40.0); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 40.5 ? 1 : 0)));
  const c3 = pop(40.3); show('kupcta', c3, 0, (.85 + .15 * c3) * (1 + .04 * Math.sin(t * 7 + 1) * (t > 40.8 ? 1 : 0)));
  show('warn', pop(40.5) * .95, 0, 1);
  captions(t);
}
