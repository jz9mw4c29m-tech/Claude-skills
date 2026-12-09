// ===== POUCHER SWEET RASPBERRY explainer #4 (smooth 3D): "no, it's not what you think" — under the magnifier: caffeine =====
seed = 133;
const S = studio(0x06070c, 0x12141c, 2.2); S.floor.scale.setScalar(4); scene.fog.color.set(0x06070c);
const pinkL = new THREE.PointLight(0xff2a8a, 0, 6, 1.5); scene.add(pinkL);
const redL = new THREE.PointLight(0xff2020, 0, 6, 1.3), bluL = new THREE.PointLight(0x2050ff, 0, 6, 1.3); scene.add(redL, bluL);
const spot = new THREE.SpotLight(0xfff2d8, 0, 8, .38, .5, 1.2); spot.position.set(0, 3.2, 0); spot.target.position.set(0, 0, 0); spot.castShadow = true; scene.add(spot, spot.target);
const T = {};
T.lid = imgTex('prodraw'); T.lid.repeat.set(.735, .735); T.lid.offset.set(.132, .15);
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
T.zero = tex(256, 256, (g) => { g.strokeStyle = '#ff2030'; g.lineWidth = 22; g.beginPath(); g.arc(128, 128, 108, 0, 7); g.stroke(); g.fillStyle = '#ff2030'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('0', 128, 136); });
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x141014, roughness: .6 }), pouch: std({ color: 0xf6f2f4, roughness: .85 }),
  pouchG: std({ color: 0xf6f2f4, roughness: .6, transparent: true, opacity: .35, depthWrite: false }), glow: basicM({ color: 0xff2a8a, transparent: true, opacity: 0, depthWrite: false }),
  ped: std({ color: 0x1a1c24, roughness: .3, metalness: .5 }), cone: basicM({ color: 0xfff2d8, transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide }),
  rim: std({ color: 0x2a2a30, roughness: .25, metalness: .8 }), handle: std({ color: 0x3a2014, roughness: .5 }), lens: glassM({ opacity: .15, color: 0xcfe8ff }),
  C: std({ color: 0x4a4e58, roughness: .25, metalness: .1 }), H: std({ color: 0xf4f4f8, roughness: .3 }), N: std({ color: 0x2a5aff, roughness: .25 }), O: std({ color: 0xff2a3a, roughness: .25 }), bond: std({ color: 0xc8ccd8, roughness: .3, metalness: .3 }),
  zero: std({ map: T.zero, roughness: .4, transparent: true, side: THREE.DoubleSide }),
  rasp: std({ color: 0xd8104a, roughness: .22, emissive: 0x2a0010 }), raspD: std({ color: 0xa80a3a, roughness: .3 }), leaf: std({ color: 0x2f9a4a, roughness: .5, side: THREE.DoubleSide }), aroma: basicM({ color: 0xff6ab0, transparent: true, opacity: .8, depthWrite: false }),
  coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }), drop: std({ color: 0x8ac8ff, roughness: .05, transparent: true, opacity: .8 }),
};
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
// ---- interrogation: tin on a pedestal under a lamp (x = 0)
const INT = grp(scene); cyl(INT, .55, .6, .5, M.ped, 0, .25, 0, 64); const IT = tinM(INT); IT.position.y = .5;
const cone = mesh(INT, new THREE.ConeGeometry(1.1, 2.7, 48, 1, true), M.cone, 0, 1.85, 0); cone.castShadow = cone.receiveShadow = false;
const lampG = grp(INT, 0, 3.2, 0); cyl(lampG, .05, .35, .25, M.rim, 0, 0, 0, 32); const bulbM = sph(lampG, .09, basicM({ color: 0xfff6e0 }), 0, -.12, 0, 16);
const IP = rbox(scene, .13, .022, .052, .011, M.pouch); IP.scale.setScalar(2.6);
// ---- magnifier over a pouch (x = 10)
const MG = grp(scene, 10, 0, 0); const mPouch = rbox(MG, .13, .022, .052, .011, M.pouchG, 0, .6, 0); mPouch.scale.setScalar(6);
const MAG = grp(scene); const mr = tor(MAG, .32, .03, M.rim, 0, 0, 0); const lens = mesh(MAG, new THREE.CircleGeometry(.31, 48), M.lens); const mh = cap(MAG, .045, .5, M.handle, .55, -.36, 0); mh.rotation.z = .9;
const inner = []; for (let i = 0; i < 40; i++) { const m = sph(MG, .018, [M.C, M.N, M.O, M.H][i % 4], 0, 0, 0, 10); m.castShadow = false; m.userData = { p: new THREE.Vector3((rnd() - .5) * .7, .6 + (rnd() - .5) * .1, (rnd() - .5) * .26), s: rnd() }; inner.push(m); }
// ---- caffeine molecule C8H10N4O2 (x = 20)
const MOL = grp(scene, 20, .85, 0); const MR = grp(MOL); const SC = .2;
const A = {}; const atoms = [];
function atom(id, el, x, y, z = 0) { const r = { C: .075, N: .075, O: .08, H: .048 }[el]; const m = sph(MR, r, M[el].clone(), x * SC, y * SC, z * SC, 24); m.userData = { el, base: r }; A[id] = m; atoms.push(m); return m; }
atom('N1', 'N', 0, 1); atom('C2', 'C', -.87, .5); atom('N3', 'N', -.87, -.5); atom('C4', 'C', 0, -1); atom('C5', 'C', .87, -.5); atom('C6', 'C', .87, .5);
atom('N7', 'N', 1.82, -.95); atom('C8', 'C', 1.42, -1.9); atom('N9', 'N', .38, -1.95); atom('O2', 'O', -1.75, 1.0); atom('O6', 'O', 1.75, 1.0);
atom('M1', 'C', 0, 2.05); atom('M3', 'C', -1.8, -1.05); atom('M7', 'C', 2.95, -.6); atom('H8', 'H', 1.95, -2.75);
const meH = (id, cx, cy, dx, dy) => { const n = Math.hypot(dx, dy); const ux = dx / n, uy = dy / n; atom(id + 'a', 'H', cx + ux * .55, cy + uy * .55, 0); atom(id + 'b', 'H', cx + ux * .2 - uy * .45, cy + uy * .2 + ux * .45, .45); atom(id + 'c', 'H', cx + ux * .2 + uy * .45, cy + uy * .2 - ux * .45, -.45); };
meH('h1', 0, 2.05, 0, 1); meH('h3', -1.8, -1.05, -.9, -.5); meH('h7', 2.95, -.6, .95, .3);
const bonds = []; const up = new THREE.Vector3(0, 1, 0);
function bond(a, b, dbl = false) { for (const off of dbl ? [-.025, .025] : [0]) { const pa = A[a].position, pb = A[b].position; const d = pb.clone().sub(pa); const L = d.length(); const c = cyl(MR, .018, .018, L, M.bond, 0, 0, 0, 10);
  c.position.copy(pa).add(pb).multiplyScalar(.5); c.quaternion.setFromUnitVectors(up, d.clone().normalize()); if (off) { const n = new THREE.Vector3(-d.y, d.x, 0).normalize().multiplyScalar(off); c.position.add(n); } c.castShadow = false; bonds.push(c); } }
[['N1', 'C2'], ['C2', 'N3'], ['N3', 'C4'], ['C5', 'C6'], ['C6', 'N1'], ['C5', 'N7'], ['C8', 'N9'], ['N9', 'C4'], ['N1', 'M1'], ['N3', 'M3'], ['N7', 'M7'], ['C8', 'H8']].forEach(([a, b]) => bond(a, b));
[['C4', 'C5'], ['N7', 'C8'], ['C2', 'O2'], ['C6', 'O6']].forEach(([a, b]) => bond(a, b, true));
for (const m of ['1', '3', '7']) for (const s of ['a', 'b', 'c']) bond('M' + m, 'h' + m + s);
MR.position.set(-.55 * SC, .45 * SC, 0);
// ---- pouch full of molecules (x = 25)
const PM = grp(scene, 25, 0, 0); const pmShell = rbox(PM, .13, .022, .052, .011, M.pouchG, 0, .6, 0); pmShell.scale.setScalar(7);
const minis = []; for (let i = 0; i < 26; i++) { const g = grp(PM); [M.C, M.N, M.O].forEach((mm, j) => sph(g, .022, mm, (j - 1) * .03, (j % 2) * .02, 0, 10)); g.userData = { p: new THREE.Vector3((rnd() - .5) * .78, .6 + (rnd() - .5) * .1, (rnd() - .5) * .3), s: rnd(), a: rnd() * 6 }; minis.push(g); }
// ---- zero nicotine / tobacco stamps (x = 30)
const ZN = grp(scene, 30, 0, 0); const zPouch = rbox(ZN, .13, .022, .052, .011, M.pouch, 0, .6, 0); zPouch.scale.setScalar(4.5);
const stamps = [0, 1].map(() => { const s = mesh(ZN, new THREE.PlaneGeometry(.42, .42), M.zero.clone()); s.castShadow = false; return s; });
// ---- raspberry + dry pouch (x = 40)
const RB = grp(scene, 40, .5, 0); for (let i = 0; i < 90; i++) { const y = 1 - (i + .5) / 90 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; if (y > .82) continue; sph(RB, .038, i % 7 ? M.rasp : M.raspD, Math.cos(a) * r * .16, y * .19, Math.sin(a) * r * .16, 20); }
const calyx = grp(RB, 0, .17, 0); for (let i = 0; i < 6; i++) { const l = sph(calyx, .06, M.leaf, 0, 0, 0, 16); l.scale.set(1.8, .12, .55); l.position.set(Math.cos(i * 1.05) * .07, .01, Math.sin(i * 1.05) * .07); l.rotation.y = -i * 1.05; l.rotation.z = .35; }
const aroma = partSet(70, new THREE.SphereGeometry(.008, 8, 6), M.aroma); const rPouch = rbox(scene, .13, .022, .052, .011, M.pouch, 40.42, .8, .1); rPouch.scale.setScalar(2.2);
// ---- 20 in a tin (x = 50), two tins + coin (x = 60), hero (x = 70)
const HT = tinM(scene); HT.position.set(50, 0, 0);
const TW = grp(scene, 60, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const HERO = tinM(scene); HERO.position.set(70, 0, 0); HERO.ps.forEach(p => p.visible = false);
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), basicM({ color: 0xff7ac0 })); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [INT, IP, MG, MAG, MOL, PM, ZN, RB, rPouch, HT, TW, coin, HERO].forEach(o => o.visible = false); [aroma, motes, conf].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; pinkL.intensity = 0; redL.intensity = bluL.intensity = 0; spot.intensity = 0; S.hemi.intensity = .55; S.key.intensity = 2.2; S.rim.intensity = 1.2;
  S.key.position.set(3, 6, 4); S.key.target.position.set(0, 0, 0); scene.background.set(0x06070c);
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };

  if (t < 8.1) { // interrogation: suspicious tin, white pouches, under the lip?
    INT.visible = true; S.key.intensity = .25; S.hemi.intensity = .12; S.rim.intensity = .4; spot.intensity = 26; const sw = Math.sin(t * 1.6) * .12 * (1 - k(5, 8)); spot.position.set(sw, 3.2, 0); lampG.position.x = sw; lampG.rotation.z = -sw * .5; cone.position.x = sw * .5; cone.rotation.z = -sw * .25;
    if (t > 3.0) { const p = .5 + .5 * Math.sin(t * 9); redL.intensity = 2.2 * p; bluL.intensity = 2.2 * (1 - p); redL.position.set(-1.2, 1.2, 1); bluL.position.set(1.2, 1.2, 1); }
    const o = eio(k(6.0, 6.6)); IT.lid.position.set(0, .1 + o * .5, -.32 * o); IT.lid.rotation.x = .95 * o; M.glow.opacity = .5;
    IP.visible = t > 7.1; const q = eo(k(7.1, 7.8)); IP.position.set(0, .62 + q * .5, 0); IP.rotation.set(.3 + q * .4, t * .8, 0);
    const c = eio(k(0, 8.1)); const a = lerp(.35, -.2, c); const d = t < 5.9 ? lerp(3.6, 2.4, eio(k(0, 5.9))) : lerp(2.4, 2.1, eio(k(5.9, 8.1)));
    setCam([Math.sin(a) * d, lerp(1.9, 1.35, c), Math.cos(a) * d], [0, lerp(.55, .75, c), 0], 40);
  } else if (t < 12.1) { // let's check what's inside: magnifier sweeps -> caffeine
    MG.visible = MAG.visible = true; keyAt(10, .6); pinkL.intensity = 1.2; pinkL.position.set(10.3, 1.1, .8);
    const sweep = eio(k(8.2, 10.4)); MAG.position.set(10 + lerp(-.55, 0, sweep) + Math.sin(t * 2.2) * .06 * (1 - k(10.4, 10.8)), .6 + Math.cos(t * 1.7) * .03, .42); MAG.rotation.set(0, 0, 0);
    const z = eio(k(10.4, 11.6)); inner.forEach(m => { const u = m.userData; m.visible = t > 9.0; m.position.copy(u.p); m.position.x += Math.sin(t * 2 + u.s * 9) * .02; m.position.y += Math.cos(t * 2.4 + u.s * 7) * .01; m.scale.setScalar(.6 + u.s * .5 + z * .8); });
    const c = eio(k(8.1, 12.1)); setCam([10 + lerp(.15, 0, c), lerp(.85, .68, c), lerp(2.4, 1.45 - z * .4, c)], [10, .6, 0], 40);
  } else if (t < 18.65) { // C8H10N4O2 — the same molecule as in coffee
    MOL.visible = true; keyAt(20, .8); pinkL.intensity = 1.0; pinkL.position.set(20.4, 1.3, 1); scene.background.set(0x070a14);
    const ap = eo(k(12.1, 12.9)); MOL.scale.setScalar(ap * .85); MOL.rotation.set(Math.sin(t * .5) * .25, Math.sin((t - 12.1) * .55) * .65, 0);
    const hl = t < 14.56 ? null : t < 15.9 ? 'C' : t < 16.85 ? 'H' : t < 17.75 ? 'N' : 'O';
    atoms.forEach(m => { const on = hl === m.userData.el; const pulse = on ? 1.22 + .08 * Math.sin(t * 10) : 1; m.scale.setScalar(pulse); m.material.emissive.setHex(on ? ({ C: 0x3a3e48, H: 0x6a6a6a, N: 0x1030a0, O: 0xa01020 }[m.userData.el]) : 0); m.material.opacity = 1; });
    const c = eio(k(12.1, 18.65)); setCam([20 + lerp(-.1, .1, c), lerp(1.05, .95, c), lerp(3.4, 3.1, c)], [20, .85, 0], 40);
  } else if (t < 20.95) { // 200 mg in one pouch
    PM.visible = true; keyAt(25, .6); pinkL.intensity = 1.6; pinkL.position.set(25.3, 1.1, .8);
    minis.forEach((g, i) => { const u = g.userData; const s = eo(k(18.7 + i * .04, 19.0 + i * .04)); g.visible = s > 0; g.scale.setScalar(s); g.position.copy(u.p); g.position.y += Math.sin(t * 2 + u.a) * .02; g.rotation.set(t * u.s, t * (1 - u.s) * 2, u.a); });
    pmShell.rotation.y = Math.sin(t * .6) * .15; const c = eio(k(18.65, 20.95)); setCam([25 + lerp(.2, -.1, c), lerp(.95, .9, c), lerp(1.85, 1.7, c)], [25, .6, 0], 40);
  } else if (t < 23.8) { // nicotine? zero. tobacco? zero.
    ZN.visible = true; keyAt(30, .6); zPouch.rotation.set(.3, t * .3, 0); pinkL.intensity = 1.2; pinkL.position.set(30.3, 1.1, .9);
    stamps.forEach((s, i) => { const tt = [21.9, 23.25][i]; const a = eo(k(tt, tt + .25)); s.visible = a > 0; s.position.set((i ? .2 : -.2), .9 + (1 - a) * .25, .3); s.scale.setScalar(.95 - .3 * a); s.material.opacity = a; s.rotation.z = (i ? -.2 : .2); });
    const c = eio(k(20.95, 23.8)); setCam([30, lerp(1.05, 1.0, c), lerp(2.3, 2.1, c)], [30, .62, 0], 40);
  } else if (t < 27.15) { // raspberry aroma + dry pouch
    RB.visible = rPouch.visible = true; keyAt(40, .5); scene.background.set(0x14040a); RB.rotation.y = t * .3; pinkL.intensity = 2.2; pinkL.position.set(40.3, .9, .6); rPouch.rotation.set(.4, -.5 + t * .2, .2);
    aroma.forEach(p => { const u = p.userData; p.visible = true; const ph = (t * .35 + u.o) % 1; const a = u.a + ph * 6; const r = .25 * (1 - ph) + .02;
      p.position.set(lerp(40, 40.42, ph) + Math.cos(a) * r, lerp(.5, .8, ph) + Math.sin(a) * r * .4, lerp(0, .1, ph) + Math.sin(a) * r); p.scale.setScalar(.6 + Math.sin(ph * Math.PI) * 1.2); });
    const c = eio(k(23.8, 27.15)); setCam([40 + lerp(.05, .25, c), lerp(.8, .85, c), lerp(2.3, 2.1, c)], [40.2, .62, 0], 40);
  } else if (t < 28.6) { // 20 in a tin
    HT.visible = true; keyAt(50); M.glow.opacity = .7; pinkL.intensity = 2; pinkL.position.set(50, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(27.2 + i * .05, 27.45 + i * .05)); p.visible = a > 0; p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    const c = eio(k(27.15, 28.6)); setCam([50 + lerp(.12, -.05, c), lerp(1.95, 1.85, c), lerp(1.35, 1.25, c)], [50, .12, 0], 38);
  } else if (t < 30.85) { // two tins: 10% off
    TW.visible = true; keyAt(60, .2); pinkL.intensity = .6; pinkL.position.set(60, .3, 1.2);
    [tA, tB].forEach((tt, j) => { const a = eio(k(28.6 + j * .25, 29.1 + j * .25)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a;
      tt.ps.forEach((p, i) => { const s = eo(k(29.2 + (j * 20 + i) * .015, 29.4 + (j * 20 + i) * .015)); p.visible = s > 0; p.scale.setScalar(s * (1 + .3 * Math.sin(s * Math.PI))); }); });
    coin.visible = t > 29.45; const d = k(29.5, 30.0); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 30.0) * 7)) * .05 * Math.max(0, 1 - (t - 30.0) * 1.5);
    coin.position.set(60, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15 + (1 - d) * 6);
    conf.forEach(p => { const u = p.userData; p.visible = t > 29.8; const tt = t - 29.8; p.position.set(60 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(28.6, 30.85)); setCam([60 + lerp(-.08, .08, c), lerp(2.5, 2.35, c), lerp(3.4, 3.2, c)], [60, .3, .05], 40);
  } else { // hero: warning, comment prompt, CTA
    HERO.visible = true; HERO.rotation.y = (t - 30.85) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); pinkL.intensity = 2.5; pinkL.position.set(70, .6, .7); moteFx(70, .2, 0, .6); keyAt(70);
    const c = eio(k(30.85, 42.4)); setCam([70 + lerp(.1, 0, c), lerp(1.2, 1.4, c), lerp(1.45, 1.2, c)], [70, .1, 0], 38);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  tag('tnot', .2, 3.0); tag('tpod', 3.1, 8.1); tag('tq1', 5.0, 8.1); tag('tq2', 6.0, 8.1); tag('tq3', 7.2, 8.1); tag('tchk', 8.3, 10.4); tag('tkof', 11.3, 12.1);
  tag('tform', 12.3, 18.65); tag('tkawa', 13.9, 18.65);
  callout('cC', t > 14.56 && t < 15.9 ? rg(t, 14.56, 14.8) : 0, vtx.set(20.0, 1.2, 0), -60, 260); callout('cH', t > 15.9 && t < 16.85 ? rg(t, 15.9, 16.1) : 0, vtx.set(20.0, 1.2, 0), -60, 260);
  callout('cN', t > 16.85 && t < 17.75 ? rg(t, 16.85, 17.05) : 0, vtx.set(20.0, 1.2, 0), -60, 260); callout('cO', t > 17.75 && t < 18.65 ? rg(t, 17.75, 17.95) : 0, vtx.set(20.0, 1.2, 0), -60, 260);
  tag('t200', 18.8, 20.95); tag('tnik', 21.9, 23.8); tag('ttyt', 23.25, 23.8);
  callout('cAr', t > 24.4 && t < 27.15 ? rg(t, 24.4, 24.8) : 0, vtx.set(40.42, .82, .1), -60, -150); tag('tsuch', 26.5, 27.15);
  tag('t20', 27.3, 28.6); tag('t2p', 28.8, 30.85); tag('tkup', 29.6, 30.85);
  show('twarn', t > 30.9 && t < 36.55 ? pop(30.9) : 0, 0, 1); tag('tmax', 34.6, 36.55);
  tag('tkom', 36.6, 39.4); tag('tkom2', 37.2, 39.4);
  const cta = rg(t, 39.4, 39.8); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(39.5); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 40 ? 1 : 0)));
  const c3 = pop(39.8); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(40.0), 0, 1);
  captions(t);
}
