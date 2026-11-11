/**
 * Screenshot the film at given progress values, headless, with software WebGL.
 *   node shoot-film.cjs <outDir> <width> <height> <lang> "<p1,p2,...>" [url] [dsf]
 *   node shoot-film.cjs shots 1440 900 en "0,0.15,0.33,0.58,0.95" http://127.0.0.1:5173/ 1
 * Assumes: the scroll track has class .film-track, the preloader .pl, and the language is read from
 * localStorage key 'lang' (adapt the three selectors/keys below to your project).
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [,, out = 'shots', w = '1440', h = '900', lang = 'en', list = '0,0.15,0.33,0.45,0.58,0.75,0.95', url = 'http://127.0.0.1:5173/', dsf = '1'] = process.argv;
const TRACK = '.film-track';
const PRELOADER = '.pl';
const LANG_KEY = 'lang';

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mobile = +w < 700;
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dsf, isMobile: mobile, hasTouch: mobile });
  await ctx.addInitScript(([k, l]) => { try { localStorage.setItem(k, l); } catch {} }, [LANG_KEY, lang]);
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push('PAGEERR ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error') errors.push('ERR ' + m.text().slice(0, 300)); });
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForFunction((sel) => !document.querySelector(sel), PRELOADER, { timeout: 120000 }).catch(() => errors.push('preloader still on screen'));
  await p.waitForTimeout(2500);
  for (const t of list.split(',').map(Number)) {
    await p.evaluate(([sel, t]) => {
      const el = document.querySelector(sel);
      window.scrollTo(0, el.offsetTop + t * (el.offsetHeight - innerHeight));
    }, [TRACK, t]);
    await p.waitForTimeout(2600); // let the inertia settle
    await p.screenshot({ path: path.join(out, `${lang}-${w}x${h}-p${String(Math.round(t * 100)).padStart(3, '0')}.png`) });
  }
  console.log(errors.slice(0, 20).join('\n') || 'no errors');
  await b.close();
})();
