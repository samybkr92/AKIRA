/*
 * The 69 wilayas of Algeria, extruded from OpenStreetMap boundaries (ODbL 1.0, via geoalgeria),
 * with routes from Algiers to every wilaya. Used as one act of the scroll film.
 */
import * as THREE from 'three';
import { glowTexture } from './textures';

export const C = {
  lime: new THREE.Color('#d2ff3a'),
  cyan: new THREE.Color('#5fe3ff'),
  yellow: new THREE.Color('#ffe45c'),
  coral: new THREE.Color('#ff6b5e'),
  cap: new THREE.Color('#121816'),
  capHi: new THREE.Color('#1b2420'),
  side: new THREE.Color('#0a0e0c'),
};
const COURIER = ['lime', 'cyan', 'yellow'];
const HUBS = [16, 31, 25, 30, 8, 47, 11, 1, 19, 3, 7, 17];

export const S = 0.32;
const LON0 = 2.6;
const LAT0 = 28.2;
const KX = Math.cos((28 * Math.PI) / 180);
export const BASE_H = 0.055;
export const proj = (lon, lat) => [(lon - LON0) * KX * S, -(lat - LAT0) * S];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

const ROUTE_VERT = /* glsl */ `
  varying float vT;
  void main() { vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const ROUTE_FRAG = /* glsl */ `
  uniform float uDraw; uniform float uTime; uniform float uSpeed; uniform float uOffset; uniform float uFade; uniform vec3 uColor;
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
const FLOOR_VERT = /* glsl */ `
  varying vec3 vW;
  void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
`;
/* The ground: topographic contour lines, like a terrain map of the Sahara, fading with distance. */
const FLOOR_FRAG = /* glsl */ `
  uniform float uStep; uniform float uFade;
  varying vec3 vW;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.07 + 13.1; a *= 0.5; } return s; }
  float iso(float c) { float w = fwidth(c); return 1.0 - smoothstep(0.0, w * 1.3, abs(fract(c + 0.5) - 0.5)); }
  void main() {
    vec2 q = vW.xz * 0.22;
    float h = fbm(q + vec2(3.7, 1.9));
    float c = h * 18.0;
    float line = iso(c);
    float index = iso(c / 5.0);
    float d = length(vW.xz) / 14.0;
    float fade = 1.0 - smoothstep(0.15, 1.0, d);
    vec3 base = vec3(0.010, 0.013, 0.012);
    vec3 col = base + vec3(0.026, 0.038, 0.017) * line + vec3(0.045, 0.066, 0.022) * index;
    gl_FragColor = vec4(col, fade * (0.6 + max(line, index) * 0.4) * uFade);
  }
`;

export function buildMap(scene, { geo, meta, light = false }) {
  const root = new THREE.Group();
  scene.add(root);

  const floorMat = new THREE.ShaderMaterial({ vertexShader: FLOOR_VERT, fragmentShader: FLOOR_FRAG, uniforms: { uStep: { value: S }, uFade: { value: 0 } }, transparent: true, depthWrite: false });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.002;
  root.add(floor);

  const wilayas = [];
  const metaByCode = new Map(meta.map((m) => [Number(m.code), m]));
  const lineMat = new THREE.LineBasicMaterial({ color: C.lime, transparent: true, opacity: 0, depthWrite: false });
  const alg = proj(3.06, 36.76);

  geo.forEach((w) => {
    const geoms = [];
    const edgePts = [];
    w.p.forEach((ring) => {
      const pts = [];
      for (let i = 0; i < ring.length; i += 2) {
        const [x, z] = proj(ring[i], ring[i + 1]);
        pts.push(new THREE.Vector2(x, -z));
      }
      const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: BASE_H, bevelEnabled: false, curveSegments: 1 });
      g.rotateX(-Math.PI / 2);
      geoms.push(g);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]; const b = pts[(i + 1) % pts.length];
        edgePts.push(a.x, BASE_H + 0.0015, -a.y, b.x, BASE_H + 0.0015, -b.y);
      }
    });
    const capMat = new THREE.MeshStandardMaterial({ color: C.cap.clone(), roughness: 0.55, metalness: 0.25, transparent: true, opacity: 1 });
    const sideMat = new THREE.MeshStandardMaterial({ color: C.side.clone(), roughness: 0.7, metalness: 0.1, transparent: true, opacity: 1 });
    const holder = new THREE.Group();
    geoms.forEach((g) => { const m = new THREE.Mesh(g, [capMat, sideMat]); m.userData.code = w.c; holder.add(m); });
    const eg = new THREE.BufferGeometry();
    eg.setAttribute('position', new THREE.Float32BufferAttribute(edgePts, 3));
    const wLine = lineMat.clone();
    holder.add(new THREE.LineSegments(eg, wLine));
    root.add(holder);

    const [cx, cz] = proj(w.k[0], w.k[1]);
    const m = metaByCode.get(w.c) || {};
    const days = m.avgDays || 2.5;
    const zone = m.zone || 'North';
    const jitter = ((w.c * 37) % 11) / 11;
    const rate = clamp(0.97 - (days - 1.4) * 0.035 - jitter * 0.03, 0.74, 0.98);
    const courier = zone === 'South' ? 1 : zone === 'East' ? (w.c % 2 ? 1 : 0) : zone === 'Highlands' ? (w.c % 3 === 0 ? 2 : 0) : w.c % 4 === 0 ? 2 : 0;
    const dist = Math.hypot(cx - alg[0], cz - alg[1]);
    wilayas.push({ code: w.c, name: w.n, ar: w.a, holder, capMat, sideMat, lineMat: wLine, x: cx, z: cz, rate, courier, dist, hover: 0, routeOn: 0 });
  });
  const maxDist = Math.max(...wilayas.map((w) => w.dist));
  const byCode = new Map(wilayas.map((w) => [w.code, w]));
  const pickables = [];
  wilayas.forEach((w) => w.holder.children.forEach((c) => c.isMesh && pickables.push(c)));

  // pins and halos
  const glowTex = glowTexture();
  const pinGeo = new THREE.CylinderGeometry(1, 1, 1, 20);
  wilayas.forEach((w) => {
    const hub = HUBS.includes(w.code);
    const pin = new THREE.Mesh(pinGeo, new THREE.MeshBasicMaterial({ color: C.lime.clone(), transparent: true, opacity: 0 }));
    const r = hub ? 0.026 : 0.016;
    pin.scale.set(r, 0.03, r);
    pin.position.set(w.x, BASE_H + 0.015, w.z);
    root.add(pin);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: C.lime.clone(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(hub ? 0.34 : 0.2);
    halo.position.set(w.x, BASE_H + 0.03, w.z);
    root.add(halo);
    Object.assign(w, { pin, halo, hub });
  });

  // Algiers rings
  const ringGeo = new THREE.RingGeometry(0.9, 1, 64);
  ringGeo.rotateX(-Math.PI / 2);
  const algW = byCode.get(16);
  const rings = [0, 1, 2].map((i) => {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: C.lime, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.position.set(algW.x, BASE_H + 0.004, algW.z);
    m.userData.phase = i / 3;
    root.add(m);
    return m;
  });

  // routes
  const hubs = HUBS.map((c) => byCode.get(c)).filter(Boolean);
  const routes = [];
  const segs = light ? 32 : 56;
  wilayas.forEach((w) => {
    if (w.code === 16) return;
    const from = w.hub ? algW : hubs.slice(1).reduce((a, h) => (Math.hypot(h.x - w.x, h.z - w.z) < Math.hypot(a.x - w.x, a.z - w.z) ? h : a), hubs[0]);
    const d = Math.hypot(from.x - w.x, from.z - w.z);
    const a = new THREE.Vector3(from.x, BASE_H + 0.02, from.z);
    const b = new THREE.Vector3(w.x, BASE_H + 0.02, w.z);
    const mid = a.clone().lerp(b, 0.5);
    mid.y += 0.08 + d * 0.32;
    const mat = new THREE.ShaderMaterial({
      vertexShader: ROUTE_VERT, fragmentShader: ROUTE_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uDraw: { value: 0 }, uTime: { value: 0 }, uSpeed: { value: 0.16 + ((w.code * 13) % 7) * 0.025 }, uOffset: { value: (w.code * 0.37) % 1 }, uFade: { value: 1 }, uColor: { value: C.cyan.clone() } },
    });
    root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), segs, w.hub ? 0.0085 : 0.0058, 6, false), mat));
    routes.push({ w, mat, hub: w.hub, order: w.hub ? HUBS.indexOf(w.code) / HUBS.length : 0.35 + (w.dist / maxDist) * 0.65 });
  });

  const tmpC = new THREE.Color();
  const lineC = new THREE.Color();

  /**
   * rise 0..1 the wilayas grow from Algiers outward; net 0..1 routes draw; courier 0..1 courier colours;
   * lift 0..1 heights by delivery rate; risk {code, k} one wilaya in coral; fade 0..1 overall opacity.
   */
  function update(dt, time, { rise = 0, net = 0, courier = 0, lift = 0, finale = 0, risk = null, hover = null, fade = 1 }) {
    root.visible = fade > 0.001 && rise > 0.001;
    if (!root.visible) return;
    floorMat.uniforms.uFade.value = fade * smooth(rise);
    const lineBase = (0.12 + 0.22 * smooth(rise)) * fade;
    wilayas.forEach((w) => {
      const local = smooth(clamp(rise * 1.7 - (w.dist / maxDist) * 0.7));
      const hT = 1 + lift * ((w.rate - 0.72) / 0.26) * 9;
      w.holder.scale.y = Math.max(0.001, local * hT);
      w.holder.position.y = (1 - local) * -0.05;
      tmpC.copy(C.cap); lineC.copy(C.lime);
      let lineA = lineBase;
      if (courier > 0.001) {
        const k = courier * (1 - finale * 0.6);
        tmpC.lerp(C[COURIER[w.courier]], 0.08 * k);
        lineC.lerp(C[COURIER[w.courier]], k);
        lineA = mix(lineA, 0.8 * fade, k);
      }
      if (risk && risk.code === w.code && risk.k > 0.001) {
        tmpC.lerp(C.coral, 0.25 * risk.k); lineC.lerp(C.coral, risk.k); lineA = mix(lineA, 1, risk.k);
      }
      if (finale > 0.001) { tmpC.lerp(C.capHi, finale * 0.5); lineA = mix(lineA, 0.45 * fade, finale); }
      w.hover += ((hover === w.code ? 1 : 0) - w.hover) * Math.min(1, dt * 10);
      if (w.hover > 0.01) { tmpC.lerp(C.lime, 0.22 * w.hover); lineC.lerp(C.lime, w.hover); lineA = mix(lineA, 1, w.hover); }
      w.lineMat.color.copy(lineC);
      w.lineMat.opacity = lineA;
      w.capMat.color.copy(tmpC);
      w.capMat.emissive.copy(tmpC).multiplyScalar(0.04 + 0.3 * w.hover);
      w.capMat.opacity = fade; w.sideMat.opacity = fade;
      w.sideMat.emissive.copy(lineC).multiplyScalar(0.03 + lift * 0.12 * (courier > 0.5 ? 1 : 0));
      const pinOn = Math.max(w.code === 16 ? smooth(rise) : 0, w.routeOn) * fade;
      const pc = courier > 0.5 ? C[COURIER[w.courier]] : C.lime;
      w.pin.material.color.copy(pc); w.halo.material.color.copy(pc);
      w.pin.material.opacity = pinOn;
      w.pin.position.y = BASE_H * w.holder.scale.y + 0.015;
      w.halo.position.y = BASE_H * w.holder.scale.y + 0.03;
      w.halo.material.opacity = pinOn * (w.hub ? 0.9 : 0.6) * (0.75 + 0.25 * Math.sin(time * 2.2 + w.code));
    });
    routes.forEach((r) => {
      const draw = r.hub ? smooth(clamp(net * 2.2 - r.order * 0.9)) : smooth(clamp((net - ((r.order - 0.35) / 0.65) * 0.7) / 0.3));
      r.mat.uniforms.uDraw.value = draw;
      r.mat.uniforms.uTime.value = time;
      r.mat.uniforms.uColor.value.lerp(courier > 0.5 ? C[COURIER[r.w.courier]] : C.cyan, Math.min(1, dt * 4));
      r.mat.uniforms.uFade.value = (0.85 + finale * 0.35) * fade;
      r.w.routeOn = smooth(clamp((draw - 0.92) / 0.08));
    });
    rings.forEach((m) => {
      const k = (time * 0.35 + m.userData.phase) % 1;
      const s = 0.06 + k * 0.5;
      m.scale.set(s, 1, s);
      m.material.opacity = (1 - k) * 0.55 * smooth(rise) * fade;
    });
  }

  return { root, wilayas, byCode, pickables, update, courierCounts: [0, 1, 2].map((i) => wilayas.filter((w) => w.courier === i).length) };
}
