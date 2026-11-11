# Languages and right-to-left

## Layout
- Words column uses `inset-inline-start`, so it flips automatically in RTL.
- Subject side: multiply the camera's horizontal view offset by `-1` in RTL.
- Side-by-side 3D layers (card left of the device, chat right of it): mirror their x around the subject
  (`x' = 2 * subject.x - x`) and negate their y-rotation. Never mirror real geography (maps, products with text).
- Legibility gradient (`.film-shade`) mirrors too (270deg instead of 90deg).
- Chapter rail sits on the inline-end edge; its rows reverse.

## Text in canvases
- Rebuild textures when the language changes (rebuild the scene; it is cheap).
- Direction per string: `/[؀-ۿ֐-׿]/.test(str) ? 'rtl' : 'ltr'` - prices, codes,
  phone numbers and Latin product names stay in their reading order inside an RTL screen.
- Align with `textAlign` left/right computed from the logical side, independent of direction.

## Fonts
- Display Latin fonts rarely cover Arabic; set a stack: `'Display', 'IBM Plex Sans Arabic', sans-serif`.
- Mono stacks: add the Arabic sans after the mono so Arabic glyphs have a proper face, and in RTL switch small
  labels to the sans (mono spaces are 1 em wide and pull words apart).
- `letter-spacing: 0` for every Arabic label (tracking breaks letter joining); uppercase does nothing in Arabic.
- Split-text animations: split Arabic by **word**, never by letter (letters join).

## Numbers
- Wrap numbers with units in an isolated LTR span: `<span dir="ltr">5.5 M DZD</span>`.
- KPI values and deltas in RTL: `direction: ltr; unicode-bidi: isolate`.

## Translations
- Keep all strings of the film in one object per language (`getFilm(lang)`), including texture strings.
- Check every chapter title fits in 2 lines in the longest language (French/German are ~20 % longer than English).
