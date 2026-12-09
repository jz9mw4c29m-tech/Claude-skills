// ================= KUBEK: bus stop, 6 am, -10 =================
seed = 4242;
const FOG = 0x7a7898; scene.background = new THREE.Color(FOG); scene.fog = new THREE.Fog(FOG, 9, 45);
const hemi = new THREE.HemisphereLight(0xc8d4ff, 0x5a5068, 1.35); scene.add(hemi);
const sunL = new THREE.DirectionalLight(0xffc8a0, .7); sunL.position.set(-6, 3, -10); scene.add(sunL);
const T = {};
T.snow = tex(32, 32, (g) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const r = rnd(); px(g, x, y, col(r < .6 ? 0xe8eef8 : r < .9 ? 0xd6e0f0 : 0xffffff)); } });
T.road = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x4a4a54, .08); for (let i = 0; i < 90; i++) px(g, rnd() * 32 | 0, rnd() * 32 | 0, col(0x8a8a9a)); for (let x = 0; x < 16; x++) px(g, x, 15, col(0xd8d8d8), 1, 2); for (let x = 0; x < 32; x++) { px(g, x, rnd() * 3 | 0, col(0xc8d0e0)); px(g, x, 31 - (rnd() * 3 | 0), col(0xc8d0e0)); } });
T.sky = tex(16, 64, (g) => { const st = [0xf6b080, 0xe8988a, 0xc88498, 0x9a78a4, 0x6e6aa2, 0x4a5490, 0x2e3a70, 0x1e2650]; for (let y = 0; y < 64; y++) for (let x = 0; x < 16; x++) { const f = (63 - y) / 63 * 7 + (((x + y) & 1) ? .3 : -.3); px(g, x, y, col(st[clamp(Math.round(f), 0, 7)])); } });
T.block = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x8a8494, .04); for (let y = 2; y < 32; y += 4) for (let x = 1; x < 32; x += 4) { const lit = rnd() < .3; px(g, x, y, col(lit ? 0xffd27a : 0x3a3a50), 2, 2); } for (let y = 0; y < 32; y += 8) px(g, 0, y, col(0x7a7484), 32, 1); });
T.led = (a, b, c = '#ffb020') => tex(128, 32, (g) => { px(g, 0, 0, '#0a0806', 128, 32); for (let y = 0; y < 32; y += 2) for (let x = 0; x < 128; x += 2) px(g, x, y, '#1a1208'); ptext(g, a, 4, 9, 15, c, 'left'); ptext(g, b, 124, 23, 15, c, 'right'); }, false);
const LED = [T.led('107 OSIEDLE', '06:00'), T.led('107 OSIEDLE', '+40 MIN', '#ff3a20'), T.led('107 OSIEDLE', '+55 MIN', '#ff3a20'), T.led('107 OSIEDLE', '+70 MIN', '#ff3a20'), T.led('107 OSIEDLE', '???', '#ff3a20')];
T.therm = tex(64, 32, (g) => { px(g, 0, 0, '#031a08', 64, 32); ptext(g, '-10°C', 32, 16, 22, '#3aff6a'); }, false);
T.lcd = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64); ptext(g, '68°C', 32, 32, 20, '#ffffff'); }, false);
T.ad = tex(32, 48, (g) => { noise(g, 0, 0, 32, 48, 0xe8d8a0, .03); px(g, 2, 2, col(0xd8402a), 28, 14); ptext(g, 'ZIMA', 16, 9, 8, '#fff'); ptext(g, 'NIE', 16, 24, 8, '#222'); ptext(g, 'MA', 16, 32, 8, '#222'); ptext(g, 'LITOŚCI', 16, 40, 7, '#222'); });
T.busSign = tex(16, 16, (g) => { px(g, 0, 0, '#1f4fbf', 16, 16); px(g, 1, 1, '#fff', 14, 14); px(g, 2, 2, '#1f4fbf', 12, 12); px(g, 4, 5, '#fff', 8, 5); px(g, 5, 6, '#1f4fbf', 6, 2); px(g, 5, 10, '#fff', 2, 2); px(g, 9, 10, '#fff', 2, 2); });
const M = {
  snow: lam({ map: T.snow }), road: lam({ map: T.road }), sky: basic({ map: T.sky, fog: false }), block: lam({ map: T.block }),
  black: lam({ color: 0x1c1c22 }), steel: lam({ color: 0x8a909a }), glass: ps1(new THREE.MeshLambertMaterial({ color: 0xbad4ff, transparent: true, opacity: .28, flatShading: true, depthWrite: false })),
  white: lam({ color: 0xf4f8ff }), trunk: lam({ color: 0x3a2e2a }), lampHead: basic({ color: 0xffe0a0 }), green: lam({ color: 0x2a6a3a }), red: lam({ color: 0xb8232b }),
  cup: lam({ color: 0xf4f0e8 }), sleeve: lam({ color: 0x8a5a34 }), lid: lam({ color: 0x2a2a2a }), coffeeIce: lam({ color: 0x4a2e22 }),
  ice: ps1(new THREE.MeshLambertMaterial({ color: 0xd8f4ff, transparent: true, opacity: 0, flatShading: true, depthWrite: false })),
  thermos: lam({ color: 0x141416 }), therBand: lam({ color: 0x9aa0aa }), led: basic({ map: LED[0] }), therm: basic({ map: T.therm }), lcd: basic({ map: T.lcd }), ad: basic({ map: T.ad }), bus: basic({ map: T.busSign }),
  steam: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5, depthWrite: false }), crossG: basic({ color: 0x2aff5a }),
};
// ---- world
const sky = new THREE.Mesh(new THREE.PlaneGeometry(160, 60), M.sky); sky.position.set(0, 14, -48); scene.add(sky);
const gnd = new THREE.Mesh(uvs(new THREE.PlaneGeometry(80, 80), 40, 40), M.snow); gnd.rotation.x = -Math.PI / 2; gnd.position.y = -.01; scene.add(gnd);
const road = new THREE.Mesh(uvs(new THREE.PlaneGeometry(80, 4), 20, 1), M.road); road.rotation.x = -Math.PI / 2; road.position.set(0, 0, 3.6); scene.add(road);
box(scene, 80, .14, .25, lam({ color: 0xa8acb8 }), 0, .07, 1.5); box(scene, 80, .1, .3, M.white, 0, .17, 1.45);
for (let i = 0; i < 5; i++) { const w = 6 + rnd() * 3, h = 8 + rnd() * 6; const b = new THREE.Mesh(uvs(new THREE.BoxGeometry(w, h, 3), w / 3, h / 3), M.block); b.position.set(-14 + i * 7.5, h / 2, -16 - rnd() * 6); scene.add(b); box(scene, w + .1, .3, 3.1, M.white, b.position.x, h + .15, b.position.z); }
function tree(x, z, s) { const g = grp(scene, x, 0, z); g.scale.setScalar(s); cyl(g, .08, .12, 2.2, 5, M.trunk, 0, 1.1, 0); for (let i = 0; i < 6; i++) { const b = grp(g, 0, 1.1 + i * .22, 0); b.rotation.set(0, i * 2.1, .9); box(b, .04, .7, .04, M.trunk, 0, .35, 0); box(b, .06, .4, .02, M.white, 0, .45, .03); } }
tree(-5.5, -2.5, 1.2); tree(6, -3, 1.0); tree(-9, -4, 1.3); tree(10, -1.5, 1.1); tree(-3.5, 6.5, 1.0);
// lamps
for (const x of [-4.2, 4.6]) { const g = grp(scene, x, 0, 1.2); cyl(g, .05, .07, 3.6, 6, M.black, 0, 1.8, 0); box(g, .7, .06, .08, M.black, -.3, 3.55, 0); box(g, .3, .1, .2, M.lampHead, -.6, 3.48, 0); const l = new THREE.PointLight(0xffc880, 4, 7, 1.5); l.position.set(x - .6, 3.2, 1.2); scene.add(l); }
// parked car under snow
{ const c = grp(scene, 5.6, 0, 3.0); box(c, 2.6, .55, 1.3, M.red, 0, .45, 0); box(c, 1.5, .45, 1.2, M.red, -.1, .95, 0); box(c, 1.52, .18, 1.22, M.white, -.1, 1.25, 0); box(c, 2.62, .1, 1.32, M.white, 0, .76, 0); for (const x of [-.85, .85]) for (const z of [-.62, .62]) { const w = cyl(c, .26, .26, .16, 8, M.black, x, .26, z); w.rotation.x = Math.PI / 2; } }
// pharmacy cross with thermometer
const pharm = grp(scene, -3.0, 0, -1.2); cyl(pharm, .05, .05, 2.6, 6, M.black, 0, 1.3, 0);
box(pharm, .6, .2, .08, M.crossG, 0, 2.75, 0); box(pharm, .2, .6, .08, M.crossG, 0, 2.75, 0); const thm = new THREE.Mesh(new THREE.PlaneGeometry(.6, .3), M.therm); thm.position.set(0, 2.25, .05); pharm.add(thm); box(pharm, .66, .36, .06, M.black, 0, 2.25, 0);
const gl = new THREE.PointLight(0x40ff70, 1.5, 3, 1.5); gl.position.set(-3, 2.6, -.8); scene.add(gl);
// trash bin + bus sign
{ const b = grp(scene, -1.9, 0, .7); cyl(b, .2, .18, .7, 8, M.green, 0, .35, 0); cyl(b, .22, .22, .06, 8, M.white, 0, .73, 0); }
{ const s = grp(scene, 2.1, 0, 1.05); cyl(s, .03, .03, 2.4, 5, M.steel, 0, 1.2, 0); const p = new THREE.Mesh(new THREE.PlaneGeometry(.45, .45), M.bus); p.position.set(0, 2.2, .03); s.add(p); }
// shelter
const sh = grp(scene, 0, 0, 0);
const roof = box(sh, 3.3, .1, 1.4, M.black, 0, 2.4, .1); const roofSnow = box(sh, 3.3, .1, 1.4, M.white, 0, 2.5, .1);
for (const x of [-1.6, 1.6]) for (const z of [-.5, .7]) box(sh, .06, 2.4, .06, M.black, x, 1.2, z);
const bg = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), M.glass); bg.position.set(0, 1.25, -.52); sh.add(bg);
for (const x of [-1.6, 1.6]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.0), M.glass); s.rotation.y = Math.PI / 2; s.position.set(x, 1.25, .1); sh.add(s); }
const ad = new THREE.Mesh(new THREE.PlaneGeometry(.75, 1.1), M.ad); ad.rotation.y = -Math.PI / 2; ad.position.set(1.57, 1.3, .1); sh.add(ad);
box(sh, 2.4, .08, .4, lam({ color: 0x6a4a30 }), 0, .45, -.25); for (const x of [-1, 1]) box(sh, .06, .45, .06, M.black, x, .22, -.25);
const led = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .35), M.led); led.position.set(.5, 2.12, .79); sh.add(led); box(sh, 1.48, .42, .06, M.black, .5, 2.12, .75);
// guy
const guy = person({ shirt: 0x2e5a3c, pants: 0x2a2f3a, beanie: 0xd8a02a, scarf: 0xb8232b, gloves: 0x222222, zip: true, skin: 0xf0c0a0, wide: 1.15 });
scene.add(guy.g);
const capSnow = box(guy.head, .38, .1, .36, M.white, 0, .49, 0); const shSnowL = box(guy.g, .22, .06, .3, M.white, -.24, 1.53, 0); const shSnowR = box(guy.g, .22, .06, .3, M.white, .24, 1.53, 0); const lapSnow = box(guy.g, .5, .06, .5, M.white, 0, .98, .3);
// cup (other) on bench
const cup = grp(scene, -.55, .49, -.2); const cupPiv = grp(cup, 0, 0, 0);
cyl(cupPiv, .07, .055, .18, 9, M.cup, 0, .09, 0); cyl(cupPiv, .073, .066, .07, 9, M.sleeve, 0, .09, 0); cyl(cupPiv, .075, .075, .02, 9, M.lid, 0, .19, 0);
const iceShell = cyl(cupPiv, .08, .065, .2, 9, M.ice, 0, .1, 0); const icicles = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; const c = new THREE.Mesh(new THREE.ConeGeometry(.01, .06, 4), lam({ color: 0xe0f6ff })); c.rotation.x = Math.PI; c.position.set(Math.cos(a) * .072, .16, Math.sin(a) * .072); cupPiv.add(c); icicles.push(c); }
const iceBlock = cyl(cupPiv, .062, .05, .17, 9, M.coffeeIce, 0, .09, 0); iceBlock.visible = false;
// thermos
const th = grp(scene, 0, 0, 0); cyl(th, .05, .05, .3, 10, M.thermos, 0, .15, 0); cyl(th, .051, .051, .02, 10, M.therBand, 0, .22, 0);
const thLid = grp(th, 0, .3, 0); cyl(thLid, .052, .052, .07, 10, M.thermos, 0, .035, 0); const lcd = new THREE.Mesh(new THREE.CircleGeometry(.045, 10), M.lcd); lcd.rotation.x = -Math.PI / 2; lcd.position.y = .071; thLid.add(lcd);
// particles
const puffs = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.035, .035, .035), M.steam.clone()); m.userData = { d: i / 24, x: rnd() - .5, z: rnd() - .5 }; scene.add(m); puffs.push(m); }
const sparks = []; for (let i = 0; i < 14; i++) { const p = box(scene, .015, .015, .015, basic({ color: 0xfff6c0 })); p.userData = { a: rnd() * 6.28, r: .1 + rnd() * .12, y: rnd() * .35, s: .5 + rnd() }; sparks.push(p); }
const SN = 700, sp = new Float32Array(SN * 3), sd = []; for (let i = 0; i < SN; i++) { sd.push([rnd() * 24 - 12, rnd() * 9, rnd() * 18 - 8, .4 + rnd() * .6, rnd() * 6]); }
const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const snowPts = new THREE.Points(sgeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false })); scene.add(snowPts);

function setCam(p, l, fov = 55) { camera.position.set(...p); camera.lookAt(...l); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); } }
function guySit(t) { resetPose(guy); guy.g.position.set(.3, -.31, -.15); guy.g.rotation.set(0, 0, 0); sit(guy); guy.shL.rotation.x = guy.shR.rotation.x = -.35; guy.elL.rotation.x = guy.elR.rotation.x = -.9; guy.shL.rotation.z = .15; guy.shR.rotation.z = -.15; guy.g.position.x += Math.sin(t * 45) * .006; }
const hp = new THREE.Vector3(), mp = new THREE.Vector3();
function puffAt(t, o, list, rate = 1, spread = .05, rise = .25, op = .55) {
  list.forEach(m => { const q = (t * rate * .9 + m.userData.d) % 1; m.visible = true; m.position.set(o.x + m.userData.x * spread + q * .02, o.y + q * rise, o.z + m.userData.z * spread + q * .05); m.scale.setScalar(.4 + q * 1.4); m.material.opacity = op * (1 - q); });
}
function renderAt(t) {
  // snow
  for (let i = 0; i < SN; i++) { const s = sd[i]; let y = s[1] - t * s[3] * .9; y = ((y % 9) + 9) % 9; sp[i * 3] = s[0] + Math.sin(t * .7 + s[4]) * .3 + t * .15; sp[i * 3 + 1] = y; sp[i * 3 + 2] = s[2]; }
  sgeo.attributes.position.needsUpdate = true;
  puffs.forEach(m => m.visible = false); sparks.forEach(p => p.visible = false);
  guySit(t); guy.setFace('tired'); guy.pom.position.y = .48;
  const lapse = rg(t, 21.0, 25.0); const pile = t > 21 ? lapse : 0;
  capSnow.visible = shSnowL.visible = shSnowR.visible = lapSnow.visible = pile > .02; capSnow.scale.y = .2 + pile * 2.5; capSnow.position.y = .45 + pile * .12; [shSnowL, shSnowR].forEach(s => { s.scale.y = .3 + pile * 2; }); lapSnow.scale.y = .2 + pile * 2;
  roofSnow.scale.y = 1 + pile * 4; roofSnow.position.y = 2.5 + pile * .2;
  M.led.map = t < 5.4 ? LED[0] : t < 21.5 ? LED[1] : t < 23 ? LED[2] : t < 24.5 ? LED[3] : LED[4];
  led.visible = true; led.scale.setScalar(1 + (t > 5.4 && t < 7 ? .06 * Math.abs(Math.sin(t * 9)) : 0));
  th.visible = false; iceBlock.visible = false; cupPiv.rotation.set(0, 0, 0); cup.visible = true;
  const breath = () => { guy.head.updateMatrixWorld(true); mp.set(0, -.09, .2); guy.face.localToWorld(mp); puffAt(t, mp, puffs.slice(0, 8), 1.2, .02, .15, .45); };
  // thermos placement helper
  const holdTh = (tilt = 0) => { th.visible = true; guy.g.updateMatrixWorld(true); guy.handR.getWorldPosition(hp); th.position.set(hp.x, hp.y - .08, hp.z + .04); th.rotation.set(tilt, 0, 0); };
  if (t < 1.45) { const k = t / 1.45; setCam([lerp(-3.5, -2.8, k), 2.2, lerp(8.5, 7.6, k)], [0, 1.4, -1], 55); breath(); }
  else if (t < 2.7) { const k = rg(t, 1.45, 2.7); setCam([lerp(1.8, 1.5, k), 1.4, lerp(3.4, 3.0, k)], [.2, 1.0, -.1], 52); breath(); }
  else if (t < 4.2) { const k = rg(t, 2.7, 4.2); setCam([-3.0 + .05, lerp(2.0, 2.15, k), lerp(.4, -.3, k)], [-3.0, 2.4, -1.2], 50); }
  else if (t < 7.0) { const k = rg(t, 4.2, 7.0); setCam([lerp(.2, .35, k), 1.75, lerp(2.4, 1.9, k)], [.5, 2.1, .7], 55); }
  else if (t < 8.6) { // facepalm
    const k = smooth(7.0, 7.4, t); guy.shL.rotation.x = lerp(-.35, -1.35, k); guy.elL.rotation.x = lerp(-.9, -1.75, k); guy.head.rotation.x = .35 * k; guy.setFace('tired');
    setCam([.75, 1.25, 1.55], [.3, 1.15, -.1], 50); breath();
  } else if (t < 13.9) { // regular cup freezes
    const fr = rg(t, 10.6, 12.3); M.ice.opacity = .75 * fr; icicles.forEach((c, i) => c.scale.setScalar(.01 + fr * (.7 + .3 * Math.sin(i)))); M.cup.color.setHex(fr > .5 ? 0xe4f2ff : 0xf4f0e8);
    if (t < 10.8) { cup.updateMatrixWorld(true); mp.set(-.55, .7, -.2); puffAt(t, mp, puffs, 1, .04, .18 * (1 - rg(t, 9.6, 10.8)) + .05, .5 * (1 - rg(t, 9.8, 10.8))); }
    const tip = smooth(12.8, 13.1, t); cupPiv.rotation.z = tip * 1.5; if (t > 13.0) { iceBlock.visible = true; iceBlock.position.y = .09 + smooth(13.0, 13.15, t) * .15; }
    const k = rg(t, 8.6, 13.9); setCam([-.55 + lerp(.35, .22, k), .72, -.2 + lerp(.5, .38, k)], [-.55, .58, -.2], 50);
    if (t > 13.1 && t < 13.35) { camera.position.x += (rnd() - .5) * .01; }
  } else if (t < 15.5) { // pulls out the thermos
    const up = smooth(14.0, 14.7, t); guy.shR.rotation.x = lerp(-.35, -1.1, up); guy.elR.rotation.x = lerp(-.9, -.6, up); guy.setFace(up > .5 ? 'happy' : 'tired'); holdTh();
    sparks.forEach(p => { if (t < 14.6) return; p.visible = true; const a = p.userData.a + t * p.userData.s * 2; p.position.set(th.position.x + Math.cos(a) * p.userData.r, th.position.y + p.userData.y, th.position.z + Math.sin(a) * p.userData.r); p.scale.setScalar(.5 + .5 * Math.sin(t * 9 + a)); });
    const k = rg(t, 13.9, 15.5); setCam([lerp(1.2, .75, k), 1.3, lerp(2.0, 1.4, k)], [.45, 1.15, .2], 50); breath();
  } else if (t < 18.5) { // LCD close-up
    guy.shR.rotation.x = -1.1; guy.elR.rotation.x = -.6; guy.setFace('happy'); holdTh();
    const k = rg(t, 15.5, 18.5); const c = th.position; setCam([c.x + lerp(.25, .12, k), c.y + .5 - k * .05, c.z + lerp(.32, .2, k)], [c.x, c.y + .33, c.z], 45);
    lcd.scale.setScalar(1 + .12 * Math.max(0, Math.sin((t - 17.5) * 9)) * (t > 17.5 && t < 18.2 ? 1 : 0));
  } else if (t < 21.0) { // sip
    const s = smooth(18.6, 19.2, t) * (1 - smooth(20.3, 20.7, t)); guy.shR.rotation.x = lerp(-1.1, -1.25, s); guy.elR.rotation.x = lerp(-.6, -1.55, s); holdTh(-1.0 * s); guy.setFace(s > .6 ? 'sip' : 'happy');
    thLid.visible = false; mp.set(th.position.x, th.position.y + .3, th.position.z); puffAt(t, mp, puffs.slice(0, 10), 1.4, .03, .25, .5);
    setCam([.9, 1.45, 1.45], [.35, 1.3, .0], 48);
  } else { // time-lapse + CTA
    guy.shR.rotation.x = -1.1; guy.elR.rotation.x = -.6; guy.setFace('happy'); thLid.visible = false; holdTh(); mp.set(th.position.x, th.position.y + .3, th.position.z); puffAt(t, mp, puffs.slice(0, 10), 1.4, .03, .25, .5);
    guy.head.rotation.z = Math.sin(t * 2) * .05;
    const k = rg(t, 21.0, 33); setCam([lerp(1.6, 2.2, k), lerp(1.5, 1.9, k), lerp(3.3, 4.2, k)], [.3, 1.2, -.1], 55);
  }
  thLid.visible = !(t > 18.5);
  // sky brightens in the time-lapse
  hemi.intensity = 1.35 + pile * .5;
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  // overlays
  const cta = rg(t, 25.3, 25.7); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const pop = (a) => eo(rg(t, a, a + .25));
  show('promo', pop(25.9), 0, (.7 + .3 * pop(25.9)) * (1 + .04 * Math.sin(t * 10)));
  show('grosze', t < 28.7 ? pop(27.4) : 0, 0, .7 + .3 * pop(27.4));
  show('kupon', pop(28.7), 0, .7 + .3 * pop(28.7));
  const c2 = pop(30.1); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 30.6 ? 1 : 0)));
  captions(t);
}
