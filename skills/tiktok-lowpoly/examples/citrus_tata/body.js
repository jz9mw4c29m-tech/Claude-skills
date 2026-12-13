// ================= POUCHER CITRUS (low-poly): tata ma obsesje na punkcie cytryny =================
seed = 7272;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
scene.background = new THREE.Color(0x0e0c06); scene.fog = new THREE.Fog(0x0e0c06, 7, 16);
const hemi = new THREE.HemisphereLight(0xfff0c8, 0x2a2010, .65); scene.add(hemi);
const keyL = new THREE.SpotLight(0xfff0c8, 7, 10, .85, .5, 1.1); keyL.position.set(0, 3.2, .8); keyL.target.position.set(0, .7, -.2); scene.add(keyL, keyL.target);
keyL.castShadow = true; keyL.shadow.mapSize.set(512, 512); keyL.shadow.bias = -.002;
const winL = new THREE.DirectionalLight(0xa8c8f0, .5); winL.position.set(-4, 3, 2); scene.add(winL);
const fillL = new THREE.PointLight(0xffd890, 1.2, 4, 1.2); fillL.position.set(1.6, 1.8, 1.6); scene.add(fillL);
const heroL = new THREE.PointLight(0xe8ff9a, 0, 2.4, 1.3); scene.add(heroL);
const HX = 8, RX = -8;
const hallL = new THREE.PointLight(0xffe8c0, 0, 6, 1.1); hallL.position.set(HX, 2.6, 1.0); scene.add(hallL);
const roomL = new THREE.PointLight(0xd8e0ff, 0, 6, 1.1); roomL.position.set(RX, 2.6, 1.0); scene.add(roomL);
const T = {};
T.tile = tex(16, 16, (g) => { px(g, 0, 0, '#f0ecd8', 16, 16); for (let i = 0; i < 16; i += 8) { px(g, i, 0, '#b8b090', 1, 16); px(g, 0, i, '#b8b090', 16, 1); } px(g, 3, 3, '#e8c81a', 2, 2); px(g, 11, 11, '#6ab83a', 2, 2); }, true);
T.ftile = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, ((x >> 3) + (y >> 3)) % 2 ? '#c8c0a8' : '#6a5a3a'); }, true);
T.cloth = tex(16, 16, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, ((x >> 2) + (y >> 2)) % 2 ? '#f8f4e8' : '#e8c81a'); }, true);
T.slice = tex(16, 16, (g) => { px(g, 0, 0, '#ffe01a', 16, 16); px(g, 1, 1, '#fff6a0', 14, 14); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; for (let r = 2; r < 7; r++) px(g, 8 + Math.cos(a + .35) * r | 0, 8 + Math.sin(a + .35) * r | 0, '#ffd400'); } px(g, 7, 7, '#fffbe0', 2, 2); }, false);
T.lime = tex(16, 16, (g) => { px(g, 0, 0, '#5ab81a', 16, 16); px(g, 1, 1, '#d8f88a', 14, 14); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; for (let r = 2; r < 7; r++) px(g, 8 + Math.cos(a + .35) * r | 0, 8 + Math.sin(a + .35) * r | 0, '#9ad83a'); } }, false);
T.lid = tex(64, 64, (g) => { px(g, 0, 0, '#0a0a08', 64, 64); g.strokeStyle = '#8ae81a'; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 29, 0, 7); g.stroke(); g.strokeStyle = '#3a6a0a'; g.lineWidth = 1; g.beginPath(); g.arc(32, 32, 25, 0, 7); g.stroke();
  ptext(g, 'ML', 32, 15, 9, '#ffffff'); ptext(g, 'POUCHER', 32, 28, 11, '#e8ff5a'); ptext(g, 'CITRUS', 32, 38, 8, '#c8f01a'); px(g, 20, 44, '#5aa81a', 24, 9); ptext(g, '333', 32, 49, 8, '#ffffff'); }, false);
T.side = tex(32, 8, (g) => { px(g, 0, 0, '#0a0a08', 32, 8); px(g, 0, 0, '#3a6a0a', 32, 1); px(g, 0, 7, '#3a6a0a', 32, 1); ptext(g, 'POUCHER', 16, 4, 6, '#c8f01a'); }, true);
T.coin = tex(32, 32, (g) => { px(g, 0, 0, '#ffd400', 32, 32); px(g, 2, 2, '#e0a800', 28, 1); px(g, 2, 29, '#e0a800', 28, 1); ptext(g, '-10%', 16, 16, 11, '#111111'); }, false);
T.door = tex(32, 64, (g) => { noise(g, 0, 0, 32, 64, 0x7a4a24, .05); px(g, 3, 4, '#5a3418', 26, 24); px(g, 3, 34, '#5a3418', 26, 26); px(g, 24, 32, '#d8b84a', 3, 3); px(g, 12, 10, '#d8d8d0', 8, 5); ptext(g, '12', 16, 12, 6, '#111111'); }, false);
T.hall = tex(16, 32, (g) => { noise(g, 0, 0, 16, 32, 0x8aa0b8, .04); px(g, 0, 18, '#4a5a6a', 16, 14); px(g, 0, 18, '#2a3a4a', 16, 1); }, true);
T.room = tex(16, 32, (g) => { noise(g, 0, 0, 16, 32, 0x3a4a6a, .05); for (let y = 2; y < 32; y += 8) px(g, (y * 3) % 16, y, '#5a6a8a', 2, 2); }, true);
T.screen = tex(32, 20, (g) => { px(g, 0, 0, '#0a1a3a', 32, 20); for (let i = 0; i < 6; i++) px(g, 2 + i * 5, 12 - (i % 3) * 2, '#3ad8ff', 3, 6 + (i % 3) * 2); px(g, 0, 18, '#1a8a3a', 32, 2); px(g, 24, 3, '#ffe01a', 4, 4); }, false);
T.poster = tex(24, 32, (g) => { px(g, 0, 0, '#c81a3a', 24, 32); px(g, 3, 3, '#111111', 18, 18); px(g, 8, 8, '#ffe01a', 8, 8); ptext(g, 'GG', 12, 26, 7, '#ffffff'); }, false);
const M = {
  tile: lam({ map: T.tile }), ftile: lam({ map: T.ftile }), cloth: lam({ map: T.cloth }), wood: lam({ color: 0x8a5a2a }), woodD: lam({ color: 0x4a2a10 }), cream: lam({ color: 0xfff8e8 }),
  lemon: lam({ color: 0xffd81a }), lemonD: lam({ color: 0xe8b80a }), slice: lam({ map: T.slice }), lime: lam({ color: 0x5ab81a }), limeS: lam({ map: T.lime }), juice: basic({ color: 0xfff060 }),
  glass: lam({ color: 0xe8f4ff, transparent: true, opacity: .35, depthWrite: false }), tea: lam({ color: 0xb8580a, transparent: true, opacity: .85 }), teaD: lam({ color: 0x8a3a06 }),
  por: lam({ color: 0xf8f6f0 }), porB: lam({ color: 0x3a6ac8 }), zur: lam({ color: 0xe8dcb8 }), egg: lam({ color: 0xffffff }), yolk: lam({ color: 0xffc01a }), saus: lam({ color: 0xb85a4a }),
  schab: lam({ color: 0xc8841a }), schabD: lam({ color: 0xa8640a }), pot: lam({ color: 0xf0d890 }), dill: lam({ color: 0x3a8a2a }), mug: lam({ color: 0xe84a2a }), cof: lam({ color: 0x3a1e0a }),
  black: lam({ color: 0x0a0a08 }), lid: lam({ map: T.lid }), side: lam({ map: T.side }), pouch: lam({ color: 0xf8f6f0 }), glow: basic({ color: 0x9aff1a }),
  coin: lam({ map: T.coin }), coinE: lam({ color: 0xe0a800 }), door: lam({ map: T.door }), hall: lam({ map: T.hall }), room: lam({ map: T.room }), screen: basic({ map: T.screen }), poster: lam({ map: T.poster }),
  perm: lam({ color: 0xd8d8d0 }), dust: basic({ color: 0xd8d0c0 }), steel: lam({ color: 0xc8ccd4 }), fridge: lam({ color: 0xf0f0f0 }), crys: lam({ color: 0xd8f0ff, transparent: true, opacity: .55 }),
};
function lemon(p, s = 1) { const g = grp(p); const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.06, 1), M.lemon); b.scale.set(1.3, .95, .95); g.add(b); box(g, .03, .025, .025, M.lemonD, .08, 0, 0); box(g, .03, .025, .025, M.lemonD, -.08, 0, 0); g.scale.setScalar(s); return g; }
function halfLemon(p, s = 1) { const g = grp(p); const h = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 3, 0, 6.29, 0, Math.PI / 2), M.lemon); h.rotation.x = Math.PI; g.add(h); const f = cyl(g, .06, .06, .006, 6, M.slice, 0, 0, 0); g.scale.setScalar(s); return g; }
function sliceM(p, m = M.slice, r = .045) { return cyl(p, r, r, .008, 8, m, 0, 0, 0); }
function tin(p, s = 1) { const g = grp(p); cyl(g, .16, .16, .045, 14, M.side, 0, .0225, 0); g.lid = grp(g, 0, .045, 0); g.lid.pivot = 0; const L = new THREE.Mesh(new THREE.CylinderGeometry(.163, .163, .02, 14), [M.black, M.lid, M.black]); L.position.set(0, .01, 0); g.lid.add(L);
  g.ps = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; const q = box(g, .06, .012, .025, M.pouch, Math.cos(a) * .1, .05, Math.sin(a) * .1); q.rotation.y = -a; q.visible = false; g.ps.push(q); } g.scale.setScalar(s); return g; }
// ---- KITCHEN (x=0)
const fl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(8, 8), 8, 8), M.ftile); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -.002, 1); scene.add(fl);
const bw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(7, 4), 14, 8), M.tile); bw.position.set(0, 2, -2.0); scene.add(bw);
const lw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(6, 4), 12, 8), M.tile); lw.position.set(-2.6, 2, 1); lw.rotation.y = Math.PI / 2; scene.add(lw);
const rw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(6, 4), 12, 8), M.tile); rw.position.set(2.6, 2, 1); rw.rotation.y = -Math.PI / 2; scene.add(rw);
box(scene, 5.2, .1, 6, M.cream, 0, 3.4, 1); box(scene, 2.2, .88, .6, M.cream, -.6, .44, -1.68); box(scene, 2.3, .05, .66, M.wood, -.6, .905, -1.68);
const fridge = box(scene, .7, 1.9, .65, M.fridge, 1.6, .95, -1.6); box(scene, .04, .5, .04, M.steel, 1.3, 1.3, -1.26);
const table = grp(scene); box(table, 2.0, .05, .8, M.wood, 0, .74, 0); for (const [x, z] of [[-.92, -.34], [.92, -.34], [-.92, .34], [.92, .34]]) box(table, .07, .72, .07, M.woodD, x, .36, z); box(table, 2.1, .012, .9, M.cloth, 0, .772, 0);
const TY = .78; const IX = [-.66, -.22, .22, .66], IZ = .1;
const teaG = grp(scene, IX[0], TY, IZ); cyl(teaG, .055, .05, .16, 8, M.glass, 0, .08, 0); const teaL = cyl(teaG, .05, .046, .13, 8, M.tea, 0, .07, 0); cyl(teaG, .065, .065, .01, 10, M.por, 0, .005, 0);
const zurG = grp(scene, IX[1], TY, IZ); cyl(zurG, .12, .08, .08, 10, M.por, 0, .04, 0); cyl(zurG, .11, .11, .01, 10, M.zur, 0, .075, 0); const e1 = box(zurG, .04, .02, .05, M.egg, -.03, .082, .02); box(zurG, .02, .022, .02, M.yolk, -.03, .084, .02); box(zurG, .05, .02, .02, M.saus, .04, .082, -.02);
const schG = grp(scene, IX[2], TY, IZ); cyl(schG, .14, .12, .015, 10, M.por, 0, .008, 0); const sb = box(schG, .16, .018, .11, M.schab, -.02, .025, 0); sb.rotation.y = .3; box(schG, .12, .02, .07, M.schabD, -.04, .03, .01).rotation.y = .5;
for (let i = 0; i < 3; i++) box(schG, .04, .035, .04, M.pot, .07 + (i % 2) * .03, .03, -.04 + i * .035); box(schG, .02, .01, .02, M.dill, .08, .052, 0);
const cofG = grp(scene, IX[3], TY, IZ); cyl(cofG, .05, .05, .11, 8, M.mug, 0, .055, 0); cyl(cofG, .045, .045, .01, 8, M.cof, 0, .105, 0); const hd = box(cofG, .015, .06, .03, M.mug, .06, .06, 0);
const fruit = grp(scene, -.35, TY, -.25); cyl(fruit, .15, .1, .07, 10, M.porB, 0, .035, 0); const fLem = []; for (let i = 0; i < 6; i++) { const l = lemon(fruit, .9); l.position.set(Math.cos(i * 1.1) * .07 * (i % 3 ? 1 : .2), .08 + (i > 3 ? .05 : 0), Math.sin(i * 1.1) * .07 * (i % 3 ? 1 : .2)); l.rotation.y = i; fLem.push(l); }
const fSlices = [teaG, zurG, schG, cofG].map((G, i) => { const s = i === 2 ? halfLemon(scene, .9) : grp(scene); if (i !== 2) sliceM(s); s.visible = false; return s; });
const drops = []; for (let i = 0; i < 10; i++) { const d = box(scene, .012, .018, .012, M.juice); d.userData = { o: i / 10, x: (rnd() - .5) * .02 }; d.visible = false; drops.push(d); }
const hLem = lemon(scene, 1.0); const hHalf = halfLemon(scene, 1.0);
// ---- HALLWAY (HX)
const hfl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(5, 5), 5, 5), M.ftile); hfl.rotation.x = -Math.PI / 2; hfl.position.set(HX, -.001, .5); scene.add(hfl);
const hw = new THREE.Mesh(uvs(new THREE.PlaneGeometry(5, 4), 5, 2), M.hall); hw.position.set(HX, 2, -1.2); scene.add(hw); box(scene, 5, .1, 5, M.cream, HX, 3.4, .5);
const doorF = box(scene, .95, 2.1, .06, M.woodD, HX - .1, 1.05, -1.19); const door = new THREE.Mesh(new THREE.PlaneGeometry(.82, 2.0), M.door); door.position.set(HX - .1, 1.0, -1.15); scene.add(door);
const mat = box(scene, .8, .01, .45, lam({ color: 0x8a2a1a }), HX - .1, .006, -.7); const plant = grp(scene, HX + 1.0, 0, -.9); cyl(plant, .12, .1, .3, 8, lam({ color: 0xb8582a }), 0, .15, 0); for (let i = 0; i < 5; i++) { const l = box(plant, .06, .4, .02, M.dill, Math.cos(i) * .05, .45, Math.sin(i) * .05); l.rotation.z = (i - 2) * .3; }
// ---- SON'S ROOM (RX)
const rfl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(5, 5), 5, 5), lam({ color: 0x5a4a3a })); rfl.rotation.x = -Math.PI / 2; rfl.position.set(RX, -.001, .5); scene.add(rfl);
const rwl = new THREE.Mesh(uvs(new THREE.PlaneGeometry(5, 4), 5, 2), M.room); rwl.position.set(RX, 2, -1.2); scene.add(rwl); box(scene, 5, .1, 5, M.cream, RX, 3.4, .5);
const poster = new THREE.Mesh(new THREE.PlaneGeometry(.5, .66), M.poster); poster.position.set(RX - .9, 1.7, -1.18); scene.add(poster);
const desk = grp(scene, RX, 0, -.75); box(desk, 1.6, .05, .7, M.woodD, 0, .74, 0); for (const x of [-.75, .75]) box(desk, .05, .74, .66, M.woodD, x, .37, 0);
const mon = grp(desk, -.3, .77, -.2); box(mon, .6, .36, .04, M.black, 0, .3, 0); const scr = new THREE.Mesh(new THREE.PlaneGeometry(.55, .32), M.screen); scr.position.set(0, .3, .021); mon.add(scr); box(mon, .06, .12, .06, M.black, 0, .06, 0); box(mon, .2, .02, .14, M.black, 0, .01, 0);
box(desk, .45, .02, .15, lam({ color: 0x2a2a2e }), -.3, .78, .12); box(desk, .08, .02, .12, lam({ color: 0x2a2a2e }), .1, .78, .14);
const lamp = grp(desk, .6, .77, -.2); cyl(lamp, .07, .08, .02, 8, M.black, 0, .01, 0); box(lamp, .02, .3, .02, M.black, 0, .16, 0); const lh = cyl(lamp, .04, .08, .08, 8, lam({ color: 0xc8ff1a }), .04, .3, 0); lh.rotation.z = .6;
const DT = RX + .28, DZ = -.58; // tin spot on desk
const tin1 = tin(scene, 1.0), tin2 = tin(scene, 1.0);
const coin = grp(scene); const cc = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .02, 14), [M.coinE, M.coin, M.coin]); cc.rotation.x = Math.PI / 2; coin.add(cc);
const deco = []; for (let i = 0; i < 6; i++) { const s = grp(scene); sliceM(s, i % 2 ? M.limeS : M.slice, .05); s.visible = false; deco.push(s); }
const aroma = sparkleSet(16, 0xe8ff5a), glow = sparkleSet(16, 0xc8ff1a), hearts = sparkleSet(10, 0xffe01a);
const dust = []; for (let i = 0; i < 10; i++) { const d = box(scene, .08, .08, .08, M.dust); d.userData = { o: i / 10 }; d.visible = false; dust.push(d); }
// VS glasses (kitchen table)
const vsG = [0, 1].map(j => { const g = grp(scene); cyl(g, .055, .05, .16, 8, M.glass, 0, .08, 0); cyl(g, .05, .046, .13, 8, M.tea, 0, .07, 0); cyl(g, .065, .065, .01, 10, M.por, 0, .005, 0); if (!j) { const s = sliceM(g); s.position.set(0, .14, 0); s.rotation.z = .5; } g.visible = false; return g; });
// ---- people
const tata = person({ shirt: 0x3a8a4a, hair: 0x3a2a1a, skin: 0xe0a880, wide: 1.12, pants: 0x3a3a4a }); box(tata.head, .2, .045, .03, lam({ color: 0x3a2a1a }), 0, .095, .16);
const mama = person({ shirt: 0xc84a6a, hair: 0x7a3a1a, skin: 0xf0c4a0 }); box(mama.head, .36, .3, .08, lam({ color: 0x7a3a1a }), 0, .12, -.16); for (const s of [-1, 1]) box(mama.head, .06, .22, .3, lam({ color: 0x7a3a1a }), s * .18, .18, -.02);
const son = person({ shirt: 0x1a1a1e, hair: 0x2a1a12, cap: 0xc8ff1a, skin: 0xe8b48a });
const sas = person({ shirt: 0x4a7a6a, hair: 0xd8d8d0, skin: 0xf0c4a0, wide: 1.08 }); for (const [x, y, z] of [[-.13, .42, -.02], [.13, .42, -.02], [0, .46, -.08], [-.17, .3, -.06], [.17, .3, -.06], [0, .44, .06]]) box(sas.head, .13, .13, .13, M.perm, x, y, z);
const PP = [tata, mama, son, sas]; PP.forEach(P => scene.add(P.g));
const eBowl = grp(scene); cyl(eBowl, .15, .1, .07, 10, M.porB, 0, .035, 0);
scene.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const lit = m && m.type === 'MeshLambertMaterial' && !m.transparent; o.castShadow = lit; o.receiveShadow = lit; } });
// ---- helpers
function stand(P, x, z, ry = 0) { resetPose(P); P.g.visible = true; P.g.rotation.set(0, ry, 0); P.g.position.set(x, 0, z); }
function crossArms(P) { P.shL.rotation.x = P.shR.rotation.x = -.95; P.shL.rotation.z = .3; P.shR.rotation.z = -.3; P.elL.rotation.x = P.elR.rotation.x = -1.2; P.elL.rotation.y = .9; P.elR.rotation.y = -.9; }
function reach(P, k) { P.shR.rotation.x = lerp(0, -1.2, k); P.elR.rotation.x = lerp(0, -.25, k); P.shR.rotation.z = lerp(0, -.12, k); }
function chestHold(P, k) { P.shR.rotation.x = lerp(0, -1.1, k); P.elR.rotation.x = lerp(0, -1.1, k); P.shR.rotation.z = lerp(0, -.45, k); }
function holdObj(o, P, up = .03, fz = .05) { o.visible = true; P.g.updateMatrixWorld(true); const h = handPos(P, 'R'); o.position.set(h.x, h.y + up, h.z + fz); return h; }
function squeeze(t, t0, t1, ix, half = false) { // tata squeezes over item ix
  const G = [teaG, zurG, schG, cofG][ix]; stand(tata, G.position.x - .34, -.62, 0); const k = eo(rg(t, t0, t0 + .35)); reach(tata, k); tata.setFace('happy');
  const L = half ? hHalf : hLem; const h = holdObj(L, tata, .02, .04); L.rotation.set(0, 0, Math.sin(t * 20) * .1 * (t > t0 + .4 ? 1 : 0)); L.scale.setScalar(1 - .15 * Math.max(0, Math.sin(t * 20)) * (t > t0 + .4 ? 1 : 0));
  if (t > t0 + .4) drops.forEach(d => { const ph = (t * 2.2 + d.userData.o) % 1; d.visible = true; d.position.set(h.x + d.userData.x, lerp(h.y - .03, TY + .12, ph), h.z + .04); });
  const s = fSlices[ix]; const sp = eo(rg(t, t0 + .7, t0 + 1.0)); s.visible = sp > 0; s.position.set(G.position.x, TY + (ix === 2 ? .07 : ix === 0 ? .15 : ix === 3 ? .115 : .085) + (1 - sp) * .25, G.position.z); s.rotation.set(ix === 0 ? .4 : 0, t, 0);
  setCam([G.position.x + .3, 1.42, 1.45], [G.position.x - .12, 1.08, -.25], 52);
}

function renderAt(t) {
  seed = 11; const k = (a, b) => rg(t, a, b);
  PP.forEach(P => { P.g.visible = false; resetPose(P); P.setFace('n'); P.g.rotation.set(0, 0, 0); });
  [hLem, hHalf, tin1, tin2, coin, eBowl, ...fSlices, ...vsG, ...deco].forEach(o => { o.visible = false; o.scale.setScalar(o === tin1 || o === tin2 ? 1 : o.scale.x); }); drops.forEach(d => d.visible = false); dust.forEach(d => d.visible = false);
  [aroma, glow, hearts].forEach(a => a.forEach(p => p.visible = false)); fruit.visible = true; fLem.forEach(l => l.visible = true); [teaG, zurG, schG, cofG].forEach(G => G.visible = true);
  tin1.lid.rotation.x = 0; tin1.lid.position.set(0, .045, 0); tin1.ps.forEach(p => p.visible = false); tin1.rotation.set(0, 0, 0); tin2.rotation.set(0, 0, 0);
  heroL.intensity = 0; hallL.intensity = 0; roomL.intensity = 0; keyL.intensity = 7; hemi.intensity = .65; fillL.intensity = 1.2; keyL.position.set(0, 3.2, .8); keyL.target.position.set(0, .7, -.2);
  let shake = 0;

  if (t < 2.96) { // tata + cytryna
    stand(tata, 0, -.62); tata.setFace('happy'); tata.shR.rotation.x = -2.6 * eo(k(.3, .8)); tata.shR.rotation.z = -.2; holdObj(hLem, tata, .05, 0); hLem.rotation.y = t * 2; hLem.scale.setScalar(1.5);
    if (t > .8) sparkle(glow, t, hLem.position.x, hLem.position.y, hLem.position.z, .25);
    const c = eio(k(0, 2.96)); setCam([lerp(.6, .2, c), lerp(1.7, 1.55, c), lerp(2.9, 2.2, c)], [.1, 1.25, -.4], 52);
  } else if (t < 4.64) squeeze(t, 3.3, 4.64, 0);
  else if (t < 6.0) squeeze(t, 4.9, 6.0, 1);
  else if (t < 8.0) squeeze(t, 6.25, 8.0, 2, true);
  else if (t < 10.28) { squeeze(t, 8.6, 10.28, 3); tata.setFace(t > 9.2 ? 'happy' : 'n');
    const c = eio(k(8.0, 10.28)); camera.position.z -= .15 * c; }
  else if (t < 12.16) { // syn w szoku
    stand(son, .9, .9, -.3); son.setFace('shock'); son.shL.rotation.x = son.shR.rotation.x = -2.5; son.shL.rotation.z = .4; son.shR.rotation.z = -.4; son.elL.rotation.x = son.elR.rotation.x = -.6;
    stand(tata, IX[3] - .34, -.62); reach(tata, 1); holdObj(hLem, tata, .02, .04); tata.setFace('happy'); fSlices[3].visible = true; fSlices[3].position.set(IX[3], TY + .115, IZ);
    shake = t > 10.4 && t < 11.3 ? .014 : 0; const c = eio(k(10.28, 11.0)); setCam([lerp(.55, .65, c), 1.55, lerp(3.4, 3.1, c)], [.8, 1.3, .7], 50);
  } else if (t < 14.9) { // mama: koniec cytryn
    stand(mama, -.4, .55, Math.PI - .2); mama.setFace('angry'); crossArms(mama); fLem.forEach(l => l.visible = false); fruit.visible = true;
    stand(tata, .5, -.62, -.3); tata.setFace('sour'); tata.head.rotation.x = .3;
    const c = eio(k(12.16, 14.9)); setCam([lerp(-.1, -.2, c), lerp(1.55, 1.5, c), lerp(2.0, 1.75, c)], [-.15, 1.15, -.5], 52);
    // mama faces table (camera sees her side/back) -> rotate towards camera a bit
    mama.g.rotation.y = 0; mama.g.position.set(-.45, 0, -.85);
  } else if (t < 16.8) { // sasiedzi
    keyL.intensity = 2; hemi.intensity = .5; hallL.intensity = 7; [teaG, zurG, schG, cofG].forEach(G => G.visible = false);
    stand(tata, HX + .5, -.35, -2.2); tata.setFace('happy'); chestHold(tata, 1); tata.g.updateMatrixWorld(true); eBowl.visible = true; const h = handPos(tata, 'R'); eBowl.position.set(h.x - .05, h.y - .02, h.z - .1);
    const dp = eo(k(15.2, 15.7)); stand(sas, HX - .15, -.95 + .2 * dp, 0); sas.setFace(t > 15.9 ? 'meh' : 'n'); door.position.x = HX - .1 - .7 * dp; door.rotation.y = 0; door.visible = true;
    if (t < 15.2) { tata.shL.rotation.x = -1.4; tata.elL.rotation.x = -.8 + Math.abs(Math.sin(t * 10)) * .5; }
    const c = eio(k(14.9, 16.8)); setCam([HX + lerp(.25, .15, c), 1.5, lerp(2.2, 1.95, c)], [HX + .15, 1.22, -.55], 52);
  } else if (t < 19.8) { // biurko: tata znajduje puszke
    keyL.intensity = 2; hemi.intensity = .5; roomL.intensity = 6; heroL.intensity = t > 18.5 ? 2.0 : 0; heroL.position.set(DT, 1.2, DZ + .5);
    tin1.visible = true; tin1.position.set(DT, .77, DZ); tin1.rotation.y = .2;
    const w = eio(k(16.9, 18.3)); stand(tata, RX + lerp(1.6, .72, w), lerp(.4, -.05, w), lerp(-1.6, -.5, w)); tata.setFace(t > 18.5 ? 'shock' : 'n'); tata.hipL.rotation.x = Math.sin(t * 9) * .4 * (w < 1 ? 1 : 0); tata.hipR.rotation.x = -tata.hipL.rotation.x;
    if (t > 18.5) { tata.head.rotation.x = .35; sparkle(glow, t, DT, .9, DZ, .25); }
    const c = eio(k(16.8, 19.8)); setCam([RX + lerp(-.3, -.15, c), lerp(1.6, 1.45, c), lerp(1.4, 1.0, c)], [RX + lerp(.35, .3, c), lerp(1.05, .9, c), DZ], 52);
  } else if (t < 24.16) { // otworzyl, powachal, usmiech
    keyL.intensity = 2; hemi.intensity = .5; roomL.intensity = 6; heroL.intensity = 1.6; heroL.position.set(RX + .5, 1.6, .5);
    stand(tata, RX + .45, .05, -.15); chestHold(tata, 1); holdObj(tin1, tata, -.24, .16); tin1.rotation.set(.6, 0, 0);
    const op = eo(k(20.0, 20.5)); tin1.lid.rotation.set(0, 0, -.5 * op); tin1.lid.position.set(.3 * op, .045 + .02 * op, 0); tin1.ps.forEach(p => p.visible = op > .5);
    const hd = tata.head; tata.g.updateMatrixWorld(true); const nose = hd.localToWorld(new THREE.Vector3(0, .15, .16));
    if (t > 20.6 && t < 22.4) aroma.forEach(p => { const u = p.userData; const ph = (t * .6 + u.a) % 1; p.visible = true; p.position.set(lerp(tin1.position.x, nose.x, ph) + Math.sin(ph * 9 + u.a) * .03, lerp(tin1.position.y + .05, nose.y, ph), lerp(tin1.position.z, nose.z, ph)); p.scale.setScalar(.8); });
    hd.rotation.x = t > 20.6 && t < 22.4 ? .12 + Math.sin(t * 6) * .04 : 0; tata.setFace(t < 21.9 ? 'n' : 'happy');
    if (t > 21.9) { sparkle(hearts, t, nose.x, nose.y + .12, nose.z, .3); }
    const c = eio(k(19.8, 24.16)); setCam([RX + .5 + lerp(.35, .2, c), lerp(1.55, 1.6, c), lerp(1.8, 1.45, c)], [RX + .47, lerp(1.35, 1.48, c), 0], 50);
  } else if (t < 32.1) { // hero tin facts
    keyL.intensity = 1.5; hemi.intensity = .5; roomL.intensity = 5; heroL.intensity = 2.2; heroL.position.set(DT, 1.3, DZ + .5);
    tin1.visible = true; tin1.position.set(DT, .77 + .05 + Math.sin(t * 1.5) * .01, DZ); tin1.rotation.set(.0, t * .35, 0); tin1.scale.setScalar(1.15);
    deco.forEach((s, i) => { s.visible = true; const a = i / 6 * 6.28 + t * .2; s.position.set(DT + Math.cos(a) * .3, .79, DZ + Math.sin(a) * .22); s.rotation.set(0, a, 0); });
    sparkle(glow, t, DT, .95, DZ, .35);
    const a = lerp(-.5, .5, eio(k(24.16, 32.1))); setCam([DT + Math.sin(a) * .85, lerp(1.35, 1.25, k(24.16, 32.1)), DZ + Math.cos(a) * .85], [DT, .86, DZ], 48);
  } else if (t < 37.8) { // 2 puszki -10%, jedna znika u taty
    keyL.intensity = 2; hemi.intensity = .55; roomL.intensity = 6; heroL.intensity = 1.6; heroL.position.set(RX + .2, 1.4, .1);
    const x1 = RX + .05, x2 = RX + .42;
    stand(son, RX - .15, .1, .25); son.setFace('happy'); stand(tata, RX + .95, .1, -.6); tata.setFace(t > 35.9 ? 'happy' : 'n');
    tin1.visible = tin2.visible = true; tin1.position.set(x1, .77, -.5); tin2.position.set(x2, .77, -.5);
    const cp = k(32.9, 33.4); coin.visible = t > 32.85 && t < 35.0; coin.scale.setScalar(1.4); coin.position.set((x1 + x2) / 2, lerp(1.8, 1.2, cp * cp) + (cp >= 1 ? Math.abs(Math.sin((t - 33.4) * 7)) * .04 * Math.max(0, 1 - (t - 33.4)) : 0), -.25); coin.rotation.y = Math.sin(t * 2) * .4;
    if (t > 34.95) { chestHold(son, eo(k(34.95, 35.3))); if (t > 35.25) { holdObj(tin1, son, -.24, .16); tin1.rotation.set(.5, 0, 0); } }
    if (t > 35.95) { const r = k(36.5, 37.6); chestHold(tata, 1); if (t < 36.3) { tata.g.position.x = lerp(RX + .95, RX + .7, eo(k(35.95, 36.3))); } else tata.g.position.x = RX + .7 + r * r * 2.2; tata.g.rotation.y = t > 36.5 ? 1.57 : -.6;
      tata.hipL.rotation.x = t > 36.5 ? Math.sin(t * 18) * .7 : 0; tata.hipR.rotation.x = -tata.hipL.rotation.x; if (t > 36.2) { holdObj(tin2, tata, -.26, .12); tin2.rotation.set(.5, 0, 0); }
      if (t > 36.5) dust.forEach((d, i) => { const ph = (t * 2 + d.userData.o) % 1; d.visible = true; d.position.set(tata.g.position.x - .2 - ph * .5, .08 + ph * .15, .1 + Math.sin(i) * .1); d.scale.setScalar(1 - ph); });
      son.setFace(t > 36.5 ? 'shock' : 'happy'); }
    const c = eio(k(32.1, 37.8)); setCam([RX + .38, lerp(1.5, 1.45, c), lerp(2.8, 2.95, c)], [RX + .38, 1.05, -.25], 52);
  } else { // herbata z cytryna czy bez? + CTA backdrop
    [teaG, zurG, schG, cofG].forEach(G => G.visible = false); fruit.visible = false;
    vsG.forEach((g, j) => { const a = eo(k(37.9 + j * .2, 38.3 + j * .2)); g.visible = true; g.position.set(j ? .16 : -.16, TY, .1); g.scale.setScalar(1.6 * a + .001); g.rotation.y = t * .3 * (j ? -1 : 1); });
    stand(tata, 0, -.62); tata.setFace('happy'); tata.shR.rotation.x = -2.6; tata.shR.rotation.z = -.2; holdObj(hLem, tata, .05, 0); hLem.rotation.y = t * 2; hLem.scale.setScalar(1.3);
    sparkle(glow, t, 0, 1.0, .1, .35); const c = eio(k(37.8, 46.0)); setCam([0, lerp(1.4, 1.45, c), lerp(1.85, 1.7, c)], [0, 1.08, -.1], 52);
  }
  if (shake) { camera.position.x += Math.sin(t * 91) * shake; camera.position.y += Math.cos(t * 77) * shake; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
  const pop = (a) => eo(rg(t, a, a + .22)); const P = (id, a, b) => show(id, t > a && t < b ? pop(a) : 0, 0, .7 + .3 * pop(a));
  P('tat', .25, 2.96); P('her', 3.0, 4.64); P('zur', 4.7, 6.0); P('sch', 6.05, 8.0); P('kaw', 8.1, 10.28); P('kaw2', 10.3, 12.16); P('mam', 12.3, 14.9); P('sas', 14.95, 16.8);
  P('bur', 16.9, 19.8); P('pcz', 18.6, 19.8); P('usm', 22.0, 24.16); P('f1', 24.2, 28.85); P('f2', 25.4, 28.85); P('f3', 26.6, 28.85); P('f4', 28.9, 32.1); P('f5', 29.9, 32.1); P('f6', 30.95, 32.1);
  P('k2', 32.2, 37.8); P('dm', 35.0, 37.8); P('zn', 36.0, 37.8); P('vz', 38.6, 41.56); P('vv', 38.8, 41.56); P('vb', 39.0, 41.56); P('kom', 40.2, 41.56);
  const cta = rg(t, 41.56, 41.96); $('dim').style.opacity = .62 * cta;
  show('prod', eo(cta), (1 - eo(cta)) * 60, .9 + .1 * eo(cta));
  const c2 = pop(41.65); show('cart', c2, 0, (.85 + .15 * c2) * (1 + .05 * Math.sin(t * 9) * (t > 42.1 ? 1 : 0)));
  const c3 = pop(41.9); show('kupcta', c3, 0, (.85 + .15 * c3)); show('warn', pop(42.1) * .95, 0, 1);
  captions(t);
}
