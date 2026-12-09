// ===== SYRUP explainer (smooth 3D): one spoon of syrup in cold water =====
seed = 51;
const S = studio(0x0c1826, 0x122030, 2.3); S.floor.scale.setScalar(3);
const rimL = new THREE.PointLight(0xff6a8a, 0, 6, 1.5); scene.add(rimL);
const fillL = new THREE.PointLight(0xbfe8ff, 0, 6, 1.5); scene.add(fillL);
const T = {};
T.label = (c, flav, light) => tex(512, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let k = 0; k < 2; k++) { const o = k * 256;
  g.fillStyle = '#ffe23a'; g.font = '900 40px sans-serif'; g.textAlign = 'center'; g.fillText('F**KING', o + 128, 50); g.fillText('DELICIOUS', o + 128, 90);
  g.fillStyle = light ? '#222' : '#fff'; g.font = '700 18px sans-serif'; g.fillText('ZERO SUGAR • LOW CAL', o + 128, 120); g.font = '900 46px sans-serif'; g.fillText('SYRUP', o + 128, 168);
  g.font = '800 20px sans-serif'; g.fillText(flav, o + 128, 212); g.font = '700 16px sans-serif'; g.fillText('420 ml', o + 220, 244); } }, true);
const FL = [['RASPBERRY', '#e82a5a', 0xd8203a], ['CHERRY', '#b8182a', 0x8a0a1a], ['LEMON', '#e8c820', 0xf0d840], ['COCONUT', '#2ac8d8', 0xf4f4f0], ['ELDERFLOWER', '#7a3ad8', 0xf0ecf8], ['STRAWBERRY', '#d82a3a', 0xc81a2a]];
const M = {
  glass: glassM({ color: 0xe8f6ff, opacity: .2, roughness: .02 }), water: new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: .05, transmission: .6, transparent: true, opacity: .45, depthWrite: false }),
  syrup: std({ color: 0xc8102a, roughness: .08, emissive: 0x3a0008, emissiveIntensity: .4 }), streak: new THREE.MeshStandardMaterial({ color: 0xd8203a, roughness: .1, transparent: true, opacity: 0, depthWrite: false, emissive: 0x400010 }),
  steel: std({ color: 0xd8dce4, roughness: .15, metalness: .95 }), part: std({ color: 0xff3a5a, roughness: .3, emissive: 0xff1a3a, emissiveIntensity: .5 }), ice: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transmission: .8, transparent: true, opacity: .55, thickness: .2 }),
  rasp: std({ color: 0xc81a3a, roughness: .35 }), leaf: std({ color: 0x3ab85a, roughness: .45, side: THREE.DoubleSide }), sugar: std({ color: 0xffffff, roughness: .9 }), red: std({ color: 0xff2030, roughness: .3, emissive: 0x600008 }),
  cap: std({ color: 0xf6f6f2, roughness: .3 }), cup: std({ color: 0xfafaf6, roughness: .25 }), tea: std({ color: 0xa8501a, roughness: .05 }), oat: std({ color: 0xe8d8b0, roughness: .85 }), bowl: std({ color: 0xd85a5a, roughness: .3 }), pud: std({ color: 0xf4ecd8, roughness: .5 }),
};
// ---- GLASS (x = 0)
const GL = grp(scene, 0, 0, 0);
const glassB = lathe(GL, [[0, 0], [.2, 0], [.21, .01], [.23, .62], [.225, .62], [.2, .02], [0, .02]], M.glass); glassB.castShadow = false;
const water = cyl(GL, .205, .218, .5, M.water, 0, .27, 0, 48); water.castShadow = false;
const layer = cyl(GL, .2, .2, 1, M.syrup, 0, .03, 0, 48); layer.castShadow = false;
const blobs = []; for (let i = 0; i < 7; i++) { const b = sph(GL, .03 + rnd() * .02, M.syrup, 0, 0, 0, 24); b.userData = { x: (rnd() - .5) * .14, z: (rnd() - .5) * .14, d: rnd() * .5, s: .8 + rnd() * .4 }; b.castShadow = false; blobs.push(b); }
const streaks = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; const pts = []; for (let k = 0; k <= 8; k++) { const y = .5 - k * .058; pts.push(new THREE.Vector3(Math.cos(a + k * .35) * (.05 + k * .012) , y, Math.sin(a + k * .35) * (.05 + k * .012))); }
  const s = mesh(GL, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .005 + rnd() * .005, 8), M.streak); s.castShadow = false; streaks.push(s); }
const parts = []; for (let i = 0; i < 160; i++) { const p = sph(GL, .006, M.part, 0, 0, 0, 8); p.castShadow = false; const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .19; p.userData = { bx: (rnd() - .5) * .3, by: .04 + rnd() * .04, bz: (rnd() - .5) * .3, ex: Math.cos(a) * r, ey: .05 + rnd() * .45, ez: Math.sin(a) * r, s: rnd() * 6 }; parts.push(p); }
const spoon = grp(scene); { const bw = mesh(spoon, new THREE.SphereGeometry(.07, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.steel); bw.scale.set(1, .4, 1.4); rbox(spoon, .025, .012, .5, .006, M.steel, 0, .02, -.32).rotation.x = -.12; }
const spoonSy = sph(spoon, .06, M.syrup, 0, -.008, 0, 24); spoonSy.scale.set(1, .25, 1.3);
const pour = mesh(scene, new THREE.CylinderGeometry(.012, .008, 1, 12), M.syrup); pour.castShadow = false;
const ices = []; for (let i = 0; i < 4; i++) { const c = rbox(GL, .09, .09, .09, .02, M.ice, 0, 0, 0); c.castShadow = false; c.userData = { a: i / 4 * 6.28 + .3, r: .1 }; ices.push(c); }
const rasp = grp(GL, .2, .64, .05); for (let i = 0; i < 14; i++) { const a = rnd() * 6.28, b = rnd() * 3.14; sph(rasp, .016, M.rasp, Math.cos(a) * Math.sin(b) * .035, Math.cos(b) * .045, Math.sin(a) * Math.sin(b) * .035, 10); }
const mint = grp(GL, -.12, .64, -.05); for (let i = 0; i < 3; i++) { const l = sph(mint, .04, M.leaf, (i - 1) * .03, .02, 0, 16); l.scale.set(.6, .12, 1.4); l.rotation.set(.5, i * .9, .3); }
const cubes = []; for (let i = 0; i < 3; i++) cubes.push(rbox(scene, .08, .08, .08, .012, M.sugar, 0, 0, 0));
const X = grp(scene); rbox(X, .5, .05, .05, .02, M.red).rotation.z = .785; rbox(X, .5, .05, .05, .02, M.red).rotation.z = -.785;
// ---- BOTTLE (x = 10)
function bottle(parent, fi) { const [n, lc, liq] = FL[fi]; const b = grp(parent);
  lathe(b, [[0, 0], [.13, 0], [.14, .02], [.14, .5], [.12, .58], [.05, .66], [.045, .78], [0, .78]], M.glass, 0, 0, 0, 48).castShadow = false;
  cyl(b, .132, .132, .5, std({ color: liq, roughness: .08, transparent: true, opacity: fi === 3 || fi === 4 ? .35 : .85 }), 0, .26, 0, 40).castShadow = false;
  mesh(b, new THREE.CylinderGeometry(.1425, .1425, .26, 48, 1, true), std({ map: T.label(lc, n, false), roughness: .35 }), 0, .26, 0);
  cyl(b, .05, .05, .08, M.cap, 0, .82, 0, 32); return b; }
const BO = grp(scene, 10, 0, 0); const heroB = bottle(BO, 0); heroB.scale.setScalar(1.3);
// ---- USES (x = 20)
const US = grp(scene, 20, 0, 0);
const uW = grp(US, -.45, 0, 0); lathe(uW, [[0, 0], [.08, 0], [.09, .22], [.085, .22], [.075, .01], [0, .01]], M.glass).castShadow = false; const uWl = cyl(uW, .078, .08, .17, M.water, 0, .1, 0, 32);
const uT = grp(US, -.15, 0, 0); lathe(uT, [[0, 0], [.07, 0], [.11, .12], [.115, .14], [.105, .14], [.065, .015], [0, .015]], M.cup); cyl(uT, .105, .105, .006, M.tea, 0, .125, 0); const th = tor(uT, .035, .01, M.cup, .12, .08, 0); th.rotation.z = -.3;
const uO = grp(US, .15, 0, 0); lathe(uO, [[0, 0], [.07, 0], [.13, .08], [.14, .1], [.13, .1], [.065, .015], [0, .015]], M.bowl); cyl(uO, .128, .128, .01, M.oat, 0, .09, 0); for (let i = 0; i < 6; i++) sph(uO, .012, M.rasp, (rnd() - .5) * .14, .1, (rnd() - .5) * .14, 10);
const uD = grp(US, .45, 0, 0); lathe(uD, [[0, 0], [.05, 0], [.06, .02], [.08, .2], [.075, .2], [.055, .03], [0, .03]], M.glass).castShadow = false; cyl(uD, .068, .055, .12, M.pud, 0, .09, 0); cyl(uD, .075, .07, .03, M.syrup, 0, .165, 0);
const useB = bottle(US, 0); useB.scale.setScalar(.55); const useS = mesh(US, new THREE.CylinderGeometry(.007, .005, 1, 10), M.syrup); useS.castShadow = false;
// ---- LINEUP (x = 30)
const LI = grp(scene, 30, 0, 0); const line = []; for (let i = 0; i < 4; i++) { const b = bottle(LI, i); b.position.set(-.66 + i * .44, 0, 0); line.push(b); }
const backRow = []; for (let i = 0; i < 6; i++) { const b = bottle(LI, (i + 4) % FL.length); b.position.set(-1.1 + i * .44, 0, -.7); b.scale.setScalar(.9); backRow.push(b); }
const sp = []; for (let i = 0; i < 30; i++) { const p = new THREE.Mesh(new THREE.OctahedronGeometry(.012), basicM({ color: 0xffd8e0 })); p.userData = { a: rnd() * 6.28, r: .3 + rnd() * .4, y: rnd() }; scene.add(p); sp.push(p); }

function renderAt(t) {
  seed = 6; const k = (a, b) => rg(t, a, b);
  GL.visible = t < 20.0; BO.visible = (t > 20.0 && t < 26.0) || t > 32.1; US.visible = t > 26.0 && t < 28.7; LI.visible = t > 28.7 && t < 32.1;
  spoon.visible = false; pour.visible = false; cubes.forEach(c => c.visible = false); X.visible = false; sp.forEach(p => p.visible = false); ices.forEach(c => c.visible = false); rasp.visible = mint.visible = false;
  rimL.intensity = 0; fillL.intensity = 0; const keyAt = (x) => { S.key.position.set(x + 3, 6, 4); S.key.target.position.set(x, 0, 0); };
  const spark = (cx, cy, cz, sc) => sp.forEach(p => { const u = p.userData; p.visible = true; const a = u.a + t * .7; p.position.set(cx + Math.cos(a) * u.r * sc, cy + u.y * sc, cz + Math.sin(a) * u.r * sc); p.rotation.set(t, t * 1.3, 0); p.scale.setScalar(.6 + .5 * Math.sin(t * 5 + u.a)); });
  // glass state over time
  const sink = k(2.3, 7.6), streakA = k(6.0, 9.0) * (1 - k(10.2, 12.0)), mixK = k(10.2, 13.8);
  const lay = Math.max(.001, .03 * eo(k(6.4, 8.5)) * (1 - mixK)); layer.scale.y = lay; layer.position.y = .02 + lay / 2; layer.visible = lay > .002;
  M.water.color.lerpColors(new THREE.Color(0xcfe8ff), new THREE.Color(0xe02848), eo(k(11.0, 14.5))); M.water.opacity = .45 + .4 * k(11.0, 14.5);
  blobs.forEach(b => { const u = b.userData; const f = clamp((sink - u.d * .3) * u.s, 0, 1); b.visible = t > 2.3 && f < 1 && t < 8.6; b.position.set(u.x * (1 + f), lerp(.5, .05, f * f * .6 + f * .4), u.z * (1 + f)); b.scale.set(1 + f * .6, 1 - f * .4, 1 + f * .6); });
  M.streak.opacity = .55 * streakA; streaks.forEach((s, i) => { s.visible = streakA > .01; s.scale.y = eo(k(6.0 + i * .2, 8.2 + i * .2)); s.position.y = .5 * (1 - s.scale.y); s.rotation.y = mixK * 4; });
  parts.forEach(p => { const u = p.userData; p.visible = t > 10.4 && t < 15.0; const m = eio(k(11.0 + u.s * .1, 13.8)); p.position.set(lerp(u.bx * .5, u.ex, m) + Math.sin(t * 3 + u.s * 9) * .006, lerp(u.by, u.ey, m) + Math.cos(t * 2.6 + u.s * 7) * .006, lerp(u.bz * .5, u.ez, m)); });

  if (t < 4.3) { // a spoon of syrup over cold water
    keyAt(0); fillL.intensity = 3; fillL.position.set(.6, .9, 1.2); rimL.intensity = 4; rimL.position.set(-.7, .8, -1);
    spoon.visible = true; const tilt = smooth(1.3, 1.9, t); spoon.position.set(.06, .78, .12); spoon.rotation.set(0, .6, tilt * 1.3); spoonSy.scale.set(1 - k(1.9, 2.8) * .9, .25, 1.3 * (1 - k(1.9, 2.8) * .9));
    pour.visible = t > 1.85 && t < 2.9; const pl = .28; pour.scale.y = pl; pour.position.set(.03, .76 - pl / 2, .1);
    const c = eio(k(0, 4.3)); setCam([lerp(.55, .3, c), lerp(1.05, .75, c), lerp(1.6, 1.3, c)], [0, lerp(.6, .4, c), 0], 38);
  } else if (t < 9.6) { // denser than water: sinks, leaves colourful streaks
    keyAt(0); fillL.intensity = 3; fillL.position.set(.6, .9, 1.2); rimL.intensity = 5; rimL.position.set(-.7, .6, -1);
    const c = eio(k(4.3, 9.6)); const a = lerp(-.3, .3, c); setCam([Math.sin(a) * 1.25, lerp(.55, .4, c), Math.cos(a) * 1.25], [0, lerp(.35, .2, c), 0], 36);
  } else if (t < 14.6) { // stir: flavour molecules spread evenly
    keyAt(0); fillL.intensity = 3; fillL.position.set(.6, .9, 1.2); rimL.intensity = 5; rimL.position.set(-.7, .6, -1);
    spoon.visible = true; spoonSy.visible = false; const sa = t * 7 * smooth(9.7, 10.2, t) * (1 - k(12.5, 13.2)); spoon.position.set(Math.cos(sa) * .08, .3 + (1 - smooth(9.7, 10.1, t)) * .5, Math.sin(sa) * .08); spoon.rotation.set(-1.35, 0, 0); spoon.rotation.y = -sa;
    if (t > 13.0) spoon.position.y += k(13.0, 13.6) * .8;
    const c = eio(k(9.6, 14.6)); setCam([lerp(.3, .0, c), lerp(.7, .34, c), lerp(1.2, .55, c)], [0, .27, 0], lerp(38, 46, c));
  } else if (t < 17.9) { // a raspberry drink
    keyAt(0); spoonSy.visible = true; ices.forEach((c, i) => { c.visible = true; const u = c.userData; const a = u.a + t * .3; c.position.set(Math.cos(a) * u.r, .47 + Math.sin(t * 2 + i) * .01, Math.sin(a) * u.r); c.rotation.set(t * .2 + i, t * .3, i); });
    rasp.visible = mint.visible = true; fillL.intensity = 3; fillL.position.set(.7, 1.1, 1.2); rimL.intensity = 6; rimL.position.set(-.7, .7, -1); spark(0, .3, 0, 1);
    const c = eio(k(14.6, 17.9)); const a = lerp(.5, -.4, c); setCam([Math.sin(a) * 1.5, lerp(.95, .8, c), Math.cos(a) * 1.5], [0, .38, 0], 38);
  } else if (t < 20.0) { // ...but no sugar
    keyAt(0); ices.forEach((c, i) => { c.visible = true; c.position.set(Math.cos(c.userData.a) * .1, .47, Math.sin(c.userData.a) * .1); }); rasp.visible = mint.visible = true; fillL.intensity = 3; fillL.position.set(.7, 1.1, 1.2); rimL.intensity = 6; rimL.position.set(-.7, .7, -1);
    cubes.forEach((cb, i) => { cb.visible = true; const f = eo(k(18.0 + i * .15, 18.6 + i * .15)); cb.position.set(-.12 + i * .12, lerp(1.4, .95, f), .15); cb.rotation.set(t + i, t * .7, 0); });
    X.visible = t > 19.12; X.scale.setScalar(eo(k(19.12, 19.4))); X.position.set(0, .95, .25);
    setCam([0, .85, 1.7], [0, .65, 0], 40);
  } else if (t < 26.0 || t > 32.1) { // hero bottle
    keyAt(10); heroB.rotation.y = t * .4; fillL.intensity = 4; fillL.position.set(10.7, 1.4, 1.3); rimL.intensity = 7; rimL.position.set(9.3, 1.3, -1.2); spark(10, .2, 0, 1.6);
    const c = t > 32.1 ? .6 : eio(k(20.0, 26.0)); setCam([10 + lerp(-.5, .5, c), lerp(.9, .75, c), lerp(2.7, 2.4, c)], [10, .55, 0], 38);
  } else if (t < 28.7) { // water, tea, oatmeal, desserts
    keyAt(20); fillL.intensity = 3; fillL.position.set(20, 1.3, 1.4); rimL.intensity = 4; rimL.position.set(20, 1, -1.4);
    const hops = [[26.0, -.45, .26], [26.5, -.15, .2], [27.1, .15, .16], [27.85, .45, .25]]; let bx = -.7, by = .26;
    hops.forEach(([a, x, h], i) => { if (t > a) { bx = lerp(i ? hops[i - 1][1] : -.7, x, eo(k(a, a + .25))); by = h; } });
    useB.position.set(bx + .35, by + .45, 0); useB.rotation.set(0, 0, Math.PI * .72); const pouring = hops.some(([a]) => t > a + .25 && t < a + .5); useS.visible = pouring; useS.scale.y = .2; useS.position.set(bx, by + .07, 0);
    M.water.color.set(0xe85a78);
    const c = eio(k(26.0, 28.7)); setCam([20 + lerp(-.2, .2, c), lerp(1.5, 1.4, c), lerp(3.5, 3.3, c)], [20, .3, 0], 38);
  } else { // raspberry, cherry, lemon, coconut... and many more
    keyAt(30); fillL.intensity = 4; fillL.position.set(30, 1.5, 1.5); rimL.intensity = 6; rimL.position.set(30, 1.3, -1.6);
    const at = [28.76, 29.36, 29.92, 30.68]; line.forEach((b, i) => { const a = eo(k(at[i] - .15, at[i] + .2)); b.visible = a > 0; b.scale.setScalar(Math.max(.001, a)); b.position.y = (1 - a) * .3; b.rotation.y = Math.sin(t + i) * .3; });
    backRow.forEach((b, i) => { const a = eo(k(31.28 + i * .06, 31.6 + i * .06)); b.visible = a > 0; b.scale.setScalar(Math.max(.001, a * .9)); });
    const c = eio(k(28.7, 32.1)); setCam([30 + lerp(-.12, .12, c), lerp(1.2, 1.35, c), lerp(4.1, 4.4, c)], [30, .45, -.2], 42);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .25)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  P('tgest', 4.88, 7.8); P('tsmu', 8.52, 9.6); P('trow', 12.72, 14.6); P('tmal', 16.72, 17.9); P('t0', 19.12, 20.0); P('t420', 22.28, 26.0); P('tzero', 24.08, 26.0); P('tnis', 24.88, 26.0); P('tinn', 31.28, 32.1);
  callout('cSyr', t > 7.4 && t < 9.6 ? rg(t, 7.4, 7.9) : 0, new THREE.Vector3(.1, .04, .1), 170, -280);
  callout('cCz', t > 11.2 && t < 13.6 ? rg(t, 11.2, 11.7) : 0, parts[5].position.clone(), -200, -300);
  callout('cWo', t > 26.2 && t < 28.7 ? rg(t, 26.2, 26.6) : 0, new THREE.Vector3(19.55, .2, 0), -10, -300);
  callout('cHe', t > 26.7 && t < 28.7 ? rg(t, 26.7, 27.1) : 0, new THREE.Vector3(19.85, .13, 0), 0, -420);
  callout('cOw', t > 27.3 && t < 28.7 ? rg(t, 27.3, 27.7) : 0, new THREE.Vector3(20.15, .1, 0), 0, -300);
  callout('cDe', t > 28.05 && t < 28.7 ? rg(t, 28.05, 28.4) : 0, new THREE.Vector3(20.45, .17, 0), 0, -420);
  const lbl = [['lMal', 28.76, 0], ['lWis', 29.36, 1], ['lCyt', 29.92, 2], ['lKok', 30.68, 3]]; lbl.forEach(([id, a, i]) => callout(id, t > a && t < 32.1 ? rg(t, a, a + .4) : 0, new THREE.Vector3(30 - .66 + i * .44, .85, 0), 0, -130 - (i % 2) * 90));
  const cta = rg(t, 32.1, 32.5); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(32.2); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 32.7 ? 1 : 0)));
  captions(t);
}
