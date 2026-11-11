# Direction: making it feel like a film

## Story
- Structure: **hook -> mechanism (3-5 beats) -> payoff -> call to action**.
  The hero shows the promise; each middle chapter shows one mechanism; the last chapter pulls back
  to show the whole system (the "god shot"), then the page continues with pricing/FAQ/close.
- One continuous object or world carries the viewer between chapters (a device whose UI explodes
  into layers, a parcel that flies to a map, a card that becomes a dashboard). Cuts feel like slides;
  continuity feels like cinema.
- Titles: 2 lines, the second line in the accent colour. One sentence under it, max ~22 words.
  Numbers make a chapter memorable (one stat row max in the whole film).

## Framing
- Desktop: words in a column on the reading side (left in LTR, right in RTL), bottom-aligned
  around 12 vh from the bottom; the subject sits in the other 55-60 % via `setViewOffset(fraction * W)`.
- Portrait (phones, upright tablets): subject in the top half (vertical view offset), words in the bottom
  third on a dark gradient; pull the camera back by a factor that depends on the aspect ratio.
- Keep 1-2 hero-sized moments only (the first frame, the god shot). Everything else is medium shots.
- Camera moves: slow push-ins, gentle orbits, one dramatic rise. Avoid roll. Ease per segment.

## Light and colour
- Dark ground, one accent, one secondary for data (e.g. cyan), one warning colour used once.
- Key light from above-left, a coloured rim light from behind-right in the accent hue.
- Bloom: strength ~0.5, radius ~0.5, threshold ~0.2, at half resolution. Only emissive accents should bloom;
  never the product UI (it lives in the overlay pass).
- Tone mapping ACES, exposure ~1.0. Colours in shaders are *linear*: sRGB 20/255 is ~0.007 linear.

## Background
The background is the mood. Options that work:
- **World pattern dome** (used in the reference build): graphite gradient, soft accent glow toward the camera
  target, faint topographic contours that drift. Ties to maps, terrain, logistics, outdoors.
- **Studio cove**: neutral gradient, large soft light pool behind the subject, faint floor reflection.
  Good for hardware and luxury products.
- **Night sky / particles**: tiny stars and slow dust; good for AI, space, finance at night.
- **Paper / grain**: warm off-black with paper fibre noise; good for editorial or craft brands.
Checks: the subject's darkest part stays brighter than the sky behind it; nothing in the background
competes with the words; a big flat grid reads as "generic sci-fi" - prefer a pattern from the brand's world.

## Typography and UI over the film
- Display font for chapter titles, a neutral sans for sentences, mono for small labels (not in RTL).
- Reveal: per-word masks, letters rising with 14-22 ms stagger; sentences fade-rise 300-500 ms later.
- Chapter rail on the reading-opposite edge: small labels that light up with the active chapter; clickable.
- A 2 px progress bar at the bottom of the stage.
- Custom cursor and magnetic buttons are optional; keep them calm ("fluid, not chaos").

## Timing
- Preloader at least ~1.4 s even on fast loads (it is the opening title), never more than the real load.
- Hero intro: subject rises ~1.6 s with ease-out cubic, then idles (bob/turn) until the first scroll.
- Autoplay: travel = max(1.4 s, distance x ~17 s per full progress), hold 3-4 s per chapter (longer for stats).
