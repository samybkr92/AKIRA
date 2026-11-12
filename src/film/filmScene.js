/**
 * Akira scroll film: one real-time 3D scene, played by the scroll position (state.p, 0 to 1).
 *
 *   0.00  hero      a phone receives an order, its anti-return score fills to 88
 *   0.12  dive      the camera moves into the screen, the UI separates into floating layers
 *   0.28  confirm   the WhatsApp confirmation writes itself
 *   0.40  label     the shipping label flies onto a parcel
 *   0.50  flight    the parcel flies down to Ouargla as the 69 wilayas rise and the routes draw
 *   0.70  risk      a risky order to Bechar is stopped by a shield before it ships
 *   0.78  dashboard the Akira screens rise above the map
 *   0.92  outro     top view of the whole network
 *
 * Everything is drawn by the visitor's GPU at native resolution. UI layers render in a second pass
 * without bloom so their text stays crisp.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildMap, proj, BASE_H, C } from './map';
import { canvas, toTexture, drawPhone, drawScoreCard, drawChat, drawLabel, drawCardboard, glowTexture } from './textures';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const sstep = (p, a, b) => smooth(seg(p, a, b));
const mix = (a, b, t) => a + (b - a) * t;
const easeSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const PH = V(0.2, 3.4, 1.2); // the phone
const PP = V(0.3, 2.45, 1.25); // the parcel
const [OX, OZ] = proj(5.33, 31.95); // Ouargla
const [AX, AZ] = proj(3.06, 36.76); // Algiers
const [BX, BZ] = proj(-2.22, 31.62); // Bechar

/** Camera keys: [p, position, target, horizontal view offset (fraction of the width)] */
const KEYS = [
  [0.0, [0.8, 3.55, 4.6], [0.2, 3.4, 1.2], -0.2],
  [0.1, [0.55, 3.5, 4.1], [0.2, 3.4, 1.2], -0.18],
  [0.2, [0.32, 3.42, 3.45], [0.2, 3.4, 1.2], -0.2],
  [0.3, [0.0, 3.6, 4.75], [0.3, 3.4, 1.6], -0.2],
  [0.4, [0.3, 3.4, 4.35], [0.4, 3.3, 1.75], -0.17],
  [0.49, [0.5, 3.05, 3.45], [0.3, 2.5, 1.25], -0.17],
  [0.58, [1.7, 4.9, 5.5], [0.45, 0.8, -0.5], -0.14],
  [0.67, [0.6, 7.7, 5.6], [0.25, 0, -0.3], -0.2],
  [0.76, [-2.7, 4.3, 3.5], [-1.0, 0, -1.0], -0.18],
  [0.86, [0.2, 2.75, 6.0], [0.15, 1.75, 0.2], -0.1],
  [0.94, [0.1, 11.5, 4.3], [0.15, 0, 0.1], 0],
  [1.0, [-0.5, 12.6, 3.3], [0.15, 0, 0.1], 0],
];

/** Rounded rectangle with circular corners, centred on the origin. */
function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}
function arcPlane(w, h, r, seg = 16) {
  const g = new THREE.ShapeGeometry(roundedRectShape(w, h, r), seg);
  const uv = g.attributes.uv; const pos = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  return g;
}
/** A slab with flat sides and softly rounded edges, like a phone frame. */
function slab(w, h, d, r, edge, seg) {
  const shape = roundedRectShape(w - edge * 2, h - edge * 2, Math.max(0.001, r - edge));
  const g = new THREE.ExtrudeGeometry(shape, { depth: d - edge * 2, bevelEnabled: true, bevelThickness: edge, bevelSize: edge, bevelSegments: 5, curveSegments: seg });
  g.translate(0, 0, -(d - edge * 2) / 2);
  return g;
}

function roundedPlane(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 8);
  const uv = g.attributes.uv; const pos = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  return g;
}

export async function createFilmScene(canvasEl, { geo, meta, strings, rtl = false, light = false, reduced = false, shots = [], onHover, onProgress = () => {} }) {
  const fonts = ['600 40px "General Sans"', '500 40px "General Sans"', '600 40px "Clash Display"', '500 40px "JetBrains Mono Variable"', '500 40px "IBM Plex Sans Arabic"'];
  await Promise.all(fonts.map((f) => document.fonts.load(f).catch(() => {})));
  onProgress(0.25);

  const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor('#050606', 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#050606', 9, 30);
  const overlay = new THREE.Scene(); // crisp UI pass, no bloom
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 100);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  scene.add(new THREE.HemisphereLight('#cfe9dc', '#050706', 0.55));
  const key = new THREE.DirectionalLight('#f1fff4', 1.6); key.position.set(-4, 9, 6); scene.add(key);
  const rim = new THREE.DirectionalLight('#c8ff6a', 0.9); rim.position.set(5, 3, -6); scene.add(rim);

  /* ---------------- sky ----------------
     A dome that follows the camera: deep graphite, a soft lime light behind whatever the camera looks at,
     and faint topographic contours drifting slowly, the same language as the ground. */
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    defines: { OCT: light ? 3 : 4 },
    uniforms: { uGlow: { value: new THREE.Vector3(0, 0, -1) }, uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uGlow; uniform float uTime;
      varying vec3 vDir;
      float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float noise(vec3 x) {
        vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }
      float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < OCT; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
      float iso(float c) { float w = fwidth(c); return 1.0 - smoothstep(0.0, w * 1.25, abs(fract(c + 0.5) - 0.5)); }
      void main() {
        vec3 d = normalize(vDir);
        // graphite with a green undertone, a touch lighter at the horizon
        vec3 col = mix(vec3(0.0021, 0.0026, 0.0024), vec3(0.0009, 0.0011, 0.0010), smoothstep(-0.05, 0.8, d.y));
        col = mix(col, vec3(0.0006, 0.0007, 0.0007), smoothstep(-0.05, -0.6, d.y));
        // soft key light behind the subject
        float g = max(dot(d, normalize(uGlow)), 0.0);
        col += vec3(0.010, 0.0145, 0.003) * pow(g, 14.0) + vec3(0.0018, 0.0026, 0.0022) * pow(g, 3.5);
        // topographic contours, brighter near the light
        vec3 q = d * 2.4 + vec3(0.0, uTime * 0.010, uTime * 0.006);
        float h = fbm(q);
        float c = h * 16.0;
        float lines = iso(c) * 0.55 + iso(c / 4.0) * 0.45;
        col += vec3(0.0055, 0.0080, 0.0024) * lines * (0.3 + 1.0 * pow(g, 3.0));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), skyMat);
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  /* ---------------- phone ----------------
     An iPhone-like slab: 19.5:9 glass front, a thin black border, titanium frame with softly
     rounded edges, Action button and volume keys on the left, side button on the right.
     The Dynamic Island and status bar are drawn in the screen texture (textures.js). */
  // canvases are drawn at about the size they reach on a retina screen in the close-ups
  const Q = 1.6; // the phone screen: same on every device, phones show it as large as desktops do
  const PQ = 1.3; // floating panels redraw while scrolling: a little lighter keeps the uploads short
  const PW = 0.74, PHH = 1.53, PD = 0.082, PR = 0.112, BEZ = 0.019;
  const SW = PW - BEZ * 2, SH = PHH - BEZ * 2;
  const phone = new THREE.Group();
  phone.position.copy(PH);
  scene.add(phone);
  const frameMat = new THREE.MeshPhysicalMaterial({ color: '#2a2e2c', metalness: 1, roughness: 0.36, envMap: envTex, envMapIntensity: 0.85, clearcoat: 0.3, clearcoatRoughness: 0.3, transparent: true });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: '#020303', metalness: 0, roughness: 0.6, envMap: envTex, envMapIntensity: 0.05, transparent: true });
  const body = new THREE.Mesh(slab(PW, PHH, PD, PR, 0.011, light ? 18 : 30), [glassMat, frameMat]);
  phone.add(body);
  // the keys: Action button and volume up/down on the left, side button on the right (iPhone 15 Pro layout)
  const keyGeo = (len) => new RoundedBoxGeometry(0.014, len, 0.03, 3, 0.006);
  [[-1, 0.303, 0.07], [-1, 0.48, 0.12], [-1, 0.637, 0.12], [1, 0.522, 0.2]].forEach(([side, fromTop, len]) => {
    const k = new THREE.Mesh(keyGeo(len), frameMat);
    k.position.set(side * (PW / 2 + 0.002), PHH / 2 - fromTop, 0);
    phone.add(k);
  });
  const edgeMat = new THREE.MeshBasicMaterial({ color: '#d2ff3a', transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false });
  const edge = new THREE.Mesh(new THREE.ShapeGeometry(roundedRectShape(PW + 0.016, PHH + 0.016, PR + 0.008), 24), edgeMat);
  edge.position.z = -PD / 2 - 0.004;
  phone.add(edge);
  const [pc, pg] = canvas(Math.round(800 * Q), Math.round(800 * Q * (SH / SW)));
  const phoneTex = toTexture(pc, renderer);
  const phoneState = { score: 0, drawn: -1 };
  const screenMat = new THREE.MeshBasicMaterial({ map: phoneTex, toneMapped: false, transparent: true });
  const screen = new THREE.Mesh(arcPlane(SW, SH, PR - BEZ, 18), screenMat);
  overlay.add(screen); // positioned each frame from the phone
  // a soft diagonal reflection across the glass
  const [gc, gg] = canvas(256, 512);
  const sheen = gg.createLinearGradient(0, 0, 256, 512);
  sheen.addColorStop(0, 'rgba(255,255,255,0)'); sheen.addColorStop(0.34, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.42, 'rgba(255,255,255,0.55)'); sheen.addColorStop(0.5, 'rgba(255,255,255,0.08)');
  sheen.addColorStop(0.62, 'rgba(255,255,255,0)'); sheen.addColorStop(1, 'rgba(255,255,255,0)');
  gg.fillStyle = sheen; gg.fillRect(0, 0, 256, 512);
  const glareMat = new THREE.MeshBasicMaterial({ map: toTexture(gc, renderer), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const glare = new THREE.Mesh(arcPlane(SW, SH, PR - BEZ, 18), glareMat);
  overlay.add(glare);

  /* ---------------- exploded UI layers ---------------- */
  function panel(w, h, cw, ch, draw) {
    const [c, g] = canvas(Math.round(cw * PQ), Math.round(ch * PQ));
    const tex = toTexture(c, renderer);
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true, opacity: 0, depthWrite: false });
    const mesh = new THREE.Mesh(roundedPlane(w, h, 0.05), mat);
    overlay.add(mesh);
    const shadow = new THREE.Mesh(roundedPlane(w * 1.04, h * 1.04, 0.06), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0, depthWrite: false }));
    scene.add(shadow);
    return { mesh, mat, tex, c, g, shadow, draw };
  }
  const score = panel(1.0, 0.7, 1000, 700);
  drawScoreCard(score.g, score.c.width, score.c.height, { s: strings, rtl }); score.tex.needsUpdate = true;
  const chat = panel(1.1, 1.48, 1100, 1480);
  const chatState = { n: -1, typing: null };
  const label = panel(1.1, 0.946, 1400, 1204);
  drawLabel(label.g, label.c.width, label.c.height, { s: strings }); label.tex.needsUpdate = true;
  onProgress(0.45);

  /* ---------------- parcel ---------------- */
  const CB = light ? 512 : 1024;
  const [bc, bg] = canvas(CB, CB);
  drawCardboard(bg, CB, CB);
  const boxTex = toTexture(bc, renderer);
  const parcel = new THREE.Group();
  scene.add(parcel);
  const boxMat = new THREE.MeshStandardMaterial({ map: boxTex, color: new THREE.Color(0.5, 0.48, 0.46), roughness: 0.92, metalness: 0, envMap: envTex, envMapIntensity: 0.18 });
  const box = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.42, 0.5, 4, 0.025), boxMat);
  parcel.add(box);
  const decalMat = new THREE.MeshStandardMaterial({ map: label.tex, color: new THREE.Color(0.62, 0.62, 0.6), roughness: 0.7, transparent: true, opacity: 0 });
  const decal = new THREE.Mesh(roundedPlane(0.44, 0.378, 0.02), decalMat);
  decal.rotation.x = -Math.PI / 2;
  decal.position.y = 0.2115;
  parcel.add(decal);
  parcel.scale.setScalar(0.0001);

  // flight trail (same travelling-light shader as the routes)
  const trailCurve = new THREE.CubicBezierCurve3(PP.clone(), V(0.6, 2.9, -0.2), V(OX + 0.2, 1.2, OZ), V(OX, BASE_H + 0.12, OZ));
  const trailMat = new THREE.ShaderMaterial({
    vertexShader: 'varying float vT; void main(){ vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform float uDraw; uniform float uFade; varying float vT; void main(){ if (vT > uDraw) discard; float head = exp(-pow((uDraw - vT) * 18.0, 2.0)); gl_FragColor = vec4(vec3(0.82,1.0,0.23) * (0.6 + head * 2.6), (0.25 + head) * uFade); }',
    uniforms: { uDraw: { value: 0 }, uFade: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(trailCurve, light ? 64 : 120, 0.012, 6, false), trailMat));

  /* ---------------- map ---------------- */
  const map = buildMap(scene, { geo, meta, light });
  onProgress(0.65);

  // landing flash at Ouargla
  const glow = glowTexture();
  const landing = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: C.lime, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  landing.position.set(OX, BASE_H + 0.06, OZ);
  scene.add(landing);

  // risk: a coral parcel to Bechar meets a shield and goes back
  const riskCurve = new THREE.QuadraticBezierCurve3(V(AX, BASE_H + 0.06, AZ), V((AX + BX) / 2, 1.1, (AZ + BZ) / 2), V(BX, BASE_H + 0.06, BZ));
  const riskBox = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.15, 0.18, 3, 0.012), new THREE.MeshStandardMaterial({ color: '#ff6b5e', emissive: '#ff6b5e', emissiveIntensity: 0.9, roughness: 0.5, transparent: true, opacity: 0 }));
  scene.add(riskBox);
  const shieldMat = new THREE.ShaderMaterial({
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float uK; uniform float uT; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 1.8); float bands = 0.5 + 0.5 * sin(uT * 3.0 + f * 12.0); gl_FragColor = vec4(vec3(1.0,0.42,0.37) * (0.9 + f * 2.6), (f * 1.2 + 0.1 + bands * 0.08) * uK); }',
    uniforms: { uK: { value: 0 }, uT: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const shieldAt = riskCurve.getPoint(0.62);
  const shield = new THREE.Mesh(new THREE.SphereGeometry(0.55, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), shieldMat);
  shield.position.set(shieldAt.x, 0, shieldAt.z);
  scene.add(shield);

  /* ---------------- dashboard screens ---------------- */
  const [ac, ag] = canvas(256, 160);
  ag.fillStyle = '#000'; ag.fillRect(0, 0, 256, 160); ag.fillStyle = '#fff';
  ag.beginPath(); ag.roundRect(0, 0, 256, 160, 9); ag.fill();
  const alphaTex = new THREE.CanvasTexture(ac);
  const loader = new THREE.TextureLoader();
  const layout = [
    { pos: V(0.15, 1.72, 0.35), rot: 0, w: 2.1 },
    { pos: V(-2.05, 1.45, 1.0), rot: 0.42, w: 1.55 },
    { pos: V(2.3, 1.45, 1.0), rot: -0.42, w: 1.55 },
    { pos: V(0.15, 2.95, -0.75), rot: 0, w: 1.4 },
  ];
  const screens = await Promise.all(shots.slice(0, 4).map((src, i) => new Promise((res) => {
    loader.load(src, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const L = layout[i];
      const h = L.w * (t.image.height / t.image.width);
      const mat = new THREE.MeshBasicMaterial({ map: t, alphaMap: alphaTex, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(L.w, h), mat);
      m.rotation.y = L.rot;
      overlay.add(m);
      const frame = new THREE.Mesh(new THREE.PlaneGeometry(L.w * 1.012, h * 1.02), new THREE.MeshBasicMaterial({ color: '#d2ff3a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      frame.rotation.y = L.rot;
      scene.add(frame);
      res({ m, mat, frame, L, i });
    }, undefined, () => res(null));
  })));
  onProgress(0.9);

  /* ---------------- dust ---------------- */
  const N = light ? 160 : 520;
  const dustGeo = new THREE.BufferGeometry();
  const dp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { dp[i * 3] = (Math.random() - 0.5) * 16; dp[i * 3 + 1] = Math.random() * 7; dp[i * 3 + 2] = (Math.random() - 0.5) * 14; }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ map: glow, color: '#d2ff3a', size: 0.035, sizeAttenuation: true, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(dust);

  /* ---------------- post ---------------- */
  // the composer renders off-screen, where the canvas antialias does not apply: give its target MSAA
  // MSAA on the off-screen target only when the pixel density is low; at high density it costs more than it gives
  const canMsaa = renderer.capabilities.isWebGL2;
  const msaa = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: canMsaa ? 4 : 0 });
  const composer = new EffectComposer(renderer, msaa);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.55, 0.5, 0.2);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* ---------------- state ---------------- */
  const state = { p: 0, pt: 0, intro: reduced ? 1 : 0, mx: 0, my: 0, hover: null };
  let W = 1, H = 1, raf = 0, running = false, visible = true, last = performance.now(), time = 0, tall = false;
  // Two resolutions. Every layer with text (the phone screen and the floating panels, drawn in the
  // overlay pass) is always rendered at the screen's full density, so it is sharp on every device.
  // Only the 3D world under it (sky, map, bloom) follows a pixel budget, because that is where the
  // GPU time goes. When frames are measured slow, the glow fades out first, then the 3D resolution
  // steps down to a floor. The text never gets softer.
  let budget = light ? 2.7e6 : 4.2e6;
  const maxDpr = 2;
  let sceneDpr = 1;
  let bloomMix = 1, bloomTarget = 1;
  let fpsT = 0, fpsN = 0, slow = 0;
  const pos = new THREE.Vector3(), tgt = new THREE.Vector3(), tmp = new THREE.Vector3();
  const posCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => V(...k[1])), false, 'centripetal');
  const tgtCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => V(...k[2])), false, 'centripetal');

  function camAt(p) {
    let i = 0;
    while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
    const t = easeSine(seg(p, KEYS[i][0], KEYS[i + 1][0]));
    const u = (i + t) / (KEYS.length - 1);
    posCurve.getPoint(u, pos);
    tgtCurve.getPoint(u, tgt);
    return mix(KEYS[i][3], KEYS[i + 1][3], t);
  }

  function resize() {
    W = canvasEl.clientWidth || 1; H = canvasEl.clientHeight || 1;
    tall = W / H < 0.9;
    const dev = window.devicePixelRatio || 1;
    const uiDpr = Math.min(dev, 3);
    const floor = Math.min(dev, light ? 1.5 : 1);
    const dpr = Math.max(floor, Math.min(dev, maxDpr, Math.sqrt(budget / (W * H))));
    sceneDpr = dpr;
    const samples = canMsaa && dpr < 1.9 ? 4 : 0;
    if (composer.renderTarget1.samples !== samples) {
      composer.renderTarget1.samples = samples; composer.renderTarget2.samples = samples;
      composer.renderTarget1.dispose(); composer.renderTarget2.dispose();
    }
    // the canvas (and so the UI pass) at full density; the composer renders the 3D world at its own
    // density and its last pass scales it up onto the canvas
    renderer.setPixelRatio(uiDpr); renderer.setSize(W, H, false);
    composer.setPixelRatio(dpr); composer.setSize(W, H);
    bloom.resolution.set(W * dpr * (light ? 0.35 : 0.5), H * dpr * (light ? 0.35 : 0.5));
    camera.aspect = W / H;
    camera.fov = tall ? 46 : 34;
    camera.updateProjectionMatrix();
  }

  let phoneDrawnAt = 0;
  function redrawPhone() {
    const v = Math.round(phoneState.score);
    if (v === phoneState.drawn) return;
    // the screen is large: while the score counts, redraw about 25 times a second, then the final value
    const now = performance.now();
    if (v !== 88 && v !== 0 && now - phoneDrawnAt < 40) return;
    phoneDrawnAt = now;
    phoneState.drawn = v;
    drawPhone(pg, pc.width, pc.height, { score: v, s: strings, rtl });
    phoneTex.needsUpdate = true;
  }
  function redrawChat(n, typing) {
    if (n === chatState.n && typing === chatState.typing) return;
    chatState.n = n; chatState.typing = typing;
    drawChat(chat.g, chat.c.width, chat.c.height, { n, typing, s: strings, rtl });
    chat.tex.needsUpdate = true;
  }

  const e = new THREE.Euler();
  const fromV = new THREE.Vector3();
  function place(pnl, p0, p1, k, { rotY0 = 0, rotY1 = 0, s0 = 0.6, op = 1 } = {}) {
    pnl.mesh.position.lerpVectors(p0, p1, k);
    pnl.mesh.rotation.set(0, mix(rotY0, rotY1, k), 0);
    pnl.mesh.scale.setScalar(mix(s0, 1, k));
    pnl.mat.opacity = op;
    pnl.mesh.visible = op > 0.002;
    pnl.shadow.position.copy(pnl.mesh.position).add(tmp.set(0.04, -0.05, -0.08));
    pnl.shadow.rotation.copy(pnl.mesh.rotation);
    pnl.shadow.scale.copy(pnl.mesh.scale);
    pnl.shadow.material.opacity = op * 0.55;
    pnl.shadow.visible = pnl.mesh.visible;
  }

  function update(dt) {
    const idle = reduced ? 0 : 1;
    time += dt * idle;
    // the scroll sets pt; the film follows with a little inertia, like a camera on a dolly
    state.p += (state.pt - state.p) * Math.min(1, dt * 4.5);
    if (Math.abs(state.pt - state.p) < 0.00005) state.p = state.pt;
    const p = reduced ? 0.68 : state.p;

    // camera: one curve through the keys, eased per chapter so it settles where the words are read
    const offX = camAt(p) * (rtl ? -1 : 1); // in Arabic the words are on the right, so the subject moves left
    if (tall) {
      // pull back enough to fit a portrait screen: a lot on phones, less on upright tablets
      tmp.subVectors(pos, tgt).multiplyScalar(1 + clamp((0.9 - W / H) / 0.44) * 0.55);
      pos.copy(tgt).add(tmp);
    }
    camera.position.set(pos.x + state.mx * 0.18 * idle, pos.y - state.my * 0.12 * idle, pos.z);
    camera.lookAt(tgt);
    sky.position.copy(camera.position);
    skyMat.uniforms.uGlow.value.subVectors(tgt, camera.position).normalize();
    skyMat.uniforms.uTime.value = time;
    if (tall) camera.setViewOffset(W, H, 0, H * 0.13, W, H);
    else if (offX) camera.setViewOffset(W, H, offX * W, 0, W, H);
    else camera.clearViewOffset();

    // phone: score fills once on arrival; dives back as the layers come out
    phoneState.score = Math.min(88, phoneState.score + dt * 60 * (state.intro > 0.2 ? 1 : 0));
    if (reduced) phoneState.score = 88;
    redrawPhone();
    const dive = sstep(p, 0.2, 0.31);
    const phoneOp = 1 - sstep(p, 0.24, 0.32);
    phone.visible = phoneOp > 0.002;
    const bob = Math.sin(time * 1.1) * 0.03 * idle;
    phone.position.set(PH.x, PH.y + bob + (1 - smooth(state.intro)) * -0.35, PH.z - dive * 1.4);
    e.set(-0.05 + state.my * 0.06, mix(-0.42, 0, sstep(p, 0.06, 0.2)) + state.mx * 0.12 + Math.sin(time * 0.5) * 0.04 * idle, mix(0.06, 0, sstep(p, 0.06, 0.2)));
    phone.quaternion.setFromEuler(e);
    frameMat.opacity = phoneOp;
    glassMat.opacity = phoneOp;
    edgeMat.opacity = 0.18 * phoneOp;
    screen.position.copy(phone.position).add(tmp.set(0, 0, PD / 2 + 0.0008).applyQuaternion(phone.quaternion));
    screen.quaternion.copy(phone.quaternion);
    screenMat.opacity = phoneOp * smooth(clamp(state.intro * 2));
    screen.visible = phone.visible;
    // the reflection slides across the glass as the phone turns
    glare.position.copy(phone.position).add(tmp.set(0, 0, PD / 2 + 0.0016).applyQuaternion(phone.quaternion));
    glare.quaternion.copy(phone.quaternion);
    glareMat.map.offset.set(-e.y * 0.9 - state.mx * 0.08, 0);
    glareMat.opacity = 0.075 * phoneOp * smooth(clamp(state.intro * 2));
    glare.visible = phone.visible;

    // the layers leave the screen, hold for the confirmation, then make way for the parcel
    const out = sstep(p, 0.2, 0.3);
    const gone = sstep(p, 0.385, 0.425);
    const from = fromV.copy(phone.position).add(V(0, 0, 0.06));
    const drift = gone * 0.5;
    const mx = (x) => (rtl ? 2 * PH.x - x : x); // the layers mirror around the phone in Arabic
    place(score, from.clone(), V(mx(-0.95), 3.78 + drift, 1.62), out, { rotY0: 0, rotY1: rtl ? -0.2 : 0.2, op: out * (1 - gone) });
    place(chat, from.clone(), V(mx(0.45), 3.35 + drift * 0.6, 1.92), out, { rotY0: 0, rotY1: rtl ? 0.06 : -0.06, op: out * (1 - gone) });
    redrawChat(Math.floor(seg(p, 0.29, 0.39) * 4.99), seg(p, 0.29, 0.39) % 0.25 > 0.15 && p < 0.39);

    // the label prints in its own chapter (rises into view), then flies onto the parcel's lid
    // the label only appears once the chat and the score card have fully gone, so nothing overlaps
    const print = sstep(p, 0.425, 0.46);
    const toBox = sstep(p, 0.46, 0.49);
    const lp = V(0.5, mix(2.3, 2.98, print), 0.85).lerp(tmp.copy(PP).add(V(0, 0.22, 0)), toBox);
    place(label, lp, lp, 1, { rotY1: -0.14 * (1 - toBox), op: print * (1 - sstep(p, 0.485, 0.5)) });
    label.mesh.rotation.x = -Math.PI / 2 * toBox;
    label.mesh.scale.setScalar(mix(mix(0.62, 0.78, print), 0.4, toBox));
    label.shadow.visible = label.shadow.visible && toBox < 0.5;

    // parcel: builds, carries the label, flies down to Ouargla
    const build = sstep(p, 0.4, 0.47);
    const fly = sstep(p, 0.52, 0.65);
    const land = sstep(p, 0.64, 0.68);
    parcel.visible = build > 0.002 && land < 0.999;
    parcel.scale.setScalar(Math.max(0.0001, build * (1 - land) * (1 - fly * 0.55)));
    decalMat.opacity = sstep(p, 0.48, 0.5);
    if (fly > 0) parcel.position.copy(trailCurve.getPoint(fly));
    else parcel.position.copy(PP).add(V(0, Math.sin(time * 1.4) * 0.025 * idle, 0));
    parcel.rotation.set(fly * 0.6, mix(-0.7, 0.4, build) + fly * 2.4 + time * 0.12 * idle * (1 - fly), fly * 0.3);
    trailMat.uniforms.uDraw.value = fly;
    trailMat.uniforms.uFade.value = sstep(p, 0.52, 0.55) * (1 - sstep(p, 0.7, 0.76));
    landing.material.opacity = Math.sin(Math.PI * seg(p, 0.64, 0.72)) * 0.9;
    landing.scale.setScalar(0.3 + seg(p, 0.64, 0.72) * 0.9);

    // map
    const rise = sstep(p, 0.5, 0.62);
    const net = seg(p, 0.58, 0.72);
    const courier = sstep(p, 0.64, 0.7);
    const lift = sstep(p, 0.62, 0.72) * (1 - 0.55 * sstep(p, 0.88, 1));
    const finale = sstep(p, 0.9, 1);
    const riskK = sstep(p, 0.7, 0.74) * (1 - sstep(p, 0.82, 0.86));
    map.update(dt, time, { rise, net, courier, lift, finale, risk: { code: 8, k: riskK }, hover: state.hover, fade: 1 });

    // risk: the coral parcel reaches the shield and turns back
    const q = seg(p, 0.7, 0.79);
    const t = q < 0.6 ? (q / 0.6) * 0.6 : 0.6 - ((q - 0.6) / 0.4) * 0.35;
    riskBox.position.copy(riskCurve.getPoint(Math.max(0, t)));
    riskBox.rotation.set(time * 0.8, time * 1.2, 0);
    riskBox.material.opacity = sstep(p, 0.7, 0.72) * (1 - sstep(p, 0.78, 0.8));
    riskBox.visible = riskBox.material.opacity > 0.002;
    shieldMat.uniforms.uK.value = sstep(p, 0.72, 0.75) * (1 - sstep(p, 0.82, 0.85));
    shieldMat.uniforms.uT.value = time;
    shield.visible = shieldMat.uniforms.uK.value > 0.002;
    shield.scale.setScalar(0.6 + 0.4 * sstep(p, 0.72, 0.75) + Math.sin(time * 4) * 0.015 * idle);

    // dashboard screens rise above the map
    screens.forEach((sc) => {
      if (!sc) return;
      const k = sstep(p, 0.77 + sc.i * 0.018, 0.84 + sc.i * 0.018) * (1 - sstep(p, 0.91, 0.96));
      sc.m.position.copy(sc.L.pos).add(V(0, (1 - k) * -0.9 + Math.sin(time * 0.7 + sc.i) * 0.02 * idle, 0));
      sc.mat.opacity = k;
      sc.m.visible = k > 0.002;
      sc.frame.position.copy(sc.m.position).add(tmp.set(0, 0, -0.004).applyEuler(sc.m.rotation));
      sc.frame.material.opacity = k * 0.16;
      sc.frame.visible = sc.m.visible;
    });

    dust.rotation.y = time * 0.01;
    dust.material.opacity = 0.3 * (1 - finale * 0.4);
    bloomMix += (bloomTarget - bloomMix) * Math.min(1, dt * 2.5);
    bloom.strength = ((light ? 0.45 : 0.58) + finale * 0.2 + courier * 0.08) * bloomMix;
    bloom.enabled = bloomMix > 0.02;
  }

  function render() {
    composer.render();
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(overlay, camera);
    renderer.autoClear = true;
  }

  function frame(now) {
    if (!running) return;
    const raw = (now - last) / 1000;
    const dt = Math.min(0.05, raw);
    last = now;
    // adaptive quality: after warm-up, two slow windows in a row (under 48 fps) first fade the glow out,
    // then shrink the 3D world's pixel budget by a quarter at a time, down to its floor
    if (raw < 0.25) { fpsT += raw; fpsN += 1; }
    if (fpsT > 1.5) {
      const fps = fpsN / fpsT;
      fpsT = 0; fpsN = 0;
      slow = time > 2.5 && fps < 48 ? slow + 1 : 0;
      if (slow >= 2) {
        slow = 0;
        if (bloomTarget > 0) bloomTarget = 0;
        else if (budget > 0.5e6) { const before = sceneDpr; budget *= 0.75; resize(); if (sceneDpr === before) budget = 0.5e6; }
      }
    }
    update(dt);
    render();
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running || !visible) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  // pointer: parallax everywhere, wilaya picking once the map is up
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let pickPending = false;
  function onPointer(ev) {
    state.mx = (ev.clientX / window.innerWidth - 0.5) * 2;
    state.my = (ev.clientY / window.innerHeight - 0.5) * 2;
    if (!onHover || pickPending || state.p < 0.6 || state.p > 0.92) { if (state.hover !== null && (state.p < 0.6 || state.p > 0.92)) { state.hover = null; onHover && onHover(null); } return; }
    pickPending = true;
    requestAnimationFrame(() => {
      pickPending = false;
      const r = canvasEl.getBoundingClientRect();
      ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(map.pickables, false)[0];
      const code = hit ? hit.object.userData.code : null;
      if (code !== state.hover) {
        state.hover = code;
        const w = code ? map.byCode.get(code) : null;
        onHover(w ? { code: w.code, name: w.name, ar: w.ar, courier: w.courier, rate: w.rate } : null);
      }
    });
  }
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) window.addEventListener('pointermove', onPointer, { passive: true });

  resize();
  redrawChat(0, false);
  update(0.016);
  render();
  onProgress(1);

  return {
    state,
    resize,
    start,
    stop,
    setVisible(v) { visible = v; if (v) start(); else stop(); },
    renderOnce() { update(0.016); render(); },
    courierCounts: map.courierCounts,
    dispose() {
      stop();
      window.removeEventListener('pointermove', onPointer);
      [scene, overlay].forEach((sc) => sc.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.map && m.map.dispose(); m.dispose(); });
      }));
      envTex.dispose(); pmrem.dispose(); composer.dispose(); renderer.dispose();
    },
  };
}
