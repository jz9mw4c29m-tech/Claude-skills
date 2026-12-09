// ===== POUCHER explainer (smooth 3D) =====
seed = 21;
const S = studio(0x04161a, 0x0a2226, 2.4);
const mintL = new THREE.PointLight(0x3affc0, 0, 6, 1.5); scene.add(mintL);
const T = {};
T.lid = imgTex('prodraw'); T.lid.center.set(.5, .5); T.lid.repeat.set(.775, .775); T.lid.offset.set(.11, .125);
T.fiber = tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 260; i++) { g.lineWidth = .6 + rnd() * 1.2; g.beginPath(); const x = rnd() * w, y = rnd() * h, a = rnd() * 6.28, l = 20 + rnd() * 60; g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + 1) * l * .5, y + Math.sin(a + 1) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }, true);
T.lcd = (s) => tex(256, 96, (g) => { g.fillStyle = '#0c1a12'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#7dffb0'; g.font = 'bold 64px monospace'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(s, 200, 50); g.font = 'bold 30px monospace'; g.fillText('mg', 250, 60); });
T.denim = tex(256, 256, (g) => { g.fillStyle = '#2c4a78'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.12)'; g.fillRect(rnd() * 256, rnd() * 256, 3, 1); } for (let y = 0; y < 256; y += 4) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, 256, 1); } }, true);
const M = {
  black: std({ color: 0x0a0c0d, roughness: .25, metalness: .4 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x111416, roughness: .6 }),
  pouch: std({ color: 0xf4f6f2, roughness: .85 }), pouchX: std({ color: 0xf4f6f2, roughness: .85, transparent: true, opacity: 1 }), fiber: new THREE.MeshStandardMaterial({ map: T.fiber, transparent: true, opacity: 0, depthWrite: false, roughness: .9 }),
  gran: std({ color: 0xe8f4ea, roughness: .7 }), granG: std({ color: 0xa8e8c0, roughness: .6 }), C: std({ color: 0x3a3e44, roughness: .3, metalness: .2 }), N: std({ color: 0x3a6aff, roughness: .3 }), O: std({ color: 0xff3a3a, roughness: .3 }), H: std({ color: 0xffffff, roughness: .3 }), bond: std({ color: 0xc8ccd4, roughness: .3 }),
  leaf: std({ color: 0x2fbf5a, roughness: .5, side: THREE.DoubleSide }), steel: std({ color: 0xc8ccd4, roughness: .25, metalness: .9 }), lcd: basicM({ map: T.lcd('0,0') }), powder: std({ color: 0xf8f8f4, roughness: .95 }),
  xskin: glassM({ color: 0xffc8a8, opacity: .22 }), tooth: std({ color: 0xfffdf4, roughness: .25 }), gum: std({ color: 0xe87a8a, roughness: .5 }), lip: std({ color: 0xd8707a, roughness: .45 }),
  red: std({ color: 0xff2030, roughness: .3, emissive: 0x600008 }), cup: std({ color: 0xffffff, roughness: .3 }), coffee: std({ color: 0x3a1e10, roughness: .1 }), cig: std({ color: 0xfafafa, roughness: .7 }), filt: std({ color: 0xe0a050, roughness: .7 }), ember: std({ color: 0xff6020, emissive: 0xff3000 }),
  frost: std({ color: 0xbff8ff, emissive: 0x2ad8ff, emissiveIntensity: .8, roughness: .2 }), denim: std({ map: T.denim, roughness: .9 }), stitch: std({ color: 0xe8a040, roughness: .6 }), glow: basicM({ color: 0x3affc0, transparent: true, opacity: 0, depthWrite: false }),
};
// ---- tin
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .004, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; return t; }
const tin = tinM(scene);
const pouches = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(tin, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; p.userData.a = a; pouches.push(p); }
// ---- hero pouch (macro)
const hp = grp(scene); const hpShell = rbox(hp, .13, .022, .052, .011, M.pouchX); const hpFib = rbox(hp, .1305, .0225, .0525, .011, M.fiber);
const grans = []; for (let i = 0; i < 160; i++) { const g = sph(hp, .0016 + rnd() * .0018, rnd() < .25 ? M.granG : M.gran, (rnd() - .5) * .11, (rnd() - .5) * .012, (rnd() - .5) * .04, 6); g.castShadow = false; grans.push(g); }
// caffeine molecule (stylised C8H10N4O2)
const mol = grp(scene);
{ const ring6 = [], ring5 = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; ring6.push(new THREE.Vector3(Math.cos(a) * .1, Math.sin(a) * .1, 0)); }
  const s1 = ring6[0], s2 = ring6[5]; const mid = s1.clone().add(s2).multiplyScalar(.5); const out = mid.clone().normalize();
  ring5.push(s1, s2.clone(), mid.clone().add(out.clone().multiplyScalar(.15)).add(new THREE.Vector3(0, -.06, 0)), mid.clone().add(out.clone().multiplyScalar(.19)).add(new THREE.Vector3(0, .03, 0)), mid.clone().add(out.clone().multiplyScalar(.12)).add(new THREE.Vector3(0, .1, 0)));
  const atoms = [[ring6[0], 'C'], [ring6[1], 'N'], [ring6[2], 'C'], [ring6[3], 'N'], [ring6[4], 'C'], [ring6[5], 'C'], [ring5[2], 'N'], [ring5[3], 'C'], [ring5[4], 'N']];
  const ext = [[ring6[1], 'C', 1.7], [ring6[3], 'C', 1.7], [ring6[2], 'O', 1.65], [ring6[4], 'O', 1.65], [ring5[2], 'C', 1.35]];
  const bond = (a, b) => { const d = b.clone().sub(a); const c = cyl(mol, .009, .009, d.length(), M.bond, ...a.clone().add(b).multiplyScalar(.5).toArray(), 12); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  atoms.forEach(([p, e]) => sph(mol, e === 'C' ? .028 : .026, M[e], p.x, p.y, p.z, 20));
  for (let i = 0; i < 6; i++) bond(ring6[i], ring6[(i + 1) % 6]); bond(ring5[0], ring5[4]); bond(ring5[4], ring5[3]); bond(ring5[3], ring5[2]); bond(ring5[2], ring5[1]);
  ext.forEach(([p, e, k]) => { const q = p.clone().multiplyScalar(k); sph(mol, e === 'O' ? .028 : .026, M[e], q.x, q.y, q.z, 20); bond(p, q); if (e === 'C') for (let j = 0; j < 3; j++) { const h = q.clone().add(new THREE.Vector3(Math.cos(j * 2.1) * .035, Math.sin(j * 2.1) * .035, .03)); sph(mol, .014, M.H, h.x, h.y, h.z, 12); } }); }
const leaves = []; for (let i = 0; i < 8; i++) { const l = sph(scene, .03, M.leaf, 0, 0, 0, 16); l.scale.set(1.6, .12, .8); l.userData = { a: i / 8 * 6.28, s: .6 + rnd() * .4, y: rnd() }; leaves.push(l); }
// ---- lab scale (x = 6)
const LAB = grp(scene, 6, 0, 0); rbox(LAB, .5, .08, .5, .02, M.steel, 0, .04, 0); rbox(LAB, .5, .06, .16, .02, std({ color: 0x22262a, roughness: .4 }), 0, .03, .32);
const lcd = mesh(LAB, new THREE.PlaneGeometry(.26, .1), M.lcd, 0, .062, .401); lcd.rotation.x = -.5; cyl(LAB, .2, .2, .012, M.steel, 0, .086, 0, 48);
const pile = mesh(LAB, new THREE.ConeGeometry(.08, .05, 32), M.powder, 0, .117, 0);
// ---- x-ray mouth (x = 12)
const XR = grp(scene, 12, 0, 0); const head = sph(XR, .5, M.xskin, 0, 1.0, 0, 48); head.scale.set(.85, 1.1, .95); head.castShadow = false;
const teeth = []; for (let i = 0; i < 10; i++) { const a = (i - 4.5) / 10 * 2.4; const tt = rbox(XR, .05, .09, .05, .012, M.tooth, Math.sin(a) * .26, .86, .2 + Math.cos(a) * .18); tt.rotation.y = a; teeth.push(tt); }
const gum = tor(XR, .3, .04, M.gum, 0, .93, .1, Math.PI); gum.rotation.set(Math.PI / 2, 0, Math.PI); gum.scale.set(.9, 1.0, 1);
const lip = tor(XR, .33, .045, M.lip, 0, .84, .1, Math.PI); lip.rotation.set(Math.PI / 2, 0, Math.PI); lip.scale.set(.95, 1.25, 1);
M.xp = new THREE.MeshBasicMaterial({ color: 0x7affd0, transparent: true, opacity: .85, depthTest: false }); const xPouch = rbox(scene, .13, .022, .052, .011, M.pouch); xPouch.renderOrder = 10; const xGlow = sph(scene, .09, M.glow, 0, 0, 0, 24);
// ---- no drink / no smoke icons (x = 18)
const IC = grp(scene, 18, 0, 0);
const cupG = grp(IC, 0, .42, 0); lathe(cupG, [[0, 0], [.1, 0], [.12, .2], [.115, .2], [.095, .02], [0, .02]], M.cup); cyl(cupG, .11, .11, .005, M.coffee, 0, .17, 0); const hdl = tor(cupG, .05, .012, M.cup, .12, .1, 0); hdl.rotation.z = Math.PI / 2;
const cigG = grp(IC, 0, .12, 0); cigG.scale.setScalar(1.8); cyl(cigG, .018, .018, .3, M.cig, 0, 0, 0, 20).rotation.z = Math.PI / 2; const f = cyl(cigG, .0185, .0185, .08, M.filt, -.19, 0, 0, 20); f.rotation.z = Math.PI / 2; const e = cyl(cigG, .0175, .0175, .012, M.ember, .156, 0, 0, 20); e.rotation.z = Math.PI / 2;
function redX(parent, x, y, z) { const g = grp(parent, x, y, z); rbox(g, .42, .05, .05, .02, M.red).rotation.z = .785; rbox(g, .42, .05, .05, .02, M.red).rotation.z = -.785; return g; }
const X1 = redX(IC, 0, .52, .15), X2 = redX(IC, 0, .12, .15);
// ---- face + frost (x = 24)
const guy = human({ shirt: 0x1d3b3a, hair: 0x2a1a12 }); guy.g.position.set(24, 0, 0);
const frost = []; for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.OctahedronGeometry(.012), M.frost); f.userData = { a: rnd() * 6.28, r: rnd(), s: .4 + rnd(), y: rnd() }; scene.add(f); frost.push(f); }
// ---- jeans pocket (x = 30)
const PK = grp(scene, 30, 0, 0); const jeans = rbox(PK, 1.2, 1.4, .1, .05, M.denim, 0, .9, -.12); const pocket = rbox(PK, .6, .5, .08, .04, M.denim, 0, .78, .07);
for (const [x, y, w, h] of [[0, 1.02, .56, .01], [0, .55, .56, .01], [-.29, .78, .01, .46], [.29, .78, .01, .46]]) rbox(PK, w, h, .01, .004, M.stitch, x, y, .112);
const tin2 = tinM(scene); tin2.scale.setScalar(.7);
// glow particles around hero
const motes = partSet(30, new THREE.SphereGeometry(.006, 8, 6), basicM({ color: 0x7affd0 }));

function renderAt(t) {
  seed = 7; const k = (a, b) => rg(t, a, b);
  [tin, hp, mol, LAB, XR, IC, guy.g, PK, tin2, xPouch, xGlow].forEach(o => o.visible = false); leaves.forEach(l => l.visible = false); frost.forEach(f => f.visible = false); motes.forEach(m => m.visible = false);
  tin.lid.position.set(0, .1, 0); tin.lid.rotation.set(0, 0, 0); tin.rotation.set(0, 0, 0); tin.position.set(0, 0, 0); pouches.forEach(p => { p.visible = true; p.scale.setScalar(1); });
  M.glow.opacity = 0; mintL.intensity = 0; S.key.position.set(3, 6, 4); S.key.target.position.set(0, 0, 0); scene.background.set(0x04161a);
  const glowRing = (a) => { M.glow.opacity = a; };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });

  if (t < 5.68) { // hero tin, lid lifts, 20 pouches
    tin.visible = true; const o = eio(k(1.4, 2.6)); tin.lid.position.set(0, .1 + o * .55, -o * .25); tin.lid.rotation.x = -o * 1.1;
    pouches.forEach((p, i) => { const a = eo(k(1.6 + i * .04, 1.9 + i * .04)); p.scale.setScalar(t < 1.6 ? 1 : .6 + .4 * a + .15 * Math.sin(a * Math.PI)); });
    glowRing(.6 + .3 * Math.sin(t * 2)); mintL.intensity = 2; mintL.position.set(0, .5, .6); moteFx(0, .2, 0, .5);
    const c = eio(k(0, 5.6)); setCam([lerp(.75, .25, c), lerp(.6, .95, c), lerp(1.05, .6, c)], [0, .07, 0], 38);
  } else if (t < 7.1) { // pick one pouch
    tin.visible = true; tin.lid.position.set(0, .65, -.25); tin.lid.rotation.x = -1.1; pouches[5].visible = false; hp.visible = true;
    const a = eio(k(5.7, 6.9)); const p0 = pouches[5].position; hp.position.set(lerp(p0.x, 0, a), lerp(.112, .45, a), lerp(p0.z, .2, a)); hp.rotation.set(0, lerp(-pouches[5].userData.a, .3, a), 0); hp.scale.setScalar(lerp(1, 2.4, a));
    M.pouchX.opacity = 1; M.fiber.opacity = 0; grans.forEach(g => g.visible = false); mintL.intensity = 2; mintL.position.set(0, .8, .6);
    setCam([lerp(.25, .35, a), lerp(.95, .6, a), lerp(.6, .75, a)], [hp.position.x, hp.position.y, hp.position.z], 38);
  } else if (t < 13.84) { // macro: fibre, granules, caffeine, mint
    hp.visible = true; hp.position.set(0, .45, .2); hp.scale.setScalar(2.4); hp.rotation.set(.25, .3 + (t - 7.1) * .08, 0); scene.background.set(0x031014);
    const tr = eio(k(8.2, 9.4)); M.pouchX.opacity = 1 - tr * .8; M.fiber.opacity = tr * .9; grans.forEach((g, i) => { g.visible = tr > .2; g.position.x += Math.sin(t * 2 + i) * .00002; });
    mol.visible = t > 11.6; const ma = eo(k(11.84, 12.8)); mol.position.set(lerp(0, .15, ma), lerp(.45, .62, ma), .2); mol.scale.setScalar(lerp(.1, .4, ma)); mol.rotation.set(t * .4, t * .7, 0);
    leaves.forEach(l => { l.visible = t > 13.0; const u = l.userData, a = u.a + t * u.s; const s = eo(k(13.0, 13.6)); l.position.set(Math.cos(a) * .2 * s, .45 + (u.y - .5) * .12, .2 + Math.sin(a) * .2 * s); l.rotation.set(a, t, .5); l.scale.set(1.6 * .6, .12 * .6, .8 * .6); });
    mintL.intensity = 2.5; mintL.position.set(.2, .7, .7); moteFx(0, .45, .2, .35);
    const c = eio(k(7.1, 13.8)); setCam([lerp(.4, .15, c), lerp(.75, .62, c), lerp(1.0, .85, c)], [lerp(0, .06, c), .46, .2], 36);
  } else if (t < 18.35) { // lab scale 66.6 mg
    LAB.visible = true; const v = eio(k(14.9, 17.3)) * 66.6; M.lcd.map = T.lcdCache?.[v.toFixed(1)] || (T.lcdCache = T.lcdCache || {}, T.lcdCache[v.toFixed(1)] = T.lcd(v.toFixed(1).replace('.', ','))); pile.scale.setScalar(.2 + .8 * eo(k(14.0, 17.3)));
    S.key.target.position.set(6, 0, 0); S.key.position.set(9, 6, 4); const c = eio(k(13.84, 18.35)); setCam([6 + lerp(.3, .15, c), lerp(.85, .75, c), lerp(1.15, 1.0, c)], [6, .08, .16], 36);
  } else if (t < 21.4) { // pouch goes under the upper lip (face + x-ray glow)
    guy.g.visible = true; resetPose(guy); guy.expr('n', t); guy.head.rotation.set(0, -.35, 0); S.key.target.position.set(24, 1.6, 0); S.key.position.set(26, 5, 5);
    xPouch.visible = true; const a = eio(k(18.5, 19.9)); const mp = wpos(guy.mouth); const tgt = mp.clone().add(new THREE.Vector3(0, .022, 0));
    xPouch.position.set(lerp(tgt.x + .35, tgt.x, a), lerp(tgt.y + .2, tgt.y, a), lerp(tgt.z + .3, tgt.z, a)); xPouch.rotation.set(Math.PI / 2 * a, -.35, lerp(.8, 0, a)); xPouch.scale.setScalar(lerp(1, .55, a));
    M.pouch.depthTest = true; xPouch.material = t > 19.9 ? M.xp : M.pouch; xGlow.visible = t > 19.9; xGlow.position.copy(tgt); xGlow.scale.setScalar(.45); M.glow.opacity = t > 19.9 ? .35 + .15 * Math.sin(t * 6) : 0; mintL.intensity = t > 19.9 ? .8 : 0; mintL.position.copy(tgt).add(new THREE.Vector3(0, 0, .3));
    const c = eio(k(18.4, 21.4)); setCam([24 + lerp(.25, .15, c), lerp(1.74, 1.72, c), lerp(1.0, .85, c)], [24, 1.7, 0], 34);
  } else if (t < 24.0) { // no drinking, no smoking
    IC.visible = true; S.key.target.position.set(18, 0, 0); S.key.position.set(21, 6, 4);
    cupG.rotation.y = t * .5; cigG.rotation.y = -t * .3; const x1 = eo(k(22.2, 22.5)), x2 = eo(k(23.3, 23.6)); X1.visible = t > 22.2; X1.scale.setScalar(x1 * (1 + .1 * Math.sin(x1 * Math.PI))); X2.visible = t > 23.3; X2.scale.setScalar(x2 * (1 + .1 * Math.sin(x2 * Math.PI)));
    const c = eio(k(21.4, 24.0)); setCam([18 + lerp(-.1, .1, c), lerp(.6, .55, c), lerp(1.75, 1.6, c)], [18, .33, 0], 36);
  } else if (t < 26.7) { // cool minty freshness on a face
    guy.g.visible = true; resetPose(guy); guy.expr(t > 24.8 ? 'smile' : 'n', t); guy.head.rotation.set(-.05, Math.sin(t * .8) * .1, 0); S.key.target.position.set(24, 1.6, 0); S.key.position.set(26, 5, 5);
    mintL.intensity = 1.2; mintL.position.set(24.3, 1.7, .6); frost.forEach(f => { const u = f.userData; f.visible = t > 24.6; const a = u.a + t * u.s; const r = .12 + u.r * .25 * eo(k(24.6, 25.6)); f.position.set(24 + Math.cos(a) * r, 1.67 + (u.y - .4) * .2 + Math.sin(t * 2 + u.a) * .02, .15 + Math.sin(a) * r * .5 + .1); f.rotation.set(t * 2, a, 0); });
    const c = eio(k(24.0, 26.7)); setCam([24 + lerp(.35, .2, c), lerp(1.8, 1.75, c), lerp(.95, .75, c)], [24, 1.74, 0], 34);
  } else if (t < 28.95) { // into the pocket
    PK.visible = true; tin2.visible = true; S.key.target.position.set(30, .8, 0); S.key.position.set(32, 5, 5);
    const a = eio(k(26.9, 28.2)); tin2.position.set(30 + lerp(.3, 0, a), lerp(1.55, .8, a), -.01); tin2.rotation.set(Math.PI / 2 - .05, 0, lerp(.6, 0, a));
    const c = eio(k(26.7, 28.95)); setCam([30 + lerp(.25, .1, c), lerp(1.15, 1.0, c), lerp(2.6, 2.4, c)], [30, .9, 0], 36);
  } else { // hero tin + warning + CTA backdrop
    tin.visible = true; pouches.forEach(p => p.visible = false); tin.rotation.y = (t - 29) * .35; glowRing(.7 + .3 * Math.sin(t * 3)); mintL.intensity = 2.5; mintL.position.set(0, .6, .7); moteFx(0, .2, 0, .55);
    const c = eio(k(28.95, 37)); setCam([lerp(.15, .05, c), lerp(.85, 1.0, c), lerp(.95, .8, c)], [0, .06, 0], 38);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  // ---- overlays
  const pop = (a) => eo(rg(t, a, a + .3));
  show('t20', t > 1.5 && t < 4.6 ? pop(1.5) : 0, 0, .8 + .2 * pop(1.5));
  show('tnic', t > 4.7 && t < 5.68 ? pop(4.7) : 0, 0, .8 + .2 * pop(4.7));
  callout('cFib', t > 9.4 && t < 11.7 ? rg(t, 9.4, 10.0) : 0, new THREE.Vector3(-.12, .46, .25), -160, -260);
  callout('cKof', t > 12.0 && t < 13.84 ? rg(t, 12.0, 12.6) : 0, mol.position.clone(), 120, -230);
  callout('cMie', t > 13.2 && t < 13.84 ? rg(t, 13.2, 13.6) : 0, new THREE.Vector3(-.15, .43, .3), -120, 220);
  show('tmg', t > 17.3 && t < 18.35 ? pop(17.3) : 0, 0, .8 + .2 * pop(17.3));
  callout('cWar', t > 19.9 && t < 21.4 ? rg(t, 19.9, 20.4) : 0, xPouch.position.clone(), 180, -300);
  show('twarn', t > 30.6 && t < 34.1 ? pop(30.6) : 0, 0, 1);
  const cta = rg(t, 34.05, 34.45); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(34.16); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 34.6 ? 1 : 0)));
  show('t18', pop(34.4), 0, 1);
  captions(t);
}
