import * as THREE from './three.module.min.js';

// Low-poly Tesla Cybertruck with the KS Renovation Group wrap, laid out like the real truck.
// Front points to +x. Both sides read front -> rear: gold diagonal behind the front arch,
// company name on the front door, fleur-de-lis on the rear door, hazard stripes + QR on the rear quarter.
export function mountTruck(host, opts = {}) {
  const base = opts.base || 'img/';
  const L = 5.68, W = 2.1, H = 1.9, GROUND = 0.42;
  const GOLD = '#D6A83F', BLACK = '#111113';
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(27, 1, 0.1, 100);
  cam.position.set(0, 3.0, 11.2);
  cam.lookAt(0, 0.85, 0);
  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x151018, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(5, 7, 6); scene.add(key);
  const top = new THREE.DirectionalLight(0xffffff, 1.4); top.position.set(0, 10, 0); scene.add(top);
  const rim = new THREE.DirectionalLight(0xd9a83a, 1.4); rim.position.set(-6, 3, -5); scene.add(rim);
  const pink = new THREE.PointLight(0xe8197f, 6, 14); pink.position.set(-4, 1.5, 4); scene.add(pink);

  const truck = new THREE.Group(); scene.add(truck);

  // ---------- geometry ----------
  const xr = -L / 2, xf = L / 2;
  const ROOF = [0.25, 1.9], TAIL_Y = 1.22, NOSE_Y = 1.05;
  const roofY = x => x < ROOF[0] ? TAIL_Y + (x - xr) * (ROOF[1] - TAIL_Y) / (ROOF[0] - xr) : ROOF[1] - (x - ROOF[0]) * (ROOF[1] - NOSE_Y) / (xf - ROOF[0]);
  const wheels = [1.86, -1.78];
  const prof = [[xr, GROUND + 0.1], [xr, TAIL_Y], ROOF, [xf, NOSE_Y], [xf, 0.62], [xf - 0.25, GROUND]];
  for (const wx of wheels) prof.push([wx + 0.66, GROUND], [wx + 0.46, 0.98], [wx - 0.46, 0.98], [wx - 0.66, GROUND]);
  prof.push([xr + 0.2, GROUND]);
  const shape = new THREE.Shape(prof.map(p => new THREE.Vector2(p[0], p[1])));
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x17171b, roughness: 0.42, metalness: 0.5, flatShading: true });
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: false }), bodyMat);
  body.position.z = -W / 2; truck.add(body);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry, 20), new THREE.LineBasicMaterial({ color: 0x8a8a95, transparent: true, opacity: 0.3 }));
  edges.position.copy(body.position); truck.add(edges);

  // ---------- side artwork ----------
  const TW = 2400, TH = Math.round(TW * H / L);
  const P = (x, y) => [(x - xr) / L * TW, TH - y / H * TH];
  const S = m => m / L * TW;
  function poly(g, pts, mirror, fill) {
    g.beginPath(); pts.forEach((p, i) => { const [x, y] = P(mirror ? -p[0] : p[0], p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y) }); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill() }
  }
  function place(g, img, x, y, w, mirror) {
    const [cx, cy] = P(mirror ? -x : x, y); const pw = S(w), ph = pw * img.height / img.width;
    g.drawImage(img, cx - pw / 2, cy - ph / 2, pw, ph);
  }
  function textBlock(g, x, yTop, mirror) {
    const [cx, cy] = P(mirror ? -x : x, yTop);
    const u = S(1);
    g.save(); g.translate(cx, cy); g.textBaseline = 'top'; g.textAlign = 'left';
    const left = -0.8 * u;
    g.fillStyle = '#fff'; g.font = `800 ${0.2 * u}px Manrope, Arial, sans-serif`; g.fillText('KS RENOVATION', left, 0);
    g.fillStyle = GOLD; g.font = `800 ${0.13 * u}px Manrope, Arial, sans-serif`; g.fillText('GROUP', left + 0.01 * u, 0.22 * u);
    g.fillStyle = '#fff'; g.textAlign = 'right'; g.font = `700 ${0.055 * u}px Manrope, Arial, sans-serif`;
    const r = 0.72 * u;
    g.fillText('HIGH-END RENOVATIONS', r, 0.42 * u);
    g.fillText('& ARCHITECTURAL MILLWORK', r, 0.49 * u);
    g.fillText('+1 212-206-7741', r - 0.06 * u, 0.56 * u);
    g.restore();
  }
  function sideCanvas(A, mirror) {
    const c = document.createElement('canvas'); c.width = TW; c.height = TH; const g = c.getContext('2d');
    g.fillStyle = BLACK; g.fillRect(0, 0, TW, TH);
    // hazard stripes on the rear quarter; tops lean to the front, front edge slanted like the stripes
    const k = 0.95, zoneFront = -1.42;
    g.save();
    poly(g, [[xr - 0.1, 0], [zoneFront, 0], [zoneFront + k * 2.2, 2.2], [xr - 0.1, 2.2]], mirror); g.clip();
    for (let x0 = zoneFront - 0.05; x0 > xr - 2.6; x0 -= 0.44) poly(g, [[x0, 0], [x0 - 0.22, 0], [x0 - 0.22 + k * 2.2, 2.2], [x0 + k * 2.2, 2.2]], mirror, GOLD);
    g.restore();
    // big QR on the rear quarter on a black pad
    poly(g, [[-2.52, 0.74], [-2.12, 0.74], [-2.12, 1.14], [-2.52, 1.14]], mirror, BLACK);
    place(g, A.qr, -2.32, 0.94, 0.32, mirror);
    // gold diagonal behind the front wheel arch
    poly(g, [[1.07, 0.47], [1.17, 0.47], [1.4, 1.1], [1.3, 1.1]], mirror, GOLD);
    // fleur-de-lis on the rear door
    place(g, A.lily, -1.0, 0.84, 0.8, mirror);
    // company name on the front door + small QR in front of it
    textBlock(g, 0.33, 1.2, mirror);
    place(g, A.qr, 1.1, 1.17, 0.08, mirror);
    // small lily on the front fender
    place(g, A.lily, 2.5, 0.92, 0.12, mirror);
    // side glass
    const win = [[-1.25, 1.32], [-1.25, roofY(-1.25) - 0.07], [ROOF[0], ROOF[1] - 0.07], [1.85, roofY(1.85) - 0.06], [1.95, 1.32]];
    g.save(); poly(g, win, mirror);
    const gr = g.createLinearGradient(0, P(0, 1.9)[1], 0, P(0, 1.32)[1]);
    gr.addColorStop(0, '#5a6372'); gr.addColorStop(.45, '#262b35'); gr.addColorStop(1, '#3a414d');
    g.fillStyle = gr; g.fill(); g.clip();
    // reflection streaks
    g.fillStyle = 'rgba(255,255,255,.10)';
    for (const sx of [-0.9, 0.6, 1.3]) poly(g, [[sx, 1.32], [sx + 0.25, 1.32], [sx + 0.75, 1.95], [sx + 0.5, 1.95]], mirror, 'rgba(255,255,255,.10)');
    g.restore(); g.save(); poly(g, win, mirror); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; g.stroke(); g.restore();
    // B-pillar
    poly(g, [[0.1, 1.32], [0.2, 1.32], [0.2, roofY(0.2) - 0.07], [0.1, roofY(0.1) - 0.07]], mirror, BLACK);
    // door seams
    g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 2;
    for (const x of [0.15, -1.25]) { g.beginPath(); const a = P(mirror ? -x : x, 1.32), b = P(mirror ? -x : x, 0.5); g.moveTo(...a); g.lineTo(...b); g.stroke() }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.repeat.set(1 / L, 1 / H); t.offset.set(0.5, 0); return t;
  }
  function rearCanvas(A) {
    const w = 1400, h = 520; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = BLACK; g.fillRect(0, 0, w, h);
    g.fillStyle = GOLD;
    const chev = s => { g.save(); if (s < 0) { g.translate(w, 0); g.scale(-1, 1) }
      g.beginPath(); g.moveTo(40, 150); g.lineTo(220, 150); g.lineTo(470, 330); g.lineTo(220, 510); g.lineTo(150, 510); g.lineTo(350, 350); g.lineTo(150, 230); g.lineTo(40, 230); g.closePath(); g.fill(); g.restore() };
    chev(1); chev(-1);
    g.fillStyle = BLACK; g.fillRect(470, 180, w - 940, 300);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = '#fff'; g.font = '700 46px Manrope, Arial, sans-serif'; g.fillText('HIGH-END RENOVATIONS & ARCHITECTURAL MILLWORK', w / 2, 105);
    g.font = '800 78px Manrope, Arial, sans-serif'; g.fillText('KS RENOVATION', w / 2, 270);
    g.fillStyle = GOLD; g.font = '800 46px Manrope, Arial, sans-serif'; g.fillText('GROUP', w / 2, 325);
    g.fillStyle = '#fff'; g.font = '700 52px Manrope, Arial, sans-serif'; g.fillText('+1 212-206-7741', w / 2, 430);
    for (const x of [70, w - 70 - 190]) { g.fillStyle = '#fff'; g.fillRect(x - 8, 232, 206, 206); g.drawImage(A.qr, x, 240, 190, 190) }
    g.fillStyle = '#ff2a2a'; g.fillRect(0, 0, w, 10);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function frontCanvas(A) {
    const w = 1200, h = 400; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = BLACK; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f4f4f6'; g.fillRect(0, 0, w, 12);
    g.fillStyle = GOLD; g.fillRect(0, h - 70, w, 26);
    const lw = 90, lh = lw * A.lily.height / A.lily.width; g.drawImage(A.lily, w / 2 - lw / 2, 120, lw, lh);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }

  const load = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = base + src });
  const fontsReady = document.fonts ? Promise.all([document.fonts.load('800 40px Manrope'), document.fonts.load('700 40px Manrope')]).catch(() => {}) : Promise.resolve();
  Promise.all([load('ks-lily.png'), load('ks-qr.png'), fontsReady]).then(([lily, qr]) => {
    const A = { lily, qr };
    const near = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshStandardMaterial({ map: sideCanvas(A, false), roughness: .55, metalness: .2 }));
    near.position.z = W / 2 + 0.004; truck.add(near);
    const mshape = new THREE.Shape(prof.map(p => new THREE.Vector2(-p[0], p[1])));
    const far = new THREE.Mesh(new THREE.ShapeGeometry(mshape), new THREE.MeshStandardMaterial({ map: sideCanvas(A, true), roughness: .55, metalness: .2 }));
    far.rotation.y = Math.PI; far.position.z = -W / 2 - 0.004; truck.add(far);
    const rh = TAIL_Y - GROUND - 0.1;
    const rear = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.98, rh), new THREE.MeshStandardMaterial({ map: rearCanvas(A), roughness: .55 }));
    rear.rotation.y = -Math.PI / 2; rear.position.set(xr - 0.004, GROUND + 0.1 + rh / 2, 0); truck.add(rear);
    const fh = NOSE_Y - 0.62;
    const front = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.98, fh), new THREE.MeshStandardMaterial({ map: frontCanvas(A), roughness: .5 }));
    front.rotation.y = Math.PI / 2; front.position.set(xf + 0.004, 0.62 + fh / 2, 0); truck.add(front);
    host.classList.add('ready');
  });

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, W * 0.96), new THREE.MeshBasicMaterial({ color: 0xff2a2a }));
  tail.position.set(xr - 0.01, TAIL_Y - 0.02, 0); truck.add(tail);
  const tyre = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: .9 });
  const hub = new THREE.MeshStandardMaterial({ color: 0x1d1e22, roughness: .5, metalness: .5, flatShading: true });
  for (const wx of wheels) for (const s of [1, -1]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.34, 40), tyre);
    w.rotation.x = Math.PI / 2; w.position.set(wx, 0.43, s * (W / 2 - 0.12)); truck.add(w);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.03, 8), hub);
    h.rotation.x = Math.PI / 2; h.position.set(wx, 0.43, s * (W / 2 + 0.055)); truck.add(h);
  }
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const sg = sc.getContext('2d');
  const rg = sg.createRadialGradient(128, 128, 10, 128, 128, 128); rg.addColorStop(0, 'rgba(0,0,0,.75)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = rg; sg.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(L * 1.35, W * 2.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.002; scene.add(shadow);

  let rotY = opts.start ?? -0.6, vel = 0, dragging = false, lx = 0, auto = true, visible = true;
  const el = renderer.domElement;
  el.style.touchAction = 'pan-y'; el.style.cursor = 'grab';
  el.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; auto = false; el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing'; host.classList.add('touched') });
  el.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lx; lx = e.clientX; vel = dx * 0.008; rotY += vel });
  const up = () => { dragging = false; el.style.cursor = 'grab'; setTimeout(() => auto = true, 2500) };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  function resize() { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 600 ? 42 : 27; cam.updateProjectionMatrix() }
  new ResizeObserver(resize).observe(host); resize();
  new IntersectionObserver(es => { visible = es[0].isIntersecting }).observe(host);
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    if (!dragging) { if (auto && !RM && !opts.still) rotY += 0.0045; else { rotY += vel; vel *= 0.92 } }
    truck.rotation.y = rotY;
    renderer.render(scene, cam);
  })();
  return { setAngle: a => { rotY = a } };
}
