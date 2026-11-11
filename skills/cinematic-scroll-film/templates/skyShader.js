/**
 * Background dome + ground for the film.
 * The dome follows the camera (it never gets closer), glows softly toward whatever the camera looks at,
 * and carries a faint pattern from the product's world. Here: topographic contours drifting slowly.
 * Swap `pattern()` for stars, paper fibre, a grid, isobars... keep it under ~4 % brightness.
 *
 * Colours are LINEAR (the OutputPass tone-maps and converts to sRGB): sRGB 10/255 is about 0.003.
 */
import * as THREE from 'three';

const NOISE = /* glsl */ `
  float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float fbm3(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < OCT; i++) { s += a * noise3(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
  // anti-aliased iso-line of a scalar field
  float iso(float c) { float w = fwidth(c); return 1.0 - smoothstep(0.0, w * 1.25, abs(fract(c + 0.5) - 0.5)); }
`;

export function createSky({ light = false, accent = [0.010, 0.0145, 0.003] } = {}) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    defines: { OCT: light ? 3 : 4 },
    uniforms: { uGlow: { value: new THREE.Vector3(0, 0, -1) }, uTime: { value: 0 }, uAccent: { value: new THREE.Vector3(...accent) } },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uGlow; uniform float uTime; uniform vec3 uAccent;
      varying vec3 vDir;
      ${NOISE}
      float pattern(vec3 d) {
        vec3 q = d * 2.4 + vec3(0.0, uTime * 0.010, uTime * 0.006);
        float c = fbm3(q) * 16.0;
        return iso(c) * 0.55 + iso(c / 4.0) * 0.45;   // contours + every 4th "index" line
      }
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = mix(vec3(0.0021, 0.0026, 0.0024), vec3(0.0009, 0.0011, 0.0010), smoothstep(-0.05, 0.8, d.y));
        col = mix(col, vec3(0.0006, 0.0007, 0.0007), smoothstep(-0.05, -0.6, d.y));
        float g = max(dot(d, normalize(uGlow)), 0.0);
        col += uAccent * pow(g, 14.0) + uAccent * 0.18 * pow(g, 3.5);
        col += uAccent * 0.55 * pattern(d) * (0.3 + pow(g, 3.0));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), mat);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  return {
    mesh,
    follow(camera, target, time) {
      mesh.position.copy(camera.position);
      mat.uniforms.uGlow.value.subVectors(target, camera.position).normalize();
      mat.uniforms.uTime.value = time;
    },
  };
}

/** Ground plane with the same contour language, fading with distance. Set uniforms.uFade from 0 to 1. */
export function createGround({ size = 40, scale = 0.22 } = {}) {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    defines: { OCT: 4 },
    uniforms: { uFade: { value: 1 }, uScale: { value: scale } },
    vertexShader: /* glsl */ `
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      uniform float uFade; uniform float uScale;
      varying vec3 vW;
      ${NOISE}
      void main() {
        float c = fbm3(vec3(vW.xz * uScale + vec2(3.7, 1.9), 0.5)) * 18.0;
        float line = iso(c), index = iso(c / 5.0);
        float fade = 1.0 - smoothstep(0.15, 1.0, length(vW.xz) / (${(40 / 2.86).toFixed(1)}));
        vec3 col = vec3(0.010, 0.013, 0.012) + vec3(0.026, 0.038, 0.017) * line + vec3(0.045, 0.066, 0.022) * index;
        gl_FragColor = vec4(col, fade * (0.6 + max(line, index) * 0.4) * uFade);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
  mesh.rotation.x = -Math.PI / 2;
  return { mesh, mat };
}
