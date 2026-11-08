import React, { useEffect, useRef } from 'react';

/**
 * HalftoneWaveBackground
 * High-performance 60fps canvas wave generator.
 * Creates an undulating, video-like cinematic perspective grid of roasted coffee & crema dots
 * that accelerates and shifts perspective dynamically as the user scrolls down the page.
 */
export default function HalftoneWaveBackground({
  density = 24,
  primaryColor = '#804d2a',
  glowColor = '#c8864e',
  bgColor = '#0a0806',
  minRadius = 0.9,
  maxRadius = 5.8,
  speed = 1.0,
  interactive = true,
  scrollReactive = true,
  children
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const scrollRef = useRef({ current: 0, target: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleScroll = () => {
      if (!scrollReactive) return;
      scrollRef.current.target = window.scrollY || document.documentElement.scrollTop || 0;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleMouseMove = (e) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const gap = Math.max(18, Math.min(36, Math.floor(640 / density)));
    const startTime = performance.now();

    const render = (currentTime) => {
      const elapsed = (currentTime - startTime) * speed;

      // Smooth mouse lerp
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Smooth scroll lerp (creates the cinematic video streaming effect as you scroll)
      const scroll = scrollRef.current;
      scroll.current += (scroll.target - scroll.current) * 0.08;
      const scrollOffset = scroll.current * 0.0035;

      // Clear with background color
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      const timeSec = elapsed * 0.001;
      const t1 = timeSec * 1.8 + scrollOffset * 2.4;
      const t2 = timeSec * 1.3 + scrollOffset * 1.7;
      const t3 = timeSec * 2.1 + scrollOffset * 2.9;

      const cols = Math.ceil(width / gap) + 2;
      const rows = Math.ceil(height / gap) + 2;

      for (let i = 0; i < cols; i++) {
        const x = (i - 0.5) * gap;
        const nx = x / width;

        for (let j = 0; j < rows; j++) {
          const y = (j - 0.5) * gap;
          const ny = y / height;

          // Multi-frequency wave synthesis with dynamic scroll perspective tilt
          const w1 = Math.sin(nx * 5.2 + t1) * Math.cos(ny * 4.4 + t2);
          const w2 = Math.sin((nx + ny) * 3.8 - t3 * 0.9);
          const w3 = Math.sin(Math.sqrt((nx - 0.5) ** 2 + (ny - 0.5) ** 2) * 9.5 - t1 * 1.3);

          const wave = (w1 * 0.45 + w2 * 0.35 + w3 * 0.20 + 1) * 0.5;

          // Mouse proximity ripple
          let mouseInfluence = 0;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 170;
            if (dist < radius) {
              mouseInfluence = Math.cos((dist / radius) * (Math.PI * 0.5)) * 0.65;
            }
          }

          const combined = Math.min(1, Math.max(0, wave + mouseInfluence));
          const r = minRadius + combined * (maxRadius - minRadius);

          if (r < 0.3) continue;

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);

          if (combined > 0.72) {
            ctx.fillStyle = glowColor;
            ctx.shadowColor = glowColor;
            ctx.shadowBlur = 9;
          } else if (combined > 0.42) {
            ctx.fillStyle = primaryColor;
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = 'rgba(128, 77, 42, 0.28)';
            ctx.shadowBlur = 0;
          }

          ctx.fill();
        }
      }

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [density, primaryColor, glowColor, bgColor, minRadius, maxRadius, speed, interactive, scrollReactive]);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />
      <div className="relative" style={{ zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
