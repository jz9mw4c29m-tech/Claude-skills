// ================= POUCHER BUBBLE GUM (low-poly): Mirek z open space =================
seed = 4242;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x0c0a12); scene.fog = new THREE.Fog(0x0c0a12, 7, 16);
const hemi = new THREE.HemisphereLight(0xf0f0ff, 0x201828, .7); scene.add(hemi);
const keyL = new THREE.SpotLight(0xffffff, 7, 10, .85, .5, 1.1); keyL.position.set(0, 3.2, 1.0); keyL.target.position.set(0, .9, -.4); scene.add(keyL, keyL.target);
keyL.castShadow = true; keyL.shadow.mapSize.set(512, 512); keyL.shadow.bias = -.002;
const winL = new THREE.DirectionalLight(0xb8d0ff, .5); winL.position.set(-4, 3, 2); scene.add(winL);
const fillL = new THREE.PointLight(0xffc8e8, 1.2, 4, 1.2); fillL.position.set(1.6, 1.8, 1.6); scene.add(fillL);
const heroL = new THREE.PointLight(0xff6ac8, 0, 2.4, 1.3); scene.add(heroL);
const T = {};
T.carpet = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x4a4a5a, .08); for (let i = 0; i < 16; i += 4) px(g, i, 0, '#3a3a4a', 1, 16); }, true);
T.wall = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0xd8dce4, .03); px(g, 0, 12, '#8a9ab8', 16, 1); }, true);
T.win = tex(32, 32, (g) => { px(g, 0, 0, '#8ac8ff', 32, 32); for (let i = 0; i < 6; i++) px(g, 2 + i * 5, 14 - (i % 3) * 4, '#4a6a9a', 4, 18 + (i % 3) * 4); px(g, 0, 15, '#c8c8d0', 32, 1); px(g, 15, 0, '#c8c8d0', 1, 32); }, false);
T.screenW = tex(32, 20, (g) => { px(g, 0, 0, '#f8f8f8', 32, 20); for (let i = 0; i < 6; i++) px(g, 3, 3 + i * 2.5 | 0, '#8a9ab8', 14 + (i % 3) * 4, 1); px(g, 22, 4, '#3a8aff', 7, 10); }, false);
T.screenC = tex(32, 20, (g) => { px(g, 0, 0, '#1a2a4a', 32, 20); px(g, 11, 4, '#e8b48a', 10, 9); px(g, 11, 3, '#bababa', 10, 2); px(g, 13, 7, '#111111', 2, 2); px(g, 17, 7, '#111111', 2, 2); px(g, 14, 10, '#7a3a2a', 4, 1); px(g, 8, 13, '#1a1a2a', 16, 7); px(g, 15, 13, '#c81a1a', 2, 6); px(g, 1, 1, '#e81a3a', 3, 3); ptext(g, 'PREZES', 16, 18, 4, '#ffffff'); }, false);
T.zakaz = tex(64, 64, (g) => { px(g, 0, 0, '#ffffff', 64, 64); px(g, 1, 1, '#e81a3a', 62, 2); px(g, 1, 61, '#e81a3a', 62, 2); g.fillStyle = '#ff8ad8'; g.beginPath(); g.arc(32, 26, 13, 0, 7); g.fill(); g.strokeStyle = '#e81a3a'; g.lineWidth = 4; g.beginPath(); g.arc(32, 26, 17, 0, 7); g.stroke(); g.beginPath(); g.moveTo(20, 14); g.lineTo(44, 38); g.stroke(); ptext(g, 'ZAKAZ', 32, 49, 10, '#111111'); ptext(g, 'GUMY', 32, 58, 9, '#e81a3a'); }, false);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#0a0a0c', 64, 64); g.strokeStyle = '#ff6ac8'; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 29, 0, 7); g.stroke(); g.strokeStyle = '#6ab8ff'; g.lineWidth = 1; g.beginPath(); g.arc(32, 32, 25, 0, 7); g.stroke();
  ptext(g, 'ML', 32, 14, 9, '#ffffff'); ptext(g, 'POUCHER', 32, 27, 11, '#ffffff'); ptext(g, 'BUBBLE GUM', 32, 37, 7, '#ff8ad8'); px(g, 20, 43, '#c84aa8', 24, 9); ptext(g, '333', 32, 48, 8, '#ffffff'); }, false);
T.side = tex(32, 8, (g) => { px(g, 0, 0, '#0a0a0c', 32, 8); px(g, 0, 0, '#c84aa8', 32, 1); px(g, 0, 7, '#6ab8ff', 32, 1); ptext(g, 'POUCHER', 16, 4, 6, '#ff8ad8'); }, true);
T.coin = tex(32, 32, (g) => { px(g, 0, 0, '#ffd400', 32, 32); px(g, 2, 2, '#e0a800', 28, 1); px(g, 2, 29, '#e0a800', 28, 1); ptext(g, '-10%', 16, 16, 11, '#111111'); }, false);
T.mic = tex(8, 8, (g) => { px(g, 0, 0, '#2a2a2e', 8, 8); for (let i = 0; i < 8; i += 2) px(g, i, 0, '#5a5a62', 1, 8); }, true);
const M = {
  carpet: lam({ map: T.carpet }), wall: lam({ map: T.wall }), win: basic({ map: T.win }), desk: lam({ color: 0xe8e4dc }), leg: lam({ color: 0x5a5a62 }), black: lam({ color: 0x0a0a0c }),
  scrW: basic({ map: T.screenW }), scrC: basic({ map: T.screenC }), zakaz: lam({ map: T.zakaz }), mic: lam({ map: T.mic }), cream: lam({ color: 0xf4f4f8 }),
  gum: lam({ color: 0xff8ad8, transparent: true, opacity: .9 }), gumS: basic({ color: 0xff8ad8 }), lid: lam({ map: T.lid }), side: lam({ map: T.side }), pouch: lam({ color: 0xf8f6f0 }),
  coin: lam({ map: T.coin }), coinE: lam({ color: 0xe0a800 }), cloud: lam({ color: 0x5a5a6a }), rain: basic({ color: 0x8ab8ff }), plant: lam({ color: 0x3a8a3a }), pot: lam({ color: 0xc8c8c8 }), mug: lam({ color: 0x3a6ac8 }),
};
function tin(p, s = 1) { const g = grp(p); cyl(g, .16, .16, .045, 14, M.side, 0, .0225, 0); g.lid = grp(g, 0, .045, 0); const L = new THREE.Mesh(new THREE.CylinderGeometry(.163, .163, .02, 14), [M.black, M.lid, M.black]); L.position.set(0, .01, 0); g.lid.add(L);
  g.ps = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; const q = box(g, .06, .012, .025, M.pouch, Math.cos(a) * .1, .05, Math.sin(a) * .1); q.rotation.y = -a; q.visible = false; g.ps.push(q); } g.scale.setScalar(s); return g; }
// ---- office
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(9, 9), 9, 9), M.carpet); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -.002, 1); scene.add(fl);
const bw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 4), 8, 4), M.wall); bw.position.set(0, 2, -2.2); scene.add(bw);
for (const x of [-2.2, 2.2]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.1), M.win); w.position.set(x, 1.7, -2.19); scene.add(w); }
const lw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(7, 4), 7, 4), M.wall); lw.position.set(-3.2, 2, 1); lw.rotation.y = Math.PI / 2; scene.add(lw);
const rw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(7, 4), 7, 4), M.wall); rw.position.set(3.2, 2, 1); rw.rotation.y = -Math.PI / 2; scene.add(rw);
box(scene, 6.4, .1, 7, M.cream, 0, 3.4, 1); for (const x of [-1.5, 0, 1.5]) box(scene, .8, .03, .2, basic({ color: 0xffffff }), x, 3.34, 0);
const sign = new THREE.Mesh(new THREE.PlaneGeometry(.7, .7), M.zakaz); sign.position.set(0, 1.85, -2.18); scene.add(sign);
const DH = 1.0; // standing desks
function desk(x, z, call = false) { const g = grp(scene, x, 0, z); box(g, 1.2, .04, .62, M.desk, 0, DH, 0); for (const sx of [-.55, .55]) box(g, .05, DH, .05, M.leg, sx, DH / 2, 0);
  const mon = grp(g, .32, DH + .02, -.12); mon.rotation.y = -.55; box(mon, .5, .3, .03, M.black, 0, .26, 0); const s = new THREE.Mesh(new THREE.PlaneGeometry(.46, .27), call ? M.scrC : M.scrW); s.position.set(0, .26, .016); mon.add(s); box(mon, .05, .1, .05, M.black, 0, .05, 0); g.scr = s;
  box(g, .36, .015, .12, lam({ color: 0x2a2a2e }), -.1, DH + .03, .12); return g; }
const myDesk = desk(0, 0, true); const micG = grp(myDesk, -.32, DH + .02, .02); cyl(micG, .045, .05, .015, 8, M.black, 0, .008, 0); box(micG, .015, .16, .015, M.black, 0, .09, 0); const micH = cyl(micG, .035, .035, .09, 8, M.mic, 0, .2, 0);
const mug = grp(myDesk, .52, DH + .02, .15); cyl(mug, .04, .04, .09, 8, M.mug, 0, .045, 0);
const dL = desk(-1.6, -1.1), dR = desk(1.6, -1.1); const plant = grp(scene, 2.6, 0, -1.8); cyl(plant, .15, .12, .35, 8, M.pot, 0, .17, 0); for (let i = 0; i < 6; i++) { const l = box(plant, .07, .5, .02, M.plant, Math.cos(i) * .05, .55, Math.sin(i) * .05); l.rotation.z = (i - 2.5) * .25; }
const TX = .05, TZ = .12; // tin spot on desk
const tin1 = tin(scene), tin2 = tin(scene);
const coin = grp(scene); const cc = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .02, 14), [M.coinE, M.coin, M.coin]); cc.rotation.x = Math.PI / 2; coin.add(cc);
const bubble = new THREE.Mesh(new THREE.IcosahedronGeometry(.1, 1), M.gum); scene.add(bubble);
const gumBits = []; for (let i = 0; i < 14; i++) { const b = box(scene, .03, .03, .012, M.gumS); b.userData = { a: rnd() * 6.28, b: rnd() * 3, s: .6 + rnd() }; b.visible = false; gumBits.push(b); }
const cloud = grp(scene); for (const [x, y] of [[-.12, 0], [0, .04], [.12, 0], [.05, -.03], [-.06, -.03]]) box(cloud, .14, .1, .12, M.cloud, x, y, 0);
const rain = []; for (let i = 0; i < 10; i++) { const r = box(scene, .008, .05, .008, M.rain); r.userData = { o: i / 10, x: (rnd() - .5) * .28 }; r.visible = false; rain.push(r); }
const aroma = sparkleSet(16, 0xff8ad8), glow = sparkleSet(16, 0xff6ac8), hearts = sparkleSet(10, 0xffd8f0), notes = sparkleSet(8, 0xffffff);
// ---- people
const mirek = person({ shirt: 0x3a6ac8, hair: 0x6a4a2a, skin: 0xe8b48a, wide: 1.05, pants: 0x2a2a3a }); box(mirek.head, .34, .05, .3, lam({ color: 0x6a4a2a }), 0, .3, -.02);
const ja = person({ shirt: 0x1a1a1e, hair: 0x2a1a12, cap: 0xff6ac8, skin: 0xf0c4a0 });
const szef = person({ shirt: 0x2a2a3a, hair: 0x9a9aa0, skin: 0xe0a880, wide: 1.15, pants: 0x2a2a3a }); box(szef.g, .06, .3, .02, lam({ color: 0xc81a1a }), 0, 1.0, .13);
const k1 = person({ shirt: 0xc84a6a, hair: 0x7a3a1a, skin: 0xf0c4a0 }); box(k1.head, .36, .3, .08, lam({ color: 0x7a3a1a }), 0, .12, -.16);
const k2 = person({ shirt: 0x4a8a5a, hair: 0x1a1a1a, skin: 0xc89070 });
const PP = [mirek, ja, szef, k1, k2]; PP.forEach(P => scene.add(P.g));
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function stand(P, x, z, ry = 0) { resetPose(P); P.g.visible = true; P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function crossArms(P) { P.shL.rotation.x = P.shR.rotation.x = -.95; P.shL.rotation.z = .3; P.shR.rotation.z = -.3; P.elL.rotation.x = P.elR.rotation.x = -1.2; P.elL.rotation.y = .9; P.elR.rotation.y = -.9; }
function chestHold(P, k) { P.shR.rotation.x = lerp(0, -1.1, k); P.elR.rotation.x = lerp(0, -1.1, k); P.shR.rotation.z = lerp(0, -.45, k); }
function holdObj(o, P, up = .03, fz = .05) { o.visible = true; P.g.updateMatrixWorld(true); const h = handPos(P, 'R'); o.position.set(h.x, h.y + up, h.z + fz); return h; }
function chew(P, t) { P.setFace(Math.sin(t * 14) > 0 ? 'sip' : 'n'); P.head.rotation.z = Math.sin(t * 7) * .04; }
function mouth(P) { P.g.updateMatrixWorld(true); return P.head.localToWorld(new THREE.Vector3(0, .07, .2)); }
function bgPeople(t, mood) { stand(k1, -1.6, -1.55); stand(k2, 1.6, -1.55); k1.setFace(mood); k2.setFace(mood); if (mood === 'angry') { k1.head.rotation.y = .4; k2.head.rotation.y = -.4; } }

function renderAt(t) {
  seed = 11; const k = (a, b) => rg(t, a, b);
  PP.forEach(P => { P.g.visible = false; resetPose(P); P.setFace('n'); P.g.rotation.set(0, 0, 0); P.head.rotation.set(0, 0, 0); });
  [tin1, tin2, coin, bubble, cloud].forEach(o => o.visible = false); [gumBits, rain].forEach(a => a.forEach(p => p.visible = false));
  [aroma, glow, hearts, notes].forEach(a => a.forEach(p => p.visible = false));
  tin1.lid.rotation.set(0, 0, 0); tin1.lid.position.set(0, .045, 0); tin1.ps.forEach(p => p.visible = false); tin1.rotation.set(0, 0, 0); tin2.rotation.set(0, 0, 0); tin1.scale.setScalar(1);
  heroL.intensity = 0; keyL.intensity = 7; hemi.intensity = .7; fillL.intensity = 1.2; myDesk.scr.material = M.scrW;
  let shake = 0;

  if (t < 7.1) { // open space, Mirek zuje
    stand(mirek, 0, -.45); chew(mirek, t); bgPeople(t, t > 5.1 ? 'angry' : 'n');
    if (t > 2.4 && t < 4.2) { const b = Math.sin(rg(t, 2.6, 4.0) * Math.PI); const m = mouth(mirek); bubble.visible = b > .05; bubble.scale.setScalar(.3 + b * .9); bubble.position.set(m.x, m.y, m.z + .05 + b * .08); }
    if (t > 5.1) notes.forEach((p, i) => { const ph = (t * .8 + i / 8) % 1; const m = mouth(mirek); p.visible = true; p.position.set(m.x + (i % 2 ? 1 : -1) * (.1 + ph * .5), m.y + ph * .4, m.z); p.scale.setScalar(1 - ph * .5); });
    const c = eio(k(0, 7.1)); if (t < 2.4) setCam([lerp(.2, .1, c * 3), lerp(2.2, 1.9, c * 3), lerp(4.2, 3.5, c * 3)], [0, 1.2, -.8], 52);
    else setCam([lerp(.15, .1, c), 1.62, lerp(1.6, 1.3, c)], [0, 1.45, -.45], 50);
  } else if (t < 12.9) { // call z prezesem, balon, pekl w mikrofon
    myDesk.scr.material = M.scrC; stand(mirek, 0, -.45); mirek.setFace(t < 9.9 ? 'happy' : 'shock'); if (t < 8.6) chew(mirek, t);
    const m = mouth(mirek);
    if (t > 8.6 && t < 10.0) { const b = eio(k(8.6, 9.95)); bubble.visible = true; bubble.scale.setScalar(.3 + b * 2.0); bubble.position.set(m.x, m.y, m.z + .05 + b * .17); }
    if (t > 10.0 && t < 11.4) gumBits.forEach(g => { const u = g.userData; const ph = eo(k(10.0, 10.5)); g.visible = true; g.position.set(m.x + Math.cos(u.a) * .35 * ph * u.s, m.y + Math.sin(u.a) * .3 * ph * u.s - k(10.5, 11.4) * .1, m.z + .2 + u.b * .05); g.rotation.set(u.a, u.b, 0); });
    if (t > 10.0) { mirek.face.material[4] = mirek.faces.shock; }
    micH.scale.setScalar(t > 10.0 && t < 10.6 ? 1.3 : 1);
    shake = t > 10.0 && t < 10.9 ? .02 : 0;
    if (t < 10.0) setCam([-.75, 1.75, 1.85], [.05, 1.55, -.3], 50);
    else { const c = eio(k(10.0, 12.9)); setCam([lerp(-.4, .5, c), 1.8, lerp(1.75, 1.9, c)], [lerp(0, .2, c), 1.62, -.3], 50); }
  } else if (t < 16.0) { // szef: zakaz gumy
    stand(szef, -.55, -1.75, .35); szef.setFace('angry'); szef.shR.rotation.x = -2.0; szef.shR.rotation.z = -.9; szef.elR.rotation.x = -.2;
    stand(mirek, .55, -.6, -.5); mirek.setFace('shock'); bgPeople(t, 'n');
    const sp = eo(k(13.4, 13.9)); sign.scale.setScalar(.2 + .8 * sp + Math.sin(t * 10) * .02 * (t < 14.5 ? 1 : 0));
    const c = eio(k(12.9, 16.0)); setCam([lerp(.3, .1, c), lerp(1.6, 1.65, c), lerp(2.0, 1.7, c)], [0, 1.5, -1.6], 52);
  } else if (t < 19.45) { // smutny tydzien
    keyL.intensity = 3; hemi.intensity = .45; stand(mirek, 0, -.45); mirek.setFace('tired'); mirek.head.rotation.x = .35; mirek.shL.rotation.x = mirek.shR.rotation.x = -.15;
    cloud.visible = true; mirek.g.updateMatrixWorld(true); const hp = mirek.head.localToWorld(new THREE.Vector3(0, .55, 0)); cloud.position.set(hp.x, hp.y + Math.sin(t * 2) * .02, hp.z);
    rain.forEach(r => { const ph = (t * 1.6 + r.userData.o) % 1; r.visible = true; r.position.set(hp.x + r.userData.x, hp.y - .06 - ph * .35, hp.z); });
    const c = eio(k(16.0, 19.45)); setCam([lerp(.5, .3, c), lerp(1.95, 1.85, c), lerp(2.4, 2.1, c)], [0, 1.85, -.45], 52);
  } else if (t < 21.65) { // znalazl Poucher
    keyL.intensity = 4; hemi.intensity = .5; heroL.intensity = 2.2; heroL.position.set(TX, DH + .4, TZ + .4);
    stand(mirek, 0, -.45); mirek.setFace(t > 20.3 ? 'shock' : 'tired'); mirek.head.rotation.x = .45;
    tin1.visible = true; tin1.position.set(TX, DH + .02, TZ); tin1.rotation.y = .3; sparkle(glow, t, TX, DH + .1, TZ, .25);
    const c = eio(k(19.45, 21.65)); setCam([lerp(.6, .45, c), lerp(1.7, 1.55, c), lerp(1.3, 1.0, c)], [TX, DH + .12, TZ - .05], 50);
  } else if (t < 25.8) { // otwiera, pachnie, cisza w biurze
    keyL.intensity = 6; heroL.intensity = 1.6; heroL.position.set(.3, 1.6, .5);
    stand(mirek, 0, .65); chestHold(mirek, 1); holdObj(tin1, mirek, -.3, .16); tin1.rotation.set(.55, 0, 0);
    const op = eo(k(21.9, 22.4)); tin1.lid.rotation.set(0, 0, -.5 * op); tin1.lid.position.set(.3 * op, .045 + .02 * op, 0); tin1.ps.forEach(p => p.visible = op > .5);
    mirek.g.updateMatrixWorld(true); const nose = mirek.head.localToWorld(new THREE.Vector3(0, .15, .16));
    if (t > 22.4 && t < 23.6) aroma.forEach(p => { const u = p.userData; const ph = (t * .6 + u.a) % 1; p.visible = true; p.position.set(lerp(tin1.position.x, nose.x, ph) + Math.sin(ph * 9 + u.a) * .03, lerp(tin1.position.y + .05, nose.y, ph), lerp(tin1.position.z, nose.z, ph)); p.scale.setScalar(.8); });
    mirek.setFace(t < 23.0 ? 'n' : 'happy'); if (t > 23.0) sparkle(hearts, t, nose.x, nose.y + .15, nose.z, .3);
    if (t < 23.5) setCam([.5, 1.6, 3.1], [0, 1.35, .5], 50);
    else { bgPeople(t, 'happy'); const c = eio(k(23.5, 25.8)); setCam([lerp(.2, .1, c), lerp(2.0, 2.1, c), lerp(3.2, 3.6, c)], [0, 1.2, -.9], 52); }
  } else if (t < 32.95) { // hero tin facts
    keyL.intensity = 2; hemi.intensity = .5; heroL.intensity = 2.4; heroL.position.set(TX, DH + .5, TZ + .5);
    tin1.visible = true; tin1.position.set(TX, DH + .07 + Math.sin(t * 1.5) * .01, TZ); tin1.rotation.set(.0, t * .35, 0); tin1.scale.setScalar(1.15);
    sparkle(glow, t, TX, DH + .15, TZ, .35);
    const a = lerp(-.5, .5, eio(k(25.8, 32.95))); setCam([TX + Math.sin(a) * 1.15, lerp(DH + .6, DH + .5, k(25.8, 32.95)), TZ + Math.cos(a) * 1.15], [TX, DH + .1, TZ], 48);
  } else if (t < 39.35) { // 2 puszki -10%, jedna dla Mirka
    keyL.intensity = 6; heroL.intensity = 1.4; heroL.position.set(0, 1.6, .6);
    const x1 = -.2, x2 = .2; stand(ja, -.72, .45, .3); ja.setFace('happy'); stand(mirek, .72, .45, -.3); mirek.setFace(t > 37.3 ? 'happy' : 'n');
    tin1.visible = tin2.visible = true; tin1.position.set(x1, DH + .02, TZ); tin2.position.set(x2, DH + .02, TZ);
    const cp = k(33.5, 34.0); coin.visible = t > 33.45 && t < 36.0; coin.scale.setScalar(1.4); coin.position.set(0, lerp(2.1, DH + .45, cp * cp) + (cp >= 1 ? Math.abs(Math.sin((t - 34.0) * 7)) * .04 * Math.max(0, 1 - (t - 34.0)) : 0), TZ + .05); coin.rotation.y = Math.sin(t * 2) * .4;
    if (t > 35.95) { chestHold(ja, eo(k(35.95, 36.3))); if (t > 36.25) { holdObj(tin1, ja, -.3, .16); tin1.rotation.set(.5, 0, 0); } }
    if (t > 36.85) { chestHold(mirek, eo(k(36.85, 37.2))); if (t > 37.15) { holdObj(tin2, mirek, -.3, .16); tin2.rotation.set(.5, 0, 0); sparkle(hearts, t, tin2.position.x, tin2.position.y + .2, tin2.position.z, .25); } }
    const c = eio(k(32.95, 39.35)); setCam([0, lerp(1.65, 1.6, c), lerp(4.3, 4.45, c)], [0, 1.15, 0], 52);
  } else { // kto u was mlaska? + CTA backdrop
    stand(mirek, 0, -.45); chew(mirek, t); bgPeople(t, 'angry');
    const b = Math.sin(((t - 39.4) / 1.6 % 1) * Math.PI); const m = mouth(mirek); bubble.visible = true; bubble.scale.setScalar(.3 + b * .9); bubble.position.set(m.x, m.y, m.z + .05 + b * .08);
    notes.forEach((p, i) => { const ph = (t * .8 + i / 8) % 1; p.visible = true; p.position.set(m.x + (i % 2 ? 1 : -1) * (.1 + ph * .5), m.y + ph * .4, m.z); p.scale.setScalar(1 - ph * .5); });
    const c = eio(k(39.35, 47.1)); setCam([0, lerp(1.65, 1.7, c), lerp(1.75, 1.6, c)], [0, 1.4, -.45], 50);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('os', .2, 2.4); P('mir', 1.6, 2.4); P('guma', 2.5, 5.1); P('m1', 5.15, 7.1); P('m2', 5.75, 7.1); P('m3', 6.2, 7.1);
  P('call', 7.2, 12.9); P('pek', 10.0, 12.9); P('mic', 11.3, 12.9); P('zak', 13.5, 16.0); P('smut', 16.2, 19.45); P('pbg', 20.3, 21.65);
  P('pach', 21.7, 25.8); P('cis', 23.6, 25.8); P('f1', 25.9, 29.65); P('f2', 27.5, 29.65); P('f3', 29.7, 32.95); P('f4', 30.7, 32.95); P('f5', 31.7, 32.95);
  P('k2', 33.0, 39.35); P('dm', 36.0, 39.35); P('dmi', 36.9, 39.35); P('kto', 39.4, 42.56); P('ozn', 41.2, 42.56);
  const cta = rg(t, 42.56, 42.96); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(42.65); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 43.1 ? 1 : 0)));
  const c3 = pop(42.9); show('kupcta', c3, 0, (.85 + .15 * c3)); show('warn', pop(43.1) * .95, 0, 1);
  captions(t);
}
