# Quality: sharp everywhere, smooth everywhere

## Resolution
| what | rule |
|------|------|
| renderer pixel ratio | `min(devicePixelRatio, 2)` desktop/tablet, `min(dpr, 2.5)` phones |
| step-down | after 3 s, if fps < 40 averaged over 2 s: `dpr -= 0.35`, floor 1.25; never step up |
| bloom | its own resolution: 0.5x of the buffer (0.35x on phones) |
| composer target | `new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 })` (WebGL2) |
| overlay pass | rendered straight to the canvas, so `antialias: true` on the renderer applies |

Do not use `navigator.hardwareConcurrency`, `deviceMemory` or user-agent sniffing to pick a "low" mode:
Safari reports 4 cores on all Apple devices. Measure frames instead.

"Light" mode (small screens) may reduce *geometry* (curve segments, particle count, shader octaves, bloom
resolution) but never texture size or pixel density.

## Textures
- Size = on-screen size in the closest shot x 2. Device screen ~1280 px wide, cards ~1600 px, labels ~1024 px.
- `colorSpace = SRGBColorSpace`, `anisotropy = renderer.capabilities.getMaxAnisotropy()`, mipmaps on.
- Big canvases: redraw at most ~25 times/s during counters; final value always drawn.
- Photos/screenshots: WebP q80-86; 1800 px wide is enough for screens that occupy half the viewport.

## Materials
- Device frame: `MeshPhysicalMaterial` metal 1, roughness ~0.35, darker than you think (#2a2e2c), env intensity < 1.
- Hidden glass under overlays: matte (roughness 0.6, env 0.05) to avoid bloom haze; sheen faked in the overlay.
- Environment: `RoomEnvironment` through `PMREMGenerator`, intensity per material.

## Performance budget (mid phone, 60 fps target)
- Draw calls < 150, triangles < 300k, one bloom pass, one composer.
- Merge static geometry (e.g. 69 map regions into a few meshes) when possible; instance repeated objects.
- Shaders: fbm 3-4 octaves max in full-screen passes.
- Pause when hidden; do not render while the preloader covers the screen if nothing changes.

## Sharpness checklist
- Screenshot the closest shot at deviceScaleFactor 2: UI text edges crisp, 1 px lines visible.
- Rotate the device a bit: text stays readable (anisotropy).
- On a phone (2.5x): titles and UI crisp, no stair-stepping on device edges (MSAA).
