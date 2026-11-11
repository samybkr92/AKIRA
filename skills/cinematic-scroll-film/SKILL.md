---
name: cinematic-scroll-film
description: Build a landing page that plays like one continuous 3D film driven by scroll (three.js + GSAP ScrollTrigger + Lenis) - a camera flying through keyframed scenes, product UI rendered as razor-sharp textures, chapter titles revealing in sync, a preloader, a "watch the film" autoplay player, plus the quality, mobile, RTL and fallback work that makes it feel premium instead of a tech demo. Use when the user asks for an Awwwards-style, cinematic, scroll-driven 3D or "video-like" hero/landing, a "film" of their product, a 3D device/product reveal on scroll, or asks to make an existing scroll animation smoother, sharper or more cinematic.
---

# Cinematic scroll film

A landing page where scrolling *is* the playhead. One WebGL scene, one camera on a spline,
chapters of words that appear exactly when the picture supports them. It is code, not video:
it stays sharp at any resolution, reacts to the pointer, translates, and weighs a few hundred KB.

The story changes with every product; the engine, the rules and the checks below do not.

## 0. Before writing code: the brief and the shot list

Ask (or infer) these, then write them down in the repo (`film-brief.md`):

1. **The transformation.** What does the product change in the user's life? The film shows
   *before -> mechanism -> after*. One sentence.
2. **5 to 8 chapters.** Each = one idea, one subject on screen, one short title (2 lines max) and one sentence.
3. **The hero object.** A device showing the product UI, a parcel, a card, a bottle, a map, a car...
   It should be able to *travel* between chapters: continuity is what makes it feel like a film.
4. **The world.** Where does it live? A map, a city, a desk, space, a terrain. The background
   should belong to that world (see `references/direction.md`).
5. **Brand inputs:** palette (one accent max), display + text fonts, logo, languages (RTL?).
6. **Devices:** the film must work on phones; decide the portrait framing up front.

Then write the **shot list** as a table - this is the single source of truth shared by the scene
and the DOM:

| id | progress window | camera (pos -> target) | subject on screen | words | transition out |
|----|-----------------|------------------------|-------------------|-------|----------------|
| hero | 0 - 0.075 | close 3/4 on the device | device, UI animates | H1 + CTA + "Watch the film" | camera dives into the screen |
| ... | | | | | |

Rules for the shot list (from experience - each one fixed a real complaint):
- Words never sit over the subject. The subject is pushed to the free side with `camera.setViewOffset`
  (mirrored in RTL). On portrait screens the subject goes up and the words go to the bottom.
- Leave **holds**: the camera eases into each chapter's center and settles while the words are read.
  Transitions happen *between* windows.
- One accent colour. Glow is a spice, not the meal.
- 1000-1300 vh of scroll for 6-8 chapters on desktop, a bit less on phones.

## 1. Build order

Follow this order; screenshot after each step (see section 4).

1. **Skeleton** - copy `templates/filmEngine.js`, put grey boxes where subjects go, fill `KEYS`
   (camera keys) from the shot list. Wire scroll with `templates/useScrollFilm.js`. Check the camera path
   end to end before any art.
2. **Words** - chapter blocks with per-word masked reveals (`templates/SplitText.jsx`), the chapter rail,
   the progress bar. Windows come from the same constant as the scene.
3. **Subjects** - real models/geometry, product UI drawn in canvases (`templates/canvasUi.js`)
   and shown in the **overlay pass** (crisp, no bloom).
4. **Transitions** - drive everything from `p` with `sstep(p, a, b)`; no timelines inside the scene.
5. **World** - background dome + ground (`templates/skyShader.js`), dust, light. Keep it dark enough
   that the subject pops (see `references/direction.md`).
6. **Intro** - preloader that follows real loading (`templates/Preloader.jsx`), then the hero builds in.
7. **Autoplay** - "Watch the film" plays every chapter with holds; any scroll/touch/key hands control back
   (`templates/FilmPlayer.jsx`).
8. **Quality pass** - `references/quality.md`: pixel density, MSAA, texture sizes, adaptive fallback.
9. **Languages & RTL** - `references/rtl-i18n.md`.
10. **Fallbacks** - no WebGL -> still image (render one from the film); reduced motion -> cuts, no flying.
11. **Test** - `references/testing.md` + `templates/shoot-film.cjs`.

## 2. Non-negotiables (lessons that cost real iterations)

**Sharpness**
- Render product UI (screens, cards, labels) in a **second scene without bloom**, drawn after the composer:
  `composer.render(); renderer.autoClear = false; renderer.clearDepth(); renderer.render(overlay, camera)`.
- `antialias: true` on the renderer does **not** reach the EffectComposer's off-screen target:
  give the composer a `WebGLRenderTarget` with `samples: 4` (WebGL2).
- Pixel density: `min(devicePixelRatio, 2)` on desktop, `2.5` on phones. Lower it only if measured
  frames are slow (adaptive step-down in the template). **Never** decide "low quality" from
  `navigator.hardwareConcurrency`: Safari reports 4 on every iPhone/iPad, they all got a blurry film.
- Size canvas textures for the **close-up**: on-screen width at the closest shot x 2 (retina).
  A phone screen that fills half a 1440 px viewport needs ~1300 px of texture width. Max anisotropy, mipmaps.
- Throttle redraws of big canvases (about 25 per second while a counter runs), upload only when changed.

**Look**
- Glossy dark materials *under* an overlay (device glass) reflect the environment map and the bloom
  turns that into a grey haze. Make hidden faces matte; fake the glass sheen with a faint additive plane in the overlay.
- `RoundedBoxGeometry` clamps the corner radius to half the *smallest* dimension: a thin device ends up with
  square corners. Use an extruded rounded rectangle with a small bevel (`slab()` in the template).
- Background = a dome that follows the camera, a soft light toward whatever the camera looks at,
  and a faint pattern from the product's world (contours, grid, stars, paper fibre...). Check it does not
  out-shine the subject: the darkest part of the subject must stay brighter than the sky around it.
- Typography reveals per **word** mask (a line mask shows the next line's ascenders when it wraps).

**Motion**
- Scroll sets `state.pt`; each frame `state.p += (state.pt - state.p) * k` gives inertia.
  Camera = Catmull-Rom through keys, eased per segment so it settles on chapter centers.
- Pause rendering when the tab is hidden; stop the loop on unmount and dispose everything.
- Reduced motion: no camera flight; jump between chapter frames.

**Content & i18n**
- Canvas text: decide direction per string - numbers, codes and Latin words stay LTR inside an Arabic layout.
- No letter-spacing on Arabic, and no monospace fonts for Arabic labels (their spaces are 1 em wide).
- In RTL mirror the view offset and any side-by-side layers - never mirror real geography.

## 3. Files in this skill

- `references/direction.md` - story, framing, palette, light, background, type, timing.
- `references/architecture.md` - how the engine is put together, data flow, chapter windows, autoplay.
- `references/quality.md` - resolution, antialiasing, textures, performance budget, adaptive quality, mobile.
- `references/rtl-i18n.md` - Arabic/Hebrew layouts, bidi in canvases, fonts.
- `references/testing.md` - headless WebGL screenshots, what to look at, the final checklist.
- `templates/filmEngine.js` - the engine (three.js): renderer, MSAA composer + bloom, overlay pass,
  camera curve, sky dome, device slab helper, adaptive density, resize, visibility, dispose.
- `templates/skyShader.js` - background dome + contour ground shaders (swap the pattern for your world).
- `templates/canvasUi.js` - canvas/texture helpers, rounded rects, bidi-safe text.
- `templates/useScrollFilm.js` - React hook: ScrollTrigger -> progress, active chapter, jump/scroll helpers.
- `templates/FilmPlayer.jsx` - "Watch the film" autoplay + player UI.
- `templates/Preloader.jsx`, `templates/SplitText.jsx` - intro counter and masked text reveal.
- `templates/film.css` - track / sticky stage / shade / chapters / rail / player / progress styles.
- `templates/shoot-film.cjs` - Playwright script that screenshots the film at given progress values.

Adapt names and content; keep the structure and the rules.
