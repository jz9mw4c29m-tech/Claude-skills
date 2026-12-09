// ===== PROTEIN explainer (smooth 3D): from the scoop to the muscle =====
seed = 41;
const S = studio(0x0a1622, 0x0f1e2a, 2.3); S.floor.scale.setScalar(4);
const accent = new THREE.PointLight(0x6ad8ff, 0, 6, 1.5); scene.add(accent);
const warmL = new THREE.PointLight(0xffc890, 0, 6, 1.5); scene.add(warmL);
const T = {};
T.bag = imgTex('prodraw'); T.bag.repeat.set(.5, .907); T.bag.offset.set(.244, .058);
T.fiber = tex(256, 64, (g) => { g.fillStyle = '#c8283a'; g.fillRect(0, 0, 256, 64); for (let x = 0; x < 256; x += 8) { g.fillStyle = 'rgba(255,190,190,.35)'; g.fillRect(x, 0, 3, 64); } for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(90,0,10,.15)'; g.fillRect(Math.random() * 256, Math.random() * 64, 6, 1); } }, true);
T.vessel = tex(256, 256, (g) => { g.fillStyle = '#6a0a14'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(255,90,90,.25)'; g.lineWidth = 2 + rnd() * 3; g.beginPath(); let x = rnd() * 256, y = rnd() * 256; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rnd() - .5) * 60; y += (rnd() - .5) * 60; g.lineTo(x, y); } g.stroke(); } }, true);
T.stom = tex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 180); gr.addColorStop(0, '#ffb0a0'); gr.addColorStop(1, '#a8304a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(255,220,210,.25)'; g.lineWidth = 6; g.beginPath(); g.arc(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 0, 2); g.stroke(); } });
const AA = [0xff6a5a, 0xffc040, 0x5ad8a0, 0x6aa8ff, 0xc86aff, 0xff8ad8];
const M = {
  powder: std({ color: 0xf4ead4, roughness: .95 }), scoop: std({ color: 0xf8f8f8, roughness: .3 }), lump: std({ color: 0xf0e2c4, roughness: .85 }),
  milk: new THREE.MeshPhysicalMaterial({ color: 0xfafaf4, roughness: .3, transmission: .2, transparent: true, opacity: .75 }), shk: glassM({ color: 0xd8e8f0, opacity: .22 }), shkLid: std({ color: 0x1a1a1e, roughness: .4 }),
  aa: AA.map(c => std({ color: c, roughness: .25, emissive: c, emissiveIntensity: .15 })), bond: std({ color: 0xe8eef4, roughness: .3 }),
  skin: glassM({ color: 0x8ad8ff, opacity: .16 }), organ: std({ map: T.stom, roughness: .45, emissive: 0x401018, emissiveIntensity: .4 }), eso: std({ color: 0xd87a8a, roughness: .4, transparent: true, opacity: .8 }),
  stomIn: std({ map: T.stom, roughness: .6, side: THREE.BackSide }), enz: std({ color: 0x3affc0, roughness: .2, emissive: 0x0a6a4a, emissiveIntensity: .5 }), eye: std({ color: 0x111111 }),
  vessel: std({ map: T.vessel, roughness: .5, side: THREE.BackSide, emissive: 0x2a0004 }), rbc: std({ color: 0xd8202a, roughness: .35 }),
  fiber: std({ map: T.fiber, roughness: .5 }), fiberG: std({ map: T.fiber, roughness: .5, emissive: 0xff6a3a, emissiveIntensity: 0 }), sheath: glassM({ color: 0xffd8d8, opacity: .15 }),
  bag: std({ map: T.bag, roughness: .55 }), bagS: std({ color: 0xf0ebe0, roughness: .6 }), bagK: std({ color: 0xd8c4a0, roughness: .6 }),
  leaf: std({ color: 0x3ab85a, roughness: .45, side: THREE.DoubleSide }), glass: glassM({ opacity: .3 }), vanF: std({ color: 0xfff4c8, roughness: .5, side: THREE.DoubleSide }), vanP: std({ color: 0x3a2414, roughness: .6 }),
  mote: basicM({ color: 0xffffff, transparent: true, opacity: .5 }),
};
// ---- SCOOP (x = 0)
const SC = grp(scene, 0, 0, 0); const scoop = grp(SC, 0, .25, 0);
lathe(scoop, [[0, 0], [.2, 0], [.24, .04], [.25, .22], [.235, .22], [.225, .05], [.19, .015], [0, .015]], M.scoop); rbox(scoop, .06, .03, .42, .015, M.scoop, 0, .2, -.42).rotation.x = -.3;
const heap = mesh(scoop, new THREE.SphereGeometry(.23, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.powder, 0, .2, 0); heap.scale.y = .55;
const grains = []; for (let i = 0; i < 90; i++) { const a = rnd() * 6.28, r = rnd() * .22; const gr = mesh(scoop, new THREE.IcosahedronGeometry(.008 + rnd() * .01, 0), M.lump, Math.cos(a) * r, .2 + Math.sqrt(Math.max(0, .23 * .23 - r * r)) * .55, Math.sin(a) * r); gr.rotation.set(rnd() * 3, rnd() * 3, 0); grains.push(gr); }
// ---- MACRO particles (x = 10)
const MP = grp(scene, 10, 1, 0); const lumps = []; for (let i = 0; i < 26; i++) { const geo = new THREE.SphereGeometry(.08 + rnd() * .07, 24, 16); const p = geo.attributes.position; const f1 = 2 + rnd() * 3, f2 = rnd() * 6; for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j); const d = 1 + .18 * Math.sin(x * 40 * f1 / 4 + f2) * Math.cos(y * 37 + f2) + .1 * Math.sin(z * 50); p.setXYZ(j, x * d, y * d * .85, z * d); } geo.computeVertexNormals();
  const l = mesh(MP, geo, M.lump); l.userData = { x: (rnd() - .5) * 1.6, y: (rnd() - .5) * 2.2, z: (rnd() - .5) * 1.2, s: rnd(), r: rnd() * 6 }; lumps.push(l); }
// protein chains (bead strings) — used in macro + stomach
function chain(parent, n, r = .035) { const g = grp(parent); g.beads = []; for (let i = 0; i < n; i++) { const b = sph(g, r, M.aa[(i * 7 + (rnd() * 3 | 0)) % AA.length], 0, 0, 0, 20); g.beads.push(b); } g.bonds = []; for (let i = 0; i < n - 1; i++) { const c = cyl(g, r * .25, r * .25, 1, M.bond, 0, 0, 0, 8); g.bonds.push(c); } return g; }
function layChain(g, f, t, cut = []) { // f(i) -> Vector3 ; cut: indices of bonds removed
  g.beads.forEach((b, i) => b.position.copy(f(i))); g.bonds.forEach((c, i) => { const a = g.beads[i].position, b = g.beads[i + 1].position; const d = b.clone().sub(a); c.visible = !cut.includes(i); c.position.copy(a).add(b).multiplyScalar(.5); c.scale.set(1, d.length(), 1); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }); }
const mChains = []; for (let i = 0; i < 5; i++) { const c = chain(MP, 14, .025); c.userData = { x: (rnd() - .5) * 1.2, y: (rnd() - .5) * 1.6, z: (rnd() - .5) * .8, ph: rnd() * 6 }; mChains.push(c); }
// ---- SHAKER (x = 20)
const SH = grp(scene, 20, 0, 0); const shk = grp(SH, 0, 0, 0); lathe(shk, [[0, 0], [.2, 0], [.22, .02], [.24, .7], [0, .7]], M.shk).castShadow = false; const milk = cyl(shk, .205, .225, .4, M.milk, 0, .21, 0, 48); milk.castShadow = false;
cyl(shk, .25, .25, .12, M.shkLid, 0, .76, 0, 48); cyl(shk, .06, .06, .06, M.shkLid, .1, .85, 0, 24);
const shLumps = []; for (let i = 0; i < 18; i++) { const l = sph(shk, .025 + rnd() * .02, M.lump, (rnd() - .5) * .3, .3 + rnd() * .35, (rnd() - .5) * .3, 10); l.userData = { y: l.position.y, s: rnd() }; shLumps.push(l); }
// ---- BODY (x = 30): translucent torso, esophagus, stomach
const BD = grp(scene, 30, 0, 0); const torso = cap(BD, .42, .9, M.skin, 0, 1.0, 0); torso.scale.set(1, 1, .6); torso.castShadow = false; const hd = sph(BD, .26, M.skin, 0, 2.05, 0, 40); hd.castShadow = false; const nk = cyl(BD, .12, .14, .3, M.skin, 0, 1.75, 0); nk.castShadow = false;
const esoCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.95, .05), new THREE.Vector3(0, 1.7, 0), new THREE.Vector3(-.02, 1.4, 0), new THREE.Vector3(.05, 1.15, 0), new THREE.Vector3(.12, 1.02, 0)]);
const eso = mesh(BD, new THREE.TubeGeometry(esoCurve, 40, .035, 12), M.eso); eso.castShadow = false;
const stomach = sph(BD, .2, M.organ, .2, .88, 0, 40); stomach.scale.set(1.25, .85, .7); stomach.rotation.z = -.5;
const bolus = sph(BD, .045, M.aa[1], 0, 0, 0, 20);
// ---- ENZYMES (x = 40): inside the stomach
const EN = grp(scene, 40, 1, 0); const stomIn = sph(EN, 3, M.stomIn, 0, 0, 0, 48); stomIn.castShadow = false; stomIn.receiveShadow = false;
const eChains = []; for (let i = 0; i < 3; i++) eChains.push(chain(EN, 12, .055));
const enzymes = []; for (let i = 0; i < 4; i++) { const e = grp(EN); const body = mesh(e, new THREE.SphereGeometry(.13, 32, 20, .7, Math.PI * 2 - 1.4), M.enz); body.rotation.y = 0; const capM = mesh(e, new THREE.CircleGeometry(.13, 32), M.enz); capM.visible = false; sph(e, .02, M.eye, .06, .07, .09, 12); e.body = body; enzymes.push(e); }
const freeAA = []; for (let i = 0; i < 30; i++) { const b = sph(EN, .055, M.aa[i % AA.length], 0, 0, 0, 20); b.userData = { x: (rnd() - .5) * 2.2, y: (rnd() - .5) * 2.6, z: (rnd() - .5) * 1.2, s: rnd() }; freeAA.push(b); }
// ---- VESSEL (x = 50)
const VE = grp(scene, 50, 1, 0); const tube = mesh(VE, new THREE.CylinderGeometry(.5, .5, 14, 48, 1, true), M.vessel, 0, 0, 0); tube.rotation.x = Math.PI / 2; tube.castShadow = false; tube.receiveShadow = false; M.vessel.map.repeat.set(2, 8);
const rbcs = []; for (let i = 0; i < 26; i++) { const r = tor(VE, .09, .05, M.rbc, 0, 0, 0); r.scale.z = .7; r.userData = { x: (rnd() - .5) * .7, y: (rnd() - .5) * .7, z: rnd() * 14 - 7, s: .7 + rnd() * .6, r: rnd() * 6 }; rbcs.push(r); }
const vAA = []; for (let i = 0; i < 18; i++) { const b = sph(VE, .04, M.aa[i % AA.length], 0, 0, 0, 16); b.userData = { x: (rnd() - .5) * .6, y: (rnd() - .5) * .6, z: rnd() * 14 - 7, s: .8 + rnd() * .5 }; vAA.push(b); }
// ---- MUSCLE (x = 60)
const MU = grp(scene, 60, 1, 0); MU.rotation.z = Math.PI / 2; const fibers = []; for (let i = 0; i < 19; i++) { const a = i / 6 * 6.28, r = i ? (i < 7 ? .15 : .3) : 0; const ang = i < 7 ? (i - 1) / 6 * 6.28 : (i - 7) / 12 * 6.28;
  const f = cyl(MU, .075, .075, 2.4, i % 3 ? M.fiber : M.fiberG, Math.cos(ang) * r, 0, Math.sin(ang) * r, 32); M.fiber.map.repeat.set(1, 4); fibers.push(f); }
const sheath = cyl(MU, .42, .42, 2.3, M.sheath, 0, 0, 0, 48); sheath.castShadow = false;
const muAA = []; for (let i = 0; i < 24; i++) { const b = sph(scene, .035, M.aa[i % AA.length], 0, 0, 0, 16); b.userData = { a: rnd() * 6.28, y: (rnd() - .5) * 2, s: rnd() }; muAA.push(b); }
// ---- PRODUCT (x = 70)
const PR = grp(scene, 70, 0, 0); const bag = grp(PR, 0, 0, 0); const bagB = mesh(bag, new RoundedBoxGeometry(.55, 1.0, .18, 6, .04), [M.bagK, M.bagS, M.bagS, M.bagS, M.bag, M.bagS], 0, .5, 0); rbox(bag, .55, .06, .05, .02, M.bagS, 0, 1.02, 0);
const leaf = grp(PR, -.55, .55, .2); { const l = sph(leaf, .09, M.leaf, 0, 0, 0, 24); l.scale.set(.6, 1.4, .12); const l2 = sph(leaf, .08, M.leaf, .09, -.06, 0, 24); l2.scale.set(.6, 1.3, .12); l2.rotation.z = -.8; cyl(leaf, .008, .008, .16, std({ color: 0x2a7a3a }), .02, -.16, 0); }
const milkG = grp(PR, .55, .45, .2); { lathe(milkG, [[0, 0], [.07, 0], [.08, .18], [.075, .18], [.065, .01], [0, .01]], M.glass); cyl(milkG, .068, .062, .14, M.milk, 0, .08, 0, 32); }
const van = grp(PR, .42, .28, .35); { for (let i = 0; i < 5; i++) { const p = sph(van, .05, M.vanF, Math.cos(i * 1.26) * .05, Math.sin(i * 1.26) * .05, 0, 16); p.scale.set(.5, 1, .15); p.rotation.z = i * 1.26 - Math.PI / 2; } sph(van, .02, std({ color: 0xffd040 }), 0, 0, .01, 12); const pod = cyl(van, .012, .012, .45, M.vanP, -.15, -.12, 0, 12); pod.rotation.z = 1.2; const pod2 = cyl(van, .012, .012, .42, M.vanP, -.12, -.16, .03, 12); pod2.rotation.z = 1.3; }
const motes = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.006, 8, 6), M.mote); m.userData = { x: (rnd() - .5) * 2, y: rnd() * 2, z: (rnd() - .5) * 2, s: rnd() }; scene.add(m); motes.push(m); }

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  const vis = { SC: t < 4.3, MP: (t > 4.3 && t < 6.1) || (t > 7.6 && t < 10.0), SH: t > 6.1 && t < 7.6, BD: t > 10.0 && t < 12.5, EN: t > 12.5 && t < 18.0, VE: t > 18.0 && t < 20.3, MU: t > 20.3 && t < 27.2, PR: t > 27.2 };
  SC.visible = vis.SC; MP.visible = vis.MP; SH.visible = vis.SH; BD.visible = vis.BD; EN.visible = vis.EN; VE.visible = vis.VE; MU.visible = vis.MU; PR.visible = vis.PR; muAA.forEach(b => b.visible = false); motes.forEach(m => m.visible = false);
  accent.intensity = 0; warmL.intensity = 0; S.hemi.intensity = .55; scene.background.set(0x0a1622); scene.fog.color.set(0x0a1622); scene.fog.near = 8; scene.fog.far = 26;
  const keyAt = (x) => { S.key.position.set(x + 3, 6, 4); S.key.target.position.set(x, 0, 0); };
  const motesAt = (cx, cy, cz, sc = 1) => motes.forEach(m => { const u = m.userData; m.visible = true; m.position.set(cx + u.x * sc, cy + ((u.y + t * .04 * u.s) % 2) * sc - sc, cz + u.z * sc); });

  if (vis.SC) { // a scoop of protein, magnified
    keyAt(0); accent.intensity = 3; accent.position.set(-.5, .8, -.6); warmL.intensity = 2; warmL.position.set(.5, .9, .8); scoop.rotation.y = t * .15; motesAt(0, .6, 0, 1);
    const c = eio(k(0, 4.3)); setCam([lerp(.9, .22, c), lerp(1.0, .68, c), lerp(1.3, .62, c)], [0, lerp(.35, .4, c), 0], lerp(38, 32, c));
  } else if (t < 6.1 || (t > 7.6 && t < 10.0)) { // macro particles -> dissolve into protein chains
    keyAt(10); const dis = k(7.6, 9.6); const inMilk = t > 7.6; scene.background.set(inMilk ? 0xe8e4da : 0x0a1622); scene.fog.color.copy(scene.background); scene.fog.near = inMilk ? 1.5 : 8; scene.fog.far = inMilk ? 5 : 26; S.hemi.intensity = inMilk ? 1.2 : .55;
    lumps.forEach(l => { const u = l.userData; l.position.set(u.x + Math.sin(t * .3 + u.r) * .05, u.y + Math.sin(t * .5 + u.r) * .05 + (inMilk ? 0 : -t * .02), u.z); l.rotation.set(t * .2 + u.r, t * .15, 0); l.scale.setScalar(Math.max(.001, 1 - dis * (1 + u.s * .5))); l.visible = l.scale.x > .01; });
    mChains.forEach((c, ci) => { c.visible = inMilk && dis > .2; const u = c.userData; c.scale.setScalar(eo(k(8.0 + ci * .2, 8.8 + ci * .2))); layChain(c, i => new THREE.Vector3(u.x + Math.sin(i * .7 + t + u.ph) * .15, u.y + (i - 7) * .045, u.z + Math.cos(i * .7 + t * .8 + u.ph) * .15), t); });
    accent.intensity = 2.5; accent.position.set(10.6, 1.6, 1.2); warmL.intensity = 2; warmL.position.set(9.4, .6, 1);
    const c = k(t < 6.1 ? 4.3 : 7.6, t < 6.1 ? 6.1 : 10.0); setCam([10 + lerp(-.15, .15, c), 1 + lerp(.1, -.05, c), lerp(2.3, 1.9, c)], [10, 1, 0], 40);
  } else if (vis.SH) { // shaker: a few seconds of shaking
    keyAt(20); const sk = Math.sin(t * 30) * smooth(6.2, 6.5, t); shk.rotation.z = sk * .22; shk.position.y = Math.abs(sk) * .05;
    shLumps.forEach(l => { const u = l.userData; l.scale.setScalar(Math.max(.01, 1 - k(6.4, 7.5) * (1 + u.s))); l.position.y = u.y + Math.sin(t * 20 + u.s * 9) * .04; });
    accent.intensity = 3; accent.position.set(20.6, 1.0, 1.0); warmL.intensity = 2.5; warmL.position.set(19.4, 1.2, -.8);
    const c = k(6.1, 7.6); setCam([20 + lerp(.4, .25, c), lerp(.75, .6, c), lerp(2.2, 1.9, c)], [20, .42, 0], 40);
  } else if (vis.BD) { // swallowed: into the stomach
    keyAt(30); const p = eio(k(10.2, 11.7)); const q = esoCurve.getPoint(Math.min(1, p)); bolus.position.copy(q); bolus.visible = p < 1; M.organ.emissiveIntensity = .4 + .6 * k(11.5, 12.0) + .2 * Math.sin(t * 6) * k(11.5, 12);
    accent.intensity = 3; accent.position.set(30.3, 1.5, 1.2); warmL.intensity = 3; warmL.position.set(30.2, .9, .6);
    const c = eio(k(10.0, 12.5)); setCam([30 + lerp(-.15, .15, c), lerp(1.75, 1.05, c), lerp(2.6, 1.6, c)], [30.05, lerp(1.6, .95, c), 0], 40);
  } else if (vis.EN) { // enzymes cut the chain: fragments -> single amino acids
    keyAt(40); scene.background.set(0x5a1424); scene.fog.color.set(0x7a2030); scene.fog.near = 1.5; scene.fog.far = 5; S.hemi.intensity = 1.0;
    const st = t < 13.3 ? 0 : t < 14.9 ? 1 : t < 16.85 ? 2 : 3;
    eChains.forEach((c, ci) => { const cut = st === 0 ? [] : st === 1 ? [5] : st === 2 ? [1, 3, 5, 7, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; c.visible = st < 3 || t < 17.2;
      const sep = (i) => { let n = 0; cut.forEach(b => { if (i > b) n++; }); return n; }; const spread = eo(k([12.5, 13.4, 15.0, 16.9][st], [12.5, 13.4, 15.0, 16.9][st] + .5));
      layChain(c, i => new THREE.Vector3((i - 5.5) * .13 + sep(i) * .1 * (st ? spread : 0) + (st === 3 ? (rnd() - .5) * .0 : 0), (ci - 1) * .55 + Math.sin(i * .9 + t * 1.5 + ci) * .07 + (st >= 2 ? Math.sin(sep(i) * 2.1) * .12 * spread : 0), Math.cos(i * .8 + t + ci) * .08), t, cut); c.rotation.z = Math.sin(t * .3 + ci) * .1; c.updateMatrix(); });
    const bites = [[13.1, 0, 5], [13.3, 1, 5], [14.7, 2, 3], [16.6, 0, 7]];
    enzymes.forEach((e, i) => { const [bt, ci, bi] = bites[i]; const tg = eChains[ci].beads[bi].position.clone().add(eChains[ci].beads[bi + 1].position).multiplyScalar(.5).add(new THREE.Vector3(0, 0, .02)); tg.applyMatrix4(eChains[ci].matrix);
      const from = new THREE.Vector3((i % 2 ? 1 : -1) * 1.3, tg.y + .5, .4); const a = eo(k(bt - .8, bt)); e.position.lerpVectors(from, tg.clone().add(new THREE.Vector3(0, .17, .05)), a); if (t > bt + .2) e.position.add(new THREE.Vector3(0, (t - bt - .2) * .6, .2 * (t - bt)));
      e.rotation.set(.6, 0, Math.PI / 2 + (i % 2 ? .3 : -.3)); e.body.rotation.y = Math.abs(Math.sin(t * 10)) * .4; e.visible = t > bt - .8 && t < bt + 1.6; });
    freeAA.forEach(b => { const u = b.userData; b.visible = t > 17.1; b.position.set(u.x + Math.sin(t * .6 + u.s * 6) * .1, u.y + Math.cos(t * .5 + u.s * 4) * .1, u.z); b.scale.setScalar(eo(k(17.1, 17.6))); });
    accent.intensity = 3; accent.position.set(40.4, 1.6, 1.4); warmL.intensity = 4; warmL.position.set(39.4, .8, 1.2);
    const c = k(12.5, 18.0); setCam([40 + lerp(-.2, .2, c), 1 + lerp(.05, 0, c), lerp(2.5, 2.2, c) + (st === 3 ? .5 * k(16.9, 18) : 0)], [40, 1, 0], 42);
  } else if (vis.VE) { // through the bloodstream
    scene.background.set(0x2a0006); scene.fog.color.set(0x3a0008); scene.fog.near = 1; scene.fog.far = 6; S.hemi.intensity = 1.0; const zc = -(t - 18) * 1.8;
    rbcs.forEach(r => { const u = r.userData; let z = ((u.z - t * 1.2 * u.s + 7) % 14 + 14) % 14 - 7; r.position.set(u.x, u.y, z); r.rotation.set(t * .5 + u.r, t * .3, 0); });
    vAA.forEach(b => { const u = b.userData; let z = ((u.z - t * 2.0 * u.s + 7) % 14 + 14) % 14 - 7; b.position.set(u.x, u.y, z); });
    accent.intensity = 4; accent.position.set(50, 1.2, 2); warmL.intensity = 4; warmL.position.set(50, .6, -1);
    setCam([50 + Math.sin(t * .8) * .05, 1 + Math.cos(t * .7) * .05, 3.0 - (t - 18) * .4], [50, 1, -4], 55);
  } else if (vis.MU) { // muscle fibres take the amino acids as building blocks; claim
    keyAt(60); const gr = k(22.2, 26.5); fibers.forEach((f, i) => { const s = 1 + gr * .18 * (1 + (i % 3) * .15); f.scale.set(s, 1, s); }); M.fiberG.emissiveIntensity = .4 * k(21.0, 22.3) * (.6 + .4 * Math.sin(t * 4));
    muAA.forEach(b => { const u = b.userData; b.visible = true; const land = eo(k(20.6 + u.s * 1.4, 21.6 + u.s * 1.4)); const r = lerp(1.3, .45 + gr * .07, land); b.position.set(60 + u.y, 1 + Math.cos(u.a + t * .3 * (1 - land)) * r, Math.sin(u.a + t * .3 * (1 - land)) * r); b.scale.setScalar(1 - land * .4); });
    accent.intensity = 3; accent.position.set(60.5, 2.0, 1.5); warmL.intensity = 4; warmL.position.set(59.3, .5, 1.3);
    const c = eio(k(20.3, 27.2)); setCam([60 + lerp(1.9, 1.0, c), lerp(1.55, 1.35, c), lerp(1.4, 2.5, c)], [lerp(60.6, 60, c), 1, 0], 40);
  } else { // product: 21 g, plant + animal, no added sugar, vanilla
    keyAt(70); bag.rotation.y = Math.sin(t * .4) * .3; accent.intensity = 2.5; accent.position.set(70.7, 1.5, 1.2); warmL.intensity = 3; warmL.position.set(69.3, 1.2, 1.0); motesAt(70, .9, 0, 1.2);
    const pl = eo(k(31.9, 32.4)) * (1 - k(33.6, 33.9)), an = eo(k(32.6, 33.1)) * (1 - k(33.6, 33.9)); leaf.scale.setScalar(Math.max(.001, pl * 1.4)); leaf.rotation.y = t; milkG.scale.setScalar(Math.max(.001, an * 1.3)); milkG.rotation.y = -t * .6;
    const v = eo(k(35.3, 35.8)); van.scale.setScalar(Math.max(.001, v * .9)); van.rotation.set(0, Math.sin(t) * .3, Math.sin(t * .7) * .1);
    const c = eio(k(27.2, 38.8)); setCam([70 + lerp(-.6, .5, c), lerp(.85, .75, c), lerp(2.6, 2.3, c)], [70, .55, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .25)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  P('tx', 2.4, 4.3); P('tsek', 6.8, 7.6); P('tclaim', 24.24, 27.2); P('t21', 29.36, 31.2); P('troz', 32.0, 33.6); P('tzw', 32.72, 33.6); P('tcuk', 33.68, 35.3); P('twan', 35.36, 36.2);
  callout('cBia', t > 5.0 && t < 6.1 ? rg(t, 5.0, 5.5) : 0, lumps[3].getWorldPosition(new THREE.Vector3()), 150, -260);
  callout('cZol', t > 11.6 && t < 12.5 ? rg(t, 11.6, 12.0) : 0, new THREE.Vector3(30.2, .88, .14), 160, 220);
  callout('cEnz', t > 13.0 && t < 14.6 ? rg(t, 13.0, 13.5) : 0, enzymes[0].position.clone().add(EN.position), -170, -260);
  callout('cAmi', t > 17.1 && t < 18.0 ? rg(t, 17.1, 17.5) : 0, freeAA[2].position.clone().add(EN.position), 140, -240);
  callout('cMie', t > 20.5 && t < 23.0 ? rg(t, 20.5, 21.0) : 0, new THREE.Vector3(60, 1.42, .1), 150, -260);
  const cta = rg(t, 36.15, 36.55); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(36.24); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 36.7 ? 1 : 0)));
  show('tfoot', pop(36.6), 0, 1);
  captions(t);
}
