// ===== DROPS explainer (smooth 3D): one drop, slowed down 1000x =====
seed = 31;
const S = studio(0x140a06, 0x1c110a, 2.2); S.floor.scale.setScalar(3);
const warm = new THREE.PointLight(0xffb060, 0, 6, 1.6); scene.add(warm);
const back = new THREE.PointLight(0xff8a3a, 0, 8, 1.4); scene.add(back);
const T = {};
T.label = (c, flav) => tex(512, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let k = 0; k < 2; k++) { const o = k * 256;
  g.fillStyle = '#ffe23a'; g.font = '900 44px sans-serif'; g.textAlign = 'center'; g.fillText('F**KING', o + 128, 62); g.fillText('DELICIOUS', o + 128, 106);
  g.fillStyle = '#fff'; g.font = '700 26px sans-serif'; g.fillText('FLAVOUR DROPS', o + 128, 142); g.font = '700 20px sans-serif'; g.fillText('★ ZERO SUGAR', o + 128, 172);
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.roundRect(o + 70, 190, 116, 34, 10); g.fill(); g.fillStyle = c; g.font = '800 20px sans-serif'; g.fillText(flav, o + 128, 214);
  g.fillStyle = '#fff'; g.font = '700 18px sans-serif'; g.fillText('50 ml', o + 220, 244); } }, true);
T.swirl = tex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.translate(256, 256); for (let s = 0; s < 3; s++) { g.beginPath(); for (let a = 0; a < 12; a += .05) { const r = a * 18; const x = Math.cos(a + s * 2.1) * r, y = Math.sin(a + s * 2.1) * r; a ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.strokeStyle = s === 1 ? 'rgba(255,214,150,.85)' : 'rgba(214,140,60,.9)'; g.lineWidth = 26 - s * 6; g.lineCap = 'round'; g.stroke(); } });
T.cookie = tex(256, 256, (g) => { g.fillStyle = '#c88a48'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 400; i++) { g.fillStyle = rnd() < .5 ? 'rgba(255,220,160,.25)' : 'rgba(120,70,30,.25)'; g.fillRect(rnd() * 256, rnd() * 256, 4, 4); } });
T.oat = tex(256, 256, (g) => { g.fillStyle = '#e8d8b0'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 260; i++) { g.fillStyle = rnd() < .5 ? '#f8ecd0' : '#cdb488'; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 9, 5, rnd() * 3, 0, 7); g.fill(); } });
const LC = [['#e8862a', 'CARAMEL'], ['#2ab8c8', 'COCONUT'], ['#2a6ad8', 'COOKIE'], ['#b8283a', 'MULLED WINE'], ['#8a3ad8', 'CHOCOLATE'], ['#e82a8a', 'RASPBERRY'], ['#f0c820', 'BANANA'], ['#2a9a4a', 'HAZELNUT'], ['#d82a2a', 'CHERRY'], ['#e8a060', 'VANILLA']];
const M = {
  glass: glassM({ color: 0xffd8a0, opacity: .28, roughness: .02 }), liquid: std({ color: 0xb8641c, roughness: .05, transparent: true, opacity: .85 }), cap: std({ color: 0xf6f6f2, roughness: .35 }), bulb: std({ color: 0xffffff, roughness: .5 }),
  drop: new THREE.MeshPhysicalMaterial({ color: 0xd88a2a, roughness: .02, clearcoat: 1, transmission: .35, thickness: .3, emissive: 0x3a1a04 }),
  coffee: std({ color: 0x2a1408, roughness: .06, metalness: .1 }), crema: std({ color: 0x8a5a2a, roughness: .2 }), cup: std({ color: 0xfafaf6, roughness: .22 }),
  swirl: new THREE.MeshStandardMaterial({ map: T.swirl, transparent: true, opacity: 0, roughness: .08, depthWrite: false }),
  rip: [0, 1, 2].map(() => new THREE.MeshStandardMaterial({ color: 0x4a2a14, roughness: .05, transparent: true, opacity: 0 })),
  steam: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .12, depthWrite: false }), mote: basicM({ color: 0xffd8a0, transparent: true, opacity: .6 }),
  oat: std({ map: T.oat, roughness: .8 }), bowl: std({ color: 0x2a5a8a, roughness: .3 }), pud: std({ color: 0xf4e8d0, roughness: .5 }), choc: std({ color: 0x4a2414, roughness: .3 }),
  cocoS: std({ color: 0x5a3418, roughness: .9 }), cocoW: std({ color: 0xfaf8f2, roughness: .6 }), cookie: std({ map: T.cookie, roughness: .8 }), chip: std({ color: 0x2a1408, roughness: .5 }),
  wine: std({ color: 0x8a0a1a, roughness: .05, transparent: true, opacity: .9 }), orange: std({ color: 0xff8a1a, roughness: .5 }), cinna: std({ color: 0x8a4a1a, roughness: .8 }),
  ruler: std({ color: 0xffd400, roughness: .4 }),
};
const LBL = LC.map(([c, n]) => std({ map: T.label(c, n), roughness: .35 }));
// ---- bottle
function bottle(parent, li = 0) { const b = grp(parent);
  lathe(b, [[0, 0], [.11, 0], [.12, .02], [.12, .26], [.1, .3], [.05, .33], [.045, .36], [0, .36]], M.glass, 0, 0, 0, 48).castShadow = false;
  cyl(b, .108, .108, .22, M.liquid, 0, .125, 0, 40).castShadow = false; const lb = mesh(b, new THREE.CylinderGeometry(.1225, .1225, .17, 48, 1, true), LBL[li], 0, .13, 0);
  cyl(b, .055, .055, .07, M.cap, 0, .39, 0, 32); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; box(b, .006, .06, .008, M.cap, Math.cos(a) * .056, .39, Math.sin(a) * .056).rotation.y = -a; }
  cap(b, .032, .05, M.bulb, 0, .48, 0); b.label = lb; return b; }
// ---- CUP (x = 0): opening dropper + caramel spread
const CUP = grp(scene, 0, 0, 0);
lathe(CUP, [[0, 0], [.42, 0], [.46, .02], [.44, .04], [0, .04]], M.cup); // saucer
const cupB = lathe(CUP, [[0, .04], [.16, .04], [.24, .1], [.29, .26], [.3, .34], [.285, .34], [.275, .27], [.23, .12], [0, .08]], M.cup);
const hdl = tor(CUP, .07, .018, M.cup, .32, .22, 0, Math.PI * 1.2); hdl.rotation.z = -Math.PI * .6;
const cupC = cyl(CUP, .279, .279, .01, M.coffee, 0, .315, 0, 48); const cupSw = mesh(CUP, new THREE.CircleGeometry(.27, 48), M.swirl, 0, .322, 0); cupSw.rotation.x = -Math.PI / 2; cupSw.castShadow = false;
const dropB = bottle(scene, 0); dropB.rotation.z = Math.PI; dropB.position.set(0, 1.45, 0); dropB.scale.setScalar(1.1);
const drop0 = sph(scene, .022, M.drop, 0, 0, 0, 32);
const steam = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 8), M.steam); s.userData = { o: i / 6, x: (rnd() - .5) * .2 }; scene.add(s); steam.push(s); }
// ---- MACRO coffee (x = 10)
const MAC = grp(scene, 10, 0, 0); const surf = mesh(MAC, new THREE.CircleGeometry(6, 96), M.coffee, 0, .001, 0); surf.rotation.x = -Math.PI / 2;
const crater = mesh(MAC, new THREE.CircleGeometry(.4, 48), std({ color: 0x1a0a04, roughness: .05 }), 0, .003, 0); crater.rotation.x = -Math.PI / 2;
const wall = mesh(MAC, new THREE.CylinderGeometry(.4, .45, .3, 64, 1, true), std({ color: 0x3a1e0c, roughness: .05, side: THREE.DoubleSide, transparent: true, opacity: .92 }), 0, .15, 0);
const spikes = []; for (let i = 0; i < 18; i++) { const g = grp(MAC); const c = cyl(g, .012, .026, 1, M.coffee, 0, .5, 0, 12); const tip = sph(g, .032, M.drop, 0, 1, 0, 20); g.userData = { a: i / 18 * 6.28, j: .8 + rnd() * .4, c, tip }; spikes.push(g); }
const ripples = M.rip.map(m => { const r = mesh(MAC, new THREE.TorusGeometry(1, .025, 12, 96), m, 0, .01, 0); r.rotation.x = Math.PI / 2; r.castShadow = false; return r; });
const bigDrop = sph(MAC, .12, M.drop, 0, 2, 0, 48);
const macSw = mesh(MAC, new THREE.CircleGeometry(2.2, 64), M.swirl, 0, .006, 0); macSw.rotation.x = -Math.PI / 2; macSw.castShadow = false;
const motes = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.008, 8, 6), M.mote); m.userData = { x: (rnd() - .5) * 2, y: rnd() * 3, z: (rnd() - .5) * 2, s: rnd() }; scene.add(m); motes.push(m); }
// ---- HERO (x = 20)
const HERO = grp(scene, 20, 0, 0); const heroB = bottle(HERO, 0); heroB.scale.setScalar(1.6);
const rul = grp(HERO, .35, 0, 0); box(rul, .012, .82, .012, M.ruler, 0, .41, 0); box(rul, .06, .012, .012, M.ruler, 0, .004, 0); box(rul, .06, .012, .012, M.ruler, 0, .82, 0);
// ---- USES (x = 30)
const USE = grp(scene, 30, 0, 0);
const uCup = grp(USE, -.42, 0, 0); lathe(uCup, [[0, 0], [.1, 0], [.14, .14], [.15, .2], [.14, .2], [.13, .15], [.09, .02], [0, .02]], M.cup); cyl(uCup, .138, .138, .008, M.coffee, 0, .185, 0); const uh = tor(uCup, .045, .012, M.cup, .16, .12, 0); uh.rotation.z = -.3;
const uBowl = grp(USE, 0, 0, -.05); lathe(uBowl, [[0, 0], [.09, 0], [.17, .1], [.18, .13], [.17, .13], [.08, .02], [0, .02]], M.bowl); cyl(uBowl, .165, .165, .01, M.oat, 0, .115, 0);
const uPud = grp(USE, .42, 0, 0); lathe(uPud, [[0, 0], [.06, 0], [.07, .02], [.09, .22], [.085, .22], [.065, .03], [0, .03]], glassM({ opacity: .3 })); cyl(uPud, .075, .062, .12, M.pud, 0, .09, 0); cyl(uPud, .083, .077, .05, M.choc, 0, .175, 0);
const useB = bottle(USE, 0); useB.scale.setScalar(.9); const useDrops = []; for (let i = 0; i < 3; i++) useDrops.push(sph(USE, .014, M.drop, 0, 0, 0, 16));
// ---- CAROUSEL (x = 40)
const CAR = grp(scene, 40, 0, 0); const ring = grp(CAR); const carB = []; for (let i = 0; i < 10; i++) { const b = bottle(ring, i); const a = i / 10 * 6.28; b.position.set(Math.cos(a) * .72, .1, Math.sin(a) * .72); b.rotation.y = -a + Math.PI / 2; carB.push(b); }
const ped = cyl(CAR, .4, .45, .1, std({ color: 0x2a1a10, roughness: .3 }), 0, .05, 0, 64);
const coco = grp(CAR, 0, .25, 0); { const sh = mesh(coco, new THREE.SphereGeometry(.16, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.cocoS); sh.rotation.x = Math.PI; const w = mesh(coco, new THREE.CircleGeometry(.15, 40), M.cocoW, 0, .001, 0); w.rotation.x = -Math.PI / 2;
  const sh2 = mesh(coco, new THREE.SphereGeometry(.16, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.cocoS, .22, 0, .1); sh2.rotation.set(Math.PI * .7, 0, .3); }
const cookie = grp(CAR, 0, .25, 0); { cyl(cookie, .18, .18, .05, M.cookie, 0, 0, 0, 48); for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, r = rnd() * .14; sph(cookie, .022, M.chip, Math.cos(a) * r, .025, Math.sin(a) * r, 12).scale.y = .6; } }
const wineG = grp(CAR, 0, .12, 0); { lathe(wineG, [[0, 0], [.08, 0], [.08, .01], [.012, .02], [.012, .14], [.07, .2], [.09, .3], [.085, .36], [.08, .36], [.082, .3], [.065, .2], [0, .17]], glassM({ opacity: .3 })); cyl(wineG, .08, .065, .1, M.wine, 0, .24, 0, 32);
  const o = cyl(wineG, .06, .06, .012, M.orange, .07, .34, 0, 32); o.rotation.z = 1.3; const c1 = cyl(wineG, .01, .01, .22, M.cinna, -.03, .34, .02, 12); c1.rotation.z = -.4; }
const sp = []; for (let i = 0; i < 24; i++) { const p = new THREE.Mesh(new THREE.OctahedronGeometry(.012), basicM({ color: 0xffe0a0 })); p.userData = { a: rnd() * 6.28, r: .3 + rnd() * .3, y: rnd() }; scene.add(p); sp.push(p); }

function renderAt(t) {
  seed = 4; S.hemi.intensity = .55; const k = (a, b) => rg(t, a, b);
  CUP.visible = t < 1.92 || (t > 8.5 && t < 13.12); MAC.visible = t > 1.92 && t < 8.5; HERO.visible = (t > 13.12 && t < 17.2) || t > 25.75; USE.visible = t > 17.2 && t < 20.7; CAR.visible = t > 20.7 && t < 25.75;
  drop0.visible = false; dropB.visible = true; dropB.position.set(0, 1.45, 0); steam.forEach(s => s.visible = false); motes.forEach(m => m.visible = false); sp.forEach(p => p.visible = false);
  M.swirl.opacity = 0; M.coffee.color.set(0x2a1408); spikes.forEach(s => s.visible = false); ripples.forEach(r => r.visible = false); wall.visible = false; crater.visible = false; bigDrop.visible = false;
  coco.visible = cookie.visible = wineG.visible = false; warm.intensity = 0; back.intensity = 0; S.key.position.set(3, 6, 4); S.key.target.position.set(0, 0, 0); rul.visible = false; heroB.rotation.set(0, 0, 0); useDrops.forEach(d => d.visible = false);
  const motesAt = (cx, cy, cz, sc = 1) => motes.forEach(m => { const u = m.userData; m.visible = true; m.position.set(cx + u.x * sc, cy + ((u.y + t * .05 * u.s) % 3) * sc - 1.5 * sc, cz + u.z * sc); });
  const spark = (cx, cy, cz, sc) => sp.forEach(p => { const u = p.userData; p.visible = true; const a = u.a + t * .8; p.position.set(cx + Math.cos(a) * u.r * sc, cy + u.y * sc, cz + Math.sin(a) * u.r * sc); p.rotation.set(t, t * 1.3, 0); p.scale.setScalar(.6 + .5 * Math.sin(t * 5 + u.a)); });

  if (t < 1.92) { // a drop forms on the dropper tip
    const tip = 1.45 - .55 * 1.1; drop0.visible = true; const g = eo(k(.2, 1.0)); const fall = Math.max(0, t - 1.05);
    drop0.scale.set(g, g * (1 + .35 * k(.7, 1.05)), g); drop0.position.set(0, tip - .02 * g - fall * fall * 1.4, 0);
    warm.intensity = 3; warm.position.set(.4, 1.1, .6); back.intensity = 4; back.position.set(-.5, .9, -1.2);
    const c = eio(k(0, 1.92)); setCam([lerp(.35, .25, c), lerp(1.0, .86, c), lerp(.85, .62, c)], [0, lerp(.88, .74, c), 0], 38);
  } else if (t < 5.28) { // slowed 1000x: falling toward the coffee (macro world)
    dropB.visible = false; bigDrop.visible = true; const f = k(1.92, 5.28); const y = lerp(2.4, .12, f * f * .4 + f * .6);
    bigDrop.position.set(0, y, 0); bigDrop.scale.set(1 - .08 * Math.sin(t * 6), 1 + .1 * Math.sin(t * 6), 1 - .08 * Math.sin(t * 6)); motesAt(10, 1.5, 0, 1);
    warm.intensity = 6; warm.position.set(10.8, y + .6, 1.2); back.intensity = 8; back.position.set(9.0, 1.0, -2.5); S.key.position.set(13, 6, 4); S.key.target.position.set(10, 0, 0);
    if (t < 4.08) setCam([10.55, y + .05, 1.3], [10, y - .08, 0], 38);
    else { const c = eio(k(4.08, 5.28)); setCam([lerp(10.9, 10.95, c), lerp(.45, .22, c), lerp(1.6, 1.4, c)], [10, lerp(.4, .15, c), 0], 38); }
  } else if (t < 8.5) { // impact: crater, crown of coffee, ripples
    const e = t - 5.28, g = eo(k(5.28, 7.6)), fallB = k(7.6, 8.5);
    crater.visible = true; crater.scale.setScalar(.4 + g * .9); wall.visible = true; wall.scale.set(.6 + g * 1.1, (.25 + g * .55) * (1 - fallB * .8), .6 + g * 1.1); wall.position.y = wall.scale.y * .15;
    spikes.forEach(s => { const u = s.userData; s.visible = true; const r = (.27 + g * .5) * (1 + .1 * Math.sin(u.a * 3)); const h = (.04 + g * .32 * u.j) * (1 - fallB); s.position.set(Math.cos(u.a) * r, wall.scale.y * .3, Math.sin(u.a) * r);
      u.c.scale.y = Math.max(.01, h); u.c.position.y = h / 2; u.tip.position.y = h + .02; u.tip.scale.setScalar(.6 + g * .6); s.rotation.set(Math.sin(u.a) * .7 * g * u.j, 0, -Math.cos(u.a) * .7 * g * u.j); });
    ripples.forEach((r, i) => { const re = e - i * .45; r.visible = re > 0; r.scale.setScalar(.5 + re * .9); r.material.opacity = clamp(.9 - re * .25, 0, .9); });
    warm.intensity = 7; warm.position.set(10.9, 1.1, 1.3); back.intensity = 9; back.position.set(9.2, .8, -2.2); S.key.position.set(13, 6, 4); S.key.target.position.set(10, 0, 0); motesAt(10, 1.5, 0, 1);
    const c = k(5.28, 8.5); const a = lerp(-.25, .35, eio(c)); setCam([10 + Math.sin(a) * 2.7, lerp(.6, .8, c), Math.cos(a) * 2.7], [10, lerp(.25, .2, c), 0], 38);
  } else if (t < 13.12) { // caramel spreads through the whole cup
    dropB.visible = false; const s = eo(k(8.7, 12.3)); M.swirl.opacity = Math.min(1, s * 1.6) * (1 - k(12.3, 13.1) * .3); cupSw.scale.setScalar(.15 + s * .85); cupSw.rotation.z = -t * .35;
    M.coffee.color.lerpColors(new THREE.Color(0x2a1408), new THREE.Color(0x7a4a1c), k(10.5, 12.6));
    steam.forEach(st => { const ph = (t * .25 + st.userData.o) % 1; st.visible = true; st.position.set(st.userData.x + Math.sin(ph * 5 + st.userData.o * 9) * .05, .4 + ph * .7, Math.cos(ph * 4) * .05); st.scale.setScalar(.6 + ph * 2); });
    warm.intensity = 3.5; warm.position.set(.5, 1.0, .8); back.intensity = 5; back.position.set(-.6, .8, -1.2);
    const c = eio(k(8.5, 13.12)); setCam([lerp(0, .35, c), lerp(1.25, .95, c), lerp(.25, 1.25, c)], [0, lerp(.3, .26, c), 0], 38);
  } else if (t < 17.2 || (t > 25.75 && t < 28.25)) { // hero bottle (+ 50 ml ruler later)
    dropB.visible = false; const late = t > 25.75; heroB.rotation.y = t * .45; warm.intensity = 5; warm.position.set(20.6, 1.0, .9); back.intensity = 7; back.position.set(19.3, 1.2, -1.2); S.key.position.set(23, 6, 4); S.key.target.position.set(20, 0, 0);
    spark(20, .1, 0, 1.4); rul.visible = late; if (late) rul.scale.y = eo(k(25.9, 26.6));
    const c = late ? eio(k(25.75, 28.25)) : eio(k(13.12, 17.2)); if (!late) setCam([20 + lerp(-.6, .4, c), lerp(.55, .7, c), lerp(1.9, 1.7, c)], [20, .42, 0], 38);
    else setCam([20 + lerp(.5, .35, c), .5, lerp(1.7, 1.55, c)], [20.12, .42, 0], 38);
  } else if (t < 20.7) { // a few drops into coffee, oatmeal, dessert
    dropB.visible = false; S.key.position.set(33, 6, 4); S.key.target.position.set(30, 0, 0); warm.intensity = 4; warm.position.set(30.3, 2.0, 2.0); back.intensity = 5; back.position.set(29.6, 1.4, -2.0); S.hemi.intensity = .9;
    const tg = [[17.9, 18.64, -.42, .26], [18.64, 19.12, 0, .2], [19.12, 20.0, .42, .3]]; let bx = -.42, by = .26;
    tg.forEach(([a, b, x, hy], i) => { if (t > a) { const e = eo(k(a, a + .3)); bx = lerp(i ? tg[i - 1][2] : -.42, x, e); by = hy; }
      const de = t - (a + .3); const d = useDrops[i]; if (de > 0 && de < .45) { d.visible = true; d.position.set(x, lerp(by + .02, .12, clamp(de / .4, 0, 1) ** 2), i === 1 ? -.05 : 0); } });
    useB.position.set(bx, by + .55, 0); useB.rotation.set(0, 0, Math.PI * .92);
    const c = eio(k(17.2, 20.7)); setCam([30 + lerp(-.3, .3, c), lerp(1.35, 1.25, c), lerp(2.75, 2.6, c)], [30, .38, 0], 38);
  } else if (t < 25.75) { // dozens of flavours: carousel + coconut, cookie, mulled wine
    dropB.visible = false; ring.rotation.y = t * .5; S.key.position.set(43, 6, 4); S.key.target.position.set(40, 0, 0); warm.intensity = 4; warm.position.set(40, 1.2, 1.3); back.intensity = 6; back.position.set(40, 1, -1.8);
    const pop = (a, b) => t > a && t < b ? eo(k(a, a + .35)) * (1 - k(b - .2, b)) : 0;
    const pc = pop(22.88, 23.76), pk = pop(23.76, 24.8), pw = pop(24.8, 25.75);
    coco.visible = pc > 0; coco.scale.setScalar(pc * 1.1); coco.rotation.y = t * .8; cookie.visible = pk > 0; cookie.scale.setScalar(pk); cookie.rotation.set(1.0, t * .8, 0); wineG.visible = pw > 0; wineG.scale.setScalar(pw * 1.1); wineG.rotation.y = t * .6;
    if (t > 22.8) spark(40, .2, 0, .9);
    const c = eio(k(20.7, 25.75)); setCam([40 + lerp(.0, .2, c), lerp(1.35, 1.0, c), lerp(3.3, 2.8, c)], [40, lerp(.25, .32, c), 0], 40);
  } else { // CTA backdrop
    dropB.visible = false; heroB.rotation.y = t * .45; warm.intensity = 5; warm.position.set(20.6, 1.0, .9); back.intensity = 7; back.position.set(19.3, 1.2, -1.2); S.key.position.set(23, 6, 4); S.key.target.position.set(20, 0, 0); spark(20, .1, 0, 1.4);
    setCam([20.3, .6, 1.9], [20, .42, 0], 38);
  }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .25)); const P = (id, a, b, sc = 1) => show(id, t > a && t < b ? pop(a) : 0, 0, .8 + .2 * pop(a));
  P('tx', 2.8, 5.2); P('tkor', 7.44, 8.5); P('tzero', 16.32, 17.2); P('tsm', 21.68, 25.75); P('tkok', 22.88, 23.76); P('tcia', 23.76, 24.8); P('twin', 24.8, 25.75);
  callout('cKar', t > 11.9 && t < 13.1 ? rg(t, 11.9, 12.4) : 0, new THREE.Vector3(.1, .33, .05), 160, -300);
  callout('cKaw', t > 18.4 && t < 20.7 ? rg(t, 18.4, 18.9) : 0, new THREE.Vector3(29.58, .2, 0), 50, -360);
  callout('cOws', t > 19.0 && t < 20.7 ? rg(t, 19.0, 19.5) : 0, new THREE.Vector3(30, .13, -.05), 10, -470);
  callout('cDes', t > 19.9 && t < 20.7 ? rg(t, 19.9, 20.4) : 0, new THREE.Vector3(30.42, .2, 0), -90, -300);
  callout('c50', t > 26.6 && t < 28.25 ? rg(t, 26.6, 27.1) : 0, new THREE.Vector3(20.35, .6, 0), -260, -160);
  const cta = rg(t, 28.2, 28.6); $('dim').style.opacity = .6 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(28.28); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .04 * Math.sin(t * 8) * (t > 28.8 ? 1 : 0)));
  show('twyb', pop(29.68), 0, .8 + .2 * pop(29.68));
  captions(t);
}
