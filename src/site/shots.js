/* App screenshots in the visitor's language. French captures live in /film, English and Arabic in
   /film/en and /film/ar. Screens the app has not translated yet fall back to a translated one. */
const TRANSLATED = new Set(['overview', 'orders', 'antiretour', 'calls', 'returns']);
const FALLBACK = { wilayas: 'overview' };
export const shot = (name, lang = 'fr') => {
  if (lang !== 'en' && lang !== 'ar') return `/film/${name}.webp`;
  if (TRANSLATED.has(name)) return `/film/${lang}/${name}.webp`;
  if (FALLBACK[name]) return `/film/${lang}/${FALLBACK[name]}.webp`;
  return `/film/${name}.webp`;
};
