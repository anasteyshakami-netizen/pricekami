import * as THREE from './three.module.min.js';

// Low-poly Tesla Cybertruck with the KS Renovation wrap. Front points to +x.
export function mountTruck(host, opts = {}) {
  const L = 5.68, W = 2.1, H = 1.9, GROUND = 0.42;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  cam.position.set(0, 3.0, 11.2);
  cam.lookAt(0, 0.85, 0);

  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x151018, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(5, 7, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd9a83a, 1.6); rim.position.set(-6, 3, -5); scene.add(rim);
  const pink = new THREE.PointLight(0xe8197f, 6, 14); pink.position.set(-4, 1.5, 4); scene.add(pink);

  const truck = new THREE.Group(); scene.add(truck);

  // --- side profile (x along length, y up) ---
  const xr = -L / 2, xf = L / 2;
  const roofY = x => x < 0.25 ? 1.22 + (x - xr) * (1.9 - 1.22) / (0.25 - xr) : 1.9 - (x - 0.25) * (1.9 - 1.05) / (xf - 0.25);
  const wheels = [1.86, -1.78];
  const prof = [];
  prof.push([xr, GROUND + 0.1], [xr, 1.22], [0.25, 1.9], [xf, 1.05], [xf - 0.03, 0.62], [xf - 0.25, GROUND]);
  for (const wx of wheels) { // arches front -> rear
    prof.push([wx + 0.66, GROUND], [wx + 0.46, 0.98], [wx - 0.46, 0.98], [wx - 0.66, GROUND]);
  }
  prof.push([xr + 0.2, GROUND]);
  const shape = new THREE.Shape(prof.map(p => new THREE.Vector2(p[0], p[1])));

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x17171b, roughness: 0.38, metalness: 0.55, flatShading: true });
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: false }), bodyMat);
  body.position.z = -W / 2; truck.add(body);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry, 20), new THREE.LineBasicMaterial({ color: 0x8a8a95, transparent: true, opacity: 0.35 }));
  edges.position.copy(body.position); truck.add(edges);
  const top = new THREE.DirectionalLight(0xffffff, 1.4); top.position.set(0, 10, 0); scene.add(top);

  // --- textures ---
  const TW = 2048, TH = Math.round(TW * H / L);
  const toCanvas = (x, y) => [(x - xr) / L * TW, TH - y / H * TH];
  function sideCanvas(img, mirror) {
    const c = document.createElement('canvas'); c.width = TW; c.height = TH; const g = c.getContext('2d');
    g.fillStyle = '#0d0d0f'; g.fillRect(0, 0, TW, TH);
    // banner spans full length, bottom at ground
    const bw = TW, bh = bw * img.height / img.width;
    const by = TH - GROUND / H * TH - bh;
    if (!mirror) g.drawImage(img, 0, by, bw, bh);
    else {
      g.save(); g.translate(bw, 0); g.scale(-1, 1); g.drawImage(img, 0, by, bw, bh); g.restore();
      // put readable text block and QR back the right way round
      const cp = (sx0, sx1, sy0, sy1, dx0) => g.drawImage(img, sx0 * img.width, sy0 * img.height, (sx1 - sx0) * img.width, (sy1 - sy0) * img.height, dx0 * bw, by + sy0 * bh, (sx1 - sx0) * bw, (sy1 - sy0) * bh);
      g.fillStyle = '#0d0d0f'; g.fillRect(0.235 * bw, by + 0.27 * bh, 0.27 * bw, 0.6 * bh);
      cp(0.505, 0.765, 0.27, 0.87, 0.235);
      g.fillRect(0.895 * bw, by + 0.5 * bh, 0.06 * bw, 0.23 * bh);
      cp(0.045, 0.105, 0.5, 0.73, 0.895);
    }
    const tc = mirror ? (x, y) => toCanvas(-x, y) : toCanvas;
    // side glass
    const win = [[-1.25, 1.3], [-1.25, roofY(-1.25) - 0.07], [0.25, 1.83], [1.85, roofY(1.85) - 0.06], [1.95, 1.3]];
    g.beginPath(); win.forEach((p, i) => { const [x, y] = tc(p[0], p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y) }); g.closePath();
    const gr = g.createLinearGradient(0, toCanvas(0, 1.9)[1], 0, toCanvas(0, 1.3)[1]);
    gr.addColorStop(0, '#2a2f38'); gr.addColorStop(.55, '#0b0d12'); gr.addColorStop(1, '#16181d');
    g.fillStyle = gr; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; g.stroke();
    // door seams
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2;
    for (const x of [0.35, -1.25]) { const [cx] = tc(x, 0); g.beginPath(); g.moveTo(cx, toCanvas(0, 1.3)[1]); g.lineTo(cx, toCanvas(0, 0.62)[1]); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.repeat.set(1 / L, 1 / H); t.offset.set(0.5, 0); return t;
  }
  function rearCanvas() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 400; const g = c.getContext('2d');
    g.fillStyle = '#0d0d0f'; g.fillRect(0, 0, 1024, 400);
    g.save(); g.beginPath(); g.rect(0, 0, 1024, 400); g.clip();
    g.fillStyle = '#D9A83A';
    for (let i = -6; i < 14; i++) { if (i % 2) continue; g.beginPath(); const x = i * 90; g.moveTo(x, 400); g.lineTo(x + 60, 400); g.lineTo(x + 260, 0); g.lineTo(x + 200, 0); g.closePath(); g.globalAlpha = i > 3 && i < 9 ? 0 : 1; g.fill(); }
    g.restore(); g.globalAlpha = 1;
    g.fillStyle = '#0d0d0f'; g.fillRect(300, 70, 424, 260);
    g.fillStyle = '#fff'; g.textAlign = 'center';
    g.font = '700 54px Manrope, Arial, sans-serif'; g.fillText('KS RENOVATION', 512, 160);
    g.fillStyle = '#D9A83A'; g.font = '700 40px Manrope, Arial, sans-serif'; g.fillText('GROUP', 512, 210);
    g.fillStyle = '#fff'; g.font = '600 26px Manrope, Arial, sans-serif'; g.fillText('+1 212-206-7741', 512, 265);
    // tail light
    g.fillStyle = '#ff2a2a'; g.fillRect(0, 0, 1024, 10);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  const img = new Image();
  img.src = opts.banner || 'img/ks-flat.webp';
  img.onload = () => {
    const sideGeo = new THREE.ShapeGeometry(shape);
    const near = new THREE.Mesh(sideGeo, new THREE.MeshStandardMaterial({ map: sideCanvas(img, false), roughness: .55, metalness: .2 }));
    near.position.z = W / 2 + 0.004; truck.add(near);
    // far side: mirrored shape so the front stays at +x; texture laid out mirrored with readable text
    const mshape = new THREE.Shape(prof.map(p => new THREE.Vector2(-p[0], p[1])));
    const farTex = sideCanvas(img, true);
    farTex.repeat.set(1 / L, 1 / H); farTex.offset.set(0.5, 0);
    const far = new THREE.Mesh(new THREE.ShapeGeometry(mshape), new THREE.MeshStandardMaterial({ map: farTex, roughness: .55, metalness: .2 }));
    far.rotation.y = Math.PI; far.position.z = -W / 2 - 0.004; truck.add(far);
    host.classList.add('ready');
  };
  // rear plate
  const rear = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.98, 1.22 - GROUND - 0.12), new THREE.MeshStandardMaterial({ map: rearCanvas(), roughness: .55 }));
  rear.rotation.y = -Math.PI / 2; rear.position.set(xr - 0.004, (1.22 + GROUND + 0.1) / 2, 0); truck.add(rear);
  // front light bar
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, W * 0.96), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const fy = 1.05 - 0.03; bar.position.set(xf + 0.01, fy, 0); truck.add(bar);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, W * 0.96), new THREE.MeshBasicMaterial({ color: 0xff2a2a }));
  tail.position.set(xr - 0.01, 1.2, 0); truck.add(tail);

  // wheels
  const tyre = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: .9 });
  const hub = new THREE.MeshStandardMaterial({ color: 0x2a2b2f, roughness: .4, metalness: .6 });
  for (const wx of wheels) for (const s of [1, -1]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.34, 40), tyre);
    w.rotation.x = Math.PI / 2; w.position.set(wx, 0.43, s * (W / 2 - 0.12)); truck.add(w);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 6), hub);
    h.rotation.x = Math.PI / 2; h.position.set(wx, 0.43, s * (W / 2 + 0.05)); truck.add(h);
  }
  // soft ground shadow
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const sg = sc.getContext('2d');
  const rg = sg.createRadialGradient(128, 128, 10, 128, 128, 128); rg.addColorStop(0, 'rgba(0,0,0,.75)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = rg; sg.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(L * 1.35, W * 2.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.002; scene.add(shadow);

  truck.rotation.y = -0.6;
  // interaction
  let rotY = -0.6, vel = 0, dragging = false, lx = 0, auto = true, visible = true;
  const el = renderer.domElement;
  el.style.touchAction = 'pan-y'; el.style.cursor = 'grab';
  el.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; auto = false; el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing'; host.classList.add('touched'); });
  el.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lx; lx = e.clientX; vel = dx * 0.008; rotY += vel; });
  const up = () => { dragging = false; el.style.cursor = 'grab'; setTimeout(() => auto = true, 2500); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

  function resize() { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 600 ? 42 : 27; cam.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(host); resize();
  new IntersectionObserver(es => { visible = es[0].isIntersecting }).observe(host);
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    if (!dragging) { if (auto && !RM) rotY += 0.0045; else { rotY += vel; vel *= 0.92; } }
    truck.rotation.y = rotY;
    renderer.render(scene, cam);
  })();
  return { renderer };
}
