/**
 * Cinematic scroll film - engine template (three.js r15x+).
 *
 *   const film = await createFilm(canvas, {
 *     keys: KEYS,                       // camera keys, see below
 *     light: matchMedia('(max-width: 760px)').matches,
 *     rtl: document.dir === 'rtl',
 *     reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
 *     build: (ctx) => ({ ...yourObjects }),   // add meshes to ctx.scene / ctx.overlay
 *     update: (ctx, objs) => {},              // animate from ctx.p (0..1), ctx.time, ctx.dt
 *   });
 *   film.start();  // scroll code sets film.state.pt = progress
 *
 * Two passes: `scene` goes through the composer (bloom, MSAA); `overlay` is drawn on top without bloom,
 * for crisp product UI. Everything visual should be a pure function of p, time and the pointer.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createSky } from './skyShader.js';

/* ---------------------------------------------------------------- math helpers */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (p, a, b) => clamp((p - a) / (b - a));
export const smooth = (t) => t * t * (3 - 2 * t);
export const sstep = (p, a, b) => smooth(seg(p, a, b));
export const mix = (a, b, t) => a + (b - a) * t;
const easeSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/**
 * Camera keys: [progress, [camera x,y,z], [target x,y,z], horizontal view offset as a fraction of the width].
 * A negative offset pushes the subject to the right (words on the left). It is mirrored in RTL.
 * Example:
 *   [0.00, [0.8, 3.5, 4.6], [0.2, 3.4, 1.2], -0.2],
 *   [0.20, [0.3, 3.4, 3.4], [0.2, 3.4, 1.2], -0.2],
 *   [0.60, [0.6, 7.7, 5.6], [0.25, 0, -0.3], -0.18],
 *   [1.00, [-0.5, 12.6, 3.3], [0.15, 0, 0.1], 0],
 */

/* ---------------------------------------------------------------- geometry helpers */
/** Rounded rectangle with true circular corners, centred on the origin. */
export function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}
/** A flat plane with rounded corners and 0..1 UVs (for screens and cards). */
export function roundedPlane(w, h, r, seg = 16) {
  const g = new THREE.ShapeGeometry(roundedRectShape(w, h, r), seg);
  const uv = g.attributes.uv; const pos = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  return g;
}
/**
 * A slab with flat sides and softly rounded edges (phones, tablets, cards with thickness).
 * Groups: 0 = front/back faces, 1 = sides -> new Mesh(slab(...), [glassMat, frameMat]).
 * (RoundedBoxGeometry clamps the corner radius to half the thickness: thin devices get square corners.)
 */
export function slab(w, h, d, r, edge = 0.01, curveSegments = 28) {
  const shape = roundedRectShape(w - edge * 2, h - edge * 2, Math.max(0.001, r - edge));
  const g = new THREE.ExtrudeGeometry(shape, { depth: d - edge * 2, bevelEnabled: true, bevelThickness: edge, bevelSize: edge, bevelSegments: 5, curveSegments });
  g.translate(0, 0, -(d - edge * 2) / 2);
  return g;
}

/* ---------------------------------------------------------------- engine */
export async function createFilm(canvas, { keys, build, update, light = false, rtl = false, reduced = false, fonts = [], onProgress = () => {}, background = '#050606', bloom: bloomOpts = { strength: 0.55, radius: 0.5, threshold: 0.2 } }) {
  // canvases draw with the brand fonts: wait for them first
  await Promise.all(fonts.map((f) => document.fonts.load(f).catch(() => {})));
  onProgress(0.25);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(background, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(background, 9, 30);
  const overlay = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 100);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.HemisphereLight('#cfe9dc', '#050706', 0.55));
  const key = new THREE.DirectionalLight('#f1fff4', 1.6); key.position.set(-4, 9, 6); scene.add(key);
  const rim = new THREE.DirectionalLight('#c8ff6a', 0.9); rim.position.set(5, 3, -6); scene.add(rim);

  const sky = createSky({ light });
  scene.add(sky.mesh);

  const state = { p: 0, pt: 0, intro: 0, mx: 0, my: 0 };
  const ctx = { scene, overlay, camera, renderer, envTex, light, rtl, reduced, state, p: 0, dt: 0, time: 0, idle: 1 };
  const objs = (await build(ctx)) || {};
  onProgress(0.8);

  // the composer renders off-screen where canvas antialias does not apply: MSAA target
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: renderer.capabilities.isWebGL2 ? 4 : 0 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), bloomOpts.strength, bloomOpts.radius, bloomOpts.threshold);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* camera curve through the keys */
  const posCurve = new THREE.CatmullRomCurve3(keys.map((k) => V(...k[1])), false, 'centripetal');
  const tgtCurve = new THREE.CatmullRomCurve3(keys.map((k) => V(...k[2])), false, 'centripetal');
  const pos = new THREE.Vector3(); const tgt = new THREE.Vector3(); const tmp = new THREE.Vector3();
  function camAt(p) {
    let i = 0;
    while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
    const t = easeSine(seg(p, keys[i][0], keys[i + 1][0]));        // settle at every key
    const u = (i + t) / (keys.length - 1);
    posCurve.getPoint(u, pos); tgtCurve.getPoint(u, tgt);
    return mix(keys[i][3], keys[i + 1][3], t);
  }

  /* sizing and adaptive quality */
  let W = 1, H = 1, tall = false, raf = 0, running = false, visible = true, last = performance.now(), time = 0;
  let maxDpr = light ? 2.5 : 2;
  let fpsT = 0, fpsN = 0;
  function resize() {
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
    tall = W / H < 0.9;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    composer.setPixelRatio(dpr); composer.setSize(W, H);
    const b = light ? 0.35 : 0.5;
    bloom.resolution.set(W * dpr * b, H * dpr * b);
    camera.aspect = W / H;
    camera.fov = tall ? 46 : 34;
    camera.updateProjectionMatrix();
  }

  function frameUpdate(dt) {
    time += dt;
    // inertia: the picture follows the scroll a little behind it
    state.p += (state.pt - state.p) * (reduced ? 1 : 1 - Math.exp(-dt * 6));
    const p = state.p;
    ctx.p = p; ctx.dt = dt; ctx.time = time;
    ctx.idle = 1 - sstep(p, 0.02, 0.1); // idle motion only on the first frame

    let offX = camAt(p) * (rtl ? -1 : 1);
    if (tall) {
      // portrait: pull back to fit (a lot on phones, less on upright tablets) and lift the subject
      tmp.subVectors(pos, tgt).multiplyScalar(1 + clamp((0.9 - W / H) / 0.44) * 0.55);
      pos.copy(tgt).add(tmp);
      offX = 0;
    }
    camera.position.set(pos.x + state.mx * 0.18 * ctx.idle, pos.y - state.my * 0.12 * ctx.idle, pos.z);
    camera.lookAt(tgt);
    if (tall) camera.setViewOffset(W, H, 0, H * 0.13, W, H);
    else if (offX) camera.setViewOffset(W, H, offX * W, 0, W, H);
    else camera.clearViewOffset();

    sky.follow(camera, tgt, time);
    update(ctx, objs);
  }

  function render() {
    composer.render();
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(overlay, camera);   // crisp UI, no bloom
    renderer.autoClear = true;
  }

  function frame(now) {
    if (!running) return;
    const raw = (now - last) / 1000;
    last = now;
    if (raw < 0.25) { fpsT += raw; fpsN += 1; }
    if (fpsT > 2) {
      const fps = fpsN / fpsT; fpsT = 0; fpsN = 0;
      const cur = Math.min(window.devicePixelRatio || 1, maxDpr);
      if (time > 3 && fps < 40 && cur > 1.25) { maxDpr = Math.max(1.25, cur - 0.35); resize(); }
    }
    frameUpdate(Math.min(0.05, raw));
    render();
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (running || !visible) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  const onPointer = (e) => { state.mx = (e.clientX / window.innerWidth) * 2 - 1; state.my = (e.clientY / window.innerHeight) * 2 - 1; };
  window.addEventListener('pointermove', onPointer, { passive: true });

  resize();
  frameUpdate(0);
  render();
  onProgress(1);

  return {
    state, camera, scene, overlay, renderer,
    start, stop, resize,
    setVisible(v) { visible = v; if (v) start(); else stop(); },
    renderOnce() { frameUpdate(0); render(); },
    dispose() {
      stop();
      window.removeEventListener('pointermove', onPointer);
      [scene, overlay].forEach((sc) => sc.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
      }));
      envTex.dispose(); pmrem.dispose(); target.dispose(); composer.dispose(); renderer.dispose();
    },
  };
}

/**
 * Overlay helper: keep a crisp UI plane glued to a 3D object.
 *   follow(screenMesh, phoneGroup, 0.042)   // z offset in the object's space
 */
const _o = new THREE.Vector3();
export function follow(plane, parent, z = 0) {
  plane.position.copy(parent.position).add(_o.set(0, 0, z).applyQuaternion(parent.quaternion));
  plane.quaternion.copy(parent.quaternion);
  plane.visible = parent.visible;
}
