// ===== POUCHER BLUEBERRY explainer (smooth 3D): jagoda czy borówka? — cross-sections =====
seed = 31;
const S = studio(0x0a0a16, 0x14142a, 2.4); S.floor.scale.setScalar(4); scene.fog.color.set(0x0a0a16);
const puL = new THREE.PointLight(0x9a5aff, 0, 6, 1.5); scene.add(puL);
const blL = new THREE.PointLight(0x5a8aff, 0, 6, 1.5); scene.add(blL);
const T = {};
T.lid = imgTex('prodraw'); T.lid.repeat.set(.70, .70); T.lid.offset.set(.15, .187);
T.inJ = tex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, '#c04ad8'); gr.addColorStop(.55, '#7a1a9a'); gr.addColorStop(.92, '#3a0a5a'); gr.addColorStop(1, '#1a0828'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 20 + rnd() * 60; g.fillStyle = '#e8a0f0'; g.beginPath(); g.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 4, 2.5, a, 0, 7); g.fill(); } });
T.inB = tex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, '#f0f8d0'); gr.addColorStop(.6, '#d8ecb0'); gr.addColorStop(.9, '#b8d890'); gr.addColorStop(.96, '#4a5aa8'); gr.addColorStop(1, '#2a3a7a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 22; i++) { const a = rnd() * 6.28, r = 15 + rnd() * 55; g.fillStyle = '#a8b878'; g.beginPath(); g.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 4, 2.5, a, 0, 7); g.fill(); } });
T.coin = tex(256, 256, (g) => { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = '#e0a800'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-10%', 128, 134); });
const M = {
  black: std({ color: 0x0a0a0c, roughness: .22, metalness: .45 }), lid: std({ map: T.lid, roughness: .3 }), tray: std({ color: 0x141014, roughness: .6 }), pouch: std({ color: 0xf6f4fa, roughness: .85 }),
  glow: basicM({ color: 0x9a5aff, transparent: true, opacity: 0, depthWrite: false }),
  jag: std({ color: 0x1c1438, roughness: .35, metalness: .05 }), bor: std({ color: 0x4a5ab0, roughness: .62 }), sepJ: std({ color: 0x2a1a3a, roughness: .5 }), sepB: std({ color: 0x3a4a80, roughness: .6 }),
  inJ: std({ map: T.inJ, roughness: .4, side: THREE.DoubleSide }), inB: std({ map: T.inB, roughness: .45, side: THREE.DoubleSide }), blade: std({ color: 0xe8ecf4, roughness: .1, metalness: 1 }), handle: std({ color: 0x2a1a10, roughness: .5 }),
  trunk: std({ color: 0x5a3a1a, roughness: .7 }), pine: std({ color: 0x1f6a3a, roughness: .6 }), bush: std({ color: 0x2f8a4a, roughness: .6 }), soil: std({ color: 0x4a3420, roughness: .9 }), stain: basicM({ color: 0x7a1aa8, transparent: true, opacity: .0 }),
  red: std({ color: 0xff2030, roughness: .3, emissive: 0x600008 }), coin: std({ map: T.coin, roughness: .25, metalness: .3 }), coinE: std({ color: 0xe0a800, roughness: .25, metalness: .5 }),
};
function tinM(parent) { const t = grp(parent); cyl(t, .35, .35, .1, M.black, 0, .05, 0, 64); t.tray = cyl(t, .32, .32, .005, M.tray, 0, .098, 0, 64);
  t.lid = grp(t, 0, .1, 0); cyl(t.lid, .358, .358, .035, M.black, 0, .0175, 0, 64); const face = mesh(t.lid, new THREE.CircleGeometry(.345, 64), M.lid, 0, .0352, 0); face.rotation.x = -Math.PI / 2;
  t.ring = tor(t.lid, .356, .005, M.glow, 0, .035, 0); t.ring.rotation.x = Math.PI / 2; t.ps = [];
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; const p = rbox(t, .13, .022, .052, .011, M.pouch, Math.cos(a) * .2, .112, Math.sin(a) * .2); p.rotation.y = -a; t.ps.push(p); } return t; }
// berry = two halves; half +1 = hemisphere z>=0 (cut face -z), half -1 = z<=0 (cut face +z)
function berry(r, skin, inside, sep) { const B = grp(scene); B.r = r; B.h = [1, -1].map(s => { const pivot = grp(B); const h = grp(pivot); mesh(h, new THREE.SphereGeometry(r, 48, 32, s > 0 ? 0 : Math.PI, Math.PI), skin, 0, 0, 0);
    const capM = mesh(h, new THREE.CircleGeometry(r * .995, 48), inside, 0, 0, 0); capM.rotation.y = s > 0 ? Math.PI : 0; pivot.rotation.y = Math.PI / 2; pivot.s = s; return pivot; });
  const crown = grp(B, 0, r * .96, 0); for (let i = 0; i < 5; i++) { const l = sph(crown, r * .16, sep, Math.cos(i * 1.257) * r * .13, 0, Math.sin(i * 1.257) * r * .13, 12); l.scale.set(1.3, .3, .6); l.rotation.y = -i * 1.257; } tor(crown, r * .1, r * .03, sep, 0, -.005, 0).rotation.x = Math.PI / 2; B.crown = crown; return B; }
const J = berry(.16, M.jag, M.inJ, M.sepJ), BO = berry(.24, M.bor, M.inB, M.sepB);
function openBerry(B, o, x, y) { B.position.set(x, y, 0); B.h.forEach(p => { p.rotation.y = p.s > 0 ? lerp(Math.PI / 2, Math.PI * .86, o) : lerp(Math.PI / 2, Math.PI * .14, o); p.position.set(p.s * o * B.r * 1.15, 0, -o * B.r * .2); }); B.crown.visible = o < .02; }
const knife = grp(scene); rbox(knife, .012, .16, .75, .005, M.blade, 0, 0, 0); rbox(knife, .04, .1, .32, .02, M.handle, 0, .02, .52);
// forest (behind jagoda) and plantation (behind borówka)
const FOR = grp(scene, -1.2, 0, -2.6); for (let i = 0; i < 7; i++) { const t = grp(FOR, (i % 4) * .45 - .7 + (i > 3 ? .22 : 0), 0, (i > 3 ? -.5 : 0)); cyl(t, .03, .04, .2, M.trunk, 0, .1, 0, 10); const h = .55 + rnd() * .3; mesh(t, new THREE.ConeGeometry(.2, h, 14), M.pine, 0, .2 + h / 2, 0); mesh(t, new THREE.ConeGeometry(.15, h * .7, 14), M.pine, 0, .3 + h * .7, 0); }
const PLA = grp(scene, 1.3, 0, -2.4); for (let r = 0; r < 2; r++) { box(PLA, 1.8, .03, .22, M.soil, 0, .015, -r * .55); for (let i = 0; i < 5; i++) { const b = sph(PLA, .15, M.bush, -.72 + i * .36, .17, -r * .55, 20); b.scale.set(1, .9, 1); for (let q = 0; q < 4; q++) sph(PLA, .03, M.bor, -.72 + i * .36 + Math.cos(q * 1.6) * .12, .2 + (q % 2) * .06, -r * .55 + .1, 10); } }
const tongue = grp(scene); const stains = []; for (let i = 0; i < 3; i++) { const f = cap(tongue, .03, .12, std({ color: 0xf0c0a0, roughness: .6 }), -.08 + i * .08, 0, 0); stains.push(cap(tongue, .031, .04, M.stain, -.08 + i * .08, .07, 0)); }
// pouch & tins
const P1 = grp(scene); rbox(P1, .13, .022, .052, .011, M.pouch); P1.scale.setScalar(4.2);
const xs = [0, 1].map(() => { const g = grp(scene); const a = rbox(g, .32, .05, .05, .02, M.red); a.rotation.z = .785; const b = rbox(g, .32, .05, .05, .02, M.red); b.rotation.z = -.785; return g; });
const BT = tinM(scene); BT.ps.forEach(p => p.visible = false); BT.scale.setScalar(.8);
const HT = tinM(scene); HT.position.set(50, 0, 0);
const TW = grp(scene, 60, 0, 0); const tA = tinM(TW), tB = tinM(TW);
const coin = grp(scene); cyl(coin, .2, .2, .035, M.coinE, 0, 0, 0, 64); const cF = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, .0181, 0); cF.rotation.x = -Math.PI / 2; const cB = mesh(coin, new THREE.CircleGeometry(.19, 64), M.coin, 0, -.0181, 0); cB.rotation.x = Math.PI / 2;
const HERO = tinM(scene); HERO.position.set(70, 0, 0); HERO.ps.forEach(p => p.visible = false);
const motes = partSet(36, new THREE.SphereGeometry(.006, 8, 6), basicM({ color: 0xb08aff })); const conf = partSet(40, new THREE.BoxGeometry(.02, .002, .012), std({ color: 0xffd400, roughness: .4 }));
const vtx = new THREE.Vector3();

function renderAt(t) {
  seed = 5; const k = (a, b) => rg(t, a, b);
  [J, BO, knife, FOR, PLA, tongue, P1, BT, HT, TW, coin, HERO, ...xs].forEach(o => o.visible = false); [motes, conf].forEach(a => a.forEach(m => m.visible = false));
  M.glow.opacity = 0; puL.intensity = 0; blL.intensity = 0; scene.background.set(0x0a0a16); J.rotation.set(0, 0, 0); BO.rotation.set(0, 0, 0); J.scale.setScalar(1); BO.scale.setScalar(1);
  const keyAt = (x, y = 0) => { S.key.target.position.set(x, y, 0); S.key.position.set(x + 3, 6, 4); };
  const moteFx = (cx, cy, cz, r) => motes.forEach(m => { const u = m.userData; m.visible = true; const a = u.a + t * (.2 + u.s * .3); m.position.set(cx + Math.cos(a) * r * (.5 + u.r), cy + u.y * r + Math.sin(t + u.a) * .03, cz + Math.sin(a) * r * (.5 + u.r)); });
  const JX = -.32, BX = .3, JY = .2, BY = .28;

  if (t < 5.5) { // jagoda czy borówka? spór od lat -> rozetnijmy obie
    J.visible = BO.visible = true; keyAt(0, .2); puL.intensity = 1.6; puL.position.set(-.5, .7, .8); blL.intensity = 1.6; blL.position.set(.5, .7, .8);
    openBerry(J, eio(k(4.55, 5.0)), JX, JY); openBerry(BO, eio(k(4.9, 5.4)), BX, BY); if (t < 4.9) { J.rotation.y = t * .6; BO.rotation.y = -t * .5; }
    if (t > 4.25 && t < 4.95) { knife.visible = true; const second = t > 4.6; const d = eio(second ? k(4.6, 4.9) : k(4.25, 4.55)); const bx = second ? BX : JX, by = second ? BY : JY, br = second ? .24 : .16; knife.position.set(bx, lerp(by + br + .15, by - br - .02, d), .05); knife.rotation.set(0, 0, 0); }
    moteFx(0, .2, 0, .8); const c = eio(k(0, 5.5)); setCam([lerp(-.1, 0, c), lerp(.8, .72, c), lerp(3.3, 3.0, c)], [0, .26, 0], 40);
  } else if (t < 12.9) { // jagoda: borówka czarna, las, fioletowa w środku, barwi język
    J.visible = true; keyAt(-.3, .2); openBerry(J, 1, JX, JY); puL.intensity = 2.0; puL.position.set(-.3, .6, .8);
    FOR.visible = t > 7.7; FOR.scale.setScalar(eo(k(7.7, 8.3)));
    const c = eio(k(5.5, 12.9)); setCam([lerp(-.25, -.36, c), lerp(.62, .58, c), lerp(2.0, 1.75, c)], [-.33, lerp(.26, .3, c), 0], 40);
  } else if (t < 20.6) { // borówka amerykańska: większa, plantacje, jasnozielona, = blueberry
    BO.visible = true; keyAt(.3, .2); openBerry(BO, 1, BX, BY); blL.intensity = 2.0; blL.position.set(.4, .7, .9);
    PLA.visible = t > 15.1; PLA.scale.setScalar(eo(k(15.1, 15.7)));
    const c = eio(k(12.9, 20.6)); setCam([lerp(.25, .3, c), lerp(.78, .74, c), lerp(2.95, 2.75, c)], [.3, lerp(.3, .32, c), 0], 40);
  } else if (t < 27.3) { // czyli na puszce jest borówka. formalnie. liczy się smak
    BO.visible = true; keyAt(.6, .2); BO.scale.setScalar(1); const w = eo(k(20.7, 21.4)); openBerry(BO, 1 - eio(k(20.7, 21.3)), BX, BY); BO.rotation.y = (t - 21.3) * .4 * (t > 21.3 ? 1 : 0);
    BT.visible = true; BT.position.set(1.02, .02 + (1 - w) * .8 + Math.sin(t * 1.5) * .015, 0); BT.rotation.set(.5 * w, -.35, 0); M.glow.opacity = .7; blL.intensity = 1.8; blL.position.set(.6, .7, .9); puL.intensity = 1.4; puL.position.set(1.1, .7, .8);
    if (t > 24.5) moteFx(.62, .2, 0, .7);
    const c = eio(k(20.6, 27.3)); setCam([lerp(.66, .68, c), lerp(.9, .85, c), lerp(3.5, 3.3, c)], [.68, .3, 0], 40);
  } else if (t < 34.55) { // 200 mg/woreczek = 333 mg/g, extreme
    P1.visible = true; keyAt(20, .3); scene.background.set(0x0c0818); puL.intensity = 2.4; puL.position.set(20.4, .8, .8); P1.position.set(20, .35 + Math.sin(t * 1.4) * .03, 0); P1.rotation.set(.35 + Math.sin(t * .8) * .1, -.5 + (t - 27.3) * .2, .15);
    moteFx(20, .1, 0, .5); const c = eio(k(27.3, 34.55)); setCam([20 + lerp(.25, -.15, c), lerp(.95, .85, c), lerp(1.8, 1.55, c)], [20, .35, 0], 38);
  } else if (t < 36.42) { // 0 nikotyny, 0 tytoniu
    P1.visible = true; keyAt(20, .3); scene.background.set(0x0c0818); puL.intensity = 2.4; puL.position.set(20.4, .8, .8); P1.position.set(20, .3, 0); P1.rotation.set(.35, -.5 + (34.55 - 27.3) * .2, .15);
    xs.forEach((x, i) => { const a = eo(k(34.6 + i * .8, 34.9 + i * .8)); x.visible = a > 0; x.scale.setScalar(a); x.position.set(20 + (i ? .2 : -.2), .8, .2); x.scale.multiplyScalar(.8); });
    setCam([20, 1.0, 2.5], [20, .5, 0], 38);
  } else if (t < 38.2) { // 20 woreczków
    HT.visible = true; keyAt(50); M.glow.opacity = .7; puL.intensity = 2; puL.position.set(50, .6, .5); HT.lid.position.set(0, .65, -.25); HT.lid.rotation.x = -1.1;
    HT.ps.forEach((p, i) => { const a = eo(k(36.5 + i * .05, 36.75 + i * .05)); p.visible = a > 0; p.scale.setScalar(a * (1 + .3 * Math.sin(a * Math.PI))); });
    const c = eio(k(36.42, 38.2)); setCam([50 + lerp(.12, -.05, c), lerp(1.95, 1.8, c), lerp(1.35, 1.2, c)], [50, .12, 0], 38);
  } else if (t < 40.35) { // weź dwie = 10% taniej
    TW.visible = true; keyAt(60, .2); puL.intensity = .8; puL.position.set(60, .3, 1.2); M.glow.opacity = .6;
    [tA, tB].forEach((tt, j) => { const a = eio(k(38.25 + j * .25, 38.75 + j * .25)); tt.position.set((j ? .4 : -.4) + (j ? 1 : -1) * (1 - a) * 1.2, 0, 0); tt.rotation.y = (j ? -1 : 1) * (1 - a) * 3; tt.lid.position.set(0, .1 + a * .5, -.3 * a); tt.lid.rotation.x = .95 * a; tt.ps.forEach(p => p.visible = a > .9); });
    coin.visible = t > 39.0; const d = k(39.05, 39.55); const bounce = d < 1 ? (1 - d * d) * 1.2 : Math.abs(Math.sin((t - 39.55) * 7)) * .05 * Math.max(0, 1 - (t - 39.55) * 1.5);
    coin.position.set(60, .6 + bounce, .35); coin.rotation.set(Math.PI / 2 - .25, 0, Math.sin(t * 2) * .15);
    conf.forEach(p => { const u = p.userData; p.visible = t > 39.4; const tt = t - 39.4; p.position.set(60 + Math.cos(u.a) * u.r * .9 * Math.min(1, tt * 2), .8 + u.y * .5 + tt * .4 - tt * tt * .6, .35 + Math.sin(u.a) * .4); p.rotation.set(t * 4 * u.s, t * 3, u.a); });
    const c = eio(k(38.2, 40.35)); setCam([60, lerp(2.5, 2.35, c), lerp(3.4, 3.2, c)], [60, .3, .05], 40);
  } else if (t < 43.86) { // warning hero
    HERO.visible = true; HERO.rotation.y = (t - 40.35) * .3; M.glow.opacity = .7 + .3 * Math.sin(t * 3); puL.intensity = 2.5; puL.position.set(70, .6, .7); moteFx(70, .2, 0, .6); keyAt(70);
    const c = eio(k(40.35, 43.86)); setCam([70 + lerp(.1, 0, c), lerp(1.3, 1.4, c), lerp(1.5, 1.3, c)], [70, .1, 0], 38);
  } else { // jagoda czy borówka? komentarze + CTA backdrop
    J.visible = BO.visible = true; keyAt(0, .2); openBerry(J, 0, JX, JY); openBerry(BO, 0, BX, BY); J.rotation.y = t * .6; BO.rotation.y = -t * .5; J.position.y = JY + Math.sin(t * 2) * .02; BO.position.y = BY + Math.sin(t * 2 + 1) * .02;
    puL.intensity = 1.8; puL.position.set(-.5, .7, .8); blL.intensity = 1.8; blL.position.set(.5, .7, .8); moteFx(0, .2, 0, .8);
    const c = eio(k(43.86, 51.5)); setCam([0, lerp(.8, .82, c), lerp(3.1, 2.95, c)], [0, .27, 0], 40);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .3)); const tag = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  const vsOn = (a, b) => { tag('vj', a, b); tag('vv', a + .2, b); tag('vb', a + .4, b); };
  vsOn(.15, 2.2); tag('tspor', 2.3, 4.3); tag('tciach', 4.35, 5.5);
  tag('tj1', 5.7, 12.9); tag('tlas', 7.9, 12.9); callout('cjin', t > 9.4 && t < 12.9 ? rg(t, 9.4, 9.8) : 0, vtx.set(-.36, .22, .05), 60, 170); tag('tbar', 11.2, 12.9);
  tag('tb1', 13.1, 20.6); tag('tpla', 15.3, 20.6); callout('cbin', t > 16.6 && t < 20.6 ? rg(t, 16.6, 17.0) : 0, vtx.set(.24, .3, .08), -40, 190); tag('ten', 18.5, 20.6);
  tag('tpus', 21.1, 24.5); tag('tform', 23.6, 24.5); tag('tsmak', 24.6, 27.3);
  tag('t200', 27.6, 34.55); tag('t333', 30.4, 34.55); tag('text', 33.1, 34.55);
  tag('tnik', 34.65, 36.42); tag('ttyt', 35.45, 36.42); tag('t20', 36.5, 38.2); tag('t2p', 38.3, 40.35); tag('tkup', 39.2, 40.35);
  show('twarn', t > 40.4 && t < 43.86 ? pop(40.4) : 0, 0, 1);
  vsOn(44.0, 47.6); tag('tkom', 45.6, 47.6);
  const cta = rg(t, 47.6, 48.0); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(47.66); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 48.2 ? 1 : 0)));
  const c3 = pop(47.9); show('tkupc', c3, 0, (.85 + .15 * c3)); show('t18', pop(48.1), 0, 1);
  captions(t);
}
