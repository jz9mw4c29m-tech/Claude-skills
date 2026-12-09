// ================= WELOVECANDY MIX ŻELKÓW KWAŚNYCH (low-poly): mina = zmywasz =================
seed = 5151;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x120a06); scene.fog = new THREE.Fog(0x120a06, 7, 16);
const hemi = new THREE.HemisphereLight(0xffe6c0, 0x2a1408, .6); scene.add(hemi);
const keyL = new THREE.SpotLight(0xffe2b0, 7, 10, .8, .5, 1.1); keyL.position.set(0, 3.2, .6); keyL.target.position.set(0, .7, -.2); scene.add(keyL, keyL.target);
keyL.castShadow = true; keyL.shadow.mapSize.set(512, 512); keyL.shadow.bias = -.002;
const winL = new THREE.DirectionalLight(0x8aa8e8, .5); winL.position.set(-4, 3, 2); scene.add(winL);
const fillL = new THREE.PointLight(0xffb070, 1.2, 4, 1.2); fillL.position.set(1.8, 1.8, 1.6); scene.add(fillL);
const heroL = new THREE.PointLight(0xfff0d0, 0, 2.4, 1.3); scene.add(heroL);
const KX = 8;
const kitL = new THREE.PointLight(0xfff0d8, 0, 7, 1.1); kitL.position.set(KX, 2.7, 1.2); scene.add(kitL);
const T = {};
T.carpet = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x8a1a1a, .06); px(g, 0, 0, '#3a0a0a', 32, 2); px(g, 0, 30, '#3a0a0a', 32, 2); px(g, 0, 0, '#3a0a0a', 2, 32); px(g, 30, 0, '#3a0a0a', 2, 32);
  for (let i = 0; i < 4; i++) { const c = 4 + i * 2; g.strokeStyle = ['#d8a040', '#1a2a6a', '#d8a040', '#f4e0c0'][i]; g.lineWidth = 1; g.strokeRect(c + .5, c + .5, 31 - 2 * c, 31 - 2 * c); } }, true);
T.paper = tex(16, 32, (g) => { noise(g, 0, 0, 16, 32, 0xb8c898, .04); for (let x = 0; x < 16; x += 8) px(g, x, 0, '#9aaa7a', 2, 32);
  for (let y = 3; y < 32; y += 8) { px(g, 5, y, '#e8e0c0', 2, 2); px(g, 12, y + 4, '#e8e0c0', 2, 2); } }, true);
T.cloth = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, ((x >> 2) + (y >> 2)) % 2 ? '#f4f0e8' : '#d83a3a'); }, true);
T.unit = tex(32, 32, (g) => { noise(g, 0, 0, 32, 32, 0x5a3418, .05); px(g, 2, 2, '#2a3a4a', 12, 14); px(g, 18, 2, '#2a3a4a', 12, 14);
  for (const x of [3, 6, 9, 19, 22, 25]) { px(g, x, 10, '#d8e8f8', 2, 5); px(g, x, 9, '#a8c8e8', 2, 1); } px(g, 3, 4, '#c8a04a', 3, 3); px(g, 23, 4, '#e8e0d0', 4, 3);
  px(g, 2, 18, '#3a200c', 28, 1); px(g, 2, 25, '#3a200c', 28, 1); px(g, 15, 18, '#3a200c', 1, 12); }, false);
T.banner = tex(128, 16, (g) => { px(g, 0, 0, '#f4f0e0', 128, 16); px(g, 0, 0, '#c81a1a', 128, 2); px(g, 0, 14, '#c81a1a', 128, 2); ptext(g, 'ZASADA: MINA = ZMYWASZ!', 64, 8, 9, '#c81a1a'); }, false);
T.win = tex(32, 48, (g) => { for (let y = 0; y < 48; y++) px(g, 0, y, col(0x1a2a58, 1 + y / 50), 32, 1); for (let i = 0; i < 14; i++) px(g, rnd() * 32 | 0, rnd() * 26 | 0, '#a8b8f0');
  for (let x = 0; x < 32; x += 6) { const h = 8 + (rnd() * 12 | 0); px(g, x, 48 - h, '#0a0e1a', 6, h); for (let k = 0; k < 3; k++) if (rnd() < .6) px(g, x + 1 + (rnd() * 4 | 0), 50 - h + k * 3, '#ffd87a'); } px(g, 15, 0, '#e8e0d0', 2, 48); px(g, 0, 23, '#e8e0d0', 32, 2); }, false);
T.tile = tex(16, 16, (g) => { px(g, 0, 0, '#e8eef4', 16, 16); for (let i = 0; i < 16; i += 8) { px(g, i, 0, '#9ab0c8', 1, 16); px(g, 0, i, '#9ab0c8', 16, 1); } px(g, 3, 3, '#5a8ac8', 2, 2); px(g, 11, 11, '#5a8ac8', 2, 2); }, true);
T.ktile = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, ((x >> 3) + (y >> 3)) % 2 ? '#d8d0c0' : '#5a4a3a'); }, true);
T.cal = tex(32, 40, (g) => { px(g, 0, 0, '#ffffff', 32, 40); px(g, 0, 0, '#c81a1a', 32, 9); ptext(g, 'GRUDZIEŃ', 16, 5, 6, '#ffffff');
  for (let i = 0; i < 28; i++) { const x = 2 + (i % 7) * 4, y = 12 + (i / 7 | 0) * 6; px(g, x, y, '#888888', 3, 4); if (i < 23) { px(g, x, y, '#c81a1a', 1, 1); px(g, x + 1, y + 1, '#c81a1a', 1, 1); px(g, x + 2, y + 2, '#c81a1a', 1, 1); px(g, x + 2, y, '#c81a1a', 1, 1); px(g, x, y + 2, '#c81a1a', 1, 1); } }
  g.strokeStyle = '#1aa83a'; g.lineWidth = 1; g.strokeRect(9.5 + 0, 29.5, 5, 6); }, false);
T.ocet = tex(16, 16, (g) => { px(g, 0, 0, '#f4f0e0', 16, 16); px(g, 0, 0, '#c81a1a', 16, 3); ptext(g, 'OCET', 8, 9, 6, '#111111'); px(g, 0, 13, '#c81a1a', 16, 3); }, false);
function sugarTex(c) { return tex(8, 8, (g) => { noise(g, 0, 0, 8, 8, c, .08); for (let i = 0; i < 12; i++) px(g, rnd() * 8 | 0, rnd() * 8 | 0, rnd() < .55 ? '#ffffff' : col(c, 1.3)); }, true); }
const M = {
  carpet: lam({ map: T.carpet }), floor: lam({ color: 0x6a4224 }), wall: lam({ map: T.paper }), wood: lam({ color: 0x6a3a18 }), woodD: lam({ color: 0x3a1e0a }), cloth: lam({ map: T.cloth }),
  unit: lam({ map: T.unit }), banner: basic({ map: T.banner }), win: basic({ map: T.win }), curtain: lam({ color: 0xc8a04a }), por: lam({ color: 0xf8f6f0 }), porB: lam({ color: 0x3a6ac8 }),
  gold: lam({ color: 0xffc81a }), brass: lam({ color: 0xc8a04a }), bulb: basic({ color: 0xfff0c0 }), crys: lam({ color: 0xd8f0ff, transparent: true, opacity: .55 }), cream: lam({ color: 0xfff8f0 }),
  black: lam({ color: 0x0a0a0a }), glint: basic({ color: 0xffffff }), steel: lam({ color: 0xc8ccd4 }), steelD: lam({ color: 0x6a707a }), perm: lam({ color: 0xd8d8d0 }), olive: lam({ color: 0x4a5a2a }), oliveD: lam({ color: 0x3a4a1e }),
  bowl: lam({ color: 0x1aa8a0 }), bowlIn: lam({ color: 0x14887e }), tile: lam({ map: T.tile }), ktile: lam({ map: T.ktile }), cab: lam({ color: 0xe8e0d0 }), top: lam({ color: 0x8a6a4a }),
  cal: basic({ map: T.cal }), ocet: lam({ map: T.ocet }), red: lam({ color: 0xc81a1a }), sponge: lam({ color: 0xffd41a }), spongeG: lam({ color: 0x2a8a3a }), tear: basic({ color: 0x6ac8ff }),
  bag: lam({ color: 0xf4f8ff, transparent: true, opacity: .35, depthWrite: false }), card: lam({ color: 0xc8a8e8 }), cardig: lam({ color: 0x7a3a5a }),
};
const GC = [0xff2a3a, 0x2aa8ff, 0xffd400, 0x3ad83a, 0xff8a1a, 0xff4ab0]; const GM = GC.map(c => lam({ map: sugarTex(c) }));
// ---- gummies
function bear(p, m) { const b = grp(p); box(b, .05, .055, .035, m, 0, 0, 0); box(b, .042, .036, .032, m, 0, .044, 0); box(b, .015, .015, .015, m, -.017, .066, 0); box(b, .015, .015, .015, m, .017, .066, 0);
  box(b, .016, .022, .02, m, -.032, .006, 0); box(b, .016, .022, .02, m, .032, .006, 0); box(b, .019, .02, .022, m, -.014, -.036, 0); box(b, .019, .02, .022, m, .014, -.036, 0); return b; }
function worm(p, m1, m2, n = 6) { const w = grp(p); for (let i = 0; i < n; i++) box(w, .026, .026, .026, i < n / 2 ? m1 : m2, (i - (n - 1) / 2) * .022, Math.sin(i * .9) * .012, 0); return w; }
function ring(p, m1, m2) { const r = grp(p); for (let k = 0; k < 2; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.028, .013, 5, 7, Math.PI), k ? m2 : m1); t.rotation.z = k * Math.PI; r.add(t); } return r; }
function rainbow(p) { const r = grp(p); const cs = [0, 4, 2, 3, 1]; for (let i = 0; i < 5; i++) { const R = .045 + i * .01; for (let s = 0; s < 7; s++) { const a = (s - 3) * .33; const q = box(r, .022, .011, .024, GM[cs[4 - i]], Math.sin(a) * R, Math.cos(a) * R - .06, 0); q.rotation.z = -a; } } return r; }
function randGummy(p, i) { const k = i % 4, m = GM[(rnd() * 6) | 0], m2 = GM[(rnd() * 6) | 0]; return k === 0 ? bear(p, m) : k === 1 ? worm(p, m, m2) : k === 2 ? ring(p, m, m2) : bear(p, m); }
// ---- room
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(10, 10), 10, 10), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -.002, 1); scene.add(fl);
const rug = new THREE.Mesh(uvs(new THREE.PlaneGeometry(3.6, 2.6), 1, 1), M.carpet); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .002, .1); scene.add(rug);
const backW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(9, 4), 8, 1), M.wall); backW.position.set(0, 2, -2.3); scene.add(backW);
const leftW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(9, 4), 8, 1), M.wall); leftW.position.set(-2.8, 2, 1.5); leftW.rotation.y = Math.PI / 2; scene.add(leftW);
const rightW = new THREE.Mesh(uvs(new THREE.PlaneGeometry(9, 4), 8, 1), M.wall); rightW.position.set(2.8, 2, 1.5); rightW.rotation.y = -Math.PI / 2; scene.add(rightW);
box(scene, 5.7, .1, 9, M.cream, 0, 3.4, 1.5); box(scene, 9, .12, .04, M.woodD, 0, .06, -2.28);
const unit = grp(scene, -.2, 0, -2.05); for (let i = -1; i <= 1; i++) { box(unit, 1.0, 2.2, .45, M.woodD, i * 1.02, 1.1, 0); const f = new THREE.Mesh(new THREE.PlaneGeometry(.94, 2.1), M.unit); f.position.set(i * 1.02, 1.1, .231); unit.add(f); }
const banner = new THREE.Mesh(new THREE.PlaneGeometry(3.0, .38), M.banner); banner.position.set(-.2, 2.62, -2.27); scene.add(banner);
const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), M.win); win.position.set(-2.78, 1.7, .3); win.rotation.y = Math.PI / 2; scene.add(win);
box(scene, .1, .2, 1.8, M.brass, -2.75, 2.5, .3); for (const z of [-.45, 1.05]) box(scene, .08, 1.8, .4, M.curtain, -2.72, 1.55, z);
const chand = grp(scene, 0, 2.75, 0); cyl(chand, .006, .006, .6, 4, M.brass, 0, .3, 0); cyl(chand, .25, .08, .06, 10, M.brass, 0, 0, 0);
for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; box(chand, .05, .08, .05, M.bulb, Math.cos(a) * .25, .06, Math.sin(a) * .25); }
// table
const table = grp(scene, 0, 0, 0); box(table, 2.4, .05, .9, M.wood, 0, .74, 0); for (const [x, z] of [[-1.1, -.38], [1.1, -.38], [-1.1, .38], [1.1, .38]]) box(table, .07, .72, .07, M.woodD, x, .36, z);
box(table, 2.5, .012, 1.0, M.cloth, 0, .772, 0); box(table, 2.5, .14, .012, M.cloth, 0, .71, .5); box(table, 2.5, .14, .012, M.cloth, 0, .71, -.5); box(table, .012, .14, 1.0, M.cloth, 1.25, .71, 0); box(table, .012, .14, 1.0, M.cloth, -1.25, .71, 0);
const SEATX = [-.95, -.32, .32, .95];
for (const x of SEATX) { cyl(table, .1, .08, .015, 12, M.por, x, .79, -.28); }
const jug = grp(table, -.75, .78, .2); cyl(jug, .06, .07, .24, 8, M.crys, 0, .12, 0); cyl(jug, .055, .065, .18, 8, lam({ color: 0xe86a1a, transparent: true, opacity: .8 }), 0, .09, 0);
// bowl of gummies
const bowlG = grp(scene, 0, .78, .12); cyl(bowlG, .3, .19, .15, 14, M.bowl, 0, .075, 0); cyl(bowlG, .28, .28, .01, 14, M.bowlIn, 0, .148, 0);
for (let i = 0; i < 52; i++) { const g = randGummy(bowlG, i); const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .24; g.position.set(Math.cos(a) * r, .17 + rnd() * .03 + (1 - r / .24) * .06, Math.sin(a) * r); g.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); }
const rain = []; for (let i = 0; i < 14; i++) { const g = randGummy(scene, i); g.userData = { o: i / 14, x: (rnd() - .5) * .4, z: (rnd() - .5) * .3, s: rnd() }; g.visible = false; rain.push(g); }
// chairs
function chair(x, z, ry) { const c = grp(scene, x, 0, z); c.rotation.y = ry; box(c, .44, .05, .42, M.wood, 0, .46, 0); box(c, .44, .55, .05, M.wood, 0, .76, -.2); box(c, .38, .3, .03, lam({ color: 0x2a6a3a }), 0, .78, -.17); for (const [a, b] of [[-.19, -.18], [.19, -.18], [-.19, .18], [.19, .18]]) box(c, .04, .46, .04, M.woodD, a, .23, b); return c; }
for (const x of SEATX) chair(x, -.8, 0);
// ---- kitchen (separate set at KX)
const kfl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(6, 6), 6, 6), M.ktile); kfl.rotation.x = -Math.PI / 2; kfl.position.set(KX, -.001, .5); scene.add(kfl);
const kbw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(6, 4), 12, 8), M.tile); kbw.position.set(KX, 2, -2.0); scene.add(kbw);
const kwin = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), M.win); kwin.position.set(KX - 1.2, 1.85, -1.99); scene.add(kwin);
const cal = new THREE.Mesh(new THREE.PlaneGeometry(.56, .7), M.cal); cal.position.set(KX + 1.25, 1.95, -1.99); scene.add(cal);
box(scene, 6, .1, 4, M.cream, KX, 3.4, .5);
box(scene, 2.6, .88, .7, M.cab, KX, .44, -.4); box(scene, 2.7, .05, .78, M.top, KX, .905, -.4);
box(scene, .62, .015, .44, M.steelD, KX - .2, .934, -.42); cyl(scene, .018, .018, .26, 6, M.steel, KX - .2, 1.06, -.72); const spout = box(scene, .03, .03, .2, M.steel, KX - .2, 1.18, -.63);
const stackA = [], stackB = []; for (let i = 0; i < 46; i++) { stackA.push(cyl(scene, .13, .11, .018, 12, M.por, KX + .86 + (rnd() - .5) * .012, .94 + i * .02, -.34)); stackB.push(cyl(scene, .13, .11, .018, 12, i % 5 === 4 ? M.porB : M.por, KX + .5 + (rnd() - .5) * .012, .94 + i * .02, -.18)); }
const sponges = [0, 1, 2].map(() => { const s = grp(scene); box(s, .1, .04, .07, M.sponge, 0, 0, 0); box(s, .1, .015, .07, M.spongeG, 0, .027, 0); return s; });
const bubbles = sparkleSet(18, 0xffffff);
// ---- people
const bro = person({ shirt: 0x2a8ac8, hair: 0x3a2414, cap: 0xe83a2a, skin: 0xe8b48a });
const sis = person({ shirt: 0xe85aa8, hair: 0x6a3a1a, skin: 0xf0c8a8 }); box(sis.head, .36, .36, .08, lam({ color: 0x6a3a1a }), 0, .14, -.16); box(sis.head, .1, .22, .1, lam({ color: 0x6a3a1a }), 0, .1, -.24);
for (const s of [-1, 1]) box(sis.head, .06, .26, .3, lam({ color: 0x6a3a1a }), s * .18, .16, -.02);
const tata = person({ shirt: 0x5a6a8a, hair: 0x2a1a12, skin: 0xe0a880, wide: 1.1 }); box(tata.head, .2, .045, .03, lam({ color: 0x2a1a12 }), 0, .095, .16);
const helmet = grp(tata.head, 0, .37, 0); box(helmet, .4, .15, .38, M.olive, 0, 0, 0); box(helmet, .45, .03, .43, M.oliveD, 0, -.07, 0); box(helmet, .3, .05, .3, M.olive, 0, .09, 0);
const bab = person({ shirt: 0x7a3a5a, hair: 0xd8d8d0, skin: 0xf0c4a0, wide: 1.12 });
for (const [x, y, z] of [[-.13, .42, -.02], [.13, .42, -.02], [0, .46, -.08], [-.17, .3, -.06], [.17, .3, -.06], [0, .44, .06], [-.1, .36, -.15], [.1, .36, -.15]]) box(bab.head, .13, .13, .13, M.perm, x, y, z);
const glasses = grp(bab.head, 0, .2, .162); box(glasses, .3, .014, .012, M.black, 0, .04, 0); for (const s of [-1, 1]) { box(glasses, .11, .08, .006, M.crys, s * .075, 0, 0); box(glasses, .014, .08, .012, M.black, s * .13, 0, 0); box(glasses, .11, .014, .012, M.black, s * .075, -.04, 0); }
box(bab.g, .1, .5, .02, M.card, -.08, 1.2, .16); box(bab.g, .1, .5, .02, M.card, .08, 1.2, .16);
const bbrows = grp(bab.head, 0, .27, .17); const bbL = box(bbrows, .1, .025, .02, M.perm, -.075, 0, 0), bbR = box(bbrows, .1, .025, .02, M.perm, .075, .0, 0);
const crown = grp(bab.head, 0, .58, 0); box(crown, .3, .07, .3, M.gold, 0, 0, 0); for (const [x, z] of [[-.12, .14], [0, .14], [.12, .14], [-.14, 0], [.14, 0]]) box(crown, .05, .09, .03, M.gold, x, .08, z); box(crown, .04, .04, .02, lam({ color: 0xd81a3a }), 0, .02, .16);
const FAM = [bro, sis, tata, bab]; FAM.forEach(P => scene.add(P.g));
const coins = [-1, 1].map(s => { const c = cyl(sis.head, .062, .062, .014, 12, M.gold, s * .085, .2, .17); c.rotation.x = Math.PI / 2; const d = box(c, .04, .016, .02, lam({ color: 0xc89a10 }), 0, .0, 0); return c; });
const tears = []; for (let i = 0; i < 14; i++) { const d = box(scene, .022, .03, .022, M.tear); d.userData = { o: i / 14, s: i % 2 ? 1 : -1 }; tears.push(d); }
// held gummies
const hWorm = worm(scene, GM[0], GM[1], 7), hRain = rainbow(scene), hBear = bear(scene, GM[0]);
const hand = grp(scene); for (let i = 0; i < 8; i++) { const g = randGummy(hand, i + 1); g.position.set((rnd() - .5) * .09, (rnd() - .5) * .06, (rnd() - .5) * .07); g.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); }
const ocet = grp(scene); cyl(ocet, .04, .045, .2, 8, M.crys, 0, .1, 0); cyl(ocet, .02, .03, .07, 8, M.crys, 0, .23, 0); cyl(ocet, .022, .022, .03, 8, M.red, 0, .28, 0);
const ol = new THREE.Mesh(new THREE.PlaneGeometry(.075, .075), M.ocet); ol.position.set(0, .1, .047); ocet.add(ol);
// bags 500/1000/1500
function label(txt, w) { const t = tex(48, 16, (g) => { px(g, 0, 0, '#ffd400', 48, 16); px(g, 0, 0, '#111111', 48, 1); px(g, 0, 15, '#111111', 48, 1); ptext(g, txt, 24, 8, 10, '#111111'); }, false); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 3), basic({ map: t })); return m; }
const bags = [[.17, .22, '500 G'], [.21, .29, '1 KG'], [.25, .36, '1,5 KG']].map(([w, h, txt], j) => { const b = grp(scene); const n = Math.round(w * h * 900);
  for (let i = 0; i < n; i++) { const g = randGummy(b, i); g.position.set((rnd() - .5) * (w - .05), .03 + rnd() * (h - .07), (rnd() - .5) * (w * .6 - .04)); g.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); }
  box(b, w, h, w * .6, M.bag, 0, h / 2, 0); box(b, w * .5, .03, .03, M.red, 0, h + .015, 0); const r1 = box(b, .03, .06, .02, M.red, -.03, h + .045, 0); r1.rotation.z = .5; const r2 = box(b, .03, .06, .02, M.red, .03, h + .045, 0); r2.rotation.z = -.5;
  const l = label(txt, w * .95); l.position.set(0, h * .3, w * .3 + .02); b.add(l); b.H = h; return b; });
const glow = sparkleSet(16, 0xffd400), spk = sparkleSet(14, 0xff4ab0);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function seat(P, x, z = -.78) { resetPose(P); P.g.rotation.set(0, 0, 0); P.g.position.set(x, -.38, z); sit(P); P.shL.rotation.x = P.shR.rotation.x = -.9; P.elL.rotation.x = P.elR.rotation.x = -.5; P.shL.rotation.z = .12; P.shR.rotation.z = -.12; }
function stand(P, x, z, ry = 0) { resetPose(P); P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function famSeat(face = 'happy') { FAM.forEach((P, i) => { seat(P, SEATX[i]); P.g.visible = true; P.setFace(face); }); }
function crossArms(P) { P.shL.rotation.x = P.shR.rotation.x = -.95; P.shL.rotation.z = .3; P.shR.rotation.z = -.3; P.elL.rotation.x = P.elR.rotation.x = -1.2; P.elL.rotation.y = .9; P.elR.rotation.y = -.9; }
// arm pose: k=0 hand on table, k=1 show (chest height), k=2 at mouth
function armK(P, k) { const a = Math.min(k, 1), b = Math.max(0, k - 1); P.shR.rotation.x = lerp(lerp(-.9, -1.45, a), -1.75, b); P.elR.rotation.x = lerp(lerp(-.5, -.95, a), -1.45, b); P.shR.rotation.z = lerp(lerp(-.12, -.22, a), -.5, b); }
function holdAt(obj, P, sc = 1, up = .05) { obj.visible = true; const hp = handPos(P, 'R'); obj.position.set(hp.x, hp.y + up + .03, hp.z + .07); obj.scale.setScalar(sc); }
function chew(P, t, amt = 1) { P.head.rotation.x = Math.max(0, Math.sin(t * 14)) * .06 * amt; }
function closeCam(x, t0, t1, t, z0 = .75, z1 = .6, y = 1.38) { const k = eio(rg(t, t0, t1)); setCam([x + .12, y, lerp(z0, z1, k)], [x, 1.2, -.7], 44); }
function camMix(p, l, obj, k, fov = 44) { if (!obj || k <= 0) return setCam(p, l, fov); const o = obj.position; const q = [o.x + .12, o.y + .06, o.z + .62];
  setCam([lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k)], [lerp(l[0], o.x, k), lerp(l[1], o.y, k), lerp(l[2], o.z, k)], fov); }
function sink(t, n, huge = false) {
  kitL.intensity = 9; hemi.intensity = .5; keyL.intensity = 2;
  [bro, sis, tata].forEach((P, i) => { P.g.visible = i < n; if (i >= n) return; stand(P, KX - .55 + i * .5, -1.08, 0); P.setFace(huge ? 'zombie' : 'tired');
    P.shR.rotation.x = -.85; P.elR.rotation.x = -.55 + Math.sin(t * 11 + i * 2) * .25; P.shR.rotation.z = .15 + Math.sin(t * 11 + i * 2) * .12; P.shL.rotation.x = -.75; P.elL.rotation.x = -.6; P.shL.rotation.z = -.1;
    P.head.rotation.x = .25; const s = sponges[i]; s.visible = true; const hp = handPos(P, 'R'); s.position.set(hp.x, hp.y - .02, hp.z); s.rotation.y = Math.sin(t * 11 + i * 2) * .4; });
  const na = huge ? 46 : [0, 7, 12, 17][n], nb = huge ? 40 : 0; stackA.forEach((p, i) => p.visible = i < na); stackB.forEach((p, i) => p.visible = i < nb);
  sparkle(bubbles, t, KX - .2, .95, -.42, .35); bubbles.forEach(b => b.scale.multiplyScalar(1.4));
}

function renderAt(t) {
  seed = 11;
  FAM.forEach(P => { P.g.visible = true; P.g.rotation.set(0, 0, 0); P.g.position.set(0, 0, 0); resetPose(P); P.setFace('n'); });
  helmet.visible = false; crown.visible = false; bbrows.visible = false; coins.forEach(c => c.visible = false); tears.forEach(d => d.visible = false);
  [hWorm, hRain, hBear, hand, ocet].forEach(o => { o.visible = false; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); sponges.forEach(s => s.visible = false); bubbles.forEach(b => b.visible = false);
  stackA.forEach((p, i) => p.visible = i < 7); stackB.forEach(p => p.visible = false); bags.forEach(b => b.visible = false); bowlG.visible = true; rain.forEach(g => g.visible = false);
  [glow, spk].forEach(a => a.forEach(p => p.visible = false)); heroL.intensity = 0; kitL.intensity = 0; keyL.intensity = 7; hemi.intensity = .6; fillL.intensity = 1.2;
  famSeat('happy'); bbL.rotation.z = bbR.rotation.z = 0; bbrows.position.y = .27;
  let shake = 0; const zmW = [[10.12, 11.0], [14.86, 15.66], [20.86, 21.72]];

  if (t < 4.5) { // the house rule
    famSeat('happy'); FAM.forEach((P, i) => { P.head.rotation.x = .25; P.head.rotation.y = -SEATX[i] * .25; });
    const k = eio(rg(t, 0, 4.5)); setCam([lerp(-.3, .1, k), lerp(2.5, 1.95, k), lerp(4.3, 3.5, k)], [0, lerp(1.25, 1.05, k), -.5], 52);
  } else if (t < 6.12) { // ...ten zmywa naczynia (empty sink waiting)
    FAM.forEach(P => P.g.visible = false); kitL.intensity = 9; keyL.intensity = 2; stackA.forEach((p, i) => p.visible = i < 7); sparkle(bubbles, t, KX - .2, .95, -.42, .35);
    const k = eio(rg(t, 4.5, 6.12)); setCam([KX + lerp(.6, .3, k), lerp(1.9, 1.7, k), lerp(2.4, 1.6, k)], [KX + .2, 1.0, -.45], 48);
  } else if (t < 10.12) { // brother vs sour worm, 3..2..1
    const k = t < 7.4 ? eo(rg(t, 6.2, 6.9)) : t < 8.45 ? 1 : 1 + eio(rg(t, 8.45, 8.85)); armK(bro, k); bro.g.updateMatrixWorld(true);
    if (t < 8.8) holdAt(hWorm, bro, t > 7.3 && t < 8.45 ? 1.6 : 1.2); hWorm.rotation.set(0, 0, Math.sin(t * 3) * .3);
    if (t > 8.9) { armK(bro, lerp(2, 0, eo(rg(t, 8.9, 9.3)))); chew(bro, t); }
    const sour = t > 9.75; bro.setFace(sour ? 'sour' : t > 8.85 ? 'n' : 'happy'); shake = sour ? .012 : 0; if (sour) bro.head.rotation.z = Math.sin(t * 40) * .06;
    if (t > 7.3 && t < 8.45) { heroL.intensity = 1.6; heroL.position.set(-.8, 1.4, .1); sparkle(glow, t, hWorm.position.x, hWorm.position.y, hWorm.position.z, .18); }
    const kk = t < 7.3 ? eio(rg(t, 6.12, 7.3)) : t < 8.45 ? 1 : 1 - eio(rg(t, 8.45, 9.0)); camMix([-.83, 1.34, 1.0], [-.95, 1.12, -.7], hWorm, kk);
    if (t > 9.75) { camera.position.z -= .2 * eo(rg(t, 9.75, 10.0)); }
  } else if (t < 11.0) { sink(t, 1);
    setCam([KX + .1, 1.75, 3.3], [KX + .1, 1.15, -.6], 50);
  } else if (t < 14.86) { // sister vs rainbow
    const k = t < 12.4 ? eo(rg(t, 11.1, 11.8)) : 1 + eio(rg(t, 12.4, 12.8)); armK(sis, k); sis.g.updateMatrixWorld(true);
    if (t < 12.75) holdAt(hRain, sis, t > 11.84 ? 1.6 : 1.2, .08); hRain.rotation.set(0, Math.sin(t * 2) * .4, 0);
    if (t > 12.85) { armK(sis, lerp(2, 0, eo(rg(t, 12.85, 13.2)))); chew(sis, t, t < 13.6 ? 1 : 0); }
    sis.setFace(t > 13.6 ? 'shock' : t > 12.8 ? 'n' : 'happy');
    if (t > 13.68) { const p = eo(rg(t, 13.68, 13.95)); coins.forEach((c, i) => { c.visible = true; c.scale.setScalar(.2 + .8 * p); c.rotation.y = (1 - p) * 6; }); sparkle(glow, t, -.32, 1.4, -.6, .3); shake = t < 14.0 ? .01 : 0; }
    if (t > 11.84 && t < 12.45) { heroL.intensity = 1.6; heroL.position.set(-.2, 1.4, .1); sparkle(spk, t, hRain.position.x, hRain.position.y - .04, hRain.position.z, .18); }
    const kk = t < 11.84 ? 0 : t < 12.45 ? eio(rg(t, 11.84, 12.2)) : 1 - eio(rg(t, 12.45, 12.9)); const ce = eio(rg(t, 13.68, 14.0));
    camMix([-.22, 1.34, lerp(1.0, .45, ce)], [-.32, lerp(1.12, 1.3, ce), -.7], hRain, kk);
  } else if (t < 15.66) { sink(t, 2); setCam([KX + .1, 1.75, 3.2], [KX + .1, 1.15, -.6], 50);
  } else if (t < 20.86) { // dad: army, one bear, tears
    helmet.visible = true;
    if (t < 18.35) { crossArms(tata); tata.setFace('happy'); tata.head.rotation.x = -.15; tata.head.rotation.z = Math.sin(t * 2) * .03; }
    else { const k = t < 19.3 ? eo(rg(t, 18.35, 18.75)) + eio(rg(t, 19.0, 19.35)) : lerp(2, 0, eo(rg(t, 19.4, 19.8))); armK(tata, k); tata.g.updateMatrixWorld(true); if (t < 19.35) holdAt(hBear, tata, 1.7, .06); hBear.rotation.y = Math.sin(t * 3) * .5;
      if (t > 19.4) chew(tata, t, .6); tata.setFace(t > 19.55 ? 'sour' : 'n'); }
    if (t > 19.55) { tata.head.rotation.z = Math.sin(t * 7) * .08; tata.g.updateMatrixWorld(true); tears.forEach(d => { const ph = (t * 1.6 + d.userData.o) % 1; const e = tata.head.localToWorld(new THREE.Vector3(d.userData.s * .09, .17, .17)); d.visible = true;
      d.position.set(e.x + d.userData.s * ph * .12, e.y + ph * .05 - ph * ph * .55, e.z + ph * .1); }); }
    if (t > 18.35 && t < 19.35) { heroL.intensity = 1.6; heroL.position.set(.5, 1.5, .2); }
    const k = rg(t, 15.66, 20.86); const kb = t < 18.45 ? 0 : t < 19.2 ? eio(rg(t, 18.45, 18.8)) : 1 - eio(rg(t, 19.2, 19.5)); const ct = eio(rg(t, 19.5, 20.86)); camMix([.44, lerp(1.34, 1.36, ct), lerp(1.1, .6, ct)], [.32, lerp(1.15, 1.3, ct), -.7], hBear, kb);
  } else if (t < 21.72) { sink(t, 3); helmet.visible = true; setCam([KX + .1, 1.75, 3.05], [KX + .1, 1.15, -.6], 50);
  } else if (t < 29.72) { // grandma: handful, chews, zero reaction, vinegar
    const k = t < 23.1 ? 0 : t < 24.3 ? eo(rg(t, 23.1, 23.5)) : t < 24.6 ? 1 + eio(rg(t, 24.3, 24.55)) : lerp(2, 0, eo(rg(t, 24.6, 25.0))); armK(bab, k); bab.g.updateMatrixWorld(true);
    if (t > 23.1 && t < 24.55) holdAt(hand, bab, 1.5, .06); hand.rotation.y = t * .6;
    bab.setFace(t < 24.4 ? 'n' : 'meh'); if (t > 24.6) chew(bab, t * .7, 1.1);
    ocet.visible = t > 28.3; if (ocet.visible) { const p = eo(rg(t, 28.3, 28.6)); ocet.position.set(1.22, .78 + (1 - p) * .4, -.32); ocet.scale.setScalar(.3 + .7 * p); }
    const c = t < 26.3 ? eio(rg(t, 21.72, 26.3)) : 1; const c2 = eio(rg(t, 26.3, 29.7));
    const kh = t < 23.2 ? 0 : t < 24.25 ? eio(rg(t, 23.2, 23.6)) : 1 - eio(rg(t, 24.25, 24.6)); camMix([lerp(1.08, 1.05, c2), lerp(1.34, 1.36, c2), lerp(lerp(1.05, .75, c), .25, c2)], [.97, lerp(1.13, 1.3, c2), -.7], hand, kh);
  } else if (t < 31.75) { // grandma wins: crown
    crown.visible = true; const p = eo(rg(t, 29.85, 30.3)); crown.position.y = .58 + (1 - p) * .6; crown.rotation.y = (1 - p) * 4; bab.setFace('happy');
    bab.shR.rotation.x = bab.shL.rotation.x = -2.6 * eo(rg(t, 30.4, 30.8)); bab.shR.rotation.z = -.25; bab.shL.rotation.z = .25; bab.elR.rotation.x = bab.elL.rotation.x = 0;
    sparkle(glow, t, .95, 1.55, -.75, .5); heroL.intensity = 1.6; heroL.position.set(.9, 2.0, .2); [bro, sis, tata].forEach(P => P.g.visible = false);
    const k = eio(rg(t, 29.72, 31.75)); setCam([lerp(.95, 1.0, k), lerp(1.5, 1.6, k), lerp(1.7, 1.45, k)], [.97, 1.45, -.7], 48);
  } else if (t < 33.78) { // we wash until Christmas
    sink(t, 3, true); helmet.visible = true; const k = eio(rg(t, 31.75, 33.78)); setCam([KX + lerp(.1, .35, k), lerp(1.85, 1.95, k), lerp(3.5, 3.3, k)], [KX + .2, 1.35, -.8], 50);
  } else if (t < 36.35) { // hero bowl
    FAM.forEach(P => P.g.visible = false); heroL.intensity = 2.0; heroL.position.set(.2, 1.5, .8); keyL.intensity = 6;
    rain.forEach((g, i) => { const ph = (t * .7 + g.userData.o) % 1; g.visible = true; g.position.set(g.userData.x, lerp(1.7, .98, ph), .12 + g.userData.z); g.rotation.set(t * 3 + i, t * 2, i); });
    sparkle(glow, t, 0, 1.0, .12, .4);
    const a = lerp(-.6, .6, eio(rg(t, 33.78, 36.35))); setCam([Math.sin(a) * 1.05, lerp(1.55, 1.42, rg(t, 33.78, 36.35)), .12 + Math.cos(a) * 1.05], [0, .95, .12], 46);
  } else if (t < 39.82) { // build your pack: 500 g / 1 kg / 1,5 kg
    FAM.forEach(P => P.g.visible = false); bowlG.visible = false; heroL.intensity = 1.8; heroL.position.set(0, 1.6, 1.2);
    [[-.48, .2, 37.6], [0, .2, 38.3], [.5, .2, 39.0]].forEach(([x, z, a], i) => { const b = bags[i]; const p = eo(rg(t, a - .25, a + .1)); b.visible = t > a - .25; b.position.set(x, .78 + (1 - p) * .5, z); b.scale.setScalar((.4 + .6 * p) * 1.6); b.rotation.y = (1 - p) * 3 + Math.sin(t * 1.4 + i) * .12; });
    sparkle(spk, t, .02, 1.0, .2, .5);
    const k = eio(rg(t, 36.35, 39.82)); setCam([lerp(-.1, .06, k), lerp(1.25, 1.18, k), lerp(2.95, 2.8, k)], [.03, 1.12, .2], 52);
  } else if (t < 43.5) { // coupon: everyone digs in
    famSeat('happy'); crown.visible = true; helmet.visible = true; FAM.forEach((P, i) => { const ph = (t * .9 + i * .27) % 1; armK(P, ph < .5 ? 0 : 1 + Math.sin((ph - .5) * 2 * Math.PI) * .9); chew(P, t + i, .8); P.head.rotation.y = -SEATX[i] * .15; });
    sparkle(glow, t, 0, 1.15, .12, .45);
    const k = eio(rg(t, 39.82, 43.5)); setCam([lerp(.3, 0, k), lerp(1.95, 1.8, k), lerp(3.3, 3.0, k)], [0, 1.1, -.45], 52);
  } else if (t < 46.75) { // grandma's stare: who can keep a straight face?
    crown.visible = true; bab.setFace('meh'); bbrows.visible = true; const r = eo(rg(t, 44.0, 44.3)); bbR.rotation.z = -.35 * r; bbR.position.y = .04 * r; bab.head.rotation.x = -.05;
    [bro, sis, tata].forEach(P => P.g.visible = false);
    const k = eio(rg(t, 43.5, 46.75)); setCam([.97, 1.36, lerp(.7, .3, k)], [.97, 1.3, -.7], 44);
  } else { // CTA backdrop
    famSeat('happy'); crown.visible = true; helmet.visible = true; FAM.forEach((P, i) => chew(P, t + i, .6)); sparkle(glow, t, 0, 1.15, .12, .45);
    const k = rg(t, 46.75, 51); setCam([0, lerp(1.9, 1.85, k), lerp(3.2, 3.0, k)], [0, 1.1, -.45], 52);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('zas', .25, 4.5); P('mina', 2.6, 6.1); P('brat', 6.2, 8.5); P('sis', 11.05, 13.6); P('oczy', 13.7, 14.86); P('woj', 16.0, 18.35); P('mis', 18.4, 19.5); P('pla', 19.95, 20.86);
  P('bab', 21.8, 24.35); P('zero', 25.2, 26.35); P('oc1', 26.6, 29.72); P('oc2', 28.35, 29.72); P('win', 30.5, 31.75); P('swi', 32.0, 33.78); P('mix', 33.9, 36.35); P('skl', 36.45, 39.82);
  P('kup', 39.9, 43.5); P('od', 40.8, 43.5); P('kto', 43.55, 46.75); P('ozn', 45.3, 46.75);
  const zw = zmW.find(([a, b]) => t > a && t < b); show('zm', zw ? pop(zw[0]) : 0, 0, zw ? .7 + .3 * pop(zw[0]) : 1);
  const cw = t > 8.5 && t < 10.12; if (cw) { const n = 3 - Math.min(2, Math.floor((t - 8.5) / .55)); $('cnt').textContent = t > 9.75 ? 'MINA!' : String(n); } show('cnt', cw ? 1 : 0, 0, cw ? 1 + .15 * (1 - rg((t - 8.5) % .55, 0, .2)) : 1);
  const cta = rg(t, 46.75, 47.15); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(46.85); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 47.3 ? 1 : 0)));
  const c3 = pop(47.1); show('kupcta', c3, 0, (.85 + .15 * c3) * (1 + .04 * Math.sin(t * 7 + 1) * (t > 47.6 ? 1 : 0)));
  show('warn', pop(47.3) * .95, 0, 1);
  captions(t);
}
