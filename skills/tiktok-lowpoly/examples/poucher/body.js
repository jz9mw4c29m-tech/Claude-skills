// ================= POUCHER (low-poly): LAN finals at 3 am =================
seed = 4242;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x05040c); scene.fog = new THREE.Fog(0x05040c, 5, 14);
const hemi = new THREE.HemisphereLight(0x8a7ad8, 0x100818, .55); scene.add(hemi);
const keyL = new THREE.SpotLight(0xfff0e0, 9, 9, .5, .5, 1.2); keyL.position.set(.8, 4.2, 1.6); keyL.target.position.set(0, .8, .2); scene.add(keyL, keyL.target);
keyL.castShadow = true; keyL.shadow.mapSize.set(512, 512); keyL.shadow.bias = -.002;
const magL = new THREE.PointLight(0xff2aa8, 3, 7, 1.4); magL.position.set(-2.4, 2.2, -1.2); scene.add(magL);
const cyaL = new THREE.PointLight(0x2ad8ff, 3, 7, 1.4); cyaL.position.set(2.4, 2.2, -1.2); scene.add(cyaL);
const monL = new THREE.PointLight(0x6ab8ff, 1.6, 1.6, 1.5); monL.position.set(0, 1.05, .45); scene.add(monL);
const heroL = new THREE.PointLight(0x7affc8, 0, 2.2, 1.3); scene.add(heroL);
const iceL = new THREE.PointLight(0x9ae8ff, 0, 1.4, 1.2); scene.add(iceL);
const T = {};
T.floor = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x1a1a24, .1); px(g, 0, 0, '#26263a', 16, 1); px(g, 0, 0, '#26263a', 1, 16); });
T.stage = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x141420, .06); px(g, 0, 15, '#000', 16, 1); });
T.led = (top, big, bigC, sub) => tex(160, 90, (g) => {
  for (let y = 0; y < 90; y++) px(g, 0, y, col(0x14082a, 1 + y / 120), 160, 1);
  for (let i = 0; i < 14; i++) px(g, rnd() * 160 | 0, rnd() * 50 | 0, '#3a2a6a', 2, 2);
  px(g, 0, 0, '#ff2aa8', 160, 3); px(g, 0, 87, '#2ad8ff', 160, 3);
  ptext(g, top, 80, 16, 13, '#ffffff'); ptext(g, big, 80, 50, 34, bigC); ptext(g, sub, 80, 76, 10, '#2ad8ff');
  for (let x = 0; x < 160; x += 2) for (let y = 0; y < 90; y += 2) px(g, x, y, 'rgba(0,0,0,.25)');
}, false);
const LED = { final: T.led('FINAŁ TURNIEJU', '03:00', '#ffd400', 'MAPA 3 / 3'), score: T.led('WYNIK', '0 : 16', '#ff3a3a', 'GG'), team: T.led('TEAM 404', 'VS', '#ffffff', 'TEAM TOSTER'), } ;
T.game = (k) => tex(64, 40, (g) => { for (let y = 0; y < 40; y++) px(g, 0, y, col(y < 18 ? 0x6a9ad8 : 0x8a6a3a, 1 - Math.abs(y - 18) / 50), 64, 1);
  px(g, 8, 10, '#5a5a6a', 10, 12); px(g, 40, 6, '#4a4a5a', 14, 16); px(g, 22, 14, '#6a6a7a', 8, 6); if (k) px(g, 44, 12, '#d83a3a', 3, 6);
  px(g, 31, 19, '#3aff6a', 3, 1); px(g, 32, 18, '#3aff6a', 1, 3); px(g, 48, 34, '#fff', 12, 2); px(g, 4, 34, '#d83a3a', 14, 2); }, false);
const GAME = [T.game(0), T.game(1)];
T.bsod = tex(64, 40, (g) => { px(g, 0, 0, '#1a3ad8', 64, 40); ptext(g, ':(', 14, 14, 14, '#fff'); px(g, 6, 26, '#cfd8ff', 40, 2); px(g, 6, 31, '#cfd8ff', 30, 2); }, false);
T.kb = (ph, dead) => tex(64, 20, (g) => { px(g, 0, 0, '#0a0a10', 64, 20);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) { const hue = ((c * 24 + r * 30 + ph * 45) % 360); const w = r === 3 && c > 4 && c < 10 ? 0 : 3;
    if (r === 3 && c === 5) px(g, 2 + c * 4, 2 + r * 4.5 | 0, dead ? '#2a2420' : `hsl(${hue},90%,55%)`, 19, 3); else if (w) px(g, 2 + c * 4, 2 + r * 4.5 | 0, dead ? (rnd() < .3 ? '#4a2a14' : '#26221e') : `hsl(${hue},90%,${55 + (c % 2) * 8}%)`, 3, 3); } }, false);
const KB = []; for (let i = 0; i < 8; i++) KB.push(T.kb(i, 0)); const KBD = T.kb(0, 1);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64);
  g.fillStyle = '#18d88a'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#060a08'; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.fill();
  for (let i = 0; i < 18; i++) { const a = rnd() * 6.28, r = 18 + rnd() * 8; px(g, 32 + Math.cos(a) * r | 0, 32 + Math.sin(a) * r | 0, '#2affb0'); }
  px(g, 44, 14, '#1a8a4a', 6, 3); px(g, 46, 12, '#1a8a4a', 3, 7); px(g, 12, 40, '#1a8a4a', 5, 3);
  ptext(g, 'ML', 32, 15, 11, '#ffffff'); ptext(g, 'POUCHER', 32, 28, 10, '#d8fff0'); ptext(g, 'MINT', 32, 37, 8, '#2affa0');
  px(g, 21, 42, '#6a3ad8', 22, 6); ptext(g, 'LIGHT', 32, 45, 6, '#ffffff'); px(g, 22, 50, '#1a6a4a', 20, 6); ptext(g, '111', 32, 53, 6, '#ffffff'); }, false);
T.jersey = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x14141e, .05); px(g, 0, 10, '#ff2aa8', 32, 2); px(g, 0, 13, '#2ad8ff', 32, 1); ptext(g, '404', 16, 22, 10, '#ffd400'); }, false);
T.crowd = tex(64, 16, (g) => { px(g, 0, 0, '#000', 64, 16); for (let x = 0; x < 64; x += 3) { const h = 6 + (rnd() * 5 | 0); px(g, x, 16 - h, '#0c0a14', 3, h); px(g, x + 1, 15 - h, '#0c0a14', 1, 1); if (rnd() < .25) px(g, x + 1, 14 - h - (rnd() * 3 | 0), '#ffffff'); } }, true);
const M = {
  floor: lam({ map: T.floor }), stage: lam({ map: T.stage }), truss: lam({ color: 0x3a3a46 }), led: basic({ map: LED.final }), black: lam({ color: 0x0c0c12 }), desk: lam({ color: 0x1a1a22 }), deskE: basic({ color: 0xff2aa8 }),
  mon: lam({ color: 0x101014 }), scr: basic({ map: GAME[0] }), kb: basic({ map: KB[0] }), mouse: lam({ color: 0x15151c }), pad: lam({ color: 0x24102a }), chair: lam({ color: 0x1a1a24 }), chairA: lam({ color: 0xff2aa8 }),
  lid: lam({ map: T.lid }), tin: lam({ color: 0x0b0b0b }), tinIn: lam({ color: 0x1a1a1a }), pouch: lam({ color: 0xf4f6f0 }), mug: lam({ color: 0xf0f0f0 }), coffee: lam({ color: 0x3a1e0c }), spill: basic({ color: 0x3a1e0c }),
  head: lam({ color: 0x22222a }), cup: lam({ color: 0xff2aa8 }), jersey: lam({ map: T.jersey }), stache: lam({ color: 0x3a2214 }), ice: basic({ color: 0xd8f6ff }), crowd: basic({ map: T.crowd }),
  beam: new THREE.MeshBasicMaterial({ color: 0xff6ad8, transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
  beam2: new THREE.MeshBasicMaterial({ color: 0x6ae8ff, transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
  smoke: new THREE.MeshBasicMaterial({ color: 0x8a8a8a, transparent: true, opacity: .6, depthWrite: false }), vapor: new THREE.MeshBasicMaterial({ color: 0xe8fbff, transparent: true, opacity: .5, depthWrite: false }),
  phone: basic({ color: 0xeef4ff }),
};
// ---- arena
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(20, 20), 10, 10), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -.6, 4); scene.add(fl);
box(scene, 8, .6, 5, M.stage, 0, -.3, -1).material = M.stage; const lip = box(scene, 8, .04, .04, basic({ color: 0x2ad8ff }), 0, -.02, 1.52);
const ledG = grp(scene, 0, 2.3, -3.4); const ledS = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.15), M.led); ledG.add(ledS); box(ledG, 5.8, 3.35, .1, M.black, 0, 0, -.06);
for (const s of [-1, 1]) { box(scene, .12, 4.4, .12, M.truss, s * 3.4, 1.6, -2.2); }
box(scene, 7, .12, .12, M.truss, 0, 3.8, -2.2); box(scene, 7, .12, .12, M.truss, 0, 3.8, .6); for (const s of [-1, 1]) box(scene, .12, .12, 2.8, M.truss, s * 3.4, 3.8, -.8);
const beams = []; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(.7, 4.2, 10, 1, true), i % 2 ? M.beam : M.beam2); b.geometry.translate(0, -2.1, 0); b.position.set(-2.5 + i, 3.75, i < 3 ? -2.2 : .6); scene.add(b); b.userData = { p: i * 1.3 }; beams.push(b); cyl(scene, .1, .12, .18, 6, M.truss, b.position.x, 3.68, b.position.z); }
const crowd = new THREE.Mesh(uvs(new THREE.PlaneGeometry(12, 1.6), 3, 1), M.crowd); crowd.position.set(0, .2, 3.8); crowd.rotation.y = Math.PI; scene.add(crowd);
const crowd2 = new THREE.Mesh(uvs(new THREE.PlaneGeometry(12, 1.6), 3, 1), M.crowd); crowd2.position.set(0, .5, 5.0); crowd2.rotation.y = Math.PI; scene.add(crowd2);
const phones = []; for (let i = 0; i < 14; i++) { const p = box(scene, .05, .08, .01, M.phone, -4 + rnd() * 8, .9 + rnd() * .5, 3.3 + rnd() * 1.2); p.userData = { o: rnd() * 6 }; phones.push(p); }
// ---- player booths
function booth(x) { const b = grp(scene, x, 0, 0); box(b, 1.5, .05, .7, M.desk, 0, .74, .4); box(b, 1.5, .02, .02, M.deskE, 0, .74, .755); for (const s of [-1, 1]) box(b, .05, .72, .6, M.desk, s * .7, .36, .4);
  box(b, .9, .01, .35, M.pad, 0, .77, .28); const m = grp(b, 0, .77, .62); box(m, .2, .02, .14, M.mon, 0, .01, 0); box(m, .04, .22, .04, M.mon, 0, .12, 0); box(m, .62, .38, .04, M.mon, 0, .38, 0);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(.58, .34), M.scr); s.rotation.y = Math.PI; s.position.set(0, .38, -.025); m.add(s);
  const kb = grp(b, -.05, .78, .3); box(kb, .44, .025, .15, M.mon, 0, 0, 0); const kt = new THREE.Mesh(new THREE.PlaneGeometry(.42, .13), M.kb); kt.rotation.x = -Math.PI / 2; kt.position.y = .014; kb.add(kt);
  box(b, .06, .03, .1, M.mouse, .32, .79, .3);
  const ch = grp(b, 0, 0, -.12); box(ch, .5, .08, .5, M.chair, 0, .46, 0); box(ch, .5, .8, .08, M.chair, 0, .9, -.25); box(ch, .08, .6, .085, M.chairA, -.15, .95, -.255); box(ch, .08, .6, .085, M.chairA, .15, .95, -.255); cyl(ch, .03, .03, .4, 5, M.truss, 0, .22, 0);
  return { g: b, kb, kt, mon: m, ch }; }
const B1 = booth(0), B2 = booth(2.3), B0 = booth(-2.3); B2.g.rotation.y = -.15; B0.g.rotation.y = .15;
// ---- people
const gamer = person({ shirt: 0x14141e, pants: 0x1a1a24, hair: 0x2a160c, skin: 0xe8b48a }); scene.add(gamer.g);
gamer.torso.material = [M.jersey, M.jersey, M.jersey, M.jersey, M.jersey, M.jersey];
const hs = grp(gamer.head); box(hs, .38, .04, .08, M.head, 0, .4, 0); for (const s of [-1, 1]) { box(hs, .06, .14, .14, M.head, s * .19, .19, 0); box(hs, .02, .1, .1, M.cup, s * .222, .19, 0); }
const mic = box(hs, .02, .02, .16, M.head, -.17, .08, .1); mic.rotation.y = .5;
const stache = grp(gamer.head, 0, .118, .158); box(stache, .16, .03, .02, M.stache, 0, 0, 0); box(stache, .04, .04, .02, M.stache, -.08, -.015, 0); box(stache, .04, .04, .02, M.stache, .08, -.015, 0);
const icicles = []; for (let i = 0; i < 5; i++) { const c = box(stache, .014, .05, .014, M.ice, -.07 + i * .035, -.04, .005); c.geometry.translate(0, -.0, 0); icicles.push(c); }
const bulge = box(gamer.head, .1, .04, .02, lam({ color: 0xe8b48a }), 0, .15, .155);
const pocket = box(gamer.g, .17, .15, .015, lam({ color: 0x2a2a3a }), .12, .74, .14);
const rival = person({ shirt: 0x2a6ad8, pants: 0x1a1a24, hair: 0xd8b84a, skin: 0xf0c8a0 }); scene.add(rival.g); const rv = grp(rival.head); box(rv, .38, .04, .08, M.head, 0, .4, 0); for (const s of [-1, 1]) box(rv, .06, .14, .14, M.head, s * .19, .19, 0);
const third = person({ shirt: 0x14141e, pants: 0x1a1a24, hair: 0x101010, skin: 0xc08a6a }); scene.add(third.g); third.torso.material = gamer.torso.material;
// ---- props
const tin = grp(scene); const tinBody = cyl(tin, .06, .06, .026, 18, M.tin, 0, .013, 0); const lidG = grp(tin, 0, .026, -.06); const lidB = cyl(lidG, .062, .062, .012, 18, M.tin, 0, .006, .06);
const lidF = new THREE.Mesh(new THREE.CircleGeometry(.062, 18), M.lid); lidF.rotation.x = -Math.PI / 2; lidF.position.set(0, .0125, .06); lidG.add(lidF);
const inner = cyl(tin, .055, .055, .003, 18, M.tinIn, 0, .024, 0); const tinPouches = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = i ? .033 : 0; const p = box(tin, .03, .008, .018, M.pouch, Math.cos(a) * r, .026, Math.sin(a) * r); p.rotation.y = a; tinPouches.push(p); }
const pouch = box(scene, .03, .008, .018, M.pouch);
const mug = grp(scene); cyl(mug, .045, .04, .1, 10, M.mug, 0, .05, 0); box(mug, .015, .05, .03, M.mug, .052, .05, 0); cyl(mug, .042, .042, .005, 10, M.coffee, 0, .095, 0);
const spill = new THREE.Mesh(new THREE.CircleGeometry(.2, 10), M.spill); spill.rotation.x = -Math.PI / 2; scene.add(spill);
const drops = []; for (let i = 0; i < 10; i++) { const d = box(scene, .015, .015, .015, M.spill); d.userData = { vx: (rnd() - .5) * .8, vy: .4 + rnd() * .8, vz: (rnd() - .2) * .5 }; drops.push(d); }
const smoke = []; for (let i = 0; i < 10; i++) { const s = box(scene, .05, .05, .05, M.smoke.clone()); s.userData = { o: i / 10, x: (rnd() - .5) * .3 }; smoke.push(s); }
const vapor = []; for (let i = 0; i < 6; i++) { const s = box(scene, .03, .03, .03, M.vapor.clone()); s.userData = { o: i / 6 }; vapor.push(s); }
const spk = sparkleSet(16, 0xffa83a); const frost = sparkleSet(22, 0xd8f6ff); const glow = sparkleSet(14, 0x7affc8);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial'; o.castShadow = lit; o.receiveShadow = lit; } });
fl.receiveShadow = true;
// ---- helpers
function seat(P, x, z, ry = 0) { resetPose(P); P.g.position.set(x, -.38 + .0, z); P.g.rotation.set(0, ry, 0); sit(P); P.shL.rotation.x = P.shR.rotation.x = -1.05; P.elL.rotation.x = P.elR.rotation.x = -.35; P.shL.rotation.z = .12; P.shR.rotation.z = -.12; }
function typing(P, t, sp = 1) { P.elL.rotation.x = -.35 + Math.sin(t * 22 * sp) * .06; P.elR.rotation.x = -.35 + Math.sin(t * 19 * sp + 1) * .08; P.shR.rotation.y = Math.sin(t * 3) * .1; }

function renderAt(t) {
  seed = 7;
  const flash = t > 2.36 && t < 7.4; $('c').style.filter = flash ? 'sepia(.85) contrast(1.15) brightness(.9)' : 'none';
  // ambience
  beams.forEach((b, i) => { b.rotation.z = Math.sin(t * .8 + b.userData.p) * .45; b.rotation.x = Math.cos(t * .6 + b.userData.p) * .25; });
  magL.intensity = 2.4 + Math.sin(t * 2.1) * .8; cyaL.intensity = 2.4 + Math.cos(t * 1.7) * .8;
  phones.forEach(p => p.visible = Math.sin(t * 1.5 + p.userData.o) > -.4);
  seat(gamer, 0, -.12); seat(rival, 2.3, -.12, -.15); seat(third, -2.3, -.12, .15); typing(rival, t, 1.2); typing(third, t, .9); typing(gamer, t);
  gamer.setFace('n'); rival.setFace('n'); third.setFace('meh'); gamer.head.rotation.set(0, 0, 0);
  M.scr.map = GAME[(t * 3 | 0) % 2]; M.kb.map = KB[(t * 6 | 0) % 8]; M.led.map = LED.final;
  tin.visible = false; tin.scale.setScalar(1); lidG.rotation.x = 0; pouch.visible = false; mug.visible = false; spill.visible = false; drops.forEach(d => d.visible = false); smoke.forEach(s => s.visible = false); vapor.forEach(s => s.visible = false);
  [spk, frost, glow].forEach(a => a.forEach(p => p.visible = false)); heroL.intensity = 0; iceL.intensity = 0; bulge.visible = false; icicles.forEach(c => c.scale.y = .001); M.stache.color.set(0x3a2214); 
  B1.g.position.y = 0; B1.mon.visible = true; pocket.visible = false; let shake = 0;

  if (t < 2.36) { // arena reveal: crane down from the crowd to the finalist
    const k = eio(rg(t, 0, 2.36)); setCam([lerp(-1.6, .55, k), lerp(2.9, 1.45, k), lerp(5.2, 1.55, k)], [lerp(0, 0, k), lerp(1.8, 1.1, k), lerp(-2, 0, k)], 55);
    M.led.map = t < 1.2 ? LED.team : LED.final;
  } else if (t < 7.4) { // FLASHBACK: coffee meets keyboard
    mug.visible = t < 4.9; const tip = smooth(4.1, 4.6, t);
    mug.position.set(lerp(.32, .14, tip), .79 + tip * .02, .34 - tip * .04); mug.rotation.set(0, 0, tip * 1.6);
    if (t > 3.9 && t < 4.6) { gamer.shR.rotation.z = -.12 - Math.sin(rg(t, 3.9, 4.6) * Math.PI) * .9; gamer.setFace('angry'); }
    if (t > 4.45) { spill.visible = true; const s = eo(rg(t, 4.45, 5.4)); spill.scale.setScalar(.2 + s); spill.position.set(0, .797, .3); M.kb.map = t > 5.5 ? KBD : KB[(t * 6 | 0) % 8];
      drops.forEach(d => { const dt = t - 4.5; if (dt > 0 && dt < .7) { d.visible = true; d.position.set(.1 + d.userData.vx * dt, .8 + d.userData.vy * dt - 4 * dt * dt, .3 + d.userData.vz * dt); } }); }
    if (t > 5.5) { gamer.setFace('shock'); sparkle(spk, t * 3, -.05, .78, .3, .35); spk.forEach(p => p.visible = Math.sin(t * 40 + p.userData.a * 9) > .2 && t < 6.8);
      smoke.forEach(s => { const ph = (t * .6 + s.userData.o) % 1; s.visible = true; s.position.set(-.05 + s.userData.x + Math.sin(ph * 5) * .05, .8 + ph * .7, .3); s.material.opacity = .55 * (1 - ph); s.scale.setScalar(.6 + ph * 2); });
      M.scr.map = T.bsod; gamer.shL.rotation.x = gamer.shR.rotation.x = -1.9; gamer.elL.rotation.x = gamer.elR.rotation.x = -1.2; gamer.shL.rotation.z = .5; gamer.shR.rotation.z = -.5; }
    shake = t > 4.5 && t < 4.8 ? .01 : t > 5.5 && t < 5.8 ? .012 : 0;
    const k = rg(t, 2.36, 7.4); setCam([lerp(.95, .85, k), lerp(1.15, 1.2, k), lerp(-.05, .05, k)], [0, .86, .38], 52);
  } else if (t < 9.3) { // today: Poucher slides in, hero light
    const a = eo(rg(t, 7.5, 8.3)); tin.visible = true; tin.position.set(lerp(.9, .5, a), .785, .42); tin.rotation.y = (1 - a) * 3; B1.mon.visible = false;
    heroL.intensity = 2.2; heroL.position.set(.5, 1.05, .65); sparkle(glow, t, .5, .8, .42, .22);
    const k = eio(rg(t, 7.4, 9.3)); setCam([lerp(.95, .62, k), lerp(.98, .92, k), lerp(.85, .72, k)], [.5, .8, .42], 48);
  } else if (t < 15.6) { // lid opens, one pouch rises — 66,6 mg, 0 nicotine, 0 tobacco
    tin.visible = true; tin.position.set(.5, .785, .42); tin.rotation.y = 0; B1.mon.visible = false; lidG.rotation.x = -1.9 * eo(rg(t, 9.3, 9.8));
    pouch.visible = t > 9.6; const r = eo(rg(t, 9.6, 10.4)); tinPouches[0].visible = !pouch.visible; pouch.position.set(.5, .812 + r * .13, .42); pouch.rotation.set(Math.sin(t * 1.3) * .4, t * 1.2, Math.cos(t) * .3); pouch.scale.setScalar(1 + r * .6);
    heroL.intensity = 2.4; heroL.position.set(.5, 1.1, .7); sparkle(glow, t, .5, .86, .42, .25);
    const k = rg(t, 9.3, 15.6); const a = lerp(-.2, .9, eio(k)); setCam([.5 + Math.sin(a) * .4, lerp(1.02, 1.08, k), .42 + Math.cos(a) * .4], [.5, .9, .42], 46);
  } else if (t < 17.0) { // into the lip
    tin.visible = true; tin.position.set(.5, .785, .42); lidG.rotation.x = -1.9; tinPouches[0].visible = false;
    const s = smooth(15.6, 16.4, t); gamer.shR.rotation.x = lerp(-1.05, -1.5, s); gamer.elR.rotation.x = lerp(-.35, -1.5, s); gamer.shR.rotation.z = lerp(-.12, .45, s); gamer.elR.rotation.x += 0;
    const q = smooth(15.6, 16.45, t); pouch.visible = t < 16.5; pouch.scale.setScalar(1.3); pouch.position.set(lerp(.5, .02, q), lerp(.82, 1.25, q) + Math.sin(q * Math.PI) * .12, lerp(.42, .07, q)); pouch.rotation.set(0, q * 3, q);
    B1.mon.visible = false; bulge.visible = t > 16.6; gamer.setFace(t > 16.6 ? 'n' : 'n'); gamer.head.rotation.x = -.08;
    const k = rg(t, 15.6, 17.0); setCam([lerp(.55, .45, k), 1.4, lerp(1.0, .9, k)], [.05, 1.2, 0], 48);
  } else if (t < 18.2) { // rage-tapping — nothing spills
    tin.visible = true; B1.mon.visible = false; tin.position.set(.5, .785 + Math.abs(Math.sin(t * 30)) * .012, .42); lidG.rotation.x = 0; bulge.visible = true; typing(gamer, t, 2.2); gamer.setFace('angry');
    B1.g.position.y = Math.abs(Math.sin(t * 30)) * .006; shake = .006;
    const k = rg(t, 17.0, 18.2); setCam([lerp(1.2, 1.1, k), lerp(1.15, 1.1, k), lerp(1.3, 1.2, k)], [.25, .9, .3], 52);
  } else if (t < 21.95) { // mint frost on the moustache
    bulge.visible = true; const f = smooth(18.6, 20.0, t); iceL.intensity = .8 * f; iceL.position.set(.15, 1.4, .5); hemi.intensity = .55;
    M.stache.color.lerpColors(new THREE.Color(0x3a2214), new THREE.Color(0xe8fbff), smooth(20.2, 21.0, t)); icicles.forEach((c, i) => c.scale.y = .001 + eo(rg(t, 20.5 + i * .12, 21.0 + i * .12)));
    sparkle(frost, t * .6, 0, 1.22, .1, .35 * (.3 + f)); frost.forEach(p => p.visible = f > .05);
    vapor.forEach(s => { const ph = (t * .9 + s.userData.o) % 1; s.visible = f > .3; s.position.set(Math.sin(ph * 4) * .03, 1.28 - ph * .05, .08 + ph * .3); s.material.opacity = .45 * (1 - ph); s.scale.setScalar(.6 + ph * 2.4); });
    gamer.setFace(t < 20.1 ? 'n' : t < 21.0 ? 'shock' : 'happy'); gamer.shL.rotation.x = gamer.shR.rotation.x = -1.05;
    B1.mon.visible = false; const k = rg(t, 18.2, 21.95); setCam([lerp(.18, .08, k), lerp(1.42, 1.36, k), lerp(1.35, 1.0, eio(k))], [0, lerp(1.34, 1.3, k), 0], 44);
  } else if (t < 24.8) { // score: still losing
    bulge.visible = true; M.stache.color.set(0xe8fbff); icicles.forEach(c => c.scale.y = 1); M.led.map = t > 22.3 ? LED.score : LED.final;
    rival.shL.rotation.x = rival.shR.rotation.x = t > 22.6 ? -2.9 : -1.05; rival.elL.rotation.x = rival.elR.rotation.x = 0; if (t > 22.6) rival.setFace('happy');
    if (t < 23.4) { const k = rg(t, 21.95, 23.4); setCam([lerp(.6, .9, k), lerp(1.4, 1.9, k), 2.6], [0, 2.1, -3.4], 50); }
    else { gamer.setFace(t < 24.2 ? 'meh' : 'happy'); gamer.head.rotation.z = .12; const k = rg(t, 23.4, 24.8); setCam([lerp(-.4, -.35, k), 1.5, lerp(1.4, 1.25, k)], [0, 1.4, 0], 50); }
  } else if (t < 26.0) { // ...but the keyboard lives
    bulge.visible = true; M.stache.color.set(0xe8fbff); icicles.forEach(c => c.scale.y = 1); M.kb.map = KB[(t * 10 | 0) % 8]; sparkle(spk, t, -.05, .78, .3, .3); spk.forEach(p => p.material.color.set(0xffffff));
    const k = rg(t, 24.8, 26.0); setCam([lerp(-.25, .2, k), lerp(.98, .95, k), .62], [-.05, .78, .3], 46);
  } else if (t < 28.8) { // 20 pouches, stands up, into the jeans pocket
    bulge.visible = true; M.stache.color.set(0xe8fbff); icicles.forEach(c => c.scale.y = 1); spk.forEach(p => p.material.color.set(0xffa83a));
    resetPose(gamer); gamer.g.position.set(.98, 0, .45); gamer.g.rotation.set(0, -.35, 0); pocket.visible = true; gamer.setFace('happy'); gamer.shL.rotation.z = .1;
    tin.visible = true; lidG.rotation.x = 0; const s = smooth(26.0, 26.5, t), s2 = smooth(27.7, 28.35, t);
    gamer.shR.rotation.x = lerp(-1.1, -.25, s2); gamer.elR.rotation.x = lerp(-1.3, -.2, s2); gamer.shR.rotation.z = lerp(.25, -.05, s2); gamer.head.rotation.x = .25 * s2;
    gamer.g.updateMatrixWorld(true); const hp = handPos(gamer, 'R'); const pk = new THREE.Vector3(.12, .74, .118).applyMatrix4(gamer.g.matrixWorld);
    const tp = hp.clone().lerp(pk, s2); tin.position.set(tp.x, tp.y + .02 * (1 - s2), tp.z); tin.rotation.set(lerp(1.1, Math.PI / 2, s2), -.35, 0); tin.scale.setScalar(.85);
    heroL.intensity = 1.4; heroL.position.set(1.0, 1.3, 1.1); sparkle(glow, t, tp.x, tp.y - .05, tp.z, .2); glow.forEach(p => p.visible = t < 27.6);
    const k = rg(t, 26.0, 28.8); setCam([lerp(1.75, 1.6, k), lerp(1.6, 1.35, k), lerp(2.9, 2.5, k)], [.98, lerp(1.35, 1.05, k), .45], 50);
  } else { // CTA backdrop
    tin.visible = true; B1.mon.visible = false; tin.position.set(.5, .785, .42); tin.rotation.y = t * .5; heroL.intensity = 2; heroL.position.set(.5, 1.1, .7); sparkle(glow, t, .5, .8, .42, .3); M.kb.map = KB[(t * 8 | 0) % 8];
    const k = rg(t, 28.8, 31.8); setCam([lerp(.85, .7, k), 1.02, lerp(1.0, .9, k)], [.3, .82, .38], 50);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b, top) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('fin', .2, 2.36); P('wsp', 2.5, 7.4); P('rip', 6.3, 7.4); P('mg', 10.6, 13.7); P('nik', 13.76, 15.6); P('tyt', 14.8, 15.6); P('wyl', 17.0, 18.2); P('szron', 20.3, 21.95); P('zyje', 24.9, 26.0); P('w20', 26.08, 28.8);
  const cta = rg(t, 28.75, 29.15); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(28.88); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 29.4 ? 1 : 0)));
  show('warn', pop(29.4) * .95, 0, 1);
  captions(t);
}
