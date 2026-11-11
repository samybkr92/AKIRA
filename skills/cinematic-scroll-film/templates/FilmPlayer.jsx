/**
 * "Watch the film": plays every chapter by itself, with a small player.
 *
 *   const player = useFilmAutoplay({ windows: WINDOWS, pNow, jumpTo, holds: { stats: 3800 } });
 *   <button onClick={player.play}>Watch the film</button>
 *   <FilmPlayer player={player} chapterLabel={`${ch.n} · ${ch.label}`} barRef={playerBarRef} labels={...} />
 *   // in the ScrollTrigger onUpdate: playerBarRef.current.style.transform = `scaleX(${p})`
 *   // when the visitor picks a chapter in the rail: player.pause() before scrolling
 */
import React, { useEffect, useRef, useState } from 'react';

const ease = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

export function useFilmAutoplay({ windows, pNow, jumpTo, holds = {}, hold = 3200, speed = 17000 }) {
  const [status, setStatus] = useState('off'); // off | on | paused
  const run = useRef(0);

  const play = () => {
    const id = ++run.current;
    setStatus('on');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stops = windows.slice(1).map(([key, a, b]) => ({ p: (a + b) / 2, hold: holds[key] || hold }));
    stops.push({ p: 1, hold: 0 });
    const queue = stops.filter((s) => s.p > pNow() + 0.004);
    const step = () => {
      if (id !== run.current) return;
      const next = queue.shift();
      if (!next) { setStatus('off'); return; }
      const p0 = pNow();
      const dur = reduced ? 0 : Math.max(1400, Math.abs(next.p - p0) * speed);
      const t0 = performance.now();
      const travel = (now) => {
        if (id !== run.current) return;
        const k = dur ? Math.min(1, (now - t0) / dur) : 1;
        jumpTo(p0 + (next.p - p0) * ease(k));
        if (k < 1) requestAnimationFrame(travel);
        else if (!queue.length) setStatus('off');
        else setTimeout(step, reduced ? next.hold + 800 : next.hold);
      };
      requestAnimationFrame(travel);
    };
    step();
  };
  const pause = () => { run.current += 1; setStatus((s) => (s === 'off' ? 'off' : 'paused')); };
  const stop = () => { run.current += 1; setStatus('off'); };

  // the visitor takes over with any scroll, swipe or navigation key
  useEffect(() => {
    if (status !== 'on') return undefined;
    const take = (e) => {
      if (e.type === 'keydown' && !['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) return;
      if (e.target && e.target.closest && e.target.closest('.film-player')) return;
      pause();
    };
    window.addEventListener('wheel', take, { passive: true });
    window.addEventListener('touchstart', take, { passive: true });
    window.addEventListener('keydown', take);
    return () => {
      window.removeEventListener('wheel', take);
      window.removeEventListener('touchstart', take);
      window.removeEventListener('keydown', take);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);
  useEffect(() => () => { run.current += 1; }, []);

  return { status, play, pause, stop };
}

export function FilmPlayer({ player, chapterLabel, barRef, labels = { play: 'Resume', pause: 'Pause', close: 'Close', playing: 'Now playing', paused: 'Paused' } }) {
  const on = player.status !== 'off';
  return (
    <div className={`film-player${on ? ' is-on' : ''}`} role="group" aria-hidden={!on}>
      <button type="button" className="film-player-pp" onClick={player.status === 'on' ? player.pause : player.play} aria-label={player.status === 'on' ? labels.pause : labels.play} tabIndex={on ? 0 : -1}>
        {player.status === 'on'
          ? <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" fill="currentColor" /></svg>
          : <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor" /></svg>}
      </button>
      <div className="film-player-meta">
        <span>{player.status === 'on' ? labels.playing : labels.paused}</span>
        <b>{chapterLabel}</b>
        <i><em ref={barRef} /></i>
      </div>
      <button type="button" className="film-player-x" onClick={player.stop} aria-label={labels.close} tabIndex={on ? 0 : -1}>
        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}
