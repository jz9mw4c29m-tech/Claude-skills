// ================= POUCHER BLUEBERRY (low-poly): targ — jagoda czy borówka =================
seed = 4242;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x9ad0f4); scene.fog = new THREE.Fog(0x9ad0f4, 12, 30);
const hemi = new THREE.HemisphereLight(0xf4faff, 0x6a5a4a, .8); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2d8, 1.35); sun.position.set(-4, 7, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.002;
const sc = sun.shadow.camera; sc.left = sc.bottom = -6; sc.right = sc.top = 6; sc.near = .5; sc.far = 20; scene.add(sun, sun.target);
const heroL = new THREE.PointLight(0x9a5aff, 0, 2.6, 1.3); scene.add(heroL);
const redL = new THREE.PointLight(0xff2a1a, 0, 6, 1.1); scene.add(redL);
const T = {};
T.cob = tex(16, 16, (g) => { noise(g, 0, 0, 16, 16, 0x9a948a, .05); for (let y = 0; y < 16; y += 4) for (let x = (y / 4 % 2) * 2; x < 16; x += 4) { px(g, x, y, '#7a746a', 4, 1); px(g, x, y, '#7a746a', 1, 4); } }, true);
T.awnR = tex(16, 4, (g) => { for (let x = 0; x < 16; x += 4) { px(g, x, 0, '#d82a2a', 2, 4); px(g, x + 2, 0, '#f8f4ec', 2, 4); } }, true);
T.awnG = tex(16, 4, (g) => { for (let x = 0; x < 16; x += 4) { px(g, x, 0, '#2a8a4a', 2, 4); px(g, x + 2, 0, '#f8f4ec', 2, 4); } }, true);
T.awnB = tex(16, 4, (g) => { for (let x = 0; x < 16; x += 4) { px(g, x, 0, '#2a5ac8', 2, 4); px(g, x + 2, 0, '#f8f4ec', 2, 4); } }, true);
T.bld = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0xe8c8a0, .03); for (let y = 4; y < 30; y += 10) for (let x = 3; x < 30; x += 9) { px(g, x, y, '#5a7a9a', 5, 6); px(g, x, y + 6, '#f8f4ec', 5, 1); } }, true);
T.sign = tex(48, 16, (g) => { px(g, 0, 0, '#f8f0d8', 48, 16); px(g, 0, 0, '#3a2a1a', 48, 1); px(g, 0, 15, '#3a2a1a', 48, 1); ptext(g, 'BORÓWKI', 24, 6, 7, '#2a3aa8'); ptext(g, 'Z PLANTACJI', 24, 12, 5, '#3a2a1a'); }, false);
T.signP = tex(48, 16, (g) => { px(g, 0, 0, '#f8f0d8', 48, 16); ptext(g, 'ZIEMNIAKI', 24, 6, 7, '#6a4a1a'); ptext(g, '+ CZ. JAGODY', 24, 12, 5, '#2a2a6a'); }, false);
T.signF = tex(48, 16, (g) => { px(g, 0, 0, '#f8f0d8', 48, 16); ptext(g, 'KWIATY', 24, 8, 8, '#c82a6a'); }, false);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#050505', 64, 64);
  g.fillStyle = '#8a3aff'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#0a0612'; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.fill();
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 20 + rnd() * 8; px(g, 32 + Math.cos(a) * r | 0, 32 + Math.sin(a) * r | 0, rnd() < .5 ? '#b07aff' : '#ffffff'); }
  ptext(g, 'ML', 32, 13, 10, '#ffffff'); ptext(g, 'POUCHER', 32, 26, 11, '#ffffff'); ptext(g, 'BLUEBERRY', 32, 35, 6, '#b08aff'); ptext(g, 'EXTREME', 32, 41, 4, '#d8d0e8');
  px(g, 20, 45, '#6a2ad8', 24, 9); ptext(g, '333', 32, 49, 7, '#ffffff'); }, false);
const M = {
  cob: lam({ map: T.cob }), bld: lam({ map: T.bld }), roof: lam({ color: 0x8a3a2a }), wood: lam({ color: 0x9a6a3a }), woodD: lam({ color: 0x6a4a2a }), cloth: lam({ color: 0xf0e8d8 }),
  awnR: lam({ map: T.awnR }), awnG: lam({ map: T.awnG }), awnB: lam({ map: T.awnB }), sign: basic({ map: T.sign }), signP: basic({ map: T.signP }), signF: basic({ map: T.signF }),
  blue: lam({ color: 0x2a3a8a }), blueL: lam({ color: 0x4a5ac8 }), potato: lam({ color: 0xb88a4a }), stem: lam({ color: 0x3a8a3a }), fl: [0xff4a8a, 0xffd400, 0xff7a2a, 0xffffff, 0xc84aff].map(c => lam({ color: c })),
  scale: lam({ color: 0xd8d8d8 }), scaleD: lam({ color: 0x3a3a3a }), lid: lam({ map: T.lid }), tin: lam({ color: 0x0b0b0b }), tinIn: lam({ color: 0x1a1a1a }), pouch: lam({ color: 0xffffff }),
  black: lam({ color: 0x0a0a0a }), glint: basic({ color: 0xffffff }), glass: basic({ color: 0xc8e8ff }), scarf: lam({ color: 0xc82a4a }), sweat: basic({ color: 0x8ad8ff }), q: basic({ color: 0xffd400 }),
};
// ---- square
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(20, 16), 20, 16), M.cob); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0); scene.add(fl);
for (const [x, w, h] of [[-5.5, 3.2, 4.2], [-2.0, 3.6, 5.0], [1.8, 3.4, 4.4], [5.4, 3.4, 5.2]]) { box(scene, w, h, 1.5, M.bld, x, h / 2, -5.2); const r = box(scene, w + .2, .5, 1.7, M.roof, x, h + .25, -5.2); }
// stalls
function stall(x, z, awn, sign) { const s = grp(scene, x, 0, z); box(s, 1.6, .06, .75, M.wood, 0, .8, 0); box(s, 1.6, .74, .05, M.cloth, 0, .4, .36); for (const sx of [-.76, .76]) for (const sz of [-.33, .33]) box(s, .05, .78, .05, M.woodD, sx, .39, sz);
  for (const sx of [-.8, .8]) box(s, .06, 2.2, .06, M.woodD, sx, 1.1, -.5); const aw = new THREE.Mesh(uvs(new THREE.BoxGeometry(1.8, .04, 1.1), 1, 1), awn); aw.position.set(0, 2.15, -.1); aw.rotation.x = .22; s.add(aw);
  const fr = new THREE.Mesh(uvs(new THREE.BoxGeometry(1.8, .22, .03), 1, 1), awn); fr.position.set(0, 1.95, .45); s.add(fr); const sg = new THREE.Mesh(new THREE.PlaneGeometry(.75, .25), sign); sg.position.set(0, .55, .39); s.add(sg); return s; }
function crate(parent, x, z, m, n = 40, sz = .035, w = .4) { const c = grp(parent, x, .83, z); box(c, w, .12, .3, M.woodD, 0, .06, 0); for (let i = 0; i < n; i++) { const b = box(c, sz, sz, sz, i % 5 ? m : M.blueL, (rnd() - .5) * (w - .06), .12 + rnd() * .04, (rnd() - .5) * .24); b.rotation.set(rnd() * 3, rnd() * 3, 0); } return c; }
const sB = stall(0, -1.0, M.awnB, M.sign); crate(sB, -.5, .05, M.blue, 55); crate(sB, .05, .05, M.blue, 55); crate(sB, -.2, -.25, M.blue, 40);
const scale = grp(sB, .55, .83, .05); box(scale, .28, .06, .22, M.scale, 0, .03, 0); box(scale, .1, .1, .1, M.scale, 0, .1, -.05); const pan = cyl(scale, .13, .1, .03, 10, M.scale, 0, .17, 0); const scD = box(scale, .12, .05, .01, M.scaleD, 0, .06, .115);
const sP = stall(-2.35, -1.4, M.awnR, M.signP); crate(sP, -.4, .05, M.potato, 18, .07); crate(sP, .25, .05, M.potato, 18, .07); crate(sP, .5, -.25, M.blue, 30);
const sF = stall(2.35, -1.4, M.awnG, M.signF); for (let k = 0; k < 4; k++) { const b = grp(sF, -.5 + k * .33, .83, .0); cyl(b, .08, .07, .16, 8, M.woodD, 0, .08, 0); for (let i = 0; i < 6; i++) { const st = box(b, .015, .3, .015, M.stem, (rnd() - .5) * .1, .3, (rnd() - .5) * .1); box(b, .07, .06, .07, M.fl[(k + i) % 5], st.position.x, .46 + rnd() * .04, st.position.z); } }
// ---- people
const guy = person({ shirt: 0x3a8ac8, pants: 0x3a3a4a, hair: 0x3a2414, skin: 0xe8b48a, cap: 0x2a2a2a }); scene.add(guy.g);
const sweat = box(guy.head, .03, .05, .02, M.sweat, .16, .3, .16); const qs = [0, 1, 2].map(i => { const q = grp(guy.head, -.12 + i * .12, .6 + (i % 2) * .08, 0); box(q, .03, .1, .02, M.q, 0, .04, 0); box(q, .03, .03, .02, M.q, 0, -.06, 0); return q; });
const babcia = person({ shirt: 0x8a3a6a, pants: 0x4a3a4a, hair: 0xd8d8d8, skin: 0xf0c8a8 }); scene.add(babcia.g);
box(babcia.head, .37, .2, .35, M.scarf, 0, .38, -.01); box(babcia.head, .37, .3, .06, M.scarf, 0, .22, -.17); box(babcia.head, .1, .1, .04, M.scarf, 0, -.02, -.12);
const apron = box(babcia.g, .44, .5, .02, lam({ color: 0xf8f4ec }), 0, 1.05, .16);
const gl = grp(babcia.head, 0, .2, .16); box(gl, .3, .02, .02, M.black); for (const x of [-.075, .075]) { box(gl, .1, .08, .02, M.black, x, -.02, 0); box(gl, .08, .06, .01, M.glass, x, -.02, .012); }
const ziem = person({ shirt: 0x6a5a3a, pants: 0x3a4a2a, hair: 0x4a3a2a, skin: 0xd8a070, beard: true, cap: 0x2a5a2a, wide: 1.15 }); scene.add(ziem.g);
const kwiat = person({ shirt: 0x5ac88a, pants: 0x2a2a4a, hair: 0xe8c860, skin: 0xf0c8a8 }); scene.add(kwiat.g); box(kwiat.head, .34, .4, .08, lam({ color: 0xe8c860 }), 0, .14, -.15);
const BY = [{ shirt: 0xd84a3a, hair: 0x2a1a10 }, { shirt: 0xe8e8e8, hair: 0x8a4a1a, skin: 0xf0c8a8 }, { shirt: 0x5a5a62, hair: 0x1a1a1a, skin: 0xc88a5a }].map(o => { const P = person(o); scene.add(P.g); return P; });
// ---- props
function mkTin() { const tin = grp(scene); cyl(tin, .06, .06, .026, 18, M.tin, 0, .013, 0); const lidG = grp(tin, 0, .026, -.06); cyl(lidG, .062, .062, .012, 18, M.tin, 0, .006, .06);
  const lf = new THREE.Mesh(new THREE.CircleGeometry(.062, 18), M.lid); lf.rotation.x = -Math.PI / 2; lf.position.set(0, .0125, .06); lidG.add(lf); cyl(tin, .055, .055, .003, 18, M.tinIn, 0, .024, 0);
  const ps = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = i ? .033 : 0; const p = box(tin, .03, .008, .018, M.pouch, Math.cos(a) * r, .026, Math.sin(a) * r); p.rotation.y = a; ps.push(p); } tin.lidG = lidG; tin.ps = ps; return tin; }
const tin = mkTin(), tin2 = mkTin(); const pouch = box(scene, .03, .008, .018, M.pouch);
const berries = []; for (let i = 0; i < 14; i++) { const b = box(scene, .05, .05, .05, i % 3 ? M.blue : M.blueL); b.userData = { a: rnd() * 6.28, r: .18 + rnd() * .14, y: rnd() * .2, s: .4 + rnd() * .6 }; berries.push(b); }
const flying = []; for (let i = 0; i < 8; i++) { const p = box(scene, .07, .06, .08, i % 2 ? M.potato : M.fl[i % 5]); p.userData = { x0: rnd() < .5 ? -2.2 : 2.2, dx: (rnd() - .5) * 3, ph: rnd(), h: 1.2 + rnd() }; flying.push(p); }
const glow = sparkleSet(16, 0xb08aff), spk = sparkleSet(14, 0xffd400);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function stand(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function walk(P, t, sp = 1, amp = .45) { const s = Math.sin(t * 7 * sp); P.hipL.rotation.x = s * amp; P.hipR.rotation.x = -s * amp; P.kneeL.rotation.x = Math.max(0, -s) * amp * 1.2; P.kneeR.rotation.x = Math.max(0, s) * amp * 1.2; P.shL.rotation.x = -s * amp * .8; P.shR.rotation.x = s * amp * .8; P.g.position.y = Math.abs(Math.cos(t * 7 * sp)) * .025; }
function hold(P, obj, side = 'R', dy = .04, s = 1) { P.g.updateMatrixWorld(true); const h = handPos(P, side); obj.visible = true; obj.scale.setScalar(s); obj.position.set(h.x, h.y + dy, h.z); }
function wave(P, t, o = 0) { const a = Math.sin(t * 9 + o), b = Math.sin(t * 9 + o + 1.7); P.shR.rotation.x = -1.6 + a * .6; P.elR.rotation.x = -.5; P.shL.rotation.x = -1.2 - b * .5; P.elL.rotation.x = -.6; P.shR.rotation.z = -.2; P.shL.rotation.z = .2; P.head.rotation.x = .08 * Math.sin(t * 11 + o); }
const BYP = [[-1.6, 1.1, Math.PI - .5], [1.65, 1.3, Math.PI + .5], [-1.05, 2.4, Math.PI - .3]];

function renderAt(t) {
  seed = 11;
  [guy, babcia, ziem, kwiat, ...BY].forEach(P => { P.g.visible = true; P.g.rotation.set(0, 0, 0); resetPose(P); P.setFace('n'); });
  stand(babcia, 0, -1.65); stand(ziem, -2.35, -2.0); stand(kwiat, 2.35, -2.0); BY.forEach((P, i) => { const [x, z, ry] = BYP[i]; stand(P, x, z, ry); });
  sweat.visible = false; qs.forEach(q => q.visible = false); gl.visible = true; tin.visible = tin2.visible = false; [tin, tin2].forEach(x => { x.scale.setScalar(1); x.rotation.set(0, 0, 0); x.lidG.rotation.x = 0; x.lidG.position.set(0, .026, -.06); x.ps[0].visible = true; });
  pouch.visible = false; berries.forEach(b => b.visible = false); flying.forEach(p => p.visible = false); scale.position.set(.55, .83, .05); scale.rotation.set(0, 0, 0);
  [glow, spk].forEach(a => a.forEach(p => p.visible = false)); heroL.intensity = 0; redL.intensity = 0; hemi.intensity = .8; sun.intensity = 1.35;
  stand(guy, 0, .25, Math.PI);
  let shake = 0;
  const chaos = (t0) => { [ziem, kwiat, ...BY].forEach((P, i) => { P.setFace('angry'); wave(P, t, i * 1.3); }); babcia.setFace('angry'); wave(babcia, t, 4); ziem.g.rotation.y = .45; kwiat.g.rotation.y = -.45;
    flying.forEach((p, i) => { const ph = (t * .8 + p.userData.ph) % 1; p.visible = true; p.position.set(p.userData.x0 + p.userData.dx * ph, 1.4 + Math.sin(ph * Math.PI) * p.userData.h, -1.4 + ph * 1.0); p.rotation.set(t * 5 + i, t * 4, 0); }); };

  if (t < 1.9) { // targ, sobota rano
    stand(guy, .3, lerp(3.2, 2.6, rg(t, 0, 1.9)), Math.PI); walk(guy, t, .8, .35); babcia.setFace('happy'); ziem.setFace('happy'); kwiat.setFace('happy');
    BY.forEach((P, i) => walk(P, t + i, .5, .2));
    const k = eio(rg(t, 0, 1.9)); setCam([lerp(-.4, 0, k), lerp(3.0, 2.6, k), lerp(6.6, 5.8, k)], [0, lerp(1.2, 1.1, k), -1.2], 52);
  } else if (t < 5.3) { // podchodzę do babci: po ile jagody?
    const w = eio(rg(t, 1.9, 3.6)); stand(guy, lerp(.3, .1, w), lerp(2.6, .4, w), Math.PI); if (w < 1) walk(guy, t, 1, .4); guy.setFace('happy');
    if (t > 4.0) { const r = eo(rg(t, 4.0, 4.3)); guy.shR.rotation.x = -1.3 * r; guy.elR.rotation.x = -.5 * r; } babcia.setFace('happy'); babcia.head.rotation.x = .05;
    const k = eio(rg(t, 1.9, 5.3)); setCam([lerp(1.75, 1.6, k), lerp(1.95, 1.85, k), lerp(3.4, 2.6, k)], [-.1, 1.3, -1.2], 48);
  } else if (t < 6.5) { // cisza
    babcia.setFace('shock'); guy.g.visible = false; hemi.intensity = .55; sun.intensity = .9;
    const k = eio(rg(t, 5.3, 6.5)); setCam([0, lerp(1.75, 1.7, k), lerp(1.3, .7, k)], [0, 1.65, -1.65], 44);
  } else if (t < 8.25) { // babcia odkłada wagę
    babcia.setFace('angry'); guy.g.visible = false; const k2 = smooth(6.6, 7.8, t); babcia.shL.rotation.x = babcia.shR.rotation.x = lerp(-1.3, -.7, k2); babcia.elL.rotation.x = babcia.elR.rotation.x = -.7; babcia.shL.rotation.z = -.2; babcia.shR.rotation.z = .2;
    babcia.g.updateMatrixWorld(true); const hl = handPos(babcia, 'L'), hr = handPos(babcia, 'R'); scale.position.set(0, lerp(1.25, .83, k2), lerp(-1.05, -.05, k2) + .05); scale.position.set(0, lerp(.55, .0, k2), lerp(-.55, .05, k2)); scale.position.y += .83;
    hemi.intensity = .6; sun.intensity = 1.0;
    const k = eio(rg(t, 6.5, 8.25)); setCam([lerp(.6, .5, k), lerp(1.75, 1.7, k), lerp(1.5, 1.2, k)], [.05, 1.25, -1.3], 46);
  } else if (t < 11.5) { // to nie są jagody... TO SĄ BORÓWKI
    babcia.setFace('angry'); const r = eo(rg(t, 8.3, 8.6)); babcia.shR.rotation.x = -1.55 * r; babcia.shR.rotation.z = .1 * r; babcia.shR.rotation.y = Math.sin(t * 12) * .08 * (t > 10.4 ? 1 : 0);
    babcia.shL.rotation.x = -.5; babcia.elL.rotation.x = -1.2; babcia.elL.rotation.y = .9; scale.position.set(0, .83, .05); scale.position.y = .83;
    stand(guy, .45, .1, Math.PI + .4); guy.setFace(t > 10.4 ? 'shock' : 'meh'); if (t > 10.4) { redL.intensity = 1.6 * smooth(10.4, 10.7, t); redL.position.set(0, 2.4, 0); shake = t < 10.9 ? .012 : 0; hemi.intensity = .55; }
    const k = eio(rg(t, 8.25, 11.5)); setCam([lerp(-1.0, -.8, k), lerp(1.7, 1.72, k), lerp(1.7, 1.35, k)], [.05, 1.45, -1.4], 46);
  } else if (t < 13.2) { // pół targu się odwraca
    babcia.setFace('angry'); guy.setFace('shock'); stand(guy, .55, .5, Math.PI); const s = eo(rg(t, 11.6, 12.2)); ziem.head.rotation.y = .7 * s; kwiat.head.rotation.y = -.7 * s; ziem.setFace(t > 12.2 ? 'shock' : 'n'); kwiat.setFace(t > 12.2 ? 'shock' : 'n');
    BY.forEach((P, i) => { const [x, z, ry] = BYP[i]; P.g.rotation.y = lerp(ry, Math.atan2(-x, -1.0 - z) , s); P.setFace('shock'); });
    const k = eio(rg(t, 11.5, 13.2)); setCam([lerp(.2, 0, k), lerp(2.3, 2.4, k), lerp(5.2, 5.6, k)], [0, 1.2, -1.2], 52);
  } else if (t < 16.1) { // pan od ziemniaków: czarne jagody!
    ziem.setFace('angry'); ziem.g.rotation.y = .35; BY.forEach(P => P.g.visible = false); const r = eo(rg(t, 13.3, 13.6)); ziem.shL.rotation.x = ziem.shR.rotation.x = -2.7 * r + Math.sin(t * 10) * .15 * r; ziem.shL.rotation.z = .3 * r; ziem.shR.rotation.z = -.3 * r;
    hold(ziem, flying[0], 'R', .04, 1.4); flying[0].material = M.potato;
    const k = eio(rg(t, 13.2, 16.1)); setCam([lerp(-1.75, -1.8, k), lerp(1.85, 1.8, k), lerp(1.5, 1.2, k)], [-2.3, 1.45, -2.0], 46);
  } else if (t < 18.85) { // pani od kwiatów: jagody tylko z lasu!
    kwiat.setFace('angry'); kwiat.g.rotation.y = -.35; BY.forEach(P => P.g.visible = false); const r = eo(rg(t, 16.2, 16.5)); kwiat.shR.rotation.set(-2.5 * r, 0, -.2 + Math.sin(t * 14) * .25 * r); kwiat.shL.rotation.x = -.95; kwiat.shL.rotation.z = .3; kwiat.elL.rotation.x = -1.2; kwiat.elL.rotation.y = .9;
    const k = eio(rg(t, 16.1, 18.85)); setCam([lerp(1.75, 1.8, k), lerp(1.85, 1.8, k), lerp(1.5, 1.2, k)], [2.3, 1.45, -2.0], 46);
  } else if (t < 20.9) { // wojna domowa
    chaos(); guy.setFace('shock'); stand(guy, .6, .6, Math.PI + Math.sin(t * 6) * .4); redL.intensity = 1.5; redL.position.set(0, 2.6, .5); hemi.intensity = .55; sun.intensity = .9; shake = .008;
    const k = eio(rg(t, 18.85, 20.9)); setCam([lerp(-.3, .3, k), lerp(2.2, 2.1, k), lerp(4.9, 4.5, k)], [0, 1.25, -1.3], 52);
  } else if (t < 23.5) { // a ja stoję z puszką
    chaos(); redL.intensity = .9; redL.position.set(0, 2.6, -1.5); stand(guy, 0, .45, 0); guy.setFace('meh'); sweat.visible = true; sweat.position.y = .3 - (t * .3 % .2);
    guy.shR.rotation.x = -1.1; guy.elR.rotation.x = -.9; guy.shR.rotation.z = -.25; hold(guy, tin, 'R', .06, 2.4); tin.rotation.set(1.25, 0, 0);
    const k = eio(rg(t, 20.9, 23.5)); setCam([lerp(.3, .25, k), lerp(1.55, 1.5, k), lerp(3.0, 2.6, k)], [.05, 1.35, -.2], 48);
  } else if (t < 29.2) { // hero: 200 mg, 0 nik, 0 tyt, aromat borówki
    [guy, babcia, ziem, kwiat, ...BY].forEach(P => P.g.visible = false); tin.visible = true; tin.scale.setScalar(2.2); const lo = eo(rg(t, 23.55, 24.0));
    tin.position.set(.3, .86 + .12 * lo + Math.sin(t * 1.6) * .012, -.85); tin.rotation.set(.5 * lo, Math.sin(t * .7) * .25, 0);
    pouch.visible = true; const r = eo(rg(t, 24.2, 24.9)); pouch.position.set(.3 + r * .3, .9 + r * .22, -.8); pouch.rotation.set(Math.sin(t * 1.3) * .4, t * 1.2, Math.cos(t) * .3); pouch.scale.setScalar(1.6 * (1 + r * .7));
    if (t > 27.6) berries.forEach(b => { const u = b.userData; const a = u.a + t * u.s; b.visible = true; b.position.set(.3 + Math.cos(a) * u.r, 1.0 + u.y + Math.sin(t * 2 + u.a) * .03, -.85 + Math.sin(a) * u.r); b.rotation.set(t, t * u.s, 0); b.scale.setScalar(eo(rg(t, 27.6, 28.0))); });
    heroL.intensity = .9; heroL.position.set(.4, 1.5, -.2); sparkle(glow, t, .3, .95, -.85, .35); hemi.intensity = .7; sun.intensity = 1.0;
    const k = rg(t, 23.5, 29.2); const a = lerp(-.55, .45, eio(k)); setCam([.38 + Math.sin(a) * 1.3, lerp(1.2, 1.18, k), -.85 + Math.cos(a) * 1.3], [.4, 1.05, -.85], 46);
  } else if (t < 31.8) { // albo jagody... już sam nie wiem
    stand(guy, 0, .45, 0); guy.setFace('meh'); guy.head.rotation.z = .25; qs.forEach((q, i) => { q.visible = t > 29.4 + i * .3; q.rotation.z = Math.sin(t * 4 + i) * .3; });
    guy.shL.rotation.x = -2.4; guy.elL.rotation.x = -1.4; guy.shL.rotation.z = .5; hold(guy, tin, 'R', .04, 1.8); tin.rotation.set(1.0, 0, 0); guy.shR.rotation.x = -.9; guy.elR.rotation.x = -.8;
    babcia.g.visible = false; ziem.g.visible = false; kwiat.g.visible = false;
    const k = eio(rg(t, 29.2, 31.8)); setCam([lerp(-.1, -.12, k), lerp(1.65, 1.62, k), lerp(3.4, 3.0, k)], [.12, 1.5, .45], 46);
  } else if (t < 36.4) { // babcia: blueberry to borówka i koniec tematu
    babcia.setFace(t < 33.6 ? 'n' : 'angry'); guy.g.visible = false; scale.position.set(.55, .83, .05);
    const r = eo(rg(t, 31.9, 32.3)); babcia.shR.rotation.x = -1.5 * r; babcia.elR.rotation.x = -1.1 * r; babcia.shR.rotation.z = -.35 * r; babcia.head.rotation.x = .2; babcia.head.rotation.y = -.15; hold(babcia, tin, 'R', .05, 2.2); tin.rotation.set(1.3, 0, -.4);
    if (t > 33.4) { const s2 = smooth(33.4, 33.7, t), d = smooth(35.0, 35.15, t); babcia.shL.rotation.x = lerp(-1.6, -.6, d) * s2; babcia.elL.rotation.x = -.4 * s2; if (t > 35.1 && t < 35.35) shake = .012; }
    sparkle(glow, t, tin.position.x, tin.position.y, tin.position.z, .3);
    const k = eio(rg(t, 31.8, 36.4)); setCam([lerp(.45, .35, k), lerp(1.75, 1.72, k), lerp(1.6, 1.3, k)], [0, 1.45, -1.5], 46);
  } else if (t < 38.7) { // wzięła dwie = 10% taniej
    [guy, ziem, kwiat, ...BY].forEach(P => P.g.visible = false); babcia.setFace('happy'); tin.visible = tin2.visible = true; tin.scale.setScalar(2.0); tin2.scale.setScalar(2.0);
    const a = eo(rg(t, 36.45, 36.9)), b = eo(rg(t, 37.05, 37.5)); tin.position.set(lerp(-.4, .18, a), .86, -.76); tin.rotation.y = (1 - a) * 4; tin2.position.set(lerp(.9, .46, b), .86, -.76); tin2.rotation.y = -(1 - b) * 4;
    heroL.intensity = 1.0; heroL.position.set(.3, 1.4, 0); sparkle(glow, t, .32, .92, -.76, .35); if (t > 37.5) sparkle(spk, t * 1.4, .32, 1.0, -.76, .45);
    const k = rg(t, 36.4, 38.7); setCam([.32, lerp(1.22, 1.2, k), lerp(.1, .02, k)], [.32, .9, -.76], 46);
  } else if (t < 44.5) { // jagoda czy borówka? komentarze
    chaos(); redL.intensity = .6; redL.position.set(0, 2.6, -1.2); stand(guy, .75, .8, -.2); guy.setFace('happy'); const s = eo(rg(t, 38.8, 39.1)); guy.shL.rotation.z = 1.0 * s; guy.shR.rotation.z = -1.0 * s; guy.elL.rotation.x = guy.elR.rotation.x = -1.2 * s;
    hold(guy, tin, 'R', .05, 1.6); tin.rotation.x = 1.2;
    const k = eio(rg(t, 38.7, 44.5)); setCam([lerp(.1, -.1, k), lerp(2.0, 1.9, k), lerp(5.0, 4.6, k)], [.1, 1.2, -.7], 52);
  } else { // CTA backdrop
    [guy, ziem, kwiat, ...BY].forEach(P => P.g.visible = false); babcia.setFace('happy'); tin.visible = tin2.visible = true; tin.scale.setScalar(2.0); tin2.scale.setScalar(2.0); tin.position.set(.18, .86, -.76); tin2.position.set(.46, .86, -.76);
    heroL.intensity = 1.0; heroL.position.set(.3, 1.4, 0); sparkle(glow, t, .32, .92, -.76, .35);
    const k = rg(t, 44.5, 48.6); setCam([.32, lerp(1.22, 1.2, k), lerp(.1, .04, k)], [.32, .9, -.76], 46);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('targ', .2, 1.9); P('pyt', 4.2, 5.3); P('cisza', 5.5, 6.5); P('nie', 8.4, 10.4); P('bor', 10.5, 11.5); P('pol', 11.8, 13.2); P('czj', 14.6, 16.1); P('las', 17.1, 18.85); P('woj', 19.2, 20.9);
  P('aja', 21.1, 23.5); P('nm', 23.6, 29.2); P('t200', 23.9, 29.2); P('nik', 25.8, 29.2); P('tyt', 26.8, 29.2); P('aro', 27.9, 29.2); P('albo', 29.4, 31.8); P('bb', 33.8, 35.1); P('kon', 35.1, 36.4); P('kup2', 37.3, 38.7);
  P('tj', 40.0, 44.5); P('vs', 40.4, 44.5); P('tbo', 40.7, 44.5); P('kom', 41.6, 44.5);
  const cta = rg(t, 44.5, 44.9); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(44.58); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 45.0 ? 1 : 0)));
  const c3 = pop(44.8); show('kupcta', c3, 0, (.85 + .15 * c3) * (1 + .04 * Math.sin(t * 7 + 1) * (t > 45.3 ? 1 : 0)));
  show('warn', pop(45.0) * .95, 0, 1);
  captions(t);
}
