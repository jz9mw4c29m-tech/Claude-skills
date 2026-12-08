// ================= KREATYNA: gym at night =================
seed = 777;
const FOG = 0x1c1a24; scene.background = new THREE.Color(FOG); scene.fog = new THREE.Fog(FOG, 6, 18);
scene.add(new THREE.HemisphereLight(0xd8e0ff, 0x3a3030, 1.25));
const key = new THREE.DirectionalLight(0xfff2dd, 1.1); key.position.set(2, 6, 4); scene.add(key);
const T = {};
T.floor = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x2c2c30, .1); for (let i = 0; i < 40; i++) px(g, rnd() * 32 | 0, rnd() * 32 | 0, col(0x55555c)); for (let i = 0; i < 32; i++) { px(g, i, 0, col(0x18181b)); px(g, 0, i, col(0x18181b)); px(g, i, 16, col(0x18181b)); px(g, 16, i, col(0x18181b)); } });
T.wall = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x4a4650, .05); for (let y = 0; y < 32; y += 8) for (let x = 0; x < 32; x++) px(g, x, y, col(0x3e3a44)); for (let y = 0; y < 32; y += 8) for (let x = (y / 8 % 2) * 8; x < 32; x += 16) px(g, x, y, col(0x3e3a44), 1, 8); });
T.mirror = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x5a6a7e, .04); for (let i = 0; i < 32; i++) { px(g, i, i, col(0x8ea0b8)); px(g, i + 3, i, col(0x7a8ca4)); } });
T.poster = tex(64, 96, (g) => { px(g, 0, 0, '#111', 64, 96); px(g, 2, 2, '#e5262d', 60, 92); px(g, 5, 5, '#111', 54, 86); ptext(g, 'NO', 32, 22, 20, '#fff'); ptext(g, 'PAIN', 32, 42, 20, '#ffd400'); ptext(g, 'NO', 32, 62, 20, '#fff'); ptext(g, 'GAIN', 32, 82, 20, '#ffd400'); });
T.gym = tex(128, 32, (g) => { px(g, 0, 0, '#000', 128, 32); ptext(g, 'IRON GYM 24/7', 64, 16, 15, '#ff3c3c'); });
T.city = tex(64, 16, (g) => { noise(g, 0, 0, 64, 16, 0x101830, .1); for (let x = 0; x < 64; x += 4) { const h = 4 + rnd() * 10 | 0; px(g, x, 16 - h, col(0x1a2238), 4, h); for (let k = 0; k < 3; k++) if (rnd() < .5) px(g, x + 1 + (rnd() * 2 | 0), 16 - (rnd() * h | 0) - 1, col(0xffd27a)); } });
T.clock = tex(32, 16, (g) => { px(g, 0, 0, '#111', 32, 16); ptext(g, '23:47', 16, 8, 11, '#ff3030'); });
T.label = tex(64, 64, (g) => { noise(g, 0, 0, 64, 64, 0x36b4ee, .04); px(g, 0, 50, col(0x2a8fd0), 64, 14); ptext(g, 'SFD', 20, 12, 11, '#ffffff'); ptext(g, 'CREATINE', 32, 30, 11, '#ffffff'); ptext(g, '500 g', 46, 57, 9, '#ffffff'); px(g, 48, 40, col(0x2a3a8a), 6, 6); px(g, 52, 44, col(0x3a4aa0), 5, 5); });
T.shav = tex(32, 32, (g) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const r = rnd(); px(g, x, y, col(r < .4 ? 0xd8b880 : r < .8 ? 0xc8a46a : 0xead0a0)); } });
T.tile = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xcfc6b8, .04); });
const M = {
  floor: lam({ map: T.floor }), wall: lam({ map: T.wall }), mirror: lam({ map: T.mirror, emissive: 0x1a2230 }), poster: lam({ map: T.poster, emissive: 0x222222 }),
  sign: basic({ map: T.gym }), city: basic({ map: T.city }), clock: basic({ map: T.clock }),
  black: lam({ color: 0x18181c }), steel: lam({ color: 0x9aa0aa }), red: lam({ color: 0xb8232b }), pad: lam({ color: 0x2a2a30 }), light: basic({ color: 0xf4f8ff }), rack: lam({ color: 0x3a3c44 }),
  plateR: lam({ color: 0xc8262e }), plateB: lam({ color: 0x1c1c22 }), plateBl: lam({ color: 0x2456c8 }), green: lam({ color: 0x3a8a4a }), towel: lam({ color: 0xe8e2d4 }),
  label: lam({ map: T.label, emissive: 0x16405a }), white: lam({ color: 0xf2f2f2 }), shav: lam({ map: T.shav }),
  ham: lam({ color: 0xd88a3a }), hamW: lam({ color: 0xf4ead8 }), pink: lam({ color: 0xf0a0a8 }), wood: lam({ color: 0x8a5a30 }),
};
// ---- room
const room = grp(scene);
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(14, 14), 7, 7), M.floor); fl.rotation.x = -Math.PI / 2; room.add(fl);
const ceil = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), lam({ color: 0x24222a })); ceil.rotation.x = Math.PI / 2; ceil.position.y = 3.4; room.add(ceil);
const back = new THREE.Mesh(uvs(new THREE.PlaneGeometry(14, 3.4), 7, 1.7), M.wall); back.position.set(0, 1.7, -5); room.add(back);
for (const s of [-1, 1]) { const w = new THREE.Mesh(uvs(new THREE.PlaneGeometry(14, 3.4), 7, 1.7), M.wall); w.rotation.y = -s * Math.PI / 2; w.position.set(s * 5, 1.7, 0); room.add(w); }
box(room, 10, .25, .02, M.red, 0, 1.0, -4.98);
const mir = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.9), M.mirror); mir.position.set(-0.4, 1.75, -4.97); room.add(mir); box(room, 5.3, .05, .05, M.steel, -.4, .78, -4.96); box(room, 5.3, .05, .05, M.steel, -.4, 2.72, -4.96);
const post = new THREE.Mesh(new THREE.PlaneGeometry(.7, 1.05), M.poster); post.position.set(3.4, 1.8, -4.96); room.add(post);
const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .6), M.sign); sign.position.set(-.4, 3.05, -4.96); room.add(sign);
const clk = new THREE.Mesh(new THREE.PlaneGeometry(.7, .35), M.clock); clk.position.set(3.4, 2.75, -4.96); room.add(clk);
const win = new THREE.Mesh(new THREE.PlaneGeometry(6, 1), M.city); win.rotation.y = Math.PI / 2; win.position.set(-4.97, 2.5, -1); room.add(win);
for (let i = 0; i < 4; i++) box(room, .06, 1.05, .06, M.black, -4.95, 2.5, -4 + i * 2);
// lights
const lights = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const l = box(room, 1.6, .06, .25, M.light, -1.4 + c * 2.8, 3.36, -3.5 + r * 2.6); lights.push(l); }
const flickM = basic({ color: 0xf4f8ff }); lights[1].material = flickM;
const pl = new THREE.PointLight(0xfff0d8, 6, 9, 1.4); pl.position.set(0, 3.0, -1); scene.add(pl);
// dumbbell rack (right)
const rackG = grp(room, 3.9, 0, -2.6); rackG.rotation.y = -Math.PI / 2;
box(rackG, 3.2, .06, .6, M.rack, 0, .55, 0); box(rackG, 3.2, .06, .6, M.rack, 0, 1.0, -.1); for (const x of [-1.55, 1.55]) box(rackG, .08, 1.05, .6, M.rack, x, .52, 0);
for (let i = 0; i < 7; i++) for (const [yy, zz] of [[.63, .05], [1.08, -.05]]) { const s = .07 + i * .012 + (yy > 1 ? -.02 : 0); const d = grp(rackG, -1.35 + i * .45, yy + s, zz); d.rotation.z = Math.PI / 2; for (const e of [-.13, .13]) cyl(d, s, s, .07, 6, M.plateB, 0, e, 0); cyl(d, .025, .025, .32, 5, M.steel); }
// squat rack back-right
const sq = grp(room, 2.3, 0, -4.3); for (const x of [-.7, .7]) for (const z of [-.3, .3]) box(sq, .08, 2.4, .08, M.black, x, 1.2, z); box(sq, 1.6, .08, .08, M.black, 0, 2.4, -.3); box(sq, 1.6, .08, .08, M.black, 0, 2.4, .3);
{ const b = grp(sq, 0, 1.4, .3); b.rotation.z = Math.PI / 2; cyl(b, .02, .02, 2.1, 5, M.steel); for (const e of [-.85, .85]) cyl(b, .22, .22, .06, 8, M.plateBl, 0, e, 0); }
// kettlebells + plate tree left
for (let i = 0; i < 5; i++) { const k = grp(room, -4.2 + i * .35, 0, -4.4); const s = .1 + i * .02; const sp = new THREE.Mesh(new THREE.SphereGeometry(s, 6, 4), M.plateB); sp.position.y = s; k.add(sp); const h = new THREE.Mesh(new THREE.TorusGeometry(s * .6, .02, 3, 6, Math.PI), M.plateB); h.position.y = s * 1.8; k.add(h); }
{ const tr = grp(room, -3.6, 0, -2.2); box(tr, .08, 1.2, .08, M.black, 0, .6, 0); box(tr, .6, .05, .6, M.black, 0, .03, 0); for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.32 - i * .05, .32 - i * .05, .05, 8), i % 2 ? M.plateR : M.plateB); p.rotation.x = Math.PI / 2; p.position.set(0, .45 + i * .18, .08 + i * .05); tr.add(p); } }
// treadmill left-back
{ const tm = grp(room, -3.6, 0, -3.6); tm.rotation.y = .3; box(tm, .7, .15, 1.6, M.black, 0, .1, 0); box(tm, .6, .02, 1.4, lam({ color: 0x0c0c0e }), 0, .18, 0); box(tm, .06, 1.1, .06, M.black, -.3, .7, -.7); box(tm, .06, 1.1, .06, M.black, .3, .7, -.7); box(tm, .7, .3, .1, M.black, 0, 1.3, -.75); }
// ---- bench A (hero)
const benchA = grp(room, 0, 0, 0);
box(benchA, .32, .1, 1.35, M.red, 0, .45, -1.15); box(benchA, .26, .4, .1, M.black, 0, .2, -.6); box(benchA, .26, .4, .1, M.black, 0, .2, -1.7); box(benchA, .7, .05, .1, M.black, 0, .02, -.6); box(benchA, .7, .05, .1, M.black, 0, .02, -1.7);
for (const x of [-.55, .55]) { box(benchA, .07, 1.3, .07, M.black, x, .65, -1.6); box(benchA, .1, .06, .14, M.black, x, 1.18, -1.52); box(benchA, .28, .05, .28, M.black, x, .02, -1.6); }
const bar = grp(room, 0, 1.25, -1.45); bar.rotation.z = Math.PI / 2;
cyl(bar, .022, .022, 2.2, 5, M.steel); for (const e of [-1, 1]) { cyl(bar, .3, .3, .07, 9, M.plateR, 0, e * .78, 0); cyl(bar, .3, .3, .07, 9, M.plateR, 0, e * .86, 0); cyl(bar, .2, .2, .05, 8, M.plateB, 0, e * .93, 0); cyl(bar, .04, .04, .05, 5, M.steel, 0, e * .99, 0); }
// bench B (friend) + props
const benchB = grp(room, 1.9, 0, -.4); box(benchB, .34, .1, 1.3, M.pad, 0, .45, 0); box(benchB, .26, .4, .1, M.black, 0, .2, -.5); box(benchB, .26, .4, .1, M.black, 0, .2, .5);
const towel = box(room, .3, .03, .45, M.towel, -.75, .02, .2); towel.rotation.y = .4;
const bottleW = grp(room, -.7, 0, -.3); cyl(bottleW, .07, .07, .28, 6, lam({ color: 0x2a8ad8 }), 0, .14, 0); cyl(bottleW, .04, .04, .06, 6, M.black, 0, .31, 0);
const bag = box(room, .6, .3, .3, lam({ color: 0x1a1a2a }), -1.3, .15, .6); bag.rotation.y = -.5; box(room, .62, .04, .04, M.steel, -1.3, .31, .6).rotation.y = -.5;
// ---- people
const hero = person({ shirt: 0x5a6a7a, pants: 0x222630, hair: 0x3a2414, skin: 0xe8b48a, sleeveShort: true });
room.add(hero.g);
const bro = person({ shirt: 0x1a1a1a, pants: 0x3a3a46, skin: 0xd09a70, tank: true, wide: 1.35, cap: 0xc8262e, beard: true, hair: 0x1a1008 });
room.add(bro.g);
// ---- tub (product) + shaker + scoop
const tub = grp(scene, 0, 0, 0);
cyl(tub, .3, .3, .62, 12, M.label, 0, .31, 0); cyl(tub, .31, .31, .1, 12, M.white, 0, .67, 0); cyl(tub, .31, .31, .04, 12, M.white, 0, .02, 0);
const shk = grp(scene, 0, 0, 0);
const shkBody = cyl(shk, .13, .11, .42, 10, ps1(new THREE.MeshLambertMaterial({ color: 0x9ad0ff, transparent: true, opacity: .45, flatShading: true })), 0, .21, 0);
const water = cyl(shk, .115, .1, .36, 10, ps1(new THREE.MeshLambertMaterial({ color: 0x4aa0e8, transparent: true, opacity: .75, flatShading: true })), 0, .18, 0);
const powderL = cyl(shk, .105, .1, .04, 10, M.white, 0, .03, 0);
const shkLid = grp(shk, 0, .42, 0); cyl(shkLid, .135, .135, .08, 10, M.black, 0, .04, 0); cyl(shkLid, .04, .04, .06, 6, M.black, .06, .1, 0);
const scoop = grp(scene, 0, 0, 0); cyl(scoop, .05, .04, .06, 8, M.white, 0, 0, 0); box(scoop, .02, .015, .16, M.white, 0, .02, .1); cyl(scoop, .045, .045, .015, 8, lam({ color: 0xfafafa, emissive: 0x777777 }), 0, .03, 0);
const powder = []; for (let i = 0; i < 40; i++) { const p = box(scene, .012, .012, .012, basic({ color: 0xffffff })); p.userData = { x: (rnd() - .5) * .06, z: (rnd() - .5) * .06, d: rnd() }; powder.push(p); }
const sparks = []; for (let i = 0; i < 18; i++) { const p = box(scene, .03, .03, .03, basic({ color: 0xfff6c0 })); p.userData = { a: rnd() * 6.28, r: .45 + rnd() * .3, y: rnd() * .9, s: .5 + rnd() }; sparks.push(p); }
const cone = new THREE.Mesh(new THREE.ConeGeometry(.75, 2.6, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide, fog: false })); scene.add(cone);
const sweat = []; for (let i = 0; i < 10; i++) { const p = box(scene, .025, .035, .025, basic({ color: 0xbfe6ff })); p.userData = { d: rnd(), x: (rnd() - .5) * .3 }; sweat.push(p); }
// ---- hamster set (far away)
const ham = grp(scene, 40, 0, 0);
{ const f = new THREE.Mesh(uvs(new THREE.PlaneGeometry(4, 4), 4, 4), M.shav); f.rotation.x = -Math.PI / 2; ham.add(f);
  const b = new THREE.Mesh(new THREE.SphereGeometry(.2, 7, 5), M.ham); b.scale.set(1, .75, 1.3); b.position.y = .15; ham.add(b);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(.17, 7, 5), M.hamW); belly.scale.set(1, .6, 1.2); belly.position.set(0, .22, 0); ham.add(belly);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(.14, 7, 5), M.ham); hd.position.set(0, .16, .26); ham.add(hd);
  for (const s of [-1, 1]) { box(ham, .06, .07, .02, M.pink, s * .09, .28, .24); const x1 = box(ham, .05, .012, .012, basic({ color: 0x111111 }), s * .06, .27, .36); x1.rotation.z = .8; const x2 = box(ham, .05, .012, .012, basic({ color: 0x111111 }), s * .06, .27, .36); x2.rotation.z = -.8; }
  box(ham, .03, .012, .04, M.pink, 0, .2, .4);
  ham.userData.legs = []; for (const [x, z] of [[-.1, .12], [.1, .12], [-.1, -.14], [.1, -.14]]) ham.userData.legs.push(box(ham, .03, .1, .03, M.pink, x, .33, z));
  const sg = grp(ham, -.45, 0, -.2); box(sg, .04, .4, .04, M.wood, 0, .2, 0); const pl2 = box(sg, .3, .14, .02, lam({ map: tex(32, 16, (g) => { px(g, 0, 0, col(0x9a6a3a), 32, 16); ptext(g, 'RIP', 16, 8, 11, '#2a1408'); }) }), 0, .36, 0);
  const sl = new THREE.PointLight(0xffe0b0, 3, 3, 1.5); sl.position.set(0, 1.2, .6); ham.add(sl); }

function setCam(p, l, fov = 55) { camera.position.set(...p); camera.lookAt(...l); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); } }
// hero lying on bench A, ext 0..1 (bar height), with bar following hands
function heroLie(ext, pinned) {
  resetPose(hero); hero.g.rotation.set(-Math.PI / 2, 0, 0); hero.g.position.set(0, .65, 0); hero.g.rotation.order = 'XYZ';
  hero.hipL.rotation.x = hero.hipR.rotation.x = 1.0; hero.kneeL.rotation.x = hero.kneeR.rotation.x = -.6;
  const a = pinned ? 1.45 : (1 - ext) * 1.25;
  for (const [sh, el, s] of [[hero.shL, hero.elL, -1], [hero.shR, hero.elR, 1]]) { sh.rotation.set(-Math.PI / 2, 0, -s * a); el.rotation.set(0, 0, s * a * (pinned ? .3 : 1)); }
  const y = pinned ? .86 : .65 + .34 * Math.cos(a) + .36;
  bar.position.set(0, y, -1.44);
}
function broSit(look) { resetPose(bro); bro.g.rotation.set(0, 0, 0); bro.g.position.set(1.9, -.3, -.3); sit(bro); bro.head.rotation.y = -1.25 * look; bro.shL.rotation.x = bro.shR.rotation.x = -.5; bro.elL.rotation.x = bro.elR.rotation.x = -.9; }

const CUT = (t, a, b) => t >= a && t < b;
function renderAt(t) {
  const flick = Math.sin(t * 37) * Math.sin(t * 11) > .3 ? .25 : 1; flickM.color.setScalar(flick);
  tub.visible = false; shk.visible = false; scoop.visible = false; cone.visible = false; powder.forEach(p => p.visible = false); sparks.forEach(p => p.visible = false); sweat.forEach(p => p.visible = false);
  hero.setFace('n'); bro.setFace('n'); bro.g.visible = true;
  heroLie(1, false); broSit(0); bar.rotation.x = 0;
  let shake = 0;
  if (t < 2.0) { // wide establishing, slow dolly
    const k = t / 2; heroLie(lerp(.9, .55, k)); hero.setFace(k > .5 ? 'strain' : 'n');
    setCam([lerp(-2.4, -1.6, k), 1.7, lerp(2.6, 1.8, k)], [0, .8, -1.2], 60);
  } else if (t < 5.0) { // side close: bar stuck, trembling
    const k = rg(t, 2, 5); const j = Math.sin(t * 40) * .025 * (1 + k);
    heroLie(.45 + j - k * .12); hero.setFace('strain');
    sweat.forEach((p, i) => { const q = (t * .8 + p.userData.d) % 1; p.visible = true; p.position.set(p.userData.x, .95 - q * .3, -1.68 + q * .05); });
    setCam([-1.0 + k * .15, 2.0 - k * .1, -1.25], [0, .85, -1.6], 48); shake = .004 * k;
  } else if (t < 6.3) { // POV from his face: bar right above, sinking
    const k = rg(t, 5.0, 6.3); heroLie(lerp(.4, .15, k)); bar.position.y += .05 * Math.sin(t * 30);
    hero.setFace('strain'); setCam([.3, 1.65, -2.35], [0, .85, -1.6], 50); shake = .008 + .01 * k;
  } else if (t < 7.85) { // top-down: pinned, legs kicking
    heroLie(0, true); hero.setFace('strain'); hero.hipL.rotation.x = 1 + Math.sin(t * 25) * .4; hero.hipR.rotation.x = 1 - Math.sin(t * 25) * .4;
    const k = rg(t, 6.3, 7.85); setCam([.15, lerp(2.4, 2.2, k), -.45], [0, .6, -1.25], 60); shake = .035 * (1 - rg(t, 6.3, 6.9));
  } else if (t < 10.0) { // friend turns and judges
    heroLie(0, true); hero.setFace('strain'); hero.hipL.rotation.x = 1 + Math.sin(t * 22) * .3; hero.hipR.rotation.x = 1 - Math.sin(t * 22) * .3;
    const lk = smooth(8.0, 8.6, t); broSit(lk); bro.setFace(lk > .5 ? 'meh' : 'n');
    const k = rg(t, 7.85, 10); setCam([lerp(3.9, 3.6, k), 1.5, lerp(2.2, 1.8, k)], [1.0, .9, -.8], 55);
  } else if (t < 11.25) { // hamster cutaway
    ham.userData.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 30 + i) * .25 * (t < 10.6 ? 1 : 0); });
    setCam([40 + Math.sin(t) * .05, .75, 1.05], [40, .18, 0.05], 50);
  } else if (t < 14.6) { // friend stands, holds tub toward camera
    heroLie(0, true); resetPose(bro); bro.g.position.set(.9, 0, .7); bro.g.rotation.set(0, -.35, 0);
    const up = smooth(11.7, 12.4, t); bro.shR.rotation.x = -1.45 * up; bro.elR.rotation.x = -.2 * up; bro.shL.rotation.x = .1; bro.setFace(t > 13.1 ? 'happy' : 'meh');
    bro.head.rotation.x = Math.sin(t * 6) * .03;
    tub.visible = true; bro.g.updateMatrixWorld(); const hp = new THREE.Vector3(); bro.handR.getWorldPosition(hp); tub.position.set(hp.x, hp.y - .05, hp.z + .1); tub.rotation.set(0, t * .6, 0); tub.scale.setScalar(.42);
    const k = rg(t, 11.25, 14.6); const lx = lerp(.75, hp.x - .15, up), ly = lerp(1.45, hp.y, up); setCam([lx - .1, 1.55, lerp(3.4, 2.7, k)], [lx, ly, .8], 55);
  } else if (t < 19.0) { // hero shot of the tub, spotlight + sparkles
    bro.g.visible = false; tub.visible = true; tub.scale.setScalar(1); tub.position.set(1.9, .5, -.4); tub.rotation.set(0, t * .9, 0);
    cone.visible = true; cone.position.set(1.9, 1.8, -.4);
    sparks.forEach(p => { p.visible = true; const a = p.userData.a + t * p.userData.s; p.position.set(1.9 + Math.cos(a) * p.userData.r, .55 + p.userData.y + Math.sin(t * 3 + a) * .05, -.4 + Math.sin(a) * p.userData.r); const s = .5 + .5 * Math.sin(t * 8 + a * 3); p.scale.setScalar(s); });
    const k = rg(t, 14.6, 19); setCam([1.9 + Math.sin(k * 1.2) * 1.4, lerp(1.0, 1.25, k), -.4 + Math.cos(k * 1.2) * 1.5], [1.9, .82, -.4], 50);
  } else if (t < 22.85) { // shaker: scoop -> water -> shake
    bro.g.visible = false; shk.visible = true; shk.position.set(1.9, .5, -.4); shk.rotation.set(0, 0, 0); scoop.visible = t < 20.6;
    const pour = rg(t, 19.6, 20.4); scoop.position.set(1.9 + .08, .5 + .62 - pour * .05, -.4); scoop.rotation.set(0, 0, -pour * 2.2);
    powder.forEach(p => { const q = ((t - 19.7) * 1.6 + p.userData.d) % 1; p.visible = t > 19.8 && t < 20.7; p.position.set(1.9 + .03 + p.userData.x, .5 + .58 - q * .5, -.4 + p.userData.z); });
    const fill = rg(t, 20.5, 21.1); water.scale.y = Math.max(.01, fill); water.position.y = .02 + .18 * fill; water.visible = fill > 0;
    powderL.visible = t > 20.2; shkLid.visible = t > 21.05; shkLid.position.y = .42 + (1 - smooth(21.05, 21.25, t)) * .3;
    if (t > 21.3 && t < 22.3) { const s = Math.sin(t * 38); shk.rotation.z = s * .5; shk.position.y = .5 + Math.abs(s) * .12; powderL.visible = false; }
    if (t > 22.3) { powderL.visible = false; water.material.color.setHex(0x6a9ad8); }
    else water.material.color.setHex(0x4aa0e8);
    setCam([1.9 + .55, .95, -.4 + .75], [1.9, .72, -.4], 50);
  } else if (t < 25.45) { // smooth reps, friend thumbs up
    const rep = .5 + .5 * Math.sin((t - 22.85) * 3.6 - 1.57); heroLie(rep); hero.setFace(rep > .6 ? 'happy' : 'n');
    resetPose(bro); bro.g.position.set(1.3, 0, .2); bro.g.rotation.set(0, -.9, 0); bro.shR.rotation.set(-.3, 0, .2); bro.elR.rotation.x = -2.1; bro.setFace('happy'); bro.head.rotation.x = Math.sin(t * 7) * .08;
    const k = rg(t, 22.85, 25.45); setCam([lerp(-1.9, -1.6, k), 1.45, lerp(1.6, 1.3, k)], [.3, .8, -1.0], 58);
  } else { // CTA: pinned again behind the product card
    heroLie(0, true); hero.setFace('strain'); hero.hipL.rotation.x = 1 + Math.sin(t * 22) * .3; hero.hipR.rotation.x = 1 - Math.sin(t * 22) * .3;
    broSit(1); bro.setFace('meh');
    const k = rg(t, 25.45, 30); setCam([-1.4 + k * .3, 1.35, 1.2], [0.4, .6, -1.0], 60);
  }
  if (shake) { camera.position.x += (rnd() - .5) * shake * 2; camera.position.y += (rnd() - .5) * shake * 2; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  // ---- overlays
  show('note', t > 14.75 && t < 19.2 ? 1 : 0);
  show('tag3', t > 19.0 && t < 20.5 ? eo(rg(t, 19.0, 19.25)) : 0, 0, .8 + .2 * eo(rg(t, 19.0, 19.25)));
  const cta = rg(t, 25.4, 25.8);
  $('dim').style.opacity = .55 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = eo(rg(t, 25.48, 25.75)); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 26.5 ? 1 : 0)));
  captions(t);
}
