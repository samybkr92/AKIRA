/**
 * Real-time 3D map of Algeria's 69 wilayas (WebGL, three.js).
 *
 * Rendered by the visitor's GPU at native resolution, so it stays sharp on any
 * screen. The scroll position drives one continuous camera journey and the
 * data states (risk scan, WhatsApp confirmations, courier routing, delivery).
 *
 * Boundaries: OpenStreetMap contributors (ODbL 1.0), via the geoalgeria dataset.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const C = {
  lime: new THREE.Color('#d2ff3a'),
  cyan: new THREE.Color('#5fe3ff'),
  yellow: new THREE.Color('#ffe45c'),
  coral: new THREE.Color('#ff6b5e'),
  cap: new THREE.Color('#121816'),
  capHi: new THREE.Color('#1b2420'),
  side: new THREE.Color('#0a0e0c'),
};

const S = 0.32;
const LON0 = 2.6;
const LAT0 = 28.2;
const KX = Math.cos((28 * Math.PI) / 180);
const BASE_H = 0.055;

// x, z on the ground plane (north = -z)
const proj = (lon, lat) => [(lon - LON0) * KX * S, -(lat - LAT0) * S];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a, b, t) => a + (b - a) * t;

const HUBS = [16, 31, 25, 30, 8, 47, 11, 1, 19, 3, 7, 17];
const COURIER = ['lime', 'cyan', 'yellow'];

/** Camera keyframes: [progress, position, target, view offset x (fraction of width)] */
const KEYS_WIDE = [
  [0.0, [2.4, 7.9, 9.4], [0.1, 0, 0.35], -0.255],
  [0.2, [2.0, 4.7, 2.6], [0.45, 0, -1.7], -0.23],
  [0.42, [4.8, 3.6, 1.4], [1.2, 0, -1.7], -0.22],
  [0.64, [0.4, 10.6, 4.4], [0.15, 0, 0.3], -0.22],
  [0.86, [-5.8, 6.2, 7.6], [0.25, 0, 0.2], -0.21],
  [1.0, [-7.0, 7.0, 6.2], [0.25, 0, 0.15], -0.2],
];
const KEYS_TALL = [
  [0.0, [0.9, 9.6, 8.6], [0.15, 0, 0.8], 0],
  [0.2, [0.9, 4.4, 1.6], [0.35, 0, -1.3], 0],
  [0.42, [3.0, 3.8, 0.8], [1.2, 0, -1.5], 0],
  [0.64, [0.3, 12.5, 4.4], [0.15, 0, 0.9], 0],
  [0.86, [-5.0, 8.4, 8.2], [0.25, 0, 0.7], 0],
  [1.0, [-6.0, 9.2, 7.0], [0.25, 0, 0.7], 0],
];

function cameraAt(keys, p) {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
  const [p0, a0, b0, o0] = keys[i];
  const [p1, a1, b1, o1] = keys[i + 1];
  const t = ease(seg(p, p0, p1));
  return {
    pos: a0.map((v, k) => mix(v, a1[k], t)),
    tgt: b0.map((v, k) => mix(v, b1[k], t)),
    off: mix(o0, o1, t),
  };
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.18, 'rgba(255,255,255,.55)');
  r.addColorStop(0.5, 'rgba(255,255,255,.12)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const ROUTE_VERT = /* glsl */ `
  varying float vT;
  void main() {
    vT = uv.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const ROUTE_FRAG = /* glsl */ `
  uniform float uDraw;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uOffset;
  uniform float uFade;
  uniform vec3 uColor;
  varying float vT;
  void main() {
    if (vT > uDraw) discard;
    float head = exp(-pow((uDraw - vT) * 26.0, 2.0)) * step(uDraw, 0.999);
    float ph = fract(uTime * uSpeed + uOffset) * 1.4 - 0.2;
    float pulse = exp(-pow((vT - ph) * 16.0, 2.0)) * step(0.999, uDraw);
    float a = (0.22 + head * 2.4 + pulse * 2.2) * uFade;
    gl_FragColor = vec4(uColor * (0.55 + head * 2.0 + pulse * 2.6), a);
  }
`;

const FLOOR_FRAG = /* glsl */ `
  uniform float uStep;
  varying vec3 vW;
  void main() {
    vec2 g = abs(fract(vW.xz / uStep - 0.5) - 0.5) / fwidth(vW.xz / uStep);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    float d = length(vW.xz) / 14.0;
    float fade = 1.0 - smoothstep(0.2, 1.0, d);
    vec3 col = mix(vec3(0.016, 0.02, 0.019), vec3(0.06, 0.08, 0.07), line * 0.65);
    gl_FragColor = vec4(col, fade * (0.55 + line * 0.45));
  }
`;
const FLOOR_VERT = /* glsl */ `
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

export function createMapScene(canvas, { geo, meta, reduced = false, onHover } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor('#060807', 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#060807', 12, 30);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

  // ---------- light ----------
  scene.add(new THREE.HemisphereLight('#cfe9dc', '#050706', 0.55));
  const key = new THREE.DirectionalLight('#f1fff4', 1.5);
  key.position.set(-4, 9, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#9fffd8', 0.7);
  rim.position.set(6, 3, -7);
  scene.add(rim);

  // ---------- floor ----------
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShaderMaterial({
      vertexShader: FLOOR_VERT,
      fragmentShader: FLOOR_FRAG,
      uniforms: { uStep: { value: S } },
      transparent: true,
      depthWrite: false,
      extensions: { derivatives: true },
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.002;
  scene.add(floor);

  // ---------- wilayas ----------
  const group = new THREE.Group();
  scene.add(group);
  const wilayas = [];
  const metaByCode = new Map(meta.map((m) => [Number(m.code), m]));
  const lineMat = new THREE.LineBasicMaterial({ color: C.lime, transparent: true, opacity: 0.0, depthWrite: false });

  geo.forEach((w) => {
    const geoms = [];
    const edgePts = [];
    w.p.forEach((ring) => {
      const pts = [];
      for (let i = 0; i < ring.length; i += 2) {
        const [x, z] = proj(ring[i], ring[i + 1]);
        pts.push(new THREE.Vector2(x, -z));
      }
      const shape = new THREE.Shape(pts);
      const g = new THREE.ExtrudeGeometry(shape, { depth: BASE_H, bevelEnabled: false, curveSegments: 1 });
      g.rotateX(-Math.PI / 2);
      geoms.push(g);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        edgePts.push(a.x, BASE_H + 0.0015, -a.y, b.x, BASE_H + 0.0015, -b.y);
      }
    });
    const capMat = new THREE.MeshStandardMaterial({ color: C.cap.clone(), roughness: 0.55, metalness: 0.25, emissive: new THREE.Color(0, 0, 0) });
    const sideMat = new THREE.MeshStandardMaterial({ color: C.side.clone(), roughness: 0.7, metalness: 0.1, emissive: new THREE.Color(0, 0, 0) });
    const holder = new THREE.Group();
    geoms.forEach((g) => {
      const m = new THREE.Mesh(g, [capMat, sideMat]);
      m.userData.code = w.c;
      holder.add(m);
    });
    const eg = new THREE.BufferGeometry();
    eg.setAttribute('position', new THREE.Float32BufferAttribute(edgePts, 3));
    const wLine = lineMat.clone();
    const edges = new THREE.LineSegments(eg, wLine);
    holder.add(edges);
    group.add(holder);

    const [cx, cz] = proj(w.k[0], w.k[1]);
    const m = metaByCode.get(w.c) || {};
    const days = m.avgDays || 2.5;
    const zone = m.zone || 'North';
    // deterministic per-wilaya demo values (documented as illustrative in the UI)
    const jitter = ((w.c * 37) % 11) / 11;
    const risk = clamp(0.18 + (days - 1.4) * 0.16 + jitter * 0.18, 0.05, 0.95);
    const rate = clamp(0.97 - (days - 1.4) * 0.035 - jitter * 0.03, 0.74, 0.98);
    const courier = zone === 'South' ? 1 : zone === 'East' ? (w.c % 2 ? 1 : 0) : zone === 'Highlands' ? (w.c % 3 === 0 ? 2 : 0) : w.c % 4 === 0 ? 2 : 0;
    const dist = Math.hypot(cx - proj(3.06, 36.76)[0], cz - proj(3.06, 36.76)[1]);
    wilayas.push({ code: w.c, name: w.n, ar: w.a, holder, capMat, sideMat, lineMat: wLine, x: cx, z: cz, risk, rate, courier, dist, hover: 0 });
  });
  const maxDist = Math.max(...wilayas.map((w) => w.dist));
  const byCode = new Map(wilayas.map((w) => [w.code, w]));
  const pickables = [];
  wilayas.forEach((w) => w.holder.children.forEach((c) => c.isMesh && pickables.push(c)));

  // ---------- pins ----------
  const glowTex = glowTexture();
  const pinGeo = new THREE.CylinderGeometry(1, 1, 1, 24);
  wilayas.forEach((w) => {
    const hub = HUBS.includes(w.code);
    const pin = new THREE.Mesh(pinGeo, new THREE.MeshBasicMaterial({ color: C.lime.clone(), transparent: true, opacity: 0 }));
    const r = hub ? 0.026 : 0.016;
    pin.scale.set(r, 0.03, r);
    pin.position.set(w.x, BASE_H + 0.015, w.z);
    scene.add(pin);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: C.lime.clone(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(hub ? 0.34 : 0.2);
    halo.position.set(w.x, BASE_H + 0.03, w.z);
    scene.add(halo);
    w.pin = pin;
    w.halo = halo;
    w.hub = hub;
  });

  // ring pulse on Algiers
  const ringGeo = new THREE.RingGeometry(0.9, 1, 64);
  ringGeo.rotateX(-Math.PI / 2);
  const rings = [0, 1, 2].map((i) => {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: C.lime, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    const alg = byCode.get(16);
    m.position.set(alg.x, BASE_H + 0.004, alg.z);
    m.userData.phase = i / 3;
    scene.add(m);
    return m;
  });

  // ---------- routes: Algiers -> regional hubs -> every wilaya ----------
  const hubs = HUBS.map((c) => byCode.get(c)).filter(Boolean);
  const routes = [];
  const routeSegs = reduced ? 32 : 56;
  wilayas.forEach((w) => {
    if (w.code === 16) return;
    const from = w.hub ? byCode.get(16) : hubs.slice(1).reduce((a, h) => (Math.hypot(h.x - w.x, h.z - w.z) < Math.hypot(a.x - w.x, a.z - w.z) ? h : a), hubs[0]);
    const d = Math.hypot(from.x - w.x, from.z - w.z);
    const a = new THREE.Vector3(from.x, BASE_H + 0.02, from.z);
    const b = new THREE.Vector3(w.x, BASE_H + 0.02, w.z);
    const mid = a.clone().lerp(b, 0.5);
    mid.y += 0.08 + d * 0.32;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const mat = new THREE.ShaderMaterial({
      vertexShader: ROUTE_VERT,
      fragmentShader: ROUTE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uDraw: { value: 0 },
        uTime: { value: 0 },
        uSpeed: { value: 0.16 + ((w.code * 13) % 7) * 0.025 },
        uOffset: { value: ((w.code * 0.37) % 1) },
        uFade: { value: 1 },
        uColor: { value: C.lime.clone() },
      },
    });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, routeSegs, w.hub ? 0.0085 : 0.0058, 6, false), mat);
    scene.add(tube);
    routes.push({ w, from, mat, hub: w.hub, order: w.hub ? HUBS.indexOf(w.code) / HUBS.length : 0.35 + (w.dist / maxDist) * 0.65 });
  });

  // ---------- scan sweep ----------
  const scanMat = new THREE.MeshBasicMaterial({ color: C.lime, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 0.9), scanMat);
  scan.position.y = 0.45;
  scene.add(scan);
  const scanLine = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 0.012), new THREE.MeshBasicMaterial({ color: C.lime, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  scanLine.rotation.x = -Math.PI / 2;
  scene.add(scanLine);
  const scanGrad = (() => {
    const c = document.createElement('canvas');
    c.width = 4; c.height = 128;
    const g = c.getContext('2d');
    const r = g.createLinearGradient(0, 0, 0, 128);
    r.addColorStop(0, 'rgba(255,255,255,0)');
    r.addColorStop(1, 'rgba(255,255,255,.9)');
    g.fillStyle = r; g.fillRect(0, 0, 4, 128);
    const t = new THREE.CanvasTexture(c);
    return t;
  })();
  scanMat.map = scanGrad;
  const zMin = Math.min(...wilayas.map((w) => w.z)) - 0.5;
  const zMax = Math.max(...wilayas.map((w) => w.z)) + 0.5;

  // ---------- post ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.6, 0.5, 0.2);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------- state ----------
  const state = { p: 0, intro: reduced ? 1 : 0, mx: 0, my: 0, hover: null };
  let W = 1, H = 1, raf = 0, running = false, visible = true, last = performance.now(), time = 0;
  let tall = false;
  const tmpC = new THREE.Color();
  const lineC = new THREE.Color();
  const v3 = new THREE.Vector3();

  function resize() {
    W = canvas.clientWidth || 1;
    H = canvas.clientHeight || 1;
    tall = W / H < 0.9;
    const dpr = Math.min(window.devicePixelRatio || 1, tall ? 1.75 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    composer.setPixelRatio(dpr);
    composer.setSize(W, H);
    bloom.resolution.set(W * dpr * 0.5, H * dpr * 0.5);
    camera.aspect = W / H;
    camera.fov = tall ? 42 : 34;
    camera.updateProjectionMatrix();
  }

  function update(dt) {
    time += dt;
    const p = state.p;
    const intro = state.intro;

    // camera
    const cam = cameraAt(tall ? KEYS_TALL : KEYS_WIDE, p);
    const sway = reduced ? 0 : 1;
    camera.position.set(
      cam.pos[0] + Math.sin(time * 0.15) * 0.12 * sway + state.mx * 0.35,
      cam.pos[1] + Math.cos(time * 0.12) * 0.06 * sway - state.my * 0.2,
      cam.pos[2] + (1 - smooth(intro)) * 2.2
    );
    v3.set(cam.tgt[0], cam.tgt[1], cam.tgt[2]);
    camera.lookAt(v3);
    if (cam.off) camera.setViewOffset(W, H, cam.off * W, 0, W, H);
    else camera.clearViewOffset();

    // chapter weights
    const scanP = seg(p, 0.12, 0.36);
    const riskOn = smooth(seg(p, 0.14, 0.3)) * (1 - smooth(seg(p, 0.36, 0.46)));
    const netDraw = seg(p, 0.3, 0.56);
    const courierOn = smooth(seg(p, 0.56, 0.68));
    const lift = smooth(seg(p, 0.58, 0.72)) * (1 - 0.55 * smooth(seg(p, 0.84, 1)));
    const finale = smooth(seg(p, 0.8, 0.95));

    const lineBase = 0.12 + 0.22 * smooth(intro);

    wilayas.forEach((w) => {
      // intro: rise in a wave from Algiers outward
      const local = smooth(clamp(intro * 1.7 - (w.dist / maxDist) * 0.7));
      const hTarget = 1 + lift * ((w.rate - 0.72) / 0.26) * 9;
      w.holder.scale.y = Math.max(0.001, local * hTarget);
      w.holder.position.y = (1 - local) * -0.05;

      // cap color: neutral -> risk heat -> courier colour -> delivered glow
      // surfaces stay dark; the state colour lives in the borders (highlighter on black)
      tmpC.copy(C.cap);
      lineC.copy(C.lime);
      let lineA = lineBase;
      if (riskOn > 0.001) {
        const scanned = smooth(clamp((scanP * (zMax - zMin) + zMin - w.z) * 1.6 + 0.5)) * riskOn;
        const heat = w.risk < 0.38 ? C.lime : w.risk < 0.62 ? C.yellow : C.coral;
        tmpC.lerp(heat, 0.09 * scanned);
        lineC.lerp(heat, scanned);
        lineA = mix(lineA, 0.85, scanned);
      }
      if (courierOn > 0.001) {
        const k = courierOn * (1 - finale * 0.7);
        tmpC.lerp(C[COURIER[w.courier]], 0.08 * k);
        lineC.lerp(C[COURIER[w.courier]], k);
        lineA = mix(lineA, 0.8, k);
      }
      if (finale > 0.001) { tmpC.lerp(C.capHi, finale * 0.5); lineA = mix(lineA, 0.42, finale); }
      w.hover += ((state.hover === w.code ? 1 : 0) - w.hover) * Math.min(1, dt * 10);
      if (w.hover > 0.01) { tmpC.lerp(C.lime, 0.22 * w.hover); lineC.lerp(C.lime, w.hover); lineA = mix(lineA, 1, w.hover); }
      w.lineMat.color.copy(lineC);
      w.lineMat.opacity = lineA;
      w.capMat.color.copy(tmpC);
      w.capMat.emissive.copy(tmpC).multiplyScalar(0.04 + 0.3 * w.hover + finale * 0.05);
      w.sideMat.emissive.copy(lineC).multiplyScalar(0.03 + lift * 0.12 * (courierOn > 0.5 ? 1 : 0));

      // pins
      const lit = w.code === 16 ? 1 : 0;
      const pinOn = Math.max(lit * smooth(intro), w.routeOn || 0);
      const pc = courierOn > 0.5 ? C[COURIER[w.courier]] : C.lime;
      w.pin.material.color.copy(pc);
      w.halo.material.color.copy(pc);
      w.pin.material.opacity = pinOn;
      w.pin.position.y = BASE_H * w.holder.scale.y + 0.015;
      w.halo.position.y = BASE_H * w.holder.scale.y + 0.03;
      const tw = 0.75 + 0.25 * Math.sin(time * 2.2 + w.code);
      w.halo.material.opacity = pinOn * (w.hub ? 0.9 : 0.6) * tw;
    });

    // routes
    routes.forEach((r) => {
      const draw = r.hub
        ? smooth(clamp(intro * 1.5 - 0.35 - r.order * 0.6))
        : smooth(clamp((netDraw - ((r.order - 0.35) / 0.65) * 0.7) / 0.3));
      r.mat.uniforms.uDraw.value = draw;
      r.mat.uniforms.uTime.value = time;
      const col = courierOn > 0.5 ? C[COURIER[r.w.courier]] : riskOn > 0.4 && p < 0.42 ? C.lime : C.cyan;
      r.mat.uniforms.uColor.value.lerp(col, Math.min(1, dt * 4));
      r.mat.uniforms.uFade.value = 0.85 + finale * 0.35;
      r.w.routeOn = smooth(clamp((draw - 0.92) / 0.08));
    });

    // scan
    const scanVis = Math.sin(Math.PI * clamp(scanP)) * (scanP > 0 && scanP < 1 ? 1 : 0);
    const sz = mix(zMin, zMax, scanP);
    scan.position.z = sz;
    scanLine.position.set(0, BASE_H + 0.01, sz);
    scanMat.opacity = 0.2 * scanVis;
    scanLine.material.opacity = 0.9 * scanVis;

    // Algiers rings
    rings.forEach((m) => {
      const k = (time * 0.35 + m.userData.phase) % 1;
      const s = 0.06 + k * 0.5;
      m.scale.set(s, 1, s);
      m.material.opacity = (1 - k) * 0.55 * smooth(intro);
    });

    bloom.strength = 0.58 + finale * 0.22 + courierOn * 0.1;
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    composer.render();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || !visible) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  // hover picking (desktop pointers only)
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let pickPending = false;
  function onPointer(e) {
    const r = canvas.getBoundingClientRect();
    state.mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    state.my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (!onHover || pickPending) return;
    pickPending = true;
    requestAnimationFrame(() => {
      pickPending = false;
      ndc.set(state.mx, -state.my);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(pickables, false)[0];
      const code = hit ? hit.object.userData.code : null;
      if (code !== state.hover) {
        state.hover = code;
        const w = code ? byCode.get(code) : null;
        onHover(w ? { code: w.code, name: w.name, ar: w.ar, rate: w.rate, courier: w.courier, x: e.clientX - r.left, y: e.clientY - r.top } : null);
      } else if (code && onHover) {
        onHover((prev) => (prev ? { ...prev, x: e.clientX - r.left, y: e.clientY - r.top } : prev));
      }
    });
  }
  function onLeave() {
    state.mx = 0; state.my = 0;
    if (state.hover !== null) { state.hover = null; onHover && onHover(null); }
  }
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    canvas.addEventListener('pointermove', onPointer, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);
  }

  /** Screen position of a wilaya capital, for HTML labels. */
  function screenOf(code, out) {
    const w = byCode.get(code);
    if (!w) return null;
    v3.set(w.x, BASE_H * w.holder.scale.y + 0.05, w.z).project(camera);
    out.x = (v3.x * 0.5 + 0.5) * W;
    out.y = (-v3.y * 0.5 + 0.5) * H;
    out.on = v3.z < 1;
    return out;
  }

  resize();
  if (reduced) { state.p = 0; update(0); composer.render(); }

  return {
    state,
    resize,
    start,
    stop,
    setVisible(v) { visible = v; if (v) start(); else stop(); },
    renderOnce() { update(0.016); composer.render(); },
    screenOf,
    wilayaCount: wilayas.length,
    courierCounts: [0, 1, 2].map((i) => wilayas.filter((w) => w.courier === i).length),
    dispose() {
      stop();
      canvas.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('pointerleave', onLeave);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.map && m.map.dispose(); m.dispose(); });
      });
      composer.dispose();
      renderer.dispose();
    },
  };
}
