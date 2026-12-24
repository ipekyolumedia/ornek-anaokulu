import * as T from "three";
/* Ahşap oyuncak okul. Saat değişince güneş yürür, çocuklar yer değiştirir. */
export type Yer = "kapi" | "masa" | "cember" | "bahce" | "uyku" | "atolye" | "yok";
const R = { kirmizi: 0xd9432b, sari: 0xf2b134, mavi: 0x3a7ca5, yesil: 0x5a9e57, cimen: 0x8dbb63, ahsap: 0xd8ab72, koyu: 0xa9743f, beyaz: 0xf6f3ea, mor: 0x8a6bb0, turuncu: 0xe88a3a, pembe: 0xe58aa0 };
export function sahne(c: HTMLCanvasElement, calm: boolean) {
  const r = new T.WebGLRenderer({ canvas: c, alpha: true, antialias: true, powerPreference: "low-power" });
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  const s = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 100);
  const damar = (() => { const k = document.createElement("canvas"); k.width = k.height = 256; const x = k.getContext("2d")!; x.fillStyle = "#fff"; x.fillRect(0, 0, 256, 256); let q = 7; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(120,75,30,${.05 + rn() * .13})`; x.lineWidth = .6 + rn() * 2.2; const y = rn() * 256, a = rn() * 7; x.beginPath(); for (let u = 0; u <= 256; u += 16) x.lineTo(u, y + Math.sin(u / 40 + a) * 4); x.stroke(); } const t = new T.CanvasTexture(k); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return t; })();
  const M = (col: number, ro = .62) => new T.MeshStandardMaterial({ color: col, roughness: ro, map: damar });
  const mat: Record<string, T.MeshStandardMaterial> = Object.fromEntries(Object.entries(R).map(([k, v]) => [k, M(v)]));
  const kok = new T.Group(); s.add(kok);
  const koy = (g: T.BufferGeometry, m: T.Material, x: number, y: number, z: number, p: T.Object3D = kok) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const kutu = (w: number, h: number, d: number, m: T.Material, x: number, y: number, z: number, p?: T.Object3D) => koy(new T.BoxGeometry(w, h, d), m, x, y, z, p);
  const sil = (a: number, b: number, h: number, m: T.Material, x: number, y: number, z: number, p?: T.Object3D, n = 40) => koy(new T.CylinderGeometry(a, b, h, n), m, x, y, z, p);
  const top = (a: number, m: T.Material, x: number, y: number, z: number, p?: T.Object3D) => koy(new T.SphereGeometry(a, 28, 20), m, x, y, z, p);
  /* tabla */
  sil(8.1, 8.1, .55, mat.ahsap, 0, -.42, .6, undefined, 90); sil(7.8, 7.8, .14, mat.cimen, 0, -.1, .6, undefined, 90);
  for (let i = 0; i < 5; i++) sil(.42, .42, .06, mat.beyaz, Math.sin(i * 1.3) * .22, -.02, .2 + i * 1.12);
  /* okul: önü açık oyuncak ev */
  const W = 7.6, zB = -3.7, dz = 3.1;
  kutu(W + .4, .2, dz + .4, mat.koyu, 0, .02, zB + dz / 2); kutu(W, .14, dz, mat.ahsap, 0, 2.42, zB + dz / 2);
  kutu(W, 2.3, .16, M(0xf3d88f), 0, 1.25, zB); kutu(W, 2, .16, M(0xb9d9e6), 0, 3.49, zB);
  kutu(.16, 4.4, dz, mat.beyaz, -W / 2, 2.3, zB + dz / 2); kutu(.16, 4.4, dz, mat.beyaz, W / 2, 2.3, zB + dz / 2); kutu(.12, 2.25, dz * .62, mat.beyaz, 0, 1.24, zB + dz * .31);
  const cam2 = new T.MeshStandardMaterial({ color: 0xdff2fb, emissive: 0xffc861, emissiveIntensity: 0, roughness: .3 });
  [[-2.7, 1.5], [2.7, 1.5], [-2.2, 3.55], [0, 3.55], [2.2, 3.55]].forEach(([x, y]) => { kutu(1, .95, .1, mat.koyu, x, y, zB + .1); kutu(.8, .75, .12, cam2, x, y, zB + .12); kutu(.06, .8, .14, mat.koyu, x, y, zB + .13); });
  const cs = new T.Shape(); cs.moveTo(-W / 2 - .45, 0); cs.lineTo(W / 2 + .45, 0); cs.lineTo(W / 2 - 1.4, 1.75); cs.lineTo(-W / 2 + 1.4, 1.75); cs.closePath();
  const ca = koy(new T.ExtrudeGeometry(cs, { depth: 1.7, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 }), mat.kirmizi, 0, 4.5, zB - .25); void ca;
  kutu(.6, 1.1, .6, mat.koyu, 2, 6.2, zB + .5); 
  /* yemek masası */
  const M1: [number, number] = [-1.95, zB + 1.55]; sil(.85, .85, .1, mat.mavi, M1[0], .66, M1[1]); sil(.13, .2, .55, mat.koyu, M1[0], .38, M1[1]);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; sil(.14, .11, .07, mat.beyaz, M1[0] + Math.cos(a) * .56, .74, M1[1] + Math.sin(a) * .56, undefined, 20); }
  /* halı, raf */
  const H: [number, number] = [1.95, zB + 1.65]; sil(1.3, 1.3, .05, mat.turuncu, H[0], .15, H[1]); sil(.95, .95, .06, mat.sari, H[0], .155, H[1]); sil(.5, .5, .07, mat.kirmizi, H[0], .16, H[1]);
  kutu(1.1, .9, .3, mat.ahsap, 3.1, .58, zB + .26); [mat.kirmizi, mat.mavi, mat.sari].forEach((m, i) => kutu(.22, .22, .22, m, 2.75 + i * .32, 1.15, zB + .28));
  /* atölye şövaleleri */
  const sov = new T.Group(); kok.add(sov); [1.1, 1.95, 2.8].forEach((x, i) => { const g = new T.Group(); g.position.set(x, .15, zB + .85); sov.add(g); kutu(.6, .7, .05, mat.beyaz, 0, .75, 0, g).rotation.x = -.15; kutu(.06, .9, .06, mat.koyu, -.25, .42, .04, g); kutu(.06, .9, .06, mat.koyu, .25, .42, .04, g); sil(.13, .13, .03, [mat.kirmizi, mat.mavi, mat.yesil][i], 0, .8, .05, g).rotation.x = 1.42; });
  /* yataklar */
  const yx = [-3.1, -1.86, -.62, .62, 1.86, 3.1], br = [mat.kirmizi, mat.sari, mat.mavi, mat.yesil, mat.mor, mat.turuncu]; const bat: T.Mesh[] = [];
  yx.forEach((x, i) => { kutu(.82, .2, 1.75, mat.ahsap, x, 2.64, zB + 1.25); kutu(.82, .55, .08, mat.ahsap, x, 2.8, zB + .4); kutu(.6, .12, .35, mat.beyaz, x, 2.8, zB + .66); bat.push(kutu(.74, .17, 1.05, br[i], x, 2.82, zB + 1.55)); });
  /* bahçe */
  const K: [number, number] = [4.2, 2.6]; koy(new T.TorusGeometry(1.25, .13, 14, 48), mat.koyu, K[0], .06, K[1]).rotation.x = Math.PI / 2; sil(1.2, 1.2, .1, M(0xecd29a, .95), K[0], .02, K[1]); const kal = koy(new T.ConeGeometry(.35, .4, 24), M(0xe2c280, .95), K[0] + .5, .26, K[1] - .3); void kal; sil(.13, .1, .22, mat.kirmizi, K[0] - .55, .18, K[1] + .5);
  const ag = (x: number, z: number, k: number) => { const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); kok.add(g); sil(.17, .26, 1.7, mat.koyu, 0, .8, 0, g); top(1.02, mat.yesil, 0, 2.35, 0, g); top(.72, M(0x6fae5b), .72, 1.95, .25, g); top(.66, M(0x4b8a4e), -.66, 2, .1, g); return g; }; const a1 = ag(6.1, -1.2, 1.12), a2 = ag(-6.2, -1.4, .95);
  const sx = -4.7, sz = 2.4; [-.95, .95].forEach(x => { [-.4, .4].forEach(z => { const d = sil(.07, .07, 2.3, mat.kirmizi, sx + x, 1.02, sz + z); d.rotation.x = -z * .85; }); }); const kr = sil(.08, .08, 2.1, mat.kirmizi, sx, 2.1, sz); kr.rotation.z = Math.PI / 2;
  const sal = new T.Group(); sal.position.set(sx, 2.1, sz); kok.add(sal); [-.28, .28].forEach(x => sil(.02, .02, 1.45, mat.beyaz, x, -.72, 0, sal)); kutu(.7, .07, .34, mat.sari, 0, -1.46, 0, sal);
  for (let i = 0; i < 34; i++) { const a = -1.02 + i * .2 - (i > 16 ? 0 : 0); const t = Math.PI * .5 + (i - 16.5) * .125; if (Math.abs(i - 16.5) < 2.2) continue; const x = Math.cos(t) * 7.45, z = .6 + Math.sin(t) * 7.45; const d = kutu(.3, .62, .09, i % 3 ? mat.beyaz : mat.sari, x, .27, z); d.rotation.y = -t + Math.PI / 2; void a; }
  /* servis */
  const oto = new T.Group(); kok.add(oto); kutu(2.3, .85, 1.05, mat.sari, 0, .78, 0, oto); kutu(1.75, .55, .95, mat.sari, -.2, 1.42, 0, oto); kutu(1.55, .36, 1, cam2, -.2, 1.42, 0, oto); [-.7, .7].forEach(x => [-.5, .5].forEach(z => { const t = sil(.27, .27, .16, mat.koyu, x, .3, z, oto); t.rotation.x = Math.PI / 2; })); oto.position.set(-24, 0, 5.4); oto.scale.setScalar(.9);
  /* kukla çocuklar */
  type Kk = { g: T.Group; a: T.Vector3; b: T.Vector3; ya: number; yb: number; t: number; s: number; sa: number; sb: number; ry: number };
  const ten = [0xf0cfa4, 0xe2b98a, 0xeac49a, 0xd6a877, 0xf0cfa4, 0xe2b98a], sac = [0x3b2618, 0x5b3a21, 0x2a1c14, 0x7a4c26, 0x3b2618, 0x2a1c14, 0x3b2618];
  const kuk = (g0: T.Material, tn: number, sc: number, h: number): Kk => { const g = new T.Group(); kok.add(g); const pr = [[0, 0], [.25, 0], [.27, .05], [.235, .34], [.16, .56], [.13, .6], [0, .6]].map(([x, y]) => new T.Vector2(x, y)); koy(new T.LatheGeometry(pr, 28), g0, 0, 0, 0, g); top(.215, M(tn), 0, .76, 0, g); const s2 = koy(new T.SphereGeometry(.23, 24, 14, 0, 6.3, 0, 1.45), M(sc), 0, .785, -.025, g); s2.rotation.x = -.28; const gz = new T.MeshStandardMaterial({ color: 0x2b1d14 }); [-.075, .075].forEach(x => { const e = top(.024, gz, x, .77, .205, g); e.castShadow = false; }); g.scale.setScalar(h); return { g, a: new T.Vector3(), b: new T.Vector3(), ya: 0, yb: 0, t: 1, s: h, sa: h, sb: h, ry: 0 }; };
  const ck = [mat.kirmizi, mat.mavi, mat.yesil, mat.mor, mat.turuncu, mat.pembe].map((m, i) => kuk(m, ten[i], sac[i], 1.05)); const og = kuk(mat.sari, 0xe8c095, sac[6], 1.55); const hep = [...ck, og];
  const yerler: Record<Yer, [number, number, number, number?, number?][]> = {
    kapi: [[-.5, 0, 3.6], [.45, 0, 4.4], [-.35, 0, 2.3], [.5, 0, 1.6], [-.6, 0, 5], [.55, 0, 3.1], [0, .12, -.2, 0]],
    masa: [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * 6.283 + .25; return [M1[0] + Math.cos(a) * 1.18, .12, M1[1] + Math.sin(a) * 1.18, -a - Math.PI / 2] as [number, number, number, number]; }).concat([[-.35, .12, zB + .7, -.9]]),
    cember: [0, 1, 2, 3, 4, 5].map(i => { const a = .15 + i / 5 * 2.85; return [H[0] + Math.cos(a) * 1.02, .18, H[1] + Math.sin(a) * 1.02, -a - Math.PI / 2] as [number, number, number, number]; }).concat([[H[0], .18, H[1] - .95, 0]]),
    atolye: [[1.1, .15, zB + 1.55, Math.PI], [1.95, .15, zB + 1.55, Math.PI], [2.8, .15, zB + 1.55, Math.PI], [1.5, .15, zB + 2.4, Math.PI], [2.45, .15, zB + 2.4, 2.8], [3.35, .15, zB + 2.2, 3.4], [.5, .15, zB + 2.1, 2.2]],
    bahce: [[K[0] - .3, .08, K[1] + .35, 2], [K[0] + .15, .08, K[1] - .55, .4], [sx, .72, sz, 0], [4.9, 0, -.2, .8], [1.4, 0, 3.6, -1], [-2.2, 0, 2.6, .6], [1.9, 0, 1.2, .5]],
    uyku: yx.map(x => [x, 2.95, zB + 1.55, 0, -Math.PI / 2] as [number, number, number, number, number]).concat([[0, 2.5, zB + 2.72, 0, 0]] as any),
    yok: [[-9, 0, 5.4], [-9, 0, 5.4], [-9, 0, 5.4], [-9, 0, 5.4], [-9, 0, 5.4], [-9, 0, 5.4], [0, 0, 0]],
  };
  let yer: Yer | "" = "", oy = 0, otoH = -9.5; const yat = hep.map(() => ({ a: 0, b: 0 }));
  const git = (y: Yer, hemen = false) => { if (y === yer) return; yer = y; hep.forEach((k, i) => { const p = yerler[y][i]; k.a.copy(k.g.position); k.b.set(p[0], p[1], p[2]); k.ya = k.g.rotation.y; k.yb = p[3] ?? (i % 2 ? .4 : -.4); yat[i].a = k.g.rotation.x; yat[i].b = p[4] ?? 0; k.sa = k.g.scale.x; k.sb = y === "yok" ? .001 : k.s; k.t = hemen ? 1 : -i * .09; if (hemen) { k.g.position.copy(k.b); k.g.rotation.set(yat[i].b, k.yb, 0); k.g.scale.setScalar(k.sb); } }); bat.forEach(b => b.visible = true); oy = 0; otoH = y === "kapi" ? -3.4 : -24; };
  /* ışık */
  const gok = new T.HemisphereLight(0xe8f4ff, 0x9a8a60, 1.5); s.add(gok); const gun = new T.DirectionalLight(0xfff0d0, 3.2); gun.castShadow = true; gun.shadow.mapSize.set(2048, 2048); Object.assign(gun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 50 }); gun.shadow.bias = -.0006; gun.shadow.normalBias = .03; gun.shadow.radius = 5; s.add(gun, gun.target);
  const gs = new T.Mesh(new T.SphereGeometry(.95, 32, 24), new T.MeshBasicMaterial({ color: 0xffc83d })); s.add(gs); const isin = new T.Group(); gs.add(isin); for (let i = 0; i < 12; i++) { const b = new T.Mesh(new T.CapsuleGeometry(.09, .42, 4, 10), gs.material as T.Material); const a = i / 12 * 6.283; b.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0); b.rotation.z = a + Math.PI / 2; isin.add(b); }
  const c1 = new T.Color(), sabah = new T.Color(0xffd9a0), ogle = new T.Color(0xfff6e6), aksam = new T.Color(0xff9a55);
  let hf = .3, f = .3; const isik = () => { const y = Math.sin(Math.PI * f); gs.position.set((mob ? -8.5 : -9) + f * 17, 2.2 + y * (mob ? 6.6 : 5), -8); gun.position.set(-12 + f * 24, 5 + y * 11, 9); c1.copy(f < .4 ? sabah : ogle).lerp(f < .4 ? ogle : aksam, f < .4 ? f / .4 : Math.max(0, (f - .62) / .38)); gun.color.copy(c1); gun.intensity = 1.9 + y * 1.7; gok.intensity = .95 + y * .75; cam2.emissiveIntensity = Math.max(0, (f - .82) * 5.5) + Math.max(0, (.1 - f) * 4); (gs.material as T.MeshBasicMaterial).color.set(f > .8 ? 0xf5843a : 0xffc83d); };
  /* bakış */
  let mob = false; let don = -.32, hd = -.32, egim = 0, W2 = 1, H2 = 1; const boy = () => { W2 = c.clientWidth; H2 = c.clientHeight; mob = W2 < 760; r.setPixelRatio(Math.min(devicePixelRatio, mob ? 1.6 : 1.75)); r.setSize(W2, H2, false); cam.aspect = W2 / H2; cam.updateProjectionMatrix(); const en = mob ? W2 / H2 : (W2 * .66) / H2; const uz = Math.max(24, 27.5 / Math.min(1.25, en) * (mob ? 1.32 : 1.07)); cam.position.set(0, uz * .37, uz * .95); cam.lookAt(0, mob ? 2.1 : 2.3, 0); if (!mob) cam.setViewOffset(W2, H2, -W2 * .18, -H2 * .015, W2, H2); else cam.clearViewOffset(); };
  new ResizeObserver(boy).observe(c); boy();
  let tut = 0, on = true; c.addEventListener("pointerdown", e => { tut = e.clientX || 1; c.setPointerCapture(e.pointerId); c.style.cursor = "grabbing"; }); c.addEventListener("pointermove", e => { if (tut) { hd = Math.max(-1.05, Math.min(1.05, hd + (e.clientX - tut) * .006)); tut = e.clientX; } }); const br2 = () => { tut = 0; c.style.cursor = "grab"; }; c.addEventListener("pointerup", br2); c.addEventListener("pointercancel", br2);
  addEventListener("pointermove", e => { egim = (e.clientX / innerWidth - .5) * .1; }, { passive: true });
  new IntersectionObserver(x => { on = x[0].isIntersecting; }).observe(c);
  let l = performance.now(); const kare = (n: number) => { requestAnimationFrame(kare); if (!on || document.hidden) { l = n; return; } const dt = Math.min(.05, (n - l) / 1000); l = n; oy += dt;
    f += (hf - f) * Math.min(1, dt * 7); isik(); isin.rotation.z += calm ? 0 : dt * .25; don += (hd + egim - don) * Math.min(1, dt * 6); kok.rotation.y = don; oto.position.x += (otoH - oto.position.x) * Math.min(1, dt * 2.2);
    hep.forEach((k, i) => { if (k.t < 1) { k.t = Math.min(1, k.t + dt / 1.15); const t = Math.max(0, k.t), e = t * t * (3 - 2 * t); k.g.position.lerpVectors(k.a, k.b, e); const uzk = k.a.distanceTo(k.b); k.g.position.y += Math.sin(Math.PI * e) * Math.min(1.2, uzk * .14) + Math.abs(Math.sin(t * Math.PI * 4)) * .22 * (t > 0 && t < 1 ? 1 : 0); k.g.rotation.y = k.ya + (k.yb - k.ya) * e; k.g.rotation.x = yat[i].a + (yat[i].b - yat[i].a) * e; k.g.scale.setScalar(k.sa + (k.sb - k.sa) * e); }
      else if (!calm) { const q = n / 1000 + i * 1.7; if (yer === "bahce") { if (i === 5) { k.g.position.set(-1.9 + Math.cos(q * 1.1) * 1.15, Math.abs(Math.sin(q * 6)) * .2, 3.1 + Math.sin(q * 1.1) * 1.15); k.g.rotation.y = -q * 1.1; } else if (i !== 2 && i !== 6) k.g.position.y = k.b.y + Math.abs(Math.sin(q * 3.1)) * (i === 4 ? .28 : .05); } else if (yer !== "uyku" && yer !== "yok") k.g.rotation.z = Math.sin(q * 1.6) * .045; else k.g.rotation.z = 0; } });
    const sl = yer === "bahce" && ck[2].t >= 1 && !calm ? Math.sin(n / 1000 * 2.1) * .5 : 0; sal.rotation.x += (sl - sal.rotation.x) * Math.min(1, dt * 8); if (yer === "bahce" && ck[2].t >= 1) { ck[2].g.position.set(sx, 2.1 - Math.cos(sal.rotation.x) * 1.42, sz - Math.sin(sal.rotation.x) * 1.42); ck[2].g.rotation.x = sal.rotation.x; }
    a1.rotation.z = calm ? 0 : Math.sin(n / 1900) * .018; a2.rotation.z = calm ? 0 : Math.sin(n / 1700 + 1) * .02; r.render(s, cam); }; requestAnimationFrame(kare);
  return { git, saat: (x: number) => { hf = x; if (calm) f = x; } };
}
