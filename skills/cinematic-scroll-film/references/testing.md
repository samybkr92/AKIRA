# Testing the film

## Headless WebGL
Chromium with SwiftShader renders WebGL without a GPU (slow but exact):
```js
chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
```
`templates/shoot-film.cjs` waits for the preloader to leave, scrolls to each progress value, waits for the
inertia to settle (~2.6 s) and saves a screenshot. Usage:
```
node shoot-film.cjs out 1440 900 en "0,0.15,0.33,0.45,0.58,0.75,0.95"
node shoot-film.cjs out 390 844 ar "0,0.3,0.6"
node shoot-film.cjs out 1024 1366 fr "0"
```
Take a deviceScaleFactor 2 close-up of the sharpest UI moment to judge texture resolution.

## What to look at in every frame
1. Words never overlap the subject (both languages, desktop and portrait).
2. The subject is the brightest thing; the background never washes it out (no grey haze).
3. Text inside textures is crisp at 2x; numbers read in the right order in RTL.
4. Titles fit in 2 lines; nothing touches the screen edges or the header.
5. Transitions: sample a few progress values *between* windows - no popping, no empty frames.
6. The last frame leads naturally into the content after the film.

## Behaviour checks (scripted)
- "Watch the film": progress increases, holds at each chapter center, player shows the chapter,
  a wheel/touch pauses, play resumes, it stops at the end and the player hides.
- Rail buttons jump to chapters; keyboard focus visible on all controls.
- Tab hidden -> loop stops; back -> resumes.
- Reduced motion (emulate `prefers-reduced-motion`): no flight, words visible.
- WebGL blocked (launch without swiftshader flags in a GPU-less container): the still image shows.
- No console errors.

## Final checklist
- [ ] Shot list frozen in `film-brief.md`, windows constant shared by scene and DOM
- [ ] Overlay pass for UI, MSAA composer target, adaptive density
- [ ] Texture sizes match close-ups; fonts loaded before drawing
- [ ] Background from the brand's world, subject pops
- [ ] Preloader, intro, idle motion, pointer parallax
- [ ] Autoplay player with pause/resume/close
- [ ] Portrait framing for phones and upright tablets
- [ ] RTL mirrored, bidi-safe textures, Arabic fonts
- [ ] Still image fallback + reduced motion
- [ ] Screens of every chapter in every language at 1440x900, 390x844, 1024x1366
