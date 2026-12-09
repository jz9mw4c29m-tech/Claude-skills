// ================= SYRUP (low-poly): house party, the bar opens =================
seed = 9191;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x0a0814); scene.fog = new THREE.Fog(0x0a0814, 6, 13);
const hemi = new THREE.HemisphereLight(0x8a7ac8, 0x1a1020, .6); scene.add(hemi);
const barL = new THREE.SpotLight(0xffe8c8, 0, 5, .7, .5, 1.2); barL.position.set(1.1, 2.7, -.8); barL.target.position.set(1.1, 1.0, -1.9); scene.add(barL, barL.target); barL.castShadow = true; barL.shadow.mapSize.set(512, 512); barL.shadow.bias = -.002;
const roomL = new THREE.SpotLight(0xffd8e8, 4, 8, .9, .6, 1.2); roomL.position.set(-.5, 2.8, 1.2); roomL.target.position.set(-.3, 0, -.6); scene.add(roomL, roomL.target); roomL.castShadow = true; roomL.shadow.mapSize.set(512, 512); roomL.shadow.bias = -.002;
const pA = new THREE.PointLight(0xff2a8a, 2.5, 6, 1.4), pB = new THREE.PointLight(0x2ac8ff, 2.5, 6, 1.4), pC = new THREE.PointLight(0x9a4aff, 2, 6, 1.4); scene.add(pA, pB, pC);
const heroL = new THREE.PointLight(0xfff0d8, 0, 2.4, 1.3); scene.add(heroL);
const T = {};
T.floor = tex(16, 16, (g) => { for (let x = 0; x < 16; x += 4) noise(g, x, 0, 4, 16, [0x6a4a2a, 0x5a3a20, 0x7a5430, 0x60402a][x / 4], .06); for (let x = 0; x < 16; x += 4) px(g, x, 0, '#3a2414', 1, 16); });
T.wall = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x3a3a5a, .04); });
T.rug = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x8a2a4a, .05); px(g, 2, 2, '#e8c86a', 12, 1); px(g, 2, 13, '#e8c86a', 12, 1); px(g, 2, 2, '#e8c86a', 1, 12); px(g, 13, 2, '#e8c86a', 1, 12); px(g, 6, 6, '#e8c86a', 4, 4); }, false);
T.neon = (on) => tex(64, 24, (g) => { px(g, 0, 0, '#08060c', 64, 24); ptext(g, 'BAR', 32, 12, 18, on ? '#ff3aa8' : '#3a2030'); if (on) { px(g, 4, 2, '#2ad8ff', 56, 1); px(g, 4, 21, '#2ad8ff', 56, 1); } }, false);
const NEON = [T.neon(0), T.neon(1)];
T.wc = tex(32, 32, (g) => { px(g, 0, 0, '#f4f4f4', 32, 32); ptext(g, 'WC', 16, 16, 14, '#2a6ad8'); }, false);
T.poster = tex(24, 32, (g) => { for (let y = 0; y < 32; y++) px(g, 0, y, col(0xff6a3a, 1 - y / 50), 24, 1); g.fillStyle = '#ffd400'; g.beginPath(); g.arc(12, 13, 6, 0, 7); g.fill(); px(g, 0, 22, '#2a1a4a', 24, 10); }, false);
const FLV = { malina: ['#e82a5a', 0xd8204a, 'MALINA'], cytryna: ['#f0d020', 0xf4e040, 'CYTRYNA'], kokos: ['#2ac8d8', 0xf4f4f4, 'KOKOS'], bez: ['#8a3ad8', 0xe8e0f4, 'CZARNY BEZ'] };
T.label = (c, n) => tex(64, 32, (g) => { px(g, 0, 0, c, 64, 32); for (let k = 0; k < 2; k++) { const o = k * 32; ptext(g, 'F**KING', o + 16, 5, 6, '#ffe23a'); ptext(g, 'DELICIOUS', o + 16, 11, 5, '#ffe23a'); ptext(g, 'SYRUP', o + 16, 18, 7, '#fff'); ptext(g, '420ml', o + 16, 27, 4, '#fff'); } }, true);
T.tea = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xd8e8f8, .02); px(g, 4, 4, '#2a6ad8', 8, 8); }, false);
const M = {
  floor: lam({ map: T.floor }), wall: lam({ map: T.wall }), rug: lam({ map: T.rug }), sofa: lam({ color: 0x3a6a8a }), sofaD: lam({ color: 0x2a4a6a }), wood: lam({ color: 0x6a3a1a }), woodD: lam({ color: 0x3a2010 }),
  bar: lam({ color: 0x1a1a24 }), barTop: lam({ color: 0xd8d8e0 }), neon: basic({ map: NEON[0] }), steel: lam({ color: 0xc8ccd4 }), spk: lam({ color: 0x141418 }), cone: lam({ color: 0x3a3a44 }), wc: basic({ map: T.wc }), door: lam({ color: 0xe8e0d0 }),
  poster: basic({ map: T.poster }), glass: lam({ color: 0xe8f4ff, transparent: true, opacity: .35 }), water: lam({ color: 0xbfe0ff, transparent: true, opacity: .55 }), stream: basic({ color: 0xbfe0ff }), ball: lam({ color: 0xd8d8e8, flatShading: true }),
  cap: lam({ color: 0xf0f0f0 }), lamp: basic({ color: 0xfff0c0 }), tea: lam({ color: 0xa86a2a }), mug: lam({ map: T.tea }), oat: lam({ color: 0xe8d8b0 }), bowl: lam({ color: 0xf4f0e8 }), pud: lam({ color: 0xf0e8d0 }),
  dots: [0xff3a8a, 0x3ad8ff, 0xffd400, 0x6aff6a, 0xd86aff].map(c => basic({ color: c })),
};
for (const k in FLV) { const [lc, liq] = FLV[k]; M['lab_' + k] = lam({ map: T.label(lc) }); M['liq_' + k] = lam({ color: liq, transparent: true, opacity: k === 'kokos' || k === 'bez' ? .5 : .85 }); M['drink_' + k] = lam({ color: liq, transparent: true, opacity: .8 }); }
// ---- room
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 8), 8, 8), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.z = .4; scene.add(fl);
const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.5), M.rug); rug.rotation.x = -Math.PI / 2; rug.position.set(-.6, .005, .1); scene.add(rug);
const bw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 3), 4, 1.5), M.wall); bw.position.set(0, 1.5, -2.5); scene.add(bw);
const lw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(7, 3), 4, 1.5), M.wall); lw.rotation.y = Math.PI / 2; lw.position.set(-2.8, 1.5, .5); scene.add(lw);
const ceil = new THREE.Mesh(new THREE.PlaneGeometry(8, 7), lam({ color: 0x1a1824 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 2.9, .5); scene.add(ceil);
const pst = new THREE.Mesh(new THREE.PlaneGeometry(.48, .64), M.poster); pst.position.set(-1.2, 1.7, -2.49); scene.add(pst);
// fairy lights along the back wall
const fairy = []; for (let i = 0; i < 34; i++) { const x = -2.7 + i * .16, y = 2.45 - Math.sin(i / 33 * Math.PI * 3) ** 2 * .18; const b = box(scene, .035, .035, .035, M.dots[i % 5], x, y, -2.45); fairy.push(b); }
// sofa, coffee table, speakers
const sofa = grp(scene, -1.3, 0, -1.4); box(sofa, 1.6, .4, .7, M.sofa, 0, .2, 0); box(sofa, 1.6, .5, .18, M.sofaD, 0, .6, -.27); box(sofa, .18, .3, .7, M.sofaD, -.8, .5, 0); box(sofa, .18, .3, .7, M.sofaD, .8, .5, 0); for (let i = 0; i < 2; i++) box(sofa, .34, .28, .1, lam({ color: [0xffd400, 0xff3a8a][i] }), -.45 + i * .9, .55, -.12).rotation.z = (i - .5) * .3;
box(scene, .8, .04, .45, M.wood, -.7, .38, -.3); for (const [x, z] of [[-1.05, -.48], [-.35, -.48], [-1.05, -.12], [-.35, -.12]]) box(scene, .04, .36, .04, M.woodD, x, .18, z);
for (let i = 0; i < 5; i++) { const c = cyl(scene, .03, .03, .09, 8, M.glass, -.95 + i * .1, .445, -.3); }
function speaker(x, z) { const s = grp(scene, x, 0, z); box(s, .4, 1.0, .35, M.spk, 0, .5, 0); for (const [y, r] of [[.72, .1], [.35, .14]]) { const c = cyl(s, r, r * .7, .03, 10, M.cone, 0, y, .18); c.rotation.x = Math.PI / 2; } return s; }
const spL = speaker(-2.4, -2.1), spR = speaker(2.4, -2.1);
// disco ball
const disco = grp(scene, -.2, 2.45, -.4); const ballM = new THREE.Mesh(new THREE.IcosahedronGeometry(.18, 1), M.ball); disco.add(ballM); box(scene, .01, .45, .01, M.steel, -.2, 2.7, -.4);
const spots = sparkleSet(26, 0xffffff);
// bar
const BAR = grp(scene, 1.15, 0, -1.65); box(BAR, 1.9, 1.0, .45, M.bar, 0, .5, 0); box(BAR, 2.0, .05, .55, M.barTop, 0, 1.02, 0); box(BAR, 1.9, .03, .03, M.dots[1], 0, .1, .23);
const shelf = grp(scene, 1.15, 0, -2.4); for (let r = 0; r < 2; r++) box(shelf, 1.8, .03, .2, M.woodD, 0, 1.4 + r * .42, .05);
const neon = new THREE.Mesh(new THREE.PlaneGeometry(.9, .34), M.neon); neon.position.set(1.15, 2.45, -2.47); scene.add(neon);
const sink = grp(scene, .45, 1.045, -1.65); box(sink, .3, .02, .3, M.steel, 0, 0, 0); const tap = grp(sink, 0, 0, -.12); box(tap, .03, .22, .03, M.steel, 0, .11, 0); box(tap, .03, .03, .12, M.steel, 0, .22, .05); const tapStream = box(sink, .012, .2, .012, M.stream, 0, .11, .1);
// bottles
function bottle(k, s = 1) { const b = grp(scene); cyl(b, .045, .045, .17, 10, M['liq_' + k], 0, .085, 0); cyl(b, .047, .047, .09, 10, M['lab_' + k], 0, .08, 0); cyl(b, .02, .045, .05, 10, M['liq_' + k], 0, .195, 0); cyl(b, .02, .02, .05, 8, M.glass, 0, .24, 0); cyl(b, .024, .024, .04, 8, M.cap, 0, .28, 0); b.scale.setScalar(s); return b; }
const KS = ['malina', 'cytryna', 'kokos', 'bez'];
const shelfB = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) { const b = bottle(KS[(i + r) % 4], .85); b.position.set(1.15 - .75 + i * .21, 1.415 + r * .42, -2.36); shelfB.push(b); }
const heroB = {}; KS.forEach(k => heroB[k] = bottle(k, 1.4));
function glassG(k) { const g = grp(scene); cyl(g, .045, .04, .14, 10, M.glass, 0, .07, 0); const d = cyl(g, .04, .036, .1, 10, M['drink_' + k] || M.water, 0, .05, 0); g.userData.d = d; for (let i = 0; i < 2; i++) box(g, .025, .025, .025, M.glass, (i - .5) * .03, .09, 0); return g; }
const drinks = {}; KS.forEach(k => drinks[k] = glassG(k)); const wglass = glassG('water'); wglass.userData.d.material = M.water;
const pourS = box(scene, .012, .2, .012, M.liq_malina);
const mug = grp(scene); cyl(mug, .05, .045, .1, 10, M.mug, 0, .05, 0); cyl(mug, .046, .046, .005, 10, M.tea, 0, .095, 0); box(mug, .015, .05, .03, M.mug, .055, .05, 0);
const bowl = grp(scene); cyl(bowl, .1, .065, .07, 12, M.bowl, 0, .035, 0); cyl(bowl, .09, .09, .01, 12, M.oat, 0, .065, 0); for (let i = 0; i < 5; i++) box(bowl, .02, .02, .02, M.liq_malina, (rnd() - .5) * .1, .075, (rnd() - .5) * .1);
const pud = grp(scene); cyl(pud, .055, .045, .11, 10, M.glass, 0, .055, 0); cyl(pud, .05, .04, .08, 10, M.pud, 0, .04, 0); cyl(pud, .05, .05, .02, 10, M.liq_malina, 0, .09, 0);
// bathroom door
const door = grp(scene, -2.78, 0, .9); box(door, .05, 2.0, .9, M.door, 0, 1.0, 0); const wcs = new THREE.Mesh(new THREE.PlaneGeometry(.22, .22), M.wc); wcs.rotation.y = Math.PI / 2; wcs.position.set(.03, 1.5, 0); door.add(wcs); box(door, .06, .04, .1, M.steel, .04, 1.0, -.3);
// ---- people
const host = person({ shirt: 0xf4f4f4, pants: 0x2a2a3a, hair: 0x2a1a10, skin: 0xe8b48a }); scene.add(host.g); const hostCap = box(host.head, .36, .06, .34, lam({ color: 0x111111 }), 0, .4, 0);
const ola = person({ shirt: 0xff6aa8, pants: 0x3a3a6a, hair: 0xff4a9a, skin: 0xf0c8a0 }); scene.add(ola.g); box(ola.head, .36, .4, .1, lam({ color: 0xff4a9a }), 0, .2, -.16);
const bartek = person({ shirt: 0xf0d020, pants: 0x2a4a2a, hair: 0x6a3a1a, skin: 0xd8a070, cap: 0x2a6ad8 }); scene.add(bartek.g);
const wujek = person({ shirt: 0x8a3ad8, pants: 0x4a4a3a, hair: 0x8a8a8a, skin: 0xf0c0a0, beard: true }); scene.add(wujek.g); const shades = box(wujek.head, .3, .05, .02, lam({ color: 0x111111 }), 0, .2, .162);
const extras = []; const EC = [0x3ad8a8, 0xd83a3a, 0x3a6ad8, 0xe88a2a, 0x6a6a6a, 0xd8d8d8, 0x2a2a2a, 0xa83ad8];
for (let i = 0; i < 8; i++) { const P = person({ shirt: EC[i], pants: 0x2a2a3a, hair: [0x1a1a1a, 0x6a3a1a, 0xe8c86a, 0x8a2a1a][i % 4], skin: [0xe8b48a, 0xc08a6a, 0xf0c8a0, 0x8a5a3a][i % 4] }); scene.add(P.g); extras.push(P); }
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function standAt(P, x, z, ry) { resetPose(P); P.g.position.set(x, 0, z); P.g.rotation.set(0, ry, 0); P.g.visible = true; }
function dance(P, t, ph, amp = 1) { P.g.position.y = Math.abs(Math.sin(t * 5 + ph)) * .04 * amp; P.shL.rotation.z = .3 + Math.sin(t * 5 + ph) * .3 * amp; P.shR.rotation.z = -.3 - Math.sin(t * 5 + ph + 1) * .3 * amp; P.elL.rotation.x = P.elR.rotation.x = -.6; P.head.rotation.z = Math.sin(t * 5 + ph) * .1 * amp; P.hipL.rotation.x = Math.sin(t * 5 + ph) * .15 * amp; P.hipR.rotation.x = -Math.sin(t * 5 + ph) * .15 * amp; }
function holdGlass(P, g, side = 'R') { P['sh' + side].rotation.x = -1.0; P['el' + side].rotation.x = -.8; const h = handPos(P, side); g.visible = true; g.position.set(h.x, h.y - .06, h.z + .02); }
function robot(P, t) { const s = Math.floor(t * 4) % 4; P.shL.rotation.x = [-1.6, 0, -1.6, -.8][s]; P.shR.rotation.x = [0, -1.6, -.8, -1.6][s]; P.elL.rotation.x = [-1.5, 0, 0, -1.5][s]; P.elR.rotation.x = [0, -1.5, -1.5, 0][s]; P.head.rotation.y = [.4, -.4, .4, -.4][s]; P.g.rotation.y += [0, .1, 0, -.1][s]; }

function renderAt(t) {
  seed = 9;
  // ambience: lights, disco, fairy lights
  pA.position.set(Math.sin(t * .9) * 2, 2.2, -.5 + Math.cos(t * .7)); pB.position.set(Math.cos(t * .8) * 2, 2.2, -.4 + Math.sin(t)); pC.position.set(Math.sin(t * 1.3 + 2), 1.6, .8);
  disco.rotation.y = t * 1.2; spots.forEach((p, i) => { p.visible = true; const a = p.userData.a + t * .6; p.position.set(-.2 + Math.cos(a) * (1.4 + p.userData.r * 2), .02 + p.userData.y * 2.6, -.5 + Math.sin(a) * (1.2 + p.userData.r * 2)); p.scale.setScalar(.8); });
  fairy.forEach((b, i) => b.visible = ((i + (t * 3 | 0)) % 3) > 0);
  spL.scale.y = spR.scale.y = 1 + Math.abs(Math.sin(t * 10)) * .015;
  const barOn = t > 6.5; M.neon.map = NEON[barOn && !(t > 6.5 && t < 6.9 && Math.sin(t * 60) > 0) ? 1 : 0]; barL.intensity = barOn ? 9 : 0;
  // default cast
  standAt(host, 1.15, -2.1, 0); host.setFace('n');
  standAt(ola, -.9, -.4, .4); standAt(bartek, -.2, -.2, -.3); standAt(wujek, .3, .7, -.5); ola.setFace('meh'); bartek.setFace('meh'); wujek.setFace('n');
  const exPos = [[-1.6, -1.0, .3], [-1.9, .4, .9], [.9, .5, -.8], [-1.2, 1.2, 2.8], [1.8, .6, -1.2], [.6, -.6, 3.0], [-.4, 1.4, 3.3], [2.2, -.6, -.9]];
  extras.forEach((P, i) => { const [x, z, r] = exPos[i]; standAt(P, x, z, r); P.setFace('meh'); });
  Object.values(drinks).forEach(g => g.visible = false); wglass.visible = false; Object.values(heroB).forEach(b => { b.visible = false; b.rotation.set(0, 0, 0); }); pourS.visible = false; tapStream.visible = false;
  mug.visible = bowl.visible = pud.visible = false; heroL.intensity = 0; shelfB.forEach(b => b.visible = true); shades.visible = false; hemi.intensity = .6;
  let shake = 0;

  if (t < 5.15) { // boring party, tap water
    const glum = (P, i) => { holdGlass(P, wglass.clone ? wglass : wglass); };
    [ola, bartek, wujek, ...extras.slice(0, 3)].forEach((P, i) => { P.shR.rotation.x = -.9; P.elR.rotation.x = -.9; P.head.rotation.x = .15; P.g.rotation.y += Math.sin(t * .5 + i) * .05; });
    if (t < 1.1) { const k = rg(t, 0, 1.1); setCam([lerp(.4, .2, k), lerp(2.3, 2.1, k), lerp(3.6, 3.3, k)], [-.3, 1.0, -.8], 55); }
    else if (t < 3.7) { tapStream.visible = true; wglass.visible = true; wglass.position.set(.45, 1.045, -1.55); wglass.userData.d.scale.y = .2 + rg(t, 1.6, 3.7) * .8; wglass.userData.d.position.y = .05 * wglass.userData.d.scale.y;
      const k = rg(t, 1.1, 3.7); setCam([lerp(.75, .7, k), lerp(1.3, 1.28, k), lerp(-1.05, -1.1, k)], [.45, 1.15, -1.62], 50); }
    else { holdGlass(ola, wglass, 'R'); ola.setFace('tired'); const k = rg(t, 3.7, 5.15); setCam([lerp(.1, 0, k), 1.6, lerp(1.5, 1.3, k)], [-.8, 1.35, -.4], 50); }
  } else if (t < 7.15) { // "relax, I'm opening the bar"
    host.setFace('happy'); const s = smooth(5.3, 5.9, t); host.g.position.x = lerp(2.4, 1.15, s); host.shR.rotation.x = -2.6 * smooth(6.3, 6.6, t); host.shR.rotation.z = .3;
    if (t > 6.56) { shelfB.forEach((b, i) => b.position.y += 0); heroL.intensity = 2; heroL.position.set(1.15, 1.9, -1.8); }
    const k = eio(rg(t, 5.15, 7.15)); setCam([lerp(.6, 1.0, k), lerp(1.6, 1.75, k), lerp(.6, .2, k)], [1.15, lerp(1.55, 1.75, k), -2.2], 55);
  } else if (t < 9.95) { // water + Syrup Zero
    const g = drinks.malina; g.visible = true; g.position.set(1.15, 1.045, -1.55); const fillW = rg(t, 7.2, 7.8), fillS = rg(t, 8.0, 9.0);
    g.userData.d.material = fillS > .05 ? M.drink_malina : M.water; g.userData.d.scale.y = Math.max(.05, fillW * .7 + fillS * .3); g.userData.d.position.y = .05 * g.userData.d.scale.y;
    const b = heroB.malina; b.visible = true; const tilt = smooth(7.9, 8.2, t) * (1 - smooth(9.1, 9.4, t)); b.position.set(1.15 + .2 - tilt * .02, 1.045 + .2 + tilt * .05, -1.55); b.rotation.z = tilt * 2.1;
    pourS.visible = tilt > .9; pourS.position.set(1.15 + .02, 1.21, -1.55); if (t < 7.85) { tapStream.visible = false; }
    heroL.intensity = 2.2; heroL.position.set(1.4, 1.5, -1.0); host.g.visible = false;
    const k = rg(t, 7.15, 9.95); setCam([lerp(1.6, 1.5, k), lerp(1.35, 1.3, k), lerp(-.75, -.85, k)], [1.2, 1.2, -1.55], 50);
  } else if (t < 16.95) { // serve: malina→Ola, cytryna→Bartek, kokos→me, black elderflower→uncle (who is weird)
    const serve = [['malina', ola, 10.0], ['cytryna', bartek, 11.12], ['kokos', host, 12.44], ['bez', wujek, 13.68]];
    standAt(ola, .55, -.65, Math.PI - .1); standAt(bartek, 1.2, -.6, Math.PI); standAt(wujek, 1.85, -.65, Math.PI + .2); host.g.visible = t > 12.3 && t < 13.65;
    let tgt = [.6, 1.45, -1.3];
    serve.forEach(([k, P, a], i) => { const g = drinks[k]; if (t < a - .25) return; if (t < a + .35) { const e = eo(rg(t, a - .25, a + .25)); g.visible = true; g.position.set(lerp(1.15, P.g.position.x, e), 1.045, lerp(-1.75, -1.5, e)); g.rotation.y = e * 4; }
      else { holdGlass(P, g, 'R'); P.setFace('happy'); dance(P, t, i, .5); P.shR.rotation.x = -1.0; holdGlass(P, g, 'R'); } });
    if (t < 11.1) tgt = [.55, 1.35, -1.2]; else if (t < 12.4) tgt = [1.2, 1.35, -1.15]; else if (t < 13.65) tgt = [1.15, 1.6, -2.0]; else tgt = [1.85, 1.4, -1.15];
    if (t > 12.44 && t < 13.65) { const s = smooth(12.6, 13.0, t); host.shR.rotation.x = lerp(-1.0, -1.9, s); host.elR.rotation.x = lerp(-.8, -1.2, s); holdGlass(host, drinks.kokos, 'R'); host.shR.rotation.x = lerp(-1.0, -1.9, s); host.setFace(s > .5 ? 'sip' : 'happy'); }
    if (t > 15.3) { wujek.g.position.set(2.5, 0, -.15); extras[7].g.visible = false; extras[4].g.visible = false; wujek.setFace('happy'); shades.visible = true; robot(wujek, t); drinks.bez.visible = true; const h = handPos(wujek, 'R'); drinks.bez.position.set(h.x, h.y - .06, h.z + .02); }
    heroL.intensity = 2.6; heroL.position.set(t < 11.1 ? .55 : t < 12.44 ? 1.2 : t < 13.65 ? 1.15 : t < 15.3 ? 1.85 : 2.4, 2.0, t < 12.44 ? -1.4 : t < 13.65 ? -1.5 : t < 15.3 ? -1.4 : -1.0);
    if (t > 12.44 && t < 13.65) setCam([1.3, 1.75, -.85], [1.15, 1.5, -2.1], 52); else if (t > 15.3) setCam([2.2, 1.55, -2.3], [2.5, 1.1, -.15], 52); else { const gx = t < 11.1 ? .55 : t < 12.44 ? 1.2 : 1.85; setCam([gx + .12, 1.6, -2.3], [gx, 1.45, -.6], 52); }
  } else if (t < 21.0) { // hero lineup: zero sugar, low-cal, 420 ml
    host.g.visible = false; KS.forEach((k, i) => { const b = heroB[k]; b.visible = true; const a = eo(rg(t, 17.0 + i * .15, 17.35 + i * .15)); b.position.set(.85 + i * .2, 1.045 + (1 - a) * .3, -1.6); b.rotation.y = Math.sin(t + i) * .3; b.scale.setScalar(1.4 * Math.max(.01, a)); });
    heroL.intensity = 2.6; heroL.position.set(1.15, 1.7, -.9);
    const k = rg(t, 16.95, 21.0); const a = lerp(-.35, .35, eio(k)); setCam([1.15 + Math.sin(a) * 1.0, lerp(1.35, 1.4, k), -1.6 + Math.cos(a) * 1.0], [1.15, 1.25, -1.6], 48);
  } else if (t < 23.85) { // tea, oatmeal, desserts
    host.g.visible = false; mug.visible = bowl.visible = pud.visible = true; mug.position.set(.85, 1.045, -1.5); bowl.position.set(1.15, 1.045, -1.6); pud.position.set(1.45, 1.045, -1.5);
    const b = heroB.malina; b.visible = true; b.scale.setScalar(1.1); const hops = [21.6, 22.36, 22.96]; let hx = .6; hops.forEach((a, i) => { if (t > a - .3) hx = lerp(i ? [.85, 1.15, 1.45][i - 1] : .6, [.85, 1.15, 1.45][i], eo(rg(t, a - .3, a))); });
    b.position.set(hx, 1.045 + .36, -1.55); b.rotation.z = Math.PI * .85; heroL.intensity = 1.8; heroL.position.set(1.15, 1.6, -.9);
    const k = rg(t, 21.0, 23.85); setCam([1.15, lerp(1.55, 1.5, k), lerp(-.15, -.3, k)], [1.15, 1.15, -1.55], 55);
  } else if (t < 27.8) { // the bar queue is longer than the bathroom queue
    hemi.intensity = 1.1; host.setFace('happy'); dance(host, t, 0, .4);
    const Q = [ola, bartek, wujek, ...extras]; Q.forEach((P, i) => { const z = -1.15 + i * .42, x = 1.15 - Math.sin(i * .8) * .25; standAt(P, x, z, Math.PI); P.setFace(i % 3 ? 'n' : 'happy'); P.head.rotation.y = Math.sin(t * 2 + i) * .3; });
    standAt(extras[7], -2.45, 1.0, -Math.PI / 2); extras[7].setFace('n'); extras[7].head.rotation.x = 0; extras[7].g.position.z = 1.0; // lone bathroom guest
    Q.slice(0, 10).forEach((P, i) => { if (P === extras[7]) return; });
    if (t < 26.1) { const k = eio(rg(t, 23.85, 26.1)); setCam([3.1, lerp(2.2, 2.4, k), lerp(-.6, 2.6, k)], [1.1, 1.1, lerp(-1.3, 1.9, k)], 55); }
    else { const k = eio(rg(t, 26.1, 27.8)); setCam([lerp(.6, -.3, k), 1.8, lerp(3.4, 3.1, k)], [lerp(.6, -2.5, k), 1.2, 1.0], 55); }
  } else { // CTA backdrop: bar glowing
    host.setFace('happy'); dance(host, t, 0, .4); KS.forEach((k, i) => { const b = heroB[k]; b.visible = true; b.position.set(.85 + i * .2, 1.045, -1.6); b.scale.setScalar(1.4); b.rotation.y = .3; });
    heroL.intensity = 2.4; heroL.position.set(1.15, 1.7, -.9); const k = rg(t, 27.8, 31.0); setCam([1.15, lerp(1.6, 1.65, k), lerp(-.2, -.05, k)], [1.15, 1.4, -1.8], 52);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('dom', .16, 1.1); P('kran', 2.0, 3.7); P('bar', 6.56, 7.15); P('mal', 10.0, 11.1); P('cyt', 11.12, 12.4); P('kok', 12.44, 13.65); P('bez', 13.68, 15.3); P('dziw', 16.08, 16.95); P('zero', 17.08, 21.0); P('nisko', 17.88, 21.0); P('ml', 19.04, 21.0); P('kol', 24.88, 27.8);
  const cta = rg(t, 27.75, 28.15); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(27.84); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 28.4 ? 1 : 0)));
  show('open', pop(28.7), 0, (.7 + .3 * pop(28.7)) * (1 + .04 * Math.sin(t * 8)));
  captions(t);
}
