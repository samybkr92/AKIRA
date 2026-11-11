# Architecture

```
page (React/Vue/vanilla)
 ├─ <canvas class="film-canvas">          fixed, full screen, z 0
 ├─ .film-shade / .film-grain             fixed overlays for legibility and texture
 ├─ <section class="film-track">          height: ~1200vh, drives scroll
 │    └─ .film-stage (position: sticky)   100vh: chapter words, rail, player, progress
 └─ .film-after                           pricing, FAQ, footer... scroll normally after the film
```

## Data flow
1. `ScrollTrigger` on `.film-track` (`start: 'top top', end: 'bottom bottom'`) -> `progress` in 0..1.
2. `onUpdate` writes `film.state.pt = progress` (no React state per frame) and sets the progress bar transform.
3. When the active chapter changes (window lookup), set React state once -> words reveal.
4. The engine's frame loop: `state.p += (state.pt - state.p) * (1 - exp(-dt * 6))`; everything visual is a pure
   function of `state.p`, `time` and the pointer.

## Chapter windows
One exported constant, used by both the DOM and the scene:
```js
export const WINDOWS = [['hero', 0, 0.075], ['score', 0.10, 0.215], ['confirm', 0.27, 0.385], ...];
```
Camera keys are placed so the camera *settles* inside each window; transitions fill the gaps.

## The engine (templates/filmEngine.js)
- `createFilm(canvas, { keys, build, update, light, rtl, reduced, onProgress })`
- **Two passes:** `scene` (3D, fog, bloom through the composer) and `overlay` (UI planes, no bloom,
  rendered after a depth clear). Overlay planes are positioned each frame from their 3D parent.
- **Camera:** two Catmull-Rom curves (positions, targets) through `keys`; for a progress p find the
  segment, ease it (`easeSine`), sample both curves. A third value per key is the horizontal view offset.
- **Sky dome** follows the camera (`templates/skyShader.js`).
- **Quality controller:** max pixel density (2 / 2.5), measure fps every 2 s after warm-up, step down by 0.35
  (floor 1.25) when under 40 fps. Never step up (avoids oscillation).
- **Lifecycle:** `start`, `stop`, `setVisible` (tab hidden), `resize`, `dispose` (geometries, materials, textures,
  composer, renderer). Lazy-import the engine and three.js so the rest of the site loads first.
- Build your content inside `build({ scene, overlay, camera, renderer, envTex, light, rtl })` and animate it in
  `update({ p, dt, time, state, camera })`.

## Product UI as textures
- Draw screens with Canvas 2D (`templates/canvasUi.js`): exact brand fonts (wait for `document.fonts.load`),
  crisp at any size, translatable, animatable (counters, typing, checkmarks).
- One canvas per surface. Redraw only when its state changes; throttle big ones.
- Use `MeshBasicMaterial({ map, toneMapped: false, transparent: true })` in the overlay scene.
- Real app screenshots also work for "the product" chapter: capture at 1.25x-2x, WebP q84, load as textures.

## Autoplay ("Watch the film")
- Build a queue of chapter centers after the current progress, then for each: travel (ease in-out) by setting the
  scroll position every frame (`lenis.scrollTo(y, { immediate: true, force: true })`), then hold.
- A run id cancels the previous run. Pause = bump the run id. Resume = start a new run from where the page is.
- Any `wheel`, `touchstart` or navigation key outside the player pauses. Clicking a chapter in the rail pauses.
- Player UI: play/pause, "Now playing · 03 · Label", a progress line, close. Bottom-center on desktop, top on phones.

## Fallbacks
- WebGL creation or loading fails -> catch, show a still image rendered from the film (`hero-still.webp`),
  keep all words and buttons working.
- `prefers-reduced-motion` -> no flight: the camera snaps to chapter frames, autoplay cuts instead of travelling,
  text appears without animation.
